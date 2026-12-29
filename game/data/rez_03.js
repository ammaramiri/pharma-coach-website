/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["rez_03"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* =====================================================================
   REZEPTUR · Fall 03 · Hydrocortison-Kapseln 2 mg fuer Kinder · 60 St.
   Quelle: REZ_03_TECHNIK_KOMPLETT.md (Rezeptur, 07.12.2026), Anhang A,
   Struktur von Ammar am 07.12.2026 abgenommen. Spielertexte woertlich
   aus dem Anhang. TECHNIK = Satz von Technik, nicht aus dem Anhang.
   Alle Personen erfunden.
   geraet:"kapselbrett" schaltet in js/rez_engine.js auf zehn Stationen
   um: Dichte, Mischen in der Fantaschale (Pulver), Kapselfuellgeraet,
   Pruefung der Gleichfoermigkeit der Masse.
   Kartenblatt: auf Ammars Entscheidung vom 04.12.2026 (keine blaue
   Karte in der Rezeptur) und 07.12.2026 (REZ_03: nur ein grauer
   Abstreifer am Kapselfuellgeraet) gibt es kein Abschaben in der
   Fantaschale. Damit entfallen die Fehler abschaben und schiffchen
   des Briefs (§4); druck bleibt am Abstreifer.
===================================================================== */
window.REZ_FAELLE = window.REZ_FAELLE || {};
window.REZ_FAELLE["03"] = {
  id:"03", level:"R3", geraet:"kapselbrett",

  /* ---------- Szenen und Etikettlagen (Prozent der Bildflaeche, am Vollbild gemessen 07.12.2026) ---------- */
  szenen: {
    intro:"assets/rezeptur/PCG_REZ03_SCENE_INTRO_v002.webp",      /* v002: Kartenblatt entfernt */
    freigabe:"assets/rezeptur/PCG_REZ03_SCENE_FREIGABE_v001.webp"
  },
  etiketten: {
    intro: [
      { x0:13.4, x1:25.9, y0:49.5, y1:57.3, text:"Hydrocortison" },
      { x0:39.6, x1:56.9, y0:51.0, y1:58.6, text:"Mannitol-SiO2-Füllmittel" }
    ],
    freigabe: { x0:9.5, x1:25.7, y0:64.6, y1:69.7, sag:0.22 }
  },

  /* ---------- 0 · Einstieg ---------- */
  intro: {
    de:"Ein Kapselauftrag aus der Kinderarztpraxis. Die Mutter von Jonas holt die Kapseln übermorgen ab.",
    en:"A capsule order from the paediatric practice. Jonas's mother will collect the capsules the day after tomorrow.",
    ar:"وصلتني وصفة كبسولات من عيادة طبيب الأطفال. والدة Jonas ستأتي بعد غد لتستلمها."
  },

  /* ---------- 1 · Rezept (M16) ---------- */
  rezept: {
    r: { kasse:"Bruncker Classic", name:"Weber, Jonas", geb:"14.03.2024",
         adresse:"Lindenweg 7, 50667 Köln", datum:"@gestern",
         verordnung:"Hydrocortison 2 mg, Hartkapseln, Nr. LX (60 St.)",
         dosis:"3 x täglich 1 Kapsel (morgens, mittags, abends)",
         stempel:"Dr. med. Stefan Krüger, Facharzt für Kinder- und Jugendmedizin" },
    offen:["verordnung","dosis","geb","adresse"],
    richtig:["verordnung","dosis"],
    aufgabe:{
      de:"Was genau soll ich herstellen? Markiere die Felder, die ich dafür brauche.",
      en:"What exactly do I have to make? Mark the fields I need for it.",
      ar:"ماذا عليّ أن أحضّر بالضبط؟ أحدّد الحقول التي أحتاجها."
    },
    erkl:{
      de:"Wirkstoff, Stärke, Arzneiform und Stückzahl stehen in der Verordnung. Die Dosierung gehört aufs Etikett.",
      en:"Active ingredient, strength, dosage form and number are in the prescription line. The dosage goes on the label.",
      ar:"المادة الفعالة، والقوة، والشكل الصيدلاني، والعدد، كلها في سطر الوصفة. والجرعة تُكتب على الملصق."
    }
  },

  /* ---------- 2 · Plausibilitaet (Weiche) ----------
     pfad "ende" mit weg: Fall endet sofort mit falscherWeg[weg] (b, d)
     pfad "arzt": Antwort des Arztes, Erklaerung, dann normale Herstellung (c) */
  plausi: {
    cave:{
      de:"Jonas ist 2 Jahre alt, Diagnose: Adrenogenitales Syndrom (AGS), Körperoberfläche laut Kinderarzt 0,5 m². Tagesdosis Hydrocortison für Kinder mit AGS laut Fachinformation: 10–15 mg pro m² Körperoberfläche. Füllmittel: Mannitol mit 0,5 % hochdispersem Siliciumdioxid. Es gibt ein Fertigarzneimittel mit Hydrocortison-Granulat für Kinder (Alkindi).",
      en:"Jonas is 2 years old; diagnosis: congenital adrenal hyperplasia (CAH, German AGS); body surface area 0.5 m² according to the paediatrician. Daily hydrocortisone dose for children with CAH according to the SmPC: 10–15 mg per m² of body surface area. Filler: mannitol with 0.5% colloidal silicon dioxide. A licensed hydrocortisone granule product for children exists (Alkindi).",
      ar:"عمر Jonas سنتان، وتشخيصه فرط تنسّج الكظر الخلقي (Adrenogenitales Syndrom, AGS)، ومساحة سطح جسمه 0,5 m² بحسب طبيب الأطفال. الجرعة اليومية من Hydrocortison للأطفال المصابين بهذه المتلازمة في النشرة (Fachinformation): 10 إلى 15 mg لكل m² من سطح الجسم. المادة المالئة مانيتول مع 0,5 % من ثاني أكسيد السيليكون عالي التشتّت. ويوجد للأطفال مستحضر جاهز (Fertigarzneimittel) على شكل حبيبات (Alkindi)."
    },
    frage:{ de:"Wie gehe ich mit diesem Rezept um?", en:"How do I handle this prescription?", ar:"كيف أتعامل مع هذه الوصفة؟" },
    optionen: [
      { id:"a", richtig:true,
        text:{ de:"Ich stelle die Kapseln wie verordnet her.", en:"I make the capsules as prescribed.", ar:"أحضّر الكبسولات كما وُصفت." },
        erkl:{ de:"3 × 2 mg = 6 mg am Tag, bei 0,5 m² also 12 mg/m². Das liegt im Bereich der Fachinformation. Kapseln aus der Apotheke sind für Kinder eine übliche Versorgung.",
               en:"3 × 2 mg = 6 mg a day, so 12 mg/m² at 0.5 m². That is within the SmPC range. Pharmacy-made capsules are a standard supply for children.",
               ar:"3 × 2 mg = 6 mg في اليوم، أي 12 mg/m² مع 0,5 m². هذا داخل مجال النشرة. والكبسولات المحضَّرة في الصيدلية علاج معتاد للأطفال." } },
      { id:"b", pfad:"ende", weg:"alkindi",
        text:{ de:"Ich gebe stattdessen Alkindi Granulat ab.", en:"I dispense Alkindi granules instead.", ar:"أصرف حبيبات Alkindi بدلاً منها." } },
      { id:"c", pfad:"arzt",
        text:{ de:"Ich rufe den Kinderarzt wegen der Dosis an.", en:"I call the paediatrician about the dose.", ar:"أتصل بطبيب الأطفال بسبب الجرعة." },
        antwort:{ de:"„Die Dosis stimmt. Bitte wie verordnet.“", en:"\"The dose is right. Please make it as prescribed.\"", ar:"«الجرعة صحيحة. حضّرها كما وصفتُها.»" },
        erkl:{ de:"6 mg am Tag sind 12 mg/m², mitten im Bereich von 10–15 mg/m². Der Anruf hat nur Zeit gekostet.",
               en:"6 mg a day is 12 mg/m², right in the 10–15 mg/m² range. The call only cost time.",
               ar:"6 mg في اليوم تساوي 12 mg/m²، في وسط المجال من 10 إلى 15 mg/m². الاتصال أضاع الوقت فقط." } },
      { id:"d", pfad:"ende", weg:"ablehnen",
        text:{ de:"Ich lehne ab: Kapseln sind zu ungenau.", en:"I refuse: capsules are too imprecise.", ar:"أرفض لأن الكبسولات غير دقيقة." } }
    ]
  },

  /* ---------- 3 · Dichte (neu) ----------
     Masse 10,20 g (Soll der Einwaage), Volumen 19,5 ml am Pulverspiegel.
     Die Anzeige der Waage landet beim letzten Tipp genau auf 10,20 g. */
  dichte: {
    masse:10.20, fenster:[10.0,10.5], volumen:19.5, skala:25, falle:1.912,
    aufgabe:{
      de:"Bestimme die Schüttdichte des Füllmittels: 10 bis 10,5 g in den 25-ml-Messzylinder, Volumen ablesen, Dichte berechnen.",
      en:"Determine the bulk density of the filler: 10 to 10.5 g into the 25 ml measuring cylinder, read the volume, calculate the density.",
      ar:"أحدّد الكثافة الظاهرية للمادة المالئة: أضع 10 إلى 10,5 g في المخبار سعة 25 ml، وأقرأ الحجم، ثم أحسب الكثافة."
    },
    erkl:{
      de:"Dichte = Masse ÷ Volumen = 10,20 g ÷ 19,5 ml = 0,523 g/ml. Zulässig sind 0,475 bis 0,575 g/ml. Aus dieser Dichte folgt, wie viel Füllmittel in 60 Kapseln passt.",
      en:"Density = mass ÷ volume = 10.20 g ÷ 19.5 ml = 0.523 g/ml. The acceptable range is 0.475 to 0.575 g/ml. This density tells me how much filler fits into 60 capsules.",
      ar:"الكثافة = الكتلة ÷ الحجم = 10,20 g ÷ 19,5 ml = 0,523 g/ml. المجال المسموح من 0,475 إلى 0,575 g/ml. ومن هذه الكثافة أعرف كم من المادة المالئة يتسع في 60 كبسولة."
    }
  },

  /* ---------- 4 · Bestandteile und Rechnung ----------
     fm: Soll folgt aus der eingegebenen Dichte und dem eingegebenen
     Hydrocortison (60 × 0,50 ml × Dichte − Hydrocortison).
     kap: zehn leere Kapseln, nur gewogen, nicht gerechnet (fest). */
  bestandteile: [
    { id:"hc",  name:"Hydrocortison", anzeige:"Hydrocortison · 60 × 2 mg", soll:0.120, faktor:1.012, korr:0.1336, nk:4, tol:0.0001, art:"pulver",
      fallen:[ { v:0.1200, f:"zuschlag" }, { v:0.1320, f:"faktor" } ], etikett:"Hydrocortison" },
    { id:"fm",  name:"Füllmittel", anzeige:"Füllmittel · 60 × 0,50 ml", korr:15.56, nk:2, tol:0.01, art:"pulver",
      fallen:[ { f:"abzug", ausDichte:true } ], etikett:"Mannitol-SiO2-Füllmittel" },
    { id:"kap", name:"Leerkapseln (10 St.)", korr:0.760, nk:4, tol:0.001, art:"pulver", kapseln:true, fest:true,
      stueck:10, stueckMasse:0.0760, etikett:"Leerkapseln Gr. 1" }
  ],
  kapseln:{ anzahl:60, volumen:0.50, leer:0.0760 },
  rechnen: {
    aufgabe:{
      de:"Berechne die Einwaagen für 60 Kapseln der Größe 1 (0,50 ml). Wirkstoffzuschlag 10 %, Korrekturfaktor laut Prüfzertifikat 1,012.",
      en:"Calculate the quantities for 60 size-1 capsules (0.50 ml). Active ingredient overage 10%, correction factor on the certificate 1.012.",
      ar:"أحسب الأوزان (Einwaage) لـ60 كبسولة من الحجم 1 (0,50 ml). إضافة المادة الفعالة 10 %، ومعامل التصحيح في شهادة التحليل 1,012."
    },
    erkl:{
      de:"Hydrocortison: Anzahl × Wirkstoff pro Kapsel × Zuschlag × Korrekturfaktor = 60 × 2 mg × 1,10 × 1,012 = 133,6 mg. Füllmittel: 60 × 0,50 ml = 30 ml, × 0,523 g/ml = 15,69 g, minus Wirkstoff = 15,56 g. Bei weniger als 20 mg Wirkstoff pro Kapsel geht beim Herstellen anteilig viel verloren; der Zuschlag gleicht das aus.",
      en:"Hydrocortisone: number × dose per capsule × overage × correction factor = 60 × 2 mg × 1.10 × 1.012 = 133.6 mg. Filler: 60 × 0.50 ml = 30 ml, × 0.523 g/ml = 15.69 g, minus the active ingredient = 15.56 g. Below 20 mg per capsule, a relatively large share is lost during manufacture; the overage compensates for it.",
      ar:"الهيدروكورتيزون: العدد × الكمية في الكبسولة × الإضافة × معامل التصحيح = 60 × 2 mg × 1,10 × 1,012 = 133,6 mg. المادة المالئة: 60 × 0,50 ml = 30 ml، × 0,523 g/ml = 15,69 g، ناقص المادة الفعالة = 15,56 g. تحت 20 mg في الكبسولة يضيع أثناء التصنيع جزء كبير نسبياً، والإضافة تعوّضه."
    }
  },

  /* ---------- 5 · Wiegen ---------- */
  wiegen: {
    aufgabe:{ de:"Wiege Hydrocortison, das Füllmittel und zehn leere Kapseln.",
              en:"Weigh the hydrocortisone, the filler and ten empty capsules.",
              ar:"أزن الهيدروكورتيزون، والمادة المالئة، وعشر كبسولات فارغة." },
    erkl:{
      de:"133,6 mg Hydrocortison und 0,760 g leere Kapseln gehören auf die Analysenwaage, denn die Präzisionswaage wiegt erst ab 5 g genau genug. Das Füllmittel (15,56 g) auf die Präzisionswaage. Ohne das Gewicht der leeren Kapseln lässt sich der Kapselinhalt später nicht prüfen.",
      en:"133.6 mg of hydrocortisone and 0.760 g of empty capsules belong on the analytical balance, because the precision balance is only accurate from 5 g. The filler (15.56 g) goes on the precision balance. Without the empty-capsule weight the capsule content cannot be checked later.",
      ar:"133,6 mg من الهيدروكورتيزون، و0,760 g من الكبسولات الفارغة، مكانها الميزان التحليلي، لأن الميزان الدقيق لا يزن بدقة كافية إلا من 5 g. والمادة المالئة (15,56 g) على الميزان الدقيق. وبلا وزن الكبسولات الفارغة لا يمكن فحص محتوى الكبسولات لاحقاً."
    },
    toleranz:0.05
  },

  /* ---------- 6 · Mischen (Fantaschale, Pulver) ---------- */
  herstellen: {
    anleitung:{
      /* Anhang A, ohne den Satzteil zum Abschaben (Ammar 04.12. und 07.12.2026: keine Karte) */
      de:"Ein Drittel Füllmittel in die Schale, darauf das Hydrocortison, darüber ein zweites Drittel. Mischen, dann den Rest in zwei Portionen einarbeiten.",
      en:"One third of the filler into the bowl, the hydrocortisone on top, a second third above it. Mix, then work in the rest in two portions.",
      ar:"أضع ثلث المادة المالئة في الطاسة، والهيدروكورتيزون فوقه، ثم ثلثاً ثانياً فوقه. أخلط، ثم أضيف الباقي على دفعتين."
    },
    /* Anteile des Fuellmittels je Portion und Umdrehungen nach jeder Zugabe */
    portionen:[1/3, 1/3, 1/6, 1/6], umdrehungen:[16, 8, 8],
    bilder:{
      EMPTY:"assets/lab/PCG_LAB_FANTASCHALE_EMPTY_v001.webp",
      NUR_WIRKSTOFF:"assets/lab/PCG_LAB_FANTASCHALE_POWDER_v001.webp",
      LAYER:"assets/lab/PCG_LAB_FANTASCHALE_FILLER_LAYER_v001.webp",
      API:"assets/lab/PCG_LAB_FANTASCHALE_FILLER_API_v001.webp",
      COVERED:"assets/lab/PCG_LAB_FANTASCHALE_FILLER_COVERED_v001.webp",
      MIXED:"assets/lab/PCG_LAB_FANTASCHALE_PULVER_MIXED_v001.webp"
    }
  },

  /* ---------- 7 · Kapselfuellgeraet ---------- */
  fuellen: {
    anleitung:{
      /* Anhang A; "ohne Druck einstreichen" mit dem grauen Abstreifer (Ammar 07.12.2026) */
      de:"Kapseln einsetzen und festklemmen, Oberteile abheben. Pulver verteilen und ohne Druck einstreichen. Gerät aufklopfen, erneut einstreichen, bis kein Pulver mehr auf der Platte liegt. Schließen, lösen, ausstoßen.",
      en:"Insert and clamp the capsules, lift off the caps. Spread the powder and sweep it in without pressing. Tap the device, sweep again until no powder is left on the plate. Close, release, eject.",
      ar:"أضع الكبسولات وأثبّتها، وأرفع الأنصاف العليا. أوزّع المسحوق وأمسحه إلى داخلها بلا ضغط. أدقّ الجهاز على المنضدة، وأمسح من جديد حتى لا يبقى مسحوق على اللوح. ثم أغلق، وأفكّ التثبيت، وأدفع الكبسولات إلى الخارج."
    },
    druckMs:600, mindestStriche:3, nachStriche:2, klopfen:2,
    bilder:{
      EMPTY:"PCG_LAB_KAPSELGERAET_EMPTY_v001.webp", LOADED:"PCG_LAB_KAPSELGERAET_LOADED_v001.webp",
      OPEN:"PCG_LAB_KAPSELGERAET_OPEN_v001.webp", RIDGES:"PCG_LAB_KAPSELGERAET_POWDER_RIDGES_v001.webp",
      SPREAD:"PCG_LAB_KAPSELGERAET_POWDER_SPREAD_v001.webp", FILLED:"PCG_LAB_KAPSELGERAET_FILLED_v001.webp",
      UNEVEN:"PCG_LAB_KAPSELGERAET_UNEVEN_v001.webp", CLOSED:"PCG_LAB_KAPSELGERAET_CLOSED_v001.webp",
      EJECTED:"PCG_LAB_KAPSELGERAET_EJECTED_v001.webp"
    },
    /* Lagen in Prozent (Brief §5, am Bild nachgeprueft 07.12.2026) */
    gitter:{ x0:32.3, x1:67.0, y0:37.7, y1:61.1 },
    griffe:[ { x:26, y:70 }, { x:74, y:70 } ],
    deckel:{ x0:11, x1:89, y0:11, y1:36.5 },
    kante:{ x0:12, x1:88, y0:62.5, y1:67.5 }
  },

  /* ---------- 8 · Pruefung ---------- */
  pruefen: {
    leerMg:76, stichprobe:20, grenze:0.10, maxAusreisser:2, verlustMax:0.03,
    verlust:{ normal:0.012, rest:0.045 },
    frage:{
      de:"Ich wiege 20 Kapseln und den gesamten Ansatz. Ist die Masse gleichförmig, ist der Masseverlust höchstens 3 %?",
      en:"I weigh 20 capsules and the whole batch. Is the mass uniform, and is the mass loss at most 3%?",
      ar:"أزن 20 كبسولة والدفعة كلها. هل الكتلة متساوية، وهل الفقد لا يتجاوز 3 %؟"
    },
    antworten:[
      { id:"ok",         de:"Masse gleichförmig, Verlust im Rahmen: Masseprüfung bestanden, weiter zur Endkontrolle.", en:"Mass uniform, loss within limits: mass check passed, on to final control.", ar:"الكتلة متساوية والفقد ضمن الحد: نجح فحص الكتلة، وننتقل إلى الفحص النهائي (Endkontrolle)." },
      { id:"abweichung", de:"Zu viele Abweichler: nicht freigeben.", en:"Too many outliers: I do not release.", ar:"كبسولات كثيرة خارج الحد: لا أصرفها." },
      { id:"verlust",    de:"Masseverlust über 3 %: nicht freigeben.", en:"Mass loss above 3%: I do not release.", ar:"الفقد فوق 3 %: لا أصرف الدفعة." }
    ],
    erkl:{
      de:"Bei weniger als 300 mg Inhalt darf jede Kapsel höchstens 10 % vom Durchschnitt abweichen; zwei dürfen darüber liegen, aber keine über 20 %. Der Masseverlust darf höchstens 3 % betragen. Diese Prüfung zeigt, ob die Masse gleich verteilt ist, nicht, ob der Wirkstoff gleich verteilt ist.",
      en:"With less than 300 mg of content, each capsule may deviate at most 10% from the mean; two may lie outside, but none beyond 20%. The mass loss may be at most 3%. This check shows whether the mass is evenly distributed, not whether the active ingredient is.",
      ar:"إن كان المحتوى أقل من 300 mg، لا يجوز أن تنحرف أي كبسولة عن المتوسط بأكثر من 10 %. يُسمح بكبسولتين خارج هذا الحد، لكن لا أكثر من 20 %. والفقد لا يتجاوز 3 %. هذا الفحص يبيّن تساوي الكتلة، لا تساوي توزّع المادة الفعالة."
    }
  },

  /* ---------- 9 · Protokoll, Etikett, Freigabe ---------- */
  protokoll: { charge:"R-@datum-03", titel:"Hydrocortison-Kapseln 2 mg · 60 Hartkapseln Gr. 1" },
  apotheke:"Apotheke am Lindenplatz · Marktstraße 4 · 50667 Köln",
  etikett: {
    bausteine: [
      { id:"name",    text:"Für Jonas Weber" },
      { id:"zus",     text:"Je Kapsel: Hydrocortison 2 mg · Füllmittel: Mannitol, hochdisperses Siliciumdioxid" },
      { id:"inhalt",  text:"Inhalt: 60 Hartkapseln" },
      { id:"dos",     text:"Zum Einnehmen · 3 x täglich 1 Kapsel" },
      { id:"hinweis", text:"Kapsel öffnen, ganzen Inhalt sofort in mindestens 10 ml Wasser geben, vollständig verabreichen, nicht teilen", fehlt:"hinweisFehlt" },
      { id:"herg",    text:"Hergestellt am: @heute" },
      { id:"verw1j",  text:"Verwendbar bis: @plus1j" },
      { id:"verw2",   text:"Verwendbar bis: @plus2m", falle:true,
        warum:{ /* TECHNIK */
          de:"2 Monate galten für die wasserhaltige Erythromycin-Creme. Kapseln sind trocken: 1 Jahr.",
          en:"2 months applied to the aqueous erythromycin cream. Capsules are dry: 1 year.",
          ar:"الشهران كانا لكريم Erythromycin الذي فيه ماء. الكبسولات جافة: سنة واحدة." } },
      { id:"verw4w",  text:"Verwendbar bis: @plus4w", falle:true,
        warum:{ /* TECHNIK */
          de:"4 Wochen passen nicht zu trockenen Kapseln. Sie sind 1 Jahr verwendbar.",
          en:"4 weeks does not fit dry capsules. They can be used for 1 year.",
          ar:"أربعة أسابيع لا تناسب الكبسولات الجافة. صلاحيتها سنة واحدة." } },
      { id:"trocken", text:"Trocken und nicht über 25 °C lagern" },
      { id:"kuehl",   text:"Im Kühlschrank lagern (2–8 °C)", falle:true, fehler:"kuehl",
        warum:{ /* TECHNIK */
          de:"Kapseln gehören nicht in den Kühlschrank: Dort zieht Feuchtigkeit ein. Trocken und nicht über 25 °C lagern.",
          en:"Capsules do not belong in the refrigerator, where they take up moisture. Store dry and below 25 °C.",
          ar:"الكبسولات لا توضع في الثلاجة، ففيها تمتص الرطوبة. تُحفظ جافة وتحت 25 °C." } },
      { id:"apo",     text:"@apotheke" }
    ],
    erkl:{
      de:"Kapseln sind trocken; die kurzen Fristen der Cremes gelten hier nicht. Ein Zweijähriger schluckt keine Kapsel der Größe 1: Der Inhalt wird mit Flüssigkeit gegeben. Mannitol wirkt osmotisch, deshalb mindestens 10 ml Wasser: das ist mehr als das 20-Fache der Füllmasse von rund 0,26 g je Kapsel. Der ganze Inhalt wird sofort gegeben und nicht nach Augenmaß geteilt, denn die 2 mg Wirkstoff stecken in der ganzen Füllung. Die Eltern erfahren das bei der Abgabe.",
      en:"Capsules are dry; the short shelf lives of the creams do not apply. A two-year-old does not swallow a size-1 capsule: the content is given with liquid. Mannitol is osmotically active, so at least 10 ml of water: more than 20 times the fill mass of about 0.26 g per capsule. The whole content is given at once and not divided by eye, because the 2 mg of drug is spread through the whole fill. The parents are told this at dispensing.",
      ar:"الكبسولات جافة، فلا تنطبق عليها المدد القصيرة للكريمات. طفل في الثانية لا يبلع كبسولة من الحجم 1: يُعطى محتواها مع سائل. والمانيتول نشط تناضحياً، فيُعطى مع 10 ml من الماء على الأقل، وهذا أكثر من عشرين ضعف كتلة الحشوة البالغة نحو 0,26 g في الكبسولة. ويُعطى المحتوى كله فوراً ولا يُقسَّم تقديرياً، لأن الـ2 mg من المادة الفعالة موزعة في الحشوة كلها. ويُخبَر الأهل بذلك عند الصرف (Abgabe)."
    }
  },
  falscherWeg:{
    alkindi:{
      de:"Ich habe ein Fertigarzneimittel abgegeben, das der Arzt nicht verordnet hat. Beim Wechsel von Rezepturkapseln auf Alkindi warnt ein Rote-Hand-Brief vor einer Nebennierenkrise. Diese Umstellung entscheidet und begleitet der Arzt.",
      en:"I dispensed a licensed product the doctor did not prescribe. A Dear Doctor letter warns of adrenal crisis when switching from compounded capsules to Alkindi. That switch is the doctor's decision, and the doctor monitors it.",
      ar:"صرفت مستحضراً جاهزاً (Fertigarzneimittel) لم يصفه الطبيب. عند الانتقال من الكبسولات المحضَّرة إلى Alkindi، تحذّر رسالة رسمية للأطباء من أزمة في الغدة الكظرية. هذا الانتقال يقرّره الطبيب ويتابعه."
    },
    ablehnen:{
      de:"Jonas bekommt sein Hydrocortison nicht. Kapseln aus der Apotheke sind bei korrekter Herstellung und Prüfung eine sichere Versorgung für Kinder.",
      en:"Jonas does not get his hydrocortisone. Pharmacy-made capsules, correctly made and checked, are a safe supply for children.",
      ar:"لن يحصل Jonas على الهيدروكورتيزون. الكبسولات المحضَّرة في الصيدلية علاج آمن للأطفال حين تُصنع وتُفحص كما يجب."
    }
  },
  /* Zeigt sich nur bei der Freigabe (Brief §4): wenn einer der Fehler in "wenn" gebucht ist */
  freigabeFehler:{
    gehalt:{ wenn:["sandwich"],
      de:"Die Masse der Kapseln war gleich, der Wirkstoff aber nicht gleich verteilt. Manche Kapseln enthalten zu viel Hydrocortison, manche zu wenig. Bei einem Kind mit Nebenniereninsuffizienz zählt jede Kapsel.",
      en:"The capsule mass was uniform, but the active ingredient was not evenly distributed. Some capsules contain too much hydrocortisone, some too little. For a child with adrenal insufficiency every capsule counts.",
      ar:"كانت أوزان الكبسولات متساوية، لكن المادة الفعالة لم تتوزّع بالتساوي. بعض الكبسولات فيها هيدروكورتيزون أكثر مما يجب، وبعضها أقل. ومع طفل عنده قصور في الغدة الكظرية، كل كبسولة مهمة." }
  },
  freigabeRichtig:{
    de:"Richtig hergestellt, geprüft, dokumentiert und etikettiert. Die Mutter weiß, wie sie den Inhalt gibt. Freigegeben.",
    en:"Correctly made, checked, documented and labelled. The mother knows how to give the content. Released.",
    ar:"حضّرتها صحيحاً، وفحصتها، ووثّقتها، ووضعت عليها الملصق. والأم تعرف كيف تعطي المحتوى. وهي الآن جاهزة للصرف."
  },

  /* ---------- Fehler: Station (1–10), Gewicht, Begruendung (Brief §7) ---------- */
  fehler: {
    ablesen:     { st:3, art:"voll", grund:{
      de:"Abgelesen wird an der Oberfläche des Pulvers, auf Augenhöhe.",
      en:"The reading is taken at the powder surface, at eye level.",
      ar:"تُقرأ القيمة عند سطح المسحوق، بمستوى العين." } },
    dichte:      { st:3, art:"voll", grund:"dichte.erkl" },
    rechnen:     { st:4, art:"voll", grund:"rechnen.erkl" },
    zuschlag:    { st:4, art:"voll", grund:"rechnen.erkl" },
    faktor:      { st:4, art:"voll", grund:"rechnen.erkl" },
    abzug:       { st:4, art:"voll", grund:"rechnen.erkl" },
    mindestlast: { st:5, art:"voll", grund:"wiegen.erkl" },
    tara:        { st:5, art:"voll", grund:{ /* wie rez_02.js */
      de:"Ohne Tara wiegt die Waage das Gefäß mit. Die Einwaage im Protokoll stimmt dann nicht.",
      en:"Without taring, the balance weighs the container too. The weight in the record is then wrong.",
      ar:"إذا لم أصفّر الميزان (Tara)، يزن الوعاء مع المادة، فيكون الوزن (Einwaage) المكتوب في المحضر خاطئاً." } },
    instabil:    { st:5, art:"voll", grund:{ /* wie rez_02.js */
      de:"Bei offener Tür kommt die Anzeige nicht zur Ruhe. Übernommen wird nur ein stabiler Wert.",
      en:"With the door open the reading never settles. Only a stable value is accepted.",
      ar:"والباب مفتوح لا تثبت القراءة على الشاشة. ولا يُعتمد إلا الرقم الثابت." } },
    rueckgabe:   { st:5, art:"voll", grund:{ /* wie rez_02.js */
      de:"Was einmal entnommen ist, geht nicht zurück ins Vorratsgefäß. Sonst wird der Vorrat verunreinigt.",
      en:"Anything taken out never goes back into the stock container; it would contaminate the stock.",
      ar:"ما أُخرج من العلبة لا يُعاد إليها، وإلا تلوثت المادة كلها." } },
    toleranz:    { st:5, art:"voll", grund:{ /* wie rez_02.js */
      de:"Die Einwaage weicht um mehr als 5 % vom Sollwert ab.",
      en:"The weighed amount differs from the target by more than 5%.",
      ar:"الكمية التي وزنتها (Einwaage) تختلف عن الكمية المطلوبة بأكثر من 5 %." } },
    leerkapseln: { st:5, art:"voll", grund:"wiegen.erkl" },
    offen:       { st:5, art:"leicht", grund:{ /* wie rez_02.js */
      de:"Das Standgefäß wird nach der Entnahme gleich wieder verschlossen.",
      en:"The stock container is closed again right after use.",
      ar:"أغلق علبة المادة فور أن آخذ منها." } },
    sandwich:    { st:6, art:"voll", grund:{
      de:"Direkt auf der leeren Schale haftet der Wirkstoff an Schale und Pistill und verteilt sich schlecht.",
      en:"Placed straight onto the empty bowl, the active ingredient sticks to the bowl and pestle and distributes poorly.",
      ar:"إن وُضعت المادة الفعالة في الطاسة الفارغة مباشرة، تعلق بالطاسة والمدقة ولا تتوزّع جيداً." } },
    druck:       { st:7, art:"voll", grund:{
      de:"Mit Druck wird das Pulver in manchen Unterteilen verdichtet, in anderen nicht. Die Kapseln werden ungleich schwer.",
      en:"Pressing compacts the powder in some bodies and not in others. The capsules end up with unequal weights.",
      ar:"الضغط يرصّ المسحوق في بعض الكبسولات دون غيرها، فتختلف أوزانها." } },
    klopfen:     { st:7, art:"voll", grund:{
      de:"Erst das Aufklopfen lässt das Pulver gleichmäßig absinken. Ohne bleiben Unterteile unterschiedlich voll.",
      en:"Only tapping lets the powder settle evenly. Without it, the bodies stay unevenly filled.",
      ar:"الدقّ وحده يجعل المسحوق يهبط بالتساوي. وبدونه تبقى الكبسولات مختلفة الامتلاء." } },
    rest:        { st:7, art:"voll", grund:{
      de:"Pulver auf der Platte ist Wirkstoff, der in keiner Kapsel ankommt.",
      en:"Powder left on the plate is active ingredient that never reaches a capsule.",
      ar:"المسحوق الباقي على اللوح مادة فعالة لا تصل إلى أي كبسولة." } },
    pruefung:    { st:8, art:"voll", grund:"pruefen.erkl" },
    etikettFalle:{ st:9, art:"voll", grund:"etikett.erkl" },
    hinweisFehlt:{ st:9, art:"voll", grund:"etikett.erkl" },
    kuehl:       { st:9, art:"leicht", grund:"etikett.erkl" },
    etikettFehlt:{ st:9, art:"leicht", grund:{ /* wie rez_02.js */
      de:"Auf dem Etikett fehlt eine Pflichtangabe.",
      en:"A required item is missing from the label.",
      ar:"معلومة إلزامية ناقصة على الملصق." } }
  },

  /* ---------- Punkte: zehn Stationen zu je 20 (Brief §2) ---------- */
  punkte: { rezept:20, plausi:20, dichte:20, rechnen:20, wiegen:20, herstellen:20, fuellen:20, pruefen:20, etikett:20, freigabe:20 }
};
