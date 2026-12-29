/* Rechtsstand und Gueltigkeit (U-207): fachlich geprueft am 26.12.2026 laut FALL_HV_38, Fachlicher Kern. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_38_ha_huehneraugen"]={rechtsstand:"2026-12-26",gueltigBis:"2028-12-31"};
/* Quellen (aus FALL_HV_38, Fachlicher Kern):
   - gesund.bund.de
   - Gebrauchsinformation Hühneraugen Lebewohl Pflaster (11/2022)
   - Gebrauchsinformation Scholl Hühneraugen Pflaster
   - apotheken.de
*/
/* =====================================================================
   HV-TISCH · CUS038 · ha_huehneraugen · Der Tangotänzer
   Hühnerauge, zwei Wochen Salicylsäure auf gereizter Haut, zu enge neue
   Tanzschuhe: Säure weg, Druck weg, alte Schuhe, Podologe.
   Inhalt: 02_Fallsammlungen/FALL_HV_38_huehneraugen_v1.md, von Ammar
   abgenommen (26.12.2026). Wortgetreu übernommen, nur Felder umgesetzt.
   Punkte: ask3 40 · gespraech 45 · truefalse 30 · mcq 50 · gespraech 35 = 200.
   mcq: 1 von höchstens 3. Gefahr: S3 C, S5 C, S6 C.
   Keine neue Mechanik. Personen und Orte konstruiert. Keine Markennamen.
   Situation (Text unter dem Bild) steht im Feld hint. Comics: Bildfolge
   im Takt der Sprechblasen.
   27.12.2026: Schritt 5 ist jetzt ein Regal (shelf, 6 Packungen) statt mcq
   (Auftrag HV-Tisch, AUFTRAG_Technik_Regale_HV33_bis_HV41).
===================================================================== */

var HV38_IMG = {
  a:"assets/PCG_SCN_CUS038_A_ENTRANCE_v001.webp",
  b:"assets/PCG_SCN_CUS038_B_COUNTER_v001.webp",
  c:"assets/PCG_SCN_CUS038_C_STOLZ_v001.webp",
  d:"assets/PCG_SCN_CUS038_D_TANZCLUB_v001.webp",
  e:"assets/PCG_SCN_CUS038_E_KARTON_v001.webp",
  f:"assets/PCG_SCN_CUS038_F_HALSTUCH_v001.webp",
  g:"assets/PCG_SCN_CUS038_G_NACHT_SAAL_v001.webp",
  h:"assets/PCG_SCN_CUS038_H_DREHUNG_v001.webp",
  i:"assets/PCG_SCN_CUS038_I_UMTAUSCH_v001.webp",
  zeh:"assets/PCG_DET_CUS038_01_ZEH_v001.webp",
  neu:"assets/PCG_DET_CUS038_02_NEUE_SCHUHE_v001.webp",
  ringe:"assets/PCG_DET_CUS038_03_RINGE_v001.webp",
  alt:"assets/PCG_DET_CUS038_04_ALTE_SCHUHE_v001.webp",
  neutral:"assets/PCG_CU_CUS038_P04_CU-NEUTRAL_v001.webp",
  talk:"assets/PCG_CU_CUS038_P05_CU-TALK_v001.webp",
  happy:"assets/PCG_CU_CUS038_P06_CU-HAPPY_v001.webp",
  upset:"assets/PCG_CU_CUS038_P07_CU-PAIN_v001.webp"
};

