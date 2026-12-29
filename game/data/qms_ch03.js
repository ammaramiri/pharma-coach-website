/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["qms_ch03"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
window.PCQmsChapters=window.PCQmsChapters||{};
window.PCQmsChapters.ch03={
  "id": "ch03",
  "titel": {
    "de": "Herstellung & Prüfung",
    "en": "Compounding & testing",
    "ar": "التحضير والفحص"
  },
  "card": "assets/QMS/qms_card_ch03.webp",
  "einleitung": {
    "de": "Hier wird nicht gerührt, sondern geregelt: Was muss feststehen, bevor jemand in der Rezeptur zur Waage greift?",
    "en": "No stirring here, only rules: what must be settled before anyone in the compounding room reaches for the balance?",
    "ar": "لن نحضّر هنا شيئاً، بل سننظم العمل: ما الذي يجب أن يكون واضحاً قبل أن يمد أحد يده إلى الميزان في مكان التحضير (Rezeptur)؟"
  },
  "ereignisse": [
    {
      "id": "q03_01",
      "monat": 1,
      "typ": "baukasten",
      "profil": "rezeptur",
      "img": "assets/QMS/qms_bk_rezeptur.webp",
      "quelle": "§ 7 ApBetrO · § 14 ApBetrO",
      "titel": {
        "de": "Die Rezeptur-SOP",
        "en": "The compounding SOP",
        "ar": "تعليمات العمل في مكان التحضير (Rezeptur)"
      },
      "text": {
        "de": "Januar. Die Rezeptur-SOP stammt von 2012 und kennt weder Plausibilitätsprüfung noch Herstellungsanweisung. Du baust den Ablauf neu – von der Verordnung bis zur Freigabe.",
        "en": "January. The compounding SOP dates from 2012 and covers neither the plausibility check nor manufacturing instructions. You rebuild the process – from prescription to release.",
        "ar": "يناير. تعليمات العمل في مكان التحضير (Rezeptur) مكتوبة سنة 2012، ولا تذكر فحص المعقولية (Plausibilitätsprüfung) ولا تعليمات التحضير (Herstellungsanweisung) المكتوبة. سأبني خطوات العمل من جديد، من الوصفة حتى الموافقة على الصرف (Freigabe)."
      },
      "karten": [
        {
          "id": "k1",
          "rolle": "pflicht",
          "pos": 1,
          "text": {
            "de": "Plausibilitätsprüfung der Verordnung durch einen Apotheker – dokumentiert, vor der Herstellung.",
            "en": "Plausibility check of the prescription by a pharmacist – documented, before compounding.",
            "ar": "صيدلي يفحص معقولية الوصفة (Plausibilität) ويوثق ذلك قبل التحضير."
          },
          "erkl": {
            "de": "Erst prüfen, ob es überhaupt so hergestellt werden kann und soll.",
            "en": "First check whether it can and should be made this way at all.",
            "ar": "أولاً أتأكد هل يمكن تحضير الوصفة بهذا الشكل، وهل يصح ذلك أصلاً."
          }
        },
        {
          "id": "k2",
          "rolle": "pflicht",
          "pos": 2,
          "text": {
            "de": "Herstellungsanweisung schriftlich festlegen, vom Apotheker unterschrieben.",
            "en": "Draw up written manufacturing instructions, signed by the pharmacist.",
            "ar": "تُكتب تعليمات التحضير (Herstellungsanweisung) ويوقّعها الصيدلي."
          },
          "erkl": {
            "de": "Die Anweisung entsteht vor der Herstellung, nicht danach.",
            "en": "The instructions are drawn up before compounding, not after.",
            "ar": "التعليمات تُكتب قبل التحضير، لا بعده."
          }
        },
        {
          "id": "k3",
          "rolle": "pflicht",
          "pos": 3,
          "text": {
            "de": "Nur geprüfte und freigegebene Ausgangsstoffe verwenden.",
            "en": "Use only tested and released starting materials.",
            "ar": "لا تُستعمل إلا المواد الأولية (Ausgangsstoffe) التي فُحصت وتمت الموافقة عليها."
          },
          "erkl": {
            "de": "Ein ungeprüfter Stoff macht die beste Herstellung wertlos.",
            "en": "An untested substance makes the best compounding worthless.",
            "ar": "مادة لم تُفحص تجعل أفضل تحضير بلا قيمة."
          }
        },
        {
          "id": "k4",
          "rolle": "pflicht",
          "pos": 4,
          "text": {
            "de": "Herstellen nach Anweisung; Herstellungsprotokoll mit tatsächlichen Einwaagen und Chargen.",
            "en": "Compound according to the instructions; manufacturing record with actual weights and batch numbers.",
            "ar": "التحضير حسب التعليمات، وتسجيل الأوزان الفعلية (Einwaage) وأرقام التشغيلات (Charge) في محضر التحضير (Herstellungsprotokoll)."
          },
          "erkl": {
            "de": "Das Protokoll hält fest, was wirklich passiert ist – nicht, was geplant war.",
            "en": "The record captures what really happened – not what was planned.",
            "ar": "المحضر يسجل ما حدث فعلاً، لا ما كان مخططاً له."
          }
        },
        {
          "id": "k5",
          "rolle": "pflicht",
          "pos": 5,
          "text": {
            "de": "Freigabe durch einen Apotheker nach Prüfung von Protokoll und Produkt.",
            "en": "Release by a pharmacist after checking record and product.",
            "ar": "صيدلي يوافق على الصرف (Freigabe) بعد أن يراجع المحضر والمستحضر."
          },
          "erkl": {
            "de": "Ohne Freigabe verlässt nichts die Rezeptur.",
            "en": "Nothing leaves the compounding room without release.",
            "ar": "لا يخرج أي شيء من مكان التحضير (Rezeptur) دون موافقة الصيدلي (Freigabe)."
          }
        },
        {
          "id": "k6",
          "rolle": "pflicht",
          "pos": 6,
          "text": {
            "de": "Kennzeichnung nach § 14 ApBetrO.",
            "en": "Labelling according to § 14 ApBetrO.",
            "ar": "وضع الملصق حسب § 14 ApBetrO."
          },
          "erkl": {
            "de": "Das Etikett ist die Information, die beim Patienten ankommt.",
            "en": "The label is the information that reaches the patient.",
            "ar": "الملصق هو المعلومات التي تصل إلى المريض."
          }
        },
        {
          "id": "f1",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Plausibilitätsprüfung nur bei ungewöhnlichen Rezepturen.",
            "en": "Plausibility check only for unusual prescriptions.",
            "ar": "فحص المعقولية (Plausibilitätsprüfung) للوصفات غير المعتادة فقط."
          },
          "erkl": {
            "de": "Falsch: Jede Rezeptur wird geprüft.",
            "en": "Wrong: every prescription is checked.",
            "ar": "خطأ: كل وصفة تحضير (Rezeptur) تُفحص."
          }
        },
        {
          "id": "f2",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Das Protokoll nach Feierabend aus dem Gedächtnis ausfüllen.",
            "en": "Fill in the record after work from memory.",
            "ar": "تعبئة المحضر بعد نهاية الدوام من الذاكرة."
          },
          "erkl": {
            "de": "Falsch: Ein nachträgliches Protokoll dokumentiert die Erinnerung, nicht die Herstellung.",
            "en": "Wrong: a record written afterwards documents memory, not compounding.",
            "ar": "خطأ: المحضر الذي يُكتب لاحقاً يوثق ما تتذكره، لا ما حدث في التحضير."
          }
        },
        {
          "id": "f3",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Ist kein Apotheker da, gibt die PTA frei.",
            "en": "If no pharmacist is present, the PTA releases.",
            "ar": "إذا لم يكن هناك صيدلي، فالـPTA توافق على الصرف."
          },
          "erkl": {
            "de": "Falsch: Die Freigabe ist dem Apotheker vorbehalten.",
            "en": "Wrong: release is reserved for the pharmacist.",
            "ar": "خطأ: الموافقة على الصرف (Freigabe) للصيدلي فقط."
          }
        },
        {
          "id": "z1",
          "rolle": "fuell",
          "pos": null,
          "text": {
            "de": "Der Salbenmischer steht links neben der Waage.",
            "en": "The ointment mixer stands left of the balance.",
            "ar": "جهاز خلط المراهم على يسار الميزان."
          },
          "erkl": {
            "de": "Raumbeschreibung, kein Verfahren.",
            "en": "A room description, not a procedure.",
            "ar": "هذا وصف للمكان، لا طريقة عمل."
          }
        },
        {
          "id": "z2",
          "rolle": "fuell",
          "pos": null,
          "text": {
            "de": "Unsere Rezepturen sind unser Aushängeschild.",
            "en": "Our compounded medicines are our showcase.",
            "ar": "تحضيراتنا هي واجهة صيدليتنا."
          },
          "erkl": {
            "de": "Stolz ist gut, regelt aber nichts.",
            "en": "Pride is fine, but it regulates nothing.",
            "ar": "الفخر جميل، لكنه لا ينظم شيئاً."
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
              "de": "Die erfahrenste PTA der Rezeptur",
              "en": "The most experienced compounding PTA",
              "ar": "موظفة الـPTA الأكثر خبرة في مكان التحضير (Rezeptur)"
            },
            "erkl": {
              "de": "Sie schreibt am besten mit – freigeben kann sie die SOP nicht.",
              "en": "She is the best co-author – she cannot approve the SOP.",
              "ar": "هي أفضل من يساعد في كتابتها، لكنها لا تستطيع أن تعتمدها (Freigabe)."
            }
          },
          {
            "id": "c",
            "stufe": "falsch",
            "text": {
              "de": "Der Lieferant der Ausgangsstoffe",
              "en": "The supplier of starting materials",
              "ar": "المورّد الذي يبيعنا المواد الأولية (Ausgangsstoffe)"
            },
            "erkl": {
              "de": "Er liefert Stoffe, keine Verfahren.",
              "en": "He supplies substances, not procedures.",
              "ar": "المورد يبيع المواد، ولا يضع طريقة عملنا."
            }
          }
        ]
      },
      "wer": {
        "de": "Alle, die in der Rezeptur herstellen, prüfen oder freigeben – mit Unterschrift",
        "en": "Everyone who compounds, checks or releases – with signature",
        "ar": "كل من يحضّر أو يفحص أو يوافق على الصرف (Freigabe) في مكان التحضير (Rezeptur)، مع توقيعه"
      },
      "lernpunkt": {
        "de": "Eine Rezeptur beginnt nicht an der Waage, sondern am Schreibtisch.",
        "en": "Compounding does not start at the balance, but at the desk.",
        "ar": "التحضير (Rezeptur) لا يبدأ عند الميزان، بل على المكتب."
      },
      "vorfall": "v03_01"
    },
    {
      "id": "q03_02",
      "monat": 3,
      "typ": "ereignis",
      "profil": "rezeptur",
      "img": "assets/QMS/qms_ev_ch03_02.webp",
      "quelle": "§ 11 ApBetrO",
      "titel": {
        "de": "Ohne Zertifikat",
        "en": "Without a certificate",
        "ar": "دون شهادة تحليل (Prüfzertifikat)"
      },
      "text": {
        "de": "März. Ein Ausgangsstoff kommt ohne Prüfzertifikat an. Der alte Vorrat ist fast leer, morgen ist eine Rezeptur fällig. Die SOP sagt nichts über fehlende Zertifikate.",
        "en": "March. A starting material arrives without a certificate of analysis. The old stock is almost empty, a prescription is due tomorrow. The SOP says nothing about missing certificates.",
        "ar": "مارس. تصل مادة أولية (Ausgangsstoffe) دون شهادة التحليل (Prüfzertifikat). المخزون القديم منها قارب على الانتهاء، وغداً موعد تحضير (Rezeptur) وصفة. والتعليمات لا تقول شيئاً عن حالة غياب الشهادة."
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
                "de": "Stoff in Quarantäne bis zur Freigabe; SOP Ausgangsstoffe ergänzen: Prüfzertifikat nachfordern und prüfen, Identität in der Apotheke feststellen und dokumentieren – oder vollständig selbst prüfen. Erst danach freigeben.",
                "en": "Quarantine the substance until release; amend the starting-materials SOP: request and check the certificate, establish and document identity in the pharmacy – or test fully in-house. Only then release.",
                "ar": "تُعزل المادة إلى أن تتم الموافقة (Freigabe) عليها. وأضيف إلى تعليمات المواد الأولية (Ausgangsstoffe): نطلب شهادة الفحص (Prüfzertifikat) ونراجعها، ونتحقق من هوية المادة (Identität) في الصيدلية ونوثّق ذلك، أو نفحص المادة فحصاً كاملاً بأنفسنا. وبعدها فقط نوافق على استعمالها."
              },
              "erkl": {
                "de": "Der Zeitdruck ist echt – aber er ist genau der Moment, in dem eine klare Regel schützt.",
                "en": "The time pressure is real – but that is exactly when a clear rule protects.",
                "ar": "ضغط الوقت حقيقي، وفي هذه اللحظة بالذات تحمينا القاعدة الواضحة."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Beim Lieferanten anrufen und das Zertifikat nachfordern.",
                "en": "Call the supplier and request the certificate.",
                "ar": "أتصل بالمورد وأطلب الشهادة."
              },
              "erkl": {
                "de": "Richtig für diese Lieferung – die SOP bleibt beim nächsten Mal stumm.",
                "en": "Right for this delivery – the SOP stays silent next time.",
                "ar": "هذا صحيح لهذه الشحنة، لكن التعليمات لن تقول شيئاً في المرة القادمة أيضاً."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Verwenden – der Lieferant war bisher immer zuverlässig.",
                "en": "Use it – the supplier has always been reliable.",
                "ar": "أستعمل المادة، فالمورد كان موثوقاً دائماً."
              },
              "erkl": {
                "de": "Vertrauen ist keine Prüfung.",
                "en": "Trust is not a test.",
                "ar": "الثقة ليست فحصاً."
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
                "de": "Wer Ausgangsstoffe annimmt und prüft.",
                "en": "Whoever receives and tests starting materials.",
                "ar": "من يستلم المواد الأولية (Ausgangsstoffe) ويفحصها."
              },
              "erkl": {
                "de": "Die Lücke liegt beim Eingang des Stoffes, nicht bei der Herstellung.",
                "en": "The gap lies at the receipt of the substance, not at compounding.",
                "ar": "المشكلة عند استلام المادة، لا عند التحضير."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Alle in der Apotheke.",
                "en": "Everyone in the pharmacy.",
                "ar": "كل من يعمل في الصيدلية."
              },
              "erkl": {
                "de": "Die meisten nehmen nie einen Ausgangsstoff an.",
                "en": "Most of them never receive starting materials.",
                "ar": "أغلبهم لا يستلمون مواد أولية (Ausgangsstoffe) أبداً."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Der Lieferant.",
                "en": "The supplier.",
                "ar": "المورد."
              },
              "erkl": {
                "de": "Er arbeitet nicht nach unserer SOP.",
                "en": "He does not work by our SOP.",
                "ar": "المورد لا يعمل حسب تعليماتنا."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Unter Zeitdruck entscheidet die Regel, nicht die Hoffnung.",
        "en": "Under time pressure, the rule decides – not hope.",
        "ar": "تحت ضغط الوقت، القاعدة هي التي تقرر، لا الأمل."
      },
      "vorfall": null
    },
    {
      "id": "q03_03",
      "monat": 5,
      "typ": "ereignis",
      "profil": "rezeptur",
      "img": "assets/QMS/qms_ev_ch03_03.webp",
      "quelle": "§ 2a ApBetrO",
      "titel": {
        "de": "Ringversuch nicht bestanden",
        "en": "Proficiency test failed",
        "ar": "الرسوب في اختبار الجودة الخارجي (Ringversuch)"
      },
      "text": {
        "de": "Mai. Das Ergebnis des Ringversuchs kommt: Der Wirkstoffgehalt der eingesandten Salbe liegt außerhalb der Grenzen.",
        "en": "May. The proficiency-test result arrives: the active-ingredient content of the submitted ointment is outside the limits.",
        "ar": "مايو. وصلت نتيجة اختبار الجودة الخارجي (Ringversuch): كمية المادة الفعالة في المرهم الذي أرسلناه خارج الحدود المسموحة."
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
                "de": "Ursache analysieren (Einwaage, Verteilung, Geräte), Korrekturmaßnahme in die SOP, und die Wirksamkeit mit einer erneuten Teilnahme prüfen.",
                "en": "Analyse the cause (weighing, distribution, equipment), add the corrective action to the SOP, and check its effect by taking part again.",
                "ar": "أبحث عن السبب (الوزن، توزيع المادة، الأجهزة)، وأضيف الإجراء الذي يصحح الخطأ إلى التعليمات، ثم أشارك في الاختبار مرة أخرى لأتأكد أن التصحيح نجح."
              },
              "erkl": {
                "de": "Der Ringversuch ist genau dafür da: einen Fehler zu finden, bevor ihn ein Patient findet.",
                "en": "The proficiency test exists exactly for this: to find an error before a patient does.",
                "ar": "هذا هو هدف الاختبار (Ringversuch) بالضبط: أن نجد الخطأ قبل أن يكتشفه المريض."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Nächstes Jahr wieder teilnehmen.",
                "en": "Take part again next year.",
                "ar": "أشارك مرة أخرى في السنة القادمة."
              },
              "erkl": {
                "de": "Ohne Ursachenanalyse wird nächstes Jahr dieselbe Salbe eingeschickt.",
                "en": "Without root-cause analysis, the same ointment is submitted next year.",
                "ar": "إذا لم أبحث عن السبب، فسأرسل المرهم نفسه بالخطأ نفسه في السنة القادمة."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Das Ergebnis ablegen, ohne es zu dokumentieren.",
                "en": "File the result without documenting it.",
                "ar": "أحفظ النتيجة في الملف دون أن أوثقها."
              },
              "erkl": {
                "de": "Ein verstecktes Ergebnis ist ein verschenkter Hinweis.",
                "en": "A hidden result is a wasted warning.",
                "ar": "النتيجة التي نخفيها تحذير ضاع منا."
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
                "de": "Alle, die in der Rezeptur herstellen.",
                "en": "Everyone who compounds.",
                "ar": "كل من يحضّر في مكان التحضير (Rezeptur)."
              },
              "erkl": {
                "de": "Die Ursache liegt im Ablauf – und den teilen alle Herstellenden.",
                "en": "The cause lies in the process – and everyone who compounds shares that process.",
                "ar": "السبب في طريقة العمل، وطريقة العمل يتبعها كل من يحضّر."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Nur die PTA, die die Ringversuchs-Salbe hergestellt hat.",
                "en": "Only the PTA who made the test ointment.",
                "ar": "موظفة الـPTA التي حضّرت مرهم الاختبار (Ringversuch) فقط."
              },
              "erkl": {
                "de": "Sie hat nach der SOP gearbeitet. Das Problem ist die SOP.",
                "en": "She worked by the SOP. The problem is the SOP.",
                "ar": "هي عملت حسب التعليمات. المشكلة في التعليمات نفسها."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Niemand – der Ringversuch ist freiwillig.",
                "en": "Nobody – the test is voluntary.",
                "ar": "لا أحد، فالاختبار (Ringversuch) اختياري."
              },
              "erkl": {
                "de": "Die Teilnahme an externer Qualitätsüberprüfung gehört zum QMS.",
                "en": "Taking part in external quality checks is part of the QMS.",
                "ar": "المشاركة في فحص الجودة من جهة خارجية جزء من نظام إدارة الجودة (QMS)."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Ein nicht bestandener Ringversuch ist kein Urteil, sondern eine Messung.",
        "en": "A failed proficiency test is not a verdict, but a measurement.",
        "ar": "الرسوب في الاختبار (Ringversuch) ليس حكماً على أحد، بل قياس يكشف الخلل."
      },
      "vorfall": null
    },
    {
      "id": "q03_04",
      "monat": 9,
      "typ": "ereignis",
      "profil": "rezeptur",
      "img": "assets/QMS/qms_ev_ch03_04.webp",
      "quelle": "§ 8 ApBetrO · § 14 ApBetrO",
      "titel": {
        "de": "Zwanzig Tuben auf Vorrat",
        "en": "Twenty tubes in stock",
        "ar": "عشرون أنبوباً للمخزون"
      },
      "text": {
        "de": "September. Eine Salbe wird jede Woche mehrfach verordnet. Eine PTA stellt deshalb zwanzig Tuben auf Vorrat her – mit dem normalen Rezeptur-Protokoll und ohne Chargenbezeichnung.",
        "en": "September. An ointment is prescribed several times a week. So a PTA makes twenty tubes in advance – with the normal compounding record and without a batch number.",
        "ar": "سبتمبر. مرهم يُطلب بوصفة عدة مرات كل أسبوع. لذلك حضّرت موظفة PTA عشرين أنبوباً منه مسبقاً للمخزون، واستعملت محضر التحضير العادي، دون أن تكتب رقم تشغيلة (Charge)."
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
                "de": "Die zwanzig Tuben sperren, bis über Prüfung oder Verwurf entschieden ist. Das ist Defektur: eine eigene SOP mit Herstellungs- und Prüfanweisung, Prüfung jeder Charge, Chargenbezeichnung und Kennzeichnung.",
                "en": "Quarantine the twenty tubes until testing or disposal is decided. This is batch production: a separate SOP with manufacturing and testing instructions, testing of each batch, batch number and labelling.",
                "ar": "أعزل الأنابيب العشرين حتى يُقرَّر فحصها أو إتلافها. وهذا تحضير مسبق للمخزون (Defektur)، وله تعليمات خاصة به: تعليمات للتحضير وللفحص، وفحص كل تشغيلة، ورقم تشغيلة (Charge)، وملصق خاص."
              },
              "erkl": {
                "de": "Vorratsherstellung folgt anderen Regeln als die Einzelrezeptur.",
                "en": "Advance production follows different rules than individual compounding.",
                "ar": "التحضير المسبق للمخزون له قواعد غير قواعد تحضير وصفة لمريض واحد."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Die Tuben jetzt nachträglich mit einer Charge beschriften.",
                "en": "Label the tubes with a batch number retrospectively.",
                "ar": "أكتب الآن رقم تشغيلة (Charge) على الأنابيب."
              },
              "erkl": {
                "de": "Ein nachträglicher Aufkleber beweist nicht, dass die Tuben aus einem einzigen dokumentierten Ansatz stammen. Erst den Bestand sperren und die Herkunft aus den Aufzeichnungen belegen; das Etikett ersetzt weder Prüfung noch Freigabe der Charge.",
                "en": "A label added afterwards does not prove the tubes come from one documented batch. First block the stock and prove the origin from the records; the label replaces neither the batch test nor its release.",
                "ar": "الملصق اللاحق لا يثبت أن الأنابيب كلها من تحضيرة واحدة موثّقة. أولاً يُحجز المخزون وتُثبت أصوله من السجلات؛ والملصق لا يغني عن فحص التشغيلة ولا عن الإفراج عنها (Freigabe)."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Weiter so – das spart Zeit.",
                "en": "Carry on – it saves time.",
                "ar": "نستمر هكذا، فهذا يوفر الوقت."
              },
              "erkl": {
                "de": "Zeit sparen ist ein Grund für Defektur, kein Grund, ihre Regeln zu umgehen.",
                "en": "Saving time is a reason for batch production, not for bypassing its rules.",
                "ar": "توفير الوقت سبب جيد للتحضير المسبق (Defektur)، لكنه ليس سبباً لتجاوز قواعده."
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
                "de": "Alle, die herstellen, und wer prüft und freigibt.",
                "en": "Everyone who compounds, and whoever tests and releases.",
                "ar": "كل من يحضّر، ومن يفحص ويوافق على الصرف."
              },
              "erkl": {
                "de": "Defektur hat mehr Beteiligte als die Einzelrezeptur – die Prüfung kommt dazu.",
                "en": "Batch production involves more people than single compounding – testing is added.",
                "ar": "في التحضير المسبق (Defektur) يشارك أشخاص أكثر، لأن الفحص يُضاف إليه."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Nur diese PTA.",
                "en": "Only this PTA.",
                "ar": "موظفة الـPTA هذه فقط."
              },
              "erkl": {
                "de": "Morgen macht eine andere dasselbe.",
                "en": "Tomorrow someone else does the same.",
                "ar": "وغداً ستفعل زميلة أخرى الشيء نفسه."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Die PKA, weil sie die Tuben bestellt.",
                "en": "The PKA, because she orders the tubes.",
                "ar": "موظف PKA، لأنه يطلب الأنابيب الفارغة."
              },
              "erkl": {
                "de": "Bestellen ist nicht herstellen.",
                "en": "Ordering is not compounding.",
                "ar": "طلب الأنابيب ليس تحضيراً."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Wer auf Vorrat herstellt, braucht andere Regeln als für eine einzelne Verordnung.",
        "en": "Making stock in advance needs different rules than a single prescription.",
        "ar": "التحضير المسبق للمخزون يحتاج قواعد غير قواعد تحضير وصفة واحدة."
      },
      "vorfall": "v03_02"
    },
    {
      "id": "q03_05",
      "monat": 11,
      "typ": "ereignis",
      "profil": "rezeptur",
      "img": "assets/QMS/qms_ev_ch03_05.webp",
      "quelle": "§ 7 ApBetrO",
      "titel": {
        "de": "Eine neue Rezeptur",
        "en": "A new prescription",
        "ar": "وصفة جديدة"
      },
      "text": {
        "de": "November. Ein Hautarzt verordnet erstmals eine standardisierte NRF-Rezeptur, die die Apotheke noch nie hergestellt hat.",
        "en": "November. A dermatologist prescribes, for the first time, a standardised NRF formulation the pharmacy has never made.",
        "ar": "نوفمبر. طبيب جلدية يكتب لأول مرة وصفة تحضير (Rezeptur) معيارية من كتاب NRF، لم تحضّرها الصيدلية من قبل أبداً."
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
                "de": "Nichts. Die bestehende SOP greift: Plausibilitätsprüfung, Herstellungsanweisung auf Basis der NRF-Vorschrift, Herstellung, Freigabe.",
                "en": "Nothing. The existing SOP applies: plausibility check, manufacturing instruction based on the NRF monograph, compounding, release.",
                "ar": "لا شيء. التعليمات الحالية تكفي: فحص المعقولية (Plausibilitätsprüfung)، ثم كتابة تعليمات التحضير (Herstellungsanweisung) حسب وصفة NRF، ثم التحضير، ثم الموافقة على الصرف (Freigabe)."
              },
              "erkl": {
                "de": "Eine gute SOP beschreibt den Weg – nicht jede einzelne Salbe.",
                "en": "A good SOP describes the path – not every single ointment.",
                "ar": "التعليمات الجيدة تصف طريقة العمل، لا كل مرهم على حدة."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Für diese Rezeptur eine eigene SOP schreiben.",
                "en": "Write a separate SOP for this prescription.",
                "ar": "أكتب تعليمات عمل خاصة بهذه الوصفة."
              },
              "erkl": {
                "de": "Dafür gibt es die Herstellungsanweisung. Eine SOP pro Salbe macht das Handbuch unlesbar.",
                "en": "That is what the manufacturing instructions are for. One SOP per ointment makes the handbook unreadable.",
                "ar": "لهذا الغرض توجد تعليمات التحضير (Herstellungsanweisung). وإذا كتبنا تعليمات عمل لكل مرهم، فلن يستطيع أحد قراءة دليل الجودة (QM-Handbuch)."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Die Herstellung ablehnen, weil sie neu ist.",
                "en": "Refuse to compound because it is new.",
                "ar": "أرفض التحضير لأن الوصفة جديدة."
              },
              "erkl": {
                "de": "Neu ist kein Grund – genau dafür gibt es die Plausibilitätsprüfung.",
                "en": "New is not a reason – that is exactly what the plausibility check is for.",
                "ar": "كون الوصفة جديدة ليس سبباً للرفض، ولهذا بالذات يوجد فحص المعقولية (Plausibilitätsprüfung)."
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
                "de": "Der Apotheker (Plausibilitätsprüfung, Anweisung) und wer herstellt – keine Unterweisung des Teams.",
                "en": "The pharmacist (plausibility check, manufacturing instructions) and whoever compounds – no team training.",
                "ar": "الصيدلي (فحص المعقولية وكتابة تعليمات التحضير) ومن يحضّر، دون تدريب (Unterweisung) للفريق."
              },
              "erkl": {
                "de": "Das ist Alltag nach SOP, kein Anlass für Unterschriften.",
                "en": "This is routine per SOP, no occasion for signatures.",
                "ar": "هذا عمل يومي حسب التعليمات، ولا يحتاج إلى تواقيع."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Das ganze Rezepturteam, mit Unterschrift.",
                "en": "The whole compounding team, with signature.",
                "ar": "فريق التحضير (Rezeptur) كله، مع التوقيع."
              },
              "erkl": {
                "de": "Es hat sich am Verfahren nichts geändert.",
                "en": "Nothing in the procedure has changed.",
                "ar": "لم يتغير شيء في طريقة العمل."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Niemand – NRF-Rezepturen sind ja geprüft.",
                "en": "Nobody – NRF formulations are already tested.",
                "ar": "لا أحد، فوصفات NRF مفحوصة أصلاً."
              },
              "erkl": {
                "de": "Die Vorschrift ist geprüft, nicht die Verordnung für diesen Patienten.",
                "en": "The monograph is tested, not the prescription for this patient.",
                "ar": "الوصفة في الكتاب مفحوصة، لكن الوصفة المكتوبة لهذا المريض لم تُفحص."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Eine SOP beschreibt den Weg, nicht jedes Ziel.",
        "en": "An SOP describes the path, not every destination.",
        "ar": "تعليمات العمل تصف الطريق، لا كل مكان قد تصل إليه."
      },
      "vorfall": null
    }
  ],
  "vorfaelle": [
    {
      "id": "v03_01",
      "img": "assets/QMS/qms_vf_ch03_01.webp",
      "ausloeser": {
        "ereignis": "q03_01",
        "karten_fehlend": [
          "k1"
        ]
      },
      "titel": {
        "de": "Juni: die gebrochene Salbe",
        "en": "June: the ointment that separated",
        "ar": "يونيو: المرهم المنفصل"
      },
      "text": {
        "de": "Ohne Plausibilitätsprüfung wird eine Rezeptur mit zwei unverträglichen Bestandteilen hergestellt. Nach drei Tagen trennt sich die Salbe in der Kruke. Der Patient bringt sie zurück.",
        "en": "Without a plausibility check, a prescription with two incompatible components is compounded. After three days the ointment separates in the jar. The patient brings it back.",
        "ar": "دون فحص المعقولية (Plausibilitätsprüfung) حُضّرت وصفة فيها مكونان لا يتوافقان معاً. بعد ثلاثة أيام انفصل المرهم داخل العلبة، فأعاده المريض."
      },
      "text_ok": {
        "de": "Die Plausibilitätsprüfung erkennt die Unverträglichkeit. Nach Rücksprache mit dem Arzt wird ein Bestandteil ersetzt; die Salbe bleibt stabil.",
        "en": "The plausibility check detects the incompatibility. After consulting the doctor, one component is replaced; the ointment stays stable.",
        "ar": "فحص المعقولية (Plausibilitätsprüfung) يكشف أن المكونين لا يتوافقان. وبعد الاتصال بالطبيب (Rücksprache) يُستبدل أحدهما، فيبقى المرهم ثابتاً."
      }
    },
    {
      "id": "v03_02",
      "img": "assets/QMS/qms_vf_ch03_02.webp",
      "ausloeser": {
        "ereignis": "q03_04",
        "frage": "massnahme",
        "nicht": "richtig"
      },
      "titel": {
        "de": "Dezember: welche Tube?",
        "en": "December: which tube?",
        "ar": "ديسمبر: أي أنبوب؟"
      },
      "text": {
        "de": "Ein Patient meldet Hautreizungen nach einer der Vorrats-Tuben. Ohne Chargenbezeichnung lässt sich nicht feststellen, welche anderen Tuben aus derselben Herstellung stammen. Alle zwanzig müssen zurückgerufen werden.",
        "en": "A patient reports skin irritation from one of the stock tubes. Without a batch number nobody can tell which other tubes came from the same production. All twenty must be recalled.",
        "ar": "مريض يشتكي من تهيج في الجلد بعد استعمال أحد أنابيب المخزون. ولأنه لا يوجد رقم تشغيلة (Charge)، لا نعرف أي الأنابيب الأخرى حُضّرت معه. فيجب أن نسحب الأنابيب العشرين كلها."
      },
      "text_ok": {
        "de": "Ein Patient meldet Hautreizungen. Über die Chargenbezeichnung lässt sich die Herstellung zurückverfolgen; die Prüfung zeigt: Die Charge ist in Ordnung, die Ursache liegt anderswo.",
        "en": "A patient reports skin irritation. The batch number traces the production; testing shows the batch is fine, the cause lies elsewhere.",
        "ar": "مريض يشتكي من تهيج في الجلد. برقم التشغيلة (Charge) نعرف متى وكيف حُضّر الأنبوب، والفحص يبين أن التشغيلة سليمة، وأن السبب في مكان آخر."
      }
    }
  ]
};
