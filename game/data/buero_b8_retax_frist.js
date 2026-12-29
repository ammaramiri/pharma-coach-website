/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["buero_b8_retax_frist"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* =====================================================================
   BÜRO · RETAX · B8 · retax_frist · Die Frist
   Quelle: FALL_Retax_Level_05_retax_frist_v1.md (02_Fallsammlungen)
   und TECHNIK_Brief_Retax_B7_retax_frist.md (12.12.2026).
   Nummer: Der Brief nennt B7. B7 ist seit demselben Tag die Rezeptprüfung
   pruef_ausnahmen_01 (gleiches Paket). Diese Stufe läuft daher als B8,
   Kategorie retax. Inhalt unverändert.
   Gebaut von Technik am 12.12.2026. Geladen erst beim Start durch
   levelDaten(); der Stummel in index.html trägt Titel, Banner und src.
   Kassen in der Oberfläche: Bruncker Classic, Girsberg Prüfdienst,
   Apothekerverband (ohne Region). Keine echte Kasse.
   Punkte: 0 + 25×6 + 50 = 200. Kein Sekundenzähler (hunt penalty:true,
   sort ohne timeoutH/timeoutX).
   Deutsche Zitate aus echten Bescheiden: wörtlich, nie umformuliert.
   Mit TECHNIK markiert: Texte, die weder die Falldatei noch der Brief
   in der jeweiligen Sprache liefern (Titel und CTA der Szene 1,
   okH/badH, Option-Hinweise h/x in DE/EN und für die richtige Option,
   englische Fehlhinweise, Sortier-Hinweis, why der Aussage). Sie
   stützen sich auf die Erklärungen der Falldatei und warten auf die
   Durchsicht der Retax-Unterhaltung.
===================================================================== */

/* ---------- B8 · Bruncker Classic · gemeinsame Bausteine (Brief §1) ---------- */
var R4_BLAU   = "#1D4E89";                                   /* Bruncker Classic */
var R4_TUERK  = "#2DDDC4";                                   /* Markenfarbe */
var R4_ROT    = "#E8192B";                                   /* Markenfarbe */
var R4_LOGO_B = "assets/Retax/retax_logo_bruncker_classic.webp";

/* Textflächen, Ecken gemessen (Brief §1.1): oben links, oben rechts, unten rechts, unten links */
var R4_BESCHEID = {quad:[[20.3,10.4],[77.8,1.8],[80.5,88.0],[23.0,95.5]], ratio:0.84};
var R4_FUSS     = {quad:[[9.3,3.6],[90.9,3.6],[90.9,94.4],[9.3,94.4]],   ratio:0.63};
var R4_KALENDER = {quad:[[11.9,7.2],[90.1,5.4],[90.1,93.2],[11.6,93.3]], ratio:0.62};
var R4_EINSPRUCH= {quad:[[15.8,20.4],[80.0,24.0],[80.0,88.4],[15.9,88.6]],ratio:0.58};
var R4_VERBAND  = {quad:[[20.3,12.9],[80.4,10.4],[78.0,92.0],[23.0,95.0]],ratio:0.80};

/* Bescheid — auf R4_BESCHEID */
var R4_L_BESCHEID = [
  {cls:"rx-band", l:0, t:0, w:100, h:12, bg:R4_BLAU},
  {img:R4_LOGO_B, l:3.5, t:1.5, w:9, h:9},
  {tx:"Bruncker Classic",        l:15, t:3.2, w:80, fs:5.4, cls:"rx-w rx-b"},
  {tx:"Bescheiddatum",           l:5,  t:20,  w:40, fs:4.2},
  {tx:"08.05.2026",              l:50, t:20,  w:45, fs:4.2, cls:"rx-b"},
  {tx:"Zeichen",                 l:5,  t:29,  w:40, fs:4.2},
  {tx:"600-446468",              l:50, t:29,  w:45, fs:4.2},
  {tx:"Prüfzeitraum",            l:5,  t:38,  w:40, fs:4.2},
  {tx:"RP-25/08",                l:50, t:38,  w:45, fs:4.2},
  {tx:"Nettobetrag",             l:5,  t:47,  w:40, fs:4.2},
  {tx:"− 35,83 EUR",             l:50, t:46,  w:45, fs:5.4, cls:"rx-b rx-r"},
  {tx:"Rechtsgrundlage · § 129 SGB V", l:5, t:62, w:90, fs:4.0},
  {tx:"Einsprüche senden Sie bitte",   l:5, t:76, w:90, fs:4.2},
  {tx:"innerhalb der im Liefervertrag",l:5, t:83, w:90, fs:4.2, cls:"rx-b"},
  {tx:"vereinbarten Fristen.",         l:5, t:90, w:90, fs:4.2, cls:"rx-b"}
];
/* Letzte Zeile, nah — auf R4_FUSS */
var R4_L_FUSS = [
  {tx:"Rechtsgrundlage",                 l:6,  t:10, w:50, fs:4.4},
  {tx:"§ 129 SGB V",                     l:60, t:10, w:34, fs:4.4},
  {tx:"Einsprüche senden Sie bitte",     l:6,  t:52, w:88, fs:5.0},
  {tx:"innerhalb der im Liefervertrag",  l:6,  t:60, w:88, fs:5.0, cls:"rx-b"},
  {tx:"vereinbarten Fristen.",           l:6,  t:68, w:88, fs:5.0, cls:"rx-b"}
];
/* Kalender mit den zwei Einträgen — Zelle (r,c): l = 0.2 + c*13.85 , t = 2.3 + r*19.3 */
var R4_L_KALENDER = [
  {cls:"rx-band", l:27.90, t:21.6, w:13.85, h:19.3, bg:R4_TUERK},
  /* Schrift kleiner als im Brief (3.6): bei 390 px sonst "Verb…" / "Frist…" */
  {tx:"Verband",  l:28.1,  t:28.5, w:13.5, fs:2.3, cls:"rx-b"},
  {cls:"rx-band", l:55.60, t:60.2, w:13.85, h:19.3, bg:R4_ROT},
  {tx:"Fristende",l:55.8,  t:67.0, w:13.5, fs:2.3, cls:"rx-w rx-b"}
];
/* Einspruchsbrief — auf R4_EINSPRUCH. "Zu Bescheid" = Wiedervorlage aus Schritt 2. */
var R4_L_EINSPRUCH = [
  {tx:"Einspruch",               l:6,  t:8,  w:50, fs:6.0, cls:"rx-b"},
  {tx:"Zu Bescheid",             l:6,  t:17, w:40, fs:4.0},
  /* zweizeilig: einzeilig schneidet .rx-l bei 390 px mit drei Punkten ab */
  {tx:"600-446468",              l:46, t:15.5, w:50, fs:4.0, cls:"rx-b"},
  {tx:"vom 08.05.2026",          l:46, t:20.5, w:50, fs:4.0, cls:"rx-b"},
  {tx:"Empfänger",               l:6,  t:30, w:40, fs:4.2},
  {tx:"Prüfstelle · Postfach",   l:46, t:30, w:50, fs:4.2},
  {tx:"Datum",                   l:6,  t:39, w:40, fs:4.2},
  {tx:"14.05.2026",              l:46, t:39, w:50, fs:4.2},
  {tx:"Apotheken-IK",            l:6,  t:48, w:40, fs:4.2},
  {tx:"30 1234 567",             l:46, t:48, w:50, fs:4.2},
  {tx:"Begründung",              l:6,  t:57, w:40, fs:4.2},
  {tx:"Nichtverfügbarkeit",      l:46, t:55.5, w:50, fs:4.2},
  {tx:"belegt",                  l:46, t:61,   w:50, fs:4.2},
  {tx:"PIC-Nummer",              l:6,  t:70, w:40, fs:4.2, cls:"rx-b"},
  {tx:"— leer —",                l:46, t:70, w:50, fs:4.2, cls:"rx-b rx-r"},
  {tx:"Anlage",                  l:6,  t:79, w:40, fs:4.2},
  {tx:"Imageausdruck",           l:46, t:79, w:50, fs:4.2}
];
/* Verbandsbrief — auf R4_VERBAND */
var R4_L_VERBAND = [
  {tx:"Apothekerverband",            l:7, t:7,  w:86, fs:5.6, cls:"rx-b"},
  {tx:"Zu folgenden Absetzungen",    l:7, t:20, w:86, fs:4.4},
  {tx:"haben wir noch Fragen",       l:7, t:27, w:86, fs:4.4},
  {tx:"04656246", l:9, t:38, w:36, fs:4.0},{tx:"07245472", l:52, t:38, w:36, fs:4.0},
  {tx:"00658834", l:9, t:45, w:36, fs:4.0},{tx:"03525915", l:52, t:45, w:36, fs:4.0},
  {tx:"15784220", l:9, t:52, w:36, fs:4.0},{tx:"09273219", l:52, t:52, w:36, fs:4.0},
  {tx:"05450802", l:9, t:59, w:36, fs:4.0},{tx:"10398914", l:52, t:59, w:36, fs:4.0},
  {tx:"Danach werden wir den Einspruch", l:7, t:72, w:86, fs:4.0},
  {tx:"umgehend auf den Weg bringen.",   l:7, t:79, w:86, fs:4.0, cls:"rx-b"}
];

/* Bilder und Dokumente sind in allen drei Sprachen gleich: das Papier
   wechselt die Sprache nicht, nur die Erzählung. */
function r4Seq1(){ return {seq:[
  {img:"assets/Retax/retax4_scene_01_bescheid_ankunft.webp", ms:1500},
  {img:"assets/Retax/retax4_scene_03_fusszeile_nah.webp",
   quad:R4_FUSS.quad, ratio:R4_FUSS.ratio, layers:R4_L_FUSS, ms:1800},
  {img:"assets/Retax/retax4_scene_04_regal_vertraege.webp"}]}; }
function r4Bescheid(){ return {img:"assets/Retax/retax4_scene_02_bescheid_in_haenden.webp",
  quad:R4_BESCHEID.quad, ratio:R4_BESCHEID.ratio, layers:R4_L_BESCHEID}; }
/* Ohne bg:true (Abweichung vom Brief, Technik 12.12.2026): als Hintergrund zeigt der
   Motor die Folge nur als blasses Bild ohne Textebene, die zwei Kalendereinträge
   wären unsichtbar. Als Bildstreifen läuft die Folge mit Ebene. */
function r4Sort(){ return {img:"assets/Retax/retax4_scene_08_fuenf_zettel_zwei_faecher.webp",
  after:{onlyGood:true, seq:[
    {img:"assets/Retax/retax4_scene_09_zettel_wird_gelegt.webp", ms:800},
    {img:"assets/Retax/retax4_scene_05_kalender_leer.webp",
     quad:R4_KALENDER.quad, ratio:R4_KALENDER.ratio, layers:R4_L_KALENDER}]}}; }
function r4Einspruch(){ return {img:"assets/Retax/retax4_scene_10_einspruch_brief.webp",
  quad:R4_EINSPRUCH.quad, ratio:R4_EINSPRUCH.ratio, layers:R4_L_EINSPRUCH}; }
function r4Verband(){ return {img:"assets/Retax/retax4_scene_11_verbandsbrief.webp",
  quad:R4_VERBAND.quad, ratio:R4_VERBAND.ratio, layers:R4_L_VERBAND,
  after:{onlyGood:true, seq:[{img:"assets/Retax/retax4_scene_12_fax_geht_raus.webp", ms:800}]}}; }
function r4Tisch(){ return {img:"assets/Retax/retax4_scene_13_leerer_tisch.webp",
  after:{count:{from:35.83, to:0.00, ms:1600, dec:",", suffix:" €", top:62, size:7}}}; }
/* Klickleisten unter dem Bild: nur Feldnamen, der Inhalt steht auf dem Papier */
var R4_DOC_BESCHEID = {head:"Bescheid", sub:"Feld antippen",
  rows:[
   [{k:"datum",   l:"Feld 1", v:"Bescheiddatum"},  {k:"zeichen", l:"Feld 2", v:"Zeichen"}],
   [{k:"pruef",   l:"Feld 3", v:"Prüfzeitraum"},   {k:"netto",   l:"Feld 4", v:"Nettobetrag"}],
   [{k:"hinweis", l:"Feld 5", v:"Einspruchs\u00ADhinweis"},{k:"recht",  l:"Feld 6", v:"Rechtsgrundlage"}]]};
var R4_DOC_EINSPRUCH = {head:"Einspruch", sub:"Feld antippen",
  rows:[
   [{k:"empf", l:"Feld 1", v:"Empfänger"},    {k:"datum", l:"Feld 2", v:"Datum"}],
   [{k:"ik",   l:"Feld 3", v:"Apotheken-IK"}, {k:"grund", l:"Feld 4", v:"Begründung"}],
   [{k:"pic",  l:"Feld 5", v:"PIC-Nummer"},   {k:"anlage",l:"Feld 6", v:"Anlage"}]]};
var R4_LEDGER = function(dec, zur){ return [
  {l:"Nichtbeachtung Rabattverträge", v:"21"+dec+"30 €", cls:"minus"},
  {l:"Nichtbeachtung Rabattverträge", v:"10"+dec+"52 €", cls:"minus"},
  {l:"Rabattkorrektur",               v:"1"+dec+"86 €",  cls:"minus"},
  {l:"Rabattkorrektur",               v:"2"+dec+"09 €",  cls:"minus"},
  {l:zur,                             v:"0"+dec+"00 €",  cls:"big minus"}]; };
function q(t){ return '<b dir="ltr">'+t+'</b>'; }   /* deutsches Zitat im arabischen Text */

TOPICS.retax_frist = Object.assign(TOPICS.retax_frist || {}, {
  de:"Die Frist", en:"The Deadline", ar:"المهلة (Frist)",
  tag:"Retax",
  banner:"assets/Retax/retax4_scene_04_regal_vertraege.webp",
  sub:{de:"Büro · Retax", en:"Office · Claw-back", ar:"المكتب · ريتاكس (Retax)"},
  badges:[],

/* =========================== DEUTSCH =========================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Büro",
  title:"Die Frist · Was nicht auf dem Bescheid steht",
  cta:"Bescheid prüfen →", /* TECHNIK */
  visual:r4Seq1(),
  bubbles:[
   {who:"Büro",txt:"Ein Bescheid der Bruncker Classic, netto fünfunddreißig Euro dreiundachtzig. Vier Positionen, Abgaben aus dem August, der Bescheid vom Mai. Neun Monate dazwischen."},
   {who:"Büro",txt:"Ich habe die Nachweise. Ich habe die Begründung. Ich suche nur noch eines: bis wann."},
   {who:"Büro",txt:"Unten auf dem Blatt steht eine Zeile. <b>Einsprüche senden Sie bitte innerhalb der im Liefervertrag vereinbarten Fristen.</b> Ein Datum steht nirgends."}]}},

 {mech:"hunt",data:{kicker:"Suche · sechs Felder",
  title:"Tippe auf dem Bescheid das Feld an, das dir sagt, wann deine Frist endet.",
  visual:r4Bescheid(),
  penalty:true, p:25,
  doc:R4_DOC_BESCHEID,
  answer:"hinweis",
  wrong:{
   datum:  "Das ist der Beginn, nicht das Ende.",
   zeichen:"Die Nummer brauchst du im Einspruch, nicht für die Frist.",
   pruef:  "Der geprüfte Zeitraum der Abgaben. Keine Frist.",
   netto:  "Der Betrag sagt nichts über die Zeit.",
   recht:  "Die Norm, nicht der Kalender."},
  okH:"Das richtige Feld, ohne Datum", badH:"Nicht das Feld der Frist", /* TECHNIK */
  expl:"Das Feld ist richtig — und es enthält kein Datum. Genau das ist die Lektion. Von acht Bescheiden aus fünf verschiedenen Häusern druckt <b>einer</b> eine Frist: <b>Die Einspruchsfrist endet am 02.12.2025!</b> Und der kam nicht von der Kasse, sondern vom Apothekerverband. Die anderen sieben verweisen: <b>innerhalb der im Liefervertrag vereinbarten Fristen</b> · <b>gemäß Ihres gültigen Arzneimittelliefervertrages</b> · <b>nach den jeweils gültigen Arzneilieferverträgen</b> · <b>Es gilt die Frist der o.a. Prüfgrundlage.</b> Vier Formulierungen, vier Häuser, kein Datum. Die Frist steht im regionalen Arzneimittelliefervertrag, den ich kennen muss, bevor der erste Bescheid kommt. Der einzige messbare Fall: Bescheid 22.09.2025, Ende 02.12.2025 — einundsiebzig Tage."}},

 {mech:"mcq",data:{kicker:"Entscheidung · Nach der Frist",
  title:"Die Frist ist verstrichen. Was folgt daraus?",
  visual:{img:"assets/Retax/retax4_scene_06_abrechnung_gekuerzt.webp"},
  options:[
   {t:"Die Beanstandung gilt als akzeptiert",p:25,tr:0,ok:true,h:"Schweigen ist Zustimmung", /* TECHNIK h/x */
    x:"So steht es auf dem Bescheid: gilt die Beanstandung als akzeptiert."},
   {t:"Die Kasse mahnt vor der Verrechnung",p:0,tr:0,h:"Keine Mahnung",
    x:"Keine Mahnung. Das Schweigen selbst ist die Zustimmung."},
   {t:"Das Rezept kann neu eingereicht werden",p:0,tr:0,h:"Ausdrücklich verboten",
    x:"Ausdrücklich ausgeschlossen: Ein nochmaliges Einreichen der bereits retaxierten Verordnungen ist nicht zulässig."},
   {t:"Die Frist verlängert sich auf Antrag",p:0,tr:0,h:"Keine Verlängerung",
    x:"Keiner der acht Bescheide sieht eine Verlängerung vor."}],
  okH:"Schweigen ist Zustimmung", badH:"Die Tür ist schon zu", /* TECHNIK */
  expl:"Der Wortlaut, Bruncker Classic: <b>Ist dies nicht der Fall, gilt die Beanstandung als akzeptiert. Den entsprechenden Betrag verrechnen wir dann mit Ihrer nächsten Forderung. Ein nochmaliges Einreichen der bereits retaxierten Verordnungen ist nicht zulässig.</b> Drei Sätze, drei Türen zu. Schweigen ist Zustimmung. Das Geld wird mit der nächsten Forderung verrechnet, es geht also nicht als Rechnung ein, sondern verschwindet aus einer Zahlung, die ich erwarte. Und der Weg zurück über eine neue Einreichung ist ausdrücklich versperrt. Girsberg Prüfdienst schreibt dasselbe kürzer: <b>Ohne Einspruch gilt die Korrektur nach Arzneimittelliefervertrag als akzeptiert.</b> Und ergänzt: <b>Wir bitten Sie, keine selbständigen Zahlungen vorzunehmen.</b> Auch das Nachzahlen aus eigenem Antrieb ist kein Ausweg."}},

 {mech:"truefalse",data:{kicker:"Aussage · Nach der Anerkennung", title:"Richtig oder falsch?",
  visual:{img:"assets/Retax/retax4_scene_07_anerkennung_brief.webp"},
  trueLabel:"richtig", falseLabel:"falsch", maxWrong:0,
  items:[{t:"„Wird mein Einspruch anerkannt, fällt diese Beanstandung künftig weg.“",
    ok:false, p:25, why:"Eine Anerkennung ist eine Einzelfallentscheidung, kein Präzedenzfall."}], /* TECHNIK why */
  okH:"Kein Präzedenzfall", badH:"Die Anerkennung gilt nur einmal", /* TECHNIK */
  expl:"Der Vorbehalt steht gedruckt auf der Anerkennung selbst: <b>Sollte dies im Rahmen einer Einzelfallentscheidung erfolgt sein, ist damit keine präjudizierende Wirkung für die Zukunft verbunden.</b> Ein anerkannter Einspruch ist eine Einzelfallentscheidung und kein Präzedenzfall. Dieselbe Begründung erscheint im nächsten Prüflauf wieder, und ich brauche denselben Einspruch mit denselben Unterlagen ein zweites Mal. In einem dokumentierten Fall wurde ein Einspruch über 3.968,28 € vollständig anerkannt — mit genau diesem Satz darunter. Daraus folgen zwei Dinge. Erstens: Ein erfolgreicher Einspruch wird archiviert als <b>wiederverwendbare Vorlage</b>, nicht als geschlossene Akte. Zweitens, und wichtiger: Die Anerkennung heilt den einen Fall, nicht die Ursache. Wiederholt sich eine Position monatlich, liegt der Fehler in der Konfiguration oder im Ablauf, und dort gehört er behoben."}},

 {mech:"sort",data:{kicker:"Sortierung · fünf Daten",
  title:"Fünf Daten liegen vor mir. Welche sind Fristen, die ich bewachen muss?",
  visual:r4Sort(),
  hint:"Fünf Karten, zwei Fächer.", pts:25, /* TECHNIK hint */
  flagLabel:"Frist, die läuft", safeLabel:"Nur ein Datum",
  cards:[
   {t:"Das Bescheiddatum",flag:true},
   {t:"Die Frist im Liefervertrag",flag:true},
   {t:"Das Datum im Verbandsbrief",flag:true},
   {t:"Der Prüfzeitraum RP-25/08",flag:false},
   {t:"Das Abgabedatum der Verordnung",flag:false}],
  okH:"Drei laufen, zwei nicht", badH:"Datum und Frist verwechselt", /* TECHNIK */
  expl:"Drei laufen, zwei nicht. Das Bescheiddatum ist der Beginn des Laufs, also eine Frist in dem Sinne, dass ab hier gezählt wird. Die Frist im Liefervertrag ist die Länge des Laufs. Der Verbandsbrief ist die dritte und tückischste: eine interne Frist, die <b>kürzer</b> ist als die der Kasse, weil der Verband die Unterlagen braucht, bevor er den Einspruch einreicht. Der Prüfzeitraum dagegen bezeichnet nur, welche Abgaben geprüft wurden — RP-25/08 heißt Rezeptprüfung August 2025 und hat mit meiner Frist nichts zu tun. Und das Abgabedatum liegt fünf bis neun Monate zurück; es ist das, was geprüft wurde, nicht der Lauf. Die Spanne zwischen Abgabe und Bescheid beträgt in meinen acht Bescheiden fünf bis neun Monate, im Mittel acht. Wer die Frist ab dem Abgabedatum denkt, hat sie längst verpasst, bevor der Brief eintrifft."}},

 {mech:"rezept",data:{kicker:"Einspruch · ein Feld fehlt",
  title:"Mein Einspruch ist geschrieben. Tippe das Feld an, ohne das er nicht bearbeitet wird.",
  visual:r4Einspruch(),
  doc:R4_DOC_EINSPRUCH,
  answer:"pic", p:25, p2:10, tries:3,
  missNote:"Ohne diese Nummer weiß die Prüfstelle nicht, wogegen du Einspruch einlegst.",
  okH:"Die PIC-Nummer", badH:"Ein anderes Feld", /* TECHNIK */
  wrong:{
   empf:  "Die Anschrift stimmt — und sie wechselt. Vom aktuellen Bescheid nehmen, nie aus der Vorlage.",
   datum: "Das Datum steht.",
   ik:    "Die IK der Apotheke steht.",
   grund: "Die Begründung steht, der Nachweis liegt bei.",
   anlage:"Die Anlage liegt bei, manche Häuser verlangen sie ausdrücklich."},
  expl:"Der Bescheid trägt einen Nettobetrag, die Positionen stehen im Imageausdruck, und jede Position hat ihre eigene PIC-Nummer. Ohne sie weiß die Prüfstelle nicht, wogegen ich Einspruch einlege. Die Formulierung steht gedruckt: <b>unter Angabe von Gründen und den jeweiligen PIC-Nummern</b>. Die anderen Häuser verlangen Entsprechendes: <b>mit Begründung schriftlich und unter Einhaltung der Datenschutzgrundverordnung</b> und <b>schriftlich unter Beifügung der Imageausdrucke</b>. Drei Häuser, drei Pflichtanlagen, und in allen dreien ist die Positionsnummer der Anker. Ein zweiter Punkt, der still Briefe verschluckt: Die Anschrift der Prüfstelle wechselt. In meinen Bescheiden hat der Prüfdienstleister innerhalb eines Jahres gewechselt — gleiches Postfach, anderer Firmenname, zusätzlich ein Portal. Wer die Adresse aus einem alten Einspruch kopiert, schreibt an ein Haus, das es so nicht mehr gibt. Die Anschrift wird vom aktuellen Bescheid genommen, nie aus der Vorlage."}},

 {mech:"mcq",data:{kicker:"Entscheidung · Der Verbandsbrief",
  title:"Der Verband fragt nach Nachweisen zu acht PZN. Was heißt das für meine Frist?",
  visual:r4Verband(),
  options:[
   {t:"Eine zweite Frist vor der Kassenfrist",p:25,tr:0,ok:true,h:"Die Frist vor der Frist", /* TECHNIK h/x */
    x:"Der Verband wartet auf mich, bevor er einreicht. Seine Frist ist kürzer."},
   {t:"Die Kassenfrist pausiert bis dahin",p:0,tr:0,h:"Keine Pause",
    x:"Sie pausiert nicht. Die Kasse weiß von dem Brief gar nichts."},
   {t:"Der Verband hat die Frist schon gewahrt",p:0,tr:0,h:"Noch nicht gewahrt",
    x:"Er hat sie nicht gewahrt. Er wartet noch auf mich."},
   {t:"Die Frist beginnt mit dem Brief neu",p:0,tr:0,h:"Kein Neubeginn",
    x:"Sie beginnt nicht neu. Sie läuft ab dem Bescheiddatum."}],
  okH:"Die Frist vor der Frist", badH:"Die Kassenfrist läuft weiter", /* TECHNIK */
  expl:"Der Verband steht zwischen mir und der Kasse, und er hat drei Schalter. <b>Wir legen gegen diese Kürzungen Einspruch ein</b> — er übernimmt. <b>Zu folgenden Absetzungen haben wir noch Fragen</b> — er wartet auf mich. <b>Wir legen gegen diese Kürzungen keinen Einspruch ein</b> — er reicht nicht ein, und die Sache endet bei mir. Im dritten Fall erfahre ich davon nicht durch einen Anruf, sondern erst aus dem nächsten Schreiben, und dann ist die Kassenfrist meistens vorbei. Der Brief des Verbandes ist deshalb eine Frist vor der Frist: kürzer, unausgesprochen, und sie entscheidet darüber, ob die eigentliche überhaupt genutzt wird. In einem dokumentierten Fall forderte der Verband Nachweise zu acht PZN per Fax unter Angabe der Vorgangsnummer und schrieb: <b>Danach werden wir den Einspruch umgehend auf den Weg bringen.</b> Der daraufhin eingereichte Einspruch war am Tag darauf anerkannt — einundzwanzig Stunden, nachdem die Unterlagen da waren. Die Geschwindigkeit lag nie bei der Kasse. Sie lag bei mir."}},

 {mech:"euro",data:{kicker:"Bilanz · Was zurückkommt",
  title:"Vier Positionen, Nachweise vollständig, Frist verstrichen. Wie viel hole ich zurück?",
  visual:r4Tisch(),
  options:[{t:"35,83 €",p:0},{t:"21,30 €",p:0},{t:"10,52 €",p:0},{t:"0,00 €",p:50,ok:true}],
  ledger:R4_LEDGER(",","Zurück"),
  okH:"Null — wegen eines Datums", badH:"Nach der Frist kommt nichts zurück", /* TECHNIK */
  expl:"Null. Nicht weil der Fall schlecht war, sondern weil er zu spät kam. Zwei der vier Positionen waren anfechtbar: <b>Nichtbeachtung Rabattverträge</b> ist eine Tatsachenbehauptung, die Last liegt bei der Kasse, und ich hatte die Unterlagen. Zusammen einunddreißig Euro zweiundachtzig. Die beiden anderen, <b>Rabattkorrektur</b> über 1,86 € und 2,09 €, waren ohnehin nicht anfechtbar und lagen unter jeder Lohnschwelle. Der Unterschied zwischen einunddreißig Euro und null ist kein fachlicher. Er ist ein Datum. Und das ist der Grund, warum diese Stufe nach den drei anderen kommt und nicht vor ihnen: Rabatt, Nachweis und Taxe entscheiden, <b>wie viel</b> ich zurückhole. Die Frist entscheidet, <b>ob überhaupt</b>. Daraus folgt eine einzige Regel, die keine Fachkenntnis braucht: Am Tag, an dem der Bescheid eintrifft, wird das Fristende eingetragen — nicht das Eingangsdatum, das Ende. Und daneben das Datum, an dem die Unterlagen beim Verband sein müssen. Zwei Zeilen im Kalender, bevor irgendetwas geprüft wird."}}
],

