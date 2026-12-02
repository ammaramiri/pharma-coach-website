/* =====================================================================
   REZEPTUR · Fall 02 · Clotrimazol 1 % + Triamcinolonacetonid 0,1 %
   in Emulgierender Salbe · 50 g · Elektrisches Ruehrsystem
   Quelle: REZ_02_TECHNIK_KOMPLETT.md (Rezeptur, 29.11.2026), Anhang A
   = REZ_02_Text_v1.md, von Ammar am 25.11.2026 abgenommen. Alle
   Spielertexte woertlich aus dem Anhang. TECHNIK = Satz von Technik,
   nicht aus dem Anhang. Alle Personen erfunden.
   geraet:"ruehrsystem" schaltet in js/rez_engine.js die Stationen 4 bis 6
   auf das Ruehrsystem um; REZ_01 bleibt bei Fantaschale und Pistill.
===================================================================== */
window.REZ_FAELLE = window.REZ_FAELLE || {};
window.REZ_FAELLE["02"] = {
  id:"02", level:"R2", geraet:"ruehrsystem",

  /* ---------- Szenen und Etikettlagen (Prozent der Bildflaeche, Brief §6) ---------- */
  szenen: {
    intro:"assets/rezeptur/PCG_REZ02_SCENE_INTRO_v001.webp",
    freigabe:"assets/rezeptur/PCG_REZ02_SCENE_FREIGABE_v001.webp"
  },
  etiketten: {
    intro: [
      { x0:9.5,  x1:26.2, y0:25.7, y1:34.8, text:"Clotrimazol" },
      { x0:33.6, x1:50.2, y0:25.7, y1:34.8, text:"Triamcinolonacetonid" },
      { x0:64.2, x1:86.2, y0:31.7, y1:37.2, text:"Emulgierende Salbe" }
      /* Waegeschiffchen: x 14-45, y 44.6-55.0 und y 58.0-69.0 · Ruehrkruke: x 59-82, y 42.3-68.2 · Kartenblatt: x 29-66, y 72.0-86.2, ohne Text */
    ],
    freigabe: { x0:12.3, x1:25.2, y0:63.0, y1:67.6, sag:0.34 }
  },
  /* Station 6 heisst hier nur Pruefen: die Ruehrkruke ist das Abgabegefaess. */
  stationen: { 6:{ de:"Prüfen", en:"Check", ar:"الفحص" } },

  /* ---------- 0 · Einstieg ---------- */
  intro: {
    de:"Ein Rezepturauftrag liegt auf dem Tisch. Herr Hoffmann holt die Salbe morgen Vormittag ab.",
    en:"A compounding order is on the bench. Mr Hoffmann will pick up the ointment tomorrow morning.",
    ar:"وصلتني وصفة تحضير. السيد Hoffmann سيأتي غداً قبل الظهر ليستلم المرهم."
  },

  /* ---------- 1 · Rezept (M16) ---------- */
  rezept: {
    r: { kasse:"Spektrion", name:"Hoffmann, Markus", geb:"09.06.1971",
         adresse:"Kirchstraße 15, 33428 Harsewinkel", datum:"@gestern",
         verordnung:"Clotrimazol 1 %, Triamcinolonacetonid 0,1 % in Unguentum emulsificans ad 50,0 g",
         dosis:"2 x tägl. dünn auf die betroffenen Hautstellen auftragen",
         stempel:"Dr. med. Thomas Albers, Facharzt für Dermatologie" },
    offen:["verordnung","dosis","geb","adresse"],
    richtig:["verordnung","dosis"],
    aufgabe:{
      de:"Was genau soll ich herstellen? Markiere die Felder, die ich für die Herstellung brauche.",
      en:"What exactly do I have to make? Mark the fields I need for compounding.",
      ar:"ماذا يجب أن أحضّر بالضبط؟ اضغط على كل حقل في الوصفة أحتاجه للتحضير."
    },
    erkl:{
      de:"Zwei Wirkstoffe mit Konzentration, Grundlage und Menge stehen in der Verordnung. Die Dosierung gehört aufs Etikett.",
      en:"Two active ingredients with their strengths, the base and the quantity are in the prescription line. The dosage goes on the label.",
      ar:"المادتان الفعالتان مع تركيز كل منهما، والقاعدة (Grundlage)، والكمية، كلها مكتوبة في سطر الدواء. أما طريقة الاستعمال فتُكتب على الملصق."
    }
  },

  /* ---------- 2 · Plausibilitaet (Weiche) ----------
     pfad: "ende" = Fall endet nach der Weiche (Option b)
           "arzt" = Antwort des Arztes, Erklaerung, dann normale Herstellung (Option c)
           "falsch" = Herstellung erlaubt, Folge erst bei der Freigabe (Option d) */
  plausi: {
    cave:{
      de:"Unguentum emulsificans (Emulgierende Salbe DAB) ist eine wasserfreie Grundlage. Clotrimazol: Antimykotikum, üblich 1 %. Triamcinolonacetonid: mittelstarkes Glucocorticoid (Klasse II), üblich 0,025–0,1 %. Beide in Wasser praktisch unlöslich, werden suspendiert.",
      en:"Unguentum emulsificans (emulsifying ointment DAB) is an anhydrous base. Clotrimazole: antifungal, usually 1%. Triamcinolone acetonide: moderately potent corticosteroid (class II), usually 0.025–0.1%. Both are practically insoluble in water and are incorporated as a suspension.",
      ar:"الـUnguentum emulsificans (Emulgierende Salbe DAB) قاعدة لا ماء فيها. الـClotrimazol مضاد للفطريات، وتركيزه المعتاد 1 %. والـTriamcinolonacetonid كورتيزون متوسط القوة (الفئة II)، وتركيزه المعتاد بين 0,025 و0,1 %. المادتان لا تذوبان في الماء تقريباً، لذلك تبقيان حبيبات موزعة داخل المرهم."
    },
    frage:{ de:"Wie gehe ich mit dieser Rezeptur um?", en:"How do I handle this prescription?", ar:"كيف أتصرف مع هذه الوصفة؟" },
    optionen: [
      { id:"a", richtig:true,
        text:{ de:"Ich stelle die Salbe genau nach Verordnung her.", en:"I make the ointment exactly as prescribed.", ar:"أحضّر المرهم تماماً كما كتبه الطبيب." },
        erkl:{ de:"Konzentrationen üblich, Grundlage geeignet, kein Fertigarzneimittel mit genau dieser Zusammensetzung. In einer wasserfreien Salbe gibt es keinen pH-Wert, also auch keinen pH-Konflikt.",
               en:"Usual strengths, a suitable base, and no finished product with exactly this composition. An anhydrous ointment has no pH, so there is no pH conflict either.",
               ar:"التركيزان ضمن المعتاد، والقاعدة مناسبة، ولا يوجد دواء جاهز بهذه التركيبة نفسها. والمرهم الذي لا ماء فيه ليس له pH أصلاً، فلا توجد مشكلة حموضة." } },
      { id:"b", pfad:"ende",
        text:{ de:"Ich gebe stattdessen die Lotricomb Salbe ab.", en:"I dispense Lotricomb ointment in its place.", ar:"أصرف للمريض مرهم Lotricomb بدلاً منه." },
        erkl:{ de:"Fast dasselbe ist nicht dasselbe. Lotricomb enthält Clotrimazol, aber Betamethasondipropionat statt Triamcinolonacetonid. Ein anderes, stärkeres Corticoid ist ein anderes Arzneimittel. Diesen Tausch entscheidet der Arzt, nicht ich.",
               en:"Almost the same is not the same. Lotricomb contains clotrimazole, but betamethasone dipropionate instead of triamcinolone acetonide. A different, stronger corticosteroid is a different medicine. That switch is the doctor's decision, not mine.",
               ar:"«تقريباً الدواء نفسه» ليس الدواء نفسه. في Lotricomb مادة Clotrimazol، لكن فيه Betamethasondipropionat بدل Triamcinolonacetonid. والكورتيزون المختلف والأقوى يعني دواءً مختلفاً. وهذا التبديل يقرره الطبيب، لا أنا." } },
      { id:"c", pfad:"arzt",
        text:{ de:"Ich kläre den pH-Wert telefonisch mit dem Arzt ab.", en:"I phone the doctor about the pH question.", ar:"أتصل بالطبيب لأستوضح منه مسألة الحموضة." },
        antwort:{ de:"„Bitte stellen Sie es so her, wie es verordnet ist.“", en:"\"Please make it as prescribed.\"", ar:"«من فضلك حضّرها كما كتبتُها.»" },
        erkl:{ de:"Die beiden Wirkstoffe haben unterschiedliche pH-Optima. Doch in einer wasserfreien Salbe spielt der pH-Wert keine Rolle. Der Anruf hat nur Zeit gekostet. Was bei Erythromycin in einer Creme richtig war, gilt hier nicht.",
               en:"The two active ingredients have different pH optima. But in an anhydrous ointment the pH plays no role. The call only cost time. What was right for erythromycin in a cream does not apply here.",
               ar:"لكل مادة من المادتين درجة حموضة (pH) مثلى مختلفة. لكن في المرهم الذي لا ماء فيه لا أهمية لدرجة الحموضة. الاتصال أضاع الوقت فقط. وما كان صحيحاً مع كريم Erythromycin لا يصح هنا." } },
      { id:"d", pfad:"falsch",
        text:{ de:"Ich arbeite Citronensäure-Lösung 0,5 % ein.", en:"I also work in 0.5% citric acid solution.", ar:"أضيف إليه محلول حمض الستريك 0,5 %." } }
    ]
  },

  /* ---------- 3 · Bestandteile und Rechnung ----------
     id "creme" fuer die Salbe: so nutzt sie die vorhandene Waage fuer
     Grundlagen. nurFalsch: nur auf Weg d. korrFalsch: Salbe auf Weg d. */
  bestandteile: [
    { id:"clo",   name:"Clotrimazol",          soll:0.50,  faktor:1.006, korr:0.503,  nk:3, tol:0.001,  art:"pulver", falle:0.50,
      etikett:"Clotrimazol" },
    { id:"tri",   name:"Triamcinolonacetonid", soll:0.050, faktor:1.021, korr:0.0511, nk:4, tol:0.0001, art:"pulver", falle:0.0500,
      etikett:"Triamcinolonacetonid" },
    { id:"creme", name:"Emulgierende Salbe",   soll:null, ad:50.00, korr:49.45, korrFalsch:45.45, nk:2, tol:0.01, art:"creme",
      etikett:"Emulgierende Salbe" },
    { id:"cit",   name:"Citronensäure-Lösung 0,5 %", soll:4.00, korr:4.00, nk:2, tol:0.01, art:"tropfen", nurFalsch:true,
      etikett:"Citronensäure-Lösung 0,5 %" }
  ],
  rechnen: {
    aufgabe:{
      de:"Berechne die Einwaagen für 50 g. Die Korrekturfaktoren stehen in den Prüfzertifikaten: Clotrimazol 1,006, Triamcinolonacetonid 1,021.",
      en:"Calculate the quantities to weigh for 50 g. The correction factors are on the certificates of analysis: clotrimazole 1.006, triamcinolone acetonide 1.021.",
      ar:"احسب الكميات التي ستزنها لتحضير 50 g. معاملات التصحيح مكتوبة في شهادات التحليل: Clotrimazol 1,006، وTriamcinolonacetonid 1,021."
    },
    erkl:{
      de:"Clotrimazol: 0,50 g × 1,006 = 0,503 g. Triamcinolonacetonid: 0,050 g × 1,021 = 0,0511 g. Salbe: 50,00 − 0,503 − 0,0511 = 49,45 g (ad-Einwaage).",
      en:"Clotrimazole: 0.50 g × 1.006 = 0.503 g. Triamcinolone acetonide: 0.050 g × 1.021 = 0.0511 g. Ointment: 50.00 − 0.503 − 0.0511 = 49.45 g (to make up to 50 g).",
      ar:"\u2066Clotrimazol: 0,50 g × 1,006 = 0,503 g\u2069\n\u2066Triamcinolonacetonid: 0,050 g × 1,021 = 0,0511 g\u2069\nالمرهم: \u206650,00 − 0,503 − 0,0511 = 49,45 g\u2069، وهو الكمية التي تكمل الوزن حتى 50 g."
    }
  },

  /* ---------- 4 · Wiegen ---------- */
  wiegen: {
    aufgabe:{ de:"Wiege die Wirkstoffe ab und die Salbe direkt in die Rührkruke.",
              en:"Weigh out the active ingredients, and weigh the ointment directly into the mixing jar.",
              ar:"زِن المادتين الفعالتين، ثم زِن المرهم مباشرة في علبة الخلط (Kruke)." },
    erkl:{
      de:"51 mg Triamcinolonacetonid gehören auf die Analysenwaage. Die Präzisionswaage wiegt erst ab 5 g genau genug und zeigt nur zwei Nachkommastellen.",
      en:"51 mg of triamcinolone acetonide belong on the analytical balance. The precision balance is only accurate enough from 5 g upwards and shows only two decimal places.",
      ar:"كمية Triamcinolonacetonid صغيرة جداً (51 mg)، لذلك تُوزن على الميزان التحليلي (Analysenwaage). فالميزان الدقيق (Präzisionswaage) لا يزن بدقة كافية إلا من 5 g فما فوق، ولا يعرض إلا رقمين بعد الفاصلة."
    },
    tropfen:0.02, tropfenStreu:0.003,
    toleranz:0.05,                 /* wie REZ_01 */
    portion1:[20,30]               /* TECHNIK: Grenze der ersten Salbenportion, Entscheidung der Oberflaeche (Brief §4) */
  },

  /* ---------- 5 · Herstellung im Ruehrsystem ---------- */
  geraetName:{ de:"Elektrisches Rührsystem", en:"electric mixing system", ar:"جهاز الخلط الكهربائي" },
  herstellen: {
    anleitung:{
      de:"Kruke passend zur Menge wählen. Sandwich: die Hälfte der Salbe, darauf die Wirkstoffe, darüber der Rest der Salbe. Deckel mit Rührwerkzeug aufsetzen, Kruke einspannen, Programm eingeben, rühren. Danach Werkzeug abstreifen und die Kruke entlüften.",
      en:"Choose a jar that fits the quantity. Sandwich method: half of the ointment, the active ingredients on top of it, then the rest of the ointment. Fit the lid with the mixing tool, clamp the jar, enter the programme, mix. Then scrape the ointment off the tool and vent the jar.",
      ar:"اختر علبة خلط حجمها مناسب للكمية. ثم ضع المكونات طبقات: نصف المرهم، وفوقه المادتان الفعالتان، ثم باقي المرهم فوقهما. ركّب الغطاء ومعه أداة الخلط، وثبّت العلبة في الجهاز، وأدخل البرنامج، وشغّل الخلط. بعد ذلك امسح أداة الخلط، وأخرج الهواء من العلبة."
    },
    kruken:[ { g:50, ml:70, richtig:true }, { g:100, ml:140 } ],
    programm:[ { z:30, d:2000 }, { z:180, d:1000 } ],
    /* TECHNIK: Startwerte absichtlich falsch, Grenzen und Schritte der Oberflaeche (Brief PROTO §4/5) */
    programmStart:{ z:60, d:1500 }, zeit:[10,600,10], dreh:[300,3000,100],
    display:{ ph1:"Phase 1", ph2:"Phase 2", zeit:"Zeit (min:s)", dreh:"Drehzahl (U/min)", start:"Start" },
    meldungen:{
      de:["Programm beendet","Werkzeugwelle lösen","Schlitten bewegen"],
      en:["Programme finished","Release tool shaft","Move slide"],
      ar:["انتهى البرنامج","حرّر عمود الأداة","حرّك الحامل"]
    }
  },
  /* TECHNIK: Eigengewicht der Ruehrkruken (nur fuer die Anzeige vor Tara) */
  behaelter:{ masse50:27.30, masse100:41.80 },

  /* ---------- 6 · Pruefung ---------- */
  pruefen: {
    frage:{ de:"Ich öffne den Boden. Ist die Salbe homogen, frei von Agglomeraten und Pulvernestern?",
            en:"I open the jar from the bottom. Is the ointment homogeneous and free of agglomerates and powder pockets?",
            ar:"أفتح العلبة من الأسفل. هل المرهم متجانس، وليس فيه كتل ولا تجمعات من المسحوق؟" },
    /* Antworten DE aus dem Anhang; EN und AR: TECHNIK */
    antworten:[
      { id:"homogen", de:"Homogen: Ich gebe die Salbe frei.", en:"Homogeneous: I release the ointment.", ar:"متجانس: أوافق على صرف المرهم." },
      { id:"ruehren", de:"Klumpen oder Nester: noch einmal rühren.", en:"Lumps or pockets: I mix it again.", ar:"فيه كتل أو تجمعات: أعيد الخلط." },
      { id:"luft",    de:"Luftblasen: Ich entlüfte und notiere es.", en:"Air bubbles: I vent it and note it.", ar:"فيه فقاعات هواء: أُخرجها وأوثّق ذلك." }
    ],
    bodenOffen:{ de:"Boden geöffnet", en:"Bottom opened", ar:"العلبة مفتوحة من الأسفل" }
  },

  /* ---------- 7 · Protokoll, Etikett, Freigabe ---------- */
  protokoll: { charge:"R-@datum-01", titel:"Clotrimazol 1 % + Triamcinolonacetonid 0,1 % in Emulgierender Salbe · 50 g" },
  apotheke:"Apotheke am Lindenplatz · Marktstraße 4 · 33428 Harsewinkel",
  etikett: {
    bausteine: [
      { id:"name",   text:"Für Markus Hoffmann" },
      { id:"zus",    text:"Clotrimazol 0,50 g · Triamcinolonacetonid 0,05 g · Emulgierende Salbe ad 50 g",
        textFalsch:"Clotrimazol 0,50 g · Triamcinolonacetonid 0,05 g · Citronensäure-Lösung 0,5 % · Emulgierende Salbe ad 50 g" },
      { id:"inhalt", text:"Inhalt: 50 g" },
      { id:"dos",    text:"2 x täglich dünn auftragen" },
      { id:"herg",   text:"Hergestellt am: @heute" },
      { id:"verw6",  text:"Verwendbar bis: @plus6m" },
      { id:"verw2",  text:"Verwendbar bis: @plus2m", falle:true,
        warum:{ de:"2 Monate galten für die wasserhaltige Erythromycin-Creme. Diese wasserfreie Salbe ist 6 Monate haltbar.", en:"2 months applied to the aqueous erythromycin cream. This anhydrous ointment keeps for 6 months.", ar:"الشهران كانا لكريم Erythromycin الذي فيه ماء. هذا المرهم الخالي من الماء صالح 6 أشهر." } },
      { id:"verw4w", text:"Verwendbar bis: @plus4w", falle:true,
        warum:{ de:"4 Wochen passen nicht zu dieser Zubereitung. Diese wasserfreie Salbe ist 6 Monate haltbar.", en:"4 weeks does not fit this preparation. This anhydrous ointment keeps for 6 months.", ar:"أربعة أسابيع لا تناسب هذا التحضير. هذا المرهم الخالي من الماء صالح 6 أشهر." } },
      { id:"raum",   text:"Nicht über 25 °C lagern" },
      { id:"kuehl",  text:"Im Kühlschrank lagern (2–8 °C)", falle:true, fehler:"kuehl",
        warum:{ de:"Eine wasserfreie Salbe muss nicht in den Kühlschrank. Nicht über 25 °C lagern reicht.", en:"An anhydrous ointment does not need the refrigerator. Storing below 25 °C is enough.", ar:"المرهم الخالي من الماء لا يحتاج إلى الثلاجة. يكفي أن يُحفظ تحت 25 درجة." } },
      { id:"apo",    text:"@apotheke" }
    ],
    erkl:{
      de:"Für diese wasserfreie Salbe gelten 6 Monate. Die 2 Monate im Kühlschrank galten für die wasserhaltige Erythromycin-Creme und werden nicht übertragen.",
      en:"This anhydrous ointment has a shelf life of 6 months. The 2 months in the refrigerator applied to the aqueous erythromycin cream and do not carry over.",
      ar:"هذا المرهم لا ماء فيه، فصلاحيته 6 أشهر. أما الشهران في الثلاجة فكانا لكريم Erythromycin الذي فيه ماء، ولا ينطبقان هنا."
    }
  },
  falscherWeg:{
    saeure:{
      de:"Wie bei der Erythromycin-Creme habe ich angesäuert. Ich habe Wasser und eine nicht verordnete Säure in eine wasserfreie Salbe gebracht. Die Zubereitung entspricht nicht mehr der Verordnung, und die Haltbarkeit einer wasserfreien Salbe gilt nicht mehr. Sorgfältig hergestellt, aber nicht abgabefähig.",
      en:"I acidified, as with the erythromycin cream. I added water and an acid that was not prescribed to an anhydrous ointment. The preparation no longer matches the prescription, and the shelf life of an anhydrous ointment no longer applies. Carefully made, but not fit for dispensing.",
      ar:"حمّضت المرهم كما فعلت في كريم Erythromycin. أضفت ماءً وحمضاً لم يكتبهما الطبيب إلى مرهم لا ماء فيه. فلم يعد التحضير مطابقاً للوصفة، ولم تعد صلاحية المرهم الخالي من الماء تنطبق عليه. حضّرته بإتقان، لكنه لا يصلح للصرف."
    },
    lotricomb:{
      de:"Herr Hoffmann hat ein anderes Arzneimittel bekommen, als der Arzt verordnet hat. Ohne Rücksprache ist dieser Austausch nicht zulässig.",
      en:"Mr Hoffmann received a different medicine from the one the doctor prescribed. Without consulting the doctor, this substitution is not allowed.",
      ar:"السيد Hoffmann أخذ دواءً غير الذي كتبه الطبيب. وهذا التبديل لا يجوز دون الاتصال بالطبيب."
    }
  },
  freigabeRichtig:{
    de:"Richtig hergestellt, geprüft, dokumentiert und etikettiert. Freigegeben.",
    en:"Correctly made, checked, documented and labelled. Released.",
    ar:"حضّرته بشكل صحيح، وفحصته، ووثّقته، ووضعت عليه الملصق. وهو الآن جاهز للصرف."
  },

  /* ---------- Fehler: Station, Gewicht, Begruendung (Brief §5) ---------- */
  fehler: {
    rechnen:     { st:3, art:"voll", grund:"rechnen.erkl" },
    faktor:      { st:3, art:"voll", grund:"rechnen.erkl" },
    mindestlast: { st:4, art:"voll", grund:"wiegen.erkl" },
    tara:        { st:4, art:"voll", grund:{ /* wie rez_01.js */
      de:"Ohne Tara wiegt die Waage das Gefäß mit. Die Einwaage im Protokoll stimmt dann nicht.",
      en:"Without taring, the balance weighs the container too. The weight in the record is then wrong.",
      ar:"إذا لم أصفّر الميزان (Tara)، يزن الوعاء مع المادة، فيكون الوزن المكتوب في المحضر خاطئاً." } },
    instabil:    { st:4, art:"voll", grund:{ /* wie rez_01.js */
      de:"Bei offener Tür kommt die Anzeige nicht zur Ruhe. Übernommen wird nur ein stabiler Wert.",
      en:"With the door open the reading never settles. Only a stable value is accepted.",
      ar:"والباب مفتوح لا تثبت القراءة على الشاشة. ولا يُعتمد إلا الرقم الثابت." } },
    rueckgabe:   { st:4, art:"voll", grund:{ /* wie rez_01.js */
      de:"Was einmal entnommen ist, geht nicht zurück ins Vorratsgefäß. Sonst wird der Vorrat verunreinigt.",
      en:"Anything taken out never goes back into the stock container; it would contaminate the stock.",
      ar:"ما أُخرج من العلبة لا يُعاد إليها، وإلا تلوثت المادة كلها." } },
    offen:       { st:4, art:"leicht", grund:{ /* TECHNIK, ohne Stoffnamen (Brief §5) */
      de:"Das Standgefäß wird nach der Entnahme gleich wieder verschlossen.",
      en:"The stock container is closed again right after use.",
      ar:"أغلق علبة المادة فور أن آخذ منها." } },
    toleranz:    { st:4, art:"voll", grund:{ /* wie rez_01.js */
      de:"Die Einwaage weicht um mehr als 5 % vom Sollwert ab.",
      en:"The weighed amount differs from the target by more than 5%.",
      ar:"الكمية التي وزنتها تختلف عن الكمية المطلوبة بأكثر من 5 %." } },
    kruke:       { st:5, art:"voll", grund:{
      de:"Zu viel Luftraum über 50 g Salbe. Die Kruke passt zur Menge, nicht umgekehrt.",
      en:"Too much air space above 50 g of ointment. The jar is chosen to fit the quantity, not the other way round.",
      ar:"العلبة كبيرة على 50 g من المرهم، والفراغ فوقه كبير. حجم العلبة يُختار حسب الكمية، لا العكس." } },
    sandwich:    { st:5, art:"voll", grund:{
      de:"Wirkstoffe, die direkt auf dem Krukenboden oder ganz oben liegen, werden schlecht erfasst. Sie gehören zwischen zwei Salbenschichten.",
      en:"Active ingredients placed directly on the bottom or on top are poorly mixed in. They belong between two layers of ointment.",
      ar:"إذا وُضعت المادة الفعالة على قاع العلبة مباشرة أو فوق المرهم، فلا تختلط جيداً. مكانها بين طبقتين من المرهم." } },
    schiffchen:  { st:5, art:"voll", grund:{
      de:"Am Wägeschiffchen bleibt Pulver hängen. Bei 51 mg Wirkstoff fehlt dann ein spürbarer Anteil. Ich streife das Schiffchen mit etwas Salbe aus.",
      en:"Powder sticks to the weighing boat. With 51 mg of active ingredient, a noticeable share would be missing. I wipe the boat out with a little ointment.",
      ar:"يبقى بعض المسحوق عالقاً في وعاء الوزن الصغير (Wägeschiffchen). ومع 51 mg فقط يضيع جزء مهم من المادة. لذلك أمسح الوعاء بقليل من المرهم." } },
    programm:    { st:5, art:"voll", grund:{
      de:"Das Programm stimmt nicht mit der Herstellungsanweisung überein. Wird zu kurz oder zu langsam gerührt, bleiben Agglomerate.",
      en:"The programme does not match the compounding instructions. If mixing is too short or too slow, agglomerates remain.",
      ar:"البرنامج المختار لا يطابق تعليمات التحضير. إذا كان الخلط قصيراً جداً أو بطيئاً جداً تبقى في المرهم كتل." } },
    abstreifen:  { st:5, art:"voll", grund:{
      de:"Am Rührwerkzeug hängt Salbe mit Wirkstoff. Ohne Abstreifen fehlt sie in der Kruke.",
      en:"Ointment containing active ingredient clings to the mixing tool. Without scraping it off, it is missing from the jar.",
      ar:"على أداة الخلط بقي مرهم فيه مادة فعالة. إذا لم أمسحها ينقص هذا الجزء من العلبة." } },
    homogen:     { st:6, art:"voll", grund:{
      de:"Die Salbe ist nicht homogen. Sie wird nachgerührt, nicht abgegeben.",
      en:"The ointment is not homogeneous. It is mixed again, not dispensed.",
      ar:"المرهم غير متجانس. يجب أن أعيد خلطه، ولا أصرفه بهذه الحالة." } },
    unnoetig:    { st:6, art:"leicht", grund:{
      de:"Die Salbe war bereits homogen.",
      en:"The ointment was already homogeneous.",
      ar:"المرهم كان متجانساً من قبل." } },
    etikettFalle:{ st:7, art:"voll", grund:"etikett.erkl" },
    kuehl:       { st:7, art:"leicht", grund:"etikett.erkl" },
    etikettFehlt:{ st:7, art:"leicht", grund:{ /* wie rez_01.js */
      de:"Auf dem Etikett fehlt eine Pflichtangabe.",
      en:"A required item is missing from the label.",
      ar:"معلومة إلزامية ناقصة على الملصق." } },
    /* Zaehlt nur bei der Freigabe (Brief §5): Freigabe-Fehler luft */
    entlueften:  { st:8, art:"voll", grund:{
      de:"In der Kruke ist noch Luft. Der Patient dreht und bekommt zunächst keine Salbe.",
      en:"There is still air in the jar. The patient turns the dispenser and gets no ointment at first.",
      ar:"ما زال في العلبة هواء. سيدير المريض قاعدة العلبة، ولن يخرج المرهم في البداية." } }
  },

  /* ---------- Punkte (Brief §5) ---------- */
  punkte: { rezept:25, plausi:25, rechnen:25, wiegen:25, herstellen:25, pruefen:25, etikett:25, freigabe:25 }
};
