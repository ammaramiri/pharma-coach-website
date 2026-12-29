/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["qms_ch07"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
window.PCQmsChapters=window.PCQmsChapters||{};
window.PCQmsChapters.ch07={
  "id": "ch07",
  "titel": {
    "de": "Arzneimittelrisiken, Fehler & Beschwerden",
    "en": "Medicine risks, errors & complaints",
    "ar": "مخاطر الأدوية، والأخطاء، والشكاوى"
  },
  "card": "assets/QMS/qms_card_ch07.webp",
  "einleitung": {
    "de": "Das Herz des QMS: nicht, ob Fehler passieren, sondern was danach geschieht.",
    "en": "The heart of the QMS: not whether errors happen, but what happens afterwards.",
    "ar": "هذا هو قلب نظام إدارة الجودة (QMS): السؤال ليس هل يقع الخطأ، بل ماذا نفعل بعد أن يقع."
  },
  "ereignisse": [
    {
      "id": "q07_01",
      "monat": 3,
      "typ": "baukasten",
      "profil": "immer",
      "img": "assets/QMS/qms_bk_rueckruf.webp",
      "quelle": "§ 21 ApBetrO",
      "titel": {
        "de": "Die Rückruf-SOP",
        "en": "The recall SOP",
        "ar": "تعليمات العمل عند سحب (Rückruf) دواء من السوق"
      },
      "text": {
        "de": "März. Ein Rückruf wurde drei Tage zu spät bearbeitet: Die Meldung lag ungelesen im Postfach, weil niemand zuständig war. Du baust das Verfahren.",
        "en": "March. A recall was handled three days late: the notice sat unread in the inbox because nobody was responsible. You build the procedure.",
        "ar": "مارس. إشعار بسحب دواء من السوق (Rückruf) عولج متأخراً ثلاثة أيام: بقي في البريد دون أن يقرأه أحد، لأنه لم يكن هناك مسؤول عنه. سأكتب طريقة العمل."
      },
      "karten": [
        {
          "id": "k1",
          "rolle": "pflicht",
          "pos": 1,
          "text": {
            "de": "Eine zuständige Person (mit Vertretung) sichtet täglich die Rückrufmeldungen.",
            "en": "A responsible person (with deputy) checks recall notices daily.",
            "ar": "شخص مسؤول، وله بديل (Vertretung)، يقرأ إشعارات السحب (Rückruf) كل يوم."
          },
          "erkl": {
            "de": "Genau diese Lücke hat den Rückruf drei Tage verzögert.",
            "en": "Exactly this gap delayed the recall by three days.",
            "ar": "هذه الثغرة بالذات هي التي أخّرت السحب (Rückruf) ثلاثة أيام."
          }
        },
        {
          "id": "k2",
          "rolle": "pflicht",
          "pos": 2,
          "text": {
            "de": "Betroffene Chargen überall suchen: Regal, Kommissionierer, Kühlschrank, vorbereitete Botentüten.",
            "en": "Search for affected batches everywhere: shelf, robot, fridge, prepared delivery bags.",
            "ar": "نبحث عن التشغيلات (Charge) المسحوبة في كل مكان: على الرفوف، وفي جهاز التخزين الآلي (Kommissionierer)، وفي الثلاجة، وفي أكياس التوصيل الجاهزة."
          },
          "erkl": {
            "de": "Die Charge liegt selten nur dort, wo das System sie vermutet.",
            "en": "The batch is rarely only where the system thinks it is.",
            "ar": "نادراً ما تكون التشغيلة (Charge) فقط في المكان الذي يظنه البرنامج."
          }
        },
        {
          "id": "k3",
          "rolle": "pflicht",
          "pos": 3,
          "text": {
            "de": "Gefundene Packungen sofort absondern und kennzeichnen.",
            "en": "Immediately separate and label any packs found.",
            "ar": "نعزل العلب التي وجدناها فوراً، ونضع عليها علامة."
          },
          "erkl": {
            "de": "Eine gefundene Packung im Regal kann noch abgegeben werden.",
            "en": "A pack that is found but left on the shelf can still be dispensed.",
            "ar": "العلبة التي وجدناها وتركناها على الرف قد يصرفها أحد."
          }
        },
        {
          "id": "k4",
          "rolle": "pflicht",
          "pos": 4,
          "text": {
            "de": "Rücksendung oder Vernichtung nach der Anweisung im Rückruf.",
            "en": "Return or destruction as instructed in the recall.",
            "ar": "نعيد البضاعة أو نتلفها حسب ما يقول إشعار السحب (Rückruf)."
          },
          "erkl": {
            "de": "Der Rückruf sagt, was mit der Ware passiert – nicht die Gewohnheit.",
            "en": "The recall says what happens to the goods – not habit.",
            "ar": "إشعار السحب (Rückruf) هو الذي يحدد ماذا نفعل بالبضاعة، لا العادة."
          }
        },
        {
          "id": "k5",
          "rolle": "pflicht",
          "pos": 5,
          "text": {
            "de": "Bei Rückruf auf Patientenebene: betroffene Patienten ermitteln und informieren.",
            "en": "For a patient-level recall: identify and inform affected patients.",
            "ar": "إذا كان السحب (Rückruf) يشمل المرضى أيضاً: نحدد المرضى الذين أخذوا الدواء، ونبلغهم."
          },
          "erkl": {
            "de": "Manche Packungen sind schon beim Patienten.",
            "en": "Some packs are already with the patient.",
            "ar": "بعض العلب أصبحت عند المرضى في بيوتهم."
          }
        },
        {
          "id": "k6",
          "rolle": "pflicht",
          "pos": 6,
          "text": {
            "de": "Bearbeitung dokumentieren – auch wenn nichts gefunden wurde.",
            "en": "Document the handling – even if nothing was found.",
            "ar": "نوثق ما فعلناه، حتى لو لم نجد أي علبة."
          },
          "erkl": {
            "de": "„Keine Bestände“ ist ein Ergebnis, das belegt werden muss.",
            "en": "\"No stock\" is a result that must be recorded.",
            "ar": "«لم نجد شيئاً في المخزون» نتيجة، ويجب أن تكون موثقة."
          }
        },
        {
          "id": "f1",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Nur im Warenwirtschaftssystem nachsehen; physisch suchen ist unnötig.",
            "en": "Check only the inventory system; a physical search is unnecessary.",
            "ar": "أبحث في برنامج المخزون فقط، ولا داعي للبحث الفعلي على الرفوف."
          },
          "erkl": {
            "de": "Falsch: Kühlschrank, Botentüten und Retouren stehen oft nicht im System.",
            "en": "Wrong: fridge, delivery bags and returns are often not in the system.",
            "ar": "خطأ: الثلاجة، وأكياس التوصيل، والبضاعة المرتجعة، غالباً لا تظهر في البرنامج."
          }
        },
        {
          "id": "f2",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Rückrufe ohne Treffer nicht dokumentieren.",
            "en": "Do not document recalls without findings.",
            "ar": "لا نوثق إشعارات السحب (Rückruf) التي لم نجد فيها شيئاً."
          },
          "erkl": {
            "de": "Falsch: Ohne Eintrag ist nicht belegt, dass gesucht wurde.",
            "en": "Wrong: without an entry there is no proof that anyone searched.",
            "ar": "خطأ: دون تسجيل لا يوجد دليل على أننا بحثنا."
          }
        },
        {
          "id": "f3",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Zurückgerufene Ware bis zur Abholung im Regal lassen, ein Etikett genügt.",
            "en": "Leave recalled goods on the shelf until collection, a label is enough.",
            "ar": "نترك البضاعة المسحوبة على الرف حتى تُستلم، ويكفي أن نضع عليها ملصقاً."
          },
          "erkl": {
            "de": "Falsch: Absondern heißt räumlich trennen.",
            "en": "Wrong: separating means keeping physically apart.",
            "ar": "خطأ: العزل يعني أن نضعها في مكان منفصل."
          }
        },
        {
          "id": "z1",
          "rolle": "fuell",
          "pos": null,
          "text": {
            "de": "Rückrufe kommen meistens vormittags per E-Mail.",
            "en": "Recalls usually arrive by e-mail in the morning.",
            "ar": "إشعارات السحب (Rückruf) تصل في الغالب صباحاً بالبريد الإلكتروني."
          },
          "erkl": {
            "de": "Beobachtung, kein Verfahren – und morgen vielleicht falsch.",
            "en": "An observation, not a procedure – and maybe wrong tomorrow.",
            "ar": "هذه ملاحظة وليست طريقة عمل، وقد لا تكون صحيحة غداً."
          }
        },
        {
          "id": "z2",
          "rolle": "fuell",
          "pos": null,
          "text": {
            "de": "Arzneimittelsicherheit hat für uns höchste Priorität.",
            "en": "Medicine safety is our top priority.",
            "ar": "سلامة الأدوية عندنا هي الأهم."
          },
          "erkl": {
            "de": "Ein Satz, den jede Apotheke unterschreibt – und der nichts regelt.",
            "en": "A sentence every pharmacy signs – and which regulates nothing.",
            "ar": "جملة تكتبها كل صيدلية، ولا تنظم شيئاً."
          }
        }
      ],
      "reihenfolge_kritisch": [
        "k1",
        "k2",
        "k3"
      ],
      "freigabe": {
        "frage": {
          "de": "Wer gibt die SOP frei?",
          "en": "Who approves the SOP?",
          "ar": "من يعتمد التعليمات؟"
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
              "de": "Die zuständige Person für Rückrufe",
              "en": "The person responsible for recalls",
              "ar": "الشخص المسؤول عن إشعارات السحب (Rückruf)"
            },
            "erkl": {
              "de": "Sie führt das Verfahren aus, gibt es aber nicht frei.",
              "en": "She runs the procedure but does not approve it.",
              "ar": "هو ينفذ التعليمات، لكنه لا يعتمدها."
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
              "de": "Er leitet Rückrufe weiter; das Verfahren der Apotheke ist nicht seins.",
              "en": "It forwards recalls; the pharmacy's procedure is not its business.",
              "ar": "المستودع يرسل إشعارات السحب (Rückruf) فقط، ولا يضع طريقة عمل الصيدلية."
            }
          }
        ]
      },
      "wer": {
        "de": "Die zuständige Person und ihre Vertretung, und alle, die suchen und absondern – mit Unterschrift",
        "en": "The responsible person and deputy, and everyone who searches and separates – with signature",
        "ar": "الشخص المسؤول وبديله (Vertretung)، وكل من يبحث عن البضاعة ويعزلها، مع توقيعهم"
      },
      "lernpunkt": {
        "de": "Ein Rückruf ohne Zuständigen ist ein Rückruf, den niemand bearbeitet.",
        "en": "A recall without an owner is a recall nobody handles.",
        "ar": "إشعار السحب (Rückruf) الذي ليس له مسؤول، لن يعالجه أحد."
      },
      "vorfall": "v07_01"
    },
    {
      "id": "q07_02",
      "monat": 5,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/Revision/rev_ch10_08_nicht.webp",
      "quelle": "§ 21 ApBetrO",
      "titel": {
        "de": "Das zerbrochene Dragee",
        "en": "The broken tablet",
        "ar": "القرص المكسور"
      },
      "text": {
        "de": "Mai. Eine PTA findet in einer versiegelten Packung zerbrochene Tabletten. Sie legt die Packung beiseite. Gemeldet wird nichts – niemand weiß, wer meldet und wie.",
        "en": "May. A PTA finds broken tablets in a sealed pack. She puts the pack aside. Nothing is reported – nobody knows who is supposed to report it, or how.",
        "ar": "مايو. موظفة PTA تجد أقراصاً مكسورة داخل علبة كانت مغلقة ومختومة. تضع العلبة جانباً، ولا يبلغ أحد عن الأمر، لأن أحداً لا يعرف من يبلغ ولا كيف."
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
                "de": "Packung sichern, Leitung informieren, den Mangel der zuständigen Behörde und der AMK melden; SOP ergänzen: Wer meldet Qualitätsmängel, mit welchem Formular, wo wird abgelegt.",
                "en": "Secure the pack, inform the manager, report the defect to the competent authority and the AMK; amend the SOP: who reports quality defects, with which form, where it is filed.",
                "ar": "نحتفظ بالعلبة، ونخبر الإدارة، ونبلغ عن العيب السلطة المختصة (zuständige Behörde) وهيئة مراقبة الأدوية للصيادلة (AMK). ونضيف إلى التعليمات: من يبلغ عن عيوب الجودة، وبأي استمارة، وأين نحفظ نسخة البلاغ."
              },
              "erkl": {
                "de": "Der Fund war richtig, die Meldung fehlte. Ohne Meldung erfährt niemand außerhalb der Apotheke vom Mangel.",
                "en": "Finding it was right; the report was missing. Without a report nobody outside the pharmacy learns of the defect.",
                "ar": "اكتشاف العيب (Mangel) كان صحيحاً، لكن البلاغ لم يحدث. ودون بلاغ لن يعرف أحد خارج الصيدلية بهذا العيب."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Die Packung an den Großhandel zurückschicken.",
                "en": "Send the pack back to the wholesaler.",
                "ar": "أعيد العلبة إلى المستودع (Großhandel)."
              },
              "erkl": {
                "de": "Die Packung ist weg – aber andere Apotheken mit derselben Charge erfahren nichts.",
                "en": "The pack is gone – but other pharmacies with the same batch learn nothing.",
                "ar": "العلبة لم تعد عندنا، لكن الصيدليات الأخرى التي عندها التشغيلة (Charge) نفسها لن تعرف شيئاً."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Die Packung entsorgen.",
                "en": "Dispose of the pack.",
                "ar": "أتلف العلبة."
              },
              "erkl": {
                "de": "Damit verschwindet auch das Beweisstück für die Meldung.",
                "en": "That also destroys the evidence for the report.",
                "ar": "وبهذا يختفي الدليل الذي يحتاجه البلاغ."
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
                "de": "Alle, die Packungen in die Hand nehmen – Apotheker, PTA und PKA.",
                "en": "Everyone who handles packs – pharmacists, PTA and PKA.",
                "ar": "كل من يتعامل مع العلب: الصيادلة، وموظفو PTA، وموظفو PKA."
              },
              "erkl": {
                "de": "Den Mangel findet, wer die Packung öffnet – das kann jeder sein.",
                "en": "The defect is found by whoever opens the pack – that can be anyone.",
                "ar": "من يفتح العلبة هو الذي يجد العيب (Mangel)، وقد يكون أي واحد من الفريق."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Nur die Apotheker.",
                "en": "Only the pharmacists.",
                "ar": "الصيادلة فقط."
              },
              "erkl": {
                "de": "Gefunden hat ihn eine PTA.",
                "en": "A PTA found it.",
                "ar": "التي وجدت العيب كانت موظفة PTA."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Nur die Apothekenleitung.",
                "en": "Only the manager.",
                "ar": "مدير الصيدلية (Apothekenleitung) فقط."
              },
              "erkl": {
                "de": "Die Leitung meldet vielleicht, findet aber selten.",
                "en": "The manager may report, but rarely finds.",
                "ar": "المدير قد يرسل البلاغ، لكنه نادراً ما يكون من يجد العيب."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Ein gefundener Mangel ohne Meldung ist für alle anderen nicht passiert.",
        "en": "For everyone else, a defect that is found but not reported never happened.",
        "ar": "العيب (Mangel) الذي نكتشفه ولا نبلغ عنه، كأنه لم يحدث بالنسبة لكل الآخرين."
      },
      "vorfall": null
    },
    {
      "id": "q07_03",
      "monat": 7,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/Revision/rev_ch10_07_nicht.webp",
      "quelle": "§ 21 ApBetrO · Delegierte Verordnung (EU) 2016/161",
      "titel": {
        "de": "Die Warnung auf dem Bildschirm",
        "en": "The warning on the screen",
        "ar": "التحذير على الشاشة"
      },
      "text": {
        "de": "Juli. Beim Scannen meldet securPharm einen Alarm. Der Kunde wartet, „der Scanner spinnt sowieso oft“ – die Packung wird abgegeben. Am Abend fällt es auf.",
        "en": "July. On scanning, securPharm raises an alert. The customer is waiting, \"the scanner plays up all the time anyway\" – the pack is dispensed. In the evening someone notices.",
        "ar": "يوليو. عند مسح العلبة يظهر تحذير من نظام securPharm. الزبون ينتظر، والموظف يقول في نفسه: «جهاز المسح يخطئ كثيراً أصلاً»، فيصرف العلبة. وفي المساء ينتبه أحد للأمر."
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
                "de": "Kunden sofort erreichen: Hat er schon eingenommen, hat er Beschwerden? Packung zurückholen, unbedenklichen Ersatz ohne Therapielücke bereitstellen. Packung absondern, Alarmursache klären, Ergebnis dokumentieren, bei bleibendem Verdacht eskalieren. SOP: bei Alarm nie abgeben.",
                "en": "Reach the customer at once: has he taken any, any symptoms? Retrieve the pack, provide a safe replacement without a gap in therapy. Separate the pack, clarify the cause of the alert, document the result, escalate if suspicion remains. SOP: never dispense on an alert.",
                "ar": "نتصل بالزبون فوراً: هل أخذ منه شيئاً، وهل عنده أعراض؟ نسترجع العلبة ونوفر له بديلاً سليماً دون انقطاع في العلاج. نعزل العلبة، ونتحقق من سبب التحذير، ونوثق النتيجة، ونصعّد الأمر إن بقي الشك. وفي التعليمات: عند التحذير لا نصرف أبداً."
              },
              "erkl": {
                "de": "Die zurückgeholte Packung beweist nicht, dass nichts eingenommen wurde. Erst der Patient, dann die Packung, dann das Verfahren.",
                "en": "Getting the pack back does not prove nothing was taken. The patient first, then the pack, then the procedure.",
                "ar": "استرجاع العلبة لا يثبت أنه لم يأخذ منها شيئاً. المريض أولاً، ثم العلبة، ثم طريقة العمل."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Den Kunden anrufen und die Packung austauschen.",
                "en": "Call the customer and exchange the pack.",
                "ar": "أتصل بالزبون وأبدل العلبة."
              },
              "erkl": {
                "de": "Der Patient ist sicher – beim nächsten Alarm entscheidet wieder die Ungeduld.",
                "en": "The patient is safe – but at the next alert, impatience will decide again.",
                "ar": "المريض صار في أمان، لكن عند التحذير القادم سيكون الاستعجال هو الذي يقرر مرة أخرى."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Den Scanner austauschen lassen.",
                "en": "Have the scanner replaced.",
                "ar": "أطلب جهاز مسح جديداً."
              },
              "erkl": {
                "de": "Der Fehler war die Abgabe, nicht das Gerät.",
                "en": "The error was the dispensing, not the device.",
                "ar": "الخطأ كان في صرف العلبة (Abgabe)، لا في الجهاز."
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
                "de": "Alle, die abgeben – auch im Notdienst.",
                "en": "Everyone who dispenses – including emergency duty.",
                "ar": "كل من يصرف الأدوية، بمن فيهم من يعمل في المناوبة (Notdienst)."
              },
              "erkl": {
                "de": "Der Alarm kommt an jedem Kassenplatz, zu jeder Uhrzeit.",
                "en": "The alert comes at every till, at any time.",
                "ar": "التحذير قد يظهر عند أي كاونتر، وفي أي ساعة."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Nur die PTA, die abgegeben hat.",
                "en": "Only the PTA who dispensed.",
                "ar": "موظفة الـPTA التي صرفت العلبة فقط."
              },
              "erkl": {
                "de": "Morgen steht jemand anderes am Scanner.",
                "en": "Tomorrow someone else stands at the scanner.",
                "ar": "غداً سيقف شخص آخر عند جهاز المسح."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Die PKA.",
                "en": "The PKA.",
                "ar": "موظف PKA."
              },
              "erkl": {
                "de": "Die PKA gibt nicht ab.",
                "en": "The PKA does not dispense.",
                "ar": "موظف PKA لا يصرف الأدوية."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Ein Alarm, den man wegklickt, ist ein Alarm, den man abgeschaltet hat.",
        "en": "An alert you click away is an alert you have switched off.",
        "ar": "التحذير الذي تغلقه دون أن تقرأه، كأنك أطفأته."
      },
      "vorfall": null
    },
    {
      "id": "q07_04",
      "monat": 9,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/QMS/qms_ev_ch07_04.webp",
      "quelle": "§ 2a ApBetrO",
      "titel": {
        "de": "Fast verwechselt",
        "en": "Almost mixed up",
        "ar": "خطأ كاد يحدث"
      },
      "text": {
        "de": "September. Zwei Stärken desselben Arzneimittels stehen im Regal direkt nebeneinander, die Packungen sehen fast gleich aus. Eine PTA greift die falsche; der Apotheker bemerkt es bei der Kontrolle. Niemand ist zu Schaden gekommen.",
        "en": "September. Two strengths of the same medicine stand right next to each other on the shelf, the packs look almost identical. A PTA picks the wrong one; the pharmacist notices at the check. Nobody was harmed.",
        "ar": "سبتمبر. علبتان من الدواء نفسه بتركيزين مختلفين موضوعتان متجاورتين على الرف، وشكلهما متشابه جداً. موظفة PTA تأخذ العلبة الخطأ، والصيدلي ينتبه للخطأ عند المراجعة. لم يتضرر أحد."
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
                "de": "Als Beinahe-Fehler dokumentieren; Ursache beheben: ähnliche Packungen getrennt lagern, Regal kennzeichnen, Regel in die Lager-SOP.",
                "en": "Document it as a near miss; remove the cause: store look-alike packs apart, mark the shelf, add the rule to the storage SOP.",
                "ar": "نوثق ما حدث على أنه «خطأ كاد يحدث»، ونعالج السبب: نفصل العلب المتشابهة في أماكن مختلفة، ونضع علامة على الرف، ونضيف القاعدة إلى تعليمات التخزين."
              },
              "erkl": {
                "de": "Ein Beinahe-Fehler ist ein kostenloser Hinweis. Wer ihn dokumentiert, verhindert den echten.",
                "en": "A near miss is a free warning. Documenting it prevents the real one.",
                "ar": "الخطأ الذي كاد يحدث تحذير مجاني. ومن يوثقه يمنع الخطأ الحقيقي."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Die beiden Packungen im Regal tauschen.",
                "en": "Swap the two packs on the shelf.",
                "ar": "أبدّل مكان العلبتين على الرف."
              },
              "erkl": {
                "de": "Jetzt stehen sie wieder nebeneinander – nur andersherum.",
                "en": "Now they stand side by side again – only the other way round.",
                "ar": "الآن ما زالتا متجاورتين، لكن بالعكس فقط."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Die PTA ermahnen, besser hinzusehen.",
                "en": "Tell the PTA to look more carefully.",
                "ar": "أنبّه موظفة الـPTA أن تدقق أكثر."
              },
              "erkl": {
                "de": "Die Ursache ist das Regal, nicht die Person. Morgen greift jemand anderes daneben.",
                "en": "The cause is the shelf, not the person. Tomorrow someone else picks the wrong one.",
                "ar": "السبب في طريقة ترتيب الرف، لا في الموظفة. وغداً سيخطئ شخص آخر."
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
                "de": "Wer einräumt (PKA) und wer abgibt.",
                "en": "Whoever stocks the shelves (PKA) and whoever dispenses.",
                "ar": "من يرتب البضاعة على الرفوف (PKA)، ومن يصرف الأدوية."
              },
              "erkl": {
                "de": "Die Trennung muss beim Einräumen entstehen und beim Abgeben bekannt sein.",
                "en": "The separation must be created at stocking and known at dispensing.",
                "ar": "الفصل يجب أن يحدث عند ترتيب الرفوف، ويجب أن يعرفه من يصرف."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Nur wer abgibt.",
                "en": "Only those who dispense.",
                "ar": "من يصرف الأدوية فقط."
              },
              "erkl": {
                "de": "Dann stellt die PKA beim nächsten Einräumen alles zurück.",
                "en": "Then the PKA puts everything back at the next restock.",
                "ar": "وعندها سيعيد موظف PKA كل شيء كما كان عندما يرتب الرفوف في المرة القادمة."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Niemand – es ist ja nichts passiert.",
                "en": "Nobody – nothing happened.",
                "ar": "لا أحد، فلم يحدث أي ضرر."
              },
              "erkl": {
                "de": "Genau deshalb ist jetzt der billigste Moment.",
                "en": "That is exactly why now is the cheapest moment.",
                "ar": "ولهذا بالذات الآن هو أسهل وقت لإصلاح المشكلة."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Fehler sucht man im System, nicht im Menschen.",
        "en": "Look for errors in the system, not in the person.",
        "ar": "نبحث عن سبب الخطأ في طريقة العمل، لا في الإنسان."
      },
      "vorfall": "v07_02"
    },
    {
      "id": "q07_05",
      "monat": 11,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/QMS/qms_ev_ch07_05.webp",
      "quelle": "§ 2a ApBetrO · § 20 ApBetrO",
      "titel": {
        "de": "Die Beschwerde",
        "en": "The complaint",
        "ar": "الشكوى"
      },
      "text": {
        "de": "November. Ein Kunde beschwert sich schriftlich: Am Verkaufstisch wurde er, vor anderen Kunden hörbar, zu seinem neuen Antidepressivum befragt.",
        "en": "November. A customer complains in writing: at the counter he was asked about his new antidepressant, audible to other customers.",
        "ar": "نوفمبر. زبون يشتكي برسالة مكتوبة: عند الكاونتر سأله الموظف عن دوائه الجديد المضاد للاكتئاب بصوت سمعه الزبائن الآخرون."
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
                "de": "Beschwerde dokumentieren und schriftlich beantworten; SOP Beratung ergänzen: Diskretionsabstand und bei sensiblen Themen aktiv den Beratungsraum anbieten.",
                "en": "Document the complaint and answer in writing; amend the counselling SOP: discretion distance and actively offer the consultation room for sensitive topics.",
                "ar": "نوثق الشكوى ونرد عليها كتابياً، ونضيف إلى تعليمات تقديم النصيحة: مسافة تحفظ خصوصية الزبون، وفي المواضيع الحساسة نعرض عليه بأنفسنا أن نتكلم في غرفة الاستشارة."
              },
              "erkl": {
                "de": "Eine Beschwerde ist ein Fehlerbericht, den der Kunde für uns geschrieben hat.",
                "en": "A complaint is an error report the customer wrote for us.",
                "ar": "الشكوى تقرير عن خطأ، كتبه الزبون بدلاً منا."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Den Kunden anrufen und sich entschuldigen.",
                "en": "Call the customer and apologise.",
                "ar": "أتصل بالزبون وأعتذر."
              },
              "erkl": {
                "de": "Gut für diesen Kunden – der nächste steht morgen an derselben Stelle.",
                "en": "Good for this customer – the next one stands at the same spot tomorrow.",
                "ar": "هذا جيد لهذا الزبون، لكن غداً سيقف زبون آخر في المكان نفسه."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Nicht reagieren – Diskretion ist subjektiv.",
                "en": "Do not react – discretion is subjective.",
                "ar": "لا أرد، فالخصوصية مسألة يراها كل شخص بطريقته."
              },
              "erkl": {
                "de": "Vertraulichkeit bei der Beratung ist Pflicht der Apotheke, kein Geschmack.",
                "en": "Confidentiality in counselling is the pharmacy's duty, not a matter of taste.",
                "ar": "خصوصية النصيحة واجب على الصيدلية، وليست مسألة ذوق."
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
                "de": "Alle, die am Verkaufstisch beraten.",
                "en": "Everyone who counsels at the counter.",
                "ar": "كل من يقدم النصيحة عند الكاونتر."
              },
              "erkl": {
                "de": "Die Situation entsteht an jedem Verkaufstisch.",
                "en": "The situation arises at every counter.",
                "ar": "هذا الموقف قد يحدث عند أي كاونتر."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Nur wer den Kunden bedient hat.",
                "en": "Only the person who served the customer.",
                "ar": "من خدم هذا الزبون فقط."
              },
              "erkl": {
                "de": "Das Problem ist der Ablauf, nicht der eine Kollege.",
                "en": "The problem is the process, not that one colleague.",
                "ar": "المشكلة في طريقة العمل، لا في زميل واحد."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Die PKA.",
                "en": "The PKA.",
                "ar": "موظف PKA."
              },
              "erkl": {
                "de": "Die PKA berät nicht zu Arzneimitteln.",
                "en": "The PKA does not counsel on medicines.",
                "ar": "موظف PKA لا يقدم نصائح عن الأدوية."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Eine Beschwerde ist kein Angriff, sondern ein kostenloser Audit.",
        "en": "A complaint is not an attack but a free audit.",
        "ar": "الشكوى ليست هجوماً علينا، بل فحص مجاني لعملنا."
      },
      "vorfall": null
    }
  ],
  "vorfaelle": [
    {
      "id": "v07_01",
      "img": "assets/QMS/qms_vf_ch07_01.webp",
      "ausloeser": {
        "ereignis": "q07_01",
        "karten_fehlend": [
          "k5"
        ]
      },
      "titel": {
        "de": "Juni: der Rückruf, der den Patienten nicht erreichte",
        "en": "June: the recall that never reached the patient",
        "ar": "يونيو: سحب الدواء (Rückruf) الذي لم يصل خبره إلى المريض"
      },
      "text": {
        "de": "Ein Blutdruckmittel wird wegen einer Verunreinigung bis zur Patientenebene zurückgerufen. Das Lager wird geräumt, die Patienten werden nicht informiert. Ein Patient nimmt die Packung noch sechs Wochen weiter.",
        "en": "A blood-pressure medicine is recalled down to patient level because of an impurity. The stock is cleared, the patients are not informed. One patient keeps taking the medicine for another six weeks.",
        "ar": "دواء للضغط يُسحب من السوق بسبب شائبة فيه، والسحب يشمل العلب التي عند المرضى. ننظف المخزون، لكننا لا نبلغ المرضى. ويستمر أحدهم في أخذ الدواء ستة أسابيع أخرى."
      },
      "text_ok": {
        "de": "Ein Blutdruckmittel wird bis zur Patientenebene zurückgerufen. Über die Abgabedaten findet die Apotheke vier Patienten und ruft sie noch am selben Tag an.",
        "en": "A blood-pressure medicine is recalled down to patient level. Using dispensing records, the pharmacy finds four patients and calls them the same day.",
        "ar": "دواء للضغط يُسحب من السوق، والسحب يشمل العلب التي عند المرضى. من سجلات الصرف (Abgabe) تجد الصيدلية أربعة مرضى أخذوه، وتتصل بهم في اليوم نفسه."
      }
    },
    {
      "id": "v07_02",
      "img": "assets/QMS/qms_vf_ch07_02.webp",
      "ausloeser": {
        "ereignis": "q07_04",
        "frage": "massnahme",
        "nicht": "richtig"
      },
      "titel": {
        "de": "Dezember: diesmal ohne Kontrolle",
        "en": "December: this time without a check",
        "ar": "ديسمبر: هذه المرة دون مراجعة"
      },
      "text": {
        "de": "Die beiden Stärken stehen immer noch nebeneinander. Am Samstag ist viel los, die Kontrolle fällt aus. Ein Patient bekommt die doppelte Stärke.",
        "en": "The two strengths still stand side by side. On a busy Saturday the check is skipped. A patient receives the double strength.",
        "ar": "العلبتان بتركيزين مختلفين ما زالتا متجاورتين. يوم السبت ازدحام شديد، ولا يجد أحد وقتاً للمراجعة. ويستلم مريض ضعف التركيز المطلوب."
      },
      "text_ok": {
        "de": "Am Samstag ist viel los. Die beiden Stärken stehen inzwischen in getrennten Fächern mit Warnhinweis – die richtige Packung wird gegriffen.",
        "en": "On a busy Saturday the two strengths now stand in separate compartments with a warning sign – the right pack is picked.",
        "ar": "يوم السبت ازدحام شديد. لكن العلبتين بتركيزين مختلفين صارتا في مكانين منفصلين، وعليهما علامة تحذير، فتؤخذ العلبة الصحيحة."
      }
    }
  ]
};
