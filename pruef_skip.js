#!/usr/bin/env node
/* =====================================================================
   pruef_skip.js · Pharma-Coach: The Game · U-363 (Paket 02, 28.12.2026)
   Ammars Regel (20.12.2026): jede Einheit mit Punkten hat "Überspringen".
   Geht alle Bereiche durch und meldet jede Einheit mit Punkten ohne Knopf.

   Aufruf aus dem Wurzelverzeichnis des Repos:
     node pruef_skip.js                alle Bereiche
     node pruef_skip.js --nur=hv       nur ein Bereich: hv | buero | rez | qms | revision | team
     node pruef_skip.js --json=x.json  Funde zusaetzlich als JSON

   Methode je Bereich:
     HV, Büro, Rezeptprüfung  im Browser: jeder Schritt mit schrittMax > 0
                              wird gezeichnet; gesucht wird .skip-zeile button
     Rezeptur                 im Browser: jeder Fall wird durchlaufen, jede
                              Station mit dem Kopfknopf .rz-skip uebersprungen;
                              eine Frage ohne Kopfknopf ist ein Fund
     QMS, Revision            im Code: der Schirm, der eine Einheit mit Punkten
                              zeichnet, muss einen Überspringen-Knopf bauen
     Team, Plan               im Code: Schritt mit Punkten, dessen type nicht
                              in SKIP_TYPEN (team_engine.js) steht
   Browser: Paket "playwright" (oder playwright-core). Chrome-Pfad optional
   ueber PC_CHROME. Ohne Browser laufen nur die Code-Pruefungen, Exit 2.
   Exit 0: keine Luecke. Exit 1: Luecken. Exit 2: Pruefung unvollstaendig.
   ===================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), vm = require('vm');
const ARG = process.argv.slice(2);
const opt = (n, d) => { const a = ARG.find(x => x.startsWith('--' + n + '=')); return a ? a.split('=').slice(1).join('=') : d; };
const NUR = opt('nur', ''), JSONOUT = opt('json', '');
const GAME = path.join(process.cwd(), 'game');
if (!fs.existsSync(path.join(GAME, 'index.html'))) { console.error('game/index.html nicht gefunden. Aus dem Repo-Wurzelverzeichnis aufrufen.'); process.exit(2); }
const will = b => !NUR || NUR === b;
const luecken = [], zaehler = {};
let unvollstaendig = [];
const einheit = (bereich, n) => { zaehler[bereich] = zaehler[bereich] || { einheiten: 0, ohne: 0 }; zaehler[bereich].einheiten += n; };
const luecke = (bereich, wo, text) => { luecken.push({ bereich, wo, text }); zaehler[bereich] = zaehler[bereich] || { einheiten: 0, ohne: 0 }; zaehler[bereich].ohne++; };

/* ---------- Code-Hilfen ---------- */
const INDEX = fs.readFileSync(path.join(GAME, 'index.html'), 'utf8');
const lesen = f => fs.readFileSync(path.join(GAME, f), 'utf8');
function koerper(text, kopf) {
  const i = text.indexOf(kopf); if (i < 0) return null;
  let k = text.indexOf('{', i), d = 0;
  for (; k < text.length; k++) { if (text[k] === '{') d++; else if (text[k] === '}' && --d === 0) break; }
  return text.slice(i, k + 1);
}
function datenLaden(f) {
  const sb = { TOPICS: {}, PERSONAS: {}, console: { log() {}, warn() {}, error() {} } };
  sb.window = sb; vm.createContext(sb);
  const STUB = 'var __P=new Proxy(function(){},{get:function(t,k){return k===Symbol.toPrimitive?function(){return""}:(k==="length"?0:__P);},apply:function(){return __P;}});';
  let stubs = STUB; const code = lesen('data/' + f);
  for (let i = 0; i < 60; i++) {
    try { vm.runInContext(stubs + code, sb); return sb; }
    catch (e) { const m = /^(\w+) is not defined$/.exec(e.message); if (m) { stubs += 'var ' + m[1] + '=__P;'; continue; } return sb; }
  }
  return sb;
}

