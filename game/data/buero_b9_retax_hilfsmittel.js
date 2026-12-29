/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["buero_b9_retax_hilfsmittel"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* =====================================================================
   BÜRO · RETAX · B9 · retax_hilfsmittel · Das Hilfsmittel
   Quelle: FALL_Retax_Level_06_retax_hilfsmittel_v1.md (02_Fallsammlungen)
   und TECHNIK_Brief_Retax_B9_retax_hilfsmittel.md (14.12.2026).
   Gebaut von Technik am 18.12.2026. Geladen erst beim Start durch
   levelDaten(); der Stummel in index.html trägt Titel, Banner und src.
   Einzige Retax-Stufe ohne Bescheid aus der Filiale (Ammar, 12.12.2026):
   Quelle sind veröffentlichte Fachquellen. Kommt später ein
   Hilfsmittel-Bescheid aus der Filiale, wird die Stufe daran geprüft.
   Kasse in der Oberfläche: nur Bruncker Classic. Keine echte Kasse.
   Personen, Praxis und Nummern konstruiert.
   Punkte: 0 + 25×6 + 50 = 200. mcq: 2. Kein Sekundenzähler
   (hunt penalty:true, sort ohne timeoutH/timeoutX).
   Schritt 3: rotes Muster 16 (js/m16.js), Feld "hilfsmittel" = Ziffer 7,
   bleibt leer. Alle anderen Felder gefüllt. Kein Bild über dem Formular
   (Regel 18.11.2026). Die Diagnose steht in Zeile rx4, der
   Versorgungszeitraum in rx3, die Hilfsmittelnummer in rx2.
   Arabisch: Text der Falldatei, ergänzt nur um den deutschen Fachbegriff
   in Klammern (Ammar, 13.12.2026) und Monatsnamen فبراير/أكتوبر.
   Mit TECHNIK markiert: Texte, die weder Falldatei noch Brief in der
   jeweiligen Sprache liefern (Kicker EN/AR, okH/badH, h/x der richtigen
   Option und DE/EN der falschen, why, hint, Fehlhinweise des Formulars
   außer den fünf aus der Falldatei).
   Euro: Der Motor zeigt keine Hinweise je Option; die drei x-Sätze der
   Falldatei zu Schritt 8 entfallen deshalb.
===================================================================== */

/* ---------- B9 · gemeinsame Bausteine (Brief §3) ---------- */
var R5_BLAU   = "#1D4E89";                                   /* Bruncker Classic */
var R5_LOGO_B = "assets/Retax/retax_logo_bruncker_classic.webp";

/* Textflächen, Ecken gemessen (Brief §3): oben links, oben rechts, unten rechts, unten links */
var R5_BESCHEID = {quad:[[13.1,21.8],[55.0,14.0],[64.0,81.2],[19.7,92.6]], ratio:0.91};
var R5_BLATT    = {quad:[[28.4,3.9],[71.4,4.0],[71.6,94.4],[28.1,94.4]],   ratio:1.18};
var R5_FELDER   = {quad:[[17.1,9.6],[78.9,10.7],[81.4,70.0],[17.9,69.8]],  ratio:0.54};

/* Bescheid — auf R5_BESCHEID */
var R5_L_BESCHEID = [
  {cls:"rx-band", l:0, t:0, w:100, h:13, bg:R5_BLAU},
  {img:R5_LOGO_B, l:3.5, t:1.8, w:10, h:10},
  {tx:"Bruncker Classic",         l:16, t:3.6, w:80, fs:5.6, cls:"rx-w rx-b"},
  {tx:"Hilfsmittelposition",      l:5,  t:22,  w:60, fs:5.0, cls:"rx-b"},
  {tx:"Pen-Nadeln",               l:5,  t:34,  w:55, fs:4.6},
  {tx:"− 22,00 EUR",              l:50, t:32.5, w:47, fs:6.2, cls:"rx-b rx-r"}, /* fs 7.5 aus dem Brief: bei 390 px "22,00…" */
  {tx:"Abgabe 02/2026",           l:5,  t:46,  w:55, fs:4.2},
  {tx:"Bescheid 10/2026",         l:58, t:46,  w:38, fs:4.2},
  {tx:"Absetzung in voller Höhe", l:5,  t:78,  w:90, fs:4.6, cls:"rx-b"}
];
/* Blatt nah — auf R5_BLATT. Der Finger zeigt in die Mitte. */
var R5_L_BLATT = [
  {cls:"rx-band", l:0, t:0, w:100, h:9, bg:R5_BLAU},
  {tx:"Bruncker Classic",             l:4, t:1.8, w:70, fs:4.2, cls:"rx-w rx-b"},
  {tx:"Hilfsmittelposition",          l:5, t:16,  w:60, fs:4.6, cls:"rx-b"},
  {tx:"Das Produkt war richtig.",     l:5, t:40,  w:88, fs:4.4},
  {tx:"Die Menge war richtig.",       l:5, t:47,  w:88, fs:4.4},
  {tx:"Der Patient hat es bekommen.", l:5, t:54,  w:88, fs:4.4},
  {tx:"Abgesetzt wegen Formfehler.",  l:5, t:70,  w:88, fs:4.8, cls:"rx-b rx-r"}
];
/* Zwei Felder — auf R5_FELDER. Das obere Feld ist kurz, das untere lang. */
var R5_L_FELDER = [
  /* in den grauen Feldern, gemessen 18.12.: Feld 1 l 4.2 t 18.3 w 41.5 h 14.4, Feld 2 l 3.9 t 40.0 w 86.1 h 14.8 */
  {tx:"PZN",                l:7,  t:22.5, w:12, fs:4.6, cls:"rx-b"},
  {tx:"§ 300 SGB V",        l:18, t:23.3, w:27, fs:3.7},
  {tx:"Hilfsmittelnummer",  l:7,  t:44.5, w:48, fs:4.6, cls:"rx-b"},
  {tx:"§ 302 SGB V",        l:57, t:45,   w:30, fs:4.0},
  {tx:"Welcher Weg gilt, bestimmt der Vertrag.", l:5, t:66, w:90, fs:4.2}
];

/* Bilder und Dokumente sind in allen drei Sprachen gleich. */
function r5Seq1(){ return {seq:[
  {img:"assets/Retax/retax5_scene_01_bescheid_und_packung.webp",
   quad:R5_BESCHEID.quad, ratio:R5_BESCHEID.ratio, layers:R5_L_BESCHEID, ms:1600},
  {img:"assets/Retax/retax5_scene_02_packung_in_haenden.webp", ms:1500},
  {img:"assets/Retax/retax5_scene_03_bescheidzeile_nah.webp",
   quad:R5_BLATT.quad, ratio:R5_BLATT.ratio, layers:R5_L_BLATT}]}; }
function r5Felder(){ return {img:"assets/Retax/retax5_scene_04_zwei_felder.webp",
  quad:R5_FELDER.quad, ratio:R5_FELDER.ratio, layers:R5_L_FELDER}; }
function r5Hoerer(){ return {img:"assets/Retax/retax5_scene_05_hoerer_und_rezept.webp"}; }
function r5Sort(){ return {img:"assets/Retax/retax5_scene_06_fuenf_blaetter_zwei_faecher.webp", bg:true,
  after:{onlyGood:true, seq:[{img:"assets/Retax/retax5_scene_07_blatt_wird_gelegt.webp", ms:800}]}}; }
function r5Archiv(){ return {img:"assets/Retax/retax5_scene_08_vier_rueckseiten.webp",
  after:{onlyGood:true, seq:[{img:"assets/Retax/retax5_scene_09_unterschrift_rueckseite.webp", ms:800}]}}; }
function r5Antrag(){ return {img:"assets/Retax/retax5_scene_10_antrag_geht_raus.webp",
  after:{onlyGood:true, seq:[{img:"assets/Retax/retax5_scene_11_eingangsfach_leer.webp", ms:900}]}}; }
function r5Stapel(){ return {img:"assets/Retax/retax5_scene_12_zehn_blaetter_ein_brief.webp",
  after:{count:{from:22.00, to:220.00, ms:1600, dec:",", suffix:" €", top:62, size:7}}}; }

/* Rotes Muster 16: Hilfsmittelverordnung, Ziffer 7 (Feld "hilfsmittel") nicht markiert */
var R5_REZ = {
  kasse:"Bruncker Classic", kassen_nr:"104212505", vnr:"B418206733",
  status:"1000000", bsnr:"371845200", lanr:"684120301", datum:"05.02.26",
  vname:"Hoffmann", vvorname:"Dieter", vstrasse:"Brockhäger Str. 7", vort:"50667 Köln",
  geb:"19.03.54",
  rx1:"Pen-Nadeln 6 mm   100 St.",
  rx2:"Hilfsmittel-Nr. 03.29.01.2047",
  rx3:"Versorgungszeitraum 02–04/2026",
  rx4:"Diagnose: E11.9 Diabetes mellitus Typ 2",
  st1:"Dr. med. K. Wiechers", st2:"Fachärztin für Innere Medizin",
  st3:"Clarholzer Str. 40", st4:"50667 Köln", st5:"Tel. 0221 000000",
  sig:"K. Wiechers"   /* Arztunterschrift sichtbar (Ammar 20.12.2026): der Hinweis zum Stempel sagt, sie steht */
};
var R5_M16 = {type:"m16r", set:R5_REZ, checks:["gebuehr_pflicht"]};

/* Klickleiste unter dem Archivbild: nur der Inhalt, das Papier zeigt die Rückseiten */
/* Archiv-Karten je Sprache (Ammar 20.12.2026: Kopfzeile war im EN/AR deutsch) */
function r5DocArchiv(head, sub, rz){ return {head:head, sub:sub,
  rows:[
   [{k:"r1", l:rz+" 1", v:"Pen-Nadeln"},           {k:"r2", l:rz+" 2", v:"Lanzetten"}],
   [{k:"r3", l:rz+" 3", v:"Inkontinenz\u00ADvorlagen"},  {k:"r4", l:rz+" 4", v:"Kompressions\u00ADstrümpfe"}]]}; }
var R5_DOC_ARCHIV    = r5DocArchiv("Vier Rückseiten", "Das Rezept antippen, das abgesetzt wird", "Rezept");
var R5_DOC_ARCHIV_EN = r5DocArchiv("Four backs", "Tap the prescription that will be written off", "Prescription");
var R5_DOC_ARCHIV_AR = r5DocArchiv("أربعة ظهور (Rückseiten)", "أضغط الوصفة التي ستسقط (Retax)", "الوصفة");

var R5_LEDGER = [
  {l:"Eine Position · Pen-Nadeln",     v:"22,00 €",  cls:"minus"},
  {l:"Derselbe Mangel · ganzer Monat", v:"× 10",     cls:"minus"},
  {l:"Ein Schreiben",                  v:"220,00 €", cls:"big minus"}];

TOPICS.retax_hilfsmittel = Object.assign(TOPICS.retax_hilfsmittel || {}, {
  de:"Das Hilfsmittel", en:"The Aid", ar:"الوسيلة المساعدة (Hilfsmittel)",
  tag:"Retax",
  banner:"assets/Retax/retax5_scene_08_vier_rueckseiten.webp",
  sub:{de:"Büro · Retax", en:"Office · Claw-back", ar:"المكتب · خصومات التأمين (Retax)"},
  badges:[],

/* =========================== DEUTSCH =========================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Büro",
  title:"Das Hilfsmittel · Richtig abgegeben, falsch bedruckt",
  cta:"Bescheid prüfen →", /* TECHNIK */
  visual:r5Seq1(),
  bubbles:[
   {who:"Büro",txt:"Ein Bescheid über zweiundzwanzig Euro. Pen-Nadeln für einen Diabetiker, abgegeben im Februar, der Bescheid vom Oktober."},
   {who:"Büro",txt:"Das Produkt war richtig. Die Menge war richtig. Der Patient hat es bekommen und gebraucht."},
   {who:"Büro",txt:"Abgesetzt wurde die Position vollständig. Der Grund steht in einer Zeile, und er betrifft nicht das, was ich abgegeben habe, sondern das, was auf dem Blatt steht."}]}},

 {mech:"mcq",data:{kicker:"Entscheidung · Zwei Nummern", /* TECHNIK */
  title:"Wer entscheidet, ob nach PZN oder nach Hilfsmittelnummer abgerechnet wird?",
  visual:r5Felder(),
  options:[
   {t:"Die Kasse über den Vertrag",p:25,tr:0,ok:true,h:"Der Vertrag entscheidet", /* TECHNIK h/x */
    x:"Der Vertrag mit dieser Kasse bestimmt den Weg."},
   {t:"Die Apotheke nach Vorrat",p:0,tr:0,h:"Der Vorrat entscheidet nicht", /* TECHNIK DE h/x */
    x:"Mein Vorrat entscheidet nicht über den Abrechnungsweg."},
   {t:"Der Arzt auf dem Rezept",p:0,tr:0,h:"Der Arzt verordnet nur",
    x:"Der Arzt verordnet, er wählt nicht das Abrechnungssystem."},
   {t:"Das Hilfsmittelverzeichnis",p:0,tr:0,h:"Es liefert nur die Nummer",
    x:"Das Verzeichnis gibt die Nummer, es entscheidet nicht, wann sie gilt."}],
  okH:"Der Vertrag entscheidet", badH:"Der Weg steht im Vertrag", /* TECHNIK */
  expl:"Zwei Systeme, und die Kasse bestimmt, welches gilt. Liegt ein Gruppenvertrag vor, wird nach § 300 SGB V über die PZN abgerechnet — derselbe Weg wie beim Arzneimittel. Liegt keiner vor, gilt § 302 SGB V, und dann wird die zehnstellige Hilfsmittelnummer aufgedruckt. <b>Die PZN ist dann nicht zulässig.</b> Das ist die erste Falle, und sie ist still: Die Software druckt, was hinterlegt ist, und wer nie geprüft hat, welcher Vertrag für diese Kasse gilt, druckt jahrelang dieselbe Nummer über alle Kassen hinweg. Der Unterschied fällt nicht am HV auf, nicht beim Abschluss, und nicht im Monat darauf. Er fällt acht Monate später auf, in einer Zeile eines Bescheids. Praktisch heißt das: Der Weg steht im Vertrag mit dieser Kasse, nicht im Hilfsmittelverzeichnis und nicht auf dem Rezept. Wer Hilfsmittel regelmäßig abgibt, prüft einmal pro Kasse, welcher Paragraf gilt, und hinterlegt es. Einmal, nicht bei jeder Abgabe."}},

 {mech:"rezept",data:{kicker:"Muster 16 · ein Feld fehlt",
  title:"Ein Hilfsmittelrezept, fertig bedruckt. Tippe an, was fehlt.",
  doc:R5_M16,
  answer:"hilfsmittel", p:25, p2:10, tries:3,
  okH:"Ziffer 7 fehlt", badH:"Ein anderes Feld", /* TECHNIK */
  wrong:{
   kasse:       "Die Kasse steht.",
   versicherter:"Die Versichertendaten stehen.",
   bsnr:        "Die BSNR der Praxis steht.",
   lanr:        "Die LANR des Arztes steht.",
   datum:       "Das Ausstellungsdatum steht.",
   rx1:         "Das Hilfsmittel ist eindeutig bezeichnet.",
   rx2:         "Die Nummer ist aufgedruckt und richtig.",            /* TECHNIK DE */
   rx3:         "Der Versorgungszeitraum steht vorne, wie er muss.", /* TECHNIK DE */
   rx4:         "Die Diagnose steht. Sie ist vorne Pflicht.",        /* TECHNIK DE */
   stempel:     "Stempel und Unterschrift stehen."},
  expl:"Im Feld der Ergänzungen zur Verordnung, zwischen Rezeptkopf und Apotheken-IK, muss die Ziffer <b>7</b> markiert sein, wenn ein Hilfsmittel verordnet ist. Vergisst der Arzt sie und heilt die Apotheke den Mangel nicht, droht die Retaxation. Das ist die ärgerlichste Falle überhaupt, weil sie die billigste zu vermeiden ist: eine Markierung. Und sie ist heilbar — die Apotheke darf die Ziffer ergänzen und die Ergänzung abzeichnen. Damit ist die Position gerettet. Zwei Punkte gehören daneben. Erstens: Bei Hilfsmitteln zum Verbrauch, etwa Nadeln und Lanzetten, muss der Versorgungszeitraum auf der <b>Vorderseite</b> stehen, wenn nach § 302 abgerechnet wird. Hier steht er. Zweitens: Arzneimittel und Hilfsmittel gehören nicht auf dieselbe Verordnung. Eine Mischverordnung ist nicht zulässig, und sie fällt der Kasse sofort auf."}},

 {mech:"truefalse",data:{kicker:"Aussage · Die Diagnose", title:"Richtig oder falsch?", /* TECHNIK kicker */
  visual:r5Hoerer(),
  trueLabel:"richtig", falseLabel:"falsch", maxWrong:0,
  items:[{t:"„Eine fehlende Diagnose darf ich in der Apotheke selbst ergänzen.“",
    ok:false, p:25, why:"Ergänzen ja, aber nur mit Unterschrift und Datum des Arztes."}], /* TECHNIK why */
  okH:"Nur mit dem Arzt", badH:"Die Diagnose ist Sache des Arztes", /* TECHNIK */
  expl:"Die Diagnose darf ergänzt werden — aber nicht von mir allein. Die Hilfsmittel-Richtlinie verlangt in § 7, dass das Hilfsmittel so eindeutig wie möglich zu bezeichnen ist und der Arzt unter Nennung der Diagnose und des Datums verordnet. Und Absatz 4 regelt die Änderungen: Änderungen und Ergänzungen der Verordnung sind vom Arzt erneut zu unterschreiben, mit Datum. Heilen ist also erlaubt, aber nur mit Arztunterschrift. Hier liegt der Unterschied, der in der Praxis Geld kostet: Die <b>Ziffer 7</b> darf die Apotheke selbst ergänzen und abzeichnen. Die <b>Diagnose</b> nicht. Zwei Mängel auf demselben Blatt, zwei völlig verschiedene Wege — und wer sie verwechselt, heilt entweder umsonst oder ruft den Arzt umsonst an. Praktisch heißt das: Bei einem Hilfsmittelrezept wird zuerst sortiert, was ich selbst kann und was zum Arzt muss, und erst dann wird telefoniert. Ein Anruf, nicht drei."}},

 {mech:"sort",data:{kicker:"Sortierung · fünf Mängel",
  title:"Fünf Mängel auf Hilfsmittelrezepten. Was heile ich selbst, was muss zum Arzt?",
  visual:r5Sort(),
  hint:"Fünf Karten, zwei Fächer.", pts:25, /* TECHNIK hint */
  flagLabel:"Ich heile es selbst", safeLabel:"Das muss zum Arzt",
  cards:[
   {t:"Ziffer „7“ nicht markiert",flag:true},
   {t:"Empfangsbestätigung fehlt",flag:true},
   {t:"Falsche Nummer aufgedruckt",flag:true},
   {t:"Diagnose fehlt",flag:false},
   {t:"Anderes Hilfsmittel nötig",flag:false}],
  okH:"Drei selbst, zwei zum Arzt", badH:"Meins und seins verwechselt", /* TECHNIK */
  expl:"Die Trennlinie ist einfach, wenn man sie einmal gesehen hat: <b>Was an der Verordnung des Arztes hängt, gehört zum Arzt. Was an meiner Abgabe hängt, gehört mir.</b> Die Ziffer 7 ist eine Formalie des Formulars, ich darf sie ergänzen und abzeichnen. Die Empfangsbestätigung auf der Rückseite leistet der Patient mit Datum und Unterschrift, und sie zu holen ist meine Aufgabe, nicht die des Arztes. Die aufgedruckte Nummer stammt aus meiner Software, der Druck ist meine Handlung, und ein falscher Druck ist mein Fehler und meine Korrektur. Dagegen sind Diagnose und die Auswahl des Hilfsmittels selbst Bestandteile der ärztlichen Verordnung; beides ändert sich nur mit seiner Unterschrift und seinem Datum. Die Empfangsbestätigung verdient einen eigenen Satz, weil sie die einzige ist, die ich nach der Abgabe nicht mehr nachholen kann, wenn der Patient weg ist. Sie wird geleistet, während er noch am Tisch steht."}},

 {mech:"hunt",data:{kicker:"Archiv · vier Rückseiten",
  title:"Das Bild zeigt die Rückseiten von vier Hilfsmittelrezepten aus dem Archiv. Tippe das Rezept an, das abgesetzt wird.",
  visual:r5Archiv(),
  penalty:true, p:25,
  doc:R5_DOC_ARCHIV,
  answer:"r3",
  wrong:{
   r1:"Vollständig: Vorder- und Rückseite.",
   r2:"Vollständig.",
   r4:"Kein Versorgungszeitraum — und keiner nötig. Kein Verbrauchsartikel. In Ordnung."},
  okH:"Die leere Rückseite", badH:"Vorne stimmt alles, hinten nicht", /* TECHNIK */
  expl:"Der Empfang des Hilfsmittels muss auf der <b>Rückseite</b> vom Patienten mit Datum und Unterschrift bestätigt werden. Blatt 3 ist vorne vollständig und hinten leer, und genau das macht es zur teuersten der vier: Alles ist richtig gemacht worden, außer dem, was zehn Sekunden gedauert hätte. Das Rezept Nummer 4 ist die eigentliche Lehre dieser Übung. Es trägt keinen Versorgungszeitraum — und es braucht keinen, weil Kompressionsstrümpfe kein Hilfsmittel zum Verbrauch sind. Der Versorgungszeitraum gehört zu Verbrauchsartikeln wie Nadeln und Lanzetten, und zu Leihgeräten. Wer die Regel ohne ihre Bedingung lernt, sucht auf jedem Hilfsmittelrezept nach einem Feld, das dort nicht hingehört, und ruft beim Arzt an, um etwas ergänzen zu lassen, das niemand verlangt. Die Regel lautet nicht „immer ein Versorgungszeitraum“, sondern „ein Versorgungszeitraum bei Verbrauch und bei Verleih“."}},

 {mech:"mcq",data:{kicker:"Entscheidung · Der Antrag", /* TECHNIK */
  title:"Mein Leistungsantrag ist gestellt, die Kasse schweigt, die Abgabefrist läuft ab. Was gilt?",
  visual:r5Antrag(),
  options:[
   {t:"Die Frist gilt als gewahrt",p:25,tr:0,ok:true,h:"Der Antrag hält die Frist", /* TECHNIK h/x */
    x:"Rechtzeitig gestellt, nicht beschieden: Nach dieser Vertragsregel gilt die Frist als gewahrt. Gewahrt ist aber nur die Frist. Eine Genehmigung ist das nicht, und eine Vergütung ist damit nicht zugesagt. Vor der Abgabe notiere ich das Antragsdatum und wann ich bei der Kasse nachfasse."},
   {t:"Ich gebe auf eigenes Risiko ab",p:0,tr:0,h:"Kein Risiko nötig", /* TECHNIK DE h/x */
    x:"Kein Risiko nötig. Der rechtzeitige Antrag genügt."},
   {t:"Der Arzt stellt es neu aus",p:0,tr:0,h:"Kein neues Rezept",
    x:"Kein neues Rezept und kein Anruf beim Arzt nötig."},
   {t:"Die Frist verlängert sich nicht",p:0,tr:0,h:"Gewahrt, nicht verlängert",
    x:"Sie verlängert sich nicht, sie gilt als gewahrt. Der Unterschied ist zu meinen Gunsten."}],
  okH:"Die Frist gilt als gewahrt", badH:"Der Antrag hat sie gewahrt", /* TECHNIK */
  expl:"Hat die Apotheke innerhalb der gültigen Frist einen Leistungsantrag bei der Kasse gestellt und wird dieser nicht innerhalb der Abgabefrist beschieden, gilt die Frist als gewahrt. Diese Regel steht in dem jeweiligen Hilfsmittelvertrag, nicht im Gesetz, also prüfe ich zuerst den Vertragstext. Und sie betrifft nur die Frist: Ob die Kasse genehmigt und bezahlt, ist eine zweite, getrennte Frage. Das ist eine der wenigen Regeln im Retax-Recht, die ausdrücklich zugunsten der Apotheke wirken, und sie wird selten genutzt, weil sie wenig bekannt ist. Der Satz hat aber eine Bedingung, und sie ist die ganze Arbeit: <b>innerhalb der gültigen Frist gestellt.</b> Ein Antrag, der erst nach Ablauf hinausgeht, rettet nichts. Daraus folgt dieselbe Regel wie bei der Frist gegen den Bescheid, nur umgekehrt in der Zeit: Der Antrag wird am Tag der Vorlage gestellt, nicht am Tag der Abgabe. Und der Tag, an dem er hinausging, wird notiert — denn wenn die Kasse Monate später absetzt, ist dieses Datum der ganze Einspruch. Ohne Nachweis des Antragsdatums ist die Regel wertlos, weil ich nicht zeigen kann, dass sie greift."}},

 {mech:"euro",data:{kicker:"Bilanz · Ein Monat",  /* TECHNIK */
  title:"Dieselbe Konstellation läuft einen Monat lang: zehn Positionen zu je 22,00 €. Was steht am Ende?",
  visual:r5Stapel(),
  options:[{t:"220,00 €",p:50,ok:true},{t:"22,00 €",p:0},{t:"110,00 €",p:0},{t:"44,00 €",p:0}],
  ledger:R5_LEDGER,
  okH:"Zehnmal derselbe Fehler", badH:"Der Fehler trifft jede Position", /* TECHNIK */
  expl:"Zweiundzwanzig Euro sind kein Grund, einen Einspruch zu schreiben. Fünfzehn Minuten Arbeit, dazu die Gebühr für jeden elektronisch übersandten Kostenvoranschlag — ehrlich gerechnet bleibt von einer einzelnen Position fast nichts übrig. Ein dokumentierter Fall aus der Fachpresse bringt es auf den Punkt: Eine Kasse setzte zweiundzwanzig Euro ab und hatte dabei ihre eigene Genehmigung übersehen. Der Apotheker dazu: „Wir müssen so viel erfüllen und dann geht es um 22 Euro.“ Und genau hier liegt der Denkfehler, und er ist teuer. Keiner dieser Mängel ist ein Einzelfall. Eine Ziffer, die in der Software nicht gesetzt wird, wird in keiner Abgabe gesetzt. Eine Nummer, die nach dem falschen Paragrafen gedruckt wird, wird bei jeder Verordnung dieser Kasse falsch gedruckt. Eine Rückseite, die niemand unterschreiben lässt, bleibt bei jedem Patienten leer. Was am HV wie zweiundzwanzig Euro aussieht, ist in Wahrheit die Monatssumme mal der Zahl der Abgaben — und die kommt in <b>einem</b> Schreiben, acht Monate später, wenn der Ablauf längst dreihundert Mal falsch gelaufen ist. Daraus folgt die Regel, die diese ganze Stufe trägt: Bei Hilfsmitteln lohnt der Einspruch selten, und die Konfiguration lohnt immer. Der Einspruch holt zweiundzwanzig Euro zurück. Die Korrektur im Ablauf verhindert zweihundertzwanzig."}}
],

