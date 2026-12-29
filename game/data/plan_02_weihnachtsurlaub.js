/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["plan_02_weihnachtsurlaub"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* Pharma-Coach · Küche · Teamplan 02 · "Urlaub zwischen den Jahren"
   Konzept freigegeben von Ammar am 05.12.2026. Nur Daten, keine Logik.
   Bildpfade relativ zu game/. Punkte: gruen 10 · gelb 5 · rot 0; Urlaubskalender 40. Maximal 100.
   Neuer Schritt-Typ: "urlaubskalender" (siehe PLAN02_Technik_v001.md).
   Optionslängen nach PLAN §63: Spreizung je Frage und Sprache ≤ 30 %, Entscheidung in text, Begründung in result. */
window.PC_PLAN = window.PC_PLAN || {};
window.PC_PLAN["plan_02"] = {
  id: "plan_02",
  card: "assets/Team/PCG_CARD_PLAN02_v001.webp",
  title: { de: "Urlaub zwischen den Jahren", en: "Leave between the years", ar: "إجازات آخر السنة" },
  maxPoints: 100,

  intro: {
    img: "assets/Team/PCG_SCN_PLAN02_A_KALENDER_v001.webp",
    text: {
      de: "Ich bin Filialleiter dieser Apotheke. Wer wann Urlaub hat, entscheide ich.\n\nDienstag, 1. Dezember. Am Kalender in der Küche kleben drei Zettel übereinander, alle auf der letzten Woche des Jahres. Bis Freitag muss der Urlaubsplan stehen.",
      en: "I am the branch manager (Filialleiter) of this pharmacy. Who takes leave when is my decision.\n\nTuesday, 1 December. On the calendar in the kitchen, three notes are stuck on top of each other, all on the last week of the year. The holiday plan has to be fixed by Friday.",
      ar: "أنا مدير هذا الفرع (Filialleiter). من يأخذ إجازته ومتى، قراري أنا.\n\nالثلاثاء، 1 ديسمبر. على تقويم المطبخ ثلاث ورقات ملصقة فوق بعضها، كلها على الأسبوع الأخير من السنة. خطة الإجازات يجب أن تكتمل قبل يوم الجمعة."
    }
  },

  steps: [
    /* ---------- Teil 1 · Die drei Wünsche (Erzählung) ---------- */
    {
      id: "wunsch_michael", type: "story",
      img: "assets/Team/PCG_CU_PLAN02_B_ZETTEL_v001.webp",
      notes: [
        { color: "gelb", de: "Michael · 19.12.–31.12.", en: "Michael · 19 Dec – 31 Dec", ar: "Michael · 19.12 – 31.12" },
        { color: "blau", de: "Emre · 24.12.–31.12.", en: "Emre · 24 Dec – 31 Dec", ar: "Emre · 24.12 – 31.12" },
        { color: "gruen", de: "Karim · 21.12.–2.1.", en: "Karim · 21 Dec – 2 Jan", ar: "Karim · 21.12 – 2.1" }
      ],
      text: {
        de: "Michaels Zettel hängt seit Oktober, er war der Erste. Er ist ledig, ohne Kinder, und hat noch neun Urlaubstage aus diesem Jahr, genau so viele, wie sein Wunsch umfasst.",
        en: "Michael's note has been up since October; he was the first. He is single, without children, and still has nine days of leave left from this year, exactly as many as his request covers.",
        ar: "ورقة Michael معلقة منذ أكتوبر، فهو أول من طلب. وهو أعزب بلا أولاد، وبقيت له تسعة أيام إجازة من هذه السنة، بعدد الأيام التي يطلبها بالضبط."
      }
    },
    {
      id: "wunsch_emre", type: "story",
      img: "assets/Team/PCG_SCN_PLAN02_E_EMRE_HANDY_v001.webp",
      text: {
        de: "Emre zeigt mir den Ferienplan der Schule auf dem Handy.\nEmre: „Die Kinder haben nur vom 23. bis zum 6. Januar frei. Meine Frau arbeitet im Schichtdienst. Wenn nicht jetzt, sehe ich sie über die Feiertage kaum.“",
        en: "Emre shows me the school holiday plan on his phone.\nEmre: \"The kids are only off from the 23rd to 6 January. My wife works shifts. If not now, I'll hardly see them over the holidays.\"",
        ar: "يريني Emre جدول العطلة المدرسية على هاتفه.\nEmre: «الأولاد عطلتهم فقط من 23 حتى 6 يناير. وزوجتي تعمل بنظام المناوبات. إن لم يكن الآن، فلن أراهم تقريباً في الأعياد.»"
      }
    },
    {
      id: "wunsch_karim", type: "story",
      img: "assets/Team/PCG_SCN_PLAN02_D_KARIM_TICKET_v001.webp",
      text: {
        de: "Karim schiebt mir einen Ausdruck über den Tisch: eine Flugbuchung, gebucht im September.\nKarim: „Ich weiß, ich hätte erst fragen müssen. Meine Familie hat mich drei Weihnachten nicht gesehen.“ Er ist seit sechsundzwanzig Jahren im Haus, seine Kinder sind längst erwachsen.",
        en: "Karim slides a printout across the table: a flight booking, made in September.\nKarim: \"I know, I should have asked first. My family hasn't seen me for three Christmases.\" He has been with us for twenty-six years; his children are long grown up.",
        ar: "يدفع Karim نحوي ورقة مطبوعة: حجز طيران، حجزه في سبتمبر.\nKarim: «أعرف، كان يجب أن أسأل أولاً. عائلتي لم ترني في الميلاد منذ ثلاث سنوات.» وهو يعمل عندنا منذ ست وعشرين سنة، وأولاده كبروا منذ زمن."
      }
    },

    /* ---------- Teil 2 · Vorrang (nur Namen, PLAN §63 Nr. 4) ---------- */
    {
      id: "vorrang", type: "choice",
      img: "assets/Team/PCG_SCN_PLAN02_A_KALENDER_v001.webp",
      text: {
        de: "Zwischen dem 24. und dem 31. Dezember kann ich nicht alle gehen lassen. Wessen Wunsch hat für diese Tage Vorrang?",
        en: "Between 24 and 31 December I can't let everyone go. Whose request has priority for those days?",
        ar: "بين 24 و31 ديسمبر لا أستطيع أن أترك الجميع يذهبون. طلب من له الأولوية في هذه الأيام؟"
      },
      options: [
        { id: "a", grade: "green", points: 10,
          text: { de: "Emre Yıldız", en: "Emre Yıldız", ar: "Emre Yıldız" },
          result: { de: "Bei der Festlegung des Urlaubs zählen die Wünsche aller, aber bei einem Konflikt gehen sozial vorrangige Wünsche vor (§ 7 Abs. 1 BUrlG). Schulpflichtige Kinder, die nur in diesen Tagen frei haben, und eine Ehefrau im Schichtdienst sind genau solche Gesichtspunkte.", en: "Everyone's wishes count when leave is fixed, but in a conflict, wishes with social priority come first (§ 7(1) BUrlG). Children of school age who are only off on these days, and a wife working shifts, are exactly such factors.", ar: "عند تحديد الإجازات تُراعى رغبات الجميع، لكن عند التعارض تتقدم الرغبات الأحق اجتماعياً (§ 7 Abs. 1 BUrlG). أولاد في سن المدرسة لا عطلة لهم إلا في هذه الأيام، وزوجة تعمل بالمناوبات، هي بالضبط من هذه الاعتبارات." } },
        { id: "b", grade: "red", points: 0,
          text: { de: "Michael Brandt", en: "Michael Brandt", ar: "Michael Brandt" },
          result: { de: "Wer zuerst fragt, hat nach dem Gesetz keinen Vorrang. Das Bundesurlaubsgesetz kennt soziale Gesichtspunkte, keine Warteschlange. Und Michaels Resttage lassen sich auch vor Weihnachten nehmen.", en: "Asking first gives no priority under the law. The Federal Leave Act knows social factors, not a queue. And Michael's remaining days can also be taken before Christmas.", ar: "من يطلب أولاً لا أولوية له في القانون. قانون الإجازات الاتحادي يعرف الاعتبارات الاجتماعية، لا الطابور. وأيام Michael المتبقية يمكن أن يأخذها قبل الميلاد أيضاً." } },
        { id: "c", grade: "yellow", points: 5,
          text: { de: "Karim Nasser", en: "Karim Nasser", ar: "Karim Nasser" },
          result: { de: "Lebensalter und Betriebszugehörigkeit zählen tatsächlich zu den sozialen Gesichtspunkten. Aber Kinder, die nur in diesen Tagen Ferien haben, wiegen schwerer. Und die Buchung im September gibt Karim keinen zusätzlichen Anspruch.", en: "Age and length of service really are social factors. But children whose school holidays fall only on these days weigh more. And the September booking gives Karim no extra claim.", ar: "السن ومدة الخدمة من الاعتبارات الاجتماعية فعلاً. لكن أولاداً لا عطلة لهم إلا في هذه الأيام يرجحون أكثر. وحجز سبتمبر لا يعطي Karim حقاً إضافياً." } }
      ]
    },

    /* ---------- Teil 3 · Urlaubskalender (neuer Typ) ---------- */
    {
      id: "kalender", type: "urlaubskalender", points: 40,
      img: "assets/Team/PCG_SCN_PLAN02_C_TAFEL_v002.webp",
      text: {
        de: "Die Plantafel. Ich tippe auf einen Tag, um Urlaub zu geben oder zu nehmen. An vollen Tagen brauche ich zwei Apotheker, an halben einen.",
        en: "The planning board. I tap a day to grant or remove leave. On full days I need two pharmacists, on half days one.",
        ar: "لوحة التخطيط. ألمس يوماً لأمنح إجازة أو أسحبها. في الأيام الكاملة أحتاج صيدليَّين، وفي أنصاف الأيام صيدلياً واحداً."
      },
      dayTypes: {
        voll: { minPharm: 2, de: "8:00–18:30", en: "8 a.m.–6:30 p.m.", ar: "8:00–18:30" },
        halb: { minPharm: 1, de: "8:00–13:00/14:00", en: "8 a.m.–1 p.m. or 2 p.m.", ar: "8:00–13:00/14:00" }
      },
      weekdays: {
        mo: { de: "Mo", en: "Mon", ar: "إثنين" }, di: { de: "Di", en: "Tue", ar: "ثلاثاء" },
        mi: { de: "Mi", en: "Wed", ar: "أربعاء" }, do: { de: "Do", en: "Thu", ar: "خميس" },
        fr: { de: "Fr", en: "Fri", ar: "جمعة" }, sa: { de: "Sa", en: "Sat", ar: "سبت" }
      },
      /* Nur Öffnungstage. Sonntage, 25.12., 26.12. (Feiertage) und 1.1. sind nicht enthalten. */
      days: [
        { id: "07.12", wd: "mo", type: "voll" }, { id: "08.12", wd: "di", type: "voll" },
        { id: "09.12", wd: "mi", type: "voll" }, { id: "10.12", wd: "do", type: "voll" },
        { id: "11.12", wd: "fr", type: "voll" }, { id: "12.12", wd: "sa", type: "halb" },
        { id: "14.12", wd: "mo", type: "voll" }, { id: "15.12", wd: "di", type: "voll" },
        { id: "16.12", wd: "mi", type: "voll" }, { id: "17.12", wd: "do", type: "voll" },
        { id: "18.12", wd: "fr", type: "voll" }, { id: "19.12", wd: "sa", type: "halb" },
        { id: "21.12", wd: "mo", type: "voll" }, { id: "22.12", wd: "di", type: "voll" },
        { id: "23.12", wd: "mi", type: "voll" }, { id: "24.12", wd: "do", type: "halb" },
        { id: "28.12", wd: "mo", type: "voll" }, { id: "29.12", wd: "di", type: "voll" },
        { id: "30.12", wd: "mi", type: "voll" }, { id: "31.12", wd: "do", type: "halb" },
        { id: "02.01", wd: "sa", type: "halb" }
      ],
      people: [
        { id: "ich",     selbst: true, name: { de: "Ich", en: "Me", ar: "أنا" }, request: [] },
        { id: "karim",   name: { de: "Karim", en: "Karim", ar: "Karim" },
          request: ["21.12", "22.12", "23.12", "24.12", "28.12", "29.12", "30.12", "31.12", "02.01"] },
        { id: "emre",    name: { de: "Emre", en: "Emre", ar: "Emre" },
          request: ["24.12", "28.12", "29.12", "30.12", "31.12"] },
        { id: "michael", name: { de: "Michael", en: "Michael", ar: "Michael" }, restTage: 9,
          request: ["19.12", "21.12", "22.12", "23.12", "24.12", "28.12", "29.12", "30.12", "31.12"] }
      ],
      /* Startzustand: alle Wünsche so eingetragen, wie sie am Kalender kleben. */
      startGranted: true,
      alarm: {
        de: "Zu wenige Apotheker an diesem Tag.", en: "Too few pharmacists on this day.", ar: "عدد الصيادلة في هذا اليوم غير كافٍ."
      },
      checks: [
        { id: "abdeckung", points: 10, regel: { abdeckung: true },
          ok:   { de: "An jedem Öffnungstag sind genug Apotheker da.", en: "There are enough pharmacists on every opening day.", ar: "في كل يوم عمل عدد كافٍ من الصيادلة." },
          fail: { de: "An mindestens einem Tag fehlt ein Apotheker. Allein an einem vollen Tag wären es über zehn Stunden ohne Pause.", en: "On at least one day a pharmacist is missing. Alone on a full day would mean over ten hours without a break.", ar: "في يوم واحد على الأقل ينقص صيدلي. وحدي في يوم كامل يعني أكثر من عشر ساعات بلا استراحة." } },
        { id: "emre_sozial", points: 10, regel: { wunsch: "emre" },
          ok:   { de: "Emre hat seinen Urlaub vom 24. bis 31., am Stück.", en: "Emre has his leave from the 24th to the 31st, in one block.", ar: "Emre أخذ إجازته من 24 إلى 31، متصلة." },
          fail: { de: "Emres Wunsch ist ganz oder teilweise gestrichen, obwohl er sozial Vorrang hat. Urlaub ist in der Regel zusammenhängend zu gewähren (§ 7 Abs. 2 BUrlG).", en: "Emre's request is cut wholly or in part, although it has social priority. Leave is as a rule to be granted in one block (§ 7(2) BUrlG).", ar: "طلب Emre حُذف كله أو بعضه، مع أن له الأولوية الاجتماعية. والأصل أن تُمنح الإجازة متصلة (§ 7 Abs. 2 BUrlG)." } },
        { id: "michael_rest", points: 10, regel: { resttage: "michael" },
          ok:   { de: "Michael nimmt alle neun Resttage noch in diesem Jahr.", en: "Michael takes all nine remaining days this year.", ar: "Michael يأخذ أيامه التسعة المتبقية كلها هذه السنة." },
          fail: { de: "Michael hat nicht genau seine neun Resttage. Übertragen werden darf Urlaub nur aus dringenden Gründen (§ 7 Abs. 3 BUrlG). Verfallen können sie nur, wenn ich ihn rechtzeitig auffordere und auf den Verfall hinweise – also plane ich sie ein.", en: "Michael does not have exactly his nine remaining days. Leave may only be carried over for urgent reasons (§ 7(3) BUrlG). They can only lapse if I ask him in good time to take them and warn him that they will lapse – so I plan them in.", ar: "Michael لم يحصل على أيامه التسعة المتبقية بالضبط. ولا يجوز نقل الإجازة إلا لأسباب ملحّة (§ 7 Abs. 3 BUrlG). ولا تسقط الأيام إلا إذا طلبتُ منه في الوقت المناسب أن يأخذها ونبّهته إلى سقوطها، لذلك أدخلها في الخطة." } },
        { id: "karim_nicht_grundlos", points: 10, regel: { wunsch: "karim" },
          ok:   { de: "Karim bekommt seine Tage, weil der Plan es zulässt.", en: "Karim gets his days because the plan allows it.", ar: "Karim يحصل على أيامه لأن الخطة تسمح بذلك." },
          fail: { de: "Karims Wunsch ist gekürzt, obwohl der Plan ohne ihn aufgeht. Ablehnen darf der Arbeitgeber nur bei dringenden betrieblichen Belangen, abgewogen gegen den Wunsch – und hier geht der Plan ohne ihn auf.", en: "Karim's request is cut although the plan works without him. The employer may refuse only for urgent operational reasons, weighed against the request – and here the plan works without him.", ar: "طلب Karim قُلّص مع أن الخطة تنجح بدونه. ولا يجوز لصاحب العمل الرفض إلا لأسباب عمل ملحّة، بعد موازنتها بطلب الموظف، وهنا تنجح الخطة بدونه." } }
      ]
    },

    /* ---------- Teil 4 · Karim ---------- */
    {
      id: "karim", type: "dialog",
      faces: {
        verlegen:    "assets/Team/PCG_CU_PLAN02_KARIM_VERLEGEN_v001.webp",
        erleichtert: "assets/Team/PCG_CU_PLAN02_KARIM_ERLEICHTERT_v001.webp"
      },
      startFace: "verlegen",
      opening: {
        de: "Karim wartet in der Küche auf meine Antwort, den Flugausdruck noch in der Hand.",
        en: "Karim is waiting in the kitchen for my answer, the flight printout still in his hand.",
        ar: "Karim ينتظر جوابي في المطبخ، وورقة الطيران ما زالت في يده."
      },
      rounds: [
        { options: [
          { id: "a", grade: "green", points: 10, face: "erleichtert",
            line:  { de: "„Du bekommst die Tage, der Plan lässt es zu.“", en: "\"You get the days; the plan allows it.\"", ar: "«ستأخذ الأيام لأن الخطة تسمح بذلك.»" },
            reply: { de: "„Danke. Ehrlich.“ Er faltet den Ausdruck zusammen.", en: "\"Thank you. Really.\" He folds up the printout.", ar: "«شكراً. من قلبي.» يطوي الورقة." } },
          { id: "b", grade: "red", points: 0, face: "erleichtert",
            line:  { de: "„Du bekommst sie, du hast ja schließlich schon gebucht.“", en: "\"You get them, you've already booked anyway.\"", ar: "«ستأخذها، فأنت حجزت على كل حال.»" },
            reply: { de: "„Gut zu wissen.“ Er grinst. Nächstes Jahr bucht das ganze Team zuerst und fragt danach.", en: "\"Good to know.\" He grins. Next year the whole team will book first and ask afterwards.", ar: "«جيد أن أعرف.» يبتسم. في السنة القادمة سيحجز الفريق كله أولاً ثم يسأل." } },
          { id: "c", grade: "yellow", points: 5, face: "verlegen",
            line:  { de: "„Eigentlich müsste ich Nein sagen, diesmal Ja.“", en: "\"Really I should say no, but this time yes.\"", ar: "«المفروض أن أرفض، لكن هذه المرة نعم.»" },
            reply: { de: "Er nickt, ohne mich anzusehen. Ein Ja, das wie eine Gnade klingt, fühlt sich nicht wie ein Recht an.", en: "He nods without looking at me. A yes that sounds like a favour doesn't feel like a right.", ar: "يومئ دون أن ينظر إليّ. «نعم» تبدو كالمنّة لا تشعره بأنه حق." } }
        ]},
        { options: [
          { id: "a", grade: "green", points: 10, face: "erleichtert",
            line:  { de: "„Nächstes Mal erst der Antrag, dann der Flug.“", en: "\"Next time the request first, then the flight.\"", ar: "«المرة القادمة: الطلب أولاً، ثم الحجز.»" },
            reply: { de: "„Versprochen.“ Ein eigenmächtig angetretener Urlaub wäre eine Pflichtverletzung. Eine frühe Buchung ist es noch nicht, aber sie setzt mich unter Druck, und das darf nicht zur Gewohnheit werden.", en: "\"Promise.\" Taking leave without approval would be a breach of duty. An early booking isn't one yet, but it puts me under pressure, and that mustn't become a habit.", ar: "«أعدك.» أن يبدأ إجازة دون موافقة يُعد إخلالاً بواجباته. أما الحجز المبكر فليس كذلك بعد، لكنه يضعني تحت الضغط، ولا يجب أن يصير عادة." } },
          { id: "b", grade: "yellow", points: 5, face: "erleichtert",
            line:  { de: "„Ist doch gut gegangen, mach dir da keinen Kopf.“", en: "\"It all worked out, don't worry about it at all.\"", ar: "«مرّت على خير، لا تشغل بالك بها أبداً.»" },
            reply: { de: "Er ist erleichtert. Gelernt hat er nichts.", en: "He is relieved. He hasn't learned anything.", ar: "ارتاح. لكنه لم يتعلم شيئاً." } },
          { id: "c", grade: "red", points: 0, face: "verlegen",
            line:  { de: "„Noch einmal so, und du bekommst eine Abmahnung.“", en: "\"Do that again and you'll get a formal warning.\"", ar: "«إن تكررت فستأخذ إنذاراً رسمياً مني.»" },
            reply: { de: "Er erstarrt. Gebucht ist nicht angetreten: Eine Abmahnung für eine Buchung steht auf wackeligen Füßen, und nach sechsundzwanzig Jahren bleibt nur die Kränkung.", en: "He freezes. Booked is not taken: a warning for a booking stands on shaky ground, and after twenty-six years all that's left is the hurt.", ar: "يتجمد. الحجز ليس بدء الإجازة: إنذار بسبب حجز موقفه ضعيف، وبعد ست وعشرين سنة لا يبقى إلا الجرح." } }
        ]}
      ]
    },

    /* ---------- Teil 5 · Michael ---------- */
    {
      id: "michael", type: "dialog",
      faces: {
        enttaeuscht: "assets/Team/PCG_CU_PLAN02_MICHAEL_ENTTAEUSCHT_v001.webp",
        versoehnt:   "assets/Team/PCG_CU_PLAN02_MICHAEL_VERSOEHNT_v001.webp"
      },
      startFace: "enttaeuscht",
      opening: {
        de: "Michael sieht den Plan an der Tafel und kommt zu mir.\nMichael: „Ich hab als Erster gefragt. Im Oktober.“",
        en: "Michael sees the plan on the board and comes over to me.\nMichael: \"I asked first. In October.\"",
        ar: "يرى Michael الخطة على اللوحة ويأتي إليّ.\nMichael: «أنا طلبت أولاً. في أكتوبر.»"
      },
      rounds: [
        { options: [
          { id: "a", grade: "green", points: 10, face: "versoehnt",
            line:  { de: "„Emres Kinder haben nur dann Ferien, das geht vor.“", en: "\"Emre's kids are only off then; that comes first.\"", ar: "«أولاد Emre عطلتهم فقط وقتها، وهذا يتقدم.»" },
            reply: { de: "Er schweigt kurz. „Okay. Das versteh ich.“", en: "He is silent for a moment. \"Okay. I get that.\"", ar: "يسكت لحظة. «حسناً. أفهم هذا.»" } },
          { id: "b", grade: "red", points: 0, face: "enttaeuscht",
            line:  { de: "„Zwischen den Jahren ist einfach zu viel los hier.“", en: "\"There's simply too much going on at the end of the year.\"", ar: "«الشغل كثير جداً في آخر السنة، هذا كل شيء.»" },
            reply: { de: "Am Nachmittag sieht er, dass Emre und Karim frei haben. Ab jetzt glaubt er meinen Begründungen nicht mehr.", en: "In the afternoon he sees that Emre and Karim are off. From now on he no longer believes my reasons.", ar: "بعد الظهر يرى أن Emre وKarim في إجازة. ومن الآن لن يصدّق تبريراتي." } },
          { id: "c", grade: "yellow", points: 5, face: "enttaeuscht",
            line:  { de: "„Wer zuerst fragt, gewinnt bei mir nicht automatisch.“", en: "\"Asking first doesn't win automatically with me.\"", ar: "«من يطلب أولاً لا يفوز عندي تلقائياً.»" },
            reply: { de: "„Und was gewinnt dann?“ Die Regel stimmt, aber ohne den Grund klingt sie wie Willkür.", en: "\"So what does win, then?\" The rule is right, but without the reason it sounds arbitrary.", ar: "«وما الذي يفوز إذن؟» القاعدة صحيحة، لكنها بلا سبب تبدو اعتباطية." } }
        ]},
        { options: [
          { id: "a", grade: "green", points: 10, face: "versoehnt",
            line:  { de: "„Neun Tage vor Weihnachten, am Stück, für dich.“", en: "\"Nine days before Christmas, in one block, for you.\"", ar: "«تسعة أيام قبل الميلاد، متصلة، لك.»" },
            reply: { de: "„Am Stück?“ Er grinst. „Dann fahre ich in die Berge.“", en: "\"In one block?\" He grins. \"Then I'm off to the mountains.\"", ar: "«متصلة؟» يبتسم. «إذن أذهب إلى الجبال.»" } },
          { id: "b", grade: "yellow", points: 5, face: "enttaeuscht",
            line:  { de: "„Nimm die Tage doch einfach mit ins nächste Jahr.“", en: "\"Just carry the days over into next year, then.\"", ar: "«انقل الأيام إلى السنة القادمة إذن.»" },
            reply: { de: "Das geht nur aus dringenden Gründen, und die gibt es nicht, solange er die Tage im Dezember nehmen kann.", en: "That's only possible for urgent reasons, and there are none as long as he can take the days in December.", ar: "هذا لا يجوز إلا لأسباب ملحّة، ولا أسباب ما دام يستطيع أخذ الأيام في ديسمبر." } },
          { id: "c", grade: "red", points: 0, face: "enttaeuscht",
            line:  { de: "„Dann verzichtest du dieses Jahr eben darauf.“", en: "\"Then you'll just have to do without them this year.\"", ar: "«إذن تتنازل عنها هذه السنة وانتهى.»" },
            reply: { de: "Auf den gesetzlichen Mindesturlaub kann er nicht verzichten. Und ich hätte ihn ihm genommen, nicht er.", en: "He can't waive the statutory minimum leave. And it would be me taking it away from him, not him giving it up.", ar: "لا يستطيع أن يتنازل عن الحد الأدنى القانوني للإجازة. وأنا من كان سيحرمه منها، لا هو." } }
        ]}
      ]
    },

    /* ---------- Teil 6 · Notdienst am 26.12. ---------- */
    {
      id: "notdienst", type: "choice",
      img: "assets/Team/PCG_SCN_PLAN02_F_NOTDIENST_v001.webp",
      text: {
        de: "Der Notdienst am 26. Dezember ist uns zugeteilt. Michael kommt noch einmal.\nMichael: „Ich übernehme den Notdienst am 26. Dafür hätte ich gern den 2. Januar frei.“",
        en: "The emergency duty on 26 December is assigned to us. Michael comes back.\nMichael: \"I'll take the emergency duty on the 26th. In return I'd like 2 January off.\"",
        ar: "المناوبة (Notdienst) يوم 26 ديسمبر من نصيب صيدليتنا. يعود Michael.\nMichael: «أنا أتولى مناوبة يوم 26. وبالمقابل أريد يوم 2 يناير إجازة.»"
      },
      options: [
        { id: "a", grade: "green", points: 10,
          text: { de: "„Gut: Notdienst für dich, der 2. Januar frei.“", en: "\"Agreed: the duty for you, the 2nd off.\"", ar: "«اتفقنا: المناوبة (Notdienst) لك، ويوم 2 إجازة.»" },
          result: { de: "Ein faires Angebot, das von ihm kommt. Den Notdienst am Feiertag gleiche ich ohnehin nach Tarif aus, mit Freizeit oder Vergütung; der halbe Tag kommt obendrauf. Den halben Samstag am 2. Januar decken Emre und ich ab. Michael beginnt das neue Jahr mit einem langen Wochenende.", en: "A fair offer that comes from him. The holiday on-call duty is compensated under the tariff anyway, with time off or pay; the half day comes on top. Emre and I cover the half-day Saturday on 2 January. Michael starts the new year with a long weekend.", ar: "عرض منصف جاء منه هو. والمناوبة (Notdienst) يوم العطلة أعوّضها على أي حال حسب الاتفاق الجماعي (Tarif)، بوقت راحة أو بأجر، ونصف اليوم إضافة فوق ذلك. ونصف يوم السبت في 2 يناير أغطيه أنا وEmre. ويبدأ Michael السنة الجديدة بعطلة نهاية أسبوع طويلة." } },
        { id: "b", grade: "yellow", points: 5,
          text: { de: "„Danke, aber am 2. brauche ich dich unbedingt hier.“", en: "\"Thanks, but I really need you here on the 2nd.\"", ar: "«شكراً، لكني أحتاجك هنا يوم 2 حتماً.»" },
          result: { de: "Am halben Samstag reicht ein Apotheker, und das bin ich. Das Nein hat keinen Grund und kostet mich den guten Willen, den ich mir gerade zurückgeholt habe.", en: "On a half-day Saturday one pharmacist is enough, and that's me. The no has no reason and costs me the goodwill I've just won back.", ar: "في نصف يوم السبت يكفي صيدلي واحد، وهو أنا. الرفض بلا سبب، ويكلّفني حسن النية الذي استعدته للتو." } },
        { id: "c", grade: "red", points: 0,
          text: { de: "„Den Notdienst gern, aber frei gibt es dafür nicht.“", en: "\"The duty, yes; but there's no day off for it.\"", ar: "«المناوبة (Notdienst) نعم، لكن بلا يوم إجازة مقابلها.»" },
          result: { de: "Ich nehme dem, der schon auf Weihnachten verzichtet hat, auch noch den Feiertag und gebe nichts zurück. Fair ist das nicht, auch wenn der Plan es erlaubt.", en: "I take the holiday from the one who has already given up Christmas, and give nothing back. That isn't fair, even if the plan allows it.", ar: "آخذ يوم العيد من الذي تنازل أصلاً عن الميلاد، ولا أعطيه شيئاً بالمقابل. هذا ليس عدلاً، حتى لو سمحت به الخطة." } }
      ]
    },

    /* ---------- Teil 7 · Die Tage selbst (Erzählung) ---------- */
    {
      id: "heiligabend", type: "story",
      img: "assets/Team/PCG_SCN_PLAN02_G_HEILIGABEND_v002.webp",
      text: {
        de: "24. Dezember, 14:00 Uhr. Wir schließen. Emre hat Urlaub und kommt trotzdem kurz im Mantel vorbei. In der Küche heben vier Becher Tee, dann fährt er zurück zu seinen Kindern.",
        en: "24 December, 2 p.m. We close. Emre is on leave but drops by in his coat anyway. In the kitchen four mugs of tea are raised, then he heads back to his kids.",
        ar: "24 ديسمبر، الساعة 14:00. نغلق. Emre في إجازة، لكنه يمرّ علينا قليلاً بمعطفه. في المطبخ ترتفع أربعة أكواب شاي، ثم يعود إلى أولاده."
      }
    },
    {
      id: "silvester", type: "story",
      img: "assets/Team/PCG_SCN_PLAN02_H_SILVESTER_v001.webp",
      text: {
        de: "31. Dezember. Ruhiger Vormittag. Michael sortiert die Schubladen und erzählt von den Bergen.",
        en: "31 December. A quiet morning. Michael sorts the drawers and tells me about the mountains.",
        ar: "31 ديسمبر. صباح هادئ. Michael يرتّب الأدراج ويحكي لي عن الجبال."
      }
    }
  ],

  epilogue: {
    img: "assets/Team/PCG_CU_PLAN02_I_POSTKARTE_v001.webp",
    text: {
      de: "Am Kühlschrank hängt seit Mitte Dezember eine Postkarte: Berge, Schnee, eine Seilbahn.",
      en: "Since mid-December a postcard has been on the fridge: mountains, snow, a cable car.",
      ar: "على البراد منذ منتصف ديسمبر بطاقة بريدية: جبال، وثلج، وعربة تلفريك."
    }
  },
  summary: {
    img: "assets/Team/PCG_SCN_PLAN02_J_JANUAR_v001.webp",
    heading: { de: "Was ich als Filialleiter gelernt habe", en: "What I learned as branch manager", ar: "ما تعلمته بصفتي مدير الفرع" },
    points: [
      { de: "Wer zuerst fragt, hat keinen Vorrang. Bei Konflikten entscheiden soziale Gesichtspunkte: Kinder im Schulalter, Lebensalter, Betriebszugehörigkeit, Berufstätigkeit des Partners.", en: "Asking first gives no priority. In conflicts social factors decide: school-age children, age, length of service, the partner's job.", ar: "من يطلب أولاً لا أولوية له. عند التعارض تحسم الاعتبارات الاجتماعية: أولاد في سن المدرسة، والسن، ومدة الخدمة، وعمل الشريك." },
      { de: "Urlaub ablehnen darf man nur bei dringenden betrieblichen Belangen, abgewogen gegen den Wunsch. Personalmangel, den ein Plan auffängt, reicht nicht.", en: "Leave may be refused only for urgent operational reasons, weighed against the request. A staff shortage that a plan can absorb is not enough.", ar: "لا تُرفض الإجازة إلا لأسباب عمل ملحّة، بعد موازنتها بطلب الموظف. ونقص الموظفين الذي تعالجه الخطة لا يكفي." },
      { de: "Urlaub wird im laufenden Jahr genommen. Resttage verfallen nur, wenn ich rechtzeitig zum Nehmen auffordere und auf den Verfall hinweise; übertragener Urlaub läuft bis 31. März. Also plane ich sie rechtzeitig ein.", en: "Leave is taken in the current year. Remaining days lapse only if I ask in good time for them to be taken and warn that they will lapse; carried-over leave runs until 31 March. So I plan them in good time.", ar: "الإجازة تؤخذ في السنة نفسها. ولا تسقط الأيام المتبقية إلا إذا طلبتُ في الوقت المناسب أن تؤخذ ونبّهت إلى سقوطها، والإجازة المنقولة تبقى حتى 31 مارس. لذلك أخطط لها في وقتها." },
      { de: "Eine Buchung vor der Genehmigung gibt keinen Anspruch. Der Wunsch zählt trotzdem wie jeder andere.", en: "A booking before approval gives no claim. The request still counts like any other.", ar: "الحجز قبل الموافقة لا يعطي حقاً. لكن الطلب يُحتسب مثل أي طلب آخر." }
    ],
    source: "BUrlG § 7 Abs. 1–3 · https://www.gesetze-im-internet.de/burlg/__7.html"
  }
};
