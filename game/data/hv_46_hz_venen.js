/* Rechtsstand und Gueltigkeit (U-207): fachlich geprueft am 27.12.2026 laut FALL_HV_46, Fachlicher Kern. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_46_hz_venen"]={rechtsstand:"2026-12-27",gueltigBis:"2027-12-31"};
/* Quellen (aus FALL_HV_46, Fachlicher Kern):
   - S2k-Leitlinie Kompressionstherapie, AWMF 037-005 (07/2026)
   - Hilfsmittel-Richtlinie § 7 (nach apotheke-adhoc.de), KVSH 03/2024, eurocom
   - ABDA-Leitfaden Hilfsmittelverordnung 02/2024, pta-in-love.de (AOK-Vertragstext)
   - belsana.de, BELSANA-Sortimentsliste 2/2023
   - SIGVARIS-Anleitung, Bauerfeind-Katalog 2025, BELSANA-Sortimentsliste, kompressionsstruempfe.ch
   - Deutsche Gesellschaft für Phlebologie und Lymphologie, Apotheken Umschau
   - KVSH 03/2024
   - Fachinformation 010222, Apotheken Umschau
   - Fachinformation 002244, Apotheken Umschau
   - arztCME
   - S2k-Leitlinie Kompressionstherapie
*/
/* =====================================================================
   HV-TISCH · CUS046 · hz_venen · Der Küchenchef
   Venenschwäche, Kompressionsstrümpfe (Schenkelstrumpf AG, BELSANA):
   Rezept vom Arzt, Rezept prüfen (rezeptcheck), Messen am Morgen (messen),
   Anziehen am Modell (anlegen), der Vater mit Wadenschmerz, Unterschrift
   hinten (quittung). Motoren: js/strumpf_engine.js (messen, anlegen),
   js/rezeptcheck_engine.js (rezeptcheck, quittung; Muster 16 aus js/m16.js).
   Inhalt: 02_Fallsammlungen/FALL_HV_46_venen_v2.md, von Ammar abgenommen
   (27.12.2026). Wortgetreu übernommen, nur Felder umgesetzt.
   Punkte: ask3 40 · gespraech 35 · shelf 45 · rezeptcheck 30 · messen 40 ·
   anlegen 30 · gespraech 35 · quittung 15 = 270.
   Gefahr: S3 C, S4 Packung 4 (Aspirin), S8 C.
   Situation (Text unter dem Bild) steht im Feld hint.
   PCG46_GEO: Bein und Messziele. PCG46_BILDER: Bilder des Modells.
   Nach Eingang der Bilder werden die Werte hier angepasst.
   Personen, Nummern und Praxis auf dem Rezept sind erfunden.
===================================================================== */

var HV46_IMG = {
  a:"assets/PCG_SCN_CUS046_A_ENTRANCE_v001.webp",
  b:"assets/PCG_SCN_CUS046_B_COUNTER_v001.webp",
  c:"assets/PCG_SCN_CUS046_C_KUECHE_v001.webp",
  d:"assets/PCG_SCN_CUS046_D_HOSE_HOCH_v001.webp",
  e:"assets/PCG_SCN_CUS046_E_REGAL_v001.webp",
  f:"assets/PCG_SCN_CUS046_F_MORGEN_v001.webp",
  g:"assets/PCG_SCN_CUS046_G_MESSEN_v001.webp",
  h:"assets/PCG_SCN_CUS046_H_WINZIG_v001.webp",
  i:"assets/PCG_SCN_CUS046_I_SPIEGEL_v001.webp",
  j:"assets/PCG_SCN_CUS046_J_VATER_v001.webp",
  k:"assets/PCG_SCN_CUS046_K_HERD_v001.webp",
  l:"assets/PCG_SCN_CUS046_L_KAFFEE_v001.webp",
  adern:"assets/PCG_DET_CUS046_01_ADERN_v001.webp",
  leine:"assets/PCG_DET_CUS046_02_LEINE_v001.webp",
  neutral:"assets/PCG_CU_CUS046_P04_CU-NEUTRAL_v001.webp",
  talk:"assets/PCG_CU_CUS046_P05_CU-TALK_v001.webp",
  happy:"assets/PCG_CU_CUS046_P06_CU-HAPPY_v001.webp",
  upset:"assets/PCG_CU_CUS046_P07_CU-SHOCKED_v001.webp"
};

/* Bein im Modell: Leinwand 0 bis 1000, Werte aus dem Prototyp v2.
   prof = [Höhe, halbe Breite, Umfang cm]; ziel = [Höhe, Toleranz]. */
var PCG46_GEO = {"cx":330,"boden":936,"schritt":112,
  "prof":[[112,146,60],[164,140,58],[260,124,54],[380,102,46],[480,86,40],[545,79,36],[600,92,38],[655,102,40],[720,88,35],[780,62,27],[822,46,23],[862,56,26],[900,64,30]],
  "ziel":{"cB":[822,24],"cC":[655,30],"cG":[164,24],"lG":[164,28]},
  "start":{"cB":600,"cC":822,"cG":480,"lG":936},
  "linie":164,"rand":172,"ferse":846,"falten":[300,470,610,745],
  "zug":[0.32,0.82],"ruck":235,
  "dy":[230,480,730],"dx":800};
var PCG46_BILDER = {
  bein:"assets/PCG_STRUMPF_CUS046_BEIN_v001.webp", beinGlatt:"assets/PCG_STRUMPF_CUS046_BEIN_GLATT_v001.webp",
  beinFalten:"assets/PCG_STRUMPF_CUS046_BEIN_FALTEN_v001.webp", los:"assets/PCG_STRUMPF_CUS046_LOS_v001.webp",
  links:"assets/PCG_STRUMPF_CUS046_LINKS_v001.webp", creme:"assets/PCG_STRUMPF_CUS046_CREME_v001.webp",
  handschuhe:"assets/PCG_STRUMPF_CUS046_HANDSCHUHE_v001.webp", schere:"assets/PCG_STRUMPF_CUS046_SCHERE_v001.webp",
  handschuh:"assets/PCG_STRUMPF_CUS046_HANDSCHUH_v001.webp", band:"assets/PCG_STRUMPF_CUS046_BAND_v001.webp",
  bg:"assets/PCG_STRUMPF_CUS046_BG_v001.webp"
};
var PCG46_SET = {"kasse": "Nordwaldt Kasse", "kassen_nr": "104871206", "vnr": "R471826350", "status": "1000000", "bsnr": "371206400", "lanr": "518340203", "datum": "12.03.27", "vname": "Ziegler", "vvorname": "Rainer", "vstrasse": "Rheinuferweg 9", "vort": "40213 Düsseldorf", "geb": "02.05.71", "rx1": "2 Paar Kompressionsstrümpfe A–G, Haftband", "rx2": "Kompressionsklasse:", "rx3": "Diagnose: I83.9 Varikose bds.", "rx4": "", "st1": "371206400", "st2": "Dr. med. Henrik Albers", "st3": "Facharzt für Allgemeinmedizin", "st4": "40213 Düsseldorf", "st5": "Tel. 0211 000000", "sig": "H. Albers"};
var PCG46_RX2 = "Kompressionsklasse: 2 · 16.03.27 H. Albers";
var PCG46_RUECK = {"kopf": "Empfangsbestätigung", "text": "2 Paar BELSANA Kompressionsstrümpfe<br>A–G, Klasse 2, mit Haftband", "datum": "Datum", "unt": "Unterschrift", "wert": "23.03.27"};

