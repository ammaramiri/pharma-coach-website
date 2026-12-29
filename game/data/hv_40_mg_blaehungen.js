/* Rechtsstand und Gueltigkeit (U-207): fachlich geprueft am 26.12.2026 laut FALL_HV_40, Fachlicher Kern. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_40_mg_blaehungen"]={rechtsstand:"2026-12-26",gueltigBis:"2028-12-31"};
/* Quellen (aus FALL_HV_40, Fachlicher Kern):
   - aponet.de
   - Verbraucherzentrale Hamburg (13.08.2025)
   - Stiftung Warentest
   - Gebrauchsinformation Lefax und Lefax extra
   - Gebrauchsinformation Kohle-Compretten
   - apotheken.de
*/
/* =====================================================================
   HV-TISCH · CUS040 · mg_blaehungen · Der Yogalehrer
   Blähungen beim Yogalehrer, der zuckerfrei lebt: Zuckeraustauschstoffe in
   Kaugummi und Riegeln, Kohle und Lamotrigin, Simeticon gut zerkaut.
   Inhalt: 02_Fallsammlungen/FALL_HV_40_blaehungen_v1.md, von Ammar
   abgenommen (26.12.2026). Wortgetreu übernommen, nur Felder umgesetzt.
   Punkte: ask3 40 · gespraech 45 · mcq 50 · gespraech 35 · truefalse 30 = 200.
   mcq: 1 von höchstens 3. Gefahr: S3 C, S4 C, S5 C. Keine neue Mechanik.
   Situation (Text unter dem Bild) steht im Feld hint. Comics: Bildfolge
   im Takt der Sprechblasen.
   27.12.2026: Schritt 4 ist jetzt ein Regal (shelf, 6 Packungen) statt mcq
   (Auftrag HV-Tisch, AUFTRAG_Technik_Regale_HV33_bis_HV41).
===================================================================== */

var HV40_IMG = {
  a:"assets/PCG_SCN_CUS040_A_STUDIO_v001.webp",
  b:"assets/PCG_SCN_CUS040_B_ENTRANCE_v001.webp",
  c:"assets/PCG_SCN_CUS040_C_COUNTER_v001.webp",
  d:"assets/PCG_SCN_CUS040_D_TASCHE_v001.webp",
  e:"assets/PCG_SCN_CUS040_E_NACHBAR_v001.webp",
  f:"assets/PCG_SCN_CUS040_F_LUPE_v001.webp",
  g:"assets/PCG_SCN_CUS040_G_UMKLEIDE_v001.webp",
  h:"assets/PCG_SCN_CUS040_H_STILLE_v001.webp",
  i:"assets/PCG_SCN_CUS040_I_KRAUSE_v001.webp",
  j:"assets/PCG_SCN_CUS040_J_ADRESSE_v001.webp",
  kaugummi:"assets/PCG_DET_CUS040_01_KAUGUMMI_v001.webp",
  kautab:"assets/PCG_DET_CUS040_02_KAUTABLETTE_v001.webp",
  limo:"assets/PCG_DET_CUS040_03_LIMO_v001.webp",
  plan:"assets/PCG_DET_CUS040_04_PLAN_v001.webp",
  neutral:"assets/PCG_CU_CUS040_P04_CU-NEUTRAL_v001.webp",
  talk:"assets/PCG_CU_CUS040_P05_CU-TALK_v001.webp",
  happy:"assets/PCG_CU_CUS040_P06_CU-HAPPY_v001.webp",
  upset:"assets/PCG_CU_CUS040_P07_CU-EMBARRASSED_v001.webp"
};

