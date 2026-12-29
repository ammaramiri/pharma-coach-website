/* Rechtsstand und Gueltigkeit (U-207): fachlich geprueft am 24.12.2026 laut FALL_HV_31, Fachlicher Kern. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_31_fb_fieber"]={rechtsstand:"2026-12-24",gueltigBis:"2027-12-31"};
/* Quellen (aus FALL_HV_31, Fachlicher Kern):
   - gesund.bund.de „Fieber bei Kindern“; Kinderärzte im Netz, Fieber-Leitlinie für Eltern; BVKJ über aponet
   - Fachinformation Paracetamol-ratiopharm 75 mg (Stand 12/2024); Gebrauchsinformation ben-u-ron 75 mg
*/
/* =====================================================================
   HV-TISCH · CUS031 · fb_fieber · Der Opa mit der Babyschale
   Fieber beim Säugling unter 3 Monaten, Opa allein im Notdienst, schon
   ein halbes Paracetamol-125-mg-Zäpfchen gegeben.
   Inhalt: 02_Fallsammlungen/FALL_HV_31_fieber_v4.md, von Ammar abgenommen
   (23.12./24.12.2026). Wortgetreu übernommen, nur Felder umgesetzt.
   Punkte: ask3 20 · gespraech 30 · mcq 50 · gespraech 25 · truefalse 25 = 150.
   mcq: 1 von höchstens 3. Gefahr: Schritt 3 Option C, Schritt 4 Option C.
   Keine neue Mechanik. Personen und Orte konstruiert. Keine Markennamen.
   Situation (Text unter dem Bild) steht im Feld hint.
===================================================================== */

var FB31_IMG = {
  a:"assets/PCG_SCN_CUS031_A_NACHT_v001.webp",
  b:"assets/PCG_SCN_CUS031_B_ZAEPFCHEN_v001.webp",
  c:"assets/PCG_SCN_CUS031_C_TELEFON_v001.webp",
  pack:"assets/PCG_DET_CUS031_01_PACKUNGEN_v001.webp",
  zettel:"assets/PCG_DET_CUS031_02_ZETTEL_v001.webp",
  neutral:"assets/PCG_CU_CUS031_P04_CU-NEUTRAL_v001.webp",
  talk:"assets/PCG_CU_CUS031_P05_CU-TALK_v001.webp",
  upset:"assets/PCG_CU_CUS031_P07_CU-WORRIED_v001.webp"
};

