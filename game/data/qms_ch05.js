/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["qms_ch05"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
window.PCQmsChapters=window.PCQmsChapters||{};
window.PCQmsChapters.ch05={
  "id": "ch05",
  "titel": {
    "de": "Pharmazeutische Dienstleistungen & Impfen",
    "en": "Pharmaceutical services & vaccination",
    "ar": "الخدمات الصيدلانية والتطعيم"
  },
  "card": "assets/QMS/qms_card_ch05.webp",
  "einleitung": {
    "de": "Ein Jahr, in dem die Apotheke misst, berät und impft. Wer eine Dienstleistung anbietet, muss sie jedes Mal gleich gut erbringen.",
    "en": "A year in which the pharmacy measures, advises and vaccinates. A pharmacy that offers a service must deliver it equally well every time.",
    "ar": "سنة تقيس فيها الصيدلية ضغط الدم، وتقدم النصيحة، وتعطي اللقاحات. ومن يقدم خدمة يجب أن يقدمها بالجودة نفسها في كل مرة."
  },
  "ereignisse": [
    {
      "id": "q05_01",
      "monat": 1,
      "typ": "baukasten",
      "profil": "immer",
      "img": "assets/QMS/qms_bk_blutdruck.webp",
      "quelle": "§ 129 Abs. 5e SGB V · § 2a ApBetrO",
      "titel": {
        "de": "Die SOP zur Blutdruck-Dienstleistung",
        "en": "The blood-pressure service SOP",
        "ar": "تعليمات العمل لخدمة قياس الضغط"
      },
      "text": {
        "de": "Januar. Die Apotheke bietet ab Februar die standardisierte Risikoerfassung bei hohem Blutdruck an. Jeder misst bisher, wie er es gelernt hat. Du baust das Verfahren.",
        "en": "January. From February the pharmacy offers the standardised risk assessment for high blood pressure. So far everyone measures the way they learned it. You build the procedure.",
        "ar": "يناير. من فبراير ستقدم الصيدلية خدمة تقييم خطر ارتفاع الضغط حسب البروتوكول الرسمي (pDL). وحتى الآن، كل واحد يقيس الضغط بالطريقة التي تعلمها. سأكتب طريقة عمل واحدة."
      },
      "karten": [
        {
          "id": "k1",
          "rolle": "pflicht",
          "pos": 1,
          "text": {
            "de": "Validiertes Oberarm-Messgerät mit gültiger messtechnischer Kontrolle verwenden.",
            "en": "Use a validated upper-arm device with a valid metrological check.",
            "ar": "نستعمل جهاز قياس على الذراع، معتمداً، وفحص دقته الرسمي (messtechnische Kontrolle) ما زال سارياً."
          },
          "erkl": {
            "de": "Ein ungenaues Gerät macht jede weitere Sorgfalt wertlos.",
            "en": "An inaccurate device makes all further care worthless.",
            "ar": "الجهاز غير الدقيق يجعل كل اهتمام بعده بلا فائدة."
          }
        },
        {
          "id": "k2",
          "rolle": "pflicht",
          "pos": 2,
          "text": {
            "de": "Vor der Messung fünf Minuten Ruhe im Sitzen; Arm auf Herzhöhe, passende Manschette.",
            "en": "Five minutes' rest sitting before measuring; arm at heart level, correct cuff size.",
            "ar": "قبل القياس يجلس المريض خمس دقائق ليرتاح، وتكون ذراعه بمستوى القلب، وكُمّ الجهاز بالمقاس المناسب."
          },
          "erkl": {
            "de": "Wer direkt nach dem Treppensteigen misst, misst die Treppe.",
            "en": "Measuring straight after the stairs measures the stairs.",
            "ar": "من يقيس الضغط مباشرة بعد صعود الدرج، فهو يقيس تأثير الدرج لا الضغط الحقيقي."
          }
        },
        {
          "id": "k3",
          "rolle": "pflicht",
          "pos": 3,
          "text": {
            "de": "Drei Messungen im Abstand von ein bis zwei Minuten; gewertet wird der Mittelwert der zweiten und dritten.",
            "en": "Three measurements one to two minutes apart; the mean of the second and third counts.",
            "ar": "نقيس ثلاث مرات بفاصل دقيقة إلى دقيقتين، ونعتمد متوسط القياسين الثاني والثالث."
          },
          "erkl": {
            "de": "Ein Einzelwert ist eine Momentaufnahme, kein Befund.",
            "en": "A single value is a snapshot, not a finding.",
            "ar": "القياس الواحد صورة للحظة واحدة، وليس نتيجة يُعتمد عليها."
          }
        },
        {
          "id": "k4",
          "rolle": "pflicht",
          "pos": 4,
          "text": {
            "de": "Ergebnis einordnen, schriftlich mitgeben; bei auffälligen Werten Arztbesuch empfehlen, über 180/110 mmHg laut Protokoll sofort ärztlich abklären, bei Brustschmerz oder starker Atemnot 112.",
            "en": "Classify the result, give it in writing; recommend a doctor's visit for abnormal values, above 180/110 mmHg an immediate medical assessment per protocol, with chest pain or severe breathlessness 112.",
            "ar": "نشرح النتيجة للمريض ونعطيه إياها مكتوبة، وإذا كانت القيم غير طبيعية ننصحه بزيارة الطبيب، وفوق 180/110 mmHg تقييم طبي فوري بحسب البروتوكول، ومع ألم الصدر أو ضيق التنفس الشديد 112."
          },
          "erkl": {
            "de": "Die Apotheke erfasst das Risiko – die Diagnose stellt der Arzt. Sehr hohe Werte haben einen eigenen Weg: nicht erst der Termin in den nächsten Wochen, sondern sofort ärztlich, mit Warnzeichen der Notruf.",
            "en": "The pharmacy assesses the risk – the doctor makes the diagnosis. Very high values have their own path: not an appointment in the coming weeks but a doctor at once, and with warning signs the emergency number.",
            "ar": "الصيدلية تقيّم الخطر فقط، أما التشخيص فللطبيب. وللقيم المرتفعة جداً طريق خاص: لا موعد في الأسابيع القادمة، بل الطبيب فوراً، ومع علامات الخطر رقم الطوارئ."
          }
        },
        {
          "id": "k5",
          "rolle": "pflicht",
          "pos": 5,
          "text": {
            "de": "Nur pharmazeutisches Personal, nachweislich nach dieser SOP eingewiesen, führt die Dienstleistung durch.",
            "en": "Only pharmaceutical staff with documented instruction in this SOP perform the service.",
            "ar": "لا يقدم هذه الخدمة إلا الطاقم الصيدلاني الذي تدرّب على هذه التعليمات، وتدريبه موثّق."
          },
          "erkl": {
            "de": "Die Qualifikation ist Teil der Dienstleistung, nicht eine Formalität.",
            "en": "Qualification is part of the service, not a formality.",
            "ar": "التدريب جزء من الخدمة نفسها، وليس مجرد إجراء شكلي."
          }
        },
        {
          "id": "k6",
          "rolle": "pflicht",
          "pos": 6,
          "text": {
            "de": "Dokumentieren: Werte, Datum, durchführende Person.",
            "en": "Document: values, date, person performing it.",
            "ar": "التوثيق: القيم، والتاريخ، واسم من قام بالقياس."
          },
          "erkl": {
            "de": "Ohne Dokumentation keine Nachvollziehbarkeit – und keine Abrechnung.",
            "en": "Without documentation no traceability – and no billing.",
            "ar": "دون توثيق لا يمكن التحقق مما حدث، ولا يمكن طلب ثمن الخدمة من شركة التأمين."
          }
        },
        {
          "id": "f1",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Einmal messen reicht, wenn der Wert normal aussieht.",
            "en": "One measurement is enough if the value looks normal.",
            "ar": "قياس واحد يكفي إذا بدت القيمة طبيعية."
          },
          "erkl": {
            "de": "Falsch: Das Schema gilt unabhängig vom ersten Wert.",
            "en": "Wrong: the scheme applies regardless of the first value.",
            "ar": "خطأ: الجدول ينطبق دائماً، مهما كانت القيمة الأولى."
          }
        },
        {
          "id": "f2",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Bei hohen Werten empfehlen, die eigene Blutdrucktablette höher zu dosieren.",
            "en": "For high values, recommend raising the dose of one's own blood-pressure tablet.",
            "ar": "إذا كانت القيم مرتفعة، أنصح المريض أن يزيد جرعة دواء الضغط."
          },
          "erkl": {
            "de": "Falsch: Dosisänderungen sind Sache des Arztes.",
            "en": "Wrong: dose changes are a matter for the doctor.",
            "ar": "خطأ: تغيير الجرعة قرار الطبيب."
          }
        },
        {
          "id": "f3",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Ein Handgelenkgerät ist genauso geeignet.",
            "en": "A wrist device is just as suitable.",
            "ar": "جهاز القياس على المعصم مناسب بالقدر نفسه."
          },
          "erkl": {
            "de": "Falsch: Für die standardisierte Dienstleistung ist ein validiertes Oberarmgerät vorgesehen.",
            "en": "Wrong: the standardised service requires a validated upper-arm device.",
            "ar": "خطأ: الخدمة الرسمية تشترط جهاز قياس على الذراع، معتمداً."
          }
        },
        {
          "id": "z1",
          "rolle": "fuell",
          "pos": null,
          "text": {
            "de": "Die Dienstleistung wird im Schaufenster beworben.",
            "en": "The service is advertised in the shop window.",
            "ar": "نعلن عن الخدمة في واجهة الصيدلية."
          },
          "erkl": {
            "de": "Werbung, kein Qualitätsschritt.",
            "en": "Advertising, not a quality step.",
            "ar": "هذا إعلان، وليس خطوة لضمان الجودة."
          }
        },
        {
          "id": "z2",
          "rolle": "fuell",
          "pos": null,
          "text": {
            "de": "Die Kunden schätzen diesen Service sehr.",
            "en": "Customers greatly appreciate this service.",
            "ar": "الزبائن يحبون هذه الخدمة كثيراً."
          },
          "erkl": {
            "de": "Schön zu hören – regelt aber nichts.",
            "en": "Nice to hear – but regulates nothing.",
            "ar": "جميل أن نسمع ذلك، لكنه لا ينظم شيئاً."
          }
        }
      ],
      "reihenfolge_kritisch": [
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
              "de": "Die PTA, die am meisten misst",
              "en": "The PTA who measures most",
              "ar": "موظفة الـPTA التي تقيس الضغط أكثر من غيرها"
            },
            "erkl": {
              "de": "Erfahrung macht sie zur besten Mitautorin – nicht zur Freigebenden.",
              "en": "Experience makes her the best co-author – not the approver.",
              "ar": "خبرتها تجعلها أفضل من يساعد في كتابة التعليمات، لكنها لا تعتمدها (Freigabe)."
            }
          },
          {
            "id": "c",
            "stufe": "falsch",
            "text": {
              "de": "Der Hersteller des Messgeräts",
              "en": "The device manufacturer",
              "ar": "الشركة التي صنعت جهاز القياس"
            },
            "erkl": {
              "de": "Er beschreibt sein Gerät, nicht die Dienstleistung der Apotheke.",
              "en": "He describes his device, not the pharmacy's service.",
              "ar": "الشركة تشرح كيف يعمل جهازها، لا كيف تقدم الصيدلية خدمتها."
            }
          }
        ]
      },
      "wer": {
        "de": "Alle, die die Blutdruck-Dienstleistung durchführen – mit Unterschrift",
        "en": "Everyone who performs the blood-pressure service – with signature",
        "ar": "كل من يقدم خدمة قياس الضغط، مع توقيعه"
      },
      "lernpunkt": {
        "de": "Eine Dienstleistung ist erst dann eine, wenn jeder sie gleich erbringt.",
        "en": "A service only becomes one when everyone delivers it the same way.",
        "ar": "الخدمة لا تكون خدمة حقيقية إلا إذا قدمها الجميع بالطريقة نفسها."
      },
      "vorfall": "v05_01"
    },
    {
      "id": "q05_02",
      "monat": 3,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/Revision/rev_ch08_05_nicht.webp",
      "quelle": "§ 4a ApBetrO · TRBA 250",
      "titel": {
        "de": "Die offene Lanzette",
        "en": "The open lancet",
        "ar": "الإبرة المكشوفة"
      },
      "text": {
        "de": "März. Nach einer Blutzuckermessung liegt die gebrauchte Lanzette offen auf dem Tisch. Am Messplatz gibt es weder Abwurfbehälter noch Händedesinfektion.",
        "en": "March. After a blood-glucose test the used lancet lies open on the table. At the testing station there is neither a sharps container nor hand disinfectant.",
        "ar": "مارس. بعد قياس السكر في الدم بقيت إبرة الوخز المستعملة مكشوفة على الطاولة. وفي مكان القياس لا يوجد صندوق للأدوات الحادة، ولا مطهر لليدين."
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
                "de": "Die Lanzette sofort in einen Abwurfbehälter; SOP zu den Blutuntersuchungen ergänzen: Abwurfbehälter und Desinfektion fest am Messplatz, Entsorgung, Vorgehen nach Nadelstich.",
                "en": "Put the lancet into a sharps container now; amend the blood-test SOP: sharps container and disinfection permanently at the station, disposal, procedure after a needlestick.",
                "ar": "أضع الإبرة فوراً في صندوق الأدوات الحادة، وأضيف إلى تعليمات فحوص الدم: صندوق الأدوات الحادة والمطهر موجودان دائماً في مكان القياس، وطريقة التخلص من الإبر، وماذا نفعل إذا وخزت الإبرة أحداً."
              },
              "erkl": {
                "de": "Der Messplatz selbst war unsicher – nicht nur der eine Moment.",
                "en": "The station itself was unsafe – not just that one moment.",
                "ar": "المشكلة لم تكن في تلك اللحظة فقط، بل في مكان القياس نفسه."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Die Lanzette vorsichtig wegwerfen.",
                "en": "Carefully throw the lancet away.",
                "ar": "أرمي الإبرة بحذر."
              },
              "erkl": {
                "de": "Diese Gefahr ist weg, die nächste Lanzette liegt morgen wieder da.",
                "en": "This hazard is gone, but tomorrow the next lancet will be lying there.",
                "ar": "هذا الخطر انتهى، لكن غداً ستكون هناك إبرة أخرى على الطاولة."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Keine Blutzuckermessungen mehr anbieten.",
                "en": "Stop offering blood-glucose tests.",
                "ar": "نتوقف عن قياس السكر."
              },
              "erkl": {
                "de": "Die Gefahr lässt sich regeln – Verzicht ist keine Qualitätsmaßnahme.",
                "en": "The hazard can be managed – giving up is not a quality measure.",
                "ar": "يمكن تنظيم هذا الخطر، أما إلغاء الخدمة فليس حلاً لتحسين الجودة."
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
                "de": "Alle, die am Messplatz messen – und die Reinigungskraft wird über die Entsorgung informiert.",
                "en": "Everyone who tests at the station – and the cleaner is informed about disposal.",
                "ar": "كل من يقيس في مكان القياس، ونُخبر عاملة التنظيف بطريقة التخلص من الإبر."
              },
              "erkl": {
                "de": "Wer misst, muss die Regel kennen; wer den Müll leert, muss wissen, was darin sein kann.",
                "en": "Whoever tests must know the rule; whoever empties the bin must know what can be in it.",
                "ar": "من يقيس يجب أن يعرف القاعدة، ومن يفرغ سلة القمامة يجب أن يعرف ماذا قد يكون فيها."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Nur wer heute gemessen hat.",
                "en": "Only the person who tested today.",
                "ar": "من قاس اليوم فقط."
              },
              "erkl": {
                "de": "Morgen misst jemand anderes.",
                "en": "Tomorrow someone else tests.",
                "ar": "غداً سيقيس شخص آخر."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Die Kunden, per Aushang.",
                "en": "The customers, by a notice.",
                "ar": "الزبائن، بورقة معلقة."
              },
              "erkl": {
                "de": "Die Sicherheit am Messplatz ist Aufgabe des Personals.",
                "en": "Safety at the station is the staff's job.",
                "ar": "الأمان في مكان القياس مسؤولية الموظفين، لا الزبائن."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Ein sicherer Arbeitsplatz ist einer, an dem das Richtige griffbereit liegt.",
        "en": "A safe workplace is one where the right thing is within reach.",
        "ar": "مكان العمل الآمن هو الذي تجد فيه كل ما تحتاجه في متناول يدك."
      },
      "vorfall": null
    },
    {
      "id": "q05_03",
      "monat": 5,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/QMS/qms_ev_ch05_03.webp",
      "quelle": "MPBetreibV",
      "titel": {
        "de": "Die abgelaufene Plakette",
        "en": "The expired sticker",
        "ar": "الملصق (Prüfplakette) المنتهي"
      },
      "text": {
        "de": "Mai. Beim Aufräumen fällt auf: Die messtechnische Kontrolle des Blutdruckgeräts ist seit drei Monaten überfällig. Es wurde weiter gemessen. Eine Geräteliste mit Fristen gibt es nicht.",
        "en": "May. While tidying someone notices: the blood-pressure device's metrological check has been overdue for three months. Measurements continued. There is no device list with deadlines.",
        "ar": "مايو. أثناء الترتيب ننتبه إلى أن موعد فحص دقة جهاز الضغط قد فات منذ ثلاثة أشهر، ومع ذلك استمر القياس به. ولا توجد قائمة بالأجهزة ومواعيد فحصها."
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
                "de": "Gerät bis zur Kontrolle sperren; eine Geräteliste mit Prüffristen und Zuständigem ins Handbuch aufnehmen.",
                "en": "Take the device out of use until it is checked; add a device list with test deadlines and a responsible person to the handbook.",
                "ar": "نوقف استعمال الجهاز حتى يُفحص، ونضيف إلى دليل الجودة (QM-Handbuch) قائمة بالأجهزة، ومواعيد فحصها، والشخص المسؤول عنها."
              },
              "erkl": {
                "de": "Die Frist ist nicht vergessen worden – sie war nirgends aufgeschrieben.",
                "en": "The deadline was not forgotten – it was never written down anywhere.",
                "ar": "الموعد لم يُنسَ، بل لم يكن مكتوباً في أي مكان أصلاً."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Die Kontrolle beauftragen.",
                "en": "Book the check.",
                "ar": "أطلب فحص الجهاز."
              },
              "erkl": {
                "de": "Dieses Gerät ist bald wieder in Ordnung – das nächste Fristende kommt unbemerkt.",
                "en": "This device will soon be fine again – but the next deadline will pass unnoticed.",
                "ar": "هذا الجهاز سيصبح جاهزاً قريباً، لكن الموعد القادم سيمر أيضاً دون أن ينتبه أحد."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Weiter messen – die Werte wirkten ja plausibel.",
                "en": "Keep measuring – the values seemed plausible.",
                "ar": "نستمر في القياس، فالقيم كانت تبدو معقولة."
              },
              "erkl": {
                "de": "Plausibel ist kein Ersatz für geprüft.",
                "en": "Plausible is no substitute for checked.",
                "ar": "القيمة التي تبدو معقولة لا تعني أن الجهاز مفحوص."
              }
            }
          ]
        },
        {
          "key": "wer",
          "frage": {
            "de": "Wer muss es wissen?",
            "en": "Who needs to know?",
            "ar": "من يجب أن يعرف؟"
          },
          "optionen": [
            {
              "id": "a",
              "stufe": "richtig",
              "text": {
                "de": "Die für die Geräteliste zuständige Person – das Team erfährt nur, dass das Gerät gesperrt ist.",
                "en": "The person responsible for the device list – the team only learns that the device is out of use.",
                "ar": "الشخص المسؤول عن قائمة الأجهزة. أما الفريق فيكفي أن يعرف أن الجهاز موقوف."
              },
              "erkl": {
                "de": "Die Frist trägt eine Person. Alle anderen müssen nur wissen: heute nicht messen.",
                "en": "One person owns the deadline. Everyone else only needs to know: no measuring today.",
                "ar": "مواعيد الفحص مسؤولية شخص واحد. والباقون يكفيهم أن يعرفوا: لا نقيس اليوم."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Unterweisung aller zur Geräteliste.",
                "en": "Training for everyone on the device list.",
                "ar": "تدريب الجميع (Unterweisung) على قائمة الأجهزة."
              },
              "erkl": {
                "de": "Die Liste pflegt eine Person, nicht das Team.",
                "en": "One person maintains the list, not the team.",
                "ar": "القائمة يديرها شخص واحد، لا الفريق كله."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Niemand – die Kontrolle ist ja beauftragt.",
                "en": "Nobody – the check has been booked.",
                "ar": "لا أحد، فقد طلبنا الفحص."
              },
              "erkl": {
                "de": "Bis dahin misst sonst jemand mit dem gesperrten Gerät.",
                "en": "Otherwise someone would keep measuring with the device until then.",
                "ar": "وإلى أن يُفحص، قد يقيس أحد بالجهاز الموقوف."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Was keinen Termin im Handbuch hat, hat keinen Termin.",
        "en": "What has no date in the handbook has no date.",
        "ar": "ما ليس له موعد مكتوب في دليل الجودة (QM-Handbuch)، لن يتذكره أحد."
      },
      "vorfall": null
    },
    {
      "id": "q05_04",
      "monat": 9,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/QMS/qms_ev_ch05_04.webp",
      "quelle": "§ 20c IfSG · § 35a ApBetrO",
      "titel": {
        "de": "Die neue Kollegin will impfen",
        "en": "The new colleague wants to vaccinate",
        "ar": "الزميلة الجديدة تريد أن تعطي اللقاحات"
      },
      "text": {
        "de": "September. Die Grippeimpfsaison beginnt. Eine neue Apothekerin ist hochmotiviert und möchte sofort impfen – die vorgeschriebene ärztliche Schulung hat sie aber noch nicht.",
        "en": "September. The flu vaccination season begins. A new pharmacist is highly motivated and wants to vaccinate right away – but she has not yet done the required medical training.",
        "ar": "سبتمبر. يبدأ موسم لقاح الإنفلونزا. صيدلانية جديدة متحمسة جداً، وتريد أن تبدأ التطعيم فوراً، لكنها لم تحصل بعد على التدريب الطبي الإلزامي."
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
                "de": "Nichts. Die SOP verlangt die Schulung. Sie impft erst danach; bis dahin plant der Dienstplan immer eine geschulte Person für Impftermine.",
                "en": "Nothing. The SOP requires the training. She vaccinates only afterwards; until then the rota always schedules a trained person for vaccination slots.",
                "ar": "لا شيء. التعليمات تشترط التدريب، فلا تعطي اللقاح إلا بعده. وإلى ذلك الحين، يضع جدول الدوام في كل موعد تطعيم شخصاً مدرباً."
              },
              "erkl": {
                "de": "Die Regel ist richtig. Es geht nur darum, sie einzuhalten, ohne die Saison zu gefährden.",
                "en": "The rule is right. It is only about keeping it without risking the season.",
                "ar": "القاعدة صحيحة. المطلوب فقط أن نلتزم بها دون أن نخسر موسم التطعيم."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Sie darf unter Aufsicht einer geschulten Kollegin impfen.",
                "en": "She may vaccinate under supervision of a trained colleague.",
                "ar": "يجوز لها أن تعطي اللقاح تحت إشراف زميلة مدربة."
              },
              "erkl": {
                "de": "Die Schulung ist persönliche Voraussetzung – Aufsicht ersetzt sie nicht.",
                "en": "The training is a personal prerequisite – supervision does not replace it.",
                "ar": "التدريب شرط شخصي لكل من يعطي اللقاح، والإشراف لا يعوّض عنه."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Die SOP lockern, damit mehr Personen impfen können.",
                "en": "Loosen the SOP so more people can vaccinate.",
                "ar": "أخفف التعليمات حتى يستطيع عدد أكبر من الموظفين إعطاء اللقاح."
              },
              "erkl": {
                "de": "Die Voraussetzung steht im Gesetz, nicht nur in der SOP.",
                "en": "The prerequisite is in the law, not only in the SOP.",
                "ar": "شرط التدريب موجود في القانون، لا في التعليمات فقط."
              }
            }
          ]
        },
        {
          "key": "wer",
          "frage": {
            "de": "Wer muss handeln?",
            "en": "Who needs to act?",
            "ar": "من يجب أن يتصرف؟"
          },
          "optionen": [
            {
              "id": "a",
              "stufe": "richtig",
              "text": {
                "de": "Die neue Kollegin (Schulung buchen) und wer den Dienstplan macht.",
                "en": "The new colleague (book the training) and whoever makes the rota.",
                "ar": "الزميلة الجديدة (تحجز مكاناً في التدريب)، ومن يضع جدول الدوام."
              },
              "erkl": {
                "de": "Zwei Personen, zwei Aufgaben – das ganze Team betrifft es nicht.",
                "en": "Two people, two tasks – it does not concern the whole team.",
                "ar": "شخصان ومهمتان، ولا علاقة لبقية الفريق بالأمر."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Das ganze Team, mit Unterschrift.",
                "en": "The whole team, with signature.",
                "ar": "الفريق كله، مع التوقيع."
              },
              "erkl": {
                "de": "Für die anderen ändert sich nichts.",
                "en": "Nothing changes for the others.",
                "ar": "لا شيء يتغير بالنسبة للآخرين."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Niemand – sie weiß ja Bescheid.",
                "en": "Nobody – she knows anyway.",
                "ar": "لا أحد، فهي تعرف الموضوع."
              },
              "erkl": {
                "de": "Wissen bucht keine Schulung und plant keinen Dienst.",
                "en": "Knowing does not book training or plan a shift.",
                "ar": "المعرفة وحدها لا تحجز تدريباً، ولا ترتب جدول الدوام."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Motivation ersetzt keine Qualifikation.",
        "en": "Motivation does not replace qualification.",
        "ar": "الحماس لا يغني عن التدريب."
      },
      "vorfall": null
    },
    {
      "id": "q05_05",
      "monat": 11,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/QMS/qms_ev_ch05_05.webp",
      "quelle": "§ 35a ApBetrO",
      "titel": {
        "de": "Der abgelaufene Pen",
        "en": "The expired pen",
        "ar": "قلم الأدرينالين المنتهي"
      },
      "text": {
        "de": "November. Nach einer Impfung wird einer Patientin schwindelig. Sie ist wach, atmet normal, keine Quaddeln, keine Atemnot: eine harmlose Kreislaufreaktion, es geht ihr schnell wieder gut. Bei der Kontrolle des Notfallsets zeigt sich trotzdem: Der Adrenalin-Pen ist seit zwei Monaten abgelaufen.",
        "en": "November. After a vaccination a patient feels dizzy. She is awake, breathing normally, no hives, no breathlessness: a harmless fainting reaction, and she quickly recovers. Checking the emergency kit anyway shows the adrenaline pen expired two months ago.",
        "ar": "نوفمبر. بعد اللقاح شعرت مريضة بدوخة. كانت واعية وتتنفس طبيعياً، ولا طفح ولا ضيق نفس: هبوط عابر في الدورة الدموية، وتحسنت بسرعة. ومع ذلك، عندما فحصنا حقيبة الطوارئ تبين أن قلم الأدرينالين انتهت صلاحيته منذ شهرين."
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
                "de": "Pen sofort ersetzen; SOP Impfen ergänzen: Notfallset monatlich nach Checkliste prüfen, mit Zuständigem und Nachweis.",
                "en": "Replace the pen at once; amend the vaccination SOP: check the emergency kit monthly against a checklist, with an owner and a record.",
                "ar": "نستبدل القلم فوراً، ونضيف إلى تعليمات التطعيم: تُفحص حقيبة الطوارئ كل شهر حسب قائمة تحقق، مع شخص مسؤول وتوثيق."
              },
              "erkl": {
                "de": "Das Set war vorhanden – aber niemand war für seinen Zustand verantwortlich.",
                "en": "The kit existed – but nobody was responsible for its condition.",
                "ar": "الحقيبة كانت موجودة، لكن لم يكن أحد مسؤولاً عن التأكد من صلاحيتها."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Bestellung ausgelöst, Einsatzbereitschaft noch nicht bestätigt.",
                "en": "Order placed, readiness not yet confirmed.",
                "ar": "أرسلتُ الطلب، لكن جاهزية الحقيبة لم تُؤكَّد بعد."
              },
              "erkl": {
                "de": "Bestellt ist nicht geliefert. Bis der Pen da ist und das Set geprüft wurde, wird nicht geimpft – und ohne Prüfplan läuft in einem Jahr der nächste Pen ab.",
                "en": "Ordered is not delivered. Until the pen has arrived and the kit has been checked, no vaccinations – and without a check schedule the next pen expires in a year.",
                "ar": "الطلب لا يعني الوصول. وحتى يصل القلم وتُفحص الحقيبة لا نُعطي أي لقاح، ومن دون خطة فحص تنتهي صلاحية القلم التالي بعد سنة."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Nichts – es ist ja gut gegangen.",
                "en": "Nothing – it turned out fine.",
                "ar": "لا شيء، فقد مر الأمر بسلام."
              },
              "erkl": {
                "de": "Gut gegangen ist Glück, kein Verfahren.",
                "en": "Turning out fine is luck, not a procedure.",
                "ar": "مرور الأمر بسلام كان حظاً، لا طريقة عمل."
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
                "de": "Alle, die impfen – und die für das Notfallset zuständige Person.",
                "en": "Everyone who vaccinates – and the person responsible for the emergency kit.",
                "ar": "كل من يعطي اللقاحات، والشخص المسؤول عن حقيبة الطوارئ."
              },
              "erkl": {
                "de": "Im Notfall greifen alle Impfenden zum Set; geprüft wird es von einer Person.",
                "en": "In an emergency all vaccinators reach for the kit; one person checks it.",
                "ar": "في الحالة الطارئة قد يحتاج أي شخص يعطي اللقاح إلى الحقيبة، أما فحصها فمسؤولية شخص واحد."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Nur wer an diesem Tag geimpft hat.",
                "en": "Only the person who vaccinated that day.",
                "ar": "من أعطى اللقاح في ذلك اليوم فقط."
              },
              "erkl": {
                "de": "Das Set gehört allen Impfenden.",
                "en": "The kit belongs to all vaccinators.",
                "ar": "الحقيبة يستعملها كل من يعطي اللقاحات."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Die PKA, weil sie bestellt.",
                "en": "The PKA, because she orders.",
                "ar": "موظف PKA، لأنه يطلب الأدوية."
              },
              "erkl": {
                "de": "Bestellen ist nicht prüfen.",
                "en": "Ordering is not checking.",
                "ar": "طلب الدواء ليس فحصاً للحقيبة."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Notfallausrüstung ist nur so gut wie ihre letzte Prüfung.",
        "en": "Emergency equipment is only as good as its last check.",
        "ar": "معدات الطوارئ لا تكون جاهزة إلا إذا فُحصت بانتظام."
      },
      "vorfall": "v05_02"
    }
  ],
  "vorfaelle": [
    {
      "id": "v05_01",
      "img": "assets/QMS/qms_vf_ch05_01.webp",
      "ausloeser": {
        "ereignis": "q05_01",
        "karten_fehlend": [
          "k3"
        ]
      },
      "titel": {
        "de": "April: der falsche Alarm",
        "en": "April: the false alarm",
        "ar": "أبريل: إنذار كاذب"
      },
      "text": {
        "de": "Ein Patient kommt gehetzt herein und wird sofort, nur einmal, gemessen: 168 zu 102. Er wird zum Arzt geschickt. Dort ist sein Blutdruck normal. Er kommt nicht wieder.",
        "en": "A patient rushes in and is measured immediately, once only: 168 over 102. He is sent to the doctor. There his blood pressure is normal. He does not come back.",
        "ar": "يدخل مريض مستعجلاً ولاهثاً، ويُقاس ضغطه فوراً، مرة واحدة فقط: 168 على 102. فنرسله إلى الطبيب، وهناك يكون ضغطه طبيعياً. ولا يعود إلى صيدليتنا بعدها."
      },
      "text_ok": {
        "de": "Ein Patient kommt gehetzt herein. Er setzt sich fünf Minuten, dann wird mehrfach gemessen: Der Mittelwert ist normal. Er bekommt sein Ergebnis schriftlich.",
        "en": "A patient rushes in. He sits for five minutes, then several measurements are taken: the average is normal. He gets his result in writing.",
        "ar": "يدخل مريض مستعجلاً ولاهثاً. يجلس خمس دقائق، ثم نقيس ضغطه عدة مرات: المتوسط طبيعي. ويستلم نتيجته مكتوبة."
      }
    },
    {
      "id": "v05_02",
      "img": "assets/QMS/qms_vf_ch05_02.webp",
      "ausloeser": {
        "ereignis": "q05_05",
        "frage": "massnahme",
        "nicht": "richtig"
      },
      "titel": {
        "de": "Februar: das leere Fach",
        "en": "February: the empty slot",
        "ar": "فبراير: المكان الفارغ في الحقيبة"
      },
      "text": {
        "de": "Nach einer Impfung bekommt eine Patientin Quaddeln, Atemnot und einen schwachen Puls. Bewusstsein, Atmung und Kreislauf sprechen für eine Anaphylaxie, nicht für eine harmlose Ohnmacht. Im Notfallset ist das Fach für den Adrenalin-Pen leer – er wurde im Herbst entnommen und nie ersetzt. Der Rettungsdienst ist zum Glück schnell.",
        "en": "After a vaccination a patient develops hives, breathlessness and a weak pulse. Consciousness, breathing and circulation point to anaphylaxis, not a harmless faint. In the emergency kit the slot for the adrenaline pen is empty – it was taken out in autumn and never replaced. Luckily the ambulance is quick.",
        "ar": "بعد اللقاح ظهر على مريضة طفح وضيق نفس ونبض ضعيف. والوعي والتنفس والدورة الدموية تشير إلى صدمة تحسسية (Anaphylaxie)، لا إلى إغماء عابر. وفي حقيبة الطوارئ مكان قلم الأدرينالين فارغ: أُخذ منه في الخريف ولم يضع أحد قلماً جديداً. ولحسن الحظ يصل الإسعاف بسرعة."
      },
      "text_ok": {
        "de": "Nach einer Impfung bekommt eine Patientin Quaddeln, Atemnot und einen schwachen Puls: Verdacht auf Anaphylaxie, der Notfallplan greift. Das Notfallset ist vollständig und geprüft; der Pen ist sofort griffbereit.",
        "en": "After a vaccination a patient develops hives, breathlessness and a weak pulse: suspected anaphylaxis, the emergency plan kicks in. The emergency kit is complete and checked; the pen is immediately at hand.",
        "ar": "بعد اللقاح ظهر على مريضة طفح وضيق نفس ونبض ضعيف: اشتباه بصدمة تحسسية (Anaphylaxie)، فتبدأ خطة الطوارئ. حقيبة الطوارئ كاملة ومفحوصة، والقلم جاهز في متناول اليد فوراً."
      }
    }
  ]
};
