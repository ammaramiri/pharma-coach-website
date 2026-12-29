/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["revision_ch05"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
window.PCRevisionChapters=window.PCRevisionChapters||{};
window.PCRevisionChapters.ch05=[
  {
    "id": "ch05_01",
    "ch": "ch05",
    "bereich": 10,
    "typ": "recht",
    "star": true,
    "gewicht": "S",
    "profil": "immer",
    "beleg": "betrieb",
    "titel": {
      "de": "Prüfung der Ausgangsstoffe",
      "en": "Testing of starting materials",
      "ar": "فحص المواد الأولية (Ausgangsstoffe)"
    },
    "frage": {
      "de": "Gibt es zu jedem vorrätigen Ausgangsstoff ein Prüfprotokoll mit Identitätsprüfung, eigenem Messwert, interner Prüfnummer, Nachtestdatum und Freigabe durch einen Apotheker?",
      "en": "Is there a test record for every starting material in stock, with identity test, own measured value, internal test number, retest date and pharmacist release?",
      "ar": "هل لكل مادة أولية (Ausgangsstoffe) في المخزون محضر فحص (Prüfprotokoll) فيه فحص الهوية، والقيمة التي قستُها بنفسي، ورقم الفحص الداخلي، وموعد إعادة الفحص، وإفراج صيدلي؟"
    },
    "stateText": {
      "voll": {
        "de": "Prüfprotokoll mit eingetragenem Messwert, Zertifikat angeheftet.",
        "en": "Test record with the measured value entered, certificate attached.",
        "ar": "محضر فحص (Prüfprotokoll) فيه القيمة المقيسة، وشهادة المورّد (Prüfzertifikat) مدبّسة خلفه."
      },
      "teil": {
        "de": "Im Ergebnisfeld nur „entspricht“ und ein Haken – kein Messwert.",
        "en": "Result field says only “complies” with a tick – no measured value.",
        "ar": "خانة النتيجة فيها «مطابق» وعلامة صحّ فقط، بلا رقم."
      },
      "nicht": {
        "de": "Zwei Gefäße ohne Prüfprotokoll und ohne Kennzeichnung „ungeprüft“.",
        "en": "Two containers with no test record and no “untested” marking.",
        "ar": "وعاءان بلا محضر فحص (Prüfprotokoll)، ولا علامة «غير مفحوص» عليهما."
      }
    },
    "korrektur": {
      "text": {
        "de": "Ungeprüfte Stoffe sofort sperren, prüfen oder aussondern; künftig den tatsächlichen Messwert eintragen.",
        "en": "Quarantine untested substances at once, test or discard them; record the actual measured value from now on.",
        "ar": "أوقف المادتين وأعزلهما، ثم أفحصهما أو أستبعدهما، وأسجّل القيمة المقيسة فعلاً من الآن."
      },
      "wer": "pta",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Das Herstellerzertifikat allein als Prüfung werten.",
      "en": "Counting the supplier certificate alone as the test.",
      "ar": "أن أعدّ شهادة المورّد وحدها فحصاً."
    },
    "inspektor": {
      "de": "„Entspricht“ ist kein Messwert. Welche Temperatur haben Sie gemessen?",
      "en": "“Complies” is not a measurement. What temperature did you measure?",
      "ar": "«مطابق» ليست قيمة مقيسة. كم درجة قستُم؟"
    }
  },
  {
    "id": "ch05_02",
    "ch": "ch05",
    "bereich": 7,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Ungeprüfte Ausgangsstoffe",
      "en": "Untested starting materials",
      "ar": "المواد غير المفحوصة"
    },
    "frage": {
      "de": "Steht ein eingegangener Stoff bis zur Prüfung getrennt an einem als „ungeprüft“ gekennzeichneten Platz (Quarantäne) – nicht zwischen geprüften Stoffen?",
      "en": "Is a newly received substance kept apart in a place marked “untested” (quarantine) until tested – not among tested ones?",
      "ar": "هل المادة الواصلة قبل فحصها معزولة في مكان معلَّم «غير مفحوص»، لا بين المواد المفحوصة؟"
    },
    "stateText": {
      "voll": {
        "de": "Rotes Quarantänefach mit zwei neuen Gefäßen, geprüfte Stoffe getrennt.",
        "en": "Red quarantine shelf with two new containers, tested substances separate.",
        "ar": "رف أحمر للحجر عليه وعاءان جديدان، والمواد المفحوصة على رف آخر."
      },
      "teil": {
        "de": "Ein neues Gefäß mit Lieferantensiegel steht noch zwischen den geprüften Stoffen.",
        "en": "A new container with the supplier's seal still stands among tested substances.",
        "ar": "وعاء جديد بختم المورّد ما زال بين المواد المفحوصة."
      },
      "nicht": {
        "de": "Kein Quarantänefach – neue und alte Gefäße gemischt.",
        "en": "No quarantine shelf – new and old containers mixed.",
        "ar": "لا رف للحجر، والأوعية الجديدة والقديمة مختلطة."
      }
    },
    "korrektur": {
      "text": {
        "de": "Stoff ins gekennzeichnete Fach stellen und jeden Eingang sofort kennzeichnen.",
        "en": "Move the substance to the marked shelf and mark every delivery on arrival.",
        "ar": "أنقل المادة إلى الرف المعلَّم، وأعلّم كل مادة فور وصولها."
      },
      "wer": "pta",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Wir prüfen sie heute noch, umstellen lohnt nicht.",
      "en": "We'll test it today, no point moving it.",
      "ar": "«سنفحصها اليوم، فلا داعي لنقلها»."
    },
    "inspektor": {
      "de": "Welches dieser Gefäße ist geprüft? Wenn ich es nicht sehe, sieht es keiner.",
      "en": "Which of these containers is tested? If I can't tell by looking, nobody can.",
      "ar": "أيّ هذه الأوعية مفحوص؟ إن لم أستطع أن أعرف بالنظر، فلا أحد يستطيع."
    }
  },
  {
    "id": "ch05_03",
    "ch": "ch05",
    "bereich": 10,
    "typ": "recht",
    "star": true,
    "gewicht": "G",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Reagenzien",
      "en": "Reagents",
      "ar": "الكواشف (Reagenzien)"
    },
    "frage": {
      "de": "Ist jedes Reagenz mit Namen und Herstellungsdatum gekennzeichnet und dicht verschlossen?",
      "en": "Is every reagent labelled with name and preparation date and tightly closed?",
      "ar": "هل كل كاشف معلَّم بالاسم وتاريخ التحضير، وأوعيته محكمة الإغلاق؟"
    },
    "stateText": {
      "voll": {
        "de": "Alle Reagenzflaschen verschlossen und vollständig etikettiert.",
        "en": "All reagent bottles closed and fully labelled.",
        "ar": "كل زجاجات الكواشف مغلقة وملصقاتها كاملة."
      },
      "teil": {
        "de": "Bei einer Flasche fehlt das Datum.",
        "en": "One bottle lacks the date.",
        "ar": "زجاجة واحدة بلا تاريخ."
      },
      "nicht": {
        "de": "Eine Flasche ohne Etikett, eine ohne Deckel.",
        "en": "One bottle unlabelled, one without a cap.",
        "ar": "زجاجة بلا ملصق، وأخرى بلا غطاء."
      }
    },
    "korrektur": {
      "text": {
        "de": "Reagenzien kennzeichnen, Unbekanntes aussondern.",
        "en": "Label the reagents, discard anything unknown.",
        "ar": "أعلّم الكواشف وأستبعد المجهول."
      },
      "wer": "pta",
      "frist": "1w"
    },
    "fehlgriff": {
      "de": "Wir wissen, dass die kleine Flasche Jod ist.",
      "en": "We know the little bottle is iodine.",
      "ar": "«نعرف أن الزجاجة الصغيرة هي اليود»."
    },
    "inspektor": {
      "de": "Wann wurde dieses Reagenz angesetzt? Reagenzien verderben wie Arzneimittel.",
      "en": "When was this reagent prepared? Reagents go off just like medicines.",
      "ar": "متى حُضّر هذا الكاشف؟ الكواشف تفسد كما تفسد الأدوية."
    }
  },
  {
    "id": "ch05_04",
    "ch": "ch05",
    "bereich": 9,
    "typ": "ausserhalb",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Augendusche",
      "en": "Eye wash",
      "ar": "غسّالة العين (Augendusche)"
    },
    "frage": {
      "de": "Ist im Labor eine einsatzbereite Augendusche vorhanden, mit bekanntem Ablauf- oder Prüfdatum?",
      "en": "Is there a ready-to-use eye wash in the laboratory with a known expiry or check date?",
      "ar": "هل في المختبر (Labor) غسّالة عين جاهزة ومعروف موعد انتهائها أو فحصها؟"
    },
    "stateText": {
      "voll": {
        "de": "Augendusche an der Wand neben dem Becken, grünes Datumsetikett.",
        "en": "Eye wash on the wall next to the sink, green date label.",
        "ar": "غسّالة عين على الجدار بجانب المغسلة، بملصق تاريخ أخضر."
      },
      "teil": {
        "de": "Die Augendusche ist abgelaufen.",
        "en": "The eye wash has expired.",
        "ar": "غسّالة العين منتهية."
      },
      "nicht": {
        "de": "Nur eine leere Halterung an der Wand.",
        "en": "Only an empty bracket on the wall.",
        "ar": "حامل فارغ على الجدار فقط."
      }
    },
    "korrektur": {
      "text": {
        "de": "Neue Augendusche anbringen und das Ablaufdatum notieren.",
        "en": "Fit a new eye wash and note its expiry date.",
        "ar": "أركّب غسّالة جديدة، وأسجّل تاريخ انتهائها."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Wir spülen am Wasserhahn.",
      "en": "We rinse at the tap.",
      "ar": "«نغسل العين من الصنبور»."
    },
    "inspektor": {
      "de": "Wenn jetzt Säure in das Auge Ihres Kollegen spritzt – wie viele Sekunden brauchen Sie bis zum Wasser?",
      "en": "If acid splashes into your colleague's eye now – how many seconds until you reach water?",
      "ar": "لو تطاير حمض في عين زميلكم الآن، فكم ثانية تحتاجون لتجدوا الماء؟"
    }
  },
  {
    "id": "ch05_05",
    "ch": "ch05",
    "bereich": 2,
    "typ": "recht",
    "star": true,
    "gewicht": "G",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Labor aufgeräumt und bestimmungsgemäß genutzt",
      "en": "Laboratory tidy and used for its purpose",
      "ar": "المختبر (Labor) مرتّب ومستعمل لغرضه"
    },
    "frage": {
      "de": "Sind Boden und Flächen des Labors glatt und sauber, und wird es zur Prüfung genutzt – nicht als Lager?",
      "en": "Are the laboratory's floor and surfaces smooth and clean, and is it used for testing – not storage?",
      "ar": "هل أرض المختبر (Labor) وأسطحه ملساء ونظيفة، وهل هو مستعمل للفحص لا للتخزين؟"
    },
    "stateText": {
      "voll": {
        "de": "Freie Flächen, nur Geräte.",
        "en": "Clear surfaces, only instruments.",
        "ar": "الأسطح فارغة إلا من الأجهزة."
      },
      "teil": {
        "de": "Drei Kartons auf dem Boden neben dem Tisch.",
        "en": "Three boxes on the floor next to the bench.",
        "ar": "ثلاثة كراتين على الأرض بجانب الطاولة."
      },
      "nicht": {
        "de": "Der Labortisch ist mit Kartons und Warentüten zugestellt.",
        "en": "The lab bench is buried under boxes and goods bags.",
        "ar": "الطاولة مغطاة بالكراتين وأكياس البضاعة."
      }
    },
    "korrektur": {
      "text": {
        "de": "Labor räumen und wieder bestimmungsgemäß nutzen.",
        "en": "Clear the lab and use it for its purpose again.",
        "ar": "أفرغ المختبر وأعيده لغرضه."
      },
      "wer": "leitung",
      "frist": "1w"
    },
    "fehlgriff": {
      "de": "Nur vorübergehend, bis das Lager leer ist.",
      "en": "Only temporarily, until the stockroom is cleared.",
      "ar": "«مؤقتاً فقط، حتى يُفرغ المخزن»."
    },
    "inspektor": {
      "de": "Das Labor ist kein Ausweichlager. Wo prüfen Sie, wenn der Tisch zugestellt ist?",
      "en": "The lab is no overflow store. Where do you test when the bench is covered?",
      "ar": "المختبر ليس مخزناً احتياطياً. أين تفحصون المواد حين تكون الطاولة مغطاة؟"
    }
  },
  {
    "id": "ch05_06",
    "ch": "ch05",
    "bereich": 3,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "wepa",
    "titel": {
      "de": "Kalibrierung von Schmelzpunktgerät und Refraktometer",
      "en": "Calibration of melting-point apparatus and refractometer",
      "ar": "معايرة جهاز الانصهار وجهاز الانكسار"
    },
    "frage": {
      "de": "Wird das Schmelzpunktgerät mit Referenzsubstanzen (Vanillin 82 °C, Phenacetin 136 °C, Coffein 237 °C) und das Refraktometer mit destilliertem Wasser mindestens jährlich kalibriert und dokumentiert?",
      "en": "Is the melting-point apparatus calibrated with reference substances (vanillin 82 °C, phenacetin 136 °C, caffeine 237 °C) and the refractometer with distilled water at least yearly, with documentation?",
      "ar": "هل يُعايَر جهاز الانصهار بمواد مرجعية (الفانيلين 82 درجة، والفيناسيتين 136، والكافيين 237)، وجهاز الانكسار بالماء المقطّر، مرة في السنة على الأقل، مع توثيق؟"
    },
    "stateText": {
      "voll": {
        "de": "Kalibrierbericht mit zwei Haken, Referenzsubstanzen griffbereit.",
        "en": "Calibration report with two ticks, reference substances to hand.",
        "ar": "تقرير معايرة بعلامتي صحّ، والقوارير المرجعية جاهزة."
      },
      "teil": {
        "de": "Im Bericht fehlt das Refraktometer.",
        "en": "The refractometer is missing from the report.",
        "ar": "خانة جهاز الانكسار في التقرير فارغة."
      },
      "nicht": {
        "de": "Kein Bericht, keine Referenzsubstanzen.",
        "en": "No report, no reference substances.",
        "ar": "لا تقرير ولا قوارير مرجعية."
      }
    },
    "korrektur": {
      "text": {
        "de": "Beide Geräte kalibrieren, dokumentieren und einen jährlichen Termin festlegen.",
        "en": "Calibrate both instruments, document it and set a yearly date.",
        "ar": "أعايرهما وأوثّق، وأثبّت موعداً سنوياً."
      },
      "wer": "pta",
      "frist": "2w"
    },
    "fehlgriff": {
      "de": "Das Gerät zeigt eine Zahl an, also stimmt es.",
      "en": "The device shows a number, so it must be right.",
      "ar": "أن أعدّ الجهاز صحيحاً لأنه يعطي رقماً."
    },
    "inspektor": {
      "de": "Jede Identitätsprüfung dieser Apotheke läuft über dieses Gerät. Wer garantiert, dass seine Zahl stimmt?",
      "en": "Every identity test in this pharmacy runs through this device. Who guarantees its number is right?",
      "ar": "كل فحص هوية في هذه الصيدلية يمرّ بهذا الجهاز. من يضمن أن رقمه صحيح؟"
    }
  },
  {
    "id": "ch05_07",
    "ch": "ch05",
    "bereich": 3,
    "typ": "praxis",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "wepa",
    "titel": {
      "de": "Jährliche Wartung der Laborgeräte",
      "en": "Annual servicing of lab instruments",
      "ar": "الصيانة السنوية لأجهزة المختبر"
    },
    "frage": {
      "de": "Gibt es für jedes Laborgerät – Mikroskop, UV-Lampe, Wasserbad, Trockenschrank, Autoklav – einen Wartungsbericht dieses Jahres mit Gerätenamen und Seriennummer?",
      "en": "Is there a service report from this year for every lab instrument – microscope, UV lamp, water bath, drying oven, autoclave – with name and serial number?",
      "ar": "هل لكل جهاز في المختبر (Labor) تقرير صيانة لهذا العام، باسمه ورقمه التسلسلي: المجهر، والمصباح فوق البنفسجي، وحمّام الماء، وفرن التجفيف، وجهاز التعقيم؟"
    },
    "stateText": {
      "voll": {
        "de": "Servicebericht mit allen Geräten, bei jedem ein grüner Haken.",
        "en": "Service report listing every instrument, each with a green tick.",
        "ar": "تقرير خدمة فيه كل الأجهزة، وبجانب كل منها علامة صحّ خضراء."
      },
      "teil": {
        "de": "Zwei Geräte im Bericht ohne Haken.",
        "en": "Two instruments in the report have no tick.",
        "ar": "جهازان في التقرير بلا علامة صحّ."
      },
      "nicht": {
        "de": "Der letzte Bericht ist Jahre alt.",
        "en": "The last report is years old.",
        "ar": "آخر تقرير قديم منذ سنوات."
      }
    },
    "korrektur": {
      "text": {
        "de": "Wartung für die fehlenden Geräte beauftragen.",
        "en": "Order servicing for the missing instruments.",
        "ar": "أطلب الصيانة للأجهزة الناقصة."
      },
      "wer": "leitung",
      "frist": "4w"
    },
    "fehlgriff": {
      "de": "Das Gerät läuft doch – wozu Wartung?",
      "en": "It works – why service it?",
      "ar": "«الجهاز يعمل، فلماذا الصيانة؟»."
    },
    "inspektor": {
      "de": "Die letzte Wartung dieses Mikroskops ist drei Jahre her. Trauen Sie dem, was Sie darin sehen?",
      "en": "This microscope was last serviced three years ago. Do you trust what you see in it?",
      "ar": "آخر صيانة لهذا المجهر قبل ثلاث سنوات. هل تثقون بما ترونه فيه؟"
    }
  },
  {
    "id": "ch05_08",
    "ch": "ch05",
    "bereich": 3,
    "typ": "recht",
    "star": true,
    "gewicht": "G",
    "profil": "immer",
    "beleg": "wepa",
    "titel": {
      "de": "Kalibriernachweis der Thermometer",
      "en": "Thermometer calibration proof",
      "ar": "إثبات دقّة موازين الحرارة"
    },
    "frage": {
      "de": "Gibt es für jedes Thermometer der Apotheke – Kühlschrank, Lager, Labor – einen Kalibrier- oder Genauigkeitsnachweis?",
      "en": "Is there calibration or accuracy proof for every thermometer in the pharmacy – fridge, stockroom, lab?",
      "ar": "هل لكل ميزان حرارة في الصيدلية (البراد، والمخزن، والمختبر) إثبات معايرة أو شهادة دقّة؟"
    },
    "stateText": {
      "voll": {
        "de": "Zu jedem Thermometer ein Zertifikat.",
        "en": "A certificate for every thermometer.",
        "ar": "لكل ميزان حرارة شهادة."
      },
      "teil": {
        "de": "Für eines der drei fehlt der Nachweis.",
        "en": "One of the three has no proof.",
        "ar": "أحد الموازين الثلاثة بلا شهادة."
      },
      "nicht": {
        "de": "Kein einziger Nachweis.",
        "en": "Not a single proof.",
        "ar": "لا شهادة لأي منها."
      }
    },
    "korrektur": {
      "text": {
        "de": "Fehlende Nachweise anfordern oder Thermometer ersetzen.",
        "en": "Request missing proof or replace the thermometers.",
        "ar": "أطلب الشهادات الناقصة أو أستبدل الموازين."
      },
      "wer": "leitung",
      "frist": "4w"
    },
    "fehlgriff": {
      "de": "Die Zahl auf dem Display reicht.",
      "en": "The number on the display is enough.",
      "ar": "«الرقم على الشاشة يكفي»."
    },
    "inspektor": {
      "de": "Der Kühlschrank zeigt 5 Grad. Woher wissen Sie, dass das Thermometer nicht um zwei Grad danebenliegt?",
      "en": "The fridge shows 5 degrees. How do you know the thermometer isn't two degrees out?",
      "ar": "البراد يقول 5 درجات. وكيف تعرفون أن الميزان نفسه لا يخطئ بدرجتين؟"
    }
  },
  {
    "id": "ch05_09",
    "ch": "ch05",
    "bereich": 3,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "wepa",
    "titel": {
      "de": "Abzug",
      "en": "Fume hood",
      "ar": "خزانة الشفط"
    },
    "frage": {
      "de": "Ist der Abzug leer, funktioniert die Strömungsanzeige, gibt es ein jährliches Prüfprotokoll – und liegen die Protokolle der letzten drei Jahre vor?",
      "en": "Is the fume hood empty, the airflow indicator working, is there a yearly test record – and are the last three years' records available?",
      "ar": "هل خزانة الشفط فارغة، ومؤشّر الهواء يعمل، ولها محضر فحص (Prüfprotokoll) سنوي، ومحاضر السنوات الثلاث الأخيرة جاهزة؟"
    },
    "stateText": {
      "voll": {
        "de": "Leerer Abzug, grüne Anzeige, Prüfplakette am Glas.",
        "en": "Empty hood, green indicator, test sticker on the glass.",
        "ar": "الخزانة فارغة، ومؤشّر الهواء أخضر، وعلى الزجاج ملصق فحص."
      },
      "teil": {
        "de": "Im Abzug stehen drei große Kanister.",
        "en": "Three large canisters stand inside the hood.",
        "ar": "داخل الخزانة ثلاث عبوات كبيرة."
      },
      "nicht": {
        "de": "Anzeige rot, Prüfplakette verblasst und abgelöst.",
        "en": "Indicator red, test sticker faded and peeling.",
        "ar": "مؤشّر الهواء أحمر، وملصق الفحص باهت ومقشّر."
      }
    },
    "korrektur": {
      "text": {
        "de": "Abzug räumen, Prüfung beauftragen, bis dahin keine Arbeiten mit gefährlichen Dämpfen.",
        "en": "Clear the hood, order testing, no work with hazardous vapours until then.",
        "ar": "أُفرغ الخزانة، وأطلب الفحص، ولا أعمل بأبخرة خطرة حتى يتم."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Den Abzug als Stauraum nutzen, er wird ja selten gebraucht.",
      "en": "Using the hood as storage – it's rarely used.",
      "ar": "أن أعدّها مكان تخزين لأنها «نادراً ما تُستعمل»."
    },
    "inspektor": {
      "de": "Der Abzug ist kein Lager für Brennbares. Und wo ist das Prüfprotokoll dieses Jahres?",
      "en": "The hood is no store for flammables. And where is this year's test record?",
      "ar": "خزانة الشفط ليست مخزناً للمواد القابلة للاشتعال. وأين محضر فحص (Prüfprotokoll) هذا العام؟"
    }
  },
  {
    "id": "ch05_10",
    "ch": "ch05",
    "bereich": 9,
    "typ": "ausserhalb",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "wepa",
    "titel": {
      "de": "Gefahrstoffverzeichnis und Sicherheitsdatenblätter",
      "en": "Hazardous-substance register and safety data sheets",
      "ar": "قائمة المواد الخطرة وصحائف بياناتها"
    },
    "frage": {
      "de": "Gibt es ein Verzeichnis aller Gefahrstoffe der Apotheke und zu jedem Stoff ein aktuelles Sicherheitsdatenblatt griffbereit?",
      "en": "Is there a register of all hazardous substances in the pharmacy, with a current safety data sheet for each to hand?",
      "ar": "هل أجد قائمة بكل المواد الخطرة (Gefahrstoffverzeichnis) في الصيدلية، ولكل مادة صحيفة بيانات سلامة (Sicherheitsdatenblatt) حالية في متناول اليد؟"
    },
    "stateText": {
      "voll": {
        "de": "Ordner mit Verzeichnis vorn und Datenblättern hinter Registern.",
        "en": "Folder with the register in front and data sheets behind dividers.",
        "ar": "ملف في أوله القائمة، وخلفها الصحائف بفواصل."
      },
      "teil": {
        "de": "Hinter drei Registern leere Hüllen.",
        "en": "Empty sleeves behind three dividers.",
        "ar": "ثلاثة فواصل خلفها أغلفة فارغة."
      },
      "nicht": {
        "de": "Kein Ordner – zwei zerknitterte Datenblätter lose auf dem Tisch.",
        "en": "No folder – two crumpled data sheets loose on the bench.",
        "ar": "لا ملف. صحيفتان مجعّدتان بين الأوراق على الطاولة."
      }
    },
    "korrektur": {
      "text": {
        "de": "Verzeichnis und Datenblätter vervollständigen und den Ordner im Labor ablegen.",
        "en": "Complete the register and data sheets and keep the folder in the lab.",
        "ar": "أستكمل القائمة والصحائف، وأحفظ الملف في المختبر."
      },
      "wer": "pta",
      "frist": "2w"
    },
    "fehlgriff": {
      "de": "Die Datenblätter hat der Hersteller online.",
      "en": "The manufacturer has the data sheets online.",
      "ar": "«الصحائف عند الشركة على الإنترنت»."
    },
    "inspektor": {
      "de": "Dieses Lösungsmittel ist gerade ausgelaufen. Wo ist sein Datenblatt, und was steht dort zur Ersten Hilfe?",
      "en": "This solvent has just spilled. Where is its data sheet, and what does it say about first aid?",
      "ar": "انسكب هذا المذيب الآن. أين صحيفته؟ وماذا تقول عن الإسعاف؟"
    }
  },
  {
    "id": "ch05_11",
    "ch": "ch05",
    "bereich": 9,
    "typ": "ausserhalb",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Entzündbare Flüssigkeiten",
      "en": "Flammable liquids",
      "ar": "السوائل القابلة للاشتعال"
    },
    "frage": {
      "de": "Ist die Menge entzündbarer Flüssigkeiten im Labor klein, in kleinen Gebinden und fern von Zündquellen – höchstens 20 kg, davon höchstens 10 kg extrem entzündbar, Glas bis 2,5 l, bruchsicher bis 10 l –, steht der Rest im Sicherheitsschrank, und hängt das Warnschild?",
      "en": "Is the amount of flammable liquids in the lab small, in small containers and away from ignition sources – at most 20 kg, of which at most 10 kg extremely flammable, glass up to 2.5 l, unbreakable up to 10 l – is the rest in a safety cabinet, and is the warning sign posted?",
      "ar": "هل كمية السوائل القابلة للاشتعال في المختبر (Labor) صغيرة، في عبوات صغيرة، وبعيدة عن مصادر الشرر؟ الحدّ عشرون كيلوغراماً، منها عشرة على الأكثر شديدة الاشتعال جداً، والزجاج حتى 2,5 لتر وغير القابل للكسر حتى 10 لترات. وهل الباقي في خزانة أمان، ولافتة التحذير معلّقة؟"
    },
    "stateText": {
      "voll": {
        "de": "Gelber Sicherheitsschrank mit Flammensymbol, auf dem Tisch nur eine kleine Flasche.",
        "en": "Yellow safety cabinet with flame symbol, only one small bottle on the bench.",
        "ar": "خزانة أمان صفراء عليها لافتة لهب، وعلى الطاولة زجاجة صغيرة واحدة."
      },
      "teil": {
        "de": "Neben dem Schrank zwei große Kanister am Boden, neben einem Heizlüfter.",
        "en": "Two large canisters on the floor beside the cabinet, next to a fan heater.",
        "ar": "بجانب الخزانة عبوتان كبيرتان على الأرض، بجانب سخّان صغير."
      },
      "nicht": {
        "de": "Kein Sicherheitsschrank, ein Ethanolfass am Boden, kein Warnschild.",
        "en": "No safety cabinet, an ethanol drum on the floor, no warning sign.",
        "ar": "لا خزانة أمان، وبرميل إيثانول على الأرض، ولا لافتة."
      }
    },
    "korrektur": {
      "text": {
        "de": "Überschuss in den Sicherheitsschrank, Heizlüfter entfernen, Warnschild aushängen.",
        "en": "Move the excess into the safety cabinet, remove the heater, post the sign.",
        "ar": "أنقل الفائض إلى خزانة الأمان، وأبعد السخّان، وأعلّق اللافتة."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Im Großgebinde ist es günstiger.",
      "en": "It's cheaper in bulk.",
      "ar": "«الشراء بالجملة أرخص»."
    },
    "inspektor": {
      "de": "Wie viele Liter Ethanol stehen in diesem Raum? Und wie viele sind erlaubt?",
      "en": "How many litres of ethanol are in this room? And how many are allowed?",
      "ar": "كم لتراً من الإيثانول في هذه الغرفة؟ وكم يسمح القانون؟"
    }
  },
  {
    "id": "ch05_12",
    "ch": "ch05",
    "bereich": 9,
    "typ": "ausserhalb",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Ätzende Stoffe unter Augenhöhe",
      "en": "Corrosives below eye level",
      "ar": "المواد الكاوية تحت مستوى العين"
    },
    "frage": {
      "de": "Steht jeder ätzende Stoff – Säuren und Laugen – in einem Fach unterhalb der Augenhöhe?",
      "en": "Is every corrosive – acids and alkalis – on a shelf below eye level?",
      "ar": "هل كل مادة كاوية (أحماض وقلويات) على رف تحت مستوى العين؟"
    },
    "stateText": {
      "voll": {
        "de": "Das Fach mit ätzenden Stoffen liegt unter der Arbeitsfläche.",
        "en": "The corrosives shelf is below the worktop.",
        "ar": "رف المواد الكاوية منخفض، تحت سطح الطاولة."
      },
      "teil": {
        "de": "Eine Säureflasche steht im obersten Fach über Kopfhöhe.",
        "en": "One acid bottle stands on the top shelf above head height.",
        "ar": "زجاجة حمض واحدة على الرف العلوي فوق الرأس."
      },
      "nicht": {
        "de": "Ein ganzes Fach ätzender Stoffe über Kopfhöhe.",
        "en": "A whole shelf of corrosives above head height.",
        "ar": "رف كامل من المواد الكاوية فوق مستوى الرأس."
      }
    },
    "korrektur": {
      "text": {
        "de": "Alle ätzenden Stoffe in die unteren Fächer stellen.",
        "en": "Move all corrosives to the lower shelves.",
        "ar": "أنزل كل المواد الكاوية إلى الرفوف السفلى."
      },
      "wer": "pta",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Oben ist es weiter weg von Kindern.",
      "en": "Higher up is further from children.",
      "ar": "«الرف العلوي أبعد عن الأطفال»."
    },
    "inspektor": {
      "de": "Wenn diese Flasche von oben rutscht – wohin läuft ihr Inhalt?",
      "en": "If this bottle slips from up there – where do its contents go?",
      "ar": "إن انزلقت هذه الزجاجة من فوق، فإلى أين يسقط ما فيها؟"
    }
  },
  {
    "id": "ch05_13",
    "ch": "ch05",
    "bereich": 8,
    "typ": "ausserhalb",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "betrieb",
    "titel": {
      "de": "Abgabebuch für Chemikalien",
      "en": "Register for restricted chemicals",
      "ar": "سجلّ المواد الكيميائية المقيّدة"
    },
    "frage": {
      "de": "Gibt es ein Abgabebuch für Chemikalien der Anlage 2 ChemVerbotsV wie Kaliumpermanganat, Methanol oder Wasserstoffperoxid ab 50 %, mit Name der sachkundigen Person und gültigem Sachkundenachweis? Wasserstoffperoxid über 12 % geht an Privatpersonen überhaupt nicht.",
      "en": "Is there a dispensing register for chemicals in Annex 2 of the Chemicals Prohibition Ordinance, such as potassium permanganate, methanol or hydrogen peroxide from 50 %, naming the qualified person with valid proof of qualification? Hydrogen peroxide above 12 % may not go to private customers at all.",
      "ar": "هل يوجد سجلّ لصرف المواد الكيميائية المدرجة في الملحق 2 من لائحة حظر الكيماويات (Anlage 2 ChemVerbotsV)، مثل برمنغنات البوتاسيوم والميثانول وبيروكسيد الهيدروجين من تركيز 50%، وفيه اسم الشخص المؤهّل، وإثبات تأهيله (Sachkundenachweis) سارٍ؟ أما بيروكسيد الهيدروجين فوق 12% فلا يُصرف للأفراد أصلاً."
    },
    "stateText": {
      "voll": {
        "de": "Abgabebuch geführt, Sachkundenachweis gültig.",
        "en": "Register kept, qualification valid.",
        "ar": "السجلّ مملوء، وشهادة التأهيل سارية."
      },
      "teil": {
        "de": "Abgabebuch geführt – der Sachkundenachweis ist abgelaufen.",
        "en": "Register kept – the qualification has expired.",
        "ar": "السجلّ مملوء، لكن شهادة التأهيل منتهية."
      },
      "nicht": {
        "de": "Die Flasche ist schon in der Abgabetüte – kein Buch, kein Nachweis.",
        "en": "The bottle is already in the dispensing bag – no register, no proof.",
        "ar": "الزجاجة في كيس الصرف (Abgabe)، ولا سجلّ ولا شهادة."
      }
    },
    "korrektur": {
      "text": {
        "de": "Abgabe stoppen, bis eine sachkundige Person benannt ist; Abgabebuch beginnen.",
        "en": "Stop dispensing until a qualified person is named; start the register.",
        "ar": "أوقف صرف (Abgabe) هذه المواد حتى يُعيَّن شخص مؤهّل، وأبدأ السجلّ."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Das sind Putzmittel, keine Arzneimittel.",
      "en": "These are cleaning agents, not medicines.",
      "ar": "«هذه مواد تنظيف، لا أدوية»."
    },
    "inspektor": {
      "de": "Wer hat diese Flasche an wen abgegeben – und wofür wird sie verwendet?",
      "en": "Who dispensed this bottle to whom – and what will it be used for?",
      "ar": "من صرف (Abgabe) هذه الزجاجة، ولمن؟ وماذا سيفعل بها؟"
    }
  }
];
