#!/usr/bin/env python3
"""Pharma-Coach · Bildpipeline (Auftrag Technik 23.12.2026)

Zwei Arbeitsweisen:

1) Paketmodus (Standard, laeuft in GitHub Actions):
     python tools/process_assets.py
   Verarbeitet jeden Ordner _raw/<pack_id>/ . Ergebnis nach game/assets/,
   Bericht nach _raw/REPORT_<pack_id>.md, danach wird _raw/<pack_id>/ geloescht.
   Ganz oder gar nicht: bei einem Fehler wird nichts geschrieben ausser dem Bericht.
   Lauf-Blaetter PCG_LAUF_CUS<nnn>_<key>_<down|side|up>: Magenta weg, 1024 x 1024,
   genau 9 Einzelbilder, nach game/assets/cust/cus_<key>_<richtung>_vNNN.webp;
   die Koordinaten fuer PC_CUSTOMER_ATLASES stehen im Bericht.
   Szenen A-D mit eigenem Farbziel, E-Z mit dem Ziel von B (alle 1600 x 900).
   Szenen mit NACHT im Namen: nur Groesse und WebP, keine Farbkorrektur.

2) Korrekturmodus fuer bestehende Assets (Bildschuld, Abnahmetest):
     python tools/process_assets.py --fix office game/assets/Rezeptpruefung/*.webp
     python tools/process_assets.py --fix magenta game/assets/PCG_CU_CUS019_*.webp
   Ueberschreibt die Dateien unter gleichem Namen (keine Umbenennung, kein
   Eingriff in index.html oder Daten). Bericht nach --report (Standard _raw/REPORT_fix.md).

Messung (identisch mit Review-Runde 8, damit die Zahlen vergleichbar bleiben):
  Bild auf 256 px (laengste Seite) verkleinert, Pixel mit Alpha < 128 ausgeschlossen,
  Waerme = Mittel R - Mittel B, Saettigung = Mittel S in HSV (0-255).

Keine Bildgenerierung. Nur Pillow, NumPy, OpenCV.
"""
import argparse, datetime, glob, io, json, os, re, shutil, statistics, sys, tempfile
import numpy as np
import cv2
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, 'game', 'assets')
RAW = os.path.join(ROOT, '_raw')

# ---------------------------------------------------------------- Vorgaben (PLAN.md)
ZIELE = {                     # (Waerme R-B, Saettigung)
    'A': (59.5, 156), 'B': (63, 155), 'C': (62, 158), 'D': (63, 156),
    'BERATUNG': (62, 180),
    'OFFICE': (52, 95),       # Ankerbild game/assets/Retax/retax_scene_lupe.webp
}
TOLERANZ = 3.0
SZENE = (1600, 900)
KARTE = (640, 360)
KARTE_MAP = (1440, 1920)
CU = (1600, 900)
WEBP_Q = (82, 80, 78)         # hoechste Qualitaet unter 2x Gruppenmedian (C8-008)
MAX_RUNDEN = 12
KW_MIN, KW_MAX = 0.60, 1.40   # Waerme-Verstaerkung begrenzt: lieber Ziel verfehlen als Farben kippen
SAETT_MAX = 1.25        # Saettigung hoechstens 25 % ueber dem Original: Papier bleibt Papier

# Pakete, deren Ziel ein Unterordner ist (pack_id-Anfang -> Ordner, Farbziel)
OFFICE_ORDNER = {'retax': 'Retax', 'rezeptpruefung': 'Rezeptpruefung', 'rezpr': 'Rezeptpruefung',
                 'doku': 'Dokumentation', 'dokumentation': 'Dokumentation', 'qms': 'QMS', 'office': ''}

# ---------------------------------------------------------------- Messung
def messen(img):
    """img: PIL RGB oder RGBA. Gibt (waerme, saettigung)."""
    im = img.convert('RGBA')
    im.thumbnail((256, 256))
    a = np.array(im)
    m = a[:, :, 3] >= 128
    if not m.any():
        return 0.0, 0.0
    rgb = a[:, :, :3][m].astype(np.float64)
    hsv = np.array(Image.fromarray(a[:, :, :3]).convert('HSV'))[m]
    return float(rgb[:, 0].mean() - rgb[:, 2].mean()), float(hsv[:, 1].mean())

def lila_maske(rgb, alpha=None, streng=True):
    """Lila/Magenta-Reste. streng: Kern des Saums (fuer Zaehlung und als Saat)."""
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    h, s, v = hsv[:, :, 0], hsv[:, :, 1], hsv[:, :, 2]
    if streng:
        m = (h >= 140) & (h <= 160) & (s >= 120) & (v >= 100)
    else:
        m = (h >= 125) & (h <= 170) & (s >= 35) & (v >= 25)
    if alpha is not None:
        m &= alpha >= 128
    return m

