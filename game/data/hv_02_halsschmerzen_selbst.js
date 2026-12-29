/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_02_halsschmerzen_selbst"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* =====================================================================
   Falldaten · halsschmerzen_selbst
   Ausgelagert aus game/index.html am 12.11.2026 (Technik: Daten-Split).
   Inhalt woertlich uebernommen, nur Bildendungen .jpg/.png -> .webp.
   Geladen erst beim Start des Falls durch levelDaten(); der Stummel in
   index.html traegt nur Titel, Persona, Banner und src.
===================================================================== */
TOPICS.halsschmerzen_selbst = {
    de:"Halsschmerzen", en:"Sore throat", ar:"ألم في الحلق",
    persona:"selbst",
    banner:"assets/PCG_CARD_CUS002_v003.webp",
    steps:[
      { mech:"comic", data:{ kicker:"Szene 1 · Der Kunde kommt", title:"Ein Herr betritt zielstrebig die Apotheke", img:"assets/PCG_SCN_CUS002_A_ENTRANCE_v003.webp", cta:"Reagieren →",
        bubbles:[ {who:"Kunde",txt:"Guten Tag! Ich habe seit gestern starke Halsschmerzen. Ich habe im Internet recherchiert – das ist sicher eine <b>Streptokokken-Infektion</b>."},
                  {who:"Kunde",txt:"Geben Sie mir bitte <b>Amoxicillin</b>. Ich weiß, was ich brauche."} ] } },
      { mech:"mcq", data:{ scene:"assets/PCG_SCN_CUS002_B_COUNTER_v003.webp", kicker:"Entscheidung", title:"Der Selbstdiagnostiker verlangt ein Antibiotikum. Deine Reaktion?", timeoutH:"Zeit abgelaufen", timeoutX:"Der Kunde trommelt mit den Fingern. Richtig wäre gewesen: Eigeninitiative würdigen, dann die Führung übernehmen.",
        options:[
          {t:"Antibiotika gibt es nur auf Rezept. Da kann ich nichts machen – gehen Sie zum Arzt.",p:5,tr:-8,h:"Korrekt, aber verschenkt",x:"Sachlich richtig, kommunikativ schwach. Du beendest das Gespräch, statt zu beraten – der Selbstdiagnostiker fühlt sich abgewiesen und geht in die nächste Apotheke."},
          {t:"Interessant, dass Sie schon recherchiert haben. Damit ich Ihnen wirklich helfen kann – darf ich kurz ein paar Fragen stellen?",p:25,tr:10,ok:true,h:"Meisterhaft",x:"Du würdigst die Eigeninitiative, ohne die Selbstdiagnose zu bestätigen, und übernimmst die professionelle Führung. Genau so öffnet sich dieser Kundentyp."},
          {t:"Sie können keine Diagnose stellen. Das ist mein Job – ich bin der Apotheker hier.",p:0,tr:-15,h:"Konflikt provoziert",x:"Der Selbstdiagnostiker reagiert auf Bevormundung besonders empfindlich. Kompetenz zeigt man durch gute Fragen, nicht durch Belehrung."},
          {t:"Amoxicillin haben wir gerade nicht da. Möchten Sie ein anderes Antibiotikum?",p:0,tr:-12,h:"Schwerer Fehler",x:"Diese Antwort suggeriert, du könntest verschreibungspflichtige Antibiotika ohne Rezept abgeben. Rechtlich und fachlich inakzeptabel."} ] } },
      { mech:"ask3", data:{ scene:"assets/PCG_SCN_CUS002_C_OTS_v003.webp", kicker:"Szene 2 · Anamnese – nur drei Fragen", title:"Du hast Zeit für drei Fragen. Welche bringen dich weiter?", hint:"Noch {n} Fragen übrig. Wähle mit Bedacht.", pick:3, okH:"Die richtigen Fragen gestellt", badH:"Fragen verschenkt", expl:"Zuerst kommt die Frage nach Schlucken und Atmen: Sie schließt den Notfall aus, bevor über Produkte gesprochen wird. Dazu gehören einseitige Schmerzen und Dauermedikation bzw. Vorerkrankungen: sie trennen die virale Pharyngitis vom Abszess, klären den Arztverweis und bestimmen die Produktauswahl. Fieber ergänzt das Bild. Danach kommen die NSAR-Kontraindikationen (Asthma, Ulkus, Allergie, Blutverdünner, Schwangerschaft) und Centor-Elemente wie fehlender Husten und vordere Halslymphknoten – hier geht es aber um Abszess-Triage, nicht um einen Centor-Score. Die Diabetes-Angabe wird am Regal relevant.", questions:[
          {q:"Haben Sie Fieber gemessen?",a:"Nein, heute Morgen 36,8 °C.",val:15},
          {q:"Nehmen Sie Medikamente oder haben Sie Vorerkrankungen?",a:"Ich bin Diabetiker, sonst nichts.",val:25},
          {q:"Ist der Schmerz beidseitig oder nur auf einer Seite?",a:"Erst dachte ich einseitig – aber eigentlich beidseitig.",val:25},
          {q:"Können Sie normal schlucken und atmen?",a:"Ja. Einmal habe ich mich verschluckt, sonst geht alles.",val:25},
          {q:"Seit wann bestehen die Beschwerden?",a:"Seit gestern Abend.",val:10},
          {q:"Sehen Sie weiße Beläge auf den Mandeln?",a:"Nein, ich habe im Spiegel geschaut.",val:15},
          {q:"Asthma, Magenulkus, ASS-/NSAR-Allergie, Blutverdünner oder Schwangerschaft?",a:"Nein, nichts davon.",val:15},
          {q:"Haben Sie Husten oder geschwollene vordere Halslymphknoten?",a:"Kein Husten. Vorn am Hals ist nichts geschwollen.",val:15}
        ] } },
      { mech:"sort", data:{ scene:"assets/PCG_SCN_CUS002_C_OTS_v003.webp", kicker:"Szene 2b · Fakten prüfen", title:"Prüfe jede mögliche Information:",
        hint:"Antippen, dann Box wählen. Alle 6 zuordnen.", flagLabel:"Red Flag – abklären!", safeLabel:"Unbedenklich / erklärbar",
        okH:"Systematisch geprüft", badH:"Prüfung mit Lücken",
        expl:"Wenn du nachfragst, lösen sich die zwei scheinbaren Alarmzeichen auf: die Schmerzen sind doch beidseitig (kein Abszess-Verdacht), und die 'Atemnot' war einmaliges Verschlucken beim hastigen Essen. Kein Fieber, kein Eiter, Schlucken möglich – virale Pharyngitis wahrscheinlich, Selbstmedikation vertretbar. Die Diabetes-Angabe ist keine Red Flag, wird aber produktrelevant.",
        cards:[ {t:"Kratzen im Hals seit gestern Abend",flag:false},{t:"Kein Fieber (heute gemessen)",flag:false},
                {t:"Schmerzen angeblich nur einseitig, stark",flag:true},{t:"Ich bin übrigens Diabetiker",flag:false},
                {t:"Internet sagt: sicher Streptokokken",flag:false},{t:"Gestern kurz Atemnot beim Essen",flag:true} ] } },
      
      { mech:"shelf", data:{ kicker:"Szene 3 · Die Empfehlung", title:"Greif ins Regal – Diabetes und NSAR-Risiken erfragt?",
        boxes:[
          {n:"Flurbiprofen",s:"Lutschtabl., zuckerfrei",col:"#1565C0",ok:true,p:20,tr:12,h:"Richtiger Griff",x:"Lokal entzündungshemmend, schmerzlindernd, zuckerfrei – passend bei Diabetes. Nur ab 12 Jahren und nach Prüfung der Gegenanzeigen (Asthma, Magenulkus, ASS-/NSAR-Allergie, Blutverdünner, Schwangerschaft): 1 Lutschtablette alle 3–6 Stunden, höchstens 5 pro Tag, maximal 3 Tage."},
          {n:"Lutschpastillen",s:"klassisch, mit Zucker",col:"#2E7D32",p:5,tr:-6,h:"Wenig geeignet bei Diabetes",x:"Kein absolutes Verbot, aber die schlechtere Wahl: rund 2,5 g Zucker pro Pastille müssen als Kohlenhydrate mitgerechnet werden. Zuckerfrei ist hier klar besser – zuhören zahlt sich aus."},
          {n:"Ibuprofen 400",s:"Tabletten, systemisch",col:"#E65100",p:15,tr:4,h:"Vertretbar nach Gegenanzeigen-Check",x:"Kurzzeitig vertretbar, wenn Asthma, Magenulkus, ASS-/NSAR-Allergie, Blutverdünner und Schwangerschaft ausgeschlossen sind: 1 Tablette bei Bedarf, höchstens 3 pro Tag, ohne ärztlichen Rat nicht länger als 4 Tage. Nicht routinemäßig mit Flurbiprofen kombinieren. Lokal und zuckerfrei bleibt hier der passendere Griff."},
          {n:"Hydrogel-Pastillen",s:"zuckerfrei",col:"#00838F",p:15,tr:6,h:"Gute Alternative",x:"Schutzfilm-Prinzip, zuckerfrei, für Diabetiker geeignet. Die Datenlage ist begrenzt; bei stärkeren Schmerzen ist Flurbiprofen die belegtere Option, wenn keine Gegenanzeigen bestehen."},
          {n:"Vitamin C",s:"Brausetabletten",col:"#F9A825",p:0,tr:-4,h:"Keine Akutwirkung",x:"Nett gemeint, aber keine evidenzbasierte Akuttherapie bei Halsschmerzen."},
          {n:"Erkältungsbad",s:"Zusatz",col:"#6A1B9A",p:0,tr:-4,h:"Falsche Baustelle",x:"Ein Bad gegen Halsschmerzen? Der Kunde runzelt die Stirn."} ] } },
      { mech:"truefalse", data:{ scene:"assets/PCG_CU_CUS002_P05_CU-TALK_v003.webp", kicker:"Szene 4 · Schnellrunde", title:"Er will es genau wissen. Richtig oder falsch?", trueLabel:"Richtig", falseLabel:"Falsch", okH:"Schnellrunde gemeistert", badH:"Ein paar Irrtümer", expl:"Die häufigsten Irrtümer bei Halsschmerzen: die große Mehrheit ist viral, Antibiotika wirken nicht gegen Viren, und Gurgeln mit hochprozentigem Alkohol reizt die Schleimhaut zusätzlich. Richtig dagegen: Lutschtabletten wirken lokal, ein einseitig starker Schmerz mit Kieferklemme gehört zum Arzt, und Rauchen verzögert die Abheilung deutlich.", items:[{t:"Die meisten Halsschmerzen sind viral bedingt.",ok:true,why:"Etwa 50–80 % – deshalb ist ein Antibiotikum meist wirkungslos."},{t:"Antibiotika verkürzen auch virale Halsschmerzen.",ok:false,why:"Kein Effekt auf Viren, dafür Resistenzen und Nebenwirkungen."},{t:"Gurgeln mit hochprozentigem Alkohol desinfiziert den Hals.",ok:false,why:"Reizt die entzündete Schleimhaut zusätzlich."},{t:"Ein einseitig sehr starker Schmerz mit Kieferklemme gehört zum Arzt.",ok:true,why:"Verdacht auf Peritonsillarabszess – das ist keine Selbstmedikation mehr."},{t:"Lutschtabletten wirken nur über den Speichelfluss, nicht lokal.",ok:false,why:"Der lokale Wirkstoffkontakt ist der eigentliche Effekt."},{t:"Rauchen verzögert die Abheilung deutlich.",ok:true,why:"Ein Punkt, der in der Beratung fast immer fehlt."}] } },
      { mech:"mcq", data:{ scene:"assets/PCG_SCN_CUS002_D_HANDOVER_v003.webp", kicker:"Szene 5 · Abschluss", title:"„Und wenn es doch Streptokokken sind – woran merke ich das?“",
        options:[
          {t:"Zum Arzt bei Fieber über 38,5°, eitrigen Belägen, starker einseitiger Schwellung oder ohne Besserung nach 3–4 Tagen. Kieferklemme oder kloßige Sprache sofort ärztlich abklären, bei akuter schwerer Atemnot sofort 112.",p:25,tr:12,ok:true,h:"Perfekter Abschluss",x:"Konkrete, überprüfbare Kriterien statt vager Beruhigung. Der Selbstdiagnostiker bekommt genau das, was er liebt: klare Daten – diesmal die richtigen."},
          {t:"Streptokokken sind es sicher nicht, vergessen Sie das Internet.",p:0,tr:-8,h:"Falsche Sicherheit + Frontalangriff",x:"Du kannst eine bakterielle Infektion nicht ausschließen – und du greifst seine Recherche an, statt sie zu kanalisieren."},
          {t:"Wenn die Tabletten nicht helfen, kommen Sie wieder zu mir.",p:10,tr:-2,h:"Bindung ersetzt keine Kriterien",x:"Bei echten Warnzeichen (Abszess, Scharlach) führt der Weg direkt zum Arzt, nicht über die Offizin."},
          {t:"Googeln Sie einfach nochmal in drei Tagen.",p:0,tr:-10,h:"Kapitulation",x:"Du delegierst deine Beratungsverantwortung an die Suchmaschine, die das Problem verursacht hat."} ] } }
    ],
    badges:[
      {icon:"★",de:"Diplomat",en:"Diplomat",ar:"الدبلوماسي",cond:function(s){return s.step1>=25;}},
      {icon:"▲",de:"Red-Flag-Scanner",en:"Red-Flag Scanner",ar:"ماسح العلامات",cond:function(s){return s.step3>=25;}},
      {icon:"◆",de:"Zuhörer",en:"Good Listener",ar:"المستمع الجيد",cond:function(s){return s.total>=140;}},
      {icon:"●",de:"Vertrauensperson",en:"Trusted Advisor",ar:"محل الثقة",cond:function(s){return s.trust>=70;}}
    ]
};

