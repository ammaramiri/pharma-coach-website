#!/usr/bin/env node
/* =====================================================================
   pruef_begriffe.js · Pharma-Coach: The Game
   Prueft arabische Texte auf woertlich uebersetzte Fachbegriffe, die
   Ammar am 13.12.2026 gesperrt hat. Kundenstufen (hv_*) sind ausgenommen.

   Aufruf aus dem Wurzelverzeichnis des Repos:
     node pruef_begriffe.js
   Exit 0: kein gesperrter Ausdruck gefunden.
   Exit 1: mindestens ein Fund (Datei, Zeile, Ausdruck, Ersatz).

   Regel: klareres Arabisch, dahinter der deutsche Fachbegriff in Klammern,
   z. B. «المستودع (Großhandel)», «عقد الرابات (Rabattvertrag)».
   ===================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const DATA = path.join(process.cwd(), 'game', 'data');
if (!fs.existsSync(DATA)) { console.error('game/data nicht gefunden. Aus dem Repo-Wurzelverzeichnis aufrufen.'); process.exit(2); }

const GESPERRT = [
  [/تاجر الجملة|تاجر جملة|تجار الجملة/, 'المستودع (Großhandel)'],
  [/عقود? (?:ال)?(?:خصم|تخفيض)/, 'عقد الرابات (Rabattvertrag)'],
  [/دواء عقد (?:ال)?(?:خصم|تخفيض)/, 'دواء عقد الرابات (Rabattarzneimittel)'],
  [/الدرع (?:الأول|الثاني)|درع ثان|خارج الدرع/, 'الحماية من الريتاكس (Retaxschutz)'],
  [/سوندر/, 'الرمز الخاص (Sonder-PZN)'],
];

const funde = [];
for (const f of fs.readdirSync(DATA).filter(n => n.endsWith('.js') && !n.startsWith('hv_'))) {
  fs.readFileSync(path.join(DATA, f), 'utf8').split('\n').forEach((zeile, i) => {
    for (const [re, ersatz] of GESPERRT) {
      const m = zeile.match(re);
      if (m) funde.push(`${f}:${i + 1}  «${m[0]}»  ->  ${ersatz}`);
    }
  });
}
if (funde.length) { console.log('Gesperrte Begriffe gefunden:\n' + funde.join('\n')); process.exit(1); }
console.log('Begriffe: 0 Funde.');