TOPICS.ha_huehneraugen = {
  persona:"tango", cus:"CUS038",
  de:"Bis Samstag muss es weg.", en:"It has to be gone by Saturday.", ar:"يجب أن يختفي قبل السبت.",
  tag:"HV",
  banner:"assets/PCG_CARD_CUS038_v001.webp",
  sub:{de:"HV-Tisch · Hühneraugen", en:"Counter · Corns", ar:"الكاونتر · مسمار القدم"},
  badges:[],

/* ============================== DEUTSCH ============================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Dienstag, 17:10",
  title:"Bis Samstag muss es weg",
  cta:"Weiter →",
  bubbles:[
   {"who": "Ich", "txt": "Eine Apotheke in Wuppertal. Ein eleganter Herr mit grünem Halstuch kommt herein. Bei jedem zweiten Schritt verzieht er das Gesicht."},
   {"who": "Kunde", "txt": "Ein Hühnerauge. Am kleinen Zeh. Ausgerechnet jetzt."},
   {"who": "Kunde", "txt": "Am Samstag ist Tango-Turnier. Geben Sie mir das stärkste Pflaster, das Sie haben."}],
  visual:{seq:[{img:HV38_IMG.a, ms:5594},{img:HV38_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Szene 2 · Noch vier Tage bis zum Turnier",
  title:"Er hat es eilig. Wähle die drei Fragen, die jetzt zählen.",
  scene:HV38_IMG.b,
  hint:"Fragen übrig: {n}.",
  pick:3,
  goodVal:10,
  okH:"Die richtigen Fragen gestellt",
  badH:"Wichtige Fragen fehlen",
  questions:[
   {"q": "Wie lange kleben Sie schon Pflaster darauf?", "a": "„Seit zwei Wochen. Jeden Tag ein frisches.“", "val": 20},
   {"q": "Haben Sie Diabetes oder kalte, taube Füße?", "a": "„Nein. Zucker und Durchblutung sind bestens.“", "val": 10},
   {"q": "Wie sieht die Haut rund um die Stelle aus?", "a": "„Weiß und weich. Am Rand rot, und es brennt.“", "val": 10},
   {"q": "Welche Marke hatte denn Ihr letztes Pflaster?", "a": "„Keine Ahnung. Das mit dem Ring.“", "val": 0},
   {"q": "Hat Ihre Frau vielleicht auch ein Hühnerauge?", "a": "„Die? Die tanzt mich in Grund und Boden.“", "val": 0},
   {"q": "Wie viele Turniere haben Sie schon getanzt?", "a": "„Elf. Einmal wurden wir sogar Dritte!“", "val": 0}],
  expl:"Zwei Wochen Säure, weiße Haut und ein brennender roter Rand: Das ist das eigentliche Problem. Die Frage nach Diabetes und Durchblutung gehört immer dazu, denn dann behandelt man Hühneraugen nicht selbst. Marke, Ehefrau und Turniere ändern nichts an der Empfehlung."}},

 {mech:"gespraech",data:{kicker:"Szene 3 · Herr Winkelmann, 62",
  merk:{"k": "Was ich weiß", "z": [["Haut", "weiß, am Rand rot, brennt", 1], ["Offen oder eitrig", "nein"], ["Pflaster", "14 Tage, größer als das Hühnerauge"]]},
  title:"Was antworte ich ihm?",
  hint:"„Die Haut ist schon ganz weiß“, sagt er stolz. „Es wirkt also. Jetzt brauche ich nur noch etwas Stärkeres.“",
  visual:{seq:[{img:HV38_IMG.zeh, ms:1800},{img:HV38_IMG.c, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Die Säure reizt inzwischen gesunde Haut. Bitte kleben Sie heute kein neues Pflaster.“",p:45,tr:8,ok:true,img:HV38_IMG.talk,a:"Er stutzt. „Und ich dachte, das Brennen gehört dazu.“",h:"Das Zeichen richtig gelesen",x:"Weiß und weich ist hier die gesunde Haut, denn das Pflaster war größer als das Hühnerauge. Auf gereizte Haut gehört keine Salicylsäure mehr. Erst muss sie sich erholen."},
   {t:"„Kleben Sie nur noch jeden zweiten Tag, dann kann sich Ihre Haut dazwischen erholen.“",p:15,tr:-2,img:HV38_IMG.neutral,a:"„Jeden zweiten Tag. Das klingt vernünftig.“",h:"Weniger ist noch nicht genug",x:"Du hast gemerkt, dass es zu viel war. Aber die Haut ist jetzt schon gereizt, und jedes weitere Pflaster reizt sie wieder. Sie braucht eine echte Pause."},
   {t:"„Sehr gut, die Haut löst sich schon. Mit einem stärkeren Pflaster ist es bald geschafft.“",p:0,tr:-30,img:HV38_IMG.happy,a:"„Genau das wollte ich hören!“",h:"Schaden für Wirkung gehalten",x:"Was sich löst, ist gesunde Haut. Auf gereizter Haut darf das Pflaster nicht angewendet werden, ein stärkeres erst recht nicht.",gefahr:true,schaden:"Die Säure verätzt die gereizte Haut. Am Samstag ist der Zeh offen, und er kommt in keinen Schuh mehr."},
   {t:"„Damit gehen Sie bitte gleich in die Notaufnahme, das muss heute noch jemand ansehen.“",p:5,tr:-4,img:HV38_IMG.upset,a:"„In die Notaufnahme? Mit einem Hühnerauge?“",h:"Zu groß geschossen",x:"Die Haut ist nicht offen, nicht geschwollen und eitert nicht. Er hat weder Diabetes noch Durchblutungsstörungen. Hier kannst du selbst helfen. Zum Arzt gehört er, wenn eines dieser Zeichen dazukommt."}]}},

 {mech:"truefalse",data:{kicker:"Szene 4 · Jeder dort hat einen Tipp",
  title:"Er zählt auf, was ihm die anderen geraten haben. Was stimmt?",
  scene:HV38_IMG.d,
  trueLabel:"Stimmt",
  falseLabel:"Stimmt nicht",
  okH:"Tipps gut sortiert",
  badH:"Da war ein falscher Tipp dabei",
  items:[
   {"t": "Ein Hühnerauge entsteht durch Druck und Reibung.", "ok": true, "why": "Die Haut schützt sich mit einer dicken Hornschicht. In der Mitte wächst ein Dorn nach innen, und der tut weh."},
   {"t": "Hühneraugen sind ansteckend, genau wie Warzen.", "ok": false, "why": "Warzen kommen von Viren. Ein Hühnerauge kommt vom Druck und steckt niemanden an."},
   {"t": "Ohne Druck geht ein Hühnerauge meist langsam zurück.", "ok": true, "why": "Darum ist die Entlastung wichtiger als jedes Pflaster. Sie braucht aber Geduld."},
   {"t": "Ein Säurepflaster darf auch auf wunde Haut.", "ok": false, "why": "Bei Wunden und Entzündungen ist es tabu. Es gehört nur auf das Hühnerauge und nur auf heile Haut."},
   {"t": "Auf heiler Haut hilft Bimsstein nach einem Fußbad.", "ok": true, "why": "Warmes Wasser macht das Horn weich, dann lässt es sich vorsichtig abreiben, Schicht für Schicht."},
   {"t": "Auch mit Diabetes darf jeder das Pflaster einfach nehmen.", "ok": false, "why": "Dann entscheidet zuerst der Arzt. Schon kleine Verletzungen am Fuß können schlecht heilen."}],
  expl:"Zwei Gedanken reichen für jede Beratung: Druck macht das Hühnerauge, Entlastung nimmt es weg. Und Säure gehört nie auf gereizte Haut."}},

 {mech:"shelf",data:{kicker:"Szene 5 · Er stellt einen Schuhkarton auf den Tresen",
  merk:{"k": "Was ich weiß", "z": [["Neue Tanzschuhe", "Größe 42, seit drei Wochen", 1], ["Seine Schuhgröße", "42,5"], ["Alte Tanzschuhe", "passen, etwas abgetanzt"]]},
  title:"Was bekommt er für Samstag dazu?",
  hint:"„Die habe ich mit Absicht eine halbe Nummer kleiner gekauft“, sagt er. „Beim Tango muss der Schuh sitzen wie eine zweite Haut.“ Ich sage: „Dieser Schuh macht das Hühnerauge. Am Samstag bitte die alten.“ – „Die alten? Die kennt doch schon jeder!“",
  visual:{seq:[{img:HV38_IMG.e, ms:1800},{img:HV38_IMG.neu, ms:1800}]},
  wer:"Kunde",
  boxes:[
   {"n": "Hansaplast Hühneraugen-Druckschutzringe", "s": "Filzringe, ohne Wirkstoff", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "Ein Ring? Meine Frau wird fragen, wer die Glückliche ist.", "h": "Druck weg, Haut in Ruhe", "x": "Der Ring hält den Druck von der Stelle fern und reizt die Haut nicht. Zusammen mit dem passenden Schuh reicht das bis Samstag. Mehr ist nicht nötig."},
   {"n": "Compeed Hühneraugenpflaster", "s": "feuchtes Polster, ohne Salicylsäure", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "Schön weich. Darin könnte ich schlafen.", "h": "Gutes Polster, falscher Zeitpunkt", "x": "Es polstert und kommt ohne Säure aus. Aber es hält die Stelle feucht und weicht sie auf. Seine Haut ist nach 14 Tagen Säurepflaster schon weiß und weich."},
   {"n": "Hornhauthobel", "s": "mit auswechselbarer Klinge", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "Schnitt, fertig, Tango. Das gefällt mir.", "gefahr": true, "schaden": "Die Klinge rutscht auf der weichen Haut ab. Der Schnitt entzündet sich, und das Turnier findet ohne ihn statt.", "h": "Klinge auf weicher Haut", "x": "Hobel, Messer und Rasierklingen sind für Hühneraugen ungeeignet, die Verletzungsgefahr ist zu hoch. Auf aufgeweichter Haut gilt das erst recht."},
   {"n": "GEHWOL med Hornhaut-Creme", "s": "Creme, Harnstoff 18 %", "col": "#16B8A6", "p": 10, "tr": -4, "echo": "Eine Creme? Gegen dieses Ungetüm?", "h": "Weich ist sie schon", "x": "Harnstoff löst Horn und kann auf gereizter Haut brennen. Für später, auf heiler Haut, ist die Idee nicht schlecht."},
   {"n": "Voltaren Schmerzgel", "s": "Gel, Diclofenac", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Das nehme ich für den Rücken. Nach dem Tango.", "h": "Für Gelenke, nicht für gereizte Haut", "x": "Das Gel ist für Schmerzen an Muskeln und Gelenken und gehört nur auf heile Haut. Der Druck, der hier wehtut, bleibt."},
   {"n": "Hirschtalg-Creme", "s": "gegen Reibung beim Sport", "col": "#16B8A6", "p": 5, "tr": -4, "echo": "Dann rutsche ich ja aus dem Schuh!", "h": "Hilft gegen Blasen, nicht gegen Druck", "x": "Sie beugt Blasen durch Reibung vor. Sein Problem ist der Druck auf eine einzelne Stelle, und den nimmt sie nicht weg."}]}},

 {mech:"gespraech",data:{kicker:"Szene 6 · Er bindet sein Halstuch neu",
  merk:{"k": "Was ich weiß", "z": [["Haut", "gereizt, muss erst heilen", 1], ["Neue Schuhe", "zu klein"], ["Hühnerauge", "noch da"]]},
  title:"Was gebe ich ihm mit auf den Weg?",
  hint:"„Gut, Samstag die alten“, seufzt er. „Aber am Montag kommen Pflaster und neue Schuhe wieder dran, ja?“",
  visual:{seq:[{img:HV38_IMG.ringe, ms:1800},{img:HV38_IMG.f, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Erst muss die Haut heilen. Dann passende Schuhe, und zum Podologen mit dem Zeh.“",p:35,tr:8,ok:true,img:HV38_IMG.talk,a:"„Zum Podologen. Na gut. Die Füße sind schließlich mein Kapital.“",h:"Weiter gedacht als Samstag",x:"Nach zwei Wochen ohne Erfolg muss ohnehin jemand draufschauen. Der Podologe trägt das Horn fachgerecht ab. Damit es nicht wiederkommt, braucht es passende Schuhe, mit einer Daumenbreite Platz vor der längsten Zehe. Wird die Stelle röter, dick oder eitrig, geht er zum Arzt."},
   {t:"„Ja, wenn die Haut heil ist. Dann bitte ein Pflaster, das nur die Stelle bedeckt.“",p:15,tr:-2,img:HV38_IMG.neutral,a:"„Also kleiner kleben. Und die Schuhe laufen sich ein.“",h:"Richtig geklebt, Ursache vergessen",x:"So wendet man das Pflaster tatsächlich richtig an. Aber die engen Schuhe hast du nicht erwähnt. In ein paar Wochen steht er mit demselben Zeh wieder hier."},
   {t:"„Ja, am Montag geht es weiter. Die neuen Schuhe weiten sich beim Tanzen von allein.“",p:0,tr:-30,img:HV38_IMG.happy,a:"Er strahlt. „Sie verstehen etwas von Tango!“",h:"Zwei Ursachen, zweimal Ja",x:"Am Montag ist die Haut noch nicht sicher verheilt. Säure und Druck zusammen haben sie krank gemacht, und beides würdest du ihm gerade wieder erlauben.",gefahr:true,schaden:"Die Säure trifft auf wunde Haut, der enge Schuh reibt sie auf. Der Zeh entzündet sich, und er kann wochenlang nicht tanzen."},
   {t:"„Hören Sie mit dem Tanzen lieber auf, bis das Hühnerauge vollständig weg ist.“",p:5,tr:-4,img:HV38_IMG.upset,a:"„Aufhören? Dann können Sie mir gleich die Beine abnehmen!“",h:"Verbot statt Lösung",x:"Nicht der Tango drückt, sondern der Schuh. Ein Verbot, das er nicht einhält, hilft ihm nicht. In passenden Schuhen darf er weitertanzen."}]}},

 {mech:"comic",data:{kicker:"Szene 7 · Dienstag, eine Woche später",
  title:"Der alte Schuh gewinnt",
  cta:"Fertig →",
  bubbles:[
   {"who": "Ich", "txt": "Rückblick, Samstagabend: ein festlicher Saal, warmes Licht. Herr Winkelmann gleitet in seinen alten Schuhen über das Parkett, die Augen geschlossen."},
   {"who": "Ich", "txt": "Heute: Er kommt in die Apotheke, ohne zu hinken, und dreht sich vor dem Tresen einmal um sich selbst."},
   {"who": "Kunde", "txt": "Vierter Platz! Und ein Preisrichter wollte wissen, wo es solche Schuhe noch gibt."},
   {"who": "Kunde", "txt": "Die neuen habe ich umgetauscht. Eine halbe Nummer größer. Und am Donnerstag schaut der Podologe auf den Zeh."},
   {"who": "Ich", "txt": "Das beste Mittel stand die ganze Zeit in seinem Schuhschrank."}],
  visual:{seq:[{img:HV38_IMG.g, ms:6172},{img:HV38_IMG.h, ms:7628},{img:HV38_IMG.i, ms:4312},{img:HV38_IMG.alt, ms:1800}]}}}
  ],

/* ============================== ENGLISH ============================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · Tuesday, 5:10 pm",
  title:"It has to be gone by Saturday",
  cta:"Next →",
  bubbles:[
   {"who": "Me", "txt": "A pharmacy in Wuppertal. An elegant gentleman with a green neckerchief comes in. At every second step he pulls a face."},
   {"who": "Customer", "txt": "A corn. On my little toe. Now of all times."},
   {"who": "Customer", "txt": "The tango competition is on Saturday. Give me the strongest plaster you have."}],
  visual:{seq:[{img:HV38_IMG.a, ms:5152},{img:HV38_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Scene 2 · Four days to go until the competition",
  title:"He is in a hurry. Choose the three questions that count now.",
  scene:HV38_IMG.b,
  hint:"Questions left: {n}.",
  pick:3,
  goodVal:10,
  okH:"The right questions",
  badH:"Important questions missing",
  questions:[
   {"q": "How long have you been using plasters?", "a": "\"For two weeks. A fresh one every day.\"", "val": 20},
   {"q": "Do you have diabetes or cold, numb feet?", "a": "\"No. Sugar and circulation are first-rate.\"", "val": 10},
   {"q": "What does the skin around the spot look like?", "a": "\"White and soft. Red at the edge, and it burns.\"", "val": 10},
   {"q": "Which brand was the last plaster you used?", "a": "\"No idea. The one with the ring.\"", "val": 0},
   {"q": "Does your wife perhaps have a corn as well?", "a": "\"Her? She dances me into the ground.\"", "val": 0},
   {"q": "How many competitions have you danced in?", "a": "\"Eleven. Once we even came third!\"", "val": 0}],
  expl:"Two weeks of acid, white skin and a burning red edge: that is the real problem. The question about diabetes and circulation is always part of it, because then corns are not for self-treatment. Brand, wife and competitions change nothing about the advice."}},

 {mech:"gespraech",data:{kicker:"Scene 3 · Mr Winkelmann, 62",
  merk:{"k": "What I know", "z": [["Skin", "white, red at the edge, burning", 1], ["Open or festering", "no"], ["Plaster", "14 days, bigger than the corn"]]},
  title:"What do I answer?",
  hint:"\"The skin is already completely white,\" he says proudly. \"So it's working. Now I just need something stronger.\"",
  visual:{seq:[{img:HV38_IMG.zeh, ms:1800},{img:HV38_IMG.c, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"The acid is now irritating healthy skin. Please don't use a new plaster today.\"",p:45,tr:8,ok:true,img:HV38_IMG.talk,a:"He pauses. \"And I thought the burning was part of it.\"",h:"Read the sign correctly",x:"What is white and soft here is healthy skin, because the plaster was bigger than the corn. Salicylic acid no longer belongs on irritated skin. It has to recover first."},
   {t:"\"Use a plaster only every other day, then your skin can recover in between times.\"",p:15,tr:-2,img:HV38_IMG.neutral,a:"\"Every other day. That sounds sensible.\"",h:"Less is not yet enough",x:"You noticed that it was too much. But the skin is already irritated, and every further plaster irritates it again. It needs a real break."},
   {t:"\"Very good, the skin is coming off. With a stronger plaster you'll soon be there.\"",p:0,tr:-30,img:HV38_IMG.happy,a:"\"That's exactly what I wanted to hear!\"",h:"Mistook damage for effect",x:"What is coming off is healthy skin. The plaster must not be used on irritated skin, and a stronger one certainly not.",gefahr:true,schaden:"The acid burns the irritated skin. By Saturday the toe is raw, and he can't get into any shoe."},
   {t:"\"Please go straight to the emergency department; someone has to see that today.\"",p:5,tr:-4,img:HV38_IMG.upset,a:"\"To the emergency department? With a corn?\"",h:"Overshot the mark",x:"The skin is not open, not swollen and not festering. He has neither diabetes nor circulation problems. You can help here yourself. He should see a doctor if one of these signs appears."}]}},

 {mech:"truefalse",data:{kicker:"Scene 4 · Everyone there has a tip",
  title:"He lists what the others advised him. What is true?",
  scene:HV38_IMG.d,
  trueLabel:"True",
  falseLabel:"Not true",
  okH:"Tips sorted well",
  badH:"There was a bad tip among them",
  items:[
   {"t": "A corn is caused by pressure and friction.", "ok": true, "why": "The skin protects itself with a thick horny layer. In the middle a spike grows inwards, and that hurts."},
   {"t": "Corns are contagious, just like warts.", "ok": false, "why": "Warts come from viruses. A corn comes from pressure and is not passed on to anyone."},
   {"t": "Without pressure a corn usually recedes slowly.", "ok": true, "why": "That is why relief matters more than any plaster. But it takes patience."},
   {"t": "An acid plaster may also go on sore skin.", "ok": false, "why": "It is off limits on wounds and inflammation. It belongs only on the corn and only on intact skin."},
   {"t": "On intact skin, pumice after a foot bath helps.", "ok": true, "why": "Warm water softens the horn; then it can be rubbed off gently, layer by layer."},
   {"t": "Even with diabetes, anyone can just use the plaster.", "ok": false, "why": "In that case the doctor decides first. Even small injuries on the foot can heal badly."}],
  expl:"Two ideas are enough for every consultation: pressure makes the corn, relief takes it away. And acid never belongs on irritated skin."}},

 {mech:"shelf",data:{kicker:"Scene 5 · He puts a shoebox on the counter",
  merk:{"k": "What I know", "z": [["New dance shoes", "size 42, for three weeks", 1], ["His shoe size", "42.5"], ["Old dance shoes", "fit well, a little worn"]]},
  title:"What else does he get for Saturday?",
  hint:"\"I bought these half a size smaller on purpose,\" he says. \"In tango the shoe has to fit like a second skin.\" I say: \"This shoe is causing the corn. The old ones on Saturday, please.\" – \"The old ones? Everybody has seen those!\"",
  visual:{seq:[{img:HV38_IMG.e, ms:1800},{img:HV38_IMG.neu, ms:1800}]},
  wer:"Customer",
  boxes:[
   {"n": "Hansaplast Hühneraugen-Druckschutzringe", "s": "felt rings, no active ingredient", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "A ring? My wife will ask who the lucky lady is.", "h": "Pressure off, skin left alone", "x": "The ring keeps the pressure off the spot and does not irritate the skin. Together with the well-fitting shoe that is enough until Saturday. Nothing more is needed."},
   {"n": "Compeed Hühneraugenpflaster", "s": "moist cushion, without salicylic acid", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "Nice and soft. I could sleep in that.", "h": "Good cushion, wrong time", "x": "It cushions and contains no acid. But it keeps the spot moist and softens it. After 14 days of acid plasters his skin is already white and soft."},
   {"n": "Callus plane", "s": "with replaceable blade", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "One cut, done, tango. I like it.", "gefahr": true, "schaden": "The blade slips on the soft skin. The cut becomes infected, and the competition takes place without him.", "h": "A blade on soft skin", "x": "Planes, knives and razor blades are unsuitable for corns, because the risk of injury is too high. On softened skin that is even more true."},
   {"n": "GEHWOL med Hornhaut-Creme", "s": "cream, urea 18%", "col": "#16B8A6", "p": 10, "tr": -4, "echo": "A cream? Against this monster?", "h": "It is soft already", "x": "Urea loosens horn and can burn on irritated skin. For later, on intact skin, the idea is not bad."},
   {"n": "Voltaren Schmerzgel", "s": "gel, diclofenac", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "I use that for my back. After the tango.", "h": "For joints, not for irritated skin", "x": "The gel is for painful muscles and joints and belongs only on intact skin. The pressure that hurts here stays."},
   {"n": "Deer tallow cream", "s": "against friction during sport", "col": "#16B8A6", "p": 5, "tr": -4, "echo": "Then I'll slip right out of my shoe!", "h": "Helps against blisters, not pressure", "x": "It prevents blisters caused by friction. His problem is the pressure on one single spot, and it does not take that away."}]}},

 {mech:"gespraech",data:{kicker:"Scene 6 · He reties his neckerchief",
  merk:{"k": "What I know", "z": [["Skin", "irritated, has to heal first", 1], ["New shoes", "too small"], ["Corn", "still there"]]},
  title:"What advice do I send him home with?",
  hint:"\"Fine, the old ones on Saturday,\" he sighs. \"But on Monday the plaster and the new shoes go back on, right?\"",
  visual:{seq:[{img:HV38_IMG.ringe, ms:1800},{img:HV38_IMG.f, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"The skin must heal first. Then shoes that fit, and show the toe to a podiatrist.\"",p:35,tr:8,ok:true,img:HV38_IMG.talk,a:"\"A podiatrist. All right. My feet are my fortune, after all.\"",h:"Thought beyond Saturday",x:"After two weeks without success someone has to look at it anyway. The podiatrist removes the horn professionally. To stop it coming back, he needs shoes that fit, with a thumb's width in front of the longest toe. If the spot gets redder, swells or festers, he sees a doctor."},
   {t:"\"Yes, once the skin has healed. Then please use a plaster that covers only the spot.\"",p:15,tr:-2,img:HV38_IMG.neutral,a:"\"So a smaller plaster. And the shoes will wear in.\"",h:"Right plaster, forgotten cause",x:"That is indeed how to use the plaster properly. But you did not mention the tight shoes. In a few weeks he will be back here with the same toe."},
   {t:"\"Yes, carry on on Monday. The new shoes will stretch by themselves as you dance.\"",p:0,tr:-30,img:HV38_IMG.happy,a:"He beams. \"You know a thing or two about tango!\"",h:"Two causes, two times yes",x:"By Monday the skin is not certain to have healed. Acid and pressure together made it sore, and you have just allowed him both again.",gefahr:true,schaden:"The acid meets sore skin, and the tight shoe rubs it raw. The toe becomes infected, and he can't dance for weeks."},
   {t:"\"You'd better give up dancing until the corn has disappeared completely.\"",p:5,tr:-4,img:HV38_IMG.upset,a:"\"Give up? You might as well take my legs off!\"",h:"A ban instead of a solution",x:"It is not the tango that pinches, it is the shoe. A ban he will not keep does not help him. In shoes that fit he may go on dancing."}]}},

 {mech:"comic",data:{kicker:"Scene 7 · Tuesday, one week later",
  title:"The old shoe wins",
  cta:"Done →",
  bubbles:[
   {"who": "Me", "txt": "Flashback, Saturday evening: a festive hall, warm light. Mr Winkelmann glides across the floor in his old shoes, eyes closed."},
   {"who": "Me", "txt": "Today: he comes into the pharmacy without limping and spins round once in front of the counter."},
   {"who": "Customer", "txt": "Fourth place! And one of the judges wanted to know where you can still get shoes like that."},
   {"who": "Customer", "txt": "I exchanged the new ones. Half a size bigger. And on Thursday the podiatrist looks at the toe."},
   {"who": "Me", "txt": "The best remedy had been in his shoe cupboard all along."}],
  visual:{seq:[{img:HV38_IMG.g, ms:5390},{img:HV38_IMG.h, ms:7764},{img:HV38_IMG.i, ms:3836},{img:HV38_IMG.alt, ms:1800}]}}}
  ],

/* ============================== العربية ============================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · الثلاثاء، الساعة 17:10",
  title:"يجب أن يختفي قبل السبت",
  cta:"التالي ←",
  bubbles:[
   {"who": "أنا", "txt": "صيدلية في Wuppertal. يدخل رجل أنيق بمنديل أخضر حول رقبته، ويتجهّم وجهه عند كل خطوة ثانية."},
   {"who": "الزبون", "txt": "مسمار قدم. في الإصبع الصغير. والآن بالذات!"},
   {"who": "الزبون", "txt": "يوم السبت بطولة التانغو. أعطني أقوى لصقة عندكم."}],
  visual:{seq:[{img:HV38_IMG.a, ms:4166},{img:HV38_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"المشهد 2 · أربعة أيام حتى البطولة",
  title:"الزبون مستعجل. اختر الأسئلة الثلاثة المهمة الآن.",
  scene:HV38_IMG.b,
  hint:"الأسئلة المتبقية: {n}.",
  pick:3,
  goodVal:10,
  okH:"الأسئلة الصحيحة",
  badH:"تنقص أسئلة مهمة",
  questions:[
   {"q": "منذ متى تضع اللصقات على المسمار؟", "a": "«منذ أسبوعين. لصقة جديدة كل يوم.»", "val": 20},
   {"q": "هل عندك سكري أو برودة وخدر في القدم؟", "a": "«لا. السكر والدورة الدموية ممتازان.»", "val": 10},
   {"q": "كيف يبدو الجلد حول المسمار الآن؟", "a": "«أبيض وطري. وحوافه حمراء وتحرقني.»", "val": 10},
   {"q": "ما اسم الشركة التي صنعت لصقتك؟", "a": "«لا أعرف. تلك التي فيها حلقة.»", "val": 0},
   {"q": "هل عند زوجتك مسمار قدم أيضاً؟", "a": "«هي؟ إنها تتعبني من كثرة ما ترقص.»", "val": 0},
   {"q": "كم بطولة رقص شاركت فيها حتى الآن؟", "a": "«إحدى عشرة. ومرة حصلنا على المركز الثالث!»", "val": 0}],
  expl:"أسبوعان من الحمض، وجلد أبيض، وحافة حمراء تحرق: هذه هي المشكلة الحقيقية. والسؤال عن السكري والدورة الدموية ضروري دائماً، لأن مسمار القدم عندها لا يُعالَج ذاتياً. أما الشركة والزوجة والبطولات فلا تغيّر النصيحة."}},

 {mech:"gespraech",data:{kicker:"المشهد 3 · السيد Winkelmann، ‏62 عاماً",
  merk:{"k": "ما أعرفه", "z": [["الجلد", "أبيض، وحوافه حمراء تحرق", 1], ["جرح أو قيح", "لا يوجد"], ["اللصقة", "14 يوماً، وأكبر من المسمار"]]},
  title:"بماذا أجيبه؟",
  hint:"يقول بفخر: «صار الجلد أبيض تماماً. إذن اللصقة تعمل. لا أحتاج الآن إلا إلى شيء أقوى.»",
  visual:{seq:[{img:HV38_IMG.zeh, ms:1800},{img:HV38_IMG.c, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«الحمض يهيّج الآن الجلد السليم. لا تضع لصقة جديدة اليوم.»",p:45,tr:8,ok:true,img:HV38_IMG.talk,a:"يتوقف لحظة. «وأنا ظننت أن الحرقة أمر طبيعي.»",h:"قرأتَ العلامة قراءة صحيحة",x:"الأبيض الطري هنا هو الجلد السليم، لأن اللصقة كانت أكبر من المسمار. ولا يوضع حمض الساليسيليك على جلد متهيّج. يجب أن يتعافى أولاً."},
   {t:"«ضع اللصقة يوماً واتركها يوماً، فيرتاح جلدك بين المرة والمرة.»",p:15,tr:-2,img:HV38_IMG.neutral,a:"«يوم نعم ويوم لا. كلام معقول.»",h:"التقليل لا يكفي بعد",x:"لاحظتَ أن الاستعمال كان زائداً. لكن الجلد متهيّج الآن، وكل لصقة جديدة تهيّجه من جديد. إنه يحتاج إلى راحة حقيقية."},
   {t:"«ممتاز، بدأ الجلد يتقشر. لصقة أقوى وتنتهي من الأمر قريباً.»",p:0,tr:-30,img:HV38_IMG.happy,a:"«هذا بالضبط ما أردت أن أسمعه!»",h:"حسبتَ الضرر فائدة",x:"ما يتقشر هو الجلد السليم. ولا يجوز استعمال اللصقة على جلد متهيّج، فكيف بلصقة أقوى.",gefahr:true,schaden:"يحرق الحمض الجلد المتهيّج. ويوم السبت يكون الإصبع مجروحاً ولا يدخل في أي حذاء."},
   {t:"«اذهب من هنا إلى الطوارئ مباشرة، يجب أن يفحصه أحد اليوم.»",p:5,tr:-4,img:HV38_IMG.upset,a:"«إلى الطوارئ؟ من أجل مسمار قدم؟»",h:"بالغتَ في الأمر",x:"لا جرح ولا تورم ولا قيح، وليس عنده سكري ولا مشكلة في الدورة الدموية. تستطيع أن تساعده بنفسك. ويذهب إلى الطبيب إذا ظهرت إحدى هذه العلامات."}]}},

 {mech:"truefalse",data:{kicker:"المشهد 4 · لكل واحد هناك نصيحة",
  title:"يعدّد ما نصحه به الآخرون. ما الصحيح منها؟",
  scene:HV38_IMG.d,
  trueLabel:"صحيح",
  falseLabel:"غير صحيح",
  okH:"ميّزتَ النصائح جيداً",
  badH:"بينها نصيحة خاطئة",
  items:[
   {"t": "ينشأ مسمار القدم من الضغط والاحتكاك.", "ok": true, "why": "يحمي الجلد نفسه بطبقة قرنية سميكة. وفي وسطها تنمو شوكة نحو الداخل، وهي التي تؤلم."},
   {"t": "مسمار القدم معدٍ، مثل الثآليل تماماً.", "ok": false, "why": "الثآليل سببها فيروسات. أما مسمار القدم فسببه الضغط، ولا ينتقل إلى أحد."},
   {"t": "إذا زال الضغط تراجع المسمار ببطء غالباً.", "ok": true, "why": "لذلك تخفيف الضغط أهم من أي لصقة. لكنه يحتاج إلى صبر."},
   {"t": "يمكن وضع لصقة الحمض على جلد مجروح أيضاً.", "ok": false, "why": "هي ممنوعة على الجروح والالتهاب. مكانها المسمار وحده، وعلى جلد سليم فقط."},
   {"t": "على جلد سليم يفيد حجر الخفاف بعد حمّام القدم.", "ok": true, "why": "الماء الدافئ يليّن الطبقة القرنية، فتُزال بلطف طبقة بعد طبقة."},
   {"t": "حتى مريض السكري يستعمل اللصقة بلا سؤال.", "ok": false, "why": "القرار هنا للطبيب أولاً. فحتى الجرح الصغير في القدم قد يلتئم بصعوبة."}],
  expl:"فكرتان تكفيان لكل استشارة: الضغط يصنع المسمار، وتخفيفه يزيله. والحمض لا يوضع أبداً على جلد متهيّج."}},

 {mech:"shelf",data:{kicker:"المشهد 5 · يضع علبة أحذية على الطاولة",
  merk:{"k": "ما أعرفه", "z": [["حذاء الرقص الجديد", "مقاس 42، منذ ثلاثة أسابيع", 1], ["مقاس قدمه", "42.5"], ["حذاء الرقص القديم", "مناسب، ومستهلك قليلاً"]]},
  title:"ماذا يأخذ معه ليوم السبت؟",
  hint:"يقول: «اشتريته أصغر بنصف مقاس عمداً. في التانغو يجب أن يكون الحذاء مثل جلد ثانٍ.» أقول له: «هذا الحذاء هو سبب مسمار القدم. البس القديم يوم السبت.» – «القديم؟ لقد رآه الجميع من قبل!»",
  visual:{seq:[{img:HV38_IMG.e, ms:1800},{img:HV38_IMG.neu, ms:1800}]},
  wer:"الزبون",
  boxes:[
   {"n": "Hansaplast Hühneraugen-Druckschutzringe", "s": "حلقات لبّاد، بلا مادة فعالة", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "خاتم؟ ستسألني زوجتي من هي سعيدة الحظ.", "h": "لا ضغط، والجلد يرتاح", "x": "الحلقة تُبعد الضغط عن المكان ولا تهيّج الجلد. ومع الحذاء المناسب يكفي هذا حتى السبت، ولا حاجة إلى أكثر."},
   {"n": "Compeed Hühneraugenpflaster", "s": "وسادة رطبة، بلا حمض الساليسيليك", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "ناعم جداً. يمكنني أن أنام فيه.", "h": "وسادة جيدة في وقت خاطئ", "x": "يخفف الضغط وهو بلا حمض. لكنه يُبقي المكان رطباً ويليّنه. وجلده أبيض وطري أصلاً بعد أسبوعين من لصاقات الحمض."},
   {"n": "مبشرة القدم (Hornhauthobel)", "s": "بشفرة قابلة للتبديل", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "كشطة واحدة ثم تانغو. يعجبني هذا.", "gefahr": true, "schaden": "تنزلق الشفرة على الجلد الطري. يلتهب الجرح، وتُقام البطولة من دونه.", "h": "شفرة على جلد طري", "x": "مبشرة القدم والسكاكين وشفرات الحلاقة لا تصلح لمسمار القدم، لأن خطر الجرح كبير. وعلى جلد طري يكون الخطر أكبر."},
   {"n": "GEHWOL med Hornhaut-Creme", "s": "كريم، يوريا 18 %", "col": "#16B8A6", "p": 10, "tr": -4, "echo": "كريم؟ ضد هذا الوحش؟", "h": "المكان طري أصلاً", "x": "اليوريا (Harnstoff) تفكك الطبقة القرنية، وقد تحرق على جلد متهيّج. لكن الفكرة جيدة لاحقاً، على جلد سليم."},
   {"n": "Voltaren Schmerzgel", "s": "جل، ديكلوفيناك", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "أستعمله لظهري. بعد التانغو.", "h": "للمفاصل، لا للجلد المتهيّج", "x": "هذا الجل لآلام العضلات والمفاصل، ويوضع على جلد سليم فقط. والضغط الذي يؤلمه هنا يبقى."},
   {"n": "كريم شحم الأيل (Hirschtalg)", "s": "ضد الاحتكاك في الرياضة", "col": "#16B8A6", "p": 5, "tr": -4, "echo": "سأنزلق خارج الحذاء!", "h": "ضد الفقاعات، لا ضد الضغط", "x": "يقي من الفقاعات الناتجة عن الاحتكاك. أما مشكلته فهي الضغط على نقطة واحدة، وهو لا يزيله."}]}},

 {mech:"gespraech",data:{kicker:"المشهد 6 · يعيد ربط منديله",
  merk:{"k": "ما أعرفه", "z": [["الجلد", "متهيّج، ويجب أن يلتئم أولاً", 1], ["الحذاء الجديد", "ضيق"], ["المسمار", "ما زال موجوداً"]]},
  title:"بماذا أنصحه قبل أن يذهب؟",
  hint:"يتنهد: «حسناً، القديم يوم السبت. لكن يوم الاثنين أعود إلى اللصقة والحذاء الجديد، أليس كذلك؟»",
  visual:{seq:[{img:HV38_IMG.ringe, ms:1800},{img:HV38_IMG.f, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«ليلتئم الجلد أولاً. ثم حذاء بمقاسك، وموعد عند الـPodologe.»",p:35,tr:8,ok:true,img:HV38_IMG.talk,a:"«الـPodologe. حسناً. قدماي رأس مالي في النهاية.»",h:"فكّرتَ أبعد من السبت",x:"الـPodologe، أي مختص العناية الطبية بالقدم، يزيل الطبقة القرنية بطريقة مهنية. وبعد أسبوعين بلا نتيجة يجب أن يفحصه أحد على أي حال. وحتى لا يعود المسمار يحتاج إلى حذاء مناسب، فيه مسافة بعرض الإبهام أمام أطول إصبع. وإذا زاد الاحمرار أو ظهر تورم أو قيح، يذهب إلى الطبيب."},
   {t:"«نعم، بعد أن يلتئم الجلد. وعندها ضع لصقة تغطي المسمار وحده.»",p:15,tr:-2,img:HV38_IMG.neutral,a:"«لصقة أصغر إذن. والحذاء يتوسع مع الوقت.»",h:"لصقة صحيحة وسبب منسي",x:"هكذا تُستعمل اللصقة فعلاً. لكنك لم تذكر الحذاء الضيق. وبعد أسابيع قليلة يعود إليك بالإصبع نفسه."},
   {t:"«نعم، تابع يوم الاثنين. والحذاء الجديد يتوسع وحده مع كثرة الرقص.»",p:0,tr:-30,img:HV38_IMG.happy,a:"يشرق وجهه. «أنت تفهم في التانغو!»",h:"سببان، وقلتَ نعم مرتين",x:"ليس مؤكداً أن يلتئم الجلد حتى الاثنين. الحمض والضغط معاً سبّبا المشكلة، وقد سمحتَ له بالاثنين من جديد.",gefahr:true,schaden:"يصل الحمض إلى جلد متهيّج، ويجرحه الحذاء الضيق. يلتهب الإصبع، ولا يستطيع الرقص أسابيع."},
   {t:"«الأفضل أن تترك الرقص إلى أن يختفي مسمار القدم تماماً.»",p:5,tr:-4,img:HV38_IMG.upset,a:"«أترك الرقص؟ اقطع ساقيّ إذن!»",h:"منع بدل الحل",x:"ليس التانغو هو الذي يضغط، بل الحذاء. والمنع الذي لن يلتزم به لا يفيده. بحذاء مناسب يمكنه أن يواصل الرقص."}]}},

 {mech:"comic",data:{kicker:"المشهد 7 · الثلاثاء، بعد أسبوع",
  title:"الحذاء القديم يفوز",
  cta:"انتهى ←",
  bubbles:[
   {"who": "أنا", "txt": "عودة إلى مساء السبت: قاعة احتفالية وضوء دافئ. ينزلق السيد Winkelmann على الأرضية بحذائه القديم وعيناه مغمضتان."},
   {"who": "أنا", "txt": "اليوم: يدخل الصيدلية بلا عرج، ويدور حول نفسه مرة واحدة أمام الطاولة."},
   {"who": "الزبون", "txt": "المركز الرابع! وأحد الحكّام سألني أين يجد حذاءً مثل هذا."},
   {"who": "الزبون", "txt": "بدّلتُ الحذاء الجديد. أكبر بنصف مقاس. ويوم الخميس يفحص الـPodologe إصبعي."},
   {"who": "أنا", "txt": "أفضل علاج كان طوال الوقت في خزانة أحذيته."}],
  visual:{seq:[{img:HV38_IMG.g, ms:4880},{img:HV38_IMG.h, ms:5656},{img:HV38_IMG.i, ms:3122},{img:HV38_IMG.alt, ms:1800}]}}}
  ]
};
