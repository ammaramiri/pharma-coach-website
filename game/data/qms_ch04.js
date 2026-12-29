/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["qms_ch04"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
window.PCQmsChapters=window.PCQmsChapters||{};
window.PCQmsChapters.ch04={
  "id": "ch04",
  "titel": {
    "de": "Abgabe & Beratung",
    "en": "Dispensing & counselling",
    "ar": "صرف الأدوية (Abgabe) وتقديم النصيحة"
  },
  "card": "assets/QMS/qms_card_ch04.webp",
  "einleitung": {
    "de": "Ein Jahr am Verkaufstisch. Hier trifft das Handbuch jeden Tag auf einen Menschen, der wartet.",
    "en": "A year at the counter. Here the handbook meets, every day, a person who is waiting.",
    "ar": "سنة كاملة عند الكاونتر. هنا يلتقي دليل الجودة (QM-Handbuch) كل يوم بإنسان ينتظر دواءه."
  },
  "ereignisse": [
    {
      "id": "q04_01",
      "monat": 2,
      "typ": "baukasten",
      "profil": "immer",
      "img": "assets/QMS/qms_bk_austausch.webp",
      "quelle": "§ 17 ApBetrO · § 129 SGB V",
      "titel": {
        "de": "Die SOP bei Lieferengpässen",
        "en": "The SOP for supply shortages",
        "ar": "تعليمات العمل عند انقطاع الأدوية"
      },
      "text": {
        "de": "Februar. Seit Wochen fehlen mehrere Blutdruckmittel. Jeder im Team löst es anders: mal Rücksprache mit dem Arzt, mal Austausch, mal „kommen Sie morgen wieder“. Du baust das Verfahren.",
        "en": "February. For weeks several blood-pressure medicines have been unavailable. Everyone on the team handles it differently: sometimes calling the doctor, sometimes substituting, sometimes \"come back tomorrow\". You build the procedure.",
        "ar": "فبراير. منذ أسابيع عدة أدوية ضغط غير متوفرة. وكل واحد في الفريق يتصرف بطريقته: مرة يتصل بالطبيب، ومرة يصرف بديلاً (Austausch)، ومرة يقول للمريض «تعال غداً». سأكتب طريقة عمل واحدة للجميع."
      },
      "karten": [
        {
          "id": "k1",
          "rolle": "pflicht",
          "pos": 1,
          "text": {
            "de": "Verfügbarkeit prüfen und die Nichtverfügbarkeit dokumentieren.",
            "en": "Check availability and document that it is unavailable.",
            "ar": "أتأكد هل الدواء متوفر، وأوثق أنه غير متوفر (Nichtverfügbarkeit)."
          },
          "erkl": {
            "de": "Ohne Nachweis ist ein Austausch später nicht zu begründen.",
            "en": "Without proof, a substitution cannot be justified later.",
            "ar": "دون دليل على عدم التوفر، لا أستطيع لاحقاً أن أبرر صرف البديل (Austausch)."
          }
        },
        {
          "id": "k2",
          "rolle": "pflicht",
          "pos": 2,
          "text": {
            "de": "Austausch nur im rechtlich zulässigen Rahmen – sonst Rücksprache mit dem Arzt.",
            "en": "Substitute only within the legal limits – otherwise consult the doctor.",
            "ar": "لا أصرف بديلاً (Austausch) إلا ضمن ما يسمح به القانون، وإلا أتصل بالطبيب (Rücksprache)."
          },
          "erkl": {
            "de": "Was erlaubt ist, entscheidet nicht die Eile.",
            "en": "What is allowed is not decided by haste.",
            "ar": "الاستعجال لا يحدد ما هو مسموح."
          }
        },
        {
          "id": "k3",
          "rolle": "pflicht",
          "pos": 3,
          "text": {
            "de": "Änderung auf dem Rezept vermerken und abzeichnen; Rücksprachen mit Datum und Gesprächspartner.",
            "en": "Note the change on the prescription and initial it; consultations with date and person spoken to.",
            "ar": "أكتب التغيير على الوصفة وأوقّع بجانبه بالأحرف الأولى، وأسجل كل اتصال بالطبيب (Rücksprache) مع التاريخ واسم من تكلمت معه."
          },
          "erkl": {
            "de": "Das Rezept muss erklären, warum etwas anderes abgegeben wurde.",
            "en": "The prescription must explain why something else was dispensed.",
            "ar": "الوصفة نفسها يجب أن توضح لماذا صُرف (Abgabe) دواء آخر."
          }
        },
        {
          "id": "k4",
          "rolle": "pflicht",
          "pos": 4,
          "text": {
            "de": "Den Patienten aktiv hinweisen: anderes Aussehen, gleicher Wirkstoff, nicht zusätzlich einnehmen.",
            "en": "Actively tell the patient: different look, same active ingredient, do not take it in addition.",
            "ar": "أنبّه المريض بنفسي: شكل العلبة مختلف، لكن المادة الفعالة نفسها، فلا يأخذ الدواءين معاً."
          },
          "erkl": {
            "de": "Eine neue Packungsfarbe ist für viele Patienten ein neues Medikament.",
            "en": "For many patients a new pack colour is a new medicine.",
            "ar": "كثير من المرضى يظنون أن لون العلبة الجديد يعني دواءً جديداً."
          }
        },
        {
          "id": "k5",
          "rolle": "pflicht",
          "pos": 5,
          "text": {
            "de": "Medikationsplan des Patienten anpassen oder Hinweis zum Anpassen geben.",
            "en": "Update the patient's medication plan or advise him to have it updated.",
            "ar": "أعدّل خطة أدوية المريض (Medikationsplan)، أو أطلب منه أن يعدلها."
          },
          "erkl": {
            "de": "Sonst steht im Plan ein Präparat, das er nicht mehr hat.",
            "en": "Otherwise the plan lists a product he no longer has.",
            "ar": "وإلا ستبقى في خطته علبة لم تعد معه."
          }
        },
        {
          "id": "k6",
          "rolle": "pflicht",
          "pos": 6,
          "text": {
            "de": "Abgabe durch pharmazeutisches Personal.",
            "en": "Dispensing by pharmaceutical staff.",
            "ar": "الصرف (Abgabe) يقوم به موظف صيدلاني فقط."
          },
          "erkl": {
            "de": "Der Austausch ist Teil der Abgabe – und die ist pharmazeutische Tätigkeit.",
            "en": "Substitution is part of dispensing – which is a pharmaceutical activity.",
            "ar": "صرف (Abgabe) البديل (Austausch) جزء من صرف الدواء، وصرف الدواء عمل صيدلاني."
          }
        },
        {
          "id": "f1",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Wirkstoff gleich reicht – Stärke und Darreichungsform frei anpassen.",
            "en": "Same active ingredient is enough – adjust strength and dosage form freely.",
            "ar": "يكفي أن تكون المادة الفعالة نفسها، أما التركيز وشكل الدواء فأغيرهما كما أشاء."
          },
          "erkl": {
            "de": "Falsch: Was zulässig ist, ist eng geregelt – nicht frei.",
            "en": "Wrong: what is permitted is tightly regulated – not free.",
            "ar": "خطأ: ما يُسمح بتغييره محدد بدقة في القانون، وليس متروكاً للاختيار."
          }
        },
        {
          "id": "f2",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Den Patienten nicht auf das andere Aussehen hinweisen, um ihn nicht zu verunsichern.",
            "en": "Do not mention the different look, so as not to unsettle the patient.",
            "ar": "لا أخبر المريض أن شكل الدواء مختلف، حتى لا يقلق."
          },
          "erkl": {
            "de": "Falsch: Verunsichert wird er erst recht, wenn er zu Hause zwei verschiedene Packungen findet.",
            "en": "Wrong: he will be far more confused when he finds two different packs at home.",
            "ar": "خطأ: سيقلق أكثر حين يجد في بيته علبتين مختلفتين."
          }
        },
        {
          "id": "f3",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Die PKA entscheidet über den Austausch, weil sie die Lieferlage kennt.",
            "en": "The PKA decides on substitution because she knows the supply situation.",
            "ar": "موظف PKA يقرر صرف البديل (Austausch)، لأنه يعرف ما المتوفر عند المورد."
          },
          "erkl": {
            "de": "Falsch: Informationen ja, Entscheidung nein.",
            "en": "Wrong: information yes, decision no.",
            "ar": "خطأ: يعطينا المعلومات نعم، لكن القرار ليس له."
          }
        },
        {
          "id": "z1",
          "rolle": "fuell",
          "pos": null,
          "text": {
            "de": "Lieferengpässe nehmen seit Jahren zu.",
            "en": "Supply shortages have been increasing for years.",
            "ar": "انقطاع الأدوية يزداد منذ سنوات."
          },
          "erkl": {
            "de": "Wahr, aber eine Feststellung, kein Schritt.",
            "en": "True, but an observation, not a step.",
            "ar": "صحيح، لكنها ملاحظة وليست خطوة عمل."
          }
        },
        {
          "id": "z2",
          "rolle": "fuell",
          "pos": null,
          "text": {
            "de": "Der Großhandel ist meistens bis 18 Uhr erreichbar.",
            "en": "The wholesaler is usually reachable until 6 pm.",
            "ar": "المستودع (Großhandel) يمكن الاتصال به عادة حتى الساعة 18:00."
          },
          "erkl": {
            "de": "Uhrzeiten gehören nicht in eine SOP.",
            "en": "Times do not belong in an SOP.",
            "ar": "المواعيد لا مكان لها في التعليمات."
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
              "de": "Die PKA, die die Verfügbarkeit abfragt",
              "en": "The PKA who checks availability",
              "ar": "موظف PKA الذي يسأل عن توفر الأدوية"
            },
            "erkl": {
              "de": "Sie liefert Informationen, keine Freigabe.",
              "en": "She provides information, not approval.",
              "ar": "هو يعطي معلومات، لكنه لا يعتمد التعليمات (Freigabe)."
            }
          },
          {
            "id": "c",
            "stufe": "falsch",
            "text": {
              "de": "Die Krankenkasse",
              "en": "The health insurer",
              "ar": "شركة التأمين الصحي (Krankenkasse)"
            },
            "erkl": {
              "de": "Sie setzt Regeln für die Abrechnung, nicht das Verfahren der Apotheke.",
              "en": "It sets billing rules, not the pharmacy's procedure.",
              "ar": "هي تضع قواعد المحاسبة، لا طريقة العمل في الصيدلية."
            }
          }
        ]
      },
      "wer": {
        "de": "Alle, die verschreibungspflichtige Arzneimittel abgeben – mit Unterschrift",
        "en": "Everyone who dispenses prescription medicines – with signature",
        "ar": "كل من يصرف أدوية بوصفة طبية، مع توقيعه"
      },
      "lernpunkt": {
        "de": "Ein Engpass ist kein Notfall, wenn das Verfahren steht.",
        "en": "A shortage is no emergency once the procedure is in place.",
        "ar": "انقطاع الدواء ليس حالة طارئة، إذا كانت طريقة العمل واضحة."
      },
      "vorfall": "v04_01"
    },
    {
      "id": "q04_02",
      "monat": 4,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/QMS/qms_ev_ch04_02.webp",
      "quelle": "§ 17 ApBetrO · § 4 AMVV",
      "titel": {
        "de": "„Das Rezept kommt morgen“",
        "en": "\"The prescription comes tomorrow\"",
        "ar": "«الوصفة ستصل غداً»"
      },
      "text": {
        "de": "April. Eine PTA gibt ein Antibiotikum ohne Rezept ab – die Kundin sagt, ihr Arzt schicke es morgen. Mit dem Arzt hat niemand gesprochen. Die SOP sagt dazu nichts.",
        "en": "April. A PTA dispenses an antibiotic without a prescription – the customer says her doctor will send it tomorrow. Nobody spoke to the doctor. The SOP says nothing about this.",
        "ar": "أبريل. موظفة PTA تصرف مضاداً حيوياً دون وصفة، لأن الزبونة قالت إن طبيبها سيرسل الوصفة غداً. ولم يتكلم أحد مع الطبيب. والتعليمات لا تذكر هذه الحالة أبداً."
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
                "de": "Sofort Kundin und Praxis anrufen: Ist das Antibiotikum richtig, wie wird es dosiert, was hat sie schon genommen? Abweichung dokumentieren. Getrennt davon SOP Abgabe ergänzen: Ohne Rezept nur im dringenden Fall nach direkter Mitteilung des Arztes, dokumentiert.",
                "en": "Call the customer and the practice at once: is the antibiotic right, how is it dosed, what has she already taken? Document the deviation. Separately, amend the dispensing SOP: without a prescription only in an urgent case after direct notice from the doctor, documented.",
                "ar": "أتصل فوراً بالزبونة وبالعيادة: هل المضاد الحيوي صحيح، وما جرعته، وماذا أخذت منه حتى الآن؟ وأوثّق الانحراف. ومنفصلاً عن ذلك أضيف إلى تعليمات الصرف (Abgabe): دون وصفة يجوز الصرف فقط في الحالة المستعجلة، وبعد أن يبلغنا الطبيب بنفسه، مع التوثيق."
              },
              "erkl": {
                "de": "Das Rezept von morgen beweist nicht, dass sie heute das Richtige nimmt. Erst die Patientin sichern, dann die Regel: Die Ausnahme beginnt beim Arzt, nicht beim Kunden.",
                "en": "Tomorrow's prescription does not prove she is taking the right thing today. First secure the patient, then the rule: the exception starts with the doctor, not the customer.",
                "ar": "وصفة الغد لا تثبت أنها تأخذ الدواء الصحيح اليوم. أولاً أطمئن على المريضة، ثم القاعدة: الاستثناء يبدأ عند الطبيب، لا عند الزبون."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Die Kundin anrufen und das Rezept nachfordern.",
                "en": "Call the customer and request the prescription.",
                "ar": "أتصل بالزبونة وأطلب منها الوصفة."
              },
              "erkl": {
                "de": "Der Fall wird vielleicht geheilt – der nächste ist schon unterwegs.",
                "en": "This case may be put right – the next one is already on its way.",
                "ar": "ربما تُحل هذه الحالة، لكن الحالة التالية في الطريق."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Bei Stammkunden Ausnahmen grundsätzlich erlauben.",
                "en": "Allow exceptions for regular customers in principle.",
                "ar": "أسمح بالاستثناء للزبائن الدائمين دائماً."
              },
              "erkl": {
                "de": "Die Verschreibungspflicht kennt keine Stammkunden.",
                "en": "The prescription requirement makes no exception for regulars.",
                "ar": "إلزامية الوصفة لا تفرق بين زبون دائم وزبون جديد."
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
                "de": "Alle, die abgeben – auch Aushilfen und Notdienst.",
                "en": "Everyone who dispenses – including temps and emergency duty.",
                "ar": "كل من يصرف الأدوية، بمن فيهم الموظفون المؤقتون ومن يعمل في المناوبة (Notdienst)."
              },
              "erkl": {
                "de": "Der Druck an der Kasse trifft jeden.",
                "en": "Pressure at the counter hits everyone.",
                "ar": "ضغط الزبائن عند الكاونتر يقع على الجميع."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Nur die PTA, die abgegeben hat.",
                "en": "Only the PTA who dispensed.",
                "ar": "موظفة الـPTA التي صرفت الدواء فقط."
              },
              "erkl": {
                "de": "Die Lücke ist im Handbuch, nicht in ihr.",
                "en": "The gap is in the handbook, not in her.",
                "ar": "المشكلة في دليل الجودة (QM-Handbuch)، لا فيها."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Nur die Apotheker.",
                "en": "Only the pharmacists.",
                "ar": "الصيادلة فقط."
              },
              "erkl": {
                "de": "Abgeben dürfen auch PTA – also müssen sie es wissen.",
                "en": "PTAs may also dispense – so they must know.",
                "ar": "موظفو الـPTA يصرفون الأدوية أيضاً، فيجب أن يعرفوا."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Eine Ausnahme braucht eine Regel – sonst wird sie zur Gewohnheit.",
        "en": "An exception needs a rule – otherwise it becomes a habit.",
        "ar": "الاستثناء يحتاج إلى قاعدة، وإلا أصبح عادة."
      },
      "vorfall": null
    },
    {
      "id": "q04_03",
      "monat": 6,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/QMS/qms_ev_ch04_03.webp",
      "quelle": "§ 20 ApBetrO · § 2a ApBetrO",
      "titel": {
        "de": "Die stummgeschalteten Warnungen",
        "en": "The muted warnings",
        "ar": "التحذيرات التي أُطفئت"
      },
      "text": {
        "de": "Juni. Ein Kollege hat die Interaktionswarnungen in der Kassensoftware abgeschaltet – „zu viele Meldungen, die keiner liest“. Seitdem erscheint gar nichts mehr.",
        "en": "June. A colleague has switched off the interaction warnings in the pharmacy software – \"too many messages nobody reads\". Since then nothing appears at all.",
        "ar": "يونيو. زميل أطفأ تحذيرات التداخلات الدوائية في برنامج الكاونتر، وقال: «رسائل كثيرة لا يقرؤها أحد». ومنذ ذلك اليوم لا يظهر أي تحذير أبداً."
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
                "de": "Warnstufen sinnvoll festlegen (schwerwiegende immer anzeigen) und in der SOP regeln, wie mit einer Warnung umgegangen und was dokumentiert wird.",
                "en": "Set warning levels sensibly (always show severe ones) and regulate in the SOP how a warning is handled and what is documented.",
                "ar": "أضبط مستويات التحذير بشكل معقول (التداخلات الخطيرة تظهر دائماً)، وأكتب في التعليمات كيف نتعامل مع التحذير وماذا نوثق."
              },
              "erkl": {
                "de": "Das Problem war echt: zu viele Warnungen. Die Lösung ist eine Regel, nicht Stille.",
                "en": "The problem was real: too many warnings. The solution is a rule, not silence.",
                "ar": "المشكلة كانت حقيقية: التحذيرات كثيرة جداً. لكن الحل قاعدة واضحة، لا إطفاء كل شيء."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Alle Warnungen wieder einschalten.",
                "en": "Switch all warnings back on.",
                "ar": "أعيد تشغيل كل التحذيرات."
              },
              "erkl": {
                "de": "Sicherer als nichts – in vier Wochen sind sie wieder aus.",
                "en": "Safer than nothing – in four weeks they will be off again.",
                "ar": "هذا أفضل من لا شيء، لكن بعد أربعة أسابيع سيطفئها أحد مرة أخرى."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "So lassen – erfahrene Kollegen kennen die Interaktionen.",
                "en": "Leave it – experienced colleagues know the interactions.",
                "ar": "أتركها مطفأة، فالزملاء أصحاب الخبرة يعرفون التداخلات."
              },
              "erkl": {
                "de": "Erfahrung sieht nicht in die Kundendatei.",
                "en": "Experience cannot see into the customer record.",
                "ar": "الخبرة لا ترى ملف أدوية الزبون."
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
                "de": "Die für die Software zuständige Person stellt ein; alle, die abgeben, werden zum Umgang mit Warnungen unterwiesen.",
                "en": "The person responsible for the software sets it up; everyone who dispenses is trained in handling warnings.",
                "ar": "الشخص المسؤول عن البرنامج يضبط الإعدادات، وكل من يصرف الأدوية يتدرب على التعامل مع التحذيرات."
              },
              "erkl": {
                "de": "Einstellung und Umgang sind zwei Aufgaben für verschiedene Personen.",
                "en": "Configuration and handling are two tasks for different people.",
                "ar": "ضبط البرنامج والتعامل مع التحذيرات عملان مختلفان لشخصين مختلفين."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Nur der Kollege, der abgeschaltet hat.",
                "en": "Only the colleague who switched them off.",
                "ar": "الزميل الذي أطفأها فقط."
              },
              "erkl": {
                "de": "Er hat ein echtes Problem gelöst – nur falsch.",
                "en": "He solved a real problem – just wrongly.",
                "ar": "هو حاول أن يحل مشكلة حقيقية، لكن بطريقة خاطئة."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Der Softwarehersteller.",
                "en": "The software vendor.",
                "ar": "الشركة التي صنعت البرنامج."
              },
              "erkl": {
                "de": "Er liefert die Funktion, nicht unseren Umgang damit.",
                "en": "He supplies the feature, not how we use it.",
                "ar": "الشركة تقدم الخاصية، لكنها لا تحدد كيف نتعامل معها."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Zu viele Warnungen sind ein Problem. Keine Warnungen sind ein größeres.",
        "en": "Too many warnings are a problem. No warnings are a bigger one.",
        "ar": "التحذيرات الكثيرة مشكلة. أما غياب التحذيرات فمشكلة أكبر."
      },
      "vorfall": "v04_02"
    },
    {
      "id": "q04_04",
      "monat": 9,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/QMS/qms_ev_ch04_04.webp",
      "quelle": "§ 129 SGB V",
      "titel": {
        "de": "Ein neuer Rabattvertrag",
        "en": "A new rebate contract",
        "ar": "عقد رابات (Rabattvertrag) جديد"
      },
      "text": {
        "de": "September. Eine große Krankenkasse wechselt ihre Rabattverträge. Viele Dauerpatienten bekommen ab Oktober Präparate anderer Hersteller.",
        "en": "September. A large health insurer changes its rebate contracts. From October many long-term patients will get products from other manufacturers.",
        "ar": "سبتمبر. شركة تأمين (Krankenkasse) كبيرة تغير عقود الرابات (Rabattverträge). ومن أكتوبر سيستلم كثير من المرضى الدائمين أدويتهم من شركات أخرى."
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
                "de": "Nichts. Rabattverträge gehören zum Alltag; die bestehende SOP zum Hinweis auf anderes Aussehen greift.",
                "en": "Nothing. Rebate contracts are routine; the existing SOP on pointing out a different look applies.",
                "ar": "لا شيء. عقود الرابات (Rabattverträge) جزء من العمل اليومي، والتعليمات الحالية عن تنبيه المريض إلى شكل العلبة المختلف تكفي."
              },
              "erkl": {
                "de": "Ein Handbuch, das bei jeder Kassenentscheidung geändert wird, liest niemand.",
                "en": "A handbook changed at every insurer decision is read by nobody.",
                "ar": "الدليل (QM-Handbuch) الذي يتغير مع كل قرار من شركة تأمين (Krankenkasse) لا يقرؤه أحد."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Für jede Krankenkasse eine eigene SOP schreiben.",
                "en": "Write a separate SOP for each insurer.",
                "ar": "أكتب تعليمات عمل خاصة لكل شركة تأمين (Krankenkasse)."
              },
              "erkl": {
                "de": "Das Verfahren ist für alle gleich; nur die Präparate wechseln.",
                "en": "The procedure is the same for all; only the products change.",
                "ar": "طريقة العمل واحدة للجميع، والذي يتغير هو الأدوية فقط."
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
                "de": "Kein Anlass: Am System ändert sich nichts.",
                "en": "No reason: nothing in the system changes.",
                "ar": "لا داعي لذلك: لا شيء يتغير في النظام."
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
                "de": "Eine kurze Information: Im Oktober werden viele Patienten nach der neuen Packung fragen.",
                "en": "A short notice: in October many patients will ask about the new pack.",
                "ar": "إبلاغاً قصيراً: في أكتوبر سيسأل كثير من المرضى عن العلبة الجديدة."
              },
              "erkl": {
                "de": "Vorbereitet sein, ohne Unterschrift.",
                "en": "Be prepared, without a signature.",
                "ar": "أن يكون الفريق مستعداً، دون توقيع."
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
                "de": "Die Regel kennen alle schon.",
                "en": "Everyone already knows the rule.",
                "ar": "الجميع يعرفون القاعدة من قبل."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Nichts.",
                "en": "Nothing.",
                "ar": "لا شيء."
              },
              "erkl": {
                "de": "Dann trifft die Fragewelle im Oktober ein unvorbereitetes Team.",
                "en": "Then the October wave of questions hits an unprepared team.",
                "ar": "وعندها ستأتي أسئلة المرضى الكثيرة في أكتوبر، والفريق غير مستعد."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Alltag gehört nicht ins Handbuch – aber das Team sollte ihn kommen sehen.",
        "en": "Routine does not belong in the handbook – but the team should see it coming.",
        "ar": "العمل اليومي لا مكان له في دليل الجودة (QM-Handbuch)، لكن الفريق يجب أن يعرف ما سيأتي."
      },
      "vorfall": null
    },
    {
      "id": "q04_05",
      "monat": 11,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/QMS/qms_ev_ch04_05.webp",
      "quelle": "§ 17 Abs. 8 ApBetrO",
      "titel": {
        "de": "Jede Woche Nasenspray",
        "en": "Nasal spray every week",
        "ar": "بخاخ أنف كل أسبوع"
      },
      "text": {
        "de": "November. Ein Kunde kauft seit Wochen jede Woche mehrere Packungen abschwellendes Nasenspray. Jedes Mal hat ihn jemand anderes bedient; aufgefallen ist es erst jetzt beim Gespräch im Team.",
        "en": "November. For weeks a customer has bought several packs of decongestant nasal spray every week. Each time someone else served him; it was only noticed now during a team chat.",
        "ar": "نوفمبر. زبون يشتري منذ أسابيع عدة علب من بخاخ الأنف المزيل للاحتقان كل أسبوع. وكل مرة خدمه موظف مختلف، ولم ينتبه أحد إلا الآن، حين تكلم الفريق مع بعضه."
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
                "de": "SOP zum Verdacht auf Fehlgebrauch ergänzen: Beobachtung im Team teilen und notieren, den Kunden ansprechen und beraten, bei begründetem Verdacht die Abgabe verweigern.",
                "en": "Amend the SOP on suspected misuse: share and note the observation in the team, speak to and counsel the customer, refuse dispensing if suspicion is justified.",
                "ar": "أضيف إلى التعليمات طريقة التصرف عند الشك في سوء الاستعمال: من يلاحظ شيئاً يخبر الفريق ويسجله، ونتكلم مع الزبون وننصحه، وإذا كان الشك له أسباب واضحة نرفض بيعه."
              },
              "erkl": {
                "de": "Das Muster war nur für das Team sichtbar, nicht für den Einzelnen. Die SOP muss das Team verbinden.",
                "en": "The pattern was only visible to the team, not to individuals. The SOP must connect the team.",
                "ar": "لا يمكن ملاحظة هذا التكرار إلا إذا جمع الفريق ما رآه كل واحد. والتعليمات يجب أن تجمع الفريق."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Ihm beim nächsten Mal nichts verkaufen.",
                "en": "Don't sell to him next time.",
                "ar": "لا أبيعه شيئاً في المرة القادمة."
              },
              "erkl": {
                "de": "Ohne Gespräch bleibt er ohne Hilfe – und geht zur nächsten Apotheke.",
                "en": "Without a conversation he gets no help – and goes to the next pharmacy.",
                "ar": "دون حديث معه يبقى دون مساعدة، ويذهب إلى صيدلية أخرى."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Weiter verkaufen – es ist ja rezeptfrei.",
                "en": "Keep selling – it's over the counter.",
                "ar": "أستمر في البيع، فالبخاخ لا يحتاج إلى وصفة."
              },
              "erkl": {
                "de": "Rezeptfrei heißt nicht pflichtfrei.",
                "en": "Over the counter does not mean free of duty.",
                "ar": "الدواء الذي لا يحتاج وصفة لا يعني أننا غير مسؤولين."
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
                "de": "Alle, die am Verkaufstisch stehen.",
                "en": "Everyone who works at the counter.",
                "ar": "كل من يعمل عند الكاونتر."
              },
              "erkl": {
                "de": "Das Muster entsteht genau dadurch, dass jeder nur einen Teil sieht.",
                "en": "The pattern arises precisely because each person sees only part of it.",
                "ar": "المشكلة لم تُلاحظ أصلاً لأن كل واحد رأى جزءاً منها فقط."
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
                "de": "Den Kunden haben auch PTA bedient.",
                "en": "PTAs also served the customer.",
                "ar": "موظفو الـPTA خدموا هذا الزبون أيضاً."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Wer ihn zuletzt bedient hat.",
                "en": "Whoever served him last.",
                "ar": "من خدمه آخر مرة."
              },
              "erkl": {
                "de": "Der Letzte sieht das Muster am wenigsten.",
                "en": "The last one sees the pattern least.",
                "ar": "آخر من خدمه هو أقل من يرى الصورة الكاملة."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Manche Muster sieht nur ein Team, das miteinander redet.",
        "en": "Some patterns are only seen by a team that talks to each other.",
        "ar": "بعض المشكلات لا يراها إلا فريق يتكلم أفراده مع بعضهم."
      },
      "vorfall": null
    }
  ],
  "vorfaelle": [
    {
      "id": "v04_01",
      "img": "assets/QMS/qms_vf_ch04_01.webp",
      "ausloeser": {
        "ereignis": "q04_01",
        "karten_fehlend": [
          "k4"
        ]
      },
      "titel": {
        "de": "März: zwei Packungen, ein Wirkstoff",
        "en": "March: two packs, one active ingredient",
        "ar": "مارس: علبتان ومادة فعالة واحدة"
      },
      "text": {
        "de": "Ein Patient bekommt wegen eines Engpasses sein Blutdruckmittel von einem anderen Hersteller – ohne Hinweis. Zu Hause nimmt er die alte und die neue Packung. Nach drei Tagen wird ihm beim Aufstehen schwarz vor Augen.",
        "en": "Because of a shortage, a patient gets his blood-pressure medicine from another manufacturer – without being told. At home he takes the old and the new pack. After three days he blacks out when standing up.",
        "ar": "بسبب انقطاع الدواء يستلم مريض دواء الضغط من شركة أخرى، دون أن ينبهه أحد. في البيت يأخذ من العلبة القديمة ومن الجديدة معاً. وبعد ثلاثة أيام يشعر بدوخة شديدة كلما وقف."
      },
      "text_ok": {
        "de": "Ein Patient bekommt wegen eines Engpasses ein anderes Präparat. Die PTA zeigt ihm beide Packungen: gleicher Wirkstoff, nur eine davon. Er legt die alte zur Seite.",
        "en": "Because of a shortage a patient gets a different product. The PTA shows him both packs: same active ingredient, take only one of them. He puts the old one aside.",
        "ar": "بسبب انقطاع الدواء يستلم مريض دواءً من شركة أخرى. موظفة الـPTA تريه العلبتين وتقول: المادة نفسها، فخذ من علبة واحدة فقط. فيضع العلبة القديمة جانباً."
      }
    },
    {
      "id": "v04_02",
      "img": "assets/QMS/qms_vf_ch04_02.webp",
      "ausloeser": {
        "ereignis": "q04_03",
        "frage": "massnahme",
        "nicht": "richtig"
      },
      "titel": {
        "de": "August: Muskelschmerzen",
        "en": "August: muscle pain",
        "ar": "أغسطس: آلام في العضلات"
      },
      "text": {
        "de": "Ein Patient, der ein Statin nimmt, bekommt ein Antibiotikum, das mit dem Statin schwer wechselwirkt. Keine Warnung erscheint. Eine Woche später hat er starke Muskelschmerzen und muss ins Krankenhaus.",
        "en": "A patient taking a statin gets an antibiotic that interacts severely with it. No warning appears. A week later he has severe muscle pain and must go to hospital.",
        "ar": "مريض يأخذ دواءً للكوليسترول من نوع Statin، ويستلم مضاداً حيوياً يتداخل معه تداخلاً خطيراً. ولا يظهر أي تحذير. وبعد أسبوع تصيبه آلام شديدة في العضلات، ويُنقل إلى المستشفى."
      },
      "text_ok": {
        "de": "Beim Scannen des Antibiotikums erscheint die Warnung: schwerwiegende Wechselwirkung mit dem Statin. Nach Rücksprache verordnet der Arzt ein anderes Antibiotikum.",
        "en": "On scanning the antibiotic the warning appears: severe interaction with the statin. After consultation the doctor prescribes a different antibiotic.",
        "ar": "عند مسح المضاد الحيوي يظهر التحذير: تداخل خطير مع الـStatin. وبعد الاتصال بالطبيب (Rücksprache) يكتب مضاداً حيوياً آخر."
      }
    }
  ]
};