/* =========================== ENGLISH =========================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · The office",
  title:"The Aid · Dispensed Right, Printed Wrong",
  cta:"Check the notice →", /* TECHNIK */
  visual:r5Seq1(),
  bubbles:[
   {who:"Office",txt:"A notice for twenty-two euros. Pen needles for a diabetic patient, dispensed in February, the notice from October."},
   {who:"Office",txt:"The product was right. The quantity was right. The patient received it and used it."},
   {who:"Office",txt:"The position was written off in full. The reason sits in one line, and it concerns not what I dispensed but what is on the form."}]}},

 {mech:"mcq",data:{kicker:"Decision · Two numbers", /* TECHNIK */
  title:"Who decides whether billing runs by PZN or by the aid number?",
  visual:r5Felder(),
  options:[
   {t:"The insurer, by contract",p:25,tr:0,ok:true,h:"The contract decides", /* TECHNIK h/x */
    x:"The contract with this insurer sets the route."},
   {t:"The pharmacy, by its stock",p:0,tr:0,h:"Stock does not decide",
    x:"My stock does not decide the billing route."},
   {t:"The doctor, on the form",p:0,tr:0,h:"The doctor only prescribes",
    x:"The doctor prescribes; he does not choose the billing system."},
   {t:"The aids directory decides",p:0,tr:0,h:"It only supplies the number",
    x:"The directory gives the number; it does not decide when it applies."}],
  okH:"The contract decides", badH:"The route is in the contract", /* TECHNIK */
  expl:"Two systems, and the insurer determines which applies. Where a group contract exists, billing runs under § 300 SGB V via the PZN — the same route as for a medicine. Where none exists, § 302 SGB V applies, and the ten-digit aid number is printed instead. <b>The PZN is then not permitted.</b> That is the first trap, and it is a silent one: the software prints what is stored, and anyone who has never checked which contract applies to this insurer prints the same number across all insurers for years. The difference shows up neither at the counter, nor at closing, nor the month after. It shows up eight months later, in one line of a notice. In practice: the route sits in the contract with that insurer, not in the aids directory and not on the prescription. Anyone dispensing aids regularly checks once per insurer which paragraph applies, and stores it. Once, not at every dispensing."}},

 {mech:"rezept",data:{kicker:"Muster 16 · one field missing", /* TECHNIK */
  title:"An aid prescription, printed and ready. Tap what is missing.",
  doc:R5_M16,
  answer:"hilfsmittel", p:25, p2:10, tries:3,
  okH:"Digit 7 is missing", badH:"A different field", /* TECHNIK */
  wrong:{ /* TECHNIK: EN aus dem deutschen Wortlaut */
   kasse:       "The insurer is there.",
   versicherter:"The patient's insurance data are there.",
   bsnr:        "The practice BSNR is there.",
   lanr:        "The doctor's LANR is there.",
   datum:       "The date of issue is there.",
   rx1:         "The aid is clearly named.",
   rx2:         "The number is printed and correct.",
   rx3:         "The supply period is on the front, as it must be.",
   rx4:         "The diagnosis is there. It is mandatory on the front.",
   stempel:     "Stamp and signature are there."},
  expl:"In the field for additions to the prescription, between the header and the pharmacy IK, the digit <b>7</b> must be marked when an aid is prescribed. If the doctor forgets it and the pharmacy does not heal the defect, a claw-back follows. That is the most irritating trap of all, because it is the cheapest to avoid: one mark. And it is healable — the pharmacy may add the digit and countersign the addition. With that the position is saved. Two points belong beside it. First: for aids for consumption, such as needles and lancets, the supply period must appear on the <b>front</b> when billing runs under § 302. Here it does. Second: medicines and aids do not belong on the same prescription. A mixed prescription is not permitted, and the insurer notices it at once."}},

 {mech:"truefalse",data:{kicker:"Statement · The diagnosis", title:"True or false?", /* TECHNIK kicker */
  visual:r5Hoerer(),
  trueLabel:"true", falseLabel:"false", maxWrong:0,
  items:[{t:"\"A missing diagnosis I may add in the pharmacy myself.\"",
    ok:false, p:25, why:"It may be added, but only with the doctor's signature and date."}], /* TECHNIK why */
  okH:"Only with the doctor", badH:"The diagnosis is the doctor's", /* TECHNIK */
  expl:"The diagnosis may be added — but not by me alone. The Hilfsmittel guideline requires in § 7 that the aid be designated as unambiguously as possible and that the doctor prescribe stating the diagnosis and the date. And paragraph 4 governs changes: changes and additions to the prescription must be re-signed by the doctor, with a date. Healing is therefore permitted, but only with the doctor's signature. Here lies the difference that costs money in practice: the <b>digit 7</b> the pharmacy may add and countersign itself. The <b>diagnosis</b> it may not. Two defects on the same sheet, two completely different routes — and anyone who confuses them either heals in vain or calls the doctor in vain. In practice: with an aid prescription you first sort what you can do yourself and what has to go to the doctor, and only then you pick up the phone. One call, not three."}},

 {mech:"sort",data:{kicker:"Sorting · five defects", /* TECHNIK */
  title:"Five defects on aid prescriptions. What do I heal myself, what goes to the doctor?",
  visual:r5Sort(),
  hint:"Five cards, two trays.", pts:25, /* TECHNIK hint */
  flagLabel:"I heal it myself", safeLabel:"This goes to the doctor",
  cards:[
   {t:"Digit \"7\" not marked",flag:true},
   {t:"Receipt confirmation missing",flag:true},
   {t:"Wrong number printed",flag:true},
   {t:"Diagnosis missing",flag:false},
   {t:"A different aid is needed",flag:false}],
  okH:"Three myself, two to the doctor", badH:"Mine and his mixed up", /* TECHNIK */
  expl:"The dividing line is simple once seen: <b>what hangs on the doctor's prescription belongs to the doctor; what hangs on my dispensing belongs to me.</b> The digit 7 is a formality of the form; I may add it and countersign. The receipt confirmation on the back is given by the patient with date and signature, and obtaining it is my job, not the doctor's. The printed number comes out of my software, the printing is my act, and a wrong print is my error and my correction. By contrast the diagnosis and the choice of the aid itself are parts of the medical prescription; both change only with his signature and his date. The receipt confirmation deserves its own sentence, because it is the only one I can no longer obtain after the dispensing once the patient has gone. It is given while he is still standing at the counter."}},

 {mech:"hunt",data:{kicker:"Archive · four backs", /* TECHNIK */
  title:"The picture shows the backs of four aid prescriptions from the archive. Tap the one that will be written off.",
  visual:r5Archiv(),
  penalty:true, p:25,
  doc:R5_DOC_ARCHIV_EN,
  answer:"r3",
  wrong:{ /* TECHNIK: EN aus dem deutschen Wortlaut des Briefs */
   r1:"Complete: front and back.",
   r2:"Complete.",
   r4:"No supply period — and none needed. Not a consumable. In order."},
  okH:"The empty back", badH:"The front is right, the back is not", /* TECHNIK */
  expl:"Receipt of the aid must be confirmed by the patient on the <b>back</b> with date and signature. Sheet 3 is complete on the front and empty on the back, and that is precisely what makes it the most expensive of the four: everything was done right except the thing that would have taken ten seconds. Prescription number 4 is the real lesson of this exercise. It carries no supply period — and it needs none, because compression stockings are not an aid for consumption. The supply period belongs to consumables such as needles and lancets, and to loaned devices. Anyone who learns the rule without its condition searches every aid prescription for a field that does not belong there, and calls the doctor to have something added that nobody requires. The rule is not \"always a supply period\" but \"a supply period for consumption and for loan\"."}},

 {mech:"mcq",data:{kicker:"Decision · The application", /* TECHNIK */
  title:"My application is filed, the insurer is silent, the dispensing deadline runs out. What applies?",
  visual:r5Antrag(),
  options:[
   {t:"The deadline counts as met",p:25,tr:0,ok:true,h:"The application holds the deadline", /* TECHNIK h/x */
    x:"Filed in time, not decided: under this contract rule the deadline counts as met. But only the deadline is met. That is not an approval, and payment is not promised. Before dispensing I note the filing date and when I will follow up with the insurer."},
   {t:"I dispense at my own risk",p:0,tr:0,h:"No risk needed",
    x:"No need to take a risk. The timely application is enough."},
   {t:"The doctor issues a new form",p:0,tr:0,h:"No new prescription",
    x:"No new prescription and no need to bother the doctor."},
   {t:"The deadline does not extend",p:0,tr:0,h:"Met, not extended",
    x:"It does not extend; it counts as met. The difference is in my favour."}],
  okH:"The deadline counts as met", badH:"The application met it", /* TECHNIK */
  expl:"If the pharmacy has filed an application with the insurer within the valid period and it is not decided within the dispensing deadline, the deadline counts as met. This rule is in the specific aids contract, not in the statute, so I check the contract text first. And it concerns only the deadline: whether the insurer approves and pays is a second, separate question. This is one of the few rules in claw-back law that expressly works in the pharmacy's favour, and it is rarely used because it is little known. But the sentence has a condition, and the condition is all the work: <b>filed within the valid period.</b> An application that goes out only after expiry saves nothing. From this follows the same rule as for the appeal deadline, only reversed in time: the application is filed on the day the prescription is presented, not on the day of dispensing. And the day it went out is recorded — because if the insurer writes off months later, that date is the whole appeal. Without proof of the filing date the rule is worthless, because I cannot show that it applies."}},

 {mech:"euro",data:{kicker:"Balance · One month", /* TECHNIK */
  title:"The same constellation runs for a month: ten positions of 22.00 € each. What stands at the end?",
  visual:r5Stapel(),
  options:[{t:"220.00 €",p:50,ok:true},{t:"22.00 €",p:0},{t:"110.00 €",p:0},{t:"44.00 €",p:0}],
  ledger:R5_LEDGER,
  okH:"The same error ten times", badH:"The error hits every position", /* TECHNIK */
  expl:"Twenty-two euros are no reason to write an appeal. Fifteen minutes of work plus the fee for every cost estimate sent electronically — reckoned honestly, almost nothing remains of a single position. A documented case from the trade press makes the point: an insurer wrote off twenty-two euros and had overlooked its own approval in doing so. The pharmacist on it: we have to satisfy so much and then it is about 22 euros. And exactly here lies the error in thinking, and it is an expensive one. None of these defects is a single case. A digit that is not set in the software is set in no dispensing. A number printed under the wrong paragraph is printed wrongly on every prescription of that insurer. A back that nobody has signed stays empty with every patient. What looks like twenty-two euros at the counter is in truth the monthly sum times the number of dispensings — and it arrives in <b>one</b> letter, eight months later, when the process has long run wrong three hundred times. From this follows the rule that carries this whole stage: with aids the appeal rarely pays, and the configuration always pays. The appeal recovers twenty-two euros. The correction in the process prevents two hundred and twenty."}}
],

