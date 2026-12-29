/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["buero_b5_retax_rezeptur_tax"]={rechtsstand:"2027-01-01",gueltigBis:"2027-12-31"};
/* =====================================================================
   BÜRO · RETAX · B5 · retax_rezeptur_tax
   Quelle: FALL_Retax_Level_03_retax_rezeptur_tax_v4.md (02_Fallsammlungen)
   und TECHNIK_Brief_Retax_B5_retax_rezeptur_tax.md (07.12.2026).
   Gebaut von Technik am 07.12.2026. Geladen erst beim Start des Falls
   durch levelDaten(); der Stummel in index.html traegt nur Titel,
   Banner und src.
   Kassen in der Oberflaeche: Girsberg Prüfdienst fuer Betriebskasse
   Nordstern (keine echten Namen).
   Punkte: 0 + 25×6 + 50 = 200
   Mit TECHNIK markierte Zeilen: kurze Bedienungs- und Rueckmeldetexte,
   die weder v4 noch der Brief enthalten (Option-Hinweise h, fehlende
   x in EN und in Schritt 5, okH/badH, Titel und CTA der Szene 1,
   Verbinden-Hinweis, why der Aussage, EN der Fehlgriff- und
   Paarnotizen). Sie stuetzen sich woertlich auf die Erklaerungen in v4.
   Verbinden (Schritt 6): Mech.connect mischt nicht. Die Nachweise
   stehen deshalb NICHT in der Reihenfolge der Vorwuerfe, sonst waere
   Paar n immer "Karte n mit Karte n+5" (Technik, 07.12.2026).
===================================================================== */

/* ---------- B5 · gemeinsame Bausteine ---------- */
var R3_GIRSBERG  = "#601830";   /* Girsberg Pruefdienst · weinrot */
var R3_NORDSTERN = "#1878A8";   /* Betriebskasse Nordstern · blau */
var R3_LOGO_G = "assets/Retax/retax_logo_girsberg_pruefdienst.webp";
var R3_LOGO_N = "assets/Retax/retax_logo_betriebskasse_nordstern.webp";

/* Flaechen, Ecken: oben links, oben rechts, unten rechts, unten links */
var R3_SCREEN_BESCHEID = {quad:[[41.6,13.5],[83.0,20.0],[81.3,59.0],[42.2,57.5]], ratio:0.59};
var R3_BLATT           = {quad:[[15.3,12.6],[77.2,5.4],[82.0,70.0],[20.5,92.0]], ratio:0.64};
var R3_SCREEN_NAH      = {quad:[[7.5,6.5],[89.5,7.0],[89.5,84.5],[7.5,84.0]], ratio:0.60};
var R3_GITTER          = {quad:[[32.4,10.6],[91.8,9.7],[91.4,68.4],[32.5,66.7]], ratio:0.55};

var R3_L_BESCHEID = [
  {cls:"rx-band", l:0, t:0, w:100, h:15, bg:R3_GIRSBERG},
  {img:R3_LOGO_G, l:3.5, t:2.0, w:11, h:11},
  {tx:"Girsberg Prüfdienst",          l:17, t:4.0, w:78, fs:6.0, cls:"rx-w rx-b"},
  {tx:"für Betriebskasse Nordstern",  l:5,  t:20,  w:70, fs:4.4},
  {tx:"Beanstandung 218 · Taxfehler", l:5,  t:31,  w:92, fs:5.2, cls:"rx-b"},   /* w 70 -> 92: sonst drei Punkte (Technik) */
  {tx:"Rezepturposition",             l:5,  t:44,  w:52, fs:5.0},
  {tx:"− 36,41 EUR",                  l:52, t:42,  w:46, fs:7.0, cls:"rx-b rx-r"},
  {tx:"§ 5 Abs. 2 AMPreisV",          l:5,  t:80,  w:90, fs:4.4}
];
var R3_L_BLATT = [
  {tx:"Rezepturposition",                    l:8, t:8,  w:84, fs:6.0, cls:"rx-b"},
  {tx:"Gemäß § 5 Abs. 2 AMPreisV ist vom",   l:8, t:24, w:84, fs:4.2},
  {tx:"Apothekeneinkaufspreis der für die",  l:8, t:32, w:84, fs:4.2},
  {tx:"Zubereitung erforderlichen Mengen",   l:8, t:40, w:84, fs:4.2},
  {tx:"an Stoffen auszugehen.",              l:8, t:48, w:84, fs:4.2},
  {tx:"Taxfehler, z. B. falsche Menge",      l:8, t:64, w:84, fs:4.6, cls:"rx-b"},
  {tx:"o. Aufschlag/Abschlag",               l:8, t:72, w:84, fs:4.6, cls:"rx-b"}
];
/* Brief: drei lange Zeilen; bei 390 px mit drei Punkten abgeschnitten.
   Deshalb wie auf dem Blatt in kurze Zeilen geteilt (Technik, 07.12.2026). */
var R3_L_ZEILE = [
  {cls:"rx-band", l:0, t:0, w:100, h:11, bg:R3_GIRSBERG},
  {tx:"Girsberg Prüfdienst", l:4, t:2.5, w:70, fs:4.6, cls:"rx-w rx-b"},
  {tx:"Beanstandung 218",    l:5, t:16,  w:60, fs:5.0, cls:"rx-b"},
  {tx:"Gemäß § 5 Abs. 2 AMPreisV ist vom",  l:5, t:28, w:90, fs:4.0},
  {tx:"Apothekeneinkaufspreis der für die", l:5, t:35, w:90, fs:4.0},
  {tx:"Zubereitung erforderlichen Mengen",  l:5, t:42, w:90, fs:4.0},
  {tx:"an Stoffen auszugehen.",             l:5, t:49, w:90, fs:4.0},
  {tx:"Taxfehler, z. B. falsche Menge",     l:5, t:64, w:88, fs:4.6, cls:"rx-b"},
  {tx:"o. Aufschlag/Abschlag",              l:5, t:72, w:88, fs:4.6, cls:"rx-b"}
];
/* Rezepturberechnung: Zeilen in den gemessenen Baendern von scene_05 */
var R3_L_RECHNUNG = [
  /* zweizeilig im Band 5,5–27,6: einzeilig endet die Zeile mit drei Punkten (Technik) */
  {tx:"Wirkstoff · 2 g",                  l:3,  t:7.5,  w:44, fs:3.8},
  {tx:"aus 10-g-Packung",                 l:3,  t:15.5, w:44, fs:3.8},
  {tx:"EK für 2 g",                       l:52, t:11.5, w:45, fs:3.8},
  {tx:"Grundlage · 48 g",                 l:3,  t:33.5, w:44, fs:3.8},
  {tx:"EK für 48 g",                      l:52, t:33.5, w:45, fs:3.8},
  {tx:"Herstellungszuschlag",             l:3,  t:55.0, w:44, fs:3.8},
  {tx:"zweimal berechnet",                l:52, t:55.0, w:45, fs:3.8},
  {tx:"Apothekenabschlag",                l:3,  t:76.5, w:44, fs:3.8},
  {tx:"2,07 EUR",                         l:52, t:76.5, w:45, fs:3.8}
];

