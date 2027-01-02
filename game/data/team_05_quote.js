/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["team_05_quote"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* Pharma-Coach · Küche · Teamgespräch 05 · "Die Quote"
   Konzept freigegeben von Ammar am 20.12.2026. Nur Daten, keine Logik.
   Bildpfade relativ zu game/. Punkte: gruen 10 · gelb 5 · rot 0. Maximal 90.
   Neu: story-Overlay "rangliste"; Ende richtet sich nach der Wahl im Schritt "inhaber" (siehe TEAM05_Technik_v001.md).
   Optionslängen nach PLAN §63: Spreizung je Frage und Sprache ≤ 30 %. */
window.PC_TEAM = window.PC_TEAM || {};
window.PC_TEAM["team_05"] = {
  id: "team_05",
  card: "assets/Team/PCG_CARD_TEAM05_v001.webp",
  title: { de: "Die Quote", en: "The quota", ar: "الحصة" },
  maxPoints: 90,

  intro: {
    img: "assets/Team/PCG_SCN_TEAM05_A_MEETING_v001.webp",
    text: {
      de: "Ich bin Filialleiter dieser Apotheke. Zwischen dem Inhaber und meinem Team stehe ich.\n\nMonatsbesprechung, der Inhaber ist per Video zugeschaltet. Die Zahlen gefallen ihm nicht. Ab sofort soll jeder bei 30 % der Kunden ein Zusatzprodukt verkaufen: Vitamine, Nahrungsergänzung, Pflege. In der Küche kommt eine Rangliste an die Wand. Für die Quote bin ich verantwortlich.",
      en: "I am the branch manager (Filialleiter) of this pharmacy. I stand between the owner and my team.\n\nMonthly meeting, the owner joins by video. He doesn't like the figures. From now on everyone is to sell an extra product to 30% of customers: vitamins, supplements, skincare. A ranking goes up on the kitchen wall. I am responsible for the quota.",
      ar: "أنا مدير هذا الفرع (Filialleiter). أقف بين المالك وفريقي.\n\nالاجتماع الشهري، والمالك يشارك عبر الفيديو. الأرقام لا تعجبه. من الآن يجب أن يبيع كل واحد منتجاً إضافياً لـ 30٪ من الزبائن: فيتامينات، ومكملات، ومنتجات عناية. وتُعلَّق في المطبخ لوحة ترتيب. والحصة مسؤوليتي أنا."
    }
  },

  steps: [
    /* ---------- Teil 1 · Zwei Wochen später (Erzählung) ---------- */
    {
      id: "rangliste", type: "story",
      img: "assets/Team/PCG_SCN_TEAM05_B_TAFEL_v001.webp",
      overlay: "rangliste",
      rangliste: [
        { name: { de: "Karim", en: "Karim", ar: "Karim" }, wert: 6 },
        { name: { de: "Michael", en: "Michael", ar: "Michael" }, wert: 41 },
        { name: { de: "Emre", en: "Emre", ar: "Emre" }, wert: 24 }
      ],
      text: {
        de: "Zwei Wochen später. Michael liegt weit vorn, Karim weit hinten, Emre irgendwo dazwischen.",
        en: "Two weeks later. Michael is far ahead, Karim far behind, Emre somewhere in between.",
        ar: "بعد أسبوعين. Michael في المقدمة بفارق كبير، وKarim في الخلف بعيداً، وEmre في مكان ما بينهما."
      }
    },
    {
      id: "michael_verkauf", type: "story",
      img: "assets/Team/PCG_SCN_TEAM05_C_MICHAEL_VERKAUF_v001.webp",
      text: {
        de: "Dienstagvormittag. Eine ältere Dame löst ein Rezept über ihr Blutdruckmittel ein und sagt, sie brauche sonst nichts. Michael legt ihr trotzdem einen Herz-Kreislauf-Komplex für 39,90 € hin: „Den nehmen ganz viele in Ihrem Alter.“ Sie kauft ihn.",
        en: "Tuesday morning. An elderly lady fills a prescription for her blood pressure medicine and says she doesn't need anything else. Michael still puts a cardiovascular supplement for €39.90 in front of her: \"Lots of people your age take this.\" She buys it.",
        ar: "صباح الثلاثاء. سيدة مسنّة تصرف وصفة دواء الضغط، وتقول إنها لا تحتاج شيئاً آخر. ومع ذلك يضع Michael أمامها مكملاً للقلب والدورة الدموية بسعر 39,90 €: «كثيرون في عمرك يأخذونه.» فتشتريه."
      }
    },
    {
      id: "karim_nein", type: "story",
      img: "assets/Team/PCG_SCN_TEAM05_D_KARIM_NEIN_v001.webp",
      text: {
        de: "Karim steht neben dem neuen Aufsteller mit Nahrungsergänzung und verschränkt die Arme. Laut genug, dass das Team es hört: „Ich bin Apotheker, kein Verkäufer.“",
        en: "Karim stands next to the new supplement display with his arms crossed. Loud enough for the team to hear: \"I'm a pharmacist, not a salesman.\"",
        ar: "Karim يقف بجانب رف المكملات الجديد، عاقداً ذراعيه. ويقول بصوت يسمعه الفريق: «أنا صيدلي، لست بائعاً.»"
      }
    },
    {
      id: "beschwerde", type: "story",
      img: "assets/Team/PCG_CU_TEAM05_E_BESCHWERDE_v001.webp",
      text: {
        de: "Am Freitag liegt ein Brief im Postfach, von einem Stammkunden seit zwanzig Jahren: „Früher bin ich zu Ihnen gekommen, weil man mich beraten hat. Jetzt fühle ich mich wie im Drogeriemarkt.“",
        en: "On Friday there's a letter in the mailbox, from a regular customer of twenty years: \"I used to come to you because you advised me. Now I feel like I'm in a drugstore chain.\"",
        ar: "يوم الجمعة رسالة في صندوق البريد، من زبون دائم منذ عشرين سنة: «كنت آتي إليكم لأنكم كنتم تنصحونني. الآن أشعر كأني في متجر عادي.»"
      }
    },

    /* ---------- Teil 2 · Michael ---------- */
    {
      id: "michael", type: "dialog",
      faces: {
        stolz:        "assets/Team/PCG_CU_TEAM05_MICHAEL_STOLZ_v001.webp",
        verunsichert: "assets/Team/PCG_CU_TEAM05_MICHAEL_VERUNSICHERT_v001.webp"
      },
      startFace: "stolz",
      opening: {
        de: "Ich bitte Michael in die Küche. Er zeigt auf die Tafel und strahlt.\nMichael: „41 Prozent! Hast du gesehen?“",
        en: "I ask Michael into the kitchen. He points at the board, beaming.\nMichael: \"41 percent! Did you see?\"",
        ar: "أطلب Michael إلى المطبخ. يشير إلى اللوحة مبتهجاً.\nMichael: «41 بالمئة! هل رأيت؟»"
      },
      rounds: [
        { options: [
          { id: "a", grade: "green", points: 10, face: "verunsichert",
            line:  { de: "„Die Dame brauchte das nicht. So verkaufen wir nicht.“", en: "\"The lady didn't need that. That's not how we sell.\"", ar: "«السيدة لم تكن تحتاجه. لا نبيع بهذه الطريقة.»" },
            reply: { de: "Sein Lächeln verschwindet. „Aber … sie hat doch Ja gesagt.“ Sie hat Ja gesagt, weil ein Apotheker es ihr empfohlen hat. Genau das macht es schwer.", en: "His smile fades. \"But ... she said yes.\" She said yes because a pharmacist recommended it. That's exactly what makes it serious.", ar: "تختفي ابتسامته. «لكن... هي وافقت.» وافقت لأن صيدلياً نصحها. وهذا بالضبط ما يجعل الأمر خطيراً." } },
          { id: "b", grade: "red", points: 0, face: "stolz",
            line:  { de: "„Starke Zahlen! Weiter so, nur etwas dezenter bitte.“", en: "\"Strong numbers! Keep it up, just a bit more discreetly.\"", ar: "«أرقام قوية! استمر، لكن بشيء من التحفظ من فضلك.»" },
            reply: { de: "Er nickt zufrieden. Nächste Woche sind es 48 Prozent, und noch zwei Briefe im Postfach.", en: "He nods, pleased. Next week it's 48 percent, and two more letters in the mailbox.", ar: "يومئ راضياً. في الأسبوع التالي تصير النسبة 48، ومعها رسالتان أخريان في صندوق البريد." } },
          { id: "c", grade: "yellow", points: 5, face: "verunsichert",
            line:  { de: "„Ab sofort verkaufst du gar nichts Zusätzliches mehr.“", en: "\"From now on you don't sell anything extra at all.\"", ar: "«من الآن لا تبيع أي شيء إضافي أبداً، مفهوم؟»" },
            reply: { de: "Er versteht nicht, was falsch war, nur dass es verboten ist. Eine sinnvolle Empfehlung, etwa Vitamin D bei nachgewiesenem Mangel, macht er jetzt auch nicht mehr.", en: "He doesn't understand what was wrong, only that it's forbidden. Now he won't make a sensible recommendation either, such as vitamin D for a proven deficiency.", ar: "لا يفهم ما الخطأ، بل فقط أنه ممنوع. والآن لن يقدّم حتى نصيحة مفيدة، مثل فيتامين D عند نقص مثبت." } }
        ]},
        { options: [
          { id: "a", grade: "green", points: 10, face: "stolz",
            line:  { de: "„Die Quote kläre ich mit ihm. Du empfiehlst, was passt.“", en: "\"I'll sort the quota with him. You recommend what fits.\"", ar: "«الحصة أحلّها أنا معه. وأنت تنصح بما يناسب.»" },
            reply: { de: "Er atmet auf. „Okay. Das kann ich.“", en: "He breathes out. \"Okay. I can do that.\"", ar: "يتنفس الصعداء. «حسناً. هذا أستطيعه.»" } },
          { id: "b", grade: "yellow", points: 5, face: "verunsichert",
            line:  { de: "„Mach deine 30 Prozent, aber bitte nur bei den Jüngeren.“", en: "\"Do your 30 percent, but only with the younger customers.\"", ar: "«حقّق الـ 30٪، لكن مع الزبائن الأصغر سناً فقط.»" },
            reply: { de: "Damit verschiebe ich das Problem nur auf eine andere Altersgruppe. Der Anlass für die Empfehlung fehlt weiterhin.", en: "That only shifts the problem to another age group. There's still no reason for the recommendation.", ar: "هكذا أنقل المشكلة إلى فئة عمرية أخرى فقط. وما زال سبب النصيحة غائباً." } },
          { id: "c", grade: "red", points: 0, face: "verunsichert",
            line:  { de: "„Quote ist Quote, daran können wir leider nichts ändern.“", en: "\"A quota's a quota; there's nothing we can do about it.\"", ar: "«الحصة هي الحصة، لا نستطيع أن نغيّر شيئاً.»" },
            reply: { de: "„Und was soll ich dann machen?“ Ich habe ihm gerade gesagt, dass ich als Filialleiter nichts bewegen kann.", en: "\"So what am I supposed to do?\" I've just told him that as branch manager I can't change anything.", ar: "«إذن ماذا أفعل؟» لقد قلت له للتو إني كمدير فرع لا أستطيع أن أحرّك شيئاً." } }
        ]}
      ]
    },

    /* ---------- Teil 3 · Karim ---------- */
    {
      id: "karim", type: "dialog",
      faces: {
        abweisend: "assets/Team/PCG_CU_TEAM05_KARIM_ABWEISEND_v001.webp",
        versoehnt: "assets/Team/PCG_CU_TEAM05_KARIM_VERSOEHNT_v001.webp"
      },
      startFace: "abweisend",
      opening: {
        de: "Danach Karim. Er setzt sich und verschränkt sofort die Arme.\nKarim: „Ich mach das nicht mit. Punkt.“",
        en: "Then Karim. He sits down and crosses his arms straight away.\nKarim: \"I'm not doing it. Full stop.\"",
        ar: "ثم Karim. يجلس ويعقد ذراعيه فوراً.\nKarim: «لن أشارك في هذا. نقطة.»"
      },
      rounds: [
        { options: [
          { id: "a", grade: "green", points: 10, face: "versoehnt",
            line:  { de: "„Fachlich hast du recht. Bau mit mir eine Lösung.“", en: "\"You're right on substance. Build a fix with me.\"", ar: "«مهنياً معك حق. ابنِ معي حلاً.»" },
            reply: { de: "Seine Arme lösen sich. „Eine Lösung? Gut. Ich hätte da Ideen.“", en: "His arms uncross. \"A solution? All right. I've got ideas.\"", ar: "يرخي ذراعيه. «حل؟ حسناً. عندي أفكار.»" } },
          { id: "b", grade: "red", points: 0, face: "abweisend",
            line:  { de: "„Die Vorgabe gilt für alle hier, auch für dich, Karim.“", en: "\"The target applies to everyone here, you included.\"", ar: "«الهدف يسري على الجميع، وأنت منهم.»" },
            reply: { de: "„Dann eben ohne mich.“ Ich habe den, der fachlich recht hat, gegen mich aufgebracht.", en: "\"Then count me out.\" I've turned the one who's professionally right against me.", ar: "«إذن من دوني.» لقد جعلت من هو محق مهنياً ضدي." } },
          { id: "c", grade: "yellow", points: 5, face: "abweisend",
            line:  { de: "„Mach doch ein bisschen mit, mir zuliebe, bitte.“", en: "\"Just play along a little, for my sake, please.\"", ar: "«شارك قليلاً من فضلك، من أجلي أنا.»" },
            reply: { de: "„Dir zuliebe verkaufe ich Leuten Dinge, die sie nicht brauchen?“ Eine Bitte um einen Gefallen ist kein Argument.", en: "\"For your sake I should sell people things they don't need?\" Asking for a favour isn't an argument.", ar: "«من أجلك أبيع الناس ما لا يحتاجونه؟» طلب المعروف ليس حجة." } }
        ]},
        { options: [
          { id: "a", grade: "green", points: 10, face: "versoehnt",
            line:  { de: "„Kritik gern, aber bei mir, nicht vor dem Team.“", en: "\"Criticism's welcome, but to me, not before the team.\"", ar: "«النقد مرحّب به، لكن عندي، لا أمام الفريق.»" },
            reply: { de: "Er nickt langsam. „Der Satz am Aufsteller war zu laut. Stimmt.“", en: "He nods slowly. \"That line at the display was too loud. True.\"", ar: "يومئ ببطء. «الجملة عند الرف كانت عالية. صحيح.»" } },
          { id: "b", grade: "yellow", points: 5, face: "abweisend",
            line:  { de: "„Ist schon okay, sag ruhig laut, was du denkst.“", en: "\"It's fine, go ahead and say what you think, loudly.\"", ar: "«لا بأس، قل ما تفكر فيه بصوت عالٍ أمام الجميع.»" },
            reply: { de: "Vor dem Team untergräbt das meine Rolle, auch wenn er inhaltlich recht hat.", en: "In front of the team that undermines my role, even if he's right on substance.", ar: "أمام الفريق هذا يهدم دوري، حتى لو كان محقاً في المضمون." } },
          { id: "c", grade: "red", points: 0, face: "abweisend",
            line:  { de: "„Noch so ein Auftritt, und ich melde das dem Chef.“", en: "\"One more scene like that and I'll report it to the owner.\"", ar: "«مشهد آخر كهذا وسأبلغ المالك فوراً بما حدث.»" },
            reply: { de: "Drohen statt führen. Nach sechsundzwanzig Jahren bleibt davon nur die Kränkung.", en: "Threatening instead of leading. After twenty-six years, all that's left is the hurt.", ar: "تهديد بدل القيادة. وبعد ست وعشرين سنة لا يبقى منه إلا الجرح." } }
        ]}
      ]
    },

    /* ---------- Teil 4 · Der Inhaber (entscheidet das Ende) ---------- */
    {
      id: "inhaber", type: "choice", decidesEnding: true,
      img: "assets/Team/PCG_SCN_TEAM05_F_VIDEOCALL_v001.webp",
      text: {
        de: "Am Montag ist der Inhaber wieder per Video da.\nInhaber: „Und? Wie läuft die Quote?“",
        en: "On Monday the owner is on video again.\nOwner: \"Well? How's the quota going?\"",
        ar: "يوم الإثنين يعود المالك عبر الفيديو.\nالمالك: «إذن؟ كيف تسير الحصة؟»"
      },
      options: [
        { id: "a", grade: "green", points: 10, ending: "A",
          text: { de: "„Ich zeige Ihnen ein besseres Maß: Empfehlung mit Anlass.“", en: "\"Let me show you a better measure: reasoned advice.\"", ar: "«سأريك مقياساً أفضل: النصيحة حين يوجد سبب.»" },
          result: { de: "Ich lege ihm die Zahlen hin: Zusatzumsatz, aber auch Beschwerden und Stammkunden. Ich schlage vor, Empfehlungen mit fachlichem Anlass zu zählen. Er ist skeptisch, gibt mir aber drei Monate.", en: "I put the figures in front of him: extra sales, but also complaints and regular customers. I propose counting recommendations with a professional reason. He's sceptical but gives me three months.", ar: "أضع أمامه الأرقام: المبيعات الإضافية، لكن أيضاً الشكاوى والزبائن الدائمين. وأقترح أن نحتسب النصائح التي لها سبب مهني. يتشكك، لكنه يعطيني ثلاثة أشهر." } },
        { id: "b", grade: "red", points: 0, ending: "B",
          text: { de: "„Die Quote setze ich um, ganz genau so, wie Sie es wollen.“", en: "\"I'll implement the quota exactly the way you want it.\"", ar: "«سأنفّذ الحصة تماماً كما تريد، ودون أي تغيير.»" },
          result: { de: "Er ist zufrieden. Ich habe ihm nicht gesagt, was die Quote im Laden anrichtet.", en: "He's satisfied. I haven't told him what the quota is doing in the shop.", ar: "هو راضٍ. لكني لم أقل له ما تفعله الحصة في الصيدلية." } },
        { id: "c", grade: "yellow", points: 5, ending: "C",
          text: { de: "„Bei der Quote mache ich nicht mit, sie ist unethisch.“", en: "\"I won't go along with this quota; it's unethical.\"", ar: "«لن أشارك في الحصة، إنها غير أخلاقية.»" },
          result: { de: "In der Sache habe ich recht, aber ich bringe keine Alternative mit. Er hört nur, dass sein Filialleiter nicht mitzieht.", en: "I'm right on substance, but I bring no alternative. All he hears is that his branch manager won't cooperate.", ar: "أنا محق في المضمون، لكني لا أقدّم بديلاً. كل ما يسمعه أن مدير فرعه لا يتعاون." } }
      ]
    },

    /* ---------- Teil 5 · Die Tafel ---------- */
    {
      id: "tafel", type: "choice",
      img: "assets/Team/PCG_CU_TEAM05_EMRE_BESORGT_v001.webp",
      text: {
        de: "Emre bleibt in der Küche vor der Rangliste stehen.\nEmre: „Werden wir eigentlich an dieser Tafel gemessen?“",
        en: "Emre stops in front of the ranking in the kitchen.\nEmre: \"Are we actually being judged by this board?\"",
        ar: "Emre يتوقف أمام لوحة الترتيب في المطبخ.\nEmre: «هل سيُحكم علينا فعلاً بهذه اللوحة؟»"
      },
      options: [
        { id: "a", grade: "green", points: 10,
          text: { de: "„Ab jetzt zählen Beratungsfälle, keine Stückzahlen.“", en: "\"From now on we count counselling cases, not units.\"", ar: "«من الآن نحتسب حالات الاستشارة، لا عدد القطع.»" },
          result: { de: "Was an der Wand hängt, steuert das Verhalten. Gute Beratungsfälle zu besprechen ändert das Ziel, ohne den Inhaber zu übergehen.", en: "What hangs on the wall drives behaviour. Discussing good counselling cases changes the goal without going over the owner's head.", ar: "ما يُعلَّق على الحائط يوجّه السلوك. ومناقشة حالات الاستشارة الجيدة تغيّر الهدف دون تجاوز المالك." } },
        { id: "b", grade: "red", points: 0,
          text: { de: "„Die Tafel bleibt, Zahlen zählen nun mal am meisten.“", en: "\"The board stays; numbers just matter most.\"", ar: "«اللوحة باقية، فالأرقام هي الأهم في النهاية دائماً.»" },
          result: { de: "Dann misst sich das Team weiter an Stückzahlen, und Michael wird wieder der Beste sein, auf Kosten der Kunden.", en: "Then the team keeps measuring itself by units, and Michael will be top again, at the customers' expense.", ar: "عندها يواصل الفريق قياس نفسه بعدد القطع، ويعود Michael الأول، على حساب الزبائن." } },
        { id: "c", grade: "yellow", points: 5,
          text: { de: "„Ich nehme die Tafel einfach ab, ohne Erklärung.“", en: "\"I'll just take the board down, without explanation.\"", ar: "«سأنزع اللوحة ببساطة، ودون أي شرح لأحد.»" },
          result: { de: "Das Team ist erleichtert, aber der Inhaber erfährt es von anderen. Ohne Erklärung wirkt es wie ein stiller Aufstand.", en: "The team is relieved, but the owner hears about it from others. Without explanation it looks like a silent revolt.", ar: "الفريق يرتاح، لكن المالك يعرف من غيري. وبلا شرح يبدو الأمر تمرداً صامتاً." } }
      ]
    },

    /* ---------- Teil 6 · Drei Monate später ---------- */
    {
      id: "spaeter", type: "timeskip",
      text: { de: "Drei Monate später.", en: "Three months later.", ar: "بعد ثلاثة أشهر." },
      endingFrom: "inhaber",
      endings: {
        A: {
          imgs: ["assets/Team/PCG_SCN_TEAM05_I_TEAM_GUT_v001.webp", "assets/Team/PCG_CU_TEAM05_G_ZAHLEN_v001.webp"],
          text: {
            de: "Der Aufsteller ist kleiner geworden. Das Team bespricht jeden Freitag zwei gute Beratungsfälle. Der Zusatzumsatz liegt etwas über dem Stand vor der Quote, die Beschwerden sind verschwunden, und der Stammkunde mit dem Brief kommt wieder. Der Inhaber hat die Quote gestrichen.",
            en: "The display has got smaller. Every Friday the team discusses two good counselling cases. Extra sales are a little above where they were before the quota, the complaints have stopped, and the regular customer who wrote the letter is back. The owner has dropped the quota.",
            ar: "صار الرف أصغر. كل جمعة يناقش الفريق حالتي استشارة جيدتين. المبيعات الإضافية أعلى قليلاً مما كانت قبل الحصة، والشكاوى اختفت، والزبون الدائم صاحب الرسالة عاد. والمالك ألغى الحصة."
          }
        },
        B: {
          imgs: ["assets/Team/PCG_SCN_TEAM05_H_KARIM_WEG_v001.webp"],
          text: {
            de: "Im ersten Monat stieg der Umsatz. Dann blieben Stammkunden weg. Auf dem Küchentisch liegt Karims Kündigung, sein Kittel hängt allein an der Tür.",
            en: "In the first month sales went up. Then regular customers stayed away. Karim's resignation lies on the kitchen table, his white coat hanging alone by the door.",
            ar: "في الشهر الأول ارتفعت المبيعات. ثم انقطع الزبائن الدائمون. على طاولة المطبخ استقالة Karim، ومعطفه معلّق وحده عند الباب."
          }
        },
        C: {
          imgs: ["assets/Team/PCG_SCN_TEAM05_J_AUSHANG_v001.webp"],
          text: {
            de: "An der Küchenwand hängt ein neuer Aushang, unterschrieben vom Inhaber: Die Quote steigt auf 35 Prozent, und er prüft sie jetzt selbst, ohne mich. Seitdem führt er die Filiale über meinen Kopf hinweg.",
            en: "A new notice hangs on the kitchen wall, signed by the owner: the quota rises to 35 percent, and he now checks it himself, without me. Since then he has run the branch over my head.",
            ar: "على حائط المطبخ إعلان جديد بتوقيع المالك: الحصة ترتفع إلى 35٪، وهو من يراقبها الآن بنفسه، بدوني. ومنذ ذلك الحين يدير الفرع من فوق رأسي."
          }
        }
      }
    },

    /* ---------- Teil 7 · Systemkarten ---------- */
    {
      id: "system", type: "cards", pick: 3,
      text: {
        de: "Damit Umsatz und Beratung zusammenpassen: Welche drei Regeln gelten bei uns?",
        en: "So that sales and counselling fit together: which three rules apply here?",
        ar: "حتى يتوافق البيع مع الاستشارة: أيّ ثلاث قواعد نعتمد؟"
      },
      cards: [
        { id: 1, good: true, points: 10,
          text: { de: "Nur empfehlen, wenn das Gespräch Anlass gibt.", en: "Recommend only when the talk gives a reason.", ar: "لا ننصح إلا حين يعطي الحديث سبباً." },
          why:  { de: "Beratung dient der Arzneimittelsicherheit, darauf richtet § 20 ApBetrO sie aus. Eine Empfehlung ohne Anlass ist Verkauf, keine Beratung.", en: "Counselling serves medicine safety; that's what § 20 ApBetrO directs it at. A recommendation without a reason is selling, not counselling.", ar: "الاستشارة تخدم سلامة الدواء، وإلى ذلك يوجّهها § 20 ApBetrO. والنصيحة بلا سبب بيع، لا استشارة." } },
        { id: 2, good: true, points: 10,
          text: { de: "Ziele gemeinsam mit dem Inhaber festlegen.", en: "Set targets together with the owner, not alone.", ar: "تحديد الأهداف بالاتفاق مع المالك." },
          why:  { de: "Der Filialleiter übersetzt in beide Richtungen: die Ziele des Inhabers ins Team und die Wirklichkeit des Ladens zum Inhaber.", en: "The branch manager translates both ways: the owner's goals to the team, and the reality of the shop to the owner.", ar: "مدير الفرع يترجم في الاتجاهين: أهداف المالك إلى الفريق، وواقع الصيدلية إلى المالك." } },
        { id: 3, good: true, points: 10,
          text: { de: "Gute Beratungsfälle besprechen statt Ranglisten.", en: "Discuss good counselling cases, not rankings.", ar: "مناقشة الاستشارات الجيدة بدل الترتيب." },
          why:  { de: "Eine Rangliste belohnt den, der am meisten verkauft, nicht den, der am besten berät.", en: "A ranking rewards whoever sells most, not whoever advises best.", ar: "لوحة الترتيب تكافئ من يبيع أكثر، لا من ينصح أفضل." } },
        { id: 4, good: true, points: 10,
          text: { de: "Kritik an Vorgaben intern, nicht vor dem Team.", en: "Criticise targets internally, not before the team.", ar: "نقد الأهداف داخلياً، لا أمام الفريق." },
          why:  { de: "Karim hatte inhaltlich recht. Laut vor dem Team wurde daraus ein Machtkampf statt einer Lösung.", en: "Karim was right on substance. Said loudly in front of the team, it became a power struggle instead of a solution.", ar: "Karim كان محقاً في المضمون. لكن قوله بصوت عالٍ أمام الفريق حوّله إلى صراع على السلطة بدل حل." } },
        { id: 5, good: false, points: 0,
          text: { de: "Eine Rangliste mit Prämie für den Besten.", en: "A ranking with a bonus for whoever sells most.", ar: "لوحة ترتيب مع مكافأة لمن يبيع أكثر." },
          why:  { de: "Eine Prämie verstärkt genau das Verhalten, das zur Beschwerde geführt hat.", en: "A bonus reinforces exactly the behaviour that led to the complaint.", ar: "المكافأة تقوّي بالضبط السلوك الذي أدى إلى الشكوى." } },
        { id: 6, good: false, points: 0,
          text: { de: "Zusatzempfehlungen grundsätzlich ganz verbieten.", en: "Ban all extra recommendations completely.", ar: "منع النصائح الإضافية منعاً كلياً." },
          why:  { de: "Dann fehlt auch die sinnvolle Empfehlung, etwa Vitamin D bei nachgewiesenem Mangel.", en: "Then the sensible recommendation goes missing too, such as vitamin D for a proven deficiency.", ar: "عندها تغيب حتى النصيحة المفيدة، مثل فيتامين D عند نقص مثبت." } }
      ]
    }
  ],

  summary: {
    img: "assets/Team/PCG_CARD_TEAM05_v001.webp",
    heading: { de: "Was ich als Filialleiter gelernt habe", en: "What I learned as branch manager", ar: "ما تعلّمته كمدير فرع" },
    points: [
      { de: "Der Filialleiter übersetzt in beide Richtungen. Wer Vorgaben nur weiterreicht oder nur blockiert, verliert eine Seite.", en: "The branch manager translates both ways. Whoever only passes targets on, or only blocks them, loses one side.", ar: "مدير الفرع يترجم في الاتجاهين. ومن ينقل الأهداف فقط أو يرفضها فقط، يخسر أحد الطرفين." },
      { de: "Was man misst, bekommt man. Wer Stückzahlen misst, bekommt Stückzahlen, auch auf Kosten der Beratung.", en: "You get what you measure. Measure units and you get units, even at the expense of counselling.", ar: "ما تقيسه هو ما تحصل عليه. من يقيس عدد القطع يحصل على عدد القطع، حتى على حساب الاستشارة." },
      { de: "Wer fachlich recht hat, bekommt eine Rolle in der Lösung, aber keine Bühne gegen den Filialleiter.", en: "Whoever is right professionally gets a role in the solution, but not a stage against the branch manager.", ar: "من هو محق مهنياً يحصل على دور في الحل، لا على منصة ضد مدير الفرع." }
    ],
    source: "ApBetrO § 20 · https://www.gesetze-im-internet.de/apobetro_1987/__20.html"
  }
};


/* Modell-Schritt M07 (eingebaut 02.01.2027, von Ammar am 28.12.2026 abgenommen): Monatssimulator,
   neuer Schritt nach «Drei Monate spaeter», vor den drei Regeln. 10 Punkte, erst wenn alle vier
   Anzeigen im gruenen Bereich sind. Die Zahlen sind veranschaulichend (Formeln: Vorschlag Technik). */
(function(){
var MONAT_MODELL={"regler": [{"id": "druck", "start": 0.8}, {"id": "zeit", "start": 0.3}, {"id": "team", "start": 0.3}], "anzeigen": [{"id": "umsatz", "max": 130, "grenze": 110}, {"id": "vertrauen", "max": 100, "grenze": 70}, {"id": "beschwerden", "max": 30, "grenze": 4, "weniger": true}, {"id": "stimmung", "max": 100, "grenze": 70}], "f": {"vZ": 6, "vD": 10, "vT": 2, "v0": 2, "sT": 6, "sD": 8, "sZ": 2, "s0": 2, "b0": 1, "bD": 6, "bZ": 3, "uD": 6, "uV": 0.08}};
var MONAT_TXT={"de": {"kicker": "Küche · Teamgespräch 05 · Der Monat", "title": "Ich stelle meinen Monat ein.", "say": "Stell die drei Regler ein und lass den Monat laufen. Ziel: alle vier Anzeigen im grünen Bereich.", "regler": {"druck": ["Verkaufsdruck", "Wie stark drängt das Team auf Zusatzprodukte?"], "zeit": ["Beratungszeit", "Wie viel Zeit bekommt jeder Kunde?"], "team": ["Rückhalt im Team", "Wie sehr stehe ich hinter meinen Leuten?"]}, "anzeigen": {"umsatz": "Umsatz (Vormonat = 100 %)", "vertrauen": "Vertrauen der Kunden", "beschwerden": "Beschwerden im Monat", "stimmung": "Stimmung im Team"}, "los": "Monat laufen lassen", "nochmal": "Neu einstellen und noch einmal", "woche": "Woche {n} von 4", "hello": "So sieht die Quote des Inhabers aus: viel Druck, wenig Zeit, wenig Rückhalt.", "warum": {"umsatz": "Der Umsatz bleibt zu niedrig. Ganz ohne Empfehlung bekommen Kunden auch nicht, was ihnen wirklich hilft. Eine Empfehlung mit Anlass darf sein.", "vertrauen": "Das Vertrauen sinkt. Zu viel Druck oder zu wenig Zeit für die Beratung, und die Stammkunden merken es.", "beschwerden": "Zu viele Beschwerden. Wer Kunden etwas aufdrängt, bekommt Briefe wie den vom Stammkunden.", "stimmung": "Die Stimmung im Team kippt. Ohne meinen Rückhalt arbeitet jeder für die Rangliste, nicht fürs Team."}, "geschafft": "Alle vier im grünen Bereich. Umsatz und Beratung passen zusammen, wenn eine Empfehlung einen Anlass hat.", "zahlenHinweis": "Die Zahlen sind veranschaulichend, keine echten Werte einer Apotheke.", "okH": "Der Monat passt", "punkte": "Punkte", "skip": "Diesen Schritt überspringen", "nochmalSeite": "Noch einmal", "expl": "<ul class=\"md-li\"><li>Viel Verkaufsdruck bringt kurz mehr Umsatz, kostet aber Vertrauen und bringt Beschwerden.</li><li>Ohne jede Empfehlung fehlt Umsatz, und Kunden verpassen, was ihnen hilft.</li><li>Empfehlung mit Anlass, genug Zeit für die Beratung und Rückhalt im Team tragen den Umsatz auf Dauer.</li></ul>", "hinweis": "M07 · team_05, Vorschlag: neuer Schritt nach «Drei Monate später», vor den drei Regeln. Formeln und Texte vorläufig (Vorschlag Technik), HV-Tisch legt sie fest."}, "en": {"kicker": "Kitchen · Team talk 05 · The month", "title": "I set up my month.", "say": "Set the three sliders and let the month run. Goal: all four indicators in the green zone.", "regler": {"druck": ["Sales pressure", "How hard does the team push extra products?"], "zeit": ["Consultation time", "How much time does each customer get?"], "team": ["Backing for the team", "How much do I stand behind my people?"]}, "anzeigen": {"umsatz": "Revenue (last month = 100%)", "vertrauen": "Customer trust", "beschwerden": "Complaints this month", "stimmung": "Team mood"}, "los": "Let the month run", "nochmal": "Adjust and run again", "woche": "Week {n} of 4", "hello": "This is the owner's quota: lots of pressure, little time, little backing.", "warum": {"umsatz": "Revenue stays too low. With no recommendations at all, customers also miss what would really help them. A recommendation with a reason is fine.", "vertrauen": "Trust is falling. Too much pressure or too little time for advice, and regular customers notice.", "beschwerden": "Too many complaints. Pushing products on customers brings letters like the one from the regular customer.", "stimmung": "Team mood is tipping. Without my backing, everyone works for the ranking, not for the team."}, "geschafft": "All four in the green zone. Revenue and advice fit together when a recommendation has a reason.", "zahlenHinweis": "The numbers are illustrative, not real figures from a pharmacy.", "okH": "The month works", "punkte": "points", "skip": "Skip this step", "nochmalSeite": "Once more", "expl": "<ul class=\"md-li\"><li>High sales pressure brings more revenue briefly, but costs trust and brings complaints.</li><li>With no recommendations at all, revenue is missing and customers miss what helps them.</li><li>Recommendations with a reason, enough time for advice and backing for the team carry revenue in the long run.</li></ul>", "hinweis": "M07 · team_05, proposal: new step after \"Three months later\", before the three rules. Formulas and texts provisional (Technik proposal); HV-Tisch decides them."}, "ar": {"kicker": "المطبخ · حديث الفريق 05 · الشهر", "title": "أضبط شهري.", "say": "اضبط المنزلقات الثلاثة ودع الشهر يجري. الهدف: المؤشرات الأربعة كلها في المنطقة الخضراء.", "regler": {"druck": ["ضغط البيع", "إلى أي حد يُلحّ الفريق على المنتجات الإضافية؟"], "zeit": ["وقت الاستشارة", "كم من الوقت يأخذ كل زبون؟"], "team": ["دعم الفريق", "إلى أي حد أقف خلف فريقي؟"]}, "anzeigen": {"umsatz": "الإيراد (الشهر السابق = 100 %)", "vertrauen": "ثقة الزبائن", "beschwerden": "الشكاوى في الشهر", "stimmung": "مزاج الفريق"}, "los": "دع الشهر يجري", "nochmal": "اضبط من جديد وأعد", "woche": "الأسبوع {n} من 4", "hello": "هكذا تبدو حصة المالك: ضغط كبير، ووقت قليل، ودعم قليل.", "warum": {"umsatz": "الإيراد يبقى منخفضاً. من دون أي توصية لا يحصل الزبائن أيضاً على ما يساعدهم فعلاً. التوصية التي لها سبب مقبولة.", "vertrauen": "الثقة تنخفض. ضغط كثير أو وقت قليل للاستشارة، والزبائن الدائمون يلاحظون ذلك.", "beschwerden": "شكاوى كثيرة. من يفرض المنتجات على الزبائن تصله رسائل مثل رسالة الزبون الدائم.", "stimmung": "مزاج الفريق ينهار. من دون دعمي يعمل كل واحد للوحة الترتيب، لا للفريق."}, "geschafft": "المؤشرات الأربعة في المنطقة الخضراء. الإيراد والاستشارة يتفقان حين يكون للتوصية سبب.", "zahlenHinweis": "الأرقام للتوضيح فقط، وليست أرقاماً حقيقية من صيدلية.", "okH": "الشهر متوازن", "punkte": "نقاط", "skip": "تخطَّ هذه الخطوة", "nochmalSeite": "مرة أخرى", "expl": "<ul class=\"md-li\"><li>ضغط البيع الكبير يرفع الإيراد قليلاً لفترة قصيرة، لكنه يكلّف الثقة ويجلب الشكاوى.</li><li>من دون أي توصية ينقص الإيراد، ويفوت الزبائن ما يساعدهم.</li><li>التوصية التي لها سبب، ووقت كافٍ للاستشارة، ودعم الفريق تحمل الإيراد على المدى الطويل.</li></ul>", "hinweis": "M07 · team_05، اقتراح: خطوة جديدة بعد «بعد ثلاثة أشهر» وقبل القواعد الثلاث. المعادلات والنصوص مؤقتة (اقتراح Technik)، ومحادثة HV-Tisch تحددها."}};
var T=window.PC_TEAM&&PC_TEAM.team_05; if(!T) return;
var i=-1; T.steps.forEach(function(x,k){ if(x.id==='spaeter') i=k; }); if(i<0||T.steps.some(function(x){return x.type==='monat';})) return;
T.steps.splice(i+1,0,{type:'monat', id:'monat', points:10, modell:MONAT_MODELL, txt:MONAT_TXT});
if(T.maxPoints) T.maxPoints+=10;
})();