def lila_zaehlen(img):
    """Zaehlung auf 512 px wie in Review C8-005."""
    im = img.convert('RGBA')
    im.thumbnail((512, 512))
    a = np.array(im)
    return int(lila_maske(a[:, :, :3], a[:, :, 3]).sum())

# ---------------------------------------------------------------- Farbkorrektur
def _lut(k):
    return np.clip(np.arange(256, dtype=np.float64) * k, 0, 255).astype(np.uint8)

def _lut_licht(k):
    """Verstaerkung mit Lichterschutz: ab 150 laeuft sie gegen 1 aus,
    damit Weiss weiss bleibt (sonst kippen Papier und Lampen ins Blaue)."""
    x = np.arange(256, dtype=np.float64)
    schutz = np.clip((255 - x) / 105.0, 0, 1)
    return np.clip(x + (x * k - x) * schutz, 0, 255).astype(np.uint8)

def anwenden(rgb, ks, kw):
    """Saettigung (Faktor ks) und Waerme (Faktor kw), beide im HSV-Raum, Farbton bleibt.
    R-B einer Farbe ist V*S/255: die Ueberfaerbung sinkt also mit S und mit der
    Helligkeit V der farbigen Flaechen. kw skaliert darum V, gewichtet mit der
    Saettigung des Pixels: Weiss, Grau und Lampenlicht bleiben, wie sie sind,
    und der Farbton kippt weder nach Mauve noch nach Oliv."""
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    h = hsv[:, :, 0].astype(np.float32)
    # Bernstein/Gold (PLAN: einzige Akzentfarbe) weitgehend schonen: Farbton 38-54 Grad
    bern = 0.7 * np.clip(np.minimum(h - 17.0, 29.0 - h) / 2.0, 0, 1)
    if abs(ks - 1) > 1e-4:
        s = hsv[:, :, 1].astype(np.float32)
        hsv[:, :, 1] = np.clip(s * (ks + (1.0 - ks) * bern) + 0.5, 0, 255).astype(np.uint8)
    if abs(kw - 1) > 1e-4:
        gew = hsv[:, :, 1].astype(np.float32) / 255.0 * (1.0 - bern)
        v = hsv[:, :, 2].astype(np.float32)
        hsv[:, :, 2] = np.clip(v * (1.0 + (kw - 1.0) * gew) + 0.5, 0, 255).astype(np.uint8)
    return cv2.cvtColor(hsv, cv2.COLOR_HSV2RGB)

def _messen_arr(rgb, maske):
    r = rgb[:, :, 0][maske].astype(np.float64); b = rgb[:, :, 2][maske].astype(np.float64)
    s = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)[:, :, 1][maske].astype(np.float64)
    return r.mean() - b.mean(), s.mean()

def farbkorrektur(img, ziel):
    """Messen -> verschieben -> neu messen. Gesucht werden Saettigungsfaktor und
    Waermefaktor auf dem 256-px-Bild (Raster grob, dann fein), danach einmal auf
    das volle Bild angewendet und nachgemessen. Gibt (bild, vorher, nachher, erreicht)."""
    tw, ts0 = ziel
    alpha = img.getchannel('A') if img.mode == 'RGBA' else None
    vorher = messen(img)
    ts = min(ts0, vorher[1] * SAETT_MAX)      # blasse Bilder nicht kuenstlich einfaerben
    klein = img.convert('RGBA'); klein.thumbnail((256, 256))
    ka = np.array(klein); km = ka[:, :, 3] >= 128; krgb = np.ascontiguousarray(ka[:, :, :3])
    def kosten(ks, kw):
        w, s = _messen_arr(anwenden(krgb, ks, kw), km)
        # sanfte Eingriffe bevorzugen, damit Farben nicht kippen
        return (w - tw) ** 2 + (s - ts) ** 2 + 40 * np.log(kw) ** 2, w, s
    best = None
    for ks in np.arange(0.40, 1.601, 0.05):
        for kw in np.arange(KW_MIN, KW_MAX + 1e-9, 0.025):
            c = kosten(ks, kw)
            if best is None or c[0] < best[0]:
                best = (c[0], ks, kw)
    _, ks0, kw0 = best
    for ks in np.arange(ks0 - 0.05, ks0 + 0.0501, 0.01):
        for kw in np.arange(kw0 - 0.025, kw0 + 0.0251, 0.005):
            if not (KW_MIN <= kw <= KW_MAX) or ks <= 0:
                continue
            c = kosten(ks, kw)
            if c[0] < best[0]:
                best = (c[0], ks, kw)
    _, ks, kw = best
    rgb = anwenden(np.array(img.convert('RGB')), ks, kw)
    out = Image.fromarray(rgb)
    if alpha is not None:
        out = out.convert('RGBA'); out.putalpha(alpha)
    nachher = messen(out)
    erreicht = abs(nachher[0] - tw) <= TOLERANZ and abs(nachher[1] - ts0) <= TOLERANZ
    return out, vorher, nachher, erreicht

