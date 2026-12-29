#!/usr/bin/env python3
"""Baut game/data/hv_44_ha_nagelpilz.js aus FALL_HV_44_nagelpilz_v2.md (wortgetreu, nur Felder umgesetzt).
Nur fuer Technik, kommt nicht ins Repo."""
import json, re, sys

SRC, OUT = sys.argv[1], sys.argv[2]
md = open(SRC, encoding='utf-8').read()
i_de = md.index('\n# DEUTSCH'); i_en = md.index('\n# ENGLISH'); i_ar = md.index('\n# العربية'); i_bild = md.index('\n## Bildbedarf')
DE, EN, AR = md[i_de:i_en], md[i_en:i_ar], md[i_ar:i_bild]

L = {
 'de': dict(szene='Szene', kunde='Kunde', ich='Ich', weiter='Weiter →', fertig='Fertig →',
            hint3='Fragen übrig: {n}.', ok3='Die richtigen Fragen gestellt', bad3='Wichtige Fragen fehlen',
            oktf='Zettel vollständig', badtf='Lücken im Zettel', zeit='Zeit abgelaufen', merk='Was ich weiß',
            richtig='richtig', titel='Titel', spiel='Titel im Spiel', sit='Situation', pfeil=' → '),
 'en': dict(szene='Scene', kunde='Customer', ich='Me', weiter='Next →', fertig='Done →',
            hint3='Questions left: {n}.', ok3='The right questions', bad3='Important questions missing',
            oktf='Note complete', badtf='Gaps in the note', zeit="Time's up", merk='What I know',
            richtig='right', titel='Title', spiel='Title in game', sit='Situation', pfeil=' → '),
 'ar': dict(szene='المشهد', kunde='الزبون', ich='أنا', weiter='التالي ←', fertig='انتهى ←',
            hint3='الأسئلة المتبقية: {n}.', ok3='الأسئلة الصحيحة', bad3='تنقص أسئلة مهمة',
            oktf='الورقة مكتملة', badtf='ثغرات في الورقة', zeit='انتهى الوقت', merk='ما أعرفه',
            richtig='صحيح', titel='العنوان', spiel='العنوان في اللعبة', sit='الموقف', pfeil=' ← '),
}
QUOTES = [('„', '“'), ('"', '"'), ('«', '»')]
RX_Q = re.compile(r'(„[^“]*“|"[^"]*"|«[^»]*»)')

def unquote(s):
    s = s.strip()
    for a, b in QUOTES:
        if s.startswith(a) and s.endswith(b) and len(s) > 1:
            return s[len(a):-len(b)]
    return s

def zahl(s): return int(s.replace('−', '-').replace('+', ''))

def schritte(text):
    t = re.split(r'^## (?:Schritt|Step|الخطوة) (\d+) · (\w+) · (.+)$', text, flags=re.M)
    return [dict(nr=int(t[k]), mech=t[k + 1], kopf=unquote(re.sub(r'\s*\((?:Wendung|twist|المنعطف)[^)]*\)\s*$', '', t[k + 2].strip())), body=t[k + 3])
            for k in range(1, len(t), 4)]

def feld(body, name):
    m = re.search(r'^' + re.escape(name) + r':\s*(.+)$', body, re.M)
    return m.group(1).strip() if m else None

def merk_parse(s):
    z = []
    for t in s.split(' · '):
        t = t.strip(); warn = False
        for w in ('(warn)', '(تنبيه)'):
            if t.endswith(w):
                warn = True; t = t[:-len(w)].strip()
        lab, val = t.split(': ', 1) if ': ' in t else ('', t)
        z.append([lab, val, 1] if warn else [lab, val])
    return z