/* Bilder und Dokumente sind in allen drei Sprachen gleich: das Papier
   wechselt die Sprache nicht, nur die Erzaehlung. */
var R3_SEQ1 = [
  {img:"assets/Retax/retax3_scene_01_bescheid_prueffdienst.webp",
   quad:R3_SCREEN_BESCHEID.quad, ratio:R3_SCREEN_BESCHEID.ratio, layers:R3_L_BESCHEID, ms:1600},
  {img:"assets/Retax/retax3_scene_03_zwei_zeilen_nah.webp",
   quad:R3_SCREEN_NAH.quad, ratio:R3_SCREEN_NAH.ratio, layers:R3_L_ZEILE, ms:1700},
  {img:"assets/Retax/retax3_scene_02_blatt_rezepturposition.webp",
   quad:R3_BLATT.quad, ratio:R3_BLATT.ratio, layers:R3_L_BLATT}
];
function r3Waage(){ return {img:"assets/Retax/retax3_scene_04_dose_auf_waage.webp"}; }
function r3Rechnung(){
  /* naeher heran: auf dem Telefon ist der Bildschirm sonst zu klein zum Lesen (Technik) */
  return {img:"assets/Retax/retax3_scene_05_berechnung_bildschirm.webp",
          quad:R3_GITTER.quad, ratio:R3_GITTER.ratio, layers:R3_L_RECHNUNG, zoom:{k:1.55, x:29.5, y:5}};
}
function r3RechnungVerbinden(){
  var v=r3Rechnung();
  v.after={onlyGood:true, seq:[
    {img:"assets/Retax/retax3_scene_06_zwei_tiegel.webp", ms:800},
    {img:"assets/Retax/retax3_scene_09_bestellbildschirm.webp", ms:800}]};
  return v;
}
function r3Dose(){
  return {img:"assets/Retax/retax3_scene_07_grosse_dose_kleine_menge.webp",
          after:{onlyGood:true, seq:[{img:"assets/Retax/retax3_scene_08_lieferschein_karton.webp", ms:700}]}};
}
function r3Moerser(){ return {img:"assets/Retax/retax3_scene_10_moerser_fertige_creme.webp"}; }
function r3Bescheide(){
  return {img:"assets/Retax/retax3_scene_11_zwei_bescheide_nebeneinander.webp",
          after:{onlyGood:true, seq:[{img:"assets/Retax/retax3_scene_13_ein_brief_zwei_blaetter.webp", ms:800}]}};
}
function r3Muenzen(){
  return {img:"assets/Retax/retax3_scene_12_muenzen_und_brief.webp",
          after:{count:{from:62.94, to:60.16, ms:1400, dec:",", suffix:" €", top:62, size:7}}};
}
/* Tippleiste unter der Rechnung: nur der Name der Zeile, der Inhalt steht auf dem Bildschirm */
function r3Zeilen(head, sub, z, n){
  return {head:head, sub:sub, rows:[
    [{k:"z1", l:z+" 1", v:n[0]}, {k:"z2", l:z+" 2", v:n[1]}],
    [{k:"z3", l:z+" 3", v:n[2]}, {k:"z4", l:z+" 4", v:n[3]}]]};
}
/* Verbinden: 0–4 Vorwuerfe, 5–9 Nachweise in anderer Reihenfolge */
var R3_THUMB = ["assets/Retax/retax3_thumb_01_menge_falsch.webp",
                "assets/Retax/retax3_thumb_02_zuschlag_doppelt.webp",
                "assets/Retax/retax3_thumb_03_sonderpzn_falsch.webp",
                "assets/Retax/retax3_thumb_04_packung_unwirtschaftlich.webp",
                "assets/Retax/retax3_thumb_05_einkaufspreis.webp",
                "assets/Retax/retax3_thumb_10_preisliste.webp",
                "assets/Retax/retax3_thumb_08_herstellungsart.webp",
                "assets/Retax/retax3_thumb_06_lieferbeleg.webp",
                "assets/Retax/retax3_thumb_09_frequenz.webp",
                "assets/Retax/retax3_thumb_07_berechnung.webp"];
/* namen: 5 Vorwuerfe in Fallreihenfolge, dann 5 Nachweise in Fallreihenfolge */
function r3Items(namen, vorwurf, nachweis){
  var ord=[0,1,2,3,4, 9,7,5,8,6];   /* Anzeige 5..9 = Nachweis 5,3,1,4,2 */
  return ord.map(function(k,i){ return {n:namen[k], s:(i<5?vorwurf:nachweis), img:R3_THUMB[i]}; });
}
/* Paare in Anzeigeindizes: Vorwurf 1 -> Lieferbeleg (7), 2 -> Berechnung (9),
   3 -> Herstellungsart (6), 4 -> Frequenz (8), 5 -> Preisliste (5) */
function r3Paare(notiz){ return [[0,7,notiz[0]],[1,9,notiz[1]],[2,6,notiz[2]],[3,8,notiz[3]],[4,5,notiz[4]]]; }

