/* Rechtsstand und Gueltigkeit (U-207): fachlich geprueft am 27.12.2026 laut FALL_HV_43, Fachlicher Kern. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_43_ha_wundversorgung"]={rechtsstand:"2026-12-27",gueltigBis:"2027-12-31"};
/* Quellen (aus FALL_HV_43, Fachlicher Kern):
   - apotheken.de
   - Pharmazeutische Zeitung 27.09.2022, aponet.de 29.07.2026
   - Herstellerangabe, shop-apotheke.com
   - dm.de, Pharmazeutische Zeitung
   - Gebrauchsinformation
   - PTAheute nach STIKO/RKI, RKI
*/
/* =====================================================================
   HV-TISCH · CUS043 · ha_wundversorgung · Der Fahrradkurier
   Schürfwunde mit Sand: „Da muss Luft dran“, Hydrokolloid-Pflaster,
   Wunde am Arm des Kunden versorgen (Mechanik verband), Tetanusschutz
   unbekannt. Motor: js/verband_engine.js.
   Inhalt: 02_Fallsammlungen/FALL_HV_43_wundversorgung_v1.md, von Ammar
   abgenommen (27.12.2026). Wortgetreu übernommen, nur Felder umgesetzt.
   Punkte: ask3 40 · gespraech 45 · shelf 50 · verband 30 · gespraech 35 = 200.
   Gefahr: S3 C, S4 Packung 3 (Heparin), S6 C.
   Situation (Text unter dem Bild) steht im Feld hint. Comics: Bildfolge
   im Takt der Sprechblasen.
   PCG43_GEO: Wunde, Arm, Sand- und Wasserpunkte, Pflastergrößen. PCG43_BILDER:
   Bilder des Verband-Spiels. Nach Eingang der Bilder werden die Werte hier
   angepasst, nicht im Motor.
===================================================================== */

var HV43_IMG = {
  a:"assets/PCG_SCN_CUS043_A_ENTRANCE_v001.webp",
  b:"assets/PCG_SCN_CUS043_B_COUNTER_v001.webp",
  c:"assets/PCG_SCN_CUS043_C_ENTE_v001.webp",
  d:"assets/PCG_SCN_CUS043_D_PUSTEN_v001.webp",
  e:"assets/PCG_SCN_CUS043_E_BERATUNG_v001.webp",
  f:"assets/PCG_SCN_CUS043_F_IMPFUNG_v001.webp",
  g:"assets/PCG_SCN_CUS043_G_HAUSTUER_v001.webp",
  h:"assets/PCG_SCN_CUS043_H_ARM_v001.webp",
  i:"assets/PCG_SCN_CUS043_I_SCHUETZER_v001.webp",
  j:"assets/PCG_SCN_CUS043_J_LIEFERT_SICH_v001.webp",
  paket:"assets/PCG_DET_CUS043_01_PAKET_v001.webp",
  sand:"assets/PCG_DET_CUS043_02_SAND_v001.webp",
  impfpass:"assets/PCG_DET_CUS043_03_IMPFPASS_v001.webp",
  ellbogen:"assets/PCG_DET_CUS043_04_ELLBOGEN_v001.webp",
  neutral:"assets/PCG_CU_CUS043_P04_CU-NEUTRAL_v001.webp",
  talk:"assets/PCG_CU_CUS043_P05_CU-TALK_v001.webp",
  happy:"assets/PCG_CU_CUS043_P06_CU-HAPPY_v001.webp",
  upset:"assets/PCG_CU_CUS043_P07_CU-PAIN_v001.webp"
};

/* Verband-Spiel: Leinwand 0 bis 1000. w = Wunde (Mitte, Halbachsen), armTop/armBot = Arm,
   sand = Sandkörnchen relativ zur Wundmitte, wasser = Abstand der zehn Tropfen vom Wundrand,
   sz = Pflaster klein/mittel/groß (Breite, Höhe, x auf dem Tablett), ts/ty = Größe und Höhe auf dem Tablett. */
var PCG43_GEO = {"w":{"x":430,"y":400,"a":172,"b":108},"armTop":205,"armBot":595,
  "sand":[[-105,-20],[-45,-55],[25,-50],[95,-25],[-70,40],[0,5],[62,42],[118,28]],"wasser":[82,62],
  "sz":[{"w":250,"h":150,"x":150},{"w":470,"h":310,"x":470},{"w":690,"h":500,"x":815}],"ts":0.42,"ty":845};
var PCG43_BILDER = {
  armClean:"assets/PCG_VERB_CUS043_ARM_CLEAN_v001.webp", armSand:"assets/PCG_VERB_CUS043_ARM_SAND_v001.webp",
  armWet:"assets/PCG_VERB_CUS043_ARM_WET_v001.webp", armDone:"assets/PCG_VERB_CUS043_ARM_DONE_v001.webp",
  bottle:"assets/PCG_VERB_CUS043_BOTTLE_v001.webp", gauze:"assets/PCG_VERB_CUS043_GAUZE_v001.webp",
  plasterS:"assets/PCG_VERB_CUS043_PLASTER_S_v001.webp", plasterM:"assets/PCG_VERB_CUS043_PLASTER_M_v001.webp",
  plasterL:"assets/PCG_VERB_CUS043_PLASTER_L_v001.webp", paper:"assets/PCG_VERB_CUS043_PAPER_v001.webp"
};

