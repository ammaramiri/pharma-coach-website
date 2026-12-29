/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["qms_ch01"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
window.PCQmsChapters=window.PCQmsChapters||{};
window.PCQmsChapters.ch01={
  "id": "ch01",
  "titel": {
    "de": "System & Verantwortung",
    "en": "System & responsibility",
    "ar": "النظام وتوزيع المسؤوليات"
  },
  "card": "assets/QMS/qms_card_ch01.webp",
  "einleitung": {
    "de": "Das Handbuch hält nur, wenn jemand es hält: Wer ist wofür zuständig, welche Version gilt, und wann schaut die Apotheke auf ihr eigenes Jahr zurück?",
    "en": "The handbook only holds if someone holds it: who is responsible for what, which version is valid, and when does the pharmacy look back on its own year?",
    "ar": "دليل الجودة (QM-Handbuch) لا قيمة له إذا لم يكن هناك من يعتني به: من المسؤول عن كل عمل؟ وأي نسخة من التعليمات هي المعتمدة؟ ومتى تراجع الصيدلية ما حدث خلال السنة؟"
  },
  "ereignisse": [
    {
      "id": "q01_01",
      "monat": 1,
      "typ": "zuordnung",
      "profil": "immer",
      "img": "assets/QMS/qms_ev_ch01_01.webp",
      "quelle": "§§ 2, 2a, 3, 7, 34 ApBetrO",
      "titel": {
        "de": "Wer macht was?",
        "en": "Who does what?",
        "ar": "من يفعل ماذا؟"
      },
      "text": {
        "de": "Januar. Die Zuständigkeitsliste im Handbuch ist drei Jahre alt; zwei der genannten Personen arbeiten nicht mehr hier. Du verteilst die Aufgaben neu – nach Rollen, nicht nach Namen.",
        "en": "January. The responsibility list in the handbook is three years old; two of the people named no longer work here. You reassign the tasks – by role, not by name.",
        "ar": "يناير. قائمة المسؤوليات في دليل الجودة (QM-Handbuch) عمرها ثلاث سنوات، واثنان من الأشخاص المذكورين فيها لم يعودا يعملان هنا. سأعيد توزيع المهام حسب الوظيفة، لا حسب الأسماء."
      },
      "rollen": [
        "leitung",
        "apotheker",
        "pta",
        "pka",
        "bote",
        "reinigung"
      ],
      "aufgaben": [
        {
          "id": "t1",
          "text": {
            "de": "SOPs und QM-Handbuch freigeben",
            "en": "Approve SOPs and the QM handbook",
            "ar": "اعتماد (Freigabe) تعليمات العمل (SOP) ودليل الجودة (QM-Handbuch)"
          },
          "richtig": [
            "leitung"
          ],
          "moeglich": [],
          "verboten": [
            "pka",
            "bote",
            "reinigung"
          ],
          "erkl": {
            "de": "Das QMS verantwortet die Apothekenleitung (§ 2a ApBetrO).",
            "en": "The pharmacy manager is responsible for the QMS (§ 2a ApBetrO).",
            "ar": "مدير الصيدلية (Apothekenleitung) هو المسؤول عن نظام إدارة الجودة (QMS) (§ 2a ApBetrO)."
          }
        },
        {
          "id": "t2",
          "text": {
            "de": "Plausibilitätsprüfung einer Rezeptur",
            "en": "Plausibility check of a compounding prescription",
            "ar": "فحص المعقولية (Plausibilität) لوصفة تحضير (Rezeptur)"
          },
          "richtig": [
            "apotheker",
            "leitung"
          ],
          "moeglich": [],
          "verboten": [
            "pta",
            "pka",
            "bote",
            "reinigung"
          ],
          "erkl": {
            "de": "Nur ein Apotheker darf die Plausibilität prüfen.",
            "en": "Only a pharmacist may check plausibility.",
            "ar": "فحص المعقولية (Plausibilitätsprüfung) لا يقوم به إلا صيدلي."
          }
        },
        {
          "id": "t3",
          "text": {
            "de": "Freigabe einer hergestellten Rezeptur",
            "en": "Release of a compounded medicine",
            "ar": "الموافقة على صرف (Freigabe) مستحضر تم تحضيره"
          },
          "richtig": [
            "apotheker",
            "leitung"
          ],
          "moeglich": [],
          "verboten": [
            "pta",
            "pka",
            "bote",
            "reinigung"
          ],
          "erkl": {
            "de": "Herstellen darf die PTA – freigeben nur der Apotheker.",
            "en": "The PTA may compound – only the pharmacist may release.",
            "ar": "الـPTA يجوز لها أن تحضّر، أما الموافقة على الصرف (Freigabe) فللصيدلي فقط."
          }
        },
        {
          "id": "t4",
          "text": {
            "de": "Wochendosetten für das Pflegeheim stellen",
            "en": "Fill weekly dosette boxes for the care home",
            "ar": "تجهيز علب الأدوية الأسبوعية لدار المسنين"
          },
          "richtig": [
            "pta",
            "apotheker"
          ],
          "moeglich": [
            "leitung"
          ],
          "verboten": [
            "pka",
            "bote",
            "reinigung"
          ],
          "erkl": {
            "de": "Stellen ist pharmazeutische Tätigkeit – PTA oder Apotheker.",
            "en": "Filling is a pharmaceutical activity – PTA or pharmacist.",
            "ar": "تجهيز الأدوية عمل صيدلاني، يقوم به موظف PTA أو صيدلي."
          }
        },
        {
          "id": "t5",
          "text": {
            "de": "Bestellung und Abgleich des Lieferscheins beim Wareneingang",
            "en": "Ordering and matching the delivery note at goods receipt",
            "ar": "طلب البضاعة ومطابقة ورقة التسليم (Lieferschein) عند استلامها"
          },
          "richtig": [
            "pka"
          ],
          "moeglich": [
            "pta",
            "apotheker",
            "leitung"
          ],
          "verboten": [
            "bote",
            "reinigung"
          ],
          "erkl": {
            "de": "Logistik ist die Kernaufgabe der PKA; die Stichprobenprüfung bleibt beim pharmazeutischen Personal.",
            "en": "Logistics is the PKA's core task; the sample check stays with pharmaceutical staff.",
            "ar": "طلب البضاعة واستلامها هو العمل الأساسي لموظف PKA، أما فحص عينة من البضاعة فيبقى من عمل الموظفين الصيدلانيين."
          }
        },
        {
          "id": "t6",
          "text": {
            "de": "Zustellung an der Haustür; Rezept lag vor, Beratung ist schon erfolgt",
            "en": "Delivery at the door; prescription was present, counselling already done",
            "ar": "توصيل الدواء إلى باب البيت، والوصفة موجودة والنصيحة قُدّمت من قبل"
          },
          "richtig": [
            "bote"
          ],
          "moeglich": [
            "pta",
            "apotheker",
            "pka",
            "leitung"
          ],
          "verboten": [
            "reinigung"
          ],
          "erkl": {
            "de": "Der Bote darf übergeben, weil das Rezept vorlag und die Beratung vorher stattgefunden hat. Fehlt eins davon, stellt pharmazeutisches Personal zu (§ 17 ApBetrO). Beraten tut der Bote nicht.",
            "en": "The courier may hand over because the prescription was present and counselling took place beforehand. If either is missing, pharmaceutical staff deliver (§ 17 ApBetrO). The courier does not counsel.",
            "ar": "يجوز للسائق أن يسلّم لأن الوصفة كانت موجودة والنصيحة قُدّمت من قبل. وإن نقص أحدهما فيوصل الدواء موظف صيدلاني (§ 17 ApBetrO). والسائق لا يقدم أي نصيحة."
          }
        },
        {
          "id": "t7",
          "text": {
            "de": "Tägliche Reinigung nach Hygieneplan in Verkaufsraum und Pausenraum",
            "en": "Daily cleaning according to the hygiene plan in the sales room and staff room",
            "ar": "التنظيف اليومي حسب خطة النظافة (Hygieneplan) في صالة البيع وغرفة الاستراحة"
          },
          "richtig": [
            "reinigung"
          ],
          "moeglich": [
            "pka",
            "pta"
          ],
          "verboten": [],
          "erkl": {
            "de": "Die Reinigungskraft arbeitet nach dem Plan; die Rezeptur reinigt das Rezepturteam selbst.",
            "en": "The cleaner works by the plan; the compounding room is cleaned by the compounding team.",
            "ar": "عاملة التنظيف تعمل حسب الخطة، أما مكان التحضير (Rezeptur) فينظفه فريق التحضير بنفسه."
          }
        }
      ],
      "lernpunkt": {
        "de": "Zuständigkeiten gehören zu Rollen. Namen kommen und gehen.",
        "en": "Responsibilities belong to roles. Names come and go.",
        "ar": "المسؤوليات مرتبطة بالوظائف، لأن الأشخاص يأتون ويذهبون."
      },
      "vorfall": "v01_01"
    },
    {
      "id": "q01_02",
      "monat": 3,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/QMS/qms_ev_ch01_02.webp",
      "quelle": "§ 2a ApBetrO",
      "titel": {
        "de": "Zwei Versionen",
        "en": "Two versions",
        "ar": "نسختان"
      },
      "text": {
        "de": "März. Auf dem Schreibtisch liegen zwei Fassungen derselben SOP – die alte und die neue. Niemand weiß sicher, welche gilt.",
        "en": "March. Two versions of the same SOP lie on the desk – the old and the new. Nobody knows for sure which is valid.",
        "ar": "مارس. على المكتب نسختان من تعليمات العمل نفسها: القديمة والجديدة. ولا أحد يعرف بالتأكيد أيهما المعتمدة."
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
                "de": "Lenkung der Dokumente regeln: Versionsnummer und Datum auf jeder SOP, ein Verteiler, und alte Versionen werden eingezogen und als ungültig archiviert.",
                "en": "Set up document control: version number and date on every SOP, a distribution list, and old versions are withdrawn and archived as invalid.",
                "ar": "تنظيم إدارة الوثائق: كل تعليمات عمل عليها رقم نسخة وتاريخ، وهناك قائمة بمن يستلم النسخ، والنسخ القديمة تُسحب وتُحفظ في الأرشيف مع ملاحظة أنها لم تعد سارية."
              },
              "erkl": {
                "de": "Eine neue SOP hilft nur, wenn die alte verschwindet.",
                "en": "A new SOP only helps if the old one disappears.",
                "ar": "التعليمات الجديدة لا تنفع إلا إذا اختفت القديمة."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Die alte Version wegwerfen.",
                "en": "Throw the old version away.",
                "ar": "أرمي النسخة القديمة."
              },
              "erkl": {
                "de": "Heute ist es klar – bei der nächsten Änderung liegen wieder zwei Fassungen herum.",
                "en": "Today it is clear – but at the next change there will be two versions lying around again.",
                "ar": "اليوم صار الأمر واضحاً، لكن عند التعديل القادم ستعود نسختان إلى الظهور."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Beide liegen lassen – die Kollegen wissen ja, welche neu ist.",
                "en": "Leave both – the team knows which one is new.",
                "ar": "أترك النسختين، فالزملاء يعرفون أيهما الجديدة."
              },
              "erkl": {
                "de": "Genau das weiß gerade niemand sicher.",
                "en": "That is exactly what nobody knows for sure right now.",
                "ar": "وهذا بالضبط ما لا يعرفه أحد بالتأكيد الآن."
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
                "de": "Die für das Handbuch zuständige Person; das Team erfährt, wo die gültige Fassung liegt.",
                "en": "The person responsible for the handbook; the team learns where the valid version is.",
                "ar": "الشخص المسؤول عن دليل الجودة (QM-Handbuch)، ثم يُخبَر الفريق أين توجد النسخة المعتمدة."
              },
              "erkl": {
                "de": "Die Lenkung trägt eine Person. Alle anderen brauchen nur den Weg zur gültigen Fassung.",
                "en": "One person owns document control. Everyone else only needs the way to the valid version.",
                "ar": "إدارة الوثائق مسؤولية شخص واحد. والباقون يكفيهم أن يعرفوا أين يجدون النسخة المعتمدة."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Alle, mit einer neuen Unterweisung zu jeder SOP.",
                "en": "Everyone, with new training on every SOP.",
                "ar": "الجميع، مع تدريب (Unterweisung) جديد على كل تعليمات العمل."
              },
              "erkl": {
                "de": "Am Inhalt der SOPs hat sich nichts geändert.",
                "en": "Nothing in the content of the SOPs has changed.",
                "ar": "محتوى التعليمات لم يتغير أصلاً."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Niemand.",
                "en": "Nobody.",
                "ar": "لا أحد."
              },
              "erkl": {
                "de": "Dann liegen bald drei Versionen herum.",
                "en": "Then there will soon be three versions lying around.",
                "ar": "عندها ستصبح هناك قريباً ثلاث نسخ."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Was gilt, muss man finden können – und was nicht mehr gilt, darf man nicht mehr finden.",
        "en": "What is valid must be findable – and what is no longer valid must not be.",
        "ar": "النسخة المعتمدة يجب أن يسهل الوصول إليها، والنسخة الملغاة يجب ألا يصل إليها أحد."
      },
      "vorfall": "v01_02"
    },
    {
      "id": "q01_03",
      "monat": 5,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/QMS/qms_ev_ch01_03.webp",
      "quelle": "§ 2a ApBetrO",
      "titel": {
        "de": "Drei leere Zeilen",
        "en": "Three empty lines",
        "ar": "ثلاثة أسطر فارغة"
      },
      "text": {
        "de": "Mai. Eine neue SOP gilt seit sechs Wochen. Auf der Unterweisungsliste fehlen noch drei Unterschriften – zwei Teilzeitkräfte und eine Kollegin aus der Elternzeit.",
        "en": "May. A new SOP has been valid for six weeks. Three signatures are still missing on the training record – two part-timers and a colleague back from parental leave.",
        "ar": "مايو. تعليمات عمل جديدة أصبحت سارية منذ ستة أسابيع، لكن ما زالت ثلاثة تواقيع ناقصة في قائمة التدريب (Unterweisung): موظفتان بدوام جزئي، وزميلة عادت من إجازة الأمومة."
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
                "de": "Nichts an der SOP. Die drei werden mit Frist unterwiesen und unterschreiben; wer zurückkehrt, wird künftig vor dem ersten Dienst unterwiesen.",
                "en": "Nothing in the SOP. The three are trained by a set deadline and sign; from now on, anyone returning is trained before their first shift.",
                "ar": "لا شيء في التعليمات نفسها. الثلاث يتلقين التدريب (Unterweisung) خلال مدة محددة ويوقّعن. ومن الآن فصاعداً، كل من يعود من غياب طويل يتلقى التدريب قبل أول يوم عمل له."
              },
              "erkl": {
                "de": "Die SOP stimmt. Es fehlen Menschen, nicht Regeln.",
                "en": "The SOP is right. People are missing, not rules.",
                "ar": "التعليمات صحيحة. الناقص هو تدريب الأشخاص، لا القواعد."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Den dreien die SOP per E-Mail schicken.",
                "en": "Email the SOP to the three.",
                "ar": "أرسل التعليمات إلى الثلاث بالبريد الإلكتروني."
              },
              "erkl": {
                "de": "Geschickt ist nicht gelesen, und gelesen ist nicht unterwiesen.",
                "en": "Sent is not read, and read is not trained.",
                "ar": "إرسال التعليمات لا يعني أنها قُرئت، وقراءتها لا تعني التدريب (Unterweisung) عليها."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Die Liste so lassen – sie haben es ja mündlich mitbekommen.",
                "en": "Leave the list as it is – they were told about it verbally.",
                "ar": "أترك القائمة كما هي، فقد سمعن بالأمر شفهياً."
              },
              "erkl": {
                "de": "Ohne Nachweis ist für die Aufsicht niemand unterwiesen.",
                "en": "Without a record, nobody has been trained as far as the inspectors are concerned.",
                "ar": "دون توقيع يثبت التدريب (Unterweisung)، تعتبر جهة الرقابة (Aufsichtsbehörde) أن أحداً لم يتدرب."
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
                "de": "Die drei und die Person, die unterweist.",
                "en": "The three and the person who trains them.",
                "ar": "الموظفات الثلاث، والشخص الذي يدربهن."
              },
              "erkl": {
                "de": "Vier Personen, eine Aufgabe – der Rest des Teams ist bereits unterwiesen.",
                "en": "Four people, one task – the rest of the team has already been trained.",
                "ar": "أربعة أشخاص ومهمة واحدة، وبقية الفريق أنهوا ما عليهم."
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
                "de": "Die anderen haben längst unterschrieben.",
                "en": "The others signed long ago.",
                "ar": "الآخرون وقّعوا منذ مدة طويلة."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Die Apothekenleitung allein.",
                "en": "The manager alone.",
                "ar": "مدير الصيدلية (Apothekenleitung) وحده."
              },
              "erkl": {
                "de": "Die Leitung kann nicht für andere unterschreiben.",
                "en": "The manager cannot sign for others.",
                "ar": "المدير لا يستطيع أن يوقّع بدلاً من غيره."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Ohne Unterweisung arbeitet niemand nach einer SOP; die Unterschrift belegt die Unterweisung.",
        "en": "Nobody works to an SOP without being instructed in it; the signature proves the instruction.",
        "ar": "لا يعمل أحد بتعليمات العمل (SOP) قبل أن يُدرَّب عليها، وتوقيعه هو الدليل على هذا التدريب."
      },
      "vorfall": null
    },
    {
      "id": "q01_04",
      "monat": 7,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/QMS/qms_ev_ch01_04.webp",
      "quelle": "§ 2a ApBetrO",
      "titel": {
        "de": "Das ungeöffnete Paket",
        "en": "The unopened parcel",
        "ar": "الطرد المغلق"
      },
      "text": {
        "de": "Juli. Das Paket für den Ringversuch liegt seit vier Wochen ungeöffnet in der Rezeptur. Jeder dachte, jemand anderes kümmere sich darum. Auch die Selbstinspektion hat in diesem Jahr niemand terminiert.",
        "en": "July. The proficiency-test parcel has been lying unopened in the compounding room for four weeks. Everyone thought someone else was dealing with it. Nobody has scheduled this year's self-inspection either.",
        "ar": "يوليو. طرد اختبار الجودة الخارجي (Ringversuch) موجود في مكان التحضير (Rezeptur) منذ أربعة أسابيع ولم يفتحه أحد. كل واحد ظن أن غيره سيهتم به. وهذا العام لم يحدد أحد موعداً للتفتيش الذاتي (Selbstinspektion) أيضاً."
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
                "de": "Einen QMS-Jahresplan ins Handbuch: Selbstinspektion, Ringversuche, Geräteprüfungen und Unterweisungen – jeweils mit Termin und Zuständigem.",
                "en": "Add a QMS annual plan to the handbook: self-inspection, proficiency tests, equipment checks and staff training – each with a date and an owner.",
                "ar": "إضافة خطة سنوية لنظام إدارة الجودة (QMS) إلى الدليل (QM-Handbuch): التفتيش الذاتي (Selbstinspektion)، واختبارات الجودة الخارجية (Ringversuch)، وفحص الأجهزة، وتدريب الموظفين (Unterweisung)، ولكل منها موعد وشخص مسؤول."
              },
              "erkl": {
                "de": "Alles, was jährlich wiederkehrt, braucht einen Platz im Kalender und einen Namen daneben.",
                "en": "Everything that recurs every year needs a place in the calendar and a name next to it.",
                "ar": "كل عمل يتكرر كل سنة يحتاج إلى موعد في التقويم، واسم شخص مسؤول بجانبه."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Das Paket jetzt sofort bearbeiten.",
                "en": "Process the parcel right now.",
                "ar": "أفتح الطرد الآن وأنجز الاختبار فوراً."
              },
              "erkl": {
                "de": "Vielleicht noch rechtzeitig – aber die Selbstinspektion bleibt weiter ohne Termin.",
                "en": "Perhaps still in time – but the self-inspection still has no date.",
                "ar": "ربما ما زال في الوقت متسع، لكن التفتيش الذاتي (Selbstinspektion) سيبقى دون موعد."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Die Teilnahme am Ringversuch abmelden.",
                "en": "Withdraw from the proficiency test.",
                "ar": "ألغي مشاركتنا في اختبار الجودة الخارجي (Ringversuch)."
              },
              "erkl": {
                "de": "Externe Qualitätsprüfung gehört zum QMS – Abmelden löst nichts.",
                "en": "External quality checks are part of the QMS – withdrawing solves nothing.",
                "ar": "فحص الجودة من جهة خارجية جزء من نظام إدارة الجودة (QMS)، وإلغاء المشاركة لا يحل المشكلة."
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
                "de": "Die Apothekenleitung legt den Plan fest; jede Aufgabe bekommt eine zuständige Rolle.",
                "en": "The manager sets the plan; each task gets a responsible role.",
                "ar": "مدير الصيدلية (Apothekenleitung) يضع الخطة، ويحدد لكل مهمة الوظيفة المسؤولة عنها."
              },
              "erkl": {
                "de": "„Alle“ ist bei Jahresaufgaben dasselbe wie „niemand“.",
                "en": "For yearly tasks, \"everyone\" is the same as \"nobody\".",
                "ar": "في المهام السنوية، «الجميع» تعني في الحقيقة «لا أحد»."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Das ganze Team gemeinsam.",
                "en": "The whole team together.",
                "ar": "الفريق كله معاً."
              },
              "erkl": {
                "de": "Genau so blieb das Paket liegen.",
                "en": "That is exactly how the parcel was left lying.",
                "ar": "وبهذه الطريقة بالضبط بقي الطرد مغلقاً."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Die PTA, die zuletzt in der Rezeptur war.",
                "en": "The PTA who was last in the compounding room.",
                "ar": "موظفة الـPTA التي كانت آخر من عمل في مكان التحضير (Rezeptur)."
              },
              "erkl": {
                "de": "Zufall ist keine Zuständigkeit.",
                "en": "Chance is not responsibility.",
                "ar": "الصدفة لا تحدد المسؤول."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Was allen gehört, erledigt niemand.",
        "en": "What belongs to everyone gets done by nobody.",
        "ar": "العمل الذي يخص الجميع لا ينجزه أحد."
      },
      "vorfall": null
    },
    {
      "id": "q01_05",
      "monat": 12,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/QMS/qms_ev_ch01_05.webp",
      "quelle": "§ 2a ApBetrO",
      "titel": {
        "de": "Der leere Tisch im Dezember",
        "en": "The empty table in December",
        "ar": "الطاولة الفارغة في ديسمبر"
      },
      "text": {
        "de": "Dezember. Der Termin für die Jahresbewertung des QMS ist zweimal verschoben worden. Der Besprechungstisch ist leer, der Jahresplaner an der Wand ist seit Januar unberührt.",
        "en": "December. The date for the annual QMS review has been postponed twice. The meeting table is empty; the annual planner on the wall has not been touched since January.",
        "ar": "ديسمبر. موعد المراجعة السنوية (Jahresbewertung) لنظام إدارة الجودة (QMS) تأجّل مرتين. طاولة الاجتماعات فارغة، والتقويم السنوي على الجدار لم يلمسه أحد منذ يناير."
      },
      "fragen": [
        {
          "key": "massnahme",
          "frage": {
            "de": "Was ist jetzt zu tun?",
            "en": "What must be done now?",
            "ar": "ماذا يجب أن أفعل الآن؟"
          },
          "optionen": [
            {
              "id": "a",
              "stufe": "richtig",
              "text": {
                "de": "Die Jahresbewertung durchführen: Fehler, Beschwerden, Rückrufe, Selbstinspektion, Ringversuche und Unterweisungen auswerten; Ziele fürs neue Jahr festlegen; dokumentieren und unterschreiben.",
                "en": "Carry out the annual review: evaluate errors, complaints, recalls, self-inspection, proficiency tests and training; set goals for the new year; document and sign.",
                "ar": "أقوم بالمراجعة السنوية (Jahresbewertung): أقيّم الأخطاء، والشكاوى، وسحب الأدوية (Rückruf) من السوق، والتفتيش الذاتي (Selbstinspektion)، واختبارات الجودة الخارجية (Ringversuch)، والتدريبات (Unterweisung). ثم أحدد أهداف السنة الجديدة، وأوثّق كل ذلك وأوقّعه."
              },
              "erkl": {
                "de": "Ohne Rückblick wiederholt das neue Jahr das alte.",
                "en": "Without looking back, the new year repeats the old.",
                "ar": "دون مراجعة، تكرر السنة الجديدة أخطاء السنة الماضية."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Die Fehlerliste des Jahres kurz durchlesen.",
                "en": "Quickly read through the year's error list.",
                "ar": "أقرأ قائمة أخطاء السنة قراءة سريعة."
              },
              "erkl": {
                "de": "Ein Teil des Bildes, aber keine Bewertung und keine Ziele.",
                "en": "Part of the picture, but no evaluation and no goals.",
                "ar": "هذا جزء من الصورة فقط، دون تقييم ودون أهداف."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Ausfallen lassen – das Jahr lief ja gut.",
                "en": "Skip it – the year went well.",
                "ar": "ألغي المراجعة، فالسنة مرّت على خير."
              },
              "erkl": {
                "de": "Ob es gut lief, zeigt erst die Bewertung.",
                "en": "Only the review shows whether it went well.",
                "ar": "لا أعرف هل مرّت السنة على خير إلا بعد المراجعة."
              }
            }
          ]
        },
        {
          "key": "wer",
          "frage": {
            "de": "Wer trägt die Jahresbewertung?",
            "en": "Who owns the annual review?",
            "ar": "من المسؤول عن المراجعة السنوية (Jahresbewertung)؟"
          },
          "optionen": [
            {
              "id": "a",
              "stufe": "richtig",
              "text": {
                "de": "Die Apothekenleitung – mit den Ergebnissen und Ideen des Teams.",
                "en": "The manager – with the team's results and ideas.",
                "ar": "مدير الصيدلية (Apothekenleitung)، مستعيناً بنتائج الفريق وأفكاره."
              },
              "erkl": {
                "de": "Verantwortung liegt bei der Leitung; das Wissen liegt im Team.",
                "en": "Responsibility lies with the manager; knowledge lies in the team.",
                "ar": "المسؤولية على المدير، والمعرفة عند الفريق."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Ein externer Berater.",
                "en": "An external consultant.",
                "ar": "مستشار من خارج الصيدلية."
              },
              "erkl": {
                "de": "Er kann helfen, aber die Verantwortung bleibt in der Apotheke.",
                "en": "He can help, but responsibility stays in the pharmacy.",
                "ar": "قد يساعد، لكن المسؤولية تبقى داخل الصيدلية."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Die PTA mit den meisten Dienstjahren.",
                "en": "The longest-serving PTA.",
                "ar": "موظفة الـPTA الأقدم في العمل."
              },
              "erkl": {
                "de": "Erfahrung ist wertvoll – die Verantwortung trägt trotzdem die Leitung.",
                "en": "Experience is valuable – responsibility still lies with the manager.",
                "ar": "خبرتها مفيدة، لكن المسؤولية تبقى على المدير."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Das QMS endet nicht im Dezember – es beginnt dort neu.",
        "en": "The QMS does not end in December – it starts again there.",
        "ar": "نظام إدارة الجودة (QMS) لا ينتهي في ديسمبر، بل يبدأ دورة جديدة."
      },
      "vorfall": null
    }
  ],
  "vorfaelle": [
    {
      "id": "v01_01",
      "img": "assets/QMS/qms_vf_ch01_01.webp",
      "ausloeser": {
        "ereignis": "q01_01",
        "verboten_gewaehlt": true
      },
      "titel": {
        "de": "August: die Freigabe im Urlaub",
        "en": "August: a release during the holidays",
        "ar": "أغسطس: الموافقة على الصرف (Freigabe) أثناء الإجازة"
      },
      "text": {
        "de": "Während der Urlaubszeit gibt eine PTA eine Rezeptur frei – die neue Zuständigkeitsliste nennt sie dafür. Bei der Kontrolle der Aufsicht wird es beanstandet; die Rezeptur hätte so nicht abgegeben werden dürfen.",
        "en": "During the holidays a PTA releases a compounded medicine – the new responsibility list names her for it. The inspectors object: the medicine should never have been dispensed that way.",
        "ar": "في فترة الإجازات وافقت موظفة PTA على صرف (Abgabe) مستحضر حضّرته، لأن قائمة المسؤوليات الجديدة تذكر اسمها لهذا العمل. وعند تفتيش جهة الرقابة (Aufsichtsbehörde) سُجّلت مخالفة: ما كان يجوز صرف هذا المستحضر بهذه الطريقة."
      },
      "text_ok": {
        "de": "Während der Urlaubszeit ist kein zweiter Apotheker im Haus. Die Liste ist eindeutig: Die PTA stellt her, die Freigabe macht die Leitung am nächsten Morgen. Der Patient ist informiert und holt einen Tag später ab.",
        "en": "During the holidays there is no second pharmacist present. The list is clear: the PTA compounds, the manager releases the next morning. The patient is informed and collects a day later.",
        "ar": "في فترة الإجازات لا يوجد صيدلي ثانٍ في الصيدلية. والقائمة واضحة: الـPTA تحضّر، والمدير يوافق على الصرف (Freigabe) في صباح اليوم التالي. أُبلغ المريض بذلك، وسيستلم الدواء بعد يوم واحد."
      }
    },
    {
      "id": "v01_02",
      "img": "assets/QMS/qms_vf_ch01_02.webp",
      "ausloeser": {
        "ereignis": "q01_02",
        "frage": "massnahme",
        "nicht": "richtig"
      },
      "titel": {
        "de": "Oktober: die alte Fassung in der Schublade",
        "en": "October: the old version in the drawer",
        "ar": "أكتوبر: النسخة القديمة في الدرج"
      },
      "text": {
        "de": "Eine Aushilfe arbeitet im Wareneingang nach einer alten SOP aus der Schublade – dort steht noch nichts von der Kühlbox. Zwei Packungen Insulin bleiben eine Stunde bei Raumtemperatur liegen.",
        "en": "A temp in goods receipt works from an old SOP found in a drawer – it says nothing yet about the cool box. Two packs of insulin stay at room temperature for an hour.",
        "ar": "موظف مؤقت في قسم استلام البضاعة (Wareneingang) يعمل حسب تعليمات قديمة وجدها في الدرج، وهي لا تذكر صندوق التبريد. فتبقى علبتا إنسولين ساعة كاملة في حرارة الغرفة."
      },
      "text_ok": {
        "de": "Eine Aushilfe sucht die Wareneingangs-SOP. Die Schublade ist leer; im Ordner findet sie nur die gültige Fassung – mit der Kühlbox an zweiter Stelle.",
        "en": "A temp looks for the goods-receipt SOP. The drawer is empty; in the binder they find only the valid version – with the cool box as step two.",
        "ar": "موظف مؤقت يبحث عن تعليمات استلام البضاعة (Wareneingang). الدرج فارغ، وفي الملف لا يجد إلا النسخة المعتمدة، وفيها صندوق التبريد هو الخطوة الثانية."
      }
    }
  ]
};
