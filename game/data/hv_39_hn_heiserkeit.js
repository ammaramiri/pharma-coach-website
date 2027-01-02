/* Rechtsstand und Gueltigkeit (U-207): fachlich geprueft am 26.12.2026 laut FALL_HV_39, Fachlicher Kern. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_39_hn_heiserkeit"]={rechtsstand:"2026-12-26",gueltigBis:"2028-12-31"};
/* Quellen (aus FALL_HV_39, Fachlicher Kern):
   - AOK-Magazin
   - Pharmazeutische Zeitung, 12.11.2024
   - APOTHEKE ADHOC; UT Southwestern (Menthol kann austrocknen); Mount Sinai (reizt die Stimmlippen)
   - University of Minnesota, Lions Voice Clinic
   - York University (Stimmpflege); Mount Sinai
   - AOK-Magazin; APOTHEKE ADHOC. Bei Atemnot sofort: Stiftung Warentest
*/
/* =====================================================================
   HV-TISCH · CUS039 · hn_heiserkeit · Der Fischverkäufer
   Heiserkeit beim Marktschreier: nicht flüstern, nicht räuspern, kein
   Menthol, nicht betäuben, befeuchten, Mikrofon statt Schreien.
   Inhalt: 02_Fallsammlungen/FALL_HV_39_heiserkeit_v1.md, von Ammar
   abgenommen (26.12.2026). Wortgetreu übernommen, nur Felder umgesetzt.
   Punkte: ask3 40 · gespraech 45 · mcq 50 · gespraech 35 · sequence 30 = 200.
   mcq: 1 von höchstens 3. Gefahr: S3 C, S4 C, S5 C.
   Der Kunde flüstert oder schreibt bis Schritt 6 (Text). Keine Kundenstimme
   im Spiel (nur Klangeffekte). Keine neue Mechanik.
   Situation (Text unter dem Bild) steht im Feld hint. Comics: Bildfolge
   im Takt der Sprechblasen.
   27.12.2026: Schritt 4 ist jetzt ein Regal (shelf, 6 Packungen) statt mcq
   (Auftrag HV-Tisch, AUFTRAG_Technik_Regale_HV33_bis_HV41).
===================================================================== */

var HV39_IMG = {
  a:"assets/PCG_SCN_CUS039_A_ENTRANCE_v001.webp",
  b:"assets/PCG_SCN_CUS039_B_ZETTEL_v001.webp",
  c:"assets/PCG_SCN_CUS039_C_TASCHEN_v001.webp",
  d:"assets/PCG_SCN_CUS039_D_TRAUM_v001.webp",
  e:"assets/PCG_SCN_CUS039_E_GROSSBUCHSTABEN_v001.webp",
  f:"assets/PCG_SCN_CUS039_F_PLAN_v001.webp",
  g:"assets/PCG_SCN_CUS039_G_FISCHMARKT_v001.webp",
  h:"assets/PCG_SCN_CUS039_H_SCHLANGE_v001.webp",
  i:"assets/PCG_SCN_CUS039_I_MOIN_v001.webp",
  j:"assets/PCG_SCN_CUS039_J_KOLLEGE_v001.webp",
  menthol:"assets/PCG_DET_CUS039_01_MENTHOL_v001.webp",
  vern:"assets/PCG_DET_CUS039_02_VERNEBLER_v001.webp",
  aal:"assets/PCG_DET_CUS039_03_AAL_v001.webp",
  plan:"assets/PCG_DET_CUS039_04_PLAN_v001.webp",
  neutral:"assets/PCG_CU_CUS039_P04_CU-NEUTRAL_v001.webp",
  talk:"assets/PCG_CU_CUS039_P05_CU-NOTE_v001.webp",
  happy:"assets/PCG_CU_CUS039_P06_CU-HAPPY_v001.webp",
  upset:"assets/PCG_CU_CUS039_P07_CU-DESPERATE_v001.webp"
};

