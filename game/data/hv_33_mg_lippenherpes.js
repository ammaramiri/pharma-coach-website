/* Rechtsstand und Gueltigkeit (U-207): fachlich geprueft am 24.12.2026 laut FALL_HV_33, Fachlicher Kern. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_33_mg_lippenherpes"]={rechtsstand:"2026-12-24",gueltigBis:"2027-12-31"};
/* Quellen (aus FALL_HV_33, Fachlicher Kern):
   - Fachinformation Zovirax Lippenherpescreme, Abschnitte 4.1 bis 4.4 (Stand 05/2019)
   - ebenda, Abschnitt 4.4
   - HSE und NHS, „Neonatal herpes“
   - aponet.de, 06.03.2026
   - gesundheit.gv.at, „Fieberblase“
   - Pharmazeutische Zeitung, „Wie gefährlich ist Herpes für Babys?“
*/
/* =====================================================================
   HV-TISCH · CUS033 · mg_lippenherpes · Der Buchhändler
   Lippenherpes beim jungen Vater, Neugeborenes (2 Wochen) zu Hause:
   Aciclovir jetzt, kein Kuss, Kinderarzt heute, drei Wochen Vorsicht.
   Inhalt: 02_Fallsammlungen/FALL_HV_33_lippenherpes_v1.md, von Ammar
   abgenommen (24.12.2026). Wortgetreu übernommen, nur Felder umgesetzt.
   Punkte: ask3 40 · mcq 50 · gespraech 45 · gespraech 35 · truefalse 30 = 200.
   mcq: 1 von höchstens 3. Gefahr: S4 C, S5 C.
   Keine neue Mechanik. Personen und Orte konstruiert. Keine Markennamen.
   Situation (Text unter dem Bild) steht im Feld hint. Schritt 7: die
   Bildfolge ist auf den Takt der Sprechblasen gerechnet.
   27.12.2026: Schritt 3 ist jetzt ein Regal (shelf, 6 Packungen) statt mcq
   (Auftrag HV-Tisch, AUFTRAG_Technik_Regale_HV33_bis_HV41).
===================================================================== */

var HV33_IMG = {
  a:"assets/PCG_SCN_CUS033_A_ENTRANCE_v001.webp",
  b:"assets/PCG_SCN_CUS033_B_COUNTER_v001.webp",
  c:"assets/PCG_SCN_CUS033_C_HANDY_v001.webp",
  d:"assets/PCG_SCN_CUS033_D_TELEFON_v001.webp",
  e:"assets/PCG_SCN_CUS033_E_STILLE_v001.webp",
  f:"assets/PCG_SCN_CUS033_F_NACHT_LESEN_v001.webp",
  g:"assets/PCG_SCN_CUS033_G_TRAGETUCH_v001.webp",
  h:"assets/PCG_SCN_CUS033_H_TRESEN_MILA_v001.webp",
  i:"assets/PCG_SCN_CUS033_I_KUSS_v001.webp",
  creme:"assets/PCG_DET_CUS033_01_CREME_v001.webp",
  mila:"assets/PCG_DET_CUS033_02_MILA_v001.webp",
  zettel:"assets/PCG_DET_CUS033_03_ZETTEL_v001.webp",
  maske:"assets/PCG_DET_CUS033_04_MASKE_v001.webp",
  neutral:"assets/PCG_CU_CUS033_P04_CU-NEUTRAL_v001.webp",
  talk:"assets/PCG_CU_CUS033_P05_CU-TALK_v001.webp",
  happy:"assets/PCG_CU_CUS033_P06_CU-HAPPY_v001.webp",
  upset:"assets/PCG_CU_CUS033_P07_CU-WORRIED_v001.webp"
};

