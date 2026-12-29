/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["revision_ch09"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
window.PCRevisionChapters=window.PCRevisionChapters||{};
window.PCRevisionChapters.ch09=[
  {
    "id": "ch09_01",
    "ch": "ch09",
    "bereich": 3,
    "typ": "ausserhalb",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Prüfung elektrischer Geräte",
      "en": "Testing of electrical equipment",
      "ar": "فحص الأجهزة الكهربائية"
    },
    "frage": {
      "de": "Trägt jedes ortsfeste und ortsveränderliche elektrische Gerät eine Prüfplakette einer Elektrofachkraft mit dem nächsten Prüftermin (DGUV Vorschrift 3)?",
      "en": "Does every fixed and portable electrical device carry an electrician's test sticker with the next test date (DGUV Regulation 3)?",
      "ar": "هل على كل جهاز كهربائي، ثابت أو متنقّل، ملصق فحص من كهربائي، فيه موعد الفحص القادم (DGUV Vorschrift 3)؟"
    },
    "stateText": {
      "voll": {
        "de": "Grüne Prüfplakette am Stecker der Verlängerung.",
        "en": "Green test sticker on the extension cable's plug.",
        "ar": "ملصق فحص أخضر على قابس سلك التمديد."
      },
      "teil": {
        "de": "Die Verlängerung ist geprüft – der Wasserkocher daneben nicht.",
        "en": "The extension is tested – the kettle beside it isn't.",
        "ar": "سلك التمديد مفحوص، والغلاية بجانبه بلا ملصق."
      },
      "nicht": {
        "de": "Keine Plakette, die Isolierung am Stecker ist gerissen.",
        "en": "No sticker, the insulation at the plug is cracked.",
        "ar": "لا ملصق (Prüfplakette)، وعازل السلك متشقق عند القابس."
      }
    },
    "korrektur": {
      "text": {
        "de": "Defektes Gerät sofort außer Betrieb nehmen, Elektrofachkraft beauftragen, nächsten Prüftermin festlegen.",
        "en": "Take the faulty device out of use at once, order an electrician, set the next test date.",
        "ar": "أوقف الجهاز المعطوب فوراً، وأطلب كهربائياً للفحص، وأسجّل موعد الدورة القادمة."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Es funktioniert – wozu prüfen?",
      "en": "It works – why test it?",
      "ar": "«يعمل، فلماذا الفحص؟»."
    },
    "inspektor": {
      "de": "Diese rissige Leitung liegt unter dem HV-Tisch, darunter Papierkartons. Wann wurde sie zuletzt geprüft?",
      "en": "This cracked lead runs under the counter, with paper boxes beneath it. When was it last tested?",
      "ar": "هذا السلك المتشقق تحت طاولة الصرف (HV-Tisch)، وتحته علب ورق. متى فُحص آخر مرة؟"
    }
  },
  {
    "id": "ch09_02",
    "ch": "ch09",
    "bereich": 9,
    "typ": "ausserhalb",
    "star": true,
    "gewicht": "G",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Leitern und Tritte",
      "en": "Ladders and steps",
      "ar": "السلالم والدرجات"
    },
    "frage": {
      "de": "Werden Leitern jährlich geprüft, tragen sie eine Prüfplakette, und sind defekte aus dem Verkehr gezogen?",
      "en": "Are ladders checked yearly, do they carry a test sticker, and have defective ones been withdrawn?",
      "ar": "هل تُفحص السلالم سنوياً، وعليها ملصق الفحص، وأُخرج المعطوب منها من الاستعمال؟"
    },
    "stateText": {
      "voll": {
        "de": "Kleine Metallleiter mit grüner Prüfplakette.",
        "en": "Small metal ladder with a green test sticker.",
        "ar": "سلّم معدني صغير بملصق فحص أخضر."
      },
      "teil": {
        "de": "Die Prüfplakette ist rot – abgelaufen.",
        "en": "The test sticker is red – expired.",
        "ar": "ملصق الفحص أحمر: منتهٍ."
      },
      "nicht": {
        "de": "Die zweite Stufe ist gebrochen, die Leiter steht trotzdem bereit am Regal.",
        "en": "The second step is broken, yet the ladder stands ready by the shelf.",
        "ar": "الدرجة الثانية مكسورة، والسلّم ما زال مسنوداً إلى الرف."
      }
    },
    "korrektur": {
      "text": {
        "de": "Defekte Leiter aus dem Verkehr ziehen, jährliche Prüfung organisieren.",
        "en": "Withdraw the defective ladder, organise the yearly check.",
        "ar": "أُخرج المعطوب من الاستعمال، وأنظّم الفحص السنوي."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Wir steigen vorsichtig.",
      "en": "We climb carefully.",
      "ar": "«نصعد بحذر»."
    },
    "inspektor": {
      "de": "Wer in einer Apotheke von der Leiter fällt, fehlt Wochen. Wer übernimmt seinen Notdienst?",
      "en": "Whoever falls off a ladder in a pharmacy is off for weeks. Who takes over his night duty?",
      "ar": "من سقط من سلّم في صيدلية، يقضي أسابيع في البيت. من يناوب مكانه؟"
    }
  },
  {
    "id": "ch09_03",
    "ch": "ch09",
    "bereich": 9,
    "typ": "ausserhalb",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Feuerlöscher: Anzahl und Wartung",
      "en": "Fire extinguishers: number and servicing",
      "ar": "الطفّايات: عددها وصيانتها"
    },
    "frage": {
      "de": "Reicht die Zahl der Feuerlöscher für die Fläche, hat jeder eine gültige Wartungsplakette (alle zwei Jahre), und ist der Weg dorthin frei?",
      "en": "Are there enough extinguishers for the floor area, does each have a valid service sticker (every two years), and is the way to them clear?",
      "ar": "هل عدد الطفّايات كافٍ لمساحة الصيدلية، وعلى كل منها ملصق صيانة ساري (كل سنتين)، والطريق إليها حر؟"
    },
    "stateText": {
      "voll": {
        "de": "Feuerlöscher an der Wand, Schild darüber, Wartungsplakette gültig.",
        "en": "Extinguisher on the wall, sign above, valid service sticker.",
        "ar": "طفّاية على الجدار، وفوقها لوحة، وملصق صيانة ساري."
      },
      "teil": {
        "de": "Kartons stapeln sich vor dem Feuerlöscher.",
        "en": "Boxes are stacked in front of the extinguisher.",
        "ar": "كراتين مكدّسة أمام الطفّاية."
      },
      "nicht": {
        "de": "Wartungsplakette verblasst, der Druckzeiger im roten Bereich.",
        "en": "Service sticker faded, pressure gauge in the red.",
        "ar": "ملصق الصيانة باهت، ومؤشّر الضغط في المنطقة الحمراء."
      }
    },
    "korrektur": {
      "text": {
        "de": "Weg freiräumen, Feuerlöscher warten oder ersetzen, nach Fläche ergänzen.",
        "en": "Clear the way, service or replace the extinguisher, add more by floor area.",
        "ar": "أفرغ الطريق، وأطلب صيانة الطفّاية أو أستبدلها، وأضيف طفّايات بحسب المساحة."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Ein Feuerlöscher reicht für eine kleine Apotheke.",
      "en": "One extinguisher is enough for a small pharmacy.",
      "ar": "«طفّاية واحدة تكفي لصيدلية صغيرة»."
    },
    "inspektor": {
      "de": "Im Labor brennt es. Wie viele Sekunden brauchen Sie hinter den Kartons bis zum Feuerlöscher?",
      "en": "There's a fire in the lab. How many seconds do you need to reach the extinguisher behind those boxes?",
      "ar": "اشتعلت النار في المختبر. كم ثانية تحتاجون لتصلوا إلى هذه الطفّاية من خلف الكراتين؟"
    }
  },
  {
    "id": "ch09_04",
    "ch": "ch09",
    "bereich": 9,
    "typ": "ausserhalb",
    "star": true,
    "gewicht": "G",
    "profil": "immer",
    "beleg": "personal",
    "titel": {
      "de": "Brandschutzhelfer",
      "en": "Fire warden",
      "ar": "مساعد الحماية من الحريق (Brandschutzhelfer)"
    },
    "frage": {
      "de": "Ist ein ausgebildeter Brandschutzhelfer benannt, liegt sein Nachweis vor, und hängt sein Name aus?",
      "en": "Has a trained fire warden been named, is the proof on file, and is his name posted?",
      "ar": "هل عُيّن عامل مدرَّب على الحريق، وشهادته محفوظة، واسمه معلّق؟"
    },
    "stateText": {
      "voll": {
        "de": "Zertifikat mit Flammensymbol, Name auf dem Aushang.",
        "en": "Certificate with a flame symbol, name on the notice.",
        "ar": "شهادة تدريب حريق، والاسم على اللوحة."
      },
      "teil": {
        "de": "Name hängt aus – das Zertifikat fehlt.",
        "en": "The name is posted – the certificate is missing.",
        "ar": "الاسم معلّق، ولا شهادة."
      },
      "nicht": {
        "de": "Namensfeld auf dem Aushang leer.",
        "en": "Name field on the notice empty.",
        "ar": "خانة الاسم في اللوحة فارغة."
      }
    },
    "korrektur": {
      "text": {
        "de": "Anzahl nach Gefährdungsbeurteilung festlegen (in der Regel 5 % der Beschäftigten), so viele schulen lassen, dass in jeder Schicht, auch bei Urlaub und Krankheit, jemand da ist, und den Plan aushängen.",
        "en": "Set the number by risk assessment (usually 5 % of staff), train enough people that someone is present on every shift, including holidays and sickness, and post the plan.",
        "ar": "أحدد العدد بحسب تقييم المخاطر (عادةً 5 % من العاملين)، وأدرّب عدداً يكفي لوجود شخص في كل وردية، حتى في الإجازات والمرض، وأعلّق الخطة."
      },
      "wer": "leitung",
      "frist": "4w"
    },
    "fehlgriff": {
      "de": "Jeder weiß, wo der Feuerlöscher hängt.",
      "en": "Everyone knows where the extinguisher is.",
      "ar": "«الكل يعرف أين الطفّاية»."
    },
    "inspektor": {
      "de": "Wer leitet die Räumung, wenn es brennt? Ich frage ihn, wo der Sammelplatz ist.",
      "en": "Who leads the evacuation if there's a fire? I'll ask him where the assembly point is.",
      "ar": "من المسؤول عن إخلاء الصيدلية إن اشتعلت؟ سأسأله أين نقطة التجمّع."
    }
  },
  {
    "id": "ch09_05",
    "ch": "ch09",
    "bereich": 9,
    "typ": "ausserhalb",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Fluchtwege",
      "en": "Escape routes",
      "ar": "ممرات الهروب"
    },
    "frage": {
      "de": "Sind Flucht- und Rettungswege frei und die Schilder beleuchtet?",
      "en": "Are escape routes clear and the signs lit?",
      "ar": "هل ممرات الهروب ومخارج الطوارئ حرّة، ولوحاتها مضيئة؟"
    },
    "stateText": {
      "voll": {
        "de": "Freier Gang, beleuchtetes grünes Notausgangsschild.",
        "en": "Clear corridor, lit green exit sign.",
        "ar": "ممر فارغ، ولوحة خضراء مضيئة."
      },
      "teil": {
        "de": "Ein großes Lieferpaket mitten im Gang.",
        "en": "A large delivery package in the middle of the corridor.",
        "ar": "طرد توريد كبير في وسط الممر."
      },
      "nicht": {
        "de": "Notausgang mit Kette und Schloss versperrt, Schild aus.",
        "en": "Emergency exit chained and padlocked, sign off.",
        "ar": "باب الطوارئ مقفل بسلسلة، ولوحته مطفأة."
      }
    },
    "korrektur": {
      "text": {
        "de": "Gang räumen, Ausgang öffnen, Schild instand setzen.",
        "en": "Clear the corridor, open the exit, repair the sign.",
        "ar": "أفرغ الممر، وأفتح المخرج، وأصلح اللوحة."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Nachts schließen wir ab – wegen Einbrüchen.",
      "en": "We lock it at night – because of break-ins.",
      "ar": "«نقفله ليلاً منعاً للسرقة»."
    },
    "inspektor": {
      "de": "Das ist der einzige hintere Ausgang, und er ist mit einer Kette verschlossen. Wer hat im Brandfall den Schlüssel?",
      "en": "This is the only rear exit, and it's chained shut. Who has the key in a fire?",
      "ar": "هذا هو المخرج الوحيد من الخلف، وهو مقفل بسلسلة. من يملك المفتاح في لحظة الحريق؟"
    }
  },
  {
    "id": "ch09_06",
    "ch": "ch09",
    "bereich": 9,
    "typ": "ausserhalb",
    "star": true,
    "gewicht": "G",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Markierte Glastüren",
      "en": "Marked glass doors",
      "ar": "الأبواب الزجاجية معلَّمة"
    },
    "frage": {
      "de": "Trägt jede Glastür und Glaswand eine gut sichtbare Markierung in Augenhöhe?",
      "en": "Does every glass door and glass wall carry a clearly visible marking at eye level?",
      "ar": "هل على كل باب أو جدار زجاجي علامة ظاهرة على مستوى النظر؟"
    },
    "stateText": {
      "voll": {
        "de": "Punktband in Augenhöhe auf der Glastür.",
        "en": "Dotted strip at eye level on the glass door.",
        "ar": "شريط نقاط على مستوى النظر على الباب الزجاجي."
      },
      "teil": {
        "de": "Außentür markiert – die innere Glastür nicht.",
        "en": "Outer door marked – the inner glass door isn't.",
        "ar": "الباب الخارجي معلَّم، والداخلي بلا علامة."
      },
      "nicht": {
        "de": "Völlig durchsichtige Glastür ohne Markierung.",
        "en": "Completely clear glass door with no marking.",
        "ar": "باب زجاجي شفاف تماماً بلا علامة."
      }
    },
    "korrektur": {
      "text": {
        "de": "Markierungen auf allen Glasflächen anbringen.",
        "en": "Apply markings to all glass surfaces.",
        "ar": "ألصق العلامات على كل زجاج."
      },
      "wer": "leitung",
      "frist": "1w"
    },
    "fehlgriff": {
      "de": "Ohne Aufkleber sieht es schöner aus.",
      "en": "It looks nicer without stickers.",
      "ar": "«يبدو أجمل بلا ملصقات»."
    },
    "inspektor": {
      "de": "Ihr Kollege trägt einen Karton und sieht nichts vor sich. Wo endet das Glas?",
      "en": "Your colleague carries a box and can't see ahead. Where does the glass end?",
      "ar": "زميلكم يحمل كرتونة ولا يرى أمامه. أين ينتهي الزجاج؟"
    }
  },
  {
    "id": "ch09_07",
    "ch": "ch09",
    "bereich": 9,
    "typ": "ausserhalb",
    "star": true,
    "gewicht": "G",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Standsichere Regale",
      "en": "Stable shelving",
      "ar": "الرفوف ثابتة وغير مثقلة"
    },
    "frage": {
      "de": "Sind alle Regale an der Wand befestigt und nicht überladen?",
      "en": "Are all shelves fixed to the wall and not overloaded?",
      "ar": "هل كل الرفوف مثبّتة بالجدار، وغير مثقلة فوق طاقتها؟"
    },
    "stateText": {
      "voll": {
        "de": "Hohes Metallregal mit sichtbaren Wandwinkeln, maßvoll beladen.",
        "en": "Tall metal shelf with visible wall brackets, moderately loaded.",
        "ar": "رف معدني عالٍ، وزوايا تثبيته ظاهرة، وحمله معتدل."
      },
      "teil": {
        "de": "Keine Wandwinkel, das Regal neigt sich leicht nach vorn.",
        "en": "No wall brackets, the shelf leans slightly forward.",
        "ar": "لا زوايا تثبيت، والرف مائل قليلاً إلى الأمام."
      },
      "nicht": {
        "de": "Ein Fachboden biegt sich unter schweren Wasserkisten durch.",
        "en": "A shelf board sags under heavy crates of water.",
        "ar": "رف ينحني في وسطه تحت صناديق ماء ثقيلة."
      }
    },
    "korrektur": {
      "text": {
        "de": "Regal an der Wand befestigen und Last verringern.",
        "en": "Fix the shelf to the wall and reduce the load.",
        "ar": "أثبّت الرف بالجدار، وأخفّف الحمل."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Hat jahrelang gehalten, hält auch weiter.",
      "en": "It's held for years, it'll keep holding.",
      "ar": "«صمد سنوات، سيصمد»."
    },
    "inspektor": {
      "de": "Fällt dieses Regal auf den, der davorsteht – wer ist verantwortlich?",
      "en": "If this shelf falls on whoever stands in front of it – who is responsible?",
      "ar": "إن سقط هذا الرف على من يقف أمامه، فمن المسؤول؟"
    }
  },
  {
    "id": "ch09_08",
    "ch": "ch09",
    "bereich": 9,
    "typ": "ausserhalb",
    "star": true,
    "gewicht": "G",
    "profil": "immer",
    "beleg": "aushang",
    "titel": {
      "de": "Aushang BGW-Mitgliedschaft",
      "en": "BGW membership notice",
      "ar": "لافتة عضوية التأمين المهني"
    },
    "frage": {
      "de": "Hängt der Aushang zur BGW-Mitgliedschaft, und sind die aktuellen Unfallverhütungsvorschriften für die Mitarbeiter zugänglich?",
      "en": "Is the BGW membership notice posted, and are the current accident-prevention regulations accessible to staff?",
      "ar": "هل لافتة العضوية في التأمين المهني (BGW) معلّقة، ولوائحه الحالية متاحة للعاملين؟"
    },
    "stateText": {
      "voll": {
        "de": "Aushang mit neutralem Wappenschild am Brett im Backoffice.",
        "en": "Notice with a neutral shield emblem on the back-office board.",
        "ar": "ورقة بشعار درع محايد على لوحة المكتب الخلفي."
      },
      "teil": {
        "de": "Der Aushang ist vergilbt und an den Ecken eingerollt.",
        "en": "The notice is faded and curled at the corners.",
        "ar": "الورقة باهتة، وزواياها ملتفّة."
      },
      "nicht": {
        "de": "Das Brett ist leer bis auf eine Pinnnadel.",
        "en": "The board is empty except for one pin.",
        "ar": "اللوحة فارغة، إلا دبّوس وحده."
      }
    },
    "korrektur": {
      "text": {
        "de": "Aktuellen Aushang und Vorschriften herunterladen und aushängen.",
        "en": "Download and post the current notice and regulations.",
        "ar": "أحمّل اللافتة واللوائح الحالية وأعلّقها."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Die Leitung kennt die Nummer.",
      "en": "The manager knows the number.",
      "ar": "«الإدارة تعرف الرقم»."
    },
    "inspektor": {
      "de": "Ihr Kollege hat sich eben die Hand verletzt. Weiß er, welche Versicherung ihn deckt und zu welchem Arzt er geht?",
      "en": "Your colleague has just cut his hand. Does he know which insurance covers him and which doctor to go to?",
      "ar": "زميلكم جرح يده الآن. هل يعرف أيّ تأمين يغطّيه، وإلى أي طبيب يذهب؟"
    }
  },
  {
    "id": "ch09_09",
    "ch": "ch09",
    "bereich": 9,
    "typ": "ausserhalb",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "revision",
    "titel": {
      "de": "Gefährdungsbeurteilung",
      "en": "Risk assessment",
      "ar": "تقييم المخاطر (Gefährdungsbeurteilung)"
    },
    "frage": {
      "de": "Gibt es für jeden Arbeitsplatz eine schriftliche Gefährdungsbeurteilung, aktualisiert nach der letzten Änderung?",
      "en": "Is there a written risk assessment for every workplace, updated after the latest change?",
      "ar": "هل يوجد تقييم مخاطر مكتوب لكل مكان عمل، ومحدَّث بعد آخر تغيير؟"
    },
    "stateText": {
      "voll": {
        "de": "Beurteilung mit Tabelle für jeden Arbeitsplatz, aktuelles Datum.",
        "en": "Assessment with a table for each workplace, recent date.",
        "ar": "تقييم بجدول لكل مكان، بتاريخ حديث."
      },
      "teil": {
        "de": "Die Beurteilung ist vergilbt – daneben liegt der neue Grundriss nach dem Umbau.",
        "en": "The assessment is yellowed – the new floor plan after the refit lies beside it.",
        "ar": "التقييم قديم أصفر، وبجانبه مخطط الصيدلية الجديد بعد الترميم."
      },
      "nicht": {
        "de": "Der Ordner ist an einem leeren Register aufgeschlagen.",
        "en": "The binder is open at an empty divider.",
        "ar": "الملف مفتوح على فاصل فارغ."
      }
    },
    "korrektur": {
      "text": {
        "de": "Beurteilung nach jeder Änderung aktualisieren und im Revisionsordner ablegen.",
        "en": "Update the assessment after every change and file it in the inspection folder.",
        "ar": "أحدّث التقييم بعد كل تغيير، وأحفظه في ملف التفتيش (Revisionsordner)."
      },
      "wer": "leitung",
      "frist": "4w"
    },
    "fehlgriff": {
      "de": "Die Apotheke ist sicher, wir haben keine Gefahren.",
      "en": "The pharmacy is safe, we have no hazards.",
      "ar": "«الصيدلية آمنة، لا مخاطر عندنا»."
    },
    "inspektor": {
      "de": "Nach dem Umbau hat das Labor eine neue Tür. Haben Sie bewertet, was sich geändert hat?",
      "en": "After the refit the lab has a new door. Have you assessed what changed?",
      "ar": "بعد الترميم صار للمختبر باب جديد. هل قيّمتم ما تغيّر؟"
    }
  },
  {
    "id": "ch09_10",
    "ch": "ch09",
    "bereich": 9,
    "typ": "ausserhalb",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "revision",
    "titel": {
      "de": "Sicherheitstechnische und betriebsärztliche Betreuung",
      "en": "Occupational safety and medical care",
      "ar": "رعاية السلامة المهنية وطب العمل"
    },
    "frage": {
      "de": "Hat die Apotheke einen Vertrag mit Fachkraft für Arbeitssicherheit und Betriebsarzt, mit dem Bericht des letzten Besuchs?",
      "en": "Does the pharmacy have a contract with a safety specialist and an occupational physician, with the report of the last visit?",
      "ar": "هل للصيدلية مختصّ سلامة وطبيب عمل متعاقدان، ومعهما تقرير آخر زيارة؟"
    },
    "stateText": {
      "voll": {
        "de": "Vertrag mit Stempel, dahinter ein aktueller Besuchsbericht.",
        "en": "Stamped contract, a recent visit report behind it.",
        "ar": "عقد بختم، وخلفه تقرير زيارة حديث."
      },
      "teil": {
        "de": "Vertrag da – der Bericht dahinter ist alt und vergilbt.",
        "en": "Contract present – the report behind it is old and yellowed.",
        "ar": "العقد موجود، والتقرير خلفه قديم أصفر."
      },
      "nicht": {
        "de": "Eine leere Hülle im Revisionsordner.",
        "en": "An empty sleeve in the inspection folder.",
        "ar": "غلاف فارغ في ملف التفتيش (Revisionsordner)."
      }
    },
    "korrektur": {
      "text": {
        "de": "Besuch anfordern oder Vertrag abschließen, ggf. über das Verbandsmodell.",
        "en": "Request a visit or sign a contract, via the association model where available.",
        "ar": "أطلب زيارة أو أبرم العقد، عبر نموذج اتحاد الصيادلة إن وُجد."
      },
      "wer": "leitung",
      "frist": "4w"
    },
    "fehlgriff": {
      "de": "Wir sind Apotheker, wir kennen uns mit Gesundheit aus.",
      "en": "We're pharmacists, we know about health.",
      "ar": "«نحن صيادلة، نعرف الصحة»."
    },
    "inspektor": {
      "de": "Wann war der Betriebsarzt zuletzt hier? Und was sagte er zum Umgang mit Gefahrstoffen?",
      "en": "When was the occupational physician last here? And what did he say about handling hazardous substances?",
      "ar": "متى زاركم طبيب العمل آخر مرة؟ وماذا قال عن العمل بالمواد الخطرة؟"
    }
  },
  {
    "id": "ch09_11",
    "ch": "ch09",
    "bereich": 9,
    "typ": "ausserhalb",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Verbandkasten und Verbandbuch",
      "en": "First-aid box and accident book",
      "ar": "صندوق الإسعاف ودفتره"
    },
    "frage": {
      "de": "Ist der Verbandkasten vollständig und nicht abgelaufen, liegt ein Verbandbuch aus, und wird jede Verletzung eingetragen?",
      "en": "Is the first-aid box complete and in date, is there an accident book, and is every injury recorded?",
      "ar": "هل صندوق الإسعاف كامل وغير منتهٍ، ودفتر الإسعاف (Verbandbuch) موجود، وتُسجَّل فيه كل إصابة؟"
    },
    "stateText": {
      "voll": {
        "de": "Grüner Kasten vollständig, daneben das Verbandbuch mit einer ausgefüllten Zeile.",
        "en": "Green box complete, the accident book beside it with a filled line.",
        "ar": "صندوق أخضر كامل، وبجانبه دفتر مفتوح على سطر مملوء."
      },
      "teil": {
        "de": "Im Kasten fehlen mehrere Teile.",
        "en": "Several items are missing from the box.",
        "ar": "الصندوق ناقص، وفيه أماكن فارغة."
      },
      "nicht": {
        "de": "Kasten da – kein Verbandbuch.",
        "en": "Box present – no accident book.",
        "ar": "الصندوق موجود، ولا دفتر."
      }
    },
    "korrektur": {
      "text": {
        "de": "Kasten auffüllen und ein Verbandbuch auslegen.",
        "en": "Restock the box and put out an accident book.",
        "ar": "أكمل الصندوق، وأبدأ الدفتر."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Eine kleine Wunde muss man nicht eintragen.",
      "en": "A small cut doesn't need recording.",
      "ar": "«جرح صغير، لا يستحق التسجيل»."
    },
    "inspektor": {
      "de": "Entzündet sich diese kleine Wunde nach einer Woche – wie beweist Ihr Kollege, dass sie bei der Arbeit entstand?",
      "en": "If this small cut gets infected a week later – how does your colleague prove it happened at work?",
      "ar": "إن التهب هذا الجرح الصغير بعد أسبوع، فكيف يثبت زميلكم أنه حدث في العمل؟"
    }
  },
  {
    "id": "ch09_12",
    "ch": "ch09",
    "bereich": 5,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "qms",
    "titel": {
      "de": "Hygieneplan: Mittel und Einwirkzeit",
      "en": "Hygiene plan: products and contact time",
      "ar": "خطة النظافة (Hygieneplan): المواد وزمن التأثير"
    },
    "frage": {
      "de": "Nennt der Hygieneplan für jeden Bereich den genauen Namen des Desinfektions- und Reinigungsmittels, die Konzentration und die Einwirkzeit – nicht nur „Desinfektionsmittel“?",
      "en": "Does the hygiene plan name, for each area, the exact disinfectant and cleaning product, its concentration and contact time – not just “disinfectant”?",
      "ar": "هل تذكر خطة النظافة (Hygieneplan) لكل مكان الاسم الدقيق لمادة التطهير والتنظيف، وتركيزها، وزمن تأثيرها، لا «مطهّر» فقط؟"
    },
    "stateText": {
      "voll": {
        "de": "In jeder Zeile des Plans das Flaschensymbol und eine Uhr mit ausgefülltem Feld.",
        "en": "Every line of the plan shows the bottle symbol and a clock with a filled field.",
        "ar": "في كل سطر رمز الزجاجة، ورمز ساعة بخانة مملوءة."
      },
      "teil": {
        "de": "Der Plan enthält nur Linien – kein Flaschensymbol, keine Uhr.",
        "en": "The plan has only lines – no bottle symbol, no clock.",
        "ar": "الخطة خطوط فقط، بلا رمز زجاجة ولا ساعة."
      },
      "nicht": {
        "de": "Kein Plan an der Wand, nur die Desinfektionsflasche.",
        "en": "No plan on the wall, only the disinfectant bottle.",
        "ar": "لا خطة على الجدار، زجاجة المطهّر وحدها."
      }
    },
    "korrektur": {
      "text": {
        "de": "Namen, Konzentration und Einwirkzeiten ergänzen.",
        "en": "Add product names, concentration and contact times.",
        "ar": "أضيف الأسماء والتركيز وأزمنة التأثير."
      },
      "wer": "qmb",
      "frist": "1w"
    },
    "fehlgriff": {
      "de": "Desinfektionsmittel – jeder weiß, welches.",
      "en": "Disinfectant – everyone knows which.",
      "ar": "«مطهّر، والجميع يعرف أيّه»."
    },
    "inspektor": {
      "de": "Wie viele Minuten bleibt dieses Mittel vor dem Abwischen auf der Fläche? Steht es nirgends, wischt jeder, wann er will. Das war ein Mangel in der Niederschrift 2024.",
      "en": "How many minutes does this product stay on the surface before wiping? If it's written nowhere, everyone wipes when they like. This was a deficiency in the 2024 record.",
      "ar": "كم دقيقة يبقى هذا المطهّر على السطح قبل المسح؟ إن لم تكن مكتوبة، فكل واحد يمسح متى شاء. هذا كان نقصاً (Mangel) في محضر (Niederschrift) 2024."
    }
  },
  {
    "id": "ch09_13",
    "ch": "ch09",
    "bereich": 5,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "qms",
    "titel": {
      "de": "Wer reinigt was und wann",
      "en": "Who cleans what and when",
      "ar": "من ينظّف ماذا ومتى"
    },
    "frage": {
      "de": "Legt der Plan für jeden Bereich fest, wer ihn reinigt und wie oft – etwa Reinigungskraft für Böden und Toiletten, PTA für die Rezepturfläche, PKA für die Regale?",
      "en": "Does the plan state who cleans each area and how often – e.g. the cleaner for floors and toilets, the PTA for the compounding surface, the PKA for the shelves?",
      "ar": "هل تحدّد الخطة لكل مكان من ينظّفه ومتى؟ مثلاً: عاملة التنظيف للأرض والمراحيض، والـPTA لسطح التحضير (Rezeptur)، والـPKA للرفوف."
    },
    "stateText": {
      "voll": {
        "de": "Tabelle mit Bereich, Person und Häufigkeit – alle Felder gefüllt.",
        "en": "Table with area, person and frequency – all fields filled.",
        "ar": "جدول بالمكان والشخص والتكرار، وكل الخانات مملوءة."
      },
      "teil": {
        "de": "Die Spalte „Person“ ist leer.",
        "en": "The “person” column is empty.",
        "ar": "عمود الشخص فارغ."
      },
      "nicht": {
        "de": "Nur eine lange Zeile ohne Spalten.",
        "en": "Just one long line without columns.",
        "ar": "ورقة فيها سطر واحد طويل بلا أعمدة."
      }
    },
    "korrektur": {
      "text": {
        "de": "Tabelle mit Namen und Häufigkeit vervollständigen und aushängen.",
        "en": "Complete the table with names and frequency and post it.",
        "ar": "أكمل الجدول بالأسماء والتكرار، وأعلّقه."
      },
      "wer": "qmb",
      "frist": "1w"
    },
    "fehlgriff": {
      "de": "Die Reinigungskraft reinigt alles.",
      "en": "The cleaner cleans everything.",
      "ar": "«عاملة التنظيف تنظّف كل شيء»."
    },
    "inspektor": {
      "de": "Wer hat gestern die Rezepturfläche gewischt? Wenn „alle“ – dann niemand.",
      "en": "Who wiped the compounding surface yesterday? If “everyone” – then nobody.",
      "ar": "من مسح سطح مكان التحضير (Rezeptur) أمس؟ إن كان «الكل»، فهو لا أحد."
    }
  },
  {
    "id": "ch09_14",
    "ch": "ch09",
    "bereich": 5,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "aushang",
    "titel": {
      "de": "Tägliche Reinigungsdokumentation und Unterweisung",
      "en": "Daily cleaning log and training",
      "ar": "التوثيق اليومي وتدريب (Unterweisung) عاملة التنظيف"
    },
    "frage": {
      "de": "Wird die Reinigung täglich mit Unterschrift dokumentiert, und ist die Reinigungskraft nachweislich in Plan und Mittel unterwiesen?",
      "en": "Is cleaning logged daily with a signature, and is there proof the cleaner was trained on the plan and products?",
      "ar": "هل يُوثَّق التنظيف يومياً بتوقيع، وهل تدرّبت عاملة التنظيف على الخطة والمواد، والإثبات محفوظ؟"
    },
    "stateText": {
      "voll": {
        "de": "Am Reinigungswagen ein Blatt mit Unterschrift für jeden Tag, daneben ein Schulungsnachweis.",
        "en": "On the cleaning trolley a sheet signed for every day, a training certificate beside it.",
        "ar": "على عربة التنظيف ورقة بتوقيع لكل يوم، وبجانبها شهادة تدريب."
      },
      "teil": {
        "de": "Tägliche Unterschriften – aber kein Schulungsnachweis.",
        "en": "Daily signatures – but no training certificate.",
        "ar": "تواقيع يومية، ولا شهادة تدريب."
      },
      "nicht": {
        "de": "Die Unterschriften enden Mitte des Monats.",
        "en": "The signatures stop mid-month.",
        "ar": "التواقيع تتوقف في منتصف الشهر."
      }
    },
    "korrektur": {
      "text": {
        "de": "Dokumentation ab heute fortsetzen, Reinigungskraft unterweisen und Nachweis ablegen.",
        "en": "Resume the log from today, train the cleaner and file the proof.",
        "ar": "أستأنف التوثيق من اليوم، وأدرّب عاملة التنظيف وأحفظ الإثبات."
      },
      "wer": "leitung",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Fehlende Tage vor der Besichtigung rückwirkend ausfüllen.",
      "en": "Back-filling the missing days before the inspection.",
      "ar": "أن أملأ الأيام الناقصة بأثر رجعي قبل التفتيش."
    },
    "inspektor": {
      "de": "Die letzte Unterschrift ist zwei Wochen alt. Wurde die Apotheke seitdem gereinigt?",
      "en": "The last signature is two weeks old. Has the pharmacy been cleaned since?",
      "ar": "آخر توقيع قبل أسبوعين. هل نُظّفت الصيدلية منذ ذلك اليوم؟"
    }
  },
  {
    "id": "ch09_15",
    "ch": "ch09",
    "bereich": 5,
    "typ": "recht",
    "star": false,
    "gewicht": "G",
    "profil": "immer",
    "beleg": "vorOrt",
    "titel": {
      "de": "Handwaschplätze",
      "en": "Hand-washing basins",
      "ar": "المغاسل"
    },
    "frage": {
      "de": "Gibt es an jedem Waschbecken in Labor, Rezeptur und Toiletten milde Seife, Desinfektionsmittel und Einmalhandtücher?",
      "en": "Does every basin in the lab, compounding area and toilets have mild soap, disinfectant and single-use towels?",
      "ar": "هل كل مغسلة في المختبر ومكان التحضير (Rezeptur) والمراحيض فيها صابون لطيف، ومطهّر، ومناديل استعمال واحد؟"
    },
    "stateText": {
      "voll": {
        "de": "Drei volle Spender: Seife, Desinfektion, Papiertücher.",
        "en": "Three full dispensers: soap, disinfectant, paper towels.",
        "ar": "ثلاثة موزّعات ممتلئة: صابون، ومطهّر، ومناديل."
      },
      "teil": {
        "de": "Der Desinfektionsspender ist leer und offen.",
        "en": "The disinfectant dispenser is empty and open.",
        "ar": "موزّع المطهّر فارغ ومفتوح."
      },
      "nicht": {
        "de": "Keine Spender – ein gemeinsames Stoffhandtuch.",
        "en": "No dispensers – one shared cloth towel.",
        "ar": "لا موزّعات، منشفة قماش واحدة."
      }
    },
    "korrektur": {
      "text": {
        "de": "Fehlende Spender anbringen und Waschplätze in die Kontrollliste aufnehmen.",
        "en": "Fit the missing dispensers and add basins to the checklist.",
        "ar": "أركّب الموزّعات الناقصة، وأضيف المغاسل إلى جدول التفقّد."
      },
      "wer": "qmb",
      "frist": "sofort"
    },
    "fehlgriff": {
      "de": "Das Handtuch wird jede Woche gewaschen.",
      "en": "The towel is washed every week.",
      "ar": "«المنشفة تُغسل كل أسبوع»."
    },
    "inspektor": {
      "de": "Wie viele Hände wurden heute an diesem Handtuch getrocknet, bevor eine Salbe hergestellt wurde?",
      "en": "How many hands were dried on this towel today before an ointment was made?",
      "ar": "كم يداً جفّت بهذه المنشفة اليوم قبل أن يُحضَّر مرهم؟"
    }
  },
  {
    "id": "ch09_16",
    "ch": "ch09",
    "bereich": 1,
    "typ": "recht",
    "star": true,
    "gewicht": "W",
    "profil": "immer",
    "beleg": "personal",
    "titel": {
      "de": "Jährliche Pflichtunterweisungen",
      "en": "Mandatory annual training",
      "ar": "التدريبات السنوية الواجبة"
    },
    "frage": {
      "de": "Liegen für dieses Jahr die Unterschriften aller Mitarbeiter zu jeder Pflichtunterweisung vor – Ausgangsstoffprüfung und Herstellung, Lagerung, Hygiene, Schutz bei Untersuchungen, Arbeitsschutz, Gefahrstoffe, Datenschutz, QMS – und werden Neue vor Arbeitsbeginn unterwiesen?",
      "en": "Does every employee have a signature for each mandatory training this year – testing and compounding, storage, hygiene, protection during tests, safety, hazardous substances, data protection, QMS – and are new staff trained before starting?",
      "ar": "هل أجد لهذا العام تواقيع كل العاملين على كل تدريب (Unterweisung) واجب: فحص المواد والتحضير، والتخزين، والنظافة، والحماية في الفحوص الجسدية، والسلامة المهنية، والمواد الخطرة (Gefahrstoffe)، وحماية البيانات (Datenschutz)، ونظام إدارة الجودة (QMS)؟ وهل تدرّب الجدد قبل بدء العمل؟"
    },
    "stateText": {
      "voll": {
        "de": "Acht Blätter hinter farbigen Registern, jede Unterschriftenspalte voll.",
        "en": "Eight sheets behind coloured dividers, every signature column full.",
        "ar": "ثماني أوراق بفواصل ملوّنة، وكل عمود تواقيع ممتلئ."
      },
      "teil": {
        "de": "Sechs Blätter aktuell – zwei (Gefahrstoffe, Datenschutz) vom Vorjahr.",
        "en": "Six sheets current – two (hazardous substances, data protection) from last year.",
        "ar": "ست أوراق حالية، وورقتان (المواد الخطرة وحماية البيانات) من العام الماضي."
      },
      "nicht": {
        "de": "Ein einziges altes Blatt, hinter den übrigen Registern leere Hüllen.",
        "en": "One single old sheet, empty sleeves behind the other dividers.",
        "ar": "ورقة قديمة واحدة، وخلف الفواصل الأخرى أغلفة فارغة."
      }
    },
    "korrektur": {
      "text": {
        "de": "Fehlende Unterweisungen durchführen, Neue vor Arbeitsbeginn unterweisen, Jahrestermin festlegen.",
        "en": "Hold the missing trainings, train new staff before they start, fix an annual date.",
        "ar": "أجري التدريبات (Unterweisung) الناقصة، وأدرّب الجدد قبل البدء، وأثبّت موعداً سنوياً."
      },
      "wer": "leitung",
      "frist": "2w"
    },
    "fehlgriff": {
      "de": "Das Vorjahresblatt ausdrucken und Unterschriften sammeln – ohne Unterweisung.",
      "en": "Printing last year's sheet and collecting signatures – without training.",
      "ar": "أن أطبع ورقة العام الماضي وأجمع التواقيع دون تدريب (Unterweisung)."
    },
    "inspektor": {
      "de": "Fragen wir Ihren neuen Kollegen: Was tut er, wenn ein Lösungsmittel ausläuft?",
      "en": "Let's ask your new colleague: what does he do if a solvent spills?",
      "ar": "لنسأل زميلكم الجديد: ماذا يفعل إن انسكب مذيب على الأرض؟"
    }
  }
];
