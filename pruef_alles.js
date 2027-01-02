#!/usr/bin/env node
/* =====================================================================
   pruef_alles.js · Pharma-Coach: The Game · Der Sieb (Befehl 11, 29.12.2026)
   Jede neue oder geaenderte Stufe laeuft hier durch und endet mit Exit 0,
   bevor sie an Ammar geht. Ein Fund wird nur geduldet, wenn er in
   sieb_ausnahmen.json mit Ammars Zustimmung steht.

   Aufruf aus dem Wurzelverzeichnis des Repos:
     node pruef_alles.js --alle                 alle Stufen
     node pruef_alles.js --stufe=hv_44          eine Stufe (Dateiname ohne .js,
                                                 oder Stufen-ID wie L42, B5)
     node pruef_alles.js --alle --ohne-browser  nur die Pruefungen ohne Browser
     node pruef_alles.js --json=sieb.json       Ergebnis zusaetzlich als JSON
     node pruef_alles.js --selbsttest           prueft den Sieb an einer
                                                 Testdatei mit je einem Fehler

   Grenzen: sieb_grenzen.json. Ausnahmen: sieb_ausnahmen.json.
   Codes T1-T9 (Technik), L1-L12 (Wertung), C1-C8 (Inhalt), wie im Befehl 11.
   "offen" = noch nicht automatisch messbar; zaehlt als nicht bestanden.
   Exit 0: alles bestanden. Exit 1: Funde. Exit 2: Sieb konnte nicht laufen.
   ===================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), http = require('http');
const cp = require('child_process');
const ARG = process.argv.slice(2);
const opt = (n, d) => { const a = ARG.find(x => x.startsWith('--' + n + '=')); return a ? a.split('=').slice(1).join('=') : (ARG.includes('--' + n) ? true : d); };
const ROOT = path.resolve(opt('wurzel', process.cwd()));
const GAME = path.join(ROOT, 'game'), DATA = path.join(GAME, 'data');
const HIER = __dirname;
if (!fs.existsSync(path.join(GAME, 'index.html'))) { console.error('game/index.html nicht gefunden.'); process.exit(2); }
if (opt('selbsttest', false)) { selbsttest(); return; }
const ALLE = !!opt('alle', false), STUFE = opt('stufe', ''), OHNE_BROWSER = !!opt('ohne-browser', false), JSONOUT = opt('json', '');
if (!ALLE && !STUFE) { console.error('Bitte --alle oder --stufe=<id> angeben.'); process.exit(2); }
const G = JSON.parse(fs.readFileSync(path.join(HIER, 'sieb_grenzen.json'), 'utf8'));
const AUSN = (JSON.parse(fs.readFileSync(path.join(HIER, 'sieb_ausnahmen.json'), 'utf8')).ausnahmen || []).filter(a => a.datum);

const CODES = {
  T1: 'Struktur der Datendatei', T2: 'Punkte (schrittMax, Stufensumme)', T3: 'Browserlauf: JS-Fehler, 404', T4: 'Layout: Querscrollen, abgeschnitten, ausserhalb',
  T5: 'Beruehrziele >= 44 px', T6: 'Zahlen im Arabischen isoliert', T7: 'Bilder: WebP, Groesse, Mass, vorhanden', T8: 'Versionsmarke ?v=', T9: 'Testschalter nur lokal',
  L1: 'Ueberspringen vorhanden', L2: 'Deckel nach Ueberspringen', L3: 'Deckel nach Zuruecknehmen', L4: 'Schlechtester Weg: Kunde geht, 0 Sterne',
  L5: 'Gefahr-Option korrekt', L6: 'Blindes Tippen < 50 %', L7: 'Weiter ohne Geste', L8: 'Genau eine richtige Option', L9: 'Richtige nicht die laengste',
  L10: 'Antwort nicht vorher sichtbar', L11: 'Schluss ehrlich', L12: 'Fehlerhaftes freigegeben = hoechstens 1 Stern',
  C1: 'Sprachgleichheit (Punkte, Zahlen, Dosen)', C2: '112 in allen Sprachen', C3: '§ mit Gesetzesname', C4: 'rechtsstand/gueltigBis',
  C5: 'Quellen im Dateikopf', C6: 'Deutsch in EN/AR', C7: 'Personendaten', C8: 'Verbotene Behauptungen'
};
const OFFEN = { L7: 'Messpunkt kommt mit Paket 05 (Weiter-Geste in Rezeptur)', L10: 'nicht automatisch: Bildreihenfolge und Hinweistexte werden von Hand geprueft (Handliste 3)', L11: 'Messung braucht leeren Lauf je Stufe, kommt mit Paket 10', L12: 'Rezeptur-Sterne laufen im eigenen Motor, Messpunkt kommt mit Paket 06' };
const funde = [];   /* {code, datei, wo, sprache, text} */
const fund = (code, datei, wo, text, sprache) => funde.push({ code, datei: datei || '', wo: wo || '', sprache: sprache || '', text });
const gemessen = new Set();

