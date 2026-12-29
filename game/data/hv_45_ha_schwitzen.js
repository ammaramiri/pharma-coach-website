/* Rechtsstand und Gueltigkeit (U-207): fachlich geprueft am 27.12.2026 laut FALL_HV_45, Fachlicher Kern. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_45_ha_schwitzen"]={rechtsstand:"2026-12-27",gueltigBis:"2027-12-31"};
/* Quellen (aus FALL_HV_45, Fachlicher Kern):
   - Pharmazeutische Zeitung
   - DocMorris, odaban.de (Hersteller)
   - Fachinformation 000137
   - Fachinformation 004812, Pharmazeutische Zeitung
   - DocMorris (Gebrauchsinformation)
   - Produktangaben
   - Gebrauchsinformation, Fachinformation (Zentiva)
   - apotheken.de
   - emcur.de, deine-gesundheitswelt.de
   - Medical Tribune (Leitlinienautor), S1-Leitlinie Hyperhidrose, MSD Manual
*/
/* =====================================================================
   HV-TISCH · CUS045 · ha_schwitzen · Der Möbelpacker
   Schweißfüße: Duft statt Ursache, ein einziges Paar Schuhe, odaban am
   Abend, ein ganzer Tag am Modellfuß (Mechanik anziehen), Nachtschweiß
   und Gewichtsverlust an der Tür. Motor: js/fuss_engine.js.
   Inhalt: 02_Fallsammlungen/FALL_HV_45_schweissfuesse_v1.md, von Ammar
   abgenommen (27.12.2026). Wortgetreu übernommen, nur Felder umgesetzt.
   Punkte: ask3 40 · gespraech 45 · shelf 50 · anziehen 30 · gespraech 35 = 200.
   Gefahr: S3 C, S4 Packung 4 (Finalgon CPD), S6 C.
   Situation (Text unter dem Bild) steht im Feld hint. Comics: Bildfolge
   im Takt der Sprechblasen.
   PCG45_GEO: Tablett und Lage der Dinge. PCG45_BILDER: Bilder des
   Modellfußes. Nach Eingang der Bilder werden die Werte hier angepasst.
===================================================================== */

var HV45_IMG = {
  a:"assets/PCG_SCN_CUS045_A_ENTRANCE_v001.webp",
  b:"assets/PCG_SCN_CUS045_B_COUNTER_v001.webp",
  c:"assets/PCG_SCN_CUS045_C_FENSTER_v001.webp",
  d:"assets/PCG_SCN_CUS045_D_DREI_DOSEN_v001.webp",
  e:"assets/PCG_SCN_CUS045_E_REGAL_v001.webp",
  f:"assets/PCG_SCN_CUS045_F_MODELL_v001.webp",
  g:"assets/PCG_SCN_CUS045_G_TUER_v001.webp",
  h:"assets/PCG_SCN_CUS045_H_NACHT_v001.webp",
  i:"assets/PCG_SCN_CUS045_I_WOHNUNG_v001.webp",
  j:"assets/PCG_SCN_CUS045_J_ZWEITES_PAAR_v001.webp",
  schuh:"assets/PCG_DET_CUS045_01_SCHUH_v001.webp",
  zwei:"assets/PCG_DET_CUS045_02_ZWEI_PAAR_v001.webp",
  lkw:"assets/PCG_DET_CUS045_03_LKW_v001.webp",
  neutral:"assets/PCG_CU_CUS045_P04_CU-NEUTRAL_v001.webp",
  talk:"assets/PCG_CU_CUS045_P05_CU-TALK_v001.webp",
  happy:"assets/PCG_CU_CUS045_P06_CU-HAPPY_v001.webp",
  upset:"assets/PCG_CU_CUS045_P07_CU-EMBARRASSED_v001.webp"
};

/* Modellfuß: Leinwand 0 bis 1000. tab = Dinge je Teil (Reihenfolge auf dem Tablett),
   ix/iy = Mitte der drei Plätze auf dem Tablett. */
var PCG45_GEO = {"tab":{"abend":["spray","tuch","duft"],"socke":["nylon","funktion","baumwolle"],"schuh":["gummi","nass","trocken"],"tag":["duft","brot","frisch"]},
  "ix":[185,500,815],"iy":868};
var PCG45_BILDER = {
  fussNass:"assets/PCG_FUSS_CUS045_FUSS_NASS_v001.webp", fussTrocken:"assets/PCG_FUSS_CUS045_FUSS_TROCKEN_v001.webp",
  anNylon:"assets/PCG_FUSS_CUS045_AN_NYLON_v001.webp", anBaumwolle:"assets/PCG_FUSS_CUS045_AN_BAUMWOLLE_v001.webp",
  anWollmix:"assets/PCG_FUSS_CUS045_AN_WOLLMIX_v001.webp", anGummi:"assets/PCG_FUSS_CUS045_AN_GUMMI_v001.webp",
  anSchuhnass:"assets/PCG_FUSS_CUS045_AN_SCHUHNASS_v001.webp", anSchuhtrocken:"assets/PCG_FUSS_CUS045_AN_SCHUHTROCKEN_v001.webp",
  tuch:"assets/PCG_FUSS_CUS045_TUCH_v001.webp", spray:"assets/PCG_FUSS_CUS045_SPRAY_v001.webp", duft:"assets/PCG_FUSS_CUS045_DUFT_v001.webp",
  nylon:"assets/PCG_FUSS_CUS045_NYLON_v001.webp", baumwolle:"assets/PCG_FUSS_CUS045_BAUMWOLLE_v001.webp", wollmix:"assets/PCG_FUSS_CUS045_WOLLMIX_v001.webp",
  gummi:"assets/PCG_FUSS_CUS045_GUMMI_v001.webp", schuhnass:"assets/PCG_FUSS_CUS045_SCHUHNASS_v001.webp", schuhtrocken:"assets/PCG_FUSS_CUS045_SCHUHTROCKEN_v001.webp",
  brot:"assets/PCG_FUSS_CUS045_BROT_v001.webp", frisch:"assets/PCG_FUSS_CUS045_FRISCH_v001.webp", bein:"assets/PCG_FUSS_CUS045_BEIN_v001.webp",
  bgAbend:"assets/PCG_FUSS_CUS045_BG_ABEND_v001.webp", bgMorgen:"assets/PCG_FUSS_CUS045_BG_MORGEN_v001.webp",
  bgStrasse:"assets/PCG_FUSS_CUS045_BG_STRASSE_v001.webp", sonne:"assets/PCG_FUSS_CUS045_SONNE_v001.webp"
};