TOPICS.halsschmerzen_selbst.steps_en=[
 {mech:"comic",data:{kicker:"Scene 1 · The customer arrives",title:"A gentleman walks in with determination",img:"assets/PCG_SCN_CUS002_A_ENTRANCE_v003.webp",cta:"React →",
  bubbles:[{who:"Customer",txt:"Hello! I've had a bad sore throat since yesterday. I've looked it up online – it's definitely a <b>strep infection</b>."},{who:"Customer",txt:"Please give me <b>amoxicillin</b>. I know what I need."}]}},
 {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS002_B_COUNTER_v003.webp",kicker:"Decision",title:"The self-diagnoser demands an antibiotic. Your reaction?",timeoutH:"Time's up",timeoutX:"He drums his fingers. The right move: acknowledge his initiative, then take the lead.",
  options:[
   {t:"Antibiotics need a prescription. Nothing I can do – see a doctor.",p:5,tr:-8,h:"Correct, but a missed opportunity",x:"Factually right, communicatively weak. You end the conversation instead of advising – he walks to the next pharmacy."},
   {t:"Interesting that you've already looked into it. So that I can really help – may I ask a few quick questions?",p:25,tr:10,ok:true,h:"Masterful",x:"You acknowledge his initiative without confirming the self-diagnosis and take the professional lead. That is exactly how this customer type opens up."},
   {t:"You can't diagnose yourself. That's my job – I'm the pharmacist here.",p:0,tr:-15,h:"Conflict provoked",x:"The self-diagnoser is hypersensitive to condescension. Competence shows through good questions, not lectures."},
   {t:"Amoxicillin is out of stock. Would you like a different antibiotic?",p:0,tr:-12,h:"Serious error",x:"This implies you could dispense prescription antibiotics without a prescription. Legally and professionally unacceptable."}]}},
 {mech:"ask3",data:{scene:"assets/PCG_SCN_CUS002_C_OTS_v003.webp",kicker:"Scene 2 · History – three questions only",title:"You have time for three questions. Which ones move you forward?",hint:"{n} questions left. Choose carefully.",pick:3,okH:"The right questions asked",badH:"Questions wasted",expl:"The question about swallowing and breathing comes first: it rules out an emergency before any product is discussed. Next come one-sided pain and chronic medication or conditions: they separate viral pharyngitis from an abscess, settle the referral, and determine the product choice. Fever completes the picture. Next come NSAID contraindications (asthma, ulcer, allergy, blood thinners, pregnancy) and Centor elements such as absent cough and anterior neck nodes – but this case is abscess triage, not a Centor score. The diabetes detail becomes relevant at the shelf.",questions:[
   {q:"Have you measured your temperature?",a:"No fever – 36.8 °C this morning.",val:25},
   {q:"Do you take any medication or have chronic conditions?",a:"I am diabetic, nothing else.",val:25},
   {q:"Is the pain on both sides or only one?",a:"I thought one side at first – but actually both.",val:25},
   {q:"Can you swallow and breathe normally?",a:"Yes. I choked once while eating, otherwise fine.",val:15},
   {q:"How long have you had this?",a:"Since yesterday evening.",val:10},
   {q:"Any white coating on the tonsils?",a:"No, I checked in the mirror.",val:15},
   {q:"Asthma, stomach ulcer, ASA/NSAID allergy, blood thinners or pregnancy?",a:"No, none of that.",val:15},
   {q:"Do you have a cough or swollen lymph nodes at the front of the neck?",a:"No cough. Nothing swollen at the front of the neck.",val:15}
 ]}},
 {mech:"sort",data:{scene:"assets/PCG_SCN_CUS002_C_OTS_v003.webp",kicker:"Scene 2b · Fact check",title:"Check each possible piece of information:",
  hint:"Tap a card, then the matching box. Sort all 6.",flagLabel:"Red flag – clarify!",safeLabel:"Harmless / explainable",
  okH:"Checked systematically",badH:"Gaps in your check",
  expl:"If you ask, the two apparent alarms resolve: pain is actually bilateral (no abscess suspicion), and the 'breathlessness' was one choking episode while eating fast. No fever, no pus, swallowing possible – viral pharyngitis likely, self-medication acceptable. The diabetes detail is not a red flag, but it is product-relevant.",
  cards:[{t:"Scratchy throat since last evening",flag:false},{t:"No fever (measured today)",flag:false},{t:"Pain supposedly one-sided, severe",flag:true},{t:"By the way, I'm diabetic",flag:false},{t:"Internet says: definitely strep",flag:false},{t:"Brief breathlessness while eating yesterday",flag:true}]}},
 
 {mech:"shelf",data:{kicker:"Scene 3 · The recommendation",title:"Pick from the shelf – diabetes and NSAID risks asked about?",
  boxes:[
   {n:"Flurbiprofen",s:"lozenges, sugar-free",col:"#1565C0",ok:true,p:20,tr:12,h:"Right pick",x:"Locally anti-inflammatory, analgesic, sugar-free – suitable with diabetes. Only from age 12 and after checking contraindications (asthma, stomach ulcer, ASA/NSAID allergy, blood thinners, pregnancy): 1 lozenge every 3–6 hours, at most 5 per day, for a maximum of 3 days."},
   {n:"Lozenges",s:"classic, with sugar",col:"#2E7D32",p:5,tr:-6,h:"Less suitable with diabetes",x:"Not an absolute ban, but the worse choice: about 2.5 g of sugar per lozenge must be counted as carbohydrate. Sugar-free is clearly better here – listening pays off."},
   {n:"Ibuprofen 400",s:"tablets, systemic",col:"#E65100",p:15,tr:4,h:"Acceptable after a contraindication check",x:"Acceptable for a short time once asthma, stomach ulcer, aspirin/NSAID allergy, blood thinners and pregnancy are ruled out: 1 tablet as needed, at most 3 a day, no longer than 4 days without medical advice. Do not combine routinely with flurbiprofen. Local and sugar-free remains the better fit here."},
   {n:"Hydrogel lozenges",s:"sugar-free",col:"#00838F",p:15,tr:6,h:"Good alternative",x:"Protective-film principle, sugar-free, diabetic-friendly. The evidence is limited; for stronger pain flurbiprofen is the better-supported option if there are no contraindications."},
   {n:"Vitamin C",s:"effervescent",col:"#F9A825",p:0,tr:-4,h:"No acute effect",x:"No evidence-based acute therapy for sore throat."},
   {n:"Cold-relief bath",s:"additive",col:"#6A1B9A",p:0,tr:-4,h:"Wrong problem",x:"A bath for a sore throat? He frowns."}]}},
 {mech:"truefalse",data:{scene:"assets/PCG_CU_CUS002_P05_CU-TALK_v003.webp",kicker:"Scene 4 · Rapid round",title:"He wants precise answers. True or false?",trueLabel:"True",falseLabel:"False",okH:"Rapid round mastered",badH:"A few misconceptions",expl:"The most common misconceptions about sore throats: the vast majority is viral, antibiotics do not work against viruses, and gargling with high-proof alcohol irritates the mucosa further. Correct: lozenges act locally, severe one-sided pain with trismus belongs with a doctor, and smoking clearly delays healing.",items:[{t:"Most sore throats are viral.",ok:true,why:"About 50–80% – which is why an antibiotic is usually ineffective."},{t:"Antibiotics also shorten viral sore throats.",ok:false,why:"No effect on viruses, but resistance and side effects."},{t:"Gargling with high-proof alcohol disinfects the throat.",ok:false,why:"It irritates the inflamed mucosa further."},{t:"Severe one-sided pain with jaw stiffness belongs with a doctor.",ok:true,why:"Suspected peritonsillar abscess – no longer self-medication."},{t:"Lozenges work only through saliva flow, not locally.",ok:false,why:"Local contact with the active substance is the actual effect."},{t:"Smoking clearly delays healing.",ok:true,why:"A point almost always missing from counselling."}]}},
 {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS002_D_HANDOVER_v003.webp",kicker:"Scene 5 · Closing",title:"\u201cAnd if it IS strep – how would I know?\u201d",
  options:[
   {t:"See a doctor for fever above 38.5°, purulent coating, severe one-sided swelling, or no improvement after 3–4 days. Lockjaw or a muffled voice: see a doctor at once; acute severe breathlessness: call 112 immediately.",p:25,tr:12,ok:true,h:"Perfect closing",x:"Concrete, checkable criteria instead of vague reassurance. The self-diagnoser gets what he loves: clear data – the right data this time."},
   {t:"It's definitely not strep, forget the internet.",p:0,tr:-8,h:"False certainty + frontal attack",x:"You cannot exclude a bacterial infection – and you attack his research instead of channelling it."},
   {t:"If the lozenges don't help, come back to me.",p:10,tr:-2,h:"Loyalty is no substitute for criteria",x:"With true warning signs (abscess, scarlet fever) the path leads straight to the doctor."},
   {t:"Just google it again in three days.",p:0,tr:-10,h:"Capitulation",x:"You delegate your counselling duty to the search engine that caused the problem."}]}}
];

