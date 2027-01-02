/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_30_ih_inhalation"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* =====================================================================
   HV-TISCH · CUS030 · ih_inhalation · Der Radkurier
   pDL „Erweiterte Einweisung in die korrekte Arzneimittelanwendung mit
   Üben der Inhalationstechnik“: Device-Wechsel vom Dosieraerosol zum
   Pulverinhalator (Budesonid/Formoterol 160/4,5 µg, 1-0-1).
   Inhalt: 02_Fallsammlungen/FALL_HV_30_inhalation_v1.md,
   von Ammar am 20.12.2026 abgenommen.
   Punkte: ask3 20 · mcq 50 · gespraech 25 · truefalse 25 · sequence 30 ·
   mcq 50 · gespraech 25 · truefalse 25 = 250.
   mcq: 2 von höchstens 3. Keine neue Mechanik. PLAN §63 eingehalten.
   Info-Regel 08.12.: Gerät, Dosierung und Salbutamol-Bedarf stehen im
   Merkzettel (d.merk), wo eine Wahl sie braucht. Kompetenzregel 08.12.:
   Dosis und Therapie entscheidet die Ärztin; der Apotheker übt, meldet,
   dokumentiert.
   Personen und Praxis konstruiert. Keine Markennamen.
===================================================================== */

var IH30_IMG = {
  a:"assets/PCG_SCN_CUS030_A_ENTRANCE_v001.webp",
  b:"assets/PCG_SCN_CUS030_B_COUNTER_v001.webp",
  c:"assets/PCG_SCN_CUS030_C_SPRAY_v001.webp",
  e:"assets/PCG_SCN_CUS030_E_UEBEN_v001.webp",
  d:"assets/PCG_SCN_CUS030_D_GEHT_v001.webp",
  rez:"assets/PCG_DET_CUS030_01_REZEPT_v001.webp",
  zwei:"assets/PCG_DET_CUS030_02_ZWEI_v001.webp",
  laden:"assets/PCG_DET_CUS030_03_LADEN_v001.webp",
  doku:"assets/PCG_DET_CUS030_04_DOKU_v001.webp",
  neutral:"assets/PCG_CU_CUS030_P04_CU-NEUTRAL_v001.webp",
  talk:"assets/PCG_CU_CUS030_P05_CU-TALK_v001.webp",
  happy:"assets/PCG_CU_CUS030_P06_CU-HAPPY_v001.webp",
  upset:"assets/PCG_CU_CUS030_P07_CU-UPSET_v001.webp"
};

