/* Rechtsstand und Gueltigkeit (U-207): fachlich geprueft am 24.12.2026 laut FALL_HV_37, Fachlicher Kern. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_37_ha_kopflaeuse"]={rechtsstand:"2026-12-24",gueltigBis:"2027-12-31"};
/* Quellen (aus FALL_HV_37, Fachlicher Kern):
   - RKI-Ratgeber Kopflausbefall (Epid. Bull. 1/2025)
   - ebenda
   - LGL Bayern mit Verweis auf BfArM; Gebrauchsinformation NYDA; Apotheken Umschau
   - Information Jacutin Pedicul Fluid (05/2019)
   - RKI-Ratgeber (Hill et al. 2005)
   - RKI-Ratgeber
   - Gesundheitsamt Aurich
   - RKI-Ratgeber; Kinderärzte im Netz
*/
/* =====================================================================
   HV-TISCH · CUS037 · ha_kopflaeuse · Der Feuerwehrmann
   Kopfläuse bei Emma (7), Vater schämt sich, Kind hört mit: gezielt
   behandeln, Tag 9 wiederholen, Schule informieren (§ 34 Abs. 5 IfSG).
   Inhalt: 02_Fallsammlungen/FALL_HV_37_kopflaeuse_v1.md, von Ammar
   abgenommen (24.12.2026). Wortgetreu übernommen, nur Felder umgesetzt.
   Punkte: ask3 40 · mcq 50 · sequence 30 · gespraech 45 · gespraech 35 = 200.
   mcq: 1 von höchstens 3. Gefahr: S3 C, S5 C, S6 C.
   Rechtsstand § 34 IfSG geprüft 24.12.2026, nächste Prüfung 12/2027.
   Emma spricht selbst: Comic-Blasen mit ihrem Namen, Antworten mit
   echoWer:"Emma". Keine neue Mechanik. Personen und Orte konstruiert.
   Situation (Text unter dem Bild) steht im Feld hint. Comics: Bildfolge
   im Takt der Sprechblasen.
===================================================================== */

var HV37_IMG = {
  a:"assets/PCG_SCN_CUS037_A_ENTRANCE_v001.webp",
  b:"assets/PCG_SCN_CUS037_B_COUNTER_v001.webp",
  c:"assets/PCG_SCN_CUS037_C_VIER_v001.webp",
  d:"assets/PCG_SCN_CUS037_D_ERKLAEREN_v001.webp",
  e:"assets/PCG_SCN_CUS037_E_KALENDER_v001.webp",
  f:"assets/PCG_SCN_CUS037_F_EMMA_v001.webp",
  g:"assets/PCG_SCN_CUS037_G_NACHT_BAD_v001.webp",
  h:"assets/PCG_SCN_CUS037_H_RENNT_v001.webp",
  i:"assets/PCG_SCN_CUS037_I_ZEICHNUNG_v001.webp",
  brief:"assets/PCG_DET_CUS037_01_BRIEF_v001.webp",
  kamm:"assets/PCG_DET_CUS037_02_KAMM_v001.webp",
  plan:"assets/PCG_DET_CUS037_03_PLAN_v001.webp",
  laus:"assets/PCG_DET_CUS037_04_LAUS_v001.webp",
  neutral:"assets/PCG_CU_CUS037_P04_CU-NEUTRAL_v001.webp",
  talk:"assets/PCG_CU_CUS037_P05_CU-TALK_v001.webp",
  happy:"assets/PCG_CU_CUS037_P06_CU-HAPPY_v001.webp",
  upset:"assets/PCG_CU_CUS037_P07_CU-EMBARRASSED_v001.webp"
};

