/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["qms_ch06"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
window.PCQmsChapters=window.PCQmsChapters||{};
window.PCQmsChapters.ch06={
  "id": "ch06",
  "titel": {
    "de": "Botendienst, Heimversorgung & Stellen",
    "en": "Delivery, care homes & dose preparation",
    "ar": "التوصيل (Botendienst)، ودور المسنين، وتجهيز علب الأدوية"
  },
  "card": "assets/QMS/qms_card_ch06.webp",
  "einleitung": {
    "de": "Ein Jahr, in dem Arzneimittel die Apotheke verlassen – im Auto des Boten und in den Dosetten eines Pflegeheims. Was draußen passiert, muss drinnen geregelt sein.",
    "en": "A year in which medicines leave the pharmacy – in the courier's car and in a care home's dosette boxes. What happens outside must be regulated inside.",
    "ar": "سنة تخرج فيها الأدوية من الصيدلية: في سيارة السائق، وفي علب الأدوية الأسبوعية لدار المسنين. وكل ما يحدث في الخارج يجب أن يكون منظماً من الداخل."
  },
  "ereignisse": [
    {
      "id": "q06_01",
      "monat": 2,
      "typ": "baukasten",
      "profil": "immer",
      "img": "assets/QMS/qms_bk_botendienst.webp",
      "quelle": "§ 17 Abs. 2 ApBetrO",
      "titel": {
        "de": "Die Botendienst-SOP",
        "en": "The delivery SOP",
        "ar": "تعليمات العمل لخدمة التوصيل (Botendienst)"
      },
      "text": {
        "de": "Februar. Seit dem Winter liefert die Apotheke täglich aus, auch Kühlware. Eine SOP gibt es nicht – der Bote macht es „wie immer“. Du baust sie.",
        "en": "February. Since the winter the pharmacy has been delivering daily, including cold-chain goods. There is no SOP – the courier does it \"as always\". You build it.",
        "ar": "فبراير. منذ الشتاء توصل الصيدلية الأدوية كل يوم، ومنها الأدوية المبردة (Kühlware). ولا توجد تعليمات مكتوبة، والسائق يعمل «كما تعوّد». سأكتب التعليمات."
      },
      "karten": [
        {
          "id": "k1",
          "rolle": "pflicht",
          "pos": 1,
          "text": {
            "de": "Für jeden Empfänger getrennt verpacken, mit Name und Anschrift.",
            "en": "Pack separately for each recipient, with name and address.",
            "ar": "أغلّف طلب كل مريض وحده، وأكتب عليه الاسم والعنوان."
          },
          "erkl": {
            "de": "Verwechslungen beginnen beim Packen.",
            "en": "Mix-ups start at packing.",
            "ar": "الخلط بين الطلبات يبدأ عند التغليف."
          }
        },
        {
          "id": "k2",
          "rolle": "pflicht",
          "pos": 2,
          "text": {
            "de": "Kühlware in der Kühlbox mit Temperaturkontrolle transportieren.",
            "en": "Transport cold-chain goods in the cool box with temperature control.",
            "ar": "تُنقل الأدوية المبردة (Kühlware) في صندوق تبريد مع مراقبة الحرارة."
          },
          "erkl": {
            "de": "Die Kühlkette endet nicht an der Apothekentür.",
            "en": "The cold chain does not end at the pharmacy door.",
            "ar": "سلسلة التبريد (Kühlkette) لا تنتهي عند باب الصيدلية."
          }
        },
        {
          "id": "k3",
          "rolle": "pflicht",
          "pos": 3,
          "text": {
            "de": "Vor dem Losfahren prüfen: Beratung schon erfolgt, Rezept liegt vor, wo nötig? Sonst stellt pharmazeutisches Personal zu und berät dabei.",
            "en": "Check before the order leaves: counselling already done, prescription present where needed? Otherwise pharmaceutical staff deliver and counsel on the spot.",
            "ar": "قبل خروج الطلب أتحقق: هل قُدّمت النصيحة، وهل الوصفة موجودة حيث يلزم؟ وإلا فيوصله موظف صيدلاني وينصح المريض عند التسليم."
          },
          "erkl": {
            "de": "Wer zustellen darf, hängt davon ab, ob vorher beraten wurde und das Rezept vorlag (§ 17 ApBetrO). Ein Bote mit späterem Anruf des Apothekers erfüllt das nicht.",
            "en": "Who may deliver depends on whether counselling came first and the prescription was present (§ 17 ApBetrO). A courier with a later call from the pharmacist does not meet that.",
            "ar": "من يحق له التوصيل يتوقف على أن النصيحة قُدّمت مسبقاً وأن الوصفة موجودة (§ 17 ApBetrO). والسائق مع اتصال لاحق من الصيدلي لا يحقق ذلك."
          }
        },
        {
          "id": "k4",
          "rolle": "pflicht",
          "pos": 4,
          "text": {
            "de": "Nur an den Patienten oder eine berechtigte Person übergeben – nicht abstellen.",
            "en": "Hand over only to the patient or an authorised person – never leave it.",
            "ar": "أسلّم الدواء للمريض نفسه أو لشخص مخوّل فقط، ولا أتركه عند الباب."
          },
          "erkl": {
            "de": "Ein abgestellter Beutel ist keine Abgabe.",
            "en": "A bag left at the door is not dispensing.",
            "ar": "الكيس المتروك عند الباب لا يعني أن الدواء صُرف (Abgabe)."
          }
        },
        {
          "id": "k5",
          "rolle": "pflicht",
          "pos": 5,
          "text": {
            "de": "Nicht zustellbar: zurück in die Apotheke.",
            "en": "Undeliverable: back to the pharmacy.",
            "ar": "إذا لم أستطع التسليم: أعيد الدواء إلى الصيدلية."
          },
          "erkl": {
            "de": "Der sichere Ort für ein Arzneimittel ohne Empfänger ist die Apotheke.",
            "en": "The safe place for a medicine without a recipient is the pharmacy.",
            "ar": "المكان الآمن لدواء لم يستلمه أحد هو الصيدلية."
          }
        },
        {
          "id": "k6",
          "rolle": "pflicht",
          "pos": 6,
          "text": {
            "de": "Zustellung auf der Lieferliste dokumentieren.",
            "en": "Document the delivery on the delivery list.",
            "ar": "أوثق التسليم في قائمة التوصيل."
          },
          "erkl": {
            "de": "Ohne Liste kann niemand sagen, was wann bei wem ankam.",
            "en": "Without a list nobody can say what arrived where and when.",
            "ar": "دون قائمة لا يستطيع أحد أن يعرف ماذا وصل، ومتى، وإلى من."
          }
        },
        {
          "id": "f1",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Der Bote berät zu Dosierung und Wechselwirkungen.",
            "en": "The courier counsels on dosage and interactions.",
            "ar": "السائق ينصح المريض بالجرعة والتداخلات الدوائية."
          },
          "erkl": {
            "de": "Falsch: Beratung ist Aufgabe des pharmazeutischen Personals.",
            "en": "Wrong: counselling is the job of pharmaceutical staff.",
            "ar": "خطأ: النصيحة من عمل الموظفين الصيدلانيين."
          }
        },
        {
          "id": "f2",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Bei Abwesenheit die Tüte an die Tür hängen oder beim Nachbarn abgeben.",
            "en": "If nobody is home, hang the bag on the door or leave it with a neighbour.",
            "ar": "إذا لم يكن المريض في البيت: أعلّق الكيس على الباب، أو أتركه عند الجار."
          },
          "erkl": {
            "de": "Falsch: Das ist keine sichere Übergabe.",
            "en": "Wrong: that is not a safe handover.",
            "ar": "خطأ: هذا ليس تسليماً آمناً."
          }
        },
        {
          "id": "f3",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Kühlware zusammen mit der übrigen Ware in die Papiertüte.",
            "en": "Cold-chain goods into the paper bag with the rest.",
            "ar": "أضع الدواء المبرد مع باقي الأدوية في الكيس الورقي."
          },
          "erkl": {
            "de": "Falsch: Die Papiertüte hält keine 2–8 °C.",
            "en": "Wrong: a paper bag does not keep 2–8 °C.",
            "ar": "خطأ: الكيس الورقي لا يحافظ على حرارة 2–8 °C."
          }
        },
        {
          "id": "z1",
          "rolle": "fuell",
          "pos": null,
          "text": {
            "de": "Die Tour wird nach Postleitzahl gefahren.",
            "en": "The route is driven by postcode.",
            "ar": "يرتب السائق جولته حسب الرمز البريدي."
          },
          "erkl": {
            "de": "Logistik des Boten, kein Qualitätsverfahren.",
            "en": "The courier's logistics, not a quality procedure.",
            "ar": "هذا تنظيم لعمل السائق، وليس خطوة لضمان الجودة."
          }
        },
        {
          "id": "z2",
          "rolle": "fuell",
          "pos": null,
          "text": {
            "de": "Der Bote tritt freundlich auf.",
            "en": "The courier is friendly.",
            "ar": "السائق لطيف مع الناس."
          },
          "erkl": {
            "de": "Wünschenswert, aber nicht prüfbar.",
            "en": "Desirable, but not checkable.",
            "ar": "هذا أمر جيد، لكن لا يمكن فحصه."
          }
        }
      ],
      "reihenfolge_kritisch": [],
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
              "de": "Der Bote",
              "en": "The courier",
              "ar": "السائق"
            },
            "erkl": {
              "de": "Er führt einen Teil aus – freigeben kann er nicht.",
              "en": "He carries out part of it – he cannot approve it.",
              "ar": "هو ينفذ جزءاً من العمل، لكنه لا يعتمد التعليمات (Freigabe)."
            }
          },
          {
            "id": "c",
            "stufe": "falsch",
            "text": {
              "de": "Das Pflegeheim",
              "en": "The care home",
              "ar": "دار المسنين"
            },
            "erkl": {
              "de": "Das Heim ist Vertragspartner, nicht Verantwortlicher für die Verfahren der Apotheke.",
              "en": "The home is a contract partner, not responsible for the pharmacy's procedures.",
              "ar": "الدار طرف في العقد، لكنها ليست مسؤولة عن طريقة العمل في الصيدلية."
            }
          }
        ]
      },
      "wer": {
        "de": "Alle, die Botenlieferungen packen oder freigeben, und der Bote – mit Unterschrift",
        "en": "Everyone who packs or releases deliveries, and the courier – with signature",
        "ar": "كل من يغلّف طلبات التوصيل أو يوافق عليها (Freigabe)، والسائق، مع توقيعهم"
      },
      "lernpunkt": {
        "de": "Der Botendienst verlängert die Apotheke bis an die Haustür – mit allen ihren Pflichten.",
        "en": "Delivery extends the pharmacy to the front door – with all its duties.",
        "ar": "خدمة التوصيل (Botendienst) تمد الصيدلية حتى باب البيت، ومعها كل واجبات الصيدلية."
      },
      "vorfall": "v06_01"
    },
    {
      "id": "q06_02",
      "monat": 4,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/Revision/rev_ch08_10_nicht.webp",
      "quelle": "§ 17 Abs. 2 ApBetrO",
      "titel": {
        "de": "Insulin in der Papiertüte",
        "en": "Insulin in a paper bag",
        "ar": "إنسولين في كيس ورقي"
      },
      "text": {
        "de": "April. Ein Patient ruft an: Sein Insulin kam in einer normalen Papiertüte. Die SOP schreibt die Kühlbox vor – aber auf der Lieferliste war nicht zu erkennen, welche Bestellung Kühlware enthielt. Der Bote bekam nur Tüten.",
        "en": "April. A patient calls: his insulin arrived in an ordinary paper bag. The SOP requires the cool box – but the delivery list did not show which order contained cold-chain goods. The courier only received bags.",
        "ar": "أبريل. يتصل مريض ويقول: وصلني الإنسولين في كيس ورقي عادي. التعليمات تفرض صندوق التبريد، لكن قائمة التوصيل لم تكن تُظهر أي طلب فيه دواء مبرد. فاستلم السائق أكياساً عادية فقط."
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
                "de": "Sofort den Patienten anrufen: Präparat, Transportzeit und -temperatur, nächste Dosis klären, Ersatz bringen, bevor er ihn braucht. Danach SOP ergänzen: Kühlware auf der Lieferliste markieren und direkt in die Kühlbox übergeben.",
                "en": "Call the patient at once: clarify product, transport time and temperature, next dose, bring a replacement before he needs it. Then amend the SOP: mark cold-chain goods on the delivery list and hand them straight into the cool box.",
                "ar": "أتصل بالمريض فوراً: أتحقق من المنتج، ومدة النقل وحرارته، وموعد الجرعة التالية، وأوصل بديلاً قبل أن يحتاجه. ثم أضيف إلى التعليمات: يُعلَّم الدواء المبرد على قائمة التوصيل ويوضع مباشرة في صندوق التبريد."
              },
              "erkl": {
                "de": "Zuerst der Patient: Das Insulin bei ihm ist von unklarer Qualität. Dann die Ursache: Die Regel stimmte, die Übergabe zwischen Packen und Bote nicht.",
                "en": "The patient first: the insulin he has is of unclear quality. Then the cause: the rule was right, the hand-over between packing and courier was not.",
                "ar": "المريض أولاً: الإنسولين الذي عنده جودته غير مؤكدة. ثم السبب: القاعدة كانت صحيحة، لكن المشكلة في انتقال الطلب من الموظف الذي يغلف إلى السائق."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Das Insulin sofort ersetzen und sich beim Patienten entschuldigen.",
                "en": "Replace the insulin at once and apologise to the patient.",
                "ar": "أرسل إنسولين جديداً فوراً، وأعتذر للمريض."
              },
              "erkl": {
                "de": "Richtig für den Patienten – nächste Woche passiert es wieder.",
                "en": "Right for the patient – but it will happen again next week.",
                "ar": "هذا صحيح لهذا المريض، لكن الخطأ نفسه سيتكرر في الأسبوع القادم."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Kühlware nicht mehr ausliefern.",
                "en": "Stop delivering cold-chain goods.",
                "ar": "نتوقف عن توصيل الأدوية المبردة (Kühlware)."
              },
              "erkl": {
                "de": "Kühlware darf ausgeliefert werden, wenn die Kühlkette gesichert ist.",
                "en": "Cold-chain goods may be delivered if the cold chain is ensured.",
                "ar": "يجوز توصيل الأدوية المبردة (Kühlware) إذا كانت سلسلة التبريد (Kühlkette) مضمونة."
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
                "de": "Alle, die Botenlieferungen packen – und der Bote.",
                "en": "Everyone who packs deliveries – and the courier.",
                "ar": "كل من يغلّف طلبات التوصيل، والسائق."
              },
              "erkl": {
                "de": "Der Fehler entstand zwischen diesen beiden.",
                "en": "The error happened between these two.",
                "ar": "الخطأ حدث بين هذين الطرفين."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Nur der Bote.",
                "en": "Only the courier.",
                "ar": "السائق فقط."
              },
              "erkl": {
                "de": "Der Bote konnte nicht wissen, was in der Tüte war.",
                "en": "The courier could not know what was in the bag.",
                "ar": "السائق لم يكن يستطيع أن يعرف ماذا في الكيس."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Das ganze Team.",
                "en": "The whole team.",
                "ar": "الفريق كله."
              },
              "erkl": {
                "de": "Wer nie packt, braucht die Unterweisung nicht.",
                "en": "Those who never pack do not need the training.",
                "ar": "من لا يغلف الطلبات أبداً لا يحتاج إلى هذا التدريب (Unterweisung)."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Eine gute Regel scheitert an einer schlechten Übergabe.",
        "en": "A good rule fails at a poor hand-over.",
        "ar": "القاعدة الجيدة تفشل إذا لم يكن انتقال العمل بين الأشخاص واضحاً."
      },
      "vorfall": null
    },
    {
      "id": "q06_03",
      "monat": 6,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/Revision/rev_ch08_11_nicht.webp",
      "quelle": "§ 17 Abs. 2 ApBetrO",
      "titel": {
        "de": "„Das machen wir immer so“",
        "en": "\"We always do it like this\"",
        "ar": "«هكذا نفعل دائماً»"
      },
      "text": {
        "de": "Juni. Der Bote kennt die SOP. Trotzdem hängt er die Tüte an die Türklinke: Der Patient hatte ihn darum gebeten – „das machen wir immer so“.",
        "en": "June. The courier knows the SOP. Still he hangs the bag on the door handle: the patient had asked him to – \"we always do it like this\".",
        "ar": "يونيو. السائق يعرف التعليمات، ومع ذلك يعلّق الكيس على مقبض الباب، لأن المريض طلب منه ذلك وقال: «هكذا نفعل دائماً»."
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
                "de": "Nichts. Die SOP ist richtig. Mit dem Patienten wird eine sichere Alternative vereinbart (Lieferzeitfenster oder Abholung).",
                "en": "Nothing. The SOP is right. A safe alternative is agreed with the patient (delivery window or pick-up).",
                "ar": "لا شيء. التعليمات صحيحة. نتفق مع المريض على حل آمن آخر (موعد توصيل محدد، أو أن يستلم الدواء من الصيدلية)."
              },
              "erkl": {
                "de": "Ein Patientenwunsch ändert keine Sicherheitsregel. Er ändert nur, wie man sie erfüllt.",
                "en": "A patient's wish does not change a safety rule. It only changes how it is met.",
                "ar": "رغبة المريض لا تغيّر قاعدة أمان، بل تغير فقط طريقة تطبيقها."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Die SOP um eine Ausnahme ergänzen: Abstellen auf Wunsch des Patienten erlaubt.",
                "en": "Add an exception to the SOP: leaving at the patient's request is allowed.",
                "ar": "أضيف استثناءً إلى التعليمات: يجوز ترك الدواء عند الباب إذا طلب المريض ذلك."
              },
              "erkl": {
                "de": "Damit wird die unsichere Übergabe zur Regel.",
                "en": "This turns the unsafe hand-over into the rule.",
                "ar": "بهذا يصبح التسليم غير الآمن هو القاعدة."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Diesen Patienten nicht mehr beliefern.",
                "en": "Stop delivering to this patient.",
                "ar": "نتوقف عن التوصيل لهذا المريض."
              },
              "erkl": {
                "de": "Strafe statt Lösung – und der Patient bleibt ohne Versorgung.",
                "en": "Punishment instead of a solution – and the patient goes without medicines.",
                "ar": "هذا عقاب لا حل، والمريض يبقى دون دوائه."
              }
            }
          ]
        },
        {
          "key": "wer",
          "frage": {
            "de": "Was braucht der Bote?",
            "en": "What does the courier need?",
            "ar": "ماذا يحتاج السائق؟"
          },
          "optionen": [
            {
              "id": "a",
              "stufe": "richtig",
              "text": {
                "de": "Ein kurzes Gespräch: Die SOP gilt auch, wenn der Patient etwas anderes wünscht. Keine neue Unterweisung.",
                "en": "A short talk: the SOP applies even when the patient wants something else. No new training.",
                "ar": "حديثاً قصيراً: التعليمات تبقى سارية حتى لو طلب المريض شيئاً آخر. دون تدريب (Unterweisung) جديد."
              },
              "erkl": {
                "de": "Er kennt die Regel. Ihm fehlte nur die Rückendeckung, Nein zu sagen.",
                "en": "He knows the rule. He only lacked the backing to say no.",
                "ar": "هو يعرف القاعدة. لكنه كان يحتاج إلى من يدعمه ليقول للمريض «لا»."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Eine neue Unterweisung mit Unterschrift.",
                "en": "New signed training.",
                "ar": "تدريب (Unterweisung) جديد مع توقيع."
              },
              "erkl": {
                "de": "Er wurde schon unterwiesen. Eine zweite Unterschrift ändert nichts.",
                "en": "He has already been trained. A second signature changes nothing.",
                "ar": "هو تدرب من قبل، وتوقيع ثانٍ لن يغير شيئاً."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Eine Abmahnung.",
                "en": "A formal warning.",
                "ar": "إنذار رسمي."
              },
              "erkl": {
                "de": "Er wollte dem Patienten helfen. Erst klären, dann bewerten.",
                "en": "He wanted to help the patient. Clarify first, then judge.",
                "ar": "هو أراد أن يساعد المريض. أولاً أفهم ما حدث، ثم أحكم."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Wenn die Regel stimmt und jemand sie bricht, braucht es ein Gespräch – keine neue Regel.",
        "en": "When the rule is right and someone breaks it, a conversation is needed – not a new rule.",
        "ar": "إذا كانت القاعدة صحيحة وخالفها أحد، فالمطلوب حديث معه، لا قاعدة جديدة."
      },
      "vorfall": null
    },
    {
      "id": "q06_04",
      "monat": 9,
      "typ": "baukasten",
      "profil": "immer",
      "img": "assets/QMS/qms_bk_stellen.webp",
      "quelle": "§ 34 ApBetrO · § 12a ApoG",
      "titel": {
        "de": "Die Stell-SOP für das Pflegeheim",
        "en": "The dose-preparation SOP for the care home",
        "ar": "تعليمات تجهيز علب الأدوية لدار المسنين"
      },
      "text": {
        "de": "September. Ab Oktober versorgt die Apotheke ein Pflegeheim mit vierzig Bewohnern. Die Wochendosetten werden in der Apotheke von Hand gestellt. Du baust das Verfahren.",
        "en": "September. From October the pharmacy supplies a care home with forty residents. Weekly dosette boxes are filled by hand in the pharmacy. You build the procedure.",
        "ar": "سبتمبر. من أكتوبر ستزود الصيدلية دار مسنين يسكن فيها أربعون شخصاً. وعلب الأدوية الأسبوعية تُجهَّز في الصيدلية باليد. سأكتب طريقة العمل."
      },
      "karten": [
        {
          "id": "k1",
          "rolle": "pflicht",
          "pos": 1,
          "text": {
            "de": "Grundlage für jeden Bewohner: aktueller Medikationsplan nach ärztlicher Verordnung.",
            "en": "Basis for each resident: current medication plan as prescribed.",
            "ar": "الأساس لكل مقيم: خطة أدوية حديثة (Medikationsplan) حسب وصفة الطبيب."
          },
          "erkl": {
            "de": "Ohne aktuellen Plan wird nach Gedächtnis gestellt.",
            "en": "Without a current plan, filling is done from memory.",
            "ar": "دون خطة حديثة، تُجهَّز العلب من الذاكرة."
          }
        },
        {
          "id": "k2",
          "rolle": "pflicht",
          "pos": 2,
          "text": {
            "de": "Prüfung durch den Apotheker vor dem Stellen: Dosierung, Doppelverordnung, Wechselwirkungen.",
            "en": "Check by the pharmacist before filling: dosage, duplicate prescriptions, interactions.",
            "ar": "قبل التجهيز يراجع الصيدلي: الجرعات، والأدوية المكررة، والتداخلات الدوائية."
          },
          "erkl": {
            "de": "Wer erst nach dem Stellen prüft, stellt im Zweifel alles zweimal.",
            "en": "Checking only after filling means filling everything twice if in doubt.",
            "ar": "من يراجع بعد التجهيز، قد يضطر إلى تجهيز كل شيء من جديد إذا وجد خطأ."
          }
        },
        {
          "id": "k3",
          "rolle": "pflicht",
          "pos": 3,
          "text": {
            "de": "Stellen in einem ruhigen, abgetrennten Bereich, mit Handschuhen und Pinzette.",
            "en": "Fill in a quiet, separate area, with gloves and tweezers.",
            "ar": "التجهيز في مكان هادئ ومنفصل، مع قفازات وملقط."
          },
          "erkl": {
            "de": "Unterbrechungen sind die häufigste Fehlerquelle beim Stellen.",
            "en": "Interruptions are the most common source of filling errors.",
            "ar": "المقاطعة أثناء العمل هي أكثر سبب للأخطاء في تجهيز الأدوية."
          }
        },
        {
          "id": "k4",
          "rolle": "pflicht",
          "pos": 4,
          "text": {
            "de": "Jede Dosette kennzeichnen: Bewohner, Einnahmezeit, Arzneimittel, Charge und Verfall.",
            "en": "Label every dosette box: resident, time of intake, medicine, batch and expiry.",
            "ar": "أكتب على كل علبة: اسم المقيم، ووقت تناول الدواء، واسم الدواء، ورقم التشغيلة (Charge)، وتاريخ انتهاء الصلاحية."
          },
          "erkl": {
            "de": "Ohne Kennzeichnung ist die Dosette im Heim nicht zuzuordnen.",
            "en": "Without a label, nobody in the home can tell whose dosette box it is.",
            "ar": "دون هذه المعلومات، لا يعرف أحد في الدار لمن هذه العلبة."
          }
        },
        {
          "id": "k5",
          "rolle": "pflicht",
          "pos": 5,
          "text": {
            "de": "Kontrolle durch eine zweite Person, Freigabe durch den Apotheker.",
            "en": "Check by a second person, release by the pharmacist.",
            "ar": "شخص ثانٍ يراجع العلب، والصيدلي يوافق عليها (Freigabe)."
          },
          "erkl": {
            "de": "Vier Augen sehen, was zwei nach einer Stunde Stellen übersehen.",
            "en": "Four eyes see what two miss after an hour of filling.",
            "ar": "العين الثانية ترى ما لا تراه العين الأولى بعد ساعة من التجهيز."
          }
        },
        {
          "id": "k6",
          "rolle": "pflicht",
          "pos": 6,
          "text": {
            "de": "Dokumentieren: wer gestellt, wer kontrolliert, welche Chargen.",
            "en": "Document: who filled, who checked, which batches.",
            "ar": "أوثق: من جهّز، ومن راجع، وأي أرقام تشغيلات (Charge) استُعملت."
          },
          "erkl": {
            "de": "Nur so lässt sich ein Rückruf bis zum Bewohner verfolgen.",
            "en": "Only then can a recall be traced to the resident.",
            "ar": "بهذا فقط نستطيع إذا سُحب (Rückruf) دواء من السوق أن نعرف أي مقيم أخذه."
          }
        },
        {
          "id": "f1",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Zur Zeitersparnis Tabletten für mehrere Wochen vorab ausblistern und lose lagern.",
            "en": "To save time, unblister tablets for several weeks in advance and store them loose.",
            "ar": "لتوفير الوقت، أُخرج الأقراص من شرائطها لعدة أسابيع مقدماً، وأحفظها مفكوكة."
          },
          "erkl": {
            "de": "Falsch: Lose Tabletten verlieren Schutz und Identität.",
            "en": "Wrong: loose tablets lose protection and identity.",
            "ar": "خطأ: الأقراص المفكوكة تفقد حمايتها، ولا يعود ممكناً معرفة ما هي بالتأكيد."
          }
        },
        {
          "id": "f2",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Dosisänderungen telefonisch von der Pflegekraft übernehmen und sofort stellen.",
            "en": "Take dose changes by phone from the nurse and fill them right away.",
            "ar": "أقبل تغيير الجرعة من الممرضة بالهاتف، وأجهزها فوراً."
          },
          "erkl": {
            "de": "Falsch: Änderungen brauchen die ärztliche Verordnung, nicht eine Zuruf-Kette.",
            "en": "Wrong: changes need the doctor's prescription, not a phone chain.",
            "ar": "خطأ: تغيير الجرعة يحتاج إلى وصفة من الطبيب، لا إلى رسالة تنتقل من شخص إلى آخر."
          }
        },
        {
          "id": "f3",
          "rolle": "falle",
          "pos": null,
          "text": {
            "de": "Bei viel Arbeit stellt die PKA.",
            "en": "When it is busy, the PKA fills.",
            "ar": "إذا كان العمل كثيراً، يجهز موظف PKA العلب."
          },
          "erkl": {
            "de": "Falsch: Stellen ist pharmazeutische Tätigkeit.",
            "en": "Wrong: filling is a pharmaceutical activity.",
            "ar": "خطأ: تجهيز الأدوية عمل صيدلاني."
          }
        },
        {
          "id": "z1",
          "rolle": "fuell",
          "pos": null,
          "text": {
            "de": "Das Heim liegt fünf Minuten entfernt.",
            "en": "The home is five minutes away.",
            "ar": "الدار على بعد خمس دقائق من الصيدلية."
          },
          "erkl": {
            "de": "Eine Tatsache, kein Verfahrensschritt.",
            "en": "A fact, not a procedural step.",
            "ar": "هذه معلومة، وليست خطوة في طريقة العمل."
          }
        },
        {
          "id": "z2",
          "rolle": "fuell",
          "pos": null,
          "text": {
            "de": "Wir arbeiten vertrauensvoll mit dem Heim zusammen.",
            "en": "We have a relationship of trust with the home.",
            "ar": "نتعاون مع الدار بثقة متبادلة."
          },
          "erkl": {
            "de": "Leitbild, nicht SOP.",
            "en": "Mission statement, not SOP.",
            "ar": "هذا شعار، وليس تعليمات عمل."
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
              "de": "Der Bote",
              "en": "The courier",
              "ar": "السائق"
            },
            "erkl": {
              "de": "Er führt einen Teil aus – freigeben kann er nicht.",
              "en": "He carries out part of it – he cannot approve it.",
              "ar": "هو ينفذ جزءاً من العمل، لكنه لا يعتمد التعليمات (Freigabe)."
            }
          },
          {
            "id": "c",
            "stufe": "falsch",
            "text": {
              "de": "Das Pflegeheim",
              "en": "The care home",
              "ar": "دار المسنين"
            },
            "erkl": {
              "de": "Das Heim ist Vertragspartner, nicht Verantwortlicher für die Verfahren der Apotheke.",
              "en": "The home is a contract partner, not responsible for the pharmacy's procedures.",
              "ar": "الدار طرف في العقد، لكنها ليست مسؤولة عن طريقة العمل في الصيدلية."
            }
          }
        ]
      },
      "wer": {
        "de": "Alle, die für das Heim stellen oder kontrollieren – mit Unterschrift",
        "en": "Everyone who fills or checks for the home – with signature",
        "ar": "كل من يجهز العلب للدار أو يراجعها، مع توقيعهم"
      },
      "lernpunkt": {
        "de": "Erst prüfen, dann stellen – und jede Dosette muss sagen, was in ihr ist.",
        "en": "Check first, then fill – and every dosette box must say what is in it.",
        "ar": "المراجعة أولاً ثم التجهيز، وكل علبة يجب أن يكون مكتوباً عليها ما فيها."
      },
      "vorfall": "v06_02"
    },
    {
      "id": "q06_05",
      "monat": 11,
      "typ": "ereignis",
      "profil": "immer",
      "img": "assets/Revision/rev_ch08_15_nicht.webp",
      "quelle": "§ 34 ApBetrO · § 2a ApBetrO",
      "titel": {
        "de": "„Wie letzte Woche“",
        "en": "\"Same as last week\"",
        "ar": "«كما في الأسبوع الماضي»"
      },
      "text": {
        "de": "November. Für einen Bewohner fehlt der aktuelle Medikationsplan. Gestellt wurde trotzdem – „wie letzte Woche“. Die Dosetten sind nicht gekennzeichnet.",
        "en": "November. The current medication plan for one resident is missing. The dosette boxes were filled anyway – \"same as last week\". They are not labelled.",
        "ar": "نوفمبر. أحد المقيمين ليست له خطة أدوية حديثة. ومع ذلك جُهزت علبه «كما في الأسبوع الماضي». ولم يُكتب على العلب شيء."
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
                "de": "Die Dosetten sperren und nach aktuellem Plan neu stellen, als Fehler dokumentieren, Ursache klären, und die SOP ergänzen: Ohne aktuellen Plan wird nicht gestellt, sondern beim Heim nachgefordert.",
                "en": "Hold the dose boxes and refill them from the current plan, document it as an error, find the cause, and amend the SOP: without a current plan nothing is filled; the plan is requested from the home.",
                "ar": "أوقف العلب (Dosetten) وأجهزها من جديد حسب الخطة الحديثة، وأوثق ما حدث على أنه خطأ، وأبحث عن السبب، وأضيف إلى التعليمات: إذا لم تكن هناك خطة حديثة فلا نجهز العلب، بل نطلب الخطة من الدار."
              },
              "erkl": {
                "de": "Ein Fehler ohne Ursachenanalyse wiederholt sich. Die SOP muss sagen, was passiert, wenn der Plan fehlt.",
                "en": "An error without root-cause analysis will happen again. The SOP must say what happens when the plan is missing.",
                "ar": "الخطأ الذي لا نبحث عن سببه يتكرر. والتعليمات يجب أن تقول ماذا نفعل إذا لم تصل الخطة."
              }
            },
            {
              "id": "b",
              "stufe": "teil",
              "text": {
                "de": "Die Dosetten neu stellen und kennzeichnen.",
                "en": "Refill and label the dosette boxes.",
                "ar": "أجهز العلب من جديد، وأكتب عليها المعلومات."
              },
              "erkl": {
                "de": "Der Bewohner ist geschützt – der nächste fehlende Plan nicht.",
                "en": "The resident is protected – the next missing plan is not.",
                "ar": "هذا المقيم صار في أمان، لكن الخطة الناقصة القادمة ستسبب المشكلة نفسها."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Dem Heim schreiben, es solle die Pläne pünktlicher schicken.",
                "en": "Write to the home to send the plans on time.",
                "ar": "أكتب إلى الدار أن ترسل الخطط في موعدها."
              },
              "erkl": {
                "de": "Das Heim hat einen Teil der Ursache – gestellt hat aber die Apotheke.",
                "en": "The home is part of the cause – but the pharmacy did the filling.",
                "ar": "الدار تتحمل جزءاً من السبب، لكن الصيدلية هي التي جهزت العلب."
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
                "de": "Alle, die für das Heim stellen oder kontrollieren.",
                "en": "Everyone who fills or checks for the home.",
                "ar": "كل من يجهز العلب للدار أو يراجعها."
              },
              "erkl": {
                "de": "Jeder von ihnen kann am nächsten Montag vor einem fehlenden Plan stehen.",
                "en": "Any of them may face a missing plan next Monday.",
                "ar": "أي واحد منهم قد يجد نفسه يوم الاثنين القادم أمام خطة ناقصة."
              }
            },
            {
              "id": "b",
              "stufe": "falsch",
              "text": {
                "de": "Nur wer an diesem Tag gestellt hat.",
                "en": "Only the person who filled that day.",
                "ar": "من جهّز العلب في ذلك اليوم فقط."
              },
              "erkl": {
                "de": "Die Lücke ist im Verfahren, nicht in einer Person.",
                "en": "The gap is in the procedure, not in one person.",
                "ar": "المشكلة في طريقة العمل، لا في شخص واحد."
              }
            },
            {
              "id": "c",
              "stufe": "falsch",
              "text": {
                "de": "Die Pflegekräfte des Heims.",
                "en": "The home's nursing staff.",
                "ar": "الممرضون في الدار."
              },
              "erkl": {
                "de": "Sie arbeiten nicht nach der SOP der Apotheke.",
                "en": "They do not work by the pharmacy's SOP.",
                "ar": "هم لا يعملون حسب تعليمات الصيدلية."
              }
            }
          ]
        }
      ],
      "lernpunkt": {
        "de": "Ein Fehler wird erst dann nützlich, wenn er dokumentiert und seine Ursache behoben ist.",
        "en": "An error only becomes useful once it is documented and its cause removed.",
        "ar": "الخطأ لا يصبح مفيداً إلا إذا وثقناه وعالجنا سببه."
      },
      "vorfall": null
    }
  ],
  "vorfaelle": [
    {
      "id": "v06_01",
      "img": "assets/QMS/qms_vf_ch06_01.webp",
      "ausloeser": {
        "ereignis": "q06_01",
        "karten_fehlend": [
          "k3"
        ]
      },
      "titel": {
        "de": "August: doppelt eingenommen",
        "en": "August: taken twice",
        "ar": "أغسطس: الجرعة مرتين"
      },
      "text": {
        "de": "Ein Patient bekommt ein neues Antikoagulans per Bote, zum ersten Mal, ohne Beratung. Er nimmt es morgens und abends statt einmal täglich. Nach einer Woche blutet sein Zahnfleisch.",
        "en": "A patient receives a new anticoagulant by courier, for the first time, without counselling. He takes it morning and evening instead of once a day. After a week his gums bleed.",
        "ar": "مريض يستلم مع السائق دواءً جديداً لتمييع الدم، لأول مرة، دون أن ينصحه أحد. فيأخذه صباحاً ومساءً بدل مرة واحدة في اليوم. وبعد أسبوع تبدأ لثته بالنزيف."
      },
      "text_ok": {
        "de": "Ein Patient bekommt ein neues Antikoagulans per Bote. Vorher ruft ihn die Apotheke an und erklärt: einmal täglich. Er nimmt es richtig.",
        "en": "A patient receives a new anticoagulant by courier. Beforehand the pharmacy calls him and explains: once a day. He takes it correctly.",
        "ar": "مريض يستلم مع السائق دواءً جديداً لتمييع الدم. وقبل التوصيل تتصل به الصيدلية وتشرح له: مرة واحدة في اليوم. فيأخذه بشكل صحيح."
      }
    },
    {
      "id": "v06_02",
      "img": "assets/QMS/qms_vf_ch06_02.webp",
      "ausloeser": {
        "ereignis": "q06_04",
        "karten_fehlend": [
          "k2"
        ]
      },
      "titel": {
        "de": "Januar: der Sturz im Heim",
        "en": "January: the fall in the home",
        "ar": "يناير: السقوط في الدار"
      },
      "text": {
        "de": "Zwei Ärzte haben einem Bewohner je ein müde machendes Mittel verordnet. Niemand hat vor dem Stellen geprüft. Nachts stürzt er auf dem Weg ins Bad.",
        "en": "Two doctors each prescribed a resident a sedating medicine. Nobody checked before filling. At night he falls on his way to the bathroom.",
        "ar": "طبيبان مختلفان وصف كل منهما لأحد المقيمين دواءً يسبب النعاس. ولم يراجع أحد الأدوية قبل التجهيز. وفي الليل يسقط المقيم وهو في طريقه إلى الحمام."
      },
      "text_ok": {
        "de": "Zwei Ärzte haben einem Bewohner je ein müde machendes Mittel verordnet. Bei der Prüfung vor dem Stellen fällt es auf; ein Arzt setzt eines ab.",
        "en": "Two doctors each prescribed a resident a sedating medicine. The check before filling catches it; one doctor stops one of them.",
        "ar": "طبيبان مختلفان وصف كل منهما لأحد المقيمين دواءً يسبب النعاس. المراجعة قبل التجهيز تكشف ذلك، فيوقف أحد الطبيبين دواءه."
      }
    }
  ]
};
