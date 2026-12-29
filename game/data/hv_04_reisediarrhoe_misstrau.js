/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_04_reisediarrhoe_misstrau"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* =====================================================================
   Falldaten · reisediarrhoe_misstrau
   Ausgelagert aus game/index.html am 12.11.2026 (Technik: Daten-Split).
   Inhalt woertlich uebernommen, nur Bildendungen .jpg/.png -> .webp.
   Geladen erst beim Start des Falls durch levelDaten(); der Stummel in
   index.html traegt nur Titel, Persona, Banner und src.
===================================================================== */
TOPICS.reisediarrhoe_misstrau = {
  de:"Reisediarrhö", en:"Traveller's diarrhoea", ar:"إسهال المسافر",
  persona:"misstrau",
  banner:"assets/PCG_CARD_CUS004_v003.webp",
  steps:[
   {mech:"comic",data:{kicker:"Szene 1 · Der Kunde kommt",title:"Ein Herr kommt herein – Arme locker, Blick prüfend",img:"assets/PCG_SCN_CUS004_A_ENTRANCE_v003.webp",cta:"Reagieren →",
    bubbles:[{who:"Kunde",txt:"Ich fliege morgen nach Ägypten. Meine Frau will, dass ich etwas gegen <b>Reisedurchfall</b> mitnehme."},{who:"Kunde",txt:"Aber ehrlich gesagt: Im Internet steht, das meiste davon ist <b>Geldmacherei</b>."}]}},
   {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS004_B_COUNTER_v003.webp",kicker:"Szene 2 · Der Skeptiker testet dich",title:"„Das meiste ist doch Geldmacherei.“ Deine Antwort?",
    options:[
     {t:"Da ist sogar etwas dran – lassen Sie uns kurz trennen, was wirklich belegt ist und was nicht.",p:25,tr:12,ok:true,h:"Ehrlichkeit entwaffnet",x:"Du bestätigst den berechtigten Kern seiner Skepsis, statt dagegen anzukämpfen – und positionierst dich als Verbündeter der Faktenlage. Genau so gewinnt man diesen Typ."},
     {t:"Glauben Sie nicht alles, was im Internet steht.",p:0,tr:-12,h:"Frontalangriff",x:"Du greifst seine Informationsquelle an, ohne etwas Besseres anzubieten. Der Skeptiker verhärtet sich sofort."},
     {t:"Unsere Produkte wirken alle – sonst würden wir sie nicht führen.",p:0,tr:-10,h:"Werbespruch",x:"Genau die Antwort, die er erwartet hat. Du hast seine These gerade bestätigt."},
     {t:"Dann nehmen Sie eben nichts mit.",p:5,tr:-8,h:"Beleidigt statt beraten",x:"Du gibst auf, bevor die Beratung begonnen hat. Seine Frau hatte übrigens recht."}]}},
   {mech:"ask3",data:{scene:"assets/PCG_SCN_CUS004_C_OTS_v003.webp",kicker:"Szene 2b · Nur drei Fragen",title:"Der Skeptiker gibt dir wenig Zeit. Drei Fragen – welche?",hint:"Noch {n} Fragen übrig. Er merkt sofort, ob eine Frage Substanz hat.",pick:3,okH:"Substanz statt Small Talk",badH:"Fragen verschenkt",expl:"Reiseziel und Reiseart, Dauermedikation und Vorerkrankungen sowie Reisedauer bestimmen hier alles. Für Ägypten und die Nilkreuzfahrt steht nicht Malariaprophylaxe im Vordergrund, sondern Wasser- und Lebensmittelhygiene, Impfstatus (zum Beispiel Hepatitis A) und: nicht im Nil baden. Aktuelle Hinweise des Auswärtigen Amts und der DTG vor Abreise prüfen. Kinder oder Schwangerschaft wären Zusatzfragen, sind hier aber nicht der Engpass.",questions:[{q:"Wohin genau, und Hotel oder Rundreise?",a:"Ägypten, Nilkreuzfahrt mit Landausflügen.",val:25},{q:"Nehmen Sie regelmäßig Medikamente oder gibt es Vorerkrankungen?",a:"Nichts. Ich war seit Jahren nicht beim Arzt.",val:25},{q:"Reisen Kinder mit oder ist Ihre Frau schwanger?",a:"Nein, nur wir zwei. Kinder sind längst aus dem Haus.",val:15},{q:"Waren Sie schon einmal in einem ähnlichen Reiseland?",a:"Tunesien, vor zehn Jahren. Da ging alles gut.",val:15},{q:"Wie lange dauert die Reise?",a:"Zwölf Tage.",val:25},{q:"Haben Sie schon eine Reiseapotheke zu Hause?",a:"Ein paar alte Sachen. Weiß nicht, ob die noch gut sind.",val:10},{q:"Impfstatus, zum Beispiel Hepatitis A – und Baden im Nil geplant?",a:"Hepatitis A bin ich geimpft. Den Nil schaue ich mir nur vom Schiff aus an.",val:15},{q:"Essen Sie gerne scharf?",a:"Was hat das jetzt damit zu tun?",val:0}]}},
 {mech:"sort",data:{scene:"assets/PCG_SCN_CUS004_C_OTS_v003.webp",kicker:"Szene 3 · Fakten-Check",title:"Er zählt auf, was er gelesen hat. Sortiere:",
    hint:"Antippen, dann Box wählen. Alle 6 zuordnen.",flagLabel:"Mythos",safeLabel:"Fakt",
    okH:"Sauber getrennt",badH:"Fakten-Check mit Lücken",
    expl:"Cola und Salzstangen: zu viel Zucker, falsche Elektrolyte – Mythos. Schnaps desinfiziert nichts – Mythos. Loperamid hemmt nur die Darmbewegung, nicht die Infektion – Mythos. Dagegen Fakt: Eiswürfel sind eine klassische Quelle, die Küchenregel schützt wirklich, und die Elektrolytlösung ist wichtiger als jedes Stopfmittel.",
    cards:[{t:"Cola und Salzstangen sind die beste Behandlung",flag:true},{t:"Eiswürfel im Getränk können die Quelle sein",flag:false},{t:"Loperamid bekämpft die Infektion selbst",flag:true},{t:"Peel it, boil it, cook it – or forget it",flag:false},{t:"Ein Schnaps desinfiziert den Magen",flag:true},{t:"Elektrolytlösung ist wichtiger als Stopfmittel",flag:false}]}},
   {mech:"mcq",data:{scene:"assets/PCG_CU_CUS004_P05_CU-TALK_v003.webp",kicker:"Szene 4 · Die Vertrauensfrage",title:"„Und woher weiß ich, dass Sie mir nicht einfach das Teuerste andrehen?“",
    options:[
     {t:"Das Wichtigste ist hier das Günstigste: eine Elektrolytlösung für wenige Euro. Alles andere ist optional – ich zeige es Ihnen gleich am Regal.",p:25,tr:12,ok:true,h:"Preistransparenz schlägt Misstrauen",x:"Du führst mit dem billigsten, wichtigsten Produkt. Damit fällt seine Verkaufs-These in einem Satz – jetzt hört er dir wirklich zu."},
     {t:"Vertrauen Sie mir einfach – ich bin der Fachmann.",p:5,tr:-8,h:"Autorität statt Argument",x:"Der Skeptiker vertraut Belegen, nicht Titeln. Diese Antwort füttert sein Misstrauen."},
     {t:"Wenn Sie mir nicht glauben, können Sie gerne woanders kaufen.",p:0,tr:-12,h:"Eskalation",x:"Du machst aus einer Testfrage einen Konflikt. Er nimmt dich beim Wort."},
     {t:"Ich zeige Ihnen zu jedem Präparat die komplette Studienlage – dauert etwa zwanzig Minuten.",p:10,tr:-2,h:"Überkompensation",x:"Gut gemeint, aber unverhältnismäßig. Transparenz heißt nicht Vorlesung."}]}},
   {mech:"shelf",data:{kicker:"Szene 5 · Die Empfehlung",title:"Griff ins Regal für die Reiseapotheke:",
    boxes:[
     {n:"Elektrolyte",s:"Pulver, WHO-Formel",col:"#1565C0",ok:true,p:20,tr:12,h:"Das Fundament",x:"Erste Wahl bei jedem Durchfall: Flüssigkeit und Salze ersetzen. 1 Beutel in 1 Liter sicherem Wasser lösen (Packungsangabe gilt), in kleinen Schlucken trinken, bei Erwachsenen nach jedem dünnen Stuhl etwa 200–400 ml. Günstig, belegt, unverzichtbar – besonders auf Reisen."},
     {n:"Loperamid",s:"akut, max. 2 Tage",col:"#2E7D32",p:12,tr:4,h:"Sinnvolle Ergänzung",x:"Für den Notfall im Bus oder Flieger legitim, aber nur symptomatisch: anfangs 4 mg, dann 2 mg nach jedem ungeformten Stuhl, höchstens 12 mg pro Tag und maximal 2 Tage. Niemals bei Fieber oder Blut im Stuhl, und die Elektrolytlösung bleibt die Basis."},
     {n:"Antibiotikum",s:"Tabletten",col:"#E65100",p:0,tr:-10,h:"Nicht ohne Rezept",x:"Verschreibungspflichtig – und zur Selbst-Prophylaxe ohnehin nicht empfohlen."},
     {n:"Kohle",s:"Tabletten",col:"#6A1B9A",p:5,tr:-2,h:"Dünne Datenlage",x:"Traditionsprodukt mit schwacher Evidenz. Ausgerechnet beim Skeptiker riskierst du damit deine gerade gewonnene Glaubwürdigkeit."},
     {n:"Probiotikum",s:"Kapseln",col:"#00838F",p:5,tr:0,h:"Ehrlich einordnen",x:"Datenlage gemischt, Effekte allenfalls moderat und präparatabhängig. Nur mit ehrlicher Einordnung als Option, nicht als Heilsversprechen – sonst bestätigst du seine Geldmacherei-These."},
     {n:"Heilerde",s:"Pulver",col:"#F9A825",p:0,tr:-4,h:"Folklore",x:"Keine belastbare Evidenz bei Reisediarrhö. Er hätte es gegoogelt – und dich erwischt."}]}},
   
 {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS004_D_HANDOVER_v003.webp",kicker:"Szene 6 · Abschluss",title:"„Fair. Und wann muss ich unterwegs zum Arzt?“",
    options:[
     {t:"Bei Fieber über 38,5°, Blut im Stuhl oder starker Austrocknung sofort zum Arzt, ohne zu warten. Unter Loperamid: Hält der Durchfall nach 48 Stunden an, absetzen und ärztlich abklären. Ohne Loperamid spätestens nach drei Tagen.",p:25,tr:12,ok:true,h:"Klare Kriterien, klare Grenze",x:"Warnzeichen und Grenzen klar getrennt: Blut oder starke Austrocknung bedeuten sofort zum Arzt, 48 Stunden sind unter Loperamid die Grenze für Absetzen und Abklärung, drei Tage ohne Loperamid. Der Skeptiker bekommt, was er respektiert: präzise, ehrliche Grenzen der Selbstmedikation."},
     {t:"Wenn es schlimm wird, gehen Sie halt ins Krankenhaus.",p:5,tr:-4,h:"Zu vage",x:"Was heißt schlimm? Ohne Kriterien nützt der Rat nichts."},
     {t:"Mit meiner Empfehlung brauchen Sie keinen Arzt.",p:0,tr:-10,h:"Überversprechen",x:"Genau die Sorte Satz, wegen der er Apotheken misstraut."},
     {t:"Steht alles im Beipackzettel.",p:5,tr:-6,h:"Abgeschoben",x:"Der letzte Eindruck: Du wolltest ihn loswerden."}]}}
  ],
  badges:[
   {icon:"★",de:"Skeptiker-Flüsterer",en:"Sceptic Whisperer",ar:"مروّض المتشككين",cond:function(s){return s.step1>=25;}},
   {icon:"◆",de:"Fakten-Checker",en:"Fact Checker",ar:"مدقق الحقائق",cond:function(s){return s.total>=140;}},
   {icon:"●",de:"Transparenz-Profi",en:"Transparency Pro",ar:"محترف الشفافية",cond:function(s){return s.step4>=25;}},
   {icon:"▲",de:"Red-Flag-Scanner",en:"Red-Flag Scanner",ar:"ماسح العلامات",cond:function(s){return s.step6>=25;}}
  ]
};