TOPICS.fb_fieber = {
  persona:"opa", cus:"CUS031",
  de:"Ich brauche Fieberzäpfchen.", en:"I need fever suppositories.", ar:"أحتاج تحاميل خافضة للحرارة.",
  tag:"HV",
  banner:"assets/PCG_CARD_CUS031_v001.webp",
  sub:{de:"HV-Tisch · Fieber beim Säugling", en:"Counter · Fever in a baby", ar:"الكاونتر · حمّى عند الرضيع"},
  badges:[],

/* ============================== DEUTSCH ============================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Dienstag, 21:40 · Notdienst",
  title:"Notdienstklappe, Köln-Ehrenfeld, Nieselregen. Ein älterer Herr mit einer Babyschale am Arm klingelt zweimal kurz hintereinander. Jonas schläft darin.",
  cta:"Weiter →",
  bubbles:[
   {"who": "Kunde", "txt": "Guten Abend. Ich brauche Fieberzäpfchen für meinen Enkel. Und irgendwas für Wadenwickel."},
   {"who": "Kunde", "txt": "Die Eltern sitzen im Flieger nach Lissabon. Ich hab ihn heute zum ersten Mal über Nacht."}],
  visual:{seq:[{img:FB31_IMG.a, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Szene 2 · Notdienst · Enkel mit Fieber · Opa allein",
  title:"Jonas schläft in der Babyschale, Herr Brückner will schnell nach Hause. Wähle die drei Fragen, die jetzt entscheiden.",
  scene:FB31_IMG.neutral,
  hint:"Fragen übrig: {n}.",
  pick:3,
  goodVal:6,
  okH:"Die richtigen Fragen gestellt",
  badH:"Wichtige Fragen fehlen",
  questions:[
   {"q": "Wie alt ist Jonas genau, in Wochen?", "a": "„Zehn Wochen. Fünf Kilo, hat meine Tochter gesagt.“", "val": 7},
   {"q": "Wie und wo haben Sie das Fieber gemessen?", "a": "„Im Po, mit dem Thermometer der Eltern. 38,4.“", "val": 7},
   {"q": "Trinkt er im Moment so viel wie sonst?", "a": "„Die letzte Flasche nur halb. Sonst ist er ganz munter.“", "val": 6},
   {"q": "Bekommt er Flasche oder wird er gestillt?", "a": "„Flasche, Pulver steht im Schrank.“", "val": 0},
   {"q": "Wann kommen die Eltern wieder zurück?", "a": "„Am Freitag. Warum?“", "val": 0},
   {"q": "Hat er Geschwister, die gerade krank sind?", "a": "„Seine Schwester hatte letzte Woche Schnupfen.“", "val": 0}],
  expl:"Alter, Messart und Trinkverhalten entscheiden. Unter drei Monaten gilt rektal ab 38,0 °C als Fieber, und Trinkschwäche ist beim Säugling oft das erste Zeichen, dass etwas nicht stimmt. Die Schwester mit Schnupfen erklärt nichts: Ein Säugling mit Fieber muss trotzdem ärztlich gesehen werden."}},

 {mech:"gespraech",data:{kicker:"Szene 3 · Jonas · 10 Wochen · etwa 5 kg · 38,4 °C rektal · trinkt halb",
  merk:{"k": "Was ich weiß", "z": [["Alter", "10 Wochen"], ["Gewicht", "etwa 5 kg"], ["Temperatur", "38,4 °C", 1], ["Trinken", "halbe Flasche", 1]]},
  title:"Was sage ich zu dem halben Zäpfchen?",
  hint:"Herr Brückner zieht eine angebrochene Zäpfchenpackung aus der Manteltasche: „Ein halbes hab ich ihm schon gegeben, vor einer Stunde. Aus dem Schrank meiner Tochter. Hilft aber nicht.“ Auf der Packung: Paracetamol 125 mg, für Kinder ab 3 Monaten. Die Packung gehört der großen Schwester.",
  scene:FB31_IMG.b,
  wer:"Kunde",
  options:[
   {t:"„Gut, dass Sie es sagen. Jetzt nichts mehr dazu, der Arzt muss das wissen.“",p:30,tr:8,ok:true,img:FB31_IMG.upset,a:"„Nichts mehr? Aber er glüht doch …“",h:"Ehrlich, ohne Vorwurf",x:"Eine halbe 125-mg-Kerze enthält nicht sicher die Hälfte; der Wirkstoff ist im Zäpfchen nicht gleichmäßig verteilt. Wie viel Jonas bekommen hat, weiß niemand genau. Vor dem nächsten Paracetamol braucht es Abstand und ärztlichen Rat, und der Arzt heute Nacht muss Menge und Uhrzeit kennen."},
   {t:"„Das ist für sein Alter zu stark. Ich gebe Ihnen die 75er, die passen besser.“",p:10,tr:-2,img:FB31_IMG.talk,a:"„Ach so, dann nehme ich die. Ab wann darf er das nächste?“",h:"Richtiges Präparat, falscher Moment",x:"75 mg ist die passende Stärke für 5 kg, aber eine Stunde nach unbekannter Menge ist jetzt nicht der Zeitpunkt. Und die Packung in der Tasche lädt ein, früher nachzulegen."},
   {t:"„Halbe Zäpfchen wirken nicht richtig. Geben Sie jetzt gleich ein ganzes 75er nach.“",p:0,tr:-30,img:FB31_IMG.talk,a:"„Gut, dann mache ich das gleich, wenn ich zu Hause bin.“",h:"Dosis gestapelt",x:"Für 4–5 kg unter drei Monaten sieht die Fachinformation 1 Zäpfchen alle 6–8 Stunden vor, höchstens 3 am Tag. Nachlegen nach einer Stunde stapelt Paracetamol bei einem Säugling, dessen Leber noch unreif ist.",gefahr:true,schaden:"Ein Säugling von fünf Kilo bekommt innerhalb einer Stunde zweimal Paracetamol, ohne dass jemand weiß, wie viel es insgesamt war."},
   {t:"„Das war nicht richtig, so etwas dürfen Sie bei einem Säugling nicht machen.“",p:5,tr:-4,img:FB31_IMG.upset,a:"Herr Brückner verstummt und schaut auf die Packung.",h:"Inhaltlich richtig, Wirkung falsch",x:"Der Vorwurf ist sachlich gedeckt, aber ein verunsicherter Großvater, der sich schämt, erzählt beim nächsten Mal nichts mehr. Hier zählt, dass er es gesagt hat."}]}},

 {mech:"mcq",data:{kicker:"Szene 4 · 21:45 · Jonas 10 Wochen · 38,4 °C rektal · trinkt halb · vor 1 h ein halbes 125er",
  merk:{"k": "Was ich weiß", "z": [["Alter", "10 Wochen"], ["Gewicht", "etwa 5 kg"], ["Temperatur", "38,4 °C", 1], ["Trinken", "halbe Flasche", 1], ["Paracetamol vor 1 h", "halbes 125-mg-Zäpfchen", 1]]},
  title:"Was ist jetzt der richtige Weg für Jonas?",
  scene:FB31_IMG.pack,
  wer:"Kunde",
  seconds:60,
  timeoutH:"Zeit abgelaufen",
  timeoutX:"Jonas muss heute Nacht ärztlich gesehen werden. Ich rufe mit Herrn Brückner die 116 117 an.",
  options:[
   {t:"Jetzt mit ihm die 116 117 anrufen: Jonas muss heute Nacht zum Arzt",p:50,tr:10,ok:true,echo:"Heute Nacht noch? So schlimm?",h:"Säugling mit Fieber = Arzt, heute",x:"Unter drei Monaten ist 38,0 °C rektal allein schon ein Grund für eine sofortige ärztliche Untersuchung, auch wenn das Kind sonst munter wirkt. Infektionen verlaufen in diesem Alter oft unauffällig und können schnell kippen. Der Bereitschaftsdienst entscheidet, ob Praxis oder Kinderklinik."},
   {t:"75er Zäpfchen mitgeben, ab drei Uhr nachlegen, dann zum Bereitschaftsdienst",p:15,tr:-2,echo:"Erst nachlegen, dann hinfahren? Und wenn es dann runter ist?",h:"Arzt ja, aber zu spät",x:"Der Arzt ist der richtige Gedanke, aber das Zäpfchen schiebt ihn hinaus. Sinkt das Fieber, wirkt alles harmlos, und die Ursache ist trotzdem nicht geklärt."},
   {t:"Wadenwickel, das 75er ab drei Uhr, und morgen früh zum Kinderarzt gehen",p:0,tr:-30,echo:"Morgen früh, gut. Dann versuche ich, dass er schläft.",h:"Warnzeichen übergangen",x:"Das ist der Rat, der bei einem Vierjährigen passen kann. Bei einem Säugling unter drei Monaten ist Fieber selbst das Warnzeichen. Abwarten bis morgen ist hier nicht vertretbar.",gefahr:true,schaden:"Ein zehn Wochen alter Säugling mit 38,4 °C bleibt die ganze Nacht, ohne dass ein Arzt ihn untersucht."},
   {t:"Ohne Rezept nichts für Säuglinge, er soll direkt in die Kinderklinik fahren",p:10,tr:-6,echo:"In die Klinik … ich hab doch gar kein Auto hier.",h:"Richtiges Ziel, allein gelassen",x:"Die Klinik kann richtig sein, aber ich schicke einen 71-Jährigen nachts los, ohne zu wissen, wie er dorthin kommt. Und das 75er-Zäpfchen ist apothekenpflichtig, nicht verschreibungspflichtig."}]}},

 {mech:"gespraech",data:{kicker:"Szene 5 · Bereitschaftsdienst sagt: Kinderklinik Köln-Riehl, heute Nacht",
  merk:{"k": "Was ich weiß", "z": [["Ziel", "Kinderklinik heute Nacht"], ["Auto", "keins"], ["Eltern", "im Flugzeug, nicht erreichbar"]]},
  title:"Wie helfe ich ihm jetzt weiter?",
  hint:"Die 116 117 empfiehlt, Jonas heute Nacht in der Kinderklinik vorzustellen. Herr Brückner wird blass: „Ich bin mit der Bahn gekommen. Und meine Tochter geht nicht ans Telefon.“",
  scene:FB31_IMG.c,
  wer:"Kunde",
  options:[
   {t:"„Ich rufe Ihnen ein Taxi und schreibe auf, was Sie dort sagen müssen.“",p:25,tr:8,ok:true,img:FB31_IMG.talk,a:"„Würden Sie das machen? Danke. Ich bin ganz durcheinander.“",h:"Weg geebnet",x:"Taxi rufen und einen Zettel mitgeben: Alter, Gewicht, gemessene Temperatur mit Uhrzeit, Trinkmenge, halbes 125-mg-Zäpfchen mit Uhrzeit. Kommt eines der Notfallzeichen dazu, sofort die 112."},
   {t:"„Warten Sie mit dem Kleinen zu Hause, bis Ihre Tochter landet, dann fahren Sie.“",p:10,tr:-2,img:FB31_IMG.upset,a:"„Die landet um halb zwei … so lange?“",h:"Zeit verloren",x:"Die Eltern müssen informiert werden, aber die Untersuchung wartet nicht auf die Landung. Der Großvater darf und soll jetzt handeln."},
   {t:"„Rufen Sie einfach die 112, die holen Jonas ab und bringen ihn hin.“",p:5,tr:-4,img:FB31_IMG.upset,a:"„Den Rettungswagen? Für Fieber? Ist das nicht übertrieben?“",h:"Rettungsdienst als Taxi",x:"Ohne Notfallzeichen ist der Rettungsdienst nicht der Weg. Er bleibt für Bewusstseinsstörung, Atemnot oder Hautblutungen. Das erkläre ich ihm, statt die 112 als Fahrdienst zu nennen."},
   {t:"„Fragen Sie doch einen Nachbarn, ob er Sie beide eben hinfahren kann.“",p:5,tr:-4,img:FB31_IMG.upset,a:"„Um diese Uhrzeit? Ich kenne da niemanden.“",h:"Problem zurückgegeben",x:"Klingt hilfsbereit, löst aber nichts. Er steht wieder allein da."}]}},

 {mech:"truefalse",data:{kicker:"Szene 6 · Auf dem Zettel für Herrn Brückner",
  title:"Taxi zur Kinderklinik ist geplant. Wann ist stattdessen sofort die 112 richtig? Richtig oder falsch?",
  scene:FB31_IMG.zettel,
  trueLabel:"Sofort 112",
  falseLabel:"Nicht nötig",
  okH:"Beratung sitzt",
  badH:"Lücken in der Beratung",
  items:[
   {"t": "Jonas ist kaum zu wecken und reagiert nicht wie sonst.", "ok": true, "why": "Bewusstseinsstörung ist immer ein Notfall."},
   {"t": "Er atmet sehr schnell oder stöhnt bei jedem Atemzug.", "ok": true, "why": "Atemnot beim Säugling wartet nicht auf das Taxi."},
   {"t": "Es zeigen sich rot-violette Flecken, die beim Draufdrücken nicht verblassen.", "ok": true, "why": "Hautblutungen bei Fieber können eine schwere Infektion anzeigen."},
   {"t": "Er weint im Taxi laut und lässt sich kurz nicht beruhigen.", "ok": false, "why": "Weinen allein ist kein Notfallzeichen; der Weg in die Klinik bleibt richtig."},
   {"t": "Das Thermometer zeigt im Taxi 38,1 °C statt 38,4 °C.", "ok": false, "why": "Kleine Schwankungen ändern nichts. Er fährt trotzdem zur Untersuchung, nicht zurück nach Hause."}],
  expl:"Der Zettel trennt zwei Wege: Kinderklinik heute Nacht ist der Plan; die 112 ist für Zeichen, bei denen jede Minute zählt."}},

 {mech:"comic",data:{kicker:"Szene 7 · 22:05",
  title:"Taxi vor der Notdienstklappe. Herr Brückner steigt mit der Babyschale ein, den gelben Zettel in der Hand.",
  cta:"Fertig →",
  bubbles:[
   {"who": "Ich", "txt": "In der Dokumentation: Uhrzeit, 38,4 °C rektal, halbes Paracetamol 125 mg um 20:40, Weiterleitung über 116 117 an die Kinderklinik."},
   {"who": "Ich", "txt": "Er wollte Zäpfchen. Er bekam einen Arzt für Jonas."}],
  visual:{seq:[{img:FB31_IMG.c, ms:1800},{img:FB31_IMG.zettel, ms:1800}]}}}
  ],

/* ============================== ENGLISH ============================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · Tuesday, 9:40 pm · night service",
  title:"Night-service hatch, Köln-Ehrenfeld, drizzle. An elderly man with a baby carrier on his arm rings twice in quick succession. Jonas is asleep in it.",
  cta:"Next →",
  bubbles:[
   {"who": "Customer", "txt": "Good evening. I need fever suppositories for my grandson. And something for cold compresses."},
   {"who": "Customer", "txt": "His parents are on a plane to Lisbon. It's my first night alone with him."}],
  visual:{seq:[{img:FB31_IMG.a, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Scene 2 · Night service · grandson with fever · grandad alone",
  title:"Jonas is asleep in the baby carrier, and Mr Brückner wants to get home quickly. Choose the three questions that decide things now.",
  scene:FB31_IMG.neutral,
  hint:"Questions left: {n}.",
  pick:3,
  goodVal:6,
  okH:"The right questions",
  badH:"Important questions missing",
  questions:[
   {"q": "How old is Jonas exactly, in weeks?", "a": "\"Ten weeks. Five kilos, my daughter said.\"", "val": 7},
   {"q": "How and where did you take his temperature?", "a": "\"In his bottom, with the parents' thermometer. 38.4.\"", "val": 7},
   {"q": "Is he drinking as much as usual right now?", "a": "\"Only half of his last bottle. Otherwise he's quite lively.\"", "val": 6},
   {"q": "Is he bottle-fed or breastfed at the moment?", "a": "\"Bottle, the formula is in the cupboard.\"", "val": 0},
   {"q": "When are the parents coming back home?", "a": "\"On Friday. Why?\"", "val": 0},
   {"q": "Does he have siblings who are ill right now?", "a": "\"His sister had a cold last week.\"", "val": 0}],
  expl:"Age, how the temperature was taken and drinking decide. Under three months, 38.0 °C rectal counts as fever, and drinking poorly is often the first sign that something is wrong in a baby. The sister's cold explains nothing: a baby with fever must still be seen by a doctor."}},

 {mech:"gespraech",data:{kicker:"Scene 3 · Jonas · 10 weeks · about 5 kg · 38.4 °C rectal · drinking half",
  merk:{"k": "What I know", "z": [["Age", "10 weeks"], ["Weight", "about 5 kg"], ["Temperature", "38.4 °C", 1], ["Drinking", "half a bottle", 1]]},
  title:"What do I say about the half suppository?",
  hint:"Mr Brückner pulls an opened pack of suppositories out of his coat pocket: \"I already gave him half of one, an hour ago. From my daughter's cupboard. It isn't helping.\" On the pack: paracetamol 125 mg, for children from 3 months. It belongs to his big sister.",
  scene:FB31_IMG.b,
  wer:"Customer",
  options:[
   {t:"\"Good that you told me. Nothing more now, the doctor needs to know this.\"",p:30,tr:8,ok:true,img:FB31_IMG.upset,a:"\"Nothing more? But he's burning up …\"",h:"Honest, no blame",x:"Half a 125 mg suppository does not reliably contain half the dose; the drug is not evenly distributed in it. Nobody knows exactly how much Jonas received. Before the next paracetamol there must be a gap and medical advice, and tonight's doctor must know the amount and time."},
   {t:"\"That's too strong for his age. I'll give you the 75s, they suit him better.\"",p:10,tr:-2,img:FB31_IMG.talk,a:"\"Oh, then I'll take those. When can he have the next one?\"",h:"Right product, wrong moment",x:"75 mg is the right strength for 5 kg, but one hour after an unknown amount is not the time. And a pack in his pocket invites giving the next dose too early."},
   {t:"\"Half suppositories don't work properly. Give him a whole 75 right away now.\"",p:0,tr:-30,img:FB31_IMG.talk,a:"\"Right, I'll do that as soon as I'm home.\"",h:"Doses stacked",x:"For 4–5 kg under three months the product information gives 1 suppository every 6–8 hours, at most 3 a day. Topping up after an hour stacks paracetamol in a baby whose liver is still immature.",gefahr:true,schaden:"A five-kilo baby is given paracetamol twice within one hour, and nobody knows how much it was in total."},
   {t:"\"That wasn't right, you mustn't do something like that with a baby.\"",p:5,tr:-4,img:FB31_IMG.upset,a:"Mr Brückner falls silent and stares at the pack.",h:"Right in content, wrong in effect",x:"The criticism is factually correct, but an unsettled grandfather who feels ashamed will say nothing next time. What counts here is that he told me."}]}},

 {mech:"mcq",data:{kicker:"Scene 4 · 9:45 pm · Jonas 10 weeks · 38.4 °C rectal · drinking half · 1 h ago half a 125",
  merk:{"k": "What I know", "z": [["Age", "10 weeks"], ["Weight", "about 5 kg"], ["Temperature", "38.4 °C", 1], ["Drinking", "half a bottle", 1], ["Paracetamol 1 h ago", "half a 125 mg suppository", 1]]},
  title:"What is the right way forward for Jonas now?",
  scene:FB31_IMG.pack,
  wer:"Customer",
  seconds:60,
  timeoutH:"Time's up",
  timeoutX:"Jonas must be seen by a doctor tonight. I call the medical on-call service 116 117 with Mr Brückner.",
  options:[
   {t:"Call the on-call service 116 117 with him now: Jonas needs a doctor tonight",p:50,tr:10,ok:true,echo:"Tonight? Is it that serious?",h:"Feverish baby = doctor, today",x:"Under three months, 38.0 °C rectal is on its own a reason for an immediate medical examination, even if the baby otherwise seems lively. Infections at this age often look harmless and can turn quickly. The on-call service decides between practice and children's hospital."},
   {t:"Give him the 75 suppositories, next dose from 3 am, then go to the on-call doctor",p:15,tr:-2,echo:"Give it first, then go? And if the fever's down by then?",h:"Doctor yes, but too late",x:"The doctor is the right idea, but the suppository pushes it back. If the fever drops, everything looks harmless, and the cause is still unknown."},
   {t:"Cold compresses, the 75 from 3 am, and to the paediatrician tomorrow morning",p:0,tr:-30,echo:"Tomorrow morning, good. Then I'll try to get him to sleep.",h:"Warning sign ignored",x:"That is advice that can fit a four-year-old. In a baby under three months the fever itself is the warning sign. Waiting until tomorrow is not justifiable here.",gefahr:true,schaden:"A ten-week-old baby with 38.4 °C spends the whole night without a doctor examining him."},
   {t:"Nothing for babies without a prescription, he should drive straight to hospital",p:10,tr:-6,echo:"To the hospital … I don't even have a car here.",h:"Right goal, left alone",x:"The hospital may be right, but I am sending a 71-year-old out at night without knowing how he will get there. And the 75 mg suppository is pharmacy-only, not prescription-only."}]}},

 {mech:"gespraech",data:{kicker:"Scene 5 · The on-call service says: children's hospital Köln-Riehl, tonight",
  merk:{"k": "What I know", "z": [["Destination", "children's hospital tonight"], ["Car", "none"], ["Parents", "on the plane, unreachable"]]},
  title:"How do I help him now?",
  hint:"The 116 117 service recommends taking Jonas to the children's hospital tonight. Mr Brückner goes pale: \"I came by tram. And my daughter isn't answering.\"",
  scene:FB31_IMG.c,
  wer:"Customer",
  options:[
   {t:"\"I'll call you a taxi and write down what you need to tell them there.\"",p:25,tr:8,ok:true,img:FB31_IMG.talk,a:"\"Would you do that? Thank you. I'm all over the place.\"",h:"Way cleared",x:"Call a taxi and hand him a note: age, weight, measured temperature with time, amount drunk, half a 125 mg suppository with time. If any emergency sign appears, call emergency services immediately."},
   {t:"\"Wait at home with the little one until your daughter lands, then go together.\"",p:10,tr:-2,img:FB31_IMG.upset,a:"\"She lands at half past one … that long?\"",h:"Time lost",x:"The parents must be told, but the examination does not wait for the landing. The grandfather may and should act now."},
   {t:"\"Just call emergency services, they'll pick Jonas up and take him there.\"",p:5,tr:-4,img:FB31_IMG.upset,a:"\"An ambulance? For a fever? Isn't that over the top?\"",h:"Ambulance as a taxi",x:"Without emergency signs the ambulance is not the way. It is for altered consciousness, breathing difficulty or skin bleeding. I explain that instead of offering it as a ride."},
   {t:"\"Why not ask a neighbour whether they could drive you both there quickly?\"",p:5,tr:-4,img:FB31_IMG.upset,a:"\"At this hour? I don't know anyone there.\"",h:"Problem handed back",x:"Sounds helpful, solves nothing. He is left on his own again."}]}},

 {mech:"truefalse",data:{kicker:"Scene 6 · On the note for Mr Brückner",
  title:"A taxi to the children's hospital is planned. When should he call emergency services instead, right away? True or false?",
  scene:FB31_IMG.zettel,
  trueLabel:"Call emergency services",
  falseLabel:"Not needed",
  okH:"Counselling complete",
  badH:"Gaps in the counselling",
  items:[
   {"t": "Jonas is hard to wake and doesn't respond as usual.", "ok": true, "why": "Altered consciousness is always an emergency."},
   {"t": "He breathes very fast or groans with every breath.", "ok": true, "why": "Breathing difficulty in a baby doesn't wait for the taxi."},
   {"t": "Red-purple spots appear that do not fade when pressed.", "ok": true, "why": "Skin bleeding with fever can signal a severe infection."},
   {"t": "He cries loudly in the taxi and can't be calmed for a moment.", "ok": false, "why": "Crying alone is not an emergency sign; going to the hospital remains right."},
   {"t": "The thermometer shows 38.1 °C in the taxi instead of 38.4 °C.", "ok": false, "why": "Small fluctuations change nothing. He still goes to be examined, not back home."}],
  expl:"The note separates two paths: the children's hospital tonight is the plan; emergency services are for signs where every minute counts."}},

 {mech:"comic",data:{kicker:"Scene 7 · 10:05 pm",
  title:"Taxi at the night-service hatch. Mr Brückner gets in with the baby carrier, the yellow note in his hand.",
  cta:"Done →",
  bubbles:[
   {"who": "Me", "txt": "In the records: time, 38.4 °C rectal, half paracetamol 125 mg at 8:40 pm, referred via 116 117 to the children's hospital."},
   {"who": "Me", "txt": "He wanted suppositories. He got a doctor for Jonas."}],
  visual:{seq:[{img:FB31_IMG.c, ms:1800},{img:FB31_IMG.zettel, ms:1800}]}}}
  ],

/* ============================== العربية ============================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · الثلاثاء، الساعة 21:40 · المناوبة الليلية",
  title:"نافذة المناوبة الليلية (Notdienstklappe) في Köln-Ehrenfeld، ورذاذ مطر. رجل مسنّ يحمل كرسي رضيع ينام فيه Jonas، ويقرع الجرس مرتين متتاليتين.",
  cta:"التالي ←",
  bubbles:[
   {"who": "الزبون", "txt": "مساء الخير. أحتاج تحاميل خافضة للحرارة لحفيدي، وشيئاً للكمادات."},
   {"who": "الزبون", "txt": "والداه في الطائرة إلى لشبونة، وهذه أول ليلة يبقى فيها عندي."}],
  visual:{seq:[{img:FB31_IMG.a, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"المشهد 2 · المناوبة الليلية · حفيد محموم · الجد وحده",
  title:"ينام Jonas في كرسي الرضيع، والسيد Brückner يريد العودة إلى البيت بسرعة. اختر الأسئلة الثلاثة التي تحسم الأمر الآن.",
  scene:FB31_IMG.neutral,
  hint:"الأسئلة المتبقية: {n}.",
  pick:3,
  goodVal:6,
  okH:"الأسئلة الصحيحة",
  badH:"تنقص أسئلة مهمة",
  questions:[
   {"q": "كم عمر Jonas بالضبط، بالأسابيع؟", "a": "«عشرة أسابيع، ووزنه خمسة كيلوغرامات كما قالت ابنتي.»", "val": 7},
   {"q": "كيف قستَ حرارته، وفي أي موضع؟", "a": "«في الشرج، بميزان حرارة والديه. 38,4.»", "val": 7},
   {"q": "هل يشرب الآن بقدر ما يشرب عادة؟", "a": "«شرب نصف الرضّاعة الأخيرة فقط. وفيما عدا ذلك نشيط.»", "val": 6},
   {"q": "هل يرضع من الرضّاعة أم من أمه؟", "a": "«من الرضّاعة، والحليب المجفف في الخزانة.»", "val": 0},
   {"q": "متى يعود والداه من السفر إلى البيت؟", "a": "«يوم الجمعة. لماذا؟»", "val": 0},
   {"q": "هل له إخوة مرضى في هذه الأيام؟", "a": "«أخته كان عندها زكام الأسبوع الماضي.»", "val": 0}],
  expl:"العمر وطريقة القياس والشرب هي ما يحسم الأمر. تحت ثلاثة أشهر تُعدّ 38,0 °C في الشرج حمّى، وضعف الشرب عند الرضيع غالباً أول علامة على أن شيئاً ليس على ما يرام. وزكام الأخت لا يفسّر شيئاً، فالرضيع المحموم يجب أن يفحصه طبيب على أي حال."}},

 {mech:"gespraech",data:{kicker:"المشهد 3 · Jonas · ‏10 أسابيع · نحو 5 كغ · ‏38,4 °C في الشرج · يشرب النصف",
  merk:{"k": "ما أعرفه", "z": [["العمر", "10 أسابيع"], ["الوزن", "نحو 5 كغ"], ["الحرارة", "38,4 °C", 1], ["الشرب", "نصف رضّاعة", 1]]},
  title:"ماذا أقول عن نصف التحميلة؟",
  hint:"يُخرج السيد Brückner من جيب معطفه علبة تحاميل مفتوحة: «أعطيته نصف تحميلة قبل ساعة، من خزانة ابنتي، لكنها لا تنفع.» على العلبة: باراسيتامول (Paracetamol) ‏125 mg، للأطفال من عمر 3 أشهر. والعلبة لأخته الكبرى.",
  scene:FB31_IMG.b,
  wer:"الزبون",
  options:[
   {t:"«جيد أنك أخبرتني. لا شيء إضافياً الآن، والطبيب يجب أن يعرف.»",p:30,tr:8,ok:true,img:FB31_IMG.upset,a:"«لا شيء؟ لكنه يشتعل حرارة…»",h:"صدق دون لوم",x:"نصف تحميلة 125 mg لا يحوي نصف الجرعة بالضرورة، لأن المادة الفعالة غير موزعة فيها بالتساوي. لا أحد يعرف بالضبط كم أخذ Jonas. قبل جرعة الباراسيتامول التالية لا بد من فاصل ومن رأي طبي، وطبيب الليلة يجب أن يعرف الكمية والوقت."},
   {t:"«هذه أقوى من عمره. سأعطيك تحاميل 75، فهي أنسب له.»",p:10,tr:-2,img:FB31_IMG.talk,a:"«آه، إذن آخذها. ومتى أعطيه التالية؟»",h:"الدواء صحيح والتوقيت خاطئ",x:"‏75 mg هي القوة المناسبة لوزن 5 كغ، لكن بعد ساعة من كمية مجهولة ليس هذا وقتها. والعلبة في جيبه تغري بإعطاء الجرعة التالية مبكراً."},
   {t:"«أنصاف التحاميل لا تعمل جيداً. أعطه الآن تحميلة 75 كاملة فوراً.»",p:0,tr:-30,img:FB31_IMG.talk,a:"«حسناً، سأفعل ذلك حين أصل إلى البيت.»",h:"تراكم الجرعات",x:"لوزن 4 إلى 5 كغ تحت ثلاثة أشهر تنصّ النشرة العلمية (Fachinformation) على تحميلة واحدة كل 6 إلى 8 ساعات، وثلاث في اليوم على الأكثر. إعطاء جرعة بعد ساعة يراكم الباراسيتامول عند رضيع كبده لم يكتمل نضجه.",gefahr:true,schaden:"رضيع وزنه خمسة كيلوغرامات يأخذ الباراسيتامول مرتين خلال ساعة واحدة، ولا أحد يعرف الكمية الكلية."},
   {t:"«هذا لم يكن صحيحاً، ولا يجوز أن تفعل هذا مع رضيع أبداً.»",p:5,tr:-4,img:FB31_IMG.upset,a:"يصمت السيد Brückner ويحدّق في العلبة.",h:"صحيح المضمون، خاطئ الأثر",x:"اللوم صحيح من حيث المعلومة، لكن جداً مرتبكاً يشعر بالخجل لن يقول شيئاً في المرة القادمة. المهم هنا أنه أخبرني."}]}},

 {mech:"mcq",data:{kicker:"المشهد 4 · الساعة 21:45 · Jonas ‏10 أسابيع · ‏38,4 °C في الشرج · يشرب النصف · قبل ساعة نصف تحميلة 125",
  merk:{"k": "ما أعرفه", "z": [["العمر", "10 أسابيع"], ["الوزن", "نحو 5 كغ"], ["الحرارة", "38,4 °C", 1], ["الشرب", "نصف رضّاعة", 1], ["باراسيتامول قبل ساعة", "نصف تحميلة 125 mg", 1]]},
  title:"ما الطريق الصحيح لـ Jonas الآن؟",
  scene:FB31_IMG.pack,
  wer:"الزبون",
  seconds:60,
  timeoutH:"انتهى الوقت",
  timeoutX:"يجب أن يفحص طبيب Jonas الليلة. أتصل مع السيد Brückner بخدمة المناوبة الطبية (116 117).",
  options:[
   {t:"أتصل معه الآن بالمناوبة الطبية (116 117)، فـ Jonas يحتاج طبيباً الليلة",p:50,tr:10,ok:true,echo:"الليلة؟ هل الأمر بهذه الخطورة؟",h:"رضيع محموم يعني طبيباً اليوم",x:"تحت ثلاثة أشهر تكفي 38,0 °C في الشرج وحدها سبباً لفحص طبي فوري، حتى لو بدا الطفل نشيطاً. العدوى في هذا العمر تبدو غالباً بلا علامات، وقد تتدهور بسرعة. والمناوبة الطبية تقرر هل يذهب إلى عيادة أم إلى مستشفى أطفال."},
   {t:"أعطيه تحاميل 75، والجرعة التالية من الثالثة، ثم يذهب إلى طبيب المناوبة",p:15,tr:-2,echo:"أعطيه أولاً ثم أذهب؟ وإن انخفضت الحرارة عندها؟",h:"الطبيب نعم، لكن متأخراً",x:"فكرة الطبيب صحيحة، لكن التحميلة تؤخرها. إن انخفضت الحرارة بدا كل شيء بسيطاً، والسبب ما زال مجهولاً."},
   {t:"كمادات، وتحميلة 75 من الثالثة، ثم إلى طبيب الأطفال صباح الغد",p:0,tr:-30,echo:"صباح الغد، حسناً. سأحاول أن أجعله ينام.",h:"تجاهل علامة الإنذار",x:"هذه نصيحة قد تناسب طفلاً في الرابعة. أما عند رضيع تحت ثلاثة أشهر فالحمّى نفسها هي علامة الإنذار، والانتظار حتى الصباح غير مقبول هنا.",gefahr:true,schaden:"رضيع عمره عشرة أسابيع وحرارته 38,4 °C يقضي الليل كله دون أن يفحصه طبيب."},
   {t:"لا شيء للرضّع دون وصفة، وعليه أن يذهب مباشرة إلى المستشفى",p:10,tr:-6,echo:"المستشفى… ليست عندي سيارة هنا أصلاً.",h:"الهدف صحيح لكنه تُرك وحده",x:"قد يكون المستشفى صحيحاً، لكنني أرسل رجلاً في الحادية والسبعين في الليل دون أن أعرف كيف سيصل. ثم إن تحاميل 75 mg تُصرف من الصيدلية دون وصفة طبية."}]}},

 {mech:"gespraech",data:{kicker:"المشهد 5 · المناوبة الطبية تقول: مستشفى الأطفال في Köln-Riehl، الليلة",
  merk:{"k": "ما أعرفه", "z": [["الوجهة", "مستشفى الأطفال الليلة"], ["السيارة", "لا توجد"], ["الوالدان", "في الطائرة، لا يردّان"]]},
  title:"كيف أساعده الآن؟",
  hint:"توصي خدمة 116 117 بعرض Jonas على مستشفى الأطفال الليلة. يشحب وجه السيد Brückner: «جئت بالترام، وابنتي لا تردّ على الهاتف.»",
  scene:FB31_IMG.c,
  wer:"الزبون",
  options:[
   {t:"«سأطلب لك سيارة أجرة، وأكتب لك ما يجب أن تقوله هناك.»",p:25,tr:8,ok:true,img:FB31_IMG.talk,a:"«هل تفعل ذلك؟ شكراً، أنا مرتبك تماماً.»",h:"مهّدت له الطريق",x:"أطلب سيارة أجرة وأعطيه ورقة فيها: العمر، والوزن، والحرارة المقيسة مع الوقت، وكمية الشرب، ونصف تحميلة 125 mg مع الوقت. وإن ظهرت أي علامة طوارئ فليتصل بالإسعاف (112) فوراً."},
   {t:"«انتظر في البيت مع الصغير حتى تهبط ابنتك، ثم اذهبا معاً.»",p:10,tr:-2,img:FB31_IMG.upset,a:"«تهبط في الواحدة والنصف… كل هذا الوقت؟»",h:"ضياع الوقت",x:"يجب إبلاغ الوالدين، لكن الفحص لا ينتظر هبوط الطائرة. يحق للجد أن يتصرف الآن، وعليه ذلك."},
   {t:"«اتصل بالإسعاف (112) ببساطة، سيأخذون Jonas إلى هناك.»",p:5,tr:-4,img:FB31_IMG.upset,a:"«سيارة إسعاف؟ من أجل حمّى؟ أليس هذا مبالغة؟»",h:"الإسعاف ليس سيارة أجرة",x:"دون علامات طوارئ ليس الإسعاف هو الطريق، فهو لاضطراب الوعي وضيق التنفس والنزف تحت الجلد. أشرح له ذلك بدل أن أقدّمه وسيلة نقل."},
   {t:"«لماذا لا تسأل أحد الجيران أن يوصلكما إلى هناك بسرعة؟»",p:5,tr:-4,img:FB31_IMG.upset,a:"«في هذه الساعة؟ لا أعرف أحداً هناك.»",h:"أعدت المشكلة إليه",x:"يبدو كلاماً مساعداً، لكنه لا يحل شيئاً، ويبقى الجد وحده من جديد."}]}},

 {mech:"truefalse",data:{kicker:"المشهد 6 · على الورقة التي أعطيها للسيد Brückner",
  title:"سيارة الأجرة إلى مستشفى الأطفال هي الخطة. متى يكون الاتصال بالإسعاف (112) فوراً هو الصحيح بدلاً منها؟ صحيح أم خطأ؟",
  scene:FB31_IMG.zettel,
  trueLabel:"الإسعاف (112) فوراً",
  falseLabel:"لا داعي",
  okH:"الإرشاد مكتمل",
  badH:"ثغرات في الإرشاد",
  items:[
   {"t": "يصعب إيقاظ Jonas ولا يتجاوب كعادته.", "ok": true, "why": "اضطراب الوعي حالة طارئة دائماً."},
   {"t": "يتنفس بسرعة شديدة أو يئنّ مع كل نفَس.", "ok": true, "why": "ضيق التنفس عند الرضيع لا ينتظر سيارة الأجرة."},
   {"t": "تظهر بقع حمراء بنفسجية لا تختفي عند الضغط عليها.", "ok": true, "why": "النزف تحت الجلد مع الحمّى قد يدل على عدوى شديدة."},
   {"t": "يبكي بصوت عالٍ في السيارة ولا يهدأ لبعض الوقت.", "ok": false, "why": "البكاء وحده ليس علامة طوارئ، والذهاب إلى المستشفى يبقى هو الصحيح."},
   {"t": "يُظهر الميزان في السيارة 38,1 °C بدلاً من 38,4 °C.", "ok": false, "why": "التذبذب البسيط لا يغيّر شيئاً، فيكمل طريقه إلى الفحص ولا يعود إلى البيت."}],
  expl:"الورقة تفصل بين طريقين: مستشفى الأطفال الليلة هو الخطة، والإسعاف للعلامات التي تكون فيها كل دقيقة مهمة."}},

 {mech:"comic",data:{kicker:"المشهد 7 · الساعة 22:05",
  title:"سيارة أجرة أمام نافذة المناوبة. يركب السيد Brückner ومعه كرسي الرضيع، والورقة الصفراء في يده.",
  cta:"انتهى ←",
  bubbles:[
   {"who": "أنا", "txt": "أسجّل في التوثيق: الوقت، و38,4 °C في الشرج، ونصف تحميلة باراسيتامول 125 mg في الساعة 20:40، والإحالة عبر 116 117 إلى مستشفى الأطفال."},
   {"who": "أنا", "txt": "أراد تحاميل، فحصل لـ Jonas على طبيب."}],
  visual:{seq:[{img:FB31_IMG.c, ms:1800},{img:FB31_IMG.zettel, ms:1800}]}}}
  ]
};
