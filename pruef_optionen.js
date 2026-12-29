#!/usr/bin/env node
/* =====================================================================
   pruef_optionen.js · Pharma-Coach: The Game
   Prueft die Laenge der Antwortoptionen gegen PLAN §12 / §63:
   Die Spreizung zwischen kuerzester und laengster Option einer Frage
   darf 30 % nicht ueberschreiten, und die richtige Option darf nicht
   systematisch die laengste sein.

   Aufruf aus dem Wurzelverzeichnis des Repos:
     node pruef_optionen.js
     node pruef_optionen.js --max=30       (Schwelle in Prozent)
     node pruef_optionen.js --nur=hv_22    (nur Dateien, deren Name das enthaelt)
     node pruef_optionen.js --sprache=de   (de | en | ar | alle; Standard: alle)
     node pruef_optionen.js --streng       (auch "richtige = eindeutig laengste" laesst das Tor fallen)

   Exit 0: alles innerhalb der Schwelle.
   Exit 1: mindestens eine Frage reisst die Schwelle (mit --streng auch:
           richtige Option ist die eindeutig laengste).
   Exit 2: eine Datei liess sich nicht laden, oder es wurde gar nichts
           gemessen, obwohl Dateien passten. "0 gemessen" ist nie gruen.

   v2 · 01.12.2026 (Technik):
   - jede Sprache einzeln gemessen (steps / steps_en / steps_ar, {de,en,ar})
   - HTML-Tags und Entitaeten zaehlen nicht mit
   - neue Bereiche: pruef_* (TOPICS, auch persona-antworten), rez_* (Plausibilitaet,
     Endpruefung), team_* / plan_* (options, cards, items)
   - Platzhalter fuer fehlende Helfer sind rekursiv (IA.build(...) laedt)
   - Ladefehler und "nichts gemessen" fuehren zu Exit 2

   v3 · 28.12.2026 (Technik, Paket 02):
   - U-310: QMS freigabe.optionen (Wer gibt frei?) wird gemessen
   - U-311: Kartenreihen (sort.cards, ask3.questions, truefalse.items,
     shelf.boxes, QMS baukasten.karten) als eigene Gruppe "⚠ Karten":
     gezeigt, aber ohne Einfluss auf den Exit-Code. Ausgenommen
     nachpruefung.ziffern (pruef) und zuordnung.aufgaben (qms).
   - U-312: Bericht nach Bereich, mit beiden Kriterien und "beides zugleich"
   - --json=<datei> schreibt alle Messungen (fuer pruef_alles.js)
   ===================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');

const ARG = process.argv.slice(2);
const opt = (n, d) => { const a = ARG.find(x => x.startsWith('--' + n + '=')); return a ? a.split('=')[1] : d; };
const MAX = Number(opt('max', '30')) / 100;
const NUR = opt('nur', '');
const SPR = opt('sprache', 'alle');
const STRENG = ARG.includes('--streng');
const SPRACHEN = SPR === 'alle' ? ['de', 'en', 'ar'] : [SPR];
const DATA = path.join(process.cwd(), 'game', 'data');
if (!fs.existsSync(DATA)) { console.error('game/data nicht gefunden. Aus dem Repo-Wurzelverzeichnis aufrufen.'); process.exit(2); }

/* ---------- Laden ----------
   Datendateien nutzen Helfer, die nur in index.html stehen. Fehlende
   Namen werden als Platzhalter nachgelegt, die sich beliebig aufrufen
   und vertiefen lassen (IA.build(...).x) und als leerer Text enden. */
const STUB = 'var __P=new Proxy(function(){},{get:function(t,k){return k===Symbol.toPrimitive?function(){return""}:(k==="length"?0:__P);},apply:function(){return __P;},construct:function(){return __P;}});';
function laden(datei) {
  const code = fs.readFileSync(path.join(DATA, datei), 'utf8');
  let stubs = STUB;
  for (let i = 0; i < 80; i++) {
    const sb = { TOPICS: {}, PERSONAS: {}, console: { log() {}, warn() {}, error() {} } };
    sb.window = sb; sb.state = { lang: 'de' };
    vm.createContext(sb);
    try { vm.runInContext(stubs + code, sb, { timeout: 10000 }); return sb; }
    catch (e) {
      const m = /^(\w+) is not defined$/.exec(e.message);
      if (m) { stubs += 'var ' + m[1] + '=__P;'; continue; }
      return { _fehler: e.message };
    }
  }
  return { _fehler: 'zu viele fehlende Namen' };
}