def optionen(body, lang, mech):
    opts = []
    for m in re.finditer(r'^- \[([A-D]) · ([^·\]]+) · p (\d+) · tr ([+−\-]?\d+)\] (.+)$((?:\n  - .+)*)', body, re.M):
        o = dict(t=m.group(5).strip(), p=int(m.group(3)), tr=zahl(m.group(4)))
        if m.group(2).strip() == L[lang]['richtig']:
            o['ok'] = True
        for sub in m.group(6).strip().split('\n'):
            sub = sub.strip()
            sub = sub[2:] if sub.startswith('- ') else sub
            if sub.startswith('echo:') or sub.startswith('a:'):
                e = sub.split(':', 1)[1].strip()
                if mech == 'gespraech': o['a'] = e
                else: o['echo'] = unquote(e)
            elif sub.startswith('gefahr:'):
                g, s = sub.split(' · schaden:', 1)
                assert g.strip() == 'gefahr: true'
                o['gefahr'] = True; o['schaden'] = unquote(s.strip())
            elif sub.startswith('h:'):
                h, x = sub[2:].split(' · x:', 1)
                o['h'] = h.strip(); o['x'] = x.strip()
            elif sub:
                raise SystemExit('unbekannt: ' + sub)
        opts.append((m.group(1), o))
    assert len(opts) == 4, (lang, mech, len(opts))
    return opts

def panel_bubble(T, nummer_zusatz, t):
    """Ein Panel als Sprechblase. Nur reine Rede des Kunden geht an 'Kunde', alles andere erzaehlt 'Ich'."""
    if nummer_zusatz:                       # Schlusstext: nur das Zitat
        return dict(who=T['ich'], txt=unquote(RX_Q.search(t).group(1)))
    if t.startswith(T['ich'] + ':'):
        return dict(who=T['ich'], txt=t.split(':', 1)[1].strip())
    m = re.match(r'^([^:„"«.]+): („[^“]*“|"[^"]*"|«[^»]*»)$', t)
    if m:
        name = m.group(1).strip()
        mn = re.match(r'^(?:Herr|Mr|السيد) Voss', name)
        if mn:                               # Rede des Kunden, Zusatz wie ", flüsternd" bleibt
            return dict(who=T['kunde'] + name[mn.end():], txt=unquote(m.group(2)))
        # sonst erzählendes Panel mit Zitat (z. B. er schreibt einen Zettel): ganz als Erzählung
    return dict(who=T['ich'], txt=t)

def blasen_start(bubbles):
    b = [500]
    for x in bubbles:
        b.append(b[-1] + len(re.sub(r'<[^>]+>', '', x['txt'])) * 34 + 800)
    return b

def folge(paare):
    """paare: (bild, Startzeit ms). Erstes Bild sofort; Bild k wechselt zur Startzeit (160 ms Blende davor)."""
    out = []
    for k, (n, t) in enumerate(paare):
        if k + 1 < len(paare):
            nxt = paare[k + 1][1]
            ms = nxt - (paare[k][1] if k else 0) - 160
        else:
            ms = 1800
        out.append((n, ms))
    return out

def bild_zeiten(bubbles, n_bilder):
    """ms je Bild, damit Bild k erscheint, wenn Blase k beginnt (Comic: Start 500 ms, 34 ms/Zeichen, 800 ms Pause; Bildwechsel 160 ms)."""
    b = [500]
    for x in bubbles:
        b.append(b[-1] + len(re.sub(r'<[^>]+>', '', x['txt'])) * 34 + 800)
    ms = [b[1] - 160] + [b[k + 1] - b[k] - 160 for k in range(1, n_bilder - 1)] + [1800]
    return ms

def kunde_split(s):
    """'„Aua!“ Etwas sanfter.' -> {k:'Aua!', i:'Etwas sanfter.'}; ohne Zitat -> {i:s}"""
    s = s.strip()
    m = re.match(r'^(„[^“]*“|"[^"]*"|«[^»]*»)\s*(.*)$', s)
    if m:
        o = dict(k=unquote(m.group(1)))
        if m.group(2).strip(): o['i'] = m.group(2).strip()
        return o
    return dict(i=s)