TOPICS.ha_wundversorgung = {
  persona:"kurier", cus:"CUS043",
  de:"Haben Sie ein kleines Pflaster?", en:"Do you have a small plaster?", ar:"هل عندكم لاصقة صغيرة؟",
  tag:"HV",
  banner:"assets/PCG_CARD_CUS043_v001.webp",
  sub:{de:"HV-Tisch · Wundversorgung", en:"Counter · Wound care", ar:"الكاونتر · العناية بالجروح"},
  badges:[], src:"data/hv_43_ha_wundversorgung.js",

/* ============================== DEUTSCH ============================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Dienstag, 10:20",
  title:"Das Paket hat überlebt",
  cta:"Weiter →",
  bubbles:[
   {"who": "Ich", "txt": "Eine Apotheke in Münster. Ein Fahrradkurier humpelt herein. Unter dem Arm trägt er ein Paket ohne einen Kratzer."},
   {"who": "Kunde", "txt": "Eine Ente! Mitten auf dem Radweg! Ich bin ausgewichen, sie nicht."},
   {"who": "Kunde", "txt": "Haben Sie ein kleines Pflaster? Nur damit nichts auf das Paket tropft."}],
  visual:{seq:[{img:HV43_IMG.a, ms:4948},{img:HV43_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Szene 2 · Er schaut nur auf das Paket",
  title:"Er hat um elf die nächste Lieferung. Wähle die drei Fragen, die zählen.",
  visual:{seq:[{img:HV43_IMG.b, ms:1800},{img:HV43_IMG.paket, ms:1800}]},
  hint:"Fragen übrig: {n}.",
  pick:3,
  goodVal:10,
  okH:"Die richtigen Fragen gestellt",
  badH:"Wichtige Fragen fehlen",
  questions:[
   {"q": "Wann und wo sind Sie genau gestürzt?", "a": "„Vor einer Stunde, auf dem Sandweg am See.“", "val": 20},
   {"q": "Sind Sie dabei auf den Kopf gefallen?", "a": "„Nein, nur auf den Arm. Der Helm ist heil.“", "val": 10},
   {"q": "Können Sie den Arm normal bewegen?", "a": "„Ja, alles geht. Es brennt nur.“", "val": 10},
   {"q": "Was ist eigentlich in dem Paket drin?", "a": "„Zerbrechlich steht drauf. Mehr weiß ich nicht.“", "val": 0},
   {"q": "Und wie geht es der Ente jetzt?", "a": "„Die hat mich ausgelacht.“", "val": 0},
   {"q": "Was hat Ihr Fahrrad denn gekostet?", "a": "„Mehr als mein Auto. Aber das hilft jetzt nicht.“", "val": 0}],
  expl:"Kopf und Beweglichkeit klärst du zuerst: Ist da etwas, gehört er zum Arzt. Die wichtigste Antwort ist aber der Sandweg. Sie sagt dir, dass Schmutz in der Wunde steckt."}},

 {mech:"gespraech",data:{kicker:"Szene 3 · Herr Sommerfeld, 35",
  merk:{"k": "Was ich weiß", "z": [["Unterarm", "Schürfwunde, handtellergroß, nässt"], ["In der Wunde", "Sandkörnchen", 1], ["Sonst", "Kopf und Arm in Ordnung"]]},
  title:"Was antworte ich ihm?",
  hint:"„Eigentlich brauche ich gar kein Pflaster“, sagt er und pustet auf den Arm. „Meine Oma sagt: Da muss Luft dran.“",
  visual:{seq:[{img:HV43_IMG.c, ms:1800},{img:HV43_IMG.sand, ms:1800},{img:HV43_IMG.d, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Bitte nicht trocknen lassen. Ich spüle den Sand heraus und decke die Wunde ab.“",p:45,tr:8,ok:true,img:HV43_IMG.talk,a:"Er hört auf zu pusten. „Machen Sie das gleich hier? Und Oma hat unrecht?“",h:"Der Oma höflich widersprochen",x:"Eine nässende Schürfwunde heilt feucht und geschützt besser als unter einer trockenen Kruste. Und der Sand muss heraus. Bei einem kleinen, trockenen Kratzer darf Oma recht behalten."},
   {t:"„Luft ist in Ordnung, aber vorher desinfizieren. Dann kann eigentlich nichts passieren.“",p:15,tr:-2,img:HV43_IMG.neutral,a:"„Also sprühen und pusten. Das kann ich.“",h:"Keime bedacht, Sand vergessen",x:"Ein Wundspray ist sinnvoll, aber es holt keinen Sand heraus. Und offen reibt der Ärmel den ganzen Tag über die Wunde."},
   {t:"„Stimmt, Luft heilt am besten. Der Sand fällt später mit der Kruste von allein heraus.“",p:0,tr:-30,img:HV43_IMG.happy,a:"„Sag ich doch. Oma weiß alles.“",h:"Dreck unter der Kruste",x:"Schmutz in der Wunde kann eine Infektion auslösen. Er muss heraus, bevor sich eine Kruste darüber legt.",gefahr:true,schaden:"Drei Tage später ist der Arm rot, heiß und pocht. Unter der Kruste sitzt der Sand, und der Arzt muss sie wieder öffnen."},
   {t:"„Hier, nehmen Sie dieses Pflaster und kleben Sie es zu Hause in aller Ruhe darauf.“",p:5,tr:-4,img:HV43_IMG.upset,a:"Er klebt es sofort drauf. Es fällt gleich wieder ab.",h:"Zugeklebt, nicht versorgt",x:"Auf nasser Haut hält kein Pflaster, und der Sand bleibt darunter. Zwei Minuten im Beratungsraum bringen ihm mehr als die Packung."}]}},

 {mech:"shelf",data:{kicker:"Szene 4 · Beratungsraum · Handschuhe an",
  merk:{"k": "Was ich weiß", "z": [["Wunde", "oberflächlich, nässt, etwas Sand"], ["Sport", "fährt acht Stunden am Tag Rad"], ["Nächste Lieferung", "11 Uhr"]]},
  title:"Was nehme ich für die Wunde, nachdem sie gespült ist?",
  scene:HV43_IMG.e,
  wer:"Kunde",
  boxes:[
   {"n": "cosmos Schürfwundenpflaster", "s": "Hydrokolloid, steril", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "Das sieht ja aus wie eine zweite Haut.", "h": "Feucht und geschützt", "x": "Das Pflaster nimmt Wundflüssigkeit auf, hält die Wunde feucht und klebt nicht an ihr fest. Auf einer sauberen Wunde darf es bis zu vier Tage bleiben. Es polstert, und er kann weiterfahren."},
   {"n": "Cosmopor steril", "s": "Wundverband mit Saugkissen", "col": "#16B8A6", "p": 25, "tr": 2, "echo": "Das hatte ich nach meiner Knie-OP.", "h": "Sauber abgedeckt, aber trocken", "x": "Der Verband schützt und saugt. Auf einer nässenden Schürfwunde kann er aber festkleben, und beim Wechseln reißt sie wieder auf. Er müsste ihn auch öfter wechseln."},
   {"n": "Heparin-ratiopharm 60 000 Salbe", "s": "Salbe gegen Schwellung und blaue Flecken", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "Für blaue Flecken? Davon bekomme ich sicher auch welche.", "gefahr": true, "schaden": "Es brennt, und die Wunde fängt wieder an zu bluten. Auf dem Paket ist jetzt ein roter Fleck.", "h": "Gute Salbe, falsche Haut", "x": "Heparin hemmt die Blutgerinnung. Die Salbe ist für Prellungen bei heiler Haut gedacht und gehört laut Packungsbeilage nicht auf offene Wunden."},
   {"n": "octenisept Wund-Desinfektion", "s": "Spray, Octenidin", "col": "#16B8A6", "p": 15, "tr": 0, "echo": "„Brennt das?“ – „Nein.“ – „Dann ja.“", "h": "Nur der halbe Weg", "x": "Das Spray nehme ich nach dem Spülen ohnehin. Aber es deckt nichts ab. Ohne Pflaster ist beim nächsten Windstoß wieder Sand in der Wunde."},
   {"n": "Hansaplast Sprühpflaster", "s": "Schutzfilm aus der Dose", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Pflaster zum Sprühen? Das passt zu mir, das geht schnell.", "h": "Nur für trockene Wunden", "x": "Der Film hält auf kleinen, trockenen Kratzern. Auf nässende Wunden gehört er nicht."},
   {"n": "Tyrosur Wundheilgel", "s": "Gel, Tyrothricin", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Ein Gel? Das habe ich dann am Lenker.", "h": "Gegen eine Infektion, die er nicht hat", "x": "Das Gel ist für kleine, wenig nässende Wunden gedacht, die sich mit Bakterien infiziert haben. Seine ist frisch, und heute reicht Spülen und Abdecken."}]}},

 {mech:"verband",data:{kicker:"Szene 5 · Sein Arm liegt auf einem sauberen Tuch",
  title:"Ich versorge die Wunde gleich hier.",
  intro:HV43_IMG.e,
  p:30,
  teile:[{"name": "Spülen", "say": "Spül den Sand mit dem Finger aus der Wunde.", "hello": {"k": "Kalt! Aber gut kalt."}}, {"name": "Trocknen", "say": "Tupfe nur die Haut rundherum trocken. Die Wunde selbst lässt du in Ruhe.", "hello": {"i": "Das Wundspray hat gewirkt. Jetzt die Haut trocknen, sonst hält kein Pflaster."}}, {"name": "Größe", "say": "Zieh das passende Pflaster auf die Wunde.", "hello": {"k": "Welches nehmen wir? Das kleine sieht nett aus."}}, {"name": "Kleben", "say": "Zieh zuerst das Papier ab. Danach streich den Rand fest.", "hello": {"k": "Ganz langsam, ja?"}}],
  sauber:{"i": "Kein Körnchen mehr. Jetzt kommt noch kurz Wundspray darauf."},
  aua:{"k": "Aua! Genau da nicht.", "i": "Tupfe nur die Haut daneben."},
  trocken:{"i": "Die Haut ist trocken. Hier hält das Pflaster."},
  klein:{"i": "Zu klein. Der Kleber liegt auf der Wunde und reißt sie beim Abziehen wieder auf."},
  gross:{"i": "Zu groß. Es wirft Falten, und am Rand kommt Schmutz hinein."},
  passt:{"i": "Das passt. Rundherum bleibt ein Rand aus heiler Haut."},
  papier:{"i": "Papier ab. Jetzt streich mit dem Finger einmal um den Rand."},
  fest:{"k": "Ich spüre es kaum. Darf ich damit Rad fahren?"},
  zeig:"Zeig mir die Bewegung",
  okH:"Gut versorgt",
  expl:"<ul class=\"vb-li\"><li>Erst spülen: Sand und Schmutz müssen heraus. Geht er nicht heraus, ist es ein Fall für den Arzt.</li><li>Nur die Haut rundherum trocken tupfen, nicht die Wunde reiben.</li><li>Das Pflaster muss größer sein als die Wunde, der Kleber gehört auf heile Haut.</li><li>Es darf bis zu vier Tage bleiben. Wird die Stelle rot, heiß oder pocht sie, geht er zum Arzt.</li></ul>",
  geo:PCG43_GEO,
  bilder:PCG43_BILDER}},

 {mech:"gespraech",data:{kicker:"Szene 6 · Er steckt das Paket wieder unter den Arm",
  merk:{"k": "Was ich weiß", "z": [["Wunde", "sauber und abgedeckt"], ["Sturz", "auf einem Sandweg", 1], ["Letzte Tetanusimpfung", "unbekannt", 1]]},
  title:"Was rate ich ihm?",
  hint:"Ich frage: „Wann war Ihre letzte Tetanusimpfung?“ – „Keine Ahnung“, sagt er. „In der Schule? Da gab es ein Bonbon dazu.“",
  visual:{seq:[{img:HV43_IMG.impfpass, ms:1800},{img:HV43_IMG.f, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Rufen Sie heute Ihre Praxis an. Bei Schmutz in der Wunde muss der Schutz frisch sein.“",p:35,tr:8,ok:true,img:HV43_IMG.talk,a:"Er zieht das Handy heraus. „Gibt es das Bonbon immer noch?“",h:"Die unsichtbare Gefahr bedacht",x:"Tetanuserreger leben im Boden und kommen auch durch kleine Wunden. Bei verschmutzten Wunden frischt man schon nach fünf Jahren auf. Weiß er es nicht, entscheidet die Praxis heute, nicht nächste Woche."},
   {t:"„Suchen Sie am Wochenende den Impfpass. Nach zehn Jahren lassen Sie wieder auffrischen.“",p:15,tr:-2,img:HV43_IMG.neutral,a:"„Am Wochenende. Den finde ich bestimmt im Keller.“",h:"Richtig gedacht, zu spät",x:"Zehn Jahre gelten ohne Verletzung. Mit Schmutz in der Wunde sind es fünf, und die Impfung soll unverzüglich kommen. Heute ist Dienstag."},
   {t:"„Tetanus gibt es doch nur bei rostigen Nägeln. Mit dem Pflaster sind Sie bestens geschützt.“",p:0,tr:-30,img:HV43_IMG.happy,a:"„Ein Glück. Ich hasse Spritzen.“",h:"Der Nagel ist nicht das Problem",x:"Nicht der Rost ist gefährlich, sondern die Erde. Das Pflaster hält neuen Schmutz ab. Gegen Erreger, die schon in der Wunde waren, schützt nur die Impfung.",gefahr:true,schaden:"Er lässt sich nicht impfen. Zehn Tage später wird sein Kiefer steif, und er kommt auf die Intensivstation."},
   {t:"„Dann fahren Sie jetzt bitte sofort in die Notaufnahme, das duldet keinen Aufschub.“",p:5,tr:-4,img:HV43_IMG.upset,a:"„Mit Blaulicht? Wegen einer Ente?“",h:"Richtige Sorge, falscher Ort",x:"Die Impfung gehört auf heute, aber dafür reicht seine Praxis. In der Notaufnahme sitzt er mit einer versorgten Schürfwunde sehr lange. Sie bleibt der Weg, wenn er heute sonst niemanden erreicht."}]}},

 {mech:"comic",data:{kicker:"Szene 7 · Eine Woche später",
  title:"Was war denn nun in dem Paket?",
  cta:"Fertig →",
  bubbles:[
   {"who": "Ich", "txt": "Vor einer Woche, kurz vor elf. Herr Sommerfeld klingelt an einer Haustür. Das Paket hat keinen Kratzer, sein Arm ein Pflaster."},
   {"who": "Ich", "txt": "Heute in der Apotheke. Er zeigt seinen Arm: rosa, glatt und fast verheilt."},
   {"who": "Kunde", "txt": "Geimpft bin ich auch. Das Bonbon musste ich mir selbst kaufen."},
   {"who": "Kunde", "txt": "Und wissen Sie, was in dem Paket war? Ellbogenschützer!"},
   {"who": "Ich", "txt": "Er hat sich jetzt auch welche bestellt. Er liefert sie sich morgen selbst."}],
  visual:{seq:[{img:HV43_IMG.g, ms:5424},{img:HV43_IMG.h, ms:6064},{img:HV43_IMG.ellbogen, ms:1175},{img:HV43_IMG.i, ms:1175},{img:HV43_IMG.j, ms:1800}]}}}
  ],

/* ============================== ENGLISH ============================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · Tuesday, 10:20 am",
  title:"The parcel survived",
  cta:"Next →",
  bubbles:[
   {"who": "Me", "txt": "A pharmacy in Münster. A bicycle courier limps in. Under his arm he carries a parcel without a scratch."},
   {"who": "Customer", "txt": "A duck! Right in the middle of the cycle path! I swerved, she didn't."},
   {"who": "Customer", "txt": "Do you have a small plaster? Just so that nothing drips on the parcel."}],
  visual:{seq:[{img:HV43_IMG.a, ms:4642},{img:HV43_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Scene 2 · He only has eyes for the parcel",
  title:"His next delivery is at eleven. Choose the three questions that count.",
  visual:{seq:[{img:HV43_IMG.b, ms:1800},{img:HV43_IMG.paket, ms:1800}]},
  hint:"Questions left: {n}.",
  pick:3,
  goodVal:10,
  okH:"The right questions",
  badH:"Important questions missing",
  questions:[
   {"q": "When and where exactly did you fall?", "a": "\"An hour ago, on the sandy path by the lake.\"", "val": 20},
   {"q": "Did you hit your head when you fell?", "a": "\"No, only my arm. The helmet is fine.\"", "val": 10},
   {"q": "Can you move your arm normally?", "a": "\"Yes, everything works. It just stings.\"", "val": 10},
   {"q": "What is actually in that parcel?", "a": "\"It says fragile. That's all I know.\"", "val": 0},
   {"q": "And how is the duck doing now?", "a": "\"She laughed at me.\"", "val": 0},
   {"q": "How much did your bicycle cost you?", "a": "\"More than my car. But that doesn't help now.\"", "val": 0}],
  expl:"You clear up head and movement first: if something is wrong there, he needs a doctor. But the most important answer is the sandy path. It tells you that there is dirt in the wound."}},

 {mech:"gespraech",data:{kicker:"Scene 3 · Mr Sommerfeld, 35",
  merk:{"k": "What I know", "z": [["Forearm", "graze the size of a palm, weeping"], ["In the wound", "grains of sand", 1], ["Otherwise", "head and arm are fine"]]},
  title:"What do I answer?",
  hint:"\"I don't really need a plaster at all,\" he says, blowing on his arm. \"My grandma says: it needs air.\"",
  visual:{seq:[{img:HV43_IMG.c, ms:1800},{img:HV43_IMG.sand, ms:1800},{img:HV43_IMG.d, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"Please don't let it dry out. I'll rinse out the sand and then cover the wound.\"",p:45,tr:8,ok:true,img:HV43_IMG.talk,a:"He stops blowing. \"Will you do that right here? And Grandma is wrong?\"",h:"Politely contradicted Grandma",x:"A weeping graze heals better moist and protected than under a dry scab. And the sand has to come out. With a small, dry scratch Grandma may be right."},
   {t:"\"Air is fine, but disinfect it first. After that nothing can really go wrong with it.\"",p:15,tr:-2,img:HV43_IMG.neutral,a:"\"So spray and blow. I can do that.\"",h:"Thought of germs, forgot the sand",x:"A wound spray makes sense, but it doesn't remove any sand. And uncovered, his sleeve rubs over the wound all day."},
   {t:"\"True, air heals best. The sand will fall out by itself later on, along with the scab.\"",p:0,tr:-30,img:HV43_IMG.happy,a:"\"That's what I said. Grandma knows everything.\"",h:"Dirt under the scab",x:"Dirt in the wound can cause an infection. It has to come out before a scab forms over it.",gefahr:true,schaden:"Three days later the arm is red, hot and throbbing. The sand is stuck under the scab, and the doctor has to open it again."},
   {t:"\"Here, take this plaster and stick it on at home when you have some peace and quiet.\"",p:5,tr:-4,img:HV43_IMG.upset,a:"He sticks it on straight away. It falls off at once.",h:"Covered up, not cared for",x:"No plaster holds on wet skin, and the sand stays underneath. Two minutes in the consultation room do more for him than the packet."}]}},

 {mech:"shelf",data:{kicker:"Scene 4 · Consultation room · gloves on",
  merk:{"k": "What I know", "z": [["Wound", "superficial, weeping, a little sand"], ["Sport", "cycles eight hours a day"], ["Next delivery", "11 am"]]},
  title:"What do I use for the wound once it has been rinsed?",
  scene:HV43_IMG.e,
  wer:"Customer",
  boxes:[
   {"n": "cosmos Schürfwundenpflaster", "s": "hydrocolloid, sterile", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "That looks like a second skin.", "h": "Moist and protected", "x": "The plaster takes up fluid, keeps the wound moist and doesn't stick to it. On a clean wound it may stay on for up to four days. It cushions, and he can go on cycling."},
   {"n": "Cosmopor steril", "s": "wound dressing with absorbent pad", "col": "#16B8A6", "p": 25, "tr": 2, "echo": "I had that after my knee surgery.", "h": "Neatly covered, but dry", "x": "The dressing protects and absorbs. But it can stick to a weeping graze, and changing it tears the wound open again. He would also have to change it more often."},
   {"n": "Heparin-ratiopharm 60 000 Salbe", "s": "ointment for swelling and bruises", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "For bruises? I'm sure I'll get some of those too.", "gefahr": true, "schaden": "It stings, and the wound starts to bleed again. Now there is a red stain on the parcel.", "h": "Good ointment, wrong skin", "x": "Heparin inhibits blood clotting. The ointment is meant for bruises under intact skin and, according to its package leaflet, does not belong on open wounds."},
   {"n": "octenisept Wund-Desinfektion", "s": "spray, octenidine", "col": "#16B8A6", "p": 15, "tr": 0, "echo": "\"Does it sting?\" – \"No.\" – \"Then yes.\"", "h": "Only half the way", "x": "I use the spray after rinsing anyway. But it doesn't cover anything. Without a plaster the next gust of wind blows sand back into the wound."},
   {"n": "Hansaplast Sprühpflaster", "s": "protective film from a can", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "A plaster you spray on? That's me, nice and quick.", "h": "For dry wounds only", "x": "The film holds on small, dry scratches. It does not belong on weeping wounds."},
   {"n": "Tyrosur Wundheilgel", "s": "gel, tyrothricin", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "A gel? That'll end up on my handlebars.", "h": "Against an infection he doesn't have", "x": "The gel is meant for small wounds that weep only a little and have become infected with bacteria. His is fresh, and today rinsing and covering is enough."}]}},

 {mech:"verband",data:{kicker:"Scene 5 · His arm is resting on a clean cloth",
  title:"I look after the wound right here.",
  intro:HV43_IMG.e,
  p:30,
  teile:[{"name": "Rinse", "say": "Rinse the sand out of the wound with your finger.", "hello": {"k": "Cold! But a good kind of cold."}}, {"name": "Dry", "say": "Dab only the skin around it dry. Leave the wound itself alone.", "hello": {"i": "The wound spray has worked. Now dry the skin, or no plaster will hold."}}, {"name": "Size", "say": "Drag the right plaster onto the wound.", "hello": {"k": "Which one do we take? The little one looks nice."}}, {"name": "Stick", "say": "First pull off the paper. Then smooth down the edge.", "hello": {"k": "Nice and slowly, yes?"}}],
  sauber:{"i": "Not a grain left. Now a quick spray of wound disinfectant."},
  aua:{"k": "Ouch! Not right there.", "i": "Dab only the skin next to it."},
  trocken:{"i": "The skin is dry. The plaster will hold here."},
  klein:{"i": "Too small. The adhesive sits on the wound and tears it open again when you pull it off."},
  gross:{"i": "Too big. It creases, and dirt gets in at the edge."},
  passt:{"i": "That fits. There is a rim of healthy skin all around."},
  papier:{"i": "Paper off. Now run your finger once around the edge."},
  fest:{"k": "I hardly feel it. Can I ride my bike with this?"},
  zeig:"Show me the movement",
  okH:"Well looked after",
  expl:"<ul class=\"vb-li\"><li>Rinse first: sand and dirt have to come out. If they don't, it is a case for the doctor.</li><li>Dab only the skin around it dry, don't rub the wound.</li><li>The plaster has to be larger than the wound; the adhesive belongs on healthy skin.</li><li>It may stay on for up to four days. If the spot turns red, hot or throbs, he sees a doctor.</li></ul>",
  geo:PCG43_GEO,
  bilder:PCG43_BILDER}},

 {mech:"gespraech",data:{kicker:"Scene 6 · He tucks the parcel back under his arm",
  merk:{"k": "What I know", "z": [["Wound", "clean and covered"], ["Fall", "on a sandy path", 1], ["Last tetanus vaccination", "unknown", 1]]},
  title:"What do I advise him?",
  hint:"I ask: \"When was your last tetanus vaccination?\" – \"No idea,\" he says. \"At school? You got a sweet with it.\"",
  visual:{seq:[{img:HV43_IMG.impfpass, ms:1800},{img:HV43_IMG.f, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"Call your GP today. With dirt in the wound, your protection should be up to date.\"",p:35,tr:8,ok:true,img:HV43_IMG.talk,a:"He pulls out his phone. \"Do you still get the sweet?\"",h:"Thought of the invisible danger",x:"Tetanus germs live in the soil and get in through small wounds too. With dirty wounds a booster is due after only five years. If he doesn't know, the practice decides today, not next week."},
   {t:"\"Look for your vaccination card at the weekend. After ten years you need a booster.\"",p:15,tr:-2,img:HV43_IMG.neutral,a:"\"At the weekend. It must be in the basement.\"",h:"Right idea, too late",x:"Ten years applies without an injury. With dirt in the wound it is five, and the vaccination should be given without delay. Today is Tuesday."},
   {t:"\"You only get tetanus from rusty nails. With that plaster you are well protected now.\"",p:0,tr:-30,img:HV43_IMG.happy,a:"\"Thank goodness. I hate needles.\"",h:"The nail is not the problem",x:"It is not the rust that is dangerous but the soil. The plaster keeps new dirt out. Against germs that were already in the wound, only the vaccination protects.",gefahr:true,schaden:"He doesn't get vaccinated. Ten days later his jaw goes stiff, and he ends up in intensive care."},
   {t:"\"Then please go straight to the emergency department now, this really cannot wait.\"",p:5,tr:-4,img:HV43_IMG.upset,a:"\"With flashing lights? Because of a duck?\"",h:"Right concern, wrong place",x:"The vaccination belongs today, but his GP is enough for that. In the emergency department he will wait a very long time with a graze that has been treated. It remains the option if he reaches nobody else today."}]}},

 {mech:"comic",data:{kicker:"Scene 7 · One week later",
  title:"So what was in the parcel?",
  cta:"Done →",
  bubbles:[
   {"who": "Me", "txt": "A week ago, just before eleven. Mr Sommerfeld rings a doorbell. The parcel hasn't got a scratch, his arm has a plaster."},
   {"who": "Me", "txt": "Today in the pharmacy. He shows his arm: pink, smooth and almost healed."},
   {"who": "Customer", "txt": "I've been vaccinated too. I had to buy the sweet myself."},
   {"who": "Customer", "txt": "And do you know what was in the parcel? Elbow pads!"},
   {"who": "Me", "txt": "He has ordered some for himself now. He's delivering them to himself tomorrow."}],
  visual:{seq:[{img:HV43_IMG.g, ms:5186},{img:HV43_IMG.h, ms:5792},{img:HV43_IMG.ellbogen, ms:1107},{img:HV43_IMG.i, ms:1107},{img:HV43_IMG.j, ms:1800}]}}}
  ],

/* ============================== العربية ============================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · الثلاثاء، الساعة 10:20",
  title:"الطرد لم يُصب بخدش",
  cta:"التالي ←",
  bubbles:[
   {"who": "أنا", "txt": "صيدلية في Münster. يدخل ساعي دراجة وهو يعرج، ويحمل تحت ذراعه طرداً بلا أي خدش."},
   {"who": "الزبون", "txt": "بطّة! في وسط طريق الدراجات! أنا انحرفتُ، وهي لم تتحرك."},
   {"who": "الزبون", "txt": "هل عندكم لاصقة صغيرة؟ فقط حتى لا يقطر شيء على الطرد."}],
  visual:{seq:[{img:HV43_IMG.a, ms:3792},{img:HV43_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"المشهد 2 · عيناه على الطرد فقط",
  title:"عنده توصيلة في الحادية عشرة. اختر الأسئلة الثلاثة المهمة.",
  visual:{seq:[{img:HV43_IMG.b, ms:1800},{img:HV43_IMG.paket, ms:1800}]},
  hint:"الأسئلة المتبقية: {n}.",
  pick:3,
  goodVal:10,
  okH:"الأسئلة الصحيحة",
  badH:"تنقص أسئلة مهمة",
  questions:[
   {"q": "متى وأين وقعتَ بالضبط؟", "a": "«قبل ساعة، على الطريق الرملي عند البحيرة.»", "val": 20},
   {"q": "هل وقعتَ على رأسك؟", "a": "«لا، على ذراعي فقط. والخوذة سليمة.»", "val": 10},
   {"q": "هل تحرّك ذراعك بسهولة؟", "a": "«نعم، كل شيء يتحرك. لكنه يحرق.»", "val": 10},
   {"q": "ماذا يوجد داخل الطرد؟", "a": "«مكتوب عليه: قابل للكسر. لا أعرف أكثر.»", "val": 0},
   {"q": "وكيف حال البطّة الآن؟", "a": "«ضحكت عليّ.»", "val": 0},
   {"q": "كم كان ثمن دراجتك؟", "a": "«أغلى من سيارتي. لكن هذا لا يفيد الآن.»", "val": 0}],
  expl:"تسأل أولاً عن الرأس والحركة: إن وُجدت مشكلة فمكانه عند الطبيب. لكن الجواب الأهم هو الطريق الرملي، فهو يخبرك أن في الجرح وسخاً."}},

 {mech:"gespraech",data:{kicker:"المشهد 3 · السيد Sommerfeld، ‏35 عاماً",
  merk:{"k": "ما أعرفه", "z": [["الساعد", "سحجة بحجم الكف، رطبة"], ["في الجرح", "حبات رمل", 1], ["غير ذلك", "الرأس والذراع بخير"]]},
  title:"بماذا أجيبه؟",
  hint:"ينفخ على ذراعه ويقول: «في الحقيقة لا أحتاج إلى لاصقة. جدّتي تقول: الجرح يحتاج إلى هواء.»",
  visual:{seq:[{img:HV43_IMG.c, ms:1800},{img:HV43_IMG.sand, ms:1800},{img:HV43_IMG.d, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«لا تتركه يجف من فضلك. سأشطف الرمل منه ثم أغطيه لك.»",p:45,tr:8,ok:true,img:HV43_IMG.talk,a:"يتوقف عن النفخ. «ستفعل ذلك هنا الآن؟ وجدّتي مخطئة؟»",h:"خالفتَ الجدّة بأدب",x:"السحجة الرطبة تلتئم وهي رطبة ومغطاة أفضل من التئامها تحت قشرة جافة. ويجب أن يخرج الرمل. أما الخدش الصغير الجاف فقد تكون الجدّة فيه على حق."},
   {t:"«الهواء مناسب، لكن عقّم الجرح أولاً. بعدها لن يحدث أي شيء.»",p:15,tr:-2,img:HV43_IMG.neutral,a:"«إذن أرشّ وأنفخ. هذا أستطيعه.»",h:"فكّرتَ في الجراثيم ونسيتَ الرمل",x:"بخاخ الجروح مفيد، لكنه لا يُخرج الرمل. وإذا بقي الجرح مكشوفاً، احتكّ به الكمّ طوال اليوم."},
   {t:"«صحيح، الهواء أفضل علاج. والرمل يسقط لاحقاً مع القشرة وحده.»",p:0,tr:-30,img:HV43_IMG.happy,a:"«ألم أقل لك؟ جدّتي تعرف كل شيء.»",h:"وسخ تحت القشرة",x:"الوسخ في الجرح قد يسبب التهاباً. ويجب أن يخرج قبل أن تتكوّن فوقه قشرة.",gefahr:true,schaden:"بعد ثلاثة أيام تحمرّ الذراع وتسخن وتنبض. الرمل عالق تحت القشرة، ويضطر الطبيب إلى فتحها."},
   {t:"«تفضّل، خذ هذه اللاصقة وضعها على الجرح في البيت على مهلك.»",p:5,tr:-4,img:HV43_IMG.upset,a:"يضعها فوراً، فتسقط في الحال.",h:"غطّيتَه ولم تعالجه",x:"لا تثبت لاصقة على جلد مبلول، والرمل يبقى تحتها. دقيقتان في غرفة الاستشارة تفيدانه أكثر من العلبة."}]}},

 {mech:"shelf",data:{kicker:"المشهد 4 · غرفة الاستشارة · لبستُ القفازات",
  merk:{"k": "ما أعرفه", "z": [["الجرح", "سطحي ورطب وفيه قليل من الرمل"], ["الرياضة", "يركب الدراجة ثماني ساعات يومياً"], ["التوصيلة القادمة", "الساعة 11"]]},
  title:"ماذا أستعمل للجرح بعد شطفه؟",
  scene:HV43_IMG.e,
  wer:"الزبون",
  boxes:[
   {"n": "cosmos Schürfwundenpflaster", "s": "لاصقة سحجات، هيدروكولويد، معقّمة", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "كأنها جلد ثانٍ.", "h": "رطب ومحمي", "x": "تمتص اللاصقة سائل الجرح وتُبقيه رطباً ولا تلتصق به. وعلى جرح نظيف تبقى حتى أربعة أيام. وهي تخفف الضغط، فيواصل ركوب دراجته."},
   {"n": "Cosmopor steril", "s": "ضماد معقّم بوسادة ماصّة", "col": "#16B8A6", "p": 25, "tr": 2, "echo": "وضعوا لي مثله بعد عملية الركبة.", "h": "مغطى جيداً، لكنه جاف", "x": "الضماد يحمي ويمتص. لكنه قد يلتصق بالسحجة الرطبة، فينفتح الجرح عند تغييره. وسيحتاج إلى تغييره مرات أكثر."},
   {"n": "Heparin-ratiopharm 60 000 Salbe", "s": "مرهم للتورم والكدمات", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "للكدمات؟ ستظهر عندي بالتأكيد.", "gefahr": true, "schaden": "يحرقه المرهم ويعود الجرح إلى النزيف. وصارت على الطرد بقعة حمراء.", "h": "مرهم جيد لجلد آخر", "x": "يثبّط الهيبارين تخثر الدم. وهذا المرهم للكدمات تحت جلد سليم، وتقول نشرته إنه لا يوضع على جروح مفتوحة."},
   {"n": "octenisept Wund-Desinfektion", "s": "بخاخ، أوكتينيدين", "col": "#16B8A6", "p": 15, "tr": 0, "echo": "«هل يحرق؟» – «لا.» – «إذن نعم.»", "h": "نصف الطريق فقط", "x": "أستعمل البخاخ بعد الشطف على أي حال. لكنه لا يغطي شيئاً. ومن دون لاصقة يعود الرمل إلى الجرح مع أول هبّة ريح."},
   {"n": "Hansaplast Sprühpflaster", "s": "طبقة واقية من بخاخ", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "لاصقة تُرشّ؟ تناسبني، فهي سريعة.", "h": "للجروح الجافة فقط", "x": "تثبت هذه الطبقة على الخدوش الصغيرة الجافة. ولا توضع على جروح رطبة."},
   {"n": "Tyrosur Wundheilgel", "s": "جل، تيروثريسين", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "جل؟ سينتهي على مقود الدراجة.", "h": "ضد التهاب غير موجود", "x": "هذا الجل للجروح الصغيرة قليلة الرطوبة التي التهبت بالبكتيريا. أما جرحه فحديث، ويكفيه اليوم الشطف والتغطية."}]}},

 {mech:"verband",data:{kicker:"المشهد 5 · ذراعه على قطعة قماش نظيفة",
  title:"أعالج الجرح هنا والآن.",
  intro:HV43_IMG.e,
  p:30,
  teile:[{"name": "الشطف", "say": "اشطف الرمل من الجرح بإصبعك.", "hello": {"k": "بارد! لكنه منعش."}}, {"name": "التجفيف", "say": "ربّت على الجلد حول الجرح فقط حتى يجف. واترك الجرح نفسه.", "hello": {"i": "أدّى بخاخ الجروح عمله. جفّف الجلد الآن، وإلا لن تثبت أي لاصقة."}}, {"name": "المقاس", "say": "اسحب اللاصقة المناسبة إلى فوق الجرح.", "hello": {"k": "أيها نأخذ؟ الصغيرة تبدو لطيفة."}}, {"name": "اللصق", "say": "انزع الورقة أولاً. ثم مرّر إصبعك على الحافة لتثبت.", "hello": {"k": "على مهلك، حسناً؟"}}],
  sauber:{"i": "لم تبقَ حبة رمل واحدة. والآن رشّة قصيرة من بخاخ الجروح."},
  aua:{"k": "آي! ليس هنا.", "i": "ربّت على الجلد بجانب الجرح فقط."},
  trocken:{"i": "جفّ الجلد. هنا تثبت اللاصقة."},
  klein:{"i": "صغيرة جداً. اللاصق يقع على الجرح ويفتحه من جديد عند نزعها."},
  gross:{"i": "كبيرة جداً. تتجعّد، ويدخل الوسخ من حافتها."},
  passt:{"i": "مناسبة. حولها من كل جانب حافة من الجلد السليم."},
  papier:{"i": "نُزعت الورقة. مرّر إصبعك الآن مرة حول الحافة."},
  fest:{"k": "لا أكاد أشعر بها. هل أركب بها الدراجة؟"},
  zeig:"أرني الحركة",
  okH:"جرح معالَج جيداً",
  expl:"<ul class=\"vb-li\"><li>الشطف أولاً: يجب أن يخرج الرمل والوسخ. وإن لم يخرج، فالجرح يحتاج إلى طبيب.</li><li>نجفف الجلد حول الجرح فقط، ولا نفرك الجرح.</li><li>اللاصقة أكبر من الجرح، والمادة اللاصقة على جلد سليم.</li><li>تبقى حتى أربعة أيام. وإذا احمرّ المكان أو سخن أو نبض، يذهب إلى الطبيب.</li></ul>",
  geo:PCG43_GEO,
  bilder:PCG43_BILDER}},

 {mech:"gespraech",data:{kicker:"المشهد 6 · يعيد الطرد إلى تحت ذراعه",
  merk:{"k": "ما أعرفه", "z": [["الجرح", "نظيف ومغطى"], ["السقوط", "على طريق رملي", 1], ["آخر تطعيم ضد الكزاز", "غير معروف", 1]]},
  title:"بماذا أنصحه؟",
  hint:"أسأله: «متى كان آخر تطعيم لك ضد الكزاز (Tetanus)؟» – «لا أعرف. في المدرسة؟ كانوا يعطوننا معه حلوى.»",
  visual:{seq:[{img:HV43_IMG.impfpass, ms:1800},{img:HV43_IMG.f, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«اتصل بطبيبك اليوم. مع وسخ في الجرح يجب أن يكون التطعيم حديثاً.»",p:35,tr:8,ok:true,img:HV43_IMG.talk,a:"يُخرج هاتفه. «هل ما زالوا يعطون الحلوى؟»",h:"فكّرتَ في الخطر الذي لا يُرى",x:"جراثيم الكزاز تعيش في التراب وتدخل من الجروح الصغيرة أيضاً. ومع الجروح المتّسخة يُجدَّد التطعيم بعد خمسة أعوام. وما دام لا يعرف، فالعيادة تقرر اليوم، لا الأسبوع القادم."},
   {t:"«ابحث عن دفتر التطعيم في العطلة. وبعد عشرة أعوام تجدّد التطعيم.»",p:15,tr:-2,img:HV43_IMG.neutral,a:"«في العطلة. لا بد أنه في القبو.»",h:"فكرة صحيحة ومتأخرة",x:"عشرة أعوام تصح من دون إصابة. ومع الوسخ في الجرح هي خمسة، والتطعيم يكون دون تأخير. واليوم هو الثلاثاء."},
   {t:"«الكزاز يأتي من المسامير الصدئة فقط. واللاصقة تحميك الآن حماية كاملة.»",p:0,tr:-30,img:HV43_IMG.happy,a:"«الحمد لله. أكره الحقن.»",h:"المشكلة ليست في المسمار",x:"الخطر ليس من الصدأ بل من التراب. واللاصقة تمنع الوسخ الجديد. أما الجراثيم التي دخلت من قبل فلا يحمي منها إلا التطعيم.",gefahr:true,schaden:"لا يأخذ التطعيم. وبعد عشرة أيام يتيبّس فكّه، ويدخل العناية المركزة."},
   {t:"«إذن اذهب الآن فوراً إلى الطوارئ، فالأمر لا يحتمل أي تأخير.»",p:5,tr:-4,img:HV43_IMG.upset,a:"«مع صفارة الإسعاف؟ بسبب بطّة؟»",h:"قلق صحيح ومكان خاطئ",x:"التطعيم اليوم صحيح، لكن عيادة طبيبه تكفي. وفي الطوارئ سينتظر طويلاً بسحجة معالَجة. وتبقى الطوارئ هي الحل إن لم يصل اليوم إلى أحد غيرها."}]}},

 {mech:"comic",data:{kicker:"المشهد 7 · بعد أسبوع",
  title:"ماذا كان في الطرد إذن؟",
  cta:"انتهى ←",
  bubbles:[
   {"who": "أنا", "txt": "قبل أسبوع، قبيل الحادية عشرة. يقرع السيد Sommerfeld جرس أحد البيوت. الطرد بلا خدش، وعلى ذراعه لاصقة."},
   {"who": "أنا", "txt": "اليوم في الصيدلية. يُري ذراعه: وردية وملساء وشبه ملتئمة."},
   {"who": "الزبون", "txt": "وأخذتُ التطعيم أيضاً. لكن الحلوى اشتريتها بنفسي."},
   {"who": "الزبون", "txt": "وهل تعرف ماذا كان في الطرد؟ واقيات للمرفقين!"},
   {"who": "أنا", "txt": "طلب واحدة لنفسه أيضاً. وغداً يوصلها إلى نفسه بنفسه."}],
  visual:{seq:[{img:HV43_IMG.g, ms:4540},{img:HV43_IMG.h, ms:4976},{img:HV43_IMG.ellbogen, ms:988},{img:HV43_IMG.i, ms:988},{img:HV43_IMG.j, ms:1800}]}}}
  ]
};