/* ---------- Messen ---------- */
function rein(t) {
  return String(t == null ? '' : t)
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&#\d+;|&\w+;/g, 'x')
    .replace(/\s+/g, ' ').trim();
}
const treffer = [], fehler = [];
let passende = 0;
let KAT = '';           /* Bereich der gerade gemessenen Datei */
function bereich(f) {
  return /^hv_/.test(f) ? 'HV' : /^(buero_|btm_)/.test(f) ? 'Büro' : /^pruef_/.test(f) ? 'Rezeptprüfung'
       : /^qms_/.test(f) ? 'QMS' : /^rez_/.test(f) ? 'Rezeptur' : /^(team_|plan_)/.test(f) ? 'Team/Plan' : 'sonst';
}
function karte(quelle, id, sprache, texte, richtig) { messen(quelle, id, sprache, texte, richtig, true); }
function messen(quelle, id, sprache, texte, richtig, warn) {
  if (!SPRACHEN.includes(sprache)) return;
  const L = texte.map(t => rein(t).length);
  if (L.length < 2 || L.some(x => x <= 3)) return;
  const mn = Math.min(...L), mx = Math.max(...L);
  const spreizung = mn ? (mx - mn) / mn : 0;
  const ri = Array.isArray(richtig) ? richtig : (richtig >= 0 ? [richtig] : []);
  const iMax = L.indexOf(mx);
  const laengsteIstRichtig = ri.length > 0 && ri.length < L.length && L.filter(x => x === mx).length === 1 && ri.includes(iMax);
  treffer.push({ quelle, id, sprache, mn, mx, spreizung, laengsteIstRichtig, kat: warn ? '⚠ Karten' : KAT, datei: DATEI, warn: !!warn });
}
const txt = (v, l) => (v && typeof v === 'object') ? (v[l] || '') : (l === 'de' ? v : '');
const dateien = re => fs.readdirSync(DATA).filter(f => re.test(f) && f.endsWith('.js') && (!NUR || f.includes(NUR))).sort();
let DATEI = '';
function geladen(f) { passende++; KAT = bereich(f); DATEI = f; const sb = laden(f); if (sb._fehler) { fehler.push(f + ': ' + sb._fehler); return null; } return sb; }

/* ---- 1 · HV-Tisch, Buero, BtM, Rezeptpruefung: TOPICS[...].steps*[].data.options[] ---- */
const STEPS = { de: 'steps', en: 'steps_en', ar: 'steps_ar' };
for (const f of dateien(/^(hv_|buero_|btm_|pruef_)/)) {
  const sb = geladen(f); if (!sb) continue;
  for (const [thema, t] of Object.entries(sb.TOPICS || {})) {
    for (const [l, feld] of Object.entries(STEPS)) {
      (t[feld] || []).forEach((s, i) => {
        const d = (s && s.data) || {};
        /* antworten: persona- und korrektur-Schritt (pruef_engine), {t,ok};
           folge.antworten: Folgefrage der nachpruefung (07.12.2026) */
        const gruppen = [[d.options || d.antworten || [], ''], [((d.folge || {}).antworten) || [], ' · Folgefrage']];
        for (const [o, zusatz] of gruppen) {
          if (!Array.isArray(o) || o.length < 2 || !o.every(x => x && x.t != null)) continue;
          let ri;
          if (o.some(x => x.ok === true)) ri = o.map((x, j) => x.ok === true ? j : -1).filter(j => j >= 0);
          else { const pts = o.map(x => (typeof x.p === 'number' ? x.p : 0)); const best = Math.max(...pts); ri = pts.filter(p => p === best).length === 1 ? pts.indexOf(best) : -1; }
          messen(thema, (s.mech || '?') + ' · Schritt ' + i + zusatz, l, o.map(x => x.t), ri);
        }
        /* U-311: Kartenreihen, nur als Warnung */
        const tx = x => (x && (x.t != null ? x.t : (x.q != null ? x.q : x.n)));
        const reihe = (arr, istRichtig, name) => {
          if (!Array.isArray(arr) || arr.length < 2 || !arr.every(x => x && tx(x) != null)) return;
          karte(thema, (s.mech || '?') + '.' + name + ' · Schritt ' + i, l, arr.map(tx), arr.map((x, j) => istRichtig(x, j, arr) ? j : -1).filter(j => j >= 0));
        };
        if (s.mech === 'sort') reihe(d.cards, x => x.flag === true, 'cards');
        if (s.mech === 'truefalse') reihe(d.items, x => x.ok === true, 'items');
        if (s.mech === 'shelf') reihe(d.boxes, (x, j, a) => (x.p || 0) === Math.max(...a.map(y => y.p || 0)) && (x.p || 0) > 0, 'boxes');
        if (s.mech === 'ask3' && Array.isArray(d.questions)) {
          const top = d.questions.map((q, j) => [q.val || 0, j]).sort((a, b) => b[0] - a[0]).slice(0, d.pick || 3).map(x => x[1]);
          reihe(d.questions, (x, j) => top.includes(j), 'questions');
        }
        /* aktionen (pruef_heilung_01, 19.12.2026): dieselben drei Aktionen,
           richtig je Karte (rueckfrage) oder je Schritt (rezept m16heil) */
        const ak = d.aktionen;
        if (Array.isArray(ak) && ak.length > 1 && ak.every(x => x && x.t != null)) {
          if (Array.isArray(d.karten)) d.karten.forEach(k => messen(thema, (s.mech || '?') + ' · Schritt ' + i + ' · Karte ' + k.id, l, ak.map(x => x.t), k.richtig));
          else messen(thema, (s.mech || '?') + ' · Schritt ' + i + ' · Aktion', l, ak.map(x => x.t), typeof d.richtig === 'number' ? d.richtig : -1);
        }
      });
    }
  }
}