TOPICS.ha_kopflaeuse = {
  persona:"feuer", cus:"CUS037",
  de:"Bitte nicht so laut.", en:"Not so loud, please.", ar:"اخفض صوتك من فضلك.",
  tag:"HV",
  banner:"assets/PCG_CARD_CUS037_v001.webp",
  sub:{de:"HV-Tisch · Kopfläuse", en:"Counter · Head lice", ar:"الكاونتر · قمل الرأس"},
  badges:[],

/* ============================== DEUTSCH ============================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Dienstag, 16:20",
  title:"Bitte nicht so laut",
  cta:"Weiter →",
  bubbles:[
   {"who": "Ich", "txt": "Eine Apotheke in Bremen. Ein kräftiger Mann hält ein Mädchen an der Hand und schaut sich um, ob jemand zuhört."},
   {"who": "Kunde, flüsternd", "txt": "Ich brauche etwas gegen … Sie wissen schon. Tierchen. Auf dem Kopf."},
   {"who": "Emma, laut", "txt": "Papa, meinst du die Läuse?"}],
  visual:{seq:[{img:HV37_IMG.a, ms:4880},{img:HV37_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Szene 2 · Brief der Schule: Läuse in der Klasse 2b",
  title:"Herr Behrens wird rot. Wähle die drei Fragen, die jetzt entscheiden.",
  visual:{seq:[{img:HV37_IMG.b, ms:1800},{img:HV37_IMG.brief, ms:1800}]},
  hint:"Fragen übrig: {n}.",
  pick:3,
  goodVal:10,
  okH:"Die richtigen Fragen gestellt",
  badH:"Wichtige Fragen fehlen",
  questions:[
   {"q": "Haben Sie bei Emma lebende Läuse gesehen?", "a": "„Ja, vorhin. Eine ist über den Kamm gelaufen.“", "val": 20},
   {"q": "Ist ihre Kopfhaut wund oder aufgekratzt?", "a": "„Ein paar rote Stellen im Nacken. Nichts offen.“", "val": 10},
   {"q": "Wer steckt zu Hause mit ihr den Kopf zusammen?", "a": "„Meine Frau und ich, beim Vorlesen.“", "val": 10},
   {"q": "Wie oft waschen Sie Emma denn die Haare?", "a": "„Jeden zweiten Tag! Was denken Sie denn?“", "val": 0},
   {"q": "Haben Sie zu Hause vielleicht ein Haustier?", "a": "„Einen Hund. Hat sie es etwa von dem?“", "val": 0},
   {"q": "Soll es ein Shampoo oder eher ein Spray sein?", "a": "„Was weg ist, ist weg. Egal wie.“", "val": 0}],
  expl:"Ein Brief der Schule allein ist noch kein Befall, erst die lebende Laus ist einer. Eine wunde Kopfhaut müsste ein Arzt ansehen. Und wer den Kopf mit ihr zusammensteckt, wird mit untersucht. Die Frage nach dem Haarewaschen verletzt nur: Läuse haben mit Sauberkeit nichts zu tun. Auch der Hund ist unschuldig."}},

 {mech:"mcq",data:{kicker:"Szene 3 · Herr Behrens, 41 · Emma, 7",
  merk:{"k": "Was ich weiß", "z": [["Emma", "lebende Läuse, Kopfhaut nicht offen", 1], ["Haare", "lang und dicht"], ["Eltern", "kein Jucken, noch nicht abgesucht"]]},
  title:"Was gebe ich ihm mit?",
  hint:"„Geben Sie mir gleich vier Packungen“, sagt er. „Für meine Frau, für mich, für Oma auch. Dann ist Ruhe.“",
  scene:HV37_IMG.c,
  wer:"Kunde",
  seconds:60,
  timeoutH:"Zeit abgelaufen",
  timeoutX:"Behandelt wird, wer Läuse hat. Emma bekommt das Mittel, alle anderen werden abgesucht.",
  options:[
   {t:"Ein Dimeticon-Mittel und Läusekamm für Emma, alle anderen heute Abend absuchen",p:50,tr:8,ok:true,echo:"Nur Emma? Und wenn bei mir auch etwas krabbelt?",h:"Gezielt statt gießkannenweise",x:"Behandelt wird, wer lebende Läuse hat. Alle anderen werden zwei Wochen lang möglichst täglich abgesucht. Findet er bei jemandem eine Laus, bekommt auch der das Mittel."},
   {t:"Vier Packungen Dimeticon-Mittel, damit gleich die ganze Familie behandelt werden kann",p:20,tr:-2,echo:"Sehr gut. Lieber zu viel als zu wenig.",h:"Viel verkauft, wenig geschützt",x:"Das Mittel schützt nicht zuverlässig vor Ansteckung. Ohne Fund mitbehandelt wird nur bei sehr engem Kontakt, nicht pauschal die ganze Familie samt Oma. Und weil alle behandelt sind, sucht niemand mehr nach."},
   {t:"Ein Dimeticon-Mittel für Emma, das mit warmer Föhnluft schneller und besser wirkt",p:0,tr:-30,echo:"Wärme, klar. Das mögen die Biester nicht.",h:"Öl und Hitze",x:"Viele Mittel mit Dimeticon sind entzündlich, mehrere Gebrauchsinformationen warnen vor Feuer und Hitze. Der Föhn ist auch ohne Mittel keine Hilfe, denn er tötet Läuse nicht zuverlässig.",gefahr:true,schaden:"Das Mittel auf Emmas Haaren fängt am heißen Föhn Feuer. Sie erleidet Verbrennungen an Kopf und Hals."},
   {t:"Einen Läusekamm und Haarspülung, denn gründliches Auskämmen reicht schon völlig aus",p:10,tr:-4,echo:"Nur kämmen? Bei diesen Haaren?",h:"Halbe Behandlung",x:"Nasses Auskämmen gehört unbedingt dazu. Allein machte es in einer Studie aber nur gut die Hälfte der Kinder läusefrei. Zusammen mit dem Mittel klappt es deutlich besser."}]}},

 {mech:"sequence",data:{kicker:"Szene 4 · Emma darf die Uhr stoppen",
  title:"Ich erkläre den Ablauf. Bring die Schritte in die richtige Reihenfolge.",
  visual:{seq:[{img:HV37_IMG.d, ms:1800},{img:HV37_IMG.kamm, ms:1800}]},
  hint:"",
  okH:"So klappt es heute Abend",
  badH:"Die Reihenfolge stimmt noch nicht",
  steps:[
   "Das Mittel auf trockenem Haar verteilen, bis alles nass ist",
   "So lange einwirken lassen, wie es die Packung vorgibt",
   "Strähne für Strähne mit dem Läusekamm durchkämmen",
   "Die Haare mit normalem Shampoo gründlich auswaschen",
   "Haarspülung auftragen und noch einmal nass auskämmen",
   "Kamm und Bürsten in heißer Seifenlauge reinigen"],
  expl:"Nasses Haar verdünnt das Mittel, zu wenig Mittel lässt Läuse übrig, und zu kurz ist einer der häufigsten Fehler. Bei langen, dichten Haaren braucht er mehr davon. Danach an der Luft trocknen lassen."}},

 {mech:"gespraech",data:{kicker:"Szene 5 · Er packt schon ein",
  merk:{"k": "Was ich weiß", "z": [["Heute", "Tag 1, erste Behandlung"], ["Läuseeier", "Larven schlüpfen bis etwa Tag 8", 1], ["Schicht", "24 Stunden Dienst ab Donnerstag"]]},
  title:"Reicht einmal?",
  hint:"„Heute Abend einmal, und morgen ist der Spuk vorbei“, sagt Herr Behrens. „Am Donnerstag habe ich Dienst auf der Wache.“",
  scene:HV37_IMG.e,
  wer:"Kunde",
  options:[
   {t:"„Nein, an Tag neun noch einmal. Dazwischen und danach kämmen Sie sie nass aus.“",p:45,tr:8,ok:true,img:HV37_IMG.talk,a:"Er holt das Handy heraus. „Tag neun. Das trage ich mir als Einsatz ein.“",h:"Den Kreislauf unterbrochen",x:"Das Mittel erwischt nicht alle Eier. Bis etwa Tag acht schlüpfen Larven, ab Tag elf können junge Läuse selbst Eier legen. Genau dazwischen liegt die zweite Behandlung. Tag acht oder zehn gehen auch."},
   {t:"„Nein, in vier Wochen noch einmal. Bis dahin sind auch die letzten Eier geschlüpft.“",p:15,tr:-2,img:HV37_IMG.neutral,a:"„Vier Wochen. Gut, das ist ja noch lange hin.“",h:"Richtig wiederholt, zu spät",x:"Dass eine zweite Behandlung nötig ist, stimmt. Aber nach vier Wochen haben die nachgeschlüpften Läuse längst neue Eier gelegt, und alles beginnt von vorn."},
   {t:"„Ja, einmal genügt. Das Mittel tötet die Läuse und auch alle ihre Eier zuverlässig.“",p:0,tr:-30,img:HV37_IMG.happy,a:"„Wunderbar. Dann ist das Thema durch.“",h:"Zu früh Entwarnung gegeben",x:"Kein Mittel tötet sicher alle Eier. Die vergessene zweite Behandlung ist einer der häufigsten Gründe, warum Läuse wiederkommen.",gefahr:true,schaden:"Nach einer Woche schlüpfen neue Läuse. Drei Wochen später juckt es wieder, bei Emma, ihren Eltern und der halben Klasse."},
   {t:"„Nein, machen Sie es lieber jeden Abend, eine Woche lang. Dann ist alles sicher weg.“",p:5,tr:-4,img:HV37_IMG.neutral,echoWer:"Emma",a:"Emma stöhnt. „Jeden Abend? Eine ganze Woche?“",h:"Viel Arbeit am falschen Tag",x:"Tägliches Behandeln kann die Kopfhaut reizen und bringt nichts, solange die Eier noch geschlossen sind. Und nach sieben Tagen hört er genau dann auf, wenn die letzten Larven schlüpfen."}]}},

 {mech:"gespraech",data:{kicker:"Szene 6 · Emma zupft ihren Vater am Ärmel",
  merk:{"k": "Was ich weiß", "z": [["Emma", "hört jedes Wort"], ["Schule", "weiß noch nichts", 1], ["Behandlung", "heute Abend"]]},
  title:"Was sage ich, wenn beide zuhören?",
  hint:"„Papa, bin ich schmutzig?“, fragt Emma leise. Herr Behrens beugt sich zu mir: „Muss die Schule das wissen? Wir sagen einfach, sie hat Bauchweh.“",
  visual:{seq:[{img:HV37_IMG.plan, ms:1800},{img:HV37_IMG.f, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Läuse mögen saubere Haare genauso. Sagen Sie es der Schule, morgen darf sie hin.“",p:35,tr:8,ok:true,img:HV37_IMG.happy,echoWer:"Emma",a:"Emma richtet sich auf. „Dann haben die einen guten Geschmack.“",h:"Beiden geantwortet",x:"Emma braucht den ersten Satz, ihr Vater den zweiten. Eltern müssen die Schule informieren (§ 34 Abs. 5 Infektionsschutzgesetz), damit auch andere nachsehen. Nach der ersten richtigen Behandlung darf sie wieder in den Unterricht."},
   {t:"„Das ist nicht schlimm, Emma. Bleib einfach zu Hause, bis alles wieder vorbei ist.“",p:15,tr:-2,img:HV37_IMG.neutral,echoWer:"Emma",a:"„Aber am Freitag ist doch unser Klassenfest!“",h:"Lieb gesagt, unnötig streng",x:"Der Trost kommt an. Aber zweieinhalb Wochen Schule zu verpassen ist nicht nötig, und für ein Kind fühlt es sich an wie eine Strafe."},
   {t:"„Die Schule muss das nicht wissen. Sonst zeigen dort nur alle mit dem Finger auf sie.“",p:0,tr:-30,img:HV37_IMG.talk,a:"Er nickt erleichtert. Emma schaut auf ihre Schuhe.",h:"Geheimnis statt Hilfe",x:"Du hast Emma gerade bestätigt, dass sie sich schämen muss. Und ohne Nachricht an die Schule wandern die Läuse weiter und kommen zurück.",gefahr:true,schaden:"Niemand sucht in der Klasse nach. Zwei Wochen später steckt sich Emma bei ihrer besten Freundin wieder an."},
   {t:"„Das bespreche ich lieber mit Ihnen allein. Emma kann ja so lange dort drüben warten.“",p:5,tr:-4,img:HV37_IMG.upset,echoWer:"Emma",a:"Emma geht langsam zum Regal und dreht sich noch zweimal um.",h:"Weggeschickt heißt: Es ist schlimm",x:"Du willst sie schonen. Aber sie hat eine Frage gestellt und keine Antwort bekommen. Jetzt denkt sie sich selbst eine aus."}]}},

 {mech:"comic",data:{kicker:"Szene 7 · Tag siebzehn",
  title:"Einsatz beendet",
  cta:"Fertig →",
  bubbles:[
   {"who": "Ich", "txt": "Tag neun, abends: Emma sitzt auf dem Badewannenrand und liest vor, ihr Vater kämmt Strähne für Strähne. Am Spiegel hängt ein Kalender mit bunten Kreisen."},
   {"who": "Ich", "txt": "Tag siebzehn: Emma stürmt in die Apotheke, ihr Vater kommt kaum hinterher."},
   {"who": "Emma, laut", "txt": "Keine einzige Laus mehr! In der ganzen Klasse nicht!"},
   {"who": "Ich", "txt": "Sie legt eine Zeichnung auf den Tresen: eine Laus mit Feuerwehrhelm, die ihren Koffer packt."},
   {"who": "Ich", "txt": "Er kam flüsternd herein. Heute durfte es jeder hören."}],
  visual:{seq:[{img:HV37_IMG.g, ms:6342},{img:HV37_IMG.h, ms:5724},{img:HV37_IMG.laus, ms:3768},{img:HV37_IMG.i, ms:1800}]}}}
  ],

/* ============================== ENGLISH ============================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · Tuesday, 4:20 pm",
  title:"Not so loud, please",
  cta:"Next →",
  bubbles:[
   {"who": "Me", "txt": "A pharmacy in Bremen. A sturdy man holds a girl by the hand and looks around to see if anyone is listening."},
   {"who": "Customer, whispering", "txt": "I need something for … you know. Little creatures. On the head."},
   {"who": "Emma, loudly", "txt": "Daddy, do you mean the lice?"}],
  visual:{seq:[{img:HV37_IMG.a, ms:4778},{img:HV37_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Scene 2 · Letter from school: lice in class 2b",
  title:"Mr Behrens blushes. Choose the three questions that decide things now.",
  visual:{seq:[{img:HV37_IMG.b, ms:1800},{img:HV37_IMG.brief, ms:1800}]},
  hint:"Questions left: {n}.",
  pick:3,
  goodVal:10,
  okH:"The right questions",
  badH:"Important questions missing",
  questions:[
   {"q": "Have you seen any live lice on Emma?", "a": "\"Yes, just now. One ran across the comb.\"", "val": 20},
   {"q": "Is her scalp sore or scratched open?", "a": "\"A few red spots on her neck. Nothing open.\"", "val": 10},
   {"q": "Who puts heads together with her at home?", "a": "\"My wife and I, at story time.\"", "val": 10},
   {"q": "How often do you wash Emma's hair?", "a": "\"Every other day! What do you take us for?\"", "val": 0},
   {"q": "Do you perhaps have a pet at home?", "a": "\"A dog. Did she get it from him?\"", "val": 0},
   {"q": "Would you like a shampoo or a spray?", "a": "\"Gone is gone. I don't care how.\"", "val": 0}],
  expl:"A letter from school alone is not an infestation; only a live louse is. A sore scalp would need to be seen by a doctor. And whoever puts heads together with her is checked too. The question about washing her hair only hurts: lice have nothing to do with cleanliness. The dog is innocent as well."}},

 {mech:"mcq",data:{kicker:"Scene 3 · Mr Behrens, 41 · Emma, 7",
  merk:{"k": "What I know", "z": [["Emma", "live lice, scalp not open", 1], ["Hair", "long and thick"], ["Parents", "no itching, not checked yet"]]},
  title:"What do I give him?",
  hint:"\"Give me four packs right away,\" he says. \"For my wife, for me, for Grandma too. Then we'll have peace.\"",
  scene:HV37_IMG.c,
  wer:"Customer",
  seconds:60,
  timeoutH:"Time's up",
  timeoutX:"Treat those who have lice. Emma gets the product, everyone else is checked.",
  options:[
   {t:"A dimeticone product and a lice comb for Emma, and check everyone else tonight",p:50,tr:8,ok:true,echo:"Only Emma? And what if something is crawling on me too?",h:"Targeted, not scattered",x:"You treat whoever has live lice. Everyone else is checked for two weeks, daily if possible. If he finds a louse on somebody, that person gets the product too."},
   {t:"Four packs of a dimeticone product, so that the whole family can be treated now",p:20,tr:-2,echo:"Very good. Better too much than too little.",h:"Sold a lot, protected little",x:"The product does not reliably prevent infestation. Treating without finding lice is only for very close contacts, not for the whole family, Grandma included. And because everyone has been treated, nobody keeps checking."},
   {t:"A dimeticone product for Emma, which works faster with warm air from a hairdryer",p:0,tr:-30,echo:"Heat, sure. Those beasts won't like that.",h:"Oil and heat",x:"Many dimeticone products are flammable, and several package leaflets warn of fire and heat. Even without a product the hairdryer is no help, because it does not kill lice reliably.",gefahr:true,schaden:"The product on Emma's hair catches fire at the hot hairdryer. She suffers burns to her head and neck."},
   {t:"A lice comb and some conditioner, because thorough combing is quite enough alone",p:10,tr:-4,echo:"Just combing? With this hair?",h:"Half a treatment",x:"Wet combing is an essential part. But on its own it cleared the lice in only just over half of the children in one study. Together with the product it works much better."}]}},

 {mech:"sequence",data:{kicker:"Scene 4 · Emma is in charge of the stopwatch",
  title:"I explain the routine. Put the steps in the right order.",
  visual:{seq:[{img:HV37_IMG.d, ms:1800},{img:HV37_IMG.kamm, ms:1800}]},
  hint:"",
  okH:"That will work tonight",
  badH:"The order isn't right yet",
  steps:[
   "Spread the product on dry hair until all of it is wet",
   "Leave it on for as long as the pack says",
   "Go through the hair with the lice comb, strand by strand",
   "Wash the hair out thoroughly with ordinary shampoo",
   "Apply conditioner and comb once more while wet",
   "Clean the comb and brushes in hot soapy water"],
  expl:"Wet hair dilutes the product, too little of it leaves lice behind, and too short a time is one of the most common mistakes. Long, thick hair needs more of it. Afterwards let the hair dry in the air."}},

 {mech:"gespraech",data:{kicker:"Scene 5 · He is already packing up",
  merk:{"k": "What I know", "z": [["Today", "day 1, first treatment"], ["Lice eggs", "larvae hatch until about day 8", 1], ["Shift", "24 hours on duty from Thursday"]]},
  title:"Is once enough?",
  hint:"\"Once tonight, and tomorrow the nightmare is over,\" says Mr Behrens. \"On Thursday I'm on duty at the fire station.\"",
  scene:HV37_IMG.e,
  wer:"Customer",
  options:[
   {t:"\"No, once more on day nine. In between and afterwards, comb her hair out wet.\"",p:45,tr:8,ok:true,img:HV37_IMG.talk,a:"He takes out his phone. \"Day nine. I'll enter it as a call-out.\"",h:"Broke the cycle",x:"The product does not get every egg. Larvae hatch until about day eight, and from day eleven young lice can lay eggs themselves. The second treatment falls exactly in between. Day eight or ten is fine too."},
   {t:"\"No, once more in four weeks. By that time the last of the eggs will have hatched.\"",p:15,tr:-2,img:HV37_IMG.neutral,a:"\"Four weeks. Good, that's a long way off.\"",h:"Right to repeat, too late",x:"It is true that a second treatment is needed. But after four weeks the newly hatched lice have long since laid new eggs, and everything starts all over again."},
   {t:"\"Yes, once is enough. The product reliably kills the lice and all of their eggs.\"",p:0,tr:-30,img:HV37_IMG.happy,a:"\"Wonderful. Then that's settled.\"",h:"All-clear given too early",x:"No product is certain to kill every egg. The forgotten second treatment is one of the most common reasons why lice come back.",gefahr:true,schaden:"After a week new lice hatch. Three weeks later the itching is back: Emma, her parents and half the class."},
   {t:"\"No, you had better do it every evening for a week. Then they'll all be gone.\"",p:5,tr:-4,img:HV37_IMG.neutral,echoWer:"Emma",a:"Emma groans. \"Every evening? A whole week?\"",h:"Lots of work on the wrong days",x:"Treating daily can irritate the scalp and achieves nothing as long as the eggs are still closed. And after seven days he stops exactly when the last larvae hatch."}]}},

 {mech:"gespraech",data:{kicker:"Scene 6 · Emma tugs at her father's sleeve",
  merk:{"k": "What I know", "z": [["Emma", "hears every word"], ["School", "doesn't know yet", 1], ["Treatment", "tonight"]]},
  title:"What do I say when both are listening?",
  hint:"\"Daddy, am I dirty?\" Emma asks quietly. Mr Behrens leans over to me: \"Does the school have to know? We'll just say she has a tummy ache.\"",
  visual:{seq:[{img:HV37_IMG.plan, ms:1800},{img:HV37_IMG.f, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"Lice like clean hair just as much. Tell the school, and tomorrow she may go in.\"",p:35,tr:8,ok:true,img:HV37_IMG.happy,echoWer:"Emma",a:"Emma straightens up. \"Then they've got good taste.\"",h:"Answered both of them",x:"Emma needs the first sentence, her father the second. Parents have to inform the school (section 34 (5) of the German Infection Protection Act) so that others check too. After the first correct treatment she may go back to class."},
   {t:"\"It's not a bad thing, Emma. Just stay at home until the whole thing is over again.\"",p:15,tr:-2,img:HV37_IMG.neutral,echoWer:"Emma",a:"\"But our class party is on Friday!\"",h:"Kindly said, needlessly strict",x:"The comfort gets through. But there is no need to miss two and a half weeks of school, and to a child it feels like a punishment."},
   {t:"\"The school doesn't have to know. Otherwise they'll all be pointing fingers at her.\"",p:0,tr:-30,img:HV37_IMG.talk,a:"He nods with relief. Emma looks down at her shoes.",h:"A secret instead of help",x:"You have just confirmed to Emma that she has to be ashamed. And without a message to the school, the lice move on and come back.",gefahr:true,schaden:"Nobody checks the class. Two weeks later Emma catches lice again from her best friend."},
   {t:"\"I'd rather discuss that with you alone. Emma can wait over there in the meantime.\"",p:5,tr:-4,img:HV37_IMG.upset,echoWer:"Emma",a:"Emma walks slowly to the shelf and turns round twice.",h:"Being sent away means: it's bad",x:"You want to spare her. But she asked a question and got no answer. Now she makes one up herself."}]}},

 {mech:"comic",data:{kicker:"Scene 7 · Day seventeen",
  title:"Mission accomplished",
  cta:"Done →",
  bubbles:[
   {"who": "Me", "txt": "Day nine, evening: Emma sits on the edge of the bathtub reading aloud while her father combs strand by strand. A calendar with coloured circles hangs by the mirror."},
   {"who": "Me", "txt": "Day seventeen: Emma storms into the pharmacy, her father can barely keep up."},
   {"who": "Emma, loudly", "txt": "Not a single louse left! Not in the whole class!"},
   {"who": "Me", "txt": "She puts a drawing on the counter: a louse in a firefighter's helmet, packing its suitcase."},
   {"who": "Me", "txt": "He came in whispering. Today everyone was allowed to hear it."}],
  visual:{seq:[{img:HV37_IMG.g, ms:6716},{img:HV37_IMG.h, ms:5656},{img:HV37_IMG.laus, ms:3734},{img:HV37_IMG.i, ms:1800}]}}}
  ],

/* ============================== العربية ============================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · الثلاثاء، الساعة 16:20",
  title:"اخفض صوتك من فضلك",
  cta:"التالي ←",
  bubbles:[
   {"who": "أنا", "txt": "صيدلية في Bremen. رجل قوي البنية يمسك بيد طفلة، ويلتفت حوله ليرى إن كان أحد يسمع."},
   {"who": "الزبون هامساً", "txt": "أحتاج شيئاً ضد… أنت تعرف. كائنات صغيرة. على الرأس."},
   {"who": "Emma بصوت عالٍ", "txt": "بابا، هل تقصد القمل؟"}],
  visual:{seq:[{img:HV37_IMG.a, ms:3894},{img:HV37_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"المشهد 2 · رسالة من المدرسة: قمل في الصف 2b",
  title:"يحمرّ وجه السيد Behrens. اختر الأسئلة الثلاثة التي تحسم الأمر الآن.",
  visual:{seq:[{img:HV37_IMG.b, ms:1800},{img:HV37_IMG.brief, ms:1800}]},
  hint:"الأسئلة المتبقية: {n}.",
  pick:3,
  goodVal:10,
  okH:"الأسئلة الصحيحة",
  badH:"تنقص أسئلة مهمة",
  questions:[
   {"q": "هل رأيتَ قملاً حياً في شعر Emma؟", "a": "«نعم، قبل قليل. مشت واحدة على المشط.»", "val": 20},
   {"q": "هل في فروة رأسها جرح أو خدوش؟", "a": "«بقع حمراء قليلة عند الرقبة، بلا جروح.»", "val": 10},
   {"q": "من يقرّب رأسه من رأسها في البيت؟", "a": "«أنا وزوجتي، حين نقرأ لها قصة.»", "val": 10},
   {"q": "كم مرة تغسل شعر Emma في الأسبوع؟", "a": "«كل يومين! ماذا تظن بنا؟»", "val": 0},
   {"q": "هل عندكم حيوان أليف في البيت؟", "a": "«كلب. هل انتقل إليها منه؟»", "val": 0},
   {"q": "هل تفضّل شامبو أم بخّاخاً للشعر؟", "a": "«المهم أن يختفي، بأي طريقة.»", "val": 0}],
  expl:"رسالة المدرسة وحدها لا تعني أن الطفلة مصابة، بل رؤية قملة حية. وفروة الرأس المجروحة يجب أن يراها طبيب. ومن يقرّب رأسه من رأسها يُفحص شعره أيضاً. أما السؤال عن غسل الشعر فيجرح فقط، لأن القمل لا علاقة له بالنظافة. والكلب بريء أيضاً."}},

 {mech:"mcq",data:{kicker:"المشهد 3 · السيد Behrens، ‏41 عاماً · Emma، ‏7 أعوام",
  merk:{"k": "ما أعرفه", "z": [["Emma", "قمل حي، فروة الرأس بلا جروح", 1], ["الشعر", "طويل وكثيف"], ["الوالدان", "بلا حكة، ولم يُفحصا بعد"]]},
  title:"ماذا أعطيه؟",
  hint:"يقول: «أعطني أربع علب دفعة واحدة. لزوجتي ولي وللجدة أيضاً، ونرتاح.»",
  scene:HV37_IMG.c,
  wer:"الزبون",
  seconds:60,
  timeoutH:"انتهى الوقت",
  timeoutX:"يُعالَج من عنده قمل. Emma تأخذ العلاج، والآخرون يُفحص شعرهم.",
  options:[
   {t:"علاج دايميتيكون (Dimeticon) ومشط لـ Emma، وفحص الباقين الليلة",p:50,tr:8,ok:true,echo:"Emma فقط؟ وإذا كان عندي شيء يتحرك أيضاً؟",h:"علاج لمن يحتاجه",x:"يُعالَج من عنده قمل حي. أما الباقون فيُفحص شعرهم أسبوعين، كل يوم إن أمكن. وإذا وجد قملة عند أحدهم، يأخذ العلاج هو أيضاً."},
   {t:"أربع علب من علاج دايميتيكون (Dimeticon)، لتتعالج العائلة كلها معاً",p:20,tr:-2,echo:"ممتاز. الزيادة خير من النقصان.",h:"بيع كثير وحماية قليلة",x:"العلاج لا يقي من العدوى وقاية مؤكدة. ولا يُعالَج من لا قمل عنده إلا عند الاختلاط الشديد جداً، لا العائلة كلها مع الجدة. ولأن الجميع تعالجوا، لن يفحص أحد بعد ذلك."},
   {t:"علاج دايميتيكون (Dimeticon) لـ Emma، مع مجفف الشعر ليعمل أسرع",p:0,tr:-30,echo:"الحرارة، طبعاً. لن تعجبها.",h:"زيت وحرارة",x:"كثير من علاجات الدايميتيكون قابل للاشتعال، ونشرات عدة تحذّر من النار والحرارة. والمجفف لا يفيد حتى من دون علاج، لأنه لا يقتل القمل قتلاً مؤكداً.",gefahr:true,schaden:"يشتعل العلاج على شعر Emma عند المجفف الساخن، فتصاب بحروق في رأسها ورقبتها."},
   {t:"مشط قمل (Läusekamm) وبلسم للشعر، فالتمشيط الجيد يكفي وحده",p:10,tr:-4,echo:"تمشيط فقط؟ مع هذا الشعر؟",h:"نصف علاج",x:"التمشيط والشعر مبلل جزء أساسي. لكنه وحده خلّص في إحدى الدراسات أكثر من نصف الأطفال بقليل فقط. ومع العلاج تكون النتيجة أفضل بكثير."}]}},

 {mech:"sequence",data:{kicker:"المشهد 4 · Emma مسؤولة عن الساعة",
  title:"أشرح له الطريقة. رتّب الخطوات ترتيباً صحيحاً.",
  visual:{seq:[{img:HV37_IMG.d, ms:1800},{img:HV37_IMG.kamm, ms:1800}]},
  hint:"",
  okH:"هكذا ينجح الأمر الليلة",
  badH:"الترتيب ليس صحيحاً بعد",
  steps:[
   "يوزّع العلاج على الشعر الجاف حتى يبتلّ كله",
   "يتركه المدة المكتوبة على العلبة",
   "يمرّر مشط القمل في الشعر خصلة خصلة",
   "يغسل الشعر جيداً بشامبو عادي",
   "يضع البلسم ويمشّط مرة ثانية والشعر مبلل",
   "ينظف المشط والفُرَش بماء ساخن وصابون"],
  expl:"الشعر المبلل يخفف العلاج، والكمية القليلة تترك قملاً، والمدة القصيرة من أكثر الأخطاء شيوعاً. والشعر الطويل الكثيف يحتاج إلى كمية أكبر. بعد ذلك يُترك الشعر ليجف في الهواء."}},

 {mech:"gespraech",data:{kicker:"المشهد 5 · بدأ يضع الأغراض في الكيس",
  merk:{"k": "ما أعرفه", "z": [["اليوم", "اليوم 1، العلاج الأول"], ["بيوض القمل", "تفقس حتى اليوم 8 تقريباً", 1], ["دوامه", "24 ساعة ابتداءً من الخميس"]]},
  title:"هل تكفي مرة واحدة؟",
  hint:"يقول السيد Behrens: «مرة واحدة الليلة، وغداً ينتهي الكابوس. يوم الخميس عندي مناوبة في محطة الإطفاء.»",
  scene:HV37_IMG.e,
  wer:"الزبون",
  options:[
   {t:"«لا، كرّره في اليوم التاسع. ومشّط شعرها مبللاً قبل ذلك وبعده.»",p:45,tr:8,ok:true,img:HV37_IMG.talk,a:"يُخرج هاتفه. «اليوم التاسع. سأسجّله كأنه مهمة إطفاء.»",h:"قطعتَ الدورة",x:"العلاج لا يصل إلى كل البيوض. تفقس الصغار حتى اليوم الثامن تقريباً، ومن اليوم الحادي عشر قد تضع هي بيوضاً. والعلاج الثاني يقع بينهما تماماً. ويصلح اليوم الثامن أو العاشر أيضاً."},
   {t:"«لا، كرّره بعد أربعة أسابيع. عندها تكون آخر البيوض قد فقست كلها.»",p:15,tr:-2,img:HV37_IMG.neutral,a:"«أربعة أسابيع. جيد، ما زال الوقت طويلاً.»",h:"التكرار صحيح والموعد متأخر",x:"صحيح أن العلاج الثاني ضروري. لكن بعد أربعة أسابيع يكون القمل الجديد قد وضع بيوضاً منذ زمن، ويبدأ كل شيء من جديد."},
   {t:"«نعم، مرة واحدة تكفي. العلاج يقتل القمل ويقتل كل بيوضه بالتأكيد.»",p:0,tr:-30,img:HV37_IMG.happy,a:"«رائع. انتهى الموضوع إذن.»",h:"طمأنتَه قبل الأوان",x:"لا يوجد علاج يقتل كل البيوض بالتأكيد. ونسيان العلاج الثاني من أكثر الأسباب التي تعيد القمل.",gefahr:true,schaden:"بعد أسبوع يفقس قمل جديد. وبعد ثلاثة أسابيع تعود الحكة إلى Emma ووالديها ونصف الصف."},
   {t:"«لا، الأفضل أن تكرّره كل مساء أسبوعاً كاملاً. هكذا يختفي كله.»",p:5,tr:-4,img:HV37_IMG.neutral,echoWer:"Emma",a:"تتأفف Emma: «كل مساء؟ أسبوعاً كاملاً؟»",h:"تعب كثير في الأيام الخطأ",x:"العلاج اليومي قد يهيّج فروة الرأس، ولا ينفع ما دامت البيوض مغلقة. وبعد سبعة أيام يتوقف في اللحظة التي تفقس فيها آخر البيوض."}]}},

 {mech:"gespraech",data:{kicker:"المشهد 6 · Emma تشدّ كمّ أبيها",
  merk:{"k": "ما أعرفه", "z": [["Emma", "تسمع كل كلمة"], ["المدرسة", "لا تعرف بعد", 1], ["العلاج", "الليلة"]]},
  title:"ماذا أقول والاثنان يسمعان؟",
  hint:"تسأل Emma بصوت خافت: «بابا، هل أنا وسخة؟» ويميل السيد Behrens نحوي: «هل يجب أن تعرف المدرسة؟ نقول إن بطنها يؤلمها.»",
  visual:{seq:[{img:HV37_IMG.plan, ms:1800},{img:HV37_IMG.f, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«القمل يحب الشعر النظيف أيضاً. أخبر المدرسة، وغداً تعود إليها.»",p:35,tr:8,ok:true,img:HV37_IMG.happy,echoWer:"Emma",a:"ترفع Emma رأسها. «إذن ذوقه جميل.»",h:"أجبتَ الاثنين معاً",x:"Emma تحتاج إلى الجملة الأولى، وأبوها إلى الثانية. على الأهل إبلاغ المدرسة (الفقرة 34، البند 5 من قانون الوقاية من العدوى، Infektionsschutzgesetz) ليفحص الآخرون أيضاً. وبعد العلاج الأول الصحيح يحق لها أن تعود إلى الصف."},
   {t:"«لا بأس عليك يا Emma. ابقي في البيت إلى أن ينتهي كل شيء تماماً.»",p:15,tr:-2,img:HV37_IMG.neutral,echoWer:"Emma",a:"«لكن حفلة صفنا يوم الجمعة!»",h:"كلام لطيف وتشدد لا داعي له",x:"المواساة وصلت. لكن لا حاجة إلى أن تغيب أسبوعين ونصفاً، والطفل يشعر بذلك كأنه عقاب."},
   {t:"«لا داعي لأن تعرف المدرسة، وإلا أشار الجميع إليها بأصابعهم.»",p:0,tr:-30,img:HV37_IMG.talk,a:"يهزّ رأسه مرتاحاً. وتنظر Emma إلى حذائها.",h:"سرّ بدل المساعدة",x:"أكدتَ لـ Emma أن عليها أن تخجل. ومن دون إبلاغ المدرسة ينتقل القمل من رأس إلى آخر ثم يعود إليها.",gefahr:true,schaden:"لا يفحص أحد شعر الأطفال في الصف. وبعد أسبوعين تنتقل العدوى إلى Emma من جديد من أقرب صديقاتها."},
   {t:"«أفضّل أن نتكلم وحدنا. ويمكن لـ Emma أن تنتظر هناك قليلاً.»",p:5,tr:-4,img:HV37_IMG.upset,echoWer:"Emma",a:"تمشي Emma ببطء نحو الرف وتلتفت مرتين.",h:"من يُبعَد يظن الأمر سيئاً",x:"أردتَ أن تراعي شعورها. لكنها سألت ولم تسمع جواباً، والآن ستخترع جواباً بنفسها."}]}},

 {mech:"comic",data:{kicker:"المشهد 7 · اليوم السابع عشر",
  title:"انتهت المهمة",
  cta:"انتهى ←",
  bubbles:[
   {"who": "أنا", "txt": "مساء اليوم التاسع: Emma على حافة حوض الاستحمام تقرأ بصوت عالٍ، وأبوها يمشّط شعرها خصلة خصلة. وبجانب المرآة تقويم عليه دوائر ملونة."},
   {"who": "أنا", "txt": "اليوم السابع عشر: تندفع Emma إلى الصيدلية، وأبوها يكاد لا يلحق بها."},
   {"who": "Emma بصوت عالٍ", "txt": "لم تبقَ قملة واحدة! ولا في الصف كله!"},
   {"who": "أنا", "txt": "تضع رسمة على الطاولة: قملة بخوذة إطفاء تحزم حقيبتها."},
   {"who": "أنا", "txt": "دخل هامساً، واليوم سمع الجميع."}],
  visual:{seq:[{img:HV37_IMG.g, ms:5560},{img:HV37_IMG.h, ms:4942},{img:HV37_IMG.laus, ms:2408},{img:HV37_IMG.i, ms:1800}]}}}
  ]
};
