/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["plan_03_rueckkehr"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* Pharma-Coach · Küche · Teamplan 03 · "Die Rückkehr"
   Konzept freigegeben von Ammar am 12.12.2026. Nur Daten, keine Logik.
   Bildpfade relativ zu game/. Punkte: gruen 10 · gelb 5 · rot 0; Stundenplan 40. Maximal 120.
   Neuer Schritt-Typ: "stundenplan" (siehe PLAN03_Technik_v001.md).
   Optionslängen nach PLAN §63: Spreizung je Frage und Sprache ≤ 30 %. */
window.PC_PLAN = window.PC_PLAN || {};
window.PC_PLAN["plan_03"] = {
  id: "plan_03",
  card: "assets/Team/PCG_CARD_PLAN03_v001.webp",
  title: { de: "Die Rückkehr", en: "The return", ar: "العودة" },
  maxPoints: 120,

  intro: {
    img: "assets/Team/PCG_SCN_PLAN03_A_ANRUF_v001.webp",
    text: {
      de: "Ich bin Filialleiter dieser Apotheke. Wie jemand nach langer Krankheit zurückkommt, plane ich.\n\nMontag, 7:30 Uhr. Karim ruft an. Sieben Wochen war er krankgeschrieben.\nKarim: „Meine Ärztin sagt, ich kann stufenweise wieder anfangen. Den Plan bringe ich mit.“",
      en: "I am the branch manager (Filialleiter) of this pharmacy. How someone comes back after a long illness is mine to plan.\n\nMonday, 7:30 a.m. Karim calls. He has been on sick leave for seven weeks.\nKarim: \"My doctor says I can start again step by step. I'll bring the plan.\"",
      ar: "أنا مدير هذا الفرع (Filialleiter). كيف يعود أحد بعد مرض طويل، هذا ما أخطط له أنا.\n\nالإثنين، 7:30. Karim يتصل. كان في إجازة مرضية سبعة أسابيع.\nKarim: «طبيبتي تقول إني أستطيع أن أعود تدريجياً. سأحضر الخطة معي.»"
    }
  },

  steps: [
    /* ---------- Teil 1 · Der Plan der Ärztin ---------- */
    {
      id: "plan_aerztin", type: "story",
      img: "assets/Team/PCG_CU_PLAN03_B_PLAN_v001.webp",
      planRows: [
        { de: "Woche 1 · 2 Stunden täglich", en: "Week 1 · 2 hours a day", ar: "الأسبوع 1 · ساعتان يومياً" },
        { de: "Woche 2 · 4 Stunden täglich", en: "Week 2 · 4 hours a day", ar: "الأسبوع 2 · 4 ساعات يومياً" },
        { de: "Woche 3 · 6 Stunden täglich", en: "Week 3 · 6 hours a day", ar: "الأسبوع 3 · 6 ساعات يومياً" },
        { de: "Woche 4 · volle Arbeitszeit", en: "Week 4 · full hours", ar: "الأسبوع 4 · دوام كامل" }
      ],
      text: {
        de: "Der Plan zur stufenweisen Wiedereingliederung: Die Ärztin legt fest, wie viel Karim arbeiten darf. Bis zum Ende des Plans bleibt er arbeitsunfähig, auch an den Tagen, an denen er hier ist.",
        en: "The plan for gradual return to work: the doctor sets how much Karim may work. Until the end of the plan he remains unfit for work, even on the days he is here.",
        ar: "خطة العودة التدريجية: الطبيبة تحدد كم يجوز لـ Karim أن يعمل. وحتى نهاية الخطة يبقى رسمياً عاجزاً عن العمل، حتى في الأيام التي يكون فيها هنا."
      }
    },

    /* ---------- Teil 2 · Das Angebot ---------- */
    {
      id: "angebot", type: "choice",
      img: "assets/Team/PCG_SCN_PLAN03_C_GESPRAECH_v001.webp",
      text: {
        de: "Karim sitzt in der Küche, den Becher mit dem hellblauen Streifen in beiden Händen. Sieben Wochen in den letzten zwölf Monaten: Was biete ich ihm an?",
        en: "Karim sits in the kitchen, holding the mug with the light blue band in both hands. Seven weeks within the last twelve months: what do I offer him?",
        ar: "Karim جالس في المطبخ، الفنجان ذو الشريط الأزرق الفاتح بين يديه. سبعة أسابيع خلال الأشهر الاثني عشر الأخيرة: ماذا أعرض عليه؟"
      },
      options: [
        { id: "a", grade: "green", points: 10,
          text: { de: "„Ich biete dir ein BEM-Gespräch an, du entscheidest.“", en: "\"I'm offering you a BEM meeting; it's your decision.\"", ar: "«أعرض عليك حديث BEM، والقرار لك.»" },
          result: { de: "Richtig. Wer innerhalb der letzten zwölf Monate länger als sechs Wochen arbeitsunfähig war, am Stück oder wiederholt, dem muss der Arbeitgeber ein Betriebliches Eingliederungsmanagement anbieten (§ 167 Abs. 2 SGB IX). Für Karim ist es freiwillig: Er muss ausdrücklich zustimmen.", en: "Correct. If someone has been unfit for work for more than six weeks within the last twelve months, in one stretch or repeatedly, the employer must offer workplace reintegration management, BEM (§ 167(2) SGB IX). For Karim it's voluntary: he has to agree expressly.", ar: "صحيح. من كان عاجزاً عن العمل أكثر من ستة أسابيع خلال الأشهر الاثني عشر الأخيرة، متصلة أو متفرقة، فعلى صاحب العمل أن يعرض عليه إدارة الإدماج في العمل BEM (§ 167 Abs. 2 SGB IX). وهي لـ Karim اختيارية: يجب أن يوافق صراحةً." } },
        { id: "b", grade: "red", points: 0,
          text: { de: "„Erzähl mir zuerst, was genau du eigentlich hattest.“", en: "\"First tell me what exactly it was that you actually had.\"", ar: "«أخبرني أولاً ماذا كان عندك بالضبط.»" },
          result: { de: "Die Diagnose geht mich nichts an. Im BEM muss niemand Angaben zu Diagnosen machen, und sie werden auch nicht eingefordert. Es geht um die Arbeit, nicht um die Krankheit.", en: "The diagnosis is none of my business. In BEM nobody has to disclose a diagnosis, and none is asked for. It's about the work, not the illness.", ar: "التشخيص ليس من شأني. في BEM لا يُطلب من أحد أن يذكر تشخيصه، ولا يُسأل عنه. الموضوع العمل، لا المرض." } },
        { id: "c", grade: "yellow", points: 5,
          text: { de: "„Komm einfach wieder, ein Gespräch brauchen wir nicht.“", en: "\"Just come back; we don't need any meeting at all.\"", ar: "«عُد فقط، لا نحتاج إلى أي حديث.»" },
          result: { de: "Freundlich gemeint, aber das Angebot ist meine Pflicht, nicht meine Wahl. Ob Karim es annimmt, entscheidet er.", en: "Kindly meant, but the offer is my duty, not my choice. Whether Karim accepts it is his decision.", ar: "النية طيبة، لكن العرض واجب عليّ لا خيار لي. وقبوله قرار Karim وحده." } }
      ]
    },

    /* ---------- Teil 3 · Karim ---------- */
    {
      id: "karim", type: "dialog",
      faces: {
        unsicher:       "assets/Team/PCG_CU_PLAN03_KARIM_UNSICHER_v001.webp",
        ungeduldig:     "assets/Team/PCG_CU_PLAN03_KARIM_UNGEDULDIG_v001.webp",
        zuversichtlich: "assets/Team/PCG_CU_PLAN03_KARIM_ZUVERSICHTLICH_v001.webp"
      },
      startFace: "ungeduldig",
      opening: {
        de: "Karim nimmt das Angebot an. Dann beugt er sich vor.\nKarim: „Ehrlich, ich fühl mich gut. Gib mir ab Montag wieder volle Schichten.“",
        en: "Karim accepts the offer. Then he leans forward.\nKarim: \"Honestly, I feel fine. Give me full shifts again from Monday.\"",
        ar: "Karim يقبل العرض. ثم يميل إلى الأمام.\nKarim: «بصراحة، أنا بخير. أعطني وردياتي الكاملة من الإثنين.»"
      },
      rounds: [
        { options: [
          { id: "a", grade: "green", points: 10, face: "zuversichtlich",
            line:  { de: "„Wir halten uns an den Plan deiner Ärztin.“", en: "\"We'll stick to your doctor's plan.\"", ar: "«نلتزم بخطة طبيبتك كما هي، خطوة بخطوة.»" },
            reply: { de: "Er lehnt sich zurück. „Na gut. Vier Wochen.“ Art und Umfang der Arbeit legt die Ärztin fest, nicht er und nicht ich.", en: "He leans back. \"All right. Four weeks.\" The doctor decides the kind and amount of work, not him and not me.", ar: "يسند ظهره. «حسناً. أربعة أسابيع.» نوع العمل ومقداره تحددهما الطبيبة، لا هو ولا أنا." } },
          { id: "b", grade: "red", points: 0, face: "ungeduldig",
            line:  { de: "„Wenn du dich fit fühlst, gern ab Montag voll.“", en: "\"If you feel fit, full shifts from Monday.\"", ar: "«إن كنت بخير، فالدوام الكامل من الإثنين.»" },
            reply: { de: "Er strahlt. Aber er ist noch arbeitsunfähig. Volle Schichten gegen den Plan der Ärztin gefährden seine Genesung, und ich trage dafür die Verantwortung.", en: "He beams. But he is still unfit for work. Full shifts against the doctor's plan put his recovery at risk, and I carry the responsibility.", ar: "يبتهج. لكنه ما زال عاجزاً عن العمل رسمياً. الدوام الكامل خلافاً لخطة الطبيبة يعرّض تعافيه للخطر، والمسؤولية عليّ." } },
          { id: "c", grade: "yellow", points: 5, face: "unsicher",
            line:  { de: "„Vollzeit geht nicht, du bist ja noch krank.“", en: "\"Full time is out; you're still ill.\"", ar: "«الدوام الكامل مستحيل، فأنت ما زلت مريضاً.»" },
            reply: { de: "Er sinkt zusammen. Richtig in der Sache, aber „krank“ klingt nach schwach. Der Plan der Ärztin wäre die bessere Begründung gewesen.", en: "He slumps. Right in substance, but \"ill\" sounds like \"weak\". The doctor's plan would have been the better reason.", ar: "ينكمش. الكلام صحيح، لكن كلمة «مريض» تبدو كأنها «ضعيف». خطة الطبيبة كانت تبريراً أفضل." } }
        ]},
        { prompt: { de: "Karim: „Und wer im Team erfährt, was ich hatte?“", en: "Karim: \"And who on the team gets to know what I had?\"", ar: "Karim: «ومن في الفريق سيعرف ما كان مرضي؟»" },
          options: [
          { id: "a", grade: "green", points: 10, face: "zuversichtlich",
            line:  { de: "„Niemand. Das bleibt bei dir, auch vor mir.“", en: "\"Nobody. It stays with you, even from me.\"", ar: "«لا أحد. يبقى عندك، حتى عني أنا.»" },
            reply: { de: "„Danke.“ Gesundheitsdaten aus dem BEM gehören in eine eigene, verschlossene Akte, nicht in die Personalakte und nicht in den Flurfunk.", en: "\"Thank you.\" Health data from BEM belong in a separate locked file, not in the personnel file and not in office gossip.", ar: "«شكراً.» بيانات الصحة من BEM مكانها ملف خاص مقفل، لا ملف الموظف ولا أحاديث الممرات." } },
          { id: "b", grade: "red", points: 0, face: "unsicher",
            line:  { de: "„Das Team sollte schon wissen, was los war.“", en: "\"The team ought to know what happened.\"", ar: "«الفريق يجب أن يعرف ما الذي حدث.»" },
            reply: { de: "Er schaut in seinen Becher. Was er hatte, entscheidet nur er, wem er es erzählt.", en: "He looks into his mug. Only he decides whom he tells what he had.", ar: "ينظر في فنجانه. ما كان عنده، هو وحده يقرر لمن يقوله." } },
          { id: "c", grade: "yellow", points: 5, face: "unsicher",
            line:  { de: "„Erzähl es ihnen selbst, dann ist es raus.“", en: "\"Tell them yourself; then it's out in the open.\"", ar: "«قل لهم بنفسك، فتنتهي القصة.»" },
            reply: { de: "Das klingt nach Freiheit, ist aber Druck. Er muss gar nichts erzählen.", en: "It sounds like freedom but it's pressure. He doesn't have to tell anyone anything.", ar: "يبدو حرية، لكنه ضغط. هو غير ملزم بأن يقول شيئاً." } }
        ]}
      ]
    },

    /* ---------- Teil 4 · Stundenplan (neuer Typ) ---------- */
    {
      id: "stunden", type: "stundenplan", points: 40,
      img: "assets/Team/PCG_SCN_PLAN03_D_TAFEL_v001.webp",
      text: {
        de: "Die Tafel für die nächsten vier Wochen. Ich trage Karims Stunden ein. Darunter: In Woche 3 hat Michael Urlaub und Emre ist Dienstag und Mittwoch auf Fortbildung. Wer ist an diesen zwei Tagen der zweite Apotheker?",
        en: "The board for the next four weeks. I enter Karim's hours. Below: in week 3 Michael is on leave and Emre is at a training course on Tuesday and Wednesday. Who is the second pharmacist on those two days?",
        ar: "لوحة الأسابيع الأربعة القادمة. أُدخل ساعات Karim. وتحتها: في الأسبوع 3 Michael في إجازة، وEmre في دورة يومي الثلاثاء والأربعاء. من الصيدلي الثاني في هذين اليومين؟"
      },
      weeks: [
        { id: 1, planMax: 2 }, { id: 2, planMax: 4 }, { id: 3, planMax: 6 }, { id: 4, planMax: 8 }
      ],
      days: { de: ["Mo", "Di", "Mi", "Do", "Fr"], en: ["Mon", "Tue", "Wed", "Thu", "Fri"], ar: ["إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة"] },
      hourOptions: [0, 2, 4, 6, 8],
      /* Startzustand: Karims Wunsch, überall 8 Stunden. */
      startHours: 8,
      gap: {
        week: 3, days: [1, 2],
        label: { de: "Woche 3 · zweiter Apotheker", en: "Week 3 · second pharmacist", ar: "الأسبوع 3 · الصيدلي الثاني" },
        options: [
          { id: "vertretung", grade: "green",
            name: { de: "Vertretung", en: "Locum", ar: "صيدلي بديل" } },
          { id: "emre",       grade: "yellow",
            name: { de: "Emre verschiebt", en: "Emre postpones", ar: "Emre يؤجل" } },
          { id: "karim",      grade: "red",
            name: { de: "Karim (6 Std.)", en: "Karim (6 h)", ar: "Karim (6 ساعات)" } }
        ]
      },
      checks: [
        { id: "plan", points: 20, partial: 10, regel: { plan: true },
          ok:          { de: "Karims Stunden folgen genau dem Plan der Ärztin.", en: "Karim's hours follow the doctor's plan exactly.", ar: "ساعات Karim تتبع خطة الطبيبة بالضبط." },
          partialText: { de: "Nirgends über dem Plan, aber an manchen Tagen darunter. Das bremst die Wiedereingliederung ohne Grund.", en: "Never above the plan, but below it on some days. That slows down the return for no reason.", ar: "لا تتجاوز الخطة أبداً، لكنها أقل منها في بعض الأيام. وهذا يبطئ العودة بلا سبب." },
          fail:        { de: "An mindestens einem Tag arbeitet Karim mehr, als die Ärztin erlaubt.", en: "On at least one day Karim works more than the doctor allows.", ar: "في يوم واحد على الأقل يعمل Karim أكثر مما تسمح به الطبيبة." } },
        { id: "nicht_besetzung", points: 10, regel: { lueckeOhne: "karim" },
          ok:   { de: "Karim ist an keinem Tag als zweiter Apotheker eingeplant.", en: "Karim is not planned as second pharmacist on any day.", ar: "Karim ليس الصيدلي الثاني في أي يوم." },
          fail: { de: "Karim ist als zweiter Apotheker eingeplant. Während der Wiedereingliederung ist er arbeitsunfähig, das Verhältnis begründet keine Arbeitspflicht. Und sechs Stunden decken keinen vollen Tag.", en: "Karim is planned as second pharmacist. During the gradual return he is unfit for work and the arrangement creates no duty to work. And six hours don't cover a full day.", ar: "Karim مخطط له صيدلياً ثانياً. خلال العودة التدريجية هو عاجز عن العمل رسمياً، ولا التزام عليه بالعمل. ثم إن ست ساعات لا تغطي يوماً كاملاً." } },
        { id: "luecke", points: 10, partial: 5,
          regel: { lueckeAlle: "vertretung" }, teil: { alle: [ { lueckeVoll: true }, { lueckeOhne: "karim" }, { lueckeMit: "emre" } ] },
          ok:          { de: "Die Lücke in Woche 3 ist mit einer Vertretung geschlossen.", en: "The gap in week 3 is closed with a locum.", ar: "الثغرة في الأسبوع 3 سُدّت بصيدلي بديل." },
          partialText: { de: "Emre verschiebt seine Fortbildung. Das geht, kostet aber ihn etwas, das ihm zusteht.", en: "Emre postpones his training. It works, but it costs him something he's entitled to.", ar: "Emre يؤجل دورته. هذا ممكن، لكنه يكلفه شيئاً من حقه." },
          fail:        { de: "Die Lücke ist nicht sauber geschlossen.", en: "The gap is not properly closed.", ar: "الثغرة لم تُسدّ كما يجب." } }
      ]
    },

    /* ---------- Teil 5 · Notdienst ---------- */
    {
      id: "notdienst", type: "choice",
      img: "assets/Team/PCG_SCN_PLAN03_H_NOTDIENST_v001.webp",
      text: {
        de: "Am Samstag in Woche 2 hat die Apotheke Notdienst, 24 Stunden. Wer übernimmt ihn?",
        en: "On Saturday of week 2 the pharmacy has 24-hour emergency duty. Who takes it?",
        ar: "يوم السبت في الأسبوع 2 على الصيدلية مناوبة 24 ساعة. من يتولاها؟"
      },
      options: [
        { id: "a", grade: "green", points: 10,
          text: { de: "Emre Yıldız", en: "Emre Yıldız", ar: "Emre Yıldız" },
          result: { de: "Emre übernimmt. Er hat danach die vorgeschriebene Ruhezeit, der Plan trägt.", en: "Emre takes it. He then gets the prescribed rest period, and the plan holds.", ar: "Emre يتولاها. ثم يأخذ فترة الراحة المقررة، والخطة صامدة." } },
        { id: "b", grade: "red", points: 0,
          text: { de: "Karim Nasser", en: "Karim Nasser", ar: "Karim Nasser" },
          result: { de: "In Woche 2 darf Karim vier Stunden am Tag arbeiten. Ein 24-Stunden-Dienst allein in der Nacht liegt außerhalb jedes Wiedereingliederungsplans.", en: "In week 2 Karim may work four hours a day. A 24-hour duty alone at night lies outside any return-to-work plan.", ar: "في الأسبوع 2 يجوز لـ Karim أن يعمل أربع ساعات يومياً. ومناوبة 24 ساعة وحيداً في الليل خارج أي خطة عودة تدريجية." } },
        { id: "c", grade: "green", points: 10,
          text: { de: "Ich selbst", en: "I'll do it", ar: "أنا، المدير" },
          result: { de: "Ich übernehme. Genauso richtig wie Emre, solange ich danach die Ruhezeit einhalte.", en: "I take it. Just as right as Emre, as long as I keep the rest period afterwards.", ar: "أتولاها بنفسي. صحيح مثل Emre تماماً، ما دمت ألتزم بالراحة بعدها." } }
      ]
    },

    /* ---------- Teil 6 · Was sage ich dem Team? ---------- */
    {
      id: "team", type: "choice",
      img: "assets/Team/PCG_SCN_PLAN03_G_TEAM_v001.webp",
      text: {
        de: "Emre und Michael fragen in der Küche, was mit Karim ist. Was sage ich?",
        en: "Emre and Michael ask in the kitchen what's going on with Karim. What do I say?",
        ar: "Emre وMichael يسألان في المطبخ عن Karim. ماذا أقول؟"
      },
      options: [
        { id: "a", grade: "green", points: 10,
          text: { de: "„Karim kommt schrittweise zurück. Mehr gibt es nicht.“", en: "\"Karim is coming back step by step. That's all.\"", ar: "«Karim يعود تدريجياً. هذا كل ما هناك.»" },
          result: { de: "Das Team erfährt, was es für die Planung braucht: wann Karim da ist. Alles andere gehört Karim.", en: "The team learns what it needs for planning: when Karim is here. Everything else belongs to Karim.", ar: "الفريق يعرف ما يحتاجه للتخطيط: متى يكون Karim موجوداً. وكل ما عدا ذلك ملك Karim." } },
        { id: "b", grade: "red", points: 0,
          text: { de: "„Ich erkläre euch kurz, was Karim eigentlich hatte.“", en: "\"Let me briefly explain what Karim actually had.\"", ar: "«سأشرح لكم باختصار ماذا كان عند Karim.»" },
          result: { de: "Selbst wenn ich es wüsste: Gesundheitsdaten eines Mitarbeiters gebe ich nicht weiter. Das ist ein Datenschutzverstoß, und Karims Vertrauen ist danach weg.", en: "Even if I knew: I don't pass on an employee's health data. That's a data protection breach, and Karim's trust would be gone.", ar: "حتى لو كنت أعرف: لا أنقل بيانات صحة موظف. هذه مخالفة لحماية البيانات، وتذهب بعدها ثقة Karim." } },
        { id: "c", grade: "yellow", points: 5,
          text: { de: "„Fragt ihn am besten selbst, wenn ihr es wissen wollt.“", en: "\"Best ask him yourselves if you want to know.\"", ar: "«اسألوه أنتم إن أردتم أن تعرفوا.»" },
          result: { de: "Damit schicke ich die Neugier direkt zu Karim. Besser: klar sagen, dass es Karims Sache ist.", en: "That sends the curiosity straight to Karim. Better: say clearly that it's Karim's business.", ar: "هكذا أوجّه الفضول مباشرة إلى Karim. الأفضل أن أقول بوضوح إنه شأنه هو." } }
      ]
    },

    /* ---------- Teil 7 · Die Wochen (Erzählung) ---------- */
    {
      id: "woche1", type: "story",
      img: "assets/Team/PCG_SCN_PLAN03_E_ERSTER_TAG_v001.webp",
      text: {
        de: "Woche 1, Montag, 8:00 Uhr. Karim zieht den Kittel an. Michael winkt ihm zu.",
        en: "Week 1, Monday, 8 a.m. Karim puts on his white coat. Michael waves to him.",
        ar: "الأسبوع 1، الإثنين، 8:00. Karim يلبس معطفه. Michael يلوّح له."
      }
    },
    {
      id: "zehn_uhr", type: "story",
      img: "assets/Team/PCG_SCN_PLAN03_F_ZEHN_UHR_v001.webp",
      text: {
        de: "10:00 Uhr. Karim geht, mitten im Betrieb, und schaut ein wenig schuldbewusst. Emre und Michael nicken ihm zu. Der Plan rechnet nicht mit ihm, darum fehlt er niemandem.",
        en: "10 a.m. Karim leaves in the middle of the rush, looking a little guilty. Emre and Michael nod to him. The plan doesn't count on him, so nobody is short.",
        ar: "10:00. Karim يغادر وسط الزحمة، ويبدو عليه شيء من الذنب. Emre وMichael يومئان له. الخطة لا تعتمد عليه، فلا أحد يشعر بغيابه."
      }
    },
    {
      id: "woche4", type: "story",
      img: "assets/Team/PCG_SCN_PLAN03_I_VOLLZEIT_v001.webp",
      text: {
        de: "Woche 4. Karim steht den ganzen Tag am HV-Tisch und berät, als wäre er nie weg gewesen.",
        en: "Week 4. Karim spends the whole day at the counter advising customers as if he had never been away.",
        ar: "الأسبوع 4. Karim عند طاولة البيع طوال اليوم يقدّم الاستشارة، كأنه لم يغب قط."
      }
    },

    /* ---------- Teil 8 · Systemkarten ---------- */
    {
      id: "system", type: "cards", pick: 3,
      text: {
        de: "Damit die nächste Rückkehr genauso gut läuft: Welche drei Regeln gelten bei uns?",
        en: "So that the next return goes just as well: which three rules apply here?",
        ar: "حتى تسير العودة القادمة بالجودة نفسها: أيّ ثلاث قواعد نعتمد؟"
      },
      cards: [
        { id: 1, good: true, points: 10,
          text: { de: "BEM nachweisbar anbieten: Ziele, Freiwilligkeit, welche Daten, wer beteiligt ist.", en: "Offer BEM in a provable way: aims, voluntariness, which data, who takes part.", ar: "عرض BEM بطريقة يمكن إثباتها: الأهداف، والاختيارية، وأي بيانات تُجمع، ومن يشارك." },
          why:  { de: "Das Angebot ist Pflicht und muss sich nachweisen lassen, eine feste Form schreibt das Gesetz nicht vor. Ordentlich ist es nur, wenn es Ziele, Freiwilligkeit, die erhobenen Daten und die möglichen Beteiligten nennt; Karim kann eine Vertrauensperson mitbringen.", en: "The offer is mandatory and must be provable; the law prescribes no fixed form. It is only proper if it names the aims, voluntariness, the data collected and who may take part; Karim may bring a person he trusts.", ar: "العرض واجب ويجب أن يمكن إثباته، ولا يفرض القانون له شكلاً محدداً. ولا يكون صحيحاً إلا إذا ذكر الأهداف، والاختيارية، والبيانات التي تُجمع، ومن قد يشارك، ويحق لـ Karim أن يصطحب شخصاً يثق به." } },
        { id: 2, good: true, points: 10,
          text: { de: "BEM-Akte getrennt von der Personalakte, verschlossen.", en: "BEM file separate from personnel file, locked.", ar: "ملف BEM منفصل عن ملف الموظف، ومقفل." },
          why:  { de: "In die Personalakte gehören nur das Angebot, Karims Zu- oder Absage und die vereinbarten Maßnahmen, keine Gesundheitsdaten, keine Gesprächsinhalte, keine Diagnosen.", en: "Only the offer, Karim's acceptance or refusal and the agreed measures go into the personnel file: no health data, no content of the talks, no diagnoses.", ar: "في ملف الموظف لا يدخل إلا العرض، وقبول Karim أو رفضه، والإجراءات المتفق عليها: لا بيانات صحية، ولا مضمون الأحاديث، ولا تشخيصات." } },
        { id: 3, good: true, points: 10,
          text: { de: "Den Dienstplan so bauen, dass er ohne Rückkehrer trägt.", en: "Build the rota so it holds without the returner.", ar: "بناء جدول الدوام بحيث يصمد بلا العائد." },
          why:  { de: "Während der Wiedereingliederung besteht keine Arbeitspflicht. Jede Stunde des Rückkehrers ist ein Plus, keine Stütze.", en: "During the gradual return there is no duty to work. Every hour of the returner is a bonus, not a pillar.", ar: "خلال العودة التدريجية لا التزام بالعمل. كل ساعة من العائد زيادة، لا عمود." } },
        { id: 4, good: false, points: 0,
          text: { de: "Die Diagnose kurz im Teamprotokoll festhalten.", en: "Note the diagnosis briefly in the team minutes.", ar: "تسجيل التشخيص باختصار في محضر الفريق." },
          why:  { de: "Gesundheitsdaten im Teamprotokoll sind ein Datenschutzverstoß und lesbar für alle.", en: "Health data in team minutes are a data protection breach and readable by everyone.", ar: "البيانات الصحية في محضر الفريق مخالفة لحماية البيانات ومقروءة للجميع." } },
        { id: 5, good: false, points: 0,
          text: { de: "Rückkehr erst, wenn wieder hundert Prozent gehen.", en: "Return only once a hundred percent is possible.", ar: "العودة فقط حين يصبح العمل الكامل ممكناً." },
          why:  { de: "Genau dafür gibt es die stufenweise Wiedereingliederung: schrittweise zurück statt alles oder nichts.", en: "That's exactly what gradual return is for: step by step instead of all or nothing.", ar: "لهذا بالذات وُجدت العودة التدريجية: خطوة بخطوة بدل الكل أو لا شيء." } },
        { id: 6, good: false, points: 0,
          text: { de: "Rückkehrgespräch nutzen, um Fehlzeiten zu belegen.", en: "Use the return talk to document absence days.", ar: "استغلال حديث العودة لتوثيق الغيابات." },
          why:  { de: "Wer das BEM als Werkzeug gegen den Mitarbeiter nutzt, zerstört genau das Vertrauen, das es braucht.", en: "Using BEM as a tool against the employee destroys exactly the trust it needs.", ar: "من يستعمل BEM أداةً ضد الموظف يهدم الثقة التي يحتاجها بالذات." } }
      ]
    }
  ],

  epilogue: {
    img: "assets/Team/PCG_SCN_PLAN03_J_KAFFEE_v001.webp",
    text: {
      de: "Freitag, Woche 4, Feierabend. Karim stößt mit mir an, der Becher mit dem hellblauen Streifen klingt gegen meinen.",
      en: "Friday of week 4, end of the day. Karim clinks mugs with me; the one with the light blue band rings against mine.",
      ar: "الجمعة، الأسبوع 4، نهاية الدوام. Karim يرفع فنجانه نحوي، ويرنّ الفنجان ذو الشريط الأزرق الفاتح بفنجاني."
    }
  },
  summary: {
    img: "assets/Team/PCG_CU_PLAN03_K_ORDNER_v001.webp",
    heading: { de: "Was ich als Filialleiter gelernt habe", en: "What I learned as branch manager", ar: "ما تعلّمته كمدير فرع" },
    points: [
      { de: "Über sechs Wochen arbeitsunfähig in den letzten zwölf Monaten: Das BEM-Angebot ist meine Pflicht, die Teilnahme Karims Entscheidung.", en: "More than six weeks unfit for work in the last twelve months: offering BEM is my duty, taking part is Karim's decision.", ar: "أكثر من ستة أسابيع عجز عن العمل خلال الأشهر الاثني عشر الأخيرة: عرض BEM واجبي، والمشاركة قرار Karim." },
      { de: "Während der stufenweisen Wiedereingliederung bleibt er arbeitsunfähig. Der Plan muss ohne ihn tragen.", en: "During the gradual return he remains unfit for work. The plan has to hold without him.", ar: "خلال العودة التدريجية يبقى عاجزاً عن العمل رسمياً. والخطة يجب أن تصمد بدونه." },
      { de: "Die Diagnose gehört ihm. Im BEM wird sie nicht abgefragt, und sie kommt nie in die Personalakte.", en: "The diagnosis is his. BEM doesn't ask for it, and it never goes into the personnel file.", ar: "التشخيص ملكه. لا يُسأل عنه في BEM، ولا يدخل ملف الموظف أبداً." }
    ],
    source: "SGB IX § 167 · https://www.gesetze-im-internet.de/sgb_9_2018/__167.html · SGB V § 74 · https://www.gesetze-im-internet.de/sgb_5/__74.html"
  }
};