def boxen(body, lang):
    out = []
    for m in re.finditer(r'^- \[(\d) · ([^·\]]+) · p (\d+) · tr ([+−\-]?\d+)\] \*\*(.+?)\*\* · (.+)$((?:\n  - .+)*)', body, re.M):
        o = dict(n=m.group(5).strip(), s=m.group(6).strip(), col='#16B8A6', p=int(m.group(3)), tr=zahl(m.group(4)))
        if m.group(2).strip() == L[lang]['richtig']: o['ok'] = True
        for sub in m.group(7).strip().split('\n'):
            sub = sub.strip(); sub = sub[2:] if sub.startswith('- ') else sub
            if sub.startswith('echo:'): o['echo'] = unquote(sub.split(':', 1)[1].strip())
            elif sub.startswith('gefahr:'):
                g, x = sub.split(' · schaden:', 1); assert g.strip() == 'gefahr: true'
                o['gefahr'] = True; o['schaden'] = unquote(x.strip())
            elif sub.startswith('h:'):
                h, x = sub[2:].split(' · x:', 1); o['h'] = h.strip(); o['x'] = x.strip()
            elif sub: raise SystemExit('box unbekannt: ' + sub)
        out.append(o)
    assert len(out) == 6, (lang, len(out))
    return out


KPRE = ('Kunde:', 'Customer:', 'الزبون:')
def kunde_text(s):
    s = s.strip()
    if s in ('–', '-', ''): return ''
    for p in KPRE:
        if s.startswith(p):
            return kunde_split(s[len(p):].strip())
    return dict(i=s)

def connect(b, lang, kicker, titel):
    rows = re.findall(r'^\| (\d+) \| (.+?) \| (.+?) \|$', b, re.M)
    assert len(rows) == 10, rows
    items = []
    for nr, n, s_ in rows:
        k = int(nr)
        nn = n.strip()
        if lang == 'ar' and k <= 5: nn = '<bdi lang="de" dir="ltr">%s</bdi>' % nn
        it = dict(n=nn, s=s_.strip(), col='#0F7F72' if k <= 5 else '#6A4C93')
        if k <= 5: it['img'] = '@m%d' % k
        items.append(it)
    paare = re.findall(r'^- (?:Paar|Pair|الزوج) (\d+)–(\d+): (.+)$', b, re.M)
    assert len(paare) == 5
    pairs = [[int(x) - 1, int(y) - 1, t.strip()] for x, y, t in paare]
    assert [p[:2] for p in pairs] == [[0, 6], [1, 9], [2, 8], [3, 5], [4, 7]], pairs
    prog = feld(b, 'progress'); prog, per = prog.split(' · per ')
    m = re.search(r'^okH: (.+) · badH: (.+)$', b, re.M)
    return dict(scene='S:e', kicker=kicker, progress=prog.strip(), title=titel, hint=feld(b, 'hint'),
                okH=m.group(1).strip(), badH=m.group(2).strip(), per=int(per), expl=feld(b, 'expl'), items=items, pairs=pairs)

def ul(s): return '<ul class="ng-li">' + ''.join('<li>%s</li>' % x.strip() for x in s.split(' · ')) + '</ul>'

def nagel(b, lang, kicker, titel):
    blocks = re.split(r'^\*\*(.+?)\*\* · p (\d+)$', b, flags=re.M)
    wege = []; tpl = None
    for k in range(1, len(blocks) - 1, 3):
        kopf, p, body = blocks[k], int(blocks[k + 1]), blocks[k + 2]
        nummer, rest = kopf.split(' · ', 1)
        name, mittel = rest.split(': ', 1)
        if tpl is None:
            z = re.findall(r'\d', nummer); assert z == ['1', '3'], nummer
            tpl = nummer.replace('1', '{a}', 1).replace('3', '{b}', 1)
        teile = []
        for r in re.findall(r'^\| `(\w+)` \| (.+?) \| (.+?) \| (.+?) \| (.+?) \| (.+?) \|$', body, re.M):
            typ, nm, say, hello, ok, x = [q.strip() for q in r]
            teile.append(dict(typ=typ, name=nm, say=say, hello=kunde_text(hello), ok=kunde_text(ok), x=kunde_text(x)))
        wege.append(dict(name=name.strip(), mittel=mittel.strip(), p=p, teile=teile))
    assert [len(w['teile']) for w in wege] == [4, 3, 4], [len(w['teile']) for w in wege]
    bl = [x.split(': ', 1)[1] for x in re.findall(r'^- (.+)$', b, re.M) if ': ' in x]
    zeiten = bl[0].split(' · ')
    return dict(kicker=kicker, title=titel, intro='@g', nagel=tpl, wege=wege, morgen=zeiten[0].strip(), abend=zeiten[1].strip(),
                zeig=bl[1].strip(), okH=bl[2].strip(), expl=ul(feld(b, 'expl')), geo=1, zeh=1, zehTeil=1, werkzeug=1)

