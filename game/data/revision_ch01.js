/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["revision_ch01"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
window.PCRevisionChapters=window.PCRevisionChapters||{};
window.PCRevisionChapters.ch01=[
  {
    "id": "ch01_01",
    "ch": "ch01",
    "bereich": 10,
    "typ": "recht",
    "star": true,
    "gewicht": "S",
    "profil": "immer",
    "beleg": "revision",
    "titel": {
      "de": "Betriebserlaubnis",
      "en": "Operating licence",
      "ar": "رخصة التشغيل"
    },
    "frage": {
      "de": "Liegt die Betriebserlaubnis vor, und stimmt sie mit der aktuellen Anschrift und dem Erlaubnisinhaber überein?",
      "en": "Is the operating licence on file, and does it match the current address and licence holder?",
      "ar": "هل أجد رخصة تشغيل الصيدلية، وهي تطابق العنوان الحالي واسم صاحب الرخصة؟"
    },
    "stateText": {
      "voll": {
        "de": "Erstes Blatt im Revisionsordner: die Erlaubnis mit Behördenstempel, Anschrift wie an der Tür.",
        "en": "First page of the inspection folder: the licence with the authority's stamp, address matching the door.",
        "ar": "أول ورقة في ملف التفتيش (Revisionsordner): الرخصة بختم السلطة (Aufsichtsbehörde)، والعنوان عليها هو العنوان على باب الصيدلية."
      },
      "teil": {
        "de": "Die Erlaubnis liegt vor, trägt aber noch die alte Anschrift vor dem Umzug.",
        "en": "The licence is there but still shows the old address from before the move.",
        "ar": "الرخصة موجودة، لكن العنوان عليها قديم، من قبل انتقال الصيدلية."
      },
      "nicht": {
        "de": "Der Platz im Ordner ist leer.",
        "en": "Its place in the folder is empty.",
        "ar": "أفتح الملف فأجد مكانها فارغاً."
      }
    },
    "korrektur": {
      "text": {
        "de": "Sofort mit der Behörde klären, ob die Erlaubnis den jetzigen Standort umfasst. Fehlt nur das Blatt, beglaubigte Kopie anfordern und ablegen; gilt die Erlaubnis nur für die alte Anschrift, ist das kein Ablagefehler, sondern eine Frage der Erlaubnis selbst (§ 1 ApoG).",
        "en": "Clarify with the authority at once whether the licence covers the current site. If only the sheet is missing, request and file a certified copy; if the licence covers only the old address, that is not a filing error but a question of the licence itself (§ 1 ApoG).",
        "ar": "أتحقق فوراً مع السلطة (Aufsichtsbehörde) هل تشمل الرخصة الموقع الحالي. إن كانت الورقة وحدها مفقودة أطلب نسخة مطابقة وأحفظها؛ وإن كانت الرخصة للعنوان القديم فقط فهذا ليس خطأ في الحفظ، بل مسألة في الرخصة نفسها (§ 1 ApoG)."
      },
      "wer": "inhaber",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Die Erlaubnis liegt beim Inhaber zu Hause – alle wissen, dass es sie gibt.",
      "en": "The licence is at the owner's home – everyone knows it exists.",
      "ar": "الرخصة عند المالك في البيت، وكلنا نعرف أنها موجودة."
    },
    "inspektor": {
      "de": "Das ist das Erste, was ich bei jeder Besichtigung verlange. Auf welcher Grundlage arbeitet diese Apotheke heute?",
      "en": "It's the first thing I ask for at every inspection. On what basis is this pharmacy operating today?",
      "ar": "أول ما أطلبه في كل تفتيش هو هذه الورقة. على أي أساس تعمل هذه الصيدلية اليوم؟"
    }
  },
  {
    "id": "ch01_02",
    "ch": "ch01",
    "bereich": 1,
    "typ": "recht",
    "star": true,
    "gewicht": "S",
    "profil": "immer",
    "beleg": "revision",
    "titel": {
      "de": "Approbation des Erlaubnisinhabers",
      "en": "Licence holder's registration",
      "ar": "شهادة مزاولة المهنة (Approbation) لصاحب الرخصة"
    },
    "frage": {
      "de": "Liegt eine Kopie der Approbationsurkunde des Erlaubnisinhabers im Revisionsordner?",
      "en": "Is a copy of the licence holder's registration certificate in the inspection folder?",
      "ar": "هل نسخة شهادة مزاولة المهنة (Approbation) لصاحب الرخصة في ملف التفتيش (Revisionsordner)؟"
    },
    "stateText": {
      "voll": {
        "de": "Kopie im Revisionsordner, direkt hinter der Betriebserlaubnis.",
        "en": "Copy in the inspection folder, right behind the licence.",
        "ar": "النسخة في ملف التفتيش (Revisionsordner) خلف الرخصة مباشرة."
      },
      "teil": {
        "de": "Die Kopie steckt im Personalordner zwischen den Mitarbeiterunterlagen; die Vertretung weiß das nicht.",
        "en": "The copy is in the staff folder among employee papers; the deputy doesn't know.",
        "ar": "النسخة في ملف الموظفين بين أوراق العاملين، والنائب (Vertretung) لا يعرف أنها هناك."
      },
      "nicht": {
        "de": "In keinem Ordner eine Kopie.",
        "en": "No copy in any folder.",
        "ar": "لا نسخة في أي ملف."
      }
    },
    "korrektur": {
      "text": {
        "de": "Urkunde kopieren und im Revisionsordner ablegen.",
        "en": "Copy the certificate and file it in the inspection folder.",
        "ar": "أنسخ الشهادة وأضعها في ملف التفتيش (Revisionsordner)."
      },
      "wer": "leitung",
      "frist": "1w"
    },
    "fehlgriff": {
      "de": "Hauptsache, sie liegt irgendwo in einem Ordner.",
      "en": "As long as it's in some folder, it's fine.",
      "ar": "المهم أنها موجودة في أي ملف."
    },
    "inspektor": {
      "de": "Wenn der Leiter fehlt, öffnet die Vertretung mir diesen Ordner. Hätte sie die Urkunde gefunden?",
      "en": "When the manager is absent, the deputy opens this folder for me. Would they have found it?",
      "ar": "في غياب المدير، نائبه (Vertretung) هو من يفتح لي هذا الملف. هل كان سيجدها؟"
    }
  },
  {
    "id": "ch01_03",
    "ch": "ch01",
    "bereich": 1,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "filiale",
    "beleg": "revision",
    "titel": {
      "de": "Verantwortlicher Apotheker der Filiale",
      "en": "Responsible pharmacist of the branch",
      "ar": "الصيدلي المسؤول عن الفرع"
    },
    "frage": {
      "de": "Ist der verantwortliche Apotheker dieser Filiale der Behörde angezeigt, und liegt die Anzeige vor?",
      "en": "Has the responsible pharmacist of this branch been notified to the authority, and is the notification on file?",
      "ar": "هل اسم الصيدلي المسؤول عن هذا الفرع مُبلَّغ للسلطة (Aufsichtsbehörde)، والإبلاغ محفوظ؟"
    },
    "stateText": {
      "voll": {
        "de": "Anzeige mit Eingangsstempel der Behörde, auf den aktuellen Filialleiter.",
        "en": "Notification with the authority's receipt stamp, naming the current branch manager.",
        "ar": "خطاب الإبلاغ باسم المسؤول الحالي، وعليه ختم استلام السلطة (Aufsichtsbehörde)."
      },
      "teil": {
        "de": "Die Anzeige liegt vor, nennt aber noch den früheren Filialleiter.",
        "en": "The notification is there but still names the previous branch manager.",
        "ar": "الخطاب محفوظ، لكن الاسم فيه اسم المسؤول السابق."
      },
      "nicht": {
        "de": "Keine Anzeige.",
        "en": "No notification.",
        "ar": "لا خطاب."
      }
    },
    "korrektur": {
      "text": {
        "de": "Aktuellen verantwortlichen Apotheker schriftlich anzeigen und die Anzeige ablegen.",
        "en": "Notify the current responsible pharmacist in writing and file the notification.",
        "ar": "أبلغ السلطة كتابياً باسم المسؤول الحالي وأحفظ الإبلاغ."
      },
      "wer": "inhaber",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Ein Wechsel des Filialleiters ist eine interne Angelegenheit.",
      "en": "A change of branch manager is an internal matter.",
      "ar": "تغيير المسؤول عن الفرع شأن داخلي بين صاحب الرخصة والصيدلي."
    },
    "inspektor": {
      "de": "Wer ist laut unseren Akten für diese Filiale verantwortlich? Nicht die Person vor mir.",
      "en": "Who is responsible for this branch according to our records? Not the person in front of me.",
      "ar": "من المسؤول عن هذا الفرع في سجلاتنا؟ ليس الشخص الذي يقف أمامي."
    }
  },
  {
    "id": "ch01_04",
    "ch": "ch01",
    "bereich": 2,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "revision",
    "titel": {
      "de": "Lageplan der Apotheke",
      "en": "Floor plan of the pharmacy",
      "ar": "مخطط الصيدلية"
    },
    "frage": {
      "de": "Ist der Lageplan von der Behörde abgezeichnet, und stimmt er Raum für Raum mit der Wirklichkeit überein?",
      "en": "Is the floor plan endorsed by the authority, and does it match reality room by room?",
      "ar": "هل مخطط الصيدلية (Lageplan) مختوم من السلطة (Aufsichtsbehörde)، ويطابق الواقع غرفة غرفة؟"
    },
    "stateText": {
      "voll": {
        "de": "Plan und Wirklichkeit stimmen überein.",
        "en": "Plan and reality match.",
        "ar": "لا فرق بين المخطط والواقع."
      },
      "teil": {
        "de": "Ein Kellerraum heißt im Plan „Technikraum“ – tatsächlich lagern dort Arzneimittel.",
        "en": "A cellar room is labelled “technical room” on the plan – medicines are actually stored there.",
        "ar": "غرفة في القبو مكتوب عليها في المخطط «غرفة تقنية»، وهي في الواقع مخزن أدوية."
      },
      "nicht": {
        "de": "Es gibt keinen Lageplan.",
        "en": "There is no floor plan.",
        "ar": "لا مخطط أصلاً."
      }
    },
    "korrektur": {
      "text": {
        "de": "Änderung der Behörde anzeigen, abgezeichneten Plan anfordern, bis dahin dort keine Arzneimittel lagern.",
        "en": "Notify the authority, request an endorsed plan, store no medicines there until then.",
        "ar": "أبلغ السلطة (Aufsichtsbehörde) بالتغيير، وأطلب ختماً على المخطط المحدَّث، ولا أخزّن أدوية في الغرفة حتى يصل."
      },
      "wer": "inhaber",
      "frist": "2w"
    },
    "fehlgriff": {
      "de": "Ein Lagerwechsel innerhalb desselben Gebäudes ist Organisation, keine Anzeige nötig.",
      "en": "Moving storage within the same building is internal organisation; no notification needed.",
      "ar": "نقل المخزن إلى غرفة أخرى داخل المبنى نفسه تنظيم داخلي لا يحتاج إبلاغاً."
    },
    "inspektor": {
      "de": "Am Ende der Niederschrift erklärt der Leiter, dass er keine weiteren Räume nutzt. Dieser Raum ist nicht aufgeführt.",
      "en": "At the end of the record the manager declares he uses no other rooms. This room isn't listed.",
      "ar": "في آخر المحضر (Niederschrift) يوقّع المدير أنه لا يستعمل غرفاً غير المذكورة. هذه الغرفة ليست مذكورة."
    }
  },
  {
    "id": "ch01_05",
    "ch": "ch01",
    "bereich": 10,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "revision",
    "titel": {
      "de": "BtM-Nummer",
      "en": "Narcotics number",
      "ar": "رقم المواد المخدّرة (BtM)"
    },
    "frage": {
      "de": "Ist die BtM-Nummer der Apotheke beim BfArM bekannt, notiert und identisch mit der auf den Lieferscheinen?",
      "en": "Is the pharmacy's BfArM narcotics number known, recorded and identical to the one on delivery notes?",
      "ar": "هل رقم الصيدلية لدى BfArM للتعامل بالمواد المخدّرة (BtM-Nummer) معروف ومسجّل، ويطابق ما على إيصالات التسليم (Lieferschein)؟"
    },
    "stateText": {
      "voll": {
        "de": "Die Nummer steht auf dem Revisionsordner und stimmt mit dem Lieferschein von letzter Woche überein.",
        "en": "The number is on the inspection folder and matches last week's delivery note.",
        "ar": "الرقم على غلاف ملف التفتيش (Revisionsordner)، ويطابق إيصال تسليم (Lieferschein) من الأسبوع الماضي."
      },
      "teil": {
        "de": "Auf dem Ordner steht die Nummer des früheren Erlaubnisinhabers.",
        "en": "The folder shows the previous licence holder's number.",
        "ar": "الرقم على الغلاف هو رقم صاحب الرخصة السابق."
      },
      "nicht": {
        "de": "Niemand im Team kennt die Nummer.",
        "en": "Nobody on the team knows the number.",
        "ar": "لا أحد في الفريق يعرف الرقم."
      }
    },
    "korrektur": {
      "text": {
        "de": "Richtige Nummer bei der Behörde klären und auf Ordner und im System eintragen.",
        "en": "Confirm the correct number with the authority and record it on the folder and in the system.",
        "ar": "أراجع السلطة (Aufsichtsbehörde) وأسجّل الرقم الصحيح على الغلاف وفي النظام."
      },
      "wer": "leitung",
      "frist": "1w"
    },
    "fehlgriff": {
      "de": "Die Nummer gehört dem Großhandel, nicht der Apotheke.",
      "en": "The number belongs to the wholesaler, not the pharmacy.",
      "ar": "الرقم يخص المستودع (Großhandel) لا الصيدلية."
    },
    "inspektor": {
      "de": "Diese Nummer schreibe ich auf die erste Seite meiner Niederschrift. Ich will sie nicht suchen müssen.",
      "en": "I write this number on the first page of my record. I shouldn't have to search for it.",
      "ar": "هذا الرقم أكتبه في أول صفحة من محضري. لا أحتاج أن أبحث عنه عندكم."
    }
  },
  {
    "id": "ch01_06",
    "ch": "ch01",
    "bereich": 10,
    "typ": "ausserhalb",
    "star": false,
    "gewicht": "G",
    "profil": "immer",
    "beleg": "revision",
    "titel": {
      "de": "IK-Nummer",
      "en": "IK number",
      "ar": "رقم التعريف لدى صناديق التأمين"
    },
    "frage": {
      "de": "Ist das Institutionskennzeichen notiert und identisch mit dem auf den abgerechneten Rezepten?",
      "en": "Is the institution code recorded and identical to the one printed on billed prescriptions?",
      "ar": "هل رقم تعريف الصيدلية لدى صناديق التأمين (IK-Nummer) مسجّل، ويطابق ما يُطبع على الوصفات؟"
    },
    "stateText": {
      "voll": {
        "de": "Die Nummer auf dem Ordner steht auch auf der Rückseite eines heutigen Rezepts.",
        "en": "The number on the folder also appears on the back of today's prescription.",
        "ar": "الرقم على الغلاف هو نفسه المطبوع على ظهر وصفة من اليوم."
      },
      "teil": {
        "de": "Die Rezepte tragen die IK der Hauptapotheke, nicht der Filiale.",
        "en": "Prescriptions carry the main pharmacy's code, not the branch's.",
        "ar": "الوصفات تحمل رقم الصيدلية الرئيسية لا رقم الفرع."
      },
      "nicht": {
        "de": "Niemand kennt die Nummer.",
        "en": "Nobody knows the number.",
        "ar": "لا أحد يعرف الرقم."
      }
    },
    "korrektur": {
      "text": {
        "de": "IK im System prüfen und korrigieren.",
        "en": "Check and correct the code in the system.",
        "ar": "أراجع الرقم في النظام وأصحّحه."
      },
      "wer": "leitung",
      "frist": "1w"
    },
    "fehlgriff": {
      "de": "Das ist eine Abrechnungsfrage und geht die Besichtigung nichts an.",
      "en": "That's a billing matter and none of the inspection's business.",
      "ar": "هذا شأن فواتير لا شأن للتفتيش به."
    },
    "inspektor": {
      "de": "Welche Apotheke hat dieses Rezept beliefert – Haupthaus oder Filiale? Die Nummer sagt etwas anderes als Sie.",
      "en": "Which pharmacy dispensed this prescription – main or branch? The number says something different from you.",
      "ar": "أي صيدلية صرفت هذه الوصفة، الرئيسية أم الفرع؟ الرقم يقول غير ما تقولون."
    }
  },
  {
    "id": "ch01_07",
    "ch": "ch01",
    "bereich": 10,
    "typ": "ausserhalb",
    "star": true,
    "gewicht": "G",
    "profil": "immer",
    "beleg": "revision",
    "titel": {
      "de": "BGW-Nummer",
      "en": "BGW number",
      "ar": "رقم التأمين المهني (BGW)"
    },
    "frage": {
      "de": "Liegen die Kundennummer der BGW und bei einer Filiale die Betriebsstätten-Nummer im Revisionsordner?",
      "en": "Are the BGW customer number and, for a branch, the site number in the inspection folder?",
      "ar": "هل رقم العميل لدى التأمين المهني (BGW)، ورقم الفرع إن كانت الصيدلية فرعاً، في ملف التفتيش (Revisionsordner)؟"
    },
    "stateText": {
      "voll": {
        "de": "Beide Nummern auf einem Blatt.",
        "en": "Both numbers on one sheet.",
        "ar": "الرقمان على ورقة واحدة."
      },
      "teil": {
        "de": "Nur die Nummer der Hauptapotheke.",
        "en": "Only the main pharmacy's number.",
        "ar": "رقم الصيدلية الرئيسية فقط."
      },
      "nicht": {
        "de": "Nichts.",
        "en": "Nothing.",
        "ar": "لا شيء."
      }
    },
    "korrektur": {
      "text": {
        "de": "Fehlende Nummer bei der BGW erfragen und ablegen.",
        "en": "Request the missing number from BGW and file it.",
        "ar": "أطلب الرقم الناقص من التأمين المهني وأحفظه."
      },
      "wer": "leitung",
      "frist": "1w"
    },
    "fehlgriff": {
      "de": "Die Nummer braucht nur die Buchhaltung.",
      "en": "Only accounting needs that number.",
      "ar": "هذا الرقم يخص المحاسبة فقط."
    },
    "inspektor": {
      "de": "Ich fülle auch den BGW-Bogen aus. Diese Nummer gehört in seinen Kopf.",
      "en": "I also fill in the BGW form. This number goes in its header.",
      "ar": "أنا أملأ استمارة التأمين المهني أيضاً، وأحتاج هذا الرقم في رأسها."
    }
  },
  {
    "id": "ch01_08",
    "ch": "ch01",
    "bereich": 10,
    "typ": "praxis",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "revision",
    "titel": {
      "de": "Betriebshaftpflichtversicherung",
      "en": "Business liability insurance",
      "ar": "تأمين المسؤولية"
    },
    "frage": {
      "de": "Liegt ein gültiger Nachweis der Betriebshaftpflichtversicherung vor?",
      "en": "Is valid proof of business liability insurance on file?",
      "ar": "هل وثيقة تأمين المسؤولية للصيدلية سارية ومحفوظة؟"
    },
    "stateText": {
      "voll": {
        "de": "Police des laufenden Jahres.",
        "en": "This year's policy.",
        "ar": "وثيقة هذا العام."
      },
      "teil": {
        "de": "Im Ordner die Police des Vorjahres; die neue liegt ungeöffnet auf dem Schreibtisch.",
        "en": "Last year's policy in the folder; the new one lies unopened on the desk.",
        "ar": "وثيقة العام الماضي في الملف، والجديدة في ظرف مغلق على المكتب."
      },
      "nicht": {
        "de": "Kein Nachweis.",
        "en": "No proof.",
        "ar": "لا وثيقة."
      }
    },
    "korrektur": {
      "text": {
        "de": "Gültige Police im Revisionsordner ablegen.",
        "en": "File the valid policy in the inspection folder.",
        "ar": "أحفظ الوثيقة السارية في ملف التفتيش (Revisionsordner)."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Der Beitrag ist bezahlt, das genügt.",
      "en": "The premium is paid; that's enough.",
      "ar": "دفع الاشتراك كافٍ دون حفظ الوثيقة."
    },
    "inspektor": {
      "de": "Wenn heute ein Kunde durch einen Fehler zu Schaden kommt – wo steht, dass Sie versichert sind?",
      "en": "If a customer is harmed by a mistake today – where does it say you're insured?",
      "ar": "إن أُصيب زبون بسبب خطأ اليوم، فأين الورقة التي تقول إنكم مؤمَّنون؟"
    }
  },
  {
    "id": "ch01_09",
    "ch": "ch01",
    "bereich": 10,
    "typ": "recht",
    "star": true,
    "gewicht": "S",
    "profil": "immer",
    "beleg": "revision",
    "titel": {
      "de": "Mängelbeseitigung der letzten Besichtigung",
      "en": "Correction of last inspection's deficiencies",
      "ar": "إصلاح نواقص التفتيش الماضي"
    },
    "frage": {
      "de": "Liegt die letzte Niederschrift vor, und gibt es zu jeder Abweichung einen fristgerecht an den Kreis gesandten Nachweis?",
      "en": "Is the last inspection record on file, with proof for every deviation sent to the district on time?",
      "ar": "هل محضر التفتيش (Niederschrift) الماضي محفوظ، ولكل نقص فيه إثبات إصلاح أُرسل إلى الدائرة في موعده؟"
    },
    "stateText": {
      "voll": {
        "de": "Niederschrift, Erledigungsschreiben an den Kreis und Servicebericht zur Kalibrierung des Schmelzpunktgeräts – zu jeder Abweichung ein Nachweis.",
        "en": "Record, completion letter to the district and service report on melting-point calibration – proof for every deviation.",
        "ar": "المحضر (Niederschrift)، ثم خطاب الإصلاح إلى الدائرة، ثم تقرير الشركة عن معايرة جهاز الانصهار، ولكل نقص إثباته."
      },
      "teil": {
        "de": "Fünf von sechs Nachweisen. Zur Heimkontrolle kein Blatt.",
        "en": "Five of six proofs. Nothing for the care-home checks.",
        "ar": "خمسة إثباتات من ستة. نقص تفقّد دور المسنين بلا أي ورقة."
      },
      "nicht": {
        "de": "Nur die Niederschrift. Kein Nachweis versandt, Frist abgelaufen.",
        "en": "Only the record. No proof sent; the deadline has passed.",
        "ar": "المحضر (Niederschrift) وحده، ولم يُرسل أي إثبات، والمهلة انقضت."
      }
    },
    "korrektur": {
      "text": {
        "de": "Fehlenden Nachweis sofort nachreichen und jede Frist der Behörde im Kalender eintragen.",
        "en": "Send the missing proof now and enter every deadline from the authority in the calendar.",
        "ar": "أرسل الإثبات الناقص فوراً، وأسجّل في التقويم كل مهلة أعطتها السلطة (Aufsichtsbehörde)."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Der Mangel ist behoben – einen Nachweis braucht es nicht.",
      "en": "The deficiency is fixed – no proof needed.",
      "ar": "أصلحتُ النقص (Mangel) فعلاً ولا حاجة لإرسال إثبات."
    },
    "inspektor": {
      "de": "Bevor ich komme, lese ich die Niederschrift meines Vorgängers. Zeigen Sie mir, was Sie mit den Abweichungen gemacht haben.",
      "en": "Before I come, I read my predecessor's record. Show me what you did with the deviations.",
      "ar": "أول ما أقرؤه قبل أن آتي هو محضر (Niederschrift) من سبقني. أرني ما فعلتم بالنواقص."
    }
  },
  {
    "id": "ch01_10",
    "ch": "ch01",
    "bereich": 10,
    "typ": "praxis",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "revision",
    "titel": {
      "de": "Revisionsordner griffbereit",
      "en": "Inspection folder at hand",
      "ar": "ملف التفتيش (Revisionsordner) جاهز"
    },
    "frage": {
      "de": "Steht der Revisionsordner an einem bekannten Ort, für die Vertretung erreichbar, mit Inhaltsverzeichnis und allem, was zuerst verlangt wird?",
      "en": "Is the inspection folder in a known place, accessible to the deputy, with an index and everything asked for first?",
      "ar": "هل ملف التفتيش (Revisionsordner) في مكان معروف يصل إليه النائب (Vertretung)، وفي أوله فهرس، وفيه كل ما يطلبه المفتّش أولاً؟"
    },
    "stateText": {
      "voll": {
        "de": "Blauer Ordner an festem Platz, vorn ein Inhaltsverzeichnis, alles vorhanden.",
        "en": "Blue folder in a fixed place, index at the front, everything present.",
        "ar": "ملف أزرق على رف معروف، في أوله فهرس، وكل ما في الفهرس موجود."
      },
      "teil": {
        "de": "Der Ordner existiert, aber ein Drittel der Unterlagen liegt woanders.",
        "en": "The folder exists, but a third of the documents are elsewhere.",
        "ar": "الملف موجود، لكن ثلث أوراقه في أماكن أخرى."
      },
      "nicht": {
        "de": "Kein Ordner. Jedes Blatt in einer anderen Schublade.",
        "en": "No folder. Every sheet in a different drawer.",
        "ar": "لا ملف. كل ورقة في درج."
      }
    },
    "korrektur": {
      "text": {
        "de": "Ordner zusammenstellen, Inhaltsverzeichnis vorn, Vertretung über den Standort informieren.",
        "en": "Assemble the folder, index at the front, tell the deputy where it is.",
        "ar": "أجمع الملف، وأضع الفهرس في أوله، وأخبر النائب (Vertretung) بمكانه."
      },
      "wer": "leitung",
      "frist": "1w"
    },
    "fehlgriff": {
      "de": "Den Ordner stelle ich zusammen, wenn die Besichtigung angekündigt wird.",
      "en": "I'll assemble the folder once the inspection is announced.",
      "ar": "أجمع الملف يوم يُعلَن التفتيش."
    },
    "inspektor": {
      "de": "Wo wir unangekündigt kommen, entscheidet dieser Ordner, ob die erste Stunde ruhig wird oder chaotisch.",
      "en": "Where we come unannounced, this folder decides whether the first hour is calm or chaotic.",
      "ar": "في الولايات التي لا نُعلن فيها قبل مجيئنا، هذا الملف هو ما يجعل أول ساعة هادئة أو فوضوية."
    }
  }
];
