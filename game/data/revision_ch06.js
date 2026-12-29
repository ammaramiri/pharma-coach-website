/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["revision_ch06"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
window.PCRevisionChapters=window.PCRevisionChapters||{};
window.PCRevisionChapters.ch06=[
  {
    "id": "ch06_01",
    "ch": "ch06",
    "bereich": 7,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Geeigneter Kühlschrank",
      "en": "Suitable refrigerator",
      "ar": "البراد المناسب"
    },
    "frage": {
      "de": "Ist der Kühlschrank ein Arzneimittelkühlschrank (heute nach DIN 13277) – oder wird ein anderer Kühlschrank mit einem kalibrierten Min-Max-Thermometer überwacht?",
      "en": "Is the refrigerator a medicines fridge (now to DIN 13277) – or is another fridge monitored with a calibrated min–max thermometer?",
      "ar": "هل البراد براد أدوية (وفق المعيار DIN 13277 اليوم)، أو براد آخر تُراقب حرارته بميزان حرارة مُعايَر يسجّل الحدّين الأدنى والأعلى؟"
    },
    "stateText": {
      "voll": {
        "de": "Arzneimittelkühlschrank mit Glastür, Plakette und grüner Digitalanzeige.",
        "en": "Medicines fridge with glass door, sticker and green digital display.",
        "ar": "براد أدوية بباب زجاجي، عليه ملصق (Prüfplakette)، وشاشة رقمية خضراء."
      },
      "teil": {
        "de": "Normaler Kühlschrank mit Prüfaufkleber – aber nirgends ein Min-Max-Thermometer.",
        "en": "Ordinary fridge with an inspection sticker – but no min–max thermometer anywhere.",
        "ar": "براد عادي عليه ملصق فحص، لكن لا ميزان حرارة للحدّين."
      },
      "nicht": {
        "de": "Ein kleiner Haushaltskühlschrank mit bunten Magneten, ohne Plakette und Anzeige.",
        "en": "A small household fridge with colourful magnets, no sticker, no display.",
        "ar": "براد منزلي صغير بمغناطيس ملوّن، بلا ملصق (Prüfplakette) ولا شاشة."
      }
    },
    "korrektur": {
      "text": {
        "de": "Sofort ein Min-Max-Thermometer einsetzen und den Haushaltskühlschrank durch einen Arzneimittelkühlschrank ersetzen.",
        "en": "Fit a min–max thermometer now and replace the household fridge with a medicines fridge.",
        "ar": "أضيف ميزاناً للحدّين الآن، وأستبدل البراد المنزلي ببراد أدوية."
      },
      "wer": "leitung",
      "frist": "2w"
    },
    "fehlgriff": {
      "de": "Kühlschrank ist Kühlschrank.",
      "en": "A fridge is a fridge.",
      "ar": "«البراد يبرّد، والبراد براد»."
    },
    "inspektor": {
      "de": "Ein Haushaltskühlschrank schwankt an einem Tag zwischen 2 und 10 Grad. Woher wissen Sie, wo Ihr Insulin heute Nacht war?",
      "en": "A household fridge swings between 2 and 10 degrees in a day. How do you know where your insulin was last night?",
      "ar": "البراد المنزلي يتأرجح بين درجتين وعشر في اليوم الواحد. كيف تعرفون أين كان أنسولينكم الليلة؟"
    }
  },
  {
    "id": "ch06_02",
    "ch": "ch06",
    "bereich": 7,
    "typ": "recht",
    "star": true,
    "gewicht": "S",
    "profil": "immer",
    "beleg": "buero",
    "titel": {
      "de": "Temperaturbereich und Aufzeichnung",
      "en": "Temperature range and recording",
      "ar": "المدى والتسجيل المستمر"
    },
    "frage": {
      "de": "Wird die Kühlschranktemperatur fortlaufend aufgezeichnet, bleibt sie zwischen 2 und 8 °C, und alarmiert das Gerät bei Abweichungen?",
      "en": "Is the fridge temperature recorded continuously, does it stay between 2 and 8 °C, and does the device alarm on excursions?",
      "ar": "هل تُسجَّل حرارة البراد باستمرار، وتبقى بين درجتين وثماني درجات، ويُطلق الجهاز إنذاراً عند الخروج عن المدى؟"
    },
    "stateText": {
      "voll": {
        "de": "Datenlogger im Kühlschrank, die Kurve bleibt zwischen den Grenzlinien.",
        "en": "Data logger in the fridge; the curve stays between the limit lines.",
        "ar": "جهاز تسجيل في البراد، والمنحنى بين خطّي الحدّ."
      },
      "teil": {
        "de": "Eine deutliche Spitze über der oberen Grenze – ohne Vermerk.",
        "en": "One clear spike above the upper limit – with no note.",
        "ar": "قمة واضحة فوق الخط العلوي، بلا أي ملاحظة."
      },
      "nicht": {
        "de": "Kein Logger, das Protokollblatt neben dem Kühlschrank ist leer.",
        "en": "No logger; the log sheet beside the fridge is empty.",
        "ar": "لا جهاز تسجيل (Datenlogger)، والورقة بجانب البراد فارغة."
      }
    },
    "korrektur": {
      "text": {
        "de": "Logger mit Alarm einbauen und jede unbewertete Spitze bewerten.",
        "en": "Install a logger with alarm and assess every unassessed spike.",
        "ar": "أركّب جهاز تسجيل (Datenlogger) بإنذار، وأقيّم أي قمة لم تُقيَّم."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Morgens ablesen reicht.",
      "en": "Reading it in the morning is enough.",
      "ar": "أن أقرأ الحرارة صباحاً وأعدّ ذلك كافياً."
    },
    "inspektor": {
      "de": "Morgens waren es 5 Grad. Und um drei Uhr nachts?",
      "en": "It was 5 degrees in the morning. And at 3 a.m.?",
      "ar": "قرأتم 5 درجات في الصباح. وماذا كانت في الثالثة فجراً؟"
    }
  },
  {
    "id": "ch06_03",
    "ch": "ch06",
    "bereich": 9,
    "typ": "recht",
    "star": true,
    "gewicht": "S",
    "profil": "immer",
    "beleg": "qms",
    "titel": {
      "de": "Temperaturabweichung",
      "en": "Temperature excursion",
      "ar": "الخروج عن المدى"
    },
    "frage": {
      "de": "Gibt es ein schriftliches Vorgehen für über 8 °C oder unter 2 °C – betroffene Arzneimittel sperren, beim Hersteller nachfragen, Entscheidung dokumentieren?",
      "en": "Is there a written procedure for above 8 °C or below 2 °C – quarantine affected medicines, ask the manufacturer, document the decision?",
      "ar": "هل يوجد إجراء مكتوب لما فوق ثماني درجات أو تحت درجتين: عزل الأدوية المتأثرة، وسؤال الشركة المصنّعة، وتوثيق القرار؟"
    },
    "stateText": {
      "voll": {
        "de": "Ablaufplan an der Tür, gesperrte Packungen im roten Quarantänekorb.",
        "en": "Procedure on the door, quarantined packs in the red basket.",
        "ar": "ورقة الإجراء على الباب، والعلب المتأثرة في سلّة حجز حمراء."
      },
      "teil": {
        "de": "Ablaufplan hängt – die betroffenen Packungen stehen aber noch im normalen Fach.",
        "en": "The procedure is posted – but the affected packs still sit on the normal shelf.",
        "ar": "ورقة الإجراء معلّقة، لكن العلب المتأثرة ما زالت على رفوفها العادية."
      },
      "nicht": {
        "de": "Kein Ablaufplan, kein Korb – und ein Impfstoff mit Eisschicht im Fach.",
        "en": "No procedure, no basket – and a vaccine with a layer of ice on the shelf.",
        "ar": "لا ورقة ولا سلّة، وعلبة لقاح عليها طبقة جليد."
      }
    },
    "korrektur": {
      "text": {
        "de": "Betroffene Arzneimittel sperren, Stabilitätsdaten beim Hersteller erfragen, Vorgehen schriftlich festlegen.",
        "en": "Quarantine affected medicines, ask the manufacturer for stability data, write the procedure.",
        "ar": "أعزل الأدوية المتأثرة، وأسأل الشركة عن الثبات، وأكتب الإجراء."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Nur an zu warm denken – Frost vergessen.",
      "en": "Thinking only of too warm – forgetting frost.",
      "ar": "أن أنسى الانخفاض. الصقيع يُفسد اللقاحات والأنسولين كما تفسدها الحرارة."
    },
    "inspektor": {
      "de": "Dieser Impfstoff war gefroren. Wie viele Patienten wurden seitdem damit geimpft?",
      "en": "This vaccine was frozen. How many patients have been vaccinated with it since?",
      "ar": "هذا اللقاح تجمّد. كم مريضاً حُقن منه منذ تلك الليلة؟"
    }
  },
  {
    "id": "ch06_04",
    "ch": "ch06",
    "bereich": 7,
    "typ": "praxis",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Ordnung im Kühlschrank",
      "en": "Order inside the fridge",
      "ar": "ترتيب البراد"
    },
    "frage": {
      "de": "Liegen im Kühlschrank nur Arzneimittel – keine Lebensmittel –, mit Abstand zur Rückwand und Luft zwischen den Packungen?",
      "en": "Does the fridge hold only medicines – no food – kept away from the back wall with space between packs?",
      "ar": "هل في البراد أدوية فقط، لا طعام ولا شراب، والعلب بعيدة عن الجدار الخلفي، وبينها فراغ يدور فيه الهواء؟"
    },
    "stateText": {
      "voll": {
        "de": "Packungen in Körben, mit Abstand, nichts an der Rückwand.",
        "en": "Packs in baskets, spaced out, nothing against the back wall.",
        "ar": "العلب في سلال، بينها فراغات، ولا شيء ملاصق للجدار الخلفي."
      },
      "teil": {
        "de": "Packungen bis an die Rückwand gestapelt, die oberen mit Reif.",
        "en": "Packs stacked up to the back wall, the top ones frosted.",
        "ar": "العلب مكدّسة حتى الجدار الخلفي، والعلوية عليها صقيع."
      },
      "nicht": {
        "de": "Zwischen den Arzneimitteln eine Brotdose.",
        "en": "A lunch box among the medicines.",
        "ar": "بين الأدوية علبة طعام."
      }
    },
    "korrektur": {
      "text": {
        "de": "Lebensmittel entfernen, Packungen mit Abstand neu ordnen, Gefrorenes bewerten.",
        "en": "Remove food, rearrange packs with spacing, assess anything frozen.",
        "ar": "أُخرج الطعام، وأعيد ترتيب العلب بعيداً عن الجدار، وأقيّم ما تجمّد."
      },
      "wer": "pka",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Es gibt keinen anderen Kühlschrank fürs Frühstück.",
      "en": "There's no other fridge for breakfast.",
      "ar": "«لا يوجد براد آخر في الصيدلية للفطور»."
    },
    "inspektor": {
      "de": "Ihr Frühstück neben dem Impfstoff? Und wenn es ausläuft – wer reinigt das Insulin?",
      "en": "Your breakfast next to the vaccine? And if it leaks – who cleans the insulin?",
      "ar": "طعام بجانب لقاح؟ وإن انسكب، من ينظّف الأنسولين؟"
    }
  },
  {
    "id": "ch06_05",
    "ch": "ch06",
    "bereich": 9,
    "typ": "praxis",
    "star": false,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Notfallplan bei Stromausfall",
      "en": "Plan for power cut or failure",
      "ar": "خطة انقطاع الكهرباء أو العطل"
    },
    "frage": {
      "de": "Steht am Kühlschrank, wohin die Kühlware bei einem Ausfall gebracht wird, und die Nummer des Technikers?",
      "en": "Is it posted on the fridge where cold-chain stock goes in a failure, and the technician's number?",
      "ar": "هل مكتوب على البراد أين تُنقل الأدوية المبرّدة (Kühlware) عند العطل، ورقم الفني؟"
    },
    "stateText": {
      "voll": {
        "de": "Laminiertes Blatt mit Ersatzkühlschrank und Telefonnummer.",
        "en": "Laminated sheet with the backup fridge and phone number.",
        "ar": "ورقة مغلّفة فيها البراد البديل ورقم الهاتف."
      },
      "teil": {
        "de": "Nur die Telefonnummer – kein Ersatzkühlschrank.",
        "en": "Only the phone number – no backup fridge.",
        "ar": "رقم الهاتف فقط، بلا البراد البديل."
      },
      "nicht": {
        "de": "Die Kühlschrankseite ist leer.",
        "en": "The side of the fridge is bare.",
        "ar": "جانب البراد فارغ."
      }
    },
    "korrektur": {
      "text": {
        "de": "Plan vollständig schreiben und am Kühlschrank anbringen.",
        "en": "Write the full plan and fix it to the fridge.",
        "ar": "أكتب الخطة كاملة وألصقها على البراد."
      },
      "wer": "leitung",
      "frist": "1w"
    },
    "fehlgriff": {
      "de": "Wir handeln, wenn es passiert.",
      "en": "We'll act when it happens.",
      "ar": "«نتصرّف حين يحدث»."
    },
    "inspektor": {
      "de": "Samstagnacht fällt der Strom aus. Wer weiß, wohin mit dem Insulin – und wer ruft wen an?",
      "en": "The power fails on Saturday night. Who knows where the insulin goes – and who calls whom?",
      "ar": "انقطعت الكهرباء ليلة السبت. من يعرف أين يذهب بالأنسولين، ومن يتصل بمن؟"
    }
  },
  {
    "id": "ch06_06",
    "ch": "ch06",
    "bereich": 7,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "BtM-Tresor",
      "en": "Narcotics safe",
      "ar": "الخزنة"
    },
    "frage": {
      "de": "Ist der Tresor nach BfArM-Richtlinie 4114-K zertifiziert und in Wand oder Boden verankert – und hat nur der Apotheker den Schlüssel?",
      "en": "Is the safe certified to BfArM guideline 4114-K and anchored in wall or floor – and does only the pharmacist hold the key?",
      "ar": "هل الخزنة معتمدة ومثبّتة في الجدار أو الأرض وفق تعليمات BfArM Richtlinie 4114-K، والمفتاح مع الصيدلي وحده؟"
    },
    "stateText": {
      "voll": {
        "de": "Verankerter Tresor, der Schlüssel hängt an einer Kette am Gürtel des Apothekers.",
        "en": "Anchored safe; the key hangs on a chain at the pharmacist's belt.",
        "ar": "خزنة مثبّتة، والمفتاح متصل بسلسلة إلى حزام الصيدلي."
      },
      "teil": {
        "de": "Tresor verankert und verschlossen – der Schlüssel hängt an einem Nagel daneben.",
        "en": "Safe anchored and locked – the key hangs on a nail beside it.",
        "ar": "الخزنة مثبّتة ومغلقة، والمفتاح معلّق على مسمار بجانبها."
      },
      "nicht": {
        "de": "Eine kleine, lose Metallkassette auf einem Regal, die jeder wegtragen kann.",
        "en": "A small loose metal cash box on a shelf that anyone could carry off.",
        "ar": "صندوق معدني صغير غير مثبّت على رف، يستطيع أي أحد حمله."
      }
    },
    "korrektur": {
      "text": {
        "de": "Schlüssel sofort zum Apotheker; nicht verankerten Tresor verankern oder ersetzen.",
        "en": "Key to the pharmacist at once; anchor or replace an unanchored safe.",
        "ar": "أنقل المفتاح إلى الصيدلي فوراً، وأثبّت الخزنة أو أستبدلها."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Der Schlüssel hängt daneben, damit er nicht verloren geht.",
      "en": "The key hangs next to it so it doesn't get lost.",
      "ar": "«المفتاح بجانبها حتى لا يضيع»."
    },
    "inspektor": {
      "de": "Der Schlüssel hängt neben dem Tresor. Wozu dann der Tresor?",
      "en": "The key hangs next to the safe. Then what's the safe for?",
      "ar": "المفتاح معلّق بجانب الخزنة. فلماذا الخزنة إذن؟"
    }
  },
  {
    "id": "ch06_07",
    "ch": "ch06",
    "bereich": 10,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "betrieb",
    "titel": {
      "de": "Karteikarten oder EDV",
      "en": "Record cards or electronic records",
      "ar": "البطاقات (Karteikarten) أو النظام"
    },
    "frage": {
      "de": "Gibt es für jedes Präparat eine Karteikarte oder EDV-Seite, auf der Zu- und Abgänge unverzüglich nach jeder Bestandsänderung eingetragen werden – und ist bei EDV jederzeit ein Ausdruck möglich?",
      "en": "Is there a record card or electronic page for every product, with receipts and dispensings entered without delay after every change in stock – and with electronic records, can they be printed at any time?",
      "ar": "هل لكل مستحضر بطاقة أو صفحة في النظام، يُسجَّل فيها الدخول والخروج فوراً (unverzüglich) بعد كل تغيّر في المخزون؟ وإن كان التسجيل إلكترونياً، فهل الطباعة ممكنة في أي لحظة؟"
    },
    "stateText": {
      "voll": {
        "de": "Karte bis zur letzten Bewegung ausgefüllt, daneben ein EDV-Ausdruck.",
        "en": "Card filled up to the last movement, an electronic printout beside it.",
        "ar": "البطاقة مملوءة حتى آخر حركة، وبجانبها مطبوعة من النظام."
      },
      "teil": {
        "de": "Drei Lieferscheine vom Montag hängen noch unverbucht an der Karte.",
        "en": "Three delivery notes from Monday are still clipped to the card, unrecorded.",
        "ar": "ثلاثة إيصالات (Lieferschein) من يوم الإثنين مشبوكة بالبطاقة، لم تُسجَّل."
      },
      "nicht": {
        "de": "Keine Karten – und auf dem Bildschirm nur eine Fehlermeldung.",
        "en": "No cards – and only an error message on the screen.",
        "ar": "لا بطاقات، وعلى الشاشة رسالة خطأ فقط."
      }
    },
    "korrektur": {
      "text": {
        "de": "Fehlende Bewegungen sofort eintragen, alle Diensthabenden im Ausdruck schulen.",
        "en": "Enter missing movements at once, train everyone on duty to print.",
        "ar": "أسجّل الحركات الناقصة فوراً، وأدرّب كل من يناوب على الطباعة من النظام."
      },
      "wer": "apotheker",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Lieferscheine sammeln und am Wochenende eintragen.",
      "en": "Collecting delivery notes and entering them at the weekend.",
      "ar": "أن أجمع الإيصالات (Lieferschein) وأسجّلها في نهاية الأسبوع."
    },
    "inspektor": {
      "de": "Diese drei Lieferscheine sind von Montag. Heute ist Donnerstag. Wo waren diese Bewegungen drei Tage lang?",
      "en": "These three delivery notes are from Monday. Today is Thursday. Where were these movements for three days?",
      "ar": "هذه الإيصالات (Lieferschein) الثلاثة من الإثنين. اليوم الخميس. أين كانت هذه الحركات طوال ثلاثة أيام؟"
    }
  },
  {
    "id": "ch06_08",
    "ch": "ch06",
    "bereich": 10,
    "typ": "recht",
    "star": true,
    "gewicht": "S",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Bestandsabgleich",
      "en": "Stock reconciliation",
      "ar": "مطابقة الرصيد"
    },
    "frage": {
      "de": "Stimmt der gezählte Bestand im Tresor bei jedem Präparat mit dem gebuchten Bestand überein?",
      "en": "Does the counted stock in the safe match the recorded balance for every product?",
      "ar": "هل العدّ الفعلي في الخزنة يطابق الرصيد المسجّل لكل مستحضر؟"
    },
    "stateText": {
      "voll": {
        "de": "Zählung stimmt, letzte Zeile mit grünem Haken.",
        "en": "Count matches; last line with a green tick.",
        "ar": "العدّ مطابق، وفي آخر سطر علامة صحّ خضراء."
      },
      "teil": {
        "de": "Ein Fragezeichen in der letzten Zeile – ein angehefteter Abgabebeleg erklärt die Differenz.",
        "en": "A question mark in the last line – a clipped dispensing slip explains the difference.",
        "ar": "علامة استفهام في آخر سطر، وبجانبها إيصال صرف (Abgabe) يفسّر الفرق."
      },
      "nicht": {
        "de": "Eine rote Markierung in der letzten Zeile – und kein Beleg.",
        "en": "A red mark in the last line – and no slip.",
        "ar": "علامة حمراء في آخر سطر، ولا أي إيصال."
      }
    },
    "korrektur": {
      "text": {
        "de": "Differenz sofort über Rezepte und Belege klären, ungeklärte Fehlmengen der Behörde melden.",
        "en": "Trace the difference at once through prescriptions and slips; report unexplained shortfalls to the authority.",
        "ar": "أتتبّع الفرق فوراً عبر الوصفات والإيصالات، وأبلغ السلطة (Aufsichtsbehörde) بأي نقص لا يُفسَّر."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Den Kartenbestand an die Zählung anpassen.",
      "en": "Adjusting the card balance to match the count.",
      "ar": "أن أعدّل الرصيد في البطاقة ليطابق العدّ."
    },
    "inspektor": {
      "de": "Zwei Packungen Fentanyl Differenz. Wo sind sie geblieben?",
      "en": "Two packs of fentanyl short. Where did they go?",
      "ar": "فرق علبتين من الفنتانيل. أين ذهبتا؟"
    }
  },
  {
    "id": "ch06_09",
    "ch": "ch06",
    "bereich": 10,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "betrieb",
    "titel": {
      "de": "Monatliche Prüfung",
      "en": "Monthly check",
      "ar": "الفحص الشهري"
    },
    "frage": {
      "de": "Wird der Bestand am Ende jedes Monats geprüft, und tragen die Karten oder Ausdrucke bei jeder Bestandsänderung im Monat Namenszeichen und Prüfdatum des verantwortlichen Apothekers?",
      "en": "Is the stock checked at the end of every month, and do the cards or printouts carry the responsible pharmacist's initials and check date whenever the stock changed that month?",
      "ar": "هل يُفحص المخزون في نهاية كل شهر؟ وإن تغيّر المخزون في ذلك الشهر، فهل على البطاقات أو مطبوعاتها الحروف الأولى من اسم الصيدلي المسؤول وتاريخ الفحص؟"
    },
    "stateText": {
      "voll": {
        "de": "Unter jeder Monatsseite Kürzel und Datum.",
        "en": "Initials and date at the foot of every monthly page.",
        "ar": "في ذيل كل صفحة شهرية الحروف والتاريخ."
      },
      "teil": {
        "de": "Zwei aufeinanderfolgende Monate ohne Kürzel.",
        "en": "Two consecutive months without initials.",
        "ar": "شهران متتاليان بلا توقيع."
      },
      "nicht": {
        "de": "Seit Monaten kein Kürzel.",
        "en": "No initials for months.",
        "ar": "لا توقيع منذ أشهر."
      }
    },
    "korrektur": {
      "text": {
        "de": "Heute eine datierte Bestandsprüfung machen, die Bewegungen der fehlenden Monate gegen die Belege abgleichen und die Lücken als Abweichung vermerken, nicht rückwirkend abzeichnen. Dann den Monatstermin in den Kalender.",
        "en": "Do a dated stock check today, reconcile the movements of the missing months against the records and note the gaps as deviations, not signed retroactively. Then put the monthly date in the calendar.",
        "ar": "أجري اليوم جرداً مؤرخاً، وأطابق حركات الأشهر الناقصة مع الوثائق، وأسجّل الفجوات انحرافاً، ولا أوقّع عنها بأثر رجعي. ثم أثبّت موعد الفحص الشهري في التقويم."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Alle fehlenden Monate auf einmal mit heutigem Datum abzeichnen – ohne Prüfung.",
      "en": "Signing all missing months at once with today's date – without checking.",
      "ar": "أن أوقّع الأشهر الناقصة كلها دفعة واحدة بتاريخ اليوم دون فحص."
    },
    "inspektor": {
      "de": "Seit Juli keine Unterschrift. Wer hat diesen Tresor seitdem geprüft?",
      "en": "No signature since July. Who has checked this safe since then?",
      "ar": "لا توقيع منذ يوليو. من فحص هذه الخزنة منذ ذلك الحين؟"
    }
  },
  {
    "id": "ch06_10",
    "ch": "ch06",
    "bereich": 10,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "betrieb",
    "titel": {
      "de": "Vernichtung",
      "en": "Destruction",
      "ar": "الإتلاف"
    },
    "frage": {
      "de": "Gibt es zu jeder Vernichtung ein Protokoll, unterschrieben vom Vernichtenden und zwei Zeugen, drei Jahre aufbewahrt?",
      "en": "Is there a record for every destruction, signed by the person destroying and two witnesses, kept for three years?",
      "ar": "هل لكل إتلاف محضر يوقّعه من أتلف وشاهدان، ويُحفظ ثلاث سنوات؟"
    },
    "stateText": {
      "voll": {
        "de": "Vernichtungsprotokoll mit drei Unterschriften, daneben die rote Entsorgungsbox.",
        "en": "Destruction record with three signatures, the red disposal box beside it.",
        "ar": "محضر بثلاثة تواقيع، وبجانبه علبة إتلاف حمراء."
      },
      "teil": {
        "de": "Im Protokoll fehlt die dritte Unterschrift.",
        "en": "The third signature is missing from the record.",
        "ar": "خانة التوقيع الثالثة فارغة."
      },
      "nicht": {
        "de": "Abgelaufene Packungen in einem normalen Müllbeutel – kein Protokoll.",
        "en": "Expired packs in an ordinary rubbish bag – no record.",
        "ar": "علب منتهية في كيس قمامة عادي، ولا محضر."
      }
    },
    "korrektur": {
      "text": {
        "de": "Keine Vernichtung mehr ohne Protokoll und zwei Zeugen.",
        "en": "No more destruction without a record and two witnesses.",
        "ar": "أوقف أي إتلاف إلا بمحضر وشاهدين."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Ich habe sie selbst entsorgt, ich bin Apotheker.",
      "en": "I disposed of them myself, I'm a pharmacist.",
      "ar": "«رميتُها بنفسي، أنا صيدلي»."
    },
    "inspektor": {
      "de": "Wer hat gesehen, wie diese Packungen vernichtet wurden? Wenn niemand – wo sind sie jetzt?",
      "en": "Who saw these packs destroyed? If nobody – where are they now?",
      "ar": "من رأى هذه العلب تُتلف؟ إن لم يرَها أحد، فأين هي الآن؟"
    }
  },
  {
    "id": "ch06_11",
    "ch": "ch06",
    "bereich": 10,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "betrieb",
    "titel": {
      "de": "Notfallverschreibungen",
      "en": "Emergency prescriptions",
      "ar": "وصفات الطوارئ"
    },
    "frage": {
      "de": "Wurde nach jeder BtM-Abgabe auf Notfallverschreibung das BtM-Rezept des Arztes nachgereicht und angeheftet?",
      "en": "After every narcotic dispensed on an emergency prescription, has the doctor's narcotics prescription followed and been attached?",
      "ar": "إن صُرف (Abgabe) مخدّر بوصفة طوارئ، هل وصلت بعدها وصفة المخدّرات (BtM-Rezept) النظامية من الطبيب، ودُبّست مع وصفة الطوارئ؟"
    },
    "stateText": {
      "voll": {
        "de": "Normales Rezept und gelbes BtM-Rezept zusammengeheftet.",
        "en": "Ordinary prescription and yellow narcotics prescription stapled together.",
        "ar": "وصفة عادية وخلفها وصفة مخدّرات (BtM-Rezept) صفراء، مدبّستان معاً."
      },
      "teil": {
        "de": "Das gelbe Rezept ist da, liegt aber lose in einer Schublade.",
        "en": "The yellow prescription has arrived but lies loose in a drawer.",
        "ar": "الوصفة الصفراء وصلت، لكنها في درج غير مدبّسة."
      },
      "nicht": {
        "de": "Nur die Notfallverschreibung, ein altes Datum rot markiert – kein gelbes Rezept.",
        "en": "Only the emergency prescription, an old date marked red – no yellow prescription.",
        "ar": "وصفة طوارئ وحدها بتاريخ قديم معلَّم بالأحمر، ولا وصفة صفراء."
      }
    },
    "korrektur": {
      "text": {
        "de": "Fehlendes Rezept beim Arzt anfordern, Eingetroffenes anheften.",
        "en": "Request the missing prescription from the doctor, attach what has arrived.",
        "ar": "أطالب الطبيب بالوصفة الناقصة الآن، وأدبّس ما وصل."
      },
      "wer": "apotheker",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Der Arzt hat versprochen, es zu schicken.",
      "en": "The doctor promised to send it.",
      "ar": "«الطبيب وعد بإرسالها»."
    },
    "inspektor": {
      "de": "Der Notfall war vor zwei Monaten. Wo ist das Rezept, das ihn abdeckt?",
      "en": "The emergency was two months ago. Where is the prescription that covers it?",
      "ar": "هذه الطوارئ كانت قبل شهرين. أين الوصفة التي تغطّيها؟"
    }
  },
  {
    "id": "ch06_12",
    "ch": "ch06",
    "bereich": 8,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "betrieb",
    "titel": {
      "de": "BtM-Rezepte vollständig und abgezeichnet",
      "en": "Narcotics prescriptions complete and signed off",
      "ar": "وصفات المواد المخدّرة (BtM) صحيحة وموقّعة"
    },
    "frage": {
      "de": "Ist jedes beliefertes BtM-Rezept vollständig und trägt Namenszeichen oder Unterschrift des Abgebenden?",
      "en": "Is every dispensed narcotics prescription complete and initialled or signed by the dispenser?",
      "ar": "هل كل وصفة مخدّرات (BtM-Rezept) مصروفة مكتملة البيانات، وعليها اسم أو توقيع من صرفها؟"
    },
    "stateText": {
      "voll": {
        "de": "Auf jedem gelben Rezept ein Kürzel des Abgebenden.",
        "en": "An initial from the dispenser on every yellow prescription.",
        "ar": "على كل وصفة صفراء توقيع الصارف."
      },
      "teil": {
        "de": "Mitten im Stapel ein Rezept ohne Kürzel des Abgebenden.",
        "en": "In the middle of the pile one prescription without the dispenser's initials.",
        "ar": "في وسط الرزمة وصفة بلا توقيع الصارف."
      },
      "nicht": {
        "de": "Ein Rezept mit leeren Feldern – trotzdem mit Abgabestempel.",
        "en": "A prescription with empty fields – stamped as dispensed anyway.",
        "ar": "وصفة ناقصة البيانات، وعليها مع ذلك ختم «صُرف (Abgabe)»."
      }
    },
    "korrektur": {
      "text": {
        "de": "Fehlendes Kürzel ergänzen und die Abgaberoutine mit dem Team durchgehen.",
        "en": "Add the missing initials and review the dispensing routine with the team.",
        "ar": "أستكمل التوقيع الناقص، وأراجع طريقة الصرف (Abgabe) مع الفريق."
      },
      "wer": "apotheker",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Das Rezept ist von einem Arzt, den wir kennen.",
      "en": "The prescription is from a doctor we know.",
      "ar": "«الوصفة من طبيب نعرفه»."
    },
    "inspektor": {
      "de": "Dieses Rezept ist unvollständig und wurde beliefert. Wer hat es abgegeben?",
      "en": "This prescription is incomplete and was dispensed. Who dispensed it?",
      "ar": "هذه الوصفة ناقصة البيانات، وقد صُرفت. من صرفها؟"
    }
  },
  {
    "id": "ch06_13",
    "ch": "ch06",
    "bereich": 10,
    "typ": "recht",
    "star": false,
    "gewicht": "G",
    "profil": "immer",
    "beleg": "betrieb",
    "titel": {
      "de": "Ordnung und Aufbewahrung",
      "en": "Filing and retention",
      "ar": "الترتيب والحفظ"
    },
    "frage": {
      "de": "Sind Rezeptdurchschriften nach Abgabedatum und Lieferscheine nach Eingangsdatum geordnet und drei Jahre aufbewahrt?",
      "en": "Are prescription copies filed by dispensing date and delivery notes by receipt date, kept for three years?",
      "ar": "هل نسخ الوصفات مرتّبة بتاريخ الصرف (Abgabedatum)، وإيصالات التسليم (Lieferschein) بتاريخ الاستلام، وتُحفظ ثلاث سنوات؟"
    },
    "stateText": {
      "voll": {
        "de": "Zwei Ordner mit farbigen Rücken und Monatsregistern.",
        "en": "Two binders with coloured spines and monthly dividers.",
        "ar": "ملفّان بظهرين ملوّنين وفواصل شهرية."
      },
      "teil": {
        "de": "Ein Ordner geordnet, der andere vollgestopft und durcheinander.",
        "en": "One binder in order, the other crammed and jumbled.",
        "ar": "ملف مرتّب، والثاني محشو بلا ترتيب."
      },
      "nicht": {
        "de": "Ein Karton mit Rezepten und Lieferscheinen durcheinander.",
        "en": "A cardboard box of prescriptions and delivery notes all mixed up.",
        "ar": "صندوق كرتوني فيه وصفات وإيصالات (Lieferschein) مكدّسة بلا ترتيب."
      }
    },
    "korrektur": {
      "text": {
        "de": "Beide Ordner ordnen und die Aufbewahrungsfrist auf den Rücken schreiben.",
        "en": "Sort both binders and write the retention period on the spines.",
        "ar": "أرتّب الملفّين وأحدّد مدة الحفظ على ظهريهما."
      },
      "wer": "pka",
      "frist": "2w"
    },
    "fehlgriff": {
      "de": "Was älter als zwei Jahre ist, vernichten.",
      "en": "Destroy anything older than two years.",
      "ar": "أن أتلف ما مضى عليه سنتان."
    },
    "inspektor": {
      "de": "Ich möchte alle Fentanyl-Rezepte vom März vor zwei Jahren sehen. Wie viele Minuten brauchen Sie?",
      "en": "I'd like all fentanyl prescriptions from March two years ago. How many minutes do you need?",
      "ar": "أريد كل وصفات فنتانيل من مارس قبل عامين. كم دقيقة تحتاجون؟"
    }
  },
  {
    "id": "ch06_14",
    "ch": "ch06",
    "bereich": 7,
    "typ": "recht",
    "star": false,
    "gewicht": "G",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Medizinal-Cannabis",
      "en": "Medical cannabis",
      "ar": "القنّب الطبي"
    },
    "frage": {
      "de": "Weiß das Team, dass Medizinal-Cannabis seit dem 01.04.2024 kein Betäubungsmittel mehr ist – kein Tresor, keine BtM-Karten –, aber weiterhin verschreibungspflichtig ist und kontrolliert gelagert wird?",
      "en": "Does the team know that medical cannabis has not been a narcotic since 01.04.2024 – no safe, no narcotics cards – but is still prescription-only and stored under control?",
      "ar": "هل يعرف الفريق أن القنّب الطبي لم يعد مادة مخدّرة (BtM) منذ 01.04.2024، فلا يلزم الخزنة ولا بطاقات المخدّرات، لكنه ما زال يُصرف بوصفة ويُخزَّن تخزيناً مضبوطاً؟"
    },
    "stateText": {
      "voll": {
        "de": "Cannabis in einem verschlossenen Fach im Backoffice, getrennt vom Tresor.",
        "en": "Cannabis in a locked compartment in the back office, separate from the safe.",
        "ar": "علب القنّب في خزانة مغلقة في المكتب الخلفي، بعيداً عن الخزنة."
      },
      "teil": {
        "de": "Cannabis liegt noch im BtM-Tresor und wird auf BtM-Karten gebucht.",
        "en": "Cannabis is still in the narcotics safe and booked on narcotics cards.",
        "ar": "القنّب ما زال في خزنة المخدّرات (BtM)، وله بطاقات مخدّرات تُملأ."
      },
      "nicht": {
        "de": "Eine Cannabisdose steht offen im Regal der Offizin.",
        "en": "A cannabis tin stands openly on a shelf in the sales area.",
        "ar": "علبة قنّب على رف مفتوح في الصالة (Offizin)، في متناول الزبائن."
      }
    },
    "korrektur": {
      "text": {
        "de": "Vorgehen aktualisieren und Cannabis kontrolliert außerhalb des Tresors lagern.",
        "en": "Update the procedure and store cannabis under control outside the safe.",
        "ar": "أحدّث الإجراء، وأنقل القنّب إلى مكان مضبوط خارج الخزنة."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Kein BtM mehr – also keine Beschränkungen.",
      "en": "No longer a narcotic – so no restrictions.",
      "ar": "«لم يعد مخدّراً، فلا قيود عليه»."
    },
    "inspektor": {
      "de": "Kein BtM mehr, richtig. Aber verschreibungspflichtig. Warum steht es in Reichweite des Kunden?",
      "en": "No longer a narcotic, true. But prescription-only. Why is it within the customer's reach?",
      "ar": "لم يعد مخدّراً، صحيح. لكنه ما زال دواء بوصفة. لماذا هو في متناول الزبون؟"
    }
  }
];
