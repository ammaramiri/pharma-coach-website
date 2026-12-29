/* Rechtsstand und Gueltigkeit (U-207): fachlich geprueft am 26.12.2026 laut FALL_HV_41, Fachlicher Kern. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_41_hn_schnupfen"]={rechtsstand:"2026-12-26",gueltigBis:"2028-12-31"};
/* Quellen (aus FALL_HV_41, Fachlicher Kern):
   - Patienteninformation Otriven 0,1 % Dosierspray (apotheken.de)
   - Fachinformation Otriven 0,05 % Dosierspray
   - Giftinformationszentrum Mainz, Vortrag beim BfR (im Spiel ohne Zahlen, Entscheidung Ammar)
   - Fachinformation Otriven 0,05 %
   - Öko-Test, Ratgeber Hals, Nase, Ohren
   - BfArM 2012, DAZ 19.12.2018, PTAheute 09.10.2024
   - Gebrauchsinformation Otriven gegen Schnupfen 0,1 %
   - aponet.de
*/
/* =====================================================================
   HV-TISCH · CUS041 · hn_schnupfen · Der müde Vater
   Schnupfen bei Ida (3): Erwachsenenspray einmal gegeben, Kinderspray
   0,05 %, keine Menthol-Salbe, kein Saft zum Schlafen, eigene Flasche.
   Inhalt: 02_Fallsammlungen/FALL_HV_41_schnupfen_v2.md, von Ammar
   abgenommen (26.12.2026). Wortgetreu übernommen, nur Felder umgesetzt.
   Punkte: ask3 40 · gespraech 45 · mcq 50 · gespraech 35 · sequence 30 = 200.
   mcq: 1 von höchstens 3. Gefahr: S3 C, S4 C, S5 C. Keine neue Mechanik.
   Situation (Text unter dem Bild) steht im Feld hint. Comics: Bildfolge
   im Takt der Sprechblasen.
   27.12.2026: Schritt 4 ist jetzt ein Regal (shelf, 6 Packungen) statt mcq
   (Auftrag HV-Tisch, AUFTRAG_Technik_Regale_HV33_bis_HV41).
===================================================================== */

var HV41_IMG = {
  a:"assets/PCG_SCN_CUS041_A_ENTRANCE_v001.webp",
  b:"assets/PCG_SCN_CUS041_B_COUNTER_v001.webp",
  c:"assets/PCG_SCN_CUS041_C_NACHT_FLUR_v001.webp",
  d:"assets/PCG_SCN_CUS041_D_NACHT_BETT_v001.webp",
  e:"assets/PCG_SCN_CUS041_E_ZWEI_v001.webp",
  f:"assets/PCG_SCN_CUS041_F_GAEHNEN_v001.webp",
  gteddy:"assets/PCG_SCN_CUS041_G_TEDDY_v001.webp",
  h:"assets/PCG_SCN_CUS041_H_NACHT_SCHLAF_v001.webp",
  i:"assets/PCG_SCN_CUS041_I_ZURUECK_v001.webp",
  hund:"assets/PCG_DET_CUS041_01_HUND_v001.webp",
  flasche:"assets/PCG_DET_CUS041_02_FLASCHE_v001.webp",
  teddy:"assets/PCG_DET_CUS041_03_TEDDY_v001.webp",
  kal:"assets/PCG_DET_CUS041_04_KALENDER_v001.webp",
  neutral:"assets/PCG_CU_CUS041_P04_CU-NEUTRAL_v001.webp",
  talk:"assets/PCG_CU_CUS041_P05_CU-TALK_v001.webp",
  happy:"assets/PCG_CU_CUS041_P06_CU-HAPPY_v001.webp",
  upset:"assets/PCG_CU_CUS041_P07_CU-WORRIED_v001.webp"
};

