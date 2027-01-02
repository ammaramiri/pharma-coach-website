/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_22_rb_erstverordnung"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* =====================================================================
   HV-TISCH · CUS022 · rb_erstverordnung · Der Lagerist
   Rezeptbelieferung 01 · erste Stufe der Kategorie (Regel 12.11.2026)
   Inhalt: 02_Fallsammlungen/FALL_HV_22_rb_erstverordnung_v3.md,
   v2 abgenommen 16.11.2026, v3 (Triple Whammy, Szene 2) abgenommen 19.11.2026.
   Rezept: rotes Muster 16 aus js/m16.js (Dokumenttyp "m16r").
   Neue Mechanik: gespraech (Schritt 4).
   Punkte: rezept 25 · ask3 25 · gespraech 30 · mcq 25 · mcq 50 ·
   dose 20 · truefalse 25 = 200. mcq: 2 von hoechstens 3.
   Personen, Praxis, Kasse und Nummern konstruiert.
===================================================================== */

var RB22_REZ = {
  kasse:"Nordwaldt Kasse", kassen_nr:"101574223", vnr:"N000000106",
  status:"1000000", bsnr:"379114800", lanr:"884102301", datum:"12.11.26",
  vname:"Asante", vvorname:"Joseph", vstrasse:"Lindenkamp 9", vort:"50667 Köln",
  geb:"14.03.68",
  rx1:"Ramipril 2,5 mg Tabletten   50 St.   N2",
  rx2:"1-0-0",
  st1:"Dr. med. H. Brenner", st2:"Fachärztin für Allgemeinmedizin",
  st3:"Mühlenstraße 4", st4:"50667 Köln", st5:"Tel. 0221 000000"
};
var RB22_DOC = { type:"m16r", set:RB22_REZ, checks:["gebuehr_pflicht"] };

var RB22_IMG = {
  a:"assets/PCG_SCN_CUS022_A_ENTRANCE_v001.webp",
  b:"assets/PCG_SCN_CUS022_B_COUNTER_v001.webp",
  c:"assets/PCG_SCN_CUS022_C_OTS_v001.webp",
  d:"assets/PCG_SCN_CUS022_D_HANDOVER_v001.webp",
  rez:"assets/PCG_DET_CUS022_01_REZEPT_v001.webp",
  ibu:"assets/PCG_DET_CUS022_02_SCHMERZMITTEL_v001.webp",
  morgen:"assets/PCG_DET_CUS022_03_JEDEN_MORGEN_v001.webp",
  neutral:"assets/PCG_CU_CUS022_P04_CU-NEUTRAL_v001.webp",
  talk:"assets/PCG_CU_CUS022_P05_CU-TALK_v001.webp",
  happy:"assets/PCG_CU_CUS022_P06_CU-HAPPY_v001.webp",
  upset:"assets/PCG_CU_CUS022_P07_CU-UPSET_v001.webp"
};