# ---------------------------------------------------------------- Freistellen und Lila
def freistellen(img):
    """Transparente Figur, auf die Figur zugeschnitten. Gibt (RGBA, lila_vorher, lila_nachher)."""
    im = img.convert('RGBA')
    a = np.array(im)
    rgb = a[:, :, :3].copy(); al = a[:, :, 3].copy()
    if (al < 250).mean() < 0.02:          # keine echte Transparenz: Magenta #FF00FF ausstanzen
        d = np.sqrt(((rgb.astype(np.int32) - (255, 0, 255)) ** 2).sum(axis=2))
        al = np.clip((d - 60) * 255.0 / 80, 0, 255).astype(np.uint8)
    vorher = lila_zaehlen(Image.fromarray(np.dstack([rgb, al])))
    rgb, al = lila_entfernen(rgb, al)
    # kleine Inseln (Rauschen im Hintergrund) weg, nur Komponenten > 0.5 % behalten
    n, lab, st, _ = cv2.connectedComponentsWithStats((al >= 128).astype(np.uint8), 8)
    if n > 2:
        keep = np.zeros(n, bool); keep[1:] = st[1:, cv2.CC_STAT_AREA] >= 0.005 * al.size
        al[~keep[lab] & (al >= 128)] = 0
    out = Image.fromarray(np.dstack([rgb, al]))
    bbox = Image.fromarray(al).point(lambda x: 255 if x >= 16 else 0).getbbox()
    if bbox:
        out = out.crop(bbox)
    return out, vorher, lila_zaehlen(out)

