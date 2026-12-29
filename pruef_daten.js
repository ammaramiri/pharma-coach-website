#!/usr/bin/env node
/* =====================================================================
   pruef_daten.js · Pharma-Coach: The Game · U-301 (Paket 02, 28.12.2026)
   Prueft alle Datendateien in game/data vor dem Hochladen.

   Aufruf aus dem Wurzelverzeichnis des Repos:
     node pruef_daten.js                 alle Dateien
     node pruef_daten.js --nur=hv_22     nur Dateien, deren Name das enthaelt
     node pruef_daten.js --json=x.json   Funde zusaetzlich als JSON

   Was geprueft wird (D1 bis D9, jede Zeile nennt Datei, Schritt, Sprache):
     D1  Datei laedt (Syntax, fehlende Helfer werden als Platzhalter gestellt)
     D2  Stufe aus index.html (LEVELS/OFFICE_LEVELS): Stummel mit src, Datei
         vorhanden, TOPICS[thema].steps nach dem Laden vorhanden
     D3  steps, steps_en, steps_ar gleich lang, gleiche mech je Schritt
     D4  mech ist dem Motor bekannt (Mech.x in index.html und js/*.js)
     D5  Pflichtfelder je mech (options mit t, questions mit q und val, ...)
     D6  Punkte: schrittMax je Schritt gleich in allen Sprachen; Stufen-
         summe gleich; steht im Kopf "Punkte: ... = N", muss N stimmen
     D7  gefahr:true hat p:0 und einen schaden-Text
     D8  Sprachgleichheit je Option: p, tr, gefahr, ok, val, flag, Anzahl
     D9  QMS, Rezeptur, Revision, Team/Plan: Struktur und Texte in de/en/ar
   Exit 0: keine Funde. Exit 1: Funde. Exit 2: nichts geprueft.
   ===================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ARG = process.argv.slice(2);
const opt = (n, d) => { const a = ARG.find(x => x.startsWith('--' + n + '=')); return a ? a.split('=').slice(1).join('=') : d; };
const NUR = opt('nur', ''), JSONOUT = opt('json', '');
const ROOT = process.cwd(), GAME = path.join(ROOT, 'game'), DATA = path.join(GAME, 'data');
if (!fs.existsSync(DATA)) { console.error('game/data nicht gefunden. Aus dem Repo-Wurzelverzeichnis aufrufen.'); process.exit(2); }

const funde = [];
const fund = (code, datei, wo, text) => funde.push({ code, datei, wo: wo || '', text });

/* ---------- Laden (wie pruef_optionen.js) ---------- */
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

