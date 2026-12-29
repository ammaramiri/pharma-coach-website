/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["rez_06"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* =====================================================================
   REZ_06 · Freigabe: Harnstoff-Creme 10 % (NRF 11.71.)
   Brief REZ_06_TECHNIK_KOMPLETT (20.12.2026), Struktur von Ammar am
   20.12.2026 freigegeben. Fall ohne Herstellung: der Apotheker prueft die
   Herstellung einer PTA (J.K.) und entscheidet ueber die Freigabe.
   Modus "freigabe" in js/rez_engine.js (Stationen 1-6, je eigene Punkte).
   Texte aus Anhang A des Briefs. Die PTA erscheint nur als Kuerzel.
===================================================================== */
window.REZ_FAELLE = window.REZ_FAELLE || {};
window.REZ_FAELLE["06"] = {
  id:"06",
  modus:"freigabe",
  apotheke:"Apotheke am Lindenplatz · Marktstraße 4 · 50667 Köln",
  bestandteile:[],

  szenen:{
    tisch:     "assets/rezeptur/PCG_REZ06_SCENE_FREIGABETISCH_v001.webp",
    notiz:     "assets/rezeptur/PCG_REZ06_DOC_NOTIZ_v001.webp",
    anweisung: "assets/rezeptur/PCG_REZ06_DOC_ANWEISUNG_v001.webp",
    protokoll: "assets/rezeptur/PCG_REZ06_DOC_PROTOKOLL_v001.webp",
    streifen:  "assets/rezeptur/PCG_REZ06_DOC_WAAGESTREIFEN_v001.webp",
    etikett:   "assets/rezeptur/PCG_REZ06_DET_ETIKETT_v001.webp",
    harnstoff: "assets/rezeptur/PCG_REZ06_DET_HARNSTOFF_v001.webp",
    milch:     "assets/rezeptur/PCG_REZ06_DET_MILCHSAEURE_v001.webp",
    lactat:    "assets/rezeptur/PCG_REZ06_DET_NATRIUMLACTAT_v001.webp",
    offen:     "assets/rezeptur/PCG_REZ06_KRUKE_OFFEN_v001.webp",
    platte0:   "assets/lab/PCG_LAB_GLASPLATTE_LEER_v001.webp",
    platte1:   "assets/lab/PCG_LAB_GLASPLATTE_KLECKS_v001.webp",
    platte2:   "assets/lab/PCG_LAB_GLASPLATTE_AUSSTRICH_v001.webp",
    schreiben: "assets/rezeptur/PCG_REZ06_DOC_UNTERSCHRIFT_v001.webp",
    stempeln:  "assets/rezeptur/PCG_REZ06_DOC_STEMPEL_v001.webp",
    stempel:   "assets/rezeptur/PCG_REZ06_DET_STEMPEL_ERGEBNIS_v001.webp",
    zurueck:   "assets/rezeptur/PCG_REZ06_SCENE_ZURUECK_v001.webp",
    fach:      "assets/rezeptur/PCG_REZ06_SCENE_ABGABEFACH_v001.webp"
  },

  /* Namen der sechs Stationen (Kopfzeile, Auswertung) */
  stationen:{
    1:{ de:"Rezept", en:"Prescription", ar:"الوصفة" },
    2:{ de:"Prüfen", en:"Checking", ar:"المراجعة" },
    3:{ de:"Sinnesprüfung", en:"Sensory check", ar:"الفحص الحسي" },
    4:{ de:"Entscheidung", en:"Decision", ar:"القرار" },
    5:{ de:"Mängel", en:"Defects", ar:"العيوب" },
    6:{ de:"Abschluss", en:"Completion", ar:"الختام" }
  },
  punkte:{ rezept:20, suchen:60, sinne:20, entscheidung:40, maengel:40, abschluss:20 },

  /* ---------- 0 · Einstieg ---------- */
  intro:{
    de:"Montag, kurz vor Mittag. Auf dem Freigabetisch steht eine Harnstoff-Creme, daneben Protokoll, Waagestreifen und die benutzten Standgefäße. Die PTA hat sie hergestellt und ist schon wieder am HV-Tisch.",
    en:"Monday, just before noon. A urea cream stands on the release table, next to the record, the balance strip and the stock containers used. The PTA made it and is already back at the counter.",
    ar:"يوم الاثنين، قبيل الظهر. على طاولة الإفراج (Freigabe) علبة كريم يوريا، وبجانبها محضر التحضير (Herstellungsprotokoll) وشريط طابعة الميزان والأوعية التي استُعملت. حضّرتها زميلة PTA، وعادت إلى طاولة الصرف (HV-Tisch)."
  },
  notiz:"Bitte freigeben, bin am HV. J.K.",
  aufgabe0:{
    de:"Die Freigabe ist meine Aufgabe. Erst wenn ich unterschreibe, darf die Creme zum Patienten.",
    en:"Release is my job. Only once I sign may the cream go to the patient.",
    ar:"الإفراج مسؤوليتي أنا. لا يصل الكريم إلى المريض قبل أن أوقّع."
  },

  /* ---------- 1 · Rezept ---------- */
  rezept:{
    r:{ kasse:"Spektrion", name:"Brinkmann, Werner", geb:"14.03.1951",
        adresse:"Münsterstraße 61, 50667 Köln", datum:"@heute",
        verordnung:"Hydrophile Harnstoff-Creme 10 % (NRF 11.71.), 100 g",
        dosis:"2 x täglich auf die Unterschenkel auftragen",
        stempel:"Dr. med. Henrik Sauer, Facharzt für Dermatologie" },
    offen:["verordnung","dosis","geb","adresse"],
    richtig:["verordnung","dosis"],
    aufgabe:{
      de:"Was wurde verordnet? Markiere die Felder, mit denen ich die Herstellung vergleiche.",
      en:"What was prescribed? Mark the fields I will compare the compounding against.",
      ar:"ماذا وصف الطبيب؟ أحدّد الحقول التي سأقارن بها التحضير."
    },
    /* Technik 20.12.2026: der Brief nennt keine Erklaerung fuer diese Station */
    erkl:{
      de:"Verordnung und Dosierung: Mit der Rezeptur und ihrer Menge vergleiche ich das Protokoll, mit der Dosierung das Etikett.",
      en:"Prescription line and dosage: I compare the record with the preparation and its quantity, and the label with the dosage.",
      ar:"سطر الدواء والجرعة: أقارن المحضر بالتركيبة وكميتها، وأقارن الملصق بالجرعة."
    }
  },

  /* ---------- 2 · Suchen ---------- */
  suchen:{
    aufgabe:{
      de:"Vergleiche Protokoll und Etikett mit Anweisung, Waagestreifen und Standgefäßen. Tippe jede Zeile an, die nicht stimmt. Falsche Markierungen kosten Punkte.",
      en:"Compare the record and label with the instructions, balance strip and stock containers. Tap every line that is wrong. Wrong marks cost points.",
      ar:"أقارن المحضر والملصق بتعليمات التحضير وشريط الميزان والأوعية. أنقر على كل سطر خاطئ. والعلامة الخاطئة تُنقص النقاط."
    },
    anweisung:{
      kopf:["Herstellungsanweisung","Hydrophile Harnstoff-Creme 10 % (NRF 11.71.)","Ansatz: 100,00 g"],
      spalten:["Bestandteil","Soll","Toleranz","Waage"],
      zeilen:[
        ["Harnstoff","10,00 g","± 5 %","Präzisionswaage"],
        ["Milchsäure 90 %","1,00 g","± 5 %","Analysenwaage"],
        ["Natriumlactat-Lösung 50 %","4,00 g","± 5 %","Analysenwaage"],
        ["Anionische hydrophile Creme DAB (konserviert)","ad 100,00 g","± 5 %","Präzisionswaage"]
      ],
      weitere:[
        ["Herstellung","Harnstoff mit Milchsäure und Natriumlactat anreiben, Grundlage anteilig einarbeiten"],
        ["Packmittel","Spenderdose 100 g"],
        ["Aufbrauchfrist","Spenderdose 6 Monate · Tube 12 Monate"],
        ["Inprozesskontrolle","Ausstrich: homogen, glatt, nicht körnig"]
      ],
      unterschrift:"Herstellungsanweisung freigegeben: Apotheker (Handzeichen)"
    },
    protokoll:{
      kopf1:"Herstellungsprotokoll Nr. 2026-0412 · Datum: @heute · Patient: Brinkmann, Werner",
      kopf2:"Arzt: Dr. med. Henrik Sauer · Plausibilität geprüft: @heute (Apotheker, Handzeichen)",
      spalten:["Bestandteil","Charge","Soll","Ist","Waage","Kürzel"],
      /* Je Zeile: Zellen; ch/ist = Kennung der antippbaren Zelle (Charge, Ist) */
      zeilen:[
        { z:["Harnstoff","25H-0417","10,00 g","10,03 g","PW","J.K."], ch:"p_ch_harn", ist:"p_ist_harn" },
        { z:["Milchsäure 90 %","26M-0112","1,00 g","1,01 g","AW","J.K."], ch:"p_ch_milch", ist:"p_ist_milch" },
        { z:["Natriumlactat-Lösung 50 %","26N-0305","4,00 g","4,00 g","AW","J.K."], ch:"p_ch_lact", ist:"p_ist_lact" },
        { z:["Anionische hydrophile Creme DAB","26A-0921","85,00 g","84,98 g","PW","J.K."], ch:"p_ch_basis", ist:"p_ist_basis" },
        { z:["Gesamt","","100,00 g","100,02 g","","J.K."], ist:"p_gesamt" }
      ],
      /* Zeilen 6 und 7 der Tabelle: Bezeichnung, Eintrag, Kuerzel */
      weitere:[
        { id:"p_pack", z:["Packmittel","Spenderdose 100 g","J.K."] },
        { id:"p_ipk", z:["Inprozesskontrolle","Ausstrich homogen, glatt","J.K."] }
      ],
      /* Breites Feld */
      technik:{ id:"p_technik", t:"Herstellungstechnik: Fantaschale und Pistill. Harnstoff mit Puffer angerieben, Grundlage anteilig eingearbeitet." },
      unterschriften:["Hergestellt: J.K. (PTA)","Freigabe Apotheker:","Datum:"]
    },
    etikett:[
      { id:"e_apo", t:"@apotheke" },
      { id:"e_name", t:"Hydrophile Harnstoff-Creme 10 % (NRF 11.71.)" },
      { id:"e_best", t:"Harnstoff 10 g · Milchsäure · Natriumlactat · Anionische hydrophile Creme DAB, konserviert mit Sorbinsäure" },
      { id:"e_inhalt", t:"Inhalt: 100 g" },
      { id:"e_fuer", t:"Für: Werner Brinkmann" },
      { id:"e_dos", t:"2 x täglich auf die Unterschenkel auftragen" },
      { id:"e_herg", t:"Hergestellt am: @heute" },
      { id:"e_frist", t:"Verwendbar bis: @plus12m" }
    ],
    streifen:["ANALYSENWAAGE","@heute  10:56","1          1,0104 g","-------------------","PRAEZISIONSWAAGE","@heute  11:02","1           10,03 g","2           84,98 g","NETTO       95,01 g"],
    standgefaesse:[
      { id:"harnstoff", t:["Harnstoff","Ph. Eur.","Ch.-B. 25H-0471","Prüf-Nr. 2025/118"], lage:{x0:27,x1:72,y0:41,y1:66} },
      { id:"milch", t:["Milchsäure 90 %","Ph. Eur.","Ch.-B. 26M-0112","Prüf-Nr. 2026/014"], lage:{x0:32,x1:68,y0:43.5,y1:66.6} },
      { id:"lactat", t:["Natriumlactat-Lösung 50 %","Ph. Eur.","Ch.-B. 26N-0305","Prüf-Nr. 2026/031"], lage:{x0:31,x1:68,y0:43.5,y1:66.6} }
    ],
    /* Die drei echten Fehler. p_gesamt zaehlt anstelle von p_ist_lact. */
    fehler:[ ["p_ch_harn"], ["p_ist_lact","p_gesamt"], ["e_frist"] ],
    koeder:["p_ist_harn","p_ist_milch","p_ist_basis"],
    erkl:{
      p_ch_harn:{
        de:"Auf dem Standgefäß steht 25H-0471, im Protokoll 25H-0417: zwei Ziffern vertauscht. Die Charge muss stimmen, sonst lässt sich bei einem Rückruf nicht nachvollziehen, was in der Creme steckt.",
        en:"The container says 25H-0471, the record says 25H-0417: two digits swapped. The batch must be right, otherwise a recall cannot trace what is in the cream.",
        ar:"على الوعاء رقم التشغيلة (Charge) \u200f25H-0471، وفي المحضر 25H-0417، أي أن رقمين تبادلا مكانيهما. يجب أن يكون الرقم صحيحاً، وإلا فلا يمكن عند سحب تشغيلة (Rückruf) معرفة ما دخل في الكريم."
      },
      p_ist_lact:{
        de:"Für 4,00 g Natriumlactat gibt es keinen Beleg: Die Analysenwaage zeigt nur die Milchsäure, die Präzisionswaage nur Harnstoff und Grundlage. Die Einwaage ist nicht belegt, und die Flasche ist noch versiegelt. Freigabe aussetzen und klären, auch im Speicher der Waagen, bevor jemandem etwas unterstellt wird. Ohne Puffer ist die Creme so nicht abgabefähig.",
        en:"There is no record for the 4.00 g of sodium lactate: the analytical balance shows only the lactic acid, the precision balance only urea and base. The weighing is not documented, and the bottle is still sealed. Suspend release and clarify, including the balances' memory, before attributing anything to anyone. Without the buffer the cream cannot be dispensed.",
        ar:"لا يوجد ما يثبت وزن 4,00 g من لاكتات الصوديوم: الميزان التحليلي (Analysenwaage) يُظهر حمض اللبن فقط، والميزان الدقيق (Präzisionswaage) يُظهر اليوريا والقاعدة فقط. الوزن غير موثّق (Einwaage nicht belegt)، والقارورة ما زال ختمها سليماً. أوقف الإفراج (Freigabe) وتحقّق، بما في ذلك ذاكرة الميزانين، قبل أن تنسب الفعل لأحد. ومن دون المنظِّم (Puffer) لا يجوز صرف الكريم بهذه الحال."
      },
      e_frist:{
        de:"12 Monate gelten für die Tube. In der Spenderdose sind es 6 Monate. So steht es auch in der Herstellungsanweisung.",
        en:"12 months apply to the tube. In the jar it is 6 months. The instructions say so too.",
        ar:"الاثنا عشر شهراً مدة الأنبوب. أما العلبة (Spenderdose) فمدتها 6 أشهر، وهذا مكتوب في تعليمات التحضير نفسها."
      },
      koeder_toleranz:{
        de:"10,03 g statt 10,00 g und 84,98 g statt 85,00 g liegen weit innerhalb von ± 5 %. Das ist kein Fehler.",
        en:"10.03 g instead of 10.00 g and 84.98 g instead of 85.00 g are well within ±5%. That is not an error.",
        ar:"\u200f10,03 g بدل 10,00 g، و84,98 g بدل 85,00 g، داخل سماح ±5 % بفارق كبير. هذا ليس خطأ."
      },
      koeder_milch:{
        de:"Die NRF-Vorschrift nennt 1,0 g Milchsäure 90 % so, wie sie ist. Ein Korrekturfaktor ist hier nicht vorgesehen.",
        en:"The NRF formula specifies 1.0 g of lactic acid 90% as it is. No correction factor applies here.",
        ar:"وصفة NRF تحدد 1,0 g من حمض اللبن 90 % (Milchsäure) كما هو، ولا معامل تصحيح هنا."
      }
    }
  },

  /* ---------- 3 · Sinnesprüfung ---------- */
  sinne:{
    aufgabe:{
      de:"Jetzt meine eigene Prüfung: Eine kleine Probe dünn auf der dunklen Glasplatte ausstreichen.",
      en:"Now my own check: spread a small sample thinly on the dark glass plate.",
      ar:"الآن فحصي أنا: أفرد عيّنة صغيرة بطبقة رقيقة على اللوح الزجاجي الداكن (Ausstrich)."
    },
    frage:{ de:"Was zeigt der Ausstrich?", en:"What does the smear show?", ar:"ماذا يُظهر الفرد؟" },
    optionen:[
      { id:"a", richtig:true, text:{ de:"Homogen und glatt, sensorisch unauffällig.", en:"Smooth and even, nothing unusual.", ar:"متجانس وأملس، ولا شيء لافت فيه." } },
      { id:"b", text:{ de:"Körnig: Der Harnstoff ist nicht gelöst.", en:"Gritty: the urea has not dissolved.", ar:"فيه حبيبات: اليوريا لم يذب." } },
      { id:"c", text:{ de:"Leicht gelblich: Hinweis auf Zersetzung.", en:"Slightly yellow: a sign of decay.", ar:"مائل إلى الصفرة: علامة تحلّل." } },
      { id:"d", text:{ de:"Luftblasen: Die Creme muss neu gerührt werden.", en:"Air bubbles: it must be stirred again.", ar:"فقاعات هواء: يجب خلط الكريم من جديد." } }
    ],
    erkl:{
      de:"Die Creme sieht einwandfrei aus. Genau das ist die Falle: Ein fehlender Puffer ist am Tag der Herstellung weder zu sehen noch zu fühlen. Den pH-Anstieg zeigt erst die Zeit, den Fehler nur das Protokoll.",
      en:"The cream looks flawless. That is exactly the trap: a missing buffer can neither be seen nor felt on the day it is made. Time shows the pH rise; only the record shows the error.",
      ar:"الكريم يبدو سليماً تماماً، وهنا الفخ بالضبط: غياب المنظِّم لا يُرى ولا يُلمس يوم التحضير. ارتفاع الحموضة (pH) يظهر مع الوقت، والخطأ لا يكشفه إلا المحضر."
    }
  },

  /* ---------- 4 · Entscheidung ---------- */
  entscheidung:{
    frage:{ de:"Wie entscheide ich?", en:"What do I decide?", ar:"ما قراري؟" },
    optionen:[
      { id:"a", richtig:true, text:{ de:"Zurück an die Herstellung: neu ansetzen.", en:"Back to compounding: make it again.", ar:"أعيدها إلى التحضير لتُصنع من جديد." } },
      { id:"b", text:{ de:"Etikett auf 6 Monate ändern und freigeben.", en:"Change the label to 6 months and release.", ar:"أصحّح الملصق إلى 6 أشهر، ثم أفرج عنها." } },
      { id:"c", text:{ de:"Freigeben: Der Puffer ist nur eine Empfehlung.", en:"Release: the buffer is only a recommendation.", ar:"أفرج عنها، فالمنظِّم (Puffer) مجرد توصية." } },
      { id:"d", text:{ de:"Natriumlactat jetzt nachträglich einarbeiten.", en:"Work the sodium lactate in now, afterwards.", ar:"أضيف لاكتات الصوديوم الآن إلى الكريم الجاهز." } }
    ],
    erkl:{
      de:"Der Puffer steht in der NRF-Vorschrift und in unserer Herstellungsanweisung. Fehlt er, entspricht die Creme nicht der Verordnung. Nachträglich einarbeiten geht nicht: Aus 100 g würden 104 g, der Harnstoff läge bei 9,6 %, und der Puffer wäre nicht gleichmäßig verteilt.",
      en:"The buffer is part of the NRF formula and of our compounding instructions. Without it the cream does not match the prescription. Adding it afterwards does not work: 100 g would become 104 g, urea would drop to 9.6%, and the buffer would not be evenly distributed.",
      ar:"المنظِّم جزء من وصفة NRF ومن تعليمات التحضير عندنا. وبدونه لا يطابق الكريم الوصفة. ولا تصح إضافته بعد التحضير: تصير 100 g \u200f104 g، وينزل تركيز اليوريا إلى 9,6 %، ولا يتوزع المنظِّم بانتظام."
    }
  },

  /* ---------- 5 · Mängel ---------- */
  maengel:{
    aufgabe:{
      de:"Was schreibe ich zur Rückgabe ins Protokoll? Wähle die zutreffenden Mängel.",
      en:"What do I write in the record for the return? Choose the defects that apply.",
      ar:"ماذا أكتب في المحضر عند الإعادة؟ أختار العيوب الصحيحة."
    },
    karten:[
      { id:"m1", richtig:true, text:{ de:"Natriumlactat nicht eingewogen", en:"Sodium lactate not weighed in", ar:"لاكتات الصوديوم لم يُوزن" } },
      { id:"m2", richtig:true, text:{ de:"Aufbrauchfrist: Spenderdose 6 Monate", en:"Use-by: 6 months in the jar", ar:"مدة الاستعمال (Aufbrauchfrist) في العلبة 6 أشهر" } },
      { id:"m3", richtig:true, text:{ de:"Charge Harnstoff falsch übertragen", en:"Urea batch copied wrongly", ar:"رقم تشغيلة اليوريا منقول خطأ" } },
      { id:"m4", text:{ de:"Milchsäure ohne Korrekturfaktor", en:"Lactic acid without correction factor", ar:"حمض اللبن بلا معامل تصحيح" } },
      { id:"m5", text:{ de:"Grundlage außerhalb der Toleranz", en:"Base outside the tolerance", ar:"الأساس خارج حدود السماح" } },
      { id:"m6", text:{ de:"Harnstoff überdosiert", en:"Urea overdosed", ar:"جرعة اليوريا زائدة" } }
    ],
    vermerk:{
      de:"Nicht freigegeben. Zurück an Herstellung. Neu ansetzen.",
      en:"Not released. Returned to compounding. Make again.",
      ar:"لم يُفرج عنه. أُعيد إلى التحضير. يُحضَّر من جديد."
    }
  },

  /* ---------- 6 · Ende ---------- */
  ergebnisRichtig:{
    de:"Die Creme geht zurück, mit drei klaren Mängeln im Protokoll. J.K. stellt neu her, diesmal mit Puffer, richtiger Charge und 6 Monaten. Herr Brinkmann bekommt seine Creme eine Stunde später, und sie bleibt stabil.",
    en:"The cream goes back with three clear defects in the record. J.K. makes it again, this time with the buffer, the right batch and 6 months. Mr Brinkmann gets his cream an hour later, and it stays stable.",
    ar:"عاد الكريم ومعه ثلاثة عيوب واضحة في المحضر. تحضّره J.K. من جديد، هذه المرة بالمنظِّم، ورقم التشغيلة الصحيح، ومدة 6 أشهر. يستلم السيد Brinkmann كريمه بعد ساعة، ويبقى ثابتاً."
  },
  folge:{
    b:{
      de:"Das Etikett stimmt jetzt, die Creme nicht. Ohne Puffer steigt der pH-Wert in den nächsten Wochen, die Konservierung mit Sorbinsäure wirkt schwächer. Im Protokoll steht meine Unterschrift unter einem Wert, der nie gewogen wurde.",
      en:"The label is now right, the cream is not. Without the buffer the pH rises over the coming weeks and the sorbic acid preservative works less well. The record carries my signature under a value that was never weighed.",
      ar:"صار الملصق صحيحاً، أما الكريم فلا. بدون المنظِّم ترتفع الحموضة (pH) في الأسابيع القادمة، ويضعف أثر المادة الحافظة (حمض السوربيك). وفي المحضر توقيعي تحت كمية لم تُوزن قط."
    },
    c:{
      de:"Der Puffer ist Teil der NRF-Vorschrift und unserer Anweisung, keine Empfehlung. Ich habe eine Creme freigegeben, die nicht der Verordnung entspricht, mit falscher Frist und falscher Charge. Alles unter meiner Unterschrift.",
      en:"The buffer is part of the NRF formula and of our instructions, not a recommendation. I released a cream that does not match the prescription, with the wrong use-by period and the wrong batch. All under my signature.",
      ar:"المنظِّم جزء من وصفة NRF ومن تعليماتنا، لا توصية. أفرجت عن كريم لا يطابق الوصفة، بمدة خاطئة ورقم تشغيلة خاطئ، وكل ذلك تحت توقيعي."
    },
    d:{
      de:"Nachträglich eingearbeitet wiegt die Creme 104 g, der Harnstoff liegt bei 9,6 %, und das Protokoll beschreibt eine Herstellung, die so nie stattgefunden hat. Richtig wäre gewesen, neu anzusetzen.",
      en:"Worked in afterwards, the cream weighs 104 g, urea sits at 9.6%, and the record describes a compounding that never happened that way. The right move was to make it again.",
      ar:"بعد الإضافة صار وزن الكريم 104 g، وتركيز اليوريا 9,6 %، والمحضر يصف تحضيراً لم يحدث بهذه الطريقة. الصحيح كان التحضير من جديد."
    }
  }
};