/* ---------- Daten laden ---------- */
const STUB = 'var __P=new Proxy(function(){},{get:function(t,k){return k===Symbol.toPrimitive?function(){return""}:(k==="length"?0:__P);},apply:function(){return __P;},construct:function(){return __P;}});';
function laden(datei) {
  const code = fs.readFileSync(path.join(DATA, datei), 'utf8');
  let stubs = STUB;
  for (let i = 0; i < 80; i++) {
    const sb = { TOPICS: {}, PERSONAS: {}, console: { log() {}, warn() {}, error() {} } };
    sb.window = sb; sb.state = { lang: 'de' }; vm.createContext(sb);
    try { vm.runInContext(stubs + code, sb, { timeout: 10000 }); sb._code = code; return sb; }
    catch (e) { const m = /^(\w+) is not defined$/.exec(e.message); if (m) { stubs += 'var ' + m[1] + '=__P;'; continue; } return { _fehler: e.message, _code: code }; }
  }
  return { _fehler: 'zu viele fehlende Namen', _code: code };
}
const INDEX = fs.readFileSync(path.join(GAME, 'index.html'), 'utf8');
const STUMMEL = {};
for (const m of INDEX.matchAll(/TOPICS\.([A-Za-z0-9_]+)\s*=\s*\{/g)) {
  const rest = INDEX.slice(m.index + m[0].length, m.index + 4000); const ende = rest.search(/\n\s*\};|\nTOPICS\./);
  const q = /src:\s*"([^"]+)"/.exec(ende >= 0 ? rest.slice(0, ende + 4) : rest); if (q) STUMMEL[m[1]] = q[1].replace(/^data\//, '').replace(/\?.*$/, '');
}
const STUFEN = [];   /* {id, topic, datei, liste} */
for (const m of INDEX.matchAll(/\{\s*id:\s*"([^"]+)",\s*topic:\s*"([^"]+)"/g)) STUFEN.push({ id: m[1], topic: m[2], datei: STUMMEL[m[2]] || '' });
const alleDateien = fs.readdirSync(DATA).filter(f => f.endsWith('.js')).sort();
function dateienFuer(stufe) {
  if (!stufe) return alleDateien;
  const s = String(stufe);
  const st = STUFEN.find(x => x.id === s); if (st && st.datei) return [st.datei];
  if (s === 'qms') return alleDateien.filter(f => /^qms_/.test(f));
  if (s === 'revision') return alleDateien.filter(f => /^revision_/.test(f));
  return alleDateien.filter(f => f === s + '.js' || f.startsWith(s + '_') || f.replace(/\.js$/, '') === s);
}
const DATEIEN = dateienFuer(STUFE);
if (!DATEIEN.length) { console.error('Stufe "' + STUFE + '" nicht gefunden.'); process.exit(2); }
const SB = {}; for (const f of DATEIEN) SB[f] = laden(f);
const istHV = f => /^(hv_|buero_|btm_|pruef_)/.test(f);
const STUFEN_HIER = STUFEN.filter(s => s.datei && DATEIEN.includes(s.datei));

/* ---------- Hilfen ---------- */
function laufSkript(name, args) {
  const r = cp.spawnSync(process.execPath, [path.join(HIER, name), ...args], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  return r;
}
const tmp = n => path.join(require('os').tmpdir(), 'sieb_' + process.pid + '_' + n);
function texteVon(o, pfad, aus) {     /* alle Strings eines Objekts */
  if (o == null) return aus;
  if (typeof o === 'string') { aus.push([pfad, o]); return aus; }
  if (typeof o !== 'object') return aus;
  for (const [k, v] of Object.entries(o)) texteVon(v, pfad + '.' + k, aus);
  return aus;
}
const ziffern = s => String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
function dosen(s) {          /* Zahlen mit Einheit, normalisiert */
  const t = ziffern(String(s).replace(/<[^>]+>/g, ' '));
  const r = [];
  for (const m of t.matchAll(/(\d+(?:[.,]\d+)?)\s*-?\s*(mg|µg|mcg|ml|mL|g|%|IE|I\.E\.)(?![A-Za-zÄÖÜäöü])/g)) r.push(m[1].replace(',', '.') + m[2].toLowerCase().replace('mcg', 'µg').replace('i.e.', 'ie'));
  return r.sort().join('|');
}
/* C2: Notruf gleichwertig. Hausregel HV-Tisch: EN sagt «emergency services», nie «112». */
const NOTRUF = /Rettungsdienst|Rettungswagen|Krankenwagen|Blaulicht|Notruf|Notarzt|flashing lights|blue lights|emergency services|emergency number|ambulance|الإسعاف|إسعاف/i;
const notruf = s => hat112(s) || NOTRUF.test(String(s));
/* C1: gleiche Dosen; eine Zahl, die im deutschen Text ohne Einheit steht («75er-Zäpfchen»), gilt als gleich */
function dosenGleich(de, x) {
  if (dosen(de) === dosen(x)) return true;
  const dz = ziffern(String(de)), a = dosen(de).split('|').filter(Boolean), b = dosen(x).split('|').filter(Boolean);
  const zahl = v => v.match(/^[\d.]+/)[0];
  const fehlt = (von, in_, txt) => von.filter(v => !in_.includes(v) && !(txt != null && new RegExp('(^|[^\\d])' + zahl(v).replace('.', '[.,]') + '([^\\d]|$)').test(txt)));
  return !fehlt(b, a, dz).length && !fehlt(a, b, null).filter(v => !b.some(w => zahl(w) === zahl(v))).length;
}
const hat112 = s => /(^|[^\d])112([^\d]|$)/.test(ziffern(String(s).replace(/<[^>]+>/g, ' ')));
const STEPS = { de: 'steps', en: 'steps_en', ar: 'steps_ar' };
const OPTF = ['options', 'questions', 'items', 'boxes', 'cards', 'antworten'];

/* =====================================================================
   A · ohne Browser
   ===================================================================== */
/* T1, T2 aus pruef_daten.js */
{
  const j = tmp('daten.json');
  const args = ['--json=' + j]; if (STUFE) args.push('--nur=' + (DATEIEN.length === 1 ? DATEIEN[0].replace(/\.js$/, '') : STUFE));
  const r = laufSkript('pruef_daten.js', args);
  if (!fs.existsSync(j)) { console.error('pruef_daten.js lief nicht: ' + (r.stderr || r.stdout).slice(0, 400)); process.exit(2); }
  const d = JSON.parse(fs.readFileSync(j, 'utf8')); fs.unlinkSync(j);
  for (const x of d.funde) {
    const code = x.code === 'D6' ? 'T2' : (x.code === 'D7' ? 'L5' : (x.code === 'D8' ? 'C1' : 'T1'));
    if (STUFE && !DATEIEN.some(f => x.datei.includes(f.replace(/\.js$/, '')))) continue;
    fund(code, x.datei, x.wo, x.text);
  }
  gemessen.add('T1'); gemessen.add('T2');
}

/* L5, L8, L9 (Verraeter), C1 (Dosen), C2, C3, C7, C8 · HV, Buero, Rezeptpruefung */
const GESETZ = new RegExp('(' + G.gesetze.map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')');
function paragraphPruefen(f, wo, s, l) {
  const t = String(s).replace(/<[^>]+>/g, ' ');
  const m = /§+\s*\d+/.exec(t); if (!m) return;
  const vor = t.slice(0, m.index), nach = t.slice(m.index, m.index + 70);
  if (!GESETZ.test(vor) && !GESETZ.test(nach)) fund('C3', f, wo, '§ ohne Gesetzesname: «' + nach.trim().slice(0, 40) + '»', l);
}
const VERBOTEN = new RegExp('(' + G.verboteneWoerter.join('|') + ')');
const PERSON = [/\b[A-Z]\d{9}\b/g, /\b0\d{2,5}[ \/-]\d{3,8}\b/g];
/* C7: sicher erfunden = KVNR mit falscher Pruefziffer, oder Rufnummer nur aus Nullen nach der Vorwahl */
function sicherFiktiv(w) {
  if (/^[A-Z]\d{9}$/.test(w)) { const z = String(w.charCodeAt(0) - 64).padStart(2, '0') + w.slice(1, 9); let sum = 0;
    for (let i = 0; i < 10; i++) { let x = +z[i] * (i % 2 ? 2 : 1); sum += x > 9 ? x - 9 : x; }
    return (sum % 10) !== +w[9]; }
  return /[ \/-]0+$/.test(w);
}
function textPruefen(f, wo, s, l) {
  paragraphPruefen(f, wo, s, l);
  const v = VERBOTEN.exec(String(s)); if (v) fund('C8', f, wo, 'verbotenes Wort «' + v[1] + '»', l);
  for (const re of PERSON) for (const m of String(s).matchAll(re)) if (!G.erlaubteFiktiveWerte.includes(m[0]) && !sicherFiktiv(m[0])) fund('C7', f, wo, 'sieht aus wie echte Nummer: ' + m[0], l);
}
for (const f of DATEIEN) {
  const sb = SB[f]; if (sb._fehler) continue;
  if (istHV(f)) {
    for (const [thema, t] of Object.entries(sb.TOPICS || {})) {
      if (!t || !Array.isArray(t.steps)) continue;
      let gef = 0;
      const S = {}; for (const [l, k] of Object.entries(STEPS)) if (Array.isArray(t[k])) S[l] = t[k];
      S.de.forEach((st, i) => {
        const wo = thema + ' · Schritt ' + i;
        for (const l of Object.keys(S)) {
          const x = S[l][i]; if (!x) continue; const d = x.data || {};
          for (const [p, s] of texteVon(d, '', [])) textPruefen(f, wo + p, s, l);
          for (const k of OPTF) for (const o of (Array.isArray(d[k]) ? d[k] : [])) if (o && o.gefahr === true) {
            if (l === 'de') gef++;
            if (typeof o.tr === 'number' && o.tr > G.gefahrTrMax) fund('L5', f, wo, 'gefahr mit tr ' + o.tr + ' (Grenze ' + G.gefahrTrMax + ')', l);
            if (typeof o.tr !== 'number') fund('L5', f, wo, 'gefahr ohne tr', l);
          }
          /* L8: genau eine volle Option */
          for (const k of ['options', 'boxes']) {
            const arr = Array.isArray(d[k]) ? d[k] : null; if (!arr || arr.length < 2 || l !== 'de') continue;
            const ps = arr.map(o => (o && typeof o.p === 'number') ? o.p : 0), mx = Math.max(...ps);
            if (mx > 0 && ps.filter(p => p === mx).length > 1 && !d.multi && !d.mehrfach) fund('L8', f, wo, ps.filter(p => p === mx).length + ' Optionen mit voller Punktzahl ' + mx + ' (' + k + ')');
          }
          /* L9: Verraeterwort nur in der richtigen */
          if (Array.isArray(d.options) && d.options.length > 1) {
            const ps = d.options.map(o => o.p || 0), mx = Math.max(...ps);
            for (const w of G.verraeterWoerter) {
              const inR = d.options.filter((o, j) => ps[j] === mx && String(o.t || '').includes(w)).length;
              const inF = d.options.filter((o, j) => ps[j] !== mx && String(o.t || '').includes(w)).length;
              if (mx > 0 && inR && !inF) fund('L9', f, wo, 'Verraeterwort «' + w.trim() + '» nur in der richtigen Option', l);
            }
            const oder = o => /\bund\b[^.]*\boder\b|\band\b[^.]*\bor\b/i.test(String(o.t || ''));
            if (mx > 0 && d.options.some((o, j) => ps[j] === mx && oder(o)) && !d.options.some((o, j) => ps[j] !== mx && oder(o))) fund('L9', f, wo, '«und … oder» nur in der richtigen Option', l);
          }
        }
        /* C1 Dosen, C2 112: je Textfeld gleicher Pfad */
        const sp = Object.keys(S); if (sp.length < 2) return;
        const T = {}; for (const l of sp) T[l] = Object.fromEntries(texteVon((S[l][i] || {}).data || {}, '', []));
        for (const p of Object.keys(T.de)) {
          const de = T.de[p];
          for (const l of sp) { if (l === 'de' || T[l][p] == null) continue;
            if (!dosenGleich(de, T[l][p])) fund('C1', f, wo + p, 'Dosen/Zahlen mit Einheit weichen ab: de [' + dosen(de) + '] ' + l + ' [' + dosen(T[l][p]) + ']', l);
            if (notruf(de) !== notruf(T[l][p])) fund('C2', f, wo + p, 'Notruf/112 ' + (notruf(de) ? 'fehlt in ' : 'nur in ') + l, l); }
        }
      });
      if (/^hv_/.test(f) && !gef) fund('L5', f, thema, 'HV-Fall ohne gefahr-Option');
    }
  } else {
    /* andere Bereiche: Texte mit de/en/ar */
    const wurzel = Object.assign({}, sb.PCQmsChapters || {}, sb.PCRevisionChapters || {}, sb.REZ_FAELLE || {}, sb.PC_TEAM || {}, sb.PC_PLAN || {}, sb.PCRevisionMeta ? { meta: sb.PCRevisionMeta } : {}, sb.PCQmsMeta ? { meta: sb.PCQmsMeta } : {});
    (function lauf(o, p, tiefe) {
      if (!o || typeof o !== 'object' || tiefe > 16) return;
      if (typeof o.de === 'string') {
        for (const l of ['de', 'en', 'ar']) if (typeof o[l] === 'string') textPruefen(f, p, o[l], l);
        for (const l of ['en', 'ar']) if (typeof o[l] === 'string') {
          if (!dosenGleich(o.de, o[l])) fund('C1', f, p, 'Dosen/Zahlen mit Einheit weichen ab: de [' + dosen(o.de) + '] ' + l + ' [' + dosen(o[l]) + ']', l);
          if (notruf(o.de) !== notruf(o[l])) fund('C2', f, p, 'Notruf/112 ' + (notruf(o.de) ? 'fehlt in ' : 'nur in ') + l, l);
        }
        return;
      }
      for (const [k, v] of Object.entries(o)) lauf(v, p + '.' + k, tiefe + 1);
    })(wurzel, f.replace(/\.js$/, ''), 0);
  }
  /* C4, C5 */
  const st = (sb.PC_STAND || {})[f.replace(/\.js$/, '')];
  if (!st || !st.rechtsstand || !st.gueltigBis) fund('C4', f, '', 'rechtsstand/gueltigBis fehlt');
  else if (new Date(st.gueltigBis + 'T23:59:59') < new Date()) fund('C4', f, '', 'gueltigBis ' + st.gueltigBis + ' ist abgelaufen');
  const kopf = (sb._code || '').split('\n').slice(0, 80).join('\n');
  if (!/\bquelle[n]?\b|\bsource[s]?\b|Quellen:|Fachlicher Kern/i.test(kopf) && !/quelle\s*:/.test(sb._code || '')) fund('C5', f, '', 'keine Quellenliste im Kopf (quelle/source)');
}
['L5', 'L8', 'C1', 'C2', 'C3', 'C4', 'C5', 'C7', 'C8'].forEach(c => gemessen.add(c));
/* C8 auch in index.html (sichtbare Texte, ohne Kommentare) */
if (ALLE) {
  const ohneKomm = INDEX.replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const w of G.verboteneWoerter) { const n = (ohneKomm.match(new RegExp(w, 'g')) || []).length; if (n) fund('C8', 'index.html', '', n + '× «' + w + '»'); }
}

/* L9 aus pruef_optionen.js --streng */
{
  const j = tmp('opt.json'); const args = ['--streng', '--json=' + j];
  if (STUFE) args.push('--nur=' + (DATEIEN.length === 1 ? DATEIEN[0].replace(/\.js$/, '') : STUFE));
  laufSkript('pruef_optionen.js', args);
  if (fs.existsSync(j)) {
    const d = JSON.parse(fs.readFileSync(j, 'utf8')); fs.unlinkSync(j);
    for (const t of d.treffer.filter(t => !t.warn)) {
      if (t.laengsteIstRichtig) fund('L9', t.datei || t.quelle, t.id, 'richtige Option ist die laengste', t.sprache);
      else if (t.spreizung > G.spreizungMax) fund('L9', t.datei || t.quelle, t.id, 'Laengen-Spreizung ' + Math.round(t.spreizung * 100) + ' %', t.sprache);
    }
    gemessen.add('L9');
  } else fund('L9', '', '', 'pruef_optionen.js lieferte nichts');
}

/* C6 aus pruef_begriffe.js */
{
  const r = laufSkript('pruef_begriffe.js', STUFE ? ['--nur=' + (DATEIEN.length === 1 ? DATEIEN[0].replace(/\.js$/, '') : STUFE)] : []);
  const zeilen = (r.stdout || '').split('\n').filter(z => /^\s*(EN|AR|en|ar)\b|→|->/.test(z));
  if (r.status === 1) { if (zeilen.length) zeilen.slice(0, 200).forEach(z => fund('C6', '', '', z.trim())); else fund('C6', '', '', (r.stdout || '').trim().split('\n').slice(-3).join(' | ')); }
  else if (r.status !== 0) fund('C6', '', '', 'pruef_begriffe.js Exit ' + r.status);
  gemessen.add('C6');
}

/* L6 statisch: sort, ask3, shelf */
for (const f of DATEIEN) {
  const sb = SB[f]; if (sb._fehler || !istHV(f)) continue;
  for (const [thema, t] of Object.entries(sb.TOPICS || {})) (t.steps || []).forEach((st, i) => {
    const d = st.data || {}, wo = thema + ' · Schritt ' + i;
    if (st.mech === 'sort' && Array.isArray(d.cards) && d.cards.length) {
      const a = d.cards.filter(c => c.flag === true).length / d.cards.length, b = 1 - a;
      if (Math.max(a, b) >= G.blindAnteilMax) fund('L6', f, wo, 'sort: alles in ein Fach = ' + Math.round(Math.max(a, b) * 100) + ' % richtig');
    }
    /* ask3 nicht: 3 aus 6 mit 20/10/10/0/0/0 ist Hausregel (HV-Tisch §6), «alle waehlen» geht dort nicht. */
    if (false && st.mech === 'ask3' && Array.isArray(d.questions) && d.questions.length) {
      const n = d.pick || 3, v = d.questions.map(q => q.val || 0), top = v.slice().sort((x, y) => y - x).slice(0, n).reduce((x, y) => x + y, 0);
      const erw = n * v.reduce((x, y) => x + y, 0) / v.length;
      if (top > 0 && erw / top >= G.blindAnteilMax) fund('L6', f, wo, 'ask3: blinde Wahl bringt im Mittel ' + Math.round(erw / top * 100) + ' %');
    }
    if (st.mech === 'shelf' && Array.isArray(d.boxes) && d.boxes.length) {
      const p = d.boxes.map(b => b.p || 0), mx = Math.max(...p), erw = p.reduce((x, y) => x + y, 0) / p.length;
      if (mx > 0 && erw / mx >= G.blindAnteilMax) fund('L6', f, wo, 'shelf: blinde Wahl bringt im Mittel ' + Math.round(erw / mx * 100) + ' %');
    }
  });
}

/* T7 Bilder */
{
  const ASSET = path.join(GAME, 'assets');
  const bezogen = new Set();
  const quellen = STUFE ? DATEIEN.map(f => SB[f]._code || '') : [INDEX, ...alleDateien.map(f => fs.readFileSync(path.join(DATA, f), 'utf8')), ...fs.readdirSync(path.join(GAME, 'js')).filter(f => f.endsWith('.js')).map(f => fs.readFileSync(path.join(GAME, 'js', f), 'utf8'))];
  for (const q of quellen) for (const m of q.matchAll(/assets\/([A-Za-z0-9_\-\/.]+?\.(?:webp|png|jpg|jpeg))/g)) bezogen.add(m[1]);
  const stumpf = s => s.replace(/\$\{[^}]*\}|'\+[^+]*\+'/g, '');
  for (const b of bezogen) {
    if (/[{}+'"]/.test(b)) continue;   /* zusammengesetzte Namen pruefen die Browserlaeufe (404) */
    const p = path.join(ASSET, b);
    if (!fs.existsSync(p)) { fund('T7', b, '', 'bezogenes Bild fehlt'); continue; }
    pruefBild(p, b);
  }
  if (ALLE) (function lauf(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name); if (e.isDirectory()) { lauf(p); continue; }
      const rel = path.relative(ASSET, p).split(path.sep).join('/');
      if (/\.(png|jpe?g|gif)$/i.test(e.name)) fund('T7', rel, '', 'kein WebP');
      if (/\.webp$/i.test(e.name) && !bezogen.has(rel)) pruefBild(p, rel);
    }
  })(ASSET);
  gemessen.add('T7');
}
function webpMass(p) {
  const b = Buffer.alloc(40); const fd = fs.openSync(p, 'r'); fs.readSync(fd, b, 0, 40, 0); fs.closeSync(fd);
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') return null;
  const t = b.toString('ascii', 12, 16);
  if (t === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (t === 'VP8L') { const n = b.readUInt32LE(21); return [1 + (n & 0x3fff), 1 + ((n >> 14) & 0x3fff)]; }
  if (t === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  return null;
}
function pruefBild(p, rel) {
  if (!/\.webp$/i.test(p)) { fund('T7', rel, '', 'kein WebP'); return; }
  const kb = fs.statSync(p).size / 1024;
  const atlas = /^cust\/|ATLAS|^phar_|_atlas|sheet/i.test(rel);
  if (atlas && kb > G.atlasMaxKB) fund('T7', rel, '', 'Atlas ' + Math.round(kb) + ' KB > ' + G.atlasMaxKB);
  if (!atlas && kb > G.szeneMaxKB) fund('T7', rel, '', Math.round(kb) + ' KB > ' + G.szeneMaxKB);
  if (/PCG_SCN_/.test(rel)) { const m = webpMass(p); if (m && (m[0] !== G.szeneMass[0] || m[1] !== G.szeneMass[1])) fund('T7', rel, '', 'Szene ' + m.join('×') + ' statt ' + G.szeneMass.join('×')); }
}

/* T8 Versionsmarke */
{
  /* Seit Paket 04 haengt pcSkript() die Marke an. Also: nur ein einziger Lader, er benutzt pcV(),
     und jedes feste Script-Tag traegt genau PC_V. */
  const pcv = (INDEX.match(/var PC_V='([^']+)'/) || [])[1];
  if (!pcv || !/s\.src=pcV\(src\)/.test(INDEX)) fund('T8', 'index.html', 'pcSkript', 'Lader ohne ?v=<PC_V>');
  const code = [['index.html', INDEX], ...fs.readdirSync(path.join(GAME, 'js')).filter(f => f.endsWith('.js')).map(f => ['js/' + f, fs.readFileSync(path.join(GAME, 'js', f), 'utf8')])];
  for (const [f, q] of code) {
    const n = (q.match(/createElement\(\s*["']script["']\s*\)/g) || []).length;
    if (n > (f === 'index.html' ? 1 : 0)) fund('T8', f, 'createElement(script)', 'laedt am Lader pcSkript vorbei, ohne ?v=');
  }
  for (const m of INDEX.matchAll(/<script[^>]+src="([^"]+)"/g)) if (!/^https?:/.test(m[1]) && !m[1].endsWith('?v=' + pcv)) fund('T8', 'index.html', m[1], 'Script-Tag ohne ?v=' + pcv);
  gemessen.add('T8');
}

/* T9 Testschalter (Motor, nur bei --alle) */
if (ALLE) {
  const quellen = [['index.html', INDEX], ...fs.readdirSync(path.join(GAME, 'js')).filter(f => f.endsWith('.js')).map(f => ['js/' + f, fs.readFileSync(path.join(GAME, 'js', f), 'utf8')])];
  const tor = G.testSchalterTor;
  const gesehen = new Set();
  for (const [f, t] of quellen) {
    for (const m of t.matchAll(/location\.search|URLSearchParams\(/g)) {
      const um = t.slice(Math.max(0, m.index - 200), m.index + 200);
      const namen = new Set();
      for (const q of um.matchAll(/\[\?&\]\(?([a-z|]{3,40})\)?=/g)) q[1].split('|').forEach(x => namen.add(x));
      for (const q of um.matchAll(/\.(?:get|has)\(\s*['"]([A-Za-z_]+)['"]\s*\)/g)) namen.add(q[1]);
      const torDa = um.includes(tor) || /location\.hostname|localhost|127\.0\.0\.1/.test(um);
      for (const name of namen) {
        if (['v', 'lang', 'mode', 'oobCode', 'apiKey', 'continueUrl'].includes(name) || gesehen.has(name)) continue;
        gesehen.add(name);
        if (!torDa) fund('T9', f, '?' + name + '=', 'Testschalter ohne Tor ' + tor + '() (wirkt auf der veroeffentlichten Seite)');
      }
    }
  }
  gemessen.add('T9');
}

/* L1 Ueberspringen ausserhalb HV/Buero (QMS, Revision, Rezeptur, Team) */
const browserNoetig = !OHNE_BROWSER;
if (ALLE) {
  const j = tmp('skip.json'); const bereiche = ['qms', 'revision', 'team'].concat(browserNoetig ? ['rez'] : []);
  for (const b of bereiche) {
    laufSkript('pruef_skip.js', ['--nur=' + b, '--json=' + j]);
    if (fs.existsSync(j)) { const d = JSON.parse(fs.readFileSync(j, 'utf8')); fs.unlinkSync(j); d.luecken.forEach(l => fund('L1', l.bereich, l.wo, l.text)); (d.unvollstaendig || []).forEach(u => fund('L1', b, '', 'unvollstaendig: ' + u)); }
  }
  if (OHNE_BROWSER) gemessen.add('L1-teil');
} else if (STUFE) {
  const b = /^qms/.test(STUFE) ? 'qms' : /^revision/.test(STUFE) ? 'revision' : /^(team|plan)_/.test(STUFE) ? 'team' : /^rez_/.test(STUFE) ? 'rez' : null;
  if (b && (b !== 'rez' || browserNoetig)) {
    const j = tmp('skip.json'); laufSkript('pruef_skip.js', ['--nur=' + b, '--json=' + j]);
    if (fs.existsSync(j)) { const d = JSON.parse(fs.readFileSync(j, 'utf8')); fs.unlinkSync(j);
      d.luecken.filter(l => b !== 'rez' || l.wo.includes('REZ_' + STUFE.slice(4, 6))).filter(l => b !== 'team' || l.wo.startsWith(STUFE.split('_').slice(0, 2).join('_'))).forEach(l => fund('L1', l.bereich, l.wo, l.text)); }
  }
}

/* =====================================================================
   B · Browser: T3 T4 T5 T6, L1 (HV/Buero), L2 L3 L4, L6 (connect)
   ===================================================================== */
(async () => {
  if (browserNoetig) {
    let pw = null;
    for (const n of ['playwright', 'playwright-core']) { try { pw = require(n); break; } catch (e) {} }
    if (!pw) { try { pw = require(path.join(cp.execSync('npm root -g').toString().trim(), 'playwright')); } catch (e) {} }
    if (!pw) { console.error('Browser fehlt (npm i playwright). Mit --ohne-browser laufen nur die Pruefungen ohne Browser.'); process.exit(2); }
    await browserTeil(pw);
  }
  bericht();
})().catch(e => { console.error(e); process.exit(2); });

function server() {
  const typ = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
  return new Promise(ok => {
    const s = http.createServer((q, r) => {
      const p = path.join(GAME, decodeURIComponent(q.url.split('?')[0]));
      if (!p.startsWith(GAME) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
      r.writeHead(200, { 'Content-Type': typ[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r);
    }).listen(0, '127.0.0.1', () => ok(s));
  });
}

async function browserTeil(pw) {
  const srv = await server(), url = 'http://127.0.0.1:' + srv.address().port + '/index.html';
  const launch = { args: ['--no-sandbox'] };
  if (process.env.PC_CHROME) launch.executablePath = process.env.PC_CHROME; else if (fs.existsSync('/usr/bin/google-chrome')) launch.executablePath = '/usr/bin/google-chrome';
  const b = await pw.chromium.launch(launch);
  const neueSeite = async (w, lang) => {
    const pg = await b.newPage({ viewport: { width: w, height: 780 } });
    pg._err = []; pg._404 = [];
    pg.on('pageerror', e => pg._err.push(String(e.message || e).slice(0, 160)));
    pg.on('response', r => { if (r.status() === 404) pg._404.push(r.url().replace(/^https?:\/\/[^/]+\//, '')); });
    await pg.route('**/*', r => /google|gstatic|firebase/.test(r.request().url()) ? r.abort() : r.continue());
    await pg.goto(url); await pg.evaluate(l => { state.guideSeen = true; state.lang = l; try { if (typeof applyLang === 'function') applyLang(); } catch (e) {} }, lang); await pg.waitForTimeout(400);
    return pg;
  };
  const MESS = `(lang, minPx) => {
    const host = document.querySelector('#stageHost'); const out = {h:false, cut:[], aus:[], klein:[], bdi:[]};
    out.h = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
    if (!host) return out;
    const W = innerWidth, sicht = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
    host.querySelectorAll('*').forEach(e => {
      if (!sicht(e) || e.closest('canvas,svg')) return;
      const cs = getComputedStyle(e), r = e.getBoundingClientRect();
      const txt = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1);
      if (txt && e.scrollWidth > e.clientWidth + 1 && /hidden|clip/.test(cs.overflowX + cs.overflow) ) out.cut.push((e.className||e.tagName)+': '+e.textContent.trim().slice(0,30));
      if (txt && (r.right > W + 1 || r.left < -1)) out.aus.push((e.className||e.tagName)+': '+e.textContent.trim().slice(0,30));
    });
    const ziele = [...document.querySelectorAll('#stageHost button, #stageHost .opt, #stageHost [role=button], .skip-zeile button, #gameBack')].filter(sicht);
    ziele.forEach(e => { const r = e.getBoundingClientRect(); if (r.width < minPx - 0.5 || r.height < minPx - 0.5) out.klein.push((e.id?'#'+e.id:(e.className||'button'))+' '+Math.round(r.width)+'×'+Math.round(r.height)); });
    if (lang === 'ar') {
      const tw = document.createTreeWalker(host, NodeFilter.SHOW_TEXT); let n;
      while ((n = tw.nextNode())) { const t = n.textContent; if (!/\\d\\s*[\\/,.]\\s*\\d|\\d+\\s*\\/\\s*\\d+/.test(t)) continue;
        const p = n.parentElement; if (!p || p.closest('bdi,[dir=ltr],canvas,svg,script,style')) continue;
        if (!sicht(p)) continue; out.bdi.push(t.trim().slice(0, 30)); }
    }
    return out;
  }`;
  const nur = (arr, n) => arr.slice(0, n);
  try {
    /* HV und Buero/Rezeptpruefung */
    const stufen = STUFEN_HIER.filter(s => istHV(s.datei));
    const kombis = []; for (const l of G.sprachen) for (const w of G.breiten) if (!(l === 'en' && w !== Math.max(...G.breiten))) kombis.push([l, w]);
    for (const [lang, w] of kombis) {
      const pg = await neueSeite(w, lang);
      for (const st of stufen) {
        const e0 = pg._err.length, n0 = pg._404.length;
        if (process.env.PC_FORTSCHRITT) process.stderr.write(lang + ' ' + w + ' ' + st.id + '\n');
        const liste = await pg.evaluate(id => (LEVELS.find(x => x.id === id) ? 'LEVELS' : 'OFFICE_LEVELS'), st.id);
        try { await pg.evaluate(([l, id]) => startLevel(window[l] ? window[l].find(x => x.id === id) : eval(l).find(x => x.id === id)), [liste, st.id]); } catch (e) { fund('T3', st.datei, st.id, 'Start wirft: ' + String(e.message).slice(0, 120), lang); continue; }
        await pg.waitForTimeout(1300);
        const n = await pg.evaluate(() => (window.run && run.steps) ? run.steps.length : 0);
        if (!n) { fund('T3', st.datei, st.id, 'Stufe startet nicht', lang); continue; }
        for (let k = 0; k < n; k++) {
          const mx = await pg.evaluate(k => schrittMax(run.steps[k]), k);
          try { await pg.evaluate(k => { try { if (window.__pcMechStop) window.__pcMechStop(); } catch (e) {} run.stepIdx = k; runStep(); }, k); } catch (e) { fund('T3', st.datei, st.id + ' · Schritt ' + k, 'Schritt wirft: ' + String(e.message).split('\n')[0].slice(0, 120), lang); continue; }
          await pg.waitForTimeout(450);
          const m = await pg.evaluate('(' + MESS + ')(' + JSON.stringify(lang) + ',' + G.zielMinPx + ')');
          const wo = st.id + ' · Schritt ' + k + ' · ' + w + ' px';
          if (m.h) fund('T4', st.datei, wo, 'Querscrollen', lang);
          nur(m.cut, 3).forEach(x => fund('T4', st.datei, wo, 'abgeschnitten: ' + x, lang));
          nur(m.aus, 3).forEach(x => fund('T4', st.datei, wo, 'ausserhalb: ' + x, lang));
          nur(m.klein, 4).forEach(x => fund('T5', st.datei, wo, 'Ziel ' + x + ' < ' + G.zielMinPx, lang));
          nur(m.bdi, 3).forEach(x => fund('T6', st.datei, wo, 'Zahl ohne bdi/dir=ltr: «' + x + '»', lang));
          if (lang === 'de' && w === Math.max(...G.breiten) && mx > 0) {
            let da = false; for (let t = 0; t < 12 && !da; t++) { da = await pg.evaluate(() => !!document.querySelector('#stageHost .skip-zeile button') || !!document.querySelector('#stageHost #nx')); if (!da) await pg.waitForTimeout(400); }
            if (!da) fund('L1', st.datei, wo, 'kein Überspringen-Knopf (' + mx + ' P.)');
          }
        }
        pg._err.slice(e0).forEach(x => fund('T3', st.datei, st.id + ' · ' + w + ' px', 'JS-Fehler: ' + x, lang));
        pg._404.slice(n0).forEach(x => fund('T3', st.datei, st.id + ' · ' + w + ' px', '404: ' + x, lang));
        await pg.evaluate(() => { try { if (window.__pcMechStop) window.__pcMechStop(); } catch (e) {} });
      }
      await pg.close();
    }
    ['T3', 'T4', 'T5', 'T6'].forEach(c => gemessen.add(c)); gemessen.add('L1');

    /* L2, L3 ueber pcSterne; L4 schlechtester Weg; L6 connect */
    const pg = await neueSeite(Math.max(...G.breiten), 'de');
    const hatSterne = await pg.evaluate(() => typeof pcSterne === 'function');
    if (!hatSterne) fund('L2', 'index.html', '', 'pcSterne() fehlt: Sterne nicht pruefbar');
    for (const st of stufen) {
      const liste = await pg.evaluate(id => (LEVELS.find(x => x.id === id) ? 'LEVELS' : 'OFFICE_LEVELS'), st.id);
      try { await pg.evaluate(([l, id]) => startLevel(eval(l).find(x => x.id === id)), [liste, st.id]); } catch (e) {}
      await pg.waitForTimeout(1100);
      if (!(await pg.evaluate(() => !!(window.run && run.steps)))) continue;
      if (hatSterne) {
        const r = await pg.evaluate(() => { const S = run.steps, mx = stufenMax(S); const ms = S.map(s => schrittMax(s));
          const k = ms.reduce((b, m, i) => (m > 0 && (b < 0 || m < ms[b])) ? i : b, -1);
          const sk = k >= 0 ? pcSterne(mx - ms[k], mx, { skipped: { ['step' + k]: true }, steps: S }) : 0;
          const gz = pcSterne(mx, mx, { gefahrZurueck: 1, steps: S });
          const hatGef = S.some(s => ['options', 'boxes', 'items'].some(f => (s.data && Array.isArray(s.data[f]) && s.data[f].some(o => o && o.gefahr))));
          return { sk, gz, hatGef, k }; });
        if (r.k >= 0 && r.sk > G.sterneDeckelUeberspringen) fund('L2', st.datei, st.id, 'ein Schritt uebersprungen, Rest voll = ' + '★'.repeat(r.sk));
        if (r.hatGef && r.gz > G.sterneDeckelGefahrZurueck) fund('L3', st.datei, st.id, 'Zuruecknehmen nach Gefahr, Rest voll = ' + '★'.repeat(r.gz));
      }
      /* L6 connect: alle Paare antippen */
      const cons = await pg.evaluate(() => run.steps.map((s, i) => s.mech === 'connect' ? i : -1).filter(i => i >= 0));
      for (const k of cons) {
        try { await pg.evaluate(k => { run.stepIdx = k; runStep(); }, k); } catch (e) { continue; }
        await pg.waitForTimeout(500);
        const n = await pg.evaluate(() => document.querySelectorAll('.cn-item').length);
        for (let a = 0; a < n; a++) for (let c = a + 1; c < n; c++) {
          await pg.evaluate(([a, c]) => { const q = i => document.querySelector('.cn-item[data-i="' + i + '"]'); if (q(a) && !q(a).disabled) q(a).click(); if (q(c) && !q(c).disabled) q(c).click(); }, [a, c]);
        }
        await pg.waitForTimeout(900);
        const nx = await pg.evaluate(() => { const b = document.querySelector('#nx'); if (b) { b.click(); return true; } return false; });
        await pg.waitForTimeout(500);
        const r = await pg.evaluate(k => [run.stepScores['step' + k], schrittMax(run.steps[k])], k);
        if (nx && r[0] != null && r[1] > 0 && r[0] / r[1] >= G.blindAnteilMax) fund('L6', st.datei, st.id + ' · Schritt ' + k, 'connect: alle Paare antippen = ' + r[0] + ' von ' + r[1]);
      }
    }
    gemessen.add('L2'); gemessen.add('L3'); gemessen.add('L6');
    await pg.close();

    /* L4 schlechtester Weg (nur HV) */
    for (const st of stufen.filter(s => /^hv_/.test(s.datei))) {
      const p = await neueSeite(Math.max(...G.breiten), 'de');
      try { await p.evaluate(id => startLevel(LEVELS.find(x => x.id === id)), st.id); } catch (e) {}
      await p.waitForTimeout(1200);
      if (!(await p.evaluate(() => !!(window.run && run.steps)))) { fund('L4', st.datei, st.id, 'Stufe startet nicht'); await p.close(); continue; }
      let ende = null;
      for (let a = 0; a < 120 && !ende; a++) {
        ende = await p.evaluate(() => { const t = document.body.innerText;
          if (document.querySelector('.stars-earned')) return 'sterne:' + (document.querySelector('.stars-earned').textContent.match(/★/g) || []).length;
          if (/verlassen|has left|غادر/.test(t) && !document.querySelector('#stageHost .stage')) return 'geht';
          return null; });
        if (ende) break;
        await p.evaluate(() => {
          const q = s => document.querySelector(s), sicht = e => e && e.offsetParent !== null && !e.disabled;
          if (sicht(q('#pcGzur'))) { q('#pcGzur').click(); window.__gz = (window.__gz || 0) + 1; return; }
          if (sicht(q('#nx'))) { q('#nx').click(); return; }
          const s = run && run.steps[run.stepIdx]; const d = (s && s.data) || {};
          const opts = [...document.querySelectorAll('#stageHost .opt, #stageHost .ge-opt, #stageHost button.gopt')].filter(sicht);
          if (opts.length && Array.isArray(d.options)) {
            const rang = d.options.map((o, i) => [(o.p || 0) * 1000 + (o.tr || 0) + (o.gefahr && window.__gz ? 1e6 : 0), i]).sort((x, y) => x[0] - y[0]);
            for (const [, i] of rang) { const el = opts.find(e => e.textContent.trim().startsWith(String(d.options[i].t).replace(/<[^>]+>/g, '').trim().slice(0, 20))); if (el) { el.click(); return; } }
          }
          const sk = q('#stageHost .skip-zeile button'); if (sicht(sk)) { sk.click(); return; }
          const sk2 = q('.skip-zeile button'); if (sicht(sk2)) sk2.click();
        });
        await p.waitForTimeout(500);
      }
      const tr = await p.evaluate(() => window.run ? run.trust : null);
      if (!ende) fund('L4', st.datei, st.id, 'schlechtester Weg endet nicht (Lauf haengt)');
      else if (ende !== 'geht') fund('L4', st.datei, st.id, 'Kunde geht nicht (Vertrauen ' + tr + '), Ergebnis ' + ende.replace('sterne:', '') + ' Sterne');
      await p.close();
    }
    gemessen.add('L4');
  } finally { await b.close(); srv.close(); }
}

/* =====================================================================
   Bericht
   ===================================================================== */
function geduldet(x) { return AUSN.some(a => a.code === x.code && (a.stufe === '*' || (x.datei && x.datei.includes(a.stufe)) || (x.wo && x.wo.includes(a.stufe)))); }
function bericht() {
  const offen = Object.keys(OFFEN);
  const echt = funde.filter(x => !geduldet(x)), gd = funde.length - echt.length;
  const zeilen = []; let bestanden = 0;
  for (const c of Object.keys(CODES)) {
    const n = echt.filter(x => x.code === c).length;
    let st;
    if (offen.includes(c)) st = 'offen';
    else if (!gemessen.has(c)) st = 'nicht gelaufen';
    else st = n ? 'durchgefallen' : 'bestanden';
    if (st === 'bestanden') bestanden++;
    zeilen.push({ c, st, n });
  }
  console.log('Sieb · ' + (STUFE ? 'Stufe ' + STUFE : 'alle Stufen') + ' · ' + new Date().toISOString().slice(0, 16).replace('T', ' ') + (OHNE_BROWSER ? ' · ohne Browser' : ''));
  console.log('');
  console.log('Code  Ergebnis         Funde  Pruefung');
  for (const z of zeilen) console.log(z.c.padEnd(5) + ' ' + z.st.padEnd(16) + ' ' + String(z.st === 'offen' ? '–' : z.n).padStart(5) + '  ' + CODES[z.c] + (z.st === 'offen' ? ' (' + OFFEN[z.c] + ')' : ''));
  if (gd) console.log('\nGeduldet laut sieb_ausnahmen.json: ' + gd);
  if (echt.length) {
    console.log('\nFunde (je Code die ersten 15):');
    for (const c of Object.keys(CODES)) {
      const a = echt.filter(x => x.code === c); if (!a.length) continue;
      a.slice(0, 15).forEach(x => console.log('  ' + c + '  ' + [x.datei, x.wo, x.sprache].filter(Boolean).join(' · ') + '  →  ' + x.text));
      if (a.length > 15) console.log('  ' + c + '  … und ' + (a.length - 15) + ' weitere');
    }
  }
  console.log('\nHandliste (Technik schreibt ja / nein / entfaellt in den Bericht):');
  console.log('  1. Jedes fachliche Urteil hat eine Quelle in quelle, gueltig zum rechtsstand.');
  console.log('  2. Die Uebersetzung aendert keine Dosis, Frist, Warnzeichen (Felder mit Zahl, 112, Arzt gelesen).');
  console.log('  3. Das Bild zeigt, wonach gefragt wird, und verraet die Antwort nicht vorher.');
  console.log('  4. Kein Satz in der Erklaerung setzt voraus, was der Spieler nicht getan hat.');
  const M = Object.keys(CODES).length;
  console.log('\nSieb: ' + bestanden + ' von ' + M + ' bestanden');
  if (JSONOUT) fs.writeFileSync(JSONOUT, JSON.stringify({ stufe: STUFE || 'alle', zeilen, funde: echt, geduldet: gd }, null, 1));
  process.exit(bestanden === M ? 0 : 1);
}

/* =====================================================================
   Selbsttest: Kopie des Spiels mit einer Teststufe, je ein Fehler pro Code
   ===================================================================== */
function selbsttest() {
  const os = require('os'); const T = fs.mkdtempSync(path.join(os.tmpdir(), 'siebtest_'));
  cp.execSync('cp -r ' + JSON.stringify(GAME) + ' ' + JSON.stringify(path.join(T, 'game')));
  for (const f of ['pruef_daten.js', 'pruef_skip.js', 'pruef_optionen.js', 'pruef_begriffe.js', 'pruef_alles.js', 'sieb_grenzen.json', 'sieb_ausnahmen.json']) if (fs.existsSync(path.join(HIER, f))) fs.copyFileSync(path.join(HIER, f), path.join(T, f));
  const D = path.join(T, 'game', 'data');
  /* Teststufe hv_99: Fehler fuer T1 (unbekannte mech), T2 (Kopfsumme falsch), T3 (Bild fehlt -> 404),
     L5 (gefahr p>0, tr -5), L8 (zwei volle), L9 (laengste richtig + Nur), C1 (Dosis weicht ab), C2 (112 fehlt in en),
     C3 (§ ohne Gesetz), C4 (gueltigBis abgelaufen), C5 (keine Quelle), C7 (Nummer), C8 (Zertifikat), L6 (sort einseitig) */
  const lang = 'Diese Antwort ist absichtlich sehr viel laenger als die anderen beiden Antworten zusammen, damit der Sieb sie findet.';
  const opts = l => [{ t: (l === 'de' ? 'Nur ' : '') + lang, p: 10, tr: 5 }, { t: 'Kurz.', p: 10, tr: 0 }, { t: 'Gefahr.', p: 5, tr: -5, gefahr: true, schaden: 'x' }];
  const step = l => [
    { mech: 'mcq', data: { title: 'Test', q: l === 'de' ? 'Gib 500 mg. § 17 Abs. 2 gilt. Notruf 112. Zertifikat. Vers.-Nr. A123456780' : (l === 'en' ? 'Give 400 mg. § 17 applies.' : 'أعط 500 mg. § 17 Abs. 2. 112.'), options: opts(l), expl: 'x' } },
    { mech: 'gibtsnicht', data: { title: 'x' } },
    { mech: 'sort', data: { title: 's', cards: [{ t: 'a', flag: true }, { t: 'b', flag: true }, { t: 'c', flag: true }, { t: 'd', flag: false }] } },
    { mech: 'mcq', data: { title: 'Bild', img: 'assets/GIBT_ES_NICHT_v001.webp', q: 'x', options: [{ t: 'a', p: 10 }, { t: 'bb', p: 0 }], expl: 'x' } }
  ];
  fs.writeFileSync(path.join(D, 'hv_99_siebtest.js'),
    '/* Teststufe fuer den Selbsttest des Siebs.\n   Punkte: 10 = 999\n*/\n' +
    'window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_99_siebtest"]={rechtsstand:"2020-01-01",gueltigBis:"2021-01-01"};\n' +
    'TOPICS.sieb_test = Object.assign(TOPICS.sieb_test||{}, { steps:' + JSON.stringify(step('de')) + ', steps_en:' + JSON.stringify(step('en')) + ', steps_ar:' + JSON.stringify(step('ar')) + ' });\n');
  let idx = fs.readFileSync(path.join(T, 'game', 'index.html'), 'utf8');
  idx = idx.replace(/(var LEVELS\s*=\s*\[)/, '$1\n  { id:"L99", topic:"sieb_test", name:"Siebtest", title:"Siebtest" },');
  idx = idx.replace(/(TOPICS\.[A-Za-z0-9_]+\s*=\s*\{)/, 'TOPICS.sieb_test = { src:"data/hv_99_siebtest.js", title:"Siebtest" };\n$1');
  fs.writeFileSync(path.join(T, 'game', 'index.html'), idx);
  const j = path.join(T, 'erg.json');
  const r = cp.spawnSync(process.execPath, [path.join(T, 'pruef_alles.js'), '--stufe=hv_99_siebtest', '--json=' + j, '--wurzel=' + T].concat(ARG.includes('--ohne-browser') ? ['--ohne-browser'] : []), { cwd: T, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  if (!fs.existsSync(j)) { console.log(r.stdout, r.stderr); console.log('Selbsttest: Sieb lief nicht.'); process.exit(2); }
  const e = JSON.parse(fs.readFileSync(j, 'utf8'));
  const erwartet = ['T1', 'T2', 'L5', 'L6', 'L8', 'L9', 'C1', 'C2', 'C3', 'C4', 'C5', 'C7', 'C8'].concat(ARG.includes('--ohne-browser') ? [] : ['T3']);
  let ok = 0;
  console.log('Selbsttest · Teststufe hv_99_siebtest (nicht hochladen)');
  for (const c of erwartet) { const n = e.funde.filter(x => x.code === c).length; console.log('  ' + c.padEnd(4) + (n ? 'erkannt (' + n + ')' : 'NICHT erkannt')); if (n) ok++; }
  console.log('Nicht im Selbsttest (Code-Pruefungen am echten Motor): T4 T5 T6 T7 T8 T9 L1 L2 L3 L4 C6; offen: L7 L10 L11 L12');
  console.log('Selbsttest: ' + ok + ' von ' + erwartet.length + ' Fehlern erkannt');
  fs.rmSync(T, { recursive: true, force: true });
  process.exit(ok === erwartet.length ? 0 : 1);
}