TOPICS.halsschmerzen_selbst.steps_ar=[
 {mech:"comic",data:{kicker:"المشهد 1 · وصول الزبون",title:"رجل يدخل الصيدلية بخطوات واثقة",img:"assets/PCG_SCN_CUS002_A_ENTRANCE_v003.webp",cta:"تصرّف ←",
  bubbles:[{who:"الزبون",txt:"مرحباً! عندي ألم شديد في الحلق منذ أمس. بحثت في الإنترنت، وهو بالتأكيد <b>التهاب بكتيري بالعقديات</b>."},{who:"الزبون",txt:"أعطني <b>أموكسيسيلين</b> من فضلك. أنا أعرف ماذا أحتاج."}]}},
 {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS002_B_COUNTER_v003.webp",kicker:"قرار",title:"زبون شخّص نفسه بنفسه ويطلب مضاداً حيوياً. ماذا أقول له؟",timeoutH:"انتهى الوقت",timeoutX:"بدأ ينقر بأصابعه. الصحيح كان: أقدّر أنه بحث بنفسه، ثم أقود أنا الحديث.",
  options:[
   {t:"المضادات الحيوية لا تُصرف إلا بوصفة. لا أستطيع أن أفعل شيئاً، اذهب إلى الطبيب.",p:5,tr:-8,h:"الكلام صحيح، لكنه ضيّع الفرصة",x:"صحيح من حيث المعلومة، ضعيف من حيث التواصل. أنهيتُ الحديث بدل أن أقدم النصيحة، وسيذهب إلى الصيدلية المجاورة."},
   {t:"جميل أنك بحثت قبل أن تأتي. لأساعدك فعلاً: هل تسمح لي ببعض الأسئلة السريعة؟",p:25,tr:10,ok:true,h:"أداء ممتاز",x:"قدّرتُ أنه بحث بنفسه، دون أن أوافق على تشخيصه، ثم قدتُ الحديث بخبرتي. هكذا ينفتح هذا النوع من الزبائن."},
   {t:"لا يمكنك أن تشخّص نفسك. هذا عملي أنا، فأنا الصيدلي هنا.",p:0,tr:-15,h:"هذا يشعل الخلاف",x:"هذا الزبون يتحسس جداً ممن يعامله كأنه لا يفهم. الخبرة تظهر بالأسئلة الجيدة، لا بالمحاضرات."},
   {t:"الأموكسيسيلين غير متوفر الآن. هل تريد مضاداً حيوياً آخر؟",p:0,tr:-12,h:"خطأ كبير",x:"هذا يوحي بأن المضاد الحيوي يمكن صرفه دون وصفة. وهذا ممنوع قانونياً ومهنياً."}]}},
 {mech:"ask3",data:{scene:"assets/PCG_SCN_CUS002_C_OTS_v003.webp",kicker:"المشهد 2 · الأسئلة عن الحالة: ثلاثة أسئلة فقط",title:"عندي وقت لثلاثة أسئلة. أيها يفيدني فعلاً؟",hint:"بقي لك {n} من الأسئلة. اختر بعناية.",pick:3,okH:"الأسئلة الصحيحة",badH:"أسئلة ضائعة",expl:"أول سؤال هو البلع والتنفس: فهو يستبعد الحالة الطارئة قبل الحديث عن أي منتج. ثم يأتي الألم في جهة واحدة، والأدوية الدائمة أو الأمراض المزمنة: فهي تفرّق بين التهاب الحلق الفيروسي والخراج، وتحدد الحاجة إلى الطبيب، وتحدد اختيار المنتج. والحرارة تكمل الصورة. وبعدها تأتي موانع مضادات الالتهاب غير الستيرويدية (NSAR) (الربو، والقرحة، والحساسية، ومميعات الدم، والحمل) وعناصر معيار سنتور مثل غياب السعال وتورم العقد في مقدمة الرقبة، لكن الحالة هنا فرز خراج لا حساب نقاط سنتور. وستصبح معلومة السكري مهمة عند الرف.",questions:[
   {q:"هل قست حرارتك؟",a:"لا حرارة، كانت 36,8 هذا الصباح.",val:25},
   {q:"هل تأخذ أدوية، أو عندك مرض مزمن؟",a:"عندي سكري، ولا شيء غيره.",val:25},
   {q:"هل الألم في الجهتين أم في جهة واحدة؟",a:"ظننته في البداية في جهة واحدة، لكنه في الحقيقة في الجهتين.",val:25},
   {q:"هل تستطيع أن تبلع وتتنفس بشكل طبيعي؟",a:"نعم. غصصتُ مرة وأنا آكل، وما عدا ذلك كل شيء طبيعي.",val:15},
   {q:"منذ متى تشعر بالألم؟",a:"منذ أمس مساءً.",val:10},
   {q:"هل ترى طبقة بيضاء على اللوزتين؟",a:"لا، نظرت في المرآة.",val:15},
   {q:"هل عندك ربو، أو قرحة معدة، أو حساسية من الأسبرين أو مضادات الالتهاب، أو تأخذ مميعات دم؟ وهل توجد إمكانية حمل؟",a:"لا، لا شيء من هذا.",val:15},
   {q:"هل عندك سعال، أو تورم في العقد اللمفاوية في مقدمة الرقبة؟",a:"لا سعال، ولا تورم في مقدمة الرقبة.",val:15}
 ]}},
 {mech:"sort",data:{scene:"assets/PCG_SCN_CUS002_C_OTS_v003.webp",kicker:"المشهد 2ب · التأكد من المعلومات",title:"افحص كل معلومة ممكنة:",
  hint:"اضغط على البطاقة، ثم على الخانة المناسبة. صنّف البطاقات الست كلها.",flagLabel:"علامة خطر: اسأل عنها!",safeLabel:"غير مقلق، أو له تفسير",
  okH:"فحص صحيح",badH:"في الفحص أخطاء",
  expl:"إذا سألتَ زالت العلامتان الظاهرتان: فالألم في الجهتين فعلاً، فلا شك في خراج، و«ضيق النفس» كان شرقة واحدة أثناء الأكل بسرعة. لا حرارة، ولا صديد، والبلع ممكن، فالأرجح التهاب حلق فيروسي، ويجوز العلاج دون طبيب. ومعلومة السكري ليست علامة خطر، لكنها مهمة لاختيار المنتج.",
  cards:[{t:"حرقة في الحلق منذ أمس مساءً",flag:false},{t:"لا حرارة (قيست اليوم)",flag:false},{t:"يقول إن الألم شديد وفي جهة واحدة",flag:true},{t:"«بالمناسبة، عندي سكري»",flag:false},{t:"الإنترنت يقول: العقديات مؤكدة",flag:false},{t:"ضيق نفس قصير وهو يأكل أمس",flag:true}]}},
 
 {mech:"shelf",data:{kicker:"المشهد 3 · التوصية",title:"اختر من الرف. هل سألتَ عن السكري وعن مخاطر مضادات الالتهاب غير الستيرويدية (NSAR)؟",
  boxes:[
   {n:"فلوربيبروفين",s:"أقراص مص، دون سكر",col:"#1565C0",ok:true,p:20,tr:12,h:"الاختيار الصحيح",x:"يخفف الالتهاب والألم موضعياً، وخالٍ من السكر، فيناسب مريض السكري. يُستعمل من عمر 12 سنة فقط، وبعد فحص الموانع (الربو، وقرحة المعدة، وحساسية الأسبرين أو مضادات الالتهاب غير الستيرويدية (NSAR)، ومميعات الدم، والحمل): قرص مص واحد كل 3–6 ساعات، وبحد أقصى 5 أقراص في اليوم، ولمدة 3 أيام كحد أقصى."},
   {n:"أقراص مص",s:"عادية، فيها سكر",col:"#2E7D32",p:5,tr:-6,h:"الأقل مناسبة لمريض السكري",x:"ليس ممنوعاً منعاً مطلقاً، لكنه الخيار الأسوأ: نحو 2,5 g سكر في القرص الواحد يجب حسابها ضمن الكربوهيدرات. والخالي من السكر أفضل بوضوح هنا، فالإصغاء ينفع."},
   {n:"إيبوبروفين 400",s:"أقراص تعمل في الجسم كله",col:"#E65100",p:15,tr:4,h:"مقبول بعد استبعاد الموانع",x:"مقبول لفترة قصيرة إذا استُبعد الربو، وقرحة المعدة، وحساسية الأسبرين أو مضادات الالتهاب (ASS-/NSAR-Allergie)، ومميعات الدم، والحمل: قرص واحد عند الحاجة، ثلاثة أقراص يومياً على الأكثر، ولا يزيد عن 4 أيام دون استشارة طبية. لا تجمعه روتينياً مع الفلوربيبروفين (Flurbiprofen). ويبقى العلاج الموضعي الخالي من السكر هو الأنسب هنا."},
   {n:"أقراص هيدروجيل",s:"دون سكر",col:"#00838F",p:15,tr:6,h:"بديل جيد",x:"يعمل بطبقة واقية، وخالٍ من السكر، فيناسب مريض السكري. لكن الدليل العلمي عليه محدود، وعند ألم أقوى يكون الفلوربيبروفين هو الخيار الأقوى دليلاً إذا لم توجد موانع."},
   {n:"فيتامين C",s:"أقراص فوارة",col:"#F9A825",p:0,tr:-4,h:"لا يفيد في الحالة الحادة",x:"لا يوجد دليل علمي على أنه يعالج التهاب الحلق."},
   {n:"مستحضر لحمام الزكام",s:"يُضاف إلى ماء الحمام",col:"#6A1B9A",p:0,tr:-4,h:"لمشكلة أخرى",x:"حمام لالتهاب الحلق؟ يرفع حاجبيه مستغرباً."}]}},
 {mech:"truefalse",data:{scene:"assets/PCG_CU_CUS002_P05_CU-TALK_v003.webp",kicker:"المشهد 4 · أسئلة سريعة",title:"يريد أجوبة دقيقة. هل الجملة صحيحة أم خاطئة؟",trueLabel:"صحيحة",falseLabel:"خاطئة",okH:"إجابات سريعة صحيحة",badH:"بعض المعلومات الخاطئة",expl:"أكثر المعلومات الخاطئة انتشاراً عن التهاب الحلق: أغلبه سببه فيروس، والمضادات الحيوية لا تعمل على الفيروسات، والغرغرة بالكحول المركز تزيد تهيج الحلق. أما الصحيح: أقراص المص تعمل في الحلق نفسه، والألم الشديد في جهة واحدة مع صعوبة فتح الفم يحتاج إلى طبيب، والتدخين يؤخر الشفاء بشكل واضح.",items:[{t:"أغلب حالات التهاب الحلق سببها فيروس.",ok:true,why:"نحو 50–80 %، ولذلك لا ينفع المضاد الحيوي غالباً."},{t:"المضادات الحيوية تقصّر مدة التهاب الحلق الفيروسي أيضاً.",ok:false,why:"لا تؤثر على الفيروسات أبداً، بل تسبب مقاومة البكتيريا وأعراضاً جانبية."},{t:"الغرغرة بالكحول المركز تعقّم الحلق.",ok:false,why:"بل تزيد تهيج الحلق الملتهب."},{t:"الألم الشديد في جهة واحدة مع صعوبة فتح الفم يحتاج إلى طبيب.",ok:true,why:"قد يكون خراجاً حول اللوزة، وهذا لم يعد مما يُعالج دون طبيب."},{t:"أقراص المص تعمل فقط لأنها تزيد اللعاب، لا لأن المادة تعمل في الحلق.",ok:false,why:"وصول المادة الفعالة إلى الحلق مباشرة هو التأثير الحقيقي."},{t:"التدخين يؤخر الشفاء بشكل واضح.",ok:true,why:"معلومة ينساها أغلب الناس عند تقديم النصيحة."}]}},
 {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS002_D_HANDOVER_v003.webp",kicker:"المشهد 5 · الختام",title:"«وإذا كانت عقديات فعلاً، كيف أعرف؟»",
  options:[
   {t:"اذهب إلى الطبيب إذا ظهرت حرارة فوق 38,5 °C، أو طبقة قيح، أو تورم شديد في جهة واحدة، أو لم تتحسن خلال 3 إلى 4 أيام. وإن تعذّر فتح الفم أو صار الصوت مكتوماً فراجع الطبيب فوراً، ومع ضيق تنفس شديد مفاجئ اتصل بـ112 فوراً.",p:25,tr:12,ok:true,h:"ختام ممتاز",x:"أعطيته علامات واضحة يستطيع أن يتحقق منها بنفسه، بدل طمأنة عامة. وهذا ما يحبه هذا الزبون: معلومات واضحة، وهذه المرة صحيحة."},
   {t:"ليست عقديات أبداً، انسَ الإنترنت.",p:0,tr:-8,h:"يقين في غير مكانه، وهجوم مباشر",x:"لا أستطيع أن أنفي الالتهاب البكتيري بهذا اليقين، وفوق ذلك هاجمتُ بحثه بدل أن أوجهه."},
   {t:"إذا لم تنفعك الأقراص فارجع إليّ.",p:10,tr:-2,h:"الثقة بالصيدلية لا تغني عن علامات واضحة",x:"إذا ظهرت علامات خطر حقيقية (خراج، أو حمى قرمزية) فالطريق إلى الطبيب مباشرة."},
   {t:"ابحث في Google مرة أخرى بعد ثلاثة أيام.",p:0,tr:-10,h:"تخلٍّ عن المسؤولية",x:"تركتُ مهمتي في النصح لمحرك البحث، وهو نفسه الذي سبب المشكلة."}]}}
];