TOPICS.mg_lippenherpes = {
  persona:"papa", cus:"CUS033",
  de:"Einmal die Herpescreme, bitte.", en:"The cold sore cream, please.", ar:"كريم الهربس من فضلك.",
  tag:"HV",
  banner:"assets/PCG_CARD_CUS033_v001.webp",
  sub:{de:"HV-Tisch · Lippenherpes", en:"Counter · Cold sore", ar:"الكاونتر · هربس الشفاه"},
  badges:[],

/* ============================== DEUTSCH ============================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Mittwoch, 11:20",
  title:"Eine Apotheke in Hannover-Linden. Ein junger Mann mit müden Augen kommt schnell herein, ein Tuch über der Schulter.",
  cta:"Weiter →",
  bubbles:[
   {"who": "Kunde", "txt": "Einmal die Herpescreme, bitte. Ich kenne das schon."},
   {"who": "Kunde", "txt": "Es kribbelt seit heute früh. Ich stehe im Halteverbot, geht das schnell?"}],
  visual:{seq:[{img:HV33_IMG.a, ms:1800},{img:HV33_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Szene 2 · Kribbeln an der Lippe · steht im Halteverbot",
  title:"Herr Hartung hat wenig Zeit. Wähle die drei Fragen, die jetzt entscheiden.",
  scene:HV33_IMG.b,
  hint:"Fragen übrig: {n}.",
  pick:3,
  goodVal:10,
  okH:"Die richtigen Fragen gestellt",
  badH:"Wichtige Fragen fehlen",
  questions:[
   {"q": "Seit wann spüren Sie das Kribbeln an der Lippe?", "a": "„Seit heute früh. Bläschen sind noch keine da.“", "val": 10},
   {"q": "Hatten Sie das schon öfter an dieser Stelle?", "a": "„Zweimal im Jahr, immer genau hier.“", "val": 10},
   {"q": "Wer lebt mit Ihnen zu Hause, auch Kinder?", "a": "„Meine Frau. Und seit zwei Wochen Mila.“", "val": 20},
   {"q": "Welche Creme hatten Sie beim letzten Mal?", "a": "„Irgendeine kleine Tube. Die ist weg.“", "val": 0},
   {"q": "Haben Sie im Moment viel Stress im Laden?", "a": "„In einem kleinen Buchladen? Immer.“", "val": 0},
   {"q": "Waren Sie in letzter Zeit lange in der Sonne?", "a": "„Im Moment sehe ich nur nachts den Mond.“", "val": 0}],
  expl:"Der Beginn zeigt, ob die Creme noch viel bringt. Das bekannte Muster spricht für Lippenherpes. Und die Frage nach dem Zuhause ist die wichtigste: Für ihn ist der Herpes lästig, für ein Neugeborenes kann er gefährlich werden. Stress und Sonne können Auslöser sein, ändern heute aber nichts an der Beratung."}},

 {mech:"shelf",data:{kicker:"Szene 3 · Herr Hartung, 31 · kennt seinen Lippenherpes",
  merk:{"k": "Was ich weiß", "z": [["Kribbeln", "seit heute früh, keine Bläschen"], ["Früher", "zweimal im Jahr, gleiche Stelle"], ["Zu Hause", "Mila, 2 Wochen", 1]]},
  title:"Er spürt das Kribbeln seit heute früh. Was gebe ich ihm?",
  hint:"Sein Handy leuchtet auf dem Tresen auf. Das Hintergrundbild zeigt ein schlafendes Baby. „Das ist Mila, zwei Wochen alt“, sagt er und lächelt zum ersten Mal.",
  visual:{seq:[{img:HV33_IMG.c, ms:1800},{img:HV33_IMG.mila, ms:1800}]},
  wer:"Kunde",
  boxes:[
   {"n": "Aciclovir-ratiopharm Lippenherpescreme", "s": "Creme, Aciclovir 5 %", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "Gleich hier auftragen? Gut, dann habe ich es hinter mir.", "h": "Der richtige Moment", "x": "Aciclovir hemmt die Vermehrung des Virus und wirkt am besten, bevor Bläschen da sind. Darum trägt er sie gleich hier zum ersten Mal auf. Der Schutz für Mila kommt als Nächstes."},
   {"n": "Compeed Herpesbläschen-Patch", "s": "Pflaster ohne Wirkstoff", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "Ein Pflaster? Gut für Mila. Aber stoppt das auch das Virus?", "h": "An Mila gedacht, den Zeitpunkt verpasst", "x": "Abdecken ist ein guter Gedanke und kann das Kribbeln lindern. Aber das Pflaster enthält keinen Wirkstoff gegen das Virus. Es ersetzt auch weder Händewaschen noch Kussverbot."},
   {"n": "FeniHydrocort Creme 0,5 %", "s": "Creme, Hydrocortison", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "Cortison? Das hilft doch gegen alles, was rot ist.", "gefahr": true, "schaden": "Das Virus breitet sich aus. Zwei Tage später ist die halbe Oberlippe voller Bläschen, und er muss bei Mila viel länger vorsichtig sein.", "h": "Dem Virus die Tür geöffnet", "x": "Hydrocortison allein dämpft die Abwehr der Haut. Bei Herpes darf diese Creme laut Packungsbeilage nicht angewendet werden."},
   {"n": "Bepanthen Wund- und Heilsalbe", "s": "Salbe, Dexpanthenol 5 %", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Die haben wir schon zu Hause. Für Milas Po.", "h": "Pflegt, bekämpft aber nichts", "x": "Dexpanthenol kann später helfen, wenn Krusten spannen. Gegen das Virus tut es nichts, und die beste Zeit für Aciclovir ist jetzt."},
   {"n": "Fenistil Gel", "s": "Gel, Dimetinden", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Das nehmen wir immer bei Mückenstichen.", "h": "Juckreiz ist nicht der Gegner", "x": "Das Gel ist für juckende Haut gedacht, etwa nach einem Insektenstich. Hier kribbelt es, weil sich ein Virus vermehrt."},
   {"n": "Betaisodona Lösung", "s": "Lösung, Povidon-Iod", "col": "#16B8A6", "p": 5, "tr": -4, "echo": "Braune Lippe zum Halteverbot. Großartig.", "h": "Desinfiziert, aber nicht das Problem", "x": "Es gibt noch keine Wunde. Iod ist nicht das Mittel für wiederkehrenden Lippenherpes, und die Fingerabdrücke davon hat er dann überall."}]}},

 {mech:"gespraech",data:{kicker:"Szene 4 · Die Creme ist aufgetragen, er greift nach dem Autoschlüssel",
  merk:{"k": "Was ich weiß", "z": [["Lippenherpes", "seit heute früh, unbehandelt bis eben"], ["Mila", "2 Wochen", 1], ["Behandlung", "Aciclovir-Creme, gerade begonnen"]]},
  title:"Was muss er wissen, bevor er geht?",
  hint:"Das Handy klingelt. „Sie ist wach? Ich bin in zehn Minuten da. Dann bekommt sie erst mal einen dicken Kuss von Papa.“ Er steckt die Creme ein.",
  scene:HV33_IMG.d,
  wer:"Kunde",
  options:[
   {t:"„Kein Kuss, bis alles verheilt ist. Hände waschen, und ganz nah nur mit Maske.“",p:45,tr:8,ok:true,img:HV33_IMG.upset,a:"Er lässt den Schlüssel sinken. „Gar kein Kuss? Warum das denn?“",h:"Klar, kurz, machbar",x:"Das Virus kann durch einen Kuss auf Mila übergehen, und ihr Immunsystem ist in den ersten Wochen kaum vorbereitet. Mit sauberen Händen und Maske darf er sie weiter halten, wickeln und füttern."},
   {t:"„Kein Kuss auf den Mund. Auf die Stirn oder die Händchen ist weiterhin erlaubt.“",p:15,tr:-2,img:HV33_IMG.talk,a:"„Ach so, auf die Stirn. Das bekomme ich hin.“",h:"Halbe Regel, halber Schutz",x:"Das Virus braucht nicht den Mund. Es gelangt auch über Haut und Augen in den Körper, und Milas Händchen landen Sekunden später in ihrem Mund."},
   {t:"„Die Creme stoppt das Virus. Nach dem ersten Auftragen dürfen Sie sie küssen.“",p:0,tr:-30,img:HV33_IMG.happy,a:"„Na bestens. Dann bis bald!“",h:"Falsche Sicherheit",x:"Die Creme bremst die Vermehrung, sie macht ihn nicht über Nacht ungefährlich. Dein Satz nimmt ihm genau die Vorsicht, die Mila jetzt schützt.",gefahr:true,schaden:"Er küsst Mila beruhigt auf den Mund. Das Virus kann bei einem Neugeborenen Gehirn und Organe befallen."},
   {t:"„Halten Sie sich zehn Tage ganz von ihr fern, Ihre Frau übernimmt so lange alles.“",p:10,tr:-4,img:HV33_IMG.upset,a:"„Zehn Tage? Meine Frau hat seit zwei Wochen kaum geschlafen.“",h:"Mehr Verbot als nötig",x:"Im selben Raum zu sein ist nicht das Problem, der direkte Kontakt mit der Stelle ist es. Eine Regel, die eine Familie nicht durchhält, wird am zweiten Abend gebrochen."}]}},

 {mech:"gespraech",data:{kicker:"Szene 5 · Er setzt sich, das Halteverbot ist vergessen",
  merk:{"k": "Was ich weiß", "z": [["Kuss auf Milas Mund", "heute früh, da kribbelte es schon", 1], ["Mila jetzt", "trinkt gut, kein Fieber, munter"], ["Alter", "2 Wochen", 1]]},
  title:"Was rate ich ihm jetzt?",
  hint:"Herr Hartung wird still. „Ich habe sie heute früh geküsst. Auf den Mund. Da hat es schon gekribbelt.“ Mila trinke gut, sagt er, sie habe kein Fieber und sei gerade munter.",
  scene:HV33_IMG.e,
  wer:"Kunde",
  options:[
   {t:"„Rufen Sie heute den Kinderarzt an, und beobachten Sie Mila drei Wochen genau.“",p:35,tr:8,ok:true,img:HV33_IMG.talk,a:"„Heute noch, gut. Und worauf genau soll ich achten?“",h:"Ernst genommen, ohne Panik",x:"Mila zeigt kein Zeichen, aber sie ist erst zwei Wochen alt. Der Kinderarzt entscheidet am Telefon, ob er sie gleich sehen will. Eine Ansteckung kann sich erst nach Tagen zeigen, deshalb reicht der Blick von heute nicht."},
   {t:"„Fahren Sie jetzt sofort mit ihr in die Klinik, auch wenn sie ganz munter wirkt.“",p:15,tr:-2,img:HV33_IMG.upset,a:"Er springt auf. „In die Klinik? Ist es so schlimm?“",h:"Richtige Sorge, falsche Stufe",x:"Die Klinik ist der richtige Ort, sobald Mila Zeichen zeigt. Heute nimmt ihr der Weg dorthin die Entscheidung des Kinderarztes nicht ab, und der Vater hört nichts über die nächsten drei Wochen, auf die es ankommt."},
   {t:"„Ohne Bläschen passiert nichts. Solange Mila keine bekommt, ist alles in Ordnung.“",p:0,tr:-30,img:HV33_IMG.happy,a:"„Puh. Dann bin ich beruhigt.“",h:"Auf das falsche Zeichen gewartet",x:"Übertragen lässt sich das Virus auch ohne sichtbare Bläschen, nur seltener. Und beim Neugeborenen können Fieber, Trinkschwäche oder Müdigkeit die ersten Zeichen sein, nicht die Haut.",gefahr:true,schaden:"Eine Woche später trinkt Mila schlecht und schläft fast nur. Er wartet auf Bläschen, und wertvolle Stunden gehen verloren."},
   {t:"„Machen Sie sich keine Vorwürfe. Fragen Sie bei der nächsten Vorsorge kurz nach.“",p:5,tr:-4,img:HV33_IMG.neutral,a:"„Die ist erst in zwei Wochen. Reicht das wirklich?“",h:"Freundlich, aber zu spät",x:"Der Trost tut ihm gut. Aber die Wochen bis zur Vorsorge sind genau die Zeit, in der sich eine Ansteckung zeigen würde."}]}},

 {mech:"truefalse",data:{kicker:"Szene 6 · Drei Wochen Vorsicht für Mila",
  title:"Ich schreibe die Regeln für zu Hause auf. Was stimmt, was nicht?",
  visual:{seq:[{img:HV33_IMG.zettel, ms:1800},{img:HV33_IMG.creme, ms:1800},{img:HV33_IMG.maske, ms:1800}]},
  trueLabel:"Stimmt",
  falseLabel:"Stimmt nicht",
  okH:"Zettel vollständig",
  badH:"Lücken im Zettel",
  items:[
   {"t": "Tagsüber alle vier Stunden dünn auftragen, fünfmal am Tag", "ok": true, "why": "So steht es in der Fachinformation. Nachts muss er dafür nicht aufstehen."},
   {"t": "Vor und nach jedem Auftragen die Hände waschen", "ok": true, "why": "Sonst trägt er das Virus mit den Fingern weiter, auch zu Mila."},
   {"t": "Fällt der Schnuller herunter, darf er ihn kurz ablecken", "ok": false, "why": "Speichel kann das Virus enthalten. Der Schnuller wird gewaschen oder getauscht."},
   {"t": "Handtuch und Becher benutzt er vorerst nur für sich", "ok": true, "why": "Was die Lippe berührt, soll nicht in Milas Nähe weiterwandern."},
   {"t": "Sobald sich die erste Kruste bildet, darf er sie wieder küssen", "ok": false, "why": "Das Risiko sinkt erst, wenn alles verkrustet und trocken ist. Bei einem Neugeborenen wartet er, bis die Stelle ganz verheilt ist."},
   {"t": "Bei Fieber, Trinkschwäche oder auffälliger Müdigkeit sofort zum Arzt", "ok": true, "why": "Auch nachts und auch ohne Bläschen. Bei ihr zählt jede Stunde."}],
  expl:"Der Zettel hat zwei Teile: Was er für seine Lippe tut, und was er für Mila beachtet. Der zweite Teil ist der wichtigere."}},

 {mech:"comic",data:{kicker:"Szene 7",
  title:"Drei Wochen später",
  cta:"Fertig →",
  bubbles:[
   {"who": "Ich", "txt": "Am selben Abend: Herr Hartung sitzt mit Maske im Sessel und liest Mila aus einem Bilderbuch vor."},
   {"who": "Ich", "txt": "Drei Wochen später öffnet sich die Apothekentür. Herr Hartung trägt Mila im Tragetuch."},
   {"who": "Kunde", "txt": "Der Kinderarzt ist zufrieden. Und die Lippe ist längst verheilt."},
   {"who": "Ich", "txt": "Er beugt sich zu ihr und gibt ihr einen Kuss auf die Stirn."},
   {"who": "Ich", "txt": "Er wollte nur schnell eine Creme. Mitgenommen hat er drei Wochen Vorsicht."}],
  visual:{seq:[{img:HV33_IMG.f, ms:4404},{img:HV33_IMG.g, ms:3564},{img:HV33_IMG.h, ms:2816},{img:HV33_IMG.i, ms:1800}]}}}
  ],

/* ============================== ENGLISH ============================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · Wednesday, 11:20 am",
  title:"A pharmacy in Hannover-Linden. A young man with tired eyes hurries in, a cloth over his shoulder.",
  cta:"Next →",
  bubbles:[
   {"who": "Customer", "txt": "The cold sore cream, please. I know the drill."},
   {"who": "Customer", "txt": "It's been tingling since this morning. I'm parked illegally, can we be quick?"}],
  visual:{seq:[{img:HV33_IMG.a, ms:1800},{img:HV33_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Scene 2 · Tingling lip · parked illegally",
  title:"Mr Hartung is short of time. Choose the three questions that decide things now.",
  scene:HV33_IMG.b,
  hint:"Questions left: {n}.",
  pick:3,
  goodVal:10,
  okH:"The right questions",
  badH:"Important questions missing",
  questions:[
   {"q": "Since when have you felt the tingling?", "a": "\"Since this morning. No blisters yet.\"", "val": 10},
   {"q": "Have you had it in this spot before?", "a": "\"Twice a year, always right here.\"", "val": 10},
   {"q": "Who lives with you, any children?", "a": "\"My wife. And Mila, for two weeks now.\"", "val": 20},
   {"q": "Which cream did you use last time?", "a": "\"Some small tube. It's gone.\"", "val": 0},
   {"q": "Is work stressful for you right now?", "a": "\"In a small bookshop? Always.\"", "val": 0},
   {"q": "Have you been in the sun a lot lately?", "a": "\"These days I only see the moon at night.\"", "val": 0}],
  expl:"The start tells me whether the cream can still do much. The familiar pattern points to a cold sore. And the question about home matters most: for him herpes is a nuisance, for a newborn it can be dangerous. Stress and sun can be triggers, but they change nothing about today's advice."}},

 {mech:"shelf",data:{kicker:"Scene 3 · Mr Hartung, 31 · familiar with his cold sores",
  merk:{"k": "What I know", "z": [["Tingling", "since this morning, no blisters"], ["Before", "twice a year, same spot"], ["At home", "Mila, 2 weeks", 1]]},
  title:"He has felt the tingling since this morning. What do I give him?",
  hint:"His phone lights up on the counter. The wallpaper shows a sleeping baby. \"That's Mila, two weeks old,\" he says, smiling for the first time.",
  visual:{seq:[{img:HV33_IMG.c, ms:1800},{img:HV33_IMG.mila, ms:1800}]},
  wer:"Customer",
  boxes:[
   {"n": "Aciclovir-ratiopharm Lippenherpescreme", "s": "cream, aciclovir 5%", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "Put it on right here? Good, then that's done.", "h": "The right moment", "x": "Aciclovir slows the virus from multiplying and works best before blisters appear. That is why he applies it for the first time right here. Protecting Mila comes next."},
   {"n": "Compeed Herpesbläschen-Patch", "s": "patch without active ingredient", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "A patch? Good for Mila. But does it stop the virus too?", "h": "Thought of Mila, missed the moment", "x": "Covering the spot is a good idea and can ease the tingling. But the patch contains nothing that acts on the virus. It also replaces neither hand washing nor the no-kissing rule."},
   {"n": "FeniHydrocort Creme 0,5 %", "s": "cream, hydrocortisone", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "Cortisone? That helps with anything red, doesn't it?", "gefahr": true, "schaden": "The virus spreads. Two days later half his upper lip is covered in blisters, and he has to be careful around Mila for much longer.", "h": "Opened the door to the virus", "x": "On its own, hydrocortisone dampens the skin's defences. According to its package leaflet, this cream must not be used on herpes."},
   {"n": "Bepanthen Wund- und Heilsalbe", "s": "ointment, dexpanthenol 5%", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "We have that at home already. For Mila's bottom.", "h": "Soothes, but fights nothing", "x": "Dexpanthenol can help later, when scabs feel tight. It does nothing against the virus, and the best time for aciclovir is now."},
   {"n": "Fenistil Gel", "s": "gel, dimetindene", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "We always use that for mosquito bites.", "h": "Itching is not the enemy", "x": "The gel is meant for itchy skin, for example after an insect bite. Here it tingles because a virus is multiplying."},
   {"n": "Betaisodona Lösung", "s": "solution, povidone-iodine", "col": "#16B8A6", "p": 5, "tr": -4, "echo": "A brown lip on top of the parking ticket. Great.", "h": "Disinfects, but not the problem", "x": "There is no wound yet. Iodine is not the product for recurrent cold sores, and he will leave brown marks everywhere."}]}},

 {mech:"gespraech",data:{kicker:"Scene 4 · The cream is on, he reaches for his car key",
  merk:{"k": "What I know", "z": [["Cold sore", "since this morning, untreated until just now"], ["Mila", "2 weeks", 1], ["Treatment", "aciclovir cream, just started"]]},
  title:"What must he know before he leaves?",
  hint:"The phone rings. \"She's awake? I'll be there in ten minutes. Then she gets a big kiss from Daddy.\" He pockets the cream.",
  scene:HV33_IMG.d,
  wer:"Customer",
  options:[
   {t:"\"No kisses until it has healed. Wash your hands, and wear a mask up close.\"",p:45,tr:8,ok:true,img:HV33_IMG.upset,a:"He lowers the key. \"No kisses at all? Why is that?\"",h:"Clear, short, doable",x:"The virus can pass to Mila through a kiss, and in the first weeks her immune system is barely prepared. With clean hands and a mask he can still hold, change and feed her."},
   {t:"\"No kisses on the mouth. On her forehead or her little hands is still all right.\"",p:15,tr:-2,img:HV33_IMG.talk,a:"\"Oh, on the forehead. I can manage that.\"",h:"Half a rule, half the protection",x:"The virus does not need the mouth. It can also enter through skin and eyes, and Mila's hands are in her own mouth seconds later."},
   {t:"\"The cream stops the virus. You can kiss her once you've applied it one time.\"",p:0,tr:-30,img:HV33_IMG.happy,a:"\"Perfect. See you around!\"",h:"False security",x:"The cream slows the virus down; it does not make him harmless overnight. Your sentence takes away the very caution that protects Mila now.",gefahr:true,schaden:"Reassured, he kisses Mila on the mouth. In a newborn the virus can attack the brain and other organs."},
   {t:"\"Stay away from her completely for ten days and let your wife do everything.\"",p:10,tr:-4,img:HV33_IMG.upset,a:"\"Ten days? My wife has hardly slept for two weeks.\"",h:"More of a ban than needed",x:"Being in the same room is not the problem; direct contact with the sore is. A rule that a family cannot keep will be broken on the second evening."}]}},

 {mech:"gespraech",data:{kicker:"Scene 5 · He sits down, the parking ticket forgotten",
  merk:{"k": "What I know", "z": [["Kiss on Mila's mouth", "this morning, already tingling", 1], ["Mila now", "drinking well, no fever, lively"], ["Age", "2 weeks", 1]]},
  title:"What do I advise him now?",
  hint:"Mr Hartung goes quiet. \"I kissed her this morning. On the mouth. It was already tingling.\" Mila is drinking well, he says, has no fever and is lively right now.",
  scene:HV33_IMG.e,
  wer:"Customer",
  options:[
   {t:"\"Call her paediatrician today, and watch her closely for the next three weeks.\"",p:35,tr:8,ok:true,img:HV33_IMG.talk,a:"\"Today, all right. And what exactly should I look out for?\"",h:"Taken seriously, without panic",x:"Mila shows no signs, but she is only two weeks old. The paediatrician decides on the phone whether to see her straight away. An infection may only show after days, so today's impression is not enough."},
   {t:"\"Take her to the hospital immediately, even though she seems perfectly lively.\"",p:15,tr:-2,img:HV33_IMG.upset,a:"He jumps up. \"To the hospital? Is it that bad?\"",h:"Right concern, wrong level",x:"The hospital is the right place as soon as Mila shows signs. Going there today does not replace the paediatrician's decision, and the father hears nothing about the next three weeks, which are what matters."},
   {t:"\"Without blisters nothing happens. As long as Mila doesn't get any, she's fine.\"",p:0,tr:-30,img:HV33_IMG.happy,a:"\"Phew. That's a relief.\"",h:"Waiting for the wrong sign",x:"The virus can be passed on even without visible blisters, just less often. And in a newborn, fever, poor feeding or tiredness can be the first signs, not the skin.",gefahr:true,schaden:"A week later Mila is feeding poorly and sleeping almost all the time. He is waiting for blisters, and precious hours are lost."},
   {t:"\"Don't blame yourself. Just mention it briefly at her next routine check-up.\"",p:5,tr:-4,img:HV33_IMG.neutral,a:"\"That's not for another two weeks. Is that really soon enough?\"",h:"Kind, but too late",x:"The comfort does him good. But the weeks until the check-up are exactly when an infection would show."}]}},

 {mech:"truefalse",data:{kicker:"Scene 6 · Three weeks of caution for Mila",
  title:"I write down the rules for home. Which are true, which are not?",
  visual:{seq:[{img:HV33_IMG.zettel, ms:1800},{img:HV33_IMG.creme, ms:1800},{img:HV33_IMG.maske, ms:1800}]},
  trueLabel:"True",
  falseLabel:"Not true",
  okH:"Note complete",
  badH:"Gaps in the note",
  items:[
   {"t": "Apply thinly every four hours during the day, five times a day", "ok": true, "why": "That is what the product information says. He does not have to get up at night for it."},
   {"t": "Wash hands before and after each application", "ok": true, "why": "Otherwise his fingers carry the virus further, to Mila too."},
   {"t": "If the dummy falls down, he may quickly lick it clean", "ok": false, "why": "Saliva can contain the virus. The dummy is washed or swapped."},
   {"t": "For now he keeps his towel and cup to himself", "ok": true, "why": "Whatever touches his lip should not travel on towards Mila."},
   {"t": "As soon as the first crust forms, he may kiss her again", "ok": false, "why": "The risk only drops once everything has crusted and dried. With a newborn he waits until the spot has healed completely."},
   {"t": "Fever, poor feeding or unusual tiredness: see a doctor immediately", "ok": true, "why": "At night too, and even without blisters. For her, every hour counts."}],
  expl:"The note has two parts: what he does for his lip, and what he does for Mila. The second part matters more."}},

 {mech:"comic",data:{kicker:"Scene 7",
  title:"Three weeks later",
  cta:"Done →",
  bubbles:[
   {"who": "Me", "txt": "That same evening: Mr Hartung sits in an armchair wearing a mask and reads to Mila from a picture book."},
   {"who": "Me", "txt": "Three weeks later the pharmacy door opens. Mr Hartung is carrying Mila in a sling."},
   {"who": "Customer", "txt": "The paediatrician is happy. And my lip healed long ago."},
   {"who": "Me", "txt": "He bends down and kisses her on the forehead."},
   {"who": "Me", "txt": "He only wanted a cream, and quickly. He left with three weeks of caution."}],
  visual:{seq:[{img:HV33_IMG.f, ms:4642},{img:HV33_IMG.g, ms:3428},{img:HV33_IMG.h, ms:2510},{img:HV33_IMG.i, ms:1800}]}}}
  ],

/* ============================== العربية ============================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · الأربعاء، الساعة 11:20",
  title:"صيدلية في Hannover-Linden. يدخل شاب مسرعاً، عيناه متعبتان وعلى كتفه منشفة صغيرة.",
  cta:"التالي ←",
  bubbles:[
   {"who": "الزبون", "txt": "كريم الهربس من فضلك. أعرف هذا الأمر جيداً."},
   {"who": "الزبون", "txt": "أشعر بوخز منذ الصباح. سيارتي في مكان ممنوع، هل يمكن أن نسرع؟"}],
  visual:{seq:[{img:HV33_IMG.a, ms:1800},{img:HV33_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"المشهد 2 · وخز في الشفة · سيارته في مكان ممنوع",
  title:"وقت السيد Hartung ضيق. اختر الأسئلة الثلاثة التي تحسم الأمر الآن.",
  scene:HV33_IMG.b,
  hint:"الأسئلة المتبقية: {n}.",
  pick:3,
  goodVal:10,
  okH:"الأسئلة الصحيحة",
  badH:"تنقص أسئلة مهمة",
  questions:[
   {"q": "منذ متى تشعر بالوخز في شفتك؟", "a": "«منذ الصباح، ولم تظهر حويصلات بعد.»", "val": 10},
   {"q": "هل أصابك هذا هنا من قبل؟", "a": "«مرتين في السنة، وفي المكان نفسه دائماً.»", "val": 10},
   {"q": "من يعيش معك، وهل بينهم أطفال؟", "a": "«زوجتي، ومنذ أسبوعين Mila.»", "val": 20},
   {"q": "أي كريم استعملتَ آخر مرة؟", "a": "«أنبوب صغير لا أذكر اسمه، وقد ضاع.»", "val": 0},
   {"q": "هل تمرّ بضغط في العمل الآن؟", "a": "«في متجر كتب صغير؟ دائماً.»", "val": 0},
   {"q": "هل تعرّضتَ للشمس كثيراً مؤخراً؟", "a": "«هذه الأيام لا أرى إلا القمر ليلاً.»", "val": 0}],
  expl:"وقت البداية يخبرني هل ما زال الكريم مفيداً. وتكرار الحالة في المكان نفسه يرجّح هربس الشفاه. أما السؤال عمّن يعيش معه فهو الأهم: الهربس عنده مزعج فقط، لكنه قد يكون خطيراً على مولود جديد. الضغط والشمس قد يثيران النوبة، لكنهما لا يغيّران نصيحة اليوم."}},

 {mech:"shelf",data:{kicker:"المشهد 3 · السيد Hartung، ‏31 عاماً · يعرف هربس شفته",
  merk:{"k": "ما أعرفه", "z": [["الوخز", "منذ الصباح، بلا حويصلات"], ["سابقاً", "مرتين في السنة، في المكان نفسه"], ["في البيت", "Mila، عمرها أسبوعان", 1]]},
  title:"يشعر بالوخز منذ الصباح. ماذا أعطيه؟",
  hint:"يضيء هاتفه على الطاولة، وتظهر على شاشته صورة رضيعة نائمة. يقول وهو يبتسم للمرة الأولى: «هذه Mila، عمرها أسبوعان.»",
  visual:{seq:[{img:HV33_IMG.c, ms:1800},{img:HV33_IMG.mila, ms:1800}]},
  wer:"الزبون",
  boxes:[
   {"n": "Aciclovir-ratiopharm Lippenherpescreme", "s": "كريم، أسيكلوفير 5 %", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "أضعه هنا الآن؟ جيد، هكذا أنتهي من الأمر.", "h": "اللحظة المناسبة", "x": "يبطئ الأسيكلوفير (Aciclovir) تكاثر الفيروس، وأفضل مفعول له قبل ظهور الحويصلات. لذلك يضع منه أول مرة هنا والآن. أما حماية Mila فهي الخطوة التالية."},
   {"n": "Compeed Herpesbläschen-Patch", "s": "لصاقة بلا مادة فعالة", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "لصاقة؟ هذا جيد لـ Mila. لكن هل توقف الفيروس أيضاً؟", "h": "فكّرتَ في الرضيعة وفاتك التوقيت", "x": "تغطية المكان فكرة جيدة، وقد تخفف الوخز. لكن اللصاقة لا تحوي مادة ضد الفيروس. وهي لا تغني عن غسل اليدين ولا عن منع التقبيل."},
   {"n": "FeniHydrocort Creme 0,5 %", "s": "كريم، هيدروكورتيزون", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "كورتيزون؟ أليس هذا مفيداً لكل احمرار؟", "gefahr": true, "schaden": "ينتشر الفيروس. وبعد يومين تمتلئ نصف شفته العليا بالحويصلات، ويطول الوقت الذي يحذر فيه قرب Mila.", "h": "فتحتَ الباب للفيروس", "x": "الهيدروكورتيزون وحده يُضعف دفاع الجلد. وتمنع النشرة استعمال هذا الكريم عند الهربس."},
   {"n": "Bepanthen Wund- und Heilsalbe", "s": "مرهم، ديكسبانثينول 5 %", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "عندنا منه في البيت، لمنطقة حفاض Mila.", "h": "يعتني بالجلد ولا يحارب شيئاً", "x": "قد يفيد الديكسبانثينول لاحقاً حين تشدّ القشور. لكنه لا يؤثر في الفيروس، وأفضل وقت للأسيكلوفير هو الآن."},
   {"n": "Fenistil Gel", "s": "جل، ديميتيندين", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "نستعمله دائماً للدغات البعوض.", "h": "الحكة ليست الخصم", "x": "هذا الجل لحكة الجلد، مثل لدغة حشرة. أما هنا فالوخز سببه فيروس يتكاثر."},
   {"n": "Betaisodona Lösung", "s": "محلول، بوفيدون يود", "col": "#16B8A6", "p": 5, "tr": -4, "echo": "شفة بنية فوق مخالفة الوقوف. رائع.", "h": "يعقّم، لكن ليس هذا هو المطلوب", "x": "لا يوجد جرح بعد. واليود ليس دواء هربس الشفاه المتكرر، وسيترك بقعاً بنية في كل مكان."}]}},

 {mech:"gespraech",data:{kicker:"المشهد 4 · وضع الكريم، ويمد يده إلى مفتاح السيارة",
  merk:{"k": "ما أعرفه", "z": [["هربس الشفة", "منذ الصباح، وبلا علاج حتى قبل قليل"], ["Mila", "عمرها أسبوعان", 1], ["العلاج", "كريم أسيكلوفير، بدأ الآن"]]},
  title:"ماذا يجب أن يعرف قبل أن يخرج؟",
  hint:"يرنّ الهاتف. «استيقظت؟ سأصل بعد عشر دقائق، ولها مني قبلة كبيرة.» ثم يضع الكريم في جيبه.",
  scene:HV33_IMG.d,
  wer:"الزبون",
  options:[
   {t:"«لا تقبّلها حتى تشفى تماماً. اغسل يديك، والبس كمامة عن قرب.»",p:45,tr:8,ok:true,img:HV33_IMG.upset,a:"يُنزل يده والمفتاح فيها. «ولا قبلة واحدة؟ لماذا؟»",h:"واضح وقصير وقابل للتطبيق",x:"قد ينتقل الفيروس إلى Mila بقبلة، ومناعتها في الأسابيع الأولى ضعيفة جداً. بيدين نظيفتين وكمامة يستطيع أن يحملها ويطعمها ويغيّر لها."},
   {t:"«لا تقبّلها على الفم. أما الجبين واليدان الصغيرتان فلا بأس بهما.»",p:15,tr:-2,img:HV33_IMG.talk,a:"«آه، على الجبين. هذا سهل.»",h:"نصف قاعدة ونصف حماية",x:"الفيروس لا يحتاج إلى الفم. قد يدخل أيضاً من الجلد والعينين، ويدا Mila تصلان إلى فمها بعد ثوانٍ."},
   {t:"«الكريم يوقف الفيروس. بعد أن تضعه مرة واحدة يمكنك أن تقبّلها.»",p:0,tr:-30,img:HV33_IMG.happy,a:"«ممتاز. إلى اللقاء!»",h:"اطمئنان كاذب",x:"الكريم يبطئ الفيروس، لكنه لا يجعل الأب غير مُعدٍ بين ليلة وضحاها. جملتك تنزع منه الحذر الذي يحمي Mila الآن.",gefahr:true,schaden:"يقبّل Mila على فمها وهو مطمئن. وعند المولود الجديد قد يصيب الفيروس الدماغ وأعضاء أخرى."},
   {t:"«ابتعد عنها تماماً عشرة أيام، ولتتولَّ زوجتك كل شيء وحدها.»",p:10,tr:-4,img:HV33_IMG.upset,a:"«عشرة أيام؟ زوجتي لم تنم تقريباً منذ أسبوعين.»",h:"منع أكثر من اللازم",x:"وجوده معها في الغرفة ليس المشكلة، بل الملامسة المباشرة للإصابة. والقاعدة التي لا تقدر عليها الأسرة تُكسر في الليلة الثانية."}]}},

 {mech:"gespraech",data:{kicker:"المشهد 5 · يجلس، وقد نسي أمر السيارة",
  merk:{"k": "ما أعرفه", "z": [["قبلة على فم Mila", "هذا الصباح، والوخز كان قد بدأ", 1], ["Mila الآن", "ترضع جيداً، بلا حمّى، نشيطة"], ["العمر", "أسبوعان", 1]]},
  title:"بماذا أنصحه الآن؟",
  hint:"يصمت السيد Hartung. «قبّلتها هذا الصباح، على فمها، وكان الوخز قد بدأ.» ويقول إن Mila ترضع جيداً وليس عندها حمّى، وهي نشيطة الآن.",
  scene:HV33_IMG.e,
  wer:"الزبون",
  options:[
   {t:"«اتصل بطبيب الأطفال اليوم، وراقب Mila جيداً ثلاثة أسابيع.»",p:35,tr:8,ok:true,img:HV33_IMG.talk,a:"«اليوم، حسناً. وماذا أراقب بالضبط؟»",h:"جدّية من غير ذعر",x:"لا تظهر على Mila أي علامة، لكن عمرها أسبوعان فقط. طبيب الأطفال يقرر على الهاتف هل يريد أن يراها فوراً. وقد لا تظهر العدوى إلا بعد أيام، لذلك لا يكفي أنها بخير اليوم."},
   {t:"«خذها إلى المستشفى الآن فوراً، حتى لو بدت لك نشيطة وبخير تماماً.»",p:15,tr:-2,img:HV33_IMG.upset,a:"يقفز من مكانه. «المستشفى؟ هل الأمر بهذا السوء؟»",h:"قلق في محله، ودرجة أعلى من اللازم",x:"المستشفى هو المكان الصحيح حين تظهر على Mila علامة. أما اليوم فالذهاب إليه لا يغني عن قرار طبيب الأطفال، ولم يسمع الأب شيئاً عن الأسابيع الثلاثة القادمة، وهي الأهم."},
   {t:"«لا عدوى من دون حويصلات. ما دامت لم تظهر عندها فهي بخير.»",p:0,tr:-30,img:HV33_IMG.happy,a:"«أوف، ارتحت الآن.»",h:"انتظار العلامة الخطأ",x:"قد ينتقل الفيروس حتى من دون حويصلات ظاهرة، وإن كان ذلك أقل. وعند المولود الجديد قد تكون الحمّى أو ضعف الرضاعة أو الخمول أول العلامات، وليس الجلد.",gefahr:true,schaden:"بعد أسبوع ترضع Mila قليلاً وتنام معظم الوقت. وهو ينتظر الحويصلات، فتضيع ساعات ثمينة."},
   {t:"«لا تلُم نفسك. اذكر الأمر للطبيب في موعد الفحص القادم.»",p:5,tr:-4,img:HV33_IMG.neutral,a:"«الموعد بعد أسبوعين. هل يكفي هذا حقاً؟»",h:"كلام لطيف لكنه متأخر",x:"المواساة تريحه. لكن الأسابيع التي تسبق الموعد هي بالضبط الوقت الذي قد تظهر فيه العدوى."}]}},

 {mech:"truefalse",data:{kicker:"المشهد 6 · ثلاثة أسابيع من الحذر من أجل Mila",
  title:"أكتب له قواعد البيت. ما الصحيح منها وما الخاطئ؟",
  visual:{seq:[{img:HV33_IMG.zettel, ms:1800},{img:HV33_IMG.creme, ms:1800},{img:HV33_IMG.maske, ms:1800}]},
  trueLabel:"صحيح",
  falseLabel:"خاطئ",
  okH:"الورقة مكتملة",
  badH:"ثغرات في الورقة",
  items:[
   {"t": "طبقة رقيقة كل أربع ساعات في النهار، خمس مرات يومياً", "ok": true, "why": "هكذا تنصّ النشرة العلمية، ولا يحتاج إلى أن يستيقظ ليلاً من أجلها."},
   {"t": "يغسل يديه قبل وضع الكريم وبعده في كل مرة", "ok": true, "why": "وإلا نقلت أصابعه الفيروس إلى غيره، وإلى Mila أيضاً."},
   {"t": "إذا سقطت اللهّاية فيمكنه أن ينظفها بفمه بسرعة", "ok": false, "why": "قد يحمل اللعاب الفيروس. تُغسل اللهّاية أو تُبدَّل."},
   {"t": "يستعمل منشفته وكوبه وحده في هذه الفترة", "ok": true, "why": "ما يلامس شفته لا يجوز أن يصل إلى Mila."},
   {"t": "يمكنه أن يقبّلها ما إن تبدأ القشرة بالتكوّن", "ok": false, "why": "لا ينخفض الخطر إلا حين تغطي القشرة الإصابة كلها وتجف. ومع مولود جديد ينتظر حتى تشفى تماماً."},
   {"t": "الحمّى أو ضعف الرضاعة أو الخمول غير المعتاد تعني الطبيب فوراً", "ok": true, "why": "حتى في الليل، وحتى من دون حويصلات. كل ساعة مهمة لها."}],
  expl:"في الورقة قسمان: ماذا يفعل من أجل شفته، وماذا يراعي من أجل Mila. والقسم الثاني هو الأهم."}},

 {mech:"comic",data:{kicker:"المشهد 7",
  title:"بعد ثلاثة أسابيع",
  cta:"انتهى ←",
  bubbles:[
   {"who": "أنا", "txt": "في مساء اليوم نفسه: يجلس السيد Hartung على الأريكة وعلى وجهه كمامة، ويقرأ لـ Mila من كتاب مصوّر."},
   {"who": "أنا", "txt": "بعد ثلاثة أسابيع يُفتح باب الصيدلية. يدخل السيد Hartung وهو يحمل Mila في حمّالة على صدره."},
   {"who": "الزبون", "txt": "طبيب الأطفال مطمئن، وشفتي شُفيت منذ مدة."},
   {"who": "أنا", "txt": "ينحني إليها ويقبّل جبينها."},
   {"who": "أنا", "txt": "أراد كريماً على عجل، فخرج ومعه ثلاثة أسابيع من الحذر."}],
  visual:{seq:[{img:HV33_IMG.f, ms:4404},{img:HV33_IMG.g, ms:3666},{img:HV33_IMG.h, ms:2000},{img:HV33_IMG.i, ms:1800}]}}}
  ]
};
