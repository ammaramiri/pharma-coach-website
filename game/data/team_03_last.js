/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["team_03_last"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* Pharma-Coach · Küche · Teamgespräch 03 · "Der Unersetzliche"
   Konzept freigegeben von Ammar am 21.11.2026. Nur Daten, keine Logik.
   Bildpfade relativ zu game/. Punkte: gruen 10 · gelb 5 · rot 0. Maximal 170.
   Neue Schritt-Typen gegenüber team_01: "evidence", "aufgabentafel" und "timeskip" (nicht "board": das ist die Plantafel von PLAN01).
   Logik und Auswertung: siehe TEAM03_Technik_v001.md. */
window.PC_TEAM = window.PC_TEAM || {};
window.PC_TEAM["team_03"] = {
  id: "team_03",
  card: "assets/Team/PCG_CARD_TEAM03_v001.webp",
  title: { de: "Der Unersetzliche", en: "The Man Who Never Says No", ar: "الموظف الذي لا غنى عنه" },
  maxPoints: 170,

  intro: {
    img: "assets/Team/PCG_SCN_TEAM03_A_EMRE_ANGEBOT_v001.webp",
    text: {
      de: "Ich bin Filialleiter dieser Apotheke. Wer im Team was trägt, entscheide ich.\n\nDonnerstag, 17:10 Uhr. Ich komme in die Küche. Emre sitzt allein am Tisch, sein Kaffee ist kalt, das Handy liegt vor ihm. Er schaut auf.\nEmre: „Hast du kurz Zeit? Ich habe ein Angebot von einer anderen Apotheke.“",
      en: "I am the branch manager (Filialleiter) of this pharmacy. Who carries what in the team is my decision.\n\nThursday, 5:10 p.m. I walk into the kitchen. Emre is sitting alone at the table, his coffee has gone cold, his phone lies in front of him. He looks up.\nEmre: \"Have you got a minute? I've had an offer from another pharmacy.\"",
      ar: "أنا مدير هذا الفرع (Filialleiter)، وأنا الذي يقرر من يتولى أي عمل في الفريق.\n\nيوم الخميس، الساعة 17:10. أدخل المطبخ، فأجد Emre جالساً وحده إلى الطاولة، قهوته بردت، وهاتفه أمامه. يرفع رأسه ويقول:\nEmre: «هل عندك دقيقة؟ جاءني عرض عمل من صيدلية أخرى.»"
    }
  },

  steps: [
    /* ---------- Teil 1 · Emre · Gesicht reagiert ---------- */
    {
      id: "emre", type: "dialog",
      faces: {
        erschoepft:  "assets/Team/PCG_CU_TEAM03_EMRE_ERSCHOEPFT_v001.webp",
        zu:          "assets/Team/PCG_CU_TEAM03_EMRE_ZU_v001.webp",
        offen:       "assets/Team/PCG_CU_TEAM03_EMRE_OFFEN_v001.webp",
        erleichtert: "assets/Team/PCG_CU_TEAM03_EMRE_ERLEICHTERT_v001.webp"
      },
      startFace: "erschoepft",
      opening: {
        de: "Ich setze mich ihm gegenüber. Er reibt sich den Nacken und wartet, was ich sage.",
        en: "I sit down opposite him. He rubs his neck and waits for what I'll say.",
        ar: "أجلس مقابله. يفرك رقبته، وينتظر ماذا سأقول."
      },
      rounds: [
        { options: [
          { id: "a", grade: "green", points: 10, face: "offen",
            line:  { de: "„Erst will ich verstehen, was dich so weit gebracht hat.“", en: "\"First I want to understand what brought you to this point.\"", ar: "«أريد أولاً أن أفهم ما الذي أوصلك إلى هنا.»" },
            reply: { de: "Er atmet aus. „Seit Monaten bin ich der Einzige für die Rezeptur und das QMS. Dazu die Touren, die Notdienst-Tausche, die Retax-Einsprüche. Freitags gehe ich um halb acht. Niemand fragt.“", en: "He breathes out. \"For months I've been the only one doing compounding and the QMS. Plus the delivery routes, the on-call swaps, the claw-back appeals. On Fridays I leave at half past seven. Nobody asks.\"", ar: "يتنهد ويقول: «منذ أشهر وأنا وحدي المسؤول عن مكان التحضير (Rezeptur) ونظام إدارة الجودة (QMS). وفوق ذلك جولات التوصيل، وتبديل دوامات المناوبة (Notdienst)، والاعتراضات (Einspruch) على خصومات التأمين (Retax). يوم الجمعة أخرج في السابعة والنصف مساءً. ولا أحد يسأل عني.»" } },
          { id: "b", grade: "red", points: 0, face: "zu",
            line:  { de: "„Wie viel bieten sie? Ich rede mit dem Chef über Gehalt.“", en: "\"How much are they offering? I'll talk to the owner about pay.\"", ar: "«كم يعرضون عليك؟ سأكلّم المالك بخصوص راتبك.»" },
            reply: { de: "„Darum geht es nicht.“ Er verschränkt die Arme. Über das Gehalt entscheidet ohnehin der Inhaber, nicht ich, und das weiß er.", en: "\"That's not the point.\" He crosses his arms. Pay is decided by the owner anyway, not by me, and he knows it.", ar: "«المسألة ليست مسألة مال.» ويعقد ذراعيه. ثم إن الراتب يقرره صاحب الصيدلية لا أنا، وهو يعرف ذلك." } },
          { id: "c", grade: "yellow", points: 5, face: "zu",
            line:  { de: "„Ohne dich läuft hier nichts, du kannst jetzt nicht gehen.“", en: "\"Nothing works here without you, you can't leave now.\"", ar: "«بدونك لا يسير شيء هنا، لا يمكنك أن تذهب الآن.»" },
            reply: { de: "„Genau das ist das Problem.“", en: "\"That's exactly the problem.\"", ar: "«وهذه بالضبط هي المشكلة.»" } }
        ]},
        { options: [
          { id: "a", grade: "green", points: 10, face: "erleichtert",
            line:  { de: "„Das ist mein Fehler. Gib mir eine Woche, ich verteile neu.“", en: "\"My mistake. Give me a week, I'll redistribute the work.\"", ar: "«هذا خطئي أنا. أعطني أسبوعاً وأعيد توزيع العمل.»" },
            reply: { de: "„Eine Woche. Okay.“ Zum ersten Mal lehnt er sich zurück.", en: "\"A week. Okay.\" For the first time he leans back.", ar: "«أسبوع. حسناً.» ولأول مرة يرجع بظهره إلى الكرسي مرتاحاً." } },
          { id: "b", grade: "yellow", points: 5, face: "zu",
            line:  { de: "„Warum hast du nie Nein gesagt? Du hättest es mir sagen müssen.“", en: "\"Why did you never say no? You should have told me earlier.\"", ar: "«لماذا لم تقل لا أبداً؟ كان عليك أن تخبرني.»" },
            reply: { de: "„Weil sonst niemand da war. Jetzt bin ich schuld?“", en: "\"Because there was nobody else. So now it's my fault?\"", ar: "«لأنه لم يكن هناك أحد غيري. والآن صار الذنب ذنبي؟»" } },
          { id: "c", grade: "red", points: 0, face: "zu",
            line:  { de: "„So ist Apotheke eben, Überstunden gehören bei uns dazu.“", en: "\"That's pharmacy, overtime just comes with the job here.\"", ar: "«هكذا هي الصيدلية، الساعات الإضافية جزء من عملنا.»" },
            reply: { de: "Er nickt langsam und schaut wieder auf sein Handy.", en: "He nods slowly and looks back down at his phone.", ar: "يهز رأسه ببطء، ويعود ينظر إلى هاتفه." } }
        ]}
      ]
    },

    /* ---------- Teil 2 · Belege · zwei von vier antippen ---------- */
    {
      id: "belege", type: "evidence", pick: 2,
      text: {
        de: "Am Abend gehe ich die Unterlagen durch. Welche zwei Befunde verletzen ein Gesetz, für das ich als Filialleiter geradestehe?",
        en: "In the evening I go through the records. Which two findings break a law that I, as branch manager, am answerable for?",
        ar: "في المساء أراجع الأوراق. أي أمرين من هذه الأمور يخالفان القانون، وأنا بصفتي مدير الفرع مسؤول عن تطبيقه؟"
      },
      items: [
        { id: 1, good: true, points: 10,
          img: "assets/Team/PCG_CU_TEAM03_B_ZEITERFASSUNG_v001.webp",
          overlay: "zeiterfassung",
          label: { de: "Zeiterfassung der letzten vier Wochen", en: "Time records for the last four weeks", ar: "سجل ساعات العمل في آخر أربعة أسابيع" },
          why: { de: "An zwei Freitagen je 10,5 Stunden. Über zehn Stunden pro Werktag ist auch mit Ausgleich nicht erlaubt (§ 3 ArbZG). Und die Stunden über acht muss der Arbeitgeber aufzeichnen (§ 16 Abs. 2 ArbZG).", en: "10.5 hours on each of two Fridays. More than ten hours per working day is not allowed even with compensation (§ 3 ArbZG). And the employer must record the hours above eight (§ 16(2) ArbZG).", ar: "عمل 10,5 ساعة في يومَي جمعة. والعمل أكثر من عشر ساعات في اليوم ممنوع، حتى لو عُوِّض لاحقاً (§ 3 ArbZG). والساعات التي تزيد على ثماني ساعات يجب على صاحب العمل أن يسجلها (§ 16 Abs. 2 ArbZG)." } },
        { id: 2, good: true, points: 10,
          img: "assets/Team/PCG_SCN_TEAM03_C_EMRE_STEHEND_v001.webp",
          label: { de: "Mittagspause im Stehen an der Rezeptur, sonst keine Pause eingetragen", en: "Lunch standing at the compounding bench, no other break recorded", ar: "يأكل غداءه واقفاً عند طاولة التحضير (Rezeptur)، ولا استراحة أخرى مسجلة" },
          why: { de: "Essen und gleichzeitig dokumentieren ist keine Pause. Ab mehr als sechs Stunden Arbeit sind mindestens 30 Minuten im Voraus feststehende Ruhepause Pflicht, ab mehr als neun Stunden 45 Minuten (§ 4 ArbZG). An seinen langen Tagen sind es also 45.", en: "Eating while documenting is not a break. For more than six hours of work, a rest break of at least 30 minutes, fixed in advance, is mandatory, and 45 minutes for more than nine hours (§ 4 ArbZG). On his long days that means 45.", ar: "أن يأكل ويكتب التوثيق في الوقت نفسه ليس استراحة. فمن يعمل أكثر من ست ساعات تجب له استراحة لا تقل عن 30 دقيقة يُحدَّد وقتها مسبقاً، ومن يعمل أكثر من تسع ساعات تجب له 45 دقيقة (§ 4 ArbZG). أي أن أيامه الطويلة تحتاج 45 دقيقة." } },
        { id: 3, good: false, points: 0,
          img: "assets/Team/PCG_SCN_TEAM03_D_EMRE_ABEND_v001.webp",
          label: { de: "Emre abends allein in der Rezeptur", en: "Emre alone in compounding in the evening", ar: "Emre يعمل وحده في مكان التحضير (Rezeptur) مساءً" },
          why: { de: "Ein Alarmzeichen, aber für sich allein kein Gesetzesverstoß. Der Verstoß steckt in den Stunden, die dieser Abend auf der Zeiterfassung ergibt.", en: "A warning sign, but not a breach of law on its own. The breach lies in the hours this evening adds to the time records.", ar: "هذه علامة خطر، لكنها وحدها ليست مخالفة للقانون. المخالفة في عدد الساعات التي يصل إليها يوم عمله بسبب هذا المساء." } },
        { id: 4, good: false, points: 0,
          img: "assets/Team/PCG_CU_TEAM03_K_BESTELLFEHLER_v001.webp",
          label: { de: "Emres Bestellfehler von letzter Woche", en: "Emre's ordering mistake from last week", ar: "خطأ Emre في طلبية الأسبوع الماضي" },
          why: { de: "Kein Gesetzesverstoß, und vor allem keine Ursache: Der Fehler ist die Folge der Überlastung. Wer ihn als Beleg gegen Emre nimmt, dreht Ursache und Wirkung um.", en: "Not a breach of law, and above all not a cause: the mistake is a result of the overload. Using it as evidence against Emre turns cause and effect upside down.", ar: "هذا ليس مخالفة للقانون، والأهم أنه ليس سبب المشكلة: الخطأ نتيجة لكثرة العمل عليه. ومن يستعمله دليلاً ضد Emre يخلط بين السبب والنتيجة." } }
      ],
      overlays: {
        zeiterfassung: {
          weeks: ["KW 44", "KW 45", "KW 46", "KW 47"],
          days: { de: ["Mo", "Di", "Mi", "Do", "Fr", "Sa"], en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ar: ["الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"] },
          hours: [
            ["9,0", "8,5", "–",   "9,0", "9,5",  "5,0"],
            ["9,0", "9,0", "8,5", "–",   "10,5", "5,0"],
            ["8,5", "9,5", "9,0", "9,0", "9,5",  "–"  ],
            ["9,0", "9,0", "–",   "9,5", "10,5", "5,0"]
          ],
          highlight: [[1, 4], [3, 4]]
        }
      }
    },

    /* ---------- Teil 3 · Karim ---------- */
    {
      id: "karim", type: "dialog",
      faces: {
        gekraenkt:    "assets/Team/PCG_CU_TEAM03_KARIM_GEKRAENKT_v001.webp",
        nachdenklich: "assets/Team/PCG_CU_TEAM03_KARIM_NACHDENKLICH_v001.webp"
      },
      startFace: "gekraenkt",
      opening: {
        de: "Am nächsten Morgen bitte ich Karim in die Küche. Er ahnt, worum es geht.\nKarim: „Du willst mir also noch Arbeit geben. Meine Jahre in der Rezeptur habe ich hinter mir.“",
        en: "The next morning I ask Karim into the kitchen. He suspects what this is about.\nKarim: \"So you want to give me more work. I've done my years in compounding.\"",
        ar: "في صباح اليوم التالي أطلب من Karim أن يأتي إلى المطبخ. يفهم الموضوع قبل أن أتكلم.\nKarim: «تريد أن تعطيني عملاً إضافياً إذن. سنوات عملي في مكان التحضير (Rezeptur) انتهت.»"
      },
      rounds: [
        { options: [
          { id: "a", grade: "green", points: 10, face: "nachdenklich",
            line:  { de: "„Keine Zusatzarbeit: Ich brauche dich, um Michael anzulernen.“", en: "\"Not extra work: I need you to train Michael in compounding.\"", ar: "«ليس عملاً إضافياً: أحتاجك لتدرّب Michael على التحضير.»" },
            reply: { de: "„Michael beibringen …“ Er reibt sich das Kinn. „Das ist etwas anderes.“", en: "\"Teach Michael ...\" He rubs his chin. \"That's something else.\"", ar: "«أعلّم Michael...» يفرك ذقنه. «هذا أمر مختلف.»" } },
          { id: "b", grade: "red", points: 0, face: "gekraenkt",
            line:  { de: "„Jeder muss jetzt mitziehen, auch du mit deinen vielen Jahren.“", en: "\"Everyone has to pull their weight now, you included.\"", ar: "«الكل يجب أن يساعد الآن، وأنت منهم مهما كانت سنواتك هنا.»" },
            reply: { de: "„Ich ziehe seit sechsundzwanzig Jahren mit.“ Er steht auf.", en: "\"I've been pulling my weight for twenty-six years.\" He stands up.", ar: "«أنا أساعد منذ ست وعشرين سنة.» ثم يقف." } },
          { id: "c", grade: "yellow", points: 5, face: "gekraenkt",
            line:  { de: "„Dann übernimm wenigstens die Retax-Einsprüche von Emre.“", en: "\"Then at least take Emre's claw-back appeals off his desk now.\"", ar: "«إذن تولَّ على الأقل اعتراضات (Einspruch) خصومات التأمين عن Emre.»" },
            reply: { de: "„Den Papierkram, den keiner will. Danke.“", en: "\"The paperwork nobody wants. Thanks.\"", ar: "«الأوراق التي لا يريدها أحد. شكراً لك.»" } }
        ]},
        { options: [
          { id: "a", grade: "green", points: 10, face: "nachdenklich",
            line:  { de: "„Dann siehst du seine Fehler, bevor ein Patient sie sieht.“", en: "\"Then you'll see his mistakes before a patient does.\"", ar: "«إذن ترى أنت أخطاءه قبل أن تصل إلى المريض.»" },
            reply: { de: "„Gut. Aber in meinem Tempo, nicht im Tempo vom Freitag.“ Er lächelt fast.", en: "\"Fine. But at my pace, not at Friday pace.\" He almost smiles.", ar: "«حسناً. لكن على مهلي، لا بسرعة يوم الجمعة.» ويكاد يبتسم." } },
          { id: "b", grade: "yellow", points: 5, face: "nachdenklich",
            line:  { de: "„Er macht keine Fehler, er ist schnell und lernt alles sofort.“", en: "\"He won't make mistakes, he's quick and learns fast.\"", ar: "«لن يخطئ، فهو سريع ويتعلّم كل شيء بسرعة.»" },
            reply: { de: "„Schnell ist nicht das Wort, das ich in der Rezeptur hören will.“", en: "\"Quick isn't the word I want to hear in compounding.\"", ar: "«سريع؟ هذه آخر كلمة أريد سماعها في مكان التحضير (Rezeptur).»" } },
          { id: "c", grade: "red", points: 0, face: "gekraenkt",
            line:  { de: "„Seine Fehler sind dann seine Verantwortung, nicht deine.“", en: "\"His mistakes are then his responsibility, not yours.\"", ar: "«أخطاؤه عندها مسؤوليته هو، لا مسؤوليتك أنت.»" },
            reply: { de: "„Dann brauchst du mich ja nicht.“", en: "\"Then you don't need me.\"", ar: "«إذن أنت لا تحتاجني.»" } }
        ]}
      ]
    },

    /* ---------- Teil 4 · Michael ---------- */
    {
      id: "michael", type: "dialog",
      faces: {
        begeistert:   "assets/Team/PCG_CU_TEAM03_MICHAEL_BEGEISTERT_v001.webp",
        ueberfordert: "assets/Team/PCG_CU_TEAM03_MICHAEL_UEBERFORDERT_v001.webp",
        gekraenkt:    "assets/Team/PCG_CU_TEAM01_MICHAEL_GEKRAENKT_v001.webp"
      },
      startFace: "begeistert",
      opening: {
        de: "Danach Michael. Er hat schon gehört, dass sich etwas ändert.\nMichael: „Ich mache alles! Rezeptur, QMS, Touren, gib mir, was du hast.“",
        en: "Then Michael. He has already heard that something is changing.\nMichael: \"I'll do anything! Compounding, QMS, routes, give me whatever you've got.\"",
        ar: "بعده Michael. سمع أن شيئاً سيتغير، فيقول بحماس:\nMichael: «أنا مستعد لأي شيء! مكان التحضير (Rezeptur)، نظام الجودة، جولات التوصيل، أعطني كل ما عندك.»"
      },
      rounds: [
        { options: [
          { id: "a", grade: "green", points: 10, face: "begeistert",
            line:  { de: "„Erst nur die Rezeptur, mit Karim. In vier Wochen schauen wir.“", en: "\"Compounding only for now, with Karim. We review in four weeks.\"", ar: "«مكان التحضير (Rezeptur) فقط الآن، مع Karim. ونراجع بعد أربعة أسابيع.»" },
            reply: { de: "„Vier Wochen. Deal.“", en: "\"Four weeks. Deal.\"", ar: "«أربعة أسابيع. اتفقنا.»" } },
          { id: "b", grade: "red", points: 0, face: "ueberfordert",
            line:  { de: "„Gut, dann übernimmst du ab Montag Rezeptur, QMS und die Touren.“", en: "\"Fine, from Monday you take compounding, the QMS and the routes.\"", ar: "«ممتاز، من الإثنين تتولى التحضير (Rezeptur) ونظام الجودة وجولات التوصيل.»" },
            reply: { de: "„Alles … ab Montag?“ Sein Lächeln wird starr.", en: "\"All of it ... from Monday?\" His smile freezes.", ar: "«كل هذا... من يوم الاثنين؟» وتتجمد ابتسامته." } },
          { id: "c", grade: "yellow", points: 5, face: "gekraenkt",
            line:  { de: "„Du bist noch zu neu, Verantwortung gibt es später.“", en: "\"You're still too new, responsibility comes later on.\"", ar: "«ما زلت جديداً، والمسؤولية تأتيك لاحقاً حين تتعلم.»" },
            reply: { de: "„Wann bin ich denn nicht mehr neu?“", en: "\"So when am I not new any more?\"", ar: "«ومتى لن أكون جديداً؟»" } }
        ]},
        { options: [
          { id: "a", grade: "green", points: 10, face: "begeistert",
            line:  { de: "„Ist vorne eine Schlange, springe ich ein. Das kommt in den Plan.“", en: "\"If there's a queue, I step in at the counter. It's in the plan.\"", ar: "«إن صار طابور أنزل أنا إلى الطاولة، ونكتبها في الخطة.»" },
            reply: { de: "„Das hilft wirklich.“", en: "\"That really helps.\"", ar: "«هذا يساعدني فعلاً.»" } },
          { id: "b", grade: "yellow", points: 5, face: "ueberfordert",
            line:  { de: "„Dann musst du eben schneller werden, das lernst du schon.“", en: "\"Then you'll just have to get faster, you'll learn that.\"", ar: "«إذن عليك أن تصبح أسرع، وستتعلم ذلك مع الوقت.»" },
            reply: { de: "„Schneller. In der Rezeptur.“ Er schaut zu Karim hinüber.", en: "\"Faster. In compounding.\" He glances over at Karim.", ar: "«أسرع؟ في مكان التحضير (Rezeptur)؟» وينظر نحو Karim." } },
          { id: "c", grade: "red", points: 0, face: "ueberfordert",
            line:  { de: "„Dann lässt du die Rezeptur eben liegen und gehst sofort nach vorne.“", en: "\"Then you just leave the compounding and go straight to the counter.\"", ar: "«إذا صار طابور فاترك التحضير (Rezeptur) فوراً وانزل إلى الطاولة.»" },
            reply: { de: "„Mitten in der Herstellung?“", en: "\"In the middle of preparing it?\"", ar: "«وأترك التحضير في منتصفه؟»" } }
        ]}
      ]
    },

    /* ---------- Teil 5 · Aufgabentafel ---------- */
    {
      id: "tafel", type: "aufgabentafel",
      img: "assets/Team/PCG_SCN_TEAM03_E_TAFEL_v001.webp",
      text: {
        de: "Die Tafel in der Küche. Ich tippe eine Aufgabe an und dann die Person, die sie übernimmt. Die Balken zeigen, wie viel jeder trägt. Rezeptur und QMS brauchen außerdem eine Vertretung. Die pDL-Schulung für die Medikationsanalyse haben Karim, Emre und ich nachgewiesen, Michael noch nicht.",
        en: "The board in the kitchen. I tap a task, then the person who takes it over. The bars show how much each person carries. Compounding and QMS also need a deputy. Karim, Emre and I have documented pDL training for medication reviews; Michael does not yet.",
        ar: "هذه لوحة المهام في المطبخ. اضغط على مهمة، ثم على الشخص الذي سيتولاها. الأشرطة تبين حجم العمل على كل واحد. ومكان التحضير (Rezeptur) ونظام إدارة الجودة (QMS) يحتاج كل منهما أيضاً إلى شخص بديل. وتدريب الخدمات الصيدلانية (pDL) لتحليل الأدوية أنهيناه أنا وKarim وEmre، أما Michael فلم ينهه بعد."
      },
      people: [
        { id: "karim",   role: "apotheker", capacity: 4, name: { de: "Karim", en: "Karim", ar: "Karim" } },
        { id: "emre",    role: "apotheker", capacity: 4, name: { de: "Emre", en: "Emre", ar: "Emre" } },
        { id: "michael", role: "apotheker", capacity: 3, name: { de: "Michael", en: "Michael", ar: "Michael" } },
        { id: "lina",    role: "pta",       capacity: 3, name: { de: "Lina (PTA)", en: "Lina (PTA)", ar: "Lina (PTA)" } },
        { id: "julia",   role: "pta",       capacity: 3, name: { de: "Julia (PTA)", en: "Julia (PTA)", ar: "Julia (PTA)" } },
        { id: "ich",     role: "apotheker", capacity: 4, name: { de: "Ich", en: "Me", ar: "أنا" } }
      ],
      tasks: [
        { id: "rezeptur",       load: 3, critical: true,  start: "emre",
          name: { de: "Rezeptur", en: "Compounding", ar: "مكان التحضير (Rezeptur)" } },
        { id: "qms",            load: 2, critical: true,  start: "emre",
          name: { de: "QMS-Beauftragter", en: "QMS officer", ar: "مسؤول نظام إدارة الجودة (QMS)" } },
        { id: "medikationsanalyse", load: 2, start: "ich", roles: ["apotheker"], notPerson: ["michael"],
          name: { de: "Medikationsanalyse (pDL)", en: "Medication review (pDL)", ar: "تحليل الأدوية للمريض (Medikationsanalyse)" },
          reject: { de: "Die Medikationsanalyse übernimmt nur, wer Apotheker ist (§ 1a Abs. 3 Nr. 6 ApBetrO) und die pDL-Schulung nachgewiesen hat. Michael hat sie noch nicht.", en: "Medication review is taken on only by pharmacists (§ 1a(3) no. 6 ApBetrO) with documented pDL training. Michael does not have it yet.", ar: "تحليل الأدوية لا يتولاه إلا صيدلي (§ 1a Abs. 3 Nr. 6 ApBetrO) أثبت أنه أنهى تدريب الخدمات الصيدلانية (pDL). وMichael لم ينهه بعد." } },
        { id: "touren",         load: 1, start: "emre",
          name: { de: "Botendienst-Touren planen", en: "Plan delivery routes", ar: "تخطيط جولات التوصيل (Botendienst)" } },
        { id: "bestellung",     load: 2, start: "lina",
          name: { de: "Großhandelsbestellung", en: "Wholesaler orders", ar: "الطلبيات من المستودع (Großhandel)" } },
        { id: "notdienst",      load: 1, start: "emre",
          name: { de: "Notdienst-Tausch organisieren", en: "Organise on-call swaps", ar: "تنظيم تبديل دوامات المناوبة (Notdienst)" } },
        { id: "rezeptkontrolle", load: 1, start: "julia",
          name: { de: "Rezeptkontrolle vor der Abrechnung", en: "Prescription check before billing", ar: "فحص الوصفات قبل إرسالها للمحاسبة" } },
        { id: "einarbeitung",   load: 2, start: null, notPerson: ["michael"],
          name: { de: "Michael in der Rezeptur einarbeiten", en: "Train Michael in compounding", ar: "تدريب Michael في مكان التحضير (Rezeptur)" },
          reject: { de: "Michael kann sich nicht selbst einarbeiten.", en: "Michael can't train himself.", ar: "Michael لا يستطيع أن يدرب نفسه." } },
        { id: "retax",          load: 1, start: "emre",
          name: { de: "Retax-Einsprüche", en: "Claw-back appeals", ar: "الاعتراضات (Einspruch) على خصومات التأمين (Retax)" } },
        { id: "pruefung",       load: 1, start: "ich",
          name: { de: "Prüfung der Fertigarzneimittel", en: "Checking finished medicines", ar: "فحص الأدوية الجاهزة (Fertigarzneimittel)" } }
      ],
      deputyLoad: 1,
      deputyFor: ["rezeptur", "qms"],
      /* U-308: wessen Last die Checks selbst pruefen; alle anderen gegen capacity */
      geprueft: ["emre", "ich", "michael"],
      checks: [
        { id: "emre_frei",   points: 10, regel: { last: "emre", max: 4 },
          ok:   { de: "Emre liegt in seiner Kapazität.", en: "Emre is within his capacity.", ar: "عمل Emre الآن ضمن طاقته." },
          fail: { de: "Emre trägt immer noch mehr, als er kann.", en: "Emre is still carrying more than he can handle.", ar: "Emre ما زال يحمل أكثر مما يستطيع." } },
        { id: "ich_frei",    points: 10, regel: { last: "ich", max: 4 },
          ok:   { de: "Ich habe mich nicht selbst überladen.", en: "I haven't overloaded myself.", ar: "لم أحمّل نفسي أكثر من طاقتي." },
          fail: { de: "Ich habe alles auf mich genommen. Jetzt bin ich der neue Emre.", en: "I took everything on myself. Now I'm the new Emre.", ar: "أخذت كل شيء على نفسي، فصرت أنا الـEmre الجديد." } },
        { id: "michael_ok",  points: 10,
          regel: { alle: [ { last: "michael", max: 3 }, { oder: [ { nicht: { bei: { aufgabe: "rezeptur", wer: "michael" } } }, { vergeben: "einarbeitung" } ] } ] },
          ok:   { de: "Michael hat höchstens so viel, wie er tragen kann, und wird eingearbeitet, wo er Neues übernimmt.", en: "Michael has no more than he can carry, and is trained where he takes on something new.", ar: "Michael لم يأخذ أكثر من طاقته، ومعه من يدربه في كل عمل جديد يتولاه." },
          fail: { de: "Michael ist überladen oder steht ohne Einarbeitung in der Rezeptur.", en: "Michael is overloaded, or stands in the compounding room without training.", ar: "Michael عليه عمل كثير، أو يعمل في مكان التحضير (Rezeptur) دون تدريب." } },
        { id: "karim_rolle", points: 10, partial: 5,
          regel: { bei: { aufgabe: "einarbeitung", wer: "karim" } }, teil: { vergeben: "einarbeitung" },
          ok:      { de: "Karim arbeitet Michael ein: seine Erfahrung als Rolle, nicht als Last.", en: "Karim trains Michael: his experience as a role, not a burden.", ar: "Karim يدرب Michael: خبرته صارت دوراً له، لا حملاً عليه." },
          partialText: { de: "Die Einarbeitung ist vergeben, aber nicht an Karim.", en: "The training is assigned, but not to Karim.", ar: "التدريب أُعطي لشخص، لكن ليس لKarim." },
          fail:    { de: "Niemand arbeitet Michael ein.", en: "Nobody is training Michael.", ar: "لا أحد يدرب Michael." } },
        { id: "vertretung_rezeptur", points: 10, regel: { vertretung: "rezeptur" },
          ok:   { de: "Die Rezeptur hat eine Vertretung.", en: "Compounding has a deputy.", ar: "مكان التحضير (Rezeptur) له شخص بديل." },
          fail: { de: "Fällt der Verantwortliche aus, steht die Rezeptur still.", en: "If the person in charge is off, compounding stops.", ar: "إذا غاب المسؤول، يتوقف العمل في مكان التحضير (Rezeptur)." } },
        { id: "vertretung_qms", points: 10, regel: { vertretung: "qms" },
          ok:   { de: "Das QMS hat eine Vertretung.", en: "The QMS has a deputy.", ar: "نظام إدارة الجودة (QMS) له شخص بديل." },
          fail: { de: "Das QMS hängt wieder an einer einzigen Person.", en: "The QMS depends on a single person again.", ar: "نظام إدارة الجودة (QMS) يعتمد مرة أخرى على شخص واحد." } }
      ]
    },

    /* ---------- Teil 6 · Sechs Wochen später ---------- */
    {
      id: "spaeter", type: "timeskip",
      /* U-308: Ende aus den Daten (vorher im Motor). Erste passende Regel gilt. */
      endeRegel: [
        { ende: "B", wenn: { oder: [ { nicht: { check: "emre_frei" } }, { nicht: { punkteMin: 75 } } ] } },
        { ende: "A", wenn: { alle: [ { punkteMin: 110 }, { check: "vertretung_rezeptur" }, { check: "vertretung_qms" } ] } },
        { ende: "C" }
      ],
      img: "assets/Team/PCG_SCN_TEAM03_F_SECHS_WOCHEN_v001.webp",
      text: { de: "Sechs Wochen später.", en: "Six weeks later.", ar: "بعد ستة أسابيع." },
      endings: {
        A: {
          imgs: ["assets/Team/PCG_SCN_TEAM03_G_FEIERABEND_v001.webp", "assets/Team/PCG_SCN_TEAM03_J_TEAM_ENTSPANNT_v001.webp"],
          text: {
            de: "Freitag, 18:00 Uhr. Emre zieht die Jacke an und winkt mir zu. Das Angebot hat er letzte Woche abgesagt.\nMittags sitzen wir zu viert am Tisch. Auf der Tafel sind die Karten über alle Spalten verteilt, und neben Rezeptur und QMS steht jetzt jeweils ein zweiter Name.",
            en: "Friday, 6:00 p.m. Emre puts on his jacket and waves to me. He turned the offer down last week.\nAt lunchtime the four of us sit at the table. On the board the cards are spread over every column, and compounding and QMS now each have a second name next to them.",
            ar: "يوم الجمعة، الساعة 18:00. يلبس Emre سترته ويلوّح لي مودعاً. لقد رفض العرض في الأسبوع الماضي.\nفي الظهر نجلس نحن الأربعة إلى الطاولة. البطاقات على اللوحة موزعة على كل الأعمدة، وبجانب مكان التحضير (Rezeptur) ونظام الجودة صار يوجد اسم ثانٍ."
          }
        },
        B: {
          imgs: ["assets/Team/PCG_SCN_TEAM03_H_LEERER_STUHL_v001.webp"],
          text: {
            de: "Emres Stuhl ist leer. Auf dem Tisch steht seine Tasse, daneben eine Abschiedskarte.\nIn der ersten Woche ohne ihn bleibt die Rezeptur zwei Tage zu, weil niemand sonst sie wirklich kennt. Zwei Rezepturen gehen an die Apotheke in der Nachbarstraße.",
            en: "Emre's chair is empty. His mug stands on the table, a farewell card beside it.\nIn the first week without him the compounding room stays closed for two days, because nobody else really knows it. Two prescriptions for compounded medicines go to the pharmacy down the street.",
            ar: "كرسي Emre فارغ. فنجانه على الطاولة، وبجانبه بطاقة وداع.\nفي الأسبوع الأول بعد رحيله أُغلق مكان التحضير (Rezeptur) يومين، لأنه لا أحد غيره يعرف العمل فيه جيداً. واضطررنا أن نرسل وصفتي تحضير إلى الصيدلية في الشارع المجاور."
          }
        },
        C: {
          imgs: ["assets/Team/PCG_SCN_TEAM03_I_KARIM_LEHRT_v001.webp"],
          text: {
            de: "Karim steht neben Michael an der Rezeptur und zeigt ihm, wie man die Salbe richtig anreibt. Das läuft.\nEmre lehnt an der Tür. Er ist geblieben, aber er sieht immer noch müde aus. Gestern hat er mir gesagt, dass die andere Apotheke ihr Angebot verlängert hat.",
            en: "Karim stands next to Michael at the compounding bench and shows him how to levigate the ointment properly. That part is working.\nEmre leans against the door. He has stayed, but he still looks tired. Yesterday he told me the other pharmacy has extended its offer.",
            ar: "Karim يقف بجانب Michael عند طاولة التحضير (Rezeptur)، ويريه كيف يُمزج المرهم بالطريقة الصحيحة. هذا الجزء يسير جيداً.\nأما Emre فيستند إلى الباب. لقد بقي، لكنه ما زال يبدو متعباً. وأمس قال لي إن الصيدلية الأخرى مددت عرضها له."
          }
        }
      }
    },

    /* ---------- Teil 7 · Systemkarten ---------- */
    {
      id: "system", type: "cards", pick: 3,
      text: {
        de: "Damit sich das nicht wiederholt: Welche drei Maßnahmen führe ich ein?",
        en: "So that this doesn't happen again: which three measures do I introduce?",
        ar: "حتى لا يتكرر هذا: ما الإجراءات الثلاثة التي سأطبقها؟"
      },
      cards: [
        { id: 1, good: true, points: 10,
          text: { de: "Regelmäßiges Einzelgespräch mit jedem im Team.", en: "Regular one-to-one talks with everyone.", ar: "جلسة فردية منتظمة مع كل واحد في الفريق." },
          why:  { de: "Emre hat monatelang geschwiegen, weil niemand gefragt hat.", en: "Emre stayed silent for months because nobody asked.", ar: "Emre بقي صامتاً أشهراً، لأن أحداً لم يسأله." } },
        { id: 2, good: true, points: 10,
          text: { de: "Monatlich die Zeiterfassung jedes Mitarbeiters prüfen.", en: "Check everyone's time records every month.", ar: "مراجعة سجل ساعات كل موظف مرة كل شهر." },
          why:  { de: "Die zwei Freitage mit 10,5 Stunden standen schwarz auf weiß da. Gesehen hat sie niemand.", en: "The two 10.5-hour Fridays were there in black and white. Nobody saw them.", ar: "يوما الجمعة بعشر ساعات ونصف كانا مسجلين بوضوح، ولم ينتبه لهما أحد." } },
        { id: 3, good: false, points: 0,
          text: { de: "Eine Vertretung nur für die Rezeptur, das QMS bleibt bei Emre.", en: "A deputy only for compounding; the QMS stays with Emre.", ar: "بديل لمكان التحضير (Rezeptur) فقط، ويبقى نظام الجودة (QMS) عند Emre." },
          why:  { de: "Halb gelöst ist nicht gelöst: Jede kritische Aufgabe braucht eine Vertretung, sonst hängt das QMS wieder an einer Person.", en: "Half solved is not solved: every critical task needs a deputy, otherwise the QMS depends on one person again.", ar: "نصف الحل ليس حلاً: كل مهمة حرجة تحتاج بديلاً، وإلا عاد نظام الجودة (QMS) يعتمد على شخص واحد." } },
        { id: 4, good: true, points: 10,
          text: { de: "Gefährdungsbeurteilung mit psychischer Belastung.", en: "A risk assessment including mental strain.", ar: "تقييم مخاطر العمل يشمل الضغط النفسي أيضاً." },
          why:  { de: "Keine freiwillige Maßnahme: § 5 ArbSchG nennt psychische Belastungen bei der Arbeit ausdrücklich als Gefährdung, die beurteilt werden muss.", en: "Not optional: § 5 ArbSchG explicitly names psychological strain at work as a hazard that must be assessed.", ar: "هذا ليس اختيارياً: القانون § 5 ArbSchG يذكر الضغط النفسي في العمل صراحة على أنه خطر يجب تقييمه." } },
        { id: 5, good: false, points: 0,
          text: { de: "Emre beim Inhaber eine Gehaltserhöhung zusagen.", en: "Promise Emre a pay rise from the owner.", ar: "أعد Emre بزيادة في الراتب من المالك." },
          why:  { de: "Über das Gehalt entscheidet der Inhaber. Und mehr Geld hätte keine einzige Stunde von Emres Last genommen.", en: "Pay is the owner's decision. And more money wouldn't have taken a single hour off Emre's load.", ar: "الراتب يقرره صاحب الصيدلية. ثم إن المال لم يكن ليخفف ساعة واحدة من عمل Emre." } },
        { id: 6, good: false, points: 0,
          text: { de: "„Wer Hilfe braucht, soll sich bei mir melden.“", en: "\"Anyone who needs help should tell me.\"", ar: "«من يحتاج مساعدة فليأتِ ويخبرني.»" },
          why:  { de: "Genau die, die nie Nein sagen, melden sich nie.", en: "The very people who never say no never speak up.", ar: "الذين لا يقولون لا أبداً هم بالضبط الذين لا يطلبون المساعدة أبداً." } },
        { id: 7, good: false, points: 0,
          text: { de: "Emres Aufgaben komplett an Karim übergeben.", en: "Hand all of Emre's tasks over to Karim.", ar: "أنقل كل مهام Emre إلى Karim دفعة واحدة." },
          why:  { de: "Damit wechselt nur der Name des Unersetzlichen.", en: "That only changes the name of the indispensable one.", ar: "بهذا يتغير فقط اسم الموظف الذي لا غنى عنه." } }
      ]
    }
  ],

  summary: {
    img: "assets/Team/PCG_CARD_TEAM03_v001.webp",
    heading: { de: "Was ich als Filialleiter gelernt habe", en: "What I learned as branch manager", ar: "ما تعلمته بصفتي مدير الفرع" },
    points: [
      { de: "Erst zuhören, dann verteilen: Wer nie Nein sagt, meldet sich erst, wenn er schon geht.", en: "Listen first, then redistribute: someone who never says no only speaks up when they're already leaving.", ar: "أستمع أولاً، ثم أوزع المهام: الموظف الذي لا يقول لا أبداً، لا يشتكي إلا وهو على وشك أن يترك العمل." },
      { de: "Höchstens zehn Stunden pro Werktag, im Durchschnitt acht pro Werktag über sechs Monate; ab mehr als sechs Stunden mindestens 30 Minuten feste Pause, ab mehr als neun Stunden 45. Der Samstag ist ein Werktag. Die Verantwortung trägt der Arbeitgeber, im Alltag also ich.", en: "No more than ten hours per working day, eight per working day on average over six months; for more than six hours, a fixed break of at least 30 minutes, for more than nine hours 45. Saturday is a working day. The employer is responsible, which day to day means me.", ar: "الحد الأقصى عشر ساعات عمل في اليوم، والمتوسط ثماني ساعات لكل يوم عمل على مدى ستة أشهر. ومن يعمل أكثر من ست ساعات تجب له استراحة ثابتة لا تقل عن 30 دقيقة، وأكثر من تسع ساعات 45 دقيقة. ويوم السبت يوم عمل. والمسؤول عن ذلك صاحب العمل، أي أنا في العمل اليومي." },
      { de: "Der beste Mitarbeiter ist die größte Schwachstelle, wenn er keine Vertretung hat.", en: "Your best employee is your biggest weak point if he has no deputy.", ar: "أفضل موظف عندك يصبح أكبر نقطة ضعف إذا لم يكن له بديل." }
    ],
    source: "ArbZG §§ 3, 4, 16 · https://www.gesetze-im-internet.de/arbzg/ · ArbSchG § 5 · https://www.gesetze-im-internet.de/arbschg/__5.html · ApBetrO § 1a · https://www.gesetze-im-internet.de/apobetro_1987/"
  }
};