/* ---- 2 · QMS: ereignisse[].fragen[].optionen[] mit stufe:"richtig" ---- */
for (const f of dateien(/^qms_ch\d+\.js$/)) {
  const sb = geladen(f); if (!sb) continue;
  const kap = Object.values(sb.PCQmsChapters || {})[0];
  if (!kap) { fehler.push(f + ': kein Kapitel gefunden'); continue; }
  for (const ev of (kap.ereignisse || [])) for (const q of (ev.fragen || [])) {
    const o = q.optionen || [];
    if (o.length < 2) continue;
    for (const l of ['de', 'en', 'ar'])
      messen('QMS ' + kap.id, ev.id + ' · ' + (q.key || '?'), l, o.map(x => txt(x.text, l)), o.findIndex(x => x.stufe === 'richtig'));
  }
  for (const ev of (kap.ereignisse || [])) {
    /* U-310: Freigabe-Frage der Baukaesten */
    const fo = ((ev.freigabe || {}).optionen) || [];
    if (fo.length > 1) for (const l of ['de', 'en', 'ar'])
      messen('QMS ' + kap.id, ev.id + ' · freigabe', l, fo.map(x => txt(x.text, l)), fo.map((x, j) => x.stufe === 'richtig' ? j : -1).filter(j => j >= 0));
    /* U-311: Bausteinkarten (pflicht = richtig), nur Warnung */
    const ka = ev.karten || [];
    if (ev.typ === 'baukasten' && ka.length > 1) for (const l of ['de', 'en', 'ar'])
      karte('QMS ' + kap.id, ev.id + ' · karten', l, ka.map(x => txt(x.text, l)), ka.map((x, j) => x.rolle === 'pflicht' ? j : -1).filter(j => j >= 0));
  }
}

/* ---- 3 · Rezeptur: plausi.optionen (richtig:true) und pruefen.antworten ---- */
for (const f of dateien(/^rez_\d+\.js$/)) {
  const sb = geladen(f); if (!sb) continue;
  const id = f.replace(/^rez_|\.js$/g, '');
  const F = (sb.REZ_FAELLE || {})[id];
  if (!F) { fehler.push(f + ': REZ_FAELLE["' + id + '"] fehlt'); continue; }
  const pa = ((F.pruefen || {}).antworten) || [];
  /* REZ_04 (12.12.2026): auch die Fragen der Stationen ohne Herstellung (arzt, eltern) */
  /* REZ_05 (18.12.2026): auch hygieneFrage, vierAugen, gespraech */
  /* REZ_06 (20.12.2026): sinne, entscheidung */
  for (const st of ['plausi', 'arzt', 'eltern', 'hygieneFrage', 'vierAugen', 'gespraech', 'sinne', 'entscheidung']) {
    const po = ((F[st] || {}).optionen) || [];
    if (po.length > 1) for (const l of ['de', 'en', 'ar'])
      messen('REZ ' + id, st, l, po.map(x => txt(x.text, l)), po.findIndex(x => x.richtig === true));
  }
  for (const l of ['de', 'en', 'ar']) {
    if (pa.length > 1) messen('REZ ' + id, 'pruefen', l, pa.map(x => x[l] || ''), -1);
  }
}

/* ---- 4 · Kueche: team_* / plan_* · options[], cards[], items[] ----
   Text in line, text oder label; richtig: grade "green" oder good:true. */
for (const f of dateien(/^(team_|plan_)/)) {
  const sb = geladen(f); if (!sb) continue;
  const wurzel = Object.assign({}, sb.PC_TEAM || {}, sb.PC_PLAN || {});
  if (!Object.keys(wurzel).length) for (const [k, v] of Object.entries(sb)) if (v && typeof v === 'object' && /^PC_/.test(k)) Object.assign(wurzel, v);
  const name = f.replace(/\.js$/, '');
  (function lauf(o, pfad, tiefe) {
    if (!o || typeof o !== 'object' || tiefe > 12) return;
    for (const [k, v] of Object.entries(o)) {
      if (Array.isArray(v) && ['options', 'cards', 'items'].includes(k) && v.length > 1 && v.every(x => x && typeof x === 'object')) {
        const feld = ['line', 'text', 'label'].find(n => v.every(x => x[n] != null));
        if (feld) {
          const ri = v.map((x, i) => (x.grade === 'green' || x.good === true) ? i : -1).filter(i => i >= 0);
          for (const l of ['de', 'en', 'ar']) messen(name, (pfad ? pfad + '.' : '') + k, l, v.map(x => txt(x[feld], l)), ri.length === 1 ? ri[0] : ri);
        }
      }
      if (v && typeof v === 'object') lauf(v, (pfad ? pfad + '.' : '') + (Array.isArray(o) ? '[' + k + ']' : k), tiefe + 1);
    }
  })(wurzel, '', 0);
}