def lila_entfernen(rgb, al=None):
    """Entfaerbt Magenta-Saum. Mit Alpha: am Rand transparent machen, sonst neutralisieren."""
    rgb = rgb.copy()
    strong = lila_maske(rgb, al, True)
    if al is not None:
        rand = cv2.dilate((al < 250).astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
        saat = strong | (rand & lila_maske(rgb, al, False))
    else:
        saat = strong
    if not saat.any():
        return rgb, al
    zone = cv2.dilate(saat.astype(np.uint8), np.ones((25, 25), np.uint8)) > 0
    weich = zone & lila_maske(rgb, None, False)
    r = rgb[:, :, 0].astype(np.int16); g = rgb[:, :, 1].astype(np.int16); b = rgb[:, :, 2].astype(np.int16)
    ueber = np.clip(np.minimum(r, b) - g, 0, 255)
    rgb[:, :, 0] = np.where(weich, np.clip(r - ueber, 0, 255), r).astype(np.uint8)
    rgb[:, :, 2] = np.where(weich, np.clip(b - ueber, 0, 255), b).astype(np.uint8)
    if al is not None:
        al = al.copy()
        al[strong & (al < 250)] = 0           # reiner Magenta-Saum am Rand faellt weg
    return rgb, al

# ---------------------------------------------------------------- Zuschnitt
def fuellen(img, size):
    """Auf Seitenverhaeltnis mittig zuschneiden, dann auf size verkleinern."""
    return ImageOps.fit(img, size, Image.LANCZOS, centering=(0.5, 0.5))

def nahaufnahme(figur, hintergrund):
    """Figur (RGBA, zugeschnitten) auf weichgezeichnete Theke brennen."""
    W, H = CU
    bg = fuellen(hintergrund.convert('RGB'), (W, H))
    z = 1.2
    bg = bg.resize((int(W * z), int(H * z)), Image.LANCZOS)
    l = (bg.width - W) // 2; t = (bg.height - H) // 2
    bg = np.array(bg.crop((l, t, l + W, t + H)))
    q = cv2.resize(bg, (W // 4, H // 4), interpolation=cv2.INTER_AREA)
    q = cv2.GaussianBlur(q, (0, 0), 7)
    bg = cv2.resize(q, (W, H), interpolation=cv2.INTER_LINEAR)
    s = 0.6 * W / figur.width
    f = figur.resize((max(1, int(figur.width * s)), max(1, int(figur.height * s))), Image.LANCZOS)
    out = Image.fromarray(bg)
    out.paste(f, ((W - f.width) // 2, int(0.015 * H)), f)
    return out

# ---------------------------------------------------------------- Lauf-Blaetter
LAUF_GROESSE = 1024        # wie cus_inhal_*: 1024 x 1024, 3 x 3 Bilder
LAUF_KOPF = 0.18           # Anker = Mitte der oberen 18 % der Figur

def lauf_freistellen(img):
    """Magenta weg, Saum entfaerbt, Rauschen weg. Blatt bleibt ganz (kein Zuschnitt).
    Gibt (RGBA 1024 x 1024, lila_vorher, lila_nachher)."""
    im = img.convert('RGBA')
    if im.width != im.height:                    # quadratisch auffuellen, nichts abschneiden
        s = max(im.size)
        a0 = np.array(im)
        echt = (a0[:, :, 3] < 250).mean() >= 0.02
        bg = Image.new('RGBA', (s, s), (0, 0, 0, 0) if echt else (255, 0, 255, 255))
        bg.paste(im, ((s - im.width) // 2, (s - im.height) // 2))
        im = bg
    if im.width != LAUF_GROESSE:
        im = im.resize((LAUF_GROESSE, LAUF_GROESSE), Image.LANCZOS)
    a = np.array(im)
    rgb = a[:, :, :3].copy(); al = a[:, :, 3].copy()
    if (al < 250).mean() < 0.02:
        d = np.sqrt(((rgb.astype(np.int32) - (255, 0, 255)) ** 2).sum(axis=2))
        al = np.clip((d - 60) * 255.0 / 80, 0, 255).astype(np.uint8)
    vorher = lila_zaehlen(Image.fromarray(np.dstack([rgb, al])))
    rgb, al = lila_entfernen(rgb, al)
    n, lab, st, _ = cv2.connectedComponentsWithStats((al >= 128).astype(np.uint8), 8)
    if n > 1:                                    # Krümel unter 0,05 % weg
        keep = np.zeros(n, bool); keep[1:] = st[1:, cv2.CC_STAT_AREA] >= 0.0005 * al.size
        al[~keep[lab] & (al >= 128)] = 0
    al[al < 16] = 0
    out = Image.fromarray(np.dstack([rgb, al]))
    return out, vorher, lila_zaehlen(out)

def lauf_bilder(blatt):
    """Findet die Einzelbilder. Gibt Liste [x,y,w,h,anker] in Lesereihenfolge (oder Liste anderer Laenge)."""
    al = np.array(blatt)[:, :, 3]
    maske = (al >= 16).astype(np.uint8)
    # Teile einer Figur (Tasche, Babyschale, Füße) zusammenfassen
    zus = cv2.dilate(maske, np.ones((15, 15), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(zus, 8)
    teile = []
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] < 0.004 * al.size:
            continue
        m = (lab == i) & (maske > 0)
        ys, xs = np.nonzero(m)
        if len(ys) == 0:
            continue
        x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
        h = y1 - y0 + 1
        kopf = m[y0:y0 + max(1, int(round(h * LAUF_KOPF)))]
        kx = np.nonzero(kopf)[1]
        anker = round(float(kx.mean()), 1) if len(kx) else (x0 + x1) / 2.0
        teile.append([int(x0), int(y0), int(x1 - x0 + 1), int(h), anker])
    if len(teile) != 9:
        return teile
    # in drei Reihen ordnen
    teile.sort(key=lambda t: t[1] + t[3] / 2)
    reihen = [sorted(teile[i:i + 3], key=lambda t: t[0]) for i in (0, 3, 6)]
    return [t for r in reihen for t in r]

# ---------------------------------------------------------------- WebP
def bpp_median(muster):
    werte = []
    for p in muster:
        try:
            with Image.open(p) as im:
                werte.append(os.path.getsize(p) / (im.width * im.height))
        except Exception:
            pass
    return statistics.median(werte) if werte else None

def webp(img, grenze_bpp=None):
    """Gibt (bytes, qualitaet, ueber_grenze)."""
    letzte = None
    for q in WEBP_Q:
        buf = io.BytesIO()
        img.save(buf, 'WEBP', quality=q, method=6)
        data = buf.getvalue(); letzte = (data, q)
        if grenze_bpp is None or len(data) / (img.width * img.height) <= grenze_bpp:
            return data, q, False
    return letzte[0], letzte[1], True

# ---------------------------------------------------------------- Namen
RX_VER = re.compile(r'_v(\d{3})$')
RX_LAUF = re.compile(r'^PCG_LAUF_CUS(\d{3})_([A-Za-z0-9]+)_(down|side|up)$', re.I)

def stamm(name):
    st = os.path.splitext(os.path.basename(name))[0].strip()
    st = re.sub(r'\s*\(\d+\)$', '', st)          # "Name (1).png" vom Herunterladen
    st = re.sub(r'\s+', '_', st)
    return RX_VER.sub('', st)

def naechste_version(ordner, st):
    hoch = 0
    for p in glob.glob(os.path.join(ordner, st + '_v[0-9][0-9][0-9].*')):
        m = RX_VER.search(os.path.splitext(os.path.basename(p))[0])
        if m:
            hoch = max(hoch, int(m.group(1)))
    return '%s_v%03d.webp' % (st, hoch + 1)

def art(st):
    """Art der Datei aus dem Namen."""
    u = st.upper()
    if RX_LAUF.match(st):
        return 'LAUF'
    if '_CHR_' in u and re.search(r'_P0[1-7]_', u):
        return 'POSE'
    if '_CARD_' in u:
        return 'KARTE'
    if u.startswith('PCG_MAP_') or u.startswith('MAP_'):
        return 'MAP'
    m = re.search(r'_SCN_[A-Z0-9]+_([A-Z])_', u)      # A-D eigene Ziele, E-Z wie B
    if m:
        return 'SZENE_' + m.group(1)
    if '_BR_' in u or 'BERATUNG' in u:
        return 'BERATUNG'
    if '_DET_' in u or '_PKG_' in u:
        return 'DETAIL'
    return 'SONST'

# ---------------------------------------------------------------- Paketmodus
class Abbruch(Exception):
    pass

def kb(n):
    return '%.1f MB' % (n / 1e6) if n >= 1e6 else '%d KB' % round(n / 1e3)

def paket(pack_dir):
    pack_id = os.path.basename(pack_dir.rstrip('/'))
    heute = datetime.date.today().strftime('%d.%m.%Y')
    zeilen = ['%s · %s' % (pack_id, heute), '']
    office = next((v for k, v in OFFICE_ORDNER.items() if pack_id.lower().startswith(k)), None)
    ziel_ordner = os.path.join(ASSETS, office) if office is not None else ASSETS
    stage = tempfile.mkdtemp(prefix='pc_assets_')
    try:
        dateien = sorted(f for f in glob.glob(os.path.join(pack_dir, '*')) if os.path.isfile(f)
                         and not os.path.basename(f).startswith('.'))
        if not dateien:
            raise Abbruch('Der Ordner ist leer.')
        bilder = {}
        for f in dateien:
            try:
                with Image.open(f) as im:
                    im.load()
                    im = ImageOps.exif_transpose(im)
                    if im.mode not in ('RGB', 'RGBA'):
                        im = im.convert('RGBA' if 'A' in im.getbands() or 'transparency' in im.info else 'RGB')
                    bilder[f] = im.copy()
            except Exception:
                raise Abbruch('Die Datei %s ist kein Bild.' % os.path.basename(f))
        ausgabe = []          # (zielname, bytes)
        posen = {}; szenen = {}
        n_posen = 0
        atlas = {}            # Lauf-Blaetter: key -> richtung -> {src, frames}
        cust = os.path.join(ASSETS, 'cust')
        for f, im in bilder.items():
            st = stamm(f); a = art(st)
            if a == 'LAUF':
                m = RX_LAUF.match(st)
                key, richtung = m.group(2).lower(), m.group(3).lower()
                blatt, lv, ln = lauf_freistellen(im)
                fr = lauf_bilder(blatt)
                if len(fr) != 9:
                    raise Abbruch('Im Lauf-Blatt %s habe ich %d Einzelbilder gefunden statt 9.' % (os.path.basename(f), len(fr)))
                name = naechste_version(cust, 'cus_%s_%s' % (key, richtung))
                data, q, _ = webp(blatt)
                ausgabe.append(('cust/' + name, data))
                atlas.setdefault(key, {})[richtung] = {'src': 'assets/cust/' + name, 'frames': fr}
                zeilen.append('%s Lauf %s %s · 9 Einzelbilder · Lila-Reste %d ← %d' % (
                    '✓' if ln == 0 else '⚠', key, richtung, ln, lv))
                continue
            if a == 'POSE':
                fig, lv, ln = freistellen(im)
                posen[st] = fig
                data, q, _ = webp(fig)
                ausgabe.append((naechste_version(ziel_ordner, st), data))
                n_posen += 1
                if lv or ln:
                    zeilen.append('%s %s · Lila-Reste %d ← %d' % ('✓' if ln == 0 else '⚠', st.split('_')[-2], ln, lv))
                continue
            if a.startswith('SZENE_') or a == 'BERATUNG' or (office is not None and a in ('SONST', 'DETAIL')):
                if a.startswith('SZENE_'):
                    ziel = ZIELE.get(a[-1], ZIELE['B'])
                elif a == 'BERATUNG':
                    ziel = ZIELE['BERATUNG']
                else:
                    ziel = ZIELE['OFFICE']
                bild = fuellen(im.convert('RGB'), SZENE)
                kurz = st.split('_', 3)[-1] if a.startswith('SZENE_') else st
                if a.startswith('SZENE_') and 'NACHT' in st.upper():
                    # Nachtszene: Farbziel wuerde die Nacht zerstoeren, daher nur Groesse und WebP
                    v = messen(bild)
                    zeilen.append('✓ %s · Nachtszene · ohne Farbkorrektur · Wärme %d · Sättigung %d' % (
                        kurz, round(v[0]), round(v[1])))
                else:
                    bild, v, n, ok = farbkorrektur(bild, ziel)
                    zeilen.append('%s %s · Wärme %d ← %d · Sättigung %d ← %d%s' % (
                        '✓' if ok else '⚠', kurz, round(n[0]), round(v[0]), round(n[1]), round(v[1]),
                        '' if ok else ' · Ziel %g/%g nicht erreicht · bitte ansehen' % ziel))
                if a.startswith('SZENE_'):
                    szenen[a[-1]] = bild
                grenze = bpp_median(glob.glob(os.path.join(ziel_ordner, 'PCG_SCN_*.webp' if office is None else '*.webp')))
                data, q, zuviel = webp(bild, 2 * grenze if grenze else None)
                if zuviel:
                    zeilen.append('⚠ %s · schwerer als 2× Gruppenmedian' % kurz)
                ausgabe.append((naechste_version(ziel_ordner, st), data))
                continue
            if a == 'MAP':
                bild = fuellen(im.convert('RGB'), KARTE_MAP)
                data, q, _ = webp(bild)
                ausgabe.append((naechste_version(ziel_ordner, st), data))
                zeilen.append('✓ %s · 1440×1920 · ohne Farbziel' % st)
                continue
            if a == 'KARTE':
                bild = fuellen(im.convert('RGB'), KARTE)
                data, q, _ = webp(bild)
                ausgabe.append((naechste_version(ziel_ordner, st), data))
                zeilen.append('✓ %s · Karte geliefert (nicht abgeleitet)' % st)
                continue
            # Detail, Packung, Sonstiges: nur WebP, hoechstens 1600 breit
            bild = im.copy()
            if bild.width > SZENE[0]:
                bild = bild.resize((SZENE[0], round(bild.height * SZENE[0] / bild.width)), Image.LANCZOS)
            data, q, _ = webp(bild)
            ausgabe.append((naechste_version(ziel_ordner, st), data))
            zeilen.append('✓ %s · ohne Farbziel' % st)

        if n_posen:
            zeilen.insert(2, '✓ Posen · transparent · %d Dateien' % n_posen)

        # ----- Ableitungen: vier Nahaufnahmen aus P04-P07, Karte aus A
        cu_posen = {k: v for k, v in posen.items() if re.search(r'_P0[4-7]_', k)}
        if cu_posen:
            hg = szenen.get('B') or szenen.get('C') or szenen.get('A')
            if hg is None:
                raise Abbruch('Ich habe keine Szene B_COUNTER gefunden, also konnte ich die Nahaufnahmen nicht brennen.')
            for k, fig in sorted(cu_posen.items()):
                cu_st = k.replace('_CHR_', '_CU_', 1)
                bild = nahaufnahme(fig, hg)
                grenze = bpp_median(glob.glob(os.path.join(ASSETS, 'PCG_CU_*.webp')))
                data, q, _ = webp(bild, 2 * grenze if grenze else None)
                ausgabe.append((naechste_version(ASSETS, cu_st), data))
            zeilen.append('✓ %d Nahaufnahmen gebrannt' % len(cu_posen))
        pack_nr = None
        for f in bilder:
            m = re.search(r'CUS(\d{3})', os.path.basename(f).upper())
            if m:
                pack_nr = m.group(1); break
        hat_karte = any('_CARD_' in z.upper() for z, _ in ausgabe)
        if pack_nr and not hat_karte and (szenen or posen):
            if 'A' not in szenen:
                raise Abbruch('Ich habe A_ENTRANCE nicht gefunden, also konnte ich die Karte nicht ableiten.')
            bild = fuellen(szenen['A'], KARTE)
            data, q, _ = webp(bild)
            ausgabe.append((naechste_version(ASSETS, 'PCG_CARD_CUS%s' % pack_nr), data))
            zeilen.append('✓ Karte aus A_ENTRANCE abgeleitet')

        # Namenskollisionen innerhalb des Pakets
        namen = [z for z, _ in ausgabe]
        if len(set(namen)) != len(namen):
            raise Abbruch('Zwei Dateien ergeben denselben Namen: %s' % ', '.join(sorted({n for n in namen if namen.count(n) > 1})))
        # ----- alles bereit: erst jetzt schreiben
        os.makedirs(ziel_ordner, exist_ok=True)
        if atlas:
            os.makedirs(cust, exist_ok=True)
        summe = 0
        def ordner_fuer(name):
            if name.startswith('cust/') or name.startswith('PCG_CU_') or name.startswith('PCG_CARD_'):
                return ASSETS
            return ziel_ordner
        for name, data in ausgabe:
            with open(os.path.join(stage, name.replace('/', '__')), 'wb') as fh:
                fh.write(data)
            summe += len(data)
        for name, _ in ausgabe:
            shutil.move(os.path.join(stage, name.replace('/', '__')), os.path.join(ordner_fuer(name), name))
        zeilen.append('✓ %d Dateien · zusammen %s' % (len(ausgabe), kb(summe)))
        zeilen.append('')
        zeilen.append('Neue Dateien:')
        zeilen += ['- `%s`' % n for n in sorted(namen)]
        if atlas:
            zeilen += ['', 'PC_CUSTOMER_ATLASES (zum Kopieren in index.html):', '', '```']
            for key in sorted(atlas):
                teile = ['"%s":{"src":"%s","frames":%s}' % (r, atlas[key][r]['src'],
                         json.dumps(atlas[key][r]['frames'], separators=(',', ':')))
                         for r in ('down', 'side', 'up') if r in atlas[key]]
                zeilen.append('"%s":{%s}' % (key, ','.join(teile)))
            zeilen.append('```')
        shutil.rmtree(pack_dir)
        ok = True
    except Abbruch as e:
        zeilen = ['%s · %s' % (pack_id, heute), '', '✖ Nichts hochgeladen. ' + str(e),
                  'Der Ordner _raw/%s/ bleibt unverändert. Korrigieren und erneut hochladen.' % pack_id]
        ok = False
    finally:
        shutil.rmtree(stage, ignore_errors=True)
    with open(os.path.join(RAW, 'REPORT_%s.md' % pack_id), 'w', encoding='utf-8') as fh:
        fh.write('\n'.join(arabisch(zeilen)) + '\n')
    return ok

# Bericht fuer Ammar auf Arabisch (einfache Sprache)
UEBERSETZUNG = [
    ('✓ Posen · transparent · %d Dateien', None),
]
def arabisch(zeilen):
    rep = [
        (r'^✓ Posen · transparent · (\d+) Dateien$', r'✓ P01–P07 · شفافة · \1 ملفات'),
        (r'Lila-Reste (\d+) ← (\d+)', r'بكسلات أرجوانية \2 ← \1'),
        (r'Wärme (\d+) ← (\d+)', r'الدفء \2 ← \1'),
        (r'Sättigung (\d+) ← (\d+)', r'التشبّع \2 ← \1'),
        (r' · Ziel (\S+) nicht erreicht · bitte ansehen', r' · لم يبلغ الهدف \1 · انظر إليها'),
        (r'schwerer als 2× Gruppenmedian', 'أثقل من ضعف وسيط المجموعة'),
        (r'1440×1920 · ohne Farbziel', '1440×1920 · بلا هدف لوني'),
        (r'Karte geliefert \(nicht abgeleitet\)', 'بطاقة جاهزة (لم تُشتقّ)'),
        (r' · ohne Farbziel$', ' · بلا هدف لوني'),
        (r'^✓ (\d+) Nahaufnahmen gebrannt$', r'✓ \1 لقطات قريبة محروقة'),
        (r'^✓ Karte aus A_ENTRANCE abgeleitet$', '✓ بطاقة مشتقّة من A_ENTRANCE'),
        (r'^✓ (\d+) Dateien · zusammen (.*)$', r'✓ \1 ملفاً · المجموع \2'),
        (r'^Neue Dateien:$', 'الملفات الجديدة:'),
        (r'^✖ Nichts hochgeladen\. ', '✖ لم يُرفع شيء. '),
        (r'Der Ordner _raw/(\S+)/ bleibt unverändert\. Korrigieren und erneut hochladen\.', r'المجلد _raw/\1/ بقي كما هو. صحّح وارفع من جديد.'),
        (r'Der Ordner ist leer\.', 'المجلد فارغ.'),
        (r'Die Datei (.+) ist kein Bild\.', r'الملف \1 ليس صورة.'),
        (r'Ich habe keine Szene B_COUNTER gefunden, also konnte ich die Nahaufnahmen nicht brennen\.', 'لم أجد B_COUNTER فلم أستطع حرق اللقطات القريبة.'),
        (r'Ich habe A_ENTRANCE nicht gefunden, also konnte ich die Karte nicht ableiten\.', 'لم أجد A_ENTRANCE فلم أستطع اشتقاق البطاقة.'),
        (r'Zwei Dateien ergeben denselben Namen: ', 'ملفان يعطيان الاسم نفسه: '),
        (r'Lauf (\S+) (down|side|up) · 9 Einzelbilder', r'المشي \1 \2 · 9 لقطات'),
        (r'Im Lauf-Blatt (.+) habe ich (\d+) Einzelbilder gefunden statt 9\.', r'في ورقة المشي \1 وجدتُ \2 لقطات بدلاً من 9.'),
        (r' · Nachtszene · ohne Farbkorrektur · ', ' · مشهد ليلي · دون تصحيح لوني · '),
        (r'Wärme (\d+) · Sättigung (\d+)$', r'الدفء \1 · التشبّع \2'),
        (r'^PC_CUSTOMER_ATLASES \(zum Kopieren in index\.html\):$', 'PC_CUSTOMER_ATLASES (للنسخ إلى index.html):'),
    ]
    def zahl(m):
        n = int(m.group(1))
        return '✓ ' + ('ملفان' if n == 2 else 'ملف واحد' if n == 1 else '%d ملفات' % n if n <= 10 else '%d ملفاً' % n)
    out = []
    for z in zeilen:
        for a, b in rep:
            z = re.sub(a, b, z)
        z = re.sub(r'^✓ (\d+) ملفاً', zahl, z)
        out.append(z)
    return out

# ---------------------------------------------------------------- Korrekturmodus
def fix(modus, dateien, report):
    dateien = [d for d in dateien if os.path.isfile(d)]
    grenze = None
    if modus != 'magenta':
        grenze = bpp_median(dateien)
    zeilen = ['Korrektur · %s · %d Dateien' % (modus, len(dateien)), '',
              '| Datei | Wärme vorher → nachher | Sättigung vorher → nachher | Lila vorher → nachher | KB vorher → nachher | im Ziel |',
              '|---|---|---|---|---|---|']
    alle = []
    for f in dateien:
        with Image.open(f) as im:
            im.load(); img = im.convert('RGBA' if im.mode == 'RGBA' else 'RGB')
        alt = os.path.getsize(f)
        lv = lila_zaehlen(img) if modus == 'magenta' else 0; v = messen(img)
        if modus == 'magenta':
            a = np.array(img.convert('RGBA'))
            rgb, al = lila_entfernen(a[:, :, :3], a[:, :, 3] if img.mode == 'RGBA' else None)
            neu = Image.fromarray(rgb) if al is None else Image.fromarray(np.dstack([rgb, al]))
            n = messen(neu); ok = lila_zaehlen(neu) == 0
        else:
            ziel = ZIELE[modus.upper()] if modus.upper() in ZIELE else ZIELE['OFFICE']
            neu, v, n, ok = farbkorrektur(img, ziel)
        data, q, zuviel = webp(neu, 2 * grenze if grenze else None)
        with open(f, 'wb') as fh:
            fh.write(data)
        ln = lila_zaehlen(neu) if modus == 'magenta' else 0
        alle.append((v, n, lv, ln, alt, len(data), ok))
        zeilen.append('| `%s` | %.1f → %.1f | %.0f → %.0f | %d → %d | %d → %d | %s |' % (
            os.path.relpath(f, ROOT), v[0], n[0], v[1], n[1], lv, ln, alt // 1000, len(data) // 1000, '✓' if ok else '⚠'))
    if alle:
        med = lambda i, j: statistics.median([x[i][j] for x in alle])
        zeilen[1] = ('Median Wärme %.1f → %.1f · Sättigung %.0f → %.0f · im Ziel %d von %d · Lila %d → %d · Größe %s → %s' % (
            med(0, 0), med(1, 0), med(0, 1), med(1, 1), sum(x[6] for x in alle), len(alle),
            sum(x[2] for x in alle), sum(x[3] for x in alle),
            kb(sum(x[4] for x in alle)), kb(sum(x[5] for x in alle))))
    os.makedirs(os.path.dirname(report), exist_ok=True)
    with open(report, 'a', encoding='utf-8') as fh:
        fh.write('\n'.join(zeilen) + '\n\n')
    print(zeilen[1])
    return alle

# ---------------------------------------------------------------- Start
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--fix', choices=['office', 'beratung', 'a', 'b', 'c', 'd', 'magenta'])
    ap.add_argument('--report', default=os.path.join(RAW, 'REPORT_fix.md'))
    ap.add_argument('dateien', nargs='*')
    a = ap.parse_args()
    if a.fix:
        fix(a.fix, a.dateien, a.report)
        return 0
    if not os.path.isdir(RAW):
        print('kein _raw/'); return 0
    # Lose Dateien direkt in _raw/ (Upload vom Handy ohne Unterordner):
    # nach der Nummer im Namen in _raw/cus_<nnn>/ einsortieren
    for f in glob.glob(os.path.join(RAW, '*')):
        if os.path.isfile(f) and not os.path.basename(f).startswith(('REPORT_', '.')) \
                and not f.lower().endswith(('.md', '.txt')):
            m = re.search(r'CUS(\d{3})', os.path.basename(f).upper())
            ziel = os.path.join(RAW, 'cus_%s' % m.group(1) if m else 'paket')
            os.makedirs(ziel, exist_ok=True)
            shutil.move(f, os.path.join(ziel, os.path.basename(f)))
    packs = sorted(d for d in glob.glob(os.path.join(RAW, '*')) if os.path.isdir(d))
    if not packs:
        print('keine Pakete in _raw/'); return 0
    for p in packs:
        print(os.path.basename(p), 'ok' if paket(p) else 'ABBRUCH')
    return 0

if __name__ == '__main__':
    sys.exit(main())
