/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["qms_ch02"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
window.PCQmsChapters=window.PCQmsChapters||{};
window.PCQmsChapters.ch02={
  "id": "ch02",
  "titel": {
    "de": "Beschaffung & Lagerung",
    "en": "Procurement & storage",
    "ar": "شراء الأدوية وتخزينها"
  },
  "card": "assets/QMS/qms_card_ch02.webp",
  "einleitung": {
    "de": "Ein Jahr im Lager. Fünf Ereignisse – jedes fragt nicht, ob etwas fehlt, sondern was sich im Handbuch ändern muss.",
    "en": "One year in the storeroom. Five events – none asks whether something is missing, each asks what must change in the handbook.",
    "ar": "سنة كاملة في المخزن. خمسة أحداث، والسؤال في كل منها ليس «ما الناقص؟» بل «ماذا يجب أن يتغير في دليل الجودة (QM-Handbuch)؟»."
  },
  "ereignisse": [
    {
      "id": "q02_01",
      "monat": 3,
      "typ": "baukasten",
      "profil": "immer",
      "img": "assets/QMS/qms_bk_wareneingang.webp",
      "quelle": "§ 12 ApBetrO · § 1a Abs. 3 ApBetrO · Delegierte Verordnung (EU) 2016/161",
      "titel": {
        "de": "Die Wareneingangs-SOP neu schreiben",
        "en": "Rewriting the goods-receipt SOP",
        "ar": "إعادة كتابة تعليمات استلام البضاعة (Wareneingang)"
      },
      "text": {
        "de": "März. Eine Kühlbox stand 50 Minuten unbeachtet an der Hintertür. Die alte SOP ist eine halbe Seite Fließtext. Du baust sie neu: Wähle die Schritte, die hineingehören, und bring sie in die richtige Reihenfolge.",
        "en": "March. A cool box stood unattended at the back door for 50 minutes. The old SOP is half a page of prose. You rebuild it: pick the steps that belong in it and put them in the right order.",
        "ar": "مارس. صندوق تبريد بقي 50 دقيقة عند الباب الخلفي ولم ينتبه له أحد. والتعليمات القديمة نصف صفحة من الكلام المتواصل. سأكتبها من جديد: اختر الخطوات التي يجب أن تكون فيها، ورتبها بالترتيب الصحيح."
      },
      "karten": [
        {
          "id": "k1",
          "rolle": "pflicht",
          "pos": 1,
          "text": {
            "de": "Lieferung sofort annehmen – nie unbeaufsichtigt draußen lassen.",
            "en": "Accept the delivery immediately – never leave it unattended outside.",
            "ar": "أستلم البضاعة فوراً، ولا أتركها في الخارج دون مراقبة أبداً."
          },
          "erkl": {
            "de": "Ohne diesen Schritt beginnt alles andere zu spät.",
            "en": "Without this step everything else starts too late.",
            "ar": "دون هذه الخطوة، يبدأ كل ما بعدها متأخراً."
          }
        },
        {
          "id": "k2",
          "rolle": "pflicht",
          "pos": 2,
          "text": {
            "de": "Kühlware zuerst: Transportbox und Temperaturanzeige prüfen, sofort in den Kühlschrank.",
            "en": "Cold-chain goods first: check transport box and temperature indicator, straight into the fridge.",
            "ar": "البضاعة المبردة (Kühlware) أولاً: أفحص صندوق النقل ومؤشر الحرارة، ثم أضعها في الثلاجة فوراً."
          },
          "erkl": {
            "de": "Die Reihenfolge ist hier der Inhalt: Kühlware wartet nicht auf den Lieferschein-Abgleich.",
            "en": "Here the order is the content: cold-chain goods do not wait for the delivery-note check.",
            "ar": "الترتيب هنا هو الأهم: البضاعة المبردة (Kühlware) لا تنتظر حتى ننتهي من مطابقة ورقة التسليم (Lieferschein)."
          }
        },
        {
          "id": "k3",
          "rolle": "pflicht",
          "pos": 3,
          "text": {
            "de": "Lieferung mit Lieferschein und Bestellung abgleichen.",
            "en": "Match the delivery against delivery note and order.",
            "ar": "أطابق البضاعة مع ورقة التسليم (Lieferschein) ومع الطلبية."
          },
          "erkl": {
            "de": "Logistischer Teil – darf auch die PKA übernehmen.",
            "en": "The logistics part – a PKA may do this.",
            "ar": "هذا جزء إداري، ويجوز أن يقوم به موظف PKA أيضاً."
          }
        },
        {
          "id": "k4",
          "rolle": "pflicht",
          "pos": 4,
          "text": {
            "de": "Stichprobenprüfung durch pharmazeutisches Personal: Packung unversehrt, Verfalldatum, Charge.",
            "en": "Sample check by pharmaceutical staff: pack intact, expiry date, batch.",
            "ar": "فحص عينة يقوم به موظف صيدلاني: هل العلبة سليمة؟ ما تاريخ انتهاء الصلاحية؟ ما رقم التشغيلة (Charge)؟"
          },
          "erkl": {
            "de": "§ 12 ApBetrO verlangt die Prüfung; als pharmazeutische Tätigkeit gehört sie zu Apotheker oder PTA.",
            "en": "§ 12 ApBetrO requires the check; as a pharmaceutical activity it belongs to a pharmacist or PTA.",
            "ar": "المادة § 12 ApBetrO تفرض هذا الفحص، ولأنه عمل صيدلاني فيقوم به صيدلي أو PTA."
          }
        },
        {
          "id": "k5",
          "rolle": "pflicht",
          "pos": 5,
          "text": {
            "de": "Beanstandete Ware kennzeichnen, absondern, Großhandel informieren.",
            "en": "Label and separate rejected goods, inform the wholesaler.",
            "ar": "أضع علامة على البضاعة المرفوضة، وأعزلها، وأبلغ المستودع (Großhandel)."
          },
          "erkl": {
            "de": "Ohne Absonderung landet die Ware wieder im Regal.",
            "en": "Without separation the goods end up back on the shelf.",
            "ar": "إذا لم تُعزل البضاعة، فستعود إلى الرف."
          }
        },
        {
          "id": "k6",
          "rolle": "pflicht",
          "pos": 6,
          "text": {
            "de": "Einlagern und die Prüfung protokollieren: Präparat, Charge, Datum, Prüfmethode, Ergebnis, Kürzel des Prüfers, bei PTA auch des Aufsicht führenden Apothekers.",
            "en": "Store and record the check: product, batch, date, method, result, the checker's initials, and for a PTA the supervising pharmacist's too.",
            "ar": "أخزن البضاعة وأسجّل الفحص: المستحضر، والتشغيلة (Charge)، والتاريخ، وطريقة الفحص، والنتيجة، والأحرف الأولى لمن فحص، ومع PTA أيضاً للصيدلي المشرف."
          },
          "erkl": {
            "de": "Ein Kürzel allein trennt die Prüfung nicht vom bloßen Wareneingang. Was nicht vollständig protokolliert ist, ist für die Aufsicht nicht geprüft.",
            "en": "Initials alone do not separate the check from mere goods receipt. What is not fully recorded has not been checked, as far as the inspector is concerned.",
            "ar": "الأحرف الأولى وحدها لا تفرّق بين الفحص ومجرد استلام البضاعة. وما لم يُسجَّل كاملاً، تعتبر جهة الرقابة (Aufsichtsbehörde) أنه لم يُفحص."
          }
        },
        {
          "id": "f1",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Jede Packung schon beim Wareneingang in securPharm ausbuchen.",
            "en": "Decommission every pack in securPharm at goods receipt.",
            "ar": "أسجل خروج كل علبة في نظام securPharm من لحظة استلامها."
          },
          "erkl": {
            "de": "Falsch: Ausgebucht wird bei der Abgabe an den Patienten. Beim Wareneingang wäre die Packung danach nicht mehr abgabefähig.",
            "en": "Wrong: decommissioning happens at dispensing to the patient. Done at receipt, the pack could no longer be dispensed.",
            "ar": "خطأ: تسجيل خروج العلبة يكون عند صرفها للمريض. ولو فعلته عند الاستلام (Wareneingang) لما عاد بالإمكان صرف العلبة (Abgabe)."
          }
        },
        {
          "id": "f2",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Kühlware vor dem Einräumen bei Raumtemperatur akklimatisieren lassen.",
            "en": "Let cold-chain goods acclimatise at room temperature before storing.",
            "ar": "أترك البضاعة المبردة (Kühlware) قليلاً في حرارة الغرفة قبل أن أضعها في الثلاجة."
          },
          "erkl": {
            "de": "Falsch: Kühlware kommt sofort in den Kühlschrank. Ob eine Abweichung schadet, hängt vom Produkt, von Dauer und Temperatur und von den Transportdaten ab; bis das bewertet ist, wird die Ware abgesondert.",
            "en": "Wrong: cold-chain goods go straight into the fridge. Whether a deviation causes harm depends on the product, the duration and temperature, and the transport data; until that is assessed, the goods are kept apart.",
            "ar": "خطأ: البضاعة المبردة تدخل الثلاجة فوراً. وهل يضرّ الانحراف أم لا، فذلك يتوقف على المنتج، ومدة الانحراف وحرارته، وبيانات النقل؛ وحتى يُقيَّم ذلك تُعزل البضاعة."
          }
        },
        {
          "id": "f3",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Die Stichprobenprüfung darf die PKA allein durchführen.",
            "en": "The PKA may do the sample check alone.",
            "ar": "يجوز لموظف PKA أن يفحص العينة وحده."
          },
          "erkl": {
            "de": "Falsch: Prüfung von Arzneimitteln ist pharmazeutische Tätigkeit (§ 1a Abs. 3 ApBetrO).",
            "en": "Wrong: testing medicines is a pharmaceutical activity (§ 1a(3) ApBetrO).",
            "ar": "خطأ: فحص الأدوية عمل صيدلاني (§ 1a Abs. 3 ApBetrO)."
          }
        },
        {
          "id": "z1",
          "rolle": "fuell",
          "pos": null,
          "text": {
            "de": "Die Lieferung kommt in der Regel gegen 10:30 Uhr.",
            "en": "The delivery usually arrives around 10:30.",
            "ar": "البضاعة تصل عادة نحو الساعة 10:30."
          },
          "erkl": {
            "de": "Gehört nicht in eine SOP: Uhrzeiten ändern sich, das Verfahren nicht.",
            "en": "Does not belong in an SOP: times change, the procedure does not.",
            "ar": "هذا لا مكان له في التعليمات: المواعيد تتغير، أما طريقة العمل فلا."
          }
        },
        {
          "id": "z2",
          "rolle": "fuell",
          "pos": null,
          "text": {
            "de": "Alle arbeiten sorgfältig und gewissenhaft.",
            "en": "Everyone works carefully and conscientiously.",
            "ar": "الجميع يعملون بعناية وإخلاص."
          },
          "erkl": {
            "de": "Leerer Satz: Er sagt niemandem, was zu tun ist.",
            "en": "Empty sentence: it tells nobody what to do.",
            "ar": "جملة فارغة، لا تقول لأحد ماذا يفعل."
          }
        }
      ],
      "reihenfolge_kritisch": [
        "k1",
        "k2"
      ],
      "freigabe": {
        "frage": {
          "de": "Wer gibt die SOP frei?",
          "en": "Who approves the SOP?",
          "ar": "من يعتمد التعليمات الجديدة؟"
        },
        "optionen": [
          {
            "id": "a",
            "stufe": "richtig",
            "text": {
              "de": "Die Apothekenleitung",
              "en": "The pharmacy manager",
              "ar": "مدير الصيدلية (Apothekenleitung)"
            },
            "erkl": {
              "de": "Das QMS liegt in der Verantwortung der Leitung (§ 2a ApBetrO).",
              "en": "The QMS is the manager's responsibility (§ 2a ApBetrO).",
              "ar": "نظام إدارة الجودة (QMS) مسؤولية مدير الصيدلية (§ 2a ApBetrO)."
            }
          },
          {
            "id": "b",
            "stufe": "falsch",
            "text": {
              "de": "Die PKA, die den Wareneingang macht",
              "en": "The PKA who handles goods receipt",
              "ar": "موظف PKA الذي يستلم البضاعة"
            },
            "erkl": {
              "de": "Mitarbeit ja, Freigabe nein.",
              "en": "Contributing yes, approving no.",
              "ar": "يشارك في كتابتها نعم، أما اعتمادها (Freigabe) فلا."
            }
          },
          {
            "id": "c",
            "stufe": "falsch",
            "text": {
              "de": "Der Großhandel",
              "en": "The wholesaler",
              "ar": "المستودع (Großhandel)"
            },
            "erkl": {
              "de": "Der Großhandel liefert; das Verfahren der Apotheke gehört ihm nicht.",
              "en": "The wholesaler delivers; the pharmacy's procedure is not its business.",
              "ar": "المستودع (Großhandel) يورّد البضاعة فقط، وطريقة العمل في الصيدلية ليست من شأنه."
            }
          }
        ]
      },
      "wer": {
        "de": "Alle, die Ware annehmen oder einlagern (Apotheker, PTA, PKA) – mit Unterschrift",
        "en": "Everyone who receives or stores goods (pharmacists, PTA, PKA) – with signature",
        "ar": "كل من يستلم البضاعة أو يخزنها (الصيدلي، PTA، PKA)، مع توقيعه"
      },
      "lernpunkt": {
        "de": "Eine gute SOP ist kurz, in der richtigen Reihenfolge, und enthält nichts, was sich nächste Woche ändert.",
        "en": "A good SOP is short, correctly ordered, and contains nothing that changes next week.",
        "ar": "التعليمات الجيدة قصيرة، ومرتبة ترتيباً صحيحاً، ولا تحتوي شيئاً سيتغير في الأسبوع القادم."
      },
      "vorfall": "v02_02"
    },
    {
      "id": "q02_02",
      "monat": 5,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/Revision/rev_ch07_08_nicht.webp",
      "quelle": "§ 21 ApBetrO",
      "titel": {
        "de": "Das Gummiband im Regal",
        "en": "The rubber band on the shelf",
        "ar": "الرباط المطاطي على الرف"
      },
      "text": {
        "de": "Mai. Bei der Inventur liegen verfallene Packungen, mit einem Gummiband zusammengehalten, zwischen der verkaufsfähigen Ware. Einen festen Platz für nicht verkehrsfähige Arzneimittel gibt es nicht.",
        "en": "May. During stocktaking, expired packs held together by a rubber band sit among saleable stock. There is no fixed place for non-marketable medicines.",
        "ar": "مايو. أثناء الجرد نجد علباً منتهية الصلاحية، مربوطة برباط مطاطي، بين البضاعة الصالحة للبيع. ولا يوجد مكان ثابت للأدوية التي لم تعد صالحة للبيع."
      },
      "fragen": [
        {
          "key": "massnahme",
          "frage": {
            "de": "Was ändert sich im Handbuch?",
            "en": "What changes in the handbook?",
            "ar": "ماذا يجب أن يتغير في دليل الجودة (QM-Handbuch)؟"
          },
          "optionen": [
            {
              "id": "a",
              "stufe": "richtig",
              "text": {
                "de": "Die Packungen heute aussondern und kennzeichnen; SOP ergänzen: ein gekennzeichneter, getrennter Quarantänebereich, eine Liste, und wer über Rückgabe oder Entsorgung entscheidet.",
                "en": "Separate and label the packs today; amend the SOP: a labelled, separate quarantine area, a list, and who decides on return or disposal.",
                "ar": "أعزل العلب اليوم وأضع عليها علامة، وأضيف إلى التعليمات: مكان منفصل وعليه علامة واضحة للبضاعة المعزولة، وقائمة بها، ومن يقرر إرجاعها أو إتلافها."
              },
              "erkl": {
                "de": "Absondern ist Pflicht; das Verfahren sorgt dafür, dass es jedes Mal gleich passiert.",
                "en": "Separation is mandatory; the procedure makes it happen the same way every time.",
                "ar": "عزل هذه البضاعة واجب، والتعليمات المكتوبة تضمن أن يتم بالطريقة نفسها في كل مرة."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Die Packungen heute aussortieren und entsorgen.",
                "en": "Sort out and dispose of the packs today.",
                "ar": "أفرز العلب اليوم وأتلفها."
              },
              "erkl": {
                "de": "Richtige Sofortmaßnahme – aber ohne Verfahren liegt das nächste Gummiband in drei Monaten wieder im Regal.",
                "en": "Right immediate action – but without a procedure the next rubber band is back on the shelf in three months.",
                "ar": "إجراء سريع صحيح، لكن دون تعليمات مكتوبة سيعود رباط مطاطي آخر إلى الرف بعد ثلاثة أشهر."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Ein Hinweis „Nicht verkaufen“ auf das Gummiband.",
                "en": "A \"do not sell\" note on the rubber band.",
                "ar": "أضع ورقة «لا تُباع» على الرباط المطاطي."
              },
              "erkl": {
                "de": "Die Ware bleibt zwischen verkaufsfähiger Ware – genau das Risiko.",
                "en": "The goods stay among saleable stock – exactly the risk.",
                "ar": "البضاعة تبقى بين البضاعة الصالحة للبيع، وهذا هو الخطر نفسه."
              }
            }
          ]
        },
        {
          "key": "wer",
          "frage": {
            "de": "Wer muss die Änderung kennen und unterschreiben?",
            "en": "Who must know and sign the change?",
            "ar": "من يجب أن يعرف بالتعديل ويوقّع عليه؟"
          },
          "optionen": [
            {
              "id": "a",
              "stufe": "richtig",
              "text": {
                "de": "Das ganze Team, das Ware in die Hand nimmt.",
                "en": "The whole team that handles stock.",
                "ar": "كل أفراد الفريق الذين يتعاملون مع البضاعة."
              },
              "erkl": {
                "de": "Aussortieren kann jeder – also muss jeder wissen, wohin.",
                "en": "Anyone can sort out goods – so everyone must know where they go.",
                "ar": "أي واحد قد يجد علبة منتهية، لذلك يجب أن يعرف الجميع أين يضعها."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Nur wer die Inventur macht.",
                "en": "Only the person who does the stocktaking.",
                "ar": "من يقوم بالجرد فقط."
              },
              "erkl": {
                "de": "Verfallene Ware fällt das ganze Jahr auf, nicht nur bei der Inventur.",
                "en": "Expired goods turn up all year, not only at stocktaking.",
                "ar": "العلب المنتهية تظهر طوال السنة، لا أثناء الجرد فقط."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Niemand – die Ware ist ja schon aussortiert.",
                "en": "Nobody – the goods are already sorted out.",
                "ar": "لا أحد، فالبضاعة فُرزت أصلاً."
              },
              "erkl": {
                "de": "Das löst den heutigen Fall, nicht den nächsten.",
                "en": "That solves today's case, not the next one.",
                "ar": "هذا يحل مشكلة اليوم، لا المشكلة القادمة."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Eine Sofortmaßnahme behebt den Fall. Erst die SOP verhindert den nächsten.",
        "en": "An immediate action fixes the case. Only the SOP prevents the next one.",
        "ar": "الإجراء السريع يحل المشكلة الحالية. أما منع تكرارها فلا يتحقق إلا بالتعليمات المكتوبة."
      },
      "vorfall": null
    },
    {
      "id": "q02_03",
      "monat": 7,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/Revision/rev_ch07_05_nicht.webp",
      "quelle": "§ 16 ApBetrO · § 2a ApBetrO",
      "titel": {
        "de": "27 °C im Lager",
        "en": "27 °C in the storeroom",
        "ar": "27 °C في المخزن"
      },
      "text": {
        "de": "Juli. Der neue Datenlogger im Lager zeigt an drei Nachmittagen 27 °C. Im QM-Handbuch steht hinter dem Register „Temperatur“ nur ein leeres Blatt.",
        "en": "July. The new data logger in the storeroom shows 27 °C on three afternoons. In the QM handbook, the tab \"Temperature\" holds only a blank page.",
        "ar": "يوليو. جهاز تسجيل الحرارة الجديد في المخزن سجّل 27 °C في ثلاثة أيام بعد الظهر. وفي دليل الجودة (QM-Handbuch)، خلف قسم «الحرارة»، لا توجد إلا ورقة فارغة."
      },
      "fragen": [
        {
          "key": "massnahme",
          "frage": {
            "de": "Was ändert sich im Handbuch?",
            "en": "What changes in the handbook?",
            "ar": "ماذا يجب أن يتغير في دليل الجودة (QM-Handbuch)؟"
          },
          "optionen": [
            {
              "id": "a",
              "stufe": "richtig",
              "text": {
                "de": "Neue SOP „Lagertemperatur“: Grenzwerte, wer abliest, was bei Abweichung passiert (Ware bewerten, dokumentieren, Gegenmaßnahme).",
                "en": "New SOP \"Storage temperature\": limits, who reads the logger, what happens on deviation (assess stock, document, countermeasure).",
                "ar": "تعليمات جديدة بعنوان «حرارة المخزن»: الحدود المسموحة، ومن يقرأ الجهاز، وماذا نفعل إذا تجاوزت الحرارة الحد (نقيّم البضاعة، ونوثق، ونعالج السبب)."
              },
              "erkl": {
                "de": "Genau das fehlt: Ein Logger ohne Verfahren misst nur. Erst die SOP sagt, was ein Wert über dem Grenzwert auslöst.",
                "en": "Exactly what is missing: a logger without a procedure only measures. The SOP decides what a reading above the limit triggers.",
                "ar": "هذا بالضبط هو الناقص: الجهاز دون تعليمات يقيس فقط. والتعليمات هي التي تقول ماذا نفعل حين تتجاوز القراءة الحد."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Ein Klimagerät bestellen. Das Handbuch bleibt, wie es ist.",
                "en": "Order an air conditioner. The handbook stays as it is.",
                "ar": "أطلب جهاز تكييف، ويبقى الدليل (QM-Handbuch) كما هو."
              },
              "erkl": {
                "de": "Die Technik hilft, aber die Ware der drei heißen Tage ist nicht bewertet, und beim nächsten Ausfall weiß niemand, was zu tun ist.",
                "en": "The equipment helps, but stock from the three hot days is not assessed, and at the next failure nobody knows what to do.",
                "ar": "الجهاز يساعد، لكن البضاعة التي بقيت في الأيام الثلاثة الحارة لم يقيّمها أحد، وإذا تعطل التكييف مرة أخرى فلن يعرف أحد ماذا يفعل."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Den Logger in einen kühleren Raum hängen.",
                "en": "Move the logger to a cooler room.",
                "ar": "أعلّق جهاز القياس (Datenlogger) في غرفة أبرد."
              },
              "erkl": {
                "de": "Damit verschwindet nur die Messung, nicht das Problem.",
                "en": "This removes the measurement, not the problem.",
                "ar": "بهذا تختفي القراءة العالية، لا المشكلة."
              }
            }
          ]
        },
        {
          "key": "wer",
          "frage": {
            "de": "Wer muss die neue SOP kennen und unterschreiben?",
            "en": "Who must know and sign the new SOP?",
            "ar": "من يجب أن يعرف التعليمات الجديدة ويوقّع عليها؟"
          },
          "optionen": [
            {
              "id": "a",
              "stufe": "richtig",
              "text": {
                "de": "Alle, die den Logger ablesen oder Ware einlagern.",
                "en": "Everyone who reads the logger or stores goods.",
                "ar": "كل من يقرأ جهاز الحرارة (Datenlogger) أو يخزن البضاعة."
              },
              "erkl": {
                "de": "Eine SOP wirkt nur bei denen, die sie kennen. Die Unterschrift belegt die Unterweisung.",
                "en": "An SOP only works for those who know it. The signature is proof of training.",
                "ar": "التعليمات لا تنفع إلا من يعرفها، والتوقيع يثبت أنه تدرب عليها."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Nur die Apothekenleitung.",
                "en": "Only the pharmacy manager.",
                "ar": "مدير الصيدلية (Apothekenleitung) فقط."
              },
              "erkl": {
                "de": "Die Leitung gibt frei, aber abgelesen wird von anderen.",
                "en": "The manager approves, but others read the logger.",
                "ar": "المدير يعتمد التعليمات، لكن غيره هو الذي يقرأ الجهاز."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Niemand – der Logger alarmiert ja selbst.",
                "en": "Nobody – the logger raises its own alarm.",
                "ar": "لا أحد، فالجهاز يطلق إنذاراً بنفسه."
              },
              "erkl": {
                "de": "Ein Alarm, auf den niemand vorbereitet ist, ist Lärm.",
                "en": "An alarm nobody is prepared for is just noise.",
                "ar": "الإنذار الذي لا يعرف أحد ماذا يفعل عنده مجرد ضجيج."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Messen ist kein Verfahren. Das Handbuch muss sagen, was ein Messwert auslöst.",
        "en": "Measuring is not a procedure. The handbook must say what a reading triggers.",
        "ar": "القياس وحده ليس طريقة عمل. دليل الجودة (QM-Handbuch) يجب أن يقول ماذا نفعل عند كل قراءة."
      },
      "vorfall": "v02_01"
    },
    {
      "id": "q02_04",
      "monat": 10,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/Revision/rev_ch07_12_nicht.webp",
      "quelle": "§ 15 ApBetrO",
      "titel": {
        "de": "Die letzte Packung",
        "en": "The last pack",
        "ar": "العلبة الأخيرة"
      },
      "text": {
        "de": "Oktober. Am Samstag wird die letzte Packung eines Arzneimittels aus dem vorgeschriebenen Notfallvorrat im Kühlschrank abgegeben. Niemand bestellt nach. Am Montag fällt das leere Fach auf.",
        "en": "October. On Saturday the last pack of a medicine from the mandatory emergency stock in the fridge is dispensed. Nobody reorders. On Monday someone notices the empty compartment.",
        "ar": "أكتوبر. يوم السبت صُرفت آخر علبة من دواء موجود في مخزون الطوارئ الإلزامي داخل الثلاجة. ولم يطلب أحد بديلاً عنها. ويوم الاثنين لاحظنا أن مكانها فارغ."
      },
      "fragen": [
        {
          "key": "massnahme",
          "frage": {
            "de": "Was ändert sich im Handbuch?",
            "en": "What changes in the handbook?",
            "ar": "ماذا يجب أن يتغير في دليل الجودة (QM-Handbuch)؟"
          },
          "optionen": [
            {
              "id": "a",
              "stufe": "richtig",
              "text": {
                "de": "SOP ändern: Jede Abgabe aus dem Notfallvorrat löst sofort eine Nachbestellung aus; Mindestbestand im Warenwirtschaftssystem hinterlegen.",
                "en": "Change the SOP: every dispensing from the emergency stock triggers an immediate reorder; set a minimum stock in the inventory system.",
                "ar": "أعدل التعليمات: كل صرف (Abgabe) من مخزون الطوارئ يعني طلب بديل فوراً، وأحدد في برنامج الصيدلية حداً أدنى لهذا الدواء."
              },
              "erkl": {
                "de": "Die Lücke entstand zwischen Abgabe und Bestellung – genau dort setzt die Änderung an.",
                "en": "The gap opened between dispensing and ordering – that is exactly where the change applies.",
                "ar": "الثغرة كانت بين صرف الدواء (Abgabe) وطلب بديله، والتعديل يعالج هذه النقطة بالذات."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Am Montag nachbestellen und das Team ermahnen.",
                "en": "Reorder on Monday and remind the team.",
                "ar": "أطلب الدواء يوم الاثنين، وأنبه الفريق."
              },
              "erkl": {
                "de": "Der Bestand stimmt wieder, die Lücke im Ablauf bleibt.",
                "en": "Stock is restored, the gap in the process remains.",
                "ar": "المخزون عاد كما كان، لكن الثغرة في طريقة العمل باقية."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Das Arzneimittel aus dem Notfallvorrat nehmen, weil es selten gebraucht wird.",
                "en": "Remove the medicine from the emergency stock because it is rarely needed.",
                "ar": "أُخرج هذا الدواء من مخزون الطوارئ، لأنه نادراً ما يُطلب."
              },
              "erkl": {
                "de": "Der Notfallvorrat ist vorgeschrieben (§ 15 ApBetrO) – nicht verhandelbar.",
                "en": "The emergency stock is mandatory (§ 15 ApBetrO) – not negotiable.",
                "ar": "مخزون الطوارئ إلزامي بالقانون (§ 15 ApBetrO)، ولا يمكن التنازل عنه."
              }
            }
          ]
        },
        {
          "key": "wer",
          "frage": {
            "de": "Wer muss die Änderung kennen und unterschreiben?",
            "en": "Who must know and sign the change?",
            "ar": "من يجب أن يعرف بالتعديل ويوقّع عليه؟"
          },
          "optionen": [
            {
              "id": "a",
              "stufe": "richtig",
              "text": {
                "de": "Alle, die abgeben – auch im Notdienst und am Wochenende.",
                "en": "Everyone who dispenses – including emergency duty and weekends.",
                "ar": "كل من يصرف الأدوية، بمن فيهم من يعمل في المناوبة (Notdienst) وفي عطلة نهاية الأسبوع."
              },
              "erkl": {
                "de": "Die Lücke entstand am Samstag. Wer dann abgibt, muss es wissen.",
                "en": "The gap opened on Saturday. Whoever dispenses then must know.",
                "ar": "الثغرة حدثت يوم السبت، ومن يصرف في ذلك اليوم يجب أن يعرف."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Nur die PKA, die bestellt.",
                "en": "Only the PKA who orders.",
                "ar": "موظف PKA الذي يطلب البضاعة فقط."
              },
              "erkl": {
                "de": "Die PKA erfährt von der Abgabe nur, wenn der Abgebende es auslöst.",
                "en": "The PKA only learns of the dispensing if the person dispensing triggers it.",
                "ar": "موظف PKA لا يعرف أن الدواء صُرف (Abgabe)، إلا إذا أخبره من صرفه."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Nur die Apothekenleitung.",
                "en": "Only the pharmacy manager.",
                "ar": "مدير الصيدلية (Apothekenleitung) فقط."
              },
              "erkl": {
                "de": "Die Leitung ist am Samstag oft nicht da.",
                "en": "The manager is often not there on Saturday.",
                "ar": "المدير في الغالب لا يكون موجوداً يوم السبت."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Fehler entstehen an Übergaben. Die SOP muss die Übergabe festlegen, nicht nur das Ziel.",
        "en": "Errors happen at hand-overs. The SOP must define the hand-over, not only the goal.",
        "ar": "الأخطاء تحدث حين ينتقل العمل من شخص إلى آخر. والتعليمات يجب أن تحدد كيف ينتقل العمل، لا الهدف فقط."
      },
      "vorfall": null
    },
    {
      "id": "q02_05",
      "monat": 11,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/QMS/qms_ev_ch02_05.webp",
      "quelle": "§ 2a ApBetrO",
      "titel": {
        "de": "Eine Dreiviertelstunde später",
        "en": "Forty-five minutes later",
        "ar": "بعد ثلاثة أرباع الساعة"
      },
      "text": {
        "de": "November. Der Großhandel verlegt die Vormittagslieferung von 10:30 auf 11:15 Uhr.",
        "en": "November. The wholesaler moves the morning delivery from 10:30 to 11:15.",
        "ar": "نوفمبر. المستودع (Großhandel) يغيّر موعد توصيل الصباح من 10:30 إلى 11:15."
      },
      "fragen": [
        {
          "key": "massnahme",
          "frage": {
            "de": "Was ändert sich im Handbuch?",
            "en": "What changes in the handbook?",
            "ar": "ماذا يجب أن يتغير في دليل الجودة (QM-Handbuch)؟"
          },
          "optionen": [
            {
              "id": "a",
              "stufe": "richtig",
              "text": {
                "de": "Nichts. Uhrzeiten gehören nicht in eine SOP.",
                "en": "Nothing. Times do not belong in an SOP.",
                "ar": "لا شيء. المواعيد لا مكان لها في التعليمات."
              },
              "erkl": {
                "de": "Wer die SOP richtig gebaut hat, muss sie jetzt nicht anfassen. Ein Handbuch, das bei jeder Kleinigkeit geändert wird, liest niemand.",
                "en": "If the SOP was built right, it needs no change now. A handbook rewritten for every detail is read by nobody.",
                "ar": "من كتب التعليمات بشكل صحيح لا يحتاج إلى تعديلها الآن. والدليل (QM-Handbuch) الذي يتغير مع كل تفصيل صغير لا يقرؤه أحد."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Die Wareneingangs-SOP mit der neuen Uhrzeit neu herausgeben.",
                "en": "Reissue the goods-receipt SOP with the new time.",
                "ar": "أصدر تعليمات الاستلام (Wareneingang) من جديد مع الموعد الجديد."
              },
              "erkl": {
                "de": "Neue Version, neue Unterschriften, neue Unterweisung – für eine Uhrzeit, die sich wieder ändern wird.",
                "en": "New version, new signatures, new training – for a time that will change again.",
                "ar": "نسخة جديدة، وتواقيع جديدة، وتدريب (Unterweisung) جديد، من أجل موعد سيتغير مرة أخرى."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Die Jahresbewertung vorziehen.",
                "en": "Bring the annual review forward.",
                "ar": "أقدّم موعد المراجعة السنوية (Jahresbewertung)."
              },
              "erkl": {
                "de": "Kein Anlass: Am System hat sich nichts geändert.",
                "en": "No reason: nothing in the system has changed.",
                "ar": "لا داعي لذلك: لم يتغير شيء في النظام."
              }
            }
          ]
        },
        {
          "key": "wer",
          "frage": {
            "de": "Was braucht das Team?",
            "en": "What does the team need?",
            "ar": "ماذا يحتاج الفريق؟"
          },
          "optionen": [
            {
              "id": "a",
              "stufe": "richtig",
              "text": {
                "de": "Eine kurze Information, z. B. im Dienstplan – keine Unterweisung mit Unterschrift.",
                "en": "A short notice, e.g. in the rota – no signed training.",
                "ar": "إبلاغاً قصيراً، مثلاً في جدول الدوام، دون تدريب (Unterweisung) ودون توقيع."
              },
              "erkl": {
                "de": "Information und Unterweisung sind zwei Dinge. Unterschrieben wird nur, was das Verfahren ändert.",
                "en": "Information and training are two different things. Only what changes the procedure gets signed.",
                "ar": "الإبلاغ شيء والتدريب (Unterweisung) شيء آخر. لا نوقّع إلا على ما يغيّر طريقة العمل."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Eine Unterweisung aller mit Unterschrift.",
                "en": "Signed training for everyone.",
                "ar": "تدريب الجميع (Unterweisung) مع توقيعهم."
              },
              "erkl": {
                "de": "Wer für jede Uhrzeit unterschreiben lässt, entwertet die Unterschrift.",
                "en": "Asking for signatures for every time change devalues the signature.",
                "ar": "من يطلب توقيعاً على كل تغيير في المواعيد، يُفقد التوقيع قيمته."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Nichts – wer es merkt, merkt es.",
                "en": "Nothing – whoever notices, notices.",
                "ar": "لا شيء، ومن ينتبه فسينتبه."
              },
              "erkl": {
                "de": "Die Kühlbox um 11:15 vor der Tür trifft dann niemanden an.",
                "en": "Then nobody is there when the cool box arrives at 11:15.",
                "ar": "وعندها سيصل صندوق التبريد في 11:15 ولن يجد أحداً عند الباب."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Nicht jede Änderung im Betrieb ist eine Änderung im Handbuch.",
        "en": "Not every change in operations is a change in the handbook.",
        "ar": "ليس كل تغيير في العمل يحتاج إلى تغيير في دليل الجودة (QM-Handbuch)."
      },
      "vorfall": null
    }
  ],
  "vorfaelle": [
    {
      "id": "v02_01",
      "img": "assets/Revision/rev_ch07_04_nicht.webp",
      "ausloeser": {
        "ereignis": "q02_03",
        "frage": "massnahme",
        "nicht": "richtig"
      },
      "text_ok": {
        "de": "Im Winter läuft das Heizungsrohr auf Hochtouren. Der Logger schlägt an, die SOP greift: Die Zäpfchen kommen in einen kühleren Raum, bevor eine Packung Schaden nimmt.",
        "en": "In winter the heating pipe runs at full power. The logger raises the alarm, the SOP kicks in: the suppositories move to a cooler room before a single pack is damaged.",
        "ar": "في الشتاء يعمل أنبوب التدفئة بأقصى حرارته. يطلق جهاز القياس (Datenlogger) إنذاراً، فنطبق التعليمات: تُنقل التحاميل إلى غرفة أبرد قبل أن تتلف أي علبة."
      },
      "titel": {
        "de": "Februar: verformte Zäpfchen",
        "en": "February: deformed suppositories",
        "ar": "فبراير: تحاميل ذائبة"
      },
      "text": {
        "de": "Im Winter läuft das Heizungsrohr im Lager auf Hochtouren. Ein Patient bringt Zäpfchen zurück: weich und verformt. Eine SOP zur Lagertemperatur gab es nie – also hat niemand gemessen, wo das Rohr verläuft.",
        "en": "In winter the heating pipe in the storeroom runs at full power. A patient brings back suppositories: soft and deformed. There was never a storage-temperature SOP – so nobody measured near the pipe.",
        "ar": "في الشتاء يعمل أنبوب التدفئة في المخزن بأقصى حرارته. ويعيد مريض علبة تحاميل صارت لينة ومشوهة. لم تكن هناك أبداً تعليمات لحرارة المخزن، فلم يقس أحد الحرارة في المكان الذي يمر فيه الأنبوب."
      }
    },
    {
      "id": "v02_02",
      "img": "assets/Revision/rev_ch07_07_nicht.webp",
      "ausloeser": {
        "ereignis": "q02_01",
        "karten_fehlend": [
          "k1",
          "k2"
        ]
      },
      "text_ok": {
        "de": "Juni, die Lieferung kommt früher als sonst. Die SOP sagt, wer annimmt und dass Kühlware zuerst geht: Die Box ist nach zwei Minuten im Kühlschrank.",
        "en": "June, the delivery arrives earlier than usual. The SOP says who accepts it and that cold-chain goods go first: the box is in the fridge within two minutes.",
        "ar": "يونيو، والبضاعة تصل أبكر من المعتاد. التعليمات تحدد من يستلمها، وأن البضاعة المبردة (Kühlware) أولاً: بعد دقيقتين يكون الصندوق في الثلاجة."
      },
      "titel": {
        "de": "Juni: die Kühlbox in der Sonne",
        "en": "June: the cool box in the sun",
        "ar": "يونيو: صندوق التبريد تحت الشمس"
      },
      "text": {
        "de": "Die Lieferung steht wieder vor der offenen Tür, diesmal in der Junisonne. Die neue SOP sagt nichts darüber, wer annimmt und was zuerst kommt. Die Insuline der Box gehen zurück an den Großhandel.",
        "en": "The delivery stands at the open door again, this time in the June sun. The new SOP says nothing about who accepts it and what comes first. The box's insulins go back to the wholesaler.",
        "ar": "البضاعة مرة أخرى عند الباب المفتوح، وهذه المرة تحت شمس يونيو. التعليمات الجديدة لا تقول من يستلم، ولا ماذا يُفحص أولاً. فتُعاد علب الإنسولين التي في الصندوق إلى المستودع (Großhandel)."
      }
    }
  ]
};