TOPICS.ha_schwitzen = {
  persona:"moebel", cus:"CUS045",
  de:"Geben Sie mir das stärkste Duftspray!", en:"Give me your strongest scented spray!", ar:"أعطني أقوى بخاخ معطّر عندكم!",
  tag:"HV",
  banner:"assets/PCG_CARD_CUS045_v001.webp",
  sub:{de:"HV-Tisch · Schweißfüße", en:"Counter · Sweaty feet", ar:"الكاونتر · تعرّق القدمين"},
  badges:[], src:"data/hv_45_ha_schwitzen.js",

/* ============================== DEUTSCH ============================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Donnerstag, 16:10",
  title:"Der Mann, der alle Fenster öffnet",
  cta:"Weiter →",
  bubbles:[
   {"who": "Ich", "txt": "Eine Apotheke in Dortmund. Ein riesiger Mann mit roten Tragegurten bleibt auf der Fußmatte stehen. „Keine Angst“, sagt er, „die Schuhe lasse ich an.“"},
   {"who": "Kunde", "txt": "In jeder Wohnung muss ich die Schuhe ausziehen. Und dann reißen alle die Fenster auf. Im Januar!"},
   {"who": "Kunde", "txt": "Geben Sie mir das stärkste Duftspray, das Sie haben."}],
  visual:{seq:[{img:HV45_IMG.a, ms:6206},{img:HV45_IMG.c, ms:3904},{img:HV45_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Szene 2 · Er schaut verlegen auf seine Schuhe",
  title:"Draußen wartet ein halb voller Lkw. Wähle die drei Fragen, die zählen.",
  scene:HV45_IMG.b,
  hint:"Fragen übrig: {n}.",
  pick:3,
  goodVal:10,
  okH:"Die richtigen Fragen gestellt",
  badH:"Wichtige Fragen fehlen",
  questions:[
   {"q": "Wie viele Paar Arbeitsschuhe haben Sie?", "a": "„Eins. Jeden Tag, seit drei Jahren. Ein guter Schuh!“", "val": 20},
   {"q": "Wo schwitzen Sie, und seit wann ist das so?", "a": "„An den Füßen. Schon in der Schule saß ich allein.“", "val": 10},
   {"q": "Ist die Haut an Ihren Füßen überall heil?", "a": "„Ja. Nichts offen, nichts juckt. Nur nass.“", "val": 10},
   {"q": "Was war denn Ihr schwerstes Möbelstück?", "a": "„Ein Klavier. Vierter Stock. Falsches Haus.“", "val": 0},
   {"q": "Bekommen Sie dabei eigentlich Trinkgeld?", "a": "„Einmal. Damit ich schneller wieder gehe.“", "val": 0},
   {"q": "Wie heißt Ihre Umzugsfirma noch einmal?", "a": "„Kessler zieht um. Ich weiß, sehr kreativ.“", "val": 0}],
  expl:"Heile Haut heißt: Du darfst etwas gegen den Schweiß empfehlen. Und Füße, die seit der Schulzeit schwitzen, sind meist Veranlagung. Die Überraschung steckt aber im Schuh. Ein einziges Paar, jeden Tag, das wird nie trocken."}},

 {mech:"gespraech",data:{kicker:"Szene 3 · Herr Kessler, 47",
  merk:{"k": "Was ich weiß", "z": [["Füße", "nass seit der Schulzeit, Haut heil"], ["Arbeitsschuhe", "ein Paar, jeden Tag zehn Stunden", 1], ["Bisher", "drei Duftsprays, jeden Morgen in den Schuh", 1]]},
  title:"Was antworte ich ihm?",
  hint:"Er stellt drei Dosen auf den Tresen: Zitrone, Kiefer, Meeresbrise. „Ich sprühe morgens alles in die Schuhe. Um zehn riecht es nach nassem Hund am Meer.“",
  visual:{seq:[{img:HV45_IMG.d, ms:1800}]},
  nachImg:HV45_IMG.schuh,
  wer:"Kunde",
  options:[
   {t:"„Duft überdeckt es nur. Ihre Schuhe werden nie trocken, und dort sitzen die Bakterien.“",p:45,tr:8,ok:true,img:HV45_IMG.upset,a:"Er schaut nach unten. „Drei Jahre, und sie hatten nie einen freien Tag.“",h:"Die Quelle gefunden, nicht den Geruch",x:"Frischer Schweiß riecht fast gar nicht. Der Geruch entsteht erst, wenn Bakterien ihn zersetzen, und in einem feuchten Schuh geht es ihnen prächtig. Er braucht trockene Füße und ein zweites Paar Schuhe."},
   {t:"„Waschen Sie die Füße morgens und abends, und nehmen Sie jeden Tag ganz frische Socken.“",p:15,tr:-2,img:HV45_IMG.talk,a:"„Mache ich doch. Sauber bin ich. Nur eben nass.“",h:"Richtig, aber nur die Hälfte",x:"Beides gehört dazu. Aber der saubere Fuß steigt jeden Morgen wieder in den nassen Schuh von gestern."},
   {t:"„Ziehen Sie eine Plastiktüte über die Socke. Dann kommt kein Geruch mehr aus dem Schuh.“",p:0,tr:-30,img:HV45_IMG.happy,a:"„Genial! Tüten habe ich im Lkw genug.“",h:"Den Schweiß eingesperrt",x:"Unter Plastik kann kein Schweiß verdunsten. Die Haut weicht auf, reißt ein, und Keime kommen hinein. Außerdem rutscht der Fuß im Schuh.",gefahr:true,schaden:"Drei Tage später ist die Haut weiß, weich und aufgerissen. Auf der Treppe rutscht er aus, und das Sofa fährt allein weiter."},
   {t:"„Dann nehmen Sie einen noch stärkeren Duft. Minze zum Beispiel ist wirklich sehr frisch.“",p:5,tr:-4,img:HV45_IMG.neutral,a:"„Nasser Hund mit Minze. Na gut.“",h:"Nur eine vierte Dose",x:"Er hat schon drei Düfte ausprobiert. Der Fuß bleibt nass, der Schuh auch, und um zehn riecht es wieder."}]}},

 {mech:"shelf",data:{kicker:"Szene 4 · Er räumt seine drei Dosen beiseite",
  merk:{"k": "Was ich weiß", "z": [["Füße", "stark nass, Haut heil"], ["Feierabend", "19 Uhr, todmüde", 1], ["Er sagt", "„Eine Minute am Abend schaffe ich.“"]]},
  title:"Womit bleiben die Füße selbst trockener?",
  scene:HV45_IMG.e,
  wer:"Kunde",
  boxes:[
   {"n": "odaban Antitranspirant Spray", "s": "Aluminiumchlorid, für den Abend", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "Noch ein Spray? Davon habe ich doch drei!", "h": "Das bremst den Schweiß, nicht den Geruch", "x": "Aluminiumsalze sind bei starkem Schwitzen die erste Wahl. Sie verengen die Ausgänge der Schweißdrüsen. Dünn am Abend auf trockene, heile Haut, morgens abwaschen. Das schafft er auch todmüde."},
   {"n": "Antihydral Salbe", "s": "Salbe, Methenamin", "col": "#16B8A6", "p": 25, "tr": 2, "echo": "Eine Salbe? Damit klebe ich doch in der Socke fest.", "h": "Ein guter zweiter Weg", "x": "Sie ist für Fußschweiß zugelassen und wirkt oft nach wenigen Tagen. Sie muss aber erst antrocknen, das dauert ihm abends zu lange. Brennt das Spray, ist sie meine nächste Wahl. Nicht bei einer Allergie gegen Formaldehyd."},
   {"n": "Tannolact Badezusatz", "s": "Pulver für ein Fußbad, Gerbstoff", "col": "#16B8A6", "p": 20, "tr": 0, "echo": "Abends baden? Ich schlafe schon im Treppenhaus ein.", "h": "Sanft, aber schwächer", "x": "Gerbstoffe sind gut verträglich und bei empfindlicher Haut eine schöne Lösung. Das Fußbad dauert zehn bis fünfzehn Minuten. Er hat eine."},
   {"n": "Finalgon CPD Wärmecreme", "s": "Creme mit Cayennepfeffer, gegen Muskelschmerzen", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "Warme Füße im Januar? Her damit!", "gefahr": true, "schaden": "Im geschlossenen Schuh brennt der Fuß wie Feuer. Im dritten Stock lässt er die Kommode stehen und rennt barfuß in den Schnee.", "h": "Nass ist nicht kalt", "x": "Die Creme ist für verspannte Muskeln gedacht. Schwitzen macht sie noch heißer, und die Haut kann verbrennen. Ein nasser Fuß braucht keine Hitze."},
   {"n": "Salvysat 300 mg", "s": "Filmtabletten, Salbei", "col": "#16B8A6", "p": 15, "tr": -2, "echo": "Salbei? Den kenne ich vom Halsweh.", "h": "Wirkt überall, nicht nur am Fuß", "x": "Salbei ist ein pflanzliches Mittel gegen vermehrtes Schwitzen. Er klagt aber nur über die Füße, da hilft etwas direkt am Fuß mehr. Und vor Salbeitabletten soll ein Arzt das Schwitzen angeschaut haben."},
   {"n": "GEHWOL Fuß- und Schuh-Deo", "s": "Spray gegen Geruch, für Fuß und Schuh", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Das passt gut zu den anderen drei.", "h": "Gegen Geruch, nicht gegen Nässe", "x": "Es bindet Geruch und hemmt Pilze, das ist mehr als nur Duft. Als Zugabe für den Schuh ist es in Ordnung. Den Schweiß bremst es kaum."}]}},

 {mech:"anziehen",data:{kicker:"Szene 5 · Ich hole den großen Modellfuß unter dem Tresen hervor",
  title:"Wir spielen einen ganzen Tag durch. Bleibt der Fuß trocken?",
  intro:HV45_IMG.f,
  p:30,
  teile:[{"id": "abend", "name": "Abend", "say": "Abends nach der Dusche. Was kommt zuerst an den nassen Fuß?", "say2": "Jetzt ist er trocken. Und was kommt darauf?", "hello": {"k": "Abends will ich nur noch ins Bett.", "i": "Das dauert eine Minute."}, "zw": {"i": "Ganz trocken, auch zwischen den Zehen."}, "ok": {"i": "Dünn auf die Sohle und zwischen die Zehen. Es wirkt über Nacht, morgens wäscht er es ab."}, "richtig": ["tuch", "spray"]}, {"id": "socke", "name": "Socke", "say": "Sieben Uhr früh. Welche Socke zieht er an?", "hello": {"k": "Ich habe zwanzig Paar. Alle aus dem Sonderangebot."}, "ok": {"i": "Wolle mit Funktionsfaser leitet den Schweiß vom Fuß weg."}, "richtig": ["funktion"]}, {"id": "schuh", "name": "Schuh", "say": "Und welcher Schuh kommt darüber?", "hello": {"k": "Ich habe nur das eine Paar. Das ist wie Familie."}, "ok": {"i": "Ein zweites Paar. So kann das andere einen ganzen Tag lang trocknen."}, "richtig": ["trocken"]}, {"id": "tag", "name": "Arbeitstag", "say": "Zieh die Sonne über den Himmel und lass ihn arbeiten.", "say2": "Mittag. Der Fuß wird feucht. Was hilft jetzt?", "hello": {"k": "Heute sind es nur vier Stockwerke. Ein Klavier."}, "zw": {"i": "Frische Socken, und es geht trocken weiter. Zieh die Sonne bis zum Abend."}, "ok": {"k": "Feierabend, Schuhe aus. Und keiner rennt zum Fenster!"}, "richtig": ["frisch"]}],
  dinge:{"spray": {"n": "Antitranspirant", "x": {"i": "Stopp! Auf nasser Haut brennt es und wirkt kaum. Erst abtrocknen."}}, "tuch": {"n": "Handtuch", "x": {"i": "Trocken ist er schon."}}, "duft": {"n": "Duftspray", "x": {"i": "Das riecht nach Zitrone. Trocken hält es den Fuß nicht."}}, "nylon": {"n": "Nylonsocke", "x": {"i": "Nylon nimmt keinen Schweiß auf. Der Fuß schwimmt."}}, "baumwolle": {"n": "Baumwollsocke", "x": {"i": "Baumwolle saugt sich voll und bleibt lange nass. Zehn Stunden schafft sie nicht."}}, "funktion": {"n": "Wollmix-Socke", "x": ""}, "gummi": {"n": "Gummistiefel", "x": {"i": "Da kommt kein Tropfen hinein. Aber auch keiner heraus."}}, "nass": {"n": "Schuh von gestern", "x": {"i": "Der ist innen noch nass von gestern. Die Bakterien freuen sich schon."}}, "trocken": {"n": "Zweites Paar", "x": ""}, "brot": {"n": "Wurstbrot", "x": {"k": "Das ist für mich, nicht für den Fuß!"}}, "frisch": {"n": "Frische Socken", "x": ""}},
  zeig:"Zeig mir die Bewegung",
  okH:"Ein ganzer Tag mit trockenen Füßen",
  expl:"<ul class=\"fz-li\"><li>Das Antitranspirant kommt abends dünn auf trockene, heile Haut. Morgens abwaschen.</li><li>Am Anfang jeden Abend. Wird es besser, reicht oft ein- bis zweimal pro Woche.</li><li>Socken aus Wolle oder Funktionsfaser tragen und mittags ein frisches Paar anziehen.</li><li>Schuhe jeden Tag wechseln, die Einlegesohlen herausnehmen und alles gut trocknen lassen.</li><li>Nach Feierabend barfuß oder in offenen Schuhen gehen. Luft hilft mit.</li></ul>",
  geo:PCG45_GEO,
  bilder:PCG45_BILDER}},

 {mech:"gespraech",data:{kicker:"Szene 6 · Er steht schon an der Tür",
  merk:{"k": "Was ich weiß", "z": [["Füße", "nass seit der Schulzeit"], ["Nachts", "zwei nasse Hemden, seit sechs Wochen", 1], ["Seine Hose", "rutscht, ohne Diät", 1]]},
  title:"Was antworte ich ihm?",
  hint:"Er dreht sich noch einmal um und zieht die Hose hoch. „Geht das Spray auch für den Rücken? Nachts brauche ich zwei frische Hemden. Seit sechs Wochen.“",
  visual:{seq:[{img:HV45_IMG.g, ms:1800},{img:HV45_IMG.h, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Nein, das kommt nicht von den Füßen. Lassen Sie es noch diese Woche vom Arzt ansehen.“",p:35,tr:8,ok:true,img:HV45_IMG.talk,a:"„Wegen ein paar Hemden? Na gut. Ich rufe gleich aus dem Lkw an.“",h:"Zwei Arten von Schwitzen getrennt",x:"Schweißfüße seit der Schulzeit machen nachts meist Pause. Neuer Nachtschweiß am ganzen Körper und eine rutschende Hose passen nicht dazu. Dahinter kann zum Beispiel die Schilddrüse, ein Infekt oder ein Medikament stecken. Was es ist, klärt der Arzt."},
   {t:"„Beobachten Sie das erst noch vier Wochen. Wird es nicht besser, gehen Sie damit zum Arzt.“",p:15,tr:-2,img:HV45_IMG.neutral,a:"„Vier Wochen. Dann kaufe ich mehr Hemden.“",h:"Richtige Adresse, zu spät",x:"Er beobachtet es schon seit sechs Wochen. Zusammen mit dem Gewichtsverlust ist das lange genug."},
   {t:"„Das ist sicher nur der Stress. Mit Salbeitabletten schlafen Sie bald wieder ganz trocken.“",p:0,tr:-30,img:HV45_IMG.happy,a:"„Stress, klar. Im Januar zieht ja jeder um.“",h:"Das Warnzeichen zugedeckt",x:"Salbei macht vielleicht das Hemd trockener, aber die Ursache bleibt. Und niemand sucht mehr nach ihr.",gefahr:true,schaden:"Drei Monate später hat er zwölf Kilo verloren und schafft keine Treppe mehr. Der Arzt fragt: Warum kommen Sie erst jetzt?"},
   {t:"„Schlafen Sie mit offenem Fenster und einer dünneren Decke, dann wird das schon wieder gut.“",p:5,tr:-4,img:HV45_IMG.neutral,a:"„Fenster auf. Das höre ich den ganzen Tag.“",h:"Gemütlich, aber am Ziel vorbei",x:"Ein kühles Zimmer hilft, wenn es zu warm ist. Es erklärt nicht, warum er plötzlich jede Nacht nass wird und abnimmt."}]}},

 {mech:"comic",data:{kicker:"Szene 7 · Acht Wochen später",
  title:"Alle Fenster bleiben zu",
  cta:"Fertig →",
  bubbles:[
   {"who": "Ich", "txt": "Eine Wohnung im dritten Stock. Herr Kessler stellt seine Schuhe neben die Tür. Kein Mensch geht zum Fenster."},
   {"who": "Ich", "txt": "Heute in der Apotheke. Unter dem Arm trägt er ein zweites Paar Schuhe, frisch gelüftet."},
   {"who": "Kunde", "txt": "Es war die Schilddrüse, sagt mein Arzt. Jetzt nehme ich Tabletten und schlafe wieder trocken."},
   {"who": "Kunde", "txt": "Und gestern sagte ein Kunde: Hier ist aber stickige Luft. Können wir ein Fenster öffnen?"},
   {"who": "Ich", "txt": "Die drei Duftdosen stehen jetzt in seinem Lkw. Der riecht nach nassem Hund am Meer."}],
  visual:{seq:[{img:HV45_IMG.i, ms:4812},{img:HV45_IMG.zwei, ms:3598},{img:HV45_IMG.j, ms:3802},{img:HV45_IMG.i, ms:3632},{img:HV45_IMG.lkw, ms:1800}]}}}
  ],

/* ============================== ENGLISH ============================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · Thursday, 4:10 pm",
  title:"The man who opens every window",
  cta:"Next →",
  bubbles:[
   {"who": "Me", "txt": "A pharmacy in Dortmund. A huge man with red carrying straps stops on the doormat. \"Don't worry,\" he says, \"I'll keep my shoes on.\""},
   {"who": "Customer", "txt": "In every flat I have to take my shoes off. And then they all throw the windows open. In January!"},
   {"who": "Customer", "txt": "Give me the strongest scented spray you have."}],
  visual:{seq:[{img:HV45_IMG.a, ms:5560},{img:HV45_IMG.c, ms:3904},{img:HV45_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Scene 2 · He looks at his shoes, a little embarrassed",
  title:"A half-full lorry is waiting outside. Choose the three questions that matter.",
  scene:HV45_IMG.b,
  hint:"Questions left: {n}.",
  pick:3,
  goodVal:10,
  okH:"The right questions",
  badH:"Important questions missing",
  questions:[
   {"q": "How many pairs of work shoes do you have?", "a": "\"One. Every day, for three years. A good shoe!\"", "val": 20},
   {"q": "Where do you sweat, and since when?", "a": "\"My feet. Even at school I sat alone.\"", "val": 10},
   {"q": "Is the skin on your feet healthy all over?", "a": "\"Yes. Nothing open, nothing itches. Just wet.\"", "val": 10},
   {"q": "What was your heaviest piece of furniture?", "a": "\"A piano. Fourth floor. Wrong house.\"", "val": 0},
   {"q": "Do people ever give you a tip for that?", "a": "\"Once. So I would leave faster.\"", "val": 0},
   {"q": "What is your moving company called again?", "a": "\"Kessler Moves. I know, very creative.\"", "val": 0}],
  expl:"Healthy skin means: you may recommend something against the sweat. And feet that have been sweating since school are usually just built that way. But the surprise is in the shoe. One single pair, every day, never gets dry."}},

 {mech:"gespraech",data:{kicker:"Scene 3 · Mr Kessler, 47",
  merk:{"k": "What I know", "z": [["Feet", "wet since school, skin healthy"], ["Work shoes", "one pair, ten hours every day", 1], ["So far", "three scented sprays, into the shoe every morning", 1]]},
  title:"What do I tell him?",
  hint:"He puts three cans on the counter: lemon, pine, sea breeze. \"In the morning I spray all of it into my shoes. By ten it smells of wet dog by the sea.\"",
  visual:{seq:[{img:HV45_IMG.d, ms:1800}]},
  nachImg:HV45_IMG.schuh,
  wer:"Customer",
  options:[
   {t:"\"Scent only covers it up. Your shoes never get dry, and that's where bacteria live.\"",p:45,tr:8,ok:true,img:HV45_IMG.upset,a:"He looks down. \"Three years, and they never had a day off.\"",h:"Found the source, not the smell",x:"Fresh sweat hardly smells at all. The smell only comes when bacteria break it down, and in a damp shoe they are having a great time. He needs dry feet and a second pair of shoes."},
   {t:"\"Wash your feet every morning and evening, and put on completely fresh socks every day.\"",p:15,tr:-2,img:HV45_IMG.talk,a:"\"I do that already. I am clean. Just wet.\"",h:"Right, but only half of it",x:"Both are part of the plan. But every morning the clean foot climbs back into yesterday's wet shoe."},
   {t:"\"Pull a plastic bag over your sock. Then no smell can get out of the shoe any more.\"",p:0,tr:-30,img:HV45_IMG.happy,a:"\"Brilliant! I have plenty of bags in the lorry.\"",h:"Locked the sweat in",x:"Under plastic, sweat cannot evaporate. The skin goes soft and cracks, and germs get in. The foot also slips inside the shoe.",gefahr:true,schaden:"Three days later the skin is white, soft and cracked. He slips on the stairs, and the sofa travels on alone."},
   {t:"\"Then take an even stronger scent. Mint, for example, really does smell very fresh.\"",p:5,tr:-4,img:HV45_IMG.neutral,a:"\"Wet dog with mint. All right.\"",h:"Just a fourth can",x:"He has already tried three scents. The foot stays wet, so does the shoe, and by ten it smells again."}]}},

 {mech:"shelf",data:{kicker:"Scene 4 · He pushes his three cans aside",
  merk:{"k": "What I know", "z": [["Feet", "very wet, skin healthy"], ["End of work", "7 pm, dead tired", 1], ["He says", "\"I can manage one minute in the evening.\""]]},
  title:"What keeps the feet themselves drier?",
  scene:HV45_IMG.e,
  wer:"Customer",
  boxes:[
   {"n": "odaban Antitranspirant Spray", "s": "aluminium chloride, for the evening", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "Another spray? I already have three!", "h": "This slows the sweat, not the smell", "x": "Aluminium salts are the first choice for heavy sweating. They narrow the openings of the sweat glands. Thinly in the evening on dry, healthy skin, wash off in the morning. He can manage that even when dead tired."},
   {"n": "Antihydral Salbe", "s": "ointment, methenamine", "col": "#16B8A6", "p": 25, "tr": 2, "echo": "An ointment? I will stick to my sock.", "h": "A good second way", "x": "It is approved for sweaty feet and often works within a few days. But it has to dry first, and that takes him too long in the evening. If the spray stings, it is my next choice. Not with a formaldehyde allergy."},
   {"n": "Tannolact Badezusatz", "s": "powder for a foot bath, tanning agent", "col": "#16B8A6", "p": 20, "tr": 0, "echo": "A bath in the evening? I fall asleep in the stairwell.", "h": "Gentle, but weaker", "x": "Tanning agents are well tolerated and a nice solution for sensitive skin. The foot bath takes ten to fifteen minutes. He has one."},
   {"n": "Finalgon CPD Wärmecreme", "s": "cream with cayenne pepper, for muscle pain", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "Warm feet in January? Give it here!", "gefahr": true, "schaden": "In the closed shoe the foot burns like fire. On the third floor he drops the dresser and runs barefoot into the snow.", "h": "Wet is not cold", "x": "The cream is meant for tense muscles. Sweating makes it even hotter, and the skin can burn. A wet foot does not need heat."},
   {"n": "Salvysat 300 mg", "s": "film-coated tablets, sage", "col": "#16B8A6", "p": 15, "tr": -2, "echo": "Sage? I know that from sore throats.", "h": "Works everywhere, not just on the foot", "x": "Sage is a herbal medicine for increased sweating. But he only complains about his feet, so something directly on the foot helps more. And a doctor should have looked at the sweating before he takes sage tablets."},
   {"n": "GEHWOL Fuß- und Schuh-Deo", "s": "spray against odour, for foot and shoe", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "That goes nicely with the other three.", "h": "Against smell, not against wetness", "x": "It binds odour and slows down fungi, so it is more than scent. As an extra for the shoe it is fine. It hardly slows the sweat."}]}},

 {mech:"anziehen",data:{kicker:"Scene 5 · I bring out the big model foot from under the counter",
  title:"We play through a whole day. Will the foot stay dry?",
  intro:HV45_IMG.f,
  p:30,
  teile:[{"id": "abend", "name": "Evening", "say": "Evening, after the shower. What goes on the wet foot first?", "say2": "Now it is dry. And what goes on next?", "hello": {"k": "In the evening I just want my bed.", "i": "This takes one minute."}, "zw": {"i": "Completely dry, between the toes too."}, "ok": {"i": "Thinly on the sole and between the toes. It works overnight, and he washes it off in the morning."}, "richtig": ["tuch", "spray"]}, {"id": "socke", "name": "Sock", "say": "Seven in the morning. Which sock does he put on?", "hello": {"k": "I have twenty pairs. All from the bargain bin."}, "ok": {"i": "Wool with technical fibre carries the sweat away from the foot."}, "richtig": ["funktion"]}, {"id": "schuh", "name": "Shoe", "say": "And which shoe goes over it?", "hello": {"k": "I only have the one pair. They are like family."}, "ok": {"i": "A second pair. That gives the other one a whole day to dry."}, "richtig": ["trocken"]}, {"id": "tag", "name": "Work day", "say": "Pull the sun across the sky and let him work.", "say2": "Noon. The foot is getting damp. What helps now?", "hello": {"k": "Only four floors today. One piano."}, "zw": {"i": "Fresh socks, and the day stays dry. Pull the sun on until evening."}, "ok": {"k": "Day done, shoes off. And nobody runs to the window!"}, "richtig": ["frisch"]}],
  dinge:{"spray": {"n": "Antiperspirant", "x": {"i": "Stop! On wet skin it stings and hardly works. Dry the foot first."}}, "tuch": {"n": "Towel", "x": {"i": "It is already dry."}}, "duft": {"n": "Scented spray", "x": {"i": "That smells of lemon. It does not keep the foot dry."}}, "nylon": {"n": "Nylon sock", "x": {"i": "Nylon does not absorb sweat. The foot is swimming."}}, "baumwolle": {"n": "Cotton sock", "x": {"i": "Cotton soaks up the sweat and stays wet for a long time. It will not last ten hours."}}, "funktion": {"n": "Wool blend sock", "x": ""}, "gummi": {"n": "Rubber boot", "x": {"i": "Not a drop gets in. But none gets out either."}}, "nass": {"n": "Yesterday's shoe", "x": {"i": "It is still wet inside from yesterday. The bacteria are looking forward to it."}}, "trocken": {"n": "Second pair", "x": ""}, "brot": {"n": "Sandwich", "x": {"k": "That is for me, not for the foot!"}}, "frisch": {"n": "Fresh socks", "x": ""}},
  zeig:"Show me the movement",
  okH:"A whole day with dry feet",
  expl:"<ul class=\"fz-li\"><li>The antiperspirant goes on in the evening, thinly, on dry, healthy skin. Wash it off in the morning.</li><li>Every evening at first. Once it gets better, once or twice a week is often enough.</li><li>Wear socks made of wool or technical fibre, and put on a fresh pair at noon.</li><li>Change shoes every day, take the insoles out and let everything dry well.</li><li>After work, go barefoot or wear open shoes. Air helps.</li></ul>",
  geo:PCG45_GEO,
  bilder:PCG45_BILDER}},

 {mech:"gespraech",data:{kicker:"Scene 6 · He is already at the door",
  merk:{"k": "What I know", "z": [["Feet", "wet since school"], ["At night", "two wet shirts, for six weeks", 1], ["His trousers", "slipping, without a diet", 1]]},
  title:"What do I tell him?",
  hint:"He turns round once more and pulls up his trousers. \"Does the spray work for my back too? I need two fresh shirts every night. For six weeks now.\"",
  visual:{seq:[{img:HV45_IMG.g, ms:1800},{img:HV45_IMG.h, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"No, that is different from your feet. Please have your doctor look at it this week.\"",p:35,tr:8,ok:true,img:HV45_IMG.talk,a:"\"Because of a few shirts? All right. I will call from the lorry.\"",h:"Separated two kinds of sweating",x:"Feet that have been sweating since school usually take a break at night. New night sweats all over the body and slipping trousers do not fit with that. It could be the thyroid, an infection or a medicine, for example. The doctor finds out what it is."},
   {t:"\"Keep an eye on it for four more weeks. If it does not get better, go and see a doctor.\"",p:15,tr:-2,img:HV45_IMG.neutral,a:"\"Four weeks. Then I will buy more shirts.\"",h:"Right address, too late",x:"He has been watching it for six weeks already. Together with the weight loss, that is long enough."},
   {t:"\"That is surely just the stress. With sage tablets you will soon be sleeping dry again.\"",p:0,tr:-30,img:HV45_IMG.happy,a:"\"Stress, of course. Everybody moves in January.\"",h:"Covered up the warning sign",x:"Sage may make the shirt drier, but the cause stays. And nobody is looking for it any more.",gefahr:true,schaden:"Three months later he has lost twelve kilos and cannot manage a staircase. The doctor asks: why did you not come sooner?"},
   {t:"\"Just sleep with the window open and a thinner blanket, and it will soon be fine again.\"",p:5,tr:-4,img:HV45_IMG.neutral,a:"\"Window open. I hear that all day long.\"",h:"Cosy, but beside the point",x:"A cool room helps when it is too warm. It does not explain why he is suddenly wet every night and losing weight."}]}},

 {mech:"comic",data:{kicker:"Scene 7 · Eight weeks later",
  title:"All the windows stay shut",
  cta:"Done →",
  bubbles:[
   {"who": "Me", "txt": "A flat on the third floor. Mr Kessler puts his shoes next to the door. Nobody goes to the window."},
   {"who": "Me", "txt": "Today in the pharmacy. Under his arm he carries a second pair of shoes, freshly aired."},
   {"who": "Customer", "txt": "It was my thyroid, my doctor says. Now I take tablets and sleep dry again."},
   {"who": "Customer", "txt": "And yesterday a customer said: it's stuffy in here. Could we open a window?"},
   {"who": "Me", "txt": "The three scented cans now live in his lorry. It smells of wet dog by the sea."}],
  visual:{seq:[{img:HV45_IMG.i, ms:4438},{img:HV45_IMG.zwei, ms:3564},{img:HV45_IMG.j, ms:3156},{img:HV45_IMG.i, ms:3190},{img:HV45_IMG.lkw, ms:1800}]}}}
  ],

/* ============================== العربية ============================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · الخميس، الساعة 16:10",
  title:"الرجل الذي يفتح كل النوافذ",
  cta:"التالي ←",
  bubbles:[
   {"who": "أنا", "txt": "صيدلية في Dortmund. رجل ضخم بأحزمة حمل حمراء يقف على ممسحة الأرجل. يقول: «لا تخف، سأبقي حذائي في قدمي.»"},
   {"who": "الزبون", "txt": "في كل شقة عليّ أن أخلع حذائي. فيسرع الجميع إلى فتح النوافذ. في يناير!"},
   {"who": "الزبون", "txt": "أعطني أقوى بخاخ معطّر عندكم."}],
  visual:{seq:[{img:HV45_IMG.a, ms:4642},{img:HV45_IMG.c, ms:2986},{img:HV45_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"المشهد 2 · ينظر إلى حذائه بخجل",
  title:"في الخارج شاحنة نصف ممتلئة. اختر الأسئلة الثلاثة المهمة.",
  scene:HV45_IMG.b,
  hint:"الأسئلة المتبقية: {n}.",
  pick:3,
  goodVal:10,
  okH:"الأسئلة الصحيحة",
  badH:"تنقص أسئلة مهمة",
  questions:[
   {"q": "كم حذاء عمل عندك؟", "a": "«واحد. كل يوم، منذ ثلاث سنوات. حذاء ممتاز!»", "val": 20},
   {"q": "أين تتعرّق، ومنذ متى؟", "a": "«في القدمين. حتى في المدرسة كنت أجلس وحدي.»", "val": 10},
   {"q": "هل جلد قدميك سليم؟", "a": "«نعم. لا جرح ولا حكّة. مبلل فقط.»", "val": 10},
   {"q": "ما أثقل شيء حملته؟", "a": "«بيانو. الطابق الرابع. البيت الخطأ.»", "val": 0},
   {"q": "وهل تأخذ بقشيشاً؟", "a": "«مرة واحدة. كي أغادر أسرع.»", "val": 0},
   {"q": "ما اسم شركتك مجدداً؟", "a": "«Kessler ينقل. أعرف، إبداع كبير.»", "val": 0}],
  expl:"الجلد السليم يعني أنك تستطيع أن تنصح بشيء ضد التعرّق. والقدمان اللتان تتعرّقان منذ المدرسة أمر طبيعته هكذا غالباً. لكن المفاجأة في الحذاء. زوج واحد كل يوم لا يجفّ أبداً."}},

 {mech:"gespraech",data:{kicker:"المشهد 3 · السيد Kessler، 47 عاماً",
  merk:{"k": "ما أعرفه", "z": [["القدمان", "مبللتان منذ المدرسة، والجلد سليم"], ["حذاء العمل", "زوج واحد، عشر ساعات كل يوم", 1], ["حتى الآن", "ثلاثة بخاخات معطّرة في الحذاء كل صباح", 1]]},
  title:"بماذا أجيبه؟",
  hint:"يضع ثلاث عبوات على الطاولة: ليمون وصنوبر ونسيم البحر. «أرشّها كلها في الحذاء صباحاً. وفي العاشرة تفوح رائحة كلب مبلل على البحر.»",
  visual:{seq:[{img:HV45_IMG.d, ms:1800}]},
  nachImg:HV45_IMG.schuh,
  wer:"الزبون",
  options:[
   {t:"«العطر يغطي الرائحة فقط. حذاؤك لا يجفّ، وفيه البكتيريا.»",p:45,tr:8,ok:true,img:HV45_IMG.upset,a:"ينظر إلى الأسفل. «ثلاث سنوات، ولم يأخذ يوم إجازة.»",h:"وجدت المصدر، لا الرائحة",x:"العرق الجديد لا رائحة له تقريباً. تظهر الرائحة حين تحلّله البكتيريا، وهي سعيدة جداً في الحذاء الرطب. يحتاج إلى قدمين جافتين وزوج ثانٍ من الأحذية."},
   {t:"«اغسل قدميك صباحاً ومساءً، والبس كل يوم جورباً نظيفاً تماماً.»",p:15,tr:-2,img:HV45_IMG.talk,a:"«أفعل ذلك. أنا نظيف. لكنني مبلل.»",h:"صحيح، لكنه النصف فقط",x:"الأمران جزء من الحل. لكن القدم النظيفة تدخل كل صباح في حذاء الأمس المبلل."},
   {t:"«ضع كيس بلاستيك فوق الجورب. عندها لا تخرج أي رائحة من الحذاء.»",p:0,tr:-30,img:HV45_IMG.happy,a:"«فكرة عبقرية! عندي أكياس كثيرة في الشاحنة.»",h:"حبست العرق",x:"تحت البلاستيك لا يتبخر العرق. يلين الجلد ويتشقق وتدخله الجراثيم. كما أن القدم تنزلق داخل الحذاء.",gefahr:true,schaden:"بعد ثلاثة أيام صار الجلد أبيض وليّناً ومتشققاً. ينزلق على الدرج، وتكمل الأريكة طريقها وحدها."},
   {t:"«إذن خذ عطراً أقوى من هذا. النعناع مثلاً رائحته منعشة جداً.»",p:5,tr:-4,img:HV45_IMG.neutral,a:"«كلب مبلل بالنعناع. حسناً.»",h:"عبوة رابعة فقط",x:"جرّب ثلاثة عطور من قبل. القدم تبقى مبللة والحذاء أيضاً، وفي العاشرة تعود الرائحة."}]}},

 {mech:"shelf",data:{kicker:"المشهد 4 · يزيح عبواته الثلاث جانباً",
  merk:{"k": "ما أعرفه", "z": [["القدمان", "مبللتان جداً، والجلد سليم"], ["نهاية العمل", "السابعة مساءً، مرهق تماماً", 1], ["يقول", "«دقيقة واحدة في المساء أستطيعها.»"]]},
  title:"ما الذي يُبقي القدمين نفسيهما أكثر جفافاً؟",
  scene:HV45_IMG.e,
  wer:"الزبون",
  boxes:[
   {"n": "odaban Antitranspirant Spray", "s": "كلوريد الألومنيوم، للمساء", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "بخاخ آخر؟ عندي ثلاثة!", "h": "يخفف العرق، لا الرائحة", "x": "أملاح الألومنيوم هي الخيار الأول عند التعرّق الشديد. تضيّق مخارج الغدد العرقية. طبقة رقيقة مساءً على جلد جاف وسليم، وتُغسل صباحاً. يستطيع ذلك حتى وهو مرهق."},
   {"n": "Antihydral Salbe", "s": "مرهم، ميثينامين", "col": "#16B8A6", "p": 25, "tr": 2, "echo": "مرهم؟ سألتصق بالجورب.", "h": "طريق ثانٍ جيد", "x": "مرخّص لتعرّق القدمين، ويفيد غالباً بعد أيام قليلة. لكن عليه أن يجفّ أولاً، وهذا طويل عليه في المساء. إن أحرقه البخاخ، فهو خياري التالي. لا يُستعمل عند حساسية الفورمالدهيد."},
   {"n": "Tannolact Badezusatz", "s": "مسحوق لحمّام القدم، مادة قابضة", "col": "#16B8A6", "p": 20, "tr": 0, "echo": "حمّام في المساء؟ أنا أنام على الدرج.", "h": "لطيف، لكنه أضعف", "x": "المواد القابضة يتحملها الجلد جيداً، وهي حل جميل للجلد الحساس. يستغرق حمّام القدم من عشر إلى خمس عشرة دقيقة. وهو عنده دقيقة."},
   {"n": "Finalgon CPD Wärmecreme", "s": "كريم بالفلفل الحار، لآلام العضلات", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "قدمان دافئتان في يناير؟ هاته!", "gefahr": true, "schaden": "في الحذاء المغلق تشتعل القدم كالنار. في الطابق الثالث يترك الخزانة ويركض حافياً إلى الثلج.", "h": "المبلل ليس بارداً", "x": "الكريم للعضلات المتشنجة. والتعرّق يزيد حرارته، وقد يحترق الجلد. القدم المبللة لا تحتاج إلى حرارة."},
   {"n": "Salvysat 300 mg", "s": "أقراص، مريمية", "col": "#16B8A6", "p": 15, "tr": -2, "echo": "المريمية؟ أعرفها من ألم الحلق.", "h": "تعمل في كل الجسم، لا في القدم وحدها", "x": "المريمية دواء نباتي للتعرّق الزائد. لكنه يشكو من قدميه فقط، فيفيده أكثر شيء على القدم مباشرة. وقبل أقراص المريمية ينبغي أن يفحص طبيب سبب التعرّق."},
   {"n": "GEHWOL Fuß- und Schuh-Deo", "s": "بخاخ ضد الرائحة، للقدم والحذاء", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "يليق بالثلاثة الأخرى.", "h": "ضد الرائحة، لا ضد البلل", "x": "يربط الرائحة ويثبّط الفطريات، فهو أكثر من عطر. لا بأس به كإضافة للحذاء. لكنه لا يكاد يخفف العرق."}]}},

 {mech:"anziehen",data:{kicker:"المشهد 5 · أُخرج نموذج القدم الكبير من تحت الطاولة",
  title:"نلعب معاً يوماً كاملاً. هل تبقى القدم جافة؟",
  intro:HV45_IMG.f,
  p:30,
  teile:[{"id": "abend", "name": "المساء", "say": "مساءً بعد الاستحمام. ما أول شيء للقدم المبللة؟", "say2": "صارت جافة. وماذا نضع عليها الآن؟", "hello": {"k": "في المساء لا أريد إلا السرير.", "i": "الأمر يحتاج إلى دقيقة."}, "zw": {"i": "جافة تماماً، وبين الأصابع أيضاً."}, "ok": {"i": "طبقة رقيقة على باطن القدم وبين الأصابع. يعمل طوال الليل، ويغسله صباحاً."}, "richtig": ["tuch", "spray"]}, {"id": "socke", "name": "الجورب", "say": "السابعة صباحاً. أي جورب يلبس؟", "hello": {"k": "عندي عشرون زوجاً، كلها من التخفيضات."}, "ok": {"i": "الصوف مع الألياف التقنية يُبعد العرق عن القدم."}, "richtig": ["funktion"]}, {"id": "schuh", "name": "الحذاء", "say": "وأي حذاء فوقه؟", "hello": {"k": "ليس عندي إلا هذا الزوج. صار من العائلة."}, "ok": {"i": "زوج ثانٍ. هكذا يجفّ الأول يوماً كاملاً."}, "richtig": ["trocken"]}, {"id": "tag", "name": "يوم العمل", "say": "اسحب الشمس عبر السماء ودعه يعمل.", "say2": "الظهر. بدأت القدم تبتلّ. ماذا يفيد الآن؟", "hello": {"k": "اليوم أربعة طوابق فقط. وبيانو واحد."}, "zw": {"i": "جورب جديد، ويستمر اليوم جافاً. اسحب الشمس حتى المساء."}, "ok": {"k": "انتهى العمل وخلعت الحذاء. ولم يركض أحد إلى النافذة!"}, "richtig": ["frisch"]}],
  dinge:{"spray": {"n": "مضاد التعرّق", "x": {"i": "توقف! على الجلد المبلل يحرق ولا يكاد يفيد. جفّف القدم أولاً."}}, "tuch": {"n": "منشفة", "x": {"i": "هي جافة بالفعل."}}, "duft": {"n": "بخاخ معطّر", "x": {"i": "رائحته ليمون. لكنه لا يُبقي القدم جافة."}}, "nylon": {"n": "جورب نايلون", "x": {"i": "النايلون لا يمتص العرق. القدم تسبح."}}, "baumwolle": {"n": "جورب قطن", "x": {"i": "القطن يتشرّب العرق ويبقى مبللاً طويلاً. لن يكفي عشر ساعات."}}, "funktion": {"n": "جورب صوف مخلوط", "x": ""}, "gummi": {"n": "حذاء مطاطي", "x": {"i": "لا تدخله قطرة. ولا تخرج منه قطرة أيضاً."}}, "nass": {"n": "حذاء الأمس", "x": {"i": "ما زال مبللاً من الداخل منذ أمس. البكتيريا تنتظره بفرح."}}, "trocken": {"n": "الزوج الثاني", "x": ""}, "brot": {"n": "شطيرة", "x": {"k": "هذه لي، لا للقدم!"}}, "frisch": {"n": "جورب جديد", "x": ""}},
  zeig:"أرني الحركة",
  okH:"يوم كامل بقدمين جافتين",
  expl:"<ul class=\"fz-li\"><li>مضاد التعرّق يوضع مساءً، طبقة رقيقة على جلد جاف وسليم. ويُغسل صباحاً.</li><li>في البداية كل مساء. وحين يتحسن الأمر، تكفي غالباً مرة أو مرتان في الأسبوع.</li><li>جوارب من الصوف أو الألياف التقنية، وزوج جديد عند الظهر.</li><li>تبديل الحذاء كل يوم، وإخراج النعل الداخلي، وترك كل شيء يجفّ جيداً.</li><li>بعد العمل المشي حافياً أو بحذاء مفتوح. الهواء يساعد.</li></ul>",
  geo:PCG45_GEO,
  bilder:PCG45_BILDER}},

 {mech:"gespraech",data:{kicker:"المشهد 6 · صار عند الباب",
  merk:{"k": "ما أعرفه", "z": [["القدمان", "مبللتان منذ المدرسة"], ["ليلاً", "قميصان مبللان، منذ ستة أسابيع", 1], ["سرواله", "ينزلق، بلا حمية", 1]]},
  title:"بماذا أجيبه؟",
  hint:"يلتفت مرة أخرى ويرفع سرواله. «هل ينفع البخاخ للظهر أيضاً؟ أحتاج كل ليلة إلى قميصين نظيفين. منذ ستة أسابيع.»",
  visual:{seq:[{img:HV45_IMG.g, ms:1800},{img:HV45_IMG.h, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«لا، هذا أمر مختلف عن القدمين. دع طبيبك يفحصه هذا الأسبوع.»",p:35,tr:8,ok:true,img:HV45_IMG.talk,a:"«بسبب بضعة قمصان؟ حسناً. سأتصل من الشاحنة حالاً.»",h:"فرّقت بين نوعين من التعرّق",x:"تعرّق القدمين منذ المدرسة يتوقف ليلاً في الغالب. أما التعرّق الليلي الجديد في كل الجسم والسروال المنزلق فلا يناسبان ذلك. قد يكون السبب مثلاً الغدة الدرقية أو عدوى أو دواء. والطبيب هو من يعرف السبب."},
   {t:"«راقب الأمر أربعة أسابيع أخرى. وإن لم يتحسن، فاذهب إلى الطبيب.»",p:15,tr:-2,img:HV45_IMG.neutral,a:"«أربعة أسابيع. إذن أشتري قمصاناً أكثر.»",h:"العنوان صحيح، لكنه متأخر",x:"هو يراقب الأمر منذ ستة أسابيع. ومع نقص الوزن هذا وقت كافٍ."},
   {t:"«هذا من الضغط بالتأكيد. مع أقراص المريمية تنام جافاً من جديد.»",p:0,tr:-30,img:HV45_IMG.happy,a:"«الضغط، طبعاً. الجميع ينتقل في يناير.»",h:"غطّيت علامة الإنذار",x:"ربما تجعل المريمية القميص أكثر جفافاً، لكن السبب يبقى. ولا أحد يبحث عنه بعد ذلك.",gefahr:true,schaden:"بعد ثلاثة أشهر خسر اثني عشر كيلوغراماً ولم يعد يقدر على صعود الدرج. يسأله الطبيب: لماذا لم تأتِ من قبل؟"},
   {t:"«نم والنافذة مفتوحة وببطانية أخفّ، وسيتحسن الأمر قريباً.»",p:5,tr:-4,img:HV45_IMG.neutral,a:"«افتح النافذة. أسمعها طوال اليوم.»",h:"مريح، لكنه بعيد عن الهدف",x:"الغرفة الباردة تفيد حين يكون الجو حاراً. لكنها لا تفسّر لماذا يبتلّ فجأة كل ليلة وينقص وزنه."}]}},

 {mech:"comic",data:{kicker:"المشهد 7 · بعد ثمانية أسابيع",
  title:"كل النوافذ تبقى مغلقة",
  cta:"انتهى ←",
  bubbles:[
   {"who": "أنا", "txt": "شقة في الطابق الثالث. يضع السيد Kessler حذاءه بجانب الباب. ولا أحد يتجه إلى النافذة."},
   {"who": "أنا", "txt": "اليوم في الصيدلية. تحت ذراعه زوج ثانٍ من الأحذية، مُهوّى جيداً."},
   {"who": "الزبون", "txt": "كانت الغدة الدرقية، هكذا قال طبيبي. آخذ الآن أقراصاً وأنام جافاً من جديد."},
   {"who": "الزبون", "txt": "وأمس قال زبون: الهواء خانق هنا. هل نفتح نافذة؟"},
   {"who": "أنا", "txt": "العبوات الثلاث صارت في شاحنته. ورائحتها كلب مبلل على البحر."}],
  visual:{seq:[{img:HV45_IMG.i, ms:3996},{img:HV45_IMG.zwei, ms:2782},{img:HV45_IMG.j, ms:3122},{img:HV45_IMG.i, ms:2204},{img:HV45_IMG.lkw, ms:1800}]}}}
  ]
};