TOPICS.retax_rezeptur_tax = Object.assign(TOPICS.retax_rezeptur_tax || {}, {
  de:"Die Taxe", en:"The Pricing", ar:"التسعير",
  tag:"Retax",
  banner:"assets/Retax/retax3_scene_05_berechnung_bildschirm.webp",
  sub:{de:"Büro · Retax", en:"Office · Claw-back", ar:"المكتب · ريتاكس (Retax)"},
  badges:[],
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Büro",
  title:"Die Taxe · Wenn der Fehler nicht in der Abgabe liegt",
  cta:"Bescheid prüfen →", /* TECHNIK */
  visual:{seq:R3_SEQ1},
  bubbles:[
   {who:"Büro",txt:"Ein Bescheid des Girsberg Prüfdienstes zugunsten der Betriebskasse Nordstern. Nettobetrag sechsunddreißig Euro einundvierzig. Die Abgaben stammen aus dem Dezember, der Bescheid aus dem Juli."},
   {who:"Büro",txt:"Auf dem beiliegenden Blatt eine Rezepturposition, darunter zwei Zeilen: <b>Gemäß § 5 Abs. 2 AMPreisV ist vom Apothekeneinkaufspreis der für die Zubereitung erforderlichen Mengen an Stoffen und Fertigarzneimitteln auszugehen.</b> und <b>Taxfehler, z. B. falsche Menge o. Aufschlag/Abschlag</b>."},
   {who:"Büro",txt:"Die Rezeptur selbst habe ich wie verordnet ausgehändigt."}]}},

 {mech:"mcq",data:{kicker:"Entscheidung · Welche Mengen",
  title:"Von welchen Mengen ist auszugehen?",
  visual:r3Waage(),
  options:[
   {t:"Von den bestellten Mengen",p:0,tr:0,h:"Die Bestellung ist meine Sache", /* TECHNIK h */
    x:"Was beim Großhandel bestellt wurde, ist meine Entscheidung."},
   {t:"Von den erforderlichen Mengen",p:25,tr:0,ok:true,h:"Die erforderlichen Mengen",
    x:"Der Wortlaut: der für die Zubereitung erforderlichen Mengen."},
   {t:"Von der angebrochenen Packung",p:0,tr:0,h:"Der häufigste Fehler",
    x:"Der häufigste Fehler: zwei Gramm verbraucht, zehn berechnet."},
   {t:"Von den verordneten Mengen",p:0,tr:0,h:"Maßgeblich ist die Herstellung",
    x:"Verordnet und erforderlich fallen meist zusammen, maßgeblich ist die Herstellung."}],
  expl:"Der Wortlaut: <b>der für die Zubereitung erforderlichen Mengen</b>. Also die für die Zubereitung erforderlichen Mengen, nicht die ganze Packung und nicht alles, was bestellt wurde. Hier liegt der häufigste Fehler in der Rezepturtaxation: Eine Packung zu zehn Gramm wird angebrochen, zwei Gramm werden verwendet, und zehn werden berechnet. Die verbleibenden acht sind Verwurf, und Verwurf ist eine wirtschaftliche Frage, die bei der Wahl der Packungsgröße zu lösen ist, nicht auf der Rechnung. Dem entspricht Anlage 10 der Hilfstaxe, Ziffer 1.1: Abgerechnet wird auf Basis der tatsächlich verordneten Mengen."}},

 {mech:"hunt",data:{kicker:"Suche · vier Zeilen",
  title:"Vier Zeilen der Rezepturberechnung. Tippe die Zeile mit dem Fehler an.",
  visual:r3Rechnung(),
  penalty:true, p:25,
  doc:r3Zeilen("Rezepturberechnung","EDV · Position antippen","Zeile",
    ["Wirkstoff","Grundlage","Herstellungs\u00ADzuschlag","Apotheken\u00ADabschlag"]),
  answer:"z3",
  wrong:{
   z1:"§ 5 Abs. 2 sauber angewandt: EK für 2 g, nicht für 10.",
   z2:"Die Grundlage ist korrekt berechnet.",
   z4:"2,07 € ist richtig. Das ist eine Zubereitung."},
  okH:"Der doppelte Zuschlag", badH:"Nicht diese Zeile", /* TECHNIK */
  expl:"Die Zeilen 1 und 2 wenden § 5 Abs. 2 sauber an. Zeile 4 ist korrekt: Eine Zubereitung nach § 5 Abs. 3 AMPreisV trägt einen Abschlag von 2,07 €, nicht 5 %. Der Fehler steckt im Herstellungszuschlag. Die Verordnung ist eine Zubereitung; sie auf zwei Endgefäße zu verteilen ist eine technische Entscheidung und verdoppelt den Zuschlag nicht. Genau das meint <b>Taxfehler, z. B. falsche Menge o. Aufschlag/Abschlag</b>. Zeile 4 ist eine bewusst gelegte Falle: Wer in einem früheren Level gelesen hat, dass Cannabisextrakt 5 % trägt, hält die 2,07 vielleicht für falsch. Der Unterschied ist, dass dies eine Zubereitung ist und jenes eine Abgabe in unverändertem Zustand."}},

 {mech:"truefalse",data:{kicker:"Aussage · Die günstigste Packung", title:"Richtig oder falsch?",
  visual:r3Dose(),
  trueLabel:"richtig", falseLabel:"falsch", maxWrong:0,
  items:[{t:"„Stets ist die günstigste Packung des Ausgangsstoffes am Markt zugrunde zu legen.“",
    ok:false, p:25, why:"Maßgeblich ist der zu erwartende Bedarf dieser Apotheke, nicht der günstigste Grammpreis."}], /* TECHNIK why */
  okH:"Der Bedarf entscheidet", badH:"Die naheliegende Falle", /* TECHNIK */
  expl:"Anlage 10 der Hilfstaxe, Ziffer 1.2, im Wortlaut: <b>Es sind grundsätzlich die am stoffbezogenen Versorgungsbedarf der Apotheke ausgerichteten wirtschaftlichen Packungen … zu verwenden, der im Zeitpunkt der Herstellung bzw. Abgabe zu erwarten ist.</b> Maßgeblich ist der zu erwartende Bedarf dieser Apotheke, nicht der theoretisch günstigste Grammpreis. Eine Apotheke, die dreimal im Jahr herstellt, ist nicht verpflichtet, eine Fünf-Gramm-Packung zu ordern, die sie nie aufbraucht; Verwurf ist nicht wirtschaftlich. Mit genau dieser Begründung wurde einem Einspruch stattgegeben, als die Kasse den Preis der Fünf-Gramm-Packung statt der tatsächlich benötigten 250 mg zugrunde gelegt hatte. Die Gegenrichtung ist schwerer: Legt eine Kasse den theoretisch günstigsten Stoff unabhängig von der Verfügbarkeit zugrunde, gelingt der Einspruch nur mit einem nachträglichen Nachweis der Nichtverfügbarkeit, und der ist rückwirkend kaum zu führen. Preise und Lieferstatus dokumentiere ich deshalb zum Bestellzeitpunkt, nicht danach."}},

 {mech:"mcq",data:{kicker:"Entscheidung · 5 % oder 2,07 €",
  title:"Welcher Fall trägt 5 % statt 2,07 €?",
  visual:r3Moerser(),
  options:[ /* TECHNIK h/x: v4 hat fuer Schritt 5 keine Einzelbegruendungen */
   {t:"Eine Salbenzubereitung",p:0,tr:0,h:"Zubereitung: 2,07 €",
    x:"Eine Zubereitung nach § 5 Abs. 3 AMPreisV trägt 2,07 €."},
   {t:"Ein Fertigarzneimittel",p:0,tr:0,h:"Fertigarzneimittel: 2,07 €",
    x:"Ein verschreibungspflichtiges Fertigarzneimittel trägt 2,07 €."},
   {t:"Unveränderter Stoff",p:25,tr:0,ok:true,h:"Unverändert: 5 %",
    x:"Abfüllen, Abpacken oder Kennzeichnen ohne Veränderung nach § 4 AMPreisV trägt 5 %."},
   {t:"Handgeteilte Kapseln",p:0,tr:0,h:"Auch eine Zubereitung",
    x:"Kapseln herzustellen ist eine Zubereitung: 2,07 €."}],
  expl:"§ 130 SGB V: Verschreibungspflichtige Fertigarzneimittel und Zubereitungen nach § 5 Abs. 3 AMPreisV tragen 2,07 €. Alles andere trägt 5 %, darunter Vorgänge nach § 4 AMPreisV, also das Abfüllen, Abpacken oder Kennzeichnen ohne Veränderung. Der Unterschied wirkt geringfügig und ist es nicht: In einem dokumentierten Fall wurde <b>06460748</b> für einen Cannabisextrakt in einer Zubereitung verwendet, die Kasse korrigierte auf <b>06460754</b> für einen Stoff in unverändertem Zustand. Die Differenz betrug rund dreißig Euro. Die Tücke liegt darin, dass beide über dieselbe Maske eingegeben werden. Wer nicht weiß, wann welche gilt, irrt jedes Mal, und der Fehler wiederholt sich lautlos. Eine Ausnahme bleibt: Parenterale Zubereitungen nach § 5 Abs. 6 tragen ebenfalls 5 %."}},

 {mech:"connect",data:{kicker:"Verbinden · fünf Vorwürfe",
  title:"Ordne jedem Vorwurf den Nachweis zu, der ihn entscheidet.",
  visual:r3RechnungVerbinden(),
  hint:"Tippe einen Vorwurf an, dann seinen Nachweis.", /* TECHNIK */
  progress:"{a} von {b} verbunden", /* TECHNIK */
  per:5,
  items:r3Items(["Falsche Menge berechnet","Doppelter Herstellungs\u00ADzuschlag","Falsche Sonder-PZN","Unwirtschaftliche Packungs\u00ADgröße","Unwirtschaftlicher Einkaufs\u00ADpreis",
    "Protokoll mit Ist-Einwaage und Lieferbeleg","Rezeptur\u00ADberechnung Position für Position","Herstellungs\u00ADart der Zubereitung","Herstellungs\u00ADfrequenz der Apotheke","Preisliste zum Bestellzeitpunkt"],
    "Vorwurf","Nachweis"),
  pairs:r3Paare(["Das Protokoll belegt die eingesetzte Menge, der Lieferbeleg Einkaufspreis und Packungsgröße.",
    "Ein Zuschlag je Zubereitung, nicht je Gefäß.",
    "Zubereitung oder unveränderter Stoff — daran hängt 2,07 oder 5 %.",
    "Anlage 10 stellt auf den zu erwartenden Bedarf ab.",
    "Der Preis von damals, nicht der von heute."]),
  okH:"Jeder Vorwurf hat seinen Nachweis", badH:"Zu viele Fehlgriffe", /* TECHNIK */
  expl:"Der Streit ist in allen fünf Fällen rein rechnerisch oder rein sachlich. Weder die Identität des Stoffes noch seine Qualität noch der Vorgang der Herstellung stehen in Frage; in Frage steht die Zahl oder die Einordnung. Deshalb helfen Analysenzertifikat oder Patientenbestätigung hier nicht: Sie belegen nichts Streitiges. Fall 1 entscheiden zwei Belege zusammen: Das Herstellungsprotokoll mit Ist-Einwaage zeigt, wie viel Stoff in genau dieser Zubereitung steckt, und damit die Menge für die Taxe. Der Lieferbeleg zeigt Einkaufspreis und Größe der gekauften Packung und entkräftet die Annahme der Kasse, eine andere Packung sei verfügbar gewesen. Allein beweist er nur den Kauf, nicht die verwendete Menge. Fall 4 hängt an der Herstellungsfrequenz, denn Anlage 10 stellt auf den zu erwartenden Bedarf der Apotheke ab. Fall 5 ist der schwerste, weil der Nachweis vergänglich ist: Ein Preis von damals lässt sich heute nicht mehr aufrufen. Diese Positionen haben in der gesamten Stichprobe die höchste Erfolgsquote. Im realen Fall wurde von einem Bescheid über 36,41 € allein die Rezepturposition über 24,97 € anerkannt, während die Rabattposition über 11,44 € stehen blieb."}},

 {mech:"mcq",data:{kicker:"Entscheidung · Der Einspruch",
  title:"Zwei Positionen, ein Bescheid. Wie baue ich den Einspruch auf?",
  visual:r3Bescheide(),
  options:[ /* TECHNIK h/x aus der Erklaerung in v4 */
   {t:"Ein Schreiben, eine Begründung",p:0,tr:0,h:"Der verbreitete Fehler",
    x:"Eine gemeinsame Begründung schwächt die starke Position, indem sie sie an die schwache bindet."},
   {t:"Ein Schreiben, zwei Begründungen",p:25,tr:0,ok:true,h:"Ein Schreiben, getrennte Begründungen",
    x:"Jede Position hat ihre PIC-Nummer, ihre Begründung und ihre Anlage."},
   {t:"Ein Schreiben, starke Position",p:0,tr:0,h:"Verschenkt ohne Grund",
    x:"Die zweite Position fallen zu lassen verschenkt Geld. Das Schreiben geht ohnehin raus, sie kostet zwei Zeilen."},
   {t:"Zwei Schreiben, zwei Begründungen",p:0,tr:0,h:"Doppelte Arbeit",
    x:"Zwei Schreiben bedeuten doppelte Arbeit bei gleichem Ergebnis. Die Kasse prüft jede Position ohnehin einzeln."}],
  expl:"Ein Schreiben spart Zeit, und Zeit ist die knappe Ressource. Die Begründungen werden aber nicht verschmolzen. Jede Position hat ihre PIC-Nummer, ihre Begründung und ihre Anlage. Die Kasse prüft jede Position einzeln, und ihr Ergebnis kann auseinandergehen, wie es hier tatsächlich auseinanderging: die Rezepturposition anerkannt, die Rabattposition nicht. Antwort A ist der verbreitete Fehler: Eine gemeinsame Begründung schwächt die starke Position, indem sie sie an die schwache bindet. Antwort C verschenkt ohne Grund. Antwort D verdoppelt die Arbeit ohne jeden Gewinn."}},

 {mech:"euro",data:{kicker:"Bilanz · Was zurückkommt",
  title:"Vier Taxpositionen: 24,97 € · 21,81 € · 13,38 € · 2,78 €. Die 2,78 € stehen allein auf einem eigenen Bescheid. Belege liegen vor. Was ist realistisch?",
  visual:r3Muenzen(),
  options:[{t:"62,94 €",p:0},{t:"60,16 €",p:50,ok:true},{t:"24,97 €",p:0},{t:"0,00 €",p:0}],
  ledger:[
   {l:"Rezepturposition · Beleg vorhanden", v:"24,97 €", cls:"plus"},
   {l:"Taxposition 2 · Beleg vorhanden",    v:"21,81 €", cls:"plus"},
   {l:"Taxposition 3 · Beleg vorhanden",    v:"13,38 €", cls:"plus"},
   {l:"Kleinposition · unter der Schwelle", v:"2,78 €",  cls:"minus"},
   {l:"Zurück",                             v:"60,16 €", cls:"big plus"}],
  okH:"Genau gerechnet", badH:"Die Rechnung geht anders", /* TECHNIK */
  expl:"24,97 + 21,81 + 13,38 = 60,16 €. Die Position über 2,78 € steht allein auf ihrem Bescheid und liegt unter der Lohnschwelle: Sie bleibt stehen. Stünde sie im selben Bescheid wie die anderen, nähme ich sie mit, denn dann wären ihre Grenzkosten zwei Zeilen in einem Schreiben, das ohnehin rausgeht. Drei Anmerkungen. Erstens ist dies der größte rückholbare Block der gesamten Stichprobe: Rezeptur-Taxfehler machen fünfundzwanzig Prozent der Positionen aus und enthalten die beiden größten Einzelpositionen; zugleich haben sie die höchste Erfolgsquote, weil sie rechnerisch entscheidbar sind. Zweitens, und das macht sie beunruhigend: Vier Taxpositionen über zwei Bescheide heißt, der Fehler ist kein Versehen. Entweder sind die Schritte in der Software nicht sauber hinterlegt, oder wer sie bedient, weiß nicht, wann welche Regel greift. Die Rückholung heilt die Vergangenheit, die Konfiguration die Zukunft. Drittens ist Antwort D falsch, drückt aber eine verbreitete Haltung aus: Der Fehler war meiner, also gibt es nichts anzufechten. Tatsächlich ist ein Teil dieser Positionen gar kein Fehler, sondern eine Annahme der Kasse, eine günstigere Packung sei verfügbar gewesen. Und eine Annahme wird durch einen Beleg entkräftet."}}
],
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · The office",
  title:"The Pricing · When the Error Is Not in the Dispensing",
  cta:"Check the notice →", /* TECHNIK */
  visual:{seq:R3_SEQ1},
  bubbles:[
   {who:"Office",txt:"A notice from the Girsberg Prüfdienst on behalf of Betriebskasse Nordstern. Net amount thirty-six euros forty-one. The dispensings are from December, the notice from July."},
   {who:"Office",txt:"On the enclosed sheet a compounding position, and beneath it two lines: <b>§ 5 Abs. 2 AMPreisV</b>, the provision on starting from the pharmacy purchase price of the quantities required for the preparation, and <b>Taxfehler, z. B. falsche Menge o. Aufschlag/Abschlag</b>."},
   {who:"Office",txt:"The compound itself I handed over as prescribed."}]}},

 {mech:"mcq",data:{kicker:"Decision · Which quantities",
  title:"Which quantities do you start from?",
  visual:r3Waage(),
  options:[ /* TECHNIK h/x: EN aus DE */
   {t:"The quantities ordered",p:0,tr:0,h:"My order is my business",
    x:"What I order from the wholesaler is my decision."},
   {t:"The quantities required",p:25,tr:0,ok:true,h:"The quantities required",
    x:"The wording: the quantities required for the preparation."},
   {t:"The whole opened pack",p:0,tr:0,h:"The commonest error",
    x:"The commonest error: two grams used, ten billed."},
   {t:"The quantities prescribed",p:0,tr:0,h:"Manufacture decides",
    x:"Prescribed and required usually coincide; what governs is the manufacture."}],
  expl:"The wording is: the quantities required for the preparation. Not the whole pack and not everything ordered. This is where the commonest error in compounding pricing sits: a ten-gram pack is opened, two grams are used, and ten are billed. The remaining eight are waste, and waste is an economic question to be solved when choosing the pack size, not on the invoice. Annex 10 of the Hilfstaxe, item 1.1, matches: billing is based on the quantities actually prescribed."}},

 {mech:"hunt",data:{kicker:"Search · four lines",
  title:"Four lines of the compounding calculation. Tap the line with the error.",
  visual:r3Rechnung(),
  penalty:true, p:25,
  doc:r3Zeilen("Compounding calculation","Software · tap the position","Line",
    ["Active substance","Base","Compounding fee","Pharmacy discount"]),
  answer:"z3",
  wrong:{ /* TECHNIK: EN aus DE */
   z1:"§ 5 (2) applied cleanly: purchase price for 2 g, not for 10.",
   z2:"The base is calculated correctly.",
   z4:"2.07 € is right. This is a preparation."},
  okH:"The doubled fee", badH:"Not this line", /* TECHNIK */
  expl:"Lines 1 and 2 apply § 5 Abs. 2 AMPreisV cleanly. Line 4 is correct: a preparation under § 5 (3) AMPreisV carries a discount of 2.07 €, not 5 %. The error sits in the compounding fee. The prescription is one preparation; splitting it across two final containers is a technical decision and does not double the fee. That is exactly what <b>Taxfehler, z. B. falsche Menge o. Aufschlag/Abschlag</b> means. Line 4 is a deliberate trap: anyone who read in an earlier level that cannabis extract carries 5 % may think the 2.07 is wrong. The difference is that this is a preparation and that was a dispensing in unchanged state."}},

 {mech:"truefalse",data:{kicker:"Statement · The cheapest pack", title:"True or false?",
  visual:r3Dose(),
  trueLabel:"true", falseLabel:"false", maxWrong:0,
  items:[{t:"“The cheapest pack of the starting substance on the market must always be the basis.”",
    ok:false, p:25, why:"What governs is this pharmacy's expected need, not the cheapest price per gram."}], /* TECHNIK why */
  okH:"Need decides", badH:"The obvious trap", /* TECHNIK */
  expl:"Annex 10 of the Hilfstaxe, item 1.2, requires the economical packs aligned to the pharmacy's substance-related supply need as expected at the time of manufacture or dispensing. What governs is this pharmacy's expected need, not the theoretically cheapest price per gram. A pharmacy compounding three times a year is not obliged to order a five-gram pack it will never use up; waste is not economical. On exactly this reasoning an appeal succeeded where the insurer had based the price on the five-gram pack instead of the 250 mg actually needed. The reverse direction is harder: if an insurer bases the price on the theoretically cheapest substance regardless of availability, the appeal succeeds only with retrospective proof of unavailability, and that can hardly be furnished after the fact. I therefore document prices and supply status at the time of ordering, not afterwards."}},

 {mech:"mcq",data:{kicker:"Decision · 5 % or 2.07 €",
  title:"Which case carries 5 % rather than 2.07 €?",
  visual:r3Moerser(),
  options:[ /* TECHNIK h/x */
   {t:"An ointment preparation",p:0,tr:0,h:"Preparation: 2.07 €",
    x:"A preparation under § 5 (3) AMPreisV carries 2.07 €."},
   {t:"A finished medicine",p:0,tr:0,h:"Finished medicine: 2.07 €",
    x:"A prescription-only finished medicine carries 2.07 €."},
   {t:"Unchanged substance",p:25,tr:0,ok:true,h:"Unchanged: 5 %",
    x:"Filling, packing or labelling without alteration under § 4 AMPreisV carries 5 %."},
   {t:"Hand-divided capsules",p:0,tr:0,h:"Also a preparation",
    x:"Making capsules is a preparation: 2.07 €."}],
  expl:"§ 130 SGB V: prescription-only finished medicines and preparations under § 5 (3) AMPreisV carry 2.07 €. Everything else carries 5 %, including operations under § 4 AMPreisV, that is, filling, packing or labelling without alteration. The difference looks trivial and is not: in a documented case <b>06460748</b> was used for a cannabis extract in a preparation; the insurer corrected it to <b>06460754</b> for a substance in unchanged state. The difference was about thirty euros. The trap is that both are entered through the same screen. Anyone who does not know which applies when errs every time, and the error repeats silently. One exception remains: parenteral preparations under § 5 (6) also carry 5 %."}},

 {mech:"connect",data:{kicker:"Connect · five allegations",
  title:"Match each allegation to the evidence that decides it.",
  visual:r3RechnungVerbinden(),
  hint:"Tap an allegation, then its evidence.", /* TECHNIK */
  progress:"{a} of {b} connected", /* TECHNIK */
  per:5,
  items:r3Items(["Wrong quantity billed","Doubled compounding fee","Wrong special PZN","Uneconomical pack size","Uneconomical purchase price",
    "Record with actual weight and delivery note","The calculation item by item","The manner of manufacture","The pharmacy's compounding frequency","Price list at the time of ordering"],
    "Allegation","Evidence"),
  pairs:r3Paare([ /* TECHNIK: EN aus DE */
    "The record proves the quantity used, the delivery note the purchase price and pack size.",
    "One fee per preparation, not per container.",
    "Preparation or unchanged substance: 2.07 or 5 % depends on it.",
    "Annex 10 looks to the expected need.",
    "The price back then, not today's."]),
  okH:"Every allegation has its evidence", badH:"Too many wrong links", /* TECHNIK */
  expl:"In all five cases the dispute is purely arithmetical or purely factual. Neither the identity of the substance nor its quality nor the fact of manufacture is in question; the number or the classification is. That is why a certificate of analysis or a patient confirmation does not help here: they prove nothing in dispute. Case 1 is decided by two documents together: the manufacturing record with the actual weight shows how much substance went into exactly this preparation, and so the quantity for pricing. The delivery note shows the purchase price and the size of the pack bought, and defeats the insurer's assumption that another pack was available. On its own it proves only the purchase, not the quantity used. Case 4 turns on compounding frequency, because annex 10 looks to the pharmacy's expected need. Case 5 is the hardest, because the evidence is perishable: a price from back then cannot be called up today. These positions have the highest success rate in the whole sample. In the real case, of a notice for 36.41 € only the compounding position of 24.97 € was recognised, while the rebate position of 11.44 € stood."}},

 {mech:"mcq",data:{kicker:"Decision · The appeal",
  title:"Two positions, one notice. How do I build the appeal?",
  visual:r3Bescheide(),
  options:[ /* TECHNIK h/x aus der Erklaerung in v4 */
   {t:"One letter, one reasoning",p:0,tr:0,h:"The widespread mistake",
    x:"A combined reasoning weakens the strong position by tying it to the weak one."},
   {t:"One letter, two reasonings",p:25,tr:0,ok:true,h:"One letter, separate reasonings",
    x:"Each position has its PIC number, its reasoning and its attachment."},
   {t:"One letter, strong position",p:0,tr:0,h:"Money given away",
    x:"Dropping the second position gives away money. The letter goes out anyway; it costs two lines."},
   {t:"Two letters, two reasonings",p:0,tr:0,h:"Double the work",
    x:"Two letters mean double the work for the same result. The insurer reviews each position separately anyway."}],
  expl:"One letter saves time, and time is the scarce resource. But the reasonings are not merged. Each position has its PIC number, its reasoning and its attachment. The insurer reviews each position separately, and the outcomes can diverge, as they did here: the compounding position recognised, the rebate position not. Answer A is the widespread mistake: a combined reasoning weakens the strong position by tying it to the weak one. Answer C gives away money for nothing. Answer D doubles the work for no gain at all."}},

 {mech:"euro",data:{kicker:"Balance · What comes back",
  title:"Four pricing positions: 24.97 € · 21.81 € · 13.38 € · 2.78 €. The 2.78 € stands alone on a separate notice. Documents on file. What is realistic?",
  visual:r3Muenzen(),
  options:[{t:"62.94 €",p:0},{t:"60.16 €",p:50,ok:true},{t:"24.97 €",p:0},{t:"0.00 €",p:0}],
  ledger:[
   {l:"Compounding position · document on file", v:"24.97 €", cls:"plus"},
   {l:"Pricing position 2 · document on file",   v:"21.81 €", cls:"plus"},
   {l:"Pricing position 3 · document on file",   v:"13.38 €", cls:"plus"},
   {l:"Small position · below the threshold",    v:"2.78 €",  cls:"minus"},
   {l:"Back",                                    v:"60.16 €", cls:"big plus"}],
  okH:"Exactly right", badH:"The sum works differently", /* TECHNIK */
  expl:"24.97 + 21.81 + 13.38 = 60.16 €. The 2.78 € position stands alone on its notice and sits below the worthwhile threshold: it stays. Were it in the same notice as the others, I would take it along, because then its marginal cost would be two lines in a letter going out anyway. Three notes. First, this is the largest recoverable block in the whole sample: compounding pricing errors account for twenty-five per cent of positions and contain the two largest single positions; at the same time they have the highest success rate, because they are decidable by calculation. Second, and this is what makes them troubling: four pricing positions across two notices means the error is not an oversight. Either the steps are not cleanly configured in the software, or whoever operates it does not know which rule applies when. Recovery heals the past; configuration heals the future. Third, answer D is wrong but expresses a widespread attitude: the error was mine, so there is nothing to challenge. In fact a share of these positions is not an error at all but an assumption by the insurer that a cheaper pack was available. And an assumption is defeated by a document."}}
],
  steps_ar:[
 /* Arabisch aus v4 uebernommen (Ich-Form, kurze Saetze, Regel 29.11.2026).
    Deutsche Fachzeilen in <b dir="ltr">. */
 {mech:"comic",data:{kicker:"المشهد 1 · المكتب",
  title:"التسعير · حين يكون الخطأ في الحساب لا في الصرف (Abgabe)",
  cta:"أقرأ الإشعار (Bescheid) ←", /* TECHNIK */
  visual:{seq:R3_SEQ1},
  bubbles:[
   {who:"المكتب",txt:"وصلني إشعار من Girsberg Prüfdienst لحساب Betriebskasse Nordstern. المبلغ 36,41 €. صرفتُ في كانون الأول، والإشعار (Bescheid) جاء في تموز."},
   {who:"المكتب",txt:"في الورقة المرفقة بند واحد لتحضيرة (Rezeptur). وتحته سطران: نصّ من <span dir=\"ltr\">§ 5 Abs. 2 AMPreisV</span>، وعبارة <b dir=\"ltr\">Taxfehler, z. B. falsche Menge o. Aufschlag/Abschlag</b>."},
   {who:"المكتب",txt:"التحضيرة (Rezeptur) سلّمتُها كما هي موصوفة. إذاً الخطأ ليس في الصرف. الخطأ في الحساب."}]}},

 {mech:"mcq",data:{kicker:"قرار · أي كميات",
  title:"من أي كميات أحسب؟",
  visual:r3Waage(),
  options:[
   {t:"الكميات المطلوبة من المستودع",p:0,tr:0,h:"الطلب قراري", /* TECHNIK h */
    x:"ما طلبته من المستودع (Großhandel) قراري أنا. شركة التأمين لا تدفع ثمنه."},
   {t:"الكميات اللازمة للتحضيرة",p:25,tr:0,ok:true,h:"الكميات اللازمة",
    x:"النصّ يقول: الكميات اللازمة للتحضيرة."},
   {t:"كامل العبوة التي فتحتها",p:0,tr:0,h:"أشيع خطأ",
    x:"أشيع خطأ في الحساب: أستعمل غرامين وأحاسب على عشرة."},
   {t:"الكميات الموصوفة على الوصفة",p:0,tr:0,h:"الحاكم هو التحضير",
    x:"الموصوف واللازم متقاربان. لكن الحاكم هو ما استعملته في التحضير."}],
  expl:"النصّ واضح: الكميات اللازمة للتحضيرة (Rezeptur). ليس كامل العبوة، وليس كل ما طلبته.<br>وهنا أشيع خطأ في تسعير التحضيرات. أفتح عبوة فيها عشرة غرامات. أستعمل غرامين. ثم أحاسب على عشرة.<br>الثمانية الباقية فائض يُتلَف. وهذه مسألة أحلّها عند اختيار حجم العبوة، لا في الفاتورة.<br>والملحق 10 من الـHilfstaxe، البند 1.1، يقول الشيء نفسه: المحاسبة على الكميات الموصوفة فعلاً."}},

 {mech:"hunt",data:{kicker:"بحث · أربعة سطور",
  title:"أمامي أربعة سطور من حساب التحضيرة (Rezeptur). أضغط السطر الذي فيه الخطأ.",
  visual:r3Rechnung(),
  penalty:true, p:25,
  doc:r3Zeilen("حساب التحضيرة (Rezeptur)","البرنامج · أضغط السطر","السطر",
    ["المادة الفعّالة","الحامل","رسم التحضير","الحسم"]),
  answer:"z3",
  wrong:{
   z1:"هذا صحيح: سعر غرامين لا عشرة.",
   z2:"الحامل محسوب صحيحاً.",
   z4:"الـ2,07 € صحيحة. هذه تحضيرة، لا صرف دواء كما هو."},
  okH:"الرسم المضاعف", badH:"ليس هذا السطر", /* TECHNIK */
  expl:"السطران 1 و2 صحيحان. حسبتُ فيهما سعر الكمية المستعملة لا سعر العبوة (<span dir=\"ltr\">§ 5 Abs. 2 AMPreisV</span>).<br>والسطر 4 صحيح أيضاً. التحضيرة حسمها 2,07 € لا 5 %، حسب <span dir=\"ltr\">§ 5 Abs. 3 AMPreisV</span>.<br>الخطأ في رسم التحضير. الوصفة تحضيرة واحدة. وزّعتُها على عبوتين، وهذا قرار تقني لا يضاعف الرسم.<br>وهذا ما تعنيه عبارة <b dir=\"ltr\">Taxfehler, z. B. falsche Menge o. Aufschlag/Abschlag</b>.<br>والسطر 4 فخّ وضعتُه عمداً. من لعب مرحلة القنب يتذكر أن حسمها 5 %، فيظنّ الـ2,07 خطأً. الفرق أن تلك مادة تُصرف كما هي، وهذه تحضيرة."}},

 {mech:"truefalse",data:{kicker:"عبارة · أرخص عبوة", title:"صحيح أم خطأ؟",
  visual:r3Dose(),
  trueLabel:"صحيح", falseLabel:"خطأ", maxWrong:0,
  items:[{t:"«يجب دائماً حساب السعر على أرخص عبوة في السوق.»",
    ok:false, p:25, why:"المرجع حاجة صيدليتي المتوقَّعة، لا أرخص سعر للغرام."}], /* TECHNIK why */
  okH:"الحاجة هي المرجع", badH:"الفخّ القريب", /* TECHNIK */
  expl:"الملحق 10 من الـHilfstaxe، البند 1.2، لا يقول «الأرخص». يقول: العبوة الاقتصادية بحسب حاجة الصيدلية المتوقَّعة وقت التحضير أو الصرف (Abgabe).<br>فالمرجع حاجتي أنا، لا أرخص سعر للغرام نظرياً.<br>أنا أحضّر هذه التحضيرة ثلاث مرات في السنة. فلا يُلزمني أحد بطلب عبوة خمسة غرامات لن أستهلكها. الفائض ليس اقتصاداً.<br>وبهذه الحجة قُبل اعتراض (Einspruch) صيدلية حسبت لها شركة التأمين (Krankenkasse) سعر عبوة الخمسة غرامات بدل 250 ملغ استعملتها فعلاً.<br>والاتجاه المعاكس أصعب عليّ. إذا حسبت الشركة على أرخص مادة في السوق دون النظر إلى توفرها، فلا ينجح اعتراضي إلا بإثبات أن الأرخص لم يكن متوفراً (Nichtverfügbarkeit). وهذا الإثبات لا يُجمع بعد عام.<br>لذلك أوثّق السعر وحالة التوفر يوم الطلب، لا بعده."}},

 {mech:"mcq",data:{kicker:"قرار · 5 % أم 2,07 €",
  title:"أي حالة حسمها 5 % لا 2,07 €؟",
  visual:r3Moerser(),
  options:[ /* TECHNIK h/x */
   {t:"تحضيرة مرهم مركبة",p:0,tr:0,h:"تحضيرة: 2,07 €",
    x:"التحضيرة حسب <span dir=\"ltr\">§ 5 Abs. 3 AMPreisV</span> حسمها 2,07 €."},
   {t:"دواء جاهز (Fertigarzneimittel) موصوف",p:0,tr:0,h:"دواء جاهز (Fertigarzneimittel): 2,07 €",
    x:"الدواء الجاهز (Fertigarzneimittel) الموصوف حسمه 2,07 €."},
   {t:"مادة غير متغيرة",p:25,tr:0,ok:true,h:"كما هي: 5 %",
    x:"ما أُعبّئه أو أُغلّفه أو أُلصق عليه بطاقة دون تغيير، حسب <span dir=\"ltr\">§ 4 AMPreisV</span>، حسمه 5 %."},
   {t:"كبسولات مقسّمة",p:0,tr:0,h:"تحضيرة أيضاً",
    x:"تحضير الكبسولات تحضيرة أيضاً: 2,07 €."}],
  expl:"<span dir=\"ltr\">§ 130 SGB V</span>: الدواء الجاهز (Fertigarzneimittel) الموصوف والتحضيرة حسب <span dir=\"ltr\">§ 5 Abs. 3 AMPreisV</span> حسمهما 2,07 €.<br>وكل ما عداهما حسمه 5 %. ومنه ما أُعبّئه أو أُغلّفه أو أُلصق عليه بطاقة دون أي تغيير، حسب <span dir=\"ltr\">§ 4 AMPreisV</span>.<br>الفارق يبدو صغيراً وهو ليس كذلك. في حالة موثّقة استُعملت <b dir=\"ltr\">06460748</b> لمستخلص قنب داخل تحضيرة، فصحّحتها شركة التأمين (Krankenkasse) إلى <b dir=\"ltr\">06460754</b> لمادة تُصرف كما هي. الفرق نحو ثلاثين يورو.<br>والمصيدة أن الرقمين يُدخلان في الشاشة نفسها. فإن لم أعرف متى يُستعمل كلٌّ منهما أخطأتُ كل مرة. والخطأ يتكرر بصمت.<br>واستثناء واحد: التحضيرات الحقنية حسب <span dir=\"ltr\">§ 5 Abs. 6</span> حسمها 5 % أيضاً."}},

 {mech:"connect",data:{kicker:"وصل · خمس حجج",
  title:"أصِل كل حجة بالإثبات الذي يحسمها.",
  visual:r3RechnungVerbinden(),
  hint:"أضغط حجة، ثم الإثبات الذي يحسمها.", /* TECHNIK */
  progress:"وصلتُ {a} من {b}", /* TECHNIK */
  per:5,
  items:r3Items(["كمية حسبتها خطأً","رسم تحضير مضاعف","الرمز الخاص (Sonder-PZN) خاطئ","حجم عبوة غير اقتصادي","سعر شراء غير اقتصادي",
    "السجل بالوزن الفعلي وإيصال التوريد","الحساب سطراً سطراً","طريقة تصنيع التحضيرة","عدد مرات التحضير عندي","قائمة الأسعار يوم الطلب"],
    "الحجة","الإثبات"),
  pairs:r3Paare(["السجل يثبت الكمية المستعملة، والإيصال سعر الشراء وحجم العبوة.",
    "رسم واحد للتحضيرة، لا رسم لكل عبوة.",
    "تحضيرة أم مادة كما هي؟ على هذا يُبنى 2,07 أو 5 %.",
    "الملحق 10 يحسب الحاجة المتوقَّعة.",
    "سعر ذلك اليوم، لا سعر اليوم."]),
  okH:"لكل حجة إثباتها", badH:"أخطاء وصل كثيرة", /* TECHNIK */
  expl:"الخلاف في الحالات الخمس كلها خلاف حساب أو خلاف تصنيف. لا أحد يشكّ في المادة ولا في جودتها ولا في أنني حضّرتُ فعلاً. الشكّ في الرقم أو في التصنيف.<br>لذلك لا تنفعني هنا شهادة التحليل ولا تأكيد المريض. هذه تُثبت أشياء لا أحد ينازع فيها.<br>الحالة 1 يحسمها إثباتان معاً: سجل التصنيع (Herstellungsprotokoll) بالوزن الفعلي (Ist-Einwaage) يُظهر كم من المادة دخل في هذه التحضيرة بالذات، أي الكمية التي يُبنى عليها التسعير. وإيصال التوريد يُظهر سعر الشراء وحجم العبوة المشتراة، وبه يسقط افتراض الشركة (Krankenkasse) أن عبوة أخرى كانت متاحة. والإيصال وحده يثبت الشراء فقط، لا الكمية المستعملة.<br>والحالة 4 تُحسم بعدد مرات التحضير عندي، لأن الملحق 10 يحسب الحاجة المتوقَّعة.<br>والحالة 5 أصعبها، لأن إثباتها يضيع بسرعة: سعر ذلك اليوم لا أستطيع استدعاءه اليوم.<br>وهذه البنود هي الأعلى نجاحاً في كل إشعاراتي. في الحالة الحقيقية: إشعار (Bescheid) بـ36,41 €، قُبل منه بند التحضيرة (Rezeptur) 24,97 €، وبقي بند الرابات 11,44 €."}},

 {mech:"mcq",data:{kicker:"قرار · الاعتراض (Einspruch)",
  title:"بندان في إشعار (Bescheid) واحد. كيف أبني اعتراضي (Einspruch)؟",
  visual:r3Bescheide(),
  options:[
   {t:"رسالة واحدة بحجة واحدة جامعة",p:0,tr:0,h:"خطأ شائع", /* TECHNIK h */
    x:"حجة واحدة للبندين تُضعف البند القوي، لأنها تربطه بالضعيف."},
   {t:"رسالة واحدة بحجتين منفصلتين",p:25,tr:0,ok:true,h:"رسالة واحدة وحجتان",
    x:"لكل بند رقم PIC خاص، وحجة خاصة، ومرفق خاص."}, /* TECHNIK x, aus der Erklaerung */
   {t:"رسالة واحدة بالموضع الأقوى",p:0,tr:0,h:"خسارة بلا سبب",
    x:"ترك البند الثاني خسارة بلا سبب. الرسالة ستُرسل أصلاً، وضمّه يكلّفني سطرين."},
   {t:"رسالتان، لكل موضع رسالته",p:0,tr:0,h:"عمل مضاعف",
    x:"رسالتان تعنيان ضعف العمل ونفس النتيجة. الشركة (Krankenkasse) تفحص كل بند وحده مهما كان عدد الرسائل."}],
  expl:"رسالة واحدة توفّر عليّ الوقت، والوقت أقلّ ما أملك.<br>لكنني لا أدمج الحجتين. لكل بند رقم PIC خاص، وحجة خاصة، ومرفق خاص.<br>الشركة (Krankenkasse) تفحص كل بند وحده. ونتيجتها قد تختلف بين البندين، وقد اختلفت فعلاً: قُبل بند التحضيرة (Rezeptur) ورُفض بند الرابات.<br>الخيار A خطأ شائع: حجة واحدة للبندين تُضعف البند القوي.<br>والخيار C خسارة بلا سبب. والخيار D يضاعف عملي بلا أي فائدة."}},

 {mech:"euro",data:{kicker:"الحصيلة · ما يعود",
  title:"أمامي أربعة بنود تسعير: 24,97 € · 21,81 € · 13,38 € · 2,78 €. والبند 2,78 € وحده على إشعار (Bescheid) مستقل. وإيصالاتي موجودة. ما الواقعي؟",
  visual:r3Muenzen(),
  options:[{t:"62,94 €",p:0},{t:"60,16 €",p:50,ok:true},{t:"24,97 €",p:0},{t:"0,00 €",p:0}],
  ledger:[
   {l:"بند التحضيرة (Rezeptur) · الإيصال موجود",   v:"24,97 €", cls:"plus"},
   {l:"بند التسعير 2 · الإيصال موجود",  v:"21,81 €", cls:"plus"},
   {l:"بند التسعير 3 · الإيصال موجود",  v:"13,38 €", cls:"plus"},
   {l:"بند صغير · تحت العتبة",          v:"2,78 €",  cls:"minus"},
   {l:"يعود إليّ",                       v:"60,16 €", cls:"big plus"}],
  okH:"حساب صحيح", badH:"الحساب غير ذلك",
  expl:"24,97 + 21,81 + 13,38 = 60,16 €.<br>البند الصغير 2,78 € وحده على إشعاره، وهو تحت عتبة الجدوى، فأتركه. ولو كان في الإشعار (Bescheid) نفسه مع البنود الأخرى لضممتُه، لأن كلفته حينئذ سطران في رسالة سأرسلها أصلاً.<br>وثلاث ملاحظات.<br>الأولى: هذه أكبر كتلة أستطيع استردادها في كل إشعاراتي. أخطاء تسعير التحضيرات (Rezeptur) خمسة وعشرون في المئة من البنود، وفيها أكبر بندين. وهي الأعلى نجاحاً، لأنها تُحسم بالحساب لا بالواقعة.<br>الثانية، وهي المقلقة: أربعة بنود تسعير في إشعارين تعني أن الخطأ ليس سهواً. إما أن البرنامج غير مضبوط، أو أن من يستعمله لا يعرف متى تنطبق كل قاعدة. الاسترداد يعالج ماضيّ. الإعداد يعالج مستقبلي.<br>الثالثة: الخيار D خاطئ، لكنه موقف كثير من الصيادلة: الخطأ خطئي فلا أعترض. والحقيقة أن جزءاً من هذه البنود ليس خطأً أصلاً، بل افتراضاً من الشركة (Krankenkasse) أن عبوة أرخص كانت متاحة. والافتراض يسقط بإيصال."}}
]
});
