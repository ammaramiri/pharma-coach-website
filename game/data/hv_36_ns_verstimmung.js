/* Rechtsstand und Gueltigkeit (U-207): fachlich geprueft am 24.12.2026 laut FALL_HV_36, Fachlicher Kern. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_36_ns_verstimmung"]={rechtsstand:"2026-12-24",gueltigBis:"2027-12-31"};
/* Quellen (aus FALL_HV_36, Fachlicher Kern):
   - Pharmazeutische Zeitung, Steckbrief Johanniskraut (2026)
   - Pharmazeutische Zeitung, Arzneistoffprofil Apixaban; ELIQUIS-Leitfaden für Ärzte
   - Ars Medici 3-4/2021
   - Fachinformation Johanniskraut Madaus/Cooper 425 mg, Abschnitt 4.3 (Stand 08/2026)
   - Fachinformation Eliquis
   - Patientenblatt zur Nationalen VersorgungsLeitlinie Unipolare Depression (06/2023)
   - betanet.de
   - Barmer; Stiftung Deutsche Depressionshilfe
*/
/* =====================================================================
   HV-TISCH · CUS036 · ns_verstimmung · Der Hausmeister
   Gedrückte Stimmung seit Wochen, Wunsch nach Johanniskraut unter
   Apixaban: nicht verkaufen, ins Gespräch kommen, Arzttermin vermitteln.
   Inhalt: 02_Fallsammlungen/FALL_HV_36_verstimmung_v1.md, von Ammar
   abgenommen (24.12.2026). Wortgetreu übernommen, nur Felder umgesetzt.
   Punkte: ask3 40 · gespraech 45 · mcq 50 · gespraech 35 · truefalse 30 = 200.
   mcq: 1 von höchstens 3. Gefahr: S3 C, S4 C, S5 C.
   Keine Diagnose durch den Apotheker. Keine neue Mechanik.
   Personen und Orte konstruiert. Keine Markennamen.
   Situation (Text unter dem Bild) steht im Feld hint. Comics: Bildfolge
   im Takt der Sprechblasen. P06 erst am Ende.
===================================================================== */

var HV36_IMG = {
  a:"assets/PCG_SCN_CUS036_A_ENTRANCE_v001.webp",
  b:"assets/PCG_SCN_CUS036_B_COUNTER_v001.webp",
  c:"assets/PCG_SCN_CUS036_C_TRESEN_LEISE_v001.webp",
  d:"assets/PCG_SCN_CUS036_D_BERATUNG_v001.webp",
  e:"assets/PCG_SCN_CUS036_E_AUFSTEHEN_v001.webp",
  f:"assets/PCG_SCN_CUS036_F_TELEFON_v001.webp",
  g:"assets/PCG_SCN_CUS036_G_ELBE_v001.webp",
  h:"assets/PCG_SCN_CUS036_H_ZURUECK_v001.webp",
  i:"assets/PCG_SCN_CUS036_I_FISCH_v001.webp",
  schl:"assets/PCG_DET_CUS036_01_SCHLUESSEL_v001.webp",
  ruten:"assets/PCG_DET_CUS036_02_RUTEN_v001.webp",
  apix:"assets/PCG_DET_CUS036_03_APIXABAN_v001.webp",
  termin:"assets/PCG_DET_CUS036_04_TERMIN_v001.webp",
  neutral:"assets/PCG_CU_CUS036_P04_CU-NEUTRAL_v001.webp",
  talk:"assets/PCG_CU_CUS036_P05_CU-TALK_v001.webp",
  upset:"assets/PCG_CU_CUS036_P07_CU-SAD_v001.webp"
};