/* =========================== ENGLISH =========================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · The office",
  title:"The Deadline · What the Notice Does Not Say",
  cta:"Check the notice →", /* TECHNIK */
  visual:r4Seq1(),
  bubbles:[
   {who:"Office",txt:"A notice from Bruncker Classic, net thirty-five euros eighty-three. Four positions, dispensings from August, the notice from May. Nine months in between."},
   {who:"Office",txt:"I have the evidence. I have the reasoning. I am looking for one thing only: by when."},
   {who:"Office",txt:"At the bottom of the sheet there is one line. <b>Einsprüche senden Sie bitte innerhalb der im Liefervertrag vereinbarten Fristen.</b> A date appears nowhere."}]}},

 {mech:"hunt",data:{kicker:"Search · six fields",
  title:"On the notice, tap the field that tells you when your deadline ends.",
  visual:r4Bescheid(),
  penalty:true, p:25,
  doc:R4_DOC_BESCHEID,
  answer:"hinweis",
  wrong:{ /* TECHNIK: EN aus dem deutschen Wortlaut der Falldatei */
   datum:  "That is the start, not the end.",
   zeichen:"You need the number in the appeal, not for the deadline.",
   pruef:  "The audited period of the dispensings. Not a deadline.",
   netto:  "The amount says nothing about time.",
   recht:  "The statute, not the calendar."},
  okH:"The right field, without a date", badH:"Not the deadline field", /* TECHNIK */
  expl:"The field is correct — and it contains no date. That is the lesson. Of eight notices from five different houses, <b>one</b> prints a deadline: <b>Die Einspruchsfrist endet am 02.12.2025!</b> And that one came from the pharmacists' association, not from the insurer. The other seven refer out: to the supply contract, to the valid medicines supply agreement, to the respective agreements in force, to the deadline of the stated audit basis. Four wordings, four houses, no date. The deadline sits in the regional supply contract, which I have to know before the first notice arrives. The only measurable case: notice 22.09.2025, ending 02.12.2025 — seventy-one days."}},

 {mech:"mcq",data:{kicker:"Decision · After the deadline",
  title:"The deadline has passed. What follows?",
  visual:{img:"assets/Retax/retax4_scene_06_abrechnung_gekuerzt.webp"},
  options:[
   {t:"The claw-back counts as accepted",p:25,tr:0,ok:true,h:"Silence is consent", /* TECHNIK h/x */
    x:"That is what the notice says: the claw-back counts as accepted."},
   {t:"The insurer sends a reminder first",p:0,tr:0,h:"No reminder",
    x:"No reminder. Silence itself is acceptance."},
   {t:"The prescription can be resubmitted",p:0,tr:0,h:"Expressly barred",
    x:"Expressly ruled out: Ein nochmaliges Einreichen der bereits retaxierten Verordnungen ist nicht zulässig."},
   {t:"The deadline extends on request",p:0,tr:0,h:"No extension",
    x:"None of the eight notices provides for an extension."}],
  okH:"Silence is consent", badH:"The door is already shut", /* TECHNIK */
  expl:"The wording, Bruncker Classic: if no appeal is lodged the claw-back counts as accepted, the amount is offset against the next claim, and resubmitting already retaxed prescriptions is not permitted. Three sentences, three doors shut. Silence is consent. The money is offset against the next claim, so it does not arrive as an invoice; it disappears from a payment I am expecting. And the way back through a fresh submission is expressly barred. Girsberg Prüfdienst puts it shorter: without an appeal the correction counts as accepted under the supply agreement. And adds: please make no payments on your own initiative. Paying it off voluntarily is not a way out either."}},

 {mech:"truefalse",data:{kicker:"Statement · After acceptance", title:"True or false?",
  visual:{img:"assets/Retax/retax4_scene_07_anerkennung_brief.webp"},
  trueLabel:"true", falseLabel:"false", maxWrong:0,
  items:[{t:"\"If my appeal is accepted, this claw-back will not come back.\"",
    ok:false, p:25, why:"An acceptance is a single-case decision, not a precedent."}], /* TECHNIK why */
  okH:"No precedent", badH:"Acceptance counts only once", /* TECHNIK */
  expl:"The reservation is printed on the acceptance itself: if this was a single-case decision, no precedent effect for the future is attached to it. An accepted appeal is a single-case decision and not a precedent. The same reasoning appears again in the next audit run, and I need the same appeal with the same documents a second time. In one documented case an appeal over 3,968.28 € was accepted in full — with exactly that sentence beneath it. Two things follow. First: a successful appeal is archived as a <b>reusable template</b>, not as a closed file. Second, and more important: acceptance heals the one case, not the cause. If a position repeats monthly the fault lies in the configuration or the workflow, and that is where it must be fixed."}},

 {mech:"sort",data:{kicker:"Sorting · five dates",
  title:"Five dates in front of me. Which are deadlines I must watch?",
  visual:r4Sort(),
  hint:"Five cards, two trays.", pts:25, /* TECHNIK hint */
  flagLabel:"A deadline that runs", safeLabel:"Just a date",
  cards:[
   {t:"The notice date",flag:true},
   {t:"The deadline in the contract",flag:true},
   {t:"The date in the association letter",flag:true},
   {t:"The audit period RP-25/08",flag:false},
   {t:"The dispensing date",flag:false}],
  okH:"Three run, two do not", badH:"Date and deadline mixed up", /* TECHNIK */
  expl:"Three run, two do not. The notice date is the start of the run, a deadline in the sense that counting begins here. The deadline in the supply contract is the length of the run. The association letter is the third and the most treacherous: an internal deadline <b>shorter</b> than the insurer's, because the association needs the documents before it files the appeal. The audit period, by contrast, only marks which dispensings were examined — RP-25/08 means prescription audit August 2025 and has nothing to do with my deadline. And the dispensing date lies five to nine months back; it is what was examined, not the run. Across my eight notices the gap between dispensing and notice is five to nine months, eight on average. Anyone counting the deadline from the dispensing date has missed it long before the letter arrives."}},

 {mech:"rezept",data:{kicker:"Appeal · one field missing",
  title:"My appeal is written. Tap the field without which it will not be processed.",
  visual:r4Einspruch(),
  doc:R4_DOC_EINSPRUCH,
  answer:"pic", p:25, p2:10, tries:3,
  missNote:"Without this number the audit office does not know what you are appealing against.", /* TECHNIK */
  okH:"The PIC number", badH:"A different field", /* TECHNIK */
  wrong:{ /* TECHNIK: EN aus dem deutschen Wortlaut des Briefs */
   empf:  "The address is right — and it changes. Take it from the current notice, never from the template.",
   datum: "The date is there.",
   ik:    "The pharmacy IK is there.",
   grund: "The reasoning is there, the evidence is attached.",
   anlage:"The enclosure is attached; some houses require it expressly."},
  expl:"The notice carries a net amount, the positions sit in the Imageausdruck, and each position has its own PIC number. Without it the audit office does not know what I am appealing against. The wording is printed: stating reasons and the respective PIC numbers. The other houses require the equivalent: in writing with reasoning and in compliance with data protection law, and in writing enclosing the Imageausdrucke. Three houses, three mandatory enclosures, and in all three the position number is the anchor. A second point that quietly swallows letters: the audit office's address changes. In my notices the audit service provider changed within one year — same post box, different company name, plus a portal. Anyone copying the address from an old appeal writes to a house that no longer exists under that name. The address is taken from the current notice, never from the template."}},

 {mech:"mcq",data:{kicker:"Decision · The association letter",
  title:"The association asks for evidence on eight PZN. What does that mean for my deadline?",
  visual:r4Verband(),
  options:[
   {t:"A second deadline before the insurer's",p:25,tr:0,ok:true,h:"The deadline before the deadline", /* TECHNIK h/x */
    x:"The association waits for me before it files. Its deadline is shorter."},
   {t:"The insurer's deadline pauses meanwhile",p:0,tr:0,h:"No pause",
    x:"It does not pause. The insurer knows nothing about the letter."},
   {t:"The association has met the deadline",p:0,tr:0,h:"Not met yet",
    x:"It has not met it. It is still waiting for me."},
   {t:"The deadline restarts with this letter",p:0,tr:0,h:"No restart",
    x:"It does not restart. It runs from the notice date."}],
  okH:"The deadline before the deadline", badH:"The insurer's deadline keeps running", /* TECHNIK */
  expl:"The association stands between me and the insurer, and it has three switches. It lodges the appeal itself. It has questions and waits for me. Or it does not lodge the appeal at all, and the matter ends with me. In the third case I learn of it not by a phone call but only from the next letter, and by then the insurer's deadline is usually gone. The association's letter is therefore a deadline before the deadline: shorter, unspoken, and it decides whether the real one gets used at all. In one documented case the association requested evidence on eight PZN by fax quoting the case number and wrote that it would then put the appeal on its way immediately. The appeal filed on that basis was acknowledged the next day — twenty-one hours after the documents arrived. The speed was never with the insurer. It was with me."}},

 {mech:"euro",data:{kicker:"Bottom line · What comes back",
  title:"Four positions, evidence complete, deadline passed. How much do I recover?",
  visual:r4Tisch(),
  options:[{t:"35.83 €",p:0},{t:"21.30 €",p:0},{t:"10.52 €",p:0},{t:"0.00 €",p:50,ok:true}],
  ledger:R4_LEDGER(".","Recovered"),
  okH:"Zero — because of a date", badH:"After the deadline nothing comes back", /* TECHNIK */
  expl:"Zero. Not because the case was weak, but because it came too late. Two of the four positions were contestable: failure to observe rebate contracts is an assertion of fact, the burden sits with the insurer, and I had the documents. Together thirty-one euros eighty-two. The other two, rebate corrections of 1.86 € and 2.09 €, were not contestable anyway and sat below any worthwhile threshold. The difference between thirty-one euros and zero is not a technical one. It is a date. And that is why this stage comes after the other three and not before them: rebate, evidence and pricing decide <b>how much</b> I recover. The deadline decides <b>whether at all</b>. From this follows a single rule that needs no expertise: on the day the notice arrives, the end of the deadline goes in the calendar — not the date of receipt, the end. And beside it the date by which the documents must be with the association. Two lines in the calendar, before anything is examined."}}
],