TOPICS.hn_heiserkeit = {
  persona:"fisch", cus:"CUS039",
  de:"Stimme weg. HILFE!", en:"Voice gone. HELP!", ar:"ضاع صوتي. النجدة!",
  tag:"HV",
  banner:"assets/PCG_CARD_CUS039_v001.webp",
  sub:{de:"HV-Tisch · Heiserkeit", en:"Counter · Hoarseness", ar:"الكاونتر · بحة الصوت"},
  badges:[],

/* ============================== DEUTSCH ============================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Donnerstag, 18:20",
  title:"Der Mann mit dem Zettel",
  cta:"Weiter →",
  bubbles:[
   {"who": "Ich", "txt": "Eine Apotheke in Hamburg. Ein kräftiger Mann mit rotem Bart und gelber Schürze kommt herein, holt tief Luft, öffnet den Mund. Es kommt nur ein Krächzen."},
   {"who": "Ich", "txt": "Er schreibt etwas auf und schiebt den Zettel über den Tresen: „Stimme weg. Sonntag ist Fischmarkt. HILFE!“"},
   {"who": "Kunde, flüsternd", "txt": "Ich bin der Lauteste am ganzen Hafen. Also … war ich."}],
  visual:{seq:[{img:HV39_IMG.a, ms:6308},{img:HV39_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Szene 2 · Er hat noch viele Zettel",
  title:"Jede Antwort kostet ihn Kraft. Wähle die drei Fragen, die zählen.",
  scene:HV39_IMG.b,
  hint:"Fragen übrig: {n}.",
  pick:3,
  goodVal:10,
  okH:"Die richtigen Fragen gestellt",
  badH:"Wichtige Fragen fehlen",
  questions:[
   {"q": "Seit wann ist Ihre Stimme denn weg?", "a": "„Seit Dienstag. Erst Schnupfen, dann das.“", "val": 20},
   {"q": "Haben Sie Atemnot oder Schluckprobleme?", "a": "„Nein. Es kratzt nur.“", "val": 10},
   {"q": "Was haben Sie bisher dagegen gemacht?", "a": "Er leert wortlos seine Taschen auf den Tresen.", "val": 10},
   {"q": "Welcher Fisch verkauft sich am besten?", "a": "„Aal. Immer Aal.“", "val": 0},
   {"q": "Wann müssen Sie am Sonntag aufstehen?", "a": "„Um drei. Seit dreißig Jahren.“", "val": 0},
   {"q": "Ist denn Ihr Kollege auch so laut?", "a": "„Der? Der flüstert von Natur aus.“", "val": 0}],
  expl:"Zwei Tage nach einem Schnupfen, keine Atemnot, kein Problem beim Schlucken: Hier kannst du selbst helfen. Und was er bisher gemacht hat, ist oft die wichtigste Frage, denn manche Hilfe schadet. Aal, Wecker und Kollege kosten ihn nur Stimme."}},

 {mech:"gespraech",data:{kicker:"Szene 3 · Herr Claasen, 49",
  merk:{"k": "Was ich weiß", "z": [["Auf dem Tresen", "drei Packungen extrastarke Mentholbonbons", 1], ["Verhalten", "flüstert, räuspert sich ständig", 1], ["Sonst", "Nichtraucher, keine Medikamente"]]},
  title:"Was sage ich ihm als Erstes?",
  hint:"Er räuspert sich kräftig und flüstert: „Seit Dienstag flüstere ich nur noch. Um sie zu schonen.“",
  visual:{seq:[{img:HV39_IMG.c, ms:1800},{img:HV39_IMG.menthol, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Bitte nicht flüstern und nicht räuspern. Beides strengt Ihre Stimme zusätzlich an.“",p:45,tr:8,ok:true,img:HV39_IMG.happy,a:"Er will sich räuspern, stoppt mitten drin und schluckt. Daumen hoch.",h:"Die falsche Schonung beendet",x:"Flüstern und Räuspern belasten die Stimmbänder mehr als normales Sprechen. Besser schweigen, und wenn es sein muss, halblaut mit normaler Stimme reden. Statt zu räuspern: schlucken oder einen Schluck trinken."},
   {t:"„Das Flüstern ist gut. Lassen Sie nur die scharfen Bonbons weg, die reizen den Hals.“",p:15,tr:-2,img:HV39_IMG.neutral,a:"Er nickt und flüstert weiter. „Wird gemacht.“",h:"Eine Hälfte stimmt",x:"Bei den Mentholbonbons hast du recht, sie können austrocknen und reizen. Aber das Flüstern ist keine Schonung. Du hast ihm gerade erlaubt, die Stimme weiter zu belasten."},
   {t:"„Rufen Sie abends einmal richtig laut. So bleibt die Stimme bis Sonntag in Übung.“",p:0,tr:-30,img:HV39_IMG.happy,a:"Er strahlt und holt schon tief Luft.",h:"Training für Verletzte",x:"Eine entzündete Stimme braucht Ruhe. Lautes Rufen lässt die Stimmbänder hart aufeinanderschlagen und verlängert die Heiserkeit.",gefahr:true,schaden:"Er brüllt zu Hause zur Probe. Die entzündeten Stimmbänder schwellen weiter an, und am Sonntag kommt kein Ton mehr."},
   {t:"„Das geht von allein wieder weg. Da müssen Sie jetzt leider einfach nur abwarten.“",p:5,tr:-4,img:HV39_IMG.talk,a:"Er schreibt: „Und dafür habe ich einen Parkplatz gesucht?“",h:"Nichts gegeben",x:"Meist vergeht Heiserkeit tatsächlich von selbst. Aber er macht gerade drei Dinge, die sie verlängern, und du hast ihm keines davon gesagt."}]}},

 {mech:"shelf",data:{kicker:"Szene 4 · Ein neuer Zettel",
  merk:{"k": "Was ich weiß", "z": [["Schleimhaut", "trocken und gereizt", 1], ["Zu Hause", "ein Vernebler von den Kindern"], ["Plan für Sonntag", "fünf Stunden rufen", 1]]},
  title:"Was bekommt er?",
  hint:"Auf dem Zettel steht: „Geben Sie mir die Tabletten, die den Hals betäuben. Dann merke ich am Sonntag nichts und kann brüllen.“",
  scene:HV39_IMG.d,
  wer:"Kunde",
  boxes:[
   {"n": "isla moos", "s": "Halspastillen, Isländisch Moos", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "Er schreibt: „Moos? Klingt nach Hafen. Gefällt mir.“", "h": "Feuchtigkeit statt Taubheit", "x": "Isländisch Moos legt einen Film auf die trockene Schleimhaut, und das Lutschen regt den Speichel an. Dazu bekommt er Kochsalzlösung für den Vernebler zu Hause. Heilen muss die Ruhe."},
   {"n": "GeloRevoice Kirsch-Menthol", "s": "Halstabletten, Hyaluronsäure, mit Menthol", "col": "#16B8A6", "p": 25, "tr": 2, "echo": "Er schreibt: „Kirsche! Endlich etwas mit Geschmack.“", "h": "Gute Tablette, falsche Sorte", "x": "Die Hyaluronsäure befeuchtet gut. Aber er hatte gerade drei Packungen Menthol. Es gibt sie auch mentholfrei, mit Holunderblüte. Das wäre genauso richtig gewesen."},
   {"n": "Dolo-Dobendan", "s": "Lutschtabletten, Benzocain, betäubend", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "Er reckt beide Daumen in die Höhe.", "gefahr": true, "schaden": "Er spürt nichts mehr und brüllt fünf Stunden. Danach ist die Stimme weg, und er fällt wochenlang aus.", "h": "Die Alarmanlage abgeschaltet", "x": "Der Schmerz sagt ihm, wann es zu viel ist. Bei Halsschmerzen haben betäubende Tabletten ihren Platz. Um damit auf entzündeten Stimmbändern zu schreien, haben sie keinen."},
   {"n": "Fisherman's Friend", "s": "extra stark, Menthol und Eukalyptus", "col": "#16B8A6", "p": 10, "tr": -4, "echo": "Er zeigt auf die drei leeren Packungen und zuckt mit den Schultern.", "h": "Mehr vom Falschen", "x": "Menthol fühlt sich frisch an, kann die Schleimhaut aber austrocknen und reizen. Drei Packungen haben nicht geholfen, die vierte hilft auch nicht."},
   {"n": "Phytohustil Hustenreizstiller", "s": "Sirup, Eibischwurzel", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "Er schreibt: „Ich huste doch gar nicht.“", "h": "Beruhigt, ist aber für Husten gedacht", "x": "Eibisch beruhigt gereizte Schleimhaut, das stimmt. Der Sirup ist aber für trockenen Reizhusten gedacht, und den hat er nicht. Eine Pastille kann er am Stand den ganzen Tag lutschen."},
   {"n": "ACC akut 600", "s": "Brausetabletten, Acetylcystein", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Er schreibt: „Sprudel? Ich habe keinen Schleim.“", "h": "Löst Schleim, den er nicht hat", "x": "Acetylcystein verflüssigt zähen Schleim bei Husten. Seine Schleimhaut ist trocken und gereizt, da gibt es nichts zu lösen."}]}},

 {mech:"gespraech",data:{kicker:"Szene 5 · Der letzte Zettel ist fast voll",
  merk:{"k": "Was ich weiß", "z": [["Markt", "Sonntag, fünf Stunden"], ["Stimme", "vielleicht besser, sicher nicht belastbar", 1], ["Hilfe am Stand", "ein stiller Kollege"]]},
  title:"Was schlage ich ihm vor?",
  hint:"Er schreibt in Großbuchstaben: „UND SONNTAG? OHNE GEBRÜLL KAUFT KEINER FISCH!“",
  visual:{seq:[{img:HV39_IMG.vern, ms:1800},{img:HV39_IMG.e, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Nehmen Sie ein Mikrofon und große Schilder. Dann muss Ihre Stimme nicht schreien.“",p:35,tr:8,ok:true,img:HV39_IMG.happy,a:"Er starrt mich an. Dann zeichnet er einen Aal mit Sonnenbrille.",h:"Das Problem am Sonntag gelöst",x:"Mit Verstärkung reicht eine normale, ruhige Stimme, und die Schilder reden für ihn. So verdient er sein Geld, ohne die Stimmbänder neu zu verletzen."},
   {t:"„Rufen Sie nur die erste Stunde, und danach übernimmt dann Ihr Kollege das Schreien.“",p:15,tr:-2,img:HV39_IMG.talk,a:"Er schreibt: „Der Kollege? Den hört nicht mal der Fisch.“",h:"Weniger ist noch zu viel",x:"Du hast an die Entlastung gedacht. Aber eine Stunde Schreien reicht, um eine entzündete Stimme wieder zu ruinieren."},
   {t:"„Bis Sonntag ist die Stimme sicher wieder da. Dann rufen Sie ruhig so wie immer.“",p:0,tr:-30,img:HV39_IMG.happy,a:"Er ballt die Faust und flüstert: „AALE!“",h:"Etwas versprochen, das niemand weiß",x:"Ob die Stimme am Sonntag wieder da ist, weiß niemand. Selbst wenn sie besser klingt, ist sie noch nicht belastbar.",gefahr:true,schaden:"Er schreit auf halb geheilten Stimmbändern. Nach zwanzig Minuten ist Schluss, und die Heiserkeit bleibt wochenlang."},
   {t:"„Sagen Sie den Markt ab und bleiben Sie zu Hause, bis alles ganz verheilt ist.“",p:5,tr:-4,img:HV39_IMG.upset,a:"Er zerknüllt den Zettel. „Dann verdiene ich ja nichts!“",h:"Sicher, aber am Leben vorbei",x:"Er muss nicht zu Hause bleiben, er muss nur aufhören zu schreien. Wer ihm nur ein Verbot gibt, sieht ihn am Sonntag brüllen."}]}},

 {mech:"sequence",data:{kicker:"Szene 6 · Diesmal schreibe ich den Zettel",
  title:"Ich schreibe ihm den Plan auf. Bring ihn in die richtige Reihenfolge.",
  visual:{seq:[{img:HV39_IMG.aal, ms:1800},{img:HV39_IMG.f, ms:1800},{img:HV39_IMG.plan, ms:1800}]},
  hint:"",
  okH:"Der Plan steht",
  badH:"Im Plan ist etwas durcheinander",
  steps:[
   "Ab sofort nicht mehr flüstern und nicht mehr räuspern",
   "Heute vor dem Schlafen Kochsalzlösung inhalieren",
   "Am Freitag schweigen, viel trinken, Pastillen lutschen",
   "Am Samstag wenige Sätze halblaut sprechen",
   "Auf dem Markt ins Mikrofon sprechen und nicht rufen",
   "Nach drei Wochen noch heiser? Dann zum HNO-Arzt"],
  expl:"Erst aufhören, was schadet, dann befeuchten und ruhen, dann langsam wieder sprechen. Der letzte Punkt gehört auf jeden Zettel: Heiserkeit über drei Wochen muss ein Arzt ansehen. Bei Atemnot, Schluckbeschwerden oder blutigem Husten wartet er nicht so lange, sondern geht sofort."}},

 {mech:"comic",data:{kicker:"Szene 7 · Sonntag, Fischmarkt",
  title:"Der leiseste Stand am Hafen",
  cta:"Fertig →",
  bubbles:[
   {"who": "Ich", "txt": "Früher Morgen am Hafen. Ringsum brüllen die Verkäufer. An einem Stand ist es still: Herr Claasen hält ein Schild hoch, auf dem ein Aal mit Sonnenbrille zwinkert."},
   {"who": "Ich", "txt": "Vor seinem Stand steht die längste Schlange. Er zeigt auf einen Fisch, dann auf ein Kind, dann verbeugt er sich. Alle lachen."},
   {"who": "Ich", "txt": "Mittwoch in der Apotheke. Herr Claasen, mit ruhiger, klarer Stimme: „Moin.“ Er genießt es. „Ausverkauft. Schon um halb neun.“"},
   {"who": "Kunde", "txt": "Jetzt wollen die Leute jeden Sonntag das Schweigen sehen. Mein Kollege macht das Mikrofon."},
   {"who": "Ich", "txt": "Er hat mit Schweigen mehr verkauft als mit Schreien."}],
  visual:{seq:[{img:HV39_IMG.g, ms:6614},{img:HV39_IMG.h, ms:4890},{img:HV39_IMG.i, ms:4890},{img:HV39_IMG.j, ms:1800}]}}}
  ],

/* ============================== ENGLISH ============================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · Thursday, 6:20 pm",
  title:"The man with the notepad",
  cta:"Next →",
  bubbles:[
   {"who": "Me", "txt": "A pharmacy in Hamburg. A sturdy man with a red beard and a yellow apron comes in, takes a deep breath and opens his mouth. Only a croak comes out."},
   {"who": "Me", "txt": "He writes something down and pushes the note across the counter: \"Voice gone. Fish market on Sunday. HELP!\""},
   {"who": "Customer, whispering", "txt": "I'm the loudest man in the whole harbour. Well … I was."}],
  visual:{seq:[{img:HV39_IMG.a, ms:6104},{img:HV39_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Scene 2 · He has plenty of notes left",
  title:"Every answer costs him effort. Choose the three questions that count.",
  scene:HV39_IMG.b,
  hint:"Questions left: {n}.",
  pick:3,
  goodVal:10,
  okH:"The right questions",
  badH:"Important questions missing",
  questions:[
   {"q": "Since when has your voice been gone?", "a": "\"Since Tuesday. First a cold, then this.\"", "val": 20},
   {"q": "Any trouble breathing or swallowing?", "a": "\"No. It's just scratchy.\"", "val": 10},
   {"q": "What have you done about it so far?", "a": "Without a word he empties his pockets onto the counter.", "val": 10},
   {"q": "Which of your fish sells the best?", "a": "\"Eel. Always eel.\"", "val": 0},
   {"q": "When do you have to get up on Sunday?", "a": "\"At three. For thirty years.\"", "val": 0},
   {"q": "Is your colleague as loud as you are?", "a": "\"Him? He whispers by nature.\"", "val": 0}],
  expl:"Two days after a cold, no trouble breathing, no trouble swallowing: here you can help yourself. And what he has done so far is often the most important question, because some help does harm. Eel, alarm clock and colleague only cost him his voice."}},

 {mech:"gespraech",data:{kicker:"Scene 3 · Mr Claasen, 49",
  merk:{"k": "What I know", "z": [["On the counter", "three packs of extra-strong menthol drops", 1], ["Behaviour", "whispers, keeps clearing his throat", 1], ["Otherwise", "non-smoker, no medicines"]]},
  title:"What do I tell him first?",
  hint:"He clears his throat hard and whispers: \"Since Tuesday I've only been whispering. To spare it.\"",
  visual:{seq:[{img:HV39_IMG.c, ms:1800},{img:HV39_IMG.menthol, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"Please don't whisper and don't clear your throat. Both strain your voice even more.\"",p:45,tr:8,ok:true,img:HV39_IMG.happy,a:"He is about to clear his throat, stops halfway and swallows. Thumbs up.",h:"Ended the wrong kind of rest",x:"Whispering and throat clearing strain the vocal cords more than normal speech. Better to stay silent and, if he must talk, to speak at half volume in a normal voice. Instead of clearing his throat: swallow or take a sip."},
   {t:"\"Whispering is good. Just leave out those strong drops, because they irritate the throat.\"",p:15,tr:-2,img:HV39_IMG.neutral,a:"He nods and goes on whispering. \"Will do.\"",h:"Half of it is right",x:"You are right about the menthol drops; they can dry out and irritate. But whispering is no rest. You have just allowed him to go on straining his voice."},
   {t:"\"Give one really loud shout every evening. That keeps the voice in shape until Sunday.\"",p:0,tr:-30,img:HV39_IMG.happy,a:"He beams and is already taking a deep breath.",h:"Training for the injured",x:"An inflamed voice needs rest. Loud shouting makes the vocal cords slam together and prolongs the hoarseness.",gefahr:true,schaden:"He does a trial roar at home. The inflamed vocal cords swell further, and on Sunday no sound comes out at all."},
   {t:"\"It goes away by itself. I'm afraid that all you can do for now is simply to wait.\"",p:5,tr:-4,img:HV39_IMG.talk,a:"He writes: \"And for that I hunted for a parking space?\"",h:"Gave him nothing",x:"Hoarseness does usually pass by itself. But he is doing three things right now that prolong it, and you mentioned none of them."}]}},

 {mech:"shelf",data:{kicker:"Scene 4 · A new note",
  merk:{"k": "What I know", "z": [["Mucous membrane", "dry and irritated", 1], ["At home", "a nebuliser from the children"], ["Plan for Sunday", "five hours of shouting", 1]]},
  title:"What does he get?",
  hint:"The note says: \"Give me the tablets that numb the throat. Then I won't feel a thing on Sunday and can roar.\"",
  scene:HV39_IMG.d,
  wer:"Customer",
  boxes:[
   {"n": "isla moos", "s": "throat pastilles, Iceland moss", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "He writes: \"Moss? Sounds like the harbour. I like it.\"", "h": "Moisture instead of numbness", "x": "Iceland moss puts a film on the dry mucous membrane, and sucking stimulates saliva. He also gets saline solution for the nebuliser at home. The healing comes from rest."},
   {"n": "GeloRevoice Kirsch-Menthol", "s": "throat tablets, hyaluronic acid, with menthol", "col": "#16B8A6", "p": 25, "tr": 2, "echo": "He writes: \"Cherry! Finally something with flavour.\"", "h": "Good tablet, wrong flavour", "x": "The hyaluronic acid moistens well. But he has just had three packs of menthol. It also comes menthol-free, with elderflower. That would have been just as right."},
   {"n": "Dolo-Dobendan", "s": "lozenges, benzocaine, numbing", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "He sticks both thumbs up in the air.", "gefahr": true, "schaden": "He no longer feels anything and roars for five hours. Afterwards the voice is gone, and he is out of action for weeks.", "h": "Switched off the alarm", "x": "The pain tells him when it is too much. Numbing tablets have their place for a sore throat. For shouting on inflamed vocal cords they have none."},
   {"n": "Fisherman's Friend", "s": "extra strong, menthol and eucalyptus", "col": "#16B8A6", "p": 10, "tr": -4, "echo": "He points at the three empty packs and shrugs.", "h": "More of the wrong thing", "x": "Menthol feels fresh, but it can dry out and irritate the mucous membrane. Three packs did not help, and the fourth won't either."},
   {"n": "Phytohustil Hustenreizstiller", "s": "syrup, marshmallow root", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "He writes: \"But I'm not coughing.\"", "h": "Soothes, but is meant for coughs", "x": "Marshmallow root soothes irritated mucous membranes, that is true. But the syrup is meant for a dry, tickly cough, and he has none. A pastille he can suck at his stall all day."},
   {"n": "ACC akut 600", "s": "effervescent tablets, acetylcysteine", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "He writes: \"Fizz? I've got no phlegm.\"", "h": "Loosens phlegm he doesn't have", "x": "Acetylcysteine thins thick phlegm in a cough. His mucous membrane is dry and irritated, so there is nothing to loosen."}]}},

 {mech:"gespraech",data:{kicker:"Scene 5 · The last note is almost full",
  merk:{"k": "What I know", "z": [["Market", "Sunday, five hours"], ["Voice", "perhaps better, certainly not ready for strain", 1], ["Help at the stall", "one quiet colleague"]]},
  title:"What do I suggest?",
  hint:"He writes in capitals: \"AND SUNDAY? NOBODY BUYS FISH WITHOUT THE ROARING!\"",
  visual:{seq:[{img:HV39_IMG.vern, ms:1800},{img:HV39_IMG.e, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"Use a microphone and some big signs. Then your voice doesn't have to shout.\"",p:35,tr:8,ok:true,img:HV39_IMG.happy,a:"He stares at me. Then he draws an eel with sunglasses.",h:"Solved the Sunday problem",x:"With amplification a normal, calm voice is enough, and the signs do the talking. That way he earns his money without injuring his vocal cords again."},
   {t:"\"Shout only for the first hour, and after that your colleague does the shouting.\"",p:15,tr:-2,img:HV39_IMG.talk,a:"He writes: \"My colleague? Not even the fish can hear him.\"",h:"Less is still too much",x:"You thought about relief. But one hour of shouting is enough to ruin an inflamed voice again."},
   {t:"\"By Sunday the voice will be back for sure. Then just shout the way you always do.\"",p:0,tr:-30,img:HV39_IMG.happy,a:"He clenches his fist and whispers: \"EELS!\"",h:"Promised what nobody knows",x:"Nobody knows whether the voice will be back on Sunday. Even if it sounds better, it is not ready for strain yet.",gefahr:true,schaden:"He shouts on half-healed vocal cords. After twenty minutes it is over, and the hoarseness stays for weeks."},
   {t:"\"Cancel the market and stay at home until everything has completely healed.\"",p:5,tr:-4,img:HV39_IMG.upset,a:"He crumples up the note. \"Then I won't earn anything!\"",h:"Safe, but out of touch",x:"He does not have to stay at home, he only has to stop shouting. Give him nothing but a ban, and on Sunday you will hear him roar."}]}},

 {mech:"sequence",data:{kicker:"Scene 6 · This time I write the note",
  title:"I write the plan down for him. Put it in the right order.",
  visual:{seq:[{img:HV39_IMG.aal, ms:1800},{img:HV39_IMG.f, ms:1800},{img:HV39_IMG.plan, ms:1800}]},
  hint:"",
  okH:"The plan is ready",
  badH:"Something in the plan is mixed up",
  steps:[
   "From now on, no more whispering and no throat clearing",
   "Inhale saline solution tonight before going to sleep",
   "On Friday stay silent, drink a lot, suck lozenges",
   "On Saturday say a few sentences at half volume",
   "At the market talk into the microphone, don't shout",
   "Still hoarse after three weeks? See an ENT doctor"],
  expl:"First stop what does harm, then moisten and rest, then slowly start talking again. The last point belongs on every note: hoarseness lasting more than three weeks has to be seen by a doctor. With trouble breathing or swallowing, or a bloody cough, he does not wait that long but goes at once."}},

 {mech:"comic",data:{kicker:"Scene 7 · Sunday, fish market",
  title:"The quietest stall in the harbour",
  cta:"Done →",
  bubbles:[
   {"who": "Me", "txt": "Early morning at the harbour. All around, the sellers are roaring. One stall is silent: Mr Claasen holds up a sign with a winking eel in sunglasses."},
   {"who": "Me", "txt": "The longest queue is at his stall. He points at a fish, then at a child, then takes a bow. Everybody laughs."},
   {"who": "Me", "txt": "Wednesday in the pharmacy. Mr Claasen, in a calm, clear voice: \"Morning.\" He savours it. \"Sold out. By half past eight.\""},
   {"who": "Customer", "txt": "Now people want to see the silence every Sunday. My colleague does the microphone."},
   {"who": "Me", "txt": "He sold more by keeping quiet than he ever did by shouting."}],
  visual:{seq:[{img:HV39_IMG.g, ms:6172},{img:HV39_IMG.h, ms:4312},{img:HV39_IMG.i, ms:4720},{img:HV39_IMG.j, ms:1800}]}}}
  ],

/* ============================== العربية ============================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · الخميس، الساعة 18:20",
  title:"رجل الأوراق",
  cta:"التالي ←",
  bubbles:[
   {"who": "أنا", "txt": "صيدلية في Hamburg. يدخل رجل قوي البنية بلحية حمراء ومئزر أصفر، يأخذ نفساً عميقاً ويفتح فمه، فلا يخرج إلا صوت مبحوح."},
   {"who": "أنا", "txt": "يكتب شيئاً ويدفع الورقة على الطاولة: «ضاع صوتي. يوم الأحد سوق السمك. النجدة!»"},
   {"who": "الزبون هامساً", "txt": "أنا صاحب أعلى صوت في الميناء كله. أقصد… كنت."}],
  visual:{seq:[{img:HV39_IMG.a, ms:5050},{img:HV39_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"المشهد 2 · ما زالت معه أوراق كثيرة",
  title:"كل جواب يتعبه. اختر الأسئلة الثلاثة المهمة.",
  scene:HV39_IMG.b,
  hint:"الأسئلة المتبقية: {n}.",
  pick:3,
  goodVal:10,
  okH:"الأسئلة الصحيحة",
  badH:"تنقص أسئلة مهمة",
  questions:[
   {"q": "منذ متى فقدتَ صوتك تماماً؟", "a": "«منذ الثلاثاء. زكام أولاً، ثم هذا.»", "val": 20},
   {"q": "هل عندك ضيق نفس أو صعوبة بلع؟", "a": "«لا. خشونة في الحلق فقط.»", "val": 10},
   {"q": "ماذا جرّبتَ لعلاجه حتى الآن؟", "a": "يفرغ جيوبه على الطاولة من دون كلمة.", "val": 10},
   {"q": "أي نوع من السمك تبيع أكثر؟", "a": "«الأنقليس. دائماً الأنقليس.»", "val": 0},
   {"q": "في أي ساعة تستيقظ يوم الأحد؟", "a": "«في الثالثة. منذ ثلاثين عاماً.»", "val": 0},
   {"q": "هل زميلك عالي الصوت مثلك؟", "a": "«هو؟ إنه يهمس بطبعه.»", "val": 0}],
  expl:"يومان بعد زكام، بلا ضيق نفس ولا صعوبة بلع: هنا تستطيع أن تساعده بنفسك. والسؤال عمّا جرّبه هو الأهم في كثير من الأحيان، لأن بعض العلاجات تضر. أما الأنقليس والمنبّه والزميل فلا تكلّفه إلا صوته."}},

 {mech:"gespraech",data:{kicker:"المشهد 3 · السيد Claasen، ‏49 عاماً",
  merk:{"k": "ما أعرفه", "z": [["على الطاولة", "ثلاث علب من أقراص المنثول القوية", 1], ["ما يفعله", "يهمس ويتنحنح باستمرار", 1], ["غير ذلك", "لا يدخن ولا يأخذ أدوية"]]},
  title:"ماذا أقول له أولاً؟",
  hint:"يتنحنح بقوة ثم يهمس: «منذ الثلاثاء وأنا أهمس فقط، حتى أريح صوتي.»",
  visual:{seq:[{img:HV39_IMG.c, ms:1800},{img:HV39_IMG.menthol, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«من فضلك لا تهمس ولا تتنحنح. كلاهما يُجهد صوتك أكثر.»",p:45,tr:8,ok:true,img:HV39_IMG.happy,a:"يهمّ بأن يتنحنح، فيتوقف في منتصف الطريق ويبلع ريقه. ويرفع إبهامه.",h:"أوقفتَ الراحة الخاطئة",x:"الهمس والتنحنح يُجهدان الحبال الصوتية أكثر من الكلام العادي. الأفضل أن يصمت، وإذا اضطر تكلم بصوت عادي منخفض. وبدل التنحنح يبلع ريقه أو يشرب رشفة."},
   {t:"«الهمس جيد. اترك فقط هذه الأقراص القوية، فهي تهيّج الحلق.»",p:15,tr:-2,img:HV39_IMG.neutral,a:"يهزّ رأسه ويواصل الهمس: «حاضر.»",h:"نصف الجواب صحيح",x:"معك حق في أقراص المنثول، فقد تجفف وتهيّج. لكن الهمس ليس راحة. لقد سمحتَ له بأن يواصل إجهاد صوته."},
   {t:"«اصرخ مرة واحدة كل مساء، فيبقى صوتك مدرّباً حتى الأحد.»",p:0,tr:-30,img:HV39_IMG.happy,a:"يشرق وجهه ويأخذ نفساً عميقاً على الفور.",h:"تدريب لمصاب",x:"الصوت الملتهب يحتاج إلى راحة. والصراخ يجعل الحبال الصوتية ترتطم بقوة ويطيل البحة.",gefahr:true,schaden:"يصرخ في البيت على سبيل التجربة. يزداد تورم الحبال الصوتية الملتهبة، ولا يخرج أي صوت يوم الأحد."},
   {t:"«تزول البحة وحدها. ليس عليك الآن إلا أن تنتظر قليلاً.»",p:5,tr:-4,img:HV39_IMG.talk,a:"يكتب: «ومن أجل هذا بحثتُ عن موقف للسيارة؟»",h:"لم تعطه شيئاً",x:"صحيح أن البحة تزول وحدها غالباً. لكنه يفعل الآن ثلاثة أشياء تطيلها، ولم تذكر له واحداً منها."}]}},

 {mech:"shelf",data:{kicker:"المشهد 4 · ورقة جديدة",
  merk:{"k": "ما أعرفه", "z": [["الغشاء المخاطي", "جاف ومتهيّج", 1], ["في البيت", "جهاز رذاذ من أيام الأطفال"], ["خطته للأحد", "خمس ساعات من الصراخ", 1]]},
  title:"ماذا أعطيه؟",
  hint:"مكتوب على الورقة: «أعطني الأقراص التي تخدّر الحلق. فلا أشعر بشيء يوم الأحد وأستطيع أن أصرخ.»",
  scene:HV39_IMG.d,
  wer:"الزبون",
  boxes:[
   {"n": "isla moos", "s": "أقراص مصّ، طحلب آيسلندي", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "يكتب: «طحلب؟ كأنه الميناء. يعجبني.»", "h": "ترطيب بدل التخدير", "x": "الطحلب الآيسلندي (Isländisch Moos) يغلّف الغشاء الجاف، والمصّ يزيد اللعاب. ومعه يأخذ محلولاً ملحياً لجهاز الرذاذ في البيت. أما الشفاء فمن الراحة."},
   {"n": "GeloRevoice Kirsch-Menthol", "s": "أقراص حلق، حمض الهيالورونيك مع المنثول", "col": "#16B8A6", "p": 25, "tr": 2, "echo": "يكتب: «كرز! أخيراً شيء له طعم.»", "h": "أقراص جيدة ونكهة خاطئة", "x": "حمض الهيالورونيك يرطّب جيداً. لكنه استهلك للتو ثلاث علب من المنثول. ويوجد منها نوع بلا منثول، بزهر البيلسان، وكان سيكون صحيحاً أيضاً."},
   {"n": "Dolo-Dobendan", "s": "أقراص مصّ، بنزوكائين، مخدّرة", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "يرفع إبهاميه عالياً.", "gefahr": true, "schaden": "لا يشعر بشيء ويصرخ خمس ساعات. بعدها يضيع صوته، وينقطع عن العمل أسابيع.", "h": "أطفأتَ جهاز الإنذار", "x": "الألم يخبره متى يتجاوز الحد. للأقراص المخدّرة مكانها عند ألم الحلق. لكن لا مكان لها حين يريد أن يصرخ بحبال صوتية ملتهبة."},
   {"n": "Fisherman's Friend", "s": "قوي جداً، منثول وأوكالبتوس", "col": "#16B8A6", "p": 10, "tr": -4, "echo": "يشير إلى العلب الثلاث الفارغة ويهزّ كتفيه.", "h": "مزيد من الخطأ نفسه", "x": "المنثول يعطي إحساساً منعشاً، لكنه قد يجفف الغشاء المخاطي ويهيّجه. ثلاث علب لم تنفع، والرابعة لن تنفع أيضاً."},
   {"n": "Phytohustil Hustenreizstiller", "s": "شراب، جذر الخطمية", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "يكتب: «لكنني لا أسعل أصلاً.»", "h": "يهدّئ، لكنه للسعال", "x": "الخطمية (Eibisch) تهدّئ الغشاء المتهيّج، هذا صحيح. لكن الشراب للسعال الجاف، وهو لا يسعل. أما القرص فيستطيع أن يمصّه طوال اليوم."},
   {"n": "ACC akut 600", "s": "أقراص فوّارة، أسيتيل سيستئين", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "يكتب: «فوّار؟ لا بلغم عندي.»", "h": "يذيب بلغماً غير موجود", "x": "الأسيتيل سيستئين (Acetylcystein) يميّع البلغم اللزج عند السعال. أما غشاؤه المخاطي فجاف ومتهيّج، ولا شيء يُذاب."}]}},

 {mech:"gespraech",data:{kicker:"المشهد 5 · الورقة الأخيرة تكاد تمتلئ",
  merk:{"k": "ما أعرفه", "z": [["السوق", "الأحد، خمس ساعات"], ["الصوت", "ربما أفضل، لكنه لا يحتمل الإجهاد", 1], ["المساعدة", "زميل هادئ"]]},
  title:"ماذا أقترح عليه؟",
  hint:"يكتب بخط كبير: «ويوم الأحد؟! لا أحد يشتري السمك بلا صراخ!»",
  visual:{seq:[{img:HV39_IMG.vern, ms:1800},{img:HV39_IMG.e, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«استعمل ميكروفوناً ولوحات كبيرة، فلا يضطر صوتك إلى الصراخ.»",p:35,tr:8,ok:true,img:HV39_IMG.happy,a:"يحدّق بي. ثم يرسم سمكة أنقليس بنظارة شمسية.",h:"حللتَ مشكلة الأحد",x:"مع الميكروفون يكفي صوت عادي هادئ، واللوحات تتكلم عنه. هكذا يكسب رزقه من دون أن يؤذي حباله الصوتية من جديد."},
   {t:"«اصرخ في الساعة الأولى فقط، ثم يتولى زميلك الصراخ من بعدك.»",p:15,tr:-2,img:HV39_IMG.talk,a:"يكتب: «زميلي؟ حتى السمك لا يسمعه.»",h:"القليل ما زال كثيراً",x:"فكّرتَ في التخفيف. لكن ساعة واحدة من الصراخ تكفي لإفساد صوت ملتهب من جديد."},
   {t:"«سيعود صوتك حتى الأحد بالتأكيد. عندها اصرخ كما تفعل دائماً.»",p:0,tr:-30,img:HV39_IMG.happy,a:"يشدّ قبضته ويهمس: «أنقليييس!»",h:"وعدتَ بما لا يعرفه أحد",x:"لا أحد يعرف إن كان الصوت سيعود يوم الأحد. وحتى لو تحسّن، فهو لا يحتمل الإجهاد بعد.",gefahr:true,schaden:"يصرخ بحبال صوتية لم تشفَ بعد. ينتهي صوته بعد عشرين دقيقة، وتبقى البحة أسابيع."},
   {t:"«ألغِ السوق هذه المرة وابقَ في البيت حتى تشفى تماماً.»",p:5,tr:-4,img:HV39_IMG.upset,a:"يجعّد الورقة: «إذن لن أكسب شيئاً!»",h:"آمن لكنه بعيد عن الواقع",x:"لا حاجة إلى أن يبقى في البيت، يكفي أن يتوقف عن الصراخ. ومن لا يعطيه إلا المنع، سيسمعه يصرخ يوم الأحد."}]}},

 {mech:"sequence",data:{kicker:"المشهد 6 · هذه المرة أنا من يكتب الورقة",
  title:"أكتب له الخطة. رتّبها ترتيباً صحيحاً.",
  visual:{seq:[{img:HV39_IMG.aal, ms:1800},{img:HV39_IMG.f, ms:1800},{img:HV39_IMG.plan, ms:1800}]},
  hint:"",
  okH:"الخطة جاهزة",
  badH:"في الخطة شيء ليس في مكانه",
  steps:[
   "من الآن: لا همس ولا تنحنح",
   "الليلة قبل النوم: يستنشق المحلول الملحي",
   "يوم الجمعة: صمت وشرب كثير وأقراص مصّ",
   "يوم السبت: جمل قليلة بصوت منخفض",
   "في السوق: يتكلم بالميكروفون ولا يصرخ",
   "بحة بعد ثلاثة أسابيع؟ إلى طبيب الأنف والأذن والحنجرة"],
  expl:"يتوقف أولاً عمّا يضر، ثم يرطّب ويرتاح، ثم يعود إلى الكلام ببطء. والنقطة الأخيرة مكانها في كل ورقة: البحة التي تتجاوز ثلاثة أسابيع يجب أن يراها طبيب. وعند ضيق النفس أو صعوبة البلع أو السعال المصحوب بدم لا ينتظر، بل يذهب فوراً."}},

 {mech:"comic",data:{kicker:"المشهد 7 · الأحد، سوق السمك",
  title:"أهدأ بسطة في الميناء",
  cta:"انتهى ←",
  bubbles:[
   {"who": "أنا", "txt": "صباح باكر في الميناء. الباعة يصرخون من كل جانب، وبسطة واحدة صامتة: السيد Claasen يرفع لوحة عليها أنقليس يغمز بنظارة شمسية."},
   {"who": "أنا", "txt": "أطول طابور أمام بسطته. يشير إلى سمكة، ثم إلى طفل، ثم ينحني تحيةً. والجميع يضحك."},
   {"who": "أنا", "txt": "الأربعاء في الصيدلية. السيد Claasen بصوت هادئ واضح: «صباح الخير.» يستمتع بها. «بعتُ كل شيء. قبل الثامنة والنصف.»"},
   {"who": "الزبون", "txt": "صار الناس يريدون مشاهدة الصمت كل يوم أحد. والميكروفون لزميلي."},
   {"who": "أنا", "txt": "باع في صمته أكثر مما باع في صراخه."}],
  visual:{seq:[{img:HV39_IMG.g, ms:5288},{img:HV39_IMG.h, ms:3326},{img:HV39_IMG.i, ms:4448},{img:HV39_IMG.j, ms:1800}]}}}
  ]
};


/* =====================================================================
   Modell-Schritt M05 (eingebaut 02.01.2027, Ammar: «اربط النماذج بالمراحل»):
   neuer Schritt nach Szene 6 (30 Punkte); die Schluss-Szene heisst jetzt Szene 8. Motor js/modell_engine.js wird nur fuer diesen Schritt geladen.
   Texte vorlaeufig aus dem abgenommenen Fall abgeleitet (HV-Tisch kann sie spaeter ersetzen).
===================================================================== */
(function(){
/* M05 · hv_39 · vorläufige Texte (aus Ammars Entscheidung 27.12.2026 und hv_39 Schritt 5/6 abgeleitet; HV-Tisch schreibt die endgültigen).
   Herr Claasen spricht nicht, er schreibt. Darum „Er schreibt“ statt „Kunde“. */
var DATA_VERNEBLER={
de:{modell:"vernebler", kicker:"Szene 7 · Der Vernebler von den Kindern", title:"Heute Abend inhaliert er. Ich zeige es ihm am Gerät.", wer:"Er schreibt", p:30,
 teile:[
  {name:"Füllen", say:"Tippe auf die Ampulle, um sie zu öffnen. Dann zieh sie in den Becher.", hello:{k:"„Ich nehme einfach Wasser aus dem Hahn.“"}},
  {name:"Zusammenbauen", say:"Zieh erst den Deckel, dann das Mundstück auf den Becher. Zum Schluss tippe auf den Schlauch.", hello:{k:"„Bei den Kindern hat das meine Frau gemacht.“"}},
  {name:"Inhalieren", say:"Gerät einschalten. Dann gedrückt halten: langsam und tief einatmen. Loslassen: ausatmen.", hello:{k:"„Wie lange denn?“", i:"Aufrecht sitzen, das Mundstück an den Lippen, durch den Mund atmen."}},
  {name:"Reinigen", say:"Gerät ausschalten. Dann den Becher ins Waschbecken ziehen und danach auf das Tuch.", hello:{k:"„Kommt der in die Schublade?“"}}],
 glasNein:{i:"Leitungswasser gehört nicht in den Vernebler. Es ist nicht keimfrei, und die Keime gelangen tief in die Atemwege."},
 ampAuf:"Die Ampulle ist offen.", inDenTopf:"Zieh die Ampulle bis über den Becher.",
 fuellOk:"Eine Ampulle Kochsalzlösung 0,9 %. Mehr braucht es nicht.",
 erstDeckel:"Erst der Deckel, dann das Mundstück.", deckOk:"Der Deckel sitzt.", mundOk:"Das Mundstück sitzt. Jetzt den Schlauch.",
 schlauchOk:{k:"„Wie beim Staubsauger.“", i:"Alles fest verbunden. Sonst zischt die Luft daneben."},
 erstAn:"Erst das Gerät einschalten.", anOk:"Der Nebel kommt. Jetzt einatmen.",
 atemGut:"Gut. Noch einmal, langsam.", zuKurz:"Zu schnell. Langsam und tief einatmen, dann kommt der Nebel bis an die Stimmbänder.",
 atemOk:{k:"„Das kitzelt im Hals. Angenehm.“", i:"So weiter, bis kein Nebel mehr kommt. Das dauert etwa zehn Minuten."},
 erstAus:"Erst das Gerät ausschalten.", ausOk:"Aus. Jetzt den Becher spülen.",
 erstSpuelen:"Erst ausspülen. Ein nasser, ungespülter Becher ist ein Nest für Keime.", spuelOk:"Mit warmem Wasser ausgespült.",
 trockenOk:{k:"„Und morgen wieder?“", i:"Ja. Auf dem sauberen Tuch an der Luft trocknen lassen, erst dann wegräumen."},
 zeig:"Zeig mir die Bewegung", okH:"Richtig inhaliert",
 expl:'<ul class="md-li"><li>In den Vernebler gehört sterile Kochsalzlösung 0,9 % aus der Ampulle, kein Leitungswasser.</li><li>Teile fest zusammenstecken, dann aufrecht sitzen, das Mundstück an den Lippen, langsam und tief durch den Mund einatmen.</li><li>Inhalieren, bis kein Nebel mehr kommt, meist etwa zehn Minuten.</li><li>Danach Becher und Mundstück mit warmem Wasser spülen und an der Luft trocknen lassen. Wie oft gründlich gereinigt oder desinfiziert wird, steht in der Anleitung des Geräts.</li></ul>',
 skip:"Diesen Schritt überspringen", skipH:"Übersprungen · 0 Punkte", nochmal:"Noch einmal",
 hinweis:"M05 · hv_39, Vorschlag: neuer Schritt nach dem Plan (Schritt 6). Vorläufige Zeichnung und Texte."},
en:{modell:"vernebler", kicker:"Scene 7 · The children's nebuliser", title:"He inhales tonight. I show him on the device.", wer:"He writes", p:30,
 teile:[
  {name:"Fill", say:"Tap the ampoule to open it. Then drag it into the cup.", hello:{k:"\"I'll just use tap water.\""}},
  {name:"Assemble", say:"Drag the lid onto the cup first, then the mouthpiece. Finally tap the tube.", hello:{k:"\"My wife did this for the children.\""}},
  {name:"Inhale", say:"Switch the device on. Then press and hold: breathe in slowly and deeply. Let go: breathe out.", hello:{k:"\"How long for?\"", i:"Sit upright, mouthpiece at the lips, breathe through the mouth."}},
  {name:"Clean", say:"Switch the device off. Then drag the cup into the sink and afterwards onto the towel.", hello:{k:"\"Does it go in the drawer?\""}}],
 glasNein:{i:"Tap water does not belong in a nebuliser. It is not germ-free, and the germs get deep into the airways."},
 ampAuf:"The ampoule is open.", inDenTopf:"Drag the ampoule over the cup.",
 fuellOk:"One ampoule of 0.9% saline. That is all it needs.",
 erstDeckel:"The lid first, then the mouthpiece.", deckOk:"The lid is on.", mundOk:"The mouthpiece is on. Now the tube.",
 schlauchOk:{k:"\"Like a vacuum cleaner.\"", i:"Everything firmly connected. Otherwise the air hisses out."},
 erstAn:"Switch the device on first.", anOk:"The mist is coming. Now breathe in.",
 atemGut:"Good. Once more, slowly.", zuKurz:"Too fast. Breathe in slowly and deeply, then the mist reaches the vocal cords.",
 atemOk:{k:"\"It tickles in my throat. Nice.\"", i:"Carry on like this until no more mist comes. That takes about ten minutes."},
 erstAus:"Switch the device off first.", ausOk:"Off. Now rinse the cup.",
 erstSpuelen:"Rinse it first. A wet, unrinsed cup is a nest for germs.", spuelOk:"Rinsed with warm water.",
 trockenOk:{k:"\"And again tomorrow?\"", i:"Yes. Let it air-dry on the clean towel, only then put it away."},
 zeig:"Show me the movement", okH:"Inhaled correctly",
 expl:'<ul class="md-li"><li>A nebuliser takes sterile 0.9% saline from the ampoule, not tap water.</li><li>Fit the parts firmly, then sit upright, mouthpiece at the lips, and breathe in slowly and deeply through the mouth.</li><li>Inhale until no more mist comes, usually about ten minutes.</li><li>Afterwards rinse the cup and mouthpiece with warm water and let them air-dry. How often to clean thoroughly or disinfect is in the device instructions.</li></ul>',
 skip:"Skip this step", skipH:"Skipped · 0 points", nochmal:"Once more",
 hinweis:"M05 · hv_39, proposal: new step after the plan (step 6). Temporary drawing and texts."},
ar:{modell:"vernebler", kicker:"المشهد 7 · جهاز الرذاذ (Vernebler) الخاص بالأطفال", title:"سيستنشق الليلة. أُريه على الجهاز.", wer:"يكتب", p:30,
 teile:[
  {name:"الملء", say:"انقر على الأمبولة لتفتحها. ثم اسحبها إلى الكوب.", hello:{k:"«سأستعمل ماء الحنفية فقط.»"}},
  {name:"التركيب", say:"اسحب الغطاء إلى الكوب أولاً، ثم قطعة الفم. وفي النهاية انقر على الأنبوب.", hello:{k:"«زوجتي كانت تفعل هذا للأطفال.»"}},
  {name:"الاستنشاق", say:"شغّل الجهاز. ثم اضغط مطوّلاً: شهيق بطيء وعميق. ارفع إصبعك: زفير.", hello:{k:"«إلى متى؟»", i:"يجلس مستقيماً، وقطعة الفم على شفتيه، ويتنفس من فمه."}},
  {name:"التنظيف", say:"أطفئ الجهاز. ثم اسحب الكوب إلى المغسلة، وبعدها إلى المنشفة.", hello:{k:"«هل أضعه في الدرج؟»"}}],
 glasNein:{i:"ماء الحنفية لا يوضع في جهاز الرذاذ. فهو غير معقّم، والجراثيم تصل إلى عمق المجاري التنفسية."},
 ampAuf:"فُتحت الأمبولة.", inDenTopf:"اسحب الأمبولة حتى فوق الكوب.",
 fuellOk:"أمبولة واحدة من المحلول الملحي (Kochsalzlösung) ‏0,9 %. لا يحتاج أكثر.",
 erstDeckel:"الغطاء أولاً، ثم قطعة الفم.", deckOk:"الغطاء في مكانه.", mundOk:"قطعة الفم في مكانها. الآن الأنبوب.",
 schlauchOk:{k:"«مثل المكنسة الكهربائية.»", i:"كل شيء موصول بإحكام. وإلا تسرّب الهواء."},
 erstAn:"شغّل الجهاز أولاً.", anOk:"بدأ الرذاذ. الآن شهيق.",
 atemGut:"جيد. مرة أخرى، ببطء.", zuKurz:"سريع جداً. شهيق بطيء وعميق، فيصل الرذاذ إلى الحبال الصوتية.",
 atemOk:{k:"«يدغدغ حلقي. شعور لطيف.»", i:"يستمر هكذا حتى يتوقف الرذاذ. يستغرق ذلك نحو عشر دقائق."},
 erstAus:"أطفئ الجهاز أولاً.", ausOk:"أُطفئ. الآن اشطف الكوب.",
 erstSpuelen:"اشطفه أولاً. الكوب المبلل غير المشطوف عشّ للجراثيم.", spuelOk:"شُطف بماء دافئ.",
 trockenOk:{k:"«وغداً مرة أخرى؟»", i:"نعم. يتركه يجف في الهواء على المنشفة النظيفة، ثم يحفظه."},
 zeig:"أرني الحركة", okH:"الاستنشاق صحيح",
 expl:'<ul class="md-li"><li>في جهاز الرذاذ يوضع محلول ملحي معقّم 0,9 % من الأمبولة، لا ماء الحنفية.</li><li>تُركّب القطع بإحكام، ثم يجلس مستقيماً، وقطعة الفم على شفتيه، ويأخذ شهيقاً بطيئاً عميقاً من فمه.</li><li>يستنشق حتى يتوقف الرذاذ، غالباً نحو عشر دقائق.</li><li>بعدها يشطف الكوب وقطعة الفم بماء دافئ ويتركهما يجفان في الهواء. أما عدد مرات التنظيف الشامل أو التعقيم فمكتوب في دليل الجهاز.</li></ul>',
 skip:"تخطَّ هذه الخطوة", skipH:"تم التخطي · 0 نقاط", nochmal:"مرة أخرى",
 hinweis:"M05 · hv_39، اقتراح: خطوة جديدة بعد الخطة (الخطوة 6). الرسم والنصوص مؤقتة."}};

['de','en','ar'].forEach(function(l){DATA_VERNEBLER[l].bilder={szene:"assets/PCG_MOD_M05_SZENE_v001.webp",komp:"assets/PCG_MOD_M05_KOMPRESSOR_v001.webp",kompAn:"assets/PCG_MOD_M05_KOMPRESSOR_AN_v001.webp",kopf:"assets/PCG_MOD_M05_KOPF_v001.webp",kopfEin:"assets/PCG_MOD_M05_KOPF_EIN_v001.webp",becher:"assets/PCG_MOD_M05_BECHER_v001.webp",deckel:"assets/PCG_MOD_M05_DECKEL_v001.webp",mund:"assets/PCG_MOD_M05_MUNDSTUECK_v001.webp",amp:"assets/PCG_MOD_M05_AMPULLE_v001.webp",ampAuf:"assets/PCG_MOD_M05_AMPULLE_OFFEN_v001.webp",wasch:"assets/PCG_MOD_M05_WASCHBECKEN_v001.webp",tuch:"assets/PCG_MOD_M05_TUCH_v001.webp"};});
  var T=TOPICS.hn_heiserkeit, K={de:'steps',en:'steps_en',ar:'steps_ar'}, N={de:['Szene 7','Szene 8'],en:['Scene 7','Scene 8'],ar:['المشهد 7','المشهد 8']};
  ['de','en','ar'].forEach(function(l){ var S=T[K[l]]; if(!S||S.length<7||S[6].mech==='modell') return;
    var D=DATA_VERNEBLER[l]; D.hinweis=''; D.modell='vernebler';
    if(S[6].data && S[6].data.kicker) S[6].data.kicker=S[6].data.kicker.replace(N[l][0],N[l][1]);
    S.splice(6,0,{mech:'modell',data:D}); });
})();