SPOTS = {'matte': [470, 858, 190, 62], 'tuch': [150, 370, 78, 130], 'socken': [800, 872, 88, 56], 'schuhe': [150, 880, 120, 60], 'schlappen': [842, 430, 84, 86], 'zehen': [610, 508, 74, 62]}
NO = {'ente': [400, 640, 58, 50], 'radio': [590, 250, 84, 56], 'pflanze': [866, 196, 72, 96]}

def versteck(b, lang, kicker, titel):
    bl = re.findall(r'^- (.+)$', b, re.M)
    say = bl[0].split(': ', 1)[1].strip(); hello = kunde_text(bl[1].split(': ', 1)[1])
    cnt = bl[2].split(': ', 1)[1].strip(); assert cnt.startswith('0 '), cnt; cnt = cnt[2:]
    spots = []
    for r in re.findall(r'^\| `(\w+)` \| (.+?) \| (.+?) \|$', b, re.M):
        i, n, t = [q.strip() for q in r]; x, y, rx, ry = SPOTS[i]
        spots.append(dict(id=i, n=n, t=t, x=x, y=y, rx=rx, ry=ry))
    assert len(spots) == 6
    no = []
    for line in bl:
        m = re.match(r'^[^`]+`(\w+)`: (.+)$', line)
        if m and m.group(1) in NO:
            x, y, rx, ry = NO[m.group(1)]; t = kunde_text(m.group(2))
            no.append(dict(id=m.group(1), t=t if 'k' in t else t['i'], x=x, y=y, rx=rx, ry=ry))
    assert len(no) == 3
    okH = [x for x in bl if x.startswith('okH:')][0].split(': ', 1)[1].strip()
    return dict(kicker=kicker, title=titel, p=30, intro='@foto', img='@bad', say=say, hello=hello, cnt=cnt, spots=spots, no=no, okH=okH, expl=ul(feld(b, 'expl')))