/* ---------- QMS (Code) ---------- */
if (will('qms')) {
  const Q = lesen('js/qms_engine.js');
  const knopf = b => !!b && /w\('ueberspringen'\)|qms-skip/.test(b);
  const schirm = { ereignis: koerper(Q, 'function ereignisSchirm('), baukasten: koerper(Q, 'function baukastenSchirm('), zuordnung: koerper(Q, 'function zuordnungSchirm(') };
  /* ereignisSchirm verzweigt am Anfang zu den anderen beiden; fuer "ereignis" zaehlt der Teil danach */
  if (schirm.ereignis) schirm.ereignis = schirm.ereignis.replace(/if\(e\.typ==='baukasten'\)[^\n]*\n|if\(e\.typ==='zuordnung'\)[^\n]*\n/g, '');
  const meta = datenLaden('qms_meta.js').PCQmsMeta || { reihenfolge: [] };
  for (const id of meta.reihenfolge) {
    const kap = Object.values(datenLaden('qms_' + id + '.js').PCQmsChapters || {})[0];
    for (const ev of ((kap && kap.ereignisse) || [])) {
      einheit('QMS', 1);
      if (!schirm[ev.typ]) luecke('QMS', id + ' · ' + ev.id, 'kein Schirm fuer typ ' + ev.typ);
      else if (!knopf(schirm[ev.typ])) luecke('QMS', id + ' · ' + ev.id + ' (' + ev.typ + ')', 'Schirm baut keinen Überspringen-Knopf');
    }
  }
}

/* ---------- Revision (Code) ---------- */
if (will('revision')) {
  const start = INDEX.indexOf('var PCRevision=(function(){');
  const R = start >= 0 ? INDEX.slice(start, INDEX.indexOf('function pcRevisionOpen(', start)) : '';
  const view = koerper(R, 'function itemView(');
  const hatKnopf = !!view && /w\('skip'\)|rev-skip/.test(view);
  const meta = datenLaden('revision_meta.js').PCRevisionMeta || { available: [] };
  for (const ch of meta.available) {
    const items = (datenLaden('revision_' + ch + '.js').PCRevisionChapters || {})[ch] || [];
    einheit('Revision', items.length);
    if (!hatKnopf) items.forEach(it => luecke('Revision', it.id, 'itemView baut keinen Überspringen-Knopf'));
  }
  if (!view) unvollstaendig.push('Revision: itemView nicht gefunden');
}

/* ---------- Team, Plan (Code) ---------- */
if (will('team')) {
  const T = lesen('js/team_engine.js');
  const m = /var SKIP_TYPEN=\{([^}]*)\}/.exec(T);
  const typen = new Set(m ? m[1].split(',').map(x => x.split(':')[0].trim()) : []);
  if (!m) unvollstaendig.push('Team: SKIP_TYPEN nicht gefunden');
  const pkt = s => Math.max(s.points || 0, ...((s.options || []).map(o => o.points || 0)), ...((s.checks || []).map(c => c.points || 0)), ...((s.cards || []).map(c => c.points || 0)), 0);
  for (const f of fs.readdirSync(path.join(GAME, 'data')).filter(f => /^(team_|plan_)/.test(f))) {
    const sb = datenLaden(f), w = Object.assign({}, sb.PC_TEAM || {}, sb.PC_PLAN || {});
    for (const [id, Tt] of Object.entries(w)) (Tt.steps || []).forEach(s => {
      if (pkt(s) <= 0) return;
      einheit('Team/Plan', 1);
      if (!typen.has(s.type)) luecke('Team/Plan', id + ' · ' + s.id, 'type "' + s.type + '" hat kein Überspringen');
    });
  }
}

