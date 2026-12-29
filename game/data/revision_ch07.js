/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["revision_ch07"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
window.PCRevisionChapters=window.PCRevisionChapters||{};
window.PCRevisionChapters.ch07=[
  {
    "id": "ch07_01",
    "ch": "ch07",
    "bereich": 7,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Ordnung im Lager",
      "en": "Order in the stockroom",
      "ar": "نظام المخزن"
    },
    "frage": {
      "de": "Ist das Lager geordnet, sauber, trocken und vor direktem Licht geschützt – ohne Leerpackungen und ohne Chargenvermischung in einer Packung?",
      "en": "Is the stockroom orderly, clean, dry and protected from direct light – with no empty packs and no mixed batches in one pack?",
      "ar": "هل المخزن مرتّب، ونظيف، وجاف، ومحمي من الضوء المباشر؟ وهل يخلو من العلب الفارغة، وكل علبة فيها دفعة (Charge) واحدة لا خليط؟"
    },
    "stateText": {
      "voll": {
        "de": "Geordnetes Regal, Packungen sauber aufgereiht.",
        "en": "Orderly shelf, packs neatly lined up.",
        "ar": "رف مرتّب، والعلب متراصّة ونظيفة."
      },
      "teil": {
        "de": "Zwischen vollen Packungen eine leere, offene Packung.",
        "en": "An empty, open pack among the full ones.",
        "ar": "بين العلب الممتلئة علبة فارغة مفتوحة."
      },
      "nicht": {
        "de": "In einer Tablettenpackung zwei Blister aus verschiedenen Chargen.",
        "en": "Two blisters from different batches in one tablet pack.",
        "ar": "في علبة أقراص شريطان من دفعتين (Charge) مختلفتين."
      }
    },
    "korrektur": {
      "text": {
        "de": "Leerpackungen entfernen, gemischte Chargen trennen, Ursache klären.",
        "en": "Remove empty packs, separate mixed batches, find the cause.",
        "ar": "أُخرج العلب الفارغة، وأفصل الدفعات المختلطة، وأتحقق من مصدر الخلط."
      },
      "wer": "pka",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Restblister in eine Packung zusammenlegen, um Platz zu sparen.",
      "en": "Combining leftover blisters in one pack to save space.",
      "ar": "أن أجمع بقايا شريطين في علبة واحدة لتوفير المكان."
    },
    "inspektor": {
      "de": "In dieser Packung sind zwei Chargen. Kommt morgen ein Rückruf für eine davon – welchen Blister ziehen Sie?",
      "en": "This pack holds two batches. If one is recalled tomorrow – which blister do you pull?",
      "ar": "في هذه العلبة دفعتان (Charge). لو جاء استدعاء (Rückruf) لإحداهما غداً، فأيّ الشريطين تسحبون؟"
    }
  },
  {
    "id": "ch07_02",
    "ch": "ch07",
    "bereich": 7,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Vorrat für eine Woche",
      "en": "One week's stock",
      "ar": "مخزون أسبوع"
    },
    "frage": {
      "de": "Reicht der Arzneimittelvorrat mindestens für den durchschnittlichen Bedarf einer Woche?",
      "en": "Does the medicine stock cover at least one week's average demand?",
      "ar": "هل مخزون الأدوية يكفي على الأقل لأسبوع من الاستهلاك المعتاد؟"
    },
    "stateText": {
      "voll": {
        "de": "Volles Regal mit Grundarzneimitteln, mehrere Reihen je Packung.",
        "en": "Full shelf of essential medicines, several rows of each.",
        "ar": "رف أدوية أساسية ممتلئ بعدة صفوف من كل علبة."
      },
      "teil": {
        "de": "Bei zwei Grundarzneimitteln nur noch eine Packung.",
        "en": "Only one pack left of two essential medicines.",
        "ar": "على صنفين أساسيين علبة واحدة فقط."
      },
      "nicht": {
        "de": "Das Regal ist fast leer.",
        "en": "The shelf is almost empty.",
        "ar": "الرف شبه فارغ."
      }
    },
    "korrektur": {
      "text": {
        "de": "Mindestbestände für Grundarzneimittel im System erhöhen.",
        "en": "Raise minimum stock levels for essential medicines in the system.",
        "ar": "أرفع حدود الطلب للأدوية الأساسية في النظام."
      },
      "wer": "pka",
      "frist": "1w"
    },
    "fehlgriff": {
      "de": "Der Großhandel liefert zweimal am Tag.",
      "en": "The wholesaler delivers twice a day.",
      "ar": "«المستودع (Großhandel) يوصل مرتين في اليوم»."
    },
    "inspektor": {
      "de": "Wenn der Großhandel morgen nicht kommt – wie viele Hochdruckpatienten gehen ohne Arzneimittel nach Hause?",
      "en": "If the wholesaler doesn't come tomorrow – how many hypertension patients go home without medicine?",
      "ar": "إن لم يصل المستودع (Großhandel) غداً، كم مريضاً بالضغط يعود إلى بيته بلا دواء؟"
    }
  },
  {
    "id": "ch07_03",
    "ch": "ch07",
    "bereich": 7,
    "typ": "recht",
    "star": true,
    "gewicht": "G",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Teedrogen",
      "en": "Herbal teas",
      "ar": "أعشاب الشاي"
    },
    "frage": {
      "de": "Werden Teedrogen trocken, in dicht schließenden Gefäßen und schädlingsfrei gelagert?",
      "en": "Are herbal teas stored dry, in tightly closing containers and free of pests?",
      "ar": "هل أعشاب الشاي مخزّنة جافة، في أوعية محكمة، وبلا حشرات؟"
    },
    "stateText": {
      "voll": {
        "de": "Dichte Glasgefäße mit trockenen Kräutern.",
        "en": "Tight glass jars with dry herbs.",
        "ar": "أوعية زجاجية محكمة فيها أعشاب جافة."
      },
      "teil": {
        "de": "Ein Teil der Kräuter in offenen Papiertüten.",
        "en": "Some herbs in open paper bags.",
        "ar": "بعض الأعشاب في أكياس ورقية مفتوحة."
      },
      "nicht": {
        "de": "Im Kamillengefäß kleine schwarze Insekten und Gespinste.",
        "en": "Small black insects and webs in the chamomile jar.",
        "ar": "في وعاء البابونج حشرات صغيرة سوداء وخيوط رقيقة."
      }
    },
    "korrektur": {
      "text": {
        "de": "Befallenes vernichten, den Rest in dichte Gefäße umfüllen, Regal reinigen.",
        "en": "Destroy what is infested, move the rest into tight containers, clean the shelf.",
        "ar": "أتلف المصاب، وأنقل الباقي إلى أوعية محكمة، وأنظّف الرف."
      },
      "wer": "pka",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Die Kräuter aussieben und zurückstellen.",
      "en": "Sieving the herbs and putting them back.",
      "ar": "أن أنخل الأعشاب وأعيدها إلى الرف."
    },
    "inspektor": {
      "de": "Diese Kamille wird aufgebrüht und getrunken. Würden Sie sie trinken?",
      "en": "This chamomile will be brewed and drunk. Would you drink it?",
      "ar": "هذا البابونج سيُغلى ويُشرب. هل تشربونه أنتم؟"
    }
  },
  {
    "id": "ch07_04",
    "ch": "ch07",
    "bereich": 2,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "buero",
    "titel": {
      "de": "Temperatur in Lager, Keller und Anlieferung",
      "en": "Temperature in stockroom, cellar and receiving area",
      "ar": "الحرارة في المخزن والقبو ومنطقة الاستلام"
    },
    "frage": {
      "de": "Wird die Temperatur im Lager, im Keller, im Anlieferbereich und im Kommissioniererraum das ganze Jahr aufgezeichnet und bleibt unter 25 °C?",
      "en": "Is the temperature in stockroom, cellar, receiving area and picker room recorded all year and kept below 25 °C?",
      "ar": "هل تُسجَّل الحرارة طوال السنة في المخزن، والقبو (Keller)، ومنطقة الاستلام، وغرفة جهاز التخزين الآلي (Kommissionierer)، وتبقى تحت 25 درجة؟"
    },
    "stateText": {
      "voll": {
        "de": "Logger am Lagerregal, die Kurve aller zwölf Monate unter der Grenze.",
        "en": "Logger on the stock shelf; all twelve months below the limit.",
        "ar": "جهاز تسجيل (Datenlogger) على رف المخزن، والمنحنى تحت الحدّ في الأشهر الاثني عشر."
      },
      "teil": {
        "de": "Aufzeichnung nur von Juni bis September.",
        "en": "Records only from June to September.",
        "ar": "التسجيل من يونيو إلى سبتمبر فقط."
      },
      "nicht": {
        "de": "Kein Logger – das Regal steht direkt neben einem heißen Heizungsrohr.",
        "en": "No logger – the shelf stands right next to a hot heating pipe.",
        "ar": "لا جهاز، والرف بجانب أنبوب تدفئة ساخن."
      }
    },
    "korrektur": {
      "text": {
        "de": "Logger in allen Bereichen anbringen und ganzjährig aufzeichnen.",
        "en": "Fit loggers in every area and record all year.",
        "ar": "أضع أجهزة تسجيل في كل المناطق، وأسجّل طوال السنة."
      },
      "wer": "leitung",
      "frist": "2w"
    },
    "fehlgriff": {
      "de": "Nur im Sommer messen.",
      "en": "Measuring only in summer.",
      "ar": "أن أقيس في الصيف وحده."
    },
    "inspektor": {
      "de": "Im Januar läuft die Heizung. Wie warm war es auf diesem Regal neben dem Rohr?",
      "en": "In January the heating is on. How warm was this shelf next to the pipe?",
      "ar": "في يناير تعمل التدفئة. كم كانت الحرارة على هذا الرف بجانب الأنبوب؟"
    }
  },
  {
    "id": "ch07_05",
    "ch": "ch07",
    "bereich": 9,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "qms",
    "titel": {
      "de": "Vorgehen bei über 25 °C",
      "en": "Procedure above 25 °C",
      "ar": "ماذا أفعل إذا تجاوزت الحرارة 25 درجة"
    },
    "frage": {
      "de": "Gibt es ein schriftliches Vorgehen: Wert und Dauer dokumentieren, betroffene Ware bestimmen, mit Herstellerdaten bewerten, Unklares sperren, kühlen oder umlagern, Leitung informieren?",
      "en": "Is there a written procedure: document value and duration, identify affected stock, assess with manufacturer data, quarantine what is unclear, cool or relocate, inform the manager?",
      "ar": "هل يوجد إجراء مكتوب للتجاوز: أوثّق القيمة والمدة، وأحدّد البضاعة المتأثرة، وأقيّمها ببيانات الشركة، وأعزل ما لا يُعرف مصيره، وأبرّد أو أنقل، وأبلغ الإدارة؟"
    },
    "stateText": {
      "voll": {
        "de": "Verfahrensseite mit sechs Schritten, dahinter ein unterschriebener Abweichungsbericht.",
        "en": "Procedure page with six steps, a signed excursion report behind it.",
        "ar": "صفحة إجراء بست خطوات، وخلفها تقرير تجاوز موقّع."
      },
      "teil": {
        "de": "Verfahren vorhanden – zur letzten Überschreitung aber keine Bewertung.",
        "en": "Procedure present – but no assessment of the last excursion.",
        "ar": "الإجراء موجود، لكن التجاوز الأخير بلا تقييم."
      },
      "nicht": {
        "de": "Hinter dem Register „Temperatur“ ist nichts.",
        "en": "Nothing behind the “Temperature” divider.",
        "ar": "في ملف نظام إدارة الجودة (QMS) فاصل «الحرارة»، وخلفه لا شيء."
      }
    },
    "korrektur": {
      "text": {
        "de": "Vorgehen schriftlich festlegen und die letzte Überschreitung bewerten.",
        "en": "Write the procedure and assess the last excursion.",
        "ar": "أكتب الإجراء، وأقيّم التجاوز الأخير."
      },
      "wer": "leitung",
      "frist": "1w"
    },
    "fehlgriff": {
      "de": "Es war ein heißer Sommer, das betrifft alle.",
      "en": "It was a hot summer, it affects everyone.",
      "ar": "«كان صيفاً حاراً، يصيب الجميع»."
    },
    "inspektor": {
      "de": "Das Lager hatte drei Tage lang 29 Grad. Welche Arzneimittel waren betroffen, und was sagte der Hersteller?",
      "en": "The stockroom was at 29 degrees for three days. Which medicines were affected, and what did the manufacturer say?",
      "ar": "المخزن بلغ 29 درجة ثلاثة أيام. أيّ الأدوية تأثرت، وماذا قالت الشركة؟"
    }
  },
  {
    "id": "ch07_06",
    "ch": "ch07",
    "bereich": 2,
    "typ": "recht",
    "star": true,
    "gewicht": "G",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Keller",
      "en": "Cellar",
      "ar": "القبو (Keller)"
    },
    "frage": {
      "de": "Steht die Ware im Keller auf Regalen statt auf dem Boden, und ist der Raum trocken?",
      "en": "Is the stock in the cellar on shelves rather than the floor, and is the room dry?",
      "ar": "هل البضاعة في القبو (Keller) مرفوعة عن الأرض على رفوف، والمكان جاف بلا رطوبة؟"
    },
    "stateText": {
      "voll": {
        "de": "Alle Kartons auf Metallregalen, der Boden frei.",
        "en": "All boxes on metal shelving, floor clear.",
        "ar": "كل الكراتين على رفوف معدنية، والأرض فارغة."
      },
      "teil": {
        "de": "Drei Kartons stehen direkt auf dem Boden.",
        "en": "Three boxes stand directly on the floor.",
        "ar": "ثلاثة كراتين على الأرض مباشرة."
      },
      "nicht": {
        "de": "Ein großer Feuchtigkeitsfleck an der Wand, ein Karton darunter vom Wasser aufgequollen.",
        "en": "A large damp patch on the wall, a box beneath it swollen with water.",
        "ar": "بقعة رطوبة كبيرة على الجدار، وكرتونة تحتها منتفخة من الماء."
      }
    },
    "korrektur": {
      "text": {
        "de": "Kartons hochstellen, Durchnässtes bewerten, Feuchtigkeit beseitigen lassen.",
        "en": "Lift the boxes, assess anything soaked, have the damp fixed.",
        "ar": "أرفع الكراتين، وأقيّم ما ابتلّ، وأعالج الرطوبة."
      },
      "wer": "pka",
      "frist": "2w"
    },
    "fehlgriff": {
      "de": "Die Kartons sind zu, da kommt kein Wasser rein.",
      "en": "The boxes are closed, no water gets in.",
      "ar": "«الكراتين مغلقة، الماء لا يدخلها»."
    },
    "inspektor": {
      "de": "Dieser Karton hat Wasser gezogen. Und was ist darin?",
      "en": "This box has soaked up water. And what's inside it?",
      "ar": "هذه الكرتونة شربت الماء. وما بداخلها؟"
    }
  },
  {
    "id": "ch07_07",
    "ch": "ch07",
    "bereich": 2,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Warenschleuse",
      "en": "Goods receiving area",
      "ar": "منطقة الاستلام (Warenschleuse)"
    },
    "frage": {
      "de": "Ist der Anlieferbereich geschlossen, vor Unbefugten geschützt und temperaturüberwacht?",
      "en": "Is the receiving area closed, protected from unauthorised access and temperature-monitored?",
      "ar": "هل منطقة استلام البضاعة مغلقة، ومحمية من دخول الغرباء، وحرارتها مقيسة؟"
    },
    "stateText": {
      "voll": {
        "de": "Großhandelskisten in einem abschließbaren Bereich, Logger an der Wand.",
        "en": "Wholesaler crates in a lockable area, logger on the wall.",
        "ar": "صناديق المستودع (Großhandel) في منطقة تُقفل، وعلى الجدار جهاز حرارة (Datenlogger)."
      },
      "teil": {
        "de": "Bereich geschlossen – aber kein Temperaturlogger.",
        "en": "Area closed – but no temperature logger.",
        "ar": "المنطقة مغلقة، لكن بلا جهاز حرارة."
      },
      "nicht": {
        "de": "Die Kisten stehen draußen auf dem Gehweg in der Sonne.",
        "en": "The crates stand outside on the pavement in the sun.",
        "ar": "صناديق الموزّع على الرصيف خارج الباب، تحت الشمس."
      }
    },
    "korrektur": {
      "text": {
        "de": "Bereich verschließen, Logger anbringen, Innenanlieferung mit dem Großhandel vereinbaren.",
        "en": "Lock the area, fit a logger, agree indoor delivery with the wholesaler.",
        "ar": "أغلق المنطقة، وأضع جهاز حرارة (Datenlogger)، وأتفق مع المستودع (Großhandel) على تسليم داخلي."
      },
      "wer": "leitung",
      "frist": "2w"
    },
    "fehlgriff": {
      "de": "Der Großhandel kommt um sechs Uhr früh, da ist noch niemand da.",
      "en": "The wholesaler comes at 6 a.m., nobody's here yet.",
      "ar": "«المستودع (Großhandel) يأتي في السادسة صباحاً، ولا أحد هنا»."
    },
    "inspektor": {
      "de": "Diese Kisten standen zwei Stunden auf dem Gehweg. Wer hätte sich daraus bedienen können?",
      "en": "These crates stood on the pavement for two hours. Who could have helped themselves?",
      "ar": "هذه الصناديق وقفت على الرصيف ساعتين. من كان يستطيع أن يأخذ منها؟"
    }
  },
  {
    "id": "ch07_08",
    "ch": "ch07",
    "bereich": 9,
    "typ": "recht",
    "star": true,
    "gewicht": "S",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Quarantäne",
      "en": "Quarantine",
      "ar": "مكان الحجر"
    },
    "frage": {
      "de": "Gibt es einen als „gesperrt – nicht abgeben“ gekennzeichneten, getrennten Platz für Verfallenes, Beanstandetes, Fälschungsverdacht und Zurückgerufenes – mit einer Liste, was darin ist und warum?",
      "en": "Is there a separate place marked “blocked – do not dispense” for expired, defective, suspected-falsified and recalled goods – with a list of what is in it and why?",
      "ar": "هل يوجد مكان معلَّم «محجوز، لا يُصرف»، مفصول عن البضاعة الصالحة، للمنتهي والمعيب والمشتبه بتزويره والمسحوب، ومعه قائمة بما فيه وسبب وجوده؟"
    },
    "stateText": {
      "voll": {
        "de": "Roter, verschlossener Behälter auf eigenem Regal, Liste auf dem Deckel.",
        "en": "Red locked container on its own shelf, list on the lid.",
        "ar": "صندوق أحمر مقفل على رف منفصل، وعلى غطائه قائمة."
      },
      "teil": {
        "de": "Roter Behälter vorhanden – aber ohne Liste.",
        "en": "Red container present – but no list.",
        "ar": "الصندوق الأحمر موجود، لكن بلا قائمة."
      },
      "nicht": {
        "de": "Kein Behälter – Verfallenes liegt mit Gummiband am Rand des normalen Warenregals.",
        "en": "No container – expired stock sits bundled with a rubber band at the edge of the normal shelf.",
        "ar": "لا صندوق. علب منتهية على حافة رف البضاعة العادي بشريط مطاطي."
      }
    },
    "korrektur": {
      "text": {
        "de": "Behälter einrichten, Liste führen, monatliche Leerung festlegen.",
        "en": "Set up the container, keep the list, fix a monthly emptying.",
        "ar": "أخصّص الصندوق، وأكتب القائمة، وأعيّن من يفرغه شهرياً."
      },
      "wer": "pka",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Verfallenes „zur Seite“ auf dasselbe Regal legen.",
      "en": "Putting expired stock “to one side” on the same shelf.",
      "ar": "أن أضع المنتهي «على جنب» على الرف نفسه."
    },
    "inspektor": {
      "de": "Diese Packungen liegen am Rand desselben Regals. Was hindert Ihren Kollegen, morgen davon zu nehmen?",
      "en": "These packs are at the edge of the same shelf. What stops your colleague taking from them tomorrow?",
      "ar": "هذه العلب على حافة الرف نفسه. ما الذي يمنع زميلكم أن يأخذ منها غداً؟"
    }
  },
  {
    "id": "ch07_09",
    "ch": "ch07",
    "bereich": 7,
    "typ": "recht",
    "star": true,
    "gewicht": "S",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Verfallerfassung und Kommissionierer",
      "en": "Expiry capture and automated picker",
      "ar": "تسجيل الانتهاء وجهاز التخزين الآلي (Kommissionierer)"
    },
    "frage": {
      "de": "Wird das Verfalldatum beim Wareneingang für jede Packung erfasst, damit der Kommissionierer Verfallenes aussteuert, bevor es den HV-Tisch erreicht?",
      "en": "Is the expiry date captured for every pack on receipt, so the picker removes expired stock before it reaches the counter?",
      "ar": "هل يُسجَّل تاريخ الانتهاء عند الاستلام (Wareneingang) لكل علبة، حتى يُخرج جهاز التخزين الآلي (Kommissionierer) المنتهي قبل أن يصل إلى الطاولة؟"
    },
    "stateText": {
      "voll": {
        "de": "Am Einlagerungsdisplay ist das Datumsfeld ausgefüllt, ein Haken erscheint.",
        "en": "The intake display shows the date field filled and a tick.",
        "ar": "على شاشة الجهاز خانة التاريخ مملوءة، وعلامة صحّ."
      },
      "teil": {
        "de": "Das Datumsfeld ist leer – die Packung wird trotzdem eingelagert.",
        "en": "The date field is empty – the pack is stored anyway.",
        "ar": "خانة التاريخ فارغة، والعلبة تدخل الجهاز مع ذلك."
      },
      "nicht": {
        "de": "Aus dem Kommissionierer kommen vier Packungen mit rot markiertem Verfall.",
        "en": "Four packs with red-marked expiry come out of the picker.",
        "ar": "من فتحة الجهاز تخرج أربع علب منتهية."
      }
    },
    "korrektur": {
      "text": {
        "de": "Jetzt Verfallliste und Liste der Packungen ohne Datum ziehen, verdächtige Packungen sperren und von Hand prüfen. Datumseingabe beim Wareneingang verpflichtend machen und die Sperre mit einer Testpackung prüfen.",
        "en": "Pull the expiry list and the list of packs without a date now, block suspect packs and check them by hand. Make date entry mandatory on receipt and test the block with a test pack.",
        "ar": "أُخرج الآن قائمة المنتهي وقائمة العلب التي بلا تاريخ، وأوقف إخراج العلب المشكوك فيها وأفحصها بيدي. وأجعل إدخال التاريخ إلزامياً عند الاستلام (Wareneingang)، وأختبر المنع بعلبة تجريبية."
      },
      "wer": "pka",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Die Regale prüfen – und vergessen, dass der Automat nur sieht, was erfasst wurde.",
      "en": "Checking the shelves – and forgetting the machine only sees what was entered.",
      "ar": "أن أراجع الرفوف وأنسى أن الجهاز لا يرى ما لم يُسجَّل."
    },
    "inspektor": {
      "de": "Diese vier Packungen sind seit zwei Monaten verfallen und lagen im Automaten. Wie viele davon wurden abgegeben?",
      "en": "These four packs expired two months ago and were inside the machine. How many of them were dispensed?",
      "ar": "هذه العلب الأربع انتهت منذ شهرين، وكانت داخل الجهاز. كم منها صُرف (Abgabe)؟"
    }
  },
  {
    "id": "ch07_10",
    "ch": "ch07",
    "bereich": 7,
    "typ": "recht",
    "star": true,
    "gewicht": "S",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Notfallvorrat: Liste und Mengen",
      "en": "Mandatory emergency stock: list and quantities",
      "ar": "الاحتياطي (Notfallvorrat) الإلزامي: القائمة والكميات"
    },
    "frage": {
      "de": "Liegt die Liste des Notfallvorrats nach § 15 ApBetrO vor, und ist jede Position in der geforderten Menge vorhanden – darunter Analgetika, Opioide zur Injektion und zum Einnehmen (siehe nächster Punkt; weitere Formen nur, wenn die eigene Liste sie vorsieht), Glucocorticoid und Antihistaminikum zur Injektion, inhalatives Glucocorticoid bei Rauchgas, Entschäumer, Medizinische Kohle 50 g, Tetanus-Impfstoff und -Hyperimmunglobulin 250 I.E., Epinephrin, NaCl 0,9 % zur Injektion, Spritzen, Kanülen, Katheter, Blutzuckertestprodukte, Verbandmittel?",
      "en": "Is the § 15 ApBetrO emergency stock list on hand, and is every item there in the required quantity – among them analgesics, opioids for injection and oral use (see next item; further forms only if your own list includes them), injectable glucocorticoid and antihistamine, inhaled glucocorticoid for smoke inhalation, antifoaming agent, medicinal charcoal 50 g, tetanus vaccine and hyperimmune globulin 250 IU, epinephrine, 0.9 % saline for injection, syringes, needles, catheters, blood glucose test products, dressings?",
      "ar": "هل أجد قائمة الاحتياطي (Notfallvorrat) الإلزامي، وكل صنف فيها حاضر بالكمية المطلوبة؟ ومن أصنافها (§ 15 ApBetrO): مسكّنات، ومواد أفيونية (Opioide) للحقن وللتناول بالفم (انظر البند التالي؛ والأشكال الأخرى فقط إن كانت في قائمة الصيدلية نفسها)، وكورتيزون ومضاد هستامين للحقن، وكورتيزون استنشاقي للتسمم بالدخان (Rauchgas)، ومضاد رغوة (Entschäumer)، وفحم طبي 50 g، ولقاح الكزاز وغلوبولينه المناعي 250 I.E.، وأدرينالين، ومحلول ملحي 0,9 % للحقن، ومحاقن وإبر، وقثاطر، ومستلزمات قياس السكر، وضمادات."
    },
    "stateText": {
      "voll": {
        "de": "Rot-weiß markiertes Regal, alles vorhanden, Inventurliste daneben.",
        "en": "Red-and-white marked shelf, everything present, inventory list beside it.",
        "ar": "رف معلَّم بالأحمر والأبيض، كل الأصناف حاضرة، وقائمة الجرد بجانبه."
      },
      "teil": {
        "de": "Zwei Lücken im Regal, zwei leere Felder auf der Liste.",
        "en": "Two gaps on the shelf, two empty fields on the list.",
        "ar": "فراغان على الرف، وخانتان فارغتان في القائمة."
      },
      "nicht": {
        "de": "Kein Regal, keine Liste – eine Packung Kohle zwischen normaler Ware.",
        "en": "No shelf, no list – one pack of charcoal among normal stock.",
        "ar": "لا رف ولا قائمة، وعلبة فحم واحدة بين البضاعة العادية."
      }
    },
    "korrektur": {
      "text": {
        "de": "Fehlendes sofort bestellen und die Liste aushängen.",
        "en": "Order what's missing at once and post the list.",
        "ar": "أطلب الناقص فوراً، وأعلّق القائمة."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Wir bestellen, wenn es verlangt wird.",
      "en": "We'll order it when it's asked for.",
      "ar": "«نطلبه حين يُطلب منّا»."
    },
    "inspektor": {
      "de": "Ein Kind hat Tabletten verschluckt, die Mutter ist auf dem Weg zu Ihnen. Wo ist die Kohle?",
      "en": "A child has swallowed tablets, the mother is on her way to you. Where is the charcoal?",
      "ar": "طفل ابتلع أقراصاً، وأمه في الطريق إليكم. أين الفحم الطبي؟"
    }
  },
  {
    "id": "ch07_11",
    "ch": "ch07",
    "bereich": 7,
    "typ": "recht",
    "star": true,
    "gewicht": "S",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Betäubungsmittel im Notfallvorrat",
      "en": "Narcotics in the emergency stock",
      "ar": "المواد المخدّرة في الاحتياطي (Notfallvorrat)"
    },
    "frage": {
      "de": "Liegt im BtM-Tresor der Notfallvorrat in allen drei Formen – zur Injektion, zum Einnehmen mit schneller und mit veränderter Freisetzung?",
      "en": "Does the narcotics safe hold the emergency stock in all three forms – injectable, oral immediate-release and oral modified-release?",
      "ar": "هل في خزنة المواد المخدّرة (BtM) قسم الاحتياطي (Notfallvorrat) بأشكاله الثلاثة: حقن، وشكل فموي سريع التحرير، وشكل فموي ممتد التحرير؟"
    },
    "stateText": {
      "voll": {
        "de": "Markiertes Fach im Tresor mit Ampullen, Tropfen und Tabletten.",
        "en": "Marked compartment in the safe with ampoules, drops and tablets.",
        "ar": "رف معلَّم داخل الخزنة عليه أمبولات وقطرات وأقراص."
      },
      "teil": {
        "de": "Ampullen und Tabletten da – der Platz der Tropfen ist leer.",
        "en": "Ampoules and tablets present – the drops' place is empty.",
        "ar": "أمبولات وأقراص، ومكان القطرات فارغ."
      },
      "nicht": {
        "de": "Im Tresor nur normale Ware, kein markiertes Fach.",
        "en": "Only normal stock in the safe, no marked compartment.",
        "ar": "في الخزنة البضاعة العادية فقط، ولا رف معلَّم."
      }
    },
    "korrektur": {
      "text": {
        "de": "Fehlende Darreichungsformen bestellen.",
        "en": "Order the missing dosage forms.",
        "ar": "أطلب الأشكال الناقصة."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Das hat bei uns noch nie jemand verlangt.",
      "en": "Nobody has ever asked us for that.",
      "ar": "«لم يُطلب منّا هذا قط»."
    },
    "inspektor": {
      "de": "Ein Krebspatient im Nachtdienst, der Schmerz wartet nicht. Wo ist das schnell wirksame Opioid?",
      "en": "A cancer patient during night duty, and the pain won't wait. Where is the fast-acting opioid?",
      "ar": "مريض سرطان في المناوبة الليلية، والألم لا ينتظر. أين المخدّر السريع؟"
    }
  },
  {
    "id": "ch07_12",
    "ch": "ch07",
    "bereich": 7,
    "typ": "praxis",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Notfallvorrat abgegrenzt und gekennzeichnet",
      "en": "Emergency stock separated and marked",
      "ar": "عزل الاحتياطي (Notfallvorrat) وتعليمه"
    },
    "frage": {
      "de": "Ist der Notfallvorrat an seinen drei Orten – Box im Kühlschrank, Fach im Tresor, Regal im Lager – abgegrenzt und gekennzeichnet, damit er nicht versehentlich abverkauft wird?",
      "en": "Is the emergency stock separated and marked in its three places – a box in the fridge, a compartment in the safe, a shelf in the stockroom – so it isn't sold by mistake?",
      "ar": "هل الاحتياطي (Notfallvorrat) معزول ومعلَّم في أماكنه الثلاثة: صندوق في البراد، وقسم في الخزنة، ورف في المخزن، حتى لا يُصرف في البيع العادي بالخطأ؟"
    },
    "stateText": {
      "voll": {
        "de": "Im Kühlschrank eine rot-weiß markierte Box mit zwei Packungen Tetanus-Impfstoff.",
        "en": "A red-and-white marked box in the fridge with two packs of tetanus vaccine.",
        "ar": "في البراد صندوق بشريط أحمر وأبيض، فيه علبتا لقاح الكزاز."
      },
      "teil": {
        "de": "Keine Box – der Tetanus-Impfstoff steht zwischen dem Insulin.",
        "en": "No box – the tetanus vaccine stands among the insulin.",
        "ar": "لا صندوق. لقاح الكزاز بين الأنسولين."
      },
      "nicht": {
        "de": "Die letzte Packung Tetanus-Impfstoff wandert in eine Abgabetüte, kein Ersatz.",
        "en": "The last pack of tetanus vaccine goes into a dispensing bag, no replacement.",
        "ar": "آخر علبة لقاح كزاز تذهب إلى كيس صرف (Abgabe)، ولا بديل بعدها."
      }
    },
    "korrektur": {
      "text": {
        "de": "Alle drei Orte abgrenzen und kennzeichnen, Abgegebenes nachbestellen.",
        "en": "Separate and mark all three places, reorder what was dispensed.",
        "ar": "أعزل الأماكن الثلاثة وأعلّمها، وأطلب بديلاً لما صُرف."
      },
      "wer": "leitung",
      "frist": "1w"
    },
    "fehlgriff": {
      "de": "Im Stress aus dem Notfallvorrat abgeben und das Nachbestellen vergessen.",
      "en": "Dispensing from the emergency stock in a rush and forgetting to reorder.",
      "ar": "أن أصرف من الاحتياطي (Notfallvorrat) في الزحمة وأنسى التعويض."
    },
    "inspektor": {
      "de": "Die letzte Tetanus-Impfung ging heute in einer Tüte hinaus. Und wer schneidet sich heute Nacht?",
      "en": "The last tetanus vaccine left today in a bag. And who cuts himself tonight?",
      "ar": "آخر لقاح كزاز خرج اليوم في كيس. ومن يجرح يده الليلة؟"
    }
  },
  {
    "id": "ch07_13",
    "ch": "ch07",
    "bereich": 7,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Verfall im Notfallvorrat",
      "en": "Expiry in the emergency stock",
      "ar": "الانتهاء في الاحتياطي (Notfallvorrat)"
    },
    "frage": {
      "de": "Steht auf der Inventurliste das Verfalldatum jeder Position, wird der Notfallvorrat monatlich geprüft und vor Ablauf ersetzt?",
      "en": "Does the inventory list show each item's expiry date, is the emergency stock checked monthly and replaced before expiry?",
      "ar": "هل في قائمة الجرد تاريخ انتهاء كل صنف، ويُفحص الاحتياطي (Notfallvorrat) شهرياً ويُستبدل قبل الانتهاء؟"
    },
    "stateText": {
      "voll": {
        "de": "Monatliche Unterschriften lückenlos.",
        "en": "Monthly signatures without gaps.",
        "ar": "توقيعات شهرية متتالية بلا انقطاع."
      },
      "teil": {
        "de": "Monatlich unterschrieben – aber das Immunglobulin daneben ist abgelaufen.",
        "en": "Signed monthly – but the immunoglobulin beside it has expired.",
        "ar": "التوقيعات مكتملة، لكن الغلوبولين المناعي بجانبها منتهٍ."
      },
      "nicht": {
        "de": "Keine Unterschriftenspalte, drei Packungen abgelaufen.",
        "en": "No signature column, three packs expired.",
        "ar": "لا عمود توقيع، وثلاث علب منتهية."
      }
    },
    "korrektur": {
      "text": {
        "de": "Abgelaufenes ersetzen und die Monatsprüfung festlegen.",
        "en": "Replace what has expired and fix the monthly check.",
        "ar": "أستبدل المنتهي، وأثبّت الفحص الشهري."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Die Monatsprüfung abzeichnen, ohne die Daten zu lesen.",
      "en": "Signing the monthly check without reading the dates.",
      "ar": "أن أوقّع الفحص الشهري دون أن أقرأ التواريخ."
    },
    "inspektor": {
      "de": "Sie haben diesen Monat die Prüfung unterschrieben. Und diese Packung auf demselben Regal ist abgelaufen?",
      "en": "You signed this month's check. And this pack on the same shelf has expired?",
      "ar": "وقّعتم الفحص هذا الشهر. وهذه العلبة منتهية على الرف نفسه؟"
    }
  },
  {
    "id": "ch07_14",
    "ch": "ch07",
    "bereich": 10,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "aushang",
    "titel": {
      "de": "Nächstes Notfalldepot",
      "en": "Nearest emergency depot",
      "ar": "أقرب مستودع طوارئ"
    },
    "frage": {
      "de": "Ist in der Apotheke vermerkt, wo das nächste Notfalldepot für seltene Seren und Antidote liegt – etwa Schlangengift-Immunserum oder Tollwut-Impfstoff – und wie es nachts erreichbar ist?",
      "en": "Is it noted in the pharmacy where the nearest emergency depot for rare sera and antidotes is – such as snake antivenom or rabies vaccine – and how to reach it at night?",
      "ar": "هل مكتوب في الصيدلية أين أقرب مستودع طوارئ (Notfalldepot) للأمصال والترياقات النادرة، كمصل الأفاعي ولقاح داء الكلب، وكيف يُتصل به ليلاً؟"
    },
    "stateText": {
      "voll": {
        "de": "Laminiertes Blatt am Notdiensttelefon: Karte, Tages- und Nachtnummer.",
        "en": "Laminated sheet at the night-service phone: map, day and night numbers.",
        "ar": "ورقة مغلّفة بجانب هاتف المناوبة (Notdienst): خريطة، ورقم نهاري وليلي."
      },
      "teil": {
        "de": "Karte und Tagesnummer – das Feld für die Nachtnummer ist leer.",
        "en": "Map and day number – the night-number field is empty.",
        "ar": "الخريطة والرقم النهاري، وخانة الرقم الليلي فارغة."
      },
      "nicht": {
        "de": "Die Wand neben dem Notdiensttelefon ist leer.",
        "en": "The wall beside the night-service phone is bare.",
        "ar": "الجدار بجانب هاتف المناوبة (Notdienst) فارغ."
      }
    },
    "korrektur": {
      "text": {
        "de": "Adresse sowie Tages- und Nachtnummer aufschreiben und am Notdiensttelefon aushängen.",
        "en": "Write down the address and day and night numbers and post them at the night-service phone.",
        "ar": "أكتب العنوان والرقمين، النهاري والليلي، وأعلّقها بجانب هاتف المناوبة (Notdienst)."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Wir rufen den Giftnotruf an, der weiß es.",
      "en": "We'll call the poison centre, they'll know.",
      "ar": "«نتصل بمركز السموم وهو يدلّنا»."
    },
    "inspektor": {
      "de": "Um zwei Uhr nachts hat ein Hund ein Kind gebissen. Woher bekommen Sie den Impfstoff innerhalb einer Stunde?",
      "en": "At 2 a.m. a dog has bitten a child. Where do you get the vaccine within an hour?",
      "ar": "عضّ كلب طفلاً في الثانية ليلاً. من أين تأتون باللقاح خلال ساعة؟"
    }
  }
];