TOPICS.mg_blaehungen = {
  persona:"yoga", cus:"CUS040",
  de:"Etwas gegen Luft im Bauch. Etwas Starkes.", en:"Something for wind in the belly. Something strong.", ar:"أريد شيئاً لغازات البطن. شيئاً قوياً.",
  tag:"HV",
  banner:"assets/PCG_CARD_CUS040_v001.webp",
  sub:{de:"HV-Tisch · Blähungen", en:"Counter · Wind", ar:"الكاونتر · الغازات"},
  badges:[],

/* ============================== DEUTSCH ============================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Mittwoch, 19:05",
  title:"Die lauteste Stille der Stadt",
  cta:"Weiter →",
  bubbles:[
   {"who": "Ich", "txt": "Ein Yogastudio in Frankfurt. Zwanzig Menschen liegen mit geschlossenen Augen auf ihren Matten. Vollkommene Stille. Dann ein langes, tiefes Grollen. Alle öffnen ein Auge."},
   {"who": "Ich", "txt": "Eine Stunde später in der Apotheke. Herr Wolters, die Matte unter dem Arm, wartet, bis niemand mehr zuhört."},
   {"who": "Kunde", "txt": "Etwas gegen Luft im Bauch. Etwas Starkes. Meine Schüler entspannen sich nicht mehr, sie warten."}],
  visual:{seq:[{img:HV40_IMG.a, ms:6886},{img:HV40_IMG.b, ms:4278},{img:HV40_IMG.c, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Szene 2 · Er atmet tief ein. Vorsichtig.",
  title:"Das Thema ist ihm peinlich. Wähle die drei Fragen, die weiterhelfen.",
  scene:HV40_IMG.c,
  hint:"Fragen übrig: {n}.",
  pick:3,
  goodVal:10,
  okH:"Die richtigen Fragen gestellt",
  badH:"Wichtige Fragen fehlen",
  questions:[
   {"q": "Hat sich bei Ihrem Essen etwas geändert?", "a": "„Ja! Ich lebe jetzt völlig ohne Zucker.“", "val": 20},
   {"q": "Seit wann haben Sie diese Beschwerden?", "a": "„Seit drei Wochen. Vorher nie.“", "val": 10},
   {"q": "Blut im Stuhl, Fieber, Gewichtsverlust?", "a": "„Nein, nichts davon. Nur Luft und Geräusche.“", "val": 10},
   {"q": "Haben Sie es mit Entspannung versucht?", "a": "„Ich bin Yogalehrer.“", "val": 0},
   {"q": "Welche Übung ist denn am lautesten?", "a": "„Der herabschauende Hund. Fragen Sie nicht.“", "val": 0},
   {"q": "Wie viele Leute kommen in Ihren Kurs?", "a": "„Zwanzig. Noch.“", "val": 0}],
  expl:"Neue Beschwerden seit drei Wochen und seit drei Wochen anderes Essen: Das passt zu gut zusammen, um Zufall zu sein. Die Warnzeichen fragst du immer ab, denn mit ihnen wäre es ein Fall für den Arzt. Die übrigen Fragen machen ihn nur verlegen."}},

 {mech:"gespraech",data:{kicker:"Szene 3 · Herr Wolters, 44",
  merk:{"k": "Was ich weiß", "z": [["In seiner Tasche", "zuckerfreier Kaugummi, 15 Stück am Tag", 1], ["Dazu", "täglich zwei Proteinriegel „ohne Zucker“", 1], ["Zutaten", "Sorbit, Xylit, Maltit"]]},
  title:"Was sage ich ihm?",
  hint:"Er legt alles stolz auf den Tresen. „Sehen Sie? Kein Gramm Zucker. Am Essen kann es also nicht liegen.“",
  visual:{seq:[{img:HV40_IMG.d, ms:1800},{img:HV40_IMG.kaugummi, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Doch. Der Zuckerersatz darin macht die Luft. Lassen Sie beides zwei Wochen weg.“",p:45,tr:8,ok:true,img:HV40_IMG.upset,a:"Er starrt auf den Kaugummi in seiner Hand. „Der Feind war in meiner Tasche.“",h:"Den Auslöser gefunden",x:"Sorbit, Xylit und Maltit nimmt der Darm schlecht auf. Die Bakterien im Dickdarm machen daraus Gas. Zwei Wochen ohne sind der einfachste Test, und er kostet nichts."},
   {t:"„Das liegt am Kauen, da schluckt man viel Luft. Essen Sie lieber nur die Riegel.“",p:15,tr:-2,img:HV40_IMG.neutral,a:"„Nur noch Riegel. Das schaffe ich.“",h:"Eine Hälfte stimmt",x:"Beim Kauen schluckt man wirklich Luft. Aber in den Riegeln steckt Maltit, und das bläht genauso. Du hast ihm den halben Auslöser gelassen."},
   {t:"„Dann ist wohl Ihr Darm träge. Ein Abführmittel am Abend bringt alles in Gang.“",p:0,tr:-30,img:HV40_IMG.talk,a:"„Morgen um sieben habe ich Frühkurs. Passt das?“",h:"Abführmittel ohne Verstopfung",x:"Von Verstopfung hat er nichts gesagt. Zuckeraustauschstoffe wirken in größeren Mengen schon allein abführend. Ein Abführmittel obendrauf verschlimmert alles.",gefahr:true,schaden:"Sorbit wirkt selbst abführend, das Mittel kommt noch dazu. Um sieben Uhr liegt er mit Krämpfen und Durchfall im Bad statt auf der Matte."},
   {t:"„Das sind bestimmt Kohl und Bohnen. Streichen Sie das Gemüse für zwei Wochen ganz.“",p:5,tr:-4,img:HV40_IMG.neutral,a:"„Aber ich esse doch gar keinen Kohl.“",h:"Der übliche Verdächtige",x:"Kohl und Bohnen blähen, das stimmt. Aber der Beweis liegt vor dir auf dem Tresen, und du hast ihn nicht gelesen."}]}},

 {mech:"shelf",data:{kicker:"Szene 4 · Eine Frage stelle ich immer noch",
  merk:{"k": "Was ich weiß", "z": [["Dauermedikament", "Lamotrigin 1-0-1, seit acht Jahren kein Anfall", 1], ["Lefax zu Hause", "leer, er hat es immer im Ganzen geschluckt", 1], ["Nächster Kurs", "morgen, 18 Uhr"]]},
  title:"Was bekommt er für die nächsten Tage?",
  hint:"„Geben Sie mir Kohletabletten“, sagt er. Ich frage: „Nehmen Sie regelmäßig etwas ein?“ – „Nur Lamotrigin, gegen Epilepsie. Warum?“",
  scene:HV40_IMG.e,
  wer:"Kunde",
  boxes:[
   {"n": "Lefax", "s": "Kautabletten, Simeticon", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "Zerkauen? Ich dachte, die schluckt man!", "h": "Das richtige Mittel, richtig erklärt", "x": "Zu den Mahlzeiten und gut zerkaut: Simeticon lässt den Schaum im Darm zerfallen, und das Gas kann entweichen. Es geht nicht ins Blut und stört sein Lamotrigin nicht. Der Auslöser muss trotzdem weg."},
   {"n": "Iberogast Classic", "s": "Tropfen, neun Heilpflanzen, mit Alkohol", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "Das riecht nach Kräuterschnaps. Vor dem Yoga?", "h": "Möglich, aber nicht das Einfachste", "x": "Die Tropfen sind auch bei Blähungen zugelassen. Sie enthalten aber Alkohol und Schöllkraut, das der Leber schaden kann. Wer jeden Tag Tabletten gegen Epilepsie nimmt, fährt mit Simeticon einfacher."},
   {"n": "Kohle-Compretten", "s": "Tabletten, medizinische Kohle", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "Wusste ich es doch! Mein Nachbar hatte recht.", "gefahr": true, "schaden": "Die Kohle bindet auch das Lamotrigin. Einige Tage später hat er mitten im Kurs den ersten Anfall seit acht Jahren.", "h": "Kohle bindet mehr als Luft", "x": "Kohle ist bei Durchfall zugelassen, nicht bei Blähungen. Sie soll nicht zusammen mit anderen Arzneimitteln genommen werden, weil deren Wirkung abnehmen kann. Bei einem Mittel gegen Epilepsie ist das gefährlich."},
   {"n": "Fenchel-Anis-Kümmel-Tee", "s": "Arzneitee, Filterbeutel", "col": "#16B8A6", "p": 15, "tr": -2, "echo": "Eine Kanne? Und dann eine Stunde Kopfstand?", "h": "Sanft, aber zu wenig", "x": "Der Tee kann entblähen und passt gut dazu. Allein ist er schwach, und eine ganze Kanne direkt vor der Stunde macht den Bauch erst richtig voll."},
   {"n": "Buscopan plus", "s": "Tabletten gegen Krämpfe, mit Paracetamol", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Weh tut es nicht. Es ist nur laut.", "h": "Gegen Schmerzen, die er nicht hat", "x": "Es ist für krampfartige Schmerzen im Bauch gedacht. Er hat keine Schmerzen, er hat Luft. Und die bleibt."},
   {"n": "LactoStop", "s": "Tabletten, Lactase", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Aber Milch vertrage ich doch prima.", "h": "Der falsche Zucker", "x": "Lactase spaltet Milchzucker. Sein Auslöser sind Sorbit, Xylit und Maltit, und gegen die hilft das Enzym nicht."}]}},

 {mech:"gespraech",data:{kicker:"Szene 5 · Er plant schon den nächsten Einkauf",
  merk:{"k": "Was ich weiß", "z": [["Zucker", "möchte er weiter meiden"], ["Zero-Limo", "Süßstoff und viel Kohlensäure", 1], ["Zuckerfreie Pastillen", "Isomalt und Sorbit", 1]]},
  title:"Welchen Rat gebe ich ihm mit?",
  hint:"„Gut, kein Kaugummi“, sagt er. „Dann vor dem Kurs eben Zero-Limo und zuckerfreie Pastillen. Das geht doch?“",
  visual:{seq:[{img:HV40_IMG.kautab, ms:1800},{img:HV40_IMG.limo, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Lesen Sie die Zutaten: Sorbit, Xylit, Maltit und Isomalt meiden, Sprudel auch.“",p:35,tr:8,ok:true,img:HV40_IMG.talk,a:"Er dreht die Packung um und kneift die Augen zusammen. „Da steht es ja. Ganz klein.“",h:"Eine Regel, die er behält",x:"Jetzt kann er jedes Produkt selbst prüfen. Süßstoffe wie Saccharin sind kein Problem, die Kohlensäure in der Limo schon. Wasser ohne Sprudel oder Tee sind vor dem Kurs besser."},
   {t:"„Die Limo ist in Ordnung, da ist nur Süßstoff drin. Lassen Sie die Pastillen weg.“",p:15,tr:-2,img:HV40_IMG.happy,a:"„Also Limo. Eine große, bitte.“",h:"Süßstoff richtig, Sprudel vergessen",x:"Süßstoff bläht nicht, das hast du gut unterschieden. Aber mit jeder Limo trinkt er Kohlensäure, und die will auch wieder hinaus. In der stillsten Übung."},
   {t:"„Essen Sie am Kurstag einfach gar nichts. Ein leerer Bauch macht keine Geräusche.“",p:0,tr:-30,img:HV40_IMG.happy,a:"„Fasten! Dass ich darauf nicht gekommen bin.“",h:"Hungern ist keine Therapie",x:"Ein leerer Bauch knurrt erst recht. Wer den ganzen Tag nichts isst und dann Sport treibt, riskiert einen Kreislaufkollaps. Es geht um wenige Zutaten, nicht um das Essen.",gefahr:true,schaden:"Er unterrichtet nach einem ganzen Tag ohne Essen. Beim Kopfstand wird ihm schwarz vor Augen, und er stürzt."},
   {t:"„Essen Sie doch wieder ganz normal Zucker. Damit hatten Sie ja nie Probleme.“",p:5,tr:-4,img:HV40_IMG.upset,a:"„Und meine guten Vorsätze?“",h:"Das Ziel des Kunden übergangen",x:"Es würde wohl helfen. Aber er will weniger Zucker essen, und das ist vernünftig. Er braucht dafür nur die richtigen Produkte."}]}},

 {mech:"truefalse",data:{kicker:"Szene 6 · Seine Schüler geben auch Ratschläge",
  title:"Er liest mir die Tipps aus der Umkleide vor. Was stimmt?",
  visual:{seq:[{img:HV40_IMG.f, ms:1800},{img:HV40_IMG.g, ms:1800},{img:HV40_IMG.plan, ms:1800}]},
  trueLabel:"Stimmt",
  falseLabel:"Stimmt nicht",
  okH:"Tipps gut sortiert",
  badH:"Da war ein falscher Tipp dabei",
  items:[
   {"t": "Simeticon geht ins Blut und macht müde.", "ok": false, "why": "Es bleibt im Darm und wirkt nur dort. Müde macht es nicht."},
   {"t": "Eine Kautablette soll man gut zerkauen.", "ok": true, "why": "Nur zerkaut verteilt sie sich gut und kann den Schaum auflösen."},
   {"t": "Süßstoff und Sorbit blähen genau gleich.", "ok": false, "why": "Süßstoffe wie Saccharin blähen nicht. Zuckeraustauschstoffe wie Sorbit schon."},
   {"t": "Manche Packungen warnen selbst vor Sorbit.", "ok": true, "why": "Bei mehr als zehn Prozent steht dort: „Kann bei übermäßigem Verzehr abführend wirken.“ Meist sehr klein."},
   {"t": "Nach Wochen ohne Besserung geht man zum Arzt.", "ok": true, "why": "Dann kann etwas anderes dahinterstecken, zum Beispiel eine Unverträglichkeit. Das klärt der Arzt."},
   {"t": "Starke Schmerzen mit Erbrechen wartet man ab.", "ok": false, "why": "Plötzliche Blähungen mit Erbrechen und Bauchschmerzen gehören sofort zum Arzt."}],
  expl:"Der Plan passt auf einen Zettel: zwei Wochen ohne Zuckerersatz und Sprudel, Simeticon gut zerkaut zum Essen. Wird es nicht besser, geht er zum Arzt."}},

 {mech:"comic",data:{kicker:"Szene 7 · Zwei Wochen später",
  title:"Endlich Stille",
  cta:"Fertig →",
  bubbles:[
   {"who": "Ich", "txt": "Das Yogastudio. Alle liegen still. Herr Wolters sitzt im Schneidersitz und lächelt selig. Kein Laut."},
   {"who": "Ich", "txt": "Dann ein langes, tiefes Grollen. Alle öffnen ein Auge und schauen zu Herrn Wolters. Er zeigt langsam nach hinten links, auf einen älteren Herrn, der an die Decke schaut."},
   {"who": "Ich", "txt": "In der Apotheke. Herr Wolters, strahlend: „Ich war es nicht! Es war Herr Krause. Hinten links.“"},
   {"who": "Ich", "txt": "Er legt eine Packung zuckerfreien Kaugummi auf den Tresen. „Die lag neben seiner Matte. Ich habe ihm Ihre Adresse gegeben.“"},
   {"who": "Ich", "txt": "Die beste Übung für seinen Bauch war, das Kleingedruckte zu lesen."}],
  visual:{seq:[{img:HV40_IMG.h, ms:4540},{img:HV40_IMG.i, ms:6386},{img:HV40_IMG.j, ms:1800}]}}}
  ],

/* ============================== ENGLISH ============================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · Wednesday, 7:05 pm",
  title:"The loudest silence in town",
  cta:"Next →",
  bubbles:[
   {"who": "Me", "txt": "A yoga studio in Frankfurt. Twenty people lie on their mats with their eyes closed. Perfect silence. Then a long, deep rumble. Everyone opens one eye."},
   {"who": "Me", "txt": "One hour later in the pharmacy. Mr Wolters, his mat under his arm, waits until nobody is listening any more."},
   {"who": "Customer", "txt": "Something for wind in the belly. Something strong. My students don't relax any more, they wait."}],
  visual:{seq:[{img:HV40_IMG.a, ms:6240},{img:HV40_IMG.b, ms:4312},{img:HV40_IMG.c, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Scene 2 · He takes a deep breath. Carefully.",
  title:"The topic embarrasses him. Choose the three questions that help.",
  scene:HV40_IMG.c,
  hint:"Questions left: {n}.",
  pick:3,
  goodVal:10,
  okH:"The right questions",
  badH:"Important questions missing",
  questions:[
   {"q": "Has anything changed in what you eat?", "a": "\"Yes! I now live completely without sugar.\"", "val": 20},
   {"q": "How long have you had these symptoms?", "a": "\"For three weeks. Never before.\"", "val": 10},
   {"q": "Blood in the stool, fever, weight loss?", "a": "\"No, none of that. Just wind and noises.\"", "val": 10},
   {"q": "Have you tried some relaxation for it?", "a": "\"I'm a yoga teacher.\"", "val": 0},
   {"q": "Which of your exercises is the loudest?", "a": "\"Downward-facing dog. Don't ask.\"", "val": 0},
   {"q": "How many people come to your classes?", "a": "\"Twenty. For now.\"", "val": 0}],
  expl:"New symptoms for three weeks and different food for three weeks: that fits too well to be chance. You always ask about the warning signs, because with them it would be a case for the doctor. The other questions only embarrass him."}},

 {mech:"gespraech",data:{kicker:"Scene 3 · Mr Wolters, 44",
  merk:{"k": "What I know", "z": [["In his bag", "sugar-free chewing gum, 15 pieces a day", 1], ["Plus", "two \"no sugar\" protein bars daily", 1], ["Ingredients", "sorbitol, xylitol, maltitol"]]},
  title:"What do I tell him?",
  hint:"He proudly puts everything on the counter. \"You see? Not a gram of sugar. So it can't be the food.\"",
  visual:{seq:[{img:HV40_IMG.d, ms:1800},{img:HV40_IMG.kaugummi, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"It can. The sugar substitute makes the wind. Leave out both for two weeks.\"",p:45,tr:8,ok:true,img:HV40_IMG.upset,a:"He stares at the gum in his hand. \"The enemy was in my bag.\"",h:"Found the trigger",x:"The gut absorbs sorbitol, xylitol and maltitol poorly. The bacteria in the large intestine turn them into gas. Two weeks without them is the simplest test, and it costs nothing."},
   {t:"\"It's the chewing, you swallow a lot of air. Better to eat only the bars now.\"",p:15,tr:-2,img:HV40_IMG.neutral,a:"\"Only bars from now on. I can do that.\"",h:"Half of it is right",x:"You really do swallow air when chewing. But the bars contain maltitol, and that causes just as much wind. You left him half of the trigger."},
   {t:"\"Then your bowel must be sluggish. A laxative at night gets everything moving.\"",p:0,tr:-30,img:HV40_IMG.talk,a:"\"I have an early class at seven tomorrow. Is that all right?\"",h:"A laxative without constipation",x:"He said nothing about constipation. In larger amounts sugar alcohols already have a laxative effect of their own. A laxative on top makes everything worse.",gefahr:true,schaden:"Sorbitol is a laxative itself, and now the medicine comes on top. At seven o'clock he is in the bathroom with cramps and diarrhoea instead of on his mat."},
   {t:"\"It must be cabbage and beans. Cut out all your vegetables for two weeks.\"",p:5,tr:-4,img:HV40_IMG.neutral,a:"\"But I don't eat any cabbage.\"",h:"The usual suspect",x:"Cabbage and beans do cause wind, that is true. But the evidence is lying on the counter in front of you, and you did not read it."}]}},

 {mech:"shelf",data:{kicker:"Scene 4 · There is one question I always ask",
  merk:{"k": "What I know", "z": [["Regular medicine", "lamotrigine 1-0-1, no seizure for eight years", 1], ["Lefax at home", "finished, he always swallowed it whole", 1], ["Next class", "tomorrow, 6 pm"]]},
  title:"What does he get for the next few days?",
  hint:"\"Give me charcoal tablets,\" he says. I ask: \"Do you take anything regularly?\" – \"Only lamotrigine, for epilepsy. Why?\"",
  scene:HV40_IMG.e,
  wer:"Customer",
  boxes:[
   {"n": "Lefax", "s": "chewable tablets, simeticone", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "Chewed? I thought you swallow them!", "h": "The right product, explained properly", "x": "With meals and chewed well: simeticone makes the foam in the gut collapse, and the gas can escape. It does not enter the blood and does not disturb his lamotrigine. The trigger still has to go."},
   {"n": "Iberogast Classic", "s": "drops, nine medicinal plants, with alcohol", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "That smells like herbal schnapps. Before yoga?", "h": "Possible, but not the simplest", "x": "The drops are licensed for wind too. But they contain alcohol and greater celandine, which can harm the liver. For someone on daily epilepsy tablets, simeticone is the simpler choice."},
   {"n": "Kohle-Compretten", "s": "tablets, medicinal charcoal", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "I knew it! My neighbour was right.", "gefahr": true, "schaden": "The charcoal binds the lamotrigine too. A few days later, in the middle of a class, he has his first seizure in eight years.", "h": "Charcoal binds more than wind", "x": "Charcoal is licensed for diarrhoea, not for wind. It should not be taken together with other medicines, because their effect can decrease. With a medicine for epilepsy that is dangerous."},
   {"n": "Fennel, aniseed and caraway tea", "s": "medicinal tea, bags", "col": "#16B8A6", "p": 15, "tr": -2, "echo": "A whole pot? And then an hour of headstands?", "h": "Gentle, but too little", "x": "The tea can relieve wind and is a good addition. On its own it is weak, and a whole pot right before class only fills the belly up."},
   {"n": "Buscopan plus", "s": "tablets for cramps, with paracetamol", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "It doesn't hurt. It's just loud.", "h": "For pain he doesn't have", "x": "It is meant for cramping pain in the belly. He has no pain, he has wind. And that stays."},
   {"n": "LactoStop", "s": "tablets, lactase", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "But I'm fine with milk.", "h": "The wrong sugar", "x": "Lactase breaks down milk sugar. His triggers are sorbitol, xylitol and maltitol, and the enzyme does nothing against those."}]}},

 {mech:"gespraech",data:{kicker:"Scene 5 · He is already planning his next shopping trip",
  merk:{"k": "What I know", "z": [["Sugar", "he wants to keep avoiding it"], ["Zero lemonade", "sweetener and lots of fizz", 1], ["Sugar-free pastilles", "isomalt and sorbitol", 1]]},
  title:"What advice do I give him?",
  hint:"\"Fine, no chewing gum,\" he says. \"Then zero lemonade and sugar-free pastilles before class. That's all right, isn't it?\"",
  visual:{seq:[{img:HV40_IMG.kautab, ms:1800},{img:HV40_IMG.limo, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"Read the label: avoid sorbitol, xylitol, maltitol and isomalt, and fizz too.\"",p:35,tr:8,ok:true,img:HV40_IMG.talk,a:"He turns the pack over and squints. \"There it is. In tiny print.\"",h:"A rule he will remember",x:"Now he can check every product himself. Sweeteners such as saccharin are no problem, but the fizz in the lemonade is. Still water or tea is better before class."},
   {t:"\"The lemonade is fine, it only has sweetener in it. Leave out the pastilles.\"",p:15,tr:-2,img:HV40_IMG.happy,a:"\"Lemonade it is. A large one, please.\"",h:"Right on sweetener, forgot the fizz",x:"Sweetener does not cause wind; you told the two apart well. But with every lemonade he drinks carbon dioxide, and that wants to get out again. During the quietest exercise."},
   {t:"\"Just don't eat anything on class days. An empty belly doesn't make any noise.\"",p:0,tr:-30,img:HV40_IMG.happy,a:"\"Fasting! Why didn't I think of that?\"",h:"Going hungry is not a therapy",x:"An empty belly growls even more. Anyone who eats nothing all day and then exercises risks collapsing. This is about a few ingredients, not about food.",gefahr:true,schaden:"He teaches after a whole day without food. In a headstand everything goes black, and he falls."},
   {t:"\"Just go back to eating normal sugar. You never had any problems with that.\"",p:5,tr:-4,img:HV40_IMG.upset,a:"\"And my good intentions?\"",h:"Ignored the customer's goal",x:"It would probably help. But he wants to eat less sugar, and that is sensible. All he needs is the right products."}]}},

 {mech:"truefalse",data:{kicker:"Scene 6 · His students give advice too",
  title:"He reads me the tips from the changing room. What is true?",
  visual:{seq:[{img:HV40_IMG.f, ms:1800},{img:HV40_IMG.g, ms:1800},{img:HV40_IMG.plan, ms:1800}]},
  trueLabel:"True",
  falseLabel:"Not true",
  okH:"Tips sorted well",
  badH:"There was a bad tip among them",
  items:[
   {"t": "Simeticone enters the blood and makes you tired.", "ok": false, "why": "It stays in the gut and works only there. It does not make you tired."},
   {"t": "A chewable tablet should be chewed well.", "ok": true, "why": "Only when chewed does it spread well and dissolve the foam."},
   {"t": "Sweetener and sorbitol cause equal wind.", "ok": false, "why": "Sweeteners such as saccharin do not cause wind. Sugar alcohols such as sorbitol do."},
   {"t": "Some packs carry their own sorbitol warning.", "ok": true, "why": "Above ten per cent they say that excessive consumption may have a laxative effect. Usually in very small print."},
   {"t": "After weeks without improvement, see a doctor.", "ok": true, "why": "Something else may be behind it, for example an intolerance. The doctor finds out."},
   {"t": "With severe pain and vomiting, just wait.", "ok": false, "why": "Sudden bloating with vomiting and abdominal pain has to be seen by a doctor at once."}],
  expl:"The plan fits on one note: two weeks without sugar substitutes and fizz, simeticone chewed well with meals. If it does not get better, he sees a doctor."}},

 {mech:"comic",data:{kicker:"Scene 7 · Two weeks later",
  title:"Silence at last",
  cta:"Done →",
  bubbles:[
   {"who": "Me", "txt": "The yoga studio. Everyone lies still. Mr Wolters sits cross-legged and smiles blissfully. Not a sound."},
   {"who": "Me", "txt": "Then a long, deep rumble. Everyone opens one eye and looks at Mr Wolters. He slowly points to the back left, at an elderly gentleman who is studying the ceiling."},
   {"who": "Me", "txt": "In the pharmacy. Mr Wolters, beaming: \"It wasn't me! It was Mr Krause. Back left.\""},
   {"who": "Me", "txt": "He puts a pack of sugar-free chewing gum on the counter. \"This was next to his mat. I gave him your address.\""},
   {"who": "Me", "txt": "The best exercise for his belly was reading the small print."}],
  visual:{seq:[{img:HV40_IMG.h, ms:4608},{img:HV40_IMG.i, ms:6114},{img:HV40_IMG.j, ms:1800}]}}}
  ],

/* ============================== العربية ============================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · الأربعاء، الساعة 19:05",
  title:"أعلى صمت في المدينة",
  cta:"التالي ←",
  bubbles:[
   {"who": "أنا", "txt": "صالة يوغا في Frankfurt. عشرون شخصاً مستلقون على البُسُط وعيونهم مغمضة. صمت تام. ثم قرقرة طويلة عميقة. فيفتح كل واحد عيناً واحدة."},
   {"who": "أنا", "txt": "بعد ساعة في الصيدلية. السيد Wolters والبساط تحت ذراعه، ينتظر حتى لا يسمعه أحد."},
   {"who": "الزبون", "txt": "أريد شيئاً لغازات البطن. شيئاً قوياً. تلاميذي لم يعودوا يسترخون، بل ينتظرون."}],
  visual:{seq:[{img:HV40_IMG.a, ms:5492},{img:HV40_IMG.b, ms:3292},{img:HV40_IMG.c, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"المشهد 2 · يأخذ نفساً عميقاً. بحذر.",
  title:"الموضوع يحرجه. اختر الأسئلة الثلاثة التي تساعدك.",
  scene:HV40_IMG.c,
  hint:"الأسئلة المتبقية: {n}.",
  pick:3,
  goodVal:10,
  okH:"الأسئلة الصحيحة",
  badH:"تنقص أسئلة مهمة",
  questions:[
   {"q": "هل تغيّر شيء في طعامك مؤخراً؟", "a": "«نعم! أعيش الآن بلا سكر نهائياً.»", "val": 20},
   {"q": "منذ متى تشعر بهذه الأعراض؟", "a": "«منذ ثلاثة أسابيع. ولم أشعر بها من قبل.»", "val": 10},
   {"q": "دم في البراز أو حمّى أو نقص وزن؟", "a": "«لا شيء من هذا. غازات وأصوات فقط.»", "val": 10},
   {"q": "هل جرّبتَ الاسترخاء من قبل؟", "a": "«أنا مدرّب يوغا.»", "val": 0},
   {"q": "أي تمرين عندك هو الأعلى صوتاً؟", "a": "«وضعية الكلب. لا تسألني.»", "val": 0},
   {"q": "كم شخصاً يحضر دروسك عادةً؟", "a": "«عشرون. حتى الآن.»", "val": 0}],
  expl:"أعراض جديدة منذ ثلاثة أسابيع، وطعام مختلف منذ ثلاثة أسابيع: هذا ليس مصادفة. وعلامات الخطر تسأل عنها دائماً، لأن وجودها يعني أن الحالة للطبيب. أما الأسئلة الأخرى فتحرجه فقط."}},

 {mech:"gespraech",data:{kicker:"المشهد 3 · السيد Wolters، ‏44 عاماً",
  merk:{"k": "ما أعرفه", "z": [["في حقيبته", "علكة بلا سكر، 15 قطعة في اليوم", 1], ["ومعها", "لوحا بروتين «بلا سكر» يومياً", 1], ["المكوّنات", "Sorbit وXylit وMaltit"]]},
  title:"ماذا أقول له؟",
  hint:"يضع كل شيء على الطاولة بفخر: «هل ترى؟ ولا غرام سكر. إذن ليس السبب في الطعام.»",
  visual:{seq:[{img:HV40_IMG.d, ms:1800},{img:HV40_IMG.kaugummi, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«بل فيه. بديل السكر هو سبب الغازات. اتركهما أسبوعين.»",p:45,tr:8,ok:true,img:HV40_IMG.upset,a:"يحدّق في العلكة التي في يده. «كان العدو في حقيبتي.»",h:"وجدتَ السبب",x:"الأمعاء تمتص السوربيتول (Sorbit) والكسيليتول (Xylit) والمالتيتول (Maltit) بصعوبة، فتحوّلها بكتيريا القولون إلى غاز. أسبوعان من دونها أبسط اختبار، ولا يكلّف شيئاً."},
   {t:"«السبب هو المضغ، فأنت تبلع هواءً. اكتفِ الآن بالألواح.»",p:15,tr:-2,img:HV40_IMG.neutral,a:"«الألواح فقط. أستطيع ذلك.»",h:"نصف الجواب صحيح",x:"صحيح أن المضغ يُدخل الهواء. لكن في الألواح المالتيتول (Maltit)، وهو يسبب الغازات أيضاً. لقد تركتَ له نصف السبب."},
   {t:"«إذن أمعاؤك كسولة. خذ مليّناً في المساء فيتحرك كل شيء.»",p:0,tr:-30,img:HV40_IMG.talk,a:"«عندي درس غداً في السابعة صباحاً. هل يناسب ذلك؟»",h:"مليّن بلا إمساك",x:"لم يذكر أي إمساك. وبدائل السكر هذه مليّنة وحدها إذا كثرت الكمية. وإضافة مليّن تزيد الأمر سوءاً.",gefahr:true,schaden:"السوربيتول نفسه مليّن، وفوقه الدواء. في السابعة صباحاً يكون في الحمّام مع مغص وإسهال، لا على بساط اليوغا."},
   {t:"«السبب هو الملفوف والفول. اترك كل الخضار مدة أسبوعين.»",p:5,tr:-4,img:HV40_IMG.neutral,a:"«لكنني لا آكل الملفوف أصلاً.»",h:"المتهم المعتاد",x:"صحيح أن الملفوف والفول يسببان الغازات. لكن الدليل موضوع أمامك على الطاولة، ولم تقرأه."}]}},

 {mech:"shelf",data:{kicker:"المشهد 4 · هناك سؤال أطرحه دائماً",
  merk:{"k": "ما أعرفه", "z": [["دواء دائم", "Lamotrigin ‏1-0-1، بلا نوبات منذ ثمانية أعوام", 1], ["‏Lefax في البيت", "انتهى، وكان يبلعه من دون مضغ", 1], ["الدرس القادم", "غداً، الساعة 18"]]},
  title:"ماذا أعطيه للأيام القادمة؟",
  hint:"يقول: «أعطني أقراص الفحم.» فأسأله: «هل تأخذ دواءً بانتظام؟» – «Lamotrigin فقط، للصرع. لماذا؟»",
  scene:HV40_IMG.e,
  wer:"الزبون",
  boxes:[
   {"n": "Lefax", "s": "أقراص للمضغ، سيميتيكون", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "أمضغها؟ ظننت أنها تُبلع!", "h": "دواء صحيح وشرح صحيح", "x": "مع الوجبات وبعد مضغ جيد: يفكك Simeticon الرغوة في الأمعاء، فيخرج الغاز. ولا يدخل إلى الدم ولا يؤثر في Lamotrigin. ومع ذلك يجب أن يزول السبب."},
   {"n": "Iberogast Classic", "s": "قطرات، تسع نباتات طبية، فيها كحول", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "رائحته كشراب أعشاب قوي. قبل اليوغا؟", "h": "ممكن، لكنه ليس الأبسط", "x": "هذه القطرات مرخّصة للغازات أيضاً. لكن فيها كحولاً ونبتة الخطاطيف (Schöllkraut)، وقد تضرّ الكبد. ولمن يأخذ دواء الصرع يومياً يبقى Simeticon أبسط."},
   {"n": "Kohle-Compretten", "s": "أقراص، فحم طبي", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "كنت أعرف! جاري على حق.", "gefahr": true, "schaden": "يربط الفحم دواء Lamotrigin أيضاً. وبعد أيام تصيبه في وسط الدرس أول نوبة منذ ثمانية أعوام.", "h": "الفحم لا يربط الغاز وحده", "x": "الفحم مرخّص للإسهال، لا للغازات. ولا يؤخذ مع أدوية أخرى، لأن مفعولها قد يضعف. ومع دواء للصرع يكون ذلك خطيراً."},
   {"n": "شاي الشمر واليانسون والكراوية", "s": "شاي طبي، أكياس", "col": "#16B8A6", "p": 15, "tr": -2, "echo": "إبريق كامل؟ ثم ساعة وقوفاً على الرأس؟", "h": "لطيف لكنه قليل", "x": "قد يخفف الشاي الغازات، وهو إضافة جيدة. لكنه وحده ضعيف، وإبريق كامل قبل الدرس مباشرة يملأ البطن أكثر."},
   {"n": "Buscopan plus", "s": "أقراص للتشنج، مع الباراسيتامول", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "لا يؤلمني. لكنه عالي الصوت.", "h": "لألم غير موجود", "x": "هو للآلام التشنجية في البطن. وهو لا يتألم، بل عنده غازات. وهذه تبقى."},
   {"n": "LactoStop", "s": "أقراص، لاكتاز", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "لكن الحليب لا يزعجني أبداً.", "h": "السكر الخطأ", "x": "اللاكتاز يفكك سكر الحليب. أما سبب الغازات عنده فهو Sorbit وXylit وMaltit، ولا يفيد هذا الإنزيم معها."}]}},

 {mech:"gespraech",data:{kicker:"المشهد 5 · بدأ يخطط للتسوق القادم",
  merk:{"k": "ما أعرفه", "z": [["السكر", "يريد أن يستمر في تجنّبه"], ["ليموناضة Zero", "مُحلٍّ وغاز كثير", 1], ["أقراص مصّ بلا سكر", "Isomalt وSorbit", 1]]},
  title:"بماذا أنصحه؟",
  hint:"يقول: «حسناً، بلا علكة. إذن أشرب قبل الدرس ليموناضة Zero، وآخذ أقراص مصّ بلا سكر. هذا مناسب، أليس كذلك؟»",
  visual:{seq:[{img:HV40_IMG.kautab, ms:1800},{img:HV40_IMG.limo, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«اقرأ المكوّنات: تجنّب Sorbit وXylit وMaltit وIsomalt والمشروب الغازي.»",p:35,tr:8,ok:true,img:HV40_IMG.talk,a:"يقلب العلبة ويضيّق عينيه. «ها هو مكتوب. بخط صغير جداً.»",h:"قاعدة لا ينساها",x:"يستطيع الآن أن يفحص كل منتج بنفسه. المُحلّيات (Süßstoffe) مثل السكرين ليست مشكلة، أما الغاز في الليموناضة فمشكلة. الماء بلا غاز أو الشاي أفضل قبل الدرس."},
   {t:"«الليموناضة مناسبة، ففيها مُحلٍّ فقط. اترك أقراص المصّ وحدها من الآن فصاعداً.»",p:15,tr:-2,img:HV40_IMG.happy,a:"«ليموناضة إذن. كبيرة من فضلك.»",h:"أصبتَ في المُحلّي ونسيتَ الغاز",x:"المُحلّي لا يسبب الغازات، وقد ميّزتَ بينهما جيداً. لكنه يشرب مع كل ليموناضة غازاً يريد أن يخرج من جديد. وفي أهدأ تمرين."},
   {t:"«لا تأكل أي شيء في يوم الدرس. فالبطن الفارغ لا يُصدر أي صوت أبداً.»",p:0,tr:-30,img:HV40_IMG.happy,a:"«الصيام! كيف لم يخطر هذا ببالي؟»",h:"الجوع ليس علاجاً",x:"البطن الفارغ يقرقر أكثر. ومن لا يأكل طوال اليوم ثم يتمرّن قد يُغمى عليه. المشكلة في مكوّنات قليلة، لا في الطعام كله.",gefahr:true,schaden:"يدرّب بعد يوم كامل بلا طعام. وحين يقف على رأسه تسودّ الدنيا في عينيه ويسقط."},
   {t:"«عُد إلى السكر العادي كما كنت، فلم تكن عندك أي مشكلة معه من قبل.»",p:5,tr:-4,img:HV40_IMG.upset,a:"«وأين ذهبت نيّتي الحسنة؟»",h:"تجاهلتَ هدف الزبون",x:"ربما يفيد ذلك. لكنه يريد أن يقلل السكر، وهذا هدف معقول. لا ينقصه إلا المنتج المناسب."}]}},

 {mech:"truefalse",data:{kicker:"المشهد 6 · تلاميذه أيضاً يعطون النصائح",
  title:"يقرأ لي نصائح سمعها في غرفة الملابس. ما الصحيح منها؟",
  visual:{seq:[{img:HV40_IMG.f, ms:1800},{img:HV40_IMG.g, ms:1800},{img:HV40_IMG.plan, ms:1800}]},
  trueLabel:"صحيح",
  falseLabel:"غير صحيح",
  okH:"ميّزتَ النصائح جيداً",
  badH:"بينها نصيحة خاطئة",
  items:[
   {"t": "يدخل Simeticon إلى الدم ويسبب النعاس.", "ok": false, "why": "يبقى في الأمعاء ويعمل فيها فقط. ولا يسبب النعاس."},
   {"t": "قرص المضغ يجب أن يُمضغ جيداً.", "ok": true, "why": "بالمضغ ينتشر جيداً ويستطيع أن يفكك الرغوة."},
   {"t": "المُحلّيات والسوربيتول سواء في الغازات.", "ok": false, "why": "المُحلّيات مثل السكرين لا تسبب الغازات. أما بدائل السكر مثل السوربيتول (Sorbit) فتسببها."},
   {"t": "بعض العلب تحذّر بنفسها من السوربيتول.", "ok": true, "why": "إذا تجاوزت النسبة عشرة في المئة كُتب عليها أن الإكثار منها قد يسبب الإسهال. وغالباً بخط صغير جداً."},
   {"t": "بعد أسابيع بلا تحسّن يذهب إلى الطبيب.", "ok": true, "why": "فقد يكون السبب شيئاً آخر، مثل عدم تحمّل بعض الأطعمة. والطبيب هو من يحدد ذلك."},
   {"t": "مع الألم الشديد والقيء يكفي الانتظار.", "ok": false, "why": "الانتفاخ المفاجئ مع القيء وألم البطن يستدعي الطبيب فوراً."}],
  expl:"الخطة تكفيها ورقة صغيرة: أسبوعان بلا بدائل السكر ولا مشروبات غازية، وSimeticon مع الطعام ممضوغاً جيداً. وإذا لم يتحسن، يذهب إلى الطبيب."}},

 {mech:"comic",data:{kicker:"المشهد 7 · بعد أسبوعين",
  title:"الصمت أخيراً",
  cta:"انتهى ←",
  bubbles:[
   {"who": "أنا", "txt": "صالة اليوغا. الجميع مستلقون بهدوء. السيد Wolters متربّع ويبتسم بسعادة. لا صوت أبداً."},
   {"who": "أنا", "txt": "ثم قرقرة طويلة عميقة. يفتح كل واحد عيناً واحدة وينظر إلى السيد Wolters. فيشير ببطء إلى الخلف، يساراً، إلى رجل كبير في السن يتأمل السقف."},
   {"who": "أنا", "txt": "في الصيدلية. السيد Wolters مشرق الوجه: «لم أكن أنا! كان السيد Krause. في الخلف يساراً.»"},
   {"who": "أنا", "txt": "يضع علبة علكة بلا سكر على الطاولة. «كانت بجانب بساطه. أعطيته عنوانكم.»"},
   {"who": "أنا", "txt": "أفضل تمرين لبطنه كان قراءة الخط الصغير."}],
  visual:{seq:[{img:HV40_IMG.h, ms:3996},{img:HV40_IMG.i, ms:5230},{img:HV40_IMG.j, ms:1800}]}}}
  ]
};