TOPICS.ih_inhalation = {
  persona:"inhal", cus:"CUS030",
  de:"Ist bestimmt wie mein Spray.", en:"Bet it's like my spray.", ar:"أكيد مثل بخاخي.",
  tag:"HV",
  banner:"assets/PCG_CARD_CUS030_v001.webp",
  sub:{de:"HV-Tisch · pDL Inhalationstechnik", en:"Counter · Inhaler technique service", ar:"الكاونتر · خدمة تدريب الاستنشاق"},
  badges:[],

/* ============================== DEUTSCH ============================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Dienstag, 10:30",
  title:"Ein junger Mann mit Fahrradhelm am Rucksack", cta:"Weiter →",
  visual:{seq:[{img:IH30_IMG.a, ms:1800},{img:IH30_IMG.b, ms:1800}]},
  bubbles:[{who:"Kunde",txt:"Neues Asthmazeug von meiner Hausärztin."},
           {who:"Kunde",txt:"Ist bestimmt wie mein Spray, oder? Hab ich ja schon ewig."},
           {who:"Ich",txt:"Neben das Rezept legt er sein altes blaues Dosieraerosol."}]}},

 {mech:"ask3",data:{kicker:"Szene 2 · Neu: Budesonid/Formoterol 160/4,5 µg Pulverinhalator, 1-0-1 · Bisher: Salbutamol-Spray bei Bedarf",
  title:"Wähle die drei Fragen, die ich jetzt stelle.",
  scene:IH30_IMG.rez, hint:"Fragen übrig: {n}.", pick:3, goodVal:6,
  okH:"Die richtigen Fragen gestellt", badH:"Wichtige Fragen fehlen",
  questions:[
   {q:"Haben Sie so ein Pulvergerät schon benutzt?",a:"„Nein, immer nur das Spray.“",val:7},
   {q:"Wie oft brauchen Sie Ihr Notfallspray?",a:"„Drei-, viermal die Woche. Und einmal die Woche wache ich nachts davon auf.“",val:7},
   {q:"Sind Sie im DMP Asthma eingeschrieben?",a:"„DMP? Nie gehört. Nein.“",val:6},
   {q:"Fahren Sie bei jedem Wetter mit dem Rad?",a:"„Klar, ist mein Job.“",val:0},
   {q:"Seit wann wohnen Sie schon hier im Ort?",a:"„Seit drei Jahren … warum?“",val:0},
   {q:"Zahlen Sie heute bar oder mit Karte?",a:"„Karte.“",val:0}],
  expl:"Gerätewechsel, Häufigkeit des Notfallsprays und DMP entscheiden, was jetzt zu tun ist: ob er Anspruch auf die Dienstleistung hat und ob sein Asthma gut kontrolliert ist."}},

 {mech:"mcq",data:{kicker:"Szene 3 · Anspruch prüfen",
  merk:{k:"Was ich weiß",z:[["Gerät","neu: Pulverinhalator (vorher Spray)"],["DMP Asthma/COPD","nein"],["Einweisung mit Übung","noch nie"]]},
  title:"Hat er Anspruch auf die pharmazeutische Dienstleistung „Inhalationstechnik“?",
  scene:IH30_IMG.neutral, seconds:60,
  timeoutH:"Zeit abgelaufen", timeoutX:"Ja: Device-Wechsel und kein DMP. Ich biete die pDL jetzt an.",
  options:[
   {t:"Ja: neues Gerät und kein DMP, also pDL jetzt anbieten",p:50,tr:8,ok:true,h:"Anspruch erkannt",
    x:"Der Device-Wechsel begründet den Anspruch, und er ist in keinem DMP Asthma/COPD. Erwachsene und Kinder ab 6 Jahren sind anspruchsberechtigt; einen ärztlichen Auftrag braucht es nicht."},
   {t:"Nein: Die pDL gibt es nur bei der Erstdiagnose Asthma",p:0,tr:-4,h:"Anspruch verkannt",
    x:"Der Anspruch hängt am Gerät, nicht an der Diagnose: Neuverordnung, Gerätewechsel oder zwölf Monate ohne Einweisung mit Übung."},
   {t:"Nein: Er hat schon als Kind gelernt, richtig zu inhalieren",p:0,tr:-4,h:"Altes Wissen, neues Gerät",
    x:"Was er als Kind gelernt hat, galt dem Spray. Für das neue Gerät hat er nie geübt, und genau das ist der Anlass."},
   {t:"Ja, aber nur, wenn die Ärztin die pDL eigens verordnet",p:5,tr:-2,h:"Keine Verordnung nötig",
    x:"Die pDL bietet die Apotheke von sich aus an. Eine ärztliche Verordnung ist keine Voraussetzung."}]}},

 {mech:"gespraech",data:{kicker:"Szene 4 · Er hat Anspruch",
  merk:{k:"pDL Inhalationstechnik",z:[["Für ihn","kostenlos"],["Vorher","Vereinbarung unterschreiben"],["Abrechnung","Sonder-PZN 17716783"]]},
  title:"Wie biete ich ihm die Einweisung an?",
  scene:IH30_IMG.b, wer:"Kunde",
  options:[
   {t:"„Ich zeige es Ihnen jetzt drüben am Übungsgerät, etwa 15 Minuten.“",p:25,tr:6,ok:true,img:IH30_IMG.happy,
    a:"„Jetzt gleich? Okay, ich hab bis elf.“",
    h:"Sofort und konkret",x:"Sofort, konkret, mit Zeitangabe. Vorher unterschreibt er die Vereinbarung; für ihn ist das kostenlos, die Kasse zahlt."},
   {t:"„Lesen Sie die Packungsbeilage, da ist alles mit Bildern erklärt.“",p:0,tr:-4,img:IH30_IMG.talk,
    a:"„Die lese ich eh nie.“",
    h:"Abgeschoben",x:"Inhalationsfehler sieht man nur, wenn jemand es vormacht. Eine Beilage kann nicht zuschauen."},
   {t:"„Die Übung kostet 20 Euro, die zahlen Sie gleich hier an der Kasse.“",p:0,tr:-6,img:IH30_IMG.upset,
    a:"„Zwanzig Euro? Dann lieber nicht.“",
    h:"Falsch und abschreckend",x:"Die Krankenkasse vergütet die pDL über die Sonder-PZN, der Patient zahlt nichts."},
   {t:"„Kommen Sie einfach wieder, wenn es mit dem Gerät Probleme gibt.“",p:0,tr:-2,img:IH30_IMG.neutral,
    a:"„Okay.“ Er kommt nicht wieder.",
    h:"Chance verpasst",x:"Wer falsch inhaliert, merkt es nicht als Problem am Gerät, sondern als schlechteres Asthma."}],
  expl:"Die pDL ist ein Angebot, kein Verkauf. Je konkreter ich es mache, desto eher sagt er ja."}},

 {mech:"truefalse",data:{kicker:"Szene 5 · Beratungsraum · Er zeigt, wie er sein Salbutamol-Spray nimmt",
  title:"Richtig gemacht oder Fehler?",
  scene:IH30_IMG.c, trueLabel:"Richtig gemacht", falseLabel:"Fehler",
  okH:"Fehler erkannt", badH:"Fehler übersehen",
  items:[
   {t:"Er nimmt die Kappe ab und hält das Spray mit dem Mundstück nach unten.",ok:true,why:"So gehört es: Behälter oben, Mundstück unten."},
   {t:"Er sprüht, ohne das Spray vorher zu schütteln.",ok:false,why:"Ein Dosieraerosol wird vor jedem Hub geschüttelt, sonst stimmt die Dosis nicht."},
   {t:"Er atmet vorher ganz aus, vom Spray weg.",ok:true,why:"Leere Lunge, dann kann er tief einatmen."},
   {t:"Er drückt erst, als er schon fertig eingeatmet hat.",ok:false,why:"Auslösen zu Beginn des langsamen Einatmens. Danach landet der Wirkstoff im Mund statt in der Lunge."},
   {t:"Danach atmet er sofort wieder aus.",ok:false,why:"Atem etwa 5 bis 10 Sekunden anhalten, damit sich der Wirkstoff absetzt."}],
  expl:"Zwei von drei Fehlern betreffen das Atmen. Genau das ändert sich beim neuen Gerät noch einmal."}},

 {mech:"sequence",data:{kicker:"Szene 6 · Er übt mit dem Übungsgerät",
  title:"Bring die Schritte für den Pulverinhalator in die richtige Reihenfolge.",
  scene:IH30_IMG.laden, hint:"",
  okH:"Technik sitzt", badH:"Die Reihenfolge stimmt noch nicht",
  steps:["Kappe ab, Gerät aufrecht halten, Dosis laden bis zum Klick",
         "Vom Gerät weg vollständig ausatmen",
         "Mundstück fest mit den Lippen umschließen",
         "Kräftig, schnell und tief einatmen",
         "Atem 5 bis 10 Sekunden anhalten, vom Gerät weg ausatmen",
         "Kappe drauf, danach den Mund mit Wasser ausspülen"],
  expl:"Ausatmen ins Gerät befeuchtet das Pulver und bläst die geladene Dosis weg. Ohne kräftigen Atemzug löst sich das Pulver nicht. Kortison bleibt teils im Mund; Ausspülen beugt Mundsoor und Heiserkeit vor. Das genaue Laden steht in der Gebrauchsinformation des jeweiligen Geräts."}},

 {mech:"mcq",data:{kicker:"Szene 7 · Spray gegen Pulver",
  merk:{k:"Zwei Geräte",z:[["Alt","Dosieraerosol (Spray)"],["Neu","Pulverinhalator"]]},
  title:"Was muss er beim neuen Gerät anders machen als beim Spray?",
  scene:IH30_IMG.zwei, seconds:60,
  timeoutH:"Zeit abgelaufen", timeoutX:"Beim Pulverinhalator kräftig und schnell einatmen.",
  options:[
   {t:"Kräftig und schnell einatmen, nicht langsam wie beim Spray",p:50,tr:8,ok:true,h:"Der entscheidende Unterschied",
    x:"Ein Pulverinhalator hat kein Treibgas. Erst ein kräftiger, schneller Atemzug zerlegt das Pulver in Teilchen, die die Lunge erreichen."},
   {t:"Vor jeder Dosis kräftig schütteln, genau wie das alte Spray",p:0,tr:-4,h:"Spray-Gewohnheit",
    x:"Schütteln bringt beim Pulverinhalator nichts und kann bei manchen Geräten die geladene Dosis verlieren."},
   {t:"Langsam einatmen und dabei auf den Inhalator drücken",p:0,tr:-4,h:"Das ist die Spray-Technik",
    x:"Drücken und langsam einatmen gehört zum Spray. Beim Pulverinhalator gibt es nichts auszulösen."},
   {t:"Erst ausatmen, dann ins Mundstück pusten, damit es frei ist",p:0,tr:-4,h:"Häufigster Fehler",
    x:"Hineinpusten ist einer der häufigsten Fehler: Die Feuchtigkeit lässt das Pulver verklumpen."}]}},

 {mech:"gespraech",data:{kicker:"Szene 8 · Beim Üben, nebenbei",
  merk:{k:"Was er erzählt hat",z:[["Salbutamol","3–4-mal pro Woche",1],["Nachts wach","1-mal pro Woche",1],["Neu verordnet","Budesonid/Formoterol 1-0-1"]]},
  title:"Er erwähnt noch einmal, wie oft er das Notfallspray braucht. Was sage ich?",
  scene:IH30_IMG.e, wer:"Kunde",
  options:[
   {t:"„Weiß Ihre Ärztin, wie oft Sie das Spray brauchen? Darf ich es melden?“",p:25,tr:6,ok:true,img:IH30_IMG.neutral,
    a:"„Glaub nicht. Ja, sagen Sie es ihr ruhig.“",
    h:"Gemeldet, nicht behandelt",x:"So oft Salbutamol und nächtliches Aufwachen gelten als Zeichen, dass das Asthma nicht gut kontrolliert ist. Vielleicht ist das neue Gerät schon die Antwort darauf, aber die Ärztin soll die Zahlen kennen. Ich halte es im Dokumentationsbogen fest."},
   {t:"„Dann nehmen Sie das neue Gerät morgens und abends einfach doppelt.“",p:0,tr:-6,img:IH30_IMG.talk,
    a:"„Doppelt? Okay …“",
    h:"Grenze überschritten",x:"Die Dosis legt die Ärztin fest. Eine Apotheke verdoppelt keine Dauertherapie."},
   {t:"„Beim Radfahren im Winter ist das Spray so oft ganz normal, keine Sorge.“",p:0,tr:-4,img:IH30_IMG.happy,
    a:"„Dachte ich mir.“",
    h:"Verharmlost",x:"Nächtliches Aufwachen hat mit Radfahren nichts zu tun."},
   {t:"„Dann lassen Sie das Salbutamol weg und nehmen nur noch das neue Gerät.“",p:0,tr:-6,img:IH30_IMG.upset,
    a:"„Und wenn ich keine Luft kriege?“",
    h:"Grenze überschritten",x:"Das Notfallspray streicht niemand an der Theke. Wie Bedarf und Dauertherapie zusammenspielen, entscheidet die Ärztin."}],
  expl:"Die pDL übt Technik. Was ich dabei über die Kontrolle seines Asthmas erfahre, gehört zur Ärztin, nicht in einen Rat an der Theke."}},

 {mech:"truefalse",data:{kicker:"Szene 9 · Budesonid/Formoterol 1-0-1 · Dauertherapie",
  title:"Was nimmt er mit? Richtig oder falsch?",
  scene:IH30_IMG.doku, trueLabel:"Richtig", falseLabel:"Falsch",
  okH:"Beratung sitzt", badH:"Lücken in der Beratung",
  items:[
   {t:"Nach der Anwendung den Mund mit Wasser ausspülen.",ok:true,why:"Beugt Mundsoor und Heiserkeit durch das Kortison vor."},
   {t:"Schmeckt er kein Pulver, inhaliert er sicherheitshalber noch einmal.",ok:false,why:"Das Pulver schmeckt man oft nicht. Eine Extra-Dosis ist eine Doppeldosis; das Zählwerk zeigt, ob ausgelöst wurde."},
   {t:"Der Inhalator wird im Badezimmer aufbewahrt, dann vergisst er ihn nicht.",ok:false,why:"Feuchtigkeit verklumpt das Pulver. Trocken lagern."},
   {t:"Steht das Zählwerk im roten Bereich, besorgt er rechtzeitig ein neues Rezept.",ok:true,why:"Sonst steht er ohne Dauertherapie da."},
   {t:"Geht es ihm nach zwei Wochen gut, kann er das neue Gerät weglassen.",ok:false,why:"Es wirkt, weil er es nimmt. Absetzen nur nach Rücksprache mit der Ärztin."}],
  expl:"Zum Schluss macht er es noch einmal allein vor. Erst dann ist die Einweisung fertig."}},

 {mech:"comic",data:{kicker:"Szene 10 · Noch einmal, ohne Hilfe",
  title:"Er dachte, es sei wie sein Spray", cta:"Fertig →",
  visual:{seq:[{img:IH30_IMG.e, ms:1800},{img:IH30_IMG.doku, ms:1800},{img:IH30_IMG.d, ms:1800}]},
  bubbles:[{who:"Ich",txt:"Ausatmen, kräftig einatmen, anhalten: Er macht es allein vor. „Genau so.“"},
           {who:"Ich",txt:"Dokumentationsbogen ausgefüllt, Vereinbarung unterschrieben, Sonderbeleg mit Sonder-PZN 17716783."},
           {who:"Kunde",txt:"Fast das Gegenteil von meinem Spray. Gut, dass Sie es gezeigt haben."},
           {who:"Ich",txt:"In zwölf Monaten erinnere ich ihn an die Wiederholung. Die Erlaubnis dafür hat er unterschrieben."}]}}
  ],

/* ============================== ENGLISH ============================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · Tuesday, 10:30 am",
  title:"A young man with a bike helmet on his backpack", cta:"Next →",
  visual:{seq:[{img:IH30_IMG.a, ms:1800},{img:IH30_IMG.b, ms:1800}]},
  bubbles:[{who:"Customer",txt:"New asthma stuff from my GP."},
           {who:"Customer",txt:"Bet it's like my spray, right? I've had that forever."},
           {who:"Me",txt:"Next to the prescription he puts down his old blue metered-dose inhaler."}]}},

 {mech:"ask3",data:{kicker:"Scene 2 · New: budesonide/formoterol 160/4.5 µg dry powder inhaler, 1-0-1 · Before: salbutamol spray as needed",
  title:"Choose the three questions I ask now.",
  scene:IH30_IMG.rez, hint:"Questions left: {n}.", pick:3, goodVal:6,
  okH:"The right questions", badH:"Important questions missing",
  questions:[
   {q:"Have you used a powder device like this before?",a:"“No, only ever the spray.”",val:7},
   {q:"How often do you need your reliever spray?",a:"“Three, four times a week. And once a week it wakes me up at night.”",val:7},
   {q:"Are you enrolled in the DMP for asthma?",a:"“DMP? Never heard of it. No.”",val:6},
   {q:"Do you cycle in every kind of weather?",a:"“Sure, it's my job.”",val:0},
   {q:"How long have you lived in this town?",a:"“Three years … why?”",val:0},
   {q:"Are you paying cash or by card today?",a:"“Card.”",val:0}],
  expl:"Device change, reliever use and DMP decide what happens now: whether he is entitled to the service and whether his asthma is well controlled."}},

 {mech:"mcq",data:{kicker:"Scene 3 · Checking entitlement",
  merk:{k:"What I know",z:[["Device","new: dry powder inhaler (before: spray)"],["DMP asthma/COPD","no"],["Training with practice","never"]]},
  title:"Is he entitled to the pharmaceutical service “inhalation technique”?",
  scene:IH30_IMG.neutral, seconds:60,
  timeoutH:"Time's up", timeoutX:"Yes: device change and no DMP. I offer the service now.",
  options:[
   {t:"Yes: new device and no DMP, so offer the service now",p:50,tr:8,ok:true,h:"Entitlement spotted",
    x:"A device change establishes the entitlement, and he is in no DMP for asthma/COPD. Adults and children from 6 years are entitled; no doctor's order is needed."},
   {t:"No: the service only applies when asthma is first diagnosed",p:0,tr:-4,h:"Entitlement missed",
    x:"Entitlement depends on the device, not the diagnosis: new prescription, device change or twelve months without training with practice."},
   {t:"No: he already learned to inhale properly as a child",p:0,tr:-4,h:"Old knowledge, new device",
    x:"What he learned as a child was for the spray. He has never practised with the new device, and that is exactly the reason."},
   {t:"Yes, but only if the doctor prescribes the service",p:5,tr:-2,h:"No prescription needed",
    x:"The pharmacy offers the service on its own initiative. A prescription is not a requirement."}]}},

 {mech:"gespraech",data:{kicker:"Scene 4 · He is entitled",
  merk:{k:"Inhaler technique service",z:[["For him","free"],["First","sign the agreement"],["Billing","special PZN 17716783"]]},
  title:"How do I offer him the training?",
  scene:IH30_IMG.b, wer:"Customer",
  options:[
   {t:"“I'll show you now with a practice device, about 15 minutes.”",p:25,tr:6,ok:true,img:IH30_IMG.happy,
    a:"“Right now? Okay, I've got till eleven.”",
    h:"Immediate and concrete",x:"Immediate, concrete, with a time. First he signs the agreement; it is free for him, the health insurer pays."},
   {t:"“Read the leaflet, everything is explained there with pictures.”",p:0,tr:-4,img:IH30_IMG.talk,
    a:"“I never read those anyway.”",
    h:"Brushed off",x:"Inhalation errors only show when someone demonstrates. A leaflet can't watch."},
   {t:"“The training costs 20 euros, you can pay right here at the till.”",p:0,tr:-6,img:IH30_IMG.upset,
    a:"“Twenty euros? I'll pass then.”",
    h:"Wrong and off-putting",x:"The insurer pays the service via the special PZN, the patient pays nothing."},
   {t:"“Just come back here if you have any problems with the new device.”",p:0,tr:-2,img:IH30_IMG.neutral,
    a:"“Okay.” He doesn't come back.",
    h:"Chance missed",x:"Someone who inhales wrongly doesn't notice a device problem, only worse asthma."}],
  expl:"The service is an offer, not a sale. The more concrete I make it, the more likely he says yes."}},

 {mech:"truefalse",data:{kicker:"Scene 5 · Consultation room · He shows how he takes his salbutamol spray",
  title:"Done right or mistake?",
  scene:IH30_IMG.c, trueLabel:"Done right", falseLabel:"Mistake",
  okH:"Mistakes spotted", badH:"Mistakes missed",
  items:[
   {t:"He takes the cap off and holds the spray mouthpiece down.",ok:true,why:"That's correct: canister up, mouthpiece down."},
   {t:"He sprays without shaking it first.",ok:false,why:"A metered-dose inhaler is shaken before every puff, otherwise the dose is off."},
   {t:"He breathes out fully first, away from the spray.",ok:true,why:"Empty lungs, then he can breathe in deeply."},
   {t:"He presses only after he has finished breathing in.",ok:false,why:"Press at the start of a slow breath in. Afterwards the drug lands in the mouth, not the lungs."},
   {t:"Then he breathes out straight away.",ok:false,why:"Hold the breath for about 5 to 10 seconds so the drug can settle."}],
  expl:"Two of the three mistakes are about breathing. Exactly that changes again with the new device."}},

 {mech:"sequence",data:{kicker:"Scene 6 · He practises with the practice device",
  title:"Put the steps for the dry powder inhaler in the right order.",
  scene:IH30_IMG.laden, hint:"",
  okH:"Technique right", badH:"The order isn't right yet",
  steps:["Cap off, hold the device upright, load the dose until it clicks",
         "Breathe out fully, away from the device",
         "Seal the lips firmly around the mouthpiece",
         "Breathe in forcefully, fast and deep",
         "Hold the breath 5 to 10 seconds, breathe out away from it",
         "Cap on, then rinse the mouth with water"],
  expl:"Breathing out into the device moistens the powder and blows the loaded dose away. Without a forceful breath the powder doesn't break up. Some cortisone stays in the mouth; rinsing prevents oral thrush and hoarseness. How exactly to load is in the leaflet of each device."}},

 {mech:"mcq",data:{kicker:"Scene 7 · Spray versus powder",
  merk:{k:"Two devices",z:[["Old","metered-dose inhaler (spray)"],["New","dry powder inhaler"]]},
  title:"What must he do differently with the new device than with the spray?",
  scene:IH30_IMG.zwei, seconds:60,
  timeoutH:"Time's up", timeoutX:"With a powder inhaler, breathe in hard and fast.",
  options:[
   {t:"Breathe in hard and fast, not slowly as with the spray",p:50,tr:8,ok:true,h:"The key difference",
    x:"A dry powder inhaler has no propellant. Only a forceful, fast breath breaks the powder into particles that reach the lungs."},
   {t:"Shake hard before every dose, just like the old spray",p:0,tr:-4,h:"Spray habit",
    x:"Shaking does nothing for a powder inhaler and with some devices can lose the loaded dose."},
   {t:"Breathe in slowly while pressing down on the inhaler",p:0,tr:-4,h:"That's the spray technique",
    x:"Pressing while breathing in slowly belongs to the spray. A powder inhaler has nothing to press."},
   {t:"Breathe out, then blow into the mouthpiece to clear it",p:0,tr:-4,h:"Commonest mistake",
    x:"Blowing in is one of the commonest mistakes: the moisture makes the powder clump."}]}},

 {mech:"gespraech",data:{kicker:"Scene 8 · While practising, in passing",
  merk:{k:"What he told me",z:[["Salbutamol","3–4 times a week",1],["Woken at night","once a week",1],["Newly prescribed","budesonide/formoterol 1-0-1"]]},
  title:"He mentions again how often he needs the reliever. What do I say?",
  scene:IH30_IMG.e, wer:"Customer",
  options:[
   {t:"“Does your doctor know how often you need the spray? May I tell her?”",p:25,tr:6,ok:true,img:IH30_IMG.neutral,
    a:"“Don't think so. Yes, go ahead.”",
    h:"Reported, not treated",x:"Using salbutamol that often and waking at night count as signs that asthma is not well controlled. Maybe the new device is already the answer, but the doctor should know the numbers. I note it on the documentation sheet."},
   {t:"“Then just take the new device twice as much, morning and evening.”",p:0,tr:-6,img:IH30_IMG.talk,
    a:"“Twice? Okay …”",
    h:"Line crossed",x:"The doctor sets the dose. A pharmacy doesn't double a maintenance therapy."},
   {t:"“Cycling in winter, using the spray that often is normal, don't worry.”",p:0,tr:-4,img:IH30_IMG.happy,
    a:"“Thought so.”",
    h:"Played down",x:"Waking at night has nothing to do with cycling."},
   {t:"“Then drop the salbutamol and only use the new device from now on.”",p:0,tr:-6,img:IH30_IMG.upset,
    a:"“And if I can't breathe?”",
    h:"Line crossed",x:"Nobody cancels a reliever at the counter. How reliever and maintenance fit together is the doctor's decision."}],
  expl:"The service trains technique. What I learn about how well his asthma is controlled goes to the doctor, not into advice at the counter."}},

 {mech:"truefalse",data:{kicker:"Scene 9 · Budesonide/formoterol 1-0-1 · maintenance therapy",
  title:"What does he take home? True or false?",
  scene:IH30_IMG.doku, trueLabel:"True", falseLabel:"False",
  okH:"Counselling complete", badH:"Gaps in the counselling",
  items:[
   {t:"Rinse the mouth with water after use.",ok:true,why:"Prevents oral thrush and hoarseness from the cortisone."},
   {t:"If he can't taste any powder, he inhales again to be safe.",ok:false,why:"You often can't taste the powder. An extra dose is a double dose; the counter shows whether it was released."},
   {t:"The inhaler is kept in the bathroom so he doesn't forget it.",ok:false,why:"Moisture makes the powder clump. Keep it dry."},
   {t:"When the counter is in the red zone, he gets a new prescription in time.",ok:true,why:"Otherwise he is left without his maintenance therapy."},
   {t:"If he feels fine after two weeks, he can stop the new device.",ok:false,why:"It works because he takes it. Stop only after talking to the doctor."}],
  expl:"At the end he demonstrates once more on his own. Only then is the training complete."}},

 {mech:"comic",data:{kicker:"Scene 10 · Once more, without help",
  title:"He thought it was like his spray", cta:"Done →",
  visual:{seq:[{img:IH30_IMG.e, ms:1800},{img:IH30_IMG.doku, ms:1800},{img:IH30_IMG.d, ms:1800}]},
  bubbles:[{who:"Me",txt:"Breathe out, breathe in hard, hold: he does it on his own. “Exactly like that.”"},
           {who:"Me",txt:"Documentation sheet completed, agreement signed, special receipt with special PZN 17716783."},
           {who:"Customer",txt:"Almost the opposite of my spray. Good thing you showed me."},
           {who:"Me",txt:"In twelve months I'll remind him about a refresher. He has signed the consent for that."}]}}
  ],

/* ============================== العربية ============================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · الثلاثاء، الساعة 10:30",
  title:"شاب تتدلّى خوذة دراجته من حقيبته", cta:"التالي ←",
  visual:{seq:[{img:IH30_IMG.a, ms:1800},{img:IH30_IMG.b, ms:1800}]},
  bubbles:[{who:"الزبون",txt:"دواء جديد للربو من طبيبة العائلة."},
           {who:"الزبون",txt:"أكيد مثل بخاخي، صحيح؟ أستعمله منذ زمن طويل."},
           {who:"أنا",txt:"يضع بجانب الوصفة بخاخه القديم الأزرق بالضغط (Dosieraerosol)."}]}},

 {mech:"ask3",data:{kicker:"المشهد 2 · الجديد: Budesonid/Formoterol 160/4,5 µg جهاز مسحوق جاف (Pulverinhalator)، ‏1-0-1 · السابق: بخاخ السالبوتامول (Salbutamol) عند الحاجة",
  title:"اختر الأسئلة الثلاثة التي أطرحها الآن.",
  scene:IH30_IMG.rez, hint:"الأسئلة المتبقية: {n}.", pick:3, goodVal:6,
  okH:"الأسئلة الصحيحة", badH:"تنقص أسئلة مهمة",
  questions:[
   {q:"هل استعملت جهاز مسحوق كهذا من قبل؟",a:"«لا، دائماً البخاخ فقط.»",val:7},
   {q:"كم مرة تحتاج بخاخ الإسعاف في الأسبوع؟",a:"«ثلاث أو أربع مرات في الأسبوع. ومرة في الأسبوع يوقظني الربو ليلاً.»",val:7},
   {q:"هل أنت في برنامج الربو (DMP Asthma)؟",a:"«برنامج الربو؟ لم أسمع به. لا.»",val:6},
   {q:"هل تركب الدراجة في كل أنواع الطقس؟",a:"«طبعاً، هذا عملي.»",val:0},
   {q:"منذ متى تسكن أنت في هذه البلدة؟",a:"«منذ ثلاث سنوات… لماذا؟»",val:0},
   {q:"هل تدفع اليوم نقداً أم بالبطاقة؟",a:"«بالبطاقة.»",val:0}],
  expl:"تغيير الجهاز وعدد مرات بخاخ الإسعاف والتسجيل في البرنامج هي ما يحدّد خطوتي التالية: هل يحق له الخدمة، وهل ربوه منضبط."}},

 {mech:"mcq",data:{kicker:"المشهد 3 · التحقق من الحق في الخدمة",
  merk:{k:"ما أعرفه",z:[["الجهاز","جديد: جهاز مسحوق (سابقاً بخاخ)"],["برنامج الربو (DMP)","لا"],["تدريب عملي","لم يحدث قط"]]},
  title:"هل يحق له الخدمة الصيدلانية المدفوعة (pDL) لتدريب الاستنشاق؟",
  scene:IH30_IMG.neutral, seconds:60,
  timeoutH:"انتهى الوقت", timeoutX:"نعم: تغيّر الجهاز ولا برنامج. أعرض الخدمة الآن.",
  options:[
   {t:"نعم: جهاز جديد ولا برنامج (DMP)، فأعرضها الآن",p:50,tr:8,ok:true,h:"عرفت حقه",
    x:"تغيير الجهاز (Device-Wechsel) يمنحه الحق، وهو غير مسجّل في أي برنامج للربو أو الانسداد الرئوي (DMP Asthma/COPD). يحق ذلك للبالغين وللأطفال من 6 سنوات، ولا يلزم طلب من الطبيب."},
   {t:"لا: الخدمة فقط عند تشخيص الربو لأول مرة في حياته",p:0,tr:-4,h:"فاتني حقه",
    x:"الحق مرتبط بالجهاز لا بالتشخيص: وصفة جهاز جديد، أو تغيير الجهاز، أو مرور 12 شهراً دون تدريب عملي."},
   {t:"لا: فقد تعلّم الاستنشاق الصحيح منذ طفولته المبكرة",p:0,tr:-4,h:"معرفة قديمة وجهاز جديد",
    x:"ما تعلّمه في طفولته كان للبخاخ. أما الجهاز الجديد فلم يتدرّب عليه قط، وهذا بالضبط سبب الخدمة."},
   {t:"نعم، لكن فقط إذا وصفت الطبيبة الخدمة بنفسها",p:5,tr:-2,h:"لا حاجة إلى وصفة",
    x:"الصيدلية تعرض الخدمة بمبادرة منها، والوصفة الطبية ليست شرطاً."}]}},

 {mech:"gespraech",data:{kicker:"المشهد 4 · يحق له الخدمة",
  merk:{k:"خدمة تدريب الاستنشاق (pDL)",z:[["بالنسبة له","مجانية"],["قبلها","توقيع الاتفاقية (Vereinbarung)"],["المحاسبة","الرقم الخاص (Sonder-PZN) 17716783"]]},
  title:"كيف أعرض عليه التدريب؟",
  scene:IH30_IMG.b, wer:"الزبون",
  options:[
   {t:"«سأريك الطريقة الآن بجهاز تدريب، نحو 15 دقيقة.»",p:25,tr:6,ok:true,img:IH30_IMG.happy,
    a:"«الآن؟ حسناً، عندي وقت حتى الحادية عشرة.»",
    h:"فوراً وبوضوح",x:"فوراً وبشكل محدد ومع ذكر المدة. قبلها يوقّع الاتفاقية (Vereinbarung)، والخدمة مجانية له لأن صندوق التأمين يدفعها."},
   {t:"«اقرأ النشرة الداخلية، كل شيء مشروح فيها بالصور.»",p:0,tr:-4,img:IH30_IMG.talk,
    a:"«لا أقرؤها أبداً.»",
    h:"تهرّب",x:"أخطاء الاستنشاق لا تظهر إلا حين يطبّق أحدهم الطريقة أمامي، والنشرة لا ترى."},
   {t:"«التدريب يكلّف 20 يورو، تدفعها هنا عند الصندوق.»",p:0,tr:-6,img:IH30_IMG.upset,
    a:"«عشرون يورو؟ إذن لا.»",
    h:"خطأ ومنفّر",x:"صندوق التأمين يدفع الخدمة عبر الرقم الخاص (Sonder-PZN)، والمريض لا يدفع شيئاً."},
   {t:"«عد إليّ إن واجهتك أي مشكلة مع الجهاز الجديد.»",p:0,tr:-2,img:IH30_IMG.neutral,
    a:"«حسناً.» ولا يعود.",
    h:"فرصة ضائعة",x:"من يستنشق خطأً لا يلاحظ مشكلة في الجهاز، بل يلاحظ أن ربوه صار أسوأ."}],
  expl:"الخدمة عرض لا بيع. كلما جعلته أوضح وأقرب، زاد احتمال أن يقبل."}},

 {mech:"truefalse",data:{kicker:"المشهد 5 · غرفة الاستشارة (Beratungsraum) · يريني كيف يستعمل بخاخ السالبوتامول",
  title:"صحيح أم خطأ؟",
  scene:IH30_IMG.c, trueLabel:"صحيح", falseLabel:"خطأ",
  okH:"اكتشفت الأخطاء", badH:"فاتتني أخطاء",
  items:[
   {t:"ينزع الغطاء ويمسك البخاخ وفتحته إلى الأسفل.",ok:true,why:"هكذا يجب: العبوة في الأعلى والفتحة في الأسفل."},
   {t:"يبخّ دون أن يرجّ البخاخ قبلها.",ok:false,why:"البخاخ بالضغط يُرجّ قبل كل بخة، وإلا لم تكن الجرعة صحيحة."},
   {t:"يزفر أولاً زفيراً كاملاً بعيداً عن البخاخ.",ok:true,why:"رئة فارغة، فيستطيع أن يأخذ شهيقاً عميقاً."},
   {t:"يضغط بعد أن ينتهي من الشهيق.",ok:false,why:"الضغط يكون في بداية شهيق بطيء. بعد ذلك يستقر الدواء في الفم لا في الرئة."},
   {t:"ثم يزفر فوراً.",ok:false,why:"يحبس نفسه نحو 5 إلى 10 ثوانٍ ليستقر الدواء."}],
  expl:"خطآن من الأخطاء الثلاثة يتعلقان بالتنفس، وهذا بالضبط ما يتغيّر مرة أخرى مع الجهاز الجديد."}},

 {mech:"sequence",data:{kicker:"المشهد 6 · يتدرّب بجهاز التدريب",
  title:"رتّب خطوات جهاز المسحوق الجاف (Pulverinhalator) بالترتيب الصحيح.",
  scene:IH30_IMG.laden, hint:"",
  okH:"الطريقة صحيحة", badH:"الترتيب ليس صحيحاً بعد",
  steps:["ينزع الغطاء ويمسك الجهاز قائماً ويعبّئ الجرعة حتى يسمع النقرة",
         "يزفر زفيراً كاملاً بعيداً عن الجهاز",
         "يطبق شفتيه بإحكام حول الفتحة",
         "يأخذ شهيقاً قوياً وسريعاً وعميقاً",
         "يحبس نفسه 5 إلى 10 ثوانٍ ثم يزفر بعيداً عن الجهاز",
         "يعيد الغطاء ثم يتمضمض بالماء"],
  expl:"الزفير داخل الجهاز يرطّب المسحوق ويطيّر الجرعة المعبّأة. ودون شهيق قوي لا يتفكك المسحوق. جزء من الكورتيزون يبقى في الفم، والمضمضة تقي من فطريات الفم (Soor) وبحّة الصوت. طريقة التعبئة بالتفصيل مذكورة في نشرة كل جهاز."}},

 {mech:"mcq",data:{kicker:"المشهد 7 · البخاخ مقابل المسحوق",
  merk:{k:"جهازان",z:[["القديم","بخاخ بالضغط (Dosieraerosol)"],["الجديد","جهاز مسحوق (Pulverinhalator)"]]},
  title:"ما الذي يجب أن يفعله بالجهاز الجديد بخلاف البخاخ؟",
  scene:IH30_IMG.zwei, seconds:60,
  timeoutH:"انتهى الوقت", timeoutX:"في جهاز المسحوق شهيق قوي وسريع.",
  options:[
   {t:"شهيق قوي وسريع، لا بطيء كما في البخاخ",p:50,tr:8,ok:true,h:"الفرق الحاسم",
    x:"جهاز المسحوق لا يحوي غازاً دافعاً. وحده الشهيق القوي السريع يفكّك المسحوق إلى جزيئات تصل إلى الرئة."},
   {t:"يرجّه بقوة قبل كل جرعة مثل البخاخ القديم",p:0,tr:-4,h:"عادة البخاخ",
    x:"الرجّ لا يفيد في جهاز المسحوق، وقد يُضيّع الجرعة المعبّأة في بعض الأجهزة."},
   {t:"يأخذ شهيقاً بطيئاً وهو يضغط على الجهاز",p:0,tr:-4,h:"هذه طريقة البخاخ",
    x:"الضغط مع الشهيق البطيء طريقة البخاخ. جهاز المسحوق لا شيء فيه يُضغط."},
   {t:"يزفر ثم ينفخ في الفتحة كي تنظف من الداخل",p:0,tr:-4,h:"الخطأ الأشيع",
    x:"النفخ في الجهاز من أكثر الأخطاء شيوعاً، فالرطوبة تجعل المسحوق يتكتّل."}]}},

 {mech:"gespraech",data:{kicker:"المشهد 8 · أثناء التدريب، عرضاً",
  merk:{k:"ما أخبرني به",z:[["السالبوتامول","3 إلى 4 مرات أسبوعياً",1],["الاستيقاظ ليلاً","مرة أسبوعياً",1],["الموصوف حديثاً","Budesonid/Formoterol 1-0-1"]]},
  title:"يذكر مرة أخرى كم مرة يحتاج بخاخ الإسعاف. ماذا أقول؟",
  scene:IH30_IMG.e, wer:"الزبون",
  options:[
   {t:"«هل تعرف طبيبتك كم مرة تحتاج البخاخ؟ أأبلغها؟»",p:25,tr:6,ok:true,img:IH30_IMG.neutral,
    a:"«لا أظن. نعم، أخبرها.»",
    h:"أبلغت ولم أعالج",x:"استعمال السالبوتامول بهذه الكثرة والاستيقاظ ليلاً علامتان على أن الربو غير منضبط جيداً. ربما يكون الجهاز الجديد هو الرد على ذلك أصلاً، لكن على الطبيبة أن تعرف الأرقام. وأسجّل ذلك في ورقة التوثيق."},
   {t:"«إذن خذ الجهاز الجديد مضاعفاً صباحاً ومساءً.»",p:0,tr:-6,img:IH30_IMG.talk,
    a:"«مضاعفاً؟ حسناً…»",
    h:"تجاوزت حدودي",x:"الجرعة تحدّدها الطبيبة، والصيدلية لا تضاعف علاجاً دائماً."},
   {t:"«مع ركوب الدراجة في الشتاء هذا طبيعي، لا تقلق.»",p:0,tr:-4,img:IH30_IMG.happy,
    a:"«توقعت ذلك.»",
    h:"تهوين",x:"الاستيقاظ ليلاً لا علاقة له بركوب الدراجة."},
   {t:"«إذن اترك السالبوتامول واكتفِ بالجهاز الجديد.»",p:0,tr:-6,img:IH30_IMG.upset,
    a:"«وإن ضاق نفَسي؟»",
    h:"تجاوزت حدودي",x:"لا أحد يلغي بخاخ الإسعاف عند طاولة الصرف. كيف يُجمع بين علاج الحاجة والعلاج الدائم قرار الطبيبة."}],
  expl:"الخدمة تدريب على الطريقة. وما أعرفه أثناءها عن انضباط ربوه مكانه عند الطبيبة، لا في نصيحة عند طاولة الصرف."}},

 {mech:"truefalse",data:{kicker:"المشهد 9 · Budesonid/Formoterol 1-0-1 · علاج دائم",
  title:"ماذا يأخذ معه؟ صحيح أم خطأ؟",
  scene:IH30_IMG.doku, trueLabel:"صحيح", falseLabel:"خطأ",
  okH:"الإرشاد مكتمل", badH:"ثغرات في الإرشاد",
  items:[
   {t:"يتمضمض بالماء بعد الاستعمال.",ok:true,why:"يقي من فطريات الفم وبحّة الصوت التي يسببها الكورتيزون."},
   {t:"إن لم يشعر بطعم المسحوق يستنشق مرة أخرى احتياطاً.",ok:false,why:"غالباً لا يُشعر بطعم المسحوق. الجرعة الإضافية جرعة مضاعفة، والعدّاد يبيّن هل خرجت الجرعة."},
   {t:"يحفظ الجهاز في الحمام كي لا ينساه.",ok:false,why:"الرطوبة تجعل المسحوق يتكتّل. يُحفظ في مكان جاف."},
   {t:"إذا وصل العدّاد إلى المنطقة الحمراء يحضر وصفة جديدة في الوقت المناسب.",ok:true,why:"وإلا بقي دون علاجه الدائم."},
   {t:"إن شعر بتحسّن بعد أسبوعين يمكنه ترك الجهاز الجديد.",ok:false,why:"التحسّن سببه أنه يستعمله. لا يتوقف إلا بعد استشارة الطبيبة."}],
  expl:"في النهاية يطبّق الطريقة وحده مرة أخرى، وعندها فقط يكتمل التدريب."}},

 {mech:"comic",data:{kicker:"المشهد 10 · مرة أخرى، دون مساعدة",
  title:"ظنّ أنه مثل بخاخه", cta:"انتهى ←",
  visual:{seq:[{img:IH30_IMG.e, ms:1800},{img:IH30_IMG.doku, ms:1800},{img:IH30_IMG.d, ms:1800}]},
  bubbles:[{who:"أنا",txt:"زفير، ثم شهيق قوي، ثم حبس النفس: يطبّقها وحده. «تماماً هكذا.»"},
           {who:"أنا",txt:"ورقة التوثيق مملوءة، والاتفاقية (Vereinbarung) موقّعة، والإيصال الخاص بالرقم (Sonder-PZN) 17716783."},
           {who:"الزبون",txt:"تقريباً عكس بخاخي. جيد أنك أريتني."},
           {who:"أنا",txt:"بعد 12 شهراً أذكّره بتدريب الإعادة، فقد وقّع على الموافقة على التواصل معه."}]}}
  ]
};


/* =====================================================================
   Modell-Schritt M01 (eingebaut 02.01.2027, Ammar: «اربط النماذج بالمراحل»):
   ersetzt Schritt 6 (sequence), gleiche Punktzahl. Motor js/modell_engine.js wird nur fuer diesen Schritt geladen.
   Texte vorlaeufig aus dem abgenommenen Fall abgeleitet (HV-Tisch kann sie spaeter ersetzen).
===================================================================== */
(function(){
/* ---------- Texte (vorläufig, aus hv_30 Schritt 6 abgeleitet; HV-Tisch schreibt die endgültigen) ---------- */
var DATA_INHALATOR={
de:{kicker:"Szene 6 · Er übt mit dem Übungsgerät", title:"Er übt am Übungsgerät. Ich führe seine Hand.", wer:"Kunde", p:30,
 teile:[
  {name:"Laden", say:"Tippe auf das Gerät: Dosis laden bis zum Klick.", hello:{k:"Einfach drehen? Beim Spray musste ich schütteln."}},
  {name:"Ausatmen", say:"Zieh das Gerät von seinem Mund weg. Dann atmet er aus.", hello:{k:"Ausatmen? Ich dachte, ich soll Luft holen."}},
  {name:"Lippen", say:"Zieh das Gerät an seinen Mund.", hello:{k:"Ganz zu, die Lippen?"}},
  {name:"Einatmen", say:"Wisch schnell nach oben: Er atmet kräftig ein.", hello:{k:"Schnell? Beim Spray hieß es immer: langsam."}},
  {name:"Anhalten", say:"Tippe auf den Kreis: Er hält die Luft an.", hello:{k:"Wie lange denn?"}},
  {name:"Spülen", say:"Tippe auf das Wasserglas: Kappe drauf, Mund ausspülen.", hello:{k:"Mund ausspülen? Wozu das?"}}],
 klick:"Klick. Die Dosis ist geladen.", reingepustet:{k:"Hoppla, ich habe ins Gerät gepustet.", i:"Erst das Gerät vom Mund wegziehen, dann ausatmen."},
 ausOk:"Ganz ausgeatmet.", lippenOk:{k:"So, dicht."}, zuSanft:{k:"Da kam kaum etwas.", i:"Zu sanft. Das Pulver bleibt im Gerät. Schneller und kräftiger."},
 einOk:"Kräftig und tief. Das Pulver ist in der Lunge.", zuFrueh:{k:"Puh, schon wieder Luft geholt.", i:"Noch nicht. Fünf bis zehn Sekunden anhalten."},
 haltOk:"Gut angehalten. Jetzt vom Gerät weg ausatmen.", spuelOk:{k:"Ah, damit nichts im Mund bleibt."},
 zeig:"Zeig mir die Bewegung", lang:"langsam", schnell:"kräftig", okH:"Technik sitzt",
 expl:'<ul class="md-li"><li>Laden: aufrecht halten, drehen bis zum Klick.</li><li>Vom Gerät weg ausatmen. Ins Gerät pusten befeuchtet das Pulver und bläst die Dosis weg.</li><li>Lippen fest um das Mundstück, dann kräftig, schnell und tief einatmen. Ohne kräftigen Atemzug löst sich das Pulver nicht.</li><li>Fünf bis zehn Sekunden anhalten, danach den Mund ausspülen. Das beugt Mundsoor und Heiserkeit vor.</li></ul>',
 skip:"Diesen Schritt überspringen", skipH:"Übersprungen · 0 Punkte", weiter:"Weiter →", nochmal:"Noch einmal",
 hinweis:"M01 · hv_30, Schritt 6 (ersetzt die Reihenfolge). Abgenommen. Vorläufige Zeichnung und Texte."},
en:{kicker:"Scene 6 · He practises with the trainer device", title:"He practises with the trainer. I guide his hand.", wer:"Customer", p:30,
 teile:[
  {name:"Load", say:"Tap the device: load the dose until it clicks.", hello:{k:"Just twist? With the spray I had to shake."}},
  {name:"Breathe out", say:"Pull the device away from his mouth. Then he breathes out.", hello:{k:"Breathe out? I thought I had to breathe in."}},
  {name:"Lips", say:"Pull the device to his mouth.", hello:{k:"Lips closed all the way round?"}},
  {name:"Breathe in", say:"Swipe up fast: he breathes in strongly.", hello:{k:"Fast? With the spray it was always: slowly."}},
  {name:"Hold", say:"Tap the circle: he holds his breath.", hello:{k:"For how long?"}},
  {name:"Rinse", say:"Tap the glass of water: cap on, rinse the mouth.", hello:{k:"Rinse my mouth? What for?"}}],
 klick:"Click. The dose is loaded.", reingepustet:{k:"Oops, I blew into the device.", i:"First pull the device away from his mouth, then breathe out."},
 ausOk:"Fully breathed out.", lippenOk:{k:"There, sealed."}, zuSanft:{k:"Hardly anything came.", i:"Too gentle. The powder stays in the device. Faster and harder."},
 einOk:"Strong and deep. The powder is in the lungs.", zuFrueh:{k:"Phew, I took a breath again.", i:"Not yet. Hold it for five to ten seconds."},
 haltOk:"Well held. Now breathe out away from the device.", spuelOk:{k:"Ah, so nothing stays in my mouth."},
 zeig:"Show me the movement", lang:"slow", schnell:"strong", okH:"The technique works",
 expl:'<ul class="md-li"><li>Load: hold upright, twist until it clicks.</li><li>Breathe out away from the device. Blowing into it dampens the powder and blows the dose away.</li><li>Lips tight around the mouthpiece, then breathe in strongly, fast and deep. Without a strong breath the powder does not come loose.</li><li>Hold for five to ten seconds, then rinse the mouth. This prevents oral thrush and hoarseness.</li></ul>',
 skip:"Skip this step", skipH:"Skipped · 0 points", weiter:"Next →", nochmal:"Once more",
 hinweis:"M01 · hv_30, step 6 (replaces the ordering). Approved. Temporary drawing and texts."},
ar:{kicker:"المشهد 6 · يتدرّب على جهاز التدريب", title:"يتدرّب على جهاز التدريب، وأنا أوجّه يده.", wer:"الزبون", p:30,
 teile:[
  {name:"التعبئة", say:"انقر على الجهاز: تعبئة الجرعة حتى النقرة.", hello:{k:"أديره فقط؟ مع البخاخ كنت أرجّه."}},
  {name:"الزفير", say:"اسحب الجهاز بعيداً عن فمه، فيزفر.", hello:{k:"أزفر؟ ظننت أن عليّ أن أشهق."}},
  {name:"الشفتان", say:"اسحب الجهاز إلى فمه.", hello:{k:"أطبق شفتيّ تماماً؟"}},
  {name:"الشهيق", say:"اسحب إلى الأعلى بسرعة: يشهق بقوة.", hello:{k:"بسرعة؟ مع البخاخ كانوا يقولون دائماً: ببطء."}},
  {name:"الحبس", say:"انقر على الدائرة: يحبس نفَسه.", hello:{k:"إلى متى؟"}},
  {name:"المضمضة", say:"انقر على كأس الماء: الغطاء، ثم المضمضة.", hello:{k:"أتمضمض؟ لماذا؟"}}],
 klick:"نقرة. الجرعة جاهزة.", reingepustet:{k:"أوه، نفختُ في الجهاز.", i:"أبعد الجهاز عن فمه أولاً، ثم الزفير."},
 ausOk:"زفر حتى النهاية.", lippenOk:{k:"هكذا، محكم."}, zuSanft:{k:"لم يدخل شيء تقريباً.", i:"بلطف زائد. يبقى المسحوق في الجهاز. أسرع وأقوى."},
 einOk:"شهيق قوي وعميق. المسحوق في الرئتين.", zuFrueh:{k:"أف، تنفّست من جديد.", i:"ليس بعد. احبسه من خمس إلى عشر ثوانٍ."},
 haltOk:"حبسٌ جيد. الآن يزفر بعيداً عن الجهاز.", spuelOk:{k:"آه، حتى لا يبقى شيء في الفم."},
 zeig:"أرني الحركة", lang:"ببطء", schnell:"بقوة", okH:"التقنية صحيحة",
 expl:'<ul class="md-li"><li>التعبئة: الجهاز مستقيم، والإدارة حتى النقرة.</li><li>الزفير بعيداً عن الجهاز. النفخ فيه يبلّل المسحوق ويطيّر الجرعة.</li><li>الشفتان محكمتان حول قطعة الفم، ثم شهيق قوي وسريع وعميق. دون شهيق قوي لا يتفكك المسحوق.</li><li>حبس النفَس من خمس إلى عشر ثوانٍ، ثم المضمضة. هذا يقي من فطريات الفم وبحة الصوت.</li></ul>',
 skip:"تخطَّ هذه الخطوة", skipH:"تم التخطي · 0 نقاط", weiter:"التالي ←", nochmal:"مرة أخرى",
 hinweis:"M01 · hv_30، الخطوة 6 (بدل الترتيب). موافق عليه. الرسم والنصوص مؤقتة."}};
['de','en','ar'].forEach(function(l){DATA_INHALATOR[l].modell='inhalator'});
['de','en','ar'].forEach(function(l){DATA_INHALATOR[l].bilder={szene:"assets/PCG_MOD_M01_SZENE_RUHE_v001.webp",aus:"assets/PCG_MOD_M01_SZENE_AUS_v001.webp",ein:"assets/PCG_MOD_M01_SZENE_EIN_v001.webp",geraet:"assets/PCG_MOD_M01_GERAET_v001.webp",kappe:"assets/PCG_MOD_M01_GERAET_KAPPE_v001.webp",glas:"assets/PCG_MOD_M01_GLAS_v001.webp"}});

  var T=TOPICS.ih_inhalation, K={de:'steps',en:'steps_en',ar:'steps_ar'};
  ['de','en','ar'].forEach(function(l){ var S=T[K[l]]; if(!S||!S[5]||S[5].mech!=='sequence') return;
    var D=DATA_INHALATOR[l]; D.hinweis=''; S[5]={mech:'modell',data:D}; });
})();