TOPICS.rb_erstverordnung = {
  persona:"lagerist", cus:"CUS022",
  de:"Ramipril kommt dazu", en:"Ramipril is added", ar:"Ramipril دواء جديد يُضاف للضغط",
  tag:"HV",
  banner:"assets/PCG_CARD_CUS022_v001.webp",
  sub:{de:"HV-Tisch · Rezeptbelieferung", en:"Counter · Dispensing a prescription", ar:"الكاونتر · صرف وصفة"},
  badges:[],

/* ============================== DEUTSCH ============================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Der Kunde kommt",
  title:"Ein Mann kommt mit einem roten Muster-16-Rezept herein", cta:"Reagieren →",
  visual:{seq:[{img:RB22_IMG.a, ms:1700},{img:RB22_IMG.rez, ms:1800}]},
  bubbles:[{who:"Kunde",txt:"Guten Morgen. Ich hab hier ein Rezept."},
           {who:"Kunde",txt:"Geht das schnell? Ich komm grad von der Nachtschicht."}]}},

 {mech:"rezept",data:{kicker:"Szene 2 · Erst lesen, dann fragen",
  title:"Bevor ich frage, lese ich das Rezept. Ein Feld beantwortet schon eine Frage, die ich ihm sonst stellen müsste. Tippe es an.",
  hint:"Was der Arzt aufgeschrieben hat, bestätige ich. Ich frage es nicht neu ab.",
  scene:RB22_IMG.rez, doc:RB22_DOC, answer:"rx2", loesung:"Dosierungsangabe „1-0-0“",
  p:25, p2:10, tries:3,
  okH:"Die Dosierungsangabe", badH:"Keine Frage an den Kunden",
  missNote:"Dieses Feld beantwortet keine Frage, die ich ihm stellen müsste.",
  wrong:{versicherter:"Der Name sagt, wer Patient ist, nicht wer vor dir steht.",
         datum:"Das Datum sagt, ob das Rezept gültig ist. Keine Beratungsfrage.",
         kasse:"Abrechnung, keine Beratung.",
         rx1:"Was abgegeben wird. Wie es eingenommen wird, steht eine Zeile tiefer.",
         stempel:"Wer verordnet hat. Gefragt ist, was er gesagt hat.",
         autidem_1:"Das Kreuz regelt den Austausch, nicht die Einnahme."},
  expl:"Seit November 2020 muss auf jeder Verordnung eine Dosierungsangabe stehen oder der Hinweis, dass ein Medikationsplan oder eine schriftliche Dosieranweisung vorliegt (§2 Abs. 1 Nr. 7 AMVV). Hier steht die Dosierung selbst: <b>1-0-0</b>. Stünde dort nur <b>Dj</b>, hieße das etwas anderes: Eine schriftliche Dosieranweisung oder ein Medikationsplan liegt vor – „Dj“ allein ist keine Dosierung, und „Dj: 1-0-0“ ist keine übliche Schreibweise. Die Frage „Was hat der Arzt zur Dosierung gesagt?“ wird damit zur Bestätigung: „Eine Tablette morgens, so hat er es Ihnen auch erklärt?“ Der Name beantwortet dagegen nicht, für wen das Arzneimittel ist. Vor mir kann ebenso gut der Sohn oder der Nachbar stehen. Welche Fragen bei jeder Rezeptbelieferung gestellt werden, kommt in Szene 3. Herstellerwahl (Rabattvertrag, aut idem) und Gültigkeit des Muster-16-Rezepts prüfe ich bei der Abgabe im System – in dieser Stufe geht es um die Beratung."}},

 {mech:"ask3",data:{kicker:"Szene 3 · Die fünf Fragen dieser Stufe",
  title:"Er will schnell weg. Wähle die fünf Fragen, die in dieser Stufe bei jeder Rezeptbelieferung gestellt werden.",
  scene:RB22_IMG.b, hint:"Noch {n} Fragen übrig.", pick:5, goodVal:5,
  okH:"Die fünf Fragen gestellt", badH:"Fragen verschenkt",
  questions:[
   {q:"Ist das Arzneimittel für Sie selbst?",a:"Ja, für mich.",val:5},
   {q:"Wogegen hat der Arzt es Ihnen verschrieben?",a:"Blutdruck. Die Wassertablette reicht wohl nicht mehr, sagt der Doktor.",val:5},
   {q:"Bekommen Sie das zum ersten Mal?",a:"Das hier ja. Die Wassertablette nehm ich seit letztem Jahr.",val:5},
   {q:"Wie hat der Arzt Ihnen die Einnahme erklärt?",a:"Eine morgens. Mehr hat er nicht gesagt.",val:5},
   {q:"Haben Sie Allergien gegen Medikamente?",a:"Nicht dass ich wüsste.",val:5},
   {q:"Wie hoch war Ihr Blutdruck genau?",a:"Weiß ich nicht mehr. Irgendwas mit hundertsechzig.",val:0},
   {q:"Haben Sie Ihre Versichertenkarte dabei?",a:"Wieso, das Rezept ist doch da.",val:0},
   {q:"Möchten Sie lieber ein pflanzliches Mittel?",a:"Der Arzt hat das hier aufgeschrieben.",val:0},
   {q:"Rauchen Sie?",a:"Seit zehn Jahren nicht mehr.",val:0}],
  expl:"Die fünf Fragen dieser Stufe – kein fester Kanon des BAK-Leitfadens, der für wen, Erst- oder Wiederholungsverordnung und wogegen als Kern nennt: für wen · wogegen · zum ersten Mal oder schon länger · was der Arzt zur Dosierung gesagt hat · Allergien. Die Frage nach anderen Mitteln, auch ohne Rezept, kommt gleich in Szene 4 dazu und ist genauso Pflicht. „Zum ersten Mal“ entscheidet den Umfang: Beim ersten Mal wird vollständig beraten, bei einer Folgeverordnung nach Erfahrung und Nebenwirkungen gefragt. Blutdruckwerte sind Sache des Arztes, Karte und Kosten sind Verwaltung."}},

 {mech:"gespraech",data:{kicker:"Szene 4 · Was nimmt er sonst?",
  title:"Ich will wissen, ob er noch andere Mittel nimmt. Was sage ich?",
  scene:RB22_IMG.c, wer:"Kunde", flag:"ibu",
  options:[
   {t:"„Nehmen Sie sonst noch andere Medikamente ein?“",p:5,tr:0,flag:"verpasst",img:RB22_IMG.neutral,
    a:"„Nur die Wassertablette, seit letztem Jahr.“",
    h:"Geschlossene Frage",x:"Die Tablette vom Arzt nennt er. Was er ohne Rezept kauft, zählt er nicht als „Medikament“."},
   {t:"„Was nehmen Sie sonst, auch ohne Rezept?“",p:30,tr:8,ok:true,flag:"gefunden",img:RB22_IMG.ibu,
    a:"„Die Wassertablette vom Doktor, HCT, seit letztem Jahr. Und ohne Rezept? Ach so, die hier.“ Er zieht einen angebrochenen Blister aus der Jackentasche. „Ibuprofen 400. Fast jeden Tag, für den Rücken. Seit ein paar Wochen.“",
    h:"Offene Frage mit Selbstmedikation",x:"Offene Frage mit W-Wort, dazu ausdrücklich die Mittel ohne Rezept."},
   {t:"„Sonst nehmen Sie ja wohl nichts, oder?“",p:0,tr:-5,flag:"verpasst",img:RB22_IMG.neutral,
    a:"„Nee.“",
    h:"Suggestivfrage",x:"Die Antwort ist in der Frage schon vorgegeben."},
   {t:"„Haben Sie einen Medikationsplan vom Arzt?“",p:10,tr:2,flag:"verpasst",img:RB22_IMG.neutral,
    a:"„Einen was? Nein. Ich nehm nur die Wassertablette, und jetzt das hier.“",
    h:"Richtig, aber nicht genug",x:"Der Plan zeigt, was der Arzt verordnet hat. Die Selbstmedikation steht fast nie darauf."}],
  folge:{wenn:"verpasst", img:RB22_IMG.ibu, kicker:"Etwas später, beim Bezahlen",
    a:"„Ach, und packen Sie mir noch eine Packung Ibuprofen 400 dazu. Die sind fast alle.“",
    x:"Jetzt erst erfahre ich es. Hätte er es nicht zufällig gesagt, wäre er mit allen dreien nach Hause gegangen: Wassertablette, Ramipril, Ibuprofen."},
  expl:"Viele Kunden zählen Mittel ohne Rezept nicht als „Medikament“. Die geschlossene Frage „Nehmen Sie andere Medikamente?“ bekommt deshalb oft ein ehrliches, aber falsches „Nein“. Die Frage mit W-Wort und dem Zusatz „auch ohne Rezept“ holt die Selbstmedikation auf den Tresen."}},

 {mech:"mcq",data:{kicker:"Szene 5 · Drei Mittel, eine Niere",
  title:"„Das ist doch nur ein Schmerzmittel!“ Seit einem Jahr HCT, heute Ramipril dazu, täglich Ibuprofen. Was ist das Problem?",
  scene:RB22_IMG.upset, seconds:60,
  timeoutH:"Zeit abgelaufen", timeoutX:"Diuretikum, ACE-Hemmer und NSAR zusammen: der Triple Whammy. Das muss erkannt werden.",
  options:[
   {t:"Triple Whammy: Die drei zusammen gefährden die Niere.",p:25,tr:6,ok:true,h:"Richtig erkannt",
    x:"<b>Triple Whammy</b> heißt die Dreierkombination aus Diuretikum, ACE-Hemmer oder Sartan und NSAR. Das NSAR verengt das zuführende Gefäß des Glomerulus, der ACE-Hemmer erweitert das abführende, das Diuretikum senkt das Volumen. Zusammen fällt die Filtrationsleistung. In einer großen Studie (BMJ 2013) war die Zweierkombination nicht mit mehr akutem Nierenversagen verbunden, die Dreierkombination schon (Rate Ratio 1,31), am stärksten in den ersten 30 Tagen (1,82). Mit dem heutigen Rezept beginnen genau diese 30 Tage. Dazu schwächt das NSAR die Blutdrucksenkung ab."},
   {t:"Ibuprofen verstärkt Ramipril, der Blutdruck fällt zu tief.",p:0,tr:-4,h:"Richtung vertauscht",
    x:"Umgekehrt. NSAR schwächen die Blutdrucksenkung ab. Das eigentliche Risiko ist die Niere."},
   {t:"Relevant ist hier nur der Magen, nicht der Blutdruck.",p:5,tr:-2,h:"Halb gesehen",
    x:"Das Magenrisiko ist real, aber nicht das Thema der neuen Verordnung."},
   {t:"Ibuprofen hemmt über CYP den Abbau von Ramipril in der Leber.",p:0,tr:-4,h:"Falscher Mechanismus",
    x:"Pharmakodynamisch über die Niere, keine CYP-Hemmung."}]}},

 {mech:"mcq",data:{kicker:"Szene 6 · Die Entscheidung",
  title:"Hinter ihm warten zwei Kunden. Was tue ich jetzt?",
  scene:RB22_IMG.b, seconds:60,
  timeoutH:"Zeit abgelaufen", timeoutX:"Er geht mit Wassertablette, Ramipril und Ibuprofen nach Hause, und niemand hat es angesprochen.",
  options:[
   {t:"Abgeben, Ibuprofen stoppen, Praxis nachher informieren, Rücken zum Arzt.",p:15,tr:0,h:"Richtig erkannt, falsche Reihenfolge",x:"Das Ibuprofen ist richtig erkannt. Offen bleibt aber die Anfangsdosis: Läuft das HCT weiter, nennt die Fachinformation 1,25 mg zum Start, verordnet sind 2,5 mg. Dieser Zweifel wird vor der Abgabe mit der Praxis geklärt, nicht danach."},
   {t:"Ich kläre die Anfangsdosis unter HCT jetzt mit der Praxis und rate vom täglichen Ibuprofen ab.",p:50,tr:10,ok:true,h:"Die richtige Entscheidung",x:"Unter weiterlaufendem Diuretikum nennt die Fachinformation 1,25 mg Ramipril als Startdosis, verordnet sind 2,5 mg. Solche Bedenken kläre ich vor der Abgabe mit der Praxis (§ 17 ApBetrO), ohne die Verordnung selbst zu ändern: Anfangsdosis, ob das HCT weiterläuft, Nierenwerte und Kalium vor dem Start und die Kontrolle danach. Das ist keine Verweigerung, sondern ein Anruf, während die zwei Kunden kurz warten. Dazu das Ibuprofen: Unter Diuretikum plus ACE-Hemmer soll kein NSAR laufen, und täglich über Wochen überschreitet es ohnehin die Selbstmedikation. Die zweite Packung gebe ich nicht mit. Den Rücken klärt er beim Arzt; bis dahin Wärme und Bewegung, Paracetamol nur in erlaubter Dosis, wenn nichts dagegen spricht."},
   {t:"Ramipril abgeben, Ibuprofen gegen Diclofenac tauschen, das ist stärker.",p:0,tr:-10,h:"Gleiches Problem, größer",
    x:"Diclofenac ist ebenfalls ein NSAR: dieselbe Interaktion, höheres Herz-Kreislauf-Risiko.", gefahr:true, echo:"Diclofenac, das ist ja noch besser. Dann merke ich den Rücken gar nicht mehr.", schaden:"Diuretikum, Ramipril und Diclofenac laufen zusammen. Nach zwei Wochen steigen Kreatinin und Kalium, die Niere wird geschädigt."},
   {t:"Ramipril abgeben und das Ibuprofen nicht ansprechen, um Zeit zu sparen.",p:0,tr:-6,h:"Erkannt und geschwiegen",
    x:"Erkennen ohne Handeln ist das teuerste Versäumnis. Zwei Sätze kosten keine Minute.", gefahr:true, echo:"Danke, ging ja schnell heute.", schaden:"Er nimmt weiter täglich Ibuprofen zum Diuretikum und jetzt Ramipril. Nach zwei Wochen versagen die Nieren akut, er kommt ins Krankenhaus."}]}},

 {mech:"dose",data:{kicker:"Szene 7 · Jeden Morgen",
  title:"„Und wenn ich nichts merke?“ Ab wie vielen Wochen ist mit der vollen Blutdrucksenkung zu rechnen? Stelle die Zeit in Wochen ein.",
  scene:RB22_IMG.morgen,
  min:0,max:12,step:1,unit:"Wochen",target:3,tol:1,right:"3–4",starts:[0,1,10,12],cta:"Bestätigen",
  exactH:"Genau richtig",exactX:"Die volle Wirkung baut sich über etwa drei bis vier Wochen auf; ab drei Wochen ist mit ihr zu rechnen. Bluthochdruck spürt man meist nicht, also spürt man auch die Senkung nicht. Genau deshalb setzen viele nach einer Woche ab. Der Satz dagegen: „Sie merken nichts, und trotzdem wirkt es.“",
  closeH:"Richtige Größenordnung",closeX:"Drei bis vier Wochen bis zur vollen Wirkung. Sag es ihm in Wochen, nicht als „bald“.",
  wrongH:"Absetzen programmiert",highX:"Zu lang. Eine Wirkung ist schon nach Tagen messbar.",lowX:"Zu kurz. Wer sofortige Wirkung erwartet, hält es für wirkungslos und hört auf."}},

 {mech:"truefalse",data:{kicker:"Szene 8 · Beim Bezahlen",
  title:"Das Wichtigste für das erste Mal. Richtig oder falsch?",
  scene:RB22_IMG.d, trueLabel:"Richtig", falseLabel:"Falsch",
  okH:"Erstberatung sitzt", badH:"Lücken in der Erstberatung",
  items:[
   {t:"Trockener Reizhusten ist ein Grund, die Tabletten sofort wegzulassen.",ok:false,why:"Er ist ein Grund, den Arzt anzusprechen. Es gibt Alternativen, aber nicht ohne Arzt."},
   {t:"Schwellen Lippen oder Zunge an, ist das ein Notfall: 112.",ok:true,why:"Angioödem. Selten, aber lebensbedrohlich."},
   {t:"In den ersten Tagen kann beim Aufstehen Schwindel auftreten.",ok:true,why:"Besonders bei der ersten Dosis und zusammen mit der Wassertablette. Langsam aufstehen, nach der Nachtschicht nicht gleich Auto fahren. Hält es an, zum Arzt."},
   {t:"Salzersatz mit Kalium ist unbedenklich, weil er kein Kochsalz enthält.",ok:false,why:"ACE-Hemmer erhöhen das Kalium. Kaliumsalz verstärkt das."},
   {t:"Bei Durchfall, Erbrechen oder Fieber melde ich mich beim Arzt.",ok:true,why:"Flüssigkeitsverlust trifft die Niere zusätzlich zu Wassertablette und ACE-Hemmer. Ob etwas pausiert wird, entscheidet der Arzt."}],
  expl:"Beim ersten ACE-Hemmer: Reizhusten ist häufig und ein Grund für den Arzt, nicht für eigenmächtiges Absetzen. Schwellungen an Lippen, Zunge oder Rachen sind ein Notfall. Schwindel beim Aufstehen kommt in den ersten Tagen vor, vor allem bei der ersten Dosis unter dem Diuretikum – langsam aufstehen und nach der Morgendosis nicht gleich fahren. Kaliumhaltige Salzersatzmittel meiden. Bei Durchfall, Erbrechen oder Fieber den Arzt anrufen, denn Wassertablette und ACE-Hemmer machen die Niere empfindlich für Flüssigkeitsverlust. Die Tablette jeden Morgen zur gleichen Zeit.<br><br><i>„Danke. Dann lass ich das Ibuprofen jetzt mal weg und sag's dem Doktor.“</i>"}}
  ],

/* ============================== ENGLISH ============================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · The customer arrives",
  title:"A man comes in with a red Muster 16 prescription", cta:"React →",
  visual:{seq:[{img:RB22_IMG.a, ms:1700},{img:RB22_IMG.rez, ms:1800}]},
  bubbles:[{who:"Customer",txt:"Morning. I've got a prescription here."},
           {who:"Customer",txt:"Can we be quick? I've just come off the night shift."}]}},

 {mech:"rezept",data:{kicker:"Scene 2 · Read first, then ask",
  title:"Before I ask, I read the prescription. One field already answers a question I would otherwise have to ask him. Tap it.",
  hint:"What the doctor wrote down, I confirm. I don't ask it again.",
  scene:RB22_IMG.rez, doc:RB22_DOC, answer:"rx2", loesung:"Dosage instruction \"1-0-0\"",
  p:25, p2:10, tries:3,
  okH:"The dosage instruction", badH:"No question for the customer",
  missNote:"This field answers no question I would have to ask him.",
  wrong:{versicherter:"The name tells you who the patient is, not who is standing in front of you.",
         datum:"The date tells you whether the prescription is valid. Not a counselling question.",
         kasse:"Billing, not counselling.",
         rx1:"What is dispensed. How it is taken is one line below.",
         stempel:"Who prescribed. The question is what he said.",
         autidem_1:"This box governs substitution, not intake."},
  expl:"Since November 2020 every German prescription must carry a dosage instruction or a note that a medication plan or written instruction exists (§2(1) no. 7 AMVV). Here the dosage itself is written: <b>1-0-0</b>. If it said only <b>Dj</b>, that would mean something else: a written dosage instruction or medication plan exists – “Dj” alone is not a dosage, and “Dj: 1-0-0” is not standard notation. So the question about what the doctor said becomes a confirmation: \"One tablet in the morning, is that how he explained it?\" The name does not tell you who the medicine is for: the son or the neighbour could just as well be standing there. Which questions are asked with every prescription comes in scene 3. Manufacturer choice (discount contract, aut idem) and the validity of the Muster 16 prescription are checked in the system at dispensing – this stage is about counselling."}},

 {mech:"ask3",data:{kicker:"Scene 3 · The five questions of this stage",
  title:"He wants to leave quickly. Pick the five questions this stage asks with every prescription.",
  scene:RB22_IMG.b, hint:"{n} questions left.", pick:5, goodVal:5,
  okH:"The five questions asked", badH:"Questions wasted",
  questions:[
   {q:"Is the medicine for you?",a:"Yes, for me.",val:5},
   {q:"What did the doctor prescribe it for?",a:"Blood pressure. The water tablet isn't enough any more, the doctor says.",val:5},
   {q:"Is this the first time you're getting it?",a:"This one, yes. I've been on the water tablet since last year.",val:5},
   {q:"How did the doctor explain taking it?",a:"One in the morning. That's all he said.",val:5},
   {q:"Do you have any drug allergies?",a:"Not that I know of.",val:5},
   {q:"What exactly was your blood pressure?",a:"Can't remember. Something like a hundred and sixty.",val:0},
   {q:"Do you have your insurance card?",a:"Why, the prescription is right here.",val:0},
   {q:"Would you prefer a herbal remedy?",a:"The doctor wrote this one.",val:0},
   {q:"Do you smoke?",a:"Not for ten years.",val:0}],
  expl:"The five questions of this stage – not a fixed canon of the BAK guideline, whose core is for whom, first or repeat prescription, and for what: for whom · for what · first time or repeat · what the doctor said about the dose · allergies. The question about other products, including over-the-counter ones, follows in scene 4 and is just as mandatory. \"First time\" decides the scope: full counselling the first time, experience and side effects on a repeat. Blood pressure values are the doctor's business; card and cost are administration."}},

 {mech:"gespraech",data:{kicker:"Scene 4 · What else does he take?",
  title:"I want to know whether he takes anything else. What do I say?",
  scene:RB22_IMG.c, wer:"Customer", flag:"ibu",
  options:[
   {t:"\"Are you taking any other medicines at all?\"",p:5,tr:0,flag:"verpasst",img:RB22_IMG.neutral,
    a:"\"Just the water tablet, since last year.\"",
    h:"Closed question",x:"He names the doctor's tablet. What he buys without a prescription doesn't count as \"medicine\" to him."},
   {t:"\"What else do you take, even over the counter?\"",p:30,tr:8,ok:true,flag:"gefunden",img:RB22_IMG.ibu,
    a:"\"The water tablet from the doctor, HCT, since last year. And without a prescription? Oh, these.\" He pulls a half-used blister out of his jacket pocket. \"Ibuprofen 400. Almost every day, for my back. For a few weeks now.\"",
    h:"Open question including self-medication",x:"A question word, plus explicit mention of products without a prescription."},
   {t:"\"You're not taking anything else, are you?\"",p:0,tr:-5,flag:"verpasst",img:RB22_IMG.neutral,
    a:"\"Nope.\"",
    h:"Leading question",x:"The answer is already built into the question."},
   {t:"\"Do you have a medication plan from your own GP?\"",p:10,tr:2,flag:"verpasst",img:RB22_IMG.neutral,
    a:"\"A what? No. I only take the water tablet, and now this.\"",
    h:"Correct but not enough",x:"The plan shows what the doctor prescribed. Self-medication is almost never on it."}],
  folge:{wenn:"verpasst", img:RB22_IMG.ibu, kicker:"A little later, at the till",
    a:"\"Oh, and add a pack of ibuprofen 400. I'm nearly out.\"",
    x:"Only now do I find out. Had he not mentioned it by chance, he would have gone home with all three: water tablet, ramipril, ibuprofen."},
  expl:"Many customers don't count non-prescription products as \"medicine\". The closed question therefore often gets an honest but wrong \"no\". A question word plus \"including without a prescription\" brings self-medication onto the counter."}},

 {mech:"mcq",data:{kicker:"Scene 5 · Three drugs, one kidney",
  title:"\"It's only a painkiller!\" HCT for a year, ramipril added today, ibuprofen daily. What is the problem?",
  scene:RB22_IMG.upset, seconds:60,
  timeoutH:"Time's up", timeoutX:"Diuretic, ACE inhibitor and NSAID together: the triple whammy. This has to be recognised.",
  options:[
   {t:"Triple whammy: together the three endanger the kidney.",p:25,tr:6,ok:true,h:"Correct",
    x:"The <b>triple whammy</b> is the combination of a diuretic, an ACE inhibitor or ARB, and an NSAID. The NSAID narrows the afferent arteriole, the ACE inhibitor widens the efferent one, the diuretic lowers volume. Together, filtration falls. In a large study (BMJ 2013) the double combination was not linked to more acute kidney injury, the triple one was (rate ratio 1.31), highest in the first 30 days (1.82). Today's prescription starts exactly those 30 days. The NSAID also blunts the blood pressure effect."},
   {t:"Ibuprofen boosts ramipril, pressure drops too low.",p:0,tr:-4,h:"Direction reversed",
    x:"The opposite: NSAIDs blunt the effect. The real risk is the kidney."},
   {t:"Only the stomach matters here, not blood pressure.",p:5,tr:-2,h:"Only half the picture",
    x:"The GI risk is real, but it is not what this new prescription is about."},
   {t:"Ibuprofen blocks ramipril breakdown in the liver via CYP.",p:0,tr:-4,h:"Wrong mechanism",
    x:"Pharmacodynamic, via the kidney. No CYP inhibition."}]}},

 {mech:"mcq",data:{kicker:"Scene 6 · The decision",
  title:"Two customers are waiting behind him. What do I do now?",
  scene:RB22_IMG.b, seconds:60,
  timeoutH:"Time's up", timeoutX:"He goes home with water tablet, ramipril and ibuprofen and nobody said a word.",
  options:[
   {t:"Dispense, stop ibuprofen, inform the practice later, back pain to the GP.",p:15,tr:0,h:"Right finding, wrong order",x:"The ibuprofen is spotted correctly. But the starting dose is open: if the HCT continues, the SmPC names 1.25 mg to start, and 2.5 mg is prescribed. This doubt is clarified with the practice before dispensing, not afterwards."},
   {t:"I clarify the starting dose under HCT with the practice now and advise against daily ibuprofen.",p:50,tr:10,ok:true,h:"The right decision",x:"With the diuretic continuing, the SmPC names 1.25 mg ramipril as the starting dose; 2.5 mg is prescribed. I clarify such concerns with the practice before dispensing (§ 17 ApBetrO), without changing the prescription myself: starting dose, whether the HCT continues, kidney function and potassium before the start and the follow-up after it. That is not a refusal but a phone call while the two customers wait briefly. Then the ibuprofen: no NSAID should run with a diuretic plus an ACE inhibitor, and daily use over weeks exceeds self-medication anyway. I do not hand over the second pack. He clarifies his back with the doctor; until then warmth and movement, paracetamol only at the permitted dose if nothing speaks against it."},
   {t:"Dispense ramipril, swap ibuprofen for diclofenac, it's stronger.",p:0,tr:-10,h:"Same problem, only bigger",
    x:"Diclofenac is also an NSAID: same interaction, higher cardiovascular risk.", gefahr:true, echo:"Diclofenac, that's even better. Then I won't feel my back at all.", schaden:"Diuretic, ramipril and diclofenac run together. After two weeks creatinine and potassium rise and the kidneys are damaged."},
   {t:"Dispense ramipril and leave the ibuprofen unmentioned to save time.",p:0,tr:-6,h:"Spotted, but said nothing",
    x:"Recognising without acting is the costliest omission. Two sentences take less than a minute.", gefahr:true, echo:"Thanks, that was quick today.", schaden:"He keeps taking ibuprofen daily with the diuretic and now ramipril. After two weeks his kidneys fail acutely and he is admitted to hospital."}]}},

 {mech:"dose",data:{kicker:"Scene 7 · Every morning",
  title:"\"And if I don't feel anything?\" From how many weeks is the full blood pressure effect expected? Set the time in weeks.",
  scene:RB22_IMG.morgen,
  min:0,max:12,step:1,unit:"weeks",target:3,tol:1,right:"3–4",starts:[0,1,10,12],cta:"Confirm",
  exactH:"Exactly right",exactX:"The full effect builds over about three to four weeks; expect it from three weeks. High blood pressure usually isn't felt, so neither is its lowering. That is why many stop after a week. The sentence against it: \"You won't feel anything, and it still works.\"",
  closeH:"Right order of magnitude",closeX:"Three to four weeks to the full effect. Say it in weeks, not \"soon\".",
  wrongH:"Discontinuation built in",highX:"Too long. An effect is measurable within days.",lowX:"Too short. Anyone who expects an instant effect thinks it doesn't work and stops."}},

 {mech:"truefalse",data:{kicker:"Scene 8 · At the till",
  title:"The essentials for the first time. True or false?",
  scene:RB22_IMG.d, trueLabel:"True", falseLabel:"False",
  okH:"First-time counselling done", badH:"Gaps in the counselling",
  items:[
   {t:"A dry cough is a reason to stop the tablets right away.",ok:false,why:"It is a reason to see the doctor. Alternatives exist, but not without the doctor."},
   {t:"If lips or tongue swell, it's an emergency: call 112.",ok:true,why:"Angioedema. Rare but life-threatening."},
   {t:"In the first days you may feel dizzy when standing up.",ok:true,why:"Especially with the first dose and together with the water tablet. Stand up slowly, and don't drive straight after the night shift. If it persists, see the doctor."},
   {t:"Potassium salt substitute is harmless because it has no table salt.",ok:false,why:"ACE inhibitors raise potassium. Potassium salt adds to it."},
   {t:"With diarrhoea, vomiting or fever, I contact the doctor.",ok:true,why:"Fluid loss hits the kidney on top of the water tablet and the ACE inhibitor. Whether anything is paused is the doctor's decision."}],
  expl:"First ACE inhibitor: a dry cough is common and a reason to see the doctor, not to stop alone. Swelling of lips, tongue or throat is an emergency. Dizziness on standing up occurs in the first days, above all with the first dose alongside the diuretic – stand up slowly and don't drive straight after the morning dose. Avoid potassium salt substitutes. With diarrhoea, vomiting or fever call the doctor: water tablet and ACE inhibitor make the kidney sensitive to fluid loss. One tablet every morning at the same time.<br><br><i>\"Thanks. I'll leave the ibuprofen for now and tell the doctor.\"</i>"}}
  ],

/* =============================== العربية =============================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · وصول الزبون",
  title:"رجل يدخل ومعه وصفة Muster 16 حمراء", cta:"تصرّف ←",
  visual:{seq:[{img:RB22_IMG.a, ms:1700},{img:RB22_IMG.rez, ms:1800}]},
  bubbles:[{who:"الزبون",txt:"صباح الخير. معي وصفة."},
           {who:"الزبون",txt:"هل يمكن أن نسرع؟ خرجت للتو من الوردية الليلية."}]}},

 {mech:"rezept",data:{kicker:"المشهد 2 · أقرأ أولاً ثم أسأل",
  title:"قبل أن أسأل، أقرأ الوصفة. خانة واحدة تجيب مسبقاً عن سؤال كنت سأطرحه عليه. اضغط عليها.",
  hint:"ما كتبه الطبيب مؤكَّد أصلاً، فلا أسأل عنه من جديد.",
  scene:RB22_IMG.rez, doc:RB22_DOC, answer:"rx2", loesung:"بيان الجرعة «1-0-0»",
  p:25, p2:10, tries:3,
  okH:"بيان الجرعة", badH:"ليس سؤالاً للزبون",
  missNote:"هذه الخانة لا تجيب عن سؤال كنت سأطرحه عليه.",
  wrong:{versicherter:"الاسم يخبرني من المريض، لا من يقف أمامي.",
         datum:"التاريخ يخبرني إن كانت الوصفة صالحة. ليس سؤال استشارة.",
         kasse:"محاسبة، لا استشارة.",
         rx1:"ماذا يُصرف. أما كيف يُؤخذ ففي السطر الذي تحته.",
         stempel:"من وصف الدواء. والسؤال عمّا قاله.",
         autidem_1:"هذه الخانة تنظّم الاستبدال، لا طريقة الأخذ."},
  expl:"منذ نوفمبر 2020 يجب أن تحمل كل وصفة في ألمانيا بيان الجرعة، أو إشارة إلى وجود خطة دوائية أو تعليمات جرعة مكتوبة (§2 Abs. 1 Nr. 7 AMVV). هنا مكتوبة الجرعة نفسها: <b>1-0-0</b>. ولو كان مكتوباً <b>Dj</b> وحدها لكان المعنى غير ذلك: توجد تعليمات جرعة مكتوبة أو خطة أدوية، فـ«Dj» وحدها ليست جرعة، و«Dj: 1-0-0» ليست كتابة معتادة. فيصير سؤالي عمّا قاله الطبيب عن الجرعة تأكيداً لا استفهاماً: «قرص صباحاً، هكذا شرح لك؟». أما الاسم فلا يجيب لمن الدواء، فقد يقف أمامي الابن أو الجار. أما الأسئلة التي تُطرح عند صرف كل وصفة فتأتي في المشهد 3. أما اختيار الشركة المصنّعة (Rabattvertrag وaut idem) وصلاحية وصفة Muster 16 فأفحصهما في النظام عند الصرف، فهذه المرحلة للاستشارة."}},

 {mech:"ask3",data:{kicker:"المشهد 3 · أسئلة هذه المرحلة الخمسة",
  title:"يريد أن يمضي بسرعة. أختار الأسئلة الخمسة التي تطرحها هذه المرحلة عند صرف كل وصفة.",
  scene:RB22_IMG.b, hint:"بقي {n} أسئلة.", pick:5, goodVal:5,
  okH:"طرحت الأسئلة الخمسة", badH:"أضعت أسئلة",
  questions:[
   {q:"هل الدواء لك أنت؟",a:"نعم، لي.",val:5},
   {q:"لأي شكوى وصفه لك الطبيب؟",a:"للضغط. يقول الطبيب إن حبة الماء لم تعد تكفي.",val:5},
   {q:"هل هذه أول مرة تأخذه؟",a:"هذا نعم. أما حبة الماء فآخذها منذ السنة الماضية.",val:5},
   {q:"كيف شرح لك الطبيب طريقة الأخذ؟",a:"قرص صباحاً. لم يقل أكثر.",val:5},
   {q:"هل عندك حساسية من أدوية؟",a:"لا أعرف شيئاً من ذلك.",val:5},
   {q:"كم كان ضغطك بالضبط؟",a:"لا أذكر. شيء فيه مئة وستون.",val:0},
   {q:"هل معك بطاقة التأمين؟",a:"لماذا؟ الوصفة هنا.",val:0},
   {q:"هل تفضّل دواءً عشبياً؟",a:"الطبيب كتب هذا.",val:0},
   {q:"هل تدخّن؟",a:"لا، منذ عشر سنوات.",val:0}],
  expl:"أسئلة هذه المرحلة الخمسة، وليست قائمة ثابتة في دليل BAK الذي يجعل الأساس: لمن، وأول مرة أم تكرار، ولأي شكوى: لمن · لأي شكوى · أول مرة أم متكرر · ماذا قال الطبيب عن الجرعة · الحساسية. وسؤال الأدوية الأخرى، ولو بلا وصفة، يأتي في المشهد 4 وهو إلزامي مثله. سؤال «أول مرة» يحدّد حجم الاستشارة: شرح كامل في المرة الأولى، وسؤال عن التجربة والأعراض الجانبية في المرات التالية. قيم الضغط شأن الطبيب، والبطاقة والتكلفة إدارة لا استشارة."}},

 {mech:"gespraech",data:{kicker:"المشهد 4 · ماذا يأخذ غيره؟",
  title:"أريد أن أعرف إن كان يأخذ شيئاً آخر. ماذا أقول؟",
  scene:RB22_IMG.c, wer:"الزبون", flag:"ibu",
  options:[
   {t:"«هل تأخذ أدوية أخرى غير هذا الدواء؟»",p:5,tr:0,flag:"verpasst",img:RB22_IMG.neutral,
    a:"«حبة الماء فقط، منذ السنة الماضية.»",
    h:"سؤال مغلق",x:"يذكر حبة الطبيب، أما ما يشتريه بلا وصفة فلا يعدّه «دواءً»."},
   {t:"«ماذا تأخذ غيره، ولو بلا وصفة؟»",p:30,tr:8,ok:true,flag:"gefunden",img:RB22_IMG.ibu,
    a:"«حبة الماء من الطبيب، HCT، منذ السنة الماضية. وبلا وصفة؟ آه، هذه.» يُخرج شريطاً نصف فارغ من جيب جاكيته. «إيبوبروفين 400. كل يوم تقريباً، للظهر. منذ بضعة أسابيع.»",
    h:"سؤال مفتوح يشمل العلاج الذاتي",x:"سؤال بأداة استفهام، مع ذكر صريح لما يُشترى بلا وصفة."},
   {t:"«لا تأخذ شيئاً آخر غير هذا، صحيح؟»",p:0,tr:-5,flag:"verpasst",img:RB22_IMG.neutral,
    a:"«لا.»",
    h:"سؤال إيحائي",x:"الجواب مضمَّن في السؤال نفسه."},
   {t:"«هل معك خطة أدوية من الطبيب؟»",p:10,tr:2,flag:"verpasst",img:RB22_IMG.neutral,
    a:"«خطة ماذا؟ لا. آخذ حبة الماء فقط، والآن هذا.»",
    h:"صحيح لكنه لا يكفي",x:"الخطة تُظهر ما وصفه الطبيب، والعلاج الذاتي لا يُكتب فيها غالباً."}],
  folge:{wenn:"verpasst", img:RB22_IMG.ibu, kicker:"بعد قليل، عند الدفع",
    a:"«آه، وأضف لي علبة إيبوبروفين 400. كادت تنتهي.»",
    x:"الآن فقط عرفت. لو لم يذكرها مصادفة، لخرج بالثلاثة معاً: حبة الماء والراميبريل والإيبوبروفين."},
  expl:"كثير من الزبائن لا يعدّون ما يشترونه بلا وصفة «دواءً». لذلك ينال السؤال المغلق «هل تأخذ أدوية أخرى؟» جواباً صادقاً لكنه خاطئ: «لا». أما السؤال بأداة استفهام مع عبارة «ولو بلا وصفة» فيضع العلاج الذاتي على الكاونتر."}},

 {mech:"mcq",data:{kicker:"المشهد 5 · ثلاثة أدوية وكلية واحدة",
  title:"«إنه مجرد مسكّن!» HCT منذ سنة، واليوم أُضيف راميبريل، وإيبوبروفين يومياً. ما المشكلة؟",
  scene:RB22_IMG.upset, seconds:60,
  timeoutH:"انتهى الوقت", timeoutX:"مدرّ للبول ومثبّط ACE وNSAR معاً: هذا هو Triple Whammy. يجب أن ألتقطه.",
  options:[
   {t:"Triple Whammy: الثلاثة معاً يهدّدون الكلية.",p:25,tr:6,ok:true,h:"التقطته",
    x:"<b>Triple Whammy</b> هو المزيج الثلاثي من مدرّ للبول ومثبّط ACE أو سارتان وNSAR. الـNSAR يضيّق الشريان الداخل إلى الكبيبة، ومثبّط ACE يوسّع الخارج منها، والمدرّ يُنقص الحجم. فتهبط قدرة الترشيح. في دراسة كبيرة (BMJ 2013) لم يرتبط المزيج الثنائي بزيادة القصور الكلوي الحاد، وارتبط به المزيج الثلاثي (Rate Ratio 1,31)، وأعلى ما كان في الأيام الثلاثين الأولى (1,82). ووصفة اليوم تبدأ هذه الأيام الثلاثين بالضبط. ويُضعف الـNSAR فوق ذلك خفض الضغط."},
   {t:"الإيبوبروفين يقوّي راميبريل فيهبط الضغط كثيراً.",p:0,tr:-4,h:"الاتجاه معكوس",
    x:"العكس: NSAR تُضعف خفض الضغط. والخطر الحقيقي على الكلية."},
   {t:"المشكلة هنا في المعدة وحدها، لا في الضغط.",p:5,tr:-2,h:"رأيت النصف",
    x:"خطر المعدة حقيقي، لكنه ليس موضوع هذه الوصفة الجديدة."},
   {t:"الإيبوبروفين يثبّط تفكيك راميبريل في الكبد عبر CYP.",p:0,tr:-4,h:"آلية خاطئة",
    x:"تداخل ديناميكي عبر الكلية، لا تثبيط لإنزيمات CYP."}]}},

 {mech:"mcq",data:{kicker:"المشهد 6 · القرار",
  title:"خلفه زبونان ينتظران. ماذا أفعل الآن؟",
  scene:RB22_IMG.b, seconds:60,
  timeoutH:"انتهى الوقت", timeoutX:"خرج بحبة الماء والراميبريل والإيبوبروفين ولم يقل له أحد شيئاً.",
  options:[
   {t:"أصرف، أوقف الإيبوبروفين، أبلغ العيادة لاحقاً، والظهر عند الطبيب.",p:15,tr:0,h:"اكتشاف صحيح وترتيب خاطئ",x:"اكتشفتُ الإيبوبروفين بشكل صحيح. لكن جرعة البدء ما زالت مفتوحة: إن استمر الهيدروكلوروثيازيد (HCT) فالنشرة العلمية (Fachinformation) تذكر 1,25 mg للبدء، والموصوف 2,5 mg. وهذا الشك يُحسم مع العيادة قبل الصرف، لا بعده."},
   {t:"أحسم جرعة البدء مع الهيدروكلوروثيازيد (HCT) الآن مع العيادة، وأنصح بترك الإيبوبروفين اليومي.",p:50,tr:10,ok:true,h:"القرار الصحيح",x:"مع استمرار مدرّ البول تذكر النشرة العلمية (Fachinformation) 1,25 mg من الراميبريل جرعةً للبدء، والموصوف 2,5 mg. وهذه الشكوك أحسمها مع العيادة قبل الصرف (§ 17 ApBetrO)، دون أن أعدّل الوصفة بنفسي: جرعة البدء، وهل يستمر الـHCT، ووظائف الكلى والبوتاسيوم قبل البدء، والمتابعة بعده. وهذا ليس رفضاً، بل مكالمة بينما ينتظر الزبونان قليلاً. ثم الإيبوبروفين: لا يصحّ مضاد التهاب (NSAR) مع مدرّ بول ومثبط إنزيم (ACE-Hemmer)، واستعماله يومياً لأسابيع يتجاوز العلاج الذاتي أصلاً. ولا أعطيه العلبة الثانية. والظهر يُحسم عند الطبيب، وحتى ذلك الحين دفء وحركة، وباراسيتامول بالجرعة المسموحة فقط إن لم يمنع منه شيء."},
   {t:"أصرف الراميبريل وأبدّل الإيبوبروفين بديكلوفيناك، فهو أقوى.",p:0,tr:-10,h:"المشكلة نفسها وأكبر",
    x:"الديكلوفيناك NSAR أيضاً: التداخل نفسه، وخطر قلبي وعائي أعلى.", gefahr:true, echo:"ديكلوفيناك، هذا أفضل. إذن لن أشعر بظهري أبداً.", schaden:"يجري مدرّ البول والراميبريل والديكلوفيناك معاً. وبعد أسبوعين يرتفع الكرياتينين والبوتاسيوم وتتضرر الكلى."},
   {t:"أصرف الراميبريل ولا أذكر الإيبوبروفين أبداً، توفيراً لوقت الجميع.",p:0,tr:-6,h:"رأيت وسكتّ",
    x:"أن أرى ولا أتصرف هو أغلى إهمال. جملتان لا تأخذان دقيقة.", gefahr:true, echo:"شكراً، كان الأمر سريعاً اليوم.", schaden:"يستمر في أخذ الإيبوبروفين يومياً مع مدرّ البول والآن الراميبريل. وبعد أسبوعين تفشل كليتاه فجأة ويدخل المستشفى."}]}},

 {mech:"dose",data:{kicker:"المشهد 7 · كل صباح",
  title:"«وإن لم أشعر بشيء؟» من كم أسبوع يُتوقع الأثر الكامل لخفض الضغط؟ أضبط المدة بالأسابيع.",
  scene:RB22_IMG.morgen,
  min:0,max:12,step:1,unit:"أسابيع",target:3,tol:1,right:"3–4",starts:[0,1,10,12],cta:"تأكيد",
  exactH:"تماماً",exactX:"يكتمل الأثر خلال ثلاثة إلى أربعة أسابيع تقريباً، ويُتوقع من الأسبوع الثالث. ارتفاع الضغط لا يُحَسّ عادة، فانخفاضه لا يُحَسّ أيضاً. لذلك يتوقف كثيرون بعد أسبوع. والجملة التي أقولها: «لن تشعر بشيء، ومع ذلك هو يعمل».",
  closeH:"المقدار صحيح تقريباً",closeX:"ثلاثة إلى أربعة أسابيع حتى الأثر الكامل. أقولها بالأسابيع، لا بـ«قريباً».",
  wrongH:"التوقف مبرمج",highX:"أطول مما ينبغي. يُقاس أثر ما خلال أيام.",lowX:"أقصر مما ينبغي. من ينتظر أثراً فورياً يظنه بلا فائدة فيتوقف."}},

 {mech:"truefalse",data:{kicker:"المشهد 8 · عند الدفع",
  title:"الأهم في المرة الأولى. صحيح أم خطأ؟",
  scene:RB22_IMG.d, trueLabel:"صحيح", falseLabel:"خطأ",
  okH:"استشارة المرة الأولى مكتملة", badH:"في الاستشارة نقص",
  items:[
   {t:"السعال الجاف سبب لترك الأقراص فوراً.",ok:false,why:"هو سبب لمراجعة الطبيب. البدائل موجودة، لكن ليس بلا طبيب."},
   {t:"إن تورّمت الشفتان أو اللسان فهي حالة إسعافية: 112.",ok:true,why:"وذمة وعائية. نادرة لكنها مهدِّدة للحياة."},
   {t:"قد يحدث دوار عند النهوض في الأيام الأولى.",ok:true,why:"خصوصاً مع الجرعة الأولى ومع حبة الماء. انهض ببطء، ولا تقد مباشرة بعد جرعة الصباح. وإن استمر فإلى الطبيب."},
   {t:"ملح البوتاسيوم البديل آمن لأنه بلا ملح طعام.",ok:false,why:"مثبّطات ACE ترفع البوتاسيوم، وملح البوتاسيوم يزيده."},
   {t:"عند الإسهال أو القيء أو الحمّى أتصل بالطبيب.",ok:true,why:"فقد السوائل يضرب الكلية فوق حبة الماء ومثبّط ACE. أما إيقاف شيء مؤقتاً فقرار الطبيب."}],
  expl:"مع أول مثبّط ACE: السعال الجاف شائع، وهو سبب لمراجعة الطبيب لا للتوقف الذاتي. تورّم الشفتين أو اللسان أو الحلق حالة إسعافية. الدوار عند النهوض يحدث في الأيام الأولى، خصوصاً مع الجرعة الأولى مع مدرّ البول، فانهض ببطء ولا تقد مباشرة بعد جرعة الصباح. تُتجنَّب بدائل الملح الغنية بالبوتاسيوم. عند الإسهال أو القيء أو الحمّى أتصل بالطبيب، فحبة الماء ومثبّط ACE يجعلان الكلية حساسة لفقد السوائل. قرص كل صباح في الوقت نفسه.<br><br><i>«شكراً. سأترك الإيبوبروفين الآن وأخبر الطبيب.»</i>"}}
  ]
};
