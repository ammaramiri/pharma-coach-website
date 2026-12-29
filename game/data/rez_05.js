/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["rez_05"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* =====================================================================
   REZEPTUR · Fall 05 · Atropinsulfat-Augentropfen 0,01 % · steril
   Quelle: REZ_05_TECHNIK_KOMPLETT.md (Rezeptur, 14.12.2026), Anhang A.
   Gerüst und Zahlen von Ammar am 13.12.2026 abgenommen. Spielertexte
   wörtlich aus dem Anhang. TECHNIK = Satz von Technik (Hinweise der
   Oberfläche, Gründe ohne Text im Anhang, warum der Etikettfallen).
   Alle Personen erfunden. Kein Handelsname in der Oberfläche.

   geraet:"steril" schaltet in js/rez_engine.js zehn Stationen zu je 20:
     1 Rezept · 2 Plausibilität · A Arzt · 3 Rechnen · H Hygiene ·
     4 Lösen (Wiegen in das tarierte Becherglas, Rühren) ·
     F Filtrieren · P Filtertest · 7 Etikett (+ Faltschachtel) · 8 Freigabe
   Die Weiche:
     a  richtig       -> Arzt -> Werkbank mit NRF 15.34 -> 200
     b  pfad "falsch" Variante b: Werkbank ohne Konservierung (Wasser 11,30 g),
                      bei der Freigabe null, Text falscherWeg.unkonserviert -> 20
     c  pfad "falsch" Variante c: Werkbank mit NRF, ohne Anruf,
                      Text falscherWeg.eigenmaechtig -> 20
     d  pfad "ende"   Fall endet nach der Weiche, Text falscherWeg.ablehnen -> 20
   Ansatz 12,00 g für eine Flasche 10 ml (Annahme, von Ammar abgenommen).
===================================================================== */
window.REZ_FAELLE = window.REZ_FAELLE || {};
window.REZ_FAELLE["05"] = {
  id:"05", level:"R5", geraet:"steril",

  /* ---------- Szenen (864 x 1536, Brief §11) ---------- */
  szenen: {
    ankunft:    "assets/rezeptur/PCG_REZ05_SCENE_THEKE_ANKUNFT_v001.webp",
    haut:       "assets/rezeptur/PCG_REZ05_DET_BRILLE_v001.webp",     /* Bild "brille" nach dem Rezept */
    intro:      "assets/rezeptur/PCG_REZ05_SCENE_INTRO_v001.webp",
    telefon:    "assets/rezeptur/PCG_REZ05_SCENE_TELEFON_v001.webp",
    ausruestung:"assets/rezeptur/PCG_REZ05_SCENE_AUSRUESTUNG_v001.webp",
    hygiene:    "assets/rezeptur/PCG_REZ05_SCENE_HYGIENE_v001.webp",
    vierAugen:  "assets/rezeptur/PCG_REZ05_SCENE_VIER_AUGEN_v001.webp",
    freigabe:   "assets/rezeptur/PCG_REZ05_SCENE_FREIGABE_v001.webp",
    gespraech:  "assets/rezeptur/PCG_REZ05_SCENE_THEKE_GESPRAECH_v001.webp",
    ende:       "assets/rezeptur/PCG_REZ05_SCENE_THEKE_ANKUNFT_v001.webp"
  },
  /* Bilder der Werkbank (assets/lab, gleiche Bildfläche) */
  lab: {
    becherTeil:"assets/lab/PCG_LAB_BECHERGLAS_TEIL_v001.webp",
    kristalle: "assets/lab/PCG_LAB_BECHERGLAS_KRISTALLE_v001.webp",
    loesung:   "assets/lab/PCG_LAB_BECHERGLAS_LOESUNG_v001.webp",
    aufziehen: "assets/lab/PCG_LAB_SPRITZE_AUFZIEHEN_v001.webp",
    fStart:    "assets/lab/PCG_LAB_FILTRATION_START_v001.webp",
    fHalb:     "assets/lab/PCG_LAB_FILTRATION_HALB_v001.webp",
    fEnde:     "assets/lab/PCG_LAB_FILTRATION_ENDE_v001.webp",
    zu:        "assets/lab/PCG_LAB_AUGENTROPF_GESCHLOSSEN_v001.webp",
    filter:    "assets/lab/PCG_LAB_SPRITZENFILTER_v001.webp",
    bStart:    "assets/lab/PCG_LAB_BLASENTEST_START_v001.webp",
    bMitte:    "assets/lab/PCG_LAB_BLASENTEST_MITTE_v001.webp",
    bOk:       "assets/lab/PCG_LAB_BLASENTEST_OK_v001.webp",
    bDefekt:   "assets/lab/PCG_LAB_BLASENTEST_DEFEKT_v001.webp",
    flasche:   "assets/lab/PCG_LAB_AUGENTROPFFLASCHE_v001.webp",
    schachtel: "assets/lab/PCG_LAB_FALTSCHACHTEL_v001.webp"
  },
  /* Etikettlagen (Prozent der Bildfläche), am vollen Bild gemessen 18.12.2026 */
  etiketten: {
    intro: [
      { x0:14.6, x1:25.5, y0:20.6, y1:26.3, text:"Atropinsulfat-Stammlösung 0,2 %", cls:"rz-etik-schmal" },
      { x0:31.7, x1:42.8, y0:20.6, y1:26.3, text:"Benzalkoniumchlorid-Stammlösung 0,1 %", cls:"rz-etik-schmal" },
      { x0:50.9, x1:63.7, y0:20.8, y1:26.7, text:"Natriumchlorid" },
      { x0:71.8, x1:86.1, y0:15.6, y1:22.8, text:"Wasser für Injektionszwecke" }
    ],
    freigabe: { x0:9.7, x1:17.8, y0:68.4, y1:72.9, sag:0.3 }
  },

  /* ---------- 0 · Einstieg ---------- */
  intro: {
    de:"Ein älterer Herr kommt mit seiner Enkelin. Er legt ein Rezept vom Augenarzt auf den Tisch.",
    en:"An older gentleman comes in with his granddaughter. He puts a prescription from the eye doctor on the counter.",
    ar:"يدخل رجل مسنّ مع حفيدته، ويضع على الطاولة وصفة من طبيب العيون."
  },
  vater: {
    de:"„Ihre Brille wird jedes Jahr stärker, sagt der Augenarzt. Meine Schwiegertochter arbeitet heute, deshalb bin ich da.“",
    en:"\"Her glasses get stronger every year, the eye doctor says. My daughter-in-law is at work today, so I've come.\"",
    ar:"«يقول طبيب العيون إن نظارتها تزداد قوة كل سنة. زوجة ابني في العمل اليوم، لذلك جئت أنا.»"
  },

  /* ---------- 1 · Rezept (M16) ---------- */
  rezept: {
    r: { kasse:"Betriebskasse Nordstern", name:"Hartmann, Mila", geb:"09.08.2018",
         adresse:"Prozessionsweg 12, 50667 Köln", datum:"@heute",
         verordnung:"Atropinsulfat-Augentropfen 0,01 %, ohne Konservierung, 10 ml",
         dosis:"1 x täglich abends 1 Tropfen in beide Augen",
         stempel:"Dr. med. Tobias Lindqvist, Facharzt für Augenheilkunde" },
    offen:["verordnung","dosis","geb","adresse"],
    richtig:["verordnung","dosis"],
    aufgabe:{
      de:"Was genau soll ich herstellen? Markiere die Felder, die ich dafür brauche.",
      en:"What exactly do I have to make? Mark the fields I need for it.",
      ar:"ماذا عليّ أن أحضّر بالضبط؟ أحدّد الحقول التي أحتاجها."
    },
    erkl:{ /* wie REZ_02 */
      de:"Wirkstoff, Konzentration, Grundlage und Menge stehen in der Verordnung. Die Dosierung gehört aufs Etikett.",
      en:"Active ingredient, strength, base and quantity are in the prescription line. The dosage goes on the label.",
      ar:"المادة الفعالة، والتركيز، والقاعدة (Grundlage)، والكمية، كلها مكتوبة في سطر الدواء. أما طريقة الاستعمال فتُكتب على الملصق."
    }
  },
  /* Danach Bild "brille" */
  haut: {
    de:"Mila schiebt ihre Brille hoch. Sie ist acht und trägt schon dicke Gläser.",
    en:"Mila pushes her glasses up. She is eight and already wears thick lenses.",
    ar:"تدفع Mila نظارتها إلى أعلى. عمرها ثماني سنوات، وعدساتها سميكة منذ الآن."
  },

  /* ---------- 2 · Plausibilität (Weiche) ---------- */
  plausi: {
    cave:{
      de:"Atropinsulfat 0,01 % bremst das Fortschreiten der Kurzsichtigkeit bei Kindern. Standardrezeptur: NRF 15.34, konserviert mit Benzalkoniumchlorid (0,05 mg/ml). Unkonservierte Augentropfen nur in Einzeldosisbehältnissen oder speziellen Mehrdosenbehältnissen. Auch das zugelassene Fertigarzneimittel (0,1 mg/ml) enthält Benzalkoniumchlorid, doppelt so viel.",
      en:"Atropine sulfate 0.01% slows the progression of myopia in children. Standard formula: NRF 15.34, preserved with benzalkonium chloride (0.05 mg/ml). Unpreserved eye drops only in single-dose containers or special multi-dose containers. The licensed product (0.1 mg/ml) also contains benzalkonium chloride, twice as much.",
      ar:"الأتروبين سلفات بتركيز 0,01 % يبطئ تقدّم قصر النظر عند الأطفال. الوصفة المعيارية NRF 15.34، وفيها مادة حافظة هي Benzalkoniumchlorid بمقدار 0,05 mg/ml. القطرات بلا مادة حافظة (unkonserviert) لا تُعبّأ إلا في عبوات الجرعة الواحدة، أو في عبوات خاصة متعددة الجرعات. والمستحضر الجاهز المرخَّص (Fertigarzneimittel) بتركيز 0,1 mg/ml فيه أيضاً Benzalkoniumchlorid، وبضعف هذا المقدار."
    },
    frage:{ de:"Wie gehe ich mit diesem Rezept um?", en:"How do I handle this prescription?", ar:"كيف أتعامل مع هذه الوصفة؟" },
    optionen: [
      { id:"a", richtig:true,
        text:{ de:"Ich rufe den Augenarzt wegen der Konservierung an.", en:"I call the eye doctor about the preservative.", ar:"أتصل بطبيب العيون بسبب المادة الحافظة." },
        erkl:{ de:"Eine Mehrdosenflasche wird vier Wochen lang täglich geöffnet. Ohne Konservierung können Keime in die Lösung gelangen und am Auge eine Infektion auslösen. Ich darf die Verordnung aber nicht selbst ändern. Der Arzt entscheidet, und ich schlage ihm die NRF-Rezeptur vor.",
               en:"A multi-dose bottle is opened every day for four weeks. Without a preservative, germs can get into the solution and cause an eye infection. But I may not change the prescription myself. The doctor decides, and I suggest the NRF formula to him.",
               ar:"القارورة متعددة الجرعات تُفتح كل يوم أربعة أسابيع. وبلا مادة حافظة قد تدخل الجراثيم المحلول وتسبب التهاباً في العين. لكن لا يجوز لي أن أغيّر الوصفة بنفسي. القرار للطبيب، وأنا أقترح عليه وصفة NRF." } },
      { id:"b", pfad:"falsch", variante:"b", weg:"unkonserviert",
        text:{ de:"Ich fülle sie ohne Konservierung in die Tropfflasche.", en:"I fill them unpreserved into the dropper bottle.", ar:"أعبّئها بلا مادة حافظة في القارورة العادية." } },
      { id:"c", pfad:"falsch", variante:"c", weg:"eigenmaechtig",
        text:{ de:"Ich stelle nach NRF mit Konservierung her, ohne Anruf.", en:"I make the NRF formula with preservative, no call.", ar:"أحضّرها بالمادة الحافظة دون أن أتصل بالطبيب." } },
      { id:"d", pfad:"ende", weg:"ablehnen",
        text:{ de:"Ich lehne ab: Unkonserviert geht in Flaschen nicht.", en:"I refuse: unpreserved does not work in bottles.", ar:"أرفض، لأنها بلا مادة حافظة لا تصلح في قارورة." } }
    ]
  },

  /* ---------- 3 · Arzt (Bild TELEFON) ---------- */
  arzt: {
    frage:{ de:"Was schlage ich dem Augenarzt vor?", en:"What do I suggest to the eye doctor?", ar:"ماذا أقترح على طبيب العيون؟" },
    optionen: [
      { id:"a", richtig:true, text:{ de:"NRF 15.34 mit der geringen Konservierung.", en:"NRF 15.34 with its low preservative.", ar:"وصفة NRF 15.34 بمادة حافظة قليلة." } },
      { id:"b", text:{ de:"Ohne Konservierung, aber im Kühlschrank lagern.", en:"No preservative, but stored in the fridge.", ar:"بلا مادة حافظة، مع الحفظ في الثلاجة." } },
      { id:"c", text:{ de:"Ohne Konservierung, aufbrauchen in einer Woche.", en:"No preservative, used up within one week.", ar:"بلا مادة حافظة، وتُستهلك خلال أسبوع." } }
    ],
    erkl:{
      de:"Kälte und kurze Fristen bremsen Keime, verhindern sie aber nicht. Die Flasche wird schon am ersten Abend geöffnet. Die NRF-Rezeptur enthält nur halb so viel Benzalkoniumchlorid wie das Fertigarzneimittel und ist für Kinder geprüft.",
      en:"Cold and short periods slow germs down but do not prevent them. The bottle is opened on the very first evening. The NRF formula contains only half as much benzalkonium chloride as the licensed product and has been tested for children.",
      ar:"البرودة والمدة القصيرة تبطئان الجراثيم ولا تمنعانها، فالقارورة تُفتح من المساء الأول. ووصفة NRF فيها نصف ما في المستحضر الجاهز (Fertigarzneimittel) من Benzalkoniumchlorid، وقد اختُبرت للأطفال."
    },
    antwort:{
      de:"„Einverstanden, dann nach NRF mit Konservierung. Ich wollte nur die Augen schonen. Bitte vermerken Sie die Änderung auf dem Rezept.“",
      en:"\"Agreed, then the NRF formula with preservative. I only wanted to spare her eyes. Please note the change on the prescription.\"",
      ar:"«موافق، إذن بوصفة NRF مع المادة الحافظة. أردت فقط أن أحمي عينيها. سجّل التعديل على الوصفة من فضلك.»"
    },
    vermerk:{
      de:"Ich vermerke auf dem Rezept: Rücksprache mit dem Arzt, Änderung auf NRF 15.34, Datum, Uhrzeit, mein Kürzel.",
      en:"I note on the prescription: consulted the doctor, changed to NRF 15.34, date, time, my initials.",
      ar:"أكتب على الوصفة: تشاورت مع الطبيب (Rücksprache)، والتعديل إلى NRF 15.34، والتاريخ، والساعة، وتوقيعي المختصر."
    }
  },

  /* ---------- 4 · Rechnen (Brief §3) ---------- */
  rechnen: {
    hilfe:"NRF 15.34: Atropinsulfat 0,01 % · Natriumchlorid 0,85 % · Benzalkoniumchlorid-Stammlösung 5 g pro 100 g · Wasser ad",
    aufgabe:{
      de:"Berechne die Einwaagen für 12,00 g Lösung. Das ist mehr als 10 ml, weil in Spritze und Filter etwas zurückbleibt. Atropin kommt aus der Stammlösung 0,2 %.",
      en:"Calculate the quantities for 12.00 g of solution. That is more than 10 ml, because some stays in the syringe and filter. Atropine comes from the 0.2% stock solution.",
      ar:"أحسب الأوزان (Einwaage) لـ12,00 g من المحلول. هذا أكثر من 10 ml، لأن جزءاً يبقى في المحقنة والفلتر. والأتروبين آخذه من المحلول الأساسي (Stammlösung) بتركيز 0,2 %."
    },
    erkl:{
      de:"12 g × 0,01 % = 1,2 mg Atropinsulfat. Das kann keine Waage genau wiegen, deshalb die Stammlösung: 1,2 mg ÷ 0,2 % = 0,600 g. Natriumchlorid 12 g × 0,85 % = 0,102 g. Benzalkoniumchlorid-Stammlösung 12 g × 5 % = 0,600 g. Wasser für Injektionszwecke ad 12,00 g = 10,70 g.",
      en:"12 g × 0.01% = 1.2 mg of atropine sulfate. No balance weighs that accurately, so I use the stock solution: 1.2 mg ÷ 0.2% = 0.600 g. Sodium chloride 12 g × 0.85% = 0.102 g. Benzalkonium chloride stock solution 12 g × 5% = 0.600 g. Water for injections ad 12.00 g = 10.70 g.",
      ar:"12 g × 0,01 % = 1,2 mg من الأتروبين سلفات، ولا يزن أي ميزان هذه الكمية بدقة، لذلك المحلول الأساسي (Stammlösung): 1,2 mg ÷ 0,2 % = 0,600 g. كلوريد الصوديوم: 12 g × 0,85 % = 0,102 g. محلول Benzalkoniumchlorid الأساسي: 12 g × 5 % = 0,600 g. وماء الحقن (Wasser für Injektionszwecke) حتى 12,00 g، أي 10,70 g."
    }
  },
  /* Weg b: ohne Konservierung; Weg c: Zahlen wie NRF */
  varianten: { b:{ atr:0.600, nacl:0.102, wfi:11.30 } },
  ansatz: 12.00,
  bestandteile: [
    { id:"atr",  name:"Atropinsulfat-Stammlösung 0,2 %", anzeige:"Atropinsulfat-Stammlösung 0,2 %", korr:0.600, nk:3, tol:0.001, art:"fluessig", etikett:"Atropinsulfat-Stammlösung 0,2 %" },
    { id:"nacl", name:"Natriumchlorid", anzeige:"Natriumchlorid", korr:0.102, nk:3, tol:0.001, art:"pulver", etikett:"Natriumchlorid" },
    { id:"bac",  name:"Benzalkoniumchlorid-Stammlösung 0,1 %", anzeige:"Benzalkoniumchlorid-Stammlösung 0,1 %", korr:0.600, nk:3, tol:0.001, art:"fluessig", etikett:"Benzalkoniumchlorid-Stammlösung 0,1 %", nurKonserviert:true },
    { id:"wfi",  name:"Wasser für Injektionszwecke", anzeige:"Wasser für Injektionszwecke (ad 12,00 g)", korr:10.70, nk:2, tol:0.01, art:"wasser", etikett:"Wasser für Injektionszwecke", ad:12.00 }
  ],

  /* ---------- 5 · Hygiene (Bilder AUSRUESTUNG, dann HYGIENE) ---------- */
  hygiene: {
    aufgabe:{
      de:"Augentropfen müssen steril sein. Was brauche ich, bevor ich anfange? Tippe alles an, was ich benutze.",
      en:"Eye drops must be sterile. What do I need before I start? Tap everything I will use.",
      ar:"قطرات العين يجب أن تكون معقَّمة (steril). ماذا أحتاج قبل أن أبدأ؟ أنقر على كل ما سأستعمله."
    },
    /* Tippflächen in Prozent, am vollen Bild geprüft 18.12.2026 */
    zonen: [
      { id:"haube",   x0:3,  x1:32, y0:25, y1:38, richtig:true,  name:{ de:"Haarhaube", en:"Hair cap", ar:"غطاء الشعر" } },
      { id:"maske",   x0:35, x1:69, y0:29, y1:40, richtig:true,  name:{ de:"Mundschutz", en:"Face mask", ar:"الكمامة" } },
      { id:"hand",    x0:71, x1:97, y0:23, y1:44, richtig:true,  name:{ de:"Handschuhe", en:"Gloves", ar:"القفازات" } },
      { id:"spray",   x0:3,  x1:22, y0:46, y1:75, richtig:true,  name:{ de:"Desinfektionsmittel", en:"Disinfectant", ar:"المطهّر" } },
      { id:"tuecher", x0:23, x1:44, y0:62, y1:75, richtig:true,  name:{ de:"Fusselfreie Tücher", en:"Lint-free wipes", ar:"مناديل لا تترك أليافاً (fusselfrei)" } },
      { id:"baumw",   x0:47, x1:71, y0:57, y1:75, richtig:false, name:{ de:"Baumwolltuch", en:"Cotton towel", ar:"منشفة قطنية" } },
      { id:"mull",    x0:74, x1:97, y0:59, y1:75, richtig:false, name:{ de:"Mull", en:"Gauze", ar:"شاش" } }
    ],
    erkl:{
      de:"Haube, Mundschutz und Handschuhe halten Haare, Tröpfchen und Hautkeime fern. Die Fläche wird mit Desinfektionsmittel und fusselfreien Tüchern gereinigt. Baumwolltuch und Mull geben Fasern ab, die in die Lösung gelangen können.",
      en:"Cap, mask and gloves keep hair, droplets and skin germs away. The surface is cleaned with disinfectant and lint-free wipes. A cotton towel and gauze shed fibres that can get into the solution.",
      ar:"غطاء الشعر والكمامة والقفازات تبعد الشعر والرذاذ وجراثيم الجلد. ويُنظَّف سطح العمل بالمطهّر وبمناديل لا تترك أليافاً (fusselfrei). أما المنشفة القطنية والشاش فيتركان أليافاً قد تصل إلى المحلول."
    }
  },
  hygieneFrage: {
    frage:{ de:"Wie desinfiziere ich die Arbeitsfläche?", en:"How do I disinfect the work surface?", ar:"كيف أطهّر سطح العمل؟" },
    optionen: [
      { id:"a", richtig:true, text:{ de:"Ich wische mit einem getränkten Tuch.", en:"I wipe it with a disinfectant wipe.", ar:"أمسحه بمنديل مبلَّل بالمطهّر." } },
      { id:"b", text:{ de:"Ich sprühe das Mittel direkt auf die Fläche.", en:"I spray it straight onto the surface.", ar:"أرشّ المطهّر على السطح مباشرة." } },
      { id:"c", text:{ de:"Ich sprühe und lasse alles an der Luft trocknen.", en:"I spray it and let it all air-dry.", ar:"أرشّه وأتركه يجفّ وحده في الهواء." } },
      { id:"d", text:{ de:"Die Handschuhe reichen, die Fläche nicht nötig.", en:"Gloves suffice; the surface needs nothing.", ar:"القفازات تكفي، والسطح لا يحتاج شيئاً." } }
    ],
    erkl:{
      de:"Direktes Sprühen bildet ein Aerosol und verteilt Keime eher, statt sie zu entfernen. Die Wischdesinfektion trägt Keime mechanisch ab. Die Fläche, auch die Waage, wird vor der Herstellung desinfiziert.",
      en:"Spraying directly creates an aerosol and spreads germs rather than removing them. Wipe disinfection removes germs mechanically. The surface, including the balance, is disinfected before compounding.",
      ar:"الرشّ المباشر يصنع رذاذاً (Aerosol) ينشر الجراثيم بدل أن يزيلها. أما المسح (Wischdesinfektion) فيزيل الجراثيم آلياً. ويُطهَّر سطح العمل قبل التحضير، والميزان معه."
    }
  },

  /* ---------- 6 · Lösen und Filtrieren ---------- */
  wiegen: {
    aufgabe:{
      de:"Wiege alles in das tarierte Becherglas: beide Stammlösungen, Natriumchlorid, dann Wasser bis 12,00 g.",
      en:"Weigh everything into the tared beaker: both stock solutions, sodium chloride, then water up to 12.00 g.",
      ar:"أزن كل شيء في الكأس بعد تصفير الميزان (Tara): المحلولين الأساسيين، ثم كلوريد الصوديوم، ثم الماء حتى يصل الوزن إلى 12,00 g."
    },
    erkl:{ /* wie rez_03.js wiegen.erkl (Mindestlast) */
      de:"Kleine Mengen gehören auf die Analysenwaage. Unter der Mindestlast ist eine Waage nicht genau genug.",
      en:"Small amounts go on the analytical balance. Below its minimum load, a balance is not accurate enough.",
      ar:"الكميات الصغيرة تُوزن على الميزان التحليلي (Analysenwaage). فإذا كانت الكمية أقل من الحد الأدنى للميزان، لا يكون الوزن دقيقاً."
    },
    /* Technik: Tropfen 25 mg, Wasser im Strahl 0,4 g/s, Pulver 2 mg je Tipp, Spatel trägt 120 mg */
    tropfen:0.025, tropfenWasser:0.03, strahl:0.4, spur:0.002, spatel:0.12, becher:38.40, toleranz:0.05
  },
  loesen: {
    aufgabe:{
      de:"Rühre, bis sich alles gelöst hat. Erst eine klare Lösung darf in die Spritze.",
      en:"Stir until everything has dissolved. Only a clear solution may go into the syringe.",
      ar:"أحرّك حتى يذوب كل شيء. لا يدخل المحقنة إلا محلول صافٍ."
    },
    zone:{ x0:25, x1:75, y0:35, y1:68 }, runden:10
  },
  herstellen: {
    anleitung:{
      de:"Lösung in die Spritze ziehen, Sterilfilter 0,22 µm aufsetzen, langsam und gleichmäßig in die sterile Tropfflasche drücken. Dann Tropfeinsatz und Kappe aufsetzen.",
      en:"Draw the solution into the syringe, attach the 0.22 µm sterile filter, press slowly and evenly into the sterile dropper bottle. Then fit the dropper insert and cap.",
      ar:"أسحب المحلول بالمحقنة، وأركّب الفلتر المعقَّم (Sterilfilter) بمسام 0,22 µm، ثم أدفع ببطء وبضغط ثابت إلى القارورة المعقَّمة. بعدها أركّب القطّارة والغطاء."
    },
    /* Technik: Kolben von oben bis unten in weniger als 1,2 s = druck */
    kolben:{ x0:38, x1:62, y0:0, y1:26 }, weg:30, druckMs:1200,
    verschluss:{ x0:53, x1:84, y0:72, y1:88 }
  },
  pruefen: {
    aufgabe:{
      de:"Ist der Filter heil geblieben? Spritze mit 10 ml Luft füllen, Filter und Kanüle wieder aufsetzen, Kanüle ins Wasser halten und langsam drücken.",
      en:"Has the filter stayed intact? Fill the syringe with 10 ml of air, reattach filter and needle, hold the needle in water and press slowly.",
      ar:"هل بقي الفلتر سليماً؟ أملأ المحقنة بـ10 ml من الهواء، وأعيد تركيب الفلتر والإبرة، وأضع الإبرة في الماء، ثم أضغط ببطء."
    },
    frage:{ de:"Was zeigt der Test, und was mache ich?", en:"What does the test show, and what do I do?", ar:"ماذا يُظهر الفحص، وماذا أفعل؟" },
    antworten: [
      { id:"frei",      de:"Filter dicht: ich gebe zur Freigabe.", en:"Filter intact: I pass it on for release.", ar:"الفلتر سليم: أنقلها إلى الإفراج." },
      { id:"nochmal",   de:"Filter undicht: ich filtriere erneut.", en:"Filter leaking: I filter it once more.", ar:"الفلتر مثقوب: أرشّحها مرة أخرى." },
      { id:"verwerfen", de:"Filter undicht: Ansatz verwerfen.", en:"Filter leaking: I discard the batch.", ar:"الفلتر مثقوب: أتلف الدفعة كلها." }
    ],
    erkl:{
      de:"Ein heiler Filter lässt sich bis 2 ml zusammendrücken, ohne dass Blasen aufsteigen. Kommen die Blasen früher, ist die Membran beschädigt und die Lösung nicht sicher steril. Erneutes Filtrieren kostet Wirkstoff und Volumen; deshalb verwerfe ich und stelle neu her.",
      en:"An intact filter can be compressed to 2 ml without bubbles rising. If bubbles come earlier, the membrane is damaged and the solution is not reliably sterile. Filtering again costs active ingredient and volume, so I discard and make a new batch.",
      ar:"الفلتر السليم يُضغط فيه الهواء حتى 2 ml دون أن تصعد فقاعات. وإن ظهرت الفقاعات قبل ذلك، فالغشاء متضرر، والمحلول ليس معقَّماً بيقين. وإعادة الترشيح تُضيع جزءاً من المادة الفعالة ومن الحجم، لذلك أتلف الدفعة وأحضّر من جديد."
    },
    neuAnsatz:{
      de:"Ich verwerfe die Flasche und stelle neu her, diesmal langsam. Der neue Filter hält bis unter 2 ml dicht.",
      en:"I discard the bottle and make it again, slowly this time. The new filter stays tight down to below 2 ml.",
      ar:"أتلف القارورة وأحضّر من جديد، ببطء هذه المرة. والفلتر الجديد يبقى سليماً حتى ما دون 2 ml."
    },
    ok:85, mitte:70, defekt:15
  },
  protokoll: { charge:"R-@datum-05", titel:"Atropinsulfat-Augentropfen 0,01 % · 10 ml", titelB:"Atropinsulfat-Augentropfen 0,01 % ohne Konservierung · 10 ml" },
  apotheke:"Apotheke am Lindenplatz · Marktstraße 4 · 50667 Köln",

  /* ---------- 8 · Etikett ---------- */
  etikett: {
    bausteine: [
      { id:"name",    text:"Für Mila Hartmann" },
      { id:"zus",     text:"Atropinsulfat 0,01 % · Natriumchlorid · Benzalkoniumchlorid (Konservierungsmittel) · Wasser für Injektionszwecke",
                      text_b:"Atropinsulfat 0,01 % · Natriumchlorid · Wasser für Injektionszwecke" },
      { id:"inhalt",  text:"Inhalt: 10 ml, steril" },
      { id:"dos",     text:"Zur Anwendung am Auge · 1 x täglich abends 1 Tropfen in beide Augen" },
      { id:"herg",    text:"Hergestellt am: @heute" },
      { id:"verw1j",  text:"Verwendbar bis: @plus1j" },
      { id:"verw4w",  text:"Verwendbar bis: @plus4w", falle:true, fehler:"laufzeit",
        warum:{ /* TECHNIK, aus etikett.erkl */
          de:"Vier Wochen gelten nach dem ersten Öffnen. Die verschlossene Flasche hält ein Jahr.",
          en:"Four weeks apply after first opening. The sealed bottle keeps for a year.",
          ar:"الأسابيع الأربعة تسري بعد الفتح الأول (Anbruch). أما القارورة المغلقة فتصلح سنة." } },
      { id:"anbruch", text:"Nach Anbruch 4 Wochen verwendbar", fehlt:"anbruchFehlt" },
      { id:"licht",   text:"Vor Licht geschützt aufbewahren", fehlt:"lichtFehlt" },
      { id:"kuehl",   text:"Im Kühlschrank lagern (2–8 °C)", falle:true, fehler:"kuehl",
        warum:{ /* TECHNIK */
          de:"Die NRF-Tropfen brauchen keinen Kühlschrank. Wichtig ist der Schutz vor Licht.",
          en:"The NRF drops do not need a refrigerator. What matters is protection from light.",
          ar:"قطرات NRF لا تحتاج إلى الثلاجة. المهم حمايتها من الضوء." } },
      { id:"apo",     text:"@apotheke" }
    ],
    erkl:{
      de:"Zwei Fristen: Die verschlossene Flasche hält ein Jahr, nach dem ersten Öffnen nur vier Wochen. Polyethylen lässt Licht durch, deshalb der Hinweis und die Faltschachtel.",
      en:"Two periods: the sealed bottle keeps for a year, but only four weeks after first opening. Polyethylene lets light through, hence the note and the folding box.",
      ar:"على الملصق مدتان: القارورة المغلقة تصلح سنة، وبعد فتحها أول مرة (Anbruch) أربعة أسابيع فقط. والبولي إيثيلين يسمح بمرور الضوء، لذلك التنبيه، والعلبة الكرتونية (Faltschachtel)."
    }
  },

  /* ---------- 9 · Freigabe ---------- */
  vierAugen: {
    frage:{ de:"Wer kontrolliert die Herstellung, bevor ich freigebe?", en:"Who checks the compounding before I release it?", ar:"من يراجع التحضير قبل أن أوافق على صرفه؟" },
    optionen: [
      { id:"a", richtig:true, text:{ de:"Ein zweiter Kollege", en:"A second colleague", ar:"زميل ثانٍ في الصيدلية" } },
      { id:"b", text:{ de:"Ich selbst, zweimal", en:"Myself, twice over", ar:"أنا نفسي، بمراجعة ثانية" } },
      { id:"c", text:{ de:"Der verordnende Arzt", en:"The prescribing doctor", ar:"الطبيب الذي كتب الوصفة" } },
      { id:"d", text:{ de:"Der Großvater des Kindes", en:"The child’s grandfather", ar:"الجدّ عند الاستلام" } }
    ],
    erkl:{
      de:"Bei Augentropfen gilt das Vier-Augen-Prinzip: Eine zweite Person aus dem pharmazeutischen Personal prüft Einwaagen und Protokoll. Die eigene Kontrolle übersieht die eigenen Fehler.",
      en:"Eye drops follow the four-eyes principle: a second member of the pharmacy staff checks the quantities and the record. Checking my own work misses my own mistakes.",
      ar:"في قطرات العين يسري مبدأ العيون الأربع (Vier-Augen-Prinzip): شخص ثانٍ من الطاقم الصيدلاني يراجع الأوزان (Einwaage) والمحضر (Herstellungsprotokoll). ومراجعتي لنفسي لا ترى أخطائي."
    }
  },
  gespraech: {
    frage:{ de:"Was sage ich dem Großvater zur Anwendung?", en:"What do I tell the grandfather about using the drops?", ar:"ماذا أقول للجد عن الاستعمال؟" },
    optionen: [
      { id:"a", richtig:true, text:{ de:"Abends ein Tropfen je Auge, vier Wochen offen.", en:"One drop per eye at night; four weeks once open.", ar:"قطرة مساءً لكل عين، 4 أسابيع بعد الفتح." } },
      { id:"b", text:{ de:"Morgens ein Tropfen, dann sieht sie den Tag scharf.", en:"One drop each morning so she sees sharply all day.", ar:"قطرة كل صباح كي ترى بوضوح طوال النهار." } },
      { id:"c", text:{ de:"Die Flasche reicht, bis sie ganz leer ist.", en:"The bottle lasts until it is completely empty.", ar:"القارورة تُستعمل حتى آخر قطرة تبقى فيها." } },
      { id:"d", text:{ de:"Im Kühlschrank lagern, dann hält sie ewig.", en:"Keep it in the fridge and it keeps forever.", ar:"في الثلاجة تبقى صالحة إلى ما لا نهاية." } }
    ],
    erkl:{
      de:"Abends, weil Atropin die Pupille etwas weitet und blenden kann. Nach vier Wochen wird die Flasche verworfen, auch wenn noch Lösung darin ist. Lichtgeschützt in der Faltschachtel aufbewahren.",
      en:"At night, because atropine widens the pupil a little and can cause glare. After four weeks the bottle is discarded, even if solution is left. Keep it protected from light in the folding box.",
      ar:"مساءً، لأن الأتروبين يوسّع الحدقة قليلاً وقد يسبب الانبهار بالضوء. وبعد أربعة أسابيع تُرمى القارورة حتى لو بقي فيها محلول. وتُحفظ في العلبة الكرتونية (Faltschachtel) بعيداً عن الضوء."
    },
    vater:{
      de:"„Abends, vier Wochen, im Karton. Das schreibe ich meinem Sohn auf.“",
      en:"\"At night, four weeks, in the box. I'll write that down for my son.\"",
      ar:"«مساءً، أربعة أسابيع، في العلبة. سأكتب هذا لابني.»"
    }
  },
  /* Zeigt sich bei der Freigabe, Reihenfolge wie Brief §9: unsteril, ungeloest, hygiene */
  freigabeFehler:{
    unsteril:{ flag:"unsteril",
      de:"Der Filtertest hat eine beschädigte Membran gezeigt, und ich habe trotzdem freigegeben. Die Tropfen sind nicht sicher steril. Mila tropft sie jeden Abend ins Auge.",
      en:"The filter test showed a damaged membrane, and I released anyway. The drops are not reliably sterile. Mila puts them into her eyes every evening.",
      ar:"أظهر فحص الفلتر غشاءً متضرراً، ووافقت على الصرف مع ذلك. القطرات ليست معقَّمة بيقين، وMila تضعها في عينيها كل مساء." },
    ungeloest:{ wenn:["ungeloest"],
      de:"Ich habe filtriert, bevor alles gelöst war. Ein Teil des Natriumchlorids blieb im Filter. Die Tropfen sind nicht mehr isotonisch und können am Auge brennen.",
      en:"I filtered before everything had dissolved. Part of the sodium chloride stayed in the filter. The drops are no longer isotonic and can sting.",
      ar:"رشّحت قبل أن يذوب كل شيء، فبقي جزء من كلوريد الصوديوم في الفلتر. القطرات لم تعد متساوية التوتر (isotonisch)، وقد تحرق العين." },
    hygiene:{ wenn:["tuch","spruehen","schutzFehlt"],
      de:"Die Lösung ist filtriert, aber vor dem Filter und an der Flasche zählt die Hygiene. Fasern, Aerosol oder ungeschützte Hände bringen Keime genau dorthin, wo der Filter nicht mehr hilft.",
      en:"The solution is filtered, but hygiene matters before the filter and at the bottle. Fibres, aerosol or unprotected hands bring germs exactly where the filter can no longer help.",
      ar:"المحلول مرشَّح، لكن النظافة مهمة قبل الفلتر وعند القارورة. الألياف أو الرذاذ أو الأيدي غير المحمية تحمل الجراثيم إلى حيث لم يعد الفلتر ينفع." }
  },
  falscherWeg:{
    unkonserviert:{
      de:"Unkonservierte Tropfen in einer normalen Mehrdosenflasche: Nach dem ersten Öffnen können Keime wachsen, und Mila tropft sie vier Wochen lang ins Auge. Ich habe außerdem den Arzt nicht gefragt.",
      en:"Unpreserved drops in an ordinary multi-dose bottle: after the first opening germs can grow, and Mila uses them in her eyes for four weeks. I also did not ask the doctor.",
      ar:"قطرات بلا مادة حافظة في قارورة عادية متعددة الجرعات: بعد الفتح الأول قد تنمو الجراثيم، وMila تستعملها في عينيها أربعة أسابيع. ولم أسأل الطبيب أيضاً."
    },
    eigenmaechtig:{
      de:"Die Tropfen sind fachlich richtig, aber ich habe die Verordnung eigenmächtig geändert. Der Arzt hatte bewusst „ohne Konservierung“ geschrieben. Ein Anruf hätte gereicht.",
      en:"The drops are technically correct, but I changed the prescription on my own. The doctor had deliberately written \"without preservative\". One call would have been enough.",
      ar:"القطرات صحيحة علمياً، لكني غيّرت الوصفة من عندي. الطبيب كتب «بلا مادة حافظة» عن قصد، وكان اتصال واحد يكفي."
    },
    ablehnen:{
      de:"Der Einwand war richtig, die Ablehnung nicht. Mit einem Anruf hätte Mila ihre Tropfen bekommen. Jede Apotheke muss sterile Augentropfen herstellen können.",
      en:"The objection was right; refusing was not. With one call Mila would have got her drops. Every pharmacy must be able to make sterile eye drops.",
      ar:"الاعتراض كان صحيحاً، أما الرفض فلا. باتصال واحد كانت Mila ستحصل على قطراتها. وكل صيدلية يجب أن تستطيع تحضير قطرات عين معقَّمة."
    }
  },
  freigabeRichtig:{
    de:"Steril hergestellt, Filter geprüft, von einem Kollegen kontrolliert, richtig etikettiert und lichtgeschützt verpackt. Freigegeben.",
    en:"Made aseptically, filter tested, checked by a colleague, correctly labelled and packed away from light. Released.",
    ar:"حضّرتها في ظروف معقَّمة، وفحصت الفلتر، وراجعها زميل، ووضعت الملصق الصحيح، وغلّفتها بعيداً عن الضوء. وهي الآن جاهزة للصرف."
  },

  /* ---------- Fehler (Brief §10). st = angezeigte Station 1-10 ---------- */
  fehler: {
    rezeptfeld:   { st:1, art:"voll", grund:"rezept.erkl" },
    arztVorschlag:{ st:3, art:"voll", grund:"arzt.erkl" },
    rechnen:      { st:4, art:"voll", grund:"rechnen.erkl" },
    schutzFehlt:  { st:5, art:"voll", grund:"hygiene.erkl" },
    tuch:         { st:5, art:"voll", grund:"hygiene.erkl" },
    spruehen:     { st:5, art:"voll", grund:"hygieneFrage.erkl" },
    mindestlast:  { st:6, art:"voll", grund:"wiegen.erkl" },
    tara:         { st:6, art:"voll", grund:{ /* wie rez_03.js */
      de:"Ohne Tara wiegt die Waage das Gefäß mit. Die Einwaage im Protokoll stimmt dann nicht.",
      en:"Without taring, the balance weighs the container too. The weight in the record is then wrong.",
      ar:"إذا لم أصفّر الميزان (Tara)، يزن الوعاء مع المادة، فيكون الوزن (Einwaage) المكتوب في المحضر خاطئاً." } },
    instabil:     { st:6, art:"voll", grund:{ /* wie rez_03.js */
      de:"Bei offener Tür kommt die Anzeige nicht zur Ruhe. Übernommen wird nur ein stabiler Wert.",
      en:"With the door open the reading never settles. Only a stable value is accepted.",
      ar:"والباب مفتوح لا تثبت القراءة على الشاشة. ولا يُعتمد إلا الرقم الثابت." } },
    rueckgabe:    { st:6, art:"voll", grund:{ /* wie rez_03.js */
      de:"Was einmal entnommen ist, geht nicht zurück ins Vorratsgefäß. Sonst wird der Vorrat verunreinigt.",
      en:"Anything taken out never goes back into the stock container; it would contaminate the stock.",
      ar:"ما أُخرج من العلبة لا يُعاد إليها، وإلا تلوثت المادة كلها." } },
    toleranz:     { st:6, art:"voll", grund:{ /* wie rez_03.js */
      de:"Die Einwaage weicht um mehr als 5 % vom Sollwert ab.",
      en:"The weighed amount differs from the target by more than 5%.",
      ar:"الكمية التي وزنتها (Einwaage) تختلف عن الكمية المطلوبة بأكثر من 5 %." } },
    offen:        { st:6, art:"leicht", grund:{ /* wie rez_03.js */
      de:"Das Standgefäß wird nach der Entnahme gleich wieder verschlossen.",
      en:"The stock container is closed again right after use.",
      ar:"أغلق علبة المادة فور أن آخذ منها." } },
    ungeloest:    { st:6, art:"voll", grund:{
      de:"Ungelöstes Natriumchlorid bleibt im Filter. Die Lösung enthält dann weniger Salz als vorgeschrieben.",
      en:"Undissolved sodium chloride stays in the filter. The solution then contains less salt than required.",
      ar:"كلوريد الصوديوم غير الذائب يبقى في الفلتر، فيصير في المحلول ملح أقل من المطلوب." } },
    druck:        { st:7, art:"voll", grund:{
      de:"Zu schnelles Drücken baut zu viel Druck auf. Die Filtermembran kann reißen, und Keime gelangen in die Flasche.",
      en:"Pressing too fast builds up too much pressure. The filter membrane can tear, and germs get into the bottle.",
      ar:"الدفع السريع يرفع الضغط كثيراً، فقد يتمزّق غشاء الفلتر وتصل الجراثيم إلى القارورة." } },
    pruefung:     { st:8, art:"voll", grund:"pruefen.erkl" },
    anbruchFehlt: { st:9, art:"voll", grund:"etikett.erkl" },
    lichtFehlt:   { st:9, art:"voll", grund:"etikett.erkl" },
    laufzeit:     { st:9, art:"leicht", grund:"etikett.erkl" },
    kuehl:        { st:9, art:"leicht", grund:"etikett.erkl" },
    schachtel:    { st:9, art:"leicht", grund:"etikett.erkl" },
    etikettFalle: { st:9, art:"voll", grund:"etikett.erkl" },
    etikettFehlt: { st:9, art:"leicht", grund:{ /* wie rez_03.js */
      de:"Auf dem Etikett fehlt eine Pflichtangabe.",
      en:"A required item is missing from the label.",
      ar:"معلومة إلزامية ناقصة على الملصق." } },
    vierAugen:    { st:10, art:"voll", grund:"vierAugen.erkl" },
    abgabe:       { st:10, art:"voll", grund:"gespraech.erkl" }
  },

  /* ---------- Punkte: zehn Stationen zu je 20 (Brief §2) ---------- */
  punkte: { rezept:20, plausi:20, arzt:20, rechnen:20, hygiene:20, loesen:20, filtrieren:20, pruefen:20, etikett:20, freigabe:20 }
};