def bauen(text, lang):
    T = L[lang]; steps = []
    for s in schritte(text):
        b, nr, mech = s['body'], s['nr'], s['mech']
        kick = feld(b, 'Kicker')
        kicker = '%s %d · %s' % (T['szene'], nr, kick if kick else s['kopf'])
        titel = feld(b, T['titel'])
        if mech == 'comic':
            panels = re.findall(r'^- (?:Panel|اللوحة) (\d)( \([^)]*\))?: (.+)$', b, re.M)
            d = dict(kicker='%s %d · %s' % (T['szene'], nr, s['kopf']), title=feld(b, T['spiel']),
                     cta=T['weiter'] if nr == 1 else T['fertig'])
            d['bubbles'] = [panel_bubble(T, z, t) for _, z, t in panels]
            st = blasen_start(d['bubbles'])
            if nr == 1:   # A zu Panel 1, B ab Panel 2
                d['visual'] = folge([('a', st[0]), ('b', st[1])])
            else:         # I Panel 1, J Panel 2 und 3, 04_MEDAILLE Panel 4, K Panel 5
                d['visual'] = folge([('i', st[0]), ('j', st[1]), ('medaille', st[3]), ('k', st[4])])
        elif mech == 'ask3':
            rows = re.findall(r'^\| (.+?) \| (\d+) \| (.+?) \|$', b, re.M)
            qs = [dict(q=q.strip(), a=a.strip(), val=int(v)) for q, v, a in rows if not q.startswith(('Frage', 'Question', 'السؤال'))]
            assert len(qs) == 6
            d = dict(kicker=kicker, title=titel, scene='S:b', hint=T['hint3'], pick=3, goodVal=10,
                     okH=T['ok3'], badH=T['bad3'], questions=qs, expl=feld(b, 'expl'))
        elif mech in ('gespraech', 'mcq'):
            d = dict(kicker=kicker, merk=dict(k=T['merk'], z=merk_parse(feld(b, 'merk'))), title=titel)
            sit = feld(b, T['sit'])
            if sit: d['hint'] = sit
            if nr == 3: d['visual'] = [('uhr', 1800), ('c', 1800), ('d', 1800)]
            else: d['visual'] = [('h', 1800)]; d['nachImg'] = '@kal'
            d['wer'] = T['kunde']
            if mech == 'mcq':
                d['seconds'] = 60; d['timeoutH'] = T['zeit']
                d['timeoutX'] = re.search(r'timeoutX:\s*(.+)$', b, re.M).group(1).strip()
            opts = optionen(b, lang, mech)
            d['options'] = [o for _, o in opts]; d['_buchst'] = [k for k, _ in opts]
        elif mech == 'shelf':
            d = dict(kicker=kicker, merk=dict(k=T['merk'], z=merk_parse(feld(b, 'merk'))), title=titel, scene='S:f')
            d['wer'] = T['kunde']
            d['boxes'] = boxen(b, lang)
        elif mech == 'connect':
            d = connect(b, lang, kicker, titel)
        elif mech == 'nagel':
            d = nagel(b, lang, kicker, titel)
        elif mech == 'versteck':
            d = versteck(b, lang, kicker, titel)
        elif mech == 'sequence':
            m = re.search(r'^okH: (.+) · badH: (.+)$', b, re.M)
            schritte_ = re.findall(r'^\d\. (.+)$', b, re.M)
            assert len(schritte_) == 6
            d = dict(kicker=kicker, title=titel, visual=[('flasche', 1800), ('teddy', 1800)], hint='', okH=m.group(1).strip(), badH=m.group(2).strip(),
                     steps=[x.strip() for x in schritte_], expl=feld(b, 'expl'))
        elif mech == 'truefalse':
            m = re.search(r'^trueLabel: (.+) · falseLabel: (.+)$', b, re.M)
            tl, fl = m.group(1).strip(), m.group(2).strip()
            items = []
            for line in re.findall(r'^- (.+)$', b, re.M):
                t, rest = line.split(T['pfeil'], 1)
                lab, why = rest.split(' · ', 1)
                items.append(dict(t=t.strip(), ok=(lab.strip() != fl), why=why.strip()))
            assert len(items) == 6
            d = dict(kicker=kicker, title=titel, visual=[('zettel', 1800), ('creme', 1800), ('maske', 1800)], trueLabel=tl, falseLabel=fl,
                     okH=T['oktf'], badH=T['badtf'], items=items, expl=feld(b, 'expl'))
        else:
            raise SystemExit('mech ' + mech)
        steps.append(dict(mech=mech, nr=nr, data=d))
    return steps

# Gesicht bei der Antwort: P05 talk · P06 happy (relieved) · P07 upset (worried)
GESICHT = {3: {'A': 'upset', 'B': 'neutral', 'C': 'happy', 'D': 'talk'},
           8: {'A': 'happy', 'B': 'talk', 'C': 'neutral', 'D': 'upset'}}
EMMA = {}

def js(v): return json.dumps(v, ensure_ascii=False)

