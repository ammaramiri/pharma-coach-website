/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["rez_04"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* =====================================================================
   REZEPTUR · Fall 04 · Bufexamac-Creme 5 % · ohne Herstellung
   Quelle: REZ_04_TECHNIK_KOMPLETT.md (Rezeptur, 12.12.2026), Anhang A,
   Gerüst von Ammar am 11.12.2026 abgenommen. Spielertexte wörtlich aus
   dem Anhang. TECHNIK = Satz von Technik, nicht aus dem Anhang (nur auf
   den falschen Wegen b und c an der Werkbank). Alle Personen erfunden.

   ohneHerstellung:true schaltet in js/rez_engine.js den richtigen Weg
   auf fünf Stationen: Rezept, Plausibilität, Arzt, Dokumentation, Eltern
   (je 40 Punkte, Summe 200). Die Weiche:
     a  richtig        -> arzt -> doku -> eltern -> Ende
     b  pfad "falsch"  Variante b (5 %): Werkbank wie REZ_01, bei der
                       Freigabe null, Text falscherWeg.hergestellt
     c  pfad "falsch"  Variante c (2 %): ebenso, Text falscherWeg.reduziert
     d  pfad "ende"    Fall endet nach der Weiche, Text falscherWeg.ohneAnruf
   Auf b, c und d bleiben nur die Punkte des Rezepts (40).
   Bufexamac läuft an der Werkbank unter der Kennung "ery": so nutzt der
   Fall die Pulverwege von REZ_01 ohne neue Handarbeit. Kein Faktor,
   keine Säure, kein MCT; angerieben wird mit der ersten Cremeportion.
===================================================================== */
window.REZ_FAELLE = window.REZ_FAELLE || {};
window.REZ_FAELLE["04"] = {
  id:"04", level:"R4", ohneHerstellung:true,

  /* ---------- Szenen (864 x 1536, Brief §3) ---------- */
  szenen: {
    ankunft:"assets/rezeptur/PCG_REZ04_SCENE_THEKE_ANKUNFT_v001.webp",
    haut:"assets/rezeptur/PCG_REZ04_DET_HAUT_v001.webp",
    intro:"assets/rezeptur/PCG_REZ04_SCENE_INTRO_v001.webp",
    telefon:"assets/rezeptur/PCG_REZ04_SCENE_TELEFON_v001.webp",
    gespraech:"assets/rezeptur/PCG_REZ04_SCENE_THEKE_GESPRAECH_v001.webp",
    freigabe:"assets/rezeptur/PCG_REZ04_SCENE_FREIGABE_v001.webp",
    /* Weg d endet an der Theke: der Vater nimmt das Rezept wieder mit */
    ende:"assets/rezeptur/PCG_REZ04_SCENE_THEKE_ANKUNFT_v001.webp"
  },
  /* Etikettlagen (Prozent der Bildfläche), am Bild gemessen 12.12.2026 */
  etiketten: {
    intro: [
      { x0:22.5, x1:34.8, y0:25.2, y1:33.8, text:"Bufexamac", cls:"rz-etik-schmal" },
      { x0:53.0, x1:75.5, y0:25.0, y1:36.0, text:"Basiscreme DAC" }
    ],
    freigabe: { x0:11.8, x1:24.8, y0:63.6, y1:68.4, sag:0.34 }
  },

  /* ---------- 0 · Einstieg ---------- */
  intro: {
    de:"Ein Vater kommt mit seiner Tochter. Er legt ein Rezept für eine Creme auf den Tisch.",
    en:"A father comes in with his daughter. He puts a prescription for a cream on the counter.",
    ar:"يدخل أب مع ابنته، ويضع على الطاولة وصفة لكريم."
  },
  vater: {
    de:"„Meine Frau meint, so eine Creme hat früher schon gut geholfen. Lena kratzt sich nachts ständig.“",
    en:"\"My wife says a cream like this used to help. Lena keeps scratching at night.\"",
    ar:"«زوجتي تقول إن كريماً كهذا كان يفيد من قبل. Lena تحكّ جلدها طوال الليل.»"
  },

  /* ---------- 1 · Rezept (M16) ---------- */
  rezept: {
    r: { kasse:"Spektrion", name:"Schulte, Lena", geb:"22.05.2020",
         adresse:"Brockhäger Straße 31, 50667 Köln", datum:"@heute",
         verordnung:"Bufexamac 5 % in Basiscreme DAC ad 50,0 g",
         dosis:"2 x täglich dünn auf die Ekzemstellen auftragen",
         stempel:"Dr. med. Heinrich Vollmer, Facharzt für Allgemeinmedizin" },
    offen:["verordnung","dosis","geb","adresse"],
    richtig:["verordnung","dosis"],
    /* Aufgabe und Erklärung wie REZ_02 (Brief: "wie REZ_02") */
    aufgabe:{
      de:"Was genau soll ich herstellen? Markiere die Felder, die ich für die Herstellung brauche.",
      en:"What exactly do I have to make? Mark the fields I need for compounding.",
      ar:"ماذا يجب أن أحضّر بالضبط؟ اضغط على كل حقل في الوصفة أحتاجه للتحضير."
    },
    erkl:{ /* wie REZ_01: ein Wirkstoff */
      de:"Wirkstoff, Konzentration, Grundlage und Menge stehen in der Verordnung. Die Dosierung gehört aufs Etikett.",
      en:"Active ingredient, strength, base and quantity are in the prescription line. The dosage goes on the label.",
      ar:"المادة الفعالة، والتركيز، والقاعدة (Grundlage)، والكمية، كلها مكتوبة في سطر الدواء. أما طريقة الاستعمال فتُكتب على الملصق."
    }
  },
  /* Danach Bild DET_HAUT */
  haut: {
    de:"Lena zeigt mir ihren Arm: gerötete, trockene Stellen in der Ellenbeuge und am Unterarm.",
    en:"Lena shows me her arm: red, dry patches in the crook of the elbow and on the forearm.",
    ar:"تريني Lena ذراعها: بقع حمراء جافة في ثنية المرفق وعلى الساعد."
  },

  /* ---------- 2 · Plausibilität (Weiche) ---------- */
  plausi: {
    cave:{
      de:"Bufexamac: nichtsteroidales Antiphlogistikum zur äußerlichen Anwendung. Seit 2010 in Deutschland ohne Zulassung. Steht auf der AMK-Liste bedenklicher Rezepturarzneimittel (Juni 2025).",
      en:"Bufexamac: a topical non-steroidal anti-inflammatory. No marketing authorisation in Germany since 2010. Listed on the AMK list of questionable compounded medicines (June 2025).",
      ar:"البوفيكساماك مضاد التهاب غير ستيرويدي للاستعمال الخارجي. لا ترخيص له في ألمانيا منذ 2010. وهو على قائمة AMK للوصفات المشكوك فيها (حزيران 2025)."
    },
    frage:{ de:"Wie gehe ich mit diesem Rezept um?", en:"How do I handle this prescription?", ar:"كيف أتعامل مع هذه الوصفة؟" },
    optionen: [
      { id:"a", richtig:true,
        text:{ de:"Ich stelle nicht her und rufe den Arzt an.", en:"I do not make it and call the doctor.", ar:"لا أحضّرها، وأتصل بالطبيب." },
        erkl:{ de:"Bufexamac ist ein bedenkliches Arzneimittel. Ich darf es nach § 5 AMG nicht abgeben. Die Zulassungen wurden 2010 widerrufen, weil das Risiko von Kontaktallergien hoch und der Nutzen nicht belegt ist. Bei Kindern mit Neurodermitis ist das Risiko besonders hoch. Lena braucht trotzdem eine Behandlung, deshalb spreche ich mit dem Arzt.",
               en:"Bufexamac is a questionable medicine. Under Section 5 of the German Medicines Act I may not dispense it. The authorisations were revoked in 2010 because the risk of contact allergy is high and the benefit is not proven. In children with atopic eczema the risk is especially high. Lena still needs treatment, so I talk to the doctor.",
               ar:"البوفيكساماك دواء مشكوك فيه، ولا يجوز لي صرفه بموجب المادة 5 من قانون الأدوية. سُحبت تراخيصه (widerrufen) في 2010 لأن خطر حساسية التلامس مرتفع، ونفعه غير مثبت. والخطر أعلى عند الأطفال المصابين بالإكزيما التأتبية. لكن Lena تحتاج علاجاً، فأتحدث مع الطبيب." } },
      { id:"b", pfad:"falsch", variante:"b", weg:"hergestellt",
        text:{ de:"Ich stelle die Creme genau wie verordnet her.", en:"I make the cream as prescribed.", ar:"أحضّر الكريم كما كتبه الطبيب." } },
      { id:"c", pfad:"falsch", variante:"c", weg:"reduziert",
        text:{ de:"Ich stelle sie mit 2 % statt 5 % her.", en:"I make it with 2% instead of 5%.", ar:"أحضّرها بتركيز 2 % بدل 5 %." } },
      { id:"d", pfad:"ende", weg:"ohneAnruf",
        text:{ de:"Ich gebe das Rezept ohne Anruf zurück.", en:"I hand the prescription back, no call.", ar:"أعيد الوصفة للأب دون اتصال." } }
    ]
  },

  /* ---------- 3 · Arzt (Bild TELEFON) ---------- */
  arzt: {
    frage:{ de:"Was sage ich dem Arzt als Grund?", en:"What reason do I give the doctor?", ar:"ما السبب الذي أقوله للطبيب؟" },
    optionen: [
      { id:"a", richtig:true, text:{ de:"Bufexamac ist wegen Allergien bedenklich.", en:"Bufexamac is unsafe: contact allergies.", ar:"البوفيكساماك خطر لأنه يسبب حساسية جلدية." } },
      { id:"b", text:{ de:"Die Kasse bezahlt Bufexamac heute nicht mehr.", en:"The health insurer no longer pays for bufexamac.", ar:"التأمين الصحي (Krankenkasse) لم يعد يدفع ثمن البوفيكساماك." } },
      { id:"c", text:{ de:"Fünf Prozent sind für ein Kind zu hoch dosiert.", en:"Five percent is too strong a dose for a child.", ar:"تركيز خمسة في المئة عالٍ جداً على طفلة." } },
      { id:"d", text:{ de:"Die Creme ist heute leider nicht vorrätig.", en:"Sadly the cream is not in stock today.", ar:"للأسف لا يتوفر هذا الكريم عندنا اليوم." } }
    ],
    erkl:{
      de:"Der Grund ist die Sicherheit, nicht das Geld, nicht die Dosis und nicht der Lagerbestand. Eine Ausrede würde den Arzt das nächste Mal dasselbe verordnen lassen. Mit dem wahren Grund kann er die Therapie ändern.",
      en:"The reason is safety: not money, not the dose, not stock. An excuse would make the doctor prescribe the same thing next time. With the real reason he can change the treatment.",
      ar:"السبب هو السلامة، لا المال، ولا الجرعة، ولا المخزون. العذر يجعل الطبيب يصف الشيء نفسه في المرة القادمة، والسبب الحقيقي يتيح له أن يغيّر العلاج."
    },
    /* Einblendung nach jeder Antwort */
    antwort:{
      de:"„Das wusste ich nicht mehr. Danke. Ich verordne ein zugelassenes Präparat, der Vater kann das Rezept gleich abholen.“",
      en:"\"I had forgotten that. Thank you. I'll prescribe a licensed product; the father can collect the prescription right away.\"",
      ar:"«كنت قد نسيت ذلك. شكراً. سأصف مستحضراً مرخّصاً، ويمكن للأب أن يأخذ الوصفة الجديدة الآن.»"
    }
  },

  /* ---------- 4 · Doku (Karten wie die Etikett-Bausteine) ---------- */
  doku: {
    aufgabe:{ de:"Ich dokumentiere die Plausibilitätsprüfung. Was gehört hinein?", en:"I document the plausibility check. What belongs in it?", ar:"أوثّق فحص المعقولية (Plausibilitätsprüfung). ماذا يُكتب فيه؟" },
    karten: [
      { id:"k1", richtig:true, text:{ de:"Bedenklicher Stoff (AMK-Liste): Herstellung abgelehnt", en:"Questionable substance (AMK list): compounding refused", ar:"مادة مشكوك فيها (قائمة AMK): رُفض التحضير" } },
      { id:"k2", richtig:true, text:{ de:"Arzt telefonisch informiert, mit Datum und Uhrzeit", en:"Doctor informed by phone, with date and time", ar:"أُبلغ الطبيب هاتفياً، مع التاريخ والساعة" } },
      { id:"k3", richtig:true, text:{ de:"Ergebnis: Arzt verordnet ein Fertigarzneimittel", en:"Outcome: doctor prescribes a licensed product", ar:"النتيجة: الطبيب يصف مستحضراً مرخّصاً (Fertigarzneimittel)" } },
      { id:"f1", text:{ de:"Herstellung mit 2 % Bufexamac vereinbart", en:"Agreed to compound with 2% bufexamac", ar:"اتُّفق على التحضير بـBufexamac بتركيز 2 %" } },
      { id:"f2", text:{ de:"Vater wünscht die Creme trotzdem", en:"Father wants the cream anyway", ar:"الأب يريد الكريم رغم ذلك" } }
    ],
    erkl:{
      de:"Die Dokumentation zeigt, was geprüft, wer informiert und was entschieden wurde. Nur das, was wirklich geschah, gehört hinein.",
      en:"The record shows what was checked, who was informed and what was decided. Only what really happened belongs in it.",
      ar:"التوثيق يبيّن ما فُحص، ومن أُبلغ، وما تقرّر. ولا يُكتب فيه إلا ما حدث فعلاً."
    }
  },

  /* ---------- 5 · Eltern (Bild THEKE_GESPRAECH) ---------- */
  eltern: {
    frage:{ de:"Was sage ich dem Vater?", en:"What do I tell the father?", ar:"ماذا أقول للأب؟" },
    optionen: [
      { id:"a", richtig:true, text:{ de:"Ihr Arzt verschreibt eine sicherere Creme.", en:"The doctor will prescribe a safer one.", ar:"سيصف الطبيب كريماً أكثر أماناً." } },
      { id:"b", text:{ de:"Ihr Arzt hat hier leider einen Fehler gemacht.", en:"Your doctor made a mistake on this one.", ar:"الطبيب أخطأ في كتابة هذه الوصفة." } },
      { id:"c", text:{ de:"Diese Creme ist gefährlich für Ihr Kind.", en:"This cream is dangerous for your child.", ar:"هذا الكريم خطر حقيقي على ابنتك." } },
      { id:"d", text:{ de:"Kommen Sie morgen wieder, dann ist sie da.", en:"Come back tomorrow, it will be ready then.", ar:"تعال غداً وسيكون الكريم جاهزاً." } }
    ],
    erkl:{
      de:"Der Vater braucht eine klare, ruhige Auskunft und eine Lösung. Schuldzuweisung an den Arzt zerstört Vertrauen, Angst hilft Lena nicht, und eine Ausrede schiebt das Problem nur auf.",
      en:"The father needs clear, calm information and a solution. Blaming the doctor destroys trust, fear does not help Lena, and an excuse only postpones the problem.",
      ar:"الأب يحتاج معلومة واضحة هادئة، وحلاً. لوم الطبيب يهدم الثقة، والتخويف لا يفيد Lena، والعذر يؤجّل المشكلة فقط."
    },
    vater:{
      de:"„Gut, dass Sie nachgefragt haben. Dann hole ich das neue Rezept.“",
      en:"\"Good thing you checked. I'll go and get the new prescription.\"",
      ar:"«جيد أنك سألت. سأذهب لأحضر الوصفة الجديدة.»"
    }
  },
  endeRichtig:{
    de:"Kein Rezepturarzneimittel, aber die richtige Versorgung: Der Arzt ist informiert, Lena bekommt ein zugelassenes Präparat, die Prüfung ist dokumentiert.",
    en:"No compounded medicine, but the right care: the doctor is informed, Lena gets a licensed product, and the check is documented.",
    ar:"لم أحضّر شيئاً، لكن الرعاية صحيحة: الطبيب يعرف، وLena ستأخذ مستحضراً مرخّصاً، والفحص موثَّق."
  },

  falscherWeg:{
    hergestellt:{
      de:"Ich habe ein bedenkliches Arzneimittel hergestellt. Die Creme ist sauber gearbeitet, aber nach § 5 AMG nicht abgabefähig. Bei Lena kann Bufexamac eine Kontaktallergie auslösen, die wie eine Verschlechterung ihres Ekzems aussieht.",
      en:"I made a questionable medicine. The cream is well made, but under Section 5 of the German Medicines Act it may not be dispensed. In Lena, bufexamac can cause a contact allergy that looks like her eczema getting worse.",
      ar:"حضّرت دواءً مشكوكاً فيه. الكريم متقن الصنع، لكن صرفه لا يجوز بموجب المادة 5 من قانون الأدوية. وقد يسبب البوفيكساماك عند Lena حساسية تلامس تبدو كأن الإكزيما ساءت."
    },
    reduziert:{
      de:"Das Problem ist der Stoff, nicht die Konzentration. Auch 2 % Bufexamac bleibt bedenklich, und ich habe außerdem die Verordnung eigenmächtig geändert.",
      en:"The problem is the substance, not the strength. 2% bufexamac is still questionable, and I also changed the prescription on my own.",
      ar:"المشكلة في المادة، لا في التركيز. البوفيكساماك بتركيز 2 % يبقى مشكوكاً فيه، وفوق ذلك غيّرت الوصفة من عندي."
    },
    ohneAnruf:{
      de:"Die Ablehnung war richtig, aber Lena bleibt ohne Behandlung, und der Arzt erfährt nicht, warum. Beim nächsten Kind verordnet er wieder Bufexamac.",
      en:"Refusing was right, but Lena is left without treatment and the doctor never learns why. For the next child he will prescribe bufexamac again.",
      ar:"الرفض كان صحيحاً، لكن Lena بقيت بلا علاج، والطبيب لا يعرف السبب. ومع الطفل التالي سيصف البوفيكساماك من جديد."
    }
  },

  /* =====================================================================
     Werkbank NUR auf den falschen Wegen b und c (Brief §4), wie REZ_01:
     Wiegen, Fantaschale mit der Creme, Abfüllen, Etikett, Freigabe.
     Ohne Rechnen (die Sollwerte stehen fest), ohne Faktor, Säure, MCT.
  ===================================================================== */
  varianten: {
    b:{ ery:2.50, creme:47.50 },
    c:{ ery:1.00, creme:49.00 }
  },
  bestandteile: [
    { id:"ery",   name:"Bufexamac",      soll:2.50, korr:2.50, nk:2, tol:0.01, art:"pulver", etikett:"Bufexamac" },
    { id:"creme", name:"Basiscreme DAC", soll:null, ad:50.00, korr:47.50, korrFalsch:47.50, nk:2, tol:0.01, art:"creme", etikett:"Basiscreme DAC" }
  ],
  wiegen: {
    aufgabe:{ de:"Wiege alle Bestandteile ein.", en:"Weigh out all ingredients.", ar:"زِن كل المكونات." },   /* wie REZ_01 */
    erkl:{ /* wie REZ_01 */
      de:"Kleine Mengen gehören auf die Analysenwaage. Unter der Mindestlast ist eine Waage nicht genau genug.",
      en:"Small amounts go on the analytical balance. Below its minimum load, a balance is not accurate enough.",
      ar:"الكميات الصغيرة تُوزن على الميزان التحليلي (Analysenwaage). فإذا كانت الكمية أقل من الحد الأدنى للميزان، لا يكون الوزن دقيقاً."
    },
    tropfen:0.02, tropfenStreu:0.003, toleranz:0.05
  },
  herstellen: {
    anleitung:{ /* TECHNIK, nach Brief §4: Pulver mit wenig Creme anreiben, dann die Creme portionsweise */
      de:"Erst das Pulver mit einer kleinen Portion Creme anreiben, dann die übrige Creme portionsweise einarbeiten.",
      en:"First levigate the powder with a small portion of cream, then work in the rest of the cream in portions.",
      ar:"أفرك المسحوق أولاً مع قليل من الكريم، ثم أضيف باقي الكريم على دفعات وأخلط."
    },
    einmal:0.8,
    anreibenMitCreme:true
  },
  pruefen: {
    homogen:{ de:"homogen, freigeben zur Abfüllung", en:"homogeneous, release for filling", ar:"متجانس، أوافق على تعبئته" },   /* wie REZ_01 */
    nach:{ de:"Agglomerate, nachbearbeiten", en:"agglomerates, process further", ar:"فيه كتل، أعيد العمل عليه" },
    frage:{ de:"Ist die Creme homogen und frei von Agglomeraten?", en:"Is the cream homogeneous and free of agglomerates?", ar:"هل الكريم متجانس، وليس فيه أي كتل صغيرة؟" },
    fuellen:{ de:"Fülle die Creme in die Kruke und verschließe sie.", en:"Fill the cream into the jar and close it.", ar:"عبّئ الكريم في العلبة (Kruke) وأغلقها." },  /* TECHNIK */
    kruke:{ de:"Fülle die Creme in die Kruke und verschließe sie.", en:"Fill the cream into the jar and close it.", ar:"عبّئ الكريم في العلبة (Kruke) وأغلقها." },   /* TECHNIK */
    ladungen:3
  },
  protokoll: { charge:"R-@datum-01", titel:"Bufexamac-Creme 5 % · 50 g", titelC:"Bufexamac-Creme 2 % · 50 g" },
  apotheke:"Apotheke am Lindenplatz · Marktstraße 4 · 50667 Köln",
  etikett: {
    /* Brief §4: kein Fehler im Etikett, Haltbarkeit 6 Monate. Bausteine: TECHNIK */
    bausteine: [
      { id:"name",   text:"Für Lena Schulte" },
      { id:"zus",    text:"Bufexamac 2,50 g · Basiscreme DAC ad 50 g", text_c:"Bufexamac 1,00 g · Basiscreme DAC ad 50 g" },
      { id:"inhalt", text:"Inhalt: 50 g" },
      { id:"dos",    text:"Zur Anwendung auf der Haut · 2 x täglich dünn auftragen" },
      { id:"herg",   text:"Hergestellt am: @heute" },
      { id:"verw6",  text:"Verwendbar bis: @plus6m" },
      { id:"raum",   text:"Nicht über 25 °C lagern" },
      { id:"apo",    text:"@apotheke" }
    ],
    erkl:{ /* TECHNIK */
      de:"Das Etikett ist vollständig.",
      en:"The label is complete.",
      ar:"الملصق مكتمل."
    }
  },

  /* ---------- Fehler (Brief §6; Werkbank wie REZ_01, ohne Gewicht) ----------
     st = angezeigte Station. Richtiger Weg: 1 Rezept, 3 Arzt, 4 Doku, 5 Eltern.
     Werkbank (Wege b, c): Nummern wie REZ_01, zählen dort nicht. */
  fehler: {
    rezeptfeld:  { st:1, art:"voll", grund:"rezept.erkl" },
    arztGrund:   { st:3, art:"voll", grund:"arzt.erkl" },
    dokuFalle:   { st:4, art:"voll", grund:"doku.erkl" },
    dokuFehlt:   { st:4, art:"leicht", grund:"doku.erkl" },
    elternSatz:  { st:5, art:"voll", grund:"eltern.erkl" },
    mindestlast: { st:4, art:"voll", grund:"wiegen.erkl" },
    tara:        { st:4, art:"voll", grund:{ /* wie rez_01.js */
      de:"Ohne Tara wiegt die Waage das Gefäß mit. Die Einwaage im Protokoll stimmt dann nicht.",
      en:"Without taring, the balance weighs the container too. The weight in the record is then wrong.",
      ar:"إذا لم أصفّر الميزان (Tara)، يزن الوعاء مع المادة، فيكون الوزن (Einwaage) المكتوب في المحضر خاطئاً." } },
    instabil:    { st:4, art:"voll", grund:{ /* wie rez_01.js */
      de:"Bei offener Tür kommt die Anzeige nicht zur Ruhe. Übernommen wird nur ein stabiler Wert.",
      en:"With the door open the reading never settles. Only a stable value is accepted.",
      ar:"والباب مفتوح لا تثبت القراءة على الشاشة. ولا يُعتمد إلا الرقم الثابت." } },
    rueckgabe:   { st:4, art:"voll", grund:{ /* wie rez_01.js */
      de:"Was einmal entnommen ist, geht nicht zurück ins Vorratsgefäß. Sonst wird der Vorrat verunreinigt.",
      en:"Anything taken out never goes back into the stock container; it would contaminate the stock.",
      ar:"ما أُخرج من العلبة لا يُعاد إليها، وإلا تلوثت المادة كلها." } },
    offen:       { st:4, art:"leicht", grund:{ /* wie rez_02.js, ohne Stoffnamen */
      de:"Das Standgefäß wird nach der Entnahme gleich wieder verschlossen.",
      en:"The stock container is closed again right after use.",
      ar:"أغلق علبة المادة فور أن آخذ منها." } },
    toleranz:    { st:4, art:"voll", grund:{ /* wie rez_01.js */
      de:"Die Einwaage weicht um mehr als 5 % vom Sollwert ab.",
      en:"The weighed amount differs from the target by more than 5%.",
      ar:"الكمية التي وزنتها (Einwaage) تختلف عن الكمية المطلوبة بأكثر من 5 %." } },
    anreiben:    { st:5, art:"voll", grund:"herstellen.anleitung" },
    einmal:      { st:5, art:"voll", grund:"herstellen.anleitung" },
    homogen:     { st:6, art:"voll", grund:{ /* wie rez_01.js */
      de:"Die Creme zeigt Agglomerate. Sie wird nachbearbeitet, nicht abgefüllt.",
      en:"The cream shows agglomerates. It is processed further, not filled.",
      ar:"في الكريم كتل صغيرة. يجب أن أعيد خلطه، ولا أعبئه بهذه الحالة." } },
    unnoetig:    { st:6, art:"leicht", grund:{ /* wie rez_01.js */
      de:"Die Creme war bereits homogen.",
      en:"The cream was already homogeneous.",
      ar:"الكريم كان متجانساً من قبل." } },
    etikettFehlt:{ st:7, art:"leicht", grund:{ /* wie rez_01.js */
      de:"Auf dem Etikett fehlt eine Pflichtangabe.",
      en:"A required item is missing from the label.",
      ar:"معلومة إلزامية ناقصة على الملصق." } }
  },

  /* ---------- Punkte (Brief §2) ---------- */
  punkte: { rezept:40, plausi:40, arzt:40, doku:40, eltern:40 }
};
