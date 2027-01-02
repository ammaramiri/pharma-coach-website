/* Rechtsstand und Gueltigkeit (U-207): fachlich geprueft am 24.12.2026 laut FALL_HV_34, Fachlicher Kern. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_34_hz_zeckenstich"]={rechtsstand:"2026-12-24",gueltigBis:"2027-12-31"};
/* Quellen (aus FALL_HV_34, Fachlicher Kern):
   - gesundheit.gv.at „Zecken entfernen“; LGL Bayern „Zeckenstich“
   - ebenda
   - Apotheken Umschau „Zecken richtig entfernen“
   - aponet.de 31.07.2026; gesundheit.gv.at
   - LGL Bayern
   - aponet.de; Apotheken Umschau
   - gesundheit.gv.at
   - ADAC mit Verweis auf RKI, Stand 02/2026
*/
/* =====================================================================
   HV-TISCH · CUS034 · hz_zeckenstich · Der Wanderer
   Zeckenstich beim panischen Wanderer: Pinzette statt Nagellack, kein
   Antibiotikum auf Vorrat, sechs Wochen beobachten.
   Inhalt: 02_Fallsammlungen/FALL_HV_34_zeckenstich_v1.md, von Ammar
   abgenommen (24.12.2026). Wortgetreu übernommen, nur Felder umgesetzt.
   Punkte: ask3 40 · mcq 50 · sequence 30 · gespraech 45 · gespraech 35 = 200.
   mcq: 1 von höchstens 3. Gefahr: S3 C, S5 C, S6 C.
   Keine neue Mechanik. Personen und Orte konstruiert. Keine Markennamen.
   Situation (Text unter dem Bild) steht im Feld hint. Comics: Bildfolge
   im Takt der Sprechblasen.
   27.12.2026: Schritt 3 ist jetzt ein Regal (shelf, 6 Packungen) statt mcq
   (Auftrag HV-Tisch, AUFTRAG_Technik_Regale_HV33_bis_HV41).
===================================================================== */

var HV34_IMG = {
  a:"assets/PCG_SCN_CUS034_A_ENTRANCE_v001.webp",
  b:"assets/PCG_SCN_CUS034_B_COUNTER_v001.webp",
  c:"assets/PCG_SCN_CUS034_C_WADE_v001.webp",
  d:"assets/PCG_SCN_CUS034_D_ANLEITUNG_v001.webp",
  e:"assets/PCG_SCN_CUS034_E_NACHBAR_v001.webp",
  f:"assets/PCG_SCN_CUS034_F_ROETUNG_v001.webp",
  g:"assets/PCG_SCN_CUS034_G_NACHT_FOTO_v001.webp",
  h:"assets/PCG_SCN_CUS034_H_ZURUECK_v001.webp",
  i:"assets/PCG_SCN_CUS034_I_GRUPPE_v001.webp",
  zecke:"assets/PCG_DET_CUS034_01_ZECKE_v001.webp",
  pinz:"assets/PCG_DET_CUS034_02_PINZETTE_v001.webp",
  roet:"assets/PCG_DET_CUS034_03_ROETUNG_v001.webp",
  kal:"assets/PCG_DET_CUS034_04_KALENDER_v001.webp",
  neutral:"assets/PCG_CU_CUS034_P04_CU-NEUTRAL_v001.webp",
  talk:"assets/PCG_CU_CUS034_P05_CU-TALK_v001.webp",
  happy:"assets/PCG_CU_CUS034_P06_CU-RELIEVED_v001.webp",
  upset:"assets/PCG_CU_CUS034_P07_CU-PANIC_v001.webp"
};