def opt_js(o):
    return '{' + ','.join('%s:%s' % (k, o[k] if k == 'img' else js(o[k]))
                          for k in ('t', 'p', 'tr', 'ok', 'img', 'echoWer', 'a', 'echo', 'h', 'x', 'gefahr', 'schaden') if k in o) + '}'

def schritt_js(st):
    d, mech, nr = st['data'], st['mech'], st['nr']
    out = []
    for k, v in d.items():
        if k.startswith('_'): continue
        if k == 'visual':
            out.append('visual:{seq:[%s]}' % ','.join('{img:HV44_IMG.%s, ms:%d}' % (n, ms) for n, ms in v))
        elif k == 'scene':
            out.append('scene:HV44_IMG.%s' % v[2:])
        elif k == 'options':
            ol = []
            for bu, o in zip(d['_buchst'], v):
                o = dict(o)
                if mech == 'gespraech':
                    o['img'] = 'HV44_IMG.' + GESICHT[nr][bu]
                    if bu in EMMA.get(nr, ''): o['echoWer'] = 'Emma'
                ol.append('   ' + opt_js(o))
            out.append('options:[\n' + ',\n'.join(ol) + ']')
        elif k == 'steps':
            out.append('steps:[\n%s]' % ',\n'.join('   ' + js(x) for x in v))
        elif k == 'boxes':
            out.append('boxes:[\n%s]' % ',\n'.join('   ' + js(x) for x in v))
        elif k == 'nachImg':
            out.append('nachImg:HV44_IMG.%s' % v[1:])
        elif k in ('items', 'pairs', 'spots', 'no'):
            out.append('%s:[\n%s]' % (k, ',\n'.join('   ' + (js(x) if k!='items' or 'img' not in x else js({kk:vv for kk,vv in x.items() if kk!='img'})[:-1]+',img:HV44_IMG.%s}' % x['img'][1:]) for x in v)))
        elif k == 'wege':
            out.append('wege:[\n%s]' % ',\n'.join('   ' + js(x) for x in v))
        elif k in ('geo','zeh','zehTeil','werkzeug'):
            out.append('%s:PCG44_%s' % (k, k.upper()))
        elif k == 'intro':
            out.append('intro:HV44_IMG.%s' % v[1:])
        elif k == 'img':
            out.append('img:HV44_IMG.%s' % v[1:])
        elif k in ('questions', 'bubbles'):
            out.append('%s:[\n%s]' % (k, ',\n'.join('   ' + js(x) for x in v)))
        else:
            out.append('%s:%s' % (k, js(v)))
    return ' {mech:%s,data:{%s}}' % (js(mech), ',\n  '.join(out))

