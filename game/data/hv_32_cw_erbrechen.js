/* Rechtsstand und Gueltigkeit (U-207): fachlich geprueft am 24.12.2026 laut FALL_HV_32, Fachlicher Kern. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_32_cw_erbrechen"]={rechtsstand:"2026-12-24",gueltigBis:"2027-12-31"};
/* Quellen (aus FALL_HV_32, Fachlicher Kern):
   - Fachinformation Klacid Filmtabletten 250 mg, Abschnitt 4.5 (Stand 07/2025)
   - ebenda, Abschnitte 4.2 und 4.8
   - Fachinformation Novodigal, Abschnitte 4.2 und 4.9 (Stand 08/2024)
   - Fachinformationen Novodigal und Lenoxin (Stand 08/2025)
   - Fachinformation Vomex A Dragees, Abschnitte 4.3 bis 4.5 (Stand 11/2026)
*/
/* =====================================================================
   HV-TISCH · CUS032 · cw_erbrechen · Der Klavierstimmer
   Erbrechen unter Digoxin + Clarithromycin (P-gp-Hemmung): Verdacht auf
   Digoxin-Vergiftung, Gelbsehen, Herzstolpern -> Rettungsdienst.
   Inhalt: 02_Fallsammlungen/FALL_HV_32_erbrechen_v2.md, von Ammar
   abgenommen (24.12.2026). Wortgetreu übernommen, nur Felder umgesetzt.
   Punkte: ask3 40 · gespraech 35 · mcq 60 · gespraech 35 · truefalse 30 = 200.
   mcq: 1 von höchstens 3. Gefahr: S3 C, S4 C, S5 C.
   Keine neue Mechanik. Personen und Orte konstruiert. Keine Markennamen.
   Situation (Text unter dem Bild) steht im Feld hint. Schritt 7: die
   Bildfolge ist auf den Takt der Sprechblasen gerechnet.
===================================================================== */

var HV32_IMG = {
  a:"assets/PCG_SCN_CUS032_A_ENTRANCE_v001.webp",
  b:"assets/PCG_SCN_CUS032_B_COUNTER_v001.webp",
  c:"assets/PCG_SCN_CUS032_C_PACKUNGEN_v001.webp",
  d:"assets/PCG_SCN_CUS032_D_LICHT_v001.webp",
  e:"assets/PCG_SCN_CUS032_E_SCHLUESSEL_v001.webp",
  f:"assets/PCG_SCN_CUS032_F_BERATUNG_v001.webp",
  g:"assets/PCG_SCN_CUS032_G_NACHT_RTW_v001.webp",
  h:"assets/PCG_SCN_CUS032_H_SANITAETER_v001.webp",
  i:"assets/PCG_SCN_CUS032_I_TRAGE_v001.webp",
  j:"assets/PCG_SCN_CUS032_J_NACHT_ABFAHRT_v001.webp",
  pack:"assets/PCG_DET_CUS032_01_PACKUNGEN_v001.webp",
  gelb:"assets/PCG_DET_CUS032_02_GELBSICHT_v001.webp",
  zettel:"assets/PCG_DET_CUS032_03_ZETTEL_v001.webp",
  doku:"assets/PCG_DET_CUS032_04_DOKU_v001.webp",
  neutral:"assets/PCG_CU_CUS032_P04_CU-NEUTRAL_v001.webp",
  talk:"assets/PCG_CU_CUS032_P05_CU-TALK_v001.webp",
  happy:"assets/PCG_CU_CUS032_P06_CU-RELIEVED_v001.webp",
  upset:"assets/PCG_CU_CUS032_P07_CU-WORRIED_v001.webp"
};