TOPICS.hn_schnupfen = {
  persona:"tischler", cus:"CUS041",
  de:"Ist doch dasselbe, nur für eine kleinere Nase.", en:"It's the same thing, just for a smaller nose.", ar:"إنه الشيء نفسه، لكن لأنف أصغر.",
  tag:"HV",
  banner:"assets/PCG_CARD_CUS041_v001.webp",
  sub:{de:"HV-Tisch · Schnupfen", en:"Counter · Blocked nose", ar:"الكاونتر · الزكام"},
  badges:[],

/* ============================== DEUTSCH ============================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Dienstag, 11:05",
  title:"Ist doch dasselbe",
  cta:"Weiter →",
  bubbles:[
   {"who": "Ich", "txt": "Eine Apotheke in Kiel. Ein Mann mit Sägespänen im Haar und einem Pullover auf links steht in der Schlange. Er gähnt so lange, dass die beiden Männer vor ihm mitgähnen."},
   {"who": "Kunde", "txt": "Meine Tochter ist drei. Ihre Nase ist zu, sie schläft nicht, und ich auch nicht."},
   {"who": "Kunde", "txt": "Geben Sie mir bitte das Spray, das ich selbst immer nehme. Ist doch dasselbe, nur für eine kleinere Nase."}],
  visual:{seq:[{img:HV41_IMG.a, ms:6818},{img:HV41_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Szene 2 · Er hält sein eigenes Nasenspray in der Hand",
  title:"Er will schnell nach Hause. Wähle die drei Fragen, die zählen.",
  scene:HV41_IMG.b,
  hint:"Fragen übrig: {n}.",
  pick:3,
  goodVal:10,
  okH:"Die richtigen Fragen gestellt",
  badH:"Wichtige Fragen fehlen",
  questions:[
   {"q": "Haben Sie ihr schon etwas gegeben?", "a": "„Gestern Nacht, von meinem. Da hat sie endlich geschlafen.“", "val": 20},
   {"q": "Wie geht es Ihrer Tochter heute?", "a": "„Gut! Sie hat dem Hund einen Sattel gebaut.“", "val": 10},
   {"q": "Hat sie Fieber oder Ohrenschmerzen?", "a": "„Nein. Nur die Nase, seit drei Tagen.“", "val": 10},
   {"q": "Welche Farbe hat denn der Schleim?", "a": "„Grün. Ist das schlimm?“", "val": 0},
   {"q": "Haben Sie die Packung nicht gelesen?", "a": "„Um drei Uhr nachts? Nein.“", "val": 0},
   {"q": "Kann Ihre Frau nicht bei ihr sein?", "a": "„Sie arbeitet diese Woche nachts.“", "val": 0}],
  expl:"Was hat sie schon bekommen, wie geht es ihr, gibt es Fieber oder Ohrenschmerzen: Mehr brauchst du nicht. Die Farbe des Schleims allein sagt wenig. Und Vorwürfe helfen einem müden Vater nicht weiter."}},

 {mech:"gespraech",data:{kicker:"Szene 3 · Herr Asmussen, 37",
  merk:{"k": "Was ich weiß", "z": [["Sein Spray", "Xylometazolin 0,1 %, nicht für Kinder unter 6 Jahren", 1], ["Ida, 3", "gestern einmal davon bekommen"], ["Heute", "munter"]]},
  title:"Was antworte ich ihm?",
  hint:"Er schaut auf seine Flasche. „Moment. War das gestern falsch? Es ist doch derselbe Wirkstoff.“",
  visual:{seq:[{img:HV41_IMG.hund, ms:1800},{img:HV41_IMG.c, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Einmal ist nicht schlimm, sie ist ja munter. Aber Ida braucht das für Kinder.“",p:45,tr:8,ok:true,img:HV41_IMG.happy,a:"Er atmet auf. „Es gibt eins für Kinder?“",h:"Beruhigt und richtiggestellt",x:"Ida geht es gut, also muss niemand Angst bekommen. Derselbe Wirkstoff stimmt, aber für ihr Alter ist er halb so stark. Wäre sie auffallend müde, blass oder unruhig, würdest du sie zum Arzt schicken."},
   {t:"„Gehen Sie heute noch mit ihr zum Kinderarzt, das muss sich jemand ansehen.“",p:15,tr:-2,img:HV41_IMG.upset,a:"„Zum Arzt? Sie spielt doch gerade mit dem Hund!“",h:"Zu viel Alarm",x:"Wäre Ida müde, blass oder unruhig, hättest du recht. Aber sie spielt. Du machst dem Vater Angst und schickst ein gesundes Kind ins Wartezimmer."},
   {t:"„Genau, derselbe Wirkstoff. Geben Sie es ihr heute Nacht ruhig wieder davon.“",p:0,tr:-30,img:HV41_IMG.talk,a:"„Sag ich doch! Dann brauche ich ja gar nichts.“",h:"Einmal gut gegangen reicht nicht",x:"Für Kinder unter sechs Jahren ist diese Stärke verboten. Einmal ging es gut. Jede Nacht mehrmals ist etwas anderes.",gefahr:true,schaden:"Er sprüht nun mehrmals in jeder Nacht. In der dritten Nacht ist Ida blass und kaum zu wecken, und er ruft den Rettungsdienst."},
   {t:"„Das hätten Sie vorher lesen müssen. Es steht doch groß in der Packungsbeilage.“",p:5,tr:-4,img:HV41_IMG.neutral,a:"Er steckt die Flasche weg. „Ja. Danke.“",h:"Recht gehabt, nicht geholfen",x:"Es stimmt, aber Ida hat heute Nacht trotzdem keine freie Nase. Und beim nächsten Mal fragt er lieber niemanden."}]}},

 {mech:"shelf",data:{kicker:"Szene 4 · Ida braucht heute Nacht eine freie Nase",
  merk:{"k": "Was ich weiß", "z": [["Ida", "3 Jahre, Nase zu, kein Fieber, keine Ohrenschmerzen"], ["Schwester Marie, 8", "benutzt dieselbe Flasche wie der Vater", 1], ["Nachts", "Ida wacht jede Stunde auf"]]},
  title:"Was bekommt Ida für die Nacht?",
  hint:"„Tagsüber geht es ja“, sagt er. „Aber sobald sie liegt, bekommt sie keine Luft. Was kann ich ihr geben?“",
  scene:HV41_IMG.d,
  wer:"Kunde",
  boxes:[
   {"n": "Olynth 0,05 % für Kinder", "s": "Nasenspray, Xylometazolin, 2 bis 6 Jahre", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "Ihr eigenes? Und Marie, die Große, nimmt bis jetzt meins mit.", "h": "Die passende Stärke zur passenden Zeit", "x": "Ein Sprühstoß je Nasenloch vor dem Schlafen, höchstens sieben Tage. Für tagsüber gebe ich ihm Kochsalztropfen dazu. Und Marie bekommt ihre eigene Flasche."},
   {"n": "Rhinomer babysanft", "s": "Meerwasser, Einzeldosen", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "Nur Salzwasser? Gut. Wenn Sie meinen.", "h": "Sanft, aber zu wenig für die Nacht", "x": "Salzwasser befeuchtet und passt gut für den Tag. Es schwillt aber nichts ab. Geht in der Nacht gar nichts mehr, greift er vielleicht wieder zu seiner eigenen Flasche."},
   {"n": "WICK VapoRub", "s": "Salbe, Menthol und Campher, dünn unter die Nase", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "Die kenne ich! Die hat meine Oma immer genommen.", "gefahr": true, "schaden": "Ida atmet die Dämpfe ein und verkrampft sich. Für einen Moment holt sie keine Luft mehr. Er ruft den Rettungsdienst.", "h": "Richtige Salbe, gefährliche Stelle", "x": "Ab zwei Jahren darf die Salbe auf Brust und Rücken, bei kleinen Kindern nie an Nase oder Gesicht. Dort können Menthol und Campher die Atemwege verkrampfen lassen."},
   {"n": "Nasivin Baby 0,01 %", "s": "Dosiertropfer, Oxymetazolin, bis 1 Jahr", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Baby? Lassen Sie das bloß nicht Ida hören.", "h": "Zu klein gegriffen", "x": "Diese Stärke ist für Säuglinge im ersten Lebensjahr. Ida ist drei. Für sie gibt es die Stärke ab zwei Jahren."},
   {"n": "Sinupret Saft", "s": "pflanzlich, ab 2 Jahren", "col": "#16B8A6", "p": 15, "tr": -2, "echo": "Kirsche mag sie. Und wann wirkt das?", "h": "Erlaubt, aber nicht für heute Nacht", "x": "Der Saft ist für entzündete Nasennebenhöhlen gedacht. Heute Nacht braucht Ida eine Nase, die in wenigen Minuten frei wird."},
   {"n": "Nasensauger", "s": "mit Mundstück und Filter", "col": "#16B8A6", "p": 10, "tr": -4, "echo": "Ein Sauger? Dafür brauche ich drei Erwachsene.", "h": "Schleim ist nicht das Problem", "x": "Er holt den Schleim heraus, aber zu ist die Nase vor allem, weil die Schleimhaut geschwollen ist. Als Ergänzung in Ordnung, für die Nacht zu wenig."}]}},

 {mech:"gespraech",data:{kicker:"Szene 5 · Er gähnt schon wieder",
  merk:{"k": "Was ich weiß", "z": [["Ida", "3 Jahre"], ["Grund für das Aufwachen", "die verstopfte Nase", 1], ["Herr Asmussen", "vier Nächte kaum geschlafen"]]},
  title:"Was sage ich dazu?",
  hint:"„Und haben Sie etwas, damit sie schläft?“, fragt er. „Einen Saft oder so. Nur für heute. Ich muss morgen früh in die Werkstatt.“",
  visual:{seq:[{img:HV41_IMG.e, ms:1800},{img:HV41_IMG.f, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Nein, so etwas ist nichts für Ida. Ist die Nase frei, schläft sie auch wieder.“",p:35,tr:8,ok:true,img:HV41_IMG.talk,a:"„Also erst die Nase, dann der Schlaf. Klingt logisch.“",h:"Nein gesagt und erklärt, warum",x:"Ida wacht auf, weil sie keine Luft bekommt. Das Spray vor dem Schlafen löst genau das. Mit einer Erklärung nimmt er dein Nein mit nach Hause, ohne sie sucht er woanders weiter."},
   {t:"„Nein, so etwas gebe ich Kindern nicht. Da müssen alle Eltern einmal durch.“",p:15,tr:-2,img:HV41_IMG.neutral,a:"„Na toll.“",h:"Richtig abgelehnt, nichts erklärt",x:"Das Nein stimmt. Aber er weiß jetzt nicht, dass das Spray sein Problem schon löst. Vielleicht sucht er heute Nacht im Medizinschrank weiter."},
   {t:"„Ein Löffel Saft gegen Reiseübelkeit macht sie müde. Für eine Nacht geht das schon.“",p:0,tr:-30,img:HV41_IMG.happy,a:"„Super. Den haben wir sogar zu Hause.“",h:"Müde machen ist keine Behandlung",x:"Solche Mittel haben bei kleinen Kindern schon Krampfanfälle ausgelöst. Manche Kinder werden davon sogar wach. Zum Ruhigstellen gibt man sie nie, auch nicht für eine Nacht.",gefahr:true,schaden:"Ida schläft nicht, sie wird unruhig. Kurz nach Mitternacht krampft sie. Er ruft den Rettungsdienst."},
   {t:"„Probieren Sie doch einen Schlaftee mit Baldrian. Der ist rein pflanzlich.“",p:5,tr:-4,img:HV41_IMG.neutral,a:"„Sie trinkt nur Apfelsaft.“",h:"Pflanzlich ist keine Antwort",x:"Ida ist nicht nervös, sie bekommt keine Luft. Und für Dreijährige ist Baldrian nicht gedacht."}]}},

 {mech:"sequence",data:{kicker:"Szene 6 · Ein Trick, den er nicht kannte",
  title:"Ich zeige ihm, wie es ohne Kampf geht. Bring die Schritte in die richtige Reihenfolge.",
  visual:{seq:[{img:HV41_IMG.flasche, ms:1800},{img:HV41_IMG.teddy, ms:1800}]},
  hint:"",
  okH:"So wird es ein ruhiger Abend",
  badH:"So gibt es Tränen, prüfe die Reihenfolge",
  steps:[
   "Ida darf zuerst dem Teddy die Nase „besprühen“",
   "Dann setzt sie sich aufrecht auf seinen Schoß",
   "Er putzt ihr vorsichtig die Nase",
   "Er gibt einen Sprühstoß in jedes Nasenloch",
   "Er wischt den Sprühkopf ab und schließt die Flasche",
   "Nach höchstens sieben Tagen ist Schluss damit"],
  expl:"Wer selbst drücken durfte, hat weniger Angst. Im Sitzen läuft nichts in den Hals, und in eine geputzte Nase kommt das Spray auch hinein. Auf Idas Flasche steht ihr Name, Marie bekommt ihre eigene. Zum Kinderarzt geht er bei Fieber über 39 Grad oder länger als drei Tagen, bei Ohrenschmerzen oder wenn Ida teilnahmslos wirkt."}},

 {mech:"comic",data:{kicker:"Szene 7 · Freitag, drei Tage später",
  title:"Endlich Schlaf",
  cta:"Fertig →",
  bubbles:[
   {"who": "Ich", "txt": "Nachts im Kinderzimmer. Ida schläft tief, den Teddy im Arm. Neben ihrem Bett liegt ihr Vater auf dem Teppich und schläft noch tiefer."},
   {"who": "Ich", "txt": "Heute in der Apotheke. Herr Asmussen kommt ausgeschlafen herein, der Pullover richtig herum."},
   {"who": "Kunde", "txt": "Sechs Stunden am Stück! Ich hatte vergessen, wie sich das anfühlt."},
   {"who": "Kunde", "txt": "Eine Frage noch, von Ida: Muss der Teddy auch nach sieben Tagen aufhören?"},
   {"who": "Ich", "txt": "Dasselbe für eine kleinere Nase gibt es wirklich. Man muss nur danach fragen."}],
  visual:{seq:[{img:HV41_IMG.h, ms:5662},{img:HV41_IMG.i, ms:6812},{img:HV41_IMG.gteddy, ms:3122},{img:HV41_IMG.kal, ms:1800}]}}}
  ],

/* ============================== ENGLISH ============================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · Tuesday, 11:05 am",
  title:"It's the same thing",
  cta:"Next →",
  bubbles:[
   {"who": "Me", "txt": "A pharmacy in Kiel. A man with sawdust in his hair and his jumper inside out is standing in the queue. He yawns for so long that the two men in front of him start yawning too."},
   {"who": "Customer", "txt": "My daughter is three. Her nose is blocked, she doesn't sleep, and neither do I."},
   {"who": "Customer", "txt": "Please give me the spray I always use myself. It's the same thing, just for a smaller nose."}],
  visual:{seq:[{img:HV41_IMG.a, ms:7090},{img:HV41_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Scene 2 · He is holding his own nasal spray",
  title:"He wants to get home quickly. Choose the three questions that count.",
  scene:HV41_IMG.b,
  hint:"Questions left: {n}.",
  pick:3,
  goodVal:10,
  okH:"The right questions",
  badH:"Important questions missing",
  questions:[
   {"q": "Have you already given her anything?", "a": "\"Last night, some of mine. She finally slept.\"", "val": 20},
   {"q": "How is your daughter feeling today?", "a": "\"Fine! She has built a saddle for the dog.\"", "val": 10},
   {"q": "Does she have a fever or an earache?", "a": "\"No. Just the nose, for three days.\"", "val": 10},
   {"q": "What colour is the mucus, actually?", "a": "\"Green. Is that bad?\"", "val": 0},
   {"q": "Didn't you read what the pack says?", "a": "\"At three in the morning? No.\"", "val": 0},
   {"q": "Can't your wife stay with her then?", "a": "\"She works nights this week.\"", "val": 0}],
  expl:"What has she been given, how is she, is there a fever or an earache: you don't need more than that. The colour of the mucus alone says little. And accusations don't help a tired father."}},

 {mech:"gespraech",data:{kicker:"Scene 3 · Mr Asmussen, 37",
  merk:{"k": "What I know", "z": [["His spray", "xylometazoline 0.1%, not for children under 6", 1], ["Ida, 3", "was given some once last night"], ["Today", "lively"]]},
  title:"What do I answer?",
  hint:"He looks at his bottle. \"Wait. Was that wrong yesterday? It's the same substance, after all.\"",
  visual:{seq:[{img:HV41_IMG.hund, ms:1800},{img:HV41_IMG.c, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"Once is not a problem, she is lively. But Ida needs the one for children.\"",p:45,tr:8,ok:true,img:HV41_IMG.happy,a:"He breathes a sigh of relief. \"There's one for children?\"",h:"Reassured and put right",x:"Ida is fine, so nobody has to be frightened. The substance is the same, but for her age it is half as strong. If she were unusually tired, pale or restless, you would send her to a doctor."},
   {t:"\"Take her to the paediatrician today; somebody really has to look at that.\"",p:15,tr:-2,img:HV41_IMG.upset,a:"\"To the doctor? She's playing with the dog right now!\"",h:"Too much alarm",x:"If Ida were tired, pale or restless, you would be right. But she is playing. You frighten the father and send a healthy child to the waiting room."},
   {t:"\"Exactly, it's the same substance. You can just give her some of it again tonight.\"",p:0,tr:-30,img:HV41_IMG.talk,a:"\"That's what I said! Then I don't need anything at all.\"",h:"Going well once is not enough",x:"This strength is not allowed for children under six. It went well once. Several times every night is something else.",gefahr:true,schaden:"Now he sprays several times every night. On the third night Ida is pale and hard to wake, and he calls the emergency services."},
   {t:"\"You should have read that beforehand. It says so clearly in the leaflet.\"",p:5,tr:-4,img:HV41_IMG.neutral,a:"He puts the bottle away. \"Yes. Thanks.\"",h:"Right, but no help",x:"It is true, but Ida still won't have a clear nose tonight. And next time he would rather ask nobody."}]}},

 {mech:"shelf",data:{kicker:"Scene 4 · Ida needs a clear nose tonight",
  merk:{"k": "What I know", "z": [["Ida", "3 years, blocked nose, no fever, no earache"], ["Sister Marie, 8", "uses the same bottle as her father", 1], ["Nights", "Ida wakes up every hour"]]},
  title:"What does Ida get for the night?",
  hint:"\"During the day it's all right,\" he says. \"But as soon as she lies down, she can't breathe. What can I give her?\"",
  scene:HV41_IMG.d,
  wer:"Customer",
  boxes:[
   {"n": "Olynth 0.05% for children", "s": "nasal spray, xylometazoline, 2 to 6 years", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "Her own? And Marie, my older one, has been sharing mine.", "h": "The right strength at the right time", "x": "One puff in each nostril before bed, for seven days at most. For the daytime I add saline drops. And Marie gets a bottle of her own."},
   {"n": "Rhinomer babysanft", "s": "sea water, single doses", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "Just salt water? Fine. If you say so.", "h": "Gentle, but too little for the night", "x": "Salt water moistens and is good for the daytime. But it does not reduce the swelling. If nothing works at night, he may reach for his own bottle again."},
   {"n": "WICK VapoRub", "s": "ointment, menthol and camphor, a little under the nose", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "I know that one! My grandma always used it.", "gefahr": true, "schaden": "Ida breathes in the vapours and goes into spasm. For a moment she cannot draw breath. He calls the emergency services.", "h": "Known ointment, dangerous place", "x": "From the age of two the ointment may go on chest and back, but on small children never near the nose or face. There, menthol and camphor can make the airways go into spasm."},
   {"n": "Nasivin Baby 0.01%", "s": "dropper, oxymetazoline, up to 1 year", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Baby? Don't let Ida hear that.", "h": "Picked too small", "x": "This strength is for babies in their first year. Ida is three. For her there is the strength from the age of two."},
   {"n": "Sinupret Saft", "s": "herbal, from 2 years", "col": "#16B8A6", "p": 15, "tr": -2, "echo": "She likes cherry. And when does it work?", "h": "Allowed, but not for tonight", "x": "The syrup is meant for inflamed sinuses. Tonight Ida needs a nose that clears within minutes."},
   {"n": "Nasal aspirator", "s": "with mouthpiece and filter", "col": "#16B8A6", "p": 10, "tr": -4, "echo": "An aspirator? I'd need three adults for that.", "h": "Mucus is not the problem", "x": "It gets the mucus out, but the nose is blocked mainly because the lining is swollen. Fine as an extra, too little for the night."}]}},

 {mech:"gespraech",data:{kicker:"Scene 5 · He is yawning again",
  merk:{"k": "What I know", "z": [["Ida", "3 years"], ["Reason she wakes up", "the blocked nose", 1], ["Mr Asmussen", "hardly any sleep for four nights"]]},
  title:"What do I say to that?",
  hint:"\"And do you have something to make her sleep?\" he asks. \"A syrup or so. Just for today. I have to be in the workshop early tomorrow.\"",
  visual:{seq:[{img:HV41_IMG.e, ms:1800},{img:HV41_IMG.f, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"No, that's not for Ida. Once her nose is clear, she will sleep again too.\"",p:35,tr:8,ok:true,img:HV41_IMG.talk,a:"\"So first the nose, then the sleep. Makes sense.\"",h:"Said no and explained why",x:"Ida wakes up because she can't breathe. The spray before bed solves exactly that. With an explanation he takes your no home with him; without one he keeps looking elsewhere."},
   {t:"\"No, I don't give that to children. All parents have to go through this once.\"",p:15,tr:-2,img:HV41_IMG.neutral,a:"\"Oh, great.\"",h:"Rightly refused, nothing explained",x:"The no is correct. But now he doesn't know that the spray already solves his problem. Perhaps he will go on searching in the medicine cabinet tonight."},
   {t:"\"A spoonful of travel sickness syrup makes her tired. One night will be fine.\"",p:0,tr:-30,img:HV41_IMG.happy,a:"\"Great. We even have that at home.\"",h:"Making her tired is not a treatment",x:"Such medicines have already caused seizures in small children. Some children even become wide awake. They are never given to keep a child quiet, not even for one night.",gefahr:true,schaden:"Ida doesn't sleep, she becomes restless. Shortly after midnight she has a seizure. He calls the emergency services."},
   {t:"\"Why not try a bedtime tea with valerian? It's made entirely from plants.\"",p:5,tr:-4,img:HV41_IMG.neutral,a:"\"She only drinks apple juice.\"",h:"Herbal is not an answer",x:"Ida is not nervous, she can't breathe. And valerian is not meant for three-year-olds."}]}},

 {mech:"sequence",data:{kicker:"Scene 6 · A trick he didn't know",
  title:"I show him how to do it without a fight. Put the steps in the right order.",
  visual:{seq:[{img:HV41_IMG.flasche, ms:1800},{img:HV41_IMG.teddy, ms:1800}]},
  hint:"",
  okH:"That makes for a calm evening",
  badH:"That ends in tears, check the order",
  steps:[
   "First Ida may \"spray\" her teddy's nose herself",
   "Then she sits upright on his lap",
   "He gently wipes and clears her nose",
   "He gives one puff in each nostril",
   "He wipes the nozzle and closes the bottle",
   "After seven days at most, he stops using it"],
  expl:"Someone who was allowed to press the spray herself is less afraid. When she sits up, nothing runs down her throat, and the spray actually gets into a clean nose. Ida's name goes on her bottle, Marie gets her own. He takes her to the paediatrician with a fever above 39 degrees or lasting more than three days, with earache, or if Ida seems listless."}},

 {mech:"comic",data:{kicker:"Scene 7 · Friday, three days later",
  title:"Sleep at last",
  cta:"Done →",
  bubbles:[
   {"who": "Me", "txt": "Night in the children's room. Ida is fast asleep, her teddy in her arms. Next to her bed her father is lying on the rug, sleeping even more deeply."},
   {"who": "Me", "txt": "Today in the pharmacy. Mr Asmussen comes in well rested, his jumper the right way round."},
   {"who": "Customer", "txt": "Six hours in one go! I had forgotten what that feels like."},
   {"who": "Customer", "txt": "One more question, from Ida: does the teddy have to stop after seven days too?"},
   {"who": "Me", "txt": "The same thing for a smaller nose really does exist. You just have to ask for it."}],
  visual:{seq:[{img:HV41_IMG.h, ms:6138},{img:HV41_IMG.i, ms:6404},{img:HV41_IMG.gteddy, ms:3292},{img:HV41_IMG.kal, ms:1800}]}}}
  ],

/* ============================== العربية ============================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · الثلاثاء، الساعة 11:05",
  title:"إنه الشيء نفسه",
  cta:"التالي ←",
  bubbles:[
   {"who": "أنا", "txt": "صيدلية في Kiel. رجل في شعره نشارة خشب وكنزته مقلوبة يقف في الدور. يتثاءب طويلاً حتى يتثاءب معه الرجلان اللذان أمامه."},
   {"who": "الزبون", "txt": "ابنتي عمرها ثلاثة أعوام. أنفها مسدود، فلا تنام هي ولا أنام أنا."},
   {"who": "الزبون", "txt": "أعطني من فضلك البخاخ الذي أستعمله أنا دائماً. إنه الشيء نفسه، لكن لأنف أصغر."}],
  visual:{seq:[{img:HV41_IMG.a, ms:5084},{img:HV41_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"المشهد 2 · يمسك بخاخ أنفه بيده",
  title:"يريد أن يعود إلى البيت بسرعة. اختر الأسئلة الثلاثة المهمة.",
  scene:HV41_IMG.b,
  hint:"الأسئلة المتبقية: {n}.",
  pick:3,
  goodVal:10,
  okH:"الأسئلة الصحيحة",
  badH:"تنقص أسئلة مهمة",
  questions:[
   {"q": "هل أعطيتها شيئاً حتى الآن؟", "a": "«أمس ليلاً، من بخاخي. وعندها نامت أخيراً.»", "val": 20},
   {"q": "كيف حال ابنتك هذا اليوم؟", "a": "«بخير! صنعت سرجاً للكلب.»", "val": 10},
   {"q": "هل عندها حمّى أو ألم في الأذن؟", "a": "«لا. الأنف فقط، منذ ثلاثة أيام.»", "val": 10},
   {"q": "ما لون المخاط الذي في أنفها؟", "a": "«أخضر. هل هذا سيئ؟»", "val": 0},
   {"q": "ألم تقرأ ما كُتب على العلبة؟", "a": "«في الثالثة ليلاً؟ لا.»", "val": 0},
   {"q": "ألا تستطيع زوجتك البقاء معها؟", "a": "«تعمل ليلاً هذا الأسبوع.»", "val": 0}],
  expl:"ماذا أُعطيت، وكيف حالها، وهل عندها حمّى أو ألم في الأذن: لا تحتاج إلى أكثر من ذلك. ولون المخاط وحده لا يعني الكثير. واللوم لا يساعد أباً متعباً."}},

 {mech:"gespraech",data:{kicker:"المشهد 3 · السيد Asmussen، ‏37 عاماً",
  merk:{"k": "ما أعرفه", "z": [["بخاخه", "Xylometazolin ‏0,1 %، غير مسموح قبل سن السادسة", 1], ["Ida، ‏3 أعوام", "أخذت منه مرة واحدة أمس"], ["اليوم", "نشيطة"]]},
  title:"بماذا أجيبه؟",
  hint:"ينظر إلى عبوته. «لحظة. هل أخطأت أمس؟ المادة هي نفسها.»",
  visual:{seq:[{img:HV41_IMG.hund, ms:1800},{img:HV41_IMG.c, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«مرة واحدة لا تضر، فهي نشيطة. لكنها تحتاج إلى بخاخ الأطفال.»",p:45,tr:8,ok:true,img:HV41_IMG.happy,a:"يرتاح. «هل يوجد بخاخ للأطفال؟»",h:"طمأنتَه وصححتَ الخطأ",x:"Ida بخير، فلا داعي لأن يخاف أحد. المادة نفسها صحيح، لكن تركيزها لعمرها نصف ذلك. ولو كانت متعبة أو شاحبة أو متهيّجة على غير عادتها، لأرسلتَها إلى الطبيب."},
   {t:"«خذها اليوم إلى طبيب الأطفال، يجب أن يفحصها أحد على كل حال.»",p:15,tr:-2,img:HV41_IMG.upset,a:"«إلى الطبيب؟ إنها تلعب الآن مع الكلب!»",h:"قلق أكثر من اللازم",x:"لو كانت Ida متعبة أو شاحبة أو متهيّجة لكنتَ على حق. لكنها تلعب. أخفتَ الأب وأرسلتَ طفلة سليمة إلى غرفة الانتظار."},
   {t:"«بالضبط، المادة هي نفسها. أعطها منه الليلة أيضاً وأنت مطمئن.»",p:0,tr:-30,img:HV41_IMG.talk,a:"«هذا ما قلته! إذن لا أحتاج إلى شيء.»",h:"السلامة مرة لا تكفي",x:"هذا التركيز ممنوع قبل سن السادسة. مرّ الأمر بسلام مرة واحدة. أما عدة مرات كل ليلة فأمر آخر.",gefahr:true,schaden:"صار يرشّ لها عدة مرات كل ليلة. وفي الليلة الثالثة تشحب Ida ويصعب إيقاظها، فيتصل بالإسعاف."},
   {t:"«كان عليك أن تقرأ قبل ذلك. هذا مكتوب بوضوح في النشرة.»",p:5,tr:-4,img:HV41_IMG.neutral,a:"يعيد العبوة إلى جيبه. «نعم. شكراً.»",h:"كلامك صحيح، لكنك لم تساعده",x:"هذا صحيح، لكن أنف Ida سيبقى مسدوداً الليلة. وفي المرة القادمة لن يسأل أحداً."}]}},

 {mech:"shelf",data:{kicker:"المشهد 4 · تحتاج Ida الليلة إلى أنف مفتوح",
  merk:{"k": "ما أعرفه", "z": [["Ida", "‏3 أعوام، أنف مسدود، بلا حمّى ولا ألم أذن"], ["أختها Marie، ‏8 أعوام", "تستعمل بخاخ أبيها نفسه", 1], ["في الليل", "تستيقظ Ida كل ساعة"]]},
  title:"ماذا أعطي Ida لليل؟",
  hint:"يقول: «في النهار الأمر مقبول. لكن ما إن تستلقي حتى لا تستطيع أن تتنفس. ماذا أعطيها؟»",
  scene:HV41_IMG.d,
  wer:"الزبون",
  boxes:[
   {"n": "Olynth 0,05 % für Kinder", "s": "بخاخ أنف، زيلوميتازولين، من 2 إلى 6 أعوام", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "بخاخ لها وحدها؟ وابنتي الكبرى Marie تستعمل بخاخي حتى الآن.", "h": "التركيز المناسب في الوقت المناسب", "x": "بخة في كل فتحة أنف قبل النوم، وسبعة أيام على الأكثر. وللنهار أعطيه معها قطرات ملحية. وMarie تأخذ عبوة خاصة بها."},
   {"n": "Rhinomer babysanft", "s": "ماء بحر، جرعات مفردة", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "ماء وملح فقط؟ حسناً. كما تقول.", "h": "لطيف، لكنه قليل لليل", "x": "الماء المالح يرطّب ويناسب النهار. لكنه لا يخفف التورم. وفي الليل، حين لا ينفع شيء، قد يمدّ يده إلى بخاخه من جديد."},
   {"n": "WICK VapoRub", "s": "مرهم، منثول وكافور، طبقة رقيقة تحت الأنف", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "أعرفه! كانت جدّتي تستعمله دائماً.", "gefahr": true, "schaden": "تستنشق Ida الأبخرة فتتشنج، وينقطع نَفَسها لحظة. فيتصل بالإسعاف.", "h": "مرهم معروف في مكان خطير", "x": "يُسمح بالمرهم من عمر عامين على الصدر والظهر، لكن لا يوضع للصغار أبداً قرب الأنف أو على الوجه. فهناك قد يسبب المنثول والكافور تشنجاً في مجرى التنفس."},
   {"n": "Nasivin Baby 0,01 %", "s": "قطّارة، أوكسيميتازولين، حتى عمر عام", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Baby؟ إياك أن تسمعك Ida.", "h": "اخترتَ أصغر من عمرها", "x": "هذا التركيز للرضّع في عامهم الأول. وIda عمرها ثلاثة أعوام، ولها التركيز المخصص من عمر عامين."},
   {"n": "Sinupret Saft", "s": "نباتي، من عمر عامين", "col": "#16B8A6", "p": 15, "tr": -2, "echo": "تحب الكرز. ومتى يبدأ مفعوله؟", "h": "مسموح، لكنه ليس لهذه الليلة", "x": "هذا الشراب لالتهاب الجيوب الأنفية. أما الليلة فتحتاج Ida إلى أنف ينفتح خلال دقائق."},
   {"n": "شافط الأنف (Nasensauger)", "s": "بقطعة فم وفلتر", "col": "#16B8A6", "p": 10, "tr": -4, "echo": "شافط؟ أحتاج إلى ثلاثة كبار حتى أستعمله.", "h": "المخاط ليس هو المشكلة", "x": "يسحب المخاط، لكن الأنف مسدود أولاً لأن الغشاء المخاطي متورم. هو إضافة مقبولة، لكنه لا يكفي لليل."}]}},

 {mech:"gespraech",data:{kicker:"المشهد 5 · يتثاءب من جديد",
  merk:{"k": "ما أعرفه", "z": [["Ida", "‏3 أعوام"], ["سبب استيقاظها", "الأنف المسدود", 1], ["السيد Asmussen", "لم ينم تقريباً منذ أربع ليالٍ"]]},
  title:"ماذا أقول له؟",
  hint:"يسأل: «وهل عندك شيء يجعلها تنام؟ شراب مثلاً. اليوم فقط. غداً يجب أن أكون في الورشة باكراً.»",
  visual:{seq:[{img:HV41_IMG.e, ms:1800},{img:HV41_IMG.f, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«لا، هذا لا يناسب Ida. حين ينفتح أنفها ستعود إلى النوم.»",p:35,tr:8,ok:true,img:HV41_IMG.talk,a:"«الأنف أولاً، ثم النوم. كلام منطقي.»",h:"قلتَ «لا» وشرحتَ السبب",x:"تستيقظ Ida لأنها لا تستطيع أن تتنفس. والبخاخ قبل النوم يحل هذا بالضبط. مع الشرح يقتنع برفضك، ومن دونه يبحث في مكان آخر."},
   {t:"«لا، لا أعطي الأطفال هذا. كل الأهل يمرّون بهذه المرحلة.»",p:15,tr:-2,img:HV41_IMG.neutral,a:"«شكراً على المساعدة.»",h:"رفض صحيح بلا شرح",x:"الرفض صحيح. لكنه لا يعرف الآن أن البخاخ يحل مشكلته أصلاً. وربما يبحث الليلة في خزانة الأدوية."},
   {t:"«ملعقة من شراب غثيان السفر تُنعسها. ليلة واحدة لا تضر.»",p:0,tr:-30,img:HV41_IMG.happy,a:"«ممتاز. إنه موجود عندنا في البيت.»",h:"التنويم ليس علاجاً",x:"سبّبت هذه الأدوية نوبات تشنج عند أطفال صغار. وبعض الأطفال يزداد نشاطهم بدل أن يناموا. لا تُعطى أبداً لتهدئة طفل، ولا لليلة واحدة.",gefahr:true,schaden:"لا تنام Ida، بل تتهيّج. وبعد منتصف الليل بقليل تصيبها نوبة تشنج. فيتصل بالإسعاف."},
   {t:"«جرّب شاي الناردين (Baldrian) قبل النوم. إنه نباتي تماماً.»",p:5,tr:-4,img:HV41_IMG.neutral,a:"«لا تشرب إلا عصير التفاح.»",h:"كلمة «نباتي» ليست جواباً",x:"Ida ليست قلقة، بل لا تستطيع أن تتنفس. والناردين غير مخصص لعمر ثلاثة أعوام."}]}},

 {mech:"sequence",data:{kicker:"المشهد 6 · حيلة لم يكن يعرفها",
  title:"أشرح له كيف يفعلها بلا معركة. رتّب الخطوات ترتيباً صحيحاً.",
  visual:{seq:[{img:HV41_IMG.flasche, ms:1800},{img:HV41_IMG.teddy, ms:1800}]},
  hint:"",
  okH:"هكذا يكون المساء هادئاً",
  badH:"هكذا تنتهي بالدموع، راجع الترتيب",
  steps:[
   "أولاً «ترشّ» Ida بنفسها أنف دبدوبها",
   "ثم تجلس مستقيمة في حضن أبيها",
   "ينظف لها أنفها بلطف",
   "يعطيها بخة واحدة في كل فتحة أنف",
   "يمسح رأس البخاخ ويغلق العبوة",
   "يتوقف عنه بعد سبعة أيام على الأكثر"],
  expl:"من ضغط البخاخ بنفسه يخاف منه أقل. وحين تجلس لا يسيل شيء إلى حلقها، والبخاخ يصل فعلاً إلى أنف نظيف. يُكتب اسم Ida على عبوتها، وMarie تأخذ عبوة خاصة بها. ويأخذها إلى طبيب الأطفال إذا تجاوزت الحمّى 39 درجة أو استمرت أكثر من ثلاثة أيام، أو آلمتها أذنها، أو بدت خاملة."}},

 {mech:"comic",data:{kicker:"المشهد 7 · الجمعة، بعد ثلاثة أيام",
  title:"النوم أخيراً",
  cta:"انتهى ←",
  bubbles:[
   {"who": "أنا", "txt": "ليلاً في غرفة الأطفال. تنام Ida بعمق ودبدوبها بين ذراعيها. وبجانب سريرها أبوها على السجادة، ينام أعمق منها."},
   {"who": "أنا", "txt": "اليوم في الصيدلية. يدخل السيد Asmussen مرتاحاً، وكنزته على وجهها الصحيح."},
   {"who": "الزبون", "txt": "ست ساعات متواصلة! كنت قد نسيت هذا الشعور."},
   {"who": "الزبون", "txt": "سؤال أخير، من Ida: هل يتوقف الدبدوب أيضاً بعد سبعة أيام؟"},
   {"who": "أنا", "txt": "الشيء نفسه لأنف أصغر موجود فعلاً. يكفي أن تسأل عنه."}],
  visual:{seq:[{img:HV41_IMG.h, ms:4778},{img:HV41_IMG.i, ms:5282},{img:HV41_IMG.gteddy, ms:2544},{img:HV41_IMG.kal, ms:1800}]}}}
  ]
};