/* =========================== ARABISCH =========================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · المكتب", /* TECHNIK */
  title:"الوسيلة المساعدة (Hilfsmittel) · صرفٌ صحيح وطباعةٌ خاطئة",
  cta:"أفحص الإشعار ←", /* TECHNIK */
  visual:r5Seq1(),
  bubbles:[
   {who:"المكتب",txt:"إشعار (Bescheid) بمبلغ اثنين وعشرين يورو. إبر أقلام أنسولين (Pen-Nadeln) لمريض سكري، صرفتُها في فبراير، والإشعار من أكتوبر."},
   {who:"المكتب",txt:"المنتج صحيح. والكمية صحيحة. والمريض أخذها واستعملها."},
   {who:"المكتب",txt:"والبند (Position) سقط كاملاً. والسبب في سطر واحد، وهو لا يخصّ ما صرفتُه، بل ما هو مكتوب على الورقة."}]}},

 {mech:"mcq",data:{kicker:"قرار · رقمان", /* TECHNIK */
  title:"من يقرّر: المحاسبة (Abrechnung) بالـPZN أم برقم الوسيلة المساعدة (Hilfsmittelnummer)؟",
  visual:r5Felder(),
  options:[
   {t:"شركة التأمين (Krankenkasse) عبر العقد",p:25,tr:0,ok:true,h:"العقد يقرّر", /* TECHNIK h/x */
    x:"العقد مع هذه الشركة هو الذي يحدّد الطريق."},
   {t:"الصيدلية حسب مخزونها",p:0,tr:0,h:"المخزون لا يقرّر", /* TECHNIK h */
    x:"مخزوني لا يقرّر طريقة المحاسبة."},
   {t:"الطبيب على الوصفة",p:0,tr:0,h:"الطبيب يصف فقط",
    x:"الطبيب يصف، ولا يختار نظام المحاسبة."},
   {t:"دليل الوسائل المساعدة (Hilfsmittelverzeichnis)",p:0,tr:0,h:"الدليل يعطي الرقم فقط",
    x:"الدليل يعطي الرقم، ولا يقرّر متى يُستعمل."}],
  okH:"العقد يقرّر", badH:"الطريق مكتوب في العقد", /* TECHNIK */
  expl:"نظامان، وشركة التأمين (Krankenkasse) هي التي تحدّد أيّهما يسري.<br>إن وُجد عقد جماعي (Gruppenvertrag)، فالمحاسبة حسب § 300 SGB V بالـPZN — الطريق نفسه الذي أسلكه مع الدواء.<br>وإن لم يوجد، فالمحاسبة حسب § 302 SGB V، ويُطبع رقم الوسيلة المساعدة (Hilfsmittelnummer) العشري. <b>والـPZN غير مسموح عندها.</b><br>وهذا أول فخّ، وهو صامت: البرنامج يطبع ما هو مخزَّن فيه. ومن لم يفحص يوماً أي عقد يسري مع هذه الشركة يطبع الرقم نفسه على كل الشركات سنوات.<br>والفرق لا يظهر في الكاونتر (HV-Tisch)، ولا عند إقفال اليوم (Tagesabschluss)، ولا في الشهر التالي. يظهر بعد ثمانية أشهر في سطر من إشعار (Bescheid).<br>وعملياً: الطريق في العقد مع تلك الشركة، لا في دليل الوسائل (Hilfsmittelverzeichnis) ولا على الوصفة. فمن يصرف الوسائل المساعدة بانتظام يفحص مرة واحدة لكل شركة أي مادة تسري، ويخزّنها. مرة واحدة، لا عند كل صرف (Abgabe)."}},

 {mech:"rezept",data:{kicker:"Muster 16 · خانة ناقصة", /* TECHNIK */
  title:"وصفة وسيلة مساعدة (Hilfsmittelrezept)، مطبوعة وجاهزة. أضغط ما ينقصها.",
  doc:R5_M16,
  answer:"hilfsmittel", p:25, p2:10, tries:3,
  okH:"الرقم 7 ناقص", badH:"خانة أخرى", /* TECHNIK */
  wrong:{
   kasse:       "اسم شركة التأمين (Krankenkasse) موجود.",            /* TECHNIK */
   versicherter:"بيانات المؤمَّن عليه (Versichertendaten) موجودة.",  /* TECHNIK */
   bsnr:        "رقم العيادة (BSNR) موجود.",                         /* TECHNIK */
   lanr:        "رقم الطبيب (LANR) موجود.",                          /* TECHNIK */
   datum:       "تاريخ الإصدار (Ausstellungsdatum) موجود.",
   rx1:         "الوسيلة المساعدة مسمّاة بوضوح.",                    /* TECHNIK */
   rx2:         "رقم الوسيلة المساعدة (Hilfsmittelnummer) مطبوع وصحيح.",
   rx3:         "مدة التزويد (Versorgungszeitraum) مكتوبة على الوجه الأمامي، كما يجب.",
   rx4:         "التشخيص (Diagnose) مكتوب. وهو إلزامي على الوجه الأمامي.",
   stempel:     "توقيع الطبيب (Arztunterschrift) موجود."},
  expl:"في خانة الإضافات على الوصفة، بين ترويسة الوصفة ورقم الصيدلية (Apotheken-IK)، يجب أن يكون الرقم <b>7</b> معلَّماً إذا وُصفت وسيلة مساعدة (Hilfsmittel).<br>فإن نسيه الطبيب ولم أعالج النقص (heilen)، سقط البند (Retax).<br>وهذا أكثر الفخاخ إثارةً للغيظ، لأنه أرخصها تجنباً: علامة واحدة.<br>وهو قابل للعلاج — أستطيع أن أضيف الرقم وأوقّع على الإضافة. وبهذا يُنقَذ البند.<br>ونقطتان إلى جانبه. الأولى: الوسائل المساعدة الاستهلاكية (Hilfsmittel zum Verbrauch)، كالإبر والمشارط (Lanzetten)، يجب أن تُكتب مدة تزويدها (Versorgungszeitraum) على <b>الوجه الأمامي</b> عند المحاسبة حسب § 302. وهنا هي مكتوبة.<br>والثانية: الدواء والوسيلة المساعدة لا يجتمعان على وصفة واحدة. الوصفة المختلطة (Mischverordnung) غير جائزة، وتلفت نظر الشركة فوراً."}},

 {mech:"truefalse",data:{kicker:"عبارة · التشخيص (Diagnose)", title:"صح أم خطأ؟", /* TECHNIK kicker */
  visual:r5Hoerer(),
  trueLabel:"صح", falseLabel:"خطأ", maxWrong:0,
  items:[{t:"«التشخيص (Diagnose) الناقص أستطيع أن أضيفه في الصيدلية بنفسي.»",
    ok:false, p:25, why:"يجوز إضافته، لكن بتوقيع الطبيب وتاريخه."}], /* TECHNIK why */
  okH:"بالطبيب وحده", badH:"التشخيص من شأن الطبيب", /* TECHNIK */
  expl:"التشخيص (Diagnose) يجوز إضافته — لكن ليس مني وحدي.<br>توجيه الوسائل المساعدة (Hilfsmittel-Richtlinie) يشترط في § 7 أن تُسمّى الوسيلة بأوضح ما يمكن، وأن يصف الطبيب ذاكراً التشخيص والتاريخ. والفقرة 4 تنظّم التعديلات: كل تغيير أو إضافة على الوصفة يوقّعها الطبيب من جديد مع التاريخ.<br>فالعلاج (Heilung) جائز، لكن بتوقيع الطبيب وحده.<br>وهنا يقع الفرق الذي يكلّف مالاً في العمل اليومي: <b>الرقم 7</b> أستطيع أن أضيفه وأوقّع عليه بنفسي. و<b>التشخيص</b> لا.<br>نقصان (Mängel) على الورقة نفسها، وطريقان مختلفان تماماً. ومن يخلط بينهما إما يعالج بلا جدوى، أو يتصل بالطبيب بلا داعٍ.<br>وعملياً: في وصفة الوسيلة المساعدة (Hilfsmittelrezept) أفرز أولاً ما أقدر عليه وحدي وما يحتاج الطبيب، ثم أتصل. مكالمة واحدة، لا ثلاث."}},

 {mech:"sort",data:{kicker:"فرز · خمسة نواقص (Mängel)", /* TECHNIK */
  title:"خمسة نواقص (Mängel) على وصفات وسائل مساعدة (Hilfsmittelrezepte). ما أعالجه بنفسي وما يحتاج الطبيب؟",
  visual:r5Sort(),
  hint:"خمس بطاقات ودُرجان.", pts:25, /* TECHNIK hint */
  flagLabel:"أعالجه بنفسي", safeLabel:"هذا يحتاج الطبيب",
  cards:[
   {t:"الرقم 7 غير معلَّم",flag:true},
   {t:"تأكيد الاستلام (Empfangsbestätigung) ناقص",flag:true},
   {t:"رقم خاطئ مطبوع",flag:true},
   {t:"التشخيص (Diagnose) ناقص",flag:false},
   {t:"الحاجة إلى وسيلة أخرى",flag:false}],
  okH:"ثلاثة لي واثنان للطبيب", badH:"خلطتُ ما لي بما للطبيب", /* TECHNIK */
  expl:"الخطّ الفاصل بسيط متى رأيته مرة: <b>ما يتعلق بوصفة الطبيب يعود إليه، وما يتعلق بصرفي يعود إليّ.</b><br>الرقم 7 شكليّة في النموذج، أضيفه وأوقّع عليه.<br>وتأكيد الاستلام (Empfangsbestätigung) على ظهر الوصفة يكتبه المريض بتاريخه وتوقيعه، وأخذُه مهمتي أنا لا مهمة الطبيب.<br>والرقم المطبوع يخرج من برنامجي، والطباعة فعلي، والطبع الخاطئ خطئي وتصحيحي.<br>أما التشخيص (Diagnose) واختيار الوسيلة نفسها فجزء من وصفة الطبيب، ولا يتغيران إلا بتوقيعه وتاريخه.<br>وتأكيد الاستلام يستحق جملة خاصة، لأنه الوحيد الذي لا أستطيع تداركه بعد الصرف (Abgabe) إن كان المريض قد مضى. يُؤخذ وهو ما زال واقفاً أمامي."}},

 {mech:"hunt",data:{kicker:"الأرشيف · أربعة ظهور", /* TECHNIK */
  title:"الصورة تُظهر ظهر (Rückseite) أربع وصفات وسائل مساعدة (Hilfsmittelrezepte) من الأرشيف. أضغط الوصفة التي ستسقط (Retax).",
  visual:r5Archiv(),
  penalty:true, p:25,
  doc:R5_DOC_ARCHIV_AR,
  answer:"r3",
  wrong:{
   r1:"كاملة: الوجهان معاً.",
   r2:"كاملة.",
   r4:"لا مدة تزويد (Versorgungszeitraum) عليها، وهي ليست وسيلة استهلاكية. سليمة."},
  okH:"الظهر الفارغ", badH:"الأمام صحيح والظهر لا", /* TECHNIK */
  expl:"استلام الوسيلة المساعدة يؤكده المريض على <b>ظهر</b> الوصفة (Rückseite) بتاريخه وتوقيعه.<br>والورقة 3 كاملة من الأمام وفارغة من الخلف، وهذا بعينه ما يجعلها أغلى الأربع: كل شيء عُمل صحيحاً إلا ما كان يستغرق عشر ثوانٍ.<br>والوصفة رقم 4 هي الدرس الحقيقي في هذا التمرين. لا مدة تزويد (Versorgungszeitraum) عليها — ولا تحتاجها، لأن الجوارب الضاغطة (Kompressionsstrümpfe) ليست وسيلة استهلاكية.<br>مدة التزويد تخصّ الاستهلاكيات كالإبر والمشارط (Lanzetten)، وتخصّ الأجهزة المعارة (Leihgeräte).<br>فمن يحفظ القاعدة بلا شرطها يبحث في كل وصفة وسيلة مساعدة عن خانة لا محلّ لها، ويتصل بالطبيب ليضيف ما لا يطلبه أحد.<br>والقاعدة ليست «مدة تزويد دائماً»، بل «مدة تزويد عند الاستهلاك وعند الإعارة»."}},

 {mech:"mcq",data:{kicker:"قرار · الطلب (Leistungsantrag)", /* TECHNIK */
  title:"قدّمتُ الطلب (Leistungsantrag)، والشركة صامتة، ومهلة الصرف (Abgabefrist) تنتهي. ما الحكم؟",
  visual:r5Antrag(),
  options:[
   {t:"تُعتبر المهلة محفوظة",p:25,tr:0,ok:true,h:"الطلب يحفظ المهلة", /* TECHNIK h/x */
    x:"قُدِّم في وقته ولم يُبتّ فيه: فبحسب هذا البند من العقد تُعتبر المهلة محفوظة. لكن المحفوظ هو المهلة فقط. وهذه ليست موافقة، ولا وعداً بالدفع. وقبل الصرف أسجّل تاريخ تقديم الطلب ومتى أتابع مع الشركة."},
   {t:"أصرف على مسؤوليتي أنا",p:0,tr:0,h:"لا مخاطرة لازمة", /* TECHNIK h */
    x:"لا داعي للمخاطرة. الطلب في وقته يكفي."},
   {t:"يكتب الطبيب وصفة جديدة",p:0,tr:0,h:"لا وصفة جديدة",
    x:"لا حاجة إلى وصفة جديدة ولا إلى إزعاج الطبيب."},
   {t:"المهلة لا تُمدَّد أبداً",p:0,tr:0,h:"محفوظة لا ممدّدة",
    x:"لا تُمدَّد، بل تُعتبر محفوظة. والفرق في مصلحتي."}],
  okH:"المهلة (Frist) محفوظة", badH:"الطلب حفظ المهلة", /* TECHNIK */
  expl:"إن قدّمتُ الطلب (Leistungsantrag) إلى الشركة داخل المهلة (Frist) السارية ولم يُبتّ فيه قبل انتهاء مهلة الصرف (Abgabefrist)، اعتُبرت المهلة محفوظة.<br>وهذه القاعدة في عقد الوسائل المساعدة (Hilfsmittelvertrag) المعني، لا في القانون، فأراجع نص العقد أولاً. وهي تخص المهلة فقط: أما هل توافق الشركة وتدفع فسؤال ثانٍ منفصل.<br>وهذه من القواعد القليلة في الريتاكس (Retax) التي تعمل صراحةً لمصلحتي، وقلّما تُستعمل لأنها قليلة المعرفة.<br>لكن للجملة شرطاً، والشرط هو العمل كله: <b>أن يُقدَّم داخل المهلة السارية.</b> فطلب يخرج بعد انتهائها لا ينقذ شيئاً.<br>ومن هذا تنشأ القاعدة نفسها التي في مرحلة المهلة، لكن معكوسة في الزمن: الطلب يُقدَّم يوم تُعرض الوصفة عليّ، لا يوم الصرف (Abgabe).<br>وأسجّل اليوم الذي خرج فيه — لأن الشركة إن خصمت بعد أشهر، كان هذا التاريخ هو الاعتراض (Einspruch) كله.<br>وبلا إثبات لتاريخ الطلب تصير القاعدة بلا قيمة، لأنني لا أستطيع أن أُظهر أنها تنطبق."}},

 {mech:"euro",data:{kicker:"الحصيلة · شهر واحد", /* TECHNIK */
  title:"التركيبة نفسها تسري شهراً كاملاً: عشرة بنود، كل واحد 22,00 €. ماذا يقف في النهاية؟",
  visual:r5Stapel(),
  options:[{t:"220,00 €",p:50,ok:true},{t:"22,00 €",p:0},{t:"110,00 €",p:0},{t:"44,00 €",p:0}],
  ledger:R5_LEDGER,
  okH:"الخطأ نفسه عشر مرات", badH:"الخلل يصيب كل بند", /* TECHNIK */
  expl:"اثنان وعشرون يورو ليست سبباً لكتابة اعتراض (Einspruch).<br>ربع ساعة عمل، وأجرة عن كل عرض تكلفة (Kostenvoranschlag) أُرسله إلكترونياً — وبحساب صادق لا يبقى من البند المفرد شيء تقريباً.<br>وحالة موثّقة في الصحافة المهنية تختصر الأمر: شركة خصمت اثنين وعشرين يورو وكانت قد أغفلت موافقتها (Genehmigung) هي نفسها. وقال الصيدلاني: «علينا أن نستوفي هذا كله، ثم يكون الأمر على 22 يورو.»<br>وهنا بالضبط يقع الخطأ في التفكير، وهو خطأ غالٍ.<br>لا واحد من هذه النواقص حالة مفردة.<br>الرقم الذي لا يُضبط في البرنامج لا يُضبط في أي صرف.<br>والرقم الذي يُطبع حسب المادة الخاطئة يُطبع خطأً في كل وصفة من تلك الشركة.<br>والظهر الذي لا أطلب توقيعه يبقى فارغاً مع كل مريض.<br>فما يبدو على الطاولة اثنين وعشرين يورو هو في الحقيقة مجموع الشهر مضروباً بعدد مرات الصرف (Abgabe) — ويأتي في رسالة <b>واحدة</b>، بعد ثمانية أشهر، حين يكون المسار قد جرى خاطئاً ثلاثمئة مرة.<br>ومن هذا تنشأ القاعدة التي تحمل هذه المرحلة كلها: في الوسائل المساعدة قلّما يستحق الاعتراض، ويستحق الإعدادُ دائماً.<br>الاعتراض يسترد اثنين وعشرين. وتصحيح المسار يمنع مئتين وعشرين."}}
]
});
