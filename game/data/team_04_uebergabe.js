/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["team_04_uebergabe"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* Pharma-Coach · Küche · Teamgespräch 04 · "Die Übergabe"
   Konzept freigegeben von Ammar am 11.12.2026. Nur Daten, keine Logik.
   Bildpfade relativ zu game/. Punkte: gruen 10 · gelb 5 · rot 0; Übergabezettel 40. Maximal 100.
   Neue Schritt-Typen: "uebergabe" und "folgen" (siehe TEAM04_Technik_v001.md).
   Optionslängen nach PLAN §63: Spreizung je Frage und Sprache ≤ 30 %. */
window.PC_TEAM = window.PC_TEAM || {};
window.PC_TEAM["team_04"] = {
  id: "team_04",
  card: "assets/Team/PCG_CARD_TEAM04_v001.webp",
  title: { de: "Die Übergabe", en: "The handover", ar: "ما ضاع بين ورديتين" },
  maxPoints: 100,

  intro: {
    img: "assets/Team/PCG_SCN_TEAM04_A_TELEFON_v001.webp",
    text: {
      de: "Ich bin Filialleiter dieser Apotheke. Wie bei uns Schichten übergeben werden, bestimme ich.\n\nMittwoch. Ich habe Frühdienst und fahre um 15:00 Uhr zu einer Fortbildung. Michael übernimmt die Apotheke bis zum Abend. Der Vormittag ist voll.",
      en: "I am the branch manager (Filialleiter) of this pharmacy. How shifts are handed over here is my decision.\n\nWednesday. I'm on the early shift and leave at 3 p.m. for a training course. Michael takes over the pharmacy until the evening. The morning is busy.",
      ar: "أنا مدير هذا الفرع (Filialleiter). طريقة تسليم الورديات عندنا قراري أنا.\n\nالأربعاء. وردية الصباح عليّ، وأغادر في 15:00 إلى دورة تدريبية. Michael يتولى الصيدلية حتى المساء. الصباح مزدحم."
    }
  },

  steps: [
    /* ---------- Teil 1 · Der Vormittag (Erzählung) ---------- */
    {
      id: "vormittag_1", type: "story",
      img: "assets/Team/PCG_SCN_TEAM04_A_TELEFON_v001.webp",
      text: {
        de: "9:40 Uhr. Ein Rezept über Amoxicillin-Saft für ein Kind: Die Dosis passt nicht zum Körpergewicht. Die Kinderärztin ist im Haus unterwegs und ruft nach 15 Uhr zurück. Das Rezept bleibt liegen, der Vater kommt um 17:30 Uhr.\n10:15 Uhr. Kasse 2 hat kaum noch Wechselgeld.\n10:30 Uhr. Der Grippe-Aufsteller steht noch draußen.",
        en: "9:40 a.m. A prescription for amoxicillin syrup for a child: the dose doesn't fit the body weight. The paediatrician is on her rounds and will call back after 3 p.m. The prescription is put on hold; the father comes at 5:30 p.m.\n10:15 a.m. Till 2 is almost out of change.\n10:30 a.m. The flu campaign sign is still outside.",
        ar: "9:40. وصفة شراب Amoxicillin لطفل: الجرعة لا تناسب وزنه. طبيبة الأطفال في جولة، وستتصل بعد 15:00. الوصفة موقوفة، والأب يأتي في 17:30.\n10:15. الفكة في الصندوق 2 قاربت النفاد.\n10:30. لافتة حملة الإنفلونزا ما زالت في الخارج."
      }
    },
    {
      id: "vormittag_2", type: "story",
      img: "assets/Team/PCG_CU_TEAM04_B_INSULIN_v001.webp",
      text: {
        de: "11:20 Uhr. Insulin für einen Patienten in der Botentour um 16:30 Uhr. Es bleibt bis dahin im Kühlschrank und muss in der Kühltasche raus.\n11:25 Uhr. Kühlschrank kontrolliert: 6,2 °C, alles im Bereich.\n12:00 Uhr. In der Küche ist der Kaffee alle.",
        en: "11:20 a.m. Insulin for a patient on the 4:30 p.m. delivery round. It stays in the fridge until then and has to go out in the cooling bag.\n11:25 a.m. Fridge checked: 6.2 °C, everything within range.\n12:00 noon. The kitchen is out of coffee.",
        ar: "11:20. إنسولين لمريض في جولة التوصيل في 16:30. يبقى في البراد حتى ذلك الوقت، ويجب أن يخرج في حقيبة التبريد.\n11:25. فحصت البراد: 6,2 °C، كل شيء ضمن الحدود.\n12:00. نفدت القهوة في المطبخ."
      }
    },
    {
      id: "vormittag_3", type: "story",
      img: "assets/Team/PCG_CU_TEAM04_C_ABHOLFACH_v001.webp",
      text: {
        de: "13:10 Uhr. Levetiracetam war nicht lieferbar und kommt mit der Großhandelslieferung um 16 Uhr. Der Patient hat Tabletten bis morgen früh. Sobald es da ist, muss ihn jemand anrufen.\n13:30 Uhr. Eine Rezeptur ist fertig und freigegeben, sie liegt im Abholfach. Abholung um 17 Uhr.\n14:00 Uhr. Ein Retourenpaket für den Großhandel steht hinten, Abholung um 18 Uhr.",
        en: "1:10 p.m. Levetiracetam was out of stock and comes with the 4 p.m. wholesaler delivery. The patient has tablets until tomorrow morning. Someone has to call him as soon as it arrives.\n1:30 p.m. A compounded preparation is finished and released; it's in the pick-up shelf. Collection at 5 p.m.\n2:00 p.m. A returns parcel for the wholesaler is in the back, pick-up at 6 p.m.",
        ar: "13:10. Levetiracetam لم يكن متوفراً (Nichtverfügbarkeit)، ويصل مع توصيلة المستودع (Großhandel) في 16:00. المريض معه أقراص حتى صباح الغد. حين يصل الدواء يجب أن يتصل به أحد فوراً.\n13:30. مستحضر من مكان التحضير (Rezeptur) جاهز ومُطلق، في رف الاستلام. صاحبه يأتي في 17:00.\n14:00. طرد مرتجعات للمستودع في الخلف، يُستلم في 18:00."
      }
    },

    /* ---------- Teil 2 · Übergabezettel (neuer Typ) ---------- */
    {
      id: "zettel", type: "uebergabe", points: 40, seconds: 45, slots: 5,
      img: "assets/Team/PCG_CU_TEAM04_D_ZETTEL_v001.webp",
      text: {
        de: "14:55 Uhr. Der Zug fährt in zwanzig Minuten. Auf den Zettel passen fünf Zeilen. Was schreibe ich auf?",
        en: "2:55 p.m. The train leaves in twenty minutes. The note has room for five lines. What do I write down?",
        ar: "14:55. القطار بعد عشرين دقيقة. الورقة تتسع لخمسة أسطر. ماذا أكتب؟"
      },
      items: [
        { id: 1, weight: "kritisch", points: 10,
          text: { de: "Rückruf Kinderärztin nach 15 Uhr: Amoxicillin-Dosis", en: "Paediatrician calls back after 3 p.m.: amoxicillin dose", ar: "اتصال طبيبة الأطفال بعد 15:00: جرعة Amoxicillin" } },
        { id: 2, weight: "kritisch", points: 10,
          text: { de: "Insulin für die Botentour 16:30 nur mit Kühltasche", en: "Insulin for the 4:30 delivery only in the cooling bag", ar: "إنسولين جولة 16:30 يخرج في حقيبة تبريد فقط" } },
        { id: 3, weight: "kritisch", points: 10,
          text: { de: "Levetiracetam kommt 16 Uhr: Patient sofort anrufen", en: "Levetiracetam arrives at 4 p.m.: call the patient", ar: "Levetiracetam يصل 16:00: اتصل بالمريض فوراً" } },
        { id: 4, weight: "mittel", points: 5,
          text: { de: "Rezeptur liegt im Abholfach, Abholung um 17 Uhr", en: "Compounded preparation in the pick-up shelf, collected at 5", ar: "مستحضر التحضير (Rezeptur) في رف الاستلام، يُستلم 17:00" } },
        { id: 5, weight: "mittel", points: 5,
          text: { de: "Retourenpaket Großhandel, Abholung 18 Uhr hinten", en: "Wholesaler returns parcel, collected at 6 at the back", ar: "طرد المرتجعات للمستودع (Großhandel)، يُستلم 18:00 من الخلف" } },
        { id: 6, weight: "rauschen", points: 0,
          text: { de: "Kaffee ist alle! Dringend neue Bohnen besorgen!", en: "Out of coffee! Get new beans for the kitchen urgently!", ar: "القهوة نفدت! يجب شراء بن جديد للمطبخ فوراً!" } },
        { id: 7, weight: "rauschen", points: 0,
          text: { de: "Kasse 2: Wechselgeld fast leer, sofort auffüllen!", en: "Till 2: almost no change left, refill it right away!", ar: "الصندوق 2: الفكة قاربت النفاد، املأه حالاً!" } },
        { id: 8, weight: "rauschen", points: 0,
          text: { de: "Grippe-Aufsteller noch draußen, bitte reinholen!", en: "Flu sign is still outside, please bring it in now!", ar: "لافتة الإنفلونزا ما زالت في الخارج، أدخلها!" } },
        { id: 9, weight: "rauschen", points: 0,
          text: { de: "Kühlschrank 6,2 °C gemessen, unbedingt beachten!", en: "Fridge measured at 6.2 °C, pay very close attention!", ar: "حرارة البراد 6,2 °C، انتبه لها جيداً جداً!" } }
      ],
      timeout: {
        de: "Die Zeit ist um. Was auf dem Zettel steht, steht drauf.",
        en: "Time's up. What's on the note is on the note.",
        ar: "انتهى الوقت. ما على الورقة هو ما عليها."
      },
      feedback: {
        de: "Drei Punkte betreffen Patienten: die Rückfrage zur Dosis, das Insulin und das Levetiracetam. Die Ausrufezeichen standen bei den unwichtigsten.",
        en: "Three items concern patients: the dose query, the insulin and the levetiracetam. The exclamation marks were on the least important ones.",
        ar: "ثلاثة أمور تمسّ مرضى: الاستفسار عن الجرعة، والإنسولين، وLevetiracetam. علامات التعجب كانت على أقلها أهمية."
      }
    },

    /* ---------- Teil 3 · Wie übergebe ich? ---------- */
    {
      id: "wie", type: "choice",
      img: "assets/Team/PCG_SCN_TEAM04_E_UEBERGABE_v001.webp",
      text: {
        de: "Ich habe die Jacke schon an. Michael steht hinter dem HV-Tisch. Wie übergebe ich?",
        en: "I've already got my jacket on. Michael is behind the counter. How do I hand over?",
        ar: "لبست سترتي. Michael خلف طاولة البيع (HV-Tisch). كيف أسلّمه؟"
      },
      options: [
        { id: "a", grade: "green", points: 10, rescue: true,
          img: "assets/Team/PCG_SCN_TEAM04_F_RUECKLESEN_v001.webp",
          text: { de: "Zettel gemeinsam durchgehen, Michael liest zurück.", en: "Go through the note together, Michael reads back.", ar: "نراجع الورقة معاً، ويعيد Michael قراءتها." },
          result: { de: "Michael liest Zeile für Zeile vor und fragt am Ende: „Wartet heute noch jemand auf etwas?“ Zwei Minuten, und genau diese Frage holt einen vergessenen Punkt zurück.", en: "Michael reads it out line by line and asks at the end: \"Is anyone still waiting for something today?\" Two minutes, and that very question brings back one forgotten item.", ar: "يقرأ Michael سطراً سطراً ويسأل في النهاية: «هل ينتظر أحد شيئاً اليوم؟» دقيقتان، وهذا السؤال بالذات يعيد أمراً منسياً." } },
        { id: "b", grade: "yellow", points: 5,
          text: { de: "Zettel an den Bildschirm kleben, Michael findet ihn.", en: "Stick the note on the screen, Michael will find it.", ar: "ألصق الورقة على الشاشة، وسيجدها Michael بنفسه." },
          result: { de: "Er findet ihn. Aber niemand prüft, ob er ihn so versteht, wie ich ihn gemeint habe, und für Rückfragen bin ich im Zug.", en: "He finds it. But nobody checks whether he understands it the way I meant it, and I'm on the train for any questions.", ar: "سيجدها. لكن لا أحد يتأكد أنه فهمها كما قصدتُ، وأنا في القطار إن كان عنده سؤال." } },
        { id: "c", grade: "red", points: 0,
          text: { de: "Im Gehen alles erzählen, Michael merkt es sich.", en: "Tell him everything on my way out, he'll remember.", ar: "أقول له كل شيء وأنا خارج، وهو يحفظه." },
          result: { de: "Neun Punkte in vierzig Sekunden, zwischen Tür und Kunde. Am Abend erinnert er sich an den Kaffee.", en: "Nine items in forty seconds, between the door and a customer. In the evening he remembers the coffee.", ar: "تسعة أمور في أربعين ثانية، بين الباب وزبون. في المساء يتذكر القهوة." } }
      ]
    },

    /* ---------- Teil 4 · Donnerstagmorgen: Folgen (neuer Typ) ---------- */
    {
      id: "folgen", type: "folgen",
      img: "assets/Team/PCG_SCN_TEAM04_L_DONNERSTAG_v001.webp",
      text: {
        de: "Donnerstag, 7:50 Uhr. Auf dem HV-Tisch liegt Michaels Zettel vom Abend.",
        en: "Thursday, 7:50 a.m. Michael's note from last night is on the counter.",
        ar: "الخميس، 7:50. على طاولة البيع (HV-Tisch) ورقة Michael من المساء."
      },
      consequences: [
        { item: 1, imgs: ["assets/Team/PCG_SCN_TEAM04_G_MICHAEL_ABEND_v001.webp"],
          text: { de: "Die Kinderärztin rief um 15:20 Uhr an. Michael wusste nicht, worum es ging, und bat um einen Rückruf. Der Vater wartete 40 Minuten, bis alles geklärt war. Falsch abgegeben wurde nichts, aber das Kind bekam die erste Dosis erst spät am Abend.", en: "The paediatrician called at 3:20 p.m. Michael didn't know what it was about and asked her to call back. The father waited 40 minutes until it was sorted out. Nothing was dispensed wrongly, but the child only got the first dose late in the evening.", ar: "اتصلت طبيبة الأطفال في 15:20. لم يعرف Michael الموضوع وطلب أن تعاود الاتصال. انتظر الأب 40 دقيقة حتى اتضح كل شيء. لم يُصرف شيء خطأً، لكن الطفل أخذ أول جرعة في وقت متأخر من المساء." } },
        { item: 2, imgs: ["assets/Team/PCG_CU_TEAM04_H_BOTE_INSULIN_v001.webp"],
          text: { de: "Das Insulin ging um 16:30 Uhr ohne Kühltasche mit, an einem warmen Nachmittag, drei Stunden im Auto. Die Kühlkette ist unterbrochen, die Temperatur unbekannt: Die Packung wird nicht abgegeben, sondern gesperrt, die Temperaturbewertung dokumentiert. Michael ruft den Patienten sofort an: Er hat noch Insulin für den Abend und heute früh. Ersatz geht heute als Erstes raus, bevor sein Vorrat endet; die Kosten trägt die Filiale.", en: "The insulin went out at 4:30 p.m. without a cooling bag, on a warm afternoon, three hours in the car. The cold chain is broken and the temperature unknown: the pack is not handed over but quarantined, and the temperature assessment documented. Michael calls the patient at once: he still has insulin for the evening and this morning. A replacement goes out first thing today, before his supply runs out; the branch bears the cost.", ar: "خرج الإنسولين في 16:30 بلا حقيبة تبريد، في عصر دافئ، ثلاث ساعات في السيارة. سلسلة التبريد (Kühlkette) انقطعت والحرارة مجهولة: العلبة لا تُسلَّم، بل تُعزل ويوثَّق تقييم الحرارة. ويتصل Michael بالمريض فوراً: ما زال عنده إنسولين للمساء ولصباح اليوم. والبديل يخرج اليوم أول شيء قبل أن ينفد ما عنده، والكلفة على الفرع." } },
        { item: 3, imgs: ["assets/Team/PCG_SCN_TEAM04_J_KISTE_v001.webp", "assets/Team/PCG_SCN_TEAM04_I_TELEFON_NACHT_v001.webp"],
          text: { de: "Die Großhandelskiste stand bis zum Abend ungeöffnet am Ende des HV-Tischs. Um 20 Uhr rief der Patient besorgt an, Michael wusste von nichts. Heute früh hat er seine Tabletten bekommen, in letzter Minute.", en: "The wholesaler crate stood unopened at the end of the counter until the evening. At 8 p.m. the patient called, worried; Michael knew nothing about it. He got his tablets this morning, at the last minute.", ar: "بقي صندوق المستودع (Großhandel) مغلقاً عند طرف الطاولة حتى المساء. في 20:00 اتصل المريض قلقاً، ولم يكن Michael يعرف شيئاً. أخذ أقراصه صباح اليوم، في آخر لحظة." } },
        { item: 4, imgs: [],
          text: { de: "Der Kunde mit der Rezeptur fragte selbst danach. Michael hat sie nach kurzem Suchen gefunden.", en: "The customer with the compounded preparation asked for it himself. Michael found it after a short search.", ar: "صاحب المستحضر سأل عنه بنفسه. وجده Michael بعد بحث قصير." } },
        { item: 5, imgs: [],
          text: { de: "Der Fahrer des Großhandels fuhr um 18 Uhr ohne das Retourenpaket. Es geht nächste Woche mit.", en: "The wholesaler's driver left at 6 p.m. without the returns parcel. It goes next week.", ar: "سائق المستودع (Großhandel) غادر في 18:00 دون طرد المرتجعات. سيذهب الأسبوع القادم." } }
      ],
      allClear: {
        de: "Ein ruhiger Abend. Michael hat alles abgehakt, unten steht: „Rückruf erledigt, Insulin mit Kühltasche, Patient informiert.“",
        en: "A quiet evening. Michael has ticked everything off; at the bottom it says: \"Call-back done, insulin in cooling bag, patient informed.\"",
        ar: "مساء هادئ. Michael أشّر على كل شيء، وفي الأسفل كتب: «تم الاتصال، الإنسولين في حقيبة التبريد، المريض أُبلغ.»"
      }
    },

    /* ---------- Teil 5 · Michael ---------- */
    {
      id: "michael", type: "dialog",
      faces: {
        vorwurf:  "assets/Team/PCG_CU_TEAM04_MICHAEL_VORWURF_v001.webp",
        versteht: "assets/Team/PCG_CU_TEAM04_MICHAEL_VERSTEHT_v001.webp"
      },
      startFace: "vorwurf",
      opening: {
        de: "In der Küche wartet Michael auf mich.\nMichael: „Gestern Abend war ich allein mit Dingen, von denen ich nichts wusste.“",
        en: "Michael is waiting for me in the kitchen.\nMichael: \"Last night I was on my own with things I knew nothing about.\"",
        ar: "Michael ينتظرني في المطبخ.\nMichael: «البارحة كنت وحدي مع أمور لم أكن أعرف عنها شيئاً.»"
      },
      openingIfClean: {
        de: "In der Küche wartet Michael auf mich.\nMichael: „Lief alles. Aber ehrlich: Es war knapp, ich musste viel raten.“",
        en: "Michael is waiting for me in the kitchen.\nMichael: \"Everything worked. But honestly: it was close, I had to guess a lot.\"",
        ar: "Michael ينتظرني في المطبخ.\nMichael: «مشى كل شيء. لكن بصراحة: كانت على الحافة، واضطررت إلى التخمين كثيراً.»"
      },
      rounds: [
        { options: [
          { id: "a", grade: "green", points: 10, face: "versteht",
            line:  { de: "„Das lag an meiner Übergabe, nicht an dir.“", en: "\"That was down to my handover, not to you.\"", ar: "«السبب طريقتي في التسليم، لا أنت.»" },
            reply: { de: "Seine Arme lösen sich. „Okay. Danke, dass du das sagst.“", en: "His arms uncross. \"Okay. Thanks for saying that.\"", ar: "يرخي ذراعيه. «حسناً. شكراً لأنك قلتها.»" } },
          { id: "b", grade: "red", points: 0, face: "vorwurf",
            line:  { de: "„Du hättest einfach nachfragen müssen, Michael.“", en: "\"You should simply have asked, Michael.\"", ar: "«كان عليك ببساطة أن تسأل يا Michael.»" },
            reply: { de: "„Wen denn? Du warst im Zug.“ Wer etwas nicht weiß, kann nicht danach fragen.", en: "\"Who? You were on the train.\" Someone who doesn't know about something can't ask about it.", ar: "«أسأل من؟ كنتَ في القطار.» من لا يعرف بالشيء لا يستطيع أن يسأل عنه." } },
          { id: "c", grade: "yellow", points: 5, face: "vorwurf",
            line:  { de: "„Der Zettel klebte doch gut sichtbar am Bildschirm.“", en: "\"The note was stuck right there on the screen.\"", ar: "«الورقة كانت ملصقة على الشاشة أمامك.»" },
            reply: { de: "„Der Zettel, ja. Aber nicht das, was nicht draufstand.“", en: "\"The note, yes. But not what wasn't on it.\"", ar: "«الورقة نعم. لكن ليس ما لم يُكتب فيها.»" } }
        ]},
        { options: [
          { id: "a", grade: "green", points: 10, face: "versteht",
            line:  { de: "„Bau die Übergabe mit mir, du weißt, was fehlt.“", en: "\"Build the handover with me; you know what's missing.\"", ar: "«ابنِ معي طريقة التسليم، فأنت تعرف ما ينقص.»" },
            reply: { de: "„Als Erstes: Wer wartet heute auf was? Das gehört ganz nach oben.“", en: "\"First thing: who is waiting for what today? That goes right at the top.\"", ar: "«أول شيء: من ينتظر ماذا اليوم؟ هذا مكانه في الأعلى.»" } },
          { id: "b", grade: "yellow", points: 5, face: "vorwurf",
            line:  { de: "„Ich schreibe ab jetzt einfach alles auf den Zettel.“", en: "\"From now on I'll just write everything down on the note.\"", ar: "«من الآن سأكتب كل شيء على الورقة وانتهى الأمر.»" },
            reply: { de: "„Dann steht der Kaffee wieder ganz oben.“ Mehr Zeilen sind keine Ordnung.", en: "\"Then the coffee will be right at the top again.\" More lines don't make order.", ar: "«عندها ستكون القهوة في الأعلى من جديد.» الأسطر الأكثر ليست ترتيباً." } },
          { id: "c", grade: "red", points: 0, face: "vorwurf",
            line:  { de: "„Ab morgen gilt mein Formular, ohne Diskussion.“", en: "\"From tomorrow my form applies, no discussion.\"", ar: "«من الغد يُعتمد نموذجي أنا، بلا أي نقاش.»" },
            reply: { de: "Er nickt. Ausfüllen wird er es, aber die Lücken, die nur der Übernehmende sieht, bleiben drin.", en: "He nods. He'll fill it in, but the gaps that only the person taking over can see will stay in it.", ar: "يومئ. سيملؤه، لكن الثغرات التي لا يراها إلا المستلم ستبقى فيه." } }
        ]}
      ]
    },

    /* ---------- Teil 6 · Systemkarten ---------- */
    {
      id: "system", type: "cards", pick: 3,
      text: {
        de: "Damit sich das nicht wiederholt: Welche drei Regeln führe ich ein?",
        en: "So that this doesn't happen again: which three rules do I introduce?",
        ar: "حتى لا يتكرر هذا: أيّ ثلاث قواعد أعتمد؟"
      },
      cards: [
        { id: 1, good: true, points: 10,
          text: { de: "Übergabe nach festem Schema: Lage bis Auftrag.", en: "Handover in a fixed scheme, from situation to task.", ar: "تسليم بترتيب ثابت: من الوضع حتى المطلوب." },
          why:  { de: "Das ist das SBAR-Schema aus der Klinik (Situation, Hintergrund, Einschätzung, Empfehlung), ein im Gesundheitswesen weit verbreitetes Übergabeschema. Die feste Reihenfolge sorgt dafür, dass der Auftrag nicht verloren geht.", en: "That's the SBAR scheme from hospitals (situation, background, assessment, recommendation), a handover scheme widely used in healthcare. The fixed order makes sure the task doesn't get lost.", ar: "هذا مخطط SBAR من المستشفيات (الوضع، الخلفية، التقييم، التوصية)، وهو مخطط تسليم منتشر في القطاع الصحي. الترتيب الثابت يضمن ألا يضيع المطلوب." } },
        { id: 2, good: true, points: 10,
          text: { de: "Offene Vorgänge ins Apothekensystem, nicht auf Zettel.", en: "Open tasks in the pharmacy system, not on notes.", ar: "الأمور المفتوحة في النظام، لا على الأوراق." },
          why:  { de: "Ein Zettel fällt herunter oder bleibt in der Jackentasche. Ein offener Vorgang im System erscheint beim Kunden selbst.", en: "A note falls off or stays in a jacket pocket. An open task in the system shows up with the customer himself.", ar: "الورقة تسقط أو تبقى في جيب السترة. أما الأمر المفتوح في النظام فيظهر عند الزبون نفسه." } },
        { id: 3, good: true, points: 10,
          text: { de: "Zehn feste Minuten Übergabe, mit Zurücklesen.", en: "Ten fixed minutes for handover, with read-back.", ar: "عشر دقائق ثابتة للتسليم، مع إعادة القراءة." },
          why:  { de: "Zurücklesen zeigt sofort, was falsch verstanden wurde, solange der Übergebende noch da ist.", en: "Reading back shows straight away what was misunderstood, while the person handing over is still there.", ar: "إعادة القراءة تكشف فوراً ما فُهم خطأً، والمسلِّم ما زال موجوداً." } },
        { id: 4, good: true, points: 10,
          text: { de: "Kühlware im Botendienst immer deutlich markieren.", en: "Cold items for delivery always clearly marked.", ar: "علامة واضحة دائماً على المبرَّدات في التوصيل (Botendienst)." },
          why:  { de: "Das Insulin hätte die Kühltasche auch ohne Zettel gefunden, wenn die Tüte es gesagt hätte.", en: "The insulin would have found its cooling bag even without the note, if the bag had said so.", ar: "كان الإنسولين سيصل إلى حقيبة التبريد حتى بلا ورقة، لو كانت العلامة على الكيس." } },
        { id: 5, good: false, points: 0,
          text: { de: "Wer geht, bleibt danach am Handy erreichbar.", en: "Whoever leaves stays reachable by phone after.", ar: "من يغادر يبقى متاحاً على الهاتف بعد الدوام." },
          why:  { de: "Dann übergibt niemand mehr ordentlich, weil man ja anrufen kann. Und in der Fortbildung oder im Feierabend ist niemand wirklich erreichbar.", en: "Then nobody hands over properly any more, because you can always call. And at a training course or after work nobody is really reachable.", ar: "عندها لا أحد يسلّم كما يجب، لأن الاتصال ممكن. وفي الدورة أو بعد الدوام لا أحد متاح فعلاً." } },
        { id: 6, good: false, points: 0,
          text: { de: "Jeder schreibt auf, was er selbst für wichtig hält.", en: "Everyone notes down what they think matters.", ar: "كل واحد يكتب ما يراه هو مهماً من الأمور." },
          why:  { de: "Genau das ist gestern passiert. Ohne Struktur stehen die Ausrufezeichen beim Kaffee.", en: "That's exactly what happened yesterday. Without structure the exclamation marks end up on the coffee.", ar: "هذا بالضبط ما حدث أمس. بلا ترتيب تذهب علامات التعجب إلى القهوة." } },
        { id: 7, good: false, points: 0,
          text: { de: "Schriftliche Übergabe nur für neue Kollegen.", en: "A written handover only for new colleagues.", ar: "التسليم المكتوب للزملاء الجدد وحدهم فقط." },
          why:  { de: "Was gestern verloren ging, wäre jedem verloren gegangen, auch Karim nach sechsundzwanzig Jahren.", en: "What got lost yesterday would have got lost with anyone, even with Karim after twenty-six years.", ar: "ما ضاع أمس كان سيضيع مع أي أحد، حتى مع Karim بعد ست وعشرين سنة." } }
      ]
    }
  ],

  epilogue: {
    img: "assets/Team/PCG_SCN_TEAM04_K_SCHEMA_v001.webp",
    text: {
      de: "Am Freitag hängt in der Küche die neue Übergabe: vier Felder, oben „Wer wartet heute auf was?“. Michael hat sie mitgebaut.",
      en: "On Friday the new handover hangs in the kitchen: four boxes, with \"Who is waiting for what today?\" at the top. Michael helped build it.",
      ar: "يوم الجمعة عُلّق في المطبخ نموذج التسليم الجديد: أربعة مربعات، وفي أعلاه «من ينتظر ماذا اليوم؟». Michael شارك في بنائه."
    }
  },
  summary: {
    img: "assets/Team/PCG_CARD_TEAM04_v001.webp",
    heading: { de: "Was ich als Filialleiter gelernt habe", en: "What I learned as branch manager", ar: "ما تعلّمته كمدير فرع" },
    points: [
      { de: "Dringlichkeit ist nicht Wichtigkeit. Zuerst kommt, wer heute auf etwas wartet.", en: "Urgency is not importance. Whoever is waiting for something today comes first.", ar: "الإلحاح ليس الأهمية. أولاً من ينتظر شيئاً اليوم." },
      { de: "Eine Übergabe ist erst fertig, wenn der Übernehmende sie zurückgelesen hat.", en: "A handover is only finished once the person taking over has read it back.", ar: "التسليم لا يكتمل إلا حين يعيد المستلم قراءته." },
      { de: "Was zwischen zwei Schichten verloren geht, verantwortet der, der die Übergabe gestaltet.", en: "Whatever gets lost between two shifts is the responsibility of whoever designs the handover.", ar: "ما يضيع بين ورديتين مسؤولية من يصمّم التسليم." }
    ],
    source: "SBAR: DGAI-Empfehlung zur strukturierten Patientenübergabe · https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9974695/"
  }
};