/* ---------- Bericht ---------- */
const JSONOUT = opt('json', '');
if (JSONOUT) fs.writeFileSync(JSONOUT, JSON.stringify({ max: MAX, treffer, fehler }, null, 1));
const warnT = treffer.filter(t => t.warn);
const alleT = treffer.slice();
const zaehlT = treffer.filter(t => !t.warn);
treffer.length = 0; zaehlT.forEach(t => treffer.push(t));
const reisser = treffer.filter(t => t.spreizung > MAX);
const tell = treffer.filter(t => t.laengsteIstRichtig);
console.log('Gemessene Fragen: ' + treffer.length + '  (Sprachen: ' + SPRACHEN.join('/') + ')');
for (const l of SPRACHEN) {
  const a = treffer.filter(t => t.sprache === l), r = a.filter(t => t.spreizung > MAX);
  console.log('  ' + l + ': ' + a.length + ' gemessen, ' + r.length + ' ueber ' + Math.round(MAX * 100) + '%');
}
console.log('Spreizung ueber ' + Math.round(MAX * 100) + '%: ' + reisser.length + ' (' + pct(reisser.length, treffer.length) + ')');
console.log('Richtige Option ist die eindeutig laengste: ' + tell.length + ' (' + pct(tell.length, treffer.length) + ')' + (STRENG ? '  [--streng: zaehlt als Fehler]' : ''));
/* U-312: nach Bereich, beide Kriterien und beides zugleich */
const kats = [...new Set(alleT.map(t => t.kat))];
console.log('\nNach Bereich (Spreizung > ' + Math.round(MAX * 100) + '% · laengste = richtig · beides zugleich):');
console.log('  ' + 'Bereich'.padEnd(15) + 'gemessen'.padStart(9) + '  >' + Math.round(MAX * 100) + '%'.padEnd(5) + 'laengste'.padStart(9) + 'beides'.padStart(8));
for (const k of kats) {
  const a = alleT.filter(t => t.kat === k), r = a.filter(t => t.spreizung > MAX).length, lg = a.filter(t => t.laengsteIstRichtig).length,
        bd = a.filter(t => t.spreizung > MAX && t.laengsteIstRichtig).length;
  console.log('  ' + k.padEnd(15) + String(a.length).padStart(9) + String(r).padStart(7) + String(lg).padStart(12) + String(bd).padStart(8));
}
const beides = treffer.filter(t => t.spreizung > MAX && t.laengsteIstRichtig);
console.log('Beides zugleich (ohne ⚠ Karten): ' + beides.length + ' (' + pct(beides.length, treffer.length) + ')');
if (warnT.length) console.log('⚠ Karten: ' + warnT.length + ' Reihen gemessen, nur zur Information, zaehlen nicht fuer den Exit-Code.');
if (fehler.length) { console.log('\nNicht ladbar (' + fehler.length + '):'); fehler.forEach(e => console.log('  ! ' + e)); }
if (reisser.length) {
  console.log('\nDie 20 schlimmsten:');
  reisser.sort((a, b) => b.spreizung - a.spreizung).slice(0, 20).forEach(zeile);
}
if (STRENG && tell.length) { console.log('\nRichtige = laengste:'); tell.slice(0, 20).forEach(zeile); }
function zeile(t) {
  console.log('  ' + String(Math.round(t.spreizung * 100) + '%').padStart(6) + '  ' + String(t.mn + '→' + t.mx).padStart(9) +
              '  ' + t.sprache + '  ' + t.quelle + '  ' + t.id + (t.laengsteIstRichtig ? '   [laengste = richtig]' : ''));
}
function pct(a, b) { return b ? Math.round(a / b * 100) + '%' : '-'; }

if (fehler.length || (passende > 0 && treffer.length === 0)) {
  if (!fehler.length) console.log('\n! ' + passende + ' Datei(en) passten, aber keine Frage wurde gemessen. Das ist kein Gruen.');
  process.exit(2);
}
if (passende === 0) { console.log('\n! Keine Datei passt zu --nur=' + NUR + '.'); process.exit(2); }
process.exit(reisser.length || (STRENG && tell.length) ? 1 : 0);