TOPICS.cw_erbrechen = {
  persona:"klavier", cus:"CUS032",
  de:"Haben Sie etwas für den Magen?", en:"Do you have something for my stomach?", ar:"هل عندك شيء للمعدة؟",
  tag:"HV",
  banner:"assets/PCG_CARD_CUS032_v001.webp",
  sub:{de:"HV-Tisch · Erbrechen & Übelkeit", en:"Counter · Vomiting & nausea", ar:"الكاونتر · تقيؤ وغثيان"},
  badges:[],

/* ============================== DEUTSCH ============================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Dienstag, 17:40",
  title:"Apotheke in Leipzig-Gohlis, kurz vor Feierabend. Ein großer, blasser Mann stützt sich mit einer Hand auf den Tresen.",
  cta:"Weiter →",
  bubbles:[
   {"who": "Kunde", "txt": "Haben Sie etwas für den Magen? Seit zwei Tagen bleibt nichts drin."},
   {"who": "Kunde", "txt": "Morgen früh stimme ich den Flügel für ein Konzert. Bis dahin muss das weg sein."}],
  visual:{seq:[{img:HV32_IMG.a, ms:1800},{img:HV32_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Szene 2 · Erbrechen seit zwei Tagen · möchte etwas für den Magen",
  title:"Herr Wiesner will nur schnell ein Mittel. Wähle die drei Fragen, die jetzt entscheiden.",
  scene:HV32_IMG.b,
  hint:"Fragen übrig: {n}.",
  pick:3,
  goodVal:10,
  okH:"Die richtigen Fragen gestellt",
  badH:"Wichtige Fragen fehlen",
  questions:[
   {"q": "Welche Arzneimittel nehmen Sie jeden Tag?", "a": "„Eine Herztablette, seit vier Jahren. Und Ramipril.“", "val": 15},
   {"q": "Ist in letzter Zeit ein Mittel dazugekommen?", "a": "„Ein Antibiotikum, seit fünf Tagen. Wegen der Bronchitis.“", "val": 15},
   {"q": "Können Sie Getränke im Moment bei sich behalten?", "a": "„Kaum. Ein paar Schluck Tee, dann kommt alles wieder.“", "val": 10},
   {"q": "Haben Sie in dieser Woche auswärts gegessen?", "a": "„Nein. Meine Schwester kocht für uns beide.“", "val": 0},
   {"q": "Was hat Ihnen früher bei Übelkeit geholfen?", "a": "„Tropfen aus der Drogerie. Die sind leer.“", "val": 0},
   {"q": "Nehmen Sie lieber Tropfen oder Tabletten ein?", "a": "„Egal. Hauptsache, es wirkt bis morgen.“", "val": 0}],
  expl:"Dauermedikation, neues Mittel und Trinkmenge verändern die Entscheidung. Die Frage nach dem Essen ist vernünftig, doch ein Infekt vom Essen erklärt nicht, warum es drei Tage nach dem neuen Antibiotikum begann. Die Frage nach Tropfen oder Tabletten setzt voraus, dass ich überhaupt etwas verkaufe."}},

 {mech:"gespraech",data:{kicker:"Szene 3 · Herr Wiesner, 66 · Erbrechen seit 2 Tagen · trinkt kaum",
  merk:{"k": "Was ich weiß", "z": [["Täglich seit 4 Jahren", "β-Acetyldigoxin 0,2 mg (Digoxin), 1-0-0"], ["", "Ramipril 5 mg, 1-0-0"], ["Neu seit 5 Tagen", "Clarithromycin 500 mg, 1-0-1"], ["Trinken", "ein paar Schluck Tee"]]},
  title:"Seine Erklärung klingt einleuchtend. Was antworte ich ihm?",
  hint:"Herr Wiesner legt seine Packungen auf den Tresen. Das Antibiotikum hat er am Donnerstagabend vom Bereitschaftsdienst bekommen und in einer anderen Apotheke geholt. „Das Antibiotikum ist schuld, das ist doch klar. Die Herztablette nehme ich seit vier Jahren, da war nie etwas.“",
  visual:{seq:[{img:HV32_IMG.c, ms:1800},{img:HV32_IMG.pack, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Beide zusammen können das auslösen. Was ist seit dem Antibiotikum noch anders?“",p:35,tr:8,ok:true,img:HV32_IMG.upset,a:"„Jetzt, wo Sie fragen: Mir ist schwindlig. Und die Farben stimmen nicht mehr.“",h:"Weitergefragt statt zugestimmt",x:"Clarithromycin hemmt den Transporter, der Digoxin aus dem Körper schafft. Die Herztablette ist dieselbe wie vor vier Jahren, aber im Blut kommt jetzt mehr davon an. Erbrechen ist dafür oft das erste Zeichen."},
   {t:"„Das Antibiotikum reizt oft den Magen. Nehmen Sie es ab heute nur noch zum Essen.“",p:15,tr:-2,img:HV32_IMG.upset,a:"„Zum Essen? Ich behalte doch gerade gar nichts drin.“",h:"Wahr, aber zu früh zufrieden",x:"Übelkeit ist unter Clarithromycin wirklich häufig. Gerade deshalb übersieht man hier die zweite Ursache: Mit dem Rat zum Essen steigt der Digoxin-Spiegel weiter, und niemand sucht danach."},
   {t:"„Dann lassen Sie das Antibiotikum weg und nehmen die Herztablette normal weiter.“",p:0,tr:-30,img:HV32_IMG.talk,a:"„Gut. Die Herztablette lasse ich sowieso nie aus.“",h:"Das falsche Mittel gestoppt",x:"Der neue Partner ist nur der Auslöser, vergiftet wird er vom Digoxin. Die nächste Tablette kommt auf einen Spiegel obendrauf, der schon zu hoch sein kann.",gefahr:true,schaden:"Morgen früh nimmt er die nächste Digoxin-Tablette, obwohl sich der Wirkstoff in seinem Blut schon staut."},
   {t:"„Zwei Tage sind noch kurz. Wenn es am Freitag nicht besser ist, gehen Sie zum Arzt.“",p:5,tr:-4,img:HV32_IMG.upset,a:"„Am Freitag? Ich muss morgen arbeiten.“",h:"Regel für Gesunde",x:"Bei einem gesunden Erwachsenen kann man so abwarten. Bis Freitag nimmt Herr Wiesner aber noch dreimal Digoxin und sechsmal Clarithromycin, und er trinkt kaum."}]}},

 {mech:"mcq",data:{kicker:"Szene 4 · Dienstag, 17:50 · die Praxen schließen gleich",
  merk:{"k": "Was ich weiß", "z": [["", "β-Acetyldigoxin 0,2 mg (Digoxin), zuletzt heute 8 Uhr"], ["", "Clarithromycin 500 mg seit 5 Tagen"], ["", "Erbrechen seit 2 Tagen"], ["", "Gelbsehen seit gestern Abend", 1], ["", "Schwindel, Herzstolpern", 1]]},
  title:"Was mache ich jetzt?",
  hint:"Herr Wiesner hält die weiße Tablettenpackung gegen das Licht. „Für mich ist die gelb. Seit gestern Abend ist alles gelb.“ Er hält sich am Tresen fest. „Und mein Herz stolpert manchmal. Das ist sicher nur die Aufregung.“",
  visual:{seq:[{img:HV32_IMG.d, ms:1800},{img:HV32_IMG.gelb, ms:1800}]},
  wer:"Kunde",
  seconds:60,
  timeoutH:"Zeit abgelaufen",
  timeoutX:"Erbrechen, Gelbsehen und Herzstolpern unter Digoxin sind zusammen ein Notfall. Ich rufe den Rettungsdienst.",
  options:[
   {t:"Herztablette pausieren, Rettungsdienst rufen und bis dahin bei ihm bleiben",p:60,tr:10,ok:true,echo:"Den Rettungsdienst? Ich wollte doch nur Tropfen.",h:"Das Gesamtbild gesehen",x:"Jedes Zeichen für sich ließe sich erklären. Zusammen sprechen sie für eine Digoxin-Vergiftung, und deren gefährlichste Folge sind Rhythmusstörungen. Ob es wirklich so ist, zeigen erst Spiegel, Kalium und EKG. Das geht nur in der Klinik."},
   {t:"Praxis anrufen, anderes Antibiotikum erbitten und ihn heute ausruhen lassen",p:20,tr:-2,echo:"Ein anderes Antibiotikum, das klingt vernünftig.",h:"Ursache erkannt, Zustand übersehen",x:"Der Wechsel verhindert, dass der Spiegel weiter steigt. Er senkt aber nicht, was schon im Blut ist. Ausruhen heißt hier: allein zu Hause mit einem Herz, das bereits stolpert."},
   {t:"Dimenhydrinat mitgeben, viel trinken lassen und morgen früh neu beurteilen",p:0,tr:-30,echo:"Na also. Genau deswegen bin ich gekommen.",h:"Das Warnzeichen stummgeschaltet",x:"Dimenhydrinat stoppt nur das Zeichen, nicht die Ursache. Bei Herzrhythmusstörungen ist es laut Fachinformation kontraindiziert, und es kann wie Clarithromycin die QT-Zeit verlängern.",gefahr:true,schaden:"Das Erbrechen lässt nach, und alle sind beruhigt. In der Nacht kann sein Herz aus dem Takt geraten, und niemand ist bei ihm."},
   {t:"Elektrolytlösung mitgeben, Herztablette pausieren, morgen früh zur Blutabnahme",p:10,tr:-4,echo:"Morgen früh bin ich beim Flügel. Geht auch mittags?",h:"Richtige Untersuchung, eine Nacht zu spät",x:"Die Pause und der Bluttest sind richtig gedacht. Aber die Vergiftung kann in den nächsten Stunden noch zunehmen, und ohne EKG sieht niemand, was das Herz macht. Elektrolytlösungen enthalten außerdem Kalium, dessen Wert hier keiner kennt."}]}},

 {mech:"gespraech",data:{kicker:"Szene 5 · Der Rettungsdienst ist verständigt",
  merk:{"k": "Was ich weiß", "z": [["", "Schwindel, Gelbsehen, Herzstolpern", 1], ["", "Auto vor der Tür"], ["", "Klinik zehn Minuten entfernt"]]},
  title:"Wie halte ich ihn hier?",
  hint:"Herr Wiesner zieht den Autoschlüssel aus der Jacke. „Ein Rettungswagen, vor der ganzen Straße? Mein Auto steht vor der Tür. In zehn Minuten bin ich selbst in der Klinik.“",
  scene:HV32_IMG.e,
  wer:"Kunde",
  options:[
   {t:"„Bitte nicht fahren. Ihr Herz stolpert. Setzen Sie sich, ich bleibe bei Ihnen.“",p:35,tr:8,ok:true,img:HV32_IMG.happy,a:"Er legt den Schlüssel auf den Tresen. „Gut. Aber dann bitte hinten, wo mich keiner sieht.“",h:"Grund genannt, Angst ernst genommen",x:"Ein klarer Satz zum Risiko und ein ruhiger Platz im Beratungsraum wirken stärker als Druck. Hinter dem Protest steckt Scham, nicht Sturheit."},
   {t:"„Dann rufe ich ein Taxi, und Sie melden sich dort gleich selbst in der Notaufnahme.“",p:15,tr:-2,img:HV32_IMG.talk,a:"„Ein Taxi, ja, das ist mir lieber.“",h:"Besser als selbst fahren, aber ohne Hilfe",x:"Im Taxi gibt es weder EKG noch jemanden, der bei einem Kreislaufstillstand helfen kann. Bei einem stabilen Patienten ist das Taxi ein guter Weg, bei Herzstolpern und Schwindel nicht."},
   {t:"„Zehn Minuten sind nicht weit. Ich schreibe alles auf, und Sie fahren ganz langsam.“",p:0,tr:-30,img:HV32_IMG.talk,a:"„Sehen Sie, geht doch auch ohne Theater.“",h:"Zwei Risiken statt einem",x:"Langsam fahren schützt nicht vor einer Ohnmacht am Steuer. Jetzt sind auch die Menschen auf der Straße in Gefahr.",gefahr:true,schaden:"Ein Mann mit Schwindel, gestörtem Sehen und stolperndem Herz sitzt am Steuer, im Feierabendverkehr."},
   {t:"„Das ist Ihre Entscheidung. Ich habe Sie gewarnt, mehr kann ich hier nicht machen.“",p:5,tr:-6,img:HV32_IMG.upset,a:"Er zuckt mit den Schultern und geht einen Schritt zur Tür.",h:"Korrekt, aber losgelassen",x:"Er darf ablehnen, das stimmt. Aber er hat den Grund noch gar nicht gehört. Wer nur warnt, ohne zu erklären, überlässt ihm eine Entscheidung ohne Grundlage."}]}},

 {mech:"truefalse",data:{kicker:"Szene 6 · Herr Wiesner sitzt im Beratungsraum, der Rettungswagen ist unterwegs",
  title:"Was schreibe ich auf den Zettel, und was nicht?",
  visual:{seq:[{img:HV32_IMG.f, ms:1800},{img:HV32_IMG.zettel, ms:1800}]},
  trueLabel:"Auf den Zettel",
  falseLabel:"Gehört nicht darauf",
  okH:"Zettel vollständig",
  badH:"Lücken im Zettel",
  items:[
   {"t": "β-Acetyldigoxin 0,2 mg, letzte Einnahme heute um 8 Uhr", "ok": true, "why": "Ohne den Zeitpunkt lässt sich ein Digoxin-Spiegel nicht richtig deuten."},
   {"t": "Clarithromycin 500 mg, zweimal täglich, seit fünf Tagen", "ok": true, "why": "Das neue Mittel erklärt, warum eine alte Dosis plötzlich zu viel ist."},
   {"t": "Erbricht seit zwei Tagen und hat kaum getrunken", "ok": true, "why": "Flüssigkeitsmangel kann Nieren und Kalium verändern, und beides bestimmt, wie gefährlich Digoxin wird."},
   {"t": "Sieht seit gestern Abend gelb, dazu Schwindel und Herzstolpern", "ok": true, "why": "Diese Beobachtungen machen aus Magenbeschwerden einen Notfall."},
   {"t": "Diagnose: gesicherte Digoxin-Vergiftung", "ok": false, "why": "Ich habe einen begründeten Verdacht. Gesichert ist er erst mit Spiegel und EKG."},
   {"t": "Bitte sofort Digoxin-Antikörper geben", "ok": false, "why": "Das Gegenmittel gibt es, aber über die Behandlung entscheidet der Arzt nach der Untersuchung."}],
  expl:"Der Zettel liefert Fakten mit Uhrzeit und trennt sie vom Verdacht. „Verdacht auf Wechselwirkung Digoxin und Clarithromycin“ darf dort stehen, eine fertige Diagnose nicht."}},

 {mech:"comic",data:{kicker:"Szene 7",
  title:"18:05",
  cta:"Fertig →",
  bubbles:[
   {"who": "Ich", "txt": "Draußen ist es dunkel. Der Rettungswagen hält vor der Apotheke, das Blaulicht spiegelt sich im Schaufenster."},
   {"who": "Ich", "txt": "Zwei Sanitäter kommen mit Notfallrucksack und Trage herein. Sanitäter: „Wo ist der Patient?“"},
   {"who": "Ich", "txt": "Ich gebe dem Sanitäter den Zettel. Herr Wiesner liegt auf der Trage: „Und mein Flügel?“ Ich: „Der wartet. Ihr Herz nicht.“"},
   {"who": "Ich", "txt": "Der Rettungswagen fährt ab. Ich schaue ihm durch das Schaufenster nach."},
   {"who": "Ich", "txt": "Verdacht und Uhrzeit dokumentiert, die verordnende Praxis informiert, Verdachtsfall an die Arzneimittelkommission der Deutschen Apotheker (AMK) gemeldet."},
   {"who": "Ich", "txt": "Er wollte etwas für den Magen. Das Problem war sein Herzmittel."}],
  visual:{seq:[{img:HV32_IMG.g, ms:4812},{img:HV32_IMG.h, ms:3768},{img:HV32_IMG.i, ms:4788},{img:HV32_IMG.j, ms:3054},{img:HV32_IMG.doku, ms:1800}]}}}
  ],

/* ============================== ENGLISH ============================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · Tuesday, 5:40 pm",
  title:"A pharmacy in Leipzig-Gohlis, shortly before closing. A tall, pale man leans on the counter with one hand.",
  cta:"Next →",
  bubbles:[
   {"who": "Customer", "txt": "Do you have something for my stomach? I haven't kept anything down for two days."},
   {"who": "Customer", "txt": "Tomorrow morning I'm tuning the grand piano for a concert. This has to be gone by then."}],
  visual:{seq:[{img:HV32_IMG.a, ms:1800},{img:HV32_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Scene 2 · Vomiting for two days · wants something for his stomach",
  title:"Mr Wiesner just wants a quick remedy. Choose the three questions that decide things now.",
  scene:HV32_IMG.b,
  hint:"Questions left: {n}.",
  pick:3,
  goodVal:10,
  okH:"The right questions",
  badH:"Important questions missing",
  questions:[
   {"q": "Which medicines do you take every day?", "a": "\"A heart tablet, for four years now. And ramipril.\"", "val": 15},
   {"q": "Have you started any new medicine lately?", "a": "\"An antibiotic, five days ago. For my bronchitis.\"", "val": 15},
   {"q": "Can you keep any drinks down at the moment?", "a": "\"Hardly. A few sips of tea, then it all comes back.\"", "val": 10},
   {"q": "Have you eaten out anywhere this week?", "a": "\"No. My sister cooks for the two of us.\"", "val": 0},
   {"q": "What has helped you with nausea before?", "a": "\"Drops from the drugstore. They've run out.\"", "val": 0},
   {"q": "Do you prefer taking drops or tablets?", "a": "\"I don't mind. As long as it works by tomorrow.\"", "val": 0}],
  expl:"Regular medicines, the new one and how much he drinks all change the decision. Asking about food is sensible, but a food-borne infection does not explain why this began three days after the new antibiotic. Asking about drops or tablets assumes that I will sell something at all."}},

 {mech:"gespraech",data:{kicker:"Scene 3 · Mr Wiesner, 66 · vomiting for 2 days · hardly drinking",
  merk:{"k": "What I know", "z": [["Daily for 4 years", "β-acetyldigoxin 0.2 mg (digoxin), 1-0-0"], ["", "Ramipril 5 mg, 1-0-0"], ["New for 5 days", "clarithromycin 500 mg, 1-0-1"], ["Drinking", "a few sips of tea"]]},
  title:"His explanation sounds convincing. What do I reply?",
  hint:"Mr Wiesner puts his packs on the counter. He got the antibiotic from the on-call doctor on Thursday evening and collected it at another pharmacy. \"It's the antibiotic, obviously. I've taken the heart tablet for four years and never had a problem.\"",
  visual:{seq:[{img:HV32_IMG.c, ms:1800},{img:HV32_IMG.pack, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"The two together can cause this. What else has changed since the antibiotic?\"",p:35,tr:8,ok:true,img:HV32_IMG.upset,a:"\"Now that you ask: I feel dizzy. And colours don't look right any more.\"",h:"Asked on instead of agreeing",x:"Clarithromycin blocks the transporter that removes digoxin from the body. The heart tablet is the same as four years ago, but more of it now stays in his blood. Vomiting is often the first sign."},
   {t:"\"That antibiotic often upsets the stomach. From today, only take it with your meals.\"",p:15,tr:-2,img:HV32_IMG.upset,a:"\"With meals? I can't keep anything down.\"",h:"True, but satisfied too soon",x:"Nausea really is common with clarithromycin. That is exactly why the second cause gets missed: with the advice about meals, the digoxin level keeps rising and nobody looks for it."},
   {t:"\"Then stop taking the antibiotic, and carry on with your heart tablet as normal.\"",p:0,tr:-30,img:HV32_IMG.talk,a:"\"Fine. I never skip the heart tablet anyway.\"",h:"Stopped the wrong one",x:"The new partner is only the trigger; it is digoxin that poisons him. The next tablet is added to a level that may already be too high.",gefahr:true,schaden:"Tomorrow morning he takes his next digoxin tablet, although the drug is already building up in his blood."},
   {t:"\"Two days isn't long yet. If you're no better by Friday, please go and see a doctor.\"",p:5,tr:-4,img:HV32_IMG.upset,a:"\"Friday? I have to work tomorrow.\"",h:"A rule for healthy people",x:"A healthy adult can wait like that. But by Friday Mr Wiesner will have taken digoxin three more times and clarithromycin six more times, and he is hardly drinking."}]}},

 {mech:"mcq",data:{kicker:"Scene 4 · Tuesday, 5:50 pm · doctors' practices are about to close",
  merk:{"k": "What I know", "z": [["", "β-acetyldigoxin 0.2 mg (digoxin), last taken today at 8 am"], ["", "Clarithromycin 500 mg for 5 days"], ["", "Vomiting for 2 days"], ["", "Yellow vision since last night", 1], ["", "Dizziness, irregular heartbeat", 1]]},
  title:"What do I do now?",
  hint:"Mr Wiesner holds the white tablet pack up to the light. \"That looks yellow to me. Everything has been yellow since last night.\" He holds on to the counter. \"And my heart skips now and then. That's just nerves, I'm sure.\"",
  visual:{seq:[{img:HV32_IMG.d, ms:1800},{img:HV32_IMG.gelb, ms:1800}]},
  wer:"Customer",
  seconds:60,
  timeoutH:"Time's up",
  timeoutX:"Vomiting, yellow vision and an irregular heartbeat on digoxin are an emergency when they come together. I call emergency services.",
  options:[
   {t:"Pause the heart tablet, call emergency services and stay with him until then",p:60,tr:10,ok:true,echo:"Emergency services? I only wanted some drops.",h:"Saw the whole picture",x:"Each sign could be explained on its own. Together they point to digoxin poisoning, and its most dangerous effect is a disturbed heart rhythm. Only a blood level, potassium and an ECG can confirm it, and that takes a hospital."},
   {t:"Call the practice, request a different antibiotic and have him rest for today",p:20,tr:-2,echo:"A different antibiotic, that sounds sensible.",h:"Found the cause, missed his condition",x:"Switching keeps the level from rising further. It does not lower what is already in his blood. Resting here means being alone at home with a heart that is already irregular."},
   {t:"Give him dimenhydrinate, have him drink plenty and reassess in the morning",p:0,tr:-30,echo:"There you go. That's exactly what I came for.",h:"Silenced the warning sign",x:"Dimenhydrinate stops only the sign, not the cause. Its product information rules it out in cardiac arrhythmias, and like clarithromycin it can prolong the QT interval.",gefahr:true,schaden:"The vomiting eases and everyone is reassured. During the night his heart may lose its rhythm, and nobody is with him."},
   {t:"Give an electrolyte solution, pause the heart tablet, blood test in the morning",p:10,tr:-4,echo:"I'm at the piano tomorrow morning. Would midday do?",h:"Right test, one night too late",x:"The pause and the blood test are good thinking. But the poisoning can still get worse over the next few hours, and without an ECG nobody sees what his heart is doing. Electrolyte solutions also contain potassium, and nobody knows his level."}]}},

 {mech:"gespraech",data:{kicker:"Scene 5 · Emergency services have been called",
  merk:{"k": "What I know", "z": [["", "Dizziness, yellow vision, irregular heartbeat", 1], ["", "Car outside the door"], ["", "Hospital ten minutes away"]]},
  title:"How do I keep him here?",
  hint:"Mr Wiesner takes his car key out of his jacket. \"An ambulance, with the whole street watching? My car is right outside. I can be at the hospital in ten minutes.\"",
  scene:HV32_IMG.e,
  wer:"Customer",
  options:[
   {t:"\"Please don't drive. Your heart is irregular. Sit down, I'll stay with you.\"",p:35,tr:8,ok:true,img:HV32_IMG.happy,a:"He puts the key on the counter. \"All right. But in the back, please, where nobody can see me.\"",h:"Gave the reason, respected the fear",x:"One clear sentence about the risk and a quiet seat in the consultation room work better than pressure. Behind his protest is embarrassment, not stubbornness."},
   {t:"\"Then I'll call you a taxi, and you can check in at the emergency department.\"",p:15,tr:-2,img:HV32_IMG.talk,a:"\"A taxi, yes, I'd prefer that.\"",h:"Better than driving, but without help",x:"A taxi has no ECG and nobody who can help if his circulation fails. For a stable patient a taxi is a good solution; with an irregular heartbeat and dizziness it is not."},
   {t:"\"Ten minutes isn't far. I'll write it all down, and you drive really slowly.\"",p:0,tr:-30,img:HV32_IMG.talk,a:"\"You see, it works without all the fuss.\"",h:"Two risks instead of one",x:"Driving slowly does not protect him from fainting at the wheel. Now other people on the road are in danger too.",gefahr:true,schaden:"A man with dizziness, disturbed vision and an irregular heartbeat is at the wheel in rush-hour traffic."},
   {t:"\"That's your decision. I've warned you, and there's nothing more I can do here.\"",p:5,tr:-6,img:HV32_IMG.upset,a:"He shrugs and takes a step towards the door.",h:"Correct, but let go",x:"He is allowed to refuse, that is true. But he has not even heard the reason yet. A warning without an explanation leaves him to decide without any basis."}]}},

 {mech:"truefalse",data:{kicker:"Scene 6 · Mr Wiesner is sitting in the consultation room, the ambulance is on its way",
  title:"What do I write on the note, and what do I leave out?",
  visual:{seq:[{img:HV32_IMG.f, ms:1800},{img:HV32_IMG.zettel, ms:1800}]},
  trueLabel:"On the note",
  falseLabel:"Leave it out",
  okH:"Note complete",
  badH:"Gaps in the note",
  items:[
   {"t": "β-acetyldigoxin 0.2 mg, last taken today at 8 am", "ok": true, "why": "Without the time, a digoxin level cannot be interpreted properly."},
   {"t": "Clarithromycin 500 mg, twice daily, for five days", "ok": true, "why": "The new medicine explains why an old dose is suddenly too much."},
   {"t": "Vomiting for two days and has hardly had a drink", "ok": true, "why": "Lack of fluid can affect kidneys and potassium, and both determine how dangerous digoxin becomes."},
   {"t": "Yellow vision since last night, with dizziness and irregular heartbeat", "ok": true, "why": "These observations turn a stomach complaint into an emergency."},
   {"t": "Diagnosis: confirmed digoxin poisoning", "ok": false, "why": "I have a well-founded suspicion. Only a blood level and an ECG confirm it."},
   {"t": "Please give digoxin antibodies immediately", "ok": false, "why": "The antidote exists, but the doctor decides on treatment after the examination."}],
  expl:"The note gives facts with times and keeps them apart from the suspicion. \"Suspected interaction between digoxin and clarithromycin\" may be on it; a finished diagnosis may not."}},

 {mech:"comic",data:{kicker:"Scene 7",
  title:"6:05 pm",
  cta:"Done →",
  bubbles:[
   {"who": "Me", "txt": "It is dark outside. The ambulance stops in front of the pharmacy, its blue lights reflected in the shop window."},
   {"who": "Me", "txt": "Two paramedics come in with an emergency backpack and a stretcher. Paramedic: \"Where is the patient?\""},
   {"who": "Me", "txt": "I hand the paramedic the note. Mr Wiesner is lying on the stretcher: \"And my piano?\" Me: \"It can wait. Your heart can't.\""},
   {"who": "Me", "txt": "The ambulance drives off. I watch it go through the shop window."},
   {"who": "Me", "txt": "Suspicion and time documented, the prescribing practice informed, the suspected case reported to the Drug Commission of German Pharmacists (AMK)."},
   {"who": "Me", "txt": "He wanted something for his stomach. The problem was his heart medicine."}],
  visual:{seq:[{img:HV32_IMG.g, ms:4914},{img:HV32_IMG.h, ms:4074},{img:HV32_IMG.i, ms:4754},{img:HV32_IMG.j, ms:2816},{img:HV32_IMG.doku, ms:1800}]}}}
  ],

/* ============================== العربية ============================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · الثلاثاء، الساعة 17:40",
  title:"صيدلية في Leipzig-Gohlis قبيل الإغلاق. رجل طويل شاحب الوجه يستند بيده إلى الطاولة.",
  cta:"التالي ←",
  bubbles:[
   {"who": "الزبون", "txt": "هل عندك شيء للمعدة؟ منذ يومين لا يبقى فيها شيء."},
   {"who": "الزبون", "txt": "صباح الغد أضبط أوتار البيانو لحفل موسيقي، ويجب أن ينتهي هذا قبل ذلك."}],
  visual:{seq:[{img:HV32_IMG.a, ms:1800},{img:HV32_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"المشهد 2 · تقيؤ منذ يومين · يريد شيئاً للمعدة",
  title:"السيد Wiesner يريد دواءً سريعاً فقط. اختر الأسئلة الثلاثة التي تحسم الأمر الآن.",
  scene:HV32_IMG.b,
  hint:"الأسئلة المتبقية: {n}.",
  pick:3,
  goodVal:10,
  okH:"الأسئلة الصحيحة",
  badH:"تنقص أسئلة مهمة",
  questions:[
   {"q": "ما الأدوية التي تأخذها كل يوم؟", "a": "«حبة للقلب منذ أربع سنوات، وراميبريل (Ramipril).»", "val": 15},
   {"q": "هل بدأتَ دواءً جديداً مؤخراً؟", "a": "«مضاداً حيوياً منذ خمسة أيام، بسبب التهاب القصبات.»", "val": 15},
   {"q": "هل تبقى السوائل في معدتك الآن؟", "a": "«بالكاد. بضع رشفات من الشاي، ثم يخرج كل شيء.»", "val": 10},
   {"q": "هل أكلتَ خارج البيت هذا الأسبوع؟", "a": "«لا، أختي تطبخ لنا نحن الاثنين.»", "val": 0},
   {"q": "ماذا نفعك من قبل عند الغثيان؟", "a": "«قطرات اشتريتها من المتجر، وقد نفدت.»", "val": 0},
   {"q": "هل تفضّل القطرات أم الأقراص؟", "a": "«لا فرق عندي، المهم أن أتحسن قبل الغد.»", "val": 0}],
  expl:"الأدوية الدائمة والدواء الجديد وكمية الشرب هي ما يغيّر القرار. السؤال عن الطعام معقول، لكن عدوى الطعام لا تفسّر لماذا بدأ التقيؤ بعد ثلاثة أيام من المضاد الحيوي الجديد. أما السؤال عن القطرات أو الأقراص فيفترض أنني سأبيعه شيئاً أصلاً."}},

 {mech:"gespraech",data:{kicker:"المشهد 3 · السيد Wiesner، ‏66 عاماً · تقيؤ منذ يومين · بالكاد يشرب",
  merk:{"k": "ما أعرفه", "z": [["يومياً منذ 4 سنوات", "أسيتيل ديجوكسين (β-Acetyldigoxin) ‏0,2 mg، ‏1-0-0"], ["", "راميبريل (Ramipril) ‏5 mg، ‏1-0-0"], ["جديد منذ 5 أيام", "كلاريثروميسين (Clarithromycin) ‏500 mg، ‏1-0-1"], ["الشرب", "بضع رشفات من الشاي"]]},
  title:"تفسيره يبدو مقنعاً. بماذا أجيبه؟",
  hint:"يضع السيد Wiesner علب أدويته على الطاولة. وصف له طبيب المناوبة المضاد الحيوي مساء الخميس، وصرفه من صيدلية أخرى. «السبب هو المضاد الحيوي، هذا واضح. حبة القلب آخذها منذ أربع سنوات ولم يحدث شيء قط.»",
  visual:{seq:[{img:HV32_IMG.c, ms:1800},{img:HV32_IMG.pack, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«قد يكون السبب اجتماع الاثنين. ماذا تغيّر أيضاً منذ أن بدأت المضاد؟»",p:35,tr:8,ok:true,img:HV32_IMG.upset,a:"«ما دمتَ تسأل: أشعر بدوار، والألوان لم تعد كما كانت.»",h:"سألتَ بدل أن توافق",x:"الكلاريثروميسين يعطّل الناقل الذي يُخرج الديجوكسين من الجسم. حبة القلب هي نفسها منذ أربع سنوات، لكن ما يبقى منها في الدم صار أكثر. والتقيؤ غالباً أول علامة على ذلك."},
   {t:"«هذا المضاد يزعج المعدة كثيراً. خذه من اليوم مع الطعام فقط، وليس قبله.»",p:15,tr:-2,img:HV32_IMG.upset,a:"«مع الطعام؟ لا يبقى في معدتي شيء أصلاً.»",h:"معلومة صحيحة أوقفت البحث",x:"الغثيان شائع فعلاً مع الكلاريثروميسين، ولهذا بالذات يضيع السبب الثاني. بنصيحة الطعام يستمر مستوى الديجوكسين في الارتفاع، ولا يبحث عنه أحد."},
   {t:"«أوقف المضاد الحيوي إذن، وتابع أخذ حبة القلب كل صباح كما اعتدت.»",p:0,tr:-30,img:HV32_IMG.talk,a:"«حسناً. حبة القلب لا أتركها أبداً على أي حال.»",h:"أوقفتَ الدواء الخطأ",x:"الدواء الجديد هو الشرارة فقط، أما ما يسمّمه فهو الديجوكسين. والحبة التالية تُضاف إلى مستوى قد يكون مرتفعاً أصلاً.",gefahr:true,schaden:"صباح الغد يأخذ حبة الديجوكسين التالية، مع أن الدواء يتراكم في دمه الآن."},
   {t:"«يومان مدة قصيرة. إن لم تتحسن حتى يوم الجمعة، فاذهب إلى الطبيب حينها.»",p:5,tr:-4,img:HV32_IMG.upset,a:"«الجمعة؟ عندي عمل صباح الغد.»",h:"قاعدة تصلح للأصحاء",x:"يمكن للبالغ السليم أن ينتظر هكذا. لكن السيد Wiesner سيأخذ حتى الجمعة الديجوكسين ثلاث مرات أخرى والكلاريثروميسين ست مرات، وهو بالكاد يشرب."}]}},

 {mech:"mcq",data:{kicker:"المشهد 4 · الثلاثاء، الساعة 17:50 · العيادات على وشك الإغلاق",
  merk:{"k": "ما أعرفه", "z": [["", "أسيتيل ديجوكسين (β-Acetyldigoxin) ‏0,2 mg، آخر حبة اليوم الساعة 8"], ["", "كلاريثروميسين (Clarithromycin) ‏500 mg منذ 5 أيام"], ["", "تقيؤ منذ يومين"], ["", "رؤية صفراء منذ مساء أمس", 1], ["", "دوار وخفقان غير منتظم", 1]]},
  title:"ماذا أفعل الآن؟",
  hint:"يرفع السيد Wiesner علبة الدواء البيضاء نحو الضوء. «أراها صفراء. منذ مساء أمس كل شيء أصفر.» ثم يتمسك بالطاولة. «وقلبي يتعثر أحياناً. لا بد أنه التوتر فقط.»",
  visual:{seq:[{img:HV32_IMG.d, ms:1800},{img:HV32_IMG.gelb, ms:1800}]},
  wer:"الزبون",
  seconds:60,
  timeoutH:"انتهى الوقت",
  timeoutX:"التقيؤ والرؤية الصفراء وعدم انتظام القلب مع الديجوكسين حالة طارئة حين تجتمع. أتصل بالإسعاف (112).",
  options:[
   {t:"أوقف حبة القلب مؤقتاً، وأتصل بالإسعاف، وأبقى معه حتى وصوله",p:60,tr:10,ok:true,echo:"الإسعاف؟ كنت أريد قطرات فقط.",h:"رأيتَ الصورة كاملة",x:"كل علامة وحدها لها تفسير بسيط. أما مجتمعةً فترجّح التسمم بالديجوكسين، وأخطر ما فيه اضطراب نظم القلب. ولا يؤكد ذلك إلا مستوى الدواء والبوتاسيوم وتخطيط القلب، وهذا لا يتوفر إلا في المستشفى."},
   {t:"أتصل بالعيادة، وأطلب مضاداً حيوياً آخر، وأنصحه بالراحة اليوم",p:20,tr:-2,echo:"مضاد آخر، هذا كلام معقول.",h:"عرفتَ السبب ونسيتَ حالته",x:"تبديل المضاد يمنع المستوى من الارتفاع أكثر، لكنه لا يخفض ما هو موجود في الدم. والراحة هنا تعني أن يبقى وحده في البيت وقلبه يتعثر."},
   {t:"أعطيه ديمينهيدرينات (Dimenhydrinat)، وليشرب كثيراً حتى الصباح",p:0,tr:-30,echo:"أخيراً. هذا ما جئت من أجله.",h:"أسكتَّ جرس الإنذار",x:"الديمينهيدرينات يوقف العلامة لا السبب. ونشرته العلمية (Fachinformation) تمنعه عند اضطراب نظم القلب، وهو مثل الكلاريثروميسين قد يطيل فترة QT.",gefahr:true,schaden:"يخفّ التقيؤ فيطمئن الجميع. وفي الليل قد يضطرب نظم قلبه، ولا أحد بجانبه."},
   {t:"أعطيه محلول أملاح، وأوقف حبة القلب، وتحليل الدم صباح الغد",p:10,tr:-4,echo:"صباح الغد أكون عند البيانو. هل يصلح الظهر؟",h:"التحليل صحيح لكنه متأخر ليلة",x:"إيقاف الحبة وتحليل الدم فكرتان سليمتان. لكن التسمم قد يشتد في الساعات القادمة، ومن دون تخطيط لا يعرف أحد ما يحدث في القلب. ثم إن محاليل الأملاح تحتوي على البوتاسيوم، ومستواه عنده مجهول."}]}},

 {mech:"gespraech",data:{kicker:"المشهد 5 · الإسعاف في الطريق",
  merk:{"k": "ما أعرفه", "z": [["", "دوار ورؤية صفراء وخفقان غير منتظم", 1], ["", "سيارته أمام الباب"], ["", "المستشفى على بعد عشر دقائق"]]},
  title:"كيف أقنعه بالبقاء؟",
  hint:"يُخرج السيد Wiesner مفتاح السيارة من سترته. «سيارة إسعاف أمام الشارع كله؟ سيارتي عند الباب، وبعد عشر دقائق أكون في المستشفى.»",
  scene:HV32_IMG.e,
  wer:"الزبون",
  options:[
   {t:"«أرجوك لا تقُد السيارة، فقلبك غير منتظم. اجلس، وسأبقى معك.»",p:35,tr:8,ok:true,img:HV32_IMG.happy,a:"يضع المفتاح على الطاولة. «حسناً، لكن في الداخل من فضلك، حيث لا يراني أحد.»",h:"ذكرتَ السبب واحترمتَ حرجه",x:"جملة واضحة عن الخطر ومقعد هادئ في غرفة الاستشارة أقوى من الضغط. فوراء اعتراضه حرج، وليس عناداً."},
   {t:"«سأطلب لك سيارة أجرة إذن، وتسجّل نفسك هناك في قسم الطوارئ.»",p:15,tr:-2,img:HV32_IMG.talk,a:"«سيارة أجرة؟ نعم، هذا أفضل عندي.»",h:"أفضل من القيادة، لكن بلا مساعدة",x:"في سيارة الأجرة لا يوجد تخطيط قلب ولا من يسعفه إن توقفت دورته الدموية. هي حل جيد لمريض مستقر، وليس لمن يشكو دواراً وخفقاناً غير منتظم."},
   {t:"«عشر دقائق ليست بعيدة. سأكتب لك كل شيء، وأنت قُد ببطء شديد.»",p:0,tr:-30,img:HV32_IMG.talk,a:"«أرأيت؟ الأمر ممكن من دون كل هذه الضجة.»",h:"صار الخطر خطرين",x:"القيادة ببطء لا تحميه من الإغماء خلف المقود. والآن صار الناس في الشارع في خطر أيضاً.",gefahr:true,schaden:"رجل يعاني دواراً واضطراباً في الرؤية وفي نظم القلب يجلس خلف المقود في زحام المساء."},
   {t:"«القرار قرارك. لقد حذّرتك، ولا أستطيع أن أفعل أكثر من ذلك هنا.»",p:5,tr:-6,img:HV32_IMG.upset,a:"يهزّ كتفيه ويخطو نحو الباب.",h:"كلام صحيح، لكنك تركته",x:"من حقه أن يرفض، هذا صحيح. لكنه لم يسمع السبب بعد. والتحذير من دون شرح يتركه يقرر وهو لا يعرف ما الخطر."}]}},

 {mech:"truefalse",data:{kicker:"المشهد 6 · السيد Wiesner جالس في غرفة الاستشارة، وسيارة الإسعاف في الطريق",
  title:"ماذا أكتب في الورقة، وماذا أترك؟",
  visual:{seq:[{img:HV32_IMG.f, ms:1800},{img:HV32_IMG.zettel, ms:1800}]},
  trueLabel:"يُكتب في الورقة",
  falseLabel:"لا يُكتب",
  okH:"الورقة مكتملة",
  badH:"ثغرات في الورقة",
  items:[
   {"t": "أسيتيل ديجوكسين (β-Acetyldigoxin) ‏0,2 mg، آخر حبة اليوم الساعة 8", "ok": true, "why": "من دون الوقت لا يمكن تفسير مستوى الديجوكسين تفسيراً صحيحاً."},
   {"t": "كلاريثروميسين (Clarithromycin) ‏500 mg، مرتين يومياً، منذ خمسة أيام", "ok": true, "why": "الدواء الجديد يفسّر لماذا صارت الجرعة القديمة أكثر من اللازم."},
   {"t": "يتقيأ منذ يومين ولم يشرب إلا القليل", "ok": true, "why": "نقص السوائل قد يؤثر في الكلى والبوتاسيوم، وكلاهما يحدد مدى خطورة الديجوكسين."},
   {"t": "يرى الأشياء صفراء منذ مساء أمس، مع دوار وخفقان غير منتظم", "ok": true, "why": "هذه الملاحظات تحوّل شكوى المعدة إلى حالة طارئة."},
   {"t": "التشخيص: تسمم مؤكد بالديجوكسين", "ok": false, "why": "عندي اشتباه له ما يبرره، ولا يؤكده إلا مستوى الدواء وتخطيط القلب."},
   {"t": "يُرجى إعطاء الأجسام المضادة للديجوكسين فوراً", "ok": false, "why": "الترياق موجود، لكن قرار العلاج للطبيب بعد الفحص."}],
  expl:"الورقة تنقل الوقائع مع أوقاتها، وتفصلها عن الاشتباه. يجوز أن يُكتب فيها «اشتباه بتداخل بين الديجوكسين والكلاريثروميسين»، ولا يجوز أن يُكتب تشخيص نهائي."}},

 {mech:"comic",data:{kicker:"المشهد 7",
  title:"الساعة 18:05",
  cta:"انتهى ←",
  bubbles:[
   {"who": "أنا", "txt": "الظلام حلّ في الخارج. تقف سيارة الإسعاف أمام الصيدلية، وينعكس ضوؤها الأزرق على الواجهة الزجاجية."},
   {"who": "أنا", "txt": "يدخل مسعفان ومعهما حقيبة الطوارئ ونقّالة. المسعف: «أين المريض؟»"},
   {"who": "أنا", "txt": "أسلّم المسعف الورقة. السيد Wiesner على النقّالة: «والبيانو؟» أنا: «البيانو ينتظر، أما قلبك فلا.»"},
   {"who": "أنا", "txt": "تنطلق سيارة الإسعاف، وأتابعها بنظري من خلف الزجاج."},
   {"who": "أنا", "txt": "وثّقتُ الاشتباه والوقت، وأبلغتُ العيادة التي وصفت الدواء، وأرسلتُ بلاغاً بالحالة إلى لجنة الأدوية لدى الصيادلة الألمان (AMK)."},
   {"who": "أنا", "txt": "أراد شيئاً لمعدته، وكانت المشكلة في دواء قلبه."}],
  visual:{seq:[{img:HV32_IMG.g, ms:4404},{img:HV32_IMG.h, ms:2782},{img:HV32_IMG.i, ms:3904},{img:HV32_IMG.j, ms:2340},{img:HV32_IMG.doku, ms:1800}]}}}
  ]
};