TOPICS.ns_verstimmung = {
  persona:"hausm", cus:"CUS036",
  de:"Meine Frau hat mich geschickt.", en:"My wife sent me.", ar:"زوجتي أرسلتني.",
  tag:"HV",
  banner:"assets/PCG_CARD_CUS036_v001.webp",
  sub:{de:"HV-Tisch · Depressive Verstimmungen", en:"Counter · Low mood", ar:"الكاونتر · مزاج مكتئب"},
  badges:[],

/* ============================== DEUTSCH ============================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Montag, 9:50",
  title:"Seine Frau hat ihn geschickt",
  cta:"Weiter →",
  bubbles:[
   {"who": "Ich", "txt": "Eine Apotheke in Dresden. Ein breiter Mann im blauen Arbeitskittel wartet, bis niemand mehr in der Nähe ist."},
   {"who": "Kunde", "txt": "Johanniskraut, das stärkste, das Sie haben. Meine Frau hat mich geschickt."},
   {"who": "Kunde", "txt": "Bitte schnell. Um zehn klingelt es zur Pause, da muss ich den Hof aufschließen."}],
  visual:{seq:[{img:HV36_IMG.a, ms:4812},{img:HV36_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Szene 2 · Möchte Johanniskraut · schaut auf den Boden",
  title:"Herr Lohmann redet nicht gern. Wähle die drei Fragen, die jetzt entscheiden.",
  scene:HV36_IMG.b,
  hint:"Fragen übrig: {n}.",
  pick:3,
  goodVal:10,
  okH:"Die richtigen Fragen gestellt",
  badH:"Wichtige Fragen fehlen",
  questions:[
   {"q": "Ist das Mittel für Sie oder für Ihre Frau?", "a": "„Für mich. Sie sagt, ich bin nicht mehr der Alte.“", "val": 15},
   {"q": "Welche Arzneimittel nehmen Sie jeden Tag?", "a": "„Was fürs Blut, morgens und abends. Wegen dem Herzen.“", "val": 15},
   {"q": "Seit wann geht es Ihnen nicht mehr gut?", "a": "„Fünf, sechs Wochen. Seit dem Herbst.“", "val": 10},
   {"q": "Hat Ihre Frau eine bestimmte Marke genannt?", "a": "„Nur das Kraut. Die Nachbarin schwört darauf.“", "val": 0},
   {"q": "Möchten Sie lieber Tabletten oder einen Tee?", "a": "„Egal. Hauptsache, sie gibt Ruhe.“", "val": 0},
   {"q": "Haben Sie Johanniskraut früher schon genommen?", "a": "„Nein. So etwas habe ich nie gebraucht.“", "val": 0}],
  expl:"„Meine Frau hat mich geschickt“ heißt oft: Mir selbst fällt es schwer, darüber zu reden. Deshalb zuerst klären, für wen es ist, seit wann, und was er sonst nimmt. Marke und Darreichungsform sind erst wichtig, wenn feststeht, dass er das Mittel überhaupt nehmen darf."}},

 {mech:"gespraech",data:{kicker:"Szene 3 · Herr Lohmann, 57 · will es kurz machen",
  merk:{"k": "Was ich weiß", "z": [["Wunsch", "Johanniskraut"], ["Für wen", "für ihn selbst"], ["Seit wann", "fünf bis sechs Wochen", 1]]},
  title:"Wie komme ich mit ihm ins Gespräch?",
  hint:"Er winkt ab. „Ist nur das Wetter. Packen Sie es einfach ein.“ Dabei dreht er seinen Schlüsselbund in der Hand, immer wieder.",
  scene:HV36_IMG.schl,
  wer:"Kunde",
  options:[
   {t:"„Kommen Sie kurz mit nach hinten. Was hat Ihnen früher nach der Arbeit Freude gemacht?“",p:45,tr:8,ok:true,img:HV36_IMG.talk,a:"Er überlegt lange. „Das Angeln. Die Ruten stehen seit September im Keller.“",h:"Eine Frage, die er beantworten kann",x:"Nach Gefühlen gefragt, hätte er abgewinkt. Über das Angeln kann er reden. Und seine Antwort sagt viel: Wer aufhört zu tun, was ihm Freude macht, leidet oft an mehr als am Wetter. Im Beratungsraum hört niemand zu."},
   {t:"„Geht es Ihnen denn nicht gut? Das können Sie mir ruhig gleich hier am Tresen erzählen.“",p:15,tr:-2,img:HV36_IMG.neutral,a:"Er schaut zur Tür, wo gerade jemand hereinkommt. „Passt schon.“",h:"Gut gefragt, am falschen Ort",x:"Das Interesse ist echt. Aber auf eine Ja-Nein-Frage sagt er Nein, und vor anderen Kunden erzählt er erst recht nichts."},
   {t:"„Alles klar, das ist ja Ihre Sache. Ich packe Ihnen gleich die stärkste Packung ein.“",p:0,tr:-30,img:HV36_IMG.neutral,a:"„Danke. Endlich einer, der nicht nachbohrt.“",h:"Rücksicht verwechselt mit Wegsehen",x:"Er wirkt erleichtert, aber du hast gerade zwei Dinge übersehen: ein Arzneimittel, das nicht dazu passt, und einen Mann, dem es seit Wochen schlecht geht.",gefahr:true,schaden:"Er nimmt es noch heute Abend, zusammen mit seinem Mittel fürs Blut. Niemand hat ihn danach gefragt."},
   {t:"„Haben Sie vielleicht eine Depression? Das müssten Sie mir jetzt schon ehrlich sagen.“",p:5,tr:-4,img:HV36_IMG.upset,a:"„Was? Ich bin doch nicht krank im Kopf!“",h:"Das Wort kam zu früh",x:"Eine Diagnose steht dir nicht zu, und als Vorwurf gestellt macht die Frage ihn zu. Beschreibe, was du hörst, statt ihm einen Namen dafür zu geben."}]}},

 {mech:"mcq",data:{kicker:"Szene 4 · Beratungsraum · er legt eine Tablettenpackung auf den Tisch",
  merk:{"k": "Was ich weiß", "z": [["Dauermedikation", "Apixaban 5 mg, 1-0-1", 1], ["Grund", "Vorhofflimmern, Schutz vor Schlaganfall"], ["Wunsch", "Johanniskraut"]]},
  title:"Was mache ich mit seinem Wunsch?",
  hint:"„Das nehme ich seit zwei Jahren“, sagt Herr Lohmann. „Aber das Kraut ist ja pflanzlich, das macht nichts.“",
  visual:{seq:[{img:HV36_IMG.c, ms:1800},{img:HV36_IMG.d, ms:1800},{img:HV36_IMG.apix, ms:1800}]},
  wer:"Kunde",
  seconds:60,
  timeoutH:"Zeit abgelaufen",
  timeoutX:"Johanniskraut kann Apixaban schwächen. Ich verkaufe es nicht.",
  options:[
   {t:"Johanniskraut nicht verkaufen, weil es seinen Schutz vor einem Schlaganfall schwächt",p:50,tr:8,ok:true,echo:"Ein Kraut soll das können? Das hat die Nachbarin nicht gesagt.",h:"Pflanzlich, aber stark",x:"Johanniskraut kurbelt den Abbau und den Abtransport von Apixaban an. Im Blut bleibt dann weniger davon, und genau dieser Rest schützt ihn. Er merkt davon nichts."},
   {t:"Statt Johanniskraut einen Baldrian verkaufen, damit er wenigstens wieder schlafen kann",p:15,tr:-2,echo:"Baldrian, na gut. Dann habe ich etwas vorzuzeigen.",h:"Wechselwirkung vermieden, Mann übersehen",x:"Das Problem mit Apixaban ist gelöst. Aber er geht mit einem Mittel nach Hause, das nicht zu dem passt, was er erzählt hat, und alle glauben, es sei etwas geschehen."},
   {t:"Johanniskraut verkaufen, es aber morgens und das Apixaban erst abends nehmen lassen",p:0,tr:-30,echo:"Mit Abstand, klar. Das kriege ich hin.",h:"Abstand hilft hier nicht",x:"Johanniskraut verändert über Tage die Enzyme und Transporter im Körper, rund um die Uhr. Da nützt kein Abstand. Außerdem lässt dein Rat eine der beiden täglichen Apixaban-Tabletten weg.",gefahr:true,schaden:"Nach zwei Wochen wirkt sein Apixaban schwächer, und er weiß es nicht. Sein Risiko für einen Schlaganfall steigt."},
   {t:"Johanniskraut erst verkaufen, wenn sein Arzt ihm einen anderen Blutverdünner gibt",p:5,tr:-4,echo:"Dann soll er mir was anderes aufschreiben. Mache ich.",h:"Das falsche Mittel ausgetauscht",x:"Auch andere Gerinnungshemmer vertragen sich nicht mit Johanniskraut, bei Phenprocoumon ist die Kombination sogar verboten. Ein gut eingestelltes Herzmittel tauscht man nicht wegen eines Krauts."}]}},

 {mech:"gespraech",data:{kicker:"Szene 5 · Er steht auf und greift nach dem Schlüsselbund",
  merk:{"k": "Was ich weiß", "z": [["Dauer", "fünf bis sechs Wochen", 1], ["Schlaf", "wacht um vier Uhr auf"], ["Freude", "angelt nicht mehr", 1], ["Johanniskraut", "nicht verkauft"]]},
  title:"Wie lasse ich ihn nicht einfach gehen?",
  hint:"„Dann eben nichts“, sagt er. „War sowieso eine dumme Idee. Um vier wach liegen kann ich auch ohne Kraut.“",
  visual:{seq:[{img:HV36_IMG.ruten, ms:1800},{img:HV36_IMG.e, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Das klingt nach mehr als nur Wetter. Darf ich gleich in Ihrer Praxis anrufen?“",p:35,tr:8,ok:true,img:HV36_IMG.talk,a:"Er setzt sich wieder. „Wenn Sie das machen … ich hätte es nicht getan.“",h:"Den schwersten Schritt abgenommen",x:"Seit Wochen gedrückt, kein Schlaf, keine Freude: Das gehört zum Arzt. Er wird aber nicht selbst anrufen. Mit einem Termin in der Hand geht er hin."},
   {t:"„Gehen Sie damit bitte zum Arzt. Der kann Ihnen etwas geben, das besser passt.“",p:15,tr:-2,img:HV36_IMG.neutral,a:"„Mache ich. Irgendwann.“",h:"Richtiger Rat ohne Brücke",x:"Inhaltlich stimmt jedes Wort. Aber wer kaum noch Antrieb hat, verschiebt genau solche Anrufe. „Irgendwann“ heißt bei ihm: nie."},
   {t:"„Kopf hoch, Herr Lohmann. Im Frühling sieht die Welt schon wieder anders aus.“",p:0,tr:-30,img:HV36_IMG.upset,a:"„Ja. Wird schon.“ Er lächelt nicht.",h:"Getröstet und allein gelassen",x:"Er hat dir gerade etwas erzählt, was er sonst keinem sagt. Dein Satz beendet das Gespräch. Danach fragt so schnell niemand mehr.",gefahr:true,schaden:"Er spricht mit niemandem mehr darüber. Im Frühling ist er krankgeschrieben, und die Angelruten stehen immer noch im Keller."},
   {t:"„Ich gebe Ihnen ein Heft über Depressionen mit. Lesen Sie es zu Hause in Ruhe.“",p:10,tr:-4,img:HV36_IMG.neutral,a:"Er schiebt das Heft in den Kittel, mit der Rückseite nach vorn.",h:"Papier statt Hilfe",x:"Das Heft ist nicht falsch, aber er wird es nicht öffnen. Und das Wort auf dem Umschlag beschämt ihn, bevor ein Arzt mit ihm gesprochen hat."}]}},

 {mech:"truefalse",data:{kicker:"Szene 6 · Der Termin steht: morgen, 8 Uhr",
  title:"Ich schreibe ihm das Wichtigste auf. Was stimmt, was nicht?",
  visual:{seq:[{img:HV36_IMG.f, ms:1800},{img:HV36_IMG.termin, ms:1800}]},
  trueLabel:"Stimmt",
  falseLabel:"Stimmt nicht",
  okH:"Das kann er mitnehmen",
  badH:"Da fehlt noch etwas",
  items:[
   {"t": "Johanniskraut kann die Wirkung vieler Arzneimittel abschwächen", "ok": true, "why": "Zum Beispiel bei Gerinnungshemmern, Herzmitteln und der Pille."},
   {"t": "Was pflanzlich ist, passt zu allen anderen Arzneimitteln", "ok": false, "why": "Johanniskraut ist das beste Gegenbeispiel."},
   {"t": "Sein Apixaban nimmt er heute Abend wie gewohnt ein", "ok": true, "why": "Er hat noch kein Johanniskraut genommen, also ändert sich nichts. Weglassen wäre gefährlich."},
   {"t": "Wer sich zusammenreißt, kommt aus so einem Tief allein heraus", "ok": false, "why": "Mit Willensstärke hat das nichts zu tun. Hilfe anzunehmen ist der Anfang."},
   {"t": "Hält so ein Tief länger als zwei Wochen an, gehört es zum Arzt", "ok": true, "why": "Dann ist es mehr als eine schlechte Phase, und es lässt sich behandeln."},
   {"t": "Wird es vor dem Termin schlimmer, wartet er trotzdem bis morgen", "ok": false, "why": "Dann ruft er sofort in der Praxis an, nachts und am Wochenende die 116 117."}],
  expl:"Der Zettel ist auch für seine Frau. Sie hat als Erste gemerkt, dass etwas nicht stimmt."}},

 {mech:"comic",data:{kicker:"Szene 7 · Im Frühling",
  title:"Die Ruten sind wieder draußen",
  cta:"Fertig →",
  bubbles:[
   {"who": "Ich", "txt": "Früher Morgen an der Elbe. Herr Lohmann sitzt auf einem Klappstuhl, die Angel in der Hand, neben sich eine Thermoskanne."},
   {"who": "Ich", "txt": "Später in der Apotheke, ohne Kittel. Herr Lohmann: „Meine Frau hat mich wieder geschickt.“"},
   {"who": "Kunde", "txt": "Diesmal nur, um Danke zu sagen. Der Arzt hat etwas gefunden, das zu meinem Apixaban passt."},
   {"who": "Ich", "txt": "Er stellt ein Glas selbst geräucherten Fisch auf den Tresen und grinst."},
   {"who": "Ich", "txt": "Er wollte ein Kraut. Geholfen haben eine Frage und ein Telefonanruf."}],
  visual:{seq:[{img:HV36_IMG.g, ms:5220},{img:HV36_IMG.h, ms:7560},{img:HV36_IMG.i, ms:1800}]}}}
  ],

/* ============================== ENGLISH ============================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · Monday, 9:50 am",
  title:"His wife sent him",
  cta:"Next →",
  bubbles:[
   {"who": "Me", "txt": "A pharmacy in Dresden. A broad man in a blue work coat waits until nobody else is near."},
   {"who": "Customer", "txt": "St John's wort, the strongest you have. My wife sent me."},
   {"who": "Customer", "txt": "Quickly, please. The bell goes at ten, and I have to unlock the schoolyard."}],
  visual:{seq:[{img:HV36_IMG.a, ms:4098},{img:HV36_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Scene 2 · Wants St John's wort · looks at the floor",
  title:"Mr Lohmann doesn't like talking. Choose the three questions that decide things now.",
  scene:HV36_IMG.b,
  hint:"Questions left: {n}.",
  pick:3,
  goodVal:10,
  okH:"The right questions",
  badH:"Important questions missing",
  questions:[
   {"q": "Is this for yourself or for your wife?", "a": "\"For me. She says I'm not my old self.\"", "val": 15},
   {"q": "Which medicines do you take every day?", "a": "\"Something for my blood, twice a day. For the heart.\"", "val": 15},
   {"q": "Since when have you not been feeling well?", "a": "\"Five, six weeks. Since autumn.\"", "val": 10},
   {"q": "Did your wife mention any special brand?", "a": "\"Just the herb. Our neighbour swears by it.\"", "val": 0},
   {"q": "Would you prefer tablets or rather a tea?", "a": "\"I don't care. As long as she stops worrying.\"", "val": 0},
   {"q": "Have you taken St John's wort before?", "a": "\"No. I've never needed that sort of thing.\"", "val": 0}],
  expl:"\"My wife sent me\" often means: I find it hard to talk about this myself. So first find out who it is for, since when, and what else he takes. Brand and form only matter once it is clear that he may take it at all."}},

 {mech:"gespraech",data:{kicker:"Scene 3 · Mr Lohmann, 57 · wants to keep it short",
  merk:{"k": "What I know", "z": [["Request", "St John's wort"], ["For whom", "himself"], ["Since when", "five to six weeks", 1]]},
  title:"How do I get him talking?",
  hint:"He waves it off. \"It's just the weather. Simply pack it up for me.\" All the while he turns his bunch of keys in his hand, over and over.",
  scene:HV36_IMG.schl,
  wer:"Customer",
  options:[
   {t:"\"Come to the back with me for a moment. What did you use to enjoy doing after work?\"",p:45,tr:8,ok:true,img:HV36_IMG.talk,a:"He thinks for a long time. \"Fishing. The rods have been in the cellar since September.\"",h:"A question he can answer",x:"Asked about feelings, he would have waved you off. He can talk about fishing. And his answer says a lot: someone who stops doing what he enjoys often suffers from more than the weather. In the consultation room nobody is listening."},
   {t:"\"Aren't you feeling well, then? You're welcome to tell me about it here at the counter.\"",p:15,tr:-2,img:HV36_IMG.neutral,a:"He looks at the door, where someone is just coming in. \"I'm fine.\"",h:"Good question, wrong place",x:"The interest is genuine. But to a yes-or-no question he says no, and in front of other customers he certainly won't tell you anything."},
   {t:"\"All right, that's your own business. I'll pack up the strongest one we have for you.\"",p:0,tr:-30,img:HV36_IMG.neutral,a:"\"Thanks. Finally someone who doesn't pry.\"",h:"Mistook looking away for respect",x:"He seems relieved, but you have just missed two things: a medicine that does not go with it, and a man who has been unwell for weeks.",gefahr:true,schaden:"He takes it this very evening, together with his medicine for the blood. Nobody asked him about it."},
   {t:"\"Could it be that you're depressed? You really would have to be honest with me now.\"",p:5,tr:-4,img:HV36_IMG.upset,a:"\"What? I'm not sick in the head!\"",h:"The word came too early",x:"A diagnosis is not yours to make, and put as a reproach the question shuts him down. Describe what you hear instead of giving it a name."}]}},

 {mech:"mcq",data:{kicker:"Scene 4 · Consultation room · he puts a pack of tablets on the table",
  merk:{"k": "What I know", "z": [["Regular medicine", "apixaban 5 mg, 1-0-1", 1], ["Reason", "atrial fibrillation, stroke protection"], ["Request", "St John's wort"]]},
  title:"What do I do about his request?",
  hint:"\"I've been taking this for two years,\" says Mr Lohmann. \"But the herb is natural, so that's no problem.\"",
  visual:{seq:[{img:HV36_IMG.c, ms:1800},{img:HV36_IMG.d, ms:1800},{img:HV36_IMG.apix, ms:1800}]},
  wer:"Customer",
  seconds:60,
  timeoutH:"Time's up",
  timeoutX:"St John's wort can weaken apixaban. I do not sell it.",
  options:[
   {t:"Don't sell him St John's wort, because it weakens his protection from a stroke",p:50,tr:8,ok:true,echo:"A herb can do that? Our neighbour didn't mention it.",h:"Natural, but powerful",x:"St John's wort speeds up the breakdown and removal of apixaban. Less of it stays in his blood, and that is exactly what protects him. He would not notice a thing."},
   {t:"Sell him valerian instead of St John's wort, so that he can at least sleep again",p:15,tr:-2,echo:"Valerian, fine. Then I'll have something to show at home.",h:"Avoided the interaction, missed the man",x:"The problem with apixaban is solved. But he goes home with something that does not fit what he told you, and everyone believes that something has been done."},
   {t:"Sell him St John's wort, to be taken mornings, with the apixaban only evenings",p:0,tr:-30,echo:"Spaced out, sure. I can manage that.",h:"Spacing doesn't help here",x:"Over days, St John's wort changes enzymes and transporters in the body, around the clock. No gap between doses helps. Your advice also drops one of his two daily apixaban tablets.",gefahr:true,schaden:"After two weeks his apixaban works less well, and he doesn't know it. His risk of a stroke goes up."},
   {t:"Sell him St John's wort only once his doctor switches him to another blood thinner",p:5,tr:-4,echo:"Then he can prescribe me something else. I'll ask him.",h:"Swapped the wrong one",x:"Other anticoagulants do not go with St John's wort either; with phenprocoumon the combination is even contraindicated. You don't replace a well-chosen heart medicine for the sake of a herb."}]}},

 {mech:"gespraech",data:{kicker:"Scene 5 · He gets up and reaches for his keys",
  merk:{"k": "What I know", "z": [["Duration", "five to six weeks", 1], ["Sleep", "wakes up at four"], ["Joy", "no longer goes fishing", 1], ["St John's wort", "not sold"]]},
  title:"How do I keep him from just walking out?",
  hint:"\"Nothing, then,\" he says. \"It was a stupid idea anyway. I can lie awake at four without any herbs.\"",
  visual:{seq:[{img:HV36_IMG.ruten, ms:1800},{img:HV36_IMG.e, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"That sounds like more than the weather. May I call your doctor's practice now?\"",p:35,tr:8,ok:true,img:HV36_IMG.talk,a:"He sits down again. \"If you'd do that … I wouldn't have.\"",h:"Took the hardest step off him",x:"Weeks of low mood, no sleep, no joy: that belongs with a doctor. But he will not call by himself. With an appointment in his hand he will go."},
   {t:"\"Please go and see a doctor about it. He can give you something more suitable.\"",p:15,tr:-2,img:HV36_IMG.neutral,a:"\"I will. Sometime.\"",h:"Right advice without a bridge",x:"Every word is correct. But someone with hardly any drive left puts off exactly this kind of call. \"Sometime\" means never."},
   {t:"\"Chin up, Mr Lohmann. By spring the world will be looking quite different again.\"",p:0,tr:-30,img:HV36_IMG.upset,a:"\"Yes. It'll be all right.\" He doesn't smile.",h:"Comforted and left alone",x:"He has just told you something he tells nobody else. Your sentence ends the conversation. It will be a long time before anyone asks again.",gefahr:true,schaden:"He doesn't talk to anyone about it any more. In spring he is on sick leave, and the fishing rods are still in the cellar."},
   {t:"\"I'll give you a booklet about depression. Just read it at home in your own time.\"",p:10,tr:-4,img:HV36_IMG.neutral,a:"He pushes the booklet into his coat, back cover facing out.",h:"Paper instead of help",x:"The booklet is not wrong, but he will not open it. And the word on the cover shames him before a doctor has even talked to him."}]}},

 {mech:"truefalse",data:{kicker:"Scene 6 · The appointment is set: tomorrow, 8 am",
  title:"I write down the essentials for him. What is true, what is not?",
  visual:{seq:[{img:HV36_IMG.f, ms:1800},{img:HV36_IMG.termin, ms:1800}]},
  trueLabel:"True",
  falseLabel:"Not true",
  okH:"He can take that with him",
  badH:"Something is still missing",
  items:[
   {"t": "St John's wort can weaken the effect of many medicines", "ok": true, "why": "For example anticoagulants, heart medicines and the contraceptive pill."},
   {"t": "Anything natural goes with all other medicines", "ok": false, "why": "St John's wort is the best counterexample."},
   {"t": "He takes his apixaban this evening as usual", "ok": true, "why": "He has not taken any St John's wort yet, so nothing changes. Leaving it out would be dangerous."},
   {"t": "If you pull yourself together, you get out of such a low alone", "ok": false, "why": "It has nothing to do with willpower. Accepting help is the beginning."},
   {"t": "If such a low lasts longer than two weeks, a doctor should see it", "ok": true, "why": "Then it is more than a bad patch, and it can be treated."},
   {"t": "If it gets worse before the appointment, he still waits until tomorrow", "ok": false, "why": "Then he calls the practice immediately, or the on-call service 116 117 at night and at weekends."}],
  expl:"The note is for his wife too. She was the first to notice that something was wrong."}},

 {mech:"comic",data:{kicker:"Scene 7 · In spring",
  title:"The rods are out again",
  cta:"Done →",
  bubbles:[
   {"who": "Me", "txt": "Early morning by the river Elbe. Mr Lohmann sits on a folding chair, rod in hand, a thermos flask beside him."},
   {"who": "Me", "txt": "Later in the pharmacy, without his work coat. Mr Lohmann: \"My wife sent me again.\""},
   {"who": "Customer", "txt": "This time just to say thank you. The doctor found something that goes with my apixaban."},
   {"who": "Me", "txt": "He puts a jar of home-smoked fish on the counter and grins."},
   {"who": "Me", "txt": "He wanted a herb. What helped were one question and one phone call."}],
  visual:{seq:[{img:HV36_IMG.g, ms:4846},{img:HV36_IMG.h, ms:7186},{img:HV36_IMG.i, ms:1800}]}}}
  ],

/* ============================== العربية ============================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · الاثنين، الساعة 9:50",
  title:"زوجته أرسلته",
  cta:"التالي ←",
  bubbles:[
   {"who": "أنا", "txt": "صيدلية في Dresden. رجل عريض الكتفين بمعطف عمل أزرق ينتظر حتى لا يبقى أحد بقربه."},
   {"who": "الزبون", "txt": "أريد نبتة سانت جون (Johanniskraut)، أقوى نوع عندك. زوجتي أرسلتني لأشتريها."},
   {"who": "الزبون", "txt": "بسرعة من فضلك. يرنّ جرس الفرصة في العاشرة، ويجب أن أفتح ساحة المدرسة."}],
  visual:{seq:[{img:HV36_IMG.a, ms:3826},{img:HV36_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"المشهد 2 · يريد نبتة سانت جون (Johanniskraut) · ينظر إلى الأرض",
  title:"السيد Lohmann لا يحب الكلام. اختر الأسئلة الثلاثة التي تحسم الأمر الآن.",
  scene:HV36_IMG.b,
  hint:"الأسئلة المتبقية: {n}.",
  pick:3,
  goodVal:10,
  okH:"الأسئلة الصحيحة",
  badH:"تنقص أسئلة مهمة",
  questions:[
   {"q": "هل هذا الدواء لك أنت أم لزوجتك؟", "a": "«لي أنا. تقول إنني لم أعد كما كنت.»", "val": 15},
   {"q": "ما الأدوية التي تأخذها يومياً؟", "a": "«شيء للدم صباحاً ومساءً، من أجل القلب.»", "val": 15},
   {"q": "منذ متى لا تشعر أنك بخير؟", "a": "«خمسة أسابيع أو ستة، منذ الخريف.»", "val": 10},
   {"q": "هل ذكرت زوجتك نوعاً محدداً؟", "a": "«النبتة فقط. جارتنا تمدحها كثيراً.»", "val": 0},
   {"q": "هل تفضّل الأقراص أم الشاي؟", "a": "«لا فرق. المهم أن يطمئن بال زوجتي.»", "val": 0},
   {"q": "هل أخذتَ Johanniskraut من قبل؟", "a": "«لا. لم أحتج إلى مثل هذا قط.»", "val": 0}],
  expl:"عبارة «زوجتي أرسلتني» تعني غالباً: يصعب عليّ أن أتكلم عن هذا بنفسي. لذلك اعرف أولاً لمن الدواء، ومنذ متى، وماذا يأخذ غيره. أما النوع والشكل فلا يهمّان قبل أن تعرف هل يجوز له أن يأخذ النبتة أصلاً."}},

 {mech:"gespraech",data:{kicker:"المشهد 3 · السيد Lohmann، ‏57 عاماً · يريد أن ينتهي بسرعة",
  merk:{"k": "ما أعرفه", "z": [["الطلب", "نبتة سانت جون (Johanniskraut)"], ["لمن", "له هو"], ["منذ متى", "خمسة إلى ستة أسابيع", 1]]},
  title:"كيف أجعله يتكلم؟",
  hint:"يلوّح بيده. «هذا من الطقس فقط. ضعها في الكيس وانتهينا.» وهو يقلّب حزمة مفاتيحه في يده مرة بعد مرة.",
  scene:HV36_IMG.schl,
  wer:"الزبون",
  options:[
   {t:"«تعال معي لحظة إلى الداخل. ما الذي كنت تستمتع به بعد العمل؟»",p:45,tr:8,ok:true,img:HV36_IMG.talk,a:"يفكر طويلاً. «صيد السمك. القصبات في القبو منذ أيلول.»",h:"سؤال يستطيع أن يجيب عنه",x:"لو سألته عن مشاعره لتهرّب. أما عن الصيد فيستطيع أن يتكلم. وجوابه يقول الكثير: من يترك ما كان يسعده يعاني غالباً من شيء أكبر من الطقس. وفي غرفة الاستشارة لا يسمعكما أحد."},
   {t:"«ألستَ بخير؟ يمكنك أن تحكي لي كل شيء هنا عند الطاولة، بلا حرج.»",p:15,tr:-2,img:HV36_IMG.neutral,a:"ينظر نحو الباب حيث يدخل شخص آخر. «لا، كل شيء على ما يرام.»",h:"سؤال جيد في المكان الخطأ",x:"اهتمامك صادق. لكن السؤال الذي جوابه نعم أو لا يجيب عنه بـ«لا»، وأمام زبائن آخرين لن يحكي شيئاً."},
   {t:"«حسناً، هذا شأنك الخاص. سأضع لك في الكيس أقوى علبة عندنا الآن.»",p:0,tr:-30,img:HV36_IMG.neutral,a:"«شكراً. أخيراً شخص لا يكثر الأسئلة.»",h:"ظننتَ التجاهل احتراماً",x:"يبدو مرتاحاً، لكنك غفلت عن أمرين: دواء لا يناسبها، ورجل ليس بخير منذ أسابيع.",gefahr:true,schaden:"يأخذها هذا المساء مع دواء الدم، ولم يسأله أحد عنه."},
   {t:"«هل عندك اكتئاب؟ يجب أن تكون صريحاً معي الآن في هذا الموضوع.»",p:5,tr:-4,img:HV36_IMG.upset,a:"«ماذا؟ لست مريضاً في عقلي!»",h:"جاءت الكلمة قبل وقتها",x:"التشخيص ليس من عملك، والسؤال بصيغة اللوم يغلق الباب. صِف ما تسمعه منه بدل أن تعطيه اسماً."}]}},

 {mech:"mcq",data:{kicker:"المشهد 4 · غرفة الاستشارة · يضع علبة أقراص على الطاولة",
  merk:{"k": "ما أعرفه", "z": [["دواء دائم", "أبيكسابان (Apixaban) ‏5 mg، ‏1-0-1", 1], ["السبب", "رجفان أذيني، وقاية من الجلطة الدماغية"], ["الطلب", "نبتة سانت جون (Johanniskraut)"]]},
  title:"ماذا أفعل بطلبه؟",
  hint:"يقول السيد Lohmann: «آخذ هذا منذ سنتين. لكن النبتة طبيعية، فلا ضرر منها.»",
  visual:{seq:[{img:HV36_IMG.c, ms:1800},{img:HV36_IMG.d, ms:1800},{img:HV36_IMG.apix, ms:1800}]},
  wer:"الزبون",
  seconds:60,
  timeoutH:"انتهى الوقت",
  timeoutX:"نبتة سانت جون (Johanniskraut) قد تُضعف الأبيكسابان. لا أبيعها له.",
  options:[
   {t:"لا أبيعه نبتة سانت جون (Johanniskraut)، لأنها تُضعف حمايته من الجلطة",p:50,tr:8,ok:true,echo:"نبتة تفعل هذا؟ جارتنا لم تقل ذلك.",h:"طبيعية لكنها قوية",x:"نبتة سانت جون (Johanniskraut) تسرّع تفكيك الأبيكسابان وإخراجه من الجسم، فيبقى منه في الدم أقل، وهو ما يحميه بالضبط. ولن يشعر بأي شيء من ذلك."},
   {t:"أبيعه الناردين (Baldrian) بدل نبتة سانت جون (Johanniskraut) لينام على الأقل",p:15,tr:-2,echo:"ناردين، لا بأس. يكون معي شيء أريه لزوجتي.",h:"تجنّبتَ التداخل وفاتك الرجل",x:"انحلّت مشكلة الأبيكسابان. لكنه يعود إلى بيته بدواء لا يناسب ما حكاه لك، ويظن الجميع أن الأمر عولج."},
   {t:"أبيعه نبتة سانت جون (Johanniskraut) للصباح، والأبيكسابان للمساء فقط",p:0,tr:-30,echo:"أفصل بينهما، واضح. هذا سهل.",h:"الفصل بينهما لا ينفع",x:"نبتة سانت جون (Johanniskraut) تغيّر خلال أيام إنزيمات الجسم ونواقله طوال اليوم، فلا ينفع الفصل بين الموعدين. ثم إن نصيحتك تحذف إحدى حبتي الأبيكسابان اليوميتين.",gefahr:true,schaden:"بعد أسبوعين يضعف مفعول الأبيكسابان وهو لا يعلم. ويزداد خطر إصابته بجلطة دماغية."},
   {t:"أبيعه نبتة سانت جون (Johanniskraut) حين يصف له طبيبه مميّعاً آخر",p:5,tr:-4,echo:"فليكتب لي شيئاً آخر إذن. سأسأله.",h:"بدّلتَ الدواء الخطأ",x:"مميّعات أخرى أيضاً لا تناسب نبتة سانت جون (Johanniskraut)، بل إن الجمع بينها وبين الفينبروكومون (Phenprocoumon) ممنوع. ولا يُبدَّل دواء قلب مضبوط من أجل نبتة."}]}},

 {mech:"gespraech",data:{kicker:"المشهد 5 · يقف ويمد يده إلى مفاتيحه",
  merk:{"k": "ما أعرفه", "z": [["المدة", "خمسة إلى ستة أسابيع", 1], ["النوم", "يستيقظ في الرابعة"], ["ما يسعده", "ترك صيد السمك", 1], ["نبتة سانت جون (Johanniskraut)", "لم تُبَع"]]},
  title:"كيف لا أتركه يذهب هكذا؟",
  hint:"يقول: «لا أريد شيئاً إذن. كانت فكرة سخيفة أصلاً. أستطيع أن أبقى مستيقظاً من الرابعة بلا أعشاب.»",
  visual:{seq:[{img:HV36_IMG.ruten, ms:1800},{img:HV36_IMG.e, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«هذا أكثر من مجرد طقس. هل تسمح أن أتصل بعيادة طبيبك الآن؟»",p:35,tr:8,ok:true,img:HV36_IMG.talk,a:"يجلس من جديد. «إن فعلتَ ذلك… فأنا ما كنت لأتصل.»",h:"حملتَ عنه أصعب خطوة",x:"أسابيع من الضيق، بلا نوم ولا متعة: هذا يحتاج إلى طبيب. لكنه لن يتصل بنفسه. أما وموعده في يده فسيذهب."},
   {t:"«اذهب إلى الطبيب من فضلك، فقد يعطيك شيئاً يناسبك أكثر من هذا.»",p:15,tr:-2,img:HV36_IMG.neutral,a:"«سأفعل. يوماً ما.»",h:"نصيحة صحيحة بلا جسر",x:"كل كلمة صحيحة. لكن من فقد نشاطه يؤجل مثل هذا الاتصال بالذات. و«يوماً ما» تعني عنده: أبداً."},
   {t:"«ارفع رأسك يا سيد Lohmann. في الربيع ستبدو الدنيا كلها مختلفة.»",p:0,tr:-30,img:HV36_IMG.upset,a:"«نعم، سيمرّ.» ولا يبتسم.",h:"واسيته وتركته وحده",x:"حكى لك قبل قليل ما لا يقوله لأحد. وجملتك أنهت الحديث، ولن يسأله أحد مرة أخرى قريباً.",gefahr:true,schaden:"لا يتكلم مع أحد عن الأمر بعد ذلك. وفي الربيع يكون في إجازة مرضية، وقصبات الصيد ما زالت في القبو."},
   {t:"«سأعطيك كتيّباً عن الاكتئاب. اقرأه في البيت على مهلك مع زوجتك.»",p:10,tr:-4,img:HV36_IMG.neutral,a:"يدسّ الكتيّب في معطفه وغلافه إلى الداخل.",h:"ورق بدل المساعدة",x:"الكتيّب ليس خطأ، لكنه لن يفتحه. والكلمة التي على غلافه تُحرجه قبل أن يتكلم معه طبيب."}]}},

 {mech:"truefalse",data:{kicker:"المشهد 6 · تحدّد الموعد: غداً الساعة 8",
  title:"أكتب له أهم النقاط. ما الصحيح منها وما الخاطئ؟",
  visual:{seq:[{img:HV36_IMG.f, ms:1800},{img:HV36_IMG.termin, ms:1800}]},
  trueLabel:"صحيح",
  falseLabel:"خاطئ",
  okH:"يستطيع أن يأخذها معه",
  badH:"ما زال ينقص شيء",
  items:[
   {"t": "نبتة سانت جون (Johanniskraut) قد تُضعف مفعول أدوية كثيرة", "ok": true, "why": "مثل مميّعات الدم وأدوية القلب وحبوب منع الحمل."},
   {"t": "كل ما هو نباتي يناسب جميع الأدوية الأخرى", "ok": false, "why": "نبتة سانت جون (Johanniskraut) أوضح مثال على العكس."},
   {"t": "يأخذ الأبيكسابان هذا المساء كالمعتاد", "ok": true, "why": "لم يأخذ النبتة بعد، فلا يتغير شيء. وترك الدواء خطر."},
   {"t": "من يتماسك جيداً يخرج من هذا الضيق وحده", "ok": false, "why": "لا علاقة لهذا بقوة الإرادة. قبول المساعدة هو البداية."},
   {"t": "إذا استمر هذا الضيق أكثر من أسبوعين فمكانه عند الطبيب", "ok": true, "why": "عندها يكون أكثر من فترة صعبة، وله علاج."},
   {"t": "إذا ساءت حالته قبل الموعد فعليه أن ينتظر إلى الغد", "ok": false, "why": "يتصل بالعيادة فوراً، وفي الليل وعطلة نهاية الأسبوع بالمناوبة الطبية (116 117)."}],
  expl:"هذه الورقة لزوجته أيضاً، فهي أول من لاحظ أن شيئاً ليس على ما يرام."}},

 {mech:"comic",data:{kicker:"المشهد 7 · في الربيع",
  title:"عادت القصبات إلى النهر",
  cta:"انتهى ←",
  bubbles:[
   {"who": "أنا", "txt": "صباح باكر على نهر Elbe. السيد Lohmann على كرسي قابل للطي، والقصبة في يده، وبجانبه ترمس شاي."},
   {"who": "أنا", "txt": "بعد ذلك في الصيدلية، بلا معطف العمل. السيد Lohmann: «زوجتي أرسلتني من جديد.»"},
   {"who": "الزبون", "txt": "هذه المرة لأقول شكراً فقط. وجد الطبيب لي شيئاً يناسب الأبيكسابان."},
   {"who": "أنا", "txt": "يضع على الطاولة مرطباناً من السمك الذي دخّنه بنفسه، ويبتسم ابتسامة عريضة."},
   {"who": "أنا", "txt": "أراد نبتة، فنفعه سؤال واحد واتصال هاتفي."}],
  visual:{seq:[{img:HV36_IMG.g, ms:4234},{img:HV36_IMG.h, ms:6234},{img:HV36_IMG.i, ms:1800}]}}}
  ]
};