/* =========================== العربية =========================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · المكتب",
  title:"المهلة (Frist) · ما لا يقوله الإشعار (Bescheid)",
  cta:"أقرأ الإشعار (Bescheid) ←", /* TECHNIK */
  visual:r4Seq1(),
  bubbles:[
   {who:"المكتب",txt:"وصلني إشعار من Bruncker Classic، صافيه 35,83 €. أربعة بنود. الصرف (Abgabe) من آب، والإشعار (Bescheid) من أيار. تسعة أشهر بينهما."},
   {who:"المكتب",txt:"عندي الإثباتات. وعندي الحجة. ولا ينقصني إلا شيء واحد: إلى متى؟"},
   {who:"المكتب",txt:"في أسفل الورقة سطر واحد:<br>"+q("Einsprüche senden Sie bitte innerhalb der im Liefervertrag vereinbarten Fristen.")+"<br>ولا تاريخ في أي مكان."}]}},

 {mech:"hunt",data:{kicker:"البحث · ستة حقول",
  title:"أضغط في الإشعار (Bescheid) الحقل الذي يقول لي متى تنتهي مهلتي (Frist).",
  visual:r4Bescheid(),
  penalty:true, p:25,
  doc:R4_DOC_BESCHEID,
  answer:"hinweis",
  wrong:{
   datum:  "هذا بداية العدّ، لا نهايته.",
   zeichen:"الرقم ألزمه في اعتراضي (Einspruch)، لا في المهلة (Frist).",
   pruef:  "هذه مدة الصرف (Abgabe) المفحوصة. ليست مهلة (Frist).",
   netto:  "المبلغ لا يقول شيئاً عن الوقت.",
   recht:  "النصّ القانوني، لا الرزنامة."},
  okH:"الحقل الصحيح، وليس فيه تاريخ", badH:"ليس حقل المهلة (Frist)", /* TECHNIK */
  expl:"الحقل صحيح. وفيه لا يوجد تاريخ. وهذا هو الدرس كله.<br>من ثمانية إشعارات (Bescheid) من خمس جهات مختلفة، <b>واحد</b> يطبع مهلة: "+q("Die Einspruchsfrist endet am 02.12.2025!")+" وهذا جاء من اتحاد الصيادلة لا من شركة التأمين (Krankenkasse).<br>والسبعة الباقية تحيلني إلى مكان آخر: "+q("innerhalb der im Liefervertrag vereinbarten Fristen")+" · "+q("gemäß Ihres gültigen Arzneimittelliefervertrages")+" · "+q("nach den jeweils gültigen Arzneilieferverträgen")+" · "+q("Es gilt die Frist der o.a. Prüfgrundlage.")+"<br>أربع صيغ، أربع جهات، ولا تاريخ.<br>المهلة في عقد التوريد الإقليمي. يجب أن أعرفها <b>قبل</b> أن يصل أول إشعار، لا بعده.<br>والحالة الوحيدة القابلة للقياس: إشعار في 22.09.2025، وانتهاء في 02.12.2025 — واحد وسبعون يوماً."}},

 {mech:"mcq",data:{kicker:"القرار · بعد المهلة (Frist)",
  title:"مرّت المهلة (Frist). ماذا يحدث؟",
  visual:{img:"assets/Retax/retax4_scene_06_abrechnung_gekuerzt.webp"},
  options:[
   {t:"يصير الخصم مقبولاً مني",p:25,tr:0,ok:true,h:"الصمت قبول", /* TECHNIK h, x */
    x:"هذا ما يقوله الإشعار (Bescheid): الخصم يُعدّ مقبولاً."},
   {t:"تنبّهني الشركة (Krankenkasse) قبل الخصم",p:0,tr:0,h:"لا تنبيه",
    x:"لا تنبيه. الصمت نفسه هو القبول."},
   {t:"أقدّم الوصفة من جديد",p:0,tr:0,h:"ممنوع صراحةً",
    x:"ممنوع صراحةً: "+q("Ein nochmaliges Einreichen der bereits retaxierten Verordnungen ist nicht zulässig.")},
   {t:"تُمدَّد المهلة (Frist) إن طلبتُ",p:0,tr:0,h:"لا تمديد",
    x:"لا تمديد منصوصاً عليه في أي من الإشعارات (Bescheid) الثمانية."}],
  okH:"الصمت قبول", badH:"الباب أُغلق", /* TECHNIK */
  expl:"النصّ حرفياً من Bruncker Classic: "+q("Ist dies nicht der Fall, gilt die Beanstandung als akzeptiert. Den entsprechenden Betrag verrechnen wir dann mit Ihrer nächsten Forderung. Ein nochmaliges Einreichen der bereits retaxierten Verordnungen ist nicht zulässig.")+"<br>ثلاث جمل، وثلاثة أبواب تُغلق.<br>الصمت قبول. والمبلغ يُقاصّ من مطالبتي التالية — أي أنه لا يأتيني فاتورةً، بل يختفي من دفعة أنتظرها. والطريق الثالث، إعادة تقديم الوصفة، ممنوع صراحةً.<br>وGirsberg Prüfdienst تكتبها أقصر: "+q("Ohne Einspruch gilt die Korrektur nach Arzneimittelliefervertrag als akzeptiert.")+" وتضيف: "+q("Wir bitten Sie, keine selbständigen Zahlungen vorzunehmen.")+"<br>حتى الدفع من تلقاء نفسي ليس مخرجاً."}},

 {mech:"truefalse",data:{kicker:"العبارة · بعد القبول", title:"صح أم خطأ؟",
  visual:{img:"assets/Retax/retax4_scene_07_anerkennung_brief.webp"},
  trueLabel:"صح", falseLabel:"خطأ", maxWrong:0,
  items:[{t:"«إذا قُبل اعتراضي (Einspruch)، فلن يعود هذا الخصم مرة أخرى.»",
    ok:false, p:25, why:"القبول قرار في حالة مفردة، لا سابقة."}], /* TECHNIK why */
  okH:"ليست سابقة", badH:"القبول لمرة واحدة", /* TECHNIK */
  expl:"التحفظ مطبوع على ورقة القبول نفسها: "+q("Sollte dies im Rahmen einer Einzelfallentscheidung erfolgt sein, ist damit keine präjudizierende Wirkung für die Zukunft verbunden.")+"<br>الاعتراض (Einspruch) المقبول قرار في حالة مفردة، لا سابقة.<br>والحجة نفسها تعود في دورة الفحص التالية، فأحتاج الاعتراض نفسه بالمستندات نفسها مرة ثانية.<br>في حالة موثّقة قُبل اعتراض على 3.968,28 € كاملاً — وتحته هذه الجملة بعينها.<br>ومن هذا أمران. الأول: الاعتراض الناجح أحفظه <b>نموذجاً أعيد استعماله</b>، لا ملفاً أغلقه. والثاني أهم: القبول يعالج الحالة لا السبب. فإن تكرر البند كل شهر، فالخلل في الإعداد أو في مسار العمل، وهناك يُعالَج."}},

 {mech:"sort",data:{kicker:"الفرز · خمسة تواريخ",
  title:"خمسة تواريخ أمامي. أيّها مهلة (Frist) يجب أن أراقبها؟",
  visual:r4Sort(),
  hint:"خمس بطاقات، ودرجان.", pts:25, /* TECHNIK hint */
  flagLabel:"مهلة (Frist) تجري", safeLabel:"تاريخ فحسب",
  cards:[
   {t:"تاريخ الإشعار (Bescheid)",flag:true},
   {t:"المهلة (Frist) في عقد التوريد (Liefervertrag)",flag:true},
   {t:"التاريخ في رسالة الاتحاد",flag:true},
   {t:"مدة الفحص RP-25/08",flag:false},
   {t:"تاريخ صرف الوصفة (Abgabe)",flag:false}],
  okH:"ثلاثة تجري، واثنان لا", badH:"خلطت بين التاريخ والمهلة (Frist)", /* TECHNIK */
  expl:"ثلاثة تجري، واثنان لا.<br>تاريخ الإشعار (Bescheid) بداية العدّ. والمهلة (Frist) في عقد التوريد (Liefervertrag) طول العدّ.<br>ورسالة الاتحاد الثالثة وأخطرها: مهلة داخلية <b>أقصر</b> من مهلة الشركة (Krankenkasse)، لأن الاتحاد يحتاج مستنداتي قبل أن يرفع اعتراضي (Einspruch).<br>أما مدة الفحص فتقول أي صرف فُحص فحسب. RP-25/08 تعني فحص وصفات آب 2025، ولا علاقة لها بمهلتي.<br>وتاريخ الصرف (Abgabedatum) يعود خمسة إلى تسعة أشهر إلى الوراء. هو ما فُحص، لا ما يجري.<br>والفارق بين الصرف والإشعار في إشعاراتي الثمانية خمسة إلى تسعة أشهر، ووسيطه ثمانية. فمن يحسب المهلة من يوم الصرف يكون قد فوّتها قبل أن تصل الرسالة."}},

 {mech:"rezept",data:{kicker:"الاعتراض (Einspruch) · حقل ناقص",
  title:"كتبتُ اعتراضي (Einspruch). أضغط الحقل الذي بدونه لا يُعالَج.",
  visual:r4Einspruch(),
  doc:R4_DOC_EINSPRUCH,
  answer:"pic", p:25, p2:10, tries:3,
  missNote:"بدون هذا الرقم لا تعرف جهة الفحص على ماذا أعترض.", /* TECHNIK, aus dem Wortlaut der Erklärung */
  okH:"رقم PIC", badH:"حقل آخر", /* TECHNIK */
  wrong:{
   empf:  "العنوان صحيح — ويتغيّر. أتحقق منه على آخر إشعار (Bescheid)، لا من رسالة قديمة.",
   datum: "التاريخ موجود.",
   ik:    "رقم صيدليتي موجود.",
   grund: "الحجة مكتوبة، والإثبات مرفق.",
   anlage:"المرفق موجود، وبعض الجهات تشترطه صراحةً."},
  expl:"الإشعار (Bescheid) يحمل مبلغاً صافياً واحداً، والبنود في ورقة الـImageausdruck، ولكل بند رقم PIC خاص به.<br>وبدونه لا تعرف جهة الفحص على ماذا أعترض.<br>والصيغة مطبوعة: "+q("unter Angabe von Gründen und den jeweiligen PIC-Nummern")+".<br>والجهات الأخرى تطلب مثلها: "+q("mit Begründung schriftlich und unter Einhaltung der Datenschutzgrundverordnung")+" و"+q("schriftlich unter Beifügung der Imageausdrucke")+".<br>ثلاث جهات، وثلاثة مرفقات إلزامية، ورقم البند هو المرساة في الثلاثة.<br>ونقطة ثانية تبتلع الرسائل بصمت: <b>عنوان جهة الفحص يتغيّر.</b> في إشعاراتي تغيّرت الشركة المشغِّلة خلال سنة واحدة — الصندوق البريدي نفسه، واسم شركة مختلف، وبوابة إلكترونية أُضيفت.<br>فمن ينسخ العنوان من اعتراض (Einspruch) قديم يكتب إلى جهة لم تعد بهذا الاسم. العنوان آخذه من الإشعار الحالي، لا من النموذج."}},

 {mech:"mcq",data:{kicker:"القرار · رسالة الاتحاد",
  title:"الاتحاد يطلب مني إثباتات لثمانية أرقام PZN. ماذا يعني هذا لمهلتي (Frist)؟",
  visual:r4Verband(),
  options:[
   {t:"مهلة (Frist) ثانية قبل مهلة الشركة (Krankenkasse)",p:25,tr:0,ok:true,h:"مهلة قبل المهلة (Frist)", /* TECHNIK h, x */
    x:"الاتحاد ينتظرني قبل أن يرفع الاعتراض. مهلته أقصر."},
   {t:"مهلة الشركة (Krankenkasse) تتوقف حتى أردّ",p:0,tr:0,h:"لا توقف",
    x:"لا تتوقف. الشركة (Krankenkasse) لا تعلم بالرسالة أصلاً."},
   {t:"الاتحاد حفظ المهلة (Frist) عني",p:0,tr:0,h:"لم يحفظها بعد",
    x:"لم يحفظها. ما زال ينتظرني."},
   {t:"المهلة (Frist) تبدأ من جديد برسالته",p:0,tr:0,h:"لا بداية جديدة",
    x:"لا تبدأ من جديد. تجري من تاريخ الإشعار (Bescheid)."}],
  okH:"مهلة قبل المهلة (Frist)", badH:"مهلة الشركة (Krankenkasse) تجري", /* TECHNIK */
  expl:"الاتحاد يقف بيني وبين الشركة (Krankenkasse)، وبيده ثلاثة مفاتيح.<br>"+q("Wir legen gegen diese Kürzungen Einspruch ein")+" — يرفع الاعتراض بنفسه.<br>"+q("Zu folgenden Absetzungen haben wir noch Fragen")+" — ينتظرني.<br>"+q("Wir legen gegen diese Kürzungen keinen Einspruch ein")+" — لا يرفع، وينتهي الأمر عندي.<br>وفي الحالة الثالثة لا أعلم بمكالمة، بل من الرسالة التالية، وتكون مهلة الشركة قد مضت.<br>فرسالة الاتحاد مهلة قبل المهلة (Frist): أقصر، وغير معلنة، وهي التي تقرّر إن كانت المهلة الحقيقية ستُستعمل أصلاً.<br>في حالة موثّقة طلب الاتحاد إثباتات ثمانية أرقام PZN بالفاكس مع ذكر رقم المعاملة، وكتب: "+q("Danach werden wir den Einspruch umgehend auf den Weg bringen.")+"<br>والاعتراض الذي رُفع بعدها قُبل في اليوم التالي — بعد إحدى وعشرين ساعة من وصول المستندات.<br>السرعة لم تكن يوماً عند الشركة. كانت عندي."}},

 {mech:"euro",data:{kicker:"الحصيلة · ما يعود",
  title:"أربعة بنود، وإثباتاتي كاملة، والمهلة (Frist) مرّت. كم أسترد؟",
  visual:r4Tisch(),
  options:[{t:"35,83 €",p:0},{t:"21,30 €",p:0},{t:"10,52 €",p:0},{t:"0,00 €",p:50,ok:true}],
  ledger:R4_LEDGER(",","ما يعود"),
  okH:"صفر — بسبب تاريخ", badH:"بعد المهلة (Frist) لا يعود شيء", /* TECHNIK */
  expl:"صفر. لا لأن حالتي ضعيفة، بل لأنها تأخرت.<br>بندان من الأربعة كانا قابلين للاعتراض: "+q("Nichtbeachtung Rabattverträge")+" ادعاء واقعة، والعبء على الشركة (Krankenkasse)، والمستندات كانت عندي. مجموعهما واحد وثلاثون يورو واثنان وثمانون سنتاً.<br>والبندان الآخران، "+q("Rabattkorrektur")+" بـ1,86 € و2,09 €، لم يكونا قابلين للاعتراض أصلاً، وهما دون عتبة الجدوى.<br>والفرق بين واحد وثلاثين يورو وصفر ليس فرقاً مهنياً. إنه تاريخ.<br>ولهذا تأتي هذه المرحلة بعد الثلاث لا قبلها: الرابات والإثبات والتسعير تقرّر <b>كم</b> أسترد. والمهلة (Frist) تقرّر <b>هل أسترد أصلاً</b>.<br>ومن هذا قاعدة واحدة لا تحتاج خبرة: يوم يصل الإشعار (Bescheid)، أُسجّل <b>نهاية</b> المهلة — لا تاريخ الوصول، بل النهاية. وإلى جانبها التاريخ الذي يجب أن تصل فيه مستنداتي إلى الاتحاد.<br>سطران في الرزنامة، قبل أن أفحص أي شيء."}}
]
});