HEAD = '''/* =====================================================================
   HV-TISCH · CUS044 · ha_nagelpilz · Der Schwimmtrainer
   Nagelpilz: wasserlöslicher Lack eine halbe Stunde vor dem Schwimmen,
   fünf Mittel mit fünf Rhythmen, Loceryl für den Schwimmer, drei Wege am
   Nagelmodell (Mechanik nagel), Pilzverstecke im Bad (Mechanik versteck),
   neun bis zwölf Monate Geduld. Motor: js/nagel_engine.js.
   Inhalt: 02_Fallsammlungen/FALL_HV_44_nagelpilz_v2.md, von Ammar
   abgenommen (27.12.2026). Wortgetreu übernommen, nur Felder umgesetzt.
   Punkte: ask3 40 · gespraech 35 · connect 40 · shelf 50 · nagel 60 ·
   versteck 30 · gespraech 35 = 290.
   Gefahr: S3 C, S5 Packung 4 (Guttaplast), S8 C.
   Situation (Text unter dem Bild) steht im Feld hint. Comics: Bildfolge
   im Takt der Sprechblasen.
   PCG44_GEO / PCG44_ZEH / PCG44_ZEHTEIL: Nagelform, gelbe Grenze, Ziele
   und Bilder des Nagelmodells. Die Stellen im Bad stehen in spots/no.
   Nach Eingang der Bilder werden die Werte hier angepasst, nicht im Motor.
===================================================================== */

var HV44_IMG = {
  a:"assets/PCG_SCN_CUS044_A_ENTRANCE_v001.webp",
  b:"assets/PCG_SCN_CUS044_B_COUNTER_v001.webp",
  c:"assets/PCG_SCN_CUS044_C_HALBSECHS_v001.webp",
  d:"assets/PCG_SCN_CUS044_D_BECKEN_v001.webp",
  e:"assets/PCG_SCN_CUS044_E_FUENF_MITTEL_v001.webp",
  f:"assets/PCG_SCN_CUS044_F_REGAL_v001.webp",
  g:"assets/PCG_SCN_CUS044_G_MODELL_v001.webp",
  h:"assets/PCG_SCN_CUS044_H_STEG_v001.webp",
  i:"assets/PCG_SCN_CUS044_I_BADESCHLAPPEN_v001.webp",
  j:"assets/PCG_SCN_CUS044_J_PODEST_v001.webp",
  k:"assets/PCG_SCN_CUS044_K_AUFWAERMEN_v001.webp",
  uhr:"assets/PCG_DET_CUS044_01_UHR_v001.webp",
  foto:"assets/PCG_DET_CUS044_02_FOTO_v001.webp",
  kal:"assets/PCG_DET_CUS044_03_KALENDER_v001.webp",
  medaille:"assets/PCG_DET_CUS044_04_MEDAILLE_v001.webp",
  m1:"assets/PCG_NAGEL_CUS044_MITTEL_1_v001.webp",
  m2:"assets/PCG_NAGEL_CUS044_MITTEL_2_v001.webp",
  m3:"assets/PCG_NAGEL_CUS044_MITTEL_3_v001.webp",
  m4:"assets/PCG_NAGEL_CUS044_MITTEL_4_v001.webp",
  m5:"assets/PCG_NAGEL_CUS044_MITTEL_5_v001.webp",
  bad:"assets/PCG_VERST_CUS044_BAD_v001.webp",
  neutral:"assets/PCG_CU_CUS044_P04_CU-NEUTRAL_v001.webp",
  talk:"assets/PCG_CU_CUS044_P05_CU-TALK_v001.webp",
  happy:"assets/PCG_CU_CUS044_P06_CU-HAPPY_v001.webp",
  upset:"assets/PCG_CU_CUS044_P07_CU-SHOCKED_v001.webp"
};

/* Nagelmodell: Leinwand 0 bis 1000. nail = Umriss, yb = untere Grenze des gelben Teils,
   bin/bag = Mülleimer und Täschchen, morgen/abend = Mitte der Uhrzeit-Karten. */
var PCG44_GEO = {"nail":"M300 640 C285 500 285 360 312 262 Q330 196 500 184 Q670 196 688 262 C715 360 715 500 700 640 Q690 712 500 716 Q310 712 300 640Z","yb":420,"bin":[250,800],"bag":[750,800],"morgen":[250,800],"abend":[750,800]};
/* Die zehn Zustände des Nagels (pixelgleich) */
var PCG44_ZEH = {
  DUENN:"assets/PCG_NAGEL_CUS044_ZEH_DUENN_v001.webp", GELB:"assets/PCG_NAGEL_CUS044_ZEH_GELB_v001.webp",
  STAUB:"assets/PCG_NAGEL_CUS044_ZEH_STAUB_v001.webp", NASS:"assets/PCG_NAGEL_CUS044_ZEH_NASS_v001.webp",
  LACK_NAGEL:"assets/PCG_NAGEL_CUS044_ZEH_LACK_NAGEL_v001.webp", LACK_HAUT:"assets/PCG_NAGEL_CUS044_ZEH_LACK_HAUT_v001.webp",
  SALBE:"assets/PCG_NAGEL_CUS044_ZEH_SALBE_v001.webp", PFLASTER:"assets/PCG_NAGEL_CUS044_ZEH_PFLASTER_v001.webp",
  WEICH:"assets/PCG_NAGEL_CUS044_ZEH_WEICH_v001.webp", GLATT:"assets/PCG_NAGEL_CUS044_ZEH_GLATT_v001.webp"
};
/* Werkzeuge (freigestellt, 28.12.2026): a = Punkt im Bild (Anteil von Breite und Hoehe), der auf
   den Arbeitspunkt des Motors kommt; w = Breite auf der Leinwand (0 bis 1000). Fehlt ein Bild,
   zeichnet der Motor das Werkzeug selbst. */
var PCG44_WERKZEUG = {
  FEILE:{src:"assets/PCG_NAGEL_CUS044_FEILE_v001.webp",a:[0.74,0.27],w:300},
  TUPFER:{src:"assets/PCG_NAGEL_CUS044_TUPFER_v001.webp",a:[0.5,0.5],w:170},
  PINSEL:{src:"assets/PCG_NAGEL_CUS044_PINSEL_v001.webp",a:[0.1,0.09],w:260},
  TUBE:{src:"assets/PCG_NAGEL_CUS044_TUBE_v001.webp",a:[0.07,0.07],w:240},
  SPATEL:{src:"assets/PCG_NAGEL_CUS044_SPATEL_v001.webp",a:[0.2,0.2],w:260},
  FLASCHE:{src:"assets/PCG_NAGEL_CUS044_FLASCHE_v001.webp",a:[0.5,0.55],w:130},
  PFLASTER:{src:"assets/PCG_NAGEL_CUS044_PFLASTER_v001.webp",a:[0.5,0.5],w:580},
  EIMER:{src:"assets/PCG_NAGEL_CUS044_EIMER_v001.webp",a:[0.5,0.42],w:190},
  TASCHE:{src:"assets/PCG_NAGEL_CUS044_TASCHE_v001.webp",a:[0.5,0.45],w:240},
  ZEIT_BECKEN:{src:"assets/PCG_NAGEL_CUS044_ZEIT_BECKEN_v001.webp",a:[0.5,0.5],w:340},
  ZEIT_BETT:{src:"assets/PCG_NAGEL_CUS044_ZEIT_BETT_v001.webp",a:[0.5,0.5],w:340}
};
/* je Teil: [Grund, Schicht (wird gewischt oder gemalt), danach ganz] */
var PCG44_ZEHTEIL = {"file":["DUENN","GELB"],"swab":["DUENN","STAUB"],"paint":["DUENN","LACK_NAGEL"],"tidy":["LACK_NAGEL"],
  "dry":["GELB","NASS"],"skin":["GELB","LACK_HAUT"],"time":["LACK_HAUT"],"salve":["GELB","SALBE"],
  "plaster":["SALBE",null,"PFLASTER"],"bath":["PFLASTER",null,"WEICH"],"scrape":["GLATT","WEICH"]};

TOPICS.ha_nagelpilz = {
  persona:"schwimm", cus:"CUS044",
  de:"Geben Sie mir den stärksten Lack!", en:"Give me your strongest lacquer!", ar:"أعطني أقوى طلاء عندكم!",
  tag:"HV",
  banner:"assets/PCG_CARD_CUS044_v001.webp",
  sub:{de:"HV-Tisch · Nagelpilz", en:"Counter · Nail fungus", ar:"الكاونتر · فطر الأظافر"},
  badges:[], src:"data/hv_44_ha_nagelpilz.js",
'''
teile = [HEAD]
for key, text, lang, name in (('steps', DE, 'de', 'DEUTSCH'), ('steps_en', EN, 'en', 'ENGLISH'), ('steps_ar', AR, 'ar', 'العربية')):
    st = bauen(text, lang)
    teile.append('\n/* ============================== %s ============================== */\n  %s:[\n' % (name, key))
    teile.append(',\n\n'.join(schritt_js(s) for s in st))
    teile.append('\n  ]%s\n' % (',' if key != 'steps_ar' else ''))
teile.append('};\n')
open(OUT, 'w', encoding='utf-8').write(''.join(teile))
print('ok', OUT)