TOPICS.reisediarrhoe_misstrau.steps_en=[
 {mech:"comic",data:{kicker:"Scene 1 · The customer arrives",title:"A man walks in – relaxed arms, appraising look",img:"assets/PCG_SCN_CUS004_A_ENTRANCE_v003.webp",cta:"React →",
  bubbles:[{who:"Customer",txt:"I'm flying to Egypt tomorrow. My wife wants me to take something for <b>traveller's diarrhoea</b>."},{who:"Customer",txt:"But honestly: the internet says most of it is a <b>money grab</b>."}]}},
 {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS004_B_COUNTER_v003.webp",kicker:"Scene 2 · The sceptic tests you",title:"\u201cMost of it is a money grab.\u201d Your answer?",
  options:[
   {t:"There's actually some truth to that – let's quickly separate what's proven from what isn't.",p:25,tr:12,ok:true,h:"Honesty disarms",x:"You validate the legitimate core of his scepticism instead of fighting it – and position yourself as an ally of the evidence. That's exactly how you win this customer type over."},
   {t:"Don't believe everything on the internet.",p:0,tr:-12,h:"Frontal attack",x:"You attack his source without offering anything better. The sceptic hardens instantly."},
   {t:"All our products work – otherwise we wouldn't stock them.",p:0,tr:-10,h:"Sales slogan",x:"Exactly the answer he expected. You just confirmed his thesis."},
   {t:"Then don't take anything.",p:5,tr:-8,h:"Sulking instead of advising",x:"You quit before the consultation began. His wife was right, by the way."}]}},
 {mech:"ask3",data:{scene:"assets/PCG_SCN_CUS004_C_OTS_v003.webp",kicker:"Scene 2b · Three questions only",title:"The sceptic gives you little time. Three questions – which?",hint:"{n} questions left. He notices instantly whether a question has substance.",pick:3,okH:"Substance instead of small talk",badH:"Questions wasted",expl:"Destination and type of trip, regular medication and conditions, and trip duration decide everything here. For Egypt and a Nile cruise the priority is not malaria prophylaxis but water and food hygiene, vaccination status (for example hepatitis A), and not swimming in the Nile. Check current Foreign Office and DTG advice before departure. Children or pregnancy would be additional questions, but they are not the bottleneck here.",questions:[{q:"Where exactly, and hotel or touring?",a:"Egypt, a Nile cruise with shore excursions.",val:25},{q:"Do you take regular medication or have any conditions?",a:"Nothing. I have not seen a doctor in years.",val:25},{q:"Are children travelling with you, or is your wife pregnant?",a:"No, just the two of us. The children left home long ago.",val:15},{q:"Have you been to a similar destination before?",a:"Tunisia, ten years ago. That went fine.",val:15},{q:"How long is the trip?",a:"Twelve days.",val:25},{q:"Do you already have a travel kit at home?",a:"A few old things. Not sure if they are still good.",val:10},{q:"Vaccination status, for example hepatitis A – and any swimming in the Nile planned?",a:"I'm vaccinated against hepatitis A. I'll only look at the Nile from the ship.",val:15},{q:"Do you like spicy food?",a:"What does that have to do with it?",val:0}]}},
 {mech:"sort",data:{scene:"assets/PCG_SCN_CUS004_C_OTS_v003.webp",kicker:"Scene 3 · Fact check",title:"He lists what he read. Sort it:",
  hint:"Tap a card, then the matching box. Sort all 6.",flagLabel:"Myth",safeLabel:"Fact",
  okH:"Cleanly separated",badH:"Fact check with gaps",
  expl:"Cola and pretzel sticks: too much sugar, wrong electrolytes – myth. Schnapps disinfects nothing – myth. Loperamide only slows the gut, it doesn't fight the infection – myth. Facts: ice cubes are a classic source, the kitchen rule really protects, and oral rehydration matters more than any antidiarrhoeal.",
  cards:[{t:"Cola and pretzel sticks are the best treatment",flag:true},{t:"Ice cubes in drinks can be the source",flag:false},{t:"Loperamide fights the infection itself",flag:true},{t:"Peel it, boil it, cook it – or forget it",flag:false},{t:"A shot of schnapps disinfects the stomach",flag:true},{t:"Rehydration solution matters more than antidiarrhoeals",flag:false}]}},
 {mech:"mcq",data:{scene:"assets/PCG_CU_CUS004_P05_CU-TALK_v003.webp",kicker:"Scene 4 · The trust question",title:"\u201cAnd how do I know you won't just push the priciest thing?\u201d",
  options:[
   {t:"The most important item here is the cheapest: an electrolyte solution for a few euros. Everything else is optional – I'll show you at the shelf.",p:25,tr:12,ok:true,h:"Price transparency beats distrust",x:"You lead with the cheapest, most essential product. His sales thesis collapses in one sentence – now he's actually listening."},
   {t:"Just trust me – I'm the professional.",p:5,tr:-8,h:"Authority instead of argument",x:"The sceptic trusts evidence, not titles. This answer feeds his distrust."},
   {t:"If you don't believe me, feel free to buy elsewhere.",p:0,tr:-12,h:"Escalation",x:"You turned a test question into a conflict. He'll take you at your word."},
   {t:"I'll show you the full study data for every product – takes about twenty minutes.",p:10,tr:-2,h:"Overcompensation",x:"Well meant, but disproportionate. Transparency is not a lecture."}]}},
 {mech:"shelf",data:{kicker:"Scene 5 · The recommendation",title:"Pick from the shelf for the travel kit:",
  boxes:[
   {n:"Electrolytes",s:"powder, WHO formula",col:"#1565C0",ok:true,p:20,tr:12,h:"The foundation",x:"First choice in any diarrhoea: replace fluid and salts. Dissolve 1 sachet in 1 litre of safe water (follow the pack), drink in small sips, about 200–400 ml after each loose stool for adults. Cheap, proven, essential – especially when travelling."},
   {n:"Loperamide",s:"acute, max 2 days",col:"#2E7D32",p:12,tr:4,h:"Sensible add-on",x:"Legitimate for emergencies on a bus or plane, but only symptomatic: 4 mg initially, then 2 mg after each unformed stool, at most 12 mg per day and for a maximum of 2 days. Never with fever or blood in the stool, and the electrolyte solution remains the basis."},
   {n:"Antibiotic",s:"tablets",col:"#E65100",p:0,tr:-10,h:"Not without prescription",x:"Prescription-only – and not recommended for self-prophylaxis anyway."},
   {n:"Charcoal",s:"tablets",col:"#6A1B9A",p:5,tr:-2,h:"Thin evidence",x:"Traditional product, weak evidence. With a sceptic, of all people, you'd gamble away your newly won credibility."},
   {n:"Probiotic",s:"capsules",col:"#00838F",p:5,tr:0,h:"Frame it honestly",x:"Evidence mixed, effects at most moderate and product-dependent. Only as an option with honest framing, not as a promise of cure – otherwise you confirm his money-making thesis."},
   {n:"Healing clay",s:"powder",col:"#F9A825",p:0,tr:-4,h:"Folklore",x:"No solid evidence for traveller's diarrhoea. He would have googled it – and caught you."}]}},
 
 {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS004_D_HANDOVER_v003.webp",kicker:"Scene 6 · Closing",title:"\u201cFair. And when do I need a doctor while I'm away?\u201d",
  options:[
   {t:"Fever above 38.5°, blood in the stool or severe dehydration: see a doctor at once, without waiting. On loperamide: if the diarrhoea persists after 48 hours, stop it and get it checked. Without loperamide, after three days at the latest.",p:25,tr:12,ok:true,h:"Clear criteria, clear limits",x:"Warning signs and limits clearly separated: blood or severe dehydration mean a doctor at once, 48 hours on loperamide is the limit for stopping and getting checked, three days without loperamide. The sceptic gets what he respects: precise, honest limits of self-medication."},
   {t:"If it gets bad, go to a hospital.",p:5,tr:-4,h:"Too vague",x:"What does bad mean? Without criteria the advice is useless."},
   {t:"With my recommendation you won't need a doctor.",p:0,tr:-10,h:"Overpromise",x:"Exactly the kind of sentence that makes him distrust pharmacies."},
   {t:"It's all in the leaflet.",p:5,tr:-6,h:"Brushed off",x:"The last impression: you wanted him gone."}]}}
];