/* ---------- Browser-Teil ---------- */
const brauchtBrowser = will('hv') || will('buero') || will('rez');
(async () => {
  if (brauchtBrowser) {
    let pw = null;
    try { pw = require('playwright'); } catch (e) { try { pw = require('playwright-core'); } catch (e2) {} }
    if (!pw) {
      try { pw = require(path.join(require('child_process').execSync('npm root -g').toString().trim(), 'playwright')); } catch (e3) {}
    }
    if (!pw) unvollstaendig.push('Browser fehlt (npm i playwright): HV, Büro, Rezeptur nicht geprueft');
    else await browserTeil(pw);
  }
  bericht();
})().catch(e => { console.error(e); process.exit(2); });

function server() {
  const typ = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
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
  if (process.env.PC_CHROME) launch.executablePath = process.env.PC_CHROME;
  else if (fs.existsSync('/usr/bin/google-chrome')) launch.executablePath = '/usr/bin/google-chrome';
  const b = await pw.chromium.launch(launch);
  const seite = async () => {
    const pg = await b.newPage({ viewport: { width: 390, height: 844 } });
    pg.fehler = []; pg.on('pageerror', e => pg.fehler.push(String(e).slice(0, 140)));
    await pg.route('**/*', r => /google|gstatic|firebase/.test(r.request().url()) ? r.abort() : r.continue());
    await pg.goto(url); await pg.evaluate(() => { state.guideSeen = true; }); await pg.waitForTimeout(500);
    return pg;
  };
  try {
    /* HV und Büro/Rezeptprüfung: jeden Schritt zeichnen */
    if (will('hv') || will('buero')) {
      const pg = await seite();
      const listen = [];
      if (will('hv')) listen.push(['HV', 'LEVELS']);
      if (will('buero')) listen.push(['Büro', 'OFFICE_LEVELS']);
      for (const [bereich, liste] of listen) {
        const ids = await pg.evaluate(l => window[l] ? window[l].map(x => x.id) : eval(l).map(x => x.id), liste);
        for (const lid of ids) {
          await pg.evaluate(([l, i]) => startLevel(eval(l).find(x => x.id === i)), [liste, lid]);
          await pg.waitForTimeout(1200);
          const n = await pg.evaluate(() => run && run.steps ? run.steps.length : 0);
          if (!n) { unvollstaendig.push(bereich + ' ' + lid + ': Stufe startet nicht'); continue; }
          for (let k = 0; k < n; k++) {
            const mx = await pg.evaluate(k => schrittMax(run.steps[k]), k);
            if (mx <= 0) continue;
            await pg.evaluate(k => { run.stepIdx = k; runStep(); }, k);
            /* bis 4 Runden: Knopf da = gut; #nx ohne Zutun = automatische Wertung (keine Einheit);
               nur ein Weiter-Knopf (Einleitung, Tipptext) = antippen und weiter schauen */
            let st = 'leer';
            for (let runde = 0; runde < 4 && st === 'leer'; runde++) {
              for (let t = 0; t < 20; t++) {
                st = await pg.evaluate(() => {
                  const h = document.querySelector('#stageHost'); if (!h) return 'leer';
                  if (h.querySelector('.skip-zeile button')) return 'knopf';
                  if (h.querySelector('#nx')) return 'auto';
                  return 'leer';
                });
                if (st !== 'leer') break;
                await pg.waitForTimeout(500);
              }
              if (st === 'leer') await pg.evaluate(() => {
                const bs = [...document.querySelectorAll('#stageHost .stage-body button')].filter(b => b.offsetParent && !b.disabled);
                if (bs.length === 1) bs[0].click();
              });
            }
            if (st === 'auto') continue;
            einheit(bereich, 1);
            if (st !== 'knopf') { const m = await pg.evaluate(k => run.steps[k].mech, k); luecke(bereich, lid + ' · Schritt ' + k + ' (' + m + ', ' + mx + ' P.)', 'kein Überspringen-Knopf'); }
          }
          await pg.evaluate(() => { try { if (window.__pcMechStop) window.__pcMechStop(); } catch (e) {} });
        }
      }
      if (pg.fehler.length) unvollstaendig.push('JS-Fehler beim Zeichnen: ' + pg.fehler.slice(0, 3).join(' | '));
      await pg.close();
    }
    /* Rezeptur: jeden Fall mit Ueberspringen durchlaufen */
    if (will('rez')) {
      const faelle = fs.readdirSync(path.join(GAME, 'data')).filter(f => /^rez_\d+\.js$/.test(f)).map(f => f.slice(4, 6));
      for (const id of faelle) {
        const pg = await seite();
        await pg.evaluate(i => rezStarten(i), id); await pg.waitForTimeout(2500);
        const gesehen = new Set(); let fertig = false;
        for (let schritt = 0; schritt < 160 && !fertig; schritt++) {
          const z = await pg.evaluate(() => {
            const sicht = e => e && e.offsetParent !== null && !e.disabled;
            const titel = (document.querySelector('.rz-kopf-titel') || {}).textContent || '';
            const skip = [...document.querySelectorAll('.rz-skip')].find(e => sicht(e) && !e.classList.contains('rz-merkk'));
            const frage = [...document.querySelectorAll('.rz-option')].filter(sicht);
            const haupt = [...document.querySelectorAll('.rz-btn.rz-haupt, .rz-btn')].filter(sicht);
            const ende = !!document.querySelector('.rz-auswertung, .rz-ende, .rz-ergebnis') && !skip && !frage.length;
            return { titel, skip: !!skip, frage: frage.length, haupt: haupt.length, ende };
          });
          if (z.ende) { fertig = true; break; }
          if (z.skip) { const key = z.titel.trim(); if (!gesehen.has(key)) { gesehen.add(key); einheit('Rezeptur', 1); }
            await pg.evaluate(() => { const e = [...document.querySelectorAll('.rz-skip')].find(e => e.offsetParent && !e.classList.contains('rz-merkk')); e.click(); }); await pg.waitForTimeout(700); continue; }
          if (z.frage && !z.haupt) {
            const key = z.titel.trim() + ' · Frage';
            if (!gesehen.has(key)) { gesehen.add(key); einheit('Rezeptur', 1); luecke('Rezeptur', 'REZ_' + id + ' · ' + key, 'Frage mit Punkten ohne Überspringen-Knopf'); }
            await pg.evaluate(() => { const e = [...document.querySelectorAll('.rz-option')].find(e => e.offsetParent && !e.disabled); e.click(); }); await pg.waitForTimeout(600);
            continue;
          }
          if (z.haupt) { await pg.evaluate(() => { const bs = [...document.querySelectorAll('.rz-btn.rz-haupt, .rz-btn')].filter(e => e.offsetParent && !e.disabled); bs[bs.length - 1].click(); }); await pg.waitForTimeout(700); continue; }
          fertig = true;
        }
        if (pg.fehler.length) unvollstaendig.push('REZ_' + id + ' JS-Fehler: ' + pg.fehler.slice(0, 2).join(' | '));
        await pg.close();
      }
    }
  } finally { await b.close(); srv.close(); }
}

function bericht() {
  if (JSONOUT) fs.writeFileSync(JSONOUT, JSON.stringify({ zaehler, luecken, unvollstaendig }, null, 1));
  console.log('Überspringen · Einheiten mit Punkten und Luecken je Bereich:');
  for (const [k, v] of Object.entries(zaehler)) console.log('  ' + k.padEnd(14) + String(v.einheiten).padStart(5) + ' Einheiten   ohne Knopf: ' + v.ohne);
  if (luecken.length) {
    console.log('\nLuecken (' + luecken.length + '):');
    const proBereich = {};
    for (const l of luecken) (proBereich[l.bereich] = proBereich[l.bereich] || []).push(l);
    for (const [k, arr] of Object.entries(proBereich)) {
      arr.slice(0, 12).forEach(l => console.log('  ' + k + '  ' + l.wo + '  →  ' + l.text));
      if (arr.length > 12) console.log('  ' + k + '  … und ' + (arr.length - 12) + ' weitere');
    }
  }
  if (unvollstaendig.length) { console.log('\nUnvollstaendig:'); unvollstaendig.forEach(u => console.log('  ! ' + u)); }
  process.exit(unvollstaendig.length ? 2 : (luecken.length ? 1 : 0));
}
