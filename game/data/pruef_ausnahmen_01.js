/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["pruef_ausnahmen_01"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* =====================================================================
   BÜRO · Rezeptprüfung · pruef_ausnahmen_01 · Derselbe Fehler, sechs Ergebnisse
   Inhalt: 02_Fallsammlungen/STUFE_pruef_ausnahmen_01_v1.0.md
   (Drive 1wtxOAOmNUk0jxGRF9mR_KC6HvSGqvwLM), Texte woertlich.
   Mechaniken: js/pruef_engine.js (sortierung neu; Erweiterungen von
   comic, rezept 'm16btm', nachpruefung Fragemodus, truefalse, euro,
   bilanz 'text').
   Punkte (Stufendatei, Summe 200):
     comic 0 · rezept 25 · sortierung 60 · nachpruefung 25 ·
     nachpruefung 25 · truefalse 40 · euro 25 · bilanz 0
   Mit TECHNIK markiert: Texte, die die Stufendatei nicht in allen drei
   Sprachen liefert (Kicker, Schrittueberschriften EN/AR, Bedienzeilen,
   Ueberschriften der Rueckmeldung). Freigabe Ammar offen.
   Patient, Arzt, Kasse und Nummern auf dem BtM-Rezept: konstruiert.
   Keine Figuren, kein Kunde (Kategorie reines Buero, 07.12.2026).
===================================================================== */
(function(){
var A="assets/Rezeptpruefung/";

/* BtM-Rezept (Muster-16-Vorlage aus js/m16.js, gelb gefaerbt). Konstruiert. */
var REZ={
  kasse:"NORDWALDT KASSE", kassen_nr:"103411401", vnr:"N000000113", status:"1",
  bsnr:"556677100", lanr:"556677123", datum:"04.09.26",
  vname:"Brenner", vvorname:"Gerhard", vstrasse:"Lindenweg 12", vort:"50667 Köln", geb:"21.06.51",
  rx1:"Targin 10 mg/5 mg 100 Retardtbl. N3",
  st1:"BSNR 556677100", st2:"Dr. med. H. Albers", st3:"Facharzt für Allgemeinmedizin",
  st4:"Mühlenstraße 8", st5:"50667 Köln",
  barcode:"556677100"
};

/* Die sechs Rezepte (Stufendatei Abschnitt 3). Daten deutsch wie auf dem Papier. */
var K={
  1:{art:"Muster 16", am:"Ramipril 5 mg", aus:"03.08.2026", letzt:"31.08.2026", abg:"02.09.2026", ueb:2},
  2:{art:"Muster 16", am:"Metformin 1000 mg", aus:"04.08.2026", letzt:"01.09.2026", abg:"05.09.2026 (Sa)", ueb:4},
  3:{art:"Muster 16", am:"Simvastatin 20 mg", aus:"10.08.2026", letzt:"07.09.2026", abg:"08.09.2026", ueb:1},
  4:{art:"BtM-Rezept", am:"Targin 10/5 mg", aus:"04.09.2026 (Fr)", letzt:"11.09.2026 (Fr)", abg:"13.09.2026 (So, Notdienst)", ueb:2},
  5:{art:"Entlassrezept", am:"Enoxaparin 40 mg", aus:"11.09.2026 (Fr)", letzt:"14.09.2026 (Mo, 3. Werktag)", abg:"16.09.2026 (Mi)", ueb:2},
  6:{art:"T-Rezept", am:"Lenalidomid", aus:"07.09.2026 (Mo)", letzt:"13.09.2026 (So)", abg:"15.09.2026 (Di)", ueb:2}
};

/* Bescheid: Textebene ueber dem leeren Blatt (Zwei-Schichten-Architektur) */
var BESCHEID={img:A+"ausn_bescheid_leer.webp", c:{x0:26,y0:16,x1:74,y1:94}, layer:[
  {x:33.5,y:23.5,w:31.5,fs:3.1,h:'<div style="white-space:normal"><b>Girsberg Prüfdienst · Rezeptprüfung</b><br><br>'+
    '<table style="border-collapse:collapse;font:inherit;width:100%">'+
    '<tr><td style="padding:1px 6px 1px 0;white-space:nowrap">Abgabedatum</td><td>13.09.2026</td></tr>'+
    '<tr><td style="padding:1px 6px 1px 0;white-space:nowrap">Ausstellungsdatum</td><td>04.09.2026</td></tr>'+
    '<tr><td style="padding:1px 6px 1px 0;white-space:nowrap;vertical-align:top">Beanstandung</td><td>Belieferung nach Ablauf der Belieferungsfrist</td></tr>'+
    '<tr><td style="padding:1px 6px 1px 0;white-space:nowrap">Retaxbetrag</td><td>voller Rezeptwert</td></tr></table></div>'}]};

var TX={
de:{
  titel:"Derselbe Fehler, sechs Ergebnisse",
  /* Kicker und Schrittueberschriften: Stufendatei Abschnitt 4 (DE) */
  k1:"Büro · Die Abendpost", k2:"Das gelbe Blatt", k3:"Fünf weitere aus dem Ordner", k4:"Was beim BtM dazukommt",
  k5:"Die Metformin-Verordnung", k6:"Vier Sätze", k7:"Was ungeschützt bleibt", k8:"Abschluss",
  wer:"Büro", cta:"Weiter →", /* TECHNIK */
  s1:["Die Offizin ist seit einer halben Stunde zu. Auf dem Schreibtisch liegt die Tagespost, dazwischen ein Umschlag von Girsberg Prüfdienst.",
      "Ich öffne ihn. Ein Retaxbescheid über ein BtM-Rezept, das ich im September beliefert habe. Begründung: „Belieferung nach Ablauf der Belieferungsfrist.\" Betrag: der volle Rezeptwert.",
      "Zwei Tage zu spät. Und ich kenne die Drei-Tage-Regel aus § 129 Abs. 4d. Warum also ausgerechnet dieses Rezept?"],
  a2:"Das Feld antippen, das über die Frist entscheidet.", /* Stufendatei, Ablauf Aufgabe 1 */
  r2:"Den Marker auf den letzten gültigen Tag ziehen.",    /* Stufendatei, Ablauf Aufgabe 2 */
  e2:"Die Frist des BtM-Rezepts läuft ab dem Ausstellungstag: sieben Tage danach. 04.09. plus 7 ergibt den 11.09. Beliefert habe ich im Notdienst am Sonntag, dem 13.09. — zwei Tage nach Fristende.<br><br>Bis hierher sieht alles nach der Drei-Tage-Regel aus. Das Problem ist nicht die Zahl.",
  korb1:"Geschützt", korb2:"Nicht geschützt",
  g3:{1:"Zwei Tage, normales Kassenrezept — Schild 1 greift", 2:"Vier Tage. Die Toleranz sind drei", 3:"Ein Tag, innerhalb der Toleranz",
      4:"Betäubungsmittel — im Gesetz ausgenommen", 5:"Entlassrezept — ausgenommen", 6:"T-Rezept — kürzere Frist, daher ausgenommen"},
  ok3:"Richtig abgelegt: {n}", /* TECHNIK */
  e3:"Vier von sechs Rezepten sind exakt zwei Tage zu spät. Geschützt ist davon genau eines.<br><br>Es entscheidet also nicht die Zahl, sondern die Rezeptart. Und das Gesetz nennt keine vier Namen, sondern drei Gruppen: Verordnungen nach § 39 Abs. 1a, Verordnungen von Betäubungsmitteln, und Wirkstoffe mit kürzerer Belieferungsfrist. In der dritten Gruppe stecken T-Rezept und orale Retinoide für Frauen im gebärfähigen Alter.",
  q4:"Die Abgabe erfolgte zwei Tage nach Fristende. Was gilt hier zusätzlich zur Retaxation?",
  a4:["Die Abgabe war nach BtMVV nicht zulässig","Die Kasse kürzt nur den Apothekenzuschlag","Der Fall kommt in den nächsten Prüfbericht","Nichts weiter, der Patient war versorgt"],
  x4:["Die BtM-Frist ist keine reine Abrechnungsfrist. Nach ihrem Ablauf ist das Rezept keine tragfähige Grundlage für die Abgabe mehr — die Abgabe liegt damit außerhalb des Betäubungsmittelrechts und nicht nur neben der Taxe. Genau deshalb hat der Gesetzgeber BtM-Verordnungen von der Drei-Tage-Toleranz ausgenommen: Eine Abrechnungsregel kann eine unzulässige Abgabe nicht heilen.",
      "Nur den Zuschlag zu verlieren ist die Folge einer verletzten Abgaberangfolge, nicht einer Fristüberschreitung. Hier wird voll retaxiert.",
      "Ein Prüfbericht ist weder Sanktion noch Rechtsfolge. Wer darauf wartet, übersieht das Eigentliche: Das Rezept trug die Abgabe nicht mehr.",
      "Gute Versorgung hebt die Frist nicht auf. War das Arzneimittel wirklich nötig, führte der Weg über den Arzt und ein neues Rezept, nicht über ein abgelaufenes."],
  v5:["Ich gehe zurück zum zweiten Rezept. Metformin, normales Kassenrezept, vier Tage zu spät. Ein einziger Tag außerhalb des Schildes.",
      "Für dieses Rezept ist noch kein Bescheid gekommen. Retaxationen kommen meist erst Monate später."],
  q5:"Vier Tage statt drei. Was hätte diese Retaxation verhindert?",
  a5:["Rücksprache mit dem Arzt, Grund dokumentiert","Ein eigener Vermerk ohne Rücksprache genügt","Eine Sonder-PZN mit dem Faktor 2 im Feld","Abgabe als Privatrezept, Rezept nachgereicht"],
  x5:["Neben § 129 Abs. 4d gibt es ein zweites Schild: § 6 Abs. 2 Rahmenvertrag. Eine Abgabe nach Fristablauf bleibt zulasten der Kasse, wenn ich mit der verordnenden Person Rücksprache gehalten und den Grund dokumentiert habe — auf dem Papierrezept schriftlich und von mir abgezeichnet, beim E-Rezept als Rezeptänderung im Abgabedatensatz (Schlüssel 12), qualifiziert signiert. Dieses Schild kennt keine Drei-Tage-Grenze; es trägt bei vier Tagen und bei zehn. Genau dieses Schild haben wir hier liegen lassen.",
      "Dokumentation allein genügt nicht. Das zweite Schild steht auf zwei Beinen: Rücksprache <b>und</b> Dokumentation. Ein Vermerk ohne Anruf belegt schriftlich, dass die Apotheke ohne Deckung überschritten hat.",
      "Die Sonder-PZN gehört zu Abweichungen von der Abgaberangfolge und zu Nichtverfügbarkeit, nicht zur Fristüberschreitung. Hier ändert sie an der Retaxation nichts.",
      "Richtig ist, dass das Rezept nach Ablauf der 28 Tage bis zu drei Monate als Privatrezept gültig bleibt — dann zahlt aber der Patient. Es später doch bei der Kasse einzureichen ist keine Nachreichung, sondern eine Forderung ohne Anspruch."],
  tf6:[["Ein Kassenrezept ist nach 28 Tagen ungültig",false,"Ungültig wird es nicht. Nach 28 Tagen erlischt nur der Erstattungsanspruch; das Rezept bleibt bis zu drei Monate gültig und wird dann als Privatrezept behandelt, bezahlt vom Patienten."],
       ["Die Drei-Tage-Toleranz gilt auch für das Entlassrezept",false,"Das Entlassrezept ist in § 129 Abs. 4d ausdrücklich ausgenommen, über den Verweis auf Verordnungen nach § 39 Abs. 1a. Seine Frist sind drei Werktage, und danach gibt es keinen Puffer."],
       ["Beim Entlassrezept zählt der Ausstellungstag als erster Werktag mit",true,"Hier wird anders gezählt als beim normalen Rezept: Beim Muster 16 zählt der Ausstellungstag nicht mit, beim Entlassrezept zählt er mit. Freitag ausgestellt heißt Freitag, Samstag, Montag — letzter Tag ist der Montag. Der Sonntag ist kein Werktag."],
       ["Für ein orales Retinoid einer Frau im gebärfähigen Alter gilt die Drei-Tage-Toleranz",false,"Orale Vitamin-A-Säure-Derivate für Frauen im gebärfähigen Alter sind ausdrücklich ausgenommen, weil für sie eine kürzere Frist gilt: sechs Tage nach dem Ausstellungstag nach § 3b AMVV. Sie stehen in derselben dritten Gruppe wie das T-Rezept."]],
  ja:"Richtig", nein:"Falsch", /* Bedienzeile wie btm_01 */
  v7:"Sechs Rezepte, fast dieselbe Verspätung. Eingegangen ist bisher ein einziger Retaxbescheid. Wie viele fallen nicht unter die Drei-Tage-Regel?",
  a7:["Nur das BtM-Rezept","Vier der sechs Rezepte","Alle sechs Rezepte","Zwei der sechs Rezepte"],
  x7:["Nur ein Bescheid ist gekommen, die drei anderen sind genauso offen. Retaxationen treffen Monate später ein; dass heute keiner da ist, ist kein Schutz.",
      "Vier: das BtM-Rezept, das Entlassrezept, das T-Rezept und das Metformin. Drei davon sind durch ihre Art ausgenommen, das vierte liegt einen einzigen Tag außerhalb. Ungeschützt heißt noch nicht verloren: Eingegangen ist bisher ein Bescheid, die anderen drei können folgen. Der Unterschied zur verletzten Abgaberangfolge ist grundsätzlich: dort fällt nur die Marge weg, hier der ganze Rezeptwert — also auch der Einkaufspreis, den die Apotheke bereits bezahlt hat. Eine Nullretax auf ein teures Rezept wie Lenalidomid frisst den Rohertrag ganzer Tage.",
      "Zwei normale Rezepte (Ramipril, Simvastatin) sind nur einen oder zwei Tage zu spät und vollständig von Schild 1 gedeckt. Wer alles für verloren hält, verliert das Vertrauen in die Regel selbst.",
      "Zwei heißt, ich habe die nach Art Ausgenommenen gezählt und das Metformin vergessen — oder umgekehrt. Es sind zwei verschiedene Fallen und beide müssen sitzen: die Tagesgrenze und die Typgrenze."],
  b8:["Ich lege die Rezepte zurück in den Ordner und schreibe mir zwei Zeilen auf einen Haftzettel:",
      "<b>Schild 1</b> — § 129 Abs. 4d: drei Tage, vier Arten draußen (BtM, T-Rezept, Entlassrezept, orale Retinoide für Frauen im gebärfähigen Alter). Greift von selbst, ohne mein Zutun.",
      "<b>Schild 2</b> — § 6 Abs. 2 Rahmenvertrag: ohne Zeitgrenze, aber nur mit Rücksprache, dokumentiertem Grund und meinem Handzeichen.",
      "Die Regel, nach der ich ab morgen arbeite: Jedes Rezept, das ich nach Fristende beliefere — Arzt anrufen und dokumentieren, auch bei einem einzigen Tag. Schild 1 ist vielleicht gar nicht da. Schild 2 baue ich selbst."]
},
en:{
  titel:"The same mistake, six outcomes",
  /* TECHNIK: Kicker EN, aus den deutschen Schrittueberschriften uebertragen */
  k1:"Office · The evening post", k2:"The yellow sheet", k3:"Five more from the folder", k4:"What the narcotic adds",
  k5:"The metformin prescription", k6:"Four statements", k7:"What stays exposed", k8:"Wrap-up",
  wer:"Office", cta:"Continue →",
  s1:["The shop closed half an hour ago. Today's post is on the desk, and among it an envelope from Girsberg Prüfdienst.",
      "I open it. A clawback notice for a narcotic prescription I dispensed in September. Reason given: \"dispensed after the end of the supply period.\" Amount: the full value of the prescription.",
      "Two days late. And I know the three-day rule from § 129 (4d). So why this prescription?"],
  a2:"Tap the field that decides the deadline.",     /* TECHNIK */
  r2:"Move the marker to the last valid day.",       /* TECHNIK */
  e2:"A narcotic prescription runs from the day it was issued: seven days after it. 04.09. plus 7 is 11.09. I dispensed on emergency duty on Sunday 13.09. — two days past the deadline.<br><br>So far this all looks like the three-day rule. The number is not the problem.",
  korb1:"Protected", korb2:"Not protected",
  g3:{1:"Two days, ordinary GKV form — shield 1 covers it", 2:"Four days. The tolerance is three", 3:"One day, inside the tolerance",
      4:"A narcotic — excluded in the statute", 5:"Discharge prescription — excluded", 6:"T-Rezept — shorter deadline, therefore excluded"},
  ok3:"Filed correctly: {n}",
  e3:"Four of the six are exactly two days late. Exactly one of them is protected.<br><br>So it is not the number that decides, it is the type of prescription. And the statute names no four titles, but three groups: prescriptions under § 39 (1a), prescriptions of narcotics, and active substances with a shorter supply deadline. The third group holds the T-Rezept and oral retinoids for women of childbearing potential.",
  q4:"The dispensing happened two days after the deadline. What applies here on top of the clawback?",
  a4:["The dispensing breached narcotics law","The fund cuts only the pharmacy fee","The case enters the next audit report","Nothing else, the patient got the drug"],
  x4:["The narcotic deadline is not merely a billing deadline. Once it has passed, the prescription is no longer a valid basis for dispensing at all — the dispensing falls outside narcotics law, not just outside the price rules. That is exactly why narcotic prescriptions were excluded from the three-day tolerance: a billing rule cannot cure an impermissible supply.",
      "Losing only the fee is the consequence of a breached dispensing hierarchy, not of a missed deadline. Here the clawback is full.",
      "An audit report is neither a sanction nor a legal consequence. Waiting for one misses the point: the prescription no longer carried the supply.",
      "Good patient care does not lift the deadline. If the medicine really was needed, the route was the doctor and a fresh prescription, not an expired one."],
  v5:["I go back to the second prescription. Metformin, an ordinary GKV form, four days late. A single day outside the shield.",
      "No notice has come for this one. Yet. Clawbacks usually arrive months later."],
  q5:"Four days instead of three. What would have prevented this clawback?",
  a5:["Call the doctor, document the reason","Your own note without a call is enough","A special PZN with factor 2 in the field","Dispense privately, submit the form later"],
  x5:["Beside § 129 (4d) there is a second shield: § 6 (2) of the Rahmenvertrag. A supply after the deadline stays chargeable to the fund if I consulted the prescriber and documented the reason — in writing on the paper form and initialled by me, or as a dispensing-record amendment for an e-prescription (key 12), qualified-signed. This shield has no three-day limit; it holds at four days and at ten. It is exactly the shield we left unused here.",
      "Documentation alone is not enough. The second shield stands on two legs: consultation <b>and</b> documentation. A note without a call puts in writing that the pharmacy overran with no cover.",
      "The special PZN belongs to departures from the dispensing hierarchy and to unavailability, not to a missed deadline. Here it changes nothing about the clawback.",
      "It is true that after the 28 days the form stays valid up to three months as a private prescription — but then the patient pays. Submitting it to the fund later is not a late filing, it is a claim with no entitlement."],
  tf6:[["A GKV prescription is invalid after 28 days",false,"It does not become invalid. After 28 days only the reimbursement claim lapses; the form stays valid for up to three months and is then handled as a private prescription paid by the patient."],
       ["The three-day tolerance also covers the discharge prescription",false,"The discharge prescription is expressly excluded in § 129 (4d) via the reference to prescriptions under § 39 (1a). Its deadline is three working days, with no buffer after it."],
       ["On a discharge prescription the day of issue counts as the first working day",true,"The count differs from the ordinary form: on a Muster 16 the day of issue does not count, on a discharge prescription it does. Issued on a Friday means Friday, Saturday, Monday — the last day is the Monday. Sunday is not a working day."],
       ["The three-day tolerance applies to an oral retinoid for a woman of childbearing potential",false,"Oral vitamin-A-acid derivatives for women of childbearing potential are expressly excluded because a shorter deadline applies: six days after the day of issue under § 3b AMVV. They sit in the same third group as the T-Rezept."]],
  ja:"True", nein:"False",
  v7:"Six prescriptions, nearly the same delay. So far a single clawback notice has arrived. How many are not covered by the three-day rule?",
  a7:["Only the narcotic form","Four of the six forms","All six of the forms","Two of the six forms"],
  x7:["Only one notice has arrived; the other three are just as exposed. Clawbacks land months later, and their absence today is not protection.",
      "Four: the narcotic form, the discharge form, the T-Rezept and the metformin. Three are excluded by their type, the fourth sits a single day outside. Exposed does not yet mean lost: one notice has arrived so far, the other three may follow. The difference from a breached dispensing hierarchy is fundamental: there only the margin falls away, here the entire prescription value — including the purchase price the pharmacy has already paid. A zero clawback on an expensive form like lenalidomide eats whole days of gross profit.",
      "Two ordinary forms (ramipril, simvastatin) are only one or two days late and fully covered by shield 1. Treating everything as lost destroys trust in the rule itself.",
      "Two means I counted those excluded by type and forgot the metformin, or the reverse. These are two different traps and both have to stick: the day limit and the type limit."],
  b8:["I put the forms back in the folder and write myself two lines on a sticky note:",
      "<b>Shield 1</b> — § 129 (4d): three days, four types outside it (narcotic, T-Rezept, discharge prescription, oral retinoids for women of childbearing potential). It works by itself, with nothing from me.",
      "<b>Shield 2</b> — § 6 (2) Rahmenvertrag: no time limit, but only with a consultation, a documented reason and my initials.",
      "The rule I work by from tomorrow: every prescription I dispense after its deadline — call the doctor and document it, even for a single day. Shield 1 may not be there at all. Shield 2 I build myself."]
},
ar:{
  titel:"الخطأ نفسه، ستّ نتائج",
  /* TECHNIK: Kicker AR, aus den deutschen Schrittueberschriften uebertragen */
  k1:"المكتب · بريد المساء", k2:"الورقة الصفراء", k3:"خمس وصفات أخرى من المصنّف", k4:"ما تضيفه وصفة المخدرات (BtM)",
  k5:"وصفة الميتفورمين", k6:"أربع جمل", k7:"ما الذي يبقى بلا حماية", k8:"الخلاصة",
  wer:"المكتب", cta:"متابعة ←",
  s1:["المحل أُغلق قبل نصف ساعة. على المكتب بريد اليوم، وبينه ظرف من Girsberg Prüfdienst.",
      "أفتحه. إشعار استرداد (Retaxbescheid) عن وصفة مخدرات (BtM-Rezept) صرفتها في أيلول. السبب المكتوب: «الصرف بعد انتهاء مهلة التسليم». المبلغ: قيمة الوصفة كاملة.",
      "يومان تأخير. وأنا أعرف قاعدة الأيام الثلاثة — المادة 129 فقرة 4d. فلماذا هذه الوصفة بالذات؟"],
  a2:"أضغط على الحقل الذي يحدّد المهلة (Frist).",            /* TECHNIK */
  r2:"أحرّك المؤشر إلى آخر يوم صالح.",               /* TECHNIK */
  e2:"مهلة وصفة المخدرات (BtM-Rezept) تُحسب من تاريخ التحرير: سبعة أيام بعده. 04.09 زائد 7 يساوي 11.09. صرفت الوصفة في المناوبة (Notdienst) الليلية يوم الأحد 13.09، أي بعد يومين من انتهاء المهلة (Fristablauf).<br><br>حتى هنا كل شيء يبدو داخل قاعدة الأيام الثلاثة. المشكلة ليست في العدد.",
  korb1:"محمية من الريتاكس (retaxsicher)", korb2:"غير محمية من الريتاكس ⁦(nicht retaxsicher)⁩",
  g3:{1:"يومان فقط، ووصفة عادية (Kassenrezept) — الحماية الأولى من الريتاكس (Retaxschutz) تغطيها", 2:"أربعة أيام. المهلة ثلاثة", 3:"يوم واحد داخل المهلة",
      4:"مخدرات — مستثناة بنص المادة", 5:"وصفة خروج من المشفى (Entlassrezept) — مستثناة", 6:"وصفة T (T-Rezept) — مهلتها أقصر، فهي مستثناة"},
  ok3:"وضعتُها في مكانها الصحيح: {n}",
  e3:"أربع وصفات من الست تأخرت يومين بالضبط. واحدة منها فقط محمية من الريتاكس (retaxsicher).<br><br>إذن ليس العدد هو الذي يقرر، بل نوع الوصفة. والقانون لا يذكر أربعة أسماء، بل ثلاث مجموعات: وصفات الخروج من المشفى، وصفات المخدرات، والمواد الفعّالة التي لها مهلة أقصر. المجموعة الثالثة وحدها تضم وصفة T (T-Rezept) ووصفات مشتقات فيتامين A الفموية (Retinoide) للنساء في سن الإنجاب.",
  q4:"الصرف (Abgabe) تمّ بعد يومين من انتهاء المهلة (Fristablauf). ما الذي يترتب على ذلك إضافةً إلى الاسترداد (Retax)؟",
  a4:["الصرف (Abgabe) لم يعد جائزاً بنظام المخدرات (BtM)","الصندوق يخصم أجر الصيدلية فقط لا أكثر","الحالة تدخل تقرير التدقيق القادم فقط","لا شيء آخر، المريض استلم دواءه بالفعل"],
  x4:["مهلة (Frist) وصفة المخدرات (BtM) ليست مسألة محاسبة فقط. بعد انتهائها لم تعد الوصفة أساساً صالحاً للصرف (Abgabe) أصلاً، فالصرف خارج نظام المخدرات وليس مجرد خطأ تسعيري. لهذا استثنى المشرّع وصفات المخدرات من مهلة الأيام الثلاثة: لا يمكن لقاعدة محاسبية أن تُصحّح صرفاً غير جائز.",
      "خصم الأجر وحده هو نتيجة مخالفة ترتيب الصرف (Abgaberangfolge)، لا نتيجة تجاوز المهلة (Frist). هنا الاسترداد كامل.",
      "تقرير التدقيق ليس عقوبة ولا نتيجة قانونية. من يكتفي بانتظاره يفوّت الحقيقة: الوصفة نفسها لم تعد صالحة للصرف (Abgabe).",
      "الرعاية الجيدة للمريض لا تلغي المهلة (Frist). ولو كان المريض يحتاج الدواء فعلاً، فالطريق كان الاتصال بالطبيب وإصدار وصفة جديدة، لا الصرف على وصفة منتهية."],
  v5:["أعود إلى الوصفة الثانية. ميتفورمين، وصفة عادية (Kassenrezept)، تأخير أربعة أيام. يوم واحد خارج الحماية من الريتاكس (Retaxschutz).",
      "هذه الوصفة لم يصلني عنها إشعار استرداد (Bescheid) — بعد. والاسترداد (Retax) يصل عادةً بعد أشهر."],
  q5:"أربعة أيام بدل ثلاثة. ما الذي كان سيمنع هذا الاسترداد (Retax)؟",
  a5:["مراجعة الطبيب مع توثيق السبب على الوصفة","تدوين السبب وحدي دون مراجعة الطبيب يكفي","رقم PZN خاص مع الرقم 2 في خانة العامل","الصرف (Abgabe) كوصفة خاصة (Privatrezept) ثم تسوية الأمر لاحقاً"],
  x5:["إلى جانب المادة 129 فقرة 4d هناك حماية ثانية من الريتاكس (Retaxschutz): المادة 6 فقرة 2 من العقد الإطاري (Rahmenvertrag). الصرف (Abgabe) بعد انتهاء المهلة (Fristablauf) يبقى على حساب الصندوق (Krankenkasse) إذا راجعتُ الطبيب الواصف وسجّلت السبب: على الوصفة الورقية كتابةً مع توقيعي بالأحرف الأولى، وفي الوصفة الإلكترونية كتعديل في سجل الصرف (المفتاح 12) موقَّعاً إلكترونياً. هذه الحماية من الريتاكس لا تعرف حدّ الأيام الثلاثة — تغطي أربعة أيام وعشرة. وهي الحماية التي أهملناها هنا.",
      "التوثيق وحده لا يكفي. الحماية الثانية من الريتاكس (Retaxschutz) تقوم على ركنين: المراجعة والتوثيق. الملاحظة (Vermerk) من دون اتصال تُثبت على الورق أن الصيدلية تجاوزت المهلة بلا غطاء.",
      "الرقم الخاص (Sonder-PZN) مكانه في مخالفات ترتيب الصرف (Abgaberangfolge) وفي تعذّر التوريد، لا في تجاوز المهلة (Frist). وضعه هنا لا يغيّر شيئاً في الاسترداد (Retax).",
      "صحيح أن الوصفة تبقى صالحة ثلاثة أشهر كوصفة خاصة (Privatrezept) بعد انتهاء مهلة الثمانية والعشرين يوماً — لكن عندها يدفع المريض. تقديمها لاحقاً للصندوق ليس تسوية، بل مطالبة بمبلغ سقط حقّه."],
  tf6:[["الوصفة التأمينية تصبح باطلة بعد ثمانية وعشرين يوماً",false,"لا تصبح باطلة. ما يسقط بعد الثمانية والعشرين يوماً هو حق المطالبة من الصندوق فقط؛ الوصفة تبقى صالحة حتى ثلاثة أشهر وتُعامَل بعدها كوصفة خاصة (Privatrezept) يدفعها المريض."],
       ["مهلة الأيام الثلاثة تشمل وصفة الخروج من المشفى (Entlassrezept)",false,"وصفة الخروج (Entlassrezept) مستثناة بنص المادة 129 فقرة 4d، التي تستثني صراحةً الوصفات بحسب المادة 39 فقرة 1a. مهلتها ثلاثة أيام عمل فقط، وليس لها أي هامش بعدها."],
       ["في وصفة الخروج (Entlassrezept) يُحسب يوم التحرير ضمن أيام العمل الثلاثة",true,"هنا يختلف الحساب عن الوصفة العادية: في الموستر 16 لا يُحسب يوم التحرير، وفي وصفة الخروج (Entlassrezept) يُحسب. وصفة محرَّرة الجمعة: الجمعة والسبت ثم الإثنين — آخر يوم هو الإثنين. الأحد ليس يوم عمل."],
       ["وصفة الريتينويد الفموي لامرأة في سن الإنجاب تدخل في مهلة الأيام الثلاثة",false,"مشتقات فيتامين A الفموية للنساء في سن الإنجاب مستثناة صراحةً، لأن لها مهلة (Frist) أقصر: ستة أيام بعد تاريخ التحرير بحسب المادة 3b من نظام الوصفات (AMVV). هي من المجموعة الثالثة نفسها التي تضم وصفة T (T-Rezept)."]],
  ja:"صح", nein:"خطأ",
  v7:"ستّ وصفات، التأخير نفسه تقريباً. وصل حتى الآن إشعار استرداد (Retaxbescheid) واحد فقط. فكم منها لا تشمله قاعدة الأيام الثلاثة (Drei-Tage-Regel)؟",
  a7:["وصفة المخدرات (BtM-Rezept) وحدها","أربع وصفات من الست","الوصفات الست كلها","وصفتان من الوصفات"],
  x7:["إشعار (Bescheid) واحد وصل، لكن الوصفات الثلاث الأخرى مكشوفة بالقدر نفسه. الاسترداد (Retax) يصل بعد أشهر، وغيابه اليوم ليس حماية.",
      "أربع: وصفة المخدرات (BtM-Rezept)، ووصفة الخروج من المستشفى (Entlassrezept)، ووصفة T (T-Rezept)، والميتفورمين. ثلاث منها مستثناة بنوعها، والرابعة سقطت بيوم واحد خارج المهلة. وغير المحمية ليست خسارة مؤكدة بعد: وصل إشعار واحد حتى الآن، وقد تلحقه الثلاث الأخرى. والفرق عن مخالفة ترتيب الصرف (Abgaberangfolge) جوهري: هناك يسقط هامش الربح وحده، وهنا يسقط ثمن الوصفة كاملاً — أي ما دفعته الصيدلية للمورّد أيضاً. الاسترداد الكامل على وصفة باهظة كـ Lenalidomid يبتلع ربح أيام كاملة.",
      "وصفتان عاديتان (Ramipril وSimvastatin) تأخرتا يوماً أو يومين فقط وتغطيهما الحماية الأولى من الريتاكس (Retaxschutz) بالكامل. المبالغة في القلق تُفقد الثقة بالقاعدة نفسها.",
      "وصفتان تعني أنني عددت المستثناة بنوعها ونسيت الميتفورمين، أو العكس. الفخّان مختلفان ويجب الإمساك بهما معاً: حدّ الأيام، وحدّ النوع."],
  b8:["أعيد الوصفات إلى المصنّف وأكتب لنفسي سطرين على ورقة ملصقة:",
      "<b>الحماية الأولى من الريتاكس (Retaxschutz)</b> — المادة 129 فقرة 4d: ثلاثة أيام، وأربعة أنواع خارجها (وصفة المخدرات BtM-Rezept، ووصفة T-Rezept، ووصفة الخروج من المستشفى Entlassrezept، والريتينويد الفموي للنساء في سن الإنجاب). تعمل وحدها ولا تحتاج أي إجراء مني.",
      "<b>الحماية الثانية من الريتاكس (Retaxschutz)</b> — المادة 6 فقرة 2 من العقد الإطاري (Rahmenvertrag): بلا حدّ زمني، لكنها لا تعمل إلا إذا اتصلت بالطبيب ووثّقت السبب ووقّعت.",
      "القاعدة التي سأعمل بها من الغد: أي وصفة أصرفها بعد انتهاء مهلتها — أتصل بالطبيب وأوثّق، حتى لو كان التأخير يوماً واحداً. الحماية الأولى من الريتاكس (Retaxschutz) قد لا تكون موجودة أصلاً، والحماية الثانية يصنعها عملي أنا."]
}
};

function antworten(a, x){ return a.map(function(t,i){ return {t:t, ok:i===0, fb:x[i]||""}; }); }
function euroOpts(a, x){ /* richtige Option: B (Index 1) */
  return a.map(function(t,i){ return {t:t, ok:i===1, p:i===1?25:0, fb:x[i]||""}; });
}

function bau(l){
  var T=TX[l];
  return [
  {mech:"comic", data:{kicker:T.k1, title:T.titel, cta:T.cta, img:A+"ausn_post_abendpost.webp",
    bubbles:T.s1.map(function(s){ return {who:T.wer, txt:s}; }),
    extra:{bilder:[A+"ausn_umschlag_offen.webp"], lupe:BESCHEID}}},

  {mech:"rezept", data:{kicker:T.k2, title:T.titel, text:T.a2, p:25,
    bilder:[A+"ausn_btm_rezept_gelb.webp"],
    doc:{type:"m16btm", set:REZ, checks:["gebuehr_pflicht"], papier:"#f7ecb5"},
    answer:"datum", wrong:{},
    rechner:{bild:A+"ausn_fristrechner.webp", frage:T.r2, von:[4,9,2026], tage:13, loesung:7},
    okH:"11.09.2026", expl:T.e2}},

  {mech:"sortierung", data:{kicker:T.k3, title:T.titel, p:60, punkteJe:10,
    bilder:[A+"ausn_archiv_ordner.webp", A+"ausn_sechs_rezepte.webp"],
    koerbe:[{id:"g", label:T.korb1, img:A+"ausn_korb_geschuetzt.webp"},
            {id:"n", label:T.korb2, img:A+"ausn_korb_offen.webp"}],
    karten:[1,2,3,4,5,6].map(function(i){
      return {id:i, korb:(i===1||i===3)?"g":"n", grund:T.g3[i], daten:K[i], nichtErst:(i===4)}; }),
    okH:T.ok3, expl:T.e3}},

  {mech:"nachpruefung", data:{kicker:T.k4, title:T.titel, p:25,
    bilder:[A+"ausn_btm_buch.webp"], karte:K[4], frage:T.q4,
    antworten:antworten(T.a4, T.x4)}},

  {mech:"nachpruefung", data:{kicker:T.k5, title:T.titel, p:25,
    bilder:[A+"ausn_telefon_arzt.webp", A+"ausn_vermerk_abgezeichnet.webp"],
    vorspann:T.v5, karte:K[2], frage:T.q5,
    antworten:antworten(T.a5, T.x5)}},

  {mech:"truefalse", data:{kicker:T.k6, title:T.titel, p:40,
    bilder:[A+"ausn_entlassrezept.webp", A+"ausn_t_rezept.webp"],
    trueLabel:T.ja, falseLabel:T.nein, maxWrong:1,
    items:T.tf6.map(function(z){ return {t:z[0], ok:z[1], why:z[2], p:10}; }),
    okH:T.k6, badH:T.k6, expl:""}},

  {mech:"euro", data:{kicker:T.k7, title:T.titel, p:25,
    bilder:[A+"ausn_bilanz_tisch.webp"], vorspann:T.v7,
    tabelle:[K[1],K[2],K[3],K[4],K[5],K[6]],
    options:euroOpts(T.a7, T.x7), okH:T.a7[1], badH:T.a7[1]}},

  {mech:"bilanz", data:{art:"text", kicker:T.k8, title:T.titel, p:0,
    img:A+"ausn_bilanz_tisch.webp", absaetze:T.b8}}
  ];
}

var stub=TOPICS.pruef_ausnahmen_01||{};
stub.steps=bau("de");
stub.steps_de=stub.steps;
stub.steps_en=bau("en");
stub.steps_ar=bau("ar");
TOPICS.pruef_ausnahmen_01=stub;
})();
