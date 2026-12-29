/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["qms_ch08"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
window.PCQmsChapters=window.PCQmsChapters||{};
window.PCQmsChapters.ch08={
  "id": "ch08",
  "titel": {
    "de": "Hygiene & Arbeitsschutz",
    "en": "Hygiene & occupational safety",
    "ar": "النظافة وسلامة العاملين (Arbeitsschutz)"
  },
  "card": "assets/QMS/qms_card_ch08.webp",
  "einleitung": {
    "de": "Ein Jahr Hygiene und Arbeitsschutz. Nicht jede Änderung braucht eine neue SOP – manchmal braucht sie nur die richtige Person.",
    "en": "A year of hygiene and occupational safety. Not every change needs a new SOP – sometimes it only needs the right person.",
    "ar": "سنة من النظافة وسلامة العاملين (Arbeitsschutz). ليس كل تغيير يحتاج إلى تعليمات جديدة، فأحياناً يكفي أن يعرف الشخص المناسب ما يجب عليه."
  },
  "ereignisse": [
    {
      "id": "q08_01",
      "monat": 2,
      "typ": "baukasten",
      "profil": "immer",
      "img": "assets/QMS/qms_bk_hygieneplan.webp",
      "quelle": "§ 4a ApBetrO · BAK-Leitlinie Hygienemanagement",
      "titel": {
        "de": "Den Hygieneplan neu bauen",
        "en": "Rebuilding the hygiene plan",
        "ar": "كتابة خطة النظافة (Hygieneplan) من جديد"
      },
      "text": {
        "de": "Februar. Im letzten Protokoll der Aufsicht steht: „Hygieneplan ohne Angabe von Mittel und Einwirkzeit.“ Du baust den Plan für die Rezeptur neu. Wähle, was hineingehört.",
        "en": "February. The last inspection report says: \"Hygiene plan without disinfectant and contact time.\" You rebuild the plan for the compounding room. Pick what belongs in it.",
        "ar": "فبراير. في آخر تقرير لجهة الرقابة (Aufsichtsbehörde) كُتب: «خطة النظافة (Hygieneplan) لا تذكر مادة التطهير ولا مدة تأثيرها». سأكتب خطة النظافة لمكان التحضير (Rezeptur) من جديد. اختر ما يجب أن يكون فيها."
      },
      "karten": [
        {
          "id": "k1",
          "rolle": "pflicht",
          "pos": 1,
          "text": {
            "de": "Was: Bereich oder Gegenstand (Arbeitsfläche, Waage, Fantaschale …).",
            "en": "What: area or object (worktop, balance, ointment bowl …).",
            "ar": "ماذا: المكان أو الأداة (سطح العمل، الميزان، وعاء الخلط …)."
          },
          "erkl": {
            "de": "Ohne Gegenstand weiß niemand, wofür die Zeile gilt.",
            "en": "Without an object nobody knows what the line applies to.",
            "ar": "إذا لم تُذكر الأداة، فلن يعرف أحد على ماذا ينطبق هذا السطر."
          }
        },
        {
          "id": "k2",
          "rolle": "pflicht",
          "pos": 2,
          "text": {
            "de": "Wann: Häufigkeit (vor und nach jeder Herstellung, täglich, wöchentlich).",
            "en": "When: frequency (before and after each preparation, daily, weekly).",
            "ar": "متى: كم مرة (قبل كل تحضير وبعده، كل يوم، كل أسبوع)."
          },
          "erkl": {
            "de": "„Regelmäßig“ ist keine Häufigkeit.",
            "en": "\"Regularly\" is not a frequency.",
            "ar": "كلمة «بانتظام» لا تحدد كم مرة."
          }
        },
        {
          "id": "k3",
          "rolle": "pflicht",
          "pos": 3,
          "text": {
            "de": "Womit: Mittel, Konzentration, Einwirkzeit.",
            "en": "With what: product, concentration, contact time.",
            "ar": "بماذا: اسم المادة، وتركيزها، ومدة تأثيرها."
          },
          "erkl": {
            "de": "Genau der Mangel aus dem Protokoll. Ohne Einwirkzeit wirkt das Mittel nicht sicher.",
            "en": "Exactly the defect from the report. Without the right contact time, the product does not work reliably.",
            "ar": "هذا بالضبط ما كان ناقصاً في تقرير الرقابة. فإذا لم تُترك المادة مدة كافية، لا نضمن أنها قتلت الجراثيم."
          }
        },
        {
          "id": "k4",
          "rolle": "pflicht",
          "pos": 4,
          "text": {
            "de": "Wie: Wischdesinfektion nach Herstellerangabe, Fläche vollständig benetzen, Einwirkzeit abwarten, von rein nach unrein; Sprühen nur nach Gefährdungsbeurteilung.",
            "en": "How: wipe disinfection per the manufacturer, wet the surface completely, wait for the contact time, clean to dirty; spraying only after a risk assessment.",
            "ar": "كيف: التطهير بالمسح بحسب تعليمات المنتج، مع ترطيب السطح كله، وانتظار مدة التأثير، والبدء من النظيف إلى الأقل نظافة؛ والرش فقط بعد تقييم المخاطر (Gefährdungsbeurteilung)."
          },
          "erkl": {
            "de": "Das Wie entscheidet, ob das Womit wirkt. Wischen ist die Regel; Sprühen setzt Aerosole frei und bleibt der begründete Ausnahmefall.",
            "en": "The how decides whether the what works. Wiping is the rule; spraying releases aerosols and stays the justified exception.",
            "ar": "طريقة الاستعمال هي التي تحدد هل تعمل المادة أم لا. والمسح هو القاعدة؛ أما الرش فيطلق رذاذاً في الهواء ويبقى استثناءً له ما يبرره."
          }
        },
        {
          "id": "k5",
          "rolle": "pflicht",
          "pos": 5,
          "text": {
            "de": "Wer: zuständige Funktion (z. B. „PTA in der Rezeptur“).",
            "en": "Who: responsible role (e.g. \"PTA in compounding\").",
            "ar": "من: الوظيفة المسؤولة (مثلاً «موظف PTA في مكان التحضير»)."
          },
          "erkl": {
            "de": "Eine Funktion bleibt, auch wenn Personen wechseln.",
            "en": "A role stays when people change.",
            "ar": "الوظيفة تبقى، حتى لو تغير الأشخاص."
          }
        },
        {
          "id": "k6",
          "rolle": "pflicht",
          "pos": 6,
          "text": {
            "de": "Nachweis: Durchführung mit Datum und Kürzel dokumentieren.",
            "en": "Record: document each cleaning with date and initials.",
            "ar": "الإثبات: من نظّف يكتب التاريخ والأحرف الأولى من اسمه."
          },
          "erkl": {
            "de": "Ohne Nachweis ist der Plan eine Absicht.",
            "en": "Without a record the plan is an intention.",
            "ar": "دون إثبات تبقى الخطة مجرد نية."
          }
        },
        {
          "id": "f1",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Das Händedesinfektionsmittel auch für die Flächen verwenden.",
            "en": "Use the hand disinfectant for surfaces too.",
            "ar": "أستعمل مطهر اليدين للأسطح أيضاً."
          },
          "erkl": {
            "de": "Falsch: Hände- und Flächendesinfektion sind verschiedene Produkte für verschiedene Zwecke.",
            "en": "Wrong: hand and surface disinfection are different products for different purposes.",
            "ar": "خطأ: مطهر اليدين ومطهر الأسطح منتجان مختلفان لاستعمالين مختلفين."
          }
        },
        {
          "id": "f2",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Nach dem Aufsprühen sofort trocken wischen.",
            "en": "Wipe dry immediately after spraying.",
            "ar": "بعد رش المادة أمسح السطح حتى يجف فوراً."
          },
          "erkl": {
            "de": "Falsch: Sofortiges Abwischen bricht die Einwirkzeit ab.",
            "en": "Wrong: wiping immediately cuts off the contact time.",
            "ar": "خطأ: المسح الفوري يوقف عمل المادة قبل أن تنتهي مدة تأثيرها."
          }
        },
        {
          "id": "f3",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Zuständig: „Herr K.“",
            "en": "Responsible: \"Mr K.\"",
            "ar": "المسؤول: «السيد K.»"
          },
          "erkl": {
            "de": "Name statt Funktion: Wenn Herr K. geht, ist der Plan veraltet.",
            "en": "A name instead of a role: when Mr K. leaves, the plan is outdated.",
            "ar": "اسم شخص بدل الوظيفة: إذا ترك السيد K. العمل، تصبح الخطة قديمة."
          }
        },
        {
          "id": "z1",
          "rolle": "fuell",
          "pos": null,
          "text": {
            "de": "Sauberkeit ist uns wichtig.",
            "en": "Cleanliness matters to us.",
            "ar": "النظافة مهمة عندنا."
          },
          "erkl": {
            "de": "Haltung, kein Verfahren.",
            "en": "An attitude, not a procedure.",
            "ar": "هذا موقف، وليس طريقة عمل."
          }
        },
        {
          "id": "z2",
          "rolle": "fuell",
          "pos": null,
          "text": {
            "de": "Das Mittel gibt es beim Großhandel günstig im Fünf-Liter-Kanister.",
            "en": "The product is cheap from the wholesaler in a five-litre canister.",
            "ar": "المادة رخيصة عند المستودع (Großhandel) في عبوة سعتها خمسة لترات."
          },
          "erkl": {
            "de": "Einkauf, nicht Hygiene. Gehört nicht in den Plan.",
            "en": "Purchasing, not hygiene. Not part of the plan.",
            "ar": "هذه معلومة عن الشراء، لا عن النظافة، ولا مكان لها في الخطة."
          }
        }
      ],
      "reihenfolge_kritisch": [],
      "freigabe": {
        "frage": {
          "de": "Wer gibt den Plan frei?",
          "en": "Who approves the plan?",
          "ar": "من يعتمد الخطة؟"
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
              "de": "Die Reinigungskraft",
              "en": "The cleaner",
              "ar": "عاملة التنظيف"
            },
            "erkl": {
              "de": "Sie führt einen Teil aus – freigeben kann sie nicht.",
              "en": "She carries out part of it – she cannot approve it.",
              "ar": "هي تنفذ جزءاً من الخطة، لكنها لا تعتمدها (Freigabe)."
            }
          },
          {
            "id": "c",
            "stufe": "falsch",
            "text": {
              "de": "Der Hersteller des Desinfektionsmittels",
              "en": "The disinfectant manufacturer",
              "ar": "الشركة التي تصنع مادة التطهير"
            },
            "erkl": {
              "de": "Er liefert Einwirkzeiten, nicht den Plan der Apotheke.",
              "en": "He supplies contact times, not the pharmacy's plan.",
              "ar": "الشركة تحدد مدة تأثير المادة، لكنها لا تكتب خطة الصيدلية."
            }
          }
        ]
      },
      "wer": {
        "de": "Alle, die in der Rezeptur reinigen oder desinfizieren – auch die Reinigungskraft – mit Unterschrift",
        "en": "Everyone who cleans or disinfects in the compounding room – including the cleaner – with signature",
        "ar": "كل من ينظف أو يطهر في مكان التحضير (Rezeptur)، ومنهم عاملة التنظيف، مع توقيعهم"
      },
      "lernpunkt": {
        "de": "Ein Hygieneplan beantwortet fünf Fragen: was, wann, womit, wie, wer – und belegt sie.",
        "en": "A hygiene plan answers five questions: what, when, with what, how, who – and records them.",
        "ar": "خطة النظافة (Hygieneplan) تجيب عن خمسة أسئلة: ماذا، ومتى، وبماذا، وكيف، ومن، وتثبت أن ذلك نُفّذ."
      },
      "vorfall": "v08_02"
    },
    {
      "id": "q08_02",
      "monat": 4,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/Revision/rev_ch09_09_teil.webp",
      "quelle": "§§ 3, 5, 12 ArbSchG",
      "titel": {
        "de": "Neuer Grundriss, alte Beurteilung",
        "en": "New floor plan, old assessment",
        "ar": "مكان جديد وتقييم قديم"
      },
      "text": {
        "de": "April. Die Apotheke wurde umgebaut: neuer Beratungsraum, der Kommissionierer steht jetzt woanders. Die Gefährdungsbeurteilung im Ordner zeigt noch den alten Grundriss.",
        "en": "April. The pharmacy has been refurbished: a new consultation room, the dispensing robot stands elsewhere. The risk assessment in the binder still shows the old floor plan.",
        "ar": "أبريل. أُعيد ترتيب الصيدلية: غرفة استشارة جديدة، وجهاز التخزين الآلي (Kommissionierer) نُقل إلى مكان آخر. لكن تقييم مخاطر العمل (Gefährdungsbeurteilung) في الملف ما زال يعرض المخطط القديم."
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
                "de": "Die Gefährdungsbeurteilung für die geänderten Bereiche neu erstellen und neue Schutzmaßnahmen festlegen.",
                "en": "Redo the risk assessment for the changed areas and set new protective measures.",
                "ar": "أعيد تقييم المخاطر للأماكن التي تغيرت، وأحدد إجراءات حماية جديدة."
              },
              "erkl": {
                "de": "Ein Umbau ist der typische Anlass: Die Beurteilung muss zu den tatsächlichen Arbeitsplätzen passen.",
                "en": "A refurbishment is the classic trigger: the assessment must match the actual workplaces.",
                "ar": "إعادة الترتيب سبب واضح لإعادة التقييم: يجب أن يطابق التقييم أماكن العمل كما هي الآن."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Den neuen Grundriss in den Ordner heften.",
                "en": "File the new floor plan in the binder.",
                "ar": "أضع المخطط الجديد في الملف."
              },
              "erkl": {
                "de": "Der Plan ist aktuell, die Beurteilung nicht. Neue Gefahren – etwa am Kommissionierer – sind nirgends bewertet.",
                "en": "The plan is current, the assessment is not. New hazards – e.g. at the robot – are assessed nowhere.",
                "ar": "المخطط صار حديثاً، لكن التقييم لم يتغير. والمخاطر الجديدة، مثلاً عند جهاز التخزين الآلي (Kommissionierer)، لم يقيّمها أحد."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Bis zur nächsten Begehung der Berufsgenossenschaft warten.",
                "en": "Wait until the next visit from the statutory accident insurer (BG).",
                "ar": "أنتظر حتى تزورنا جمعية التأمين المهني (BG) في المرة القادمة."
              },
              "erkl": {
                "de": "Die Beurteilung ist Pflicht des Arbeitgebers, nicht der BG.",
                "en": "The assessment is the employer's duty, not the insurer's.",
                "ar": "تقييم المخاطر واجب على صاحب العمل، لا على جمعية التأمين المهني."
              }
            }
          ]
        },
        {
          "key": "wer",
          "frage": {
            "de": "Wer muss unterwiesen werden?",
            "en": "Who must be trained?",
            "ar": "من يجب أن يتدرب؟"
          },
          "optionen": [
            {
              "id": "a",
              "stufe": "richtig",
              "text": {
                "de": "Alle Beschäftigten – zu den geänderten Arbeitsplätzen, dokumentiert.",
                "en": "All employees – on the changed workplaces, documented.",
                "ar": "كل العاملين، على أماكن العمل التي تغيرت، مع التوثيق."
              },
              "erkl": {
                "de": "Der Umbau betrifft Wege und Arbeitsplätze aller.",
                "en": "The refurbishment affects everyone's routes and workplaces.",
                "ar": "التغيير يمس الممرات وأماكن العمل لكل الموظفين."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Nur wer im neuen Beratungsraum arbeitet.",
                "en": "Only those working in the new consultation room.",
                "ar": "من يعمل في غرفة الاستشارة الجديدة فقط."
              },
              "erkl": {
                "de": "Der Kommissionierer und die neuen Wege betreffen alle.",
                "en": "The robot and the new routes affect everyone.",
                "ar": "جهاز التخزين الآلي (Kommissionierer) والممرات الجديدة تخص الجميع."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Niemand – die BG prüft das bei ihrem Besuch.",
                "en": "Nobody – the insurer checks it when visiting.",
                "ar": "لا أحد، فجمعية التأمين المهني ستفحص ذلك عند زيارتها."
              },
              "erkl": {
                "de": "Unterweisung ist Arbeitgeberpflicht.",
                "en": "Training staff is the employer's duty.",
                "ar": "تدريب الموظفين (Unterweisung) واجب على صاحب العمل."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Ändert sich der Ort, ändert sich die Beurteilung.",
        "en": "When the place changes, the assessment changes.",
        "ar": "إذا تغير المكان، يجب أن يتغير التقييم."
      },
      "vorfall": null
    },
    {
      "id": "q08_03",
      "monat": 6,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/Revision/rev_ch09_14_teil.webp",
      "quelle": "§ 4a ApBetrO · § 12 ArbSchG",
      "titel": {
        "de": "Die neue Reinigungskraft",
        "en": "The new cleaner",
        "ar": "عاملة التنظيف الجديدة"
      },
      "text": {
        "de": "Juni. Eine neue Reinigungskraft fängt an. Ihre Vorgängerin war zum Hygieneplan unterwiesen; für sie gibt es noch nichts. Der Plan selbst ist aktuell.",
        "en": "June. A new cleaner starts. Her predecessor had been trained in the hygiene plan; there is nothing yet for her. The plan itself is current.",
        "ar": "يونيو. تبدأ عاملة تنظيف جديدة عملها. التي قبلها تدربت على خطة النظافة (Hygieneplan)، أما الجديدة فلم تتدرب بعد. والخطة نفسها حديثة."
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
                "de": "Nichts am Plan. Sie wird vor dem ersten Einsatz nach dem bestehenden Plan unterwiesen und unterschreibt.",
                "en": "Nothing in the plan. She is trained in the existing plan before her first shift and signs.",
                "ar": "لا شيء في الخطة. تتدرب العاملة الجديدة على الخطة الحالية قبل أول يوم عمل لها، وتوقّع."
              },
              "erkl": {
                "de": "Der Plan stimmt – es fehlt nur die Person, die ihn kennt.",
                "en": "The plan is right – only the person who knows it is missing.",
                "ar": "الخطة صحيحة، والناقص فقط شخص يعرفها."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Eine Kollegin zeigt ihr am ersten Tag kurz alles.",
                "en": "A colleague shows her everything briefly on the first day.",
                "ar": "زميلة تشرح لها كل شيء بسرعة في اليوم الأول."
              },
              "erkl": {
                "de": "Einarbeitung ja, aber ohne Plan als Grundlage und ohne Nachweis.",
                "en": "Induction yes, but without the plan as basis and without a record.",
                "ar": "شرح العمل لها جيد، لكن دون أن يكون على أساس الخطة، ودون إثبات."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Den Hygieneplan neu schreiben.",
                "en": "Rewrite the hygiene plan.",
                "ar": "أكتب خطة النظافة (Hygieneplan) من جديد."
              },
              "erkl": {
                "de": "Der Plan ist aktuell. Ein neuer Mensch ist kein Grund für eine neue Version.",
                "en": "The plan is current. A new person is no reason for a new version.",
                "ar": "الخطة حديثة. ومجيء شخص جديد ليس سبباً لكتابة نسخة جديدة."
              }
            }
          ]
        },
        {
          "key": "wer",
          "frage": {
            "de": "Wer muss unterwiesen werden?",
            "en": "Who must be trained?",
            "ar": "من يجب أن يتدرب؟"
          },
          "optionen": [
            {
              "id": "a",
              "stufe": "richtig",
              "text": {
                "de": "Nur die neue Reinigungskraft – durch die zuständige Person.",
                "en": "Only the new cleaner – by the responsible person.",
                "ar": "عاملة التنظيف الجديدة فقط، ويدربها الشخص المسؤول."
              },
              "erkl": {
                "de": "Die anderen sind unterwiesen. Eine Wiederholung für alle wäre Aufwand ohne Nutzen.",
                "en": "The others have already been trained. Repeating it for everyone would be effort without benefit.",
                "ar": "الآخرون تدربوا من قبل، وإعادة التدريب (Unterweisung) للجميع جهد دون فائدة."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Das ganze Team noch einmal.",
                "en": "The whole team again.",
                "ar": "الفريق كله مرة أخرى."
              },
              "erkl": {
                "de": "Nichts hat sich für die anderen geändert.",
                "en": "Nothing has changed for the others.",
                "ar": "لم يتغير شيء بالنسبة للآخرين."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Niemand – sie hat Erfahrung aus einer anderen Firma.",
                "en": "Nobody – she has experience from another company.",
                "ar": "لا أحد، فعندها خبرة من شركة أخرى."
              },
              "erkl": {
                "de": "Erfahrung ersetzt nicht den Plan dieser Apotheke.",
                "en": "Experience does not replace this pharmacy's plan.",
                "ar": "الخبرة لا تغني عن معرفة خطة هذه الصيدلية بالذات."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Ein neuer Mensch braucht eine Unterweisung, keine neue SOP.",
        "en": "A new person needs training, not a new SOP.",
        "ar": "الموظف الجديد يحتاج إلى تدريب (Unterweisung)، لا إلى تعليمات جديدة."
      },
      "vorfall": null
    },
    {
      "id": "q08_04",
      "monat": 9,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/QMS/qms_ev_ch08_04.webp",
      "quelle": "§ 4a ApBetrO",
      "titel": {
        "de": "Ein anderes Mittel",
        "en": "A different product",
        "ar": "مادة تطهير أخرى"
      },
      "text": {
        "de": "September. Lieferengpass: Statt des gewohnten Flächendesinfektionsmittels liefert der Großhandel ein anderes Produkt. Auf dem Etikett steht eine andere Einwirkzeit.",
        "en": "September. Supply shortage: instead of the usual surface disinfectant the wholesaler delivers a different product. Its label states a different contact time.",
        "ar": "سبتمبر. انقطاع في التوريد: بدل مطهر الأسطح المعتاد يرسل المستودع (Großhandel) منتجاً آخر. وعلى ملصقه مدة تأثير مختلفة."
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
                "de": "Hygieneplan ändern: neues Mittel, Konzentration, Einwirkzeit – neue Version freigeben.",
                "en": "Change the hygiene plan: new product, concentration, contact time – approve a new version.",
                "ar": "أعدل خطة النظافة (Hygieneplan): اسم المادة الجديدة، وتركيزها، ومدة تأثيرها، ثم أعتمد (Freigabe) نسخة جديدة من الخطة."
              },
              "erkl": {
                "de": "Der Plan nennt das Mittel – also muss er sich mit dem Mittel ändern.",
                "en": "The plan names the product – so it must change with the product.",
                "ar": "الخطة تذكر اسم المادة، فإذا تغيرت المادة يجب أن تتغير الخطة."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Einen Zettel mit der neuen Einwirkzeit an die Flasche kleben.",
                "en": "Stick a note with the new contact time on the bottle.",
                "ar": "ألصق على الزجاجة ورقة عليها مدة التأثير الجديدة."
              },
              "erkl": {
                "de": "Hilft heute an dieser Flasche. Der gültige Plan sagt weiter etwas anderes.",
                "en": "It helps today, at this bottle. The valid plan still says something else.",
                "ar": "هذا يساعد اليوم عند هذه الزجاجة، لكن الخطة المعتمدة ما زالت تقول شيئاً آخر."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Das neue Mittel genauso verwenden wie das alte.",
                "en": "Use the new product exactly like the old one.",
                "ar": "أستعمل المادة الجديدة كما كنت أستعمل القديمة."
              },
              "erkl": {
                "de": "Andere Einwirkzeit bedeutet: Die alte Gewohnheit kann zu kurz sein.",
                "en": "A different contact time means the old habit may be too short.",
                "ar": "مدة التأثير مختلفة، فقد تكون العادة القديمة أقصر من اللازم."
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
                "de": "Alle, die Flächen desinfizieren – auch die Reinigungskraft.",
                "en": "Everyone who disinfects surfaces – including the cleaner.",
                "ar": "كل من يطهر الأسطح، ومنهم عاملة التنظيف."
              },
              "erkl": {
                "de": "Wer das Mittel benutzt, muss die neue Zeit kennen.",
                "en": "Whoever uses the product must know the new time.",
                "ar": "من يستعمل المادة يجب أن يعرف مدة تأثيرها الجديدة."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Nur das Rezepturteam.",
                "en": "Only the compounding team.",
                "ar": "فريق التحضير (Rezeptur) فقط."
              },
              "erkl": {
                "de": "Die Reinigungskraft benutzt dasselbe Mittel.",
                "en": "The cleaner uses the same product.",
                "ar": "عاملة التنظيف تستعمل المادة نفسها."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Niemand – die Zeit steht ja auf dem Etikett.",
                "en": "Nobody – the time is on the label.",
                "ar": "لا أحد، فالمدة مكتوبة على الملصق."
              },
              "erkl": {
                "de": "Was auf dem Etikett steht, liest nicht jeder vor jedem Wischen.",
                "en": "Not everyone reads the label before every wipe.",
                "ar": "لا أحد يقرأ الملصق في كل مرة قبل أن يمسح."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Ändert sich das Mittel, ändert sich der Plan.",
        "en": "When the product changes, the plan changes.",
        "ar": "إذا تغيرت المادة، يجب أن تتغير الخطة."
      },
      "vorfall": "v08_01"
    },
    {
      "id": "q08_05",
      "monat": 11,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/Revision/rev_ch09_01_nicht.webp",
      "quelle": "DGUV Vorschrift 3 · BetrSichV",
      "titel": {
        "de": "Der Wasserkocher",
        "en": "The kettle",
        "ar": "الغلاية"
      },
      "text": {
        "de": "November. Im Pausenraum steht ein privater Wasserkocher an einer Steckdosenleiste mit rissigem Kabel. Keine Prüfplakette.",
        "en": "November. In the staff room a private kettle is plugged into a power strip with a cracked cable. No inspection sticker.",
        "ar": "نوفمبر. في غرفة الاستراحة غلاية ماء أحضرها أحد الموظفين من بيته، موصولة بمشترك كهربائي سلكه مشقوق. ولا يوجد عليه ملصق فحص."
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
                "de": "Sofort außer Betrieb nehmen; im Handbuch festlegen: Elektrogeräte – auch private – nur nach Prüfung und mit Eintrag in die Prüfliste.",
                "en": "Take it out of service at once; set in the handbook: electrical devices – private ones too – only after testing and with an entry in the testing log.",
                "ar": "أوقف استعماله فوراً، وأكتب في دليل الجودة (QM-Handbuch): الأجهزة الكهربائية، حتى التي يحضرها الموظفون من بيوتهم، لا تُستعمل إلا بعد فحصها وتسجيلها في قائمة الفحص."
              },
              "erkl": {
                "de": "Der Mangel war nicht das Kabel, sondern dass ungeprüfte Geräte ins Haus kommen konnten.",
                "en": "The defect was not the cable but that untested devices could come in.",
                "ar": "المشكلة ليست السلك المشقوق، بل أن أجهزة غير مفحوصة استطاعت أن تدخل الصيدلية."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Die Steckdosenleiste wegwerfen und eine neue kaufen.",
                "en": "Throw away the power strip and buy a new one.",
                "ar": "أرمي المشترك وأشتري واحداً جديداً."
              },
              "erkl": {
                "de": "Die Gefahr ist weg – bis zum nächsten privaten Gerät.",
                "en": "The hazard is gone – until the next private device.",
                "ar": "الخطر انتهى، إلى أن يُحضر أحد جهازاً آخر من بيته."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Das Kabel mit Isolierband flicken.",
                "en": "Patch the cable with insulating tape.",
                "ar": "ألف السلك بشريط عازل."
              },
              "erkl": {
                "de": "Ein beschädigtes Kabel wird ausgetauscht, nicht geflickt.",
                "en": "A damaged cable is replaced, not patched.",
                "ar": "السلك التالف يُستبدل، ولا يُصلح بالشريط."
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
                "de": "Die für die Geräteprüfung zuständige Person – und das Team bekommt eine kurze Information.",
                "en": "The person responsible for device testing – plus a short notice to the team.",
                "ar": "الشخص المسؤول عن فحص الأجهزة، ونبلغ الفريق بإبلاغ قصير."
              },
              "erkl": {
                "de": "Die Regel trägt eine Person; alle anderen müssen sie nur kennen.",
                "en": "One person owns the rule; everyone else only needs to know it.",
                "ar": "القاعدة مسؤولية شخص واحد، والبقية يكفي أن يعرفوها."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Unterweisung aller mit Unterschrift.",
                "en": "Signed training for everyone.",
                "ar": "تدريب الجميع (Unterweisung) مع توقيعهم."
              },
              "erkl": {
                "de": "Zu viel für eine einfache Regel – die Unterschrift verliert an Wert.",
                "en": "Too much for a simple rule – the signature loses value.",
                "ar": "هذا كثير على قاعدة بسيطة، والتوقيع يفقد قيمته."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Niemand – das Gerät ist ja schon weg.",
                "en": "Nobody – the device is already gone.",
                "ar": "لا أحد، فالجهاز أُزيل."
              },
              "erkl": {
                "de": "Das nächste private Gerät kommt bestimmt.",
                "en": "There will certainly be another private device.",
                "ar": "سيُحضر أحد جهازاً آخر من بيته بالتأكيد."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Der Mangel ist selten das Ding. Meist ist es der Weg, auf dem es hereinkam.",
        "en": "The defect is rarely the object. Usually it is the route by which it came in.",
        "ar": "المشكلة نادراً ما تكون في الشيء نفسه، وغالباً ما تكون في الطريق الذي دخل منه."
      },
      "vorfall": null
    }
  ],
  "vorfaelle": [
    {
      "id": "v08_01",
      "img": "assets/QMS/qms_vf_ch08_01.webp",
      "ausloeser": {
        "ereignis": "q08_04",
        "frage": "massnahme",
        "nicht": "richtig"
      },
      "text_ok": {
        "de": "Bei der internen Kontrolle bleibt die Abklatschplatte von der Rezepturfläche sauber. Der Plan nannte das neue Mittel und seine Einwirkzeit – alle haben gewartet.",
        "en": "At the internal check the contact plate from the compounding worktop stays clean. The plan named the new product and its contact time – everyone waited.",
        "ar": "في الفحص الداخلي، تبقى صفيحة الفحص التي لُمس بها سطح التحضير (Rezeptur) نظيفة. الخطة ذكرت المادة الجديدة ومدة تأثيرها، والجميع انتظروا المدة كاملة."
      },
      "titel": {
        "de": "Dezember: Keime auf der Rezepturfläche",
        "en": "December: germs on the compounding worktop",
        "ar": "ديسمبر: جراثيم على سطح التحضير (Rezeptur)"
      },
      "text": {
        "de": "Bei der internen Kontrolle wachsen auf der Abklatschplatte von der Rezepturfläche deutlich Kolonien. Das neue Mittel wurde nach alter Gewohnheit nach einer Minute abgewischt – es braucht fünf.",
        "en": "At the internal check, the contact plate from the compounding worktop shows clear colony growth. The new product was wiped off after one minute out of habit – it needs five.",
        "ar": "في الفحص الداخلي، تنمو على صفيحة الفحص التي لُمس بها سطح التحضير (Rezeptur) مستعمرات جراثيم واضحة. فقد مسح الجميع المادة الجديدة بعد دقيقة واحدة كما تعودوا، وهي تحتاج إلى خمس دقائق."
      }
    },
    {
      "id": "v08_02",
      "img": "assets/QMS/qms_vf_ch08_02.webp",
      "ausloeser": {
        "ereignis": "q08_01",
        "karten_fehlend": [
          "k3"
        ]
      },
      "text_ok": {
        "de": "Eine Aushilfe soll die Rezepturwaage reinigen. Sie schaut in den Plan: Mittel, Einwirkzeit, Verfahren stehen da. Der Glasreiniger bleibt im Schrank.",
        "en": "A temporary worker is asked to clean the compounding balance. They look at the plan: product, contact time and method are all there. The glass cleaner stays in the cupboard.",
        "ar": "عامل مؤقت يُطلب منه تنظيف ميزان التحضير (Rezeptur). ينظر في الخطة، فيجد فيها اسم المادة، ومدة التأثير، وطريقة التنظيف. ويبقى منظف الزجاج في الخزانة."
      },
      "titel": {
        "de": "März: Glasreiniger an der Waage",
        "en": "March: glass cleaner on the balance",
        "ar": "مارس: منظف زجاج على الميزان"
      },
      "text": {
        "de": "Eine Aushilfe reinigt die Rezepturwaage mit Glasreiniger, weil der Plan kein Mittel nennt. Die nächste Salbe wird auf einer nicht desinfizierten Fläche hergestellt.",
        "en": "A temporary worker cleans the compounding balance with glass cleaner because the plan names no product. The next ointment is made on a non-disinfected surface.",
        "ar": "عامل مؤقت ينظف ميزان التحضير (Rezeptur) بمنظف الزجاج، لأن الخطة لا تذكر أي مادة. والمرهم التالي يُحضَّر على سطح غير مطهر."
      }
    }
  ]
};