/* ---------- Motor lesen: Mech-Namen, schrittMax, Stufen ---------- */
const INDEX = fs.readFileSync(path.join(GAME, 'index.html'), 'utf8');
const JS = fs.readdirSync(path.join(GAME, 'js')).filter(f => f.endsWith('.js')).map(f => fs.readFileSync(path.join(GAME, 'js', f), 'utf8'));
const MECH = new Set();
for (const t of [INDEX, ...JS]) for (const m of t.matchAll(/Mech\.([A-Za-z0-9_]+)\s*=/g)) MECH.add(m[1]);
for (const t of [INDEX, ...JS]) for (const m of t.matchAll(/Mech\[['"]([A-Za-z0-9_]+)['"]\]\s*=/g)) MECH.add(m[1]);
function funktion(name) {
  const i = INDEX.indexOf('function ' + name + '(');
  if (i < 0) return null;
  let k = INDEX.indexOf('{', i), d = 0;
  for (; k < INDEX.length; k++) { if (INDEX[k] === '{') d++; else if (INDEX[k] === '}' && --d === 0) break; }
  return INDEX.slice(i, k + 1);
}
const SM = funktion('schrittMax');
if (!SM) { console.error('schrittMax nicht in index.html gefunden.'); process.exit(2); }
const schrittMax = vm.runInNewContext('(' + SM + ')');
/* Stummel: TOPICS.x = {... src:"data/..."} und Stufenlisten */
const STUMMEL = {};
for (const m of INDEX.matchAll(/TOPICS\.([A-Za-z0-9_]+)\s*=\s*\{/g)) {
  const rest = INDEX.slice(m.index + m[0].length, m.index + 4000);
  const ende = rest.search(/\n\s*\};|\nTOPICS\./);
  const q = /src:\s*"([^"]+)"/.exec(ende >= 0 ? rest.slice(0, ende + 4) : rest);
  if (q) STUMMEL[m[1]] = q[1];
}
const STUFEN = [];
for (const m of INDEX.matchAll(/\{\s*id:\s*"([^"]+)",\s*topic:\s*"([^"]+)"/g)) STUFEN.push({ id: m[1], topic: m[2] });

/* ---------- Hilfen ---------- */
const STEPS = { de: 'steps', en: 'steps_en', ar: 'steps_ar' };
const num = v => (typeof v === 'number' ? v : 0);
function kopfPunkte(code) {
  const kopf = code.split('\n').slice(0, 60).join('\n');
  const m = /Punkte:[^\n]*=\s*(\d+)\s*$/m.exec(kopf);
  return m ? Number(m[1]) : null;
}
const PFLICHT = {
  mcq: d => Array.isArray(d.options) && d.options.length > 1 && d.options.every(o => o && o.t != null),
  gespraech: d => Array.isArray(d.options) && d.options.length > 1 && d.options.every(o => o && o.t != null),
  ask3: d => Array.isArray(d.questions) && d.questions.length > (d.pick || 3) && d.questions.every(q => q && q.q != null && typeof q.val === 'number'),
  truefalse: d => Array.isArray(d.items) && d.items.length > 0 && d.items.every(i => i && typeof i.ok === 'boolean'),
  connect: d => Array.isArray(d.items) && Array.isArray(d.pairs) && d.pairs.every(p => Array.isArray(p) && d.items[p[0]] && d.items[p[1]]),
  hunt: d => d.answer != null,
  sort: d => Array.isArray(d.cards) && d.cards.length > 1 && d.cards.every(c => c && c.t != null && typeof c.flag === 'boolean'),
  shelf: d => Array.isArray(d.boxes) && d.boxes.length > 1,
  sequence: d => Array.isArray(d.steps) && d.steps.length > 1,
  triage: d => Array.isArray(d.items) && Array.isArray(d.trays),
  euro: d => Array.isArray(d.options) || typeof d.p === 'number',
  comic: d => Array.isArray(d.bubbles) || Array.isArray(d.panels) || d.visual != null || d.title != null
};
const OPTFELD = ['options', 'questions', 'items', 'boxes', 'cards', 'antworten'];

/* ---------- 1 · HV, Buero, Rezeptpruefung ---------- */
let geprueft = 0;
const dateien = fs.readdirSync(DATA).filter(f => f.endsWith('.js') && (!NUR || f.includes(NUR))).sort();
const geladeneThemen = {};
for (const f of dateien) {
  geprueft++;
  const sb = laden(f);
  if (sb._fehler) { fund('D1', f, '', 'laedt nicht: ' + sb._fehler); continue; }
  if (!/^(hv_|buero_|btm_|pruef_)/.test(f)) { pruefSonst(f, sb); continue; }
  const code = fs.readFileSync(path.join(DATA, f), 'utf8');
  for (const [thema, t] of Object.entries(sb.TOPICS || {})) {
    if (!t || !Array.isArray(t.steps)) continue;
    geladeneThemen[thema] = f;
    const S = {};
    for (const [l, feld] of Object.entries(STEPS)) if (Array.isArray(t[feld])) S[l] = t[feld];
    for (const l of ['en', 'ar']) if (!S[l]) fund('D3', f, thema, feldName(l) + ' fehlt');
    const sprachen = Object.keys(S);
    for (const l of sprachen) if (S[l].length !== S.de.length) fund('D3', f, thema, l + ': ' + S[l].length + ' Schritte, de: ' + S.de.length);
    const summe = {};
    for (const l of sprachen) {
      summe[l] = 0;
      S[l].forEach((st, i) => {
        const wo = thema + ' · Schritt ' + i + ' · ' + l;
        if (!st || !st.mech) { fund('D5', f, wo, 'Schritt ohne mech'); return; }
        if (!MECH.has(st.mech)) fund('D4', f, wo, 'mech "' + st.mech + '" kennt der Motor nicht');
        const d = st.data || {};
        if (PFLICHT[st.mech] && !PFLICHT[st.mech](d)) fund('D5', f, wo, 'Pflichtfelder fuer ' + st.mech + ' fehlen oder sind unvollstaendig');
        let mx = 0; try { mx = schrittMax(st); } catch (e) { fund('D6', f, wo, 'schrittMax wirft: ' + e.message); }
        summe[l] += mx;
        const de = S.de[i];
        if (l !== 'de' && de) {
          if (de.mech !== st.mech) fund('D3', f, wo, 'mech ' + st.mech + ', de: ' + de.mech);
          let mde = 0; try { mde = schrittMax(de); } catch (e) {}
          if (mde !== mx) fund('D6', f, wo, 'schrittMax ' + mx + ', de: ' + mde);
          vergleich(f, wo, de.data || {}, d);
        }
        for (const k of OPTFELD) for (const o of (Array.isArray(d[k]) ? d[k] : [])) {
          if (o && o.gefahr === true) {
            if (num(o.p) !== 0) fund('D7', f, wo, 'gefahr-Option mit p:' + o.p);
            if (!o.schaden) fund('D7', f, wo, 'gefahr-Option ohne schaden');
          }
        }
      });
    }
    for (const l of sprachen) if (l !== 'de' && summe[l] !== summe.de) fund('D6', f, thema + ' · ' + l, 'Stufensumme ' + summe[l] + ', de: ' + summe.de);
    const kp = kopfPunkte(code);
    if (kp != null && Object.keys(sb.TOPICS).filter(k => Array.isArray(sb.TOPICS[k].steps)).length === 1 && kp !== summe.de)
      fund('D6', f, thema, 'Kopf sagt Punkte = ' + kp + ', Summe der Schritte = ' + summe.de);
  }
}
function feldName(l) { return STEPS[l]; }
function vergleich(f, wo, A, B) {
  for (const k of OPTFELD) {
    const a = A[k], b = B[k];
    if (!Array.isArray(a) && !Array.isArray(b)) continue;
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) { fund('D8', f, wo, k + ': Anzahl ' + (b || []).length + ', de: ' + (a || []).length); continue; }
    a.forEach((x, j) => {
      const y = b[j] || {};
      for (const feld of ['p', 'tr', 'gefahr', 'ok', 'val', 'flag', 'tray']) {
        const vx = x[feld], vy = y[feld];
        const gleich = feld === 'gefahr' || feld === 'ok' || feld === 'flag' ? !!vx === !!vy : vx === vy;
        if (!gleich) fund('D8', f, wo, k + '[' + j + '].' + feld + ' = ' + JSON.stringify(vy) + ', de: ' + JSON.stringify(vx));
      }
    });
  }
  if (Array.isArray(A.pairs) || Array.isArray(B.pairs)) {
    const kurz = P => JSON.stringify((P || []).map(p => [p[0], p[1]]));   /* dritter Eintrag ist der Erklaertext */
    if (kurz(A.pairs) !== kurz(B.pairs)) fund('D8', f, wo, 'pairs weichen von de ab: ' + kurz(B.pairs) + ', de: ' + kurz(A.pairs));
  }
  for (const feld of ['pick', 'p', 'pts', 'per', 'answer']) if (A[feld] !== B[feld]) fund('D8', f, wo, feld + ' = ' + JSON.stringify(B[feld]) + ', de: ' + JSON.stringify(A[feld]));
}

/* ---------- 2 · andere Bereiche ---------- */
function dreiSprachen(o) { return o && typeof o === 'object' && ['de', 'en', 'ar'].every(l => typeof o[l] === 'string' && o[l].trim() !== ''); }
function textLuecken(f, wurzel, pfad) {
  /* jedes Objekt mit de-Text braucht en und ar */
  let n = 0;
  (function lauf(o, p, tiefe) {
    if (!o || typeof o !== 'object' || tiefe > 14) return;
    if (typeof o.de === 'string' && !Array.isArray(o)) {
      for (const l of ['en', 'ar']) if (typeof o[l] !== 'string' || !o[l].trim()) { if (n++ < 20) fund('D9', f, p, 'Text ohne ' + l); }
      return;
    }
    for (const [k, v] of Object.entries(o)) lauf(v, p + (Array.isArray(o) ? '[' + k + ']' : '.' + k), tiefe + 1);
  })(wurzel, pfad, 0);
}
function pruefSonst(f, sb) {
  if (/^qms_ch/.test(f)) {
    const kap = Object.values(sb.PCQmsChapters || {})[0];
    if (!kap) { fund('D9', f, '', 'kein Kapitel in PCQmsChapters'); return; }
    if (!Array.isArray(kap.ereignisse) || !kap.ereignisse.length) fund('D9', f, kap.id, 'keine ereignisse');
    for (const ev of (kap.ereignisse || [])) {
      const wo = kap.id + ' · ' + ev.id;
      if (!ev.typ) fund('D9', f, wo, 'Ereignis ohne typ');
      for (const q of (ev.fragen || [])) {
        const r = (q.optionen || []).filter(o => o.stufe === 'richtig').length;
        if (r !== 1) fund('D9', f, wo + ' · ' + (q.key || '?'), r + ' Optionen mit stufe "richtig"');
      }
      if (ev.freigabe) { const r = (ev.freigabe.optionen || []).filter(o => o.stufe === 'richtig').length; if (r !== 1) fund('D9', f, wo + ' · freigabe', r + ' Optionen mit stufe "richtig"'); }
    }
    textLuecken(f, kap, kap.id);
  } else if (/^revision_ch/.test(f)) {
    const ch = Object.values(sb.PCRevisionChapters || {})[0];
    if (!Array.isArray(ch) || !ch.length) { fund('D9', f, '', 'kein Kapitel in PCRevisionChapters'); return; }
    ch.forEach(it => {
      if (!it.id || !it.typ || !dreiSprachen(it.frage)) fund('D9', f, it.id || '?', 'Bandpunkt ohne id, typ oder frage in de/en/ar');
    });
    textLuecken(f, ch, f.replace(/\.js$/, ''));
  } else if (/^rez_\d+\.js$/.test(f)) {
    const id = f.replace(/^rez_|\.js$/g, '');
    const F = (sb.REZ_FAELLE || {})[id];
    if (!F) fund('D9', f, '', 'REZ_FAELLE["' + id + '"] fehlt');
  } else if (/^(team_|plan_)/.test(f)) {
    const w = Object.assign({}, sb.PC_TEAM || {}, sb.PC_PLAN || {});
    const id = f.split('_').slice(0, 2).join('_');
    const T = w[id];
    if (!T) { fund('D9', f, '', 'PC_TEAM/PC_PLAN["' + id + '"] fehlt'); return; }
    if (!Array.isArray(T.steps) || !T.steps.length) fund('D9', f, id, 'keine steps');
    (T.steps || []).forEach((s, i) => {
      if (!s.type) fund('D9', f, id + ' · Schritt ' + i, 'Schritt ohne type');
      for (const c of (s.checks || [])) if (!c.regel && ['aufgabentafel', 'urlaubskalender', 'stundenplan'].includes(s.type)) fund('D9', f, id + ' · ' + s.id + ' · ' + c.id, 'Tafel-Check ohne regel');
    });
    textLuecken(f, T, id);
  }
}

/* ---------- 3 · Stufen aus index.html ---------- */
if (!NUR) {
  for (const s of STUFEN) {
    const src = STUMMEL[s.topic];
    if (!src) continue;                      /* Stufen ohne Datendatei (inline) */
    if (!fs.existsSync(path.join(GAME, src.split('?')[0]))) { fund('D2', src, s.id, 'Datei fehlt'); continue; }
    if (!geladeneThemen[s.topic]) fund('D2', src, s.id, 'TOPICS.' + s.topic + '.steps fehlt nach dem Laden');
  }
}

/* ---------- Bericht ---------- */
if (JSONOUT) fs.writeFileSync(JSONOUT, JSON.stringify({ geprueft, funde }, null, 1));
console.log('Daten geprueft: ' + geprueft + ' Dateien · Mechaniken im Motor: ' + MECH.size + ' · Stufen mit Datendatei: ' + STUFEN.filter(s => STUMMEL[s.topic]).length);
const codes = ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'D9'];
for (const c of codes) { const n = funde.filter(x => x.code === c).length; console.log('  ' + c + ': ' + n); }
if (funde.length) {
  console.log('\nFunde (' + funde.length + '):');
  for (const x of funde) console.log('  ' + x.code + '  ' + x.datei + (x.wo ? '  ' + x.wo : '') + '  →  ' + x.text);
}
if (!geprueft) { console.log('! Nichts geprueft.'); process.exit(2); }
process.exit(funde.length ? 1 : 0);