TOPICS.hz_zeckenstich = {
  persona:"wander", cus:"CUS034",
  de:"Da ist eine Zecke drin!", en:"There's a tick in there!", ar:"في ساقي قرادة!",
  tag:"HV",
  banner:"assets/PCG_CARD_CUS034_v001.webp",
  sub:{de:"HV-Tisch · Zeckenstich", en:"Counter · Tick bite", ar:"الكاونتر · لدغة قرادة"},
  badges:[],

/* ============================== DEUTSCH ============================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Samstag, 9:15",
  title:"Ein Wanderer mit einem Problem am Bein",
  cta:"Weiter →",
  bubbles:[
   {"who": "Ich", "txt": "Eine Apotheke in Freiburg. Ein Mann mit Sonnenhut und Wanderschuhen humpelt herein, eine Hand an der Wade."},
   {"who": "Kunde", "txt": "Da ist eine Zecke drin! Schnell, haben Sie Nagellack? Ich will sie ersticken."},
   {"who": "Kunde", "txt": "Mein Kollege hatte Borreliose. Ich habe die ganze Nacht nicht geschlafen."}],
  visual:{seq:[{img:HV34_IMG.a, ms:4744},{img:HV34_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Szene 2 · Zecke in der Wade · sehr aufgeregt",
  title:"Herr Kaltenbach redet ohne Pause. Wähle die drei Fragen, die jetzt entscheiden.",
  scene:HV34_IMG.b,
  hint:"Fragen übrig: {n}.",
  pick:3,
  goodVal:10,
  okH:"Die richtigen Fragen gestellt",
  badH:"Wichtige Fragen fehlen",
  questions:[
   {"q": "Seit wann sitzt die Zecke in der Haut?", "a": "„Seit gestern Nachmittag, vom Wandern.“", "val": 15},
   {"q": "Haben Sie schon selbst etwas versucht?", "a": "„Olivenöl, heute früh. Sie sitzt immer noch fest.“", "val": 15},
   {"q": "Sind Sie gegen FSME geimpft worden?", "a": "„Nein. Brauche ich die Spritze jetzt sofort?“", "val": 10},
   {"q": "In welchem Wald waren Sie unterwegs?", "a": "„Oben am Schauinsland. Herrliche Sicht.“", "val": 0},
   {"q": "Hatte Ihr Kollege auch eine Wanderröte?", "a": "„Keine Ahnung. Er redet nur noch davon.“", "val": 0},
   {"q": "Waren Sie allein im Wald oder in der Gruppe?", "a": "„Mit der Wandergruppe. Warum?“", "val": 0}],
  expl:"Die Dauer sagt, wie eilig das Entfernen ist. Der eigene Versuch zeigt, dass noch Öl auf der Stelle ist. Und der Impfschutz zählt, weil Freiburg FSME-Risikogebiet ist. Gegen den Stich von gestern hilft eine Impfung aber nicht mehr."}},

 {mech:"shelf",data:{kicker:"Szene 3 · Herr Kaltenbach, 52 · möchte die Zecke ersticken",
  merk:{"k": "Was ich weiß", "z": [["Zecke", "seit gestern Nachmittag, sitzt fest", 1], ["Versucht", "Olivenöl, heute früh"], ["Allgemein", "kein Fieber"], ["FSME-Impfung", "keine"]]},
  title:"Er verlangt Nagellack. Was gebe ich ihm?",
  hint:"Er krempelt die Socke herunter. In der Wade sitzt eine kleine dunkle Zecke, die Haut darum glänzt vom Öl.",
  visual:{seq:[{img:HV34_IMG.c, ms:1800},{img:HV34_IMG.zecke, ms:1800}]},
  wer:"Kunde",
  boxes:[
   {"n": "Zeckenpinzette", "s": "Edelstahl, feine Spitze", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "Ich selbst? Gut. Aber Sie bleiben dabei, ja?", "h": "Schnell und richtig", "x": "Borrelien wandern meist erst nach Stunden aus der Zecke in den Körper. Jede Stunde früher zählt. Mit ruhiger Anleitung zieht er sie gleich hier selbst heraus."},
   {"n": "Zeckenkarte", "s": "Kunststoff, im Scheckkartenformat", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "Die stecke ich ein. Daheim traue ich mich vielleicht.", "h": "Brauchbar, aber nicht die erste Wahl", "x": "Auch die Karte ist geeignet und gut für den Rucksack. Aber seine Wade ist noch voller Öl. Mit einer feinen Pinzette fasst er die Zecke gezielt dicht über der Haut."},
   {"n": "Nagellack, klar", "s": "Kosmetik, vom Regal nebenan", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "Sage ich doch! Man muss ihr nur die Luft nehmen.", "gefahr": true, "schaden": "Die gereizte Zecke gibt noch mehr Speichel in die Wunde ab. Sie sitzt bis zum Abend, und mit jeder Stunde steigt das Risiko.", "h": "Der Mythos hat gewonnen", "x": "Lack, Öl und Klebstoff reizen die Zecke. Sie kann dabei mehr infektiösen Speichel abgeben, und bis sie loslässt, vergeht wertvolle Zeit."},
   {"n": "Betaisodona Lösung", "s": "Wunddesinfektion, Povidon-Iod", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Und die Zecke? Die schwimmt jetzt darin.", "h": "Richtig, aber erst danach", "x": "Desinfiziert wird die Stelle, wenn die Zecke draußen ist. Vorher löst sie davon nicht den Griff."},
   {"n": "Fenistil Gel", "s": "Gel gegen Juckreiz, Dimetinden", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Es juckt ja gar nicht. Es SITZT da etwas!", "h": "Für einen Stich, nicht für einen Gast", "x": "Juckt die Stelle später, kann das Gel helfen. Heute zählt nur eines: Die Zecke muss heraus."},
   {"n": "Anti Brumm Zecken Stopp", "s": "Spray zum Schutz vor Zecken", "col": "#16B8A6", "p": 5, "tr": -4, "echo": "Hätten Sie mir das nicht gestern sagen können?", "h": "Einen Tag zu spät", "x": "Das Spray hält Zecken fern, bevor sie stechen. Diese hier sitzt schon. Für die nächste Wanderung ist es eine gute Idee."}]}},

 {mech:"sequence",data:{kicker:"Szene 4 · Beratungsraum · Herr Kaltenbach hält die Pinzette",
  title:"Ich leite ihn an. Bring die Schritte in die richtige Reihenfolge.",
  scene:HV34_IMG.d,
  hint:"",
  okH:"Zecke ist draußen",
  badH:"Die Reihenfolge stimmt noch nicht",
  steps:[
   "Hinsetzen, Bein hochlegen und Licht auf die Stelle richten",
   "Das Öl vorsichtig mit einem trockenen Tuch abtupfen",
   "Die Zecke mit der Pinzette dicht über der Haut fassen",
   "Langsam und gerade herausziehen, ohne zu drehen",
   "Die Einstichstelle mit Wunddesinfektion reinigen",
   "Hände waschen und das Datum in den Kalender schreiben"],
  expl:"Dicht an der Haut fassen heißt: den Kopf greifen, nicht den vollen Körper. Wer den Körper quetscht, drückt Speichel in die Wunde. Das Datum braucht er, weil die nächsten sechs Wochen zählen."}},

 {mech:"gespraech",data:{kicker:"Szene 5 · Die Zecke ist draußen, in der Haut bleibt ein schwarzer Punkt",
  merk:{"k": "Was ich weiß", "z": [["Zecke", "entfernt, etwa 18 Stunden nach dem Stich"], ["Stelle", "schwarzer Punkt, Rötung 1 cm"], ["Allgemein", "kein Fieber"]]},
  title:"Was sage ich zu seinem Plan?",
  hint:"„Der Kopf ist noch drin!“, ruft Herr Kaltenbach. „Dann nehme ich sofort Antibiotika. Mein Nachbar hat noch Doxycyclin übrig, eine halbe Packung.“",
  visual:{seq:[{img:HV34_IMG.pinz, ms:1800},{img:HV34_IMG.e, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Bitte kein Antibiotikum auf Vorrat. Der Punkt ist harmlos, die Haut stößt ihn ab.“",p:45,tr:8,ok:true,img:HV34_IMG.talk,a:"„Wirklich harmlos? Sie glauben gar nicht, was man im Internet liest.“",h:"Klar gegen den Vorrat",x:"Nur ein kleiner Teil der Stiche führt zu Borreliose, deshalb wird vorsorglich nicht behandelt. Der schwarze Punkt ist ein Rest der Mundwerkzeuge und überträgt keine Borrelien. In der Wunde zu graben schadet mehr."},
   {t:"„Das kann nur Ihr Hausarzt entscheiden. Fragen Sie ihn am Montag nach einem Rezept.“",p:15,tr:-2,img:HV34_IMG.upset,a:"„Am Montag, gut. Und so lange sitze ich hier und zittere?“",h:"Formal richtig, fachlich offen",x:"Ein Rezept stellt nur der Arzt aus, das stimmt. Aber deine Antwort klingt, als brauche er eines. Er geht mit der Angst nach Hause, die du ihm nehmen konntest."},
   {t:"„Doxycyclin ist schon das passende Mittel. Nehmen Sie es vorsorglich ein paar Tage.“",p:0,tr:-30,img:HV34_IMG.happy,a:"„Sehen Sie, mein Nachbar kennt sich aus!“",h:"Richtiger Name, falscher Weg",x:"Doxycyclin wird bei Borreliose eingesetzt, aber erst nach einer Diagnose, in fester Dosis und Dauer. Ein paar Tage auf Verdacht schützen nicht sicher, und die falsche Ruhe ist gefährlicher als der Stich.",gefahr:true,schaden:"Er nimmt ein fremdes Antibiotikum, ohne Arzt und zu kurz. Er fühlt sich geschützt und schaut die Stelle nie wieder an."},
   {t:"„Schicken Sie die Zecke ins Labor. Dann wissen wir, ob Sie eines brauchen werden.“",p:10,tr:-4,img:HV34_IMG.talk,a:"„Ins Labor! Endlich jemand, der das ernst nimmt.“",h:"Klingt gründlich, hilft nicht",x:"Auch wenn die Zecke Borrelien trägt, heißt das nicht, dass er sich angesteckt hat. Ein positiver Befund macht ihm Angst, ein negativer macht ihn sorglos. Entscheidend ist seine Haut."}]}},

 {mech:"gespraech",data:{kicker:"Szene 6 · Eine Rötung um den Stich, etwa so groß wie ein Fingernagel",
  merk:{"k": "Was ich weiß", "z": [["Rötung", "1 cm, seit heute früh"], ["Stich", "gestern Nachmittag"], ["FSME-Impfung", "keine"]]},
  title:"Wie erkläre ich ihm die Rötung?",
  hint:"Er beugt sich über sein Bein und wird blass. „Da ist alles rot. Das ist sie doch, diese Wanderröte!“",
  visual:{seq:[{img:HV34_IMG.f, ms:1800},{img:HV34_IMG.roet, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Klein und sofort ist normal. Wächst sie in den sechs Wochen, gehen Sie zum Arzt.“",p:35,tr:8,ok:true,img:HV34_IMG.happy,a:"Er atmet aus. „Sechs Wochen. Gut, ich mache jeden Sonntag ein Foto.“",h:"Beruhigt und trotzdem wachsam",x:"Die Wanderröte kommt erst nach Tagen bis Wochen, breitet sich aus und wird mindestens fünf Zentimeter groß. Auch Fieber, Kopf- oder Gliederschmerzen in dieser Zeit gehören zum Arzt, denn geimpft ist er nicht."},
   {t:"„Das ist ganz normal. Schauen Sie noch eine Woche hin, dann ist es ausgestanden.“",p:15,tr:-2,img:HV34_IMG.happy,a:"„Nur eine Woche? Dann bin ich ja bald durch.“",h:"Richtig beruhigt, zu früh entwarnt",x:"Die Rötung von heute ist harmlos. Aber eine Wanderröte kann erst in der dritten oder vierten Woche erscheinen, und dann schaut er nicht mehr hin."},
   {t:"„Das ist eine Reizung. Nur wenn Sie einen Ring sehen, müssen Sie damit zum Arzt.“",p:0,tr:-30,img:HV34_IMG.neutral,a:"„Ein Ring. Alles klar, den erkenne ich.“",h:"Zu genau beschrieben",x:"Nicht jede Wanderröte hat einen Ring. Entscheidend ist, dass die Rötung wächst. Mit deiner Beschreibung übersieht er genau die Form, die nicht im Lehrbuch steht.",gefahr:true,schaden:"Drei Wochen später wächst ein gleichmäßig roter Fleck, ohne Ring. Er wartet weiter, und die Borreliose bleibt unbehandelt."},
   {t:"„Das könnte sie sein. Zeigen Sie die Stelle bitte noch heute dem Bereitschaftsdienst.“",p:5,tr:-4,img:HV34_IMG.upset,a:"„Ich wusste es!“ Er greift nach seinem Hut.",h:"Seine Angst bestätigt",x:"Am Tag nach dem Stich ist eine Wanderröte sehr unwahrscheinlich. Der Arzt würde ihn heute mit demselben Rat nach Hause schicken: beobachten."}]}},

 {mech:"comic",data:{kicker:"Szene 7 · Sechs Wochen später",
  title:"Sechs Fotos",
  cta:"Fertig →",
  bubbles:[
   {"who": "Ich", "txt": "Sonntagabend: Herr Kaltenbach fotografiert seine Wade, daneben liegt ein Lineal. Am Kalender sind sechs Sonntage markiert."},
   {"who": "Ich", "txt": "Sechs Wochen später steht er wieder in der Apotheke, in langer Hose, die Socken über den Hosenbeinen."},
   {"who": "Kunde", "txt": "Sechs Fotos, kein Fleck. Und die Impfung habe ich schon begonnen."},
   {"who": "Ich", "txt": "Hinter ihm warten zwei Männer aus der Wandergruppe. Herr Kaltenbach: „Die beiden brauchen auch so eine Pinzette.“"},
   {"who": "Ich", "txt": "Er wollte Nagellack. Geholfen haben eine Pinzette und ein Kalender."}],
  visual:{seq:[{img:HV34_IMG.g, ms:2814},{img:HV34_IMG.kal, ms:2314},{img:HV34_IMG.h, ms:7084},{img:HV34_IMG.i, ms:1800}]}}}
  ],

/* ============================== ENGLISH ============================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · Saturday, 9:15 am",
  title:"A hiker with a problem on his leg",
  cta:"Next →",
  bubbles:[
   {"who": "Me", "txt": "A pharmacy in Freiburg. A man in a sun hat and hiking boots limps in, one hand on his calf."},
   {"who": "Customer", "txt": "There's a tick in there! Quick, do you have nail polish? I want to suffocate it."},
   {"who": "Customer", "txt": "A colleague of mine had Lyme disease. I haven't slept all night."}],
  visual:{seq:[{img:HV34_IMG.a, ms:4234},{img:HV34_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Scene 2 · Tick in the calf · very agitated",
  title:"Mr Kaltenbach talks without a pause. Choose the three questions that decide things now.",
  scene:HV34_IMG.b,
  hint:"Questions left: {n}.",
  pick:3,
  goodVal:10,
  okH:"The right questions",
  badH:"Important questions missing",
  questions:[
   {"q": "How long has the tick been in your skin?", "a": "\"Since yesterday afternoon, from hiking.\"", "val": 15},
   {"q": "Have you already tried anything yourself?", "a": "\"Olive oil, this morning. It's still stuck.\"", "val": 15},
   {"q": "Have you been vaccinated against TBE?", "a": "\"No. Do I need the jab right now?\"", "val": 10},
   {"q": "In which forest did you go hiking?", "a": "\"Up on the Schauinsland. Wonderful view.\"", "val": 0},
   {"q": "Did your colleague have a rash too?", "a": "\"No idea. He talks about nothing else.\"", "val": 0},
   {"q": "Were you on your own or with a group?", "a": "\"With my hiking group. Why?\"", "val": 0}],
  expl:"The duration tells me how urgent removal is. His own attempt tells me there is still oil on the spot. And vaccination matters because Freiburg is a risk area for tick-borne encephalitis (TBE). But a vaccination no longer helps against yesterday's bite."}},

 {mech:"shelf",data:{kicker:"Scene 3 · Mr Kaltenbach, 52 · wants to suffocate the tick",
  merk:{"k": "What I know", "z": [["Tick", "since yesterday afternoon, stuck", 1], ["Tried", "olive oil, this morning"], ["General", "no fever"], ["TBE vaccination", "none"]]},
  title:"He demands nail polish. What do I give him?",
  hint:"He rolls down his sock. A small dark tick sits in his calf, the skin around it shiny with oil.",
  visual:{seq:[{img:HV34_IMG.c, ms:1800},{img:HV34_IMG.zecke, ms:1800}]},
  wer:"Customer",
  boxes:[
   {"n": "Tick tweezers", "s": "stainless steel, fine tip", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "Me? All right. But you'll stay with me, yes?", "h": "Quick and correct", "x": "Borrelia bacteria usually take hours to move from the tick into the body. Every hour counts. With calm guidance he pulls it out himself, right here."},
   {"n": "Tick card", "s": "plastic, credit card size", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "I'll put it in my wallet. Maybe I'll dare to do it at home.", "h": "Usable, but not the first choice", "x": "The card is suitable too and good for his backpack. But his calf is still oily. With fine tweezers he can grip the tick precisely, right above the skin."},
   {"n": "Nail polish, clear", "s": "cosmetics, from the next shelf", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "That's what I said! You just have to cut off its air.", "gefahr": true, "schaden": "The irritated tick releases even more saliva into the wound. It stays in until the evening, and the risk rises with every hour.", "h": "The myth won", "x": "Polish, oil and glue irritate the tick. It may release more infectious saliva, and valuable time passes until it lets go."},
   {"n": "Betaisodona Lösung", "s": "wound disinfectant, povidone-iodine", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "And the tick? It's swimming in it now.", "h": "Right, but only afterwards", "x": "The spot is disinfected once the tick is out. Before that, it won't make the tick let go."},
   {"n": "Fenistil Gel", "s": "anti-itch gel, dimetindene", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "It doesn't itch at all. Something is STUCK there!", "h": "For a bite, not for a guest", "x": "If the spot itches later, the gel can help. Today only one thing counts: the tick has to come out."},
   {"n": "Anti Brumm Zecken Stopp", "s": "spray that protects against ticks", "col": "#16B8A6", "p": 5, "tr": -4, "echo": "Couldn't you have told me that yesterday?", "h": "One day too late", "x": "The spray keeps ticks away before they bite. This one is already in. For his next hike it is a good idea."}]}},

 {mech:"sequence",data:{kicker:"Scene 4 · Consultation room · Mr Kaltenbach is holding the tweezers",
  title:"I guide him. Put the steps in the right order.",
  scene:HV34_IMG.d,
  hint:"",
  okH:"The tick is out",
  badH:"The order isn't right yet",
  steps:[
   "Sit down, put the leg up and point a light at the spot",
   "Gently dab off the oil with a dry cloth",
   "Grip the tick with the tweezers close to the skin",
   "Pull it out slowly and straight, without twisting",
   "Clean the bite with wound disinfectant",
   "Wash hands and write the date in the calendar"],
  expl:"Close to the skin means gripping the head, not the full body. Squeezing the body presses saliva into the wound. He needs the date because the next six weeks matter."}},

 {mech:"gespraech",data:{kicker:"Scene 5 · The tick is out, a black dot remains in the skin",
  merk:{"k": "What I know", "z": [["Tick", "removed about 18 hours after the bite"], ["Spot", "black dot, redness 1 cm"], ["General", "no fever"]]},
  title:"What do I say to his plan?",
  hint:"\"The head is still in there!\" cries Mr Kaltenbach. \"Then I'll take antibiotics right away. My neighbour has some doxycycline left, half a pack.\"",
  visual:{seq:[{img:HV34_IMG.pinz, ms:1800},{img:HV34_IMG.e, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"No antibiotics just in case, please. The dot is harmless, your skin sheds it.\"",p:45,tr:8,ok:true,img:HV34_IMG.talk,a:"\"Really harmless? You wouldn't believe what you read on the internet.\"",h:"Clear about \"just in case\"",x:"Only a small share of bites leads to Lyme disease, so nobody is treated as a precaution. The black dot is a remnant of the mouthparts and does not transmit Borrelia. Digging in the wound does more harm."},
   {t:"\"Only your GP can decide on that. Ask him on Monday whether he'll prescribe some.\"",p:15,tr:-2,img:HV34_IMG.upset,a:"\"On Monday, fine. And until then I sit here trembling?\"",h:"Formally right, medically open",x:"Only a doctor can prescribe, that is true. But your answer sounds as if he needs a prescription. He goes home with the fear you could have taken away."},
   {t:"\"Doxycycline is the right drug, actually. Take it for a few days as a precaution.\"",p:0,tr:-30,img:HV34_IMG.happy,a:"\"You see, my neighbour knows his stuff!\"",h:"Right name, wrong way",x:"Doxycycline is used for Lyme disease, but only after a diagnosis, at a fixed dose and duration. A few days on suspicion give no reliable protection, and the false calm is more dangerous than the bite.",gefahr:true,schaden:"He takes someone else's antibiotic, without a doctor and for too short a time. He feels protected and never looks at the spot again."},
   {t:"\"Send the tick to a laboratory. Then we'll know whether you are going to need any.\"",p:10,tr:-4,img:HV34_IMG.talk,a:"\"To a lab! Finally someone who takes this seriously.\"",h:"Sounds thorough, doesn't help",x:"Even if the tick carries Borrelia, that does not mean he is infected. A positive result frightens him, a negative one makes him careless. What counts is his skin."}]}},

 {mech:"gespraech",data:{kicker:"Scene 6 · Redness around the bite, about the size of a fingernail",
  merk:{"k": "What I know", "z": [["Redness", "1 cm, since this morning"], ["Bite", "yesterday afternoon"], ["TBE vaccination", "none"]]},
  title:"How do I explain the redness?",
  hint:"He bends over his leg and turns pale. \"It's all red there. That's it, isn't it, that Lyme rash!\"",
  visual:{seq:[{img:HV34_IMG.f, ms:1800},{img:HV34_IMG.roet, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"Small and early is normal. If it grows within six weeks, please see a doctor.\"",p:35,tr:8,ok:true,img:HV34_IMG.happy,a:"He breathes out. \"Six weeks. Fine, I'll take a photo every Sunday.\"",h:"Reassured and still alert",x:"The Lyme rash appears only after days to weeks, spreads and reaches at least five centimetres. Fever, headache or aching limbs during this time are also a reason to see a doctor, because he is not vaccinated."},
   {t:"\"That's perfectly normal. Keep an eye on it for a week, and then you're in the clear.\"",p:15,tr:-2,img:HV34_IMG.happy,a:"\"Just a week? Then I'll soon be done.\"",h:"Rightly reassured, all-clear too early",x:"Today's redness is harmless. But a Lyme rash may only appear in the third or fourth week, and by then he is no longer looking."},
   {t:"\"That's only irritation. You need to see a doctor only if you can see a ring.\"",p:0,tr:-30,img:HV34_IMG.neutral,a:"\"A ring. Got it, I'll recognise that.\"",h:"Described too precisely",x:"Not every Lyme rash has a ring. What matters is that the redness grows. With your description he misses exactly the form that is not in the textbook.",gefahr:true,schaden:"Three weeks later an evenly red patch is growing, without a ring. He keeps waiting, and the Lyme disease stays untreated."},
   {t:"\"That could well be it. Please show it to the doctor on call before the day is out.\"",p:5,tr:-4,img:HV34_IMG.upset,a:"\"I knew it!\" He reaches for his hat.",h:"Confirmed his fear",x:"A Lyme rash one day after the bite is very unlikely. Today the doctor would send him home with the same advice: keep watching."}]}},

 {mech:"comic",data:{kicker:"Scene 7 · Six weeks later",
  title:"Six photos",
  cta:"Done →",
  bubbles:[
   {"who": "Me", "txt": "Sunday evening: Mr Kaltenbach photographs his calf with a ruler next to it. Six Sundays are marked on the calendar."},
   {"who": "Me", "txt": "Six weeks later he is back in the pharmacy, in long trousers, his socks pulled up over them."},
   {"who": "Customer", "txt": "Six photos, no rash. And I've already started the vaccination."},
   {"who": "Me", "txt": "Two men from the hiking group are waiting behind him. Mr Kaltenbach: \"These two need tweezers like that as well.\""},
   {"who": "Me", "txt": "He wanted nail polish. What helped were tweezers and a calendar."}],
  visual:{seq:[{img:HV34_IMG.g, ms:2695},{img:HV34_IMG.kal, ms:2195},{img:HV34_IMG.h, ms:6676},{img:HV34_IMG.i, ms:1800}]}}}
  ],

/* ============================== العربية ============================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · السبت، الساعة 9:15",
  title:"متنزّه ومشكلة في ساقه",
  cta:"التالي ←",
  bubbles:[
   {"who": "أنا", "txt": "صيدلية في Freiburg. يدخل رجل يعرج، على رأسه قبعة شمس وفي قدميه حذاء مشي، ويده على ساقه."},
   {"who": "الزبون", "txt": "في ساقي قرادة! بسرعة، هل عندك طلاء أظافر؟ أريد أن أخنقها."},
   {"who": "الزبون", "txt": "زميلي أصيب بداء لايم (Borreliose). لم أنم طوال الليل."}],
  visual:{seq:[{img:HV34_IMG.a, ms:4098},{img:HV34_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"المشهد 2 · قرادة في الساق · متوتر جداً",
  title:"السيد Kaltenbach يتكلم بلا توقف. اختر الأسئلة الثلاثة التي تحسم الأمر الآن.",
  scene:HV34_IMG.b,
  hint:"الأسئلة المتبقية: {n}.",
  pick:3,
  goodVal:10,
  okH:"الأسئلة الصحيحة",
  badH:"تنقص أسئلة مهمة",
  questions:[
   {"q": "منذ متى والقرادة في جلدك؟", "a": "«منذ عصر أمس، بعد نزهة في الغابة.»", "val": 15},
   {"q": "هل جرّبتَ شيئاً بنفسك؟", "a": "«زيت الزيتون صباح اليوم، وما زالت عالقة.»", "val": 15},
   {"q": "هل أنت مطعَّم ضد FSME؟", "a": "«لا. هل أحتاج إلى الإبرة الآن فوراً؟»", "val": 10},
   {"q": "في أي غابة كنت تتنزّه؟", "a": "«على جبل Schauinsland. المنظر رائع.»", "val": 0},
   {"q": "هل ظهر طفح عند زميلك؟", "a": "«لا أعرف، لكنه لا يتكلم إلا عن مرضه.»", "val": 0},
   {"q": "هل كنت وحدك أم مع رفاق؟", "a": "«مع مجموعة المشي. لماذا؟»", "val": 0}],
  expl:"المدة تخبرني كم هي عاجلة إزالة القرادة. ومحاولته تخبرني أن الزيت ما زال على الجلد. والتطعيم مهم لأن Freiburg منطقة خطر لالتهاب الدماغ المنقول بالقراد (FSME)، لكنه لا يفيد بعد لدغة الأمس."}},

 {mech:"shelf",data:{kicker:"المشهد 3 · السيد Kaltenbach، ‏52 عاماً · يريد أن يخنق القرادة",
  merk:{"k": "ما أعرفه", "z": [["القرادة", "منذ عصر أمس، عالقة", 1], ["ما جرّبه", "زيت الزيتون صباح اليوم"], ["الحالة العامة", "بلا حمّى"], ["تطعيم FSME", "لا يوجد"]]},
  title:"يطلب طلاء أظافر. ماذا أعطيه؟",
  hint:"يُنزل جوربه. في ساقه قرادة صغيرة داكنة، والجلد حولها يلمع من الزيت.",
  visual:{seq:[{img:HV34_IMG.c, ms:1800},{img:HV34_IMG.zecke, ms:1800}]},
  wer:"الزبون",
  boxes:[
   {"n": "ملقط القراد (Zeckenpinzette)", "s": "فولاذ، برأس رفيع", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "أنا بنفسي؟ حسناً، لكن ابقَ معي.", "h": "سريع وصحيح", "x": "بكتيريا البوريليا (Borrelien) تحتاج غالباً إلى ساعات حتى تنتقل إلى الجسم. كل ساعة مهمة. وبتوجيه هادئ يسحب القرادة بنفسه هنا والآن."},
   {"n": "بطاقة القراد (Zeckenkarte)", "s": "بلاستيك، بحجم بطاقة البنك", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "أضعها في محفظتي. ربما أجرؤ في البيت.", "h": "مفيدة، لكنها ليست الخيار الأول", "x": "البطاقة مناسبة أيضاً، وجيدة لحقيبة الظهر. لكن ساقه ما زالت مليئة بالزيت. وبالملقط الرفيع يمسك القرادة بدقة قرب الجلد."},
   {"n": "طلاء أظافر شفاف (Nagellack)", "s": "تجميل، من الرف المجاور", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "هذا ما قلته! يكفي أن نقطع عنها الهواء.", "gefahr": true, "schaden": "القرادة المتهيّجة تفرز لعاباً أكثر في الجرح. وتبقى عالقة حتى المساء، والخطر يزداد مع كل ساعة.", "h": "انتصرت الخرافة", "x": "الطلاء والزيت والصمغ تهيّج القرادة، فقد تفرز لعاباً معدياً أكثر، ويضيع وقت ثمين إلى أن تترك الجلد."},
   {"n": "Betaisodona Lösung", "s": "مطهّر جروح، بوفيدون يود", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "والقرادة؟ صارت تسبح فيه.", "h": "صحيح، لكن بعد ذلك", "x": "يُعقَّم المكان بعد خروج القرادة. أما قبل ذلك فلن تترك الجلد بسببه."},
   {"n": "Fenistil Gel", "s": "جل للحكة، ديميتيندين", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "لا توجد حكة أصلاً. هناك شيء عالق!", "h": "للدغة، لا لضيف عالق", "x": "إذا حكّه المكان لاحقاً فقد يفيد الجل. أما اليوم فالمهم شيء واحد: أن تخرج القرادة."},
   {"n": "Anti Brumm Zecken Stopp", "s": "بخاخ للوقاية من القراد", "col": "#16B8A6", "p": 5, "tr": -4, "echo": "ألم يكن بإمكانك أن تخبرني بهذا أمس؟", "h": "متأخر يوماً كاملاً", "x": "البخاخ يُبعد القراد قبل اللدغة. أما هذه فعالقة منذ أمس. وهو فكرة جيدة للرحلة القادمة."}]}},

 {mech:"sequence",data:{kicker:"المشهد 4 · غرفة الاستشارة · السيد Kaltenbach يمسك الملقط",
  title:"أوجّهه خطوة خطوة. رتّب الخطوات ترتيباً صحيحاً.",
  scene:HV34_IMG.d,
  hint:"",
  okH:"خرجت القرادة",
  badH:"الترتيب ليس صحيحاً بعد",
  steps:[
   "يجلس ويرفع ساقه ويوجّه الضوء إلى المكان",
   "يمسح الزيت برفق بقطعة قماش جافة",
   "يمسك القرادة بالملقط قريباً جداً من الجلد",
   "يسحبها ببطء وباستقامة دون أن يلفّها",
   "ينظف مكان اللدغة بمطهّر للجروح",
   "يغسل يديه ويكتب التاريخ في التقويم"],
  expl:"الإمساك قرب الجلد يعني الإمساك بالرأس لا بالجسم الممتلئ. فمن يضغط على الجسم يدفع اللعاب إلى الجرح. والتاريخ مهم لأن الأسابيع الستة القادمة هي فترة المراقبة."}},

 {mech:"gespraech",data:{kicker:"المشهد 5 · خرجت القرادة، وبقيت نقطة سوداء في الجلد",
  merk:{"k": "ما أعرفه", "z": [["القرادة", "أُزيلت بعد نحو 18 ساعة من اللدغة"], ["المكان", "نقطة سوداء واحمرار 1 سم"], ["الحالة العامة", "بلا حمّى"]]},
  title:"ماذا أقول عن خطته؟",
  hint:"يصيح السيد Kaltenbach: «الرأس ما زال في الداخل! سآخذ مضاداً حيوياً فوراً. عند جاري نصف علبة دوكسيسيكلين (Doxycyclin).»",
  visual:{seq:[{img:HV34_IMG.pinz, ms:1800},{img:HV34_IMG.e, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«لا مضاد حيوياً للاحتياط. النقطة غير ضارة، والجلد يطردها.»",p:45,tr:8,ok:true,img:HV34_IMG.talk,a:"«غير ضارة حقاً؟ لو تعرف ماذا يكتبون على الإنترنت.»",h:"موقف واضح من «الاحتياط»",x:"نسبة صغيرة فقط من اللدغات تؤدي إلى داء لايم، ولذلك لا يُعالَج أحد للاحتياط. والنقطة السوداء بقايا من فم القرادة ولا تنقل البوريليا. أما الحفر في الجرح فضرره أكبر."},
   {t:"«هذا قرار طبيبك وحده. اسأله يوم الاثنين إن كان سيكتب لك وصفة.»",p:15,tr:-2,img:HV34_IMG.upset,a:"«يوم الاثنين، حسناً. وحتى ذلك الحين أبقى خائفاً؟»",h:"صحيح شكلاً، وبلا جواب علمي",x:"الوصفة يكتبها الطبيب وحده، هذا صحيح. لكن جوابك يوحي بأنه يحتاج إليها. فيعود إلى بيته بخوف كان بإمكانك أن تزيله."},
   {t:"«الدوكسيسيكلين هو الدواء المناسب. خذه بضعة أيام للاحتياط.»",p:0,tr:-30,img:HV34_IMG.happy,a:"«أرأيت؟ جاري يفهم في هذه الأمور!»",h:"الاسم صحيح والطريق خاطئ",x:"يُستعمل الدوكسيسيكلين في داء لايم، لكن بعد التشخيص وبجرعة ومدة محددتين. بضعة أيام بناءً على الظن لا تحمي حماية مؤكدة، والاطمئنان الكاذب أخطر من اللدغة.",gefahr:true,schaden:"يأخذ مضاداً حيوياً ليس له، بلا طبيب ولمدة قصيرة. فيشعر بالأمان ولا ينظر إلى المكان بعد ذلك."},
   {t:"«أرسل القرادة إلى المختبر، وعندها نعرف إن كنت تحتاج إليه.»",p:10,tr:-4,img:HV34_IMG.talk,a:"«إلى المختبر! أخيراً شخص يأخذ الأمر بجدية.»",h:"يبدو دقيقاً ولا يفيد",x:"حتى لو كانت القرادة تحمل البوريليا، فهذا لا يعني أنه أصيب. النتيجة الإيجابية تخيفه، والسلبية تجعله يهمل المراقبة. المهم هو جلده."}]}},

 {mech:"gespraech",data:{kicker:"المشهد 6 · احمرار حول اللدغة بحجم ظفر الإصبع",
  merk:{"k": "ما أعرفه", "z": [["الاحمرار", "1 سم، منذ صباح اليوم"], ["اللدغة", "عصر أمس"], ["تطعيم FSME", "لا يوجد"]]},
  title:"كيف أشرح له هذا الاحمرار؟",
  hint:"ينحني نحو ساقه ويشحب وجهه. «كل شيء أحمر هنا. هذه هي الحمامى المهاجرة (Wanderröte)، أليس كذلك؟»",
  visual:{seq:[{img:HV34_IMG.f, ms:1800},{img:HV34_IMG.roet, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«احمرار صغير الآن أمر طبيعي. إن اتسع خلال ستة أسابيع فراجع الطبيب.»",p:35,tr:8,ok:true,img:HV34_IMG.happy,a:"يتنفس الصعداء. «ستة أسابيع. حسناً، سألتقط صورة كل يوم أحد.»",h:"طمأنته وأبقيته منتبهاً",x:"الحمامى المهاجرة تظهر بعد أيام إلى أسابيع، وتتسع حتى تبلغ خمسة سنتيمترات على الأقل. والحمّى أو الصداع أو آلام الأطراف في هذه المدة تستدعي الطبيب أيضاً، لأنه غير مطعَّم."},
   {t:"«هذا طبيعي تماماً. راقب المكان أسبوعاً واحداً، وبعدها ينتهي الموضوع كله.»",p:15,tr:-2,img:HV34_IMG.happy,a:"«أسبوع فقط؟ إذن سأرتاح قريباً.»",h:"طمأنة صحيحة ونهاية مبكرة",x:"احمرار اليوم غير مقلق. لكن الحمامى المهاجرة قد لا تظهر إلا في الأسبوع الثالث أو الرابع، وعندها لن يكون منتبهاً."},
   {t:"«هذا تهيّج فقط. لا تحتاج إلى الطبيب إلا إذا رأيت حلقة حول اللدغة.»",p:0,tr:-30,img:HV34_IMG.neutral,a:"«حلقة. فهمت، سأعرفها.»",h:"وصف أضيق من اللازم",x:"ليست كل حمامى مهاجرة على شكل حلقة. المهم أن الاحمرار يتسع. وبوصفك هذا سيغفل عن الشكل الذي لا يشبه صور الكتب.",gefahr:true,schaden:"بعد ثلاثة أسابيع تتسع بقعة حمراء متجانسة بلا حلقة. فيواصل الانتظار، ويبقى داء لايم بلا علاج."},
   {t:"«قد تكون هي فعلاً. اعرض المكان على طبيب المناوبة اليوم من فضلك.»",p:5,tr:-4,img:HV34_IMG.upset,a:"«كنت أعرف!» ويمد يده إلى قبعته.",h:"أكدتَ خوفه",x:"ظهور الحمامى المهاجرة بعد يوم واحد من اللدغة بعيد الاحتمال جداً. والطبيب سيعيده اليوم إلى بيته بالنصيحة نفسها: راقب المكان."}]}},

 {mech:"comic",data:{kicker:"المشهد 7 · بعد ستة أسابيع",
  title:"ست صور",
  cta:"انتهى ←",
  bubbles:[
   {"who": "أنا", "txt": "مساء الأحد: يصوّر السيد Kaltenbach ساقه وبجانبها مسطرة. وعلى التقويم ستة أيام أحد معلّمة."},
   {"who": "أنا", "txt": "بعد ستة أسابيع يعود إلى الصيدلية ببنطال طويل، وجورباه فوق طرفيه."},
   {"who": "الزبون", "txt": "ست صور ولا بقعة. وبدأتُ التطعيم أيضاً."},
   {"who": "أنا", "txt": "خلفه رجلان من مجموعة المشي ينتظران. السيد Kaltenbach: «هذان أيضاً يحتاجان إلى ملقط مثله.»"},
   {"who": "أنا", "txt": "أراد طلاء أظافر، فنفعه ملقط وتقويم."}],
  visual:{seq:[{img:HV34_IMG.g, ms:2253},{img:HV34_IMG.kal, ms:1753},{img:HV34_IMG.h, ms:4908},{img:HV34_IMG.i, ms:1800}]}}}
  ]
};


/* =====================================================================
   Modell-Schritt M02 (eingebaut 02.01.2027, Ammar: «اربط النماذج بالمراحل»):
   ersetzt Schritt 4 (sequence), gleiche Punktzahl. Motor js/modell_engine.js wird nur fuer diesen Schritt geladen.
   Texte vorlaeufig aus dem abgenommenen Fall abgeleitet (HV-Tisch kann sie spaeter ersetzen).
===================================================================== */
(function(){
/* M02 · hv_34 Schritt 4 · vorläufige Texte aus der abgenommenen Reihenfolge abgeleitet; HV-Tisch schreibt die endgültigen. */
var DATA_ZECKE={
de:{modell:"zecke", kicker:"Szene 4 · Beratungsraum · Herr Kaltenbach hält die Pinzette", title:"Er entfernt die Zecke selbst. Ich führe seine Hand.", wer:"Kunde", p:30,
 teile:[
  {name:"Licht", say:"Tippe auf die Lampe: Bein hochlegen, Licht auf die Stelle.", hello:{k:"Jetzt? Hier? Mir ist ganz schlecht."}},
  {name:"Öl weg", say:"Wisch mit dem Tuch über die Stelle, bis das Öl weg ist.", hello:{k:"Ich habe extra Öl draufgetan, damit sie erstickt."}},
  {name:"Fassen", say:"Zieh die Pinzette an den Kopf der Zecke, dicht über der Haut.", hello:{k:"Wo genau soll ich packen?"}},
  {name:"Ziehen", say:"Zieh langsam und gerade nach oben.", hello:{k:"Und jetzt drehen, oder? Das sagt doch jeder."}},
  {name:"Spray", say:"Tippe auf das Spray: Einstichstelle desinfizieren.", hello:{k:"Ist sie raus? Ganz raus?"}},
  {name:"Kalender", say:"Tippe auf den Kalender: Hände waschen, Datum notieren.", hello:{k:"Wozu brauche ich das Datum?"}}],
 lichtOk:"Bein hoch, Licht an. Jetzt sieht man sie gut.", oelOk:"Das Öl ist weg. Die Pinzette rutscht nicht mehr.",
 fassOk:{k:"Hab sie."}, gequetscht:{k:"Oh, sie ist ganz dick geworden!", i:"Nicht den Körper drücken. Dicht über der Haut fassen, am Kopf."},
 schief:{k:"Au, das hat gezogen.", i:"Gerade nach oben ziehen, nicht zur Seite und nicht drehen."},
 ziehOk:"Draußen. Ein kleiner schwarzer Punkt bleibt in der Haut.", desiOk:"Stelle desinfiziert.",
 kalOk:{k:"Samstag. Sechs Wochen lang schaue ich jeden Tag hin."},
 zeig:"Zeig mir die Bewegung", okH:"Zecke ist draußen",
 expl:'<ul class="md-li"><li>Licht und Ruhe zuerst, Öl vorher abtupfen.</li><li>Dicht an der Haut fassen heißt: den Kopf greifen, nicht den vollen Körper. Wer den Körper quetscht, drückt Speichel in die Wunde.</li><li>Langsam und gerade herausziehen, ohne zu drehen.</li><li>Desinfizieren, Hände waschen, Datum notieren: Die nächsten sechs Wochen zählen.</li></ul>',
 skip:"Diesen Schritt überspringen", skipH:"Übersprungen · 0 Punkte", nochmal:"Noch einmal",
 hinweis:"M02 · hv_34, Schritt 4 (ersetzt die Reihenfolge). Vorläufige Zeichnung und Texte."},
en:{modell:"zecke", kicker:"Scene 4 · Consultation room · Mr Kaltenbach holds the tweezers", title:"He removes the tick himself. I guide his hand.", wer:"Customer", p:30,
 teile:[
  {name:"Light", say:"Tap the lamp: leg up, light on the spot.", hello:{k:"Now? Here? I feel sick."}},
  {name:"Oil off", say:"Wipe the spot with the tissue until the oil is gone.", hello:{k:"I put oil on it so it suffocates."}},
  {name:"Grip", say:"Move the tweezers to the tick's head, close to the skin.", hello:{k:"Where exactly do I grab it?"}},
  {name:"Pull", say:"Pull slowly and straight up.", hello:{k:"And now twist, right? Everyone says so."}},
  {name:"Disinfect", say:"Tap the spray: disinfect the bite site.", hello:{k:"Is it out? Completely?"}},
  {name:"Calendar", say:"Tap the calendar: wash hands, note the date.", hello:{k:"Why do I need the date?"}}],
 lichtOk:"Leg up, light on. Now you can see it clearly.", oelOk:"The oil is gone. The tweezers no longer slip.",
 fassOk:{k:"Got it."}, gequetscht:{k:"Oh, it has swollen up!", i:"Do not squeeze the body. Grip close to the skin, at the head."},
 schief:{k:"Ouch, that pulled.", i:"Pull straight up, not sideways and without twisting."},
 ziehOk:"Out. A small black dot stays in the skin.", desiOk:"Site disinfected.",
 kalOk:{k:"Saturday. For six weeks I will check it every day."},
 zeig:"Show me the movement", okH:"The tick is out",
 expl:'<ul class="md-li"><li>Light and calm first, dab off the oil beforehand.</li><li>Gripping close to the skin means taking the head, not the full body. Squeezing the body pushes saliva into the wound.</li><li>Pull out slowly and straight, without twisting.</li><li>Disinfect, wash hands, note the date: the next six weeks count.</li></ul>',
 skip:"Skip this step", skipH:"Skipped · 0 points", nochmal:"Once more",
 hinweis:"M02 · hv_34, step 4 (replaces the ordering). Temporary drawing and texts."},
ar:{modell:"zecke", kicker:"المشهد 4 · غرفة الاستشارة · السيد كالتنباخ يمسك الملقط", title:"يزيل القرادة بنفسه، وأنا أوجّه يده.", wer:"الزبون", p:30,
 teile:[
  {name:"الضوء", say:"انقر على المصباح: الساق مرفوعة والضوء على المكان.", hello:{k:"الآن؟ هنا؟ أشعر بالغثيان."}},
  {name:"إزالة الزيت", say:"امسح المكان بالمنديل حتى يزول الزيت.", hello:{k:"وضعت عليها زيتاً لتختنق."}},
  {name:"الإمساك", say:"اسحب الملقط إلى رأس القرادة، قريباً من الجلد.", hello:{k:"من أين أمسكها بالضبط؟"}},
  {name:"السحب", say:"اسحب ببطء وباستقامة إلى الأعلى.", hello:{k:"والآن أُديرها، صح؟ الكل يقول ذلك."}},
  {name:"التطهير", say:"انقر على البخاخ: تطهير مكان اللدغة.", hello:{k:"هل خرجت؟ خرجت كلها؟"}},
  {name:"التقويم", say:"انقر على التقويم: غسل اليدين وتسجيل التاريخ.", hello:{k:"لماذا أحتاج التاريخ؟"}}],
 lichtOk:"الساق مرفوعة والضوء مضاء. الآن تُرى بوضوح.", oelOk:"زال الزيت. الملقط لم يعد ينزلق.",
 fassOk:{k:"أمسكتها."}, gequetscht:{k:"أوه، انتفخت!", i:"لا تضغط على الجسم. أمسكها قريباً من الجلد، من الرأس."},
 schief:{k:"آه، شدّت."}, ziehOk:"خرجت. تبقى نقطة سوداء صغيرة في الجلد.", desiOk:"تم تطهير المكان.",
 kalOk:{k:"السبت. ستة أسابيع سأنظر إليها كل يوم."},
 zeig:"أرني الحركة", okH:"القرادة خرجت",
 expl:'<ul class="md-li"><li>الضوء والهدوء أولاً، وإزالة الزيت قبل البدء.</li><li>الإمساك قريباً من الجلد يعني الإمساك بالرأس لا بالجسم الممتلئ. الضغط على الجسم يدفع اللعاب إلى الجرح.</li><li>السحب ببطء وباستقامة دون إدارة.</li><li>التطهير وغسل اليدين وتسجيل التاريخ: الأسابيع الستة القادمة هي المهمة.</li></ul>',
 skip:"تخطَّ هذه الخطوة", skipH:"تم التخطي · 0 نقاط", nochmal:"مرة أخرى",
 hinweis:"M02 · hv_34، الخطوة 4 (بدل الترتيب). الرسم والنصوص مؤقتة."}};
DATA_ZECKE.ar.schief.i="اسحب مستقيماً إلى الأعلى، لا إلى الجانب ودون إدارة.";
['de','en','ar'].forEach(function(l){DATA_ZECKE[l].bilder={szene:"assets/PCG_MOD_M02_SZENE_v001.webp",licht:"assets/PCG_MOD_M02_SZENE_LICHT_v001.webp",zecke:"assets/PCG_MOD_M02_ZECKE_v001.webp",oel:"assets/PCG_MOD_M02_OEL_v001.webp",stich:"assets/PCG_MOD_M02_STICH_v001.webp",pinzette:"assets/PCG_MOD_M02_PINZETTE_v001.webp",tuch:"assets/PCG_MOD_M02_TUCH_v001.webp",spray:"assets/PCG_MOD_M02_SPRAY_v001.webp",kalender:"assets/PCG_MOD_M02_KALENDER_v001.webp"}});

  var T=TOPICS.hz_zeckenstich, K={de:'steps',en:'steps_en',ar:'steps_ar'};
  ['de','en','ar'].forEach(function(l){ var S=T[K[l]]; if(!S||!S[3]||S[3].mech!=='sequence') return;
    var D=DATA_ZECKE[l]; D.hinweis=''; S[3]={mech:'modell',data:D}; });
})();