TOPICS.reisediarrhoe_misstrau.steps_ar=[
 {mech:"comic",data:{kicker:"المشهد 1 · وصول الزبون",title:"رجل يدخل الصيدلية، ذراعاه مرتخيتان، ونظرته فاحصة",img:"assets/PCG_SCN_CUS004_A_ENTRANCE_v003.webp",cta:"تصرّف ←",
  bubbles:[{who:"الزبون",txt:"سأسافر غداً إلى مصر. زوجتي تريدني أن آخذ شيئاً ضد <b>إسهال المسافر</b>."},{who:"الزبون",txt:"لكن بصراحة: الإنترنت يقول إن أغلب هذه الأشياء <b>مجرد أخذ للمال</b>."}]}},
 {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS004_B_COUNTER_v003.webp",kicker:"المشهد 2 · الزبون الشكاك يختبرني",title:"«أغلبها مجرد أخذ للمال». ماذا أقول له؟",
  options:[
   {t:"في كلامك جزء صحيح فعلاً. دعنا نفرّق بسرعة بين ما ثبتت فائدته وما لم تثبت.",p:25,tr:12,ok:true,h:"الصدق يكسر حاجز الشك",x:"وافقتُ على الجزء الصحيح من شكوكه بدل أن أحاربها، ووقفتُ في صف الأدلة العلمية. هكذا أكسب هذا النوع من الزبائن."},
   {t:"لا تصدق كل ما يُكتب في الإنترنت.",p:0,tr:-12,h:"هجوم مباشر",x:"هاجمتُ مصدر معلوماته دون أن أقدم له مصدراً أفضل. فيتصلب الزبون الشكاك فوراً."},
   {t:"كل منتجاتنا تفيد، وإلا لما بعناها.",p:0,tr:-10,h:"كلام بائع",x:"هذا بالضبط ما توقع أن أقوله، وبه أكدتُ رأيه."},
   {t:"إذن لا تأخذ شيئاً.",p:5,tr:-8,h:"رد فعل غاضب، لا نصيحة",x:"استسلمتُ قبل أن تبدأ النصيحة. وزوجته كانت على حق بالمناسبة."}]}},
 {mech:"ask3",data:{scene:"assets/PCG_SCN_CUS004_C_OTS_v003.webp",kicker:"المشهد 2ب · ثلاثة أسئلة فقط",title:"الزبون الشكاك لا يعطيني وقتاً طويلاً. ثلاثة أسئلة، فأيها أختار؟",hint:"بقي لك {n} من الأسئلة. وهو يلاحظ فوراً هل السؤال مفيد فعلاً.",pick:3,okH:"أسئلة مفيدة، لا مجاملة",badH:"أسئلة ضائعة",expl:"وجهة السفر ونوعه، والأدوية الدائمة والأمراض، ومدة الرحلة تحسم كل شيء هنا. ففي مصر ورحلة النيل ليست الأولوية للوقاية الدوائية من الملاريا، بل لنظافة الماء والطعام، وللّقاحات مثل التهاب الكبد A، ولعدم السباحة في النيل. ويجب فحص إرشادات وزارة الخارجية الألمانية والجمعية الألمانية لطب المناطق الحارة قبل السفر. أما الأطفال أو الحمل فأسئلة إضافية، وليست هي النقطة الحاسمة هنا.",questions:[{q:"إلى أين بالضبط؟ وهل ستبقى في فندق أم ستتنقل في جولات؟",a:"إلى مصر، رحلة في النيل مع جولات برية.",val:25},{q:"هل تأخذ أدوية بانتظام، أو عندك أمراض؟",a:"لا شيء. لم أزر طبيباً منذ سنوات.",val:25},{q:"هل يسافر معكم أطفال، أو هل زوجتك حامل؟",a:"لا، نحن اثنان فقط. والأولاد تركوا البيت منذ زمن.",val:15},{q:"هل سافرت إلى بلد مشابه من قبل؟",a:"إلى تونس قبل عشر سنوات، وكان كل شيء على ما يرام.",val:15},{q:"كم ستدوم الرحلة؟",a:"اثني عشر يوماً.",val:25},{q:"هل عندك حقيبة أدوية للسفر في البيت؟",a:"فيها بعض الأشياء القديمة، ولا أعرف هل ما زالت صالحة.",val:10},{q:"هل لقاحاتك كاملة، مثل التهاب الكبد A؟ وهل تخطط للسباحة في النيل؟",a:"أخذتُ لقاح التهاب الكبد A، وسأنظر إلى النيل من السفينة فقط.",val:15},{q:"هل تحب الأكل الحار؟",a:"وما علاقة هذا بالموضوع؟",val:0}]}},
 {mech:"sort",data:{scene:"assets/PCG_SCN_CUS004_C_OTS_v003.webp",kicker:"المشهد 3 · التأكد من المعلومات",title:"يعدد ما قرأه. صنّف كل معلومة:",
  hint:"اضغط على البطاقة، ثم على الخانة المناسبة. صنّف البطاقات الست كلها.",flagLabel:"معلومة خاطئة",safeLabel:"معلومة صحيحة",
  okH:"فرز صحيح",badH:"في الفرز أخطاء",
  expl:"الكولا والمعجنات المالحة: سكر كثير وأملاح غير مناسبة، فهي معلومة خاطئة. وكأس الكحول القوي لا يعقم شيئاً، معلومة خاطئة. واللوبيراميد يبطئ حركة الأمعاء فقط ولا يقضي على العدوى، معلومة خاطئة. أما الصحيح: مكعبات الثلج مصدر معروف للعدوى، وقاعدة «قشّره أو اسلقه أو اطبخه» تحمي فعلاً، ومحلول الأملاح أهم من أي دواء يوقف الإسهال.",
  cards:[{t:"الكولا والمعجنات المالحة أفضل علاج",flag:true},{t:"مكعبات الثلج في المشروب قد تكون مصدر العدوى",flag:false},{t:"اللوبيراميد يقضي على العدوى نفسها",flag:true},{t:"قشّره أو اسلقه أو اطبخه، أو لا تأكله",flag:false},{t:"كأس كحول قوي يعقم المعدة",flag:true},{t:"محلول الأملاح أهم من أدوية إيقاف الإسهال",flag:false}]}},
 {mech:"mcq",data:{scene:"assets/PCG_CU_CUS004_P05_CU-TALK_v003.webp",kicker:"المشهد 4 · سؤال الثقة",title:"«وكيف أعرف أنك لن تبيعني الأغلى فقط؟»",
  options:[
   {t:"أهم شيء هنا هو الأرخص: محلول الأملاح، ببضعة يوروهات فقط. وكل ما عداه اختياري، وسأريك عند الرف.",p:25,tr:12,ok:true,h:"الوضوح في السعر يهزم الشك",x:"بدأتُ بأرخص منتج وأكثره ضرورة، فسقط رأيه بجملة واحدة، وصار الآن يصغي إليّ فعلاً."},
   {t:"ثق بي فقط، فأنا المختص.",p:5,tr:-8,h:"سلطة دون حجة",x:"الزبون الشكاك يثق بالأدلة، لا بالألقاب."},
   {t:"إذا لم تصدقني فاشترِ من مكان آخر.",p:0,tr:-12,h:"تصعيد",x:"حوّلتُ سؤال اختبار إلى خلاف، وسيأخذ كلامي حرفياً ويذهب."},
   {t:"سأشرح لك الدراسات عن كل منتج بالتفصيل، نحو عشرين دقيقة.",p:10,tr:-2,h:"مبالغة في الشرح",x:"النية جيدة، لكن الشرح أكثر من اللازم. الوضوح لا يعني محاضرة."}]}},
 {mech:"shelf",data:{kicker:"المشهد 5 · التوصية",title:"اختر من الرف لحقيبة أدوية السفر:",
  boxes:[
   {n:"أملاح الإرواء",s:"مسحوق، حسب تركيبة منظمة الصحة العالمية",col:"#1565C0",ok:true,p:20,tr:12,h:"الأساس",x:"الخيار الأول في كل إسهال: تعويض السوائل والأملاح. يُذاب كيس واحد في لتر واحد من ماء آمن (وتعليمات العلبة هي الأساس)، ويُشرب على رشفات صغيرة، نحو 200–400 ml بعد كل براز سائل عند الكبار. رخيص ومثبت ولا غنى عنه، وخاصة في السفر."},
   {n:"لوبيراميد",s:"للحالة الحادة، يومان على الأكثر",col:"#2E7D32",p:12,tr:4,h:"إضافة معقولة",x:"يجوز لحالة طارئة في الحافلة أو الطائرة، لكنه يعالج العرض فقط: 4 mg في البداية، ثم 2 mg بعد كل براز غير متماسك، وبحد أقصى 12 mg في اليوم ولمدة يومين كحد أقصى. ولا يؤخذ أبداً مع حرارة أو دم في البراز، ويبقى محلول الأملاح هو الأساس."},
   {n:"مضاد حيوي",s:"أقراص",col:"#E65100",p:0,tr:-10,h:"يحتاج إلى وصفة",x:"لا يُصرف إلا بوصفة، ولا يُنصح أصلاً بأخذه وقاية دون طبيب."},
   {n:"فحم طبي",s:"أقراص",col:"#6A1B9A",p:5,tr:-2,h:"فائدته ضعيفة الإثبات",x:"منتج تقليدي، لكن الدليل على فائدته ضعيف. ومع هذا الزبون الشكاك بالذات، أخاطر بالثقة التي كسبتها للتو."},
   {n:"بروبيوتيك",s:"كبسولات",col:"#00838F",p:5,tr:0,h:"اعرضه بصدق",x:"الدليل مختلط، والمفعول محدود في أحسن حال ويختلف بحسب المستحضر. لا يُعرض إلا كخيار مع شرح صادق، لا كوعد بالشفاء، وإلا أكدتَ فكرته أن الأمر كله تجارة."},
   {n:"طين علاجي",s:"مسحوق",col:"#F9A825",p:0,tr:-4,h:"عادات شعبية",x:"لا يوجد دليل قوي على فائدته في إسهال المسافر. كان الزبون سيبحث عنه، ويكتشف ذلك."}]}},
 
 {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS004_D_HANDOVER_v003.webp",kicker:"المشهد 6 · الختام",title:"«كلام منصف. ومتى أذهب إلى الطبيب وأنا مسافر؟»",
  options:[
   {t:"عند حرارة فوق 38,5°، أو دم في البراز، أو جفاف شديد، راجع الطبيب فوراً دون انتظار. ومع اللوبيراميد: إن استمر الإسهال بعد 48 ساعة فأوقفه وراجع الطبيب. ودون لوبيراميد بعد ثلاثة أيام على الأكثر.",p:25,tr:12,ok:true,h:"علامات واضحة وحدود واضحة",x:"علامات الخطر والحدود منفصلة بوضوح: الدم أو الجفاف الشديد يعنيان الطبيب فوراً، و48 ساعة مع اللوبيراميد هي حد الإيقاف ومراجعة الطبيب، وثلاثة أيام دونه. فيحصل المشكك على ما يحترمه: حدود دقيقة وصادقة للعلاج دون طبيب."},
   {t:"إذا ساءت حالتك فاذهب إلى المستشفى.",p:5,tr:-4,h:"كلام غير واضح",x:"ماذا تعني «ساءت»؟ دون علامات واضحة لا تفيد النصيحة."},
   {t:"مع ما نصحتك به لن تحتاج إلى طبيب.",p:0,tr:-10,h:"وعد مبالغ فيه",x:"هذا بالضبط نوع الكلام الذي يجعله لا يثق بالصيدليات."},
   {t:"كل شيء مكتوب في النشرة الداخلية.",p:5,tr:-6,h:"تهرب",x:"آخر ما سيتذكره: أنني أردت التخلص منه."}]}}
];
