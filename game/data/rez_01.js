/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["rez_01"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* =====================================================================
   REZEPTUR · Fall 01 · Erythromycin-Creme 1 % · 30 g
   Quelle: REZ_01_TECHNIK_KOMPLETT.md, Anhang (A), von Ammar am
   14.11.2026 abgenommen. Alle Spielertexte woertlich aus dem Anhang.
   Ausnahme, als TECHNIK markiert: Begruendungen fuer Fehler, zu denen
   der Anhang keinen Satz hat. Sie gehen zur Pruefung an die Rezeptur.
   Alle Personen erfunden. Sprachfolge in jedem Text: de · en · ar.
===================================================================== */
window.REZ_FAELLE = window.REZ_FAELLE || {};
window.REZ_FAELLE["01"] = {
  id:"01", level:"R1",

  /* ---------- Szenen und Etikettlagen (Prozent der Bildflaeche) ---------- */
  szenen: {
    intro:"assets/rezeptur/PCG_REZ01_SCENE_INTRO_v002.webp",
    freigabe:"assets/rezeptur/PCG_REZ01_SCENE_FREIGABE_v002.webp",
    kuehl:"assets/rezeptur/PCG_REZ01_SCENE_KUEHLSCHRANK_v001.webp"
  },
  etiketten: {
    intro: [
      { x0:6.94,  x1:28.47, y0:25.00, y1:33.59, text:"Erythromycin" },
      { x0:39.24, x1:52.08, y0:22.46, y1:34.77, text:"MCT" },
      { x0:65.97, x1:90.97, y0:29.69, y1:35.16, text:"Basiscreme DAC" }
      /* Abgabegefaess offen: x 67.71-97.22, y 64.45-76.17, ohne Text */
    ],
    freigabe: { x0:12.7, x1:25.5, y0:64.3, y1:68.9, sag:0.34 },
    kuehl:    { x0:31.6, x1:68.6, y0:45.3, y1:56.2, sag:0.24 }
  },

  /* ---------- 0 · Einstieg ---------- */
  intro: {
    de:"Ein Rezepturauftrag liegt auf dem Tisch. Jonas, 16, holt die Creme morgen Nachmittag ab.",
    en:"A compounding order is on the bench. Jonas, 16, will pick up the cream tomorrow afternoon.",
    ar:"وصلتني وصفة تحضير (Rezeptur). Jonas، وعمره 16 سنة، سيأتي غداً بعد الظهر ليستلم الكريم."
  },

  /* ---------- 1 · Rezept (M16) ---------- */
  rezept: {
    r: { kasse:"Nordwaldt Kasse", name:"Becker, Jonas", geb:"14.03.2010",
         adresse:"Lindenweg 8, 50667 Köln", datum:"@gestern",
         verordnung:"Erythromycin 1 % in Basiscreme DAC ad 30,0 g",
         dosis:"2 x tägl. dünn auf die betroffenen Hautstellen auftragen",
         stempel:"Dr. med. Stefan Krüger, Facharzt für Dermatologie" },
    /* kasse steht im Kopf von M16 und ist dort kein Feld (M16.build) */
    offen:["verordnung","dosis","geb","adresse"],
    richtig:["verordnung","dosis"],
    aufgabe:{
      de:"Was genau soll ich herstellen? Markiere die Felder, die ich für die Herstellung brauche.",
      en:"What exactly do I have to make? Mark the fields I need for compounding.",
      ar:"ماذا يجب أن أحضّر بالضبط؟ اضغط على كل حقل في الوصفة أحتاجه للتحضير."
    },
    erkl:{
      de:"Wirkstoff, Konzentration, Grundlage und Menge stehen in der Verordnung. Die Dosierung gehört aufs Etikett.",
      en:"Active ingredient, strength, base and quantity are in the prescription line. The dosage goes on the label.",
      ar:"المادة الفعالة، والتركيز، والقاعدة (Grundlage)، والكمية، كلها مكتوبة في سطر الدواء. أما طريقة الاستعمال فتُكتب على الملصق."
    }
  },

  /* ---------- 2 · Plausibilitaet ---------- */
  plausi: {
    cave:{
      de:"CAVE Erythromycin: In wasserhaltigen Zubereitungen reagiert Erythromycin basisch (pH ca. 10) und zersetzt sich. Stabilitätsoptimum pH 8–8,5. Hydrolyse- und lichtempfindlich.",
      en:"Caution, erythromycin: in aqueous preparations erythromycin has an alkaline reaction (pH about 10) and degrades. Optimum stability at pH 8–8.5. Sensitive to hydrolysis and light.",
      ar:"انتبه (CAVE) مع Erythromycin: في التحضيرات التي فيها ماء يجعل الوسط قاعدياً (pH قرابة 10)، فيتحلل ويفقد فعاليته. يكون أكثر ثباتاً عند pH بين 8 و8,5. ويتأثر بالماء وبالضوء."
    },
    frage:{ de:"Wie gehe ich mit dieser Rezeptur um?", en:"How do I handle this prescription?", ar:"كيف أتصرف مع هذه الوصفة؟" },
    optionen: [
      { id:"a", pfad:"falsch",
        text:{ de:"Ich stelle die Creme genau nach Verordnung her.", en:"I make the cream exactly as prescribed.", ar:"أحضّر الكريم تماماً كما كتبه الطبيب." } },
      { id:"b",
        text:{ de:"Ich lehne die Herstellung dieser Creme ab.", en:"I refuse to make this cream at all.", ar:"أعتذر عن تحضير هذا الكريم من الأساس." },
        erkl:{ de:"Die Rezeptur ist mit einer einfachen Maßnahme stabil herstellbar. Ablehnen ist hier unverhältnismäßig.",
               en:"A simple measure makes this preparation stable. Refusing would be disproportionate here.",
               ar:"يمكن تحضير (Rezeptur) هذه الوصفة بشكل ثابت بإجراء بسيط، فرفضها هنا مبالغة لا داعي لها." } },
      { id:"c",
        text:{ de:"Ich bitte den Arzt um einen anderen Wirkstoff dafür.", en:"I ask the doctor for a different active drug.", ar:"أطلب من الطبيب مادة فعالة أخرى بدلاً منها." },
        erkl:{ de:"Der Wirkstoff ist richtig. Das Problem liegt im pH-Wert, und den kann ich selbst korrigieren.",
               en:"The active ingredient is fine. The problem is the pH, and I can correct that myself.",
               ar:"المادة الفعالة صحيحة. المشكلة في درجة الحموضة (pH)، وأستطيع أن أصححها بنفسي." } },
      { id:"d", richtig:true,
        text:{ de:"Ich säuere an und reibe Erythromycin mit MCT an.", en:"I acidify and levigate erythromycin in MCT.", ar:"أحمّض الكريم وأفرك Erythromycin مع MCT." },
        erkl:{ de:"Ansäuern der Basiscreme mit Citronensäure-Lösung 0,5 % und Anreiben von Erythromycin mit mittelkettigen Triglyceriden, wie im DAC/NRF-Rezepturhinweis beschrieben. Grundlage und Wirkstoff bleiben gleich, nur Hilfsstoffe kommen hinzu. Dafür ist keine Rücksprache mit dem Arzt nötig.",
               en:"Acidifying the base cream with 0.5% citric acid solution and levigating erythromycin with medium-chain triglycerides, as described in the DAC/NRF compounding note. Base and active ingredient stay the same; only excipients are added. No call to the doctor is needed for that.",
               ar:"أضيف إلى الكريم الأساسي محلول حمض الستريك 0,5 % ليصبح أكثر حموضة، وأفرك الـErythromycin أولاً مع الزيت المتوسط السلسلة (Triglyceride)، كما يوصي دليل DAC/NRF. القاعدة والمادة الفعالة لا تتغيران، وكل ما أضيفه مواد مساعدة فقط. ولهذا لا أحتاج أن أتصل بالطبيب (Rücksprache)." } }
    ]
  },

  /* ---------- Bestandteile und Rechnung ----------
     korrFalsch: Weg ohne Ansaeuerung (Option a), Creme ad 30 g.
     tol: erlaubte Abweichung beim Rechnen (letzte Dezimale). */
  bestandteile: [
    { id:"ery",   name:"Erythromycin",               soll:0.30, faktor:1.050, korr:0.315, nk:3, tol:0.001,
      art:"pulver", falle:0.30 },
    { id:"mct",   name:"Mittelkettige Triglyceride", soll:0.30, korr:0.30,  nk:2, tol:0.01, art:"tropfen",
      etikett:"MCT" },
    { id:"cit",   name:"Citronensäure-Lösung 0,5 %", soll:2.40, korr:2.40,  nk:2, tol:0.01, art:"tropfen",
      nurMitSaeure:true, etikett:"Citronensäure-Lösung 0,5 %" },
    { id:"creme", name:"Basiscreme DAC",             soll:null, ad:30.00, korr:26.99, korrFalsch:29.385, nk:2, tol:0.01,
      art:"creme", etikett:"Basiscreme DAC" }
  ],
  rechnen: {
    aufgabe:{
      de:"Berechne die Einwaagen für 30 g. Der Korrekturfaktor für Erythromycin steht im Prüfzertifikat: 1,050.",
      en:"Calculate the quantities to weigh for 30 g. The correction factor for erythromycin is on the certificate of analysis: 1.050.",
      ar:"احسب الكميات التي ستزنها (Einwaage) لتحضير 30 g. معامل التصحيح لـErythromycin مكتوب في شهادة التحليل: 1,050."
    },
    hilfe:"MCT: 1 g pro 100 g Creme · Citronensäure-Lösung 0,5 %: 8 g pro 100 g Creme",
    erkl:{
      de:"Erythromycin: 0,30 g × 1,050 = 0,315 g. MCT: 1 % von 30 g = 0,30 g. Citronensäure-Lösung: 8 % von 30 g = 2,40 g. Basiscreme: 30,00 − 0,315 − 0,30 − 2,40 = 26,99 g (ad-Einwaage).",
      en:"Erythromycin: 0.30 g × 1.050 = 0.315 g. MCT: 1% of 30 g = 0.30 g. Citric acid solution: 8% of 30 g = 2.40 g. Base cream: 30.00 − 0.315 − 0.30 − 2.40 = 26.99 g (to make up to 30 g).",
      ar:"\u2066Erythromycin: 0,30 g × 1,050 = 0,315 g\u2069\nMCT: 1 % من 30 g = 0,30 g\nمحلول حمض الستريك: 8 % من 30 g = 2,40 g\nالكريم الأساسي: \u206630,00 − 0,315 − 0,30 − 2,40 = 26,99 g\u2069، وهو الكمية التي تكمل الوزن (Einwaage) حتى 30 g."
    }
  },

  /* ---------- 4 · Wiegen ---------- */
  wiegen: {
    aufgabe:{ de:"Wiege alle Bestandteile ein.", en:"Weigh out all ingredients.", ar:"زِن كل المكونات." },
    erkl:{
      de:"Kleine Mengen gehören auf die Analysenwaage. Unter der Mindestlast ist eine Waage nicht genau genug.",
      en:"Small amounts go on the analytical balance. Below its minimum load, a balance is not accurate enough.",
      ar:"الكميات الصغيرة تُوزن على الميزان التحليلي (Analysenwaage). فإذا كانت الكمية أقل من الحد الأدنى للميزان، لا يكون الوزن دقيقاً."
    },
    tropfen:0.02, tropfenStreu:0.003,   /* g je Tropfen, kleine Streuung */
    toleranz:0.05                         /* TECHNIK: Abweichung Ist/Soll, ab der ein Fehler gilt */
  },

  /* ---------- 5 · Herstellung ---------- */
  herstellen: {
    anleitung:{
      de:"Erst anreiben, dann die Creme portionsweise einarbeiten, zum Schluss die Citronensäure-Lösung.",
      en:"Levigate first, then work in the cream in portions, and add the citric acid solution last.",
      ar:"أفرك المادة الفعالة أولاً، ثم أضيف الكريم قليلاً قليلاً وأخلط، وفي النهاية أضيف محلول حمض الستريك."
    },
    einmal:0.8    /* Anteil der Creme in einer Portion, ab dem "alles auf einmal" gilt */
  },

  /* ---------- 6 · Pruefung und Abfuellen ---------- */
  pruefen: {
    frage:{ de:"Ist die Creme homogen und frei von Agglomeraten?", en:"Is the cream homogeneous and free of agglomerates?", ar:"هل الكريم متجانس، وليس فيه أي كتل صغيرة؟" },
    homogen:{ de:"homogen, freigeben zur Abfüllung", en:"homogeneous, release for filling", ar:"متجانس، أوافق على تعبئته" },
    nach:{ de:"Agglomerate, nachbearbeiten", en:"agglomerates, process further", ar:"فيه كتل، أعيد العمل عليه" },
    fuellen:{ de:"Fülle die Creme in die Spenderdose und verschließe sie.", en:"Fill the cream into the dispensing jar and close it.", ar:"عبّئ الكريم في علبة الضخ (Spenderdose) وأغلقها." },
    kruke:{ de:"Für wasserhaltige Cremes ist die Spenderdose hygienischer als eine offene Kruke.",
            en:"For aqueous creams, a dispensing jar is more hygienic than an open jar.",
            ar:"علبة الضخ أنظف من العلبة المفتوحة (Kruke) للكريمات التي فيها ماء." },
    ladungen:3
  },

  /* ---------- 7 · Protokoll, Etikett, Freigabe ---------- */
  protokoll: { charge:"R-@datum-01" },
  apotheke:"Apotheke am Lindenplatz · Marktstraße 4 · 50667 Köln",
  etikett: {
    /* Reihenfolge der Bausteine auf dem Etikett. falle: Fehler, wenn gesetzt. */
    bausteine: [
      { id:"name",   text:"Für Jonas Becker" },
      { id:"zus",    text:"Erythromycin 0,30 g · Mittelkettige Triglyceride · Citronensäure-Lösung 0,5 % · Basiscreme DAC",
        textFalsch:"Erythromycin 0,30 g · Mittelkettige Triglyceride · Basiscreme DAC" },
      { id:"inhalt", text:"Inhalt: 30 g" },
      { id:"dos",    text:"Zur Anwendung auf der Haut · 2 x täglich dünn auftragen" },
      { id:"herg",   text:"Hergestellt am: @heute" },
      { id:"verw2",  text:"Verwendbar bis: @plus2" },
      { id:"verw6",  text:"Verwendbar bis: @plus6", falle:true, auto:true,
        warum:{ de:"6 Monate sind nur der Vorschlag des Prüfprogramms. Erythromycin-Creme ist 2 Monate im Kühlschrank haltbar.", en:"6 months is only the checking software’s suggestion. Erythromycin cream keeps for 2 months in the refrigerator.", ar:"ستة أشهر مجرد اقتراح من البرنامج. كريم Erythromycin صالح شهرين في الثلاجة." } },
      { id:"kuehl",  text:"Im Kühlschrank lagern (2–8 °C)" },
      { id:"raum",   text:"Bei Raumtemperatur lagern", falle:true,
        warum:{ de:"Erythromycin-Creme gehört in den Kühlschrank, nicht bei Raumtemperatur.", en:"Erythromycin cream belongs in the refrigerator, not at room temperature.", ar:"كريم Erythromycin يُحفظ في الثلاجة، لا في حرارة الغرفة." } },
      { id:"licht",  text:"Vor Licht geschützt aufbewahren" },
      { id:"apo",    text:"@apotheke" }
    ],
    erkl:{
      de:"Der automatische Vorschlag von 6 Monaten gilt nicht für diese Zubereitung. Für Erythromycin-Creme gelten 2 Monate im Kühlschrank.",
      en:"The automatic suggestion of 6 months does not apply to this preparation. Erythromycin cream has a shelf life of 2 months in the refrigerator.",
      ar:"البرنامج يقترح تلقائياً مدة صلاحية 6 أشهر، لكن هذا لا يصح لهذا التحضير. كريم Erythromycin صالح شهرين فقط، ويُحفظ في الثلاجة."
    }
  },
  falscherWeg:{
    de:"Ohne Ansäuerung zersetzt sich Erythromycin in der Creme. Die Creme sieht einwandfrei aus, verliert aber ihre Wirkung, lange bevor sie aufgebraucht ist. Sorgfältig hergestellt, aber nicht abgabefähig.",
    en:"Without acidification, erythromycin degrades in the cream. The cream looks perfect but loses its effect long before it is used up. Carefully made, but not fit for dispensing.",
    ar:"دون إضافة الحمض يتحلل الـErythromycin داخل الكريم. يبدو الكريم سليماً تماماً، لكنه يفقد مفعوله قبل أن ينتهي المريض من استعماله بوقت طويل. حضّرته بإتقان، لكنه لا يصلح للصرف."
  },

  /* ---------- Fehler: Station, Gewicht, Begruendung ----------
     grund verweist auf einen Text oben (Pfad) oder steht hier selbst.
     TECHNIK = Satz von Technik, nicht aus dem Anhang. */
  fehler: {
    rechnen:     { st:3, art:"voll", grund:"rechnen.erkl" },
    faktor:      { st:3, art:"voll", grund:"rechnen.erkl" },
    mindestlast: { st:4, art:"voll", grund:"wiegen.erkl" },
    tara:        { st:4, art:"voll", grund:{ /* TECHNIK */
      de:"Ohne Tara wiegt die Waage das Gefäß mit. Die Einwaage im Protokoll stimmt dann nicht.",
      en:"Without taring, the balance weighs the container too. The weight in the record is then wrong.",
      ar:"إذا لم أصفّر الميزان (Tara)، يزن الوعاء مع المادة، فيكون الوزن (Einwaage) المكتوب في المحضر خاطئاً." } },
    instabil:    { st:4, art:"voll", grund:{ /* TECHNIK */
      de:"Bei offener Tür kommt die Anzeige nicht zur Ruhe. Übernommen wird nur ein stabiler Wert.",
      en:"With the door open the reading never settles. Only a stable value is accepted.",
      ar:"والباب مفتوح لا تثبت القراءة على الشاشة. ولا يُعتمد إلا الرقم الثابت." } },
    rueckgabe:   { st:4, art:"voll", grund:{ /* TECHNIK */
      de:"Was einmal entnommen ist, geht nicht zurück ins Vorratsgefäß. Sonst wird der Vorrat verunreinigt.",
      en:"Anything taken out never goes back into the stock container; it would contaminate the stock.",
      ar:"ما أُخرج من العلبة لا يُعاد إليها، وإلا تلوثت المادة كلها." } },
    offen:       { st:4, art:"leicht", grund:{ /* TECHNIK, nach der Regel im Anhang: feuchtigkeitsempfindlich */
      de:"Erythromycin ist feuchtigkeitsempfindlich. Das Standgefäß wird nach der Entnahme gleich wieder verschlossen.",
      en:"Erythromycin is sensitive to moisture. The stock container is closed again right after use.",
      ar:"الـErythromycin يتأثر بالرطوبة، لذلك أغلق علبته فور أن آخذ منها." } },
    toleranz:    { st:4, art:"voll", grund:{ /* TECHNIK */
      de:"Die Einwaage weicht um mehr als 5 % vom Sollwert ab.",
      en:"The weighed amount differs from the target by more than 5%.",
      ar:"الكمية التي وزنتها (Einwaage) تختلف عن الكمية المطلوبة بأكثر من 5 %." } },
    anreiben:    { st:5, art:"voll", grund:"herstellen.anleitung" },
    einmal:      { st:5, art:"voll", grund:"herstellen.anleitung" },
    saeure:      { st:5, art:"voll", grund:"herstellen.anleitung" },
    homogen:     { st:6, art:"voll", grund:{ /* TECHNIK */
      de:"Die Creme zeigt Agglomerate. Sie wird nachbearbeitet, nicht abgefüllt.",
      en:"The cream shows agglomerates. It is processed further, not filled.",
      ar:"في الكريم كتل صغيرة. يجب أن أعيد خلطه، ولا أعبئه بهذه الحالة." } },
    unnoetig:    { st:6, art:"leicht", grund:{ /* TECHNIK */
      de:"Die Creme war bereits homogen.",
      en:"The cream was already homogeneous.",
      ar:"الكريم كان متجانساً من قبل." } },
    kruke:       { st:6, art:"leicht", grund:"pruefen.kruke" },
    etikettFalle:{ st:7, art:"voll", grund:"etikett.erkl" },
    etikettFehlt:{ st:7, art:"leicht", grund:{ /* TECHNIK */
      de:"Auf dem Etikett fehlt eine Pflichtangabe.",
      en:"A required item is missing from the label.",
      ar:"معلومة إلزامية ناقصة على الملصق." } }
  },

  /* ---------- Punkte (Brief §4) ---------- */
  punkte: { rezept:25, plausi:25, rechnen:25, wiegen:25, herstellen:25, pruefen:25, etikett:25, freigabe:25 }
};