TOPICS.hz_venen = {
  persona:"koch", cus:"CUS046",
  de:"Strümpfe, bitte. Schuhgröße 44!", en:"Stockings, please. Shoe size 44!", ar:"جوارب من فضلك. مقاس 44!",
  tag:"HV",
  banner:"assets/PCG_CARD_CUS046_v001.webp",
  sub:{de:"HV-Tisch · Kompressionsstrümpfe", en:"Counter · Compression stockings", ar:"الكاونتر · الجوارب الضاغطة"},
  badges:[], src:"data/hv_46_hz_venen.js",

/* ============================== DEUTSCH ============================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Dienstag, 18:40",
  title:"Der Koch mit den schweren Beinen",
  cta:"Weiter →",
  bubbles:[
   {"who": "Ich", "txt": "Eine Apotheke in Düsseldorf. Ein Mann in Kochjacke hält sich am Tresen fest. Er riecht nach Knoblauch und hat genau zehn Minuten Pause."},
   {"who": "Kunde", "txt": "Zwölf Stunden am Herd. Abends sind meine Beine so schwer wie zwei Suppentöpfe."},
   {"who": "Kunde", "txt": "Meine Köche sagen, ich brauche Strümpfe. Geben Sie mir welche. Schuhgröße 44."}],
  visual:{seq:[{img:HV46_IMG.a, ms:5730},{img:HV46_IMG.c, ms:3292},{img:HV46_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Szene 2 · Sein Handy klingelt. Die Küche.",
  title:"Er tippt mit dem Fuß. Wähle die drei Fragen, die zählen.",
  scene:HV46_IMG.b,
  hint:"Fragen übrig: {n}.",
  pick:3,
  goodVal:10,
  okH:"Die richtigen Fragen gestellt",
  badH:"Wichtige Fragen fehlen",
  questions:[
   {"q": "Ist ein Bein plötzlich dicker als das andere?", "a": "„Nein. Beide gleich schwer, seit Jahren.“", "val": 20},
   {"q": "Wo genau sehen Sie denn die Krampfadern?", "a": "„Überall. Von der Wade bis oben am Schenkel.“", "val": 10},
   {"q": "Hatten Sie schon einmal etwas am Magen?", "a": "„Ein Geschwür, vor zwei Jahren. Zu viel Kaffee.“", "val": 10},
   {"q": "Welches Gericht kochen Sie am liebsten?", "a": "„Das, was ein anderer kocht.“", "val": 0},
   {"q": "Wie viele Sterne hat Ihr Restaurant denn?", "a": "„Vier. Im Internet. Von fünf.“", "val": 0},
   {"q": "Schreit man in der Küche wirklich so viel?", "a": "„WAS? Nein. Wieso?“", "val": 0}],
  expl:"Die erste Frage ist die wichtigste. Schwillt ein Bein plötzlich an und tut weh, kann eine Thrombose dahinterstecken. Dann gehört er sofort zum Arzt, nicht ans Regal. Bei ihm sind es beide Beine, seit Jahren, und die Krampfadern reichen bis zum Oberschenkel."}},

 {mech:"gespraech",data:{kicker:"Szene 3 · Herr Ziegler, 55",
  merk:{"k": "Was ich weiß", "z": [["Beine", "beide gleich schwer, seit Jahren"], ["Krampfadern", "von der Wade bis zum Oberschenkel"], ["Jetzt", "18:40 Uhr, nach zwölf Stunden Stehen", 1]]},
  title:"Was antworte ich ihm?",
  hint:"Er krempelt die Hose hoch. Dicke blaue Adern laufen über das ganze Bein. „Welche haben Sie da? Ich nehme sie gleich mit.“",
  visual:{seq:[{img:HV46_IMG.d, ms:1800},{img:HV46_IMG.adern, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Holen Sie sich ein Rezept vom Arzt. Dann messe ich morgens, abends sind die Beine dick.“",p:35,tr:8,ok:true,img:HV46_IMG.talk,a:"„Morgens? Da schlafe ich noch. Na gut. Acht Uhr, aber mit Kaffee.“",h:"Erst der Arzt, dann das Maßband",x:"Der Arzt schaut sich die Venen an und schreibt auf, wie lang und wie stark der Strumpf sein muss. Am Morgen sind die Beine noch schlank. Nur dann stimmen die Maße."},
   {t:"„Dann messe ich Sie jetzt sofort schnell aus, und morgen früh bestelle ich Ihre Strümpfe.“",p:15,tr:-2,img:HV46_IMG.happy,a:"„Perfekt! Ich habe noch vier Minuten.“",h:"Richtig gedacht, falsche Uhrzeit",x:"Nach zwölf Stunden Stehen sind die Beine geschwollen. Der Strumpf wird zu weit und rutscht. Und die Krampfadern hat noch kein Arzt gesehen."},
   {t:"„Nehmen Sie das Paar aus dem Angebot, eine Nummer kleiner. Je enger, desto besser hilft es.“",p:0,tr:-30,img:HV46_IMG.happy,a:"„Eng ist gut. Wie meine Küche.“",h:"Eng ist nicht gleich gut",x:"Ein falscher Strumpf schnürt ein, statt zu helfen. Er kann Nerven und Haut verletzen und sogar eine Thrombose auslösen. Er muss am Knöchel am stärksten drücken und nach oben immer weniger.",gefahr:true,schaden:"Am Abend schneidet der Rand tief ins Bein. Die Zehen sind blau und taub, und der volle Suppentopf fällt ihm aus der Hand."},
   {t:"„Duschen Sie die Beine jeden Abend kalt ab und legen Sie sie hoch. Das wird dann schon.“",p:5,tr:-4,img:HV46_IMG.neutral,a:"„Hochlegen? Wo denn, auf den Herd?“",h:"Angenehm, aber zu wenig",x:"Kaltes Wasser und Hochlegen tun gut und dürfen bleiben. Aber bei Krampfadern bis zum Oberschenkel reicht das nicht."}]}},

 {mech:"shelf",data:{kicker:"Szene 4 · Er schaut auf die Uhr: noch drei Minuten",
  merk:{"k": "Was ich weiß", "z": [["Beine", "schwer, Krampfadern"], ["Vor zwei Jahren", "Magengeschwür", 1], ["Er sagt", "„Einmal am Tag, sonst vergesse ich es.“"]]},
  title:"Was gebe ich ihm für die Zeit bis dahin mit?",
  scene:HV46_IMG.e,
  wer:"Kunde",
  boxes:[
   {"n": "Antistax extra Venentabletten", "s": "Rotes Weinlaub, Tabletten", "col": "#16B8A6", "p": 45, "tr": 8, "ok": true, "echo": "Weinlaub? Endlich etwas aus der Küche.", "h": "Einmal am Morgen, passt zu ihm", "x": "Ein pflanzliches Mittel gegen schwere Beine. Morgens vor dem Frühstück, das vergisst er nicht. Er darf es auch später mit den Strümpfen nehmen. Es ersetzt sie aber nicht."},
   {"n": "Venostasin retard", "s": "Rosskastanie, Kapseln", "col": "#16B8A6", "p": 25, "tr": 2, "echo": "Kastanien? Die gibt es bei uns zur Ente.", "h": "Hilft auch, aber zweimal am Tag", "x": "Auch Rosskastanie ist gut untersucht. Sie muss aber morgens und abends geschluckt werden, und bei empfindlichem Magen besser zum Essen. Die Abenddosis vergisst er im Trubel."},
   {"n": "Venoruton intens", "s": "Oxerutin, Tabletten", "col": "#16B8A6", "p": 20, "tr": 0, "echo": "Den Namen kann ja keiner aussprechen.", "h": "Möglich, aber nicht die erste Wahl", "x": "Auch dieser Wirkstoff lindert schwere Beine. Für ihn hat er keinen Vorteil. Weinlaub ist einmal am Tag leichter für ihn."},
   {"n": "Aspirin 500 mg", "s": "Acetylsalicylsäure, gegen Schmerzen", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "Das kenne ich! Das macht das Blut schön dünn.", "gefahr": true, "schaden": "Drei Wochen später liegt er mit einem blutenden Magen im Krankenhaus. In der Küche kocht jetzt der Praktikant.", "h": "Bei diesem Magen auf keinen Fall", "x": "Er hatte ein Magengeschwür. Acetylsalicylsäure kann dort eine Blutung auslösen. Und gegen Krampfadern hilft sie nicht."},
   {"n": "Heparin AL Gel 30.000", "s": "Gel mit Heparin, zum Einreiben", "col": "#16B8A6", "p": 15, "tr": -2, "echo": "Riecht nach gar nichts. Schade.", "h": "Kühlt, mehr nicht", "x": "Das Gel kühlt und ist bei blauen Flecken und kleinen Schwellungen in Ordnung. Schwere Beine von innen erreicht es kaum."},
   {"n": "Magnesium Verla N Dragees", "s": "Dragees, Magnesium", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Das nehmen doch die Fußballer.", "h": "Gut gegen Krämpfe, nicht gegen Krampfadern", "x": "Der Name täuscht. Krampfadern sind erweiterte Venen und haben mit Muskelkrämpfen nichts zu tun. Krämpfe hat er nicht."}]}},

 {mech:"rezeptcheck",data:{kicker:"Szene 5 · Eine Woche später, Dienstag, 16.03., 8:05 Uhr. Er hat zwei Kaffee dabei.",
  title:"Stimmt alles auf dem Rezept?",
  intro:HV46_IMG.f,
  weiter:"Weiter",
  hello:{"k": "Ist etwas falsch?", "i": "Ich prüfe jedes Rezept, bevor ich bestelle."},
  miss:"Da steht es nicht. Such weiter.",
  hilf:"Schau auf das Feld, das leuchtet.",
  okH:"Das Rezept ist vollständig",
  felder:[
   {"id": "hilfsmittel", "name": "Ziffer 7", "say": "Ist es ein Rezept für ein Hilfsmittel? Tippe auf die Ziffer, die das zeigt.", "ok": {"i": "Die 7 ist markiert. Sie steht für Hilfsmittel, und Kompressionsstrümpfe gehören dazu."}},
   {"id": "datum", "name": "Datum", "say": "Heute ist der 16.03. Ist das Rezept noch gültig? Tippe auf das Datum.", "ok": {"i": "Ausgestellt am 12.03. Ein Hilfsmittelrezept gilt 28 Tage. Es passt."}},
   {"id": "rx3", "name": "Diagnose", "say": "Warum braucht er die Strümpfe? Tippe auf die Diagnose.", "ok": {"i": "Varikose heißt Krampfadern, hier an beiden Beinen. Das passt zu Kompressionsstrümpfen. Fehlt die Diagnose, darf ich sie nicht selbst ergänzen."}},
   {"id": "rx1", "name": "Anzahl und Länge", "say": "Wie viele Strümpfe, und wie lang? Tippe auf die Zeile.", "ok": {"i": "Zwei Paar, eins zum Tragen und eins zum Waschen. A–G heißt: vom Fuß bis zum Oberschenkel."}},
   {"id": "stempel", "name": "Arzt", "say": "Hat der Arzt gestempelt und unterschrieben? Tippe darauf.", "ok": {"i": "Stempel und Unterschrift sind da."}},
   {"id": "rx2", "name": "Klasse", "say": "Eine Zeile ist nicht fertig. Welche?", "ok": {"i": "Die Zahl fehlt! Niemand weiß, wie stark der Strumpf drücken soll. Ich darf sie nicht selbst eintragen. Die Praxis ist nebenan: Der Arzt ergänzt die Klasse 2 und unterschreibt noch einmal, mit Datum."}}],
  set:PCG46_SET,
  rx2neu:PCG46_RX2,
  checks:["gebuehr_pflicht"],
  sieben:"hilfsmittel",
  expl:"<ul class=\"fz-li\"><li>Die Ziffer 7 ist markiert, und nur Hilfsmittel stehen auf dem Rezept.</li><li>Diagnose, Anzahl, Länge und Kompressionsklasse müssen darauf stehen.</li><li>Es gilt 28 Tage ab dem Ausstellungsdatum.</li><li>Fehlt etwas, ergänzt es der Arzt und unterschreibt noch einmal, mit Datum.</li></ul>"}},

 {mech:"messen",data:{kicker:"Szene 6 · Im Beratungsraum, die Tür ist zu",
  title:"Ich messe sein Bein. Wo gehört das Band hin?",
  intro:HV46_IMG.g,
  teile:[
   {"id": "cB", "name": "Fessel", "say": "Schieb das Band an die schmalste Stelle über dem Knöchel.", "hello": {"k": "Kaltes Band!", "i": "Achte auf die Zahl. Hier ist sie am kleinsten."}, "miss": {"i": "Hier ist das Bein noch dicker. Such die kleinste Zahl."}, "ok": {"i": "Die Fessel ist das wichtigste Maß. Hier drückt der Strumpf später am stärksten."}},
   {"id": "cC", "name": "Wade", "say": "Jetzt die Wade. Such die dickste Stelle.", "hello": {"k": "Da steckt der ganze Küchendienst drin."}, "miss": {"i": "Etwas daneben. An der dicksten Stelle ist die Zahl am größten."}, "ok": {"i": "Die dickste Stelle, nicht irgendeine."}},
   {"id": "cG", "name": "Schenkel", "say": "Der Oberschenkel: etwa 5 Zentimeter unter dem Schritt.", "hello": {"i": "Er steht dabei, beide Füße fest am Boden. Hier endet später das Haftband."}, "miss": {"i": "Nicht ganz. Miss etwa 5 Zentimeter unter dem Schritt."}, "ok": {"i": "Hier sitzt später das Haftband. Ist es zu weit, rutscht der ganze Strumpf."}},
   {"id": "lG", "name": "Länge", "say": "Zum Schluss die Länge. Zieh das Band vom Boden hoch bis zu dieser Stelle.", "hello": {"k": "Ich dachte, ich bin gewachsen."}, "miss": {"i": "Das Band muss vom Boden bis zur Stelle am Oberschenkel reichen."}, "ok": {"i": "Vier Zahlen. Das andere Bein messe ich genauso, dann geht das Maßblatt an BELSANA."}}],
  zug:{"i": "Nun zieh am Knopf, bis das Band glatt anliegt."},
  locker:{"i": "Noch zu locker. Zieh ein wenig mehr."},
  eng:{"k": "Au! Ich bin kein Rollbraten!", "i": "Das Band darf nicht einschneiden."},
  blatt:"Maßblatt",
  cm:"cm",
  zeig:"Zeig mir die Bewegung",
  okH:"Das Maßblatt ist voll",
  expl:"<ul class=\"fz-li\"><li>Morgens messen, bevor die Beine anschwellen.</li><li>Fessel: schmalste Stelle. Wade: dickste Stelle. Oberschenkel: etwa 5 Zentimeter unter dem Schritt.</li><li>Das Band liegt glatt auf der Haut. Es ist nicht locker und schneidet nicht ein.</li><li>Immer beide Beine messen. Ein Bein ist oft dicker als das andere.</li><li>BELSANA fragt noch nach weiteren Maßen, zum Beispiel cD unter dem Knie und cF in der Mitte des Oberschenkels. Es gilt immer das Maßblatt des Herstellers.</li></ul>",
  geo:PCG46_GEO,
  bilder:PCG46_BILDER}},

 {mech:"anlegen",data:{kicker:"Szene 7 · Dienstag, 23.03. Das Päckchen von BELSANA ist da.",
  title:"Ich zeige ihm, wie er den Strumpf anzieht.",
  intro:HV46_IMG.h,
  p:30,
  teile:[
   {"id": "schutz", "name": "Handschuhe", "say": "Der Strumpf von BELSANA ist da. Was braucht er zum Anziehen?", "hello": {"k": "Der ist ja winzig. Der ist für meine Katze."}, "ok": {"i": "Mit Gummihandschuhen greift er besser, und die Fingernägel machen keine Löcher."}},
   {"id": "ferse", "name": "Ferse", "say": "Dreh den Strumpf bis zur Ferse auf links. Zieh das Haftband nach unten.", "say2": "Und jetzt über den Fuß damit, bis die Ferse passt.", "hello": {"i": "Die Haut ist trocken und nicht eingecremt."}, "zw": {"i": "Genau so. Der Fuß schlüpft jetzt leicht hinein."}, "ok": {"i": "Die Ferse sitzt. Sitzt sie schief, sitzt alles schief."}},
   {"id": "hoch", "name": "Schieben", "say": "Schieb den Strumpf in kleinen Stücken nach oben.", "hello": {"k": "Kann ich nicht einfach oben ziehen?", "i": "Lieber nicht. Immer nur eine Handbreit."}, "miss": {"i": "Zu viel auf einmal! So gibt es Falten, und das Haftband leidet. Kleine Stücke."}, "ok": {"i": "Oben angekommen. Unter dem Po bleiben zwei Finger Platz."}},
   {"id": "glatt", "name": "Falten", "say": "Da sind noch Falten. Streich sie von unten nach oben glatt.", "hello": {"i": "Eine Falte drückt den ganzen Tag. Sie muss weg."}, "ok": {"k": "Als ob jemand meine Beine festhält. Angenehm!"}}],
  dinge:{"creme": {"n": "Hautcreme", "x": {"i": "Creme kommt abends. Morgens rutscht der Strumpf davon, und das Haftband geht kaputt."}}, "hand": {"n": "Gummihandschuhe", "x": ""}, "schere": {"n": "Schere", "x": {"k": "Wollen Sie ihn kürzen?", "i": "Nie abschneiden, sonst wirkt er nicht mehr."}}},
  zeig:"Zeig mir die Bewegung",
  okH:"Der Strumpf sitzt",
  expl:"<ul class=\"fz-li\"><li>Gleich nach dem Aufstehen anziehen, auf trockener Haut ohne Creme.</li><li>Gummihandschuhe tragen und Ringe ablegen.</li><li>Bis zur Ferse auf links drehen, dann Stück für Stück hochschieben. Nie am Haftband ziehen.</li><li>Jeden Tag tragen und waschen. Nach etwa sechs Monaten braucht er neue.</li></ul>",
  geo:PCG46_GEO,
  bilder:PCG46_BILDER}},

 {mech:"gespraech",data:{kicker:"Szene 8 · Er steht vor dem Spiegel",
  merk:{"k": "Was ich weiß", "z": [["Strümpfe", "zwei Paar, nach seinen Maßen"], ["Vater", "Schmerzen in den Waden nach hundert Metern", 1], ["Vater", "raucht seit fünfzig Jahren", 1]]},
  title:"Was antworte ich ihm?",
  hint:"„Wie neue Beine! Das zweite Paar bekommt mein Vater. Der muss alle hundert Meter stehen bleiben, so weh tun ihm die Waden. Aber rauchen, das geht!“",
  visual:{seq:[{img:HV46_IMG.i, ms:1800},{img:HV46_IMG.j, ms:1800}]},
  nachImg:HV46_IMG.leine,
  wer:"Kunde",
  options:[
   {t:"„Bitte nicht. Das könnten die Arterien sein, da schadet der Strumpf. Er soll zum Arzt.“",p:35,tr:8,ok:true,img:HV46_IMG.upset,a:"Er setzt sich. „Und ich dachte, er ist einfach nur faul.“",h:"Venen und Arterien nicht verwechselt",x:"Schwere Beine von den Venen werden beim Gehen besser. Beim Vater ist es umgekehrt. Vielleicht kommt zu wenig Blut im Bein an, und Druck von außen macht es schlimmer. Das prüft der Arzt. Das zweite Paar ist für ihn selbst, zum Wechseln und Waschen."},
   {t:"„Die passen nur Ihnen. Ihr Vater soll morgens kommen, dann messe ich auch seine Beine.“",p:15,tr:-2,img:HV46_IMG.talk,a:"„Morgens? Der steht um fünf auf. Kein Problem.“",h:"Halb richtig, das Wichtigste fehlt",x:"Stimmt, fremde Strümpfe passen nicht. Aber für den Vater können auch passende Strümpfe gefährlich sein. Erst muss ein Arzt die Arterien prüfen."},
   {t:"„Eine schöne Idee! Bei Schmerzen in den Waden tun die Strümpfe auch Ihrem Vater gut.“",p:0,tr:-30,img:HV46_IMG.happy,a:"„Dann hat er endlich keine Ausrede mehr.“",h:"Druck auf ein Bein mit zu wenig Blut",x:"Wenn die Arterien eng sind, drückt der Strumpf das letzte Blut weg. Schmerz nach kurzer Strecke und fünfzig Jahre Rauchen sind Warnzeichen.",gefahr:true,schaden:"Am nächsten Morgen sind die Zehen des Vaters kalt und dunkel. Im Krankenhaus kämpfen die Ärzte um seinen Fuß."},
   {t:"„Geben Sie ihm lieber Magnesium. Schmerzen in den Waden sind im Alter meist nur Krämpfe.“",p:5,tr:-4,img:HV46_IMG.neutral,a:"„Magnesium. Und das hilft beim Rauchen?“",h:"Das Muster übersehen",x:"Krämpfe kommen oft nachts und in Ruhe. Seine Schmerzen kommen beim Gehen und verschwinden beim Stehenbleiben. Das muss ein Arzt sehen."}]}},

 {mech:"quittung",data:{kicker:"Szene 9 · Er hat es eilig, die Küche wartet",
  title:"Er nimmt die Strümpfe mit. Was fehlt noch?",
  p:15,
  teile:[
   {"id": "wenden", "name": "Umdrehen", "say": "Beide Paare liegen bereit. Dreh das Rezept um.", "hello": {"k": "Jetzt kommt das Kleingedruckte."}, "ok": {"i": "Hier hinten bestätigt er, dass er die Strümpfe bekommen hat."}},
   {"id": "datum", "name": "Datum", "say": "Welches Datum gehört hierher?", "hello": {"i": "Drei Tage hatten mit diesem Rezept zu tun."}, "ok": {"i": "Heute, am Tag der Abgabe. Im Voraus unterschreiben gilt nicht."}},
   {"id": "stift", "name": "Unterschrift", "say": "Gib ihm den Stift. Zieh ihn auf die Linie.", "hello": {"i": "Er hat die Strümpfe anprobiert, sie passen, und sie gehören ihm."}, "ok": {"k": "Sonst unterschreibe ich nur für Kartoffeln."}}],
  tage:[["12.03.", "Da hat der Arzt das Rezept ausgestellt. Die Strümpfe gab es noch nicht."], ["16.03.", "Da habe ich gemessen. Bekommen hat er sie an diesem Tag nicht."], ["23.03.", ""]],
  okH:"Erhalten und unterschrieben",
  set:PCG46_SET,
  rx2neu:PCG46_RX2,
  checks:["gebuehr_pflicht"],
  sieben:"hilfsmittel",
  rueck:PCG46_RUECK,
  expl:"<ul class=\"fz-li\"><li>Der Kunde bestätigt den Empfang hinten auf dem Rezept, mit Datum und Unterschrift.</li><li>Er unterschreibt erst, wenn er die Strümpfe bekommt, nie im Voraus.</li><li>Ohne diese Unterschrift bezahlt die Kasse nicht.</li></ul>"}},

 {mech:"comic",data:{kicker:"Szene 10 · Sechs Wochen später",
  title:"Zwölf Stunden, zwei leichte Beine",
  cta:"Fertig →",
  bubbles:[
   {"who": "Ich", "txt": "Ein Restaurant, 22 Uhr. Herr Ziegler steht am Herd und tanzt fast. Unter der Kochhose sieht man den Rand der Strümpfe."},
   {"who": "Ich", "txt": "Heute in der Apotheke. Herr Ziegler: „Zwölf Stunden, und meine Beine merken es nicht. Ich merke es im Rücken.“"},
   {"who": "Kunde", "txt": "Mein Vater war beim Arzt. Es sind wirklich die Arterien. Jetzt wird er behandelt, und er raucht nicht mehr."},
   {"who": "Ich", "txt": "Er überlegt. „Fast nicht mehr.“"},
   {"who": "Ich", "txt": "In einem halben Jahr braucht er neue Strümpfe. Er kommt um acht, sagt er. Mit Kaffee, und mit der Katze."}],
  visual:{seq:[{img:HV46_IMG.k, ms:5152},{img:HV46_IMG.l, ms:1800}]}}}
  ],

/* ============================== ENGLISH ============================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · Tuesday, 6:40 pm",
  title:"The cook with the heavy legs",
  cta:"Next →",
  bubbles:[
   {"who": "Me", "txt": "A pharmacy in Düsseldorf. A man in a chef's jacket holds on to the counter. He smells of garlic and has exactly ten minutes off."},
   {"who": "Customer", "txt": "Twelve hours at the stove. In the evening my legs are as heavy as two soup pots."},
   {"who": "Customer", "txt": "My cooks say I need stockings. Give me some. Shoe size 44."}],
  visual:{seq:[{img:HV46_IMG.a, ms:5492},{img:HV46_IMG.c, ms:3360},{img:HV46_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Scene 2 · His phone rings. The kitchen.",
  title:"He is tapping his foot. Choose the three questions that matter.",
  scene:HV46_IMG.b,
  hint:"Questions left: {n}.",
  pick:3,
  goodVal:10,
  okH:"The right questions",
  badH:"Important questions missing",
  questions:[
   {"q": "Is one leg suddenly thicker than the other?", "a": "\"No. Both equally heavy, for years.\"", "val": 20},
   {"q": "Where exactly do you see the varicose veins?", "a": "\"Everywhere. From the calf up to the thigh.\"", "val": 10},
   {"q": "Have you ever had any stomach trouble?", "a": "\"An ulcer, two years ago. Too much coffee.\"", "val": 10},
   {"q": "Which dish do you like cooking the most?", "a": "\"The one somebody else cooks.\"", "val": 0},
   {"q": "How many stars does your restaurant have?", "a": "\"Four. On the internet. Out of five.\"", "val": 0},
   {"q": "Do people really shout that much in kitchens?", "a": "\"WHAT? No. Why?\"", "val": 0}],
  expl:"The first question matters most. If one leg suddenly swells and hurts, it could be a blood clot. Then he needs a doctor at once, not a shelf. With him it is both legs, for years, and the varicose veins reach up to the thigh."}},

 {mech:"gespraech",data:{kicker:"Scene 3 · Mr Ziegler, 55",
  merk:{"k": "What I know", "z": [["Legs", "both equally heavy, for years"], ["Varicose veins", "from the calf to the thigh"], ["Now", "6:40 pm, after twelve hours of standing", 1]]},
  title:"What do I tell him?",
  hint:"He rolls up his trousers. Thick blue veins run along the whole leg. \"Which ones do you have? I will take them right away.\"",
  visual:{seq:[{img:HV46_IMG.d, ms:1800},{img:HV46_IMG.adern, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"Get a prescription from your doctor. Then I measure you in the morning, legs swell by evening.\"",p:35,tr:8,ok:true,img:HV46_IMG.talk,a:"\"In the morning? I am still asleep then. All right. Eight o'clock, but with coffee.\"",h:"First the doctor, then the tape",x:"The doctor looks at the veins and writes down how long and how strong the stocking has to be. In the morning the legs are still slim. Only then are the measurements right."},
   {t:"\"Then I will quickly measure you right now, and I will order your stockings tomorrow morning.\"",p:15,tr:-2,img:HV46_IMG.happy,a:"\"Perfect! I still have four minutes.\"",h:"Right idea, wrong time of day",x:"After twelve hours of standing the legs are swollen. The stocking will be too wide and slip. And no doctor has seen the varicose veins yet."},
   {t:"\"Take this pair from the special offer, one size smaller. The tighter it is, the better it works.\"",p:0,tr:-30,img:HV46_IMG.happy,a:"\"Tight is good. Like my kitchen.\"",h:"Tight does not mean good",x:"A wrong stocking cuts in instead of helping. It can injure nerves and skin and even cause a blood clot. It has to press hardest at the ankle and less and less further up.",gefahr:true,schaden:"By evening the edge cuts deep into his leg. His toes are blue and numb, and the full soup pot slips from his hands."},
   {t:"\"Rinse your legs with cold water every evening and put them up. It will soon be fine again.\"",p:5,tr:-4,img:HV46_IMG.neutral,a:"\"Put them up? Where, on the stove?\"",h:"Pleasant, but not enough",x:"Cold water and putting the legs up feel good and are welcome to stay. But with varicose veins up to the thigh that is not enough."}]}},

 {mech:"shelf",data:{kicker:"Scene 4 · He looks at his watch: three minutes left",
  merk:{"k": "What I know", "z": [["Legs", "heavy, varicose veins"], ["Two years ago", "stomach ulcer", 1], ["He says", "\"Once a day, or I forget it.\""]]},
  title:"What do I give him for the time until then?",
  scene:HV46_IMG.e,
  wer:"Customer",
  boxes:[
   {"n": "Antistax extra Venentabletten", "s": "red vine leaf, tablets", "col": "#16B8A6", "p": 45, "tr": 8, "ok": true, "echo": "Vine leaves? Finally something from the kitchen.", "h": "Once in the morning, that suits him", "x": "A herbal medicine for heavy legs. In the morning before breakfast, he will not forget that. He can go on taking it with the stockings. But it does not replace them."},
   {"n": "Venostasin retard", "s": "horse chestnut, capsules", "col": "#16B8A6", "p": 25, "tr": 2, "echo": "Chestnuts? We serve those with duck.", "h": "Helps too, but twice a day", "x": "Horse chestnut is well studied too. But it has to be taken in the morning and in the evening, and with a sensitive stomach better with food. He will forget the evening dose in the rush."},
   {"n": "Venoruton intens", "s": "oxerutin, tablets", "col": "#16B8A6", "p": 20, "tr": 0, "echo": "Nobody can pronounce that name.", "h": "Possible, but not the first choice", "x": "This substance also eases heavy legs. For him it has no advantage. Vine leaf once a day is easier for him."},
   {"n": "Aspirin 500 mg", "s": "acetylsalicylic acid, for pain", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "I know that one! It makes the blood nice and thin.", "gefahr": true, "schaden": "Three weeks later he is in hospital with a bleeding stomach. The intern is now cooking in his kitchen.", "h": "Not with this stomach, ever", "x": "He had a stomach ulcer. Acetylsalicylic acid can cause bleeding there. And it does nothing for varicose veins."},
   {"n": "Heparin AL Gel 30.000", "s": "gel with heparin, to rub in", "col": "#16B8A6", "p": 15, "tr": -2, "echo": "Smells of nothing at all. Pity.", "h": "It cools, nothing more", "x": "The gel cools and is fine for bruises and small swellings. It hardly reaches heavy legs from the inside."},
   {"n": "Magnesium Verla N Dragees", "s": "coated tablets, magnesium", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Footballers take that.", "h": "Good for cramps, not for varicose veins", "x": "Varicose veins are widened veins and have nothing to do with muscle cramps. He has no cramps."}]}},

 {mech:"rezeptcheck",data:{kicker:"Scene 5 · One week later, Tuesday, 16 March, 8:05 am. He has brought two coffees.",
  title:"Is everything right on the prescription?",
  intro:HV46_IMG.f,
  weiter:"Continue",
  hello:{"k": "Is something wrong?", "i": "I check every prescription before I order."},
  miss:"It is not there. Keep looking.",
  hilf:"Look at the field that is glowing.",
  okH:"The prescription is complete",
  felder:[
   {"id": "hilfsmittel", "name": "Number 7", "say": "Is this a prescription for a medical aid? Tap the number that shows it.", "ok": {"i": "The 7 is marked. It stands for medical aids (Hilfsmittel), and compression stockings are one of them."}},
   {"id": "datum", "name": "Date", "say": "Today is 16 March. Is the prescription still valid? Tap the date.", "ok": {"i": "Issued on 12 March. A prescription for a medical aid is valid for 28 days. Fine."}},
   {"id": "rx3", "name": "Diagnosis", "say": "Why does he need the stockings? Tap the diagnosis.", "ok": {"i": "Varikose means varicose veins, here in both legs. That fits compression stockings. If the diagnosis is missing, I must not add it myself."}},
   {"id": "rx1", "name": "Number and length", "say": "How many stockings, and how long? Tap the line.", "ok": {"i": "Two pairs, one to wear and one to wash. A–G means: from the foot up to the thigh."}},
   {"id": "stempel", "name": "Doctor", "say": "Has the doctor stamped and signed it? Tap there.", "ok": {"i": "Stamp and signature are there."}},
   {"id": "rx2", "name": "Class", "say": "One line is not finished. Which one?", "ok": {"i": "The number is missing! Nobody knows how hard the stocking should press. I must not fill it in myself. The practice is next door: the doctor adds class 2 and signs again, with the date."}}],
  set:PCG46_SET,
  rx2neu:PCG46_RX2,
  checks:["gebuehr_pflicht"],
  sieben:"hilfsmittel",
  expl:"<ul class=\"fz-li\"><li>The number 7 is marked, and there are only medical aids on the prescription.</li><li>Diagnosis, number, length and compression class must be on it.</li><li>It is valid for 28 days from the date of issue.</li><li>If something is missing, the doctor adds it and signs again, with the date.</li></ul>"}},

 {mech:"messen",data:{kicker:"Scene 6 · In the consultation room, the door is closed",
  title:"I measure his leg. Where does the tape go?",
  intro:HV46_IMG.g,
  teile:[
   {"id": "cB", "name": "Ankle", "say": "Slide the tape to the narrowest spot above the ankle bone.", "hello": {"k": "Cold tape!", "i": "Watch the number. Here it is at its smallest."}, "miss": {"i": "The leg is still thicker here. Look for the smallest number."}, "ok": {"i": "The ankle is the most important measurement. This is where the stocking will press hardest."}},
   {"id": "cC", "name": "Calf", "say": "Now the calf. Find the thickest spot.", "hello": {"k": "All my kitchen shifts are in there."}, "miss": {"i": "Slightly off. At the thickest spot the number is at its largest."}, "ok": {"i": "The thickest spot, not just any spot."}},
   {"id": "cG", "name": "Thigh", "say": "The thigh: about 5 centimetres below the crotch.", "hello": {"i": "He stands for this one, both feet flat on the floor. The grip band will end here."}, "miss": {"i": "Not quite. Measure about 5 centimetres below the crotch."}, "ok": {"i": "The grip band will sit here. If it is too wide, the whole stocking slips."}},
   {"id": "lG", "name": "Length", "say": "Finally the length. Pull the tape up from the floor to this spot.", "hello": {"k": "I thought I had grown."}, "miss": {"i": "The tape has to reach from the floor to the spot on the thigh."}, "ok": {"i": "Four numbers. I measure the other leg the same way, then the sheet goes to BELSANA."}}],
  zug:{"i": "Now pull the knob until the tape lies smooth."},
  locker:{"i": "Still too loose. Pull a little more."},
  eng:{"k": "Ouch! I am not a rolled roast!", "i": "The tape must not cut in."},
  blatt:"Measuring sheet",
  cm:"cm",
  zeig:"Show me the movement",
  okH:"The measuring sheet is full",
  expl:"<ul class=\"fz-li\"><li>Measure in the morning, before the legs swell.</li><li>Ankle: narrowest spot. Calf: thickest spot. Thigh: about 5 centimetres below the crotch.</li><li>The tape lies smooth on the skin. It is not loose and does not cut in.</li><li>Always measure both legs. One leg is often thicker than the other.</li><li>BELSANA asks for more measurements, for example cD below the knee and cF in the middle of the thigh. The manufacturer's sheet always decides.</li></ul>",
  geo:PCG46_GEO,
  bilder:PCG46_BILDER}},

 {mech:"anlegen",data:{kicker:"Scene 7 · Tuesday, 23 March. The parcel from BELSANA is here.",
  title:"I show him how to put the stocking on.",
  intro:HV46_IMG.h,
  p:30,
  teile:[
   {"id": "schutz", "name": "Gloves", "say": "The stocking from BELSANA is here. What does he need to put it on?", "hello": {"k": "It is tiny. It would fit my cat."}, "ok": {"i": "With rubber gloves he gets a better grip, and his fingernails make no holes."}},
   {"id": "ferse", "name": "Heel", "say": "Turn the stocking inside out down to the heel. Pull the grip band down.", "say2": "And now over the foot with it, until the heel fits.", "hello": {"i": "The skin is dry and has no cream on it."}, "zw": {"i": "Just like that. Now the foot slips in easily."}, "ok": {"i": "The heel fits. If it sits crooked, everything sits crooked."}},
   {"id": "hoch", "name": "Pushing up", "say": "Push the stocking up in small sections.", "hello": {"k": "Can't I just pull at the top?", "i": "Better not. Only a hand's width at a time."}, "miss": {"i": "Too much at once! That makes creases, and the grip band suffers. Small sections."}, "ok": {"i": "We are at the top. Two fingers of space stay free below his bottom."}},
   {"id": "glatt", "name": "Creases", "say": "There are still creases. Smooth them out from bottom to top.", "hello": {"i": "A crease presses all day long. It has to go."}, "ok": {"k": "As if someone were holding my legs. Nice!"}}],
  dinge:{"creme": {"n": "Skin cream", "x": {"i": "Cream is for the evening. In the morning it makes the stocking slip and ruins the grip band."}}, "hand": {"n": "Rubber gloves", "x": ""}, "schere": {"n": "Scissors", "x": {"k": "Are you going to shorten it?", "i": "Never cut it, or it stops working."}}},
  zeig:"Show me the movement",
  okH:"The stocking fits",
  expl:"<ul class=\"fz-li\"><li>Put them on right after getting up, on dry skin without cream.</li><li>Wear rubber gloves and take off rings.</li><li>Turn them inside out down to the heel, then push them up bit by bit. Never pull on the grip band.</li><li>Wear and wash them every day. After about six months he needs new ones.</li></ul>",
  geo:PCG46_GEO,
  bilder:PCG46_BILDER}},

 {mech:"gespraech",data:{kicker:"Scene 8 · He is standing in front of the mirror",
  merk:{"k": "What I know", "z": [["Stockings", "two pairs, made to his measurements"], ["Father", "calf pain after a hundred metres", 1], ["Father", "has smoked for fifty years", 1]]},
  title:"What do I tell him?",
  hint:"\"Like new legs! My father gets the second pair. He has to stop every hundred metres because his calves hurt so much. But smoking, that works!\"",
  visual:{seq:[{img:HV46_IMG.i, ms:1800},{img:HV46_IMG.j, ms:1800}]},
  nachImg:HV46_IMG.leine,
  wer:"Customer",
  options:[
   {t:"\"Please don't. It could be his arteries, and then stockings do harm. He should see a doctor.\"",p:35,tr:8,ok:true,img:HV46_IMG.upset,a:"He sits down. \"And I thought he was just lazy.\"",h:"Did not mix up veins and arteries",x:"Heavy legs from the veins get better when walking. With his father it is the other way round. Perhaps too little blood reaches the leg, and pressure from outside makes it worse. A doctor checks that. The second pair is for himself, to change and wash."},
   {t:"\"They only fit you. Your father should come in one morning, then I will measure his legs too.\"",p:15,tr:-2,img:HV46_IMG.talk,a:"\"In the morning? He gets up at five. No problem.\"",h:"Half right, the main thing is missing",x:"True, other people's stockings do not fit. But for his father even fitting stockings can be dangerous. A doctor has to check the arteries first."},
   {t:"\"A lovely idea! When the calves hurt, these stockings will certainly do your father good too.\"",p:0,tr:-30,img:HV46_IMG.happy,a:"\"Then he finally has no more excuses.\"",h:"Pressure on a leg with too little blood",x:"If the arteries are narrow, the stocking squeezes out the last of the blood. Pain after a short walk and fifty years of smoking are warning signs.",gefahr:true,schaden:"The next morning his father's toes are cold and dark. In hospital the doctors are fighting for his foot."},
   {t:"\"Give him magnesium instead. At his age, pain in the calves is usually nothing but cramps.\"",p:5,tr:-4,img:HV46_IMG.neutral,a:"\"Magnesium. And that helps with smoking?\"",h:"Missed the pattern",x:"Cramps often come at night and at rest. His pain comes when walking and goes away when he stops. A doctor has to see that."}]}},

 {mech:"quittung",data:{kicker:"Scene 9 · He is in a hurry, the kitchen is waiting",
  title:"He takes the stockings with him. What is still missing?",
  p:15,
  teile:[
   {"id": "wenden", "name": "Turn over", "say": "Both pairs are ready. Turn the prescription over.", "hello": {"k": "Here comes the small print."}, "ok": {"i": "On the back he confirms that he has received the stockings."}},
   {"id": "datum", "name": "Date", "say": "Which date belongs here?", "hello": {"i": "Three days had something to do with this prescription."}, "ok": {"i": "Today, the day he receives them. Signing in advance does not count."}},
   {"id": "stift", "name": "Signature", "say": "Give him the pen. Drag it onto the line.", "hello": {"i": "He has tried the stockings on, they fit, and they are his."}, "ok": {"k": "Usually I only sign for potatoes."}}],
  tage:[["12.03.", "That is when the doctor issued the prescription. There were no stockings yet."], ["16.03.", "That is when I measured him. He did not receive them that day."], ["23.03.", ""]],
  okH:"Received and signed",
  set:PCG46_SET,
  rx2neu:PCG46_RX2,
  checks:["gebuehr_pflicht"],
  sieben:"hilfsmittel",
  rueck:PCG46_RUECK,
  expl:"<ul class=\"fz-li\"><li>The customer confirms receipt on the back of the prescription, with date and signature.</li><li>He only signs when he receives the stockings, never in advance.</li><li>Without this signature the insurance does not pay.</li></ul>"}},

 {mech:"comic",data:{kicker:"Scene 10 · Six weeks later",
  title:"Twelve hours, two light legs",
  cta:"Done →",
  bubbles:[
   {"who": "Me", "txt": "A restaurant, 10 pm. Mr Ziegler stands at the stove and is almost dancing. The edge of the stockings shows under his chef's trousers."},
   {"who": "Me", "txt": "Today in the pharmacy. Mr Ziegler: \"Twelve hours, and my legs don't notice. My back does.\""},
   {"who": "Customer", "txt": "My father went to the doctor. It really is the arteries. He is being treated now, and he no longer smokes."},
   {"who": "Me", "txt": "He thinks for a moment. \"Hardly ever.\""},
   {"who": "Me", "txt": "In half a year he needs new stockings. He is coming at eight, he says. With coffee, and with the cat."}],
  visual:{seq:[{img:HV46_IMG.k, ms:5662},{img:HV46_IMG.l, ms:1800}]}}}
  ],

/* ============================== العربية ============================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · الثلاثاء، الساعة 18:40",
  title:"الطبّاخ ذو الساقين الثقيلتين",
  cta:"التالي ←",
  bubbles:[
   {"who": "أنا", "txt": "صيدلية في <bdi lang=\"de\" dir=\"ltr\">Düsseldorf</bdi>. رجل بسترة طبّاخ يستند إلى الطاولة. تفوح منه رائحة الثوم، وعنده استراحة عشر دقائق فقط."},
   {"who": "الزبون", "txt": "اثنتا عشرة ساعة أمام الموقد. في المساء تصير ساقاي ثقيلتين كقِدرَي حساء."},
   {"who": "الزبون", "txt": "يقول الطبّاخون عندي إنني أحتاج إلى جوارب. أعطني زوجاً. مقاس حذائي 44."}],
  visual:{seq:[{img:HV46_IMG.a, ms:4778},{img:HV46_IMG.c, ms:3054},{img:HV46_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"المشهد 2 · هاتفه يرنّ. إنه المطبخ.",
  title:"ينقر بقدمه على الأرض. اختر الأسئلة الثلاثة المهمة.",
  scene:HV46_IMG.b,
  hint:"الأسئلة المتبقية: {n}.",
  pick:3,
  goodVal:10,
  okH:"الأسئلة الصحيحة",
  badH:"تنقص أسئلة مهمة",
  questions:[
   {"q": "هل تورّمت ساق واحدة فجأة؟", "a": "«لا. الاثنتان ثقيلتان، منذ سنوات.»", "val": 20},
   {"q": "أين ترى الدوالي بالضبط؟", "a": "«في كل مكان. من بطّة الساق إلى أعلى الفخذ.»", "val": 10},
   {"q": "هل عانيت من معدتك سابقاً؟", "a": "«قرحة، قبل سنتين. قهوة كثيرة.»", "val": 10},
   {"q": "أي طبق تحب أن تطبخه؟", "a": "«الذي يطبخه غيري.»", "val": 0},
   {"q": "وكم نجمة لمطعمك أنت؟", "a": "«أربع. على الإنترنت. من خمس.»", "val": 0},
   {"q": "هل يصرخون في المطبخ؟", "a": "«ماذا؟! لا. لماذا؟»", "val": 0}],
  expl:"السؤال الأول هو الأهم. إن تورّمت ساق واحدة فجأة وآلمت، فقد يكون السبب جلطة (<bdi lang=\"de\" dir=\"ltr\">Thrombose</bdi>). عندها مكانه عند الطبيب فوراً، لا أمام الرف. أما هو فساقاه الاثنتان ثقيلتان منذ سنوات، والدوالي تصل إلى الفخذ."}},

 {mech:"gespraech",data:{kicker:"المشهد 3 · السيد <bdi lang=\"de\" dir=\"ltr\">Ziegler</bdi>، 55 عاماً",
  merk:{"k": "ما أعرفه", "z": [["الساقان", "ثقيلتان بالقدر نفسه، منذ سنوات"], ["الدوالي", "من بطّة الساق إلى الفخذ"], ["الآن", "الساعة 18:40، بعد اثنتي عشرة ساعة وقوفاً", 1]]},
  title:"بماذا أجيبه؟",
  hint:"يرفع سرواله. عروق زرقاء سميكة تمتد على الساق كلها. «ماذا عندكم منها؟ آخذها معي الآن.»",
  visual:{seq:[{img:HV46_IMG.d, ms:1800},{img:HV46_IMG.adern, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«أحضر وصفة من طبيبك. ثم أقيس صباحاً، ففي المساء تتورّم الساقان.»",p:35,tr:8,ok:true,img:HV46_IMG.talk,a:"«صباحاً؟ أكون نائماً. حسناً. الساعة الثامنة، لكن مع قهوة.»",h:"الطبيب أولاً، ثم شريط القياس",x:"يفحص الطبيب الأوردة ويكتب طول الجورب وقوة ضغطه. في الصباح تكون الساقان نحيفتين. عندها فقط يصحّ القياس."},
   {t:"«إذن أقيس ساقيك الآن بسرعة، وأطلب لك الجوارب غداً في الصباح الباكر.»",p:15,tr:-2,img:HV46_IMG.happy,a:"«ممتاز! بقيت عندي أربع دقائق.»",h:"الفكرة صحيحة، والوقت خاطئ",x:"بعد اثنتي عشرة ساعة وقوفاً تكون الساقان متورّمتين. فيأتي الجورب واسعاً وينزلق. كما أن الدوالي لم يرها طبيب بعد."},
   {t:"«خذ هذا الزوج من العرض، بمقاس أصغر. كلما كان أضيق كانت فائدته أكبر.»",p:0,tr:-30,img:HV46_IMG.happy,a:"«الضيّق جيد. مثل مطبخي.»",h:"الضيّق لا يعني الجيد",x:"الجورب الخطأ يحزّ الساق بدل أن يفيدها. قد يؤذي الأعصاب والجلد، وقد يسبب جلطة. يجب أن يكون ضغطه أقوى عند الكاحل، ثم يخفّ كلما صعدنا.",gefahr:true,schaden:"في المساء تحزّ الحافة ساقه بعمق. أصابع قدمه زرقاء وبلا إحساس، ويسقط قِدر الحساء الممتلئ من يديه."},
   {t:"«اغسل ساقيك بماء بارد كل مساء وارفعهما قليلاً. وسيتحسن الأمر وحده.»",p:5,tr:-4,img:HV46_IMG.neutral,a:"«أرفعهما؟ أين، على الموقد؟»",h:"مريح، لكنه لا يكفي",x:"الماء البارد ورفع الساقين أمران مفيدان، فليستمر بهما. لكنهما لا يكفيان حين تصل الدوالي إلى الفخذ."}]}},

 {mech:"shelf",data:{kicker:"المشهد 4 · ينظر إلى ساعته: بقيت ثلاث دقائق",
  merk:{"k": "ما أعرفه", "z": [["الساقان", "ثقيلتان، مع دوالٍ"], ["قبل سنتين", "قرحة في المعدة", 1], ["يقول", "«مرة واحدة في اليوم، وإلا نسيته.»"]]},
  title:"ماذا أعطيه حتى ذلك الوقت؟",
  scene:HV46_IMG.e,
  wer:"الزبون",
  boxes:[
   {"n": "Antistax extra Venentabletten", "s": "أوراق العنب الأحمر، أقراص", "col": "#16B8A6", "p": 45, "tr": 8, "ok": true, "echo": "ورق عنب؟ أخيراً شيء من المطبخ.", "h": "مرة واحدة صباحاً، تناسبه", "x": "دواء نباتي للساقين الثقيلتين. يأخذه صباحاً قبل الفطور، فلا ينساه. ويستطيع أن يستمر عليه مع الجوارب. لكنه لا يحل محلها."},
   {"n": "Venostasin retard", "s": "كستناء الحصان، كبسولات", "col": "#16B8A6", "p": 25, "tr": 2, "echo": "كستناء؟ نقدّمها مع البط.", "h": "يفيد أيضاً، لكن مرتين في اليوم", "x": "كستناء الحصان مدروسة جيداً أيضاً. لكنها تؤخذ صباحاً ومساءً، ومع الطعام إن كانت المعدة حساسة. وجرعة المساء سينساها في زحمة العمل."},
   {"n": "Venoruton intens", "s": "أوكسيروتين، أقراص", "col": "#16B8A6", "p": 20, "tr": 0, "echo": "لا أحد يستطيع نطق هذا الاسم.", "h": "ممكن، لكنه ليس الخيار الأول", "x": "هذه المادة أيضاً تخفف ثقل الساقين. لكن لا ميزة لها عنده. ورق العنب مرة في اليوم أسهل عليه."},
   {"n": "Aspirin 500 mg", "s": "حمض أسيتيل الساليسيليك، مسكّن", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "أعرفه! يجعل الدم خفيفاً.", "gefahr": true, "schaden": "بعد ثلاثة أسابيع يرقد في المستشفى بنزيف في المعدة. وفي المطبخ يطبخ المتدرّب الآن.", "h": "مع هذه المعدة، أبداً", "x": "كانت عنده قرحة في المعدة. وهذا المسكّن قد يسبب نزيفاً فيها. كما أنه لا يفيد الدوالي."},
   {"n": "Heparin AL Gel 30.000", "s": "جل بالهيبارين، للدهن", "col": "#16B8A6", "p": 15, "tr": -2, "echo": "بلا أي رائحة. خسارة.", "h": "يبرّد، لا أكثر", "x": "الجل يبرّد، ولا بأس به للكدمات والتورّمات الصغيرة. لكنه لا يكاد يصل إلى سبب ثقل الساقين."},
   {"n": "Magnesium Verla N Dragees", "s": "أقراص، مغنيسيوم", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "هذا يأخذه لاعبو كرة القدم.", "h": "جيد للتشنج، لا للدوالي", "x": "الدوالي أوردة متوسعة، ولا علاقة لها بتشنج العضلات. وهو لا يعاني من التشنج."}]}},

 {mech:"rezeptcheck",data:{kicker:"المشهد 5 · بعد أسبوع، الثلاثاء 16.03.، الساعة 8:05. أحضر معه فنجاني قهوة.",
  title:"هل كل شيء في الوصفة سليم؟",
  intro:HV46_IMG.f,
  weiter:"متابعة",
  hello:{"k": "هل هناك خطأ؟", "i": "أفحص كل وصفة قبل أن أطلب."},
  miss:"ليس هنا. تابع البحث.",
  hilf:"انظر إلى الحقل المضيء.",
  okH:"الوصفة مكتملة",
  felder:[
   {"id": "hilfsmittel", "name": "الرقم 7", "say": "هل هذه وصفة لمستلزم طبي (<bdi lang=\"de\" dir=\"ltr\">Hilfsmittel</bdi>)؟ اضغط على الرقم الذي يدل على ذلك.", "ok": {"i": "الرقم 7 محدّد. معناه مستلزم طبي (<bdi lang=\"de\" dir=\"ltr\">Hilfsmittel</bdi>)، والجوارب الضاغطة منها."}},
   {"id": "datum", "name": "التاريخ", "say": "اليوم 16.03. هل ما زالت الوصفة صالحة؟ اضغط على التاريخ.", "ok": {"i": "صدرت في 12.03. وصفة المستلزمات صالحة 28 يوماً. سليم."}},
   {"id": "rx3", "name": "التشخيص", "say": "لماذا يحتاج إلى الجوارب؟ اضغط على التشخيص (<bdi lang=\"de\" dir=\"ltr\">Diagnose</bdi>).", "ok": {"i": "<bdi lang=\"de\" dir=\"ltr\">Varikose</bdi> تعني الدوالي، وهي هنا في الساقين. هذا يناسب الجوارب الضاغطة. وإن غاب التشخيص، فلا يحق لي أن أضيفه بنفسي."}},
   {"id": "rx1", "name": "العدد والطول", "say": "كم جورباً، وما طوله؟ اضغط على السطر.", "ok": {"i": "زوجان، واحد للّبس وواحد للغسيل. و<bdi lang=\"de\" dir=\"ltr\">A–G</bdi> تعني: من القدم إلى الفخذ."}},
   {"id": "stempel", "name": "الطبيب", "say": "هل ختم الطبيب ووقّع؟ اضغط هناك.", "ok": {"i": "الختم والتوقيع موجودان."}},
   {"id": "rx2", "name": "الدرجة", "say": "سطر واحد غير مكتمل. أيّ سطر؟", "ok": {"i": "الرقم ناقص! لا أحد يعرف كم يجب أن يضغط الجورب. ولا يحق لي أن أكتبه بنفسي. العيادة بجوارنا: يضيف الطبيب الدرجة 2 ويوقّع من جديد مع التاريخ."}}],
  set:PCG46_SET,
  rx2neu:PCG46_RX2,
  checks:["gebuehr_pflicht"],
  sieben:"hilfsmittel",
  expl:"<ul class=\"fz-li\"><li>الرقم 7 محدّد، ولا يوجد على الوصفة إلا مستلزمات طبية (<bdi lang=\"de\" dir=\"ltr\">Hilfsmittel</bdi>).</li><li>يجب أن يُكتب عليها التشخيص والعدد والطول ودرجة الضغط (<bdi lang=\"de\" dir=\"ltr\">Kompressionsklasse</bdi>).</li><li>صالحة 28 يوماً من تاريخ إصدارها.</li><li>إن نقص شيء، يضيفه الطبيب ويوقّع من جديد مع التاريخ.</li></ul>"}},

 {mech:"messen",data:{kicker:"المشهد 6 · في غرفة الاستشارة، والباب مغلق",
  title:"أقيس ساقه. أين يوضع الشريط؟",
  intro:HV46_IMG.g,
  teile:[
   {"id": "cB", "name": "الكاحل", "say": "حرّك الشريط إلى أنحف مكان فوق عظم الكاحل.", "hello": {"k": "الشريط بارد!", "i": "راقب الرقم، فهو هنا الأصغر."}, "miss": {"i": "الساق هنا ما زالت أسمك. ابحث عن أصغر رقم."}, "ok": {"i": "الكاحل أهم قياس. هنا سيضغط الجورب أكثر من أي مكان آخر."}},
   {"id": "cC", "name": "بطّة الساق", "say": "والآن بطّة الساق. ابحث عن أسمك مكان.", "hello": {"k": "هنا اجتمع كل عمل المطبخ."}, "miss": {"i": "قريب، لكن ليس هنا. الرقم أكبر ما يكون في أسمك مكان."}, "ok": {"i": "أسمك مكان، لا أي مكان."}},
   {"id": "cG", "name": "الفخذ", "say": "الفخذ: نحو 5 سنتيمترات تحت أعلى الساق من الداخل.", "hello": {"i": "يقف الآن، وقدماه ثابتتان على الأرض. هنا سينتهي الشريط اللاصق."}, "miss": {"i": "ليس تماماً. قِس نحو 5 سنتيمترات تحت أعلى الساق."}, "ok": {"i": "هنا سيجلس الشريط اللاصق (<bdi lang=\"de\" dir=\"ltr\">Haftband</bdi>). إن كان واسعاً، ينزلق الجورب كله."}},
   {"id": "lG", "name": "الطول", "say": "وأخيراً الطول. اسحب الشريط من الأرض إلى هذا المكان.", "hello": {"k": "ظننت أنني ازددت طولاً."}, "miss": {"i": "يجب أن يصل الشريط من الأرض إلى المكان المحدد على الفخذ."}, "ok": {"i": "أربعة أرقام. أقيس الساق الأخرى بالطريقة نفسها، ثم أرسل الورقة إلى <bdi lang=\"de\" dir=\"ltr\">BELSANA</bdi>."}}],
  zug:{"i": "الآن اسحب المقبض حتى يستوي الشريط على الجلد."},
  locker:{"i": "ما زال مرتخياً. اسحب قليلاً بعد."},
  eng:{"k": "آخ! لست لفّة لحم!", "i": "يجب ألا يحزّ الشريط الجلد."},
  blatt:"ورقة القياس",
  cm:"سم",
  zeig:"أرني الحركة",
  okH:"اكتملت ورقة القياس",
  expl:"<ul class=\"fz-li\"><li>القياس صباحاً، قبل أن تتورّم الساقان.</li><li>الكاحل: أنحف مكان. بطّة الساق: أسمك مكان. الفخذ: نحو 5 سنتيمترات تحت أعلى الساق.</li><li>الشريط مستوٍ على الجلد، لا مرتخٍ ولا يحزّه.</li><li>تُقاس الساقان دائماً، فكثيراً ما تكون إحداهما أسمك.</li><li>تطلب <bdi lang=\"de\" dir=\"ltr\">BELSANA</bdi> قياسات أخرى أيضاً، مثل <bdi lang=\"de\" dir=\"ltr\">cD</bdi> تحت الركبة و<bdi lang=\"de\" dir=\"ltr\">cF</bdi> في منتصف الفخذ. ورقة قياس الشركة هي الحكم دائماً.</li></ul>",
  geo:PCG46_GEO,
  bilder:PCG46_BILDER}},

 {mech:"anlegen",data:{kicker:"المشهد 7 · الثلاثاء 23.03. وصل الطرد من <bdi lang=\"de\" dir=\"ltr\">BELSANA</bdi>.",
  title:"أُريه كيف يلبس الجورب.",
  intro:HV46_IMG.h,
  p:30,
  teile:[
   {"id": "schutz", "name": "القفازات", "say": "وصل الجورب من <bdi lang=\"de\" dir=\"ltr\">BELSANA</bdi>. ماذا يحتاج كي يلبسه؟", "hello": {"k": "إنه صغير جداً. هذا لقطّتي."}, "ok": {"i": "بالقفازات المطاطية يمسكه أفضل، ولا تثقبه الأظافر."}},
   {"id": "ferse", "name": "الكعب", "say": "اقلب الجورب حتى الكعب. اسحب الشريط اللاصق إلى الأسفل.", "say2": "والآن فوق القدم، حتى يستقر الكعب في مكانه.", "hello": {"i": "الجلد جاف وبلا كريم."}, "zw": {"i": "هكذا تماماً. الآن تدخل القدم بسهولة."}, "ok": {"i": "الكعب في مكانه. إن كان مائلاً، مال كل شيء."}},
   {"id": "hoch", "name": "الرفع", "say": "ادفع الجورب إلى الأعلى على مراحل صغيرة.", "hello": {"k": "ألا يمكنني أن أسحبه من الأعلى؟", "i": "الأفضل لا. مسافة كفّ في كل مرة."}, "miss": {"i": "هذا كثير دفعة واحدة! تظهر ثنيات ويتلف الشريط اللاصق. مراحل صغيرة."}, "ok": {"i": "وصلنا إلى الأعلى. تبقى مسافة إصبعين تحت المؤخرة."}},
   {"id": "glatt", "name": "الثنيات", "say": "بقيت ثنيات. ملّسها من الأسفل إلى الأعلى.", "hello": {"i": "الثنية تضغط طوال اليوم. يجب أن تزول."}, "ok": {"k": "كأن أحداً يسند ساقيّ. شعور مريح!"}}],
  dinge:{"creme": {"n": "كريم للجلد", "x": {"i": "الكريم للمساء. في الصباح يجعل الجورب ينزلق ويُتلف الشريط اللاصق."}}, "hand": {"n": "قفازات مطاطية", "x": ""}, "schere": {"n": "مقص", "x": {"k": "هل ستقصّره؟", "i": "لا تقصّه أبداً، وإلا فقد مفعوله."}}},
  zeig:"أرني الحركة",
  okH:"الجورب في مكانه",
  expl:"<ul class=\"fz-li\"><li>يُلبس فور النهوض، على جلد جاف بلا كريم.</li><li>مع قفازات مطاطية وبلا خواتم.</li><li>يُقلب حتى الكعب، ثم يُدفع إلى الأعلى على مراحل. ولا يُسحب أبداً من الشريط اللاصق.</li><li>يُلبس ويُغسل كل يوم. وبعد نحو ستة أشهر يحتاج إلى جورب جديد.</li></ul>",
  geo:PCG46_GEO,
  bilder:PCG46_BILDER}},

 {mech:"gespraech",data:{kicker:"المشهد 8 · يقف أمام المرآة",
  merk:{"k": "ما أعرفه", "z": [["الجوارب", "زوجان، حسب قياسه هو"], ["الأب", "ألم في بطّة الساق بعد مئة متر", 1], ["الأب", "يدخّن منذ خمسين سنة", 1]]},
  title:"بماذا أجيبه؟",
  hint:"«كأنهما ساقان جديدتان! الزوج الثاني لأبي. يتوقف كل مئة متر من ألم ساقيه. أما التدخين فيقدر عليه!»",
  visual:{seq:[{img:HV46_IMG.i, ms:1800},{img:HV46_IMG.j, ms:1800}]},
  nachImg:HV46_IMG.leine,
  wer:"الزبون",
  options:[
   {t:"«لا تفعل. قد تكون الشرايين السبب، فيضرّه الجورب. ليذهب إلى الطبيب.»",p:35,tr:8,ok:true,img:HV46_IMG.upset,a:"يجلس. «وأنا ظننته كسولاً فقط.»",h:"لم تخلط بين الأوردة والشرايين",x:"الساق الثقيلة بسبب الأوردة تتحسن مع المشي. وعند أبيه العكس. ربما لا يصل دم كافٍ إلى الساق، والضغط من الخارج يزيد الأمر سوءاً. الطبيب هو من يفحص ذلك. أما الزوج الثاني فله هو، للتبديل والغسيل."},
   {t:"«هذه تناسبك أنت وحدك. ليأتِ أبوك صباحاً، فأقيس ساقيه هو أيضاً.»",p:15,tr:-2,img:HV46_IMG.talk,a:"«صباحاً؟ هو يستيقظ في الخامسة. لا مشكلة.»",h:"نصف صحيح، وينقصه الأهم",x:"صحيح، جوارب غيره لا تناسبه. لكن حتى الجورب المناسب قد يكون خطراً على أبيه. يجب أن يفحص طبيب الشرايين أولاً."},
   {t:"«فكرة جميلة! حين تؤلم بطّة الساق، تفيد هذه الجوارب أباك أيضاً.»",p:0,tr:-30,img:HV46_IMG.happy,a:"«إذن لا عذر له بعد اليوم.»",h:"ضغط على ساق لا يصلها دم كافٍ",x:"إن كانت الشرايين ضيقة، فالجورب يمنع عنها ما بقي من الدم. الألم بعد مسافة قصيرة والتدخين خمسين سنة علامتا إنذار.",gefahr:true,schaden:"في الصباح التالي تصير أصابع قدم الأب باردة وداكنة. وفي المستشفى يكافح الأطباء لإنقاذ قدمه."},
   {t:"«أعطه المغنيسيوم بدلاً منها. ألم الساق في هذا العمر تشنج في الغالب.»",p:5,tr:-4,img:HV46_IMG.neutral,a:"«مغنيسيوم. وهل يفيد في التدخين؟»",h:"فاتك النمط",x:"التشنج يأتي كثيراً في الليل وعند الراحة. أما ألمه فيأتي مع المشي ويزول حين يتوقف. هذا يجب أن يراه طبيب."}]}},

 {mech:"quittung",data:{kicker:"المشهد 9 · هو مستعجل، فالمطبخ ينتظر",
  title:"يأخذ الجوارب معه. ماذا بقي؟",
  p:15,
  teile:[
   {"id": "wenden", "name": "القلب", "say": "الزوجان جاهزان. اقلب الوصفة.", "hello": {"k": "الآن تأتي الحروف الصغيرة."}, "ok": {"i": "هنا من الخلف يؤكد أنه استلم الجوارب."}},
   {"id": "datum", "name": "التاريخ", "say": "أي تاريخ يُكتب هنا؟", "hello": {"i": "ثلاثة أيام لها علاقة بهذه الوصفة."}, "ok": {"i": "اليوم، يوم الاستلام. التوقيع مسبقاً لا يصح."}},
   {"id": "stift", "name": "التوقيع", "say": "أعطه القلم. اسحبه إلى السطر.", "hello": {"i": "جرّب الجوارب، وهي تناسبه، وصارت له."}, "ok": {"k": "عادةً لا أوقّع إلا على البطاطا."}}],
  tage:[["12.03.", "في هذا اليوم كتب الطبيب الوصفة. لم تكن هناك جوارب بعد."], ["16.03.", "في هذا اليوم قستُ ساقيه. لم يستلمها فيه."], ["23.03.", ""]],
  okH:"استلم ووقّع",
  set:PCG46_SET,
  rx2neu:PCG46_RX2,
  checks:["gebuehr_pflicht"],
  sieben:"hilfsmittel",
  rueck:PCG46_RUECK,
  expl:"<ul class=\"fz-li\"><li>يؤكد الزبون الاستلام على ظهر الوصفة، مع التاريخ والتوقيع.</li><li>لا يوقّع إلا حين يستلم الجوارب، ولا يوقّع مسبقاً أبداً.</li><li>بلا هذا التوقيع لا يدفع التأمين.</li></ul>"}},

 {mech:"comic",data:{kicker:"المشهد 10 · بعد ستة أسابيع",
  title:"اثنتا عشرة ساعة وساقان خفيفتان",
  cta:"انتهى ←",
  bubbles:[
   {"who": "أنا", "txt": "مطعم، الساعة العاشرة مساءً. السيد <bdi lang=\"de\" dir=\"ltr\">Ziegler</bdi> أمام الموقد يكاد يرقص. وتظهر حافة الجورب من تحت سروال الطبخ."},
   {"who": "أنا", "txt": "اليوم في الصيدلية. السيد <bdi lang=\"de\" dir=\"ltr\">Ziegler</bdi>: «اثنتا عشرة ساعة، وساقاي لا تشعران بها. ظهري هو الذي يشعر.»"},
   {"who": "الزبون", "txt": "ذهب أبي إلى الطبيب. إنها الشرايين فعلاً. هو يتعالج الآن، ولم يعد يدخّن."},
   {"who": "أنا", "txt": "يفكر قليلاً. «تقريباً.»"},
   {"who": "أنا", "txt": "بعد نصف سنة يحتاج إلى جوارب جديدة. سيأتي في الثامنة كما قال. مع القهوة، ومع القطة."}],
  visual:{seq:[{img:HV46_IMG.k, ms:4608},{img:HV46_IMG.l, ms:1800}]}}}
  ]
};
