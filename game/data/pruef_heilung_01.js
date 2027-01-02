/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["pruef_heilung_01"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* =====================================================================
   BÜRO · Rezeptprüfung · pruef_heilung_01 · Drei Stifte
   Inhalt: 02_Fallsammlungen/STUFE_pruef_heilung_01_v1.1.md
   (Drive 1g5sHLYg5JHMpD8atprlxyEe5Cb8NVxyh), Texte woertlich.
   Mechaniken: js/pruef_engine.js (rueckfrage neu; rezept 'm16heil' fuer
   Schritt 2 und Schritt 7 mit d.griffe; nachpruefung Fragemodus,
   truefalse, bilanz 'text' wie pruef_ausnahmen_01).
   Punkte (Stufendatei, Summe 200):
     comic 0 · rezept 25 · rueckfrage 60 · nachpruefung 25 ·
     nachpruefung 25 · truefalse 40 · rezept/korrektur 25 · bilanz 0
   NICHT in der Stufendatei, daher nicht erfunden:
     - Kicker EN/AR der Schritte 2-8 -> Kategoriezeile der Stufe
       ("Office · Prescription review" / «المكتب · فحص الوصفات»).
     - Comic-Sprecher und Weiter-Knopf -> wie pruef_ausnahmen_01.
     - Richtig/Falsch-Knoepfe -> wie pruef_ausnahmen_01.
   Arzt, Patient, Kasse, Nummern auf dem Muster 16: konstruiert.
   Keine Figuren, kein Kunde.
===================================================================== */
(function(){
var A="assets/Rezeptpruefung/";

/* Muster 16 des Tutorial-Rezepts (Schritt 2 und 7). Konstruiert.
   Im Arztstempel fehlen Vorname (st2) und Telefonnummer (st5): als Luecke sichtbar. */
var REZ={
  kasse:"NORDWALDT KASSE", kassen_nr:"103411401", vnr:"N000000116", status:"5",
  bsnr:"559012300", lanr:"559012311", datum:"18.12.26",
  vname:"Lohmann", vvorname:"Ilse", vstrasse:"Am Mühlbach 3", vort:"50667 Köln", geb:"14.03.49",
  rx1:"Amlodipin 5 mg 100 Tbl. N3", rx2:"1-0-0",
  st1:"BSNR 559012300", st2:"Dr. med. _______ Hellwig", st3:"Facharzt für Allgemeinmedizin",
  st4:"Kirchstraße 14 · 50667 Köln", st5:"Tel. _________",
  sig:"Hellwig",   /* 20.12.2026: Luecken sichtbar (Ammar fand die zweite Stelle nicht), Unterschrift sichtbar */
  barcode:"559012300"
};
/* Was der Spieler in Schritt 7 ergaenzt (eigene Handschrift) */
var ERG={vorname:"Thomas", tel:"0221 98310", hz:"J. B."};

var AKT={ /* 9.5, maßgeblich, nicht veraendern */
  de:["Ich erledige es selbst","Ich rufe die Praxis an","Es bleibt bis morgen"],
  en:["I handle it myself here","I call up the practice","It waits until tomorrow"],
  ar:["أُنجزها بنفسي الآن","أتصل بالعيادة الآن","تبقى إلى الغد هنا"]
};

var TX={
de:{
  titel:"Drei Stifte",
  k1:"18:40", k2:"Der Arztstempel", k3:"Der Korb", k4:"Die fehlende Dosierung",
  k5:"Die Packungsgröße", k6:"Vier Sätze über meinen eigenen Stift", k7:"Mein eigener Stift", k8:"Abschluss",
  wer:"Büro", cta:"Weiter →", ja:"Richtig", nein:"Falsch",
  s1:["18:40 Uhr. Die Offizin ist zu, und vor mir steht der Prüfkorb: sechs Rezepte von heute, in jedem ein Mangel.",
      "Ich sehe aus dem Fenster zur Praxis gegenüber. Dort ist seit sechs Uhr dunkel.",
      "Ich hebe ab, der Anrufbeantworter nennt die Notfallnummer. Eine Nummer für den Notfall, nicht sechsmal an einem Abend.",
      "Die Frage heute Abend ist also nicht: Was fehlt auf diesen Rezepten? Die Frage ist: <b>Welches davon bringt mein eigener Stift in Ordnung, und welches nur der Arzt?</b>"],
  a2_1:"Tippe die beiden unvollständigen Stellen im Arztstempel an.",
  a2_2:"Und jetzt entscheide.",
  lage2:"Praxis Dr. Hellwig, zwei Häuser weiter, seit Jahren bekannt; der Stempel trägt alle übrigen Angaben.",
  e2:"Das ist der leichteste Fall im ganzen Korb — und trotzdem werden dafür täglich Anrufe verbraucht.<br><br>"+
     "§ 2 Abs. 6a AMVV erlaubt mir, <b>Vorname und Telefonnummer der verschreibenden Person</b> selbst zu ergänzen, <b>ohne Rücksprache und ohne Eile</b>, unter einer einzigen Bedingung: Die Angaben müssen mir zweifelsfrei bekannt sein. Eine Praxis, mit der ich seit Jahren arbeite und deren Stempel vor mir liegt, erfüllt das.<br><br>"+
     "Das Entscheidende an dieser Vorschrift: Sie verlangt <b>keinen</b> dringenden Fall. Sie ist eine Dauererlaubnis, kein Notausgang.",
  /* 9.1 Karten: Rezeptart · Arzneimittel · Mangel · Lage */
  karten:[
    ["Kassenrezept (Muster 16)","Ramipril 5 mg","Die Dosierungszeile ist leer","Dauermedikation, der Patient nimmt es seit Jahren"],
    ["Kassenrezept (Muster 16)","Ibuprofen 600 mg","Weder Menge noch Darreichungsform","Tabletten, Granulat oder Brausetabletten: so nicht bestimmbar"],
    ["Kassenrezept (Muster 16)","Metoprolol 50 mg","Die Stärke ist durchgestrichen und handschriftlich geändert","Andere Tinte, kein Handzeichen daneben"],
    ["T-Rezept","Lenalidomid","Das Ausstellungsdatum fehlt","Der Durchschlagsatz ist vollständig"],
    ["Kassenrezept (Muster 16)","Pantoprazol 40 mg","Das Unterschriftenfeld ist leer","Der Stempel ist da, alles andere vollständig"]],
  grund3:["Fehlende Dosierung ist nicht retaxierbar — der Anruf verbrennt eine Marke",
          "Ohne Menge und Darreichungsform nicht bestimmbar, Ergänzung nur nach Rücksprache",
          "Ärztliche Änderung ohne Abzeichnung: keine Abgabe vor Rücksprache",
          "Beim T-Rezept trägt der Arzt das Ausstellungsdatum ein, nicht ich",
          "Die Unterschrift heilt niemand außer dem Arzt, ein Anruf genügt nicht"],
  marken:"Zwei Anrufmarken", eine:"Noch eine Marke", keine:"Keine Marke mehr. Das Rezept bleibt bis morgen liegen.",
  hinweis3:"Sieh dir erst alle fünf Rezepte an, dann entscheide.",
  e3:"Fünf Rezepte, zwei Marken. Zwei gehen heute gar nicht, eines braucht überhaupt nichts, und nur zwei sind einen Anruf wert.<br><br>"+
     "Wer wegen der fehlenden Dosierung angerufen hat, hat eine Marke verloren — und stand dann vor dem Rezept, das sie wirklich gebraucht hätte.<br><br>"+
     "Wissen ist hier keine Theorie. Wissen entscheidet, wie viele Patienten heute Abend ihr Arzneimittel bekommen.",
  v4:"Ramipril 5 mg, Dauermedikation, die Dosierungszeile ist leer. Der Reflex sagt: anrufen.",
  q4:"Warum rufe ich nicht an?",
  a4:["Eine fehlende Dosierung ist nicht retaxierbar","Die Dosierung steht ohnehin auf der Packung","Der Patient kennt seine Dosierung seit Jahren","Die Praxis trägt die Schuld, nicht die Apotheke"],
  x4:["Hier trennen sich die Ebenen. Die Dosierung ist nach § 2 Abs. 1 Nr. 7 AMVV ärztliche Pflichtangabe — daran ändert sich nichts. Auf der Abrechnungsebene aber schließt § 129 Abs. 4d eine Retaxation wegen fehlender Dosierung ausdrücklich aus. Der Mangel bleibt, das Geld ist sicher. Ergänzen dürfte ich heute Abend ohnehin nicht: § 2 Abs. 6 erlaubt das nur im dringenden Fall bei unmöglicher Rücksprache, und eine Dauerverordnung ist kein dringender Fall. Und Abrechnung ist nicht Abgabe: Die Retaxfrage betrifft die spätere Abrechnungsprüfung. Vor der Abgabe prüfe ich, ob ein Medikationsplan oder eine schriftliche Dosierung vorliegt, frage den Patienten, und bleibt ein Zweifel an der sicheren Anwendung, kläre ich ihn mit der Praxis.",
      "Was auf der Packung steht, ist die Herstellerinformation, nicht die Dosierung dieses Patienten. Die Begründung ist falsch, auch wenn die Entscheidung zufällig stimmt — und eine falsch begründete Entscheidung bricht beim nächsten Fall zusammen.",
      "Dass der Patient seine Dosierung kennt, schützt die Apotheke vor nichts und ersetzt keine Rechtsgrundlage. Es ist zudem eine Annahme — Patienten verwechseln ihre Dosierungen laufend.",
      "Eine Retaxation fragt nicht, wer schuld ist, sondern was eingereicht wurde. Wer von der Kasse Gerechtigkeit erwartet, zahlt aus der eigenen Tasche."],
  v5:"Auf dem Rezept steht N1. Der Patient möchte N3, er verreist. Ich rufe an, der Arzt stimmt am Telefon zu.",
  q5:"Was gilt jetzt?",
  a5:["Die Packungsgröße bleibt bei N1","N3 ist erlaubt, der Arzt stimmte zu","N3 mit Vermerk über die Rücksprache","N3 nur mit einer Sonder-PZN im Feld"],
  x5:["Das ist die Falle, in die viele gehen, weil die beiden Regeln gleich aussehen und entgegengesetzt enden. Eine <b>fehlende Menge</b> darf nach Rücksprache ergänzt werden, wenn das Arzneimittel ohne sie nicht bestimmbar ist — genau das haben wir beim Ibuprofen im Korb getan. Eine <b>vorhandene Menge auf eine größere Packung zu erhöhen</b> ist dagegen auch nach telefonischer Zustimmung des Arztes nicht zulässig. Der Unterschied: Im ersten Fall wird eine unvollständige Verordnung vervollständigt, im zweiten eine vollständige ärztliche Entscheidung verändert. Will der Arzt N3, stellt er ein neues Rezept aus.",
      "Die telefonische Zustimmung erweitert meine Befugnis zum Ergänzen, nicht zum Ändern. Sie schafft keine neue Verordnung.",
      "Dokumentation belegt, was geschehen ist; sie macht Unzulässiges nicht zulässig. Hier wird der Vermerk zum Beweis gegen mich, in meiner eigenen Handschrift.",
      "Die Sonder-PZN gehört zur Abweichung von der Abgaberangfolge und zur Nichtverfügbarkeit, nicht zur größeren Packung."],
  tf6:[["Fehlt mein Handzeichen unter einer Korrektur, wird das Rezept retaxiert",false,"Das Gegenteil stimmt: Fehlt das Handzeichen, ist eine Retaxation nicht zulässig, und das Versäumte kann nachgeholt werden. Eine der wenigen Regeln, die für die Apotheke arbeiten — und trotzdem gerät man wegen eines nicht abgezeichneten Vermerks in Panik."],
       ["Jede Korrektur muss neben der Unterschrift ein Datum tragen",false,"Das Datum wird <b>nur</b> dann gesetzt, wenn der Tag der Änderung vom Abgabedatum abweicht. Korrigiere und gebe ich am selben Tag ab, genügt die Unterschrift. Ein kleines Detail, das pro Rezept zwei Sekunden und bei der Prüfung einen Fehler spart."],
       ["Eine ärztliche Änderung ohne Abzeichnung verbietet die Abgabe vor Rücksprache",true,"Richtig. Die nicht abgezeichnete ärztliche Änderung betrifft Bezeichnung, Stärke, Darreichungsform und Menge; vor der Abgabe ist Rücksprache zu halten. Dazu kommt eine zweite, oft vergessene Pflicht: auszuschließen, dass ein Dritter die Änderung vorgenommen hat — hier berührt sich diese Stufe mit der Fälschungsstufe."],
       ["Eine fehlende Dosierung auf dem Kassenrezept rechtfertigt keine Retaxation",true,"Richtig, nach dem Wortlaut von § 129 Abs. 4d. Der Unterschied bleibt bestehen: Die Dosierung ist weiterhin ärztliche Pflichtangabe; ausgeschlossen ist die Retaxation, nicht die Pflicht."]],
  /* 9.4 */
  g1:"Wohin kommt die Ergänzung?", g2:"Mit welchem Stift?", g3:"Was setzt du darunter?",
  ziel:["Arztstempelfeld","Taxfeld","Blattrand"],
  stift:["Blauer Stift","Schwarzer Stift","Roter Stift","Korrekturroller"],
  hz:["Nur das Handzeichen","Handzeichen und Datum","Nichts, die Korrektur ist eindeutig"],
  e7:"Drei Stifte auf dem Tisch, einer davon ruiniert die Verordnung. Tipp-Ex macht ein Rezept unabrechenbar; ein Rezept ist eine Urkunde, und Urkunden werden nicht ausradiert. Brauche ich ein Korrekturetikett, wird dessen rechte untere Ecke so abgezeichnet, dass das Handzeichen vom Etikett bis auf das Rezeptblatt reicht — so ist erkennbar, dass das Etikett nicht ausgetauscht wurde.",
  b8:["Der Korb ist leer bis auf zwei Rezepte, die morgen auf den Arzt warten. Ich schreibe mir drei Zeilen auf:",
      "<b>Mein Stift allein, ohne Anruf und ohne Eile:</b> Vorname der verschreibenden Person, Telefonnummer, Hinweis auf den Medikationsplan — sofern mir zweifelsfrei bekannt.",
      "<b>Mein Stift nur im dringenden Fall, wenn niemand erreichbar ist:</b> Geburtsdatum, Ausstellungsdatum, Darreichungsform, Gebrauchsanweisung, Dosierung.",
      "<b>Nie mein Stift:</b> die Unterschrift. Eine vom Arzt entschiedene Packungsgröße nach oben. Das Ausstellungsdatum auf einem T-Rezept.",
      "Und eine vierte Zeile, die wichtigste: Bevor ich den Hörer abnehme, stelle ich mir zwei Fragen statt einer — darf ich das selbst ergänzen? Und werde ich überhaupt retaxiert, wenn ich es so lasse? Die meisten Anrufe meines Berufslebens hätten sich an diesen zwei Fragen erledigt."]
},
en:{
  titel:"Three pens",
  /* Kicker EN fehlen in der Stufendatei: Kategoriezeile der Stufe */
  k1:"18:40", k2:"Office · Prescription review", k3:"Office · Prescription review", k4:"Office · Prescription review",
  k5:"Office · Prescription review", k6:"Office · Prescription review", k7:"Office · Prescription review", k8:"Office · Prescription review",
  wer:"Office", cta:"Continue →", ja:"True", nein:"False",
  s1:["18:40. The shop is closed and the checking basket is in front of me: six prescriptions from today, each with a defect.",
      "I look out of the window at the practice across the road. It has been dark since six.",
      "I pick up the phone and the answering machine gives the emergency number. A number for an emergency, not six times in one evening.",
      "So tonight's question is not: what is missing on these forms? It is: <b>which of them does my own pen put right, and which only the doctor?</b>"],
  a2_1:"Tap the two incomplete entries in the doctor's stamp.",
  a2_2:"And now decide.",
  lage2:"Dr Hellwig's practice, two doors away, known for years; the stamp carries all the other details.",
  e2:"This is the easiest case in the basket — and calls are still spent on it every day.<br><br>"+
     "§ 2 (6a) AMVV lets me complete the <b>prescriber's first name and phone number</b> myself, <b>with no consultation and no urgency</b>, on one condition: the details must be known to me beyond doubt. A practice I have worked with for years, whose stamp is in front of me, meets that.<br><br>"+
     "The decisive thing about this provision: it requires <b>no</b> urgent case. It is a standing permission, not an emergency exit.",
  karten:[
    ["GKV prescription (Muster 16)","Ramipril 5 mg","The dosage line is empty","Long-term medication, the patient has taken it for years"],
    ["GKV prescription (Muster 16)","Ibuprofen 600 mg","Neither quantity nor dosage form","Tablets, granules or effervescent: not determinable"],
    ["GKV prescription (Muster 16)","Metoprolol 50 mg","The strength is crossed out and changed by hand","Different ink, no initials beside it"],
    ["T-Rezept","Lenalidomid","The date of issue is missing","The carbon set is complete"],
    ["GKV prescription (Muster 16)","Pantoprazol 40 mg","The signature box is empty","The stamp is there, everything else complete"]],
  grund3:["A missing dosage cannot be clawed back — the call wastes a token",
          "No quantity, no dosage form: not determinable; completion needs the call",
          "A doctor's change without initials: no supply before the call",
          "On a T-Rezept the doctor enters the date of issue, not I",
          "Nobody but the doctor cures the signature; a call will not do"],
  marken:"Two call tokens", eine:"One token left", keine:"No token left. The form waits until tomorrow.",
  hinweis3:"Look at all five forms first, then decide.",
  e3:"Five prescriptions, two tokens. Two cannot go out at all, one needs nothing whatsoever, and only two are worth a call.<br><br>"+
     "Whoever called about the missing dosage lost a token — and then stood in front of the prescription that really needed it.<br><br>"+
     "Knowledge here is not theory. Knowledge decides how many patients go home tonight with their medicine.",
  v4:"Ramipril 5 mg, long-term medication, the dosage line is empty. The reflex says: call.",
  q4:"Why do I not call?",
  a4:["A missing dosage cannot be clawed back","The dosage is printed on the pack anyway","The patient has known his dose for years","The practice is at fault, not the pharmacy"],
  x4:["This is where the layers part. The dosage is a mandatory entry for the doctor under § 2 (1) no. 7 AMVV — that does not change. But on the billing layer § 129 (4d) expressly excludes a clawback for a missing dosage. The defect stands, the money is safe. And I could not complete it tonight in any case: § 2 (6) allows that only in an urgent case where consultation is impossible, and a repeat prescription is no urgent case. And billing is not dispensing: the clawback question concerns the later billing audit. Before dispensing I check whether a medication plan or a written dosage exists, ask the patient, and if doubt about safe use remains, I clarify it with the practice.",
      "What is on the pack is the manufacturer's information, not this patient's dose. The reasoning is wrong even where the decision happens to be right, and a decision built on wrong reasoning collapses at the next case.",
      "The patient knowing his dose protects the pharmacy from nothing and replaces no legal basis. It is also an assumption — patients mix up their doses constantly.",
      "A clawback does not ask who is at fault, it asks what was submitted. Expecting fairness from the fund means paying out of your own pocket."],
  v5:"The form says N1. The patient wants N3, he is travelling. I call, and the doctor agrees on the phone.",
  q5:"What applies now?",
  a5:["The pack size stays at N1","N3 is fine, the doctor agreed","N3 with a note on the call","N3 only with a special PZN"],
  x5:["This is the trap many walk into, because the two rules look alike and end opposite. A <b>missing quantity</b> may be completed after consultation if the drug cannot be determined without it — exactly what we did with the ibuprofen in the basket. <b>Raising an existing quantity to a larger pack</b>, by contrast, is not permitted even with the doctor's agreement by phone. The difference: the first completes an incomplete prescription, the second alters a complete medical decision. If the doctor wants N3, he writes a new prescription.",
      "The doctor's agreement by phone widens my power to complete, not to change. It does not create a new prescription.",
      "Documentation records what happened; it does not make the impermissible permissible. Here the note becomes the evidence against me, in my own hand.",
      "The special PZN belongs to departures from the dispensing hierarchy and to unavailability, not to a larger pack."],
  tf6:[["If my initials under a correction are missing, the form is clawed back",false,"The opposite is true: if the initials are missing, a clawback is not permitted and the omission can be made good later. One of the few rules that works for the pharmacy — and still an uninitialled note causes panic."],
       ["Every correction must carry a date beside the signature",false,"The date is written <b>only</b> where the day of the change differs from the day of supply. If I correct and dispense on the same day, the signature alone is enough. A small detail that saves two seconds per form and one error at the audit."],
       ["A doctor's change without initials bars supply before consultation",true,"True. An uninitialled change by the doctor covers name, strength, dosage form and quantity; consultation is required before supply. A second, often forgotten duty follows: to rule out that a third party made the change — here this stage touches the forgery stage."],
       ["A missing dosage on a GKV form justifies no clawback",true,"True, by the wording of § 129 (4d). The distinction stands: the dosage remains a mandatory medical entry; what is excluded is the clawback, not the duty."]],
  g1:"Where does the addition go?", g2:"With which pen?", g3:"What do you put underneath?",
  ziel:["The doctor's stamp field","The pricing field","The margin of the sheet"],
  stift:["Blue pen","Black pen","Red pen","Correction roller"],
  hz:["The initials alone","Initials and the date","Nothing, the correction speaks for itself"],
  e7:"Three pens on the table, one of them ruins the form. Tipp-Ex makes a prescription unbillable; a prescription is a document, and documents are not erased. If I need a correction label, its bottom right corner is initialled so the mark runs from the label onto the prescription sheet itself — that way it is visible that the label was not swapped.",
  b8:["The basket is empty but for two forms waiting on the doctor tomorrow. I write myself three lines:",
      "<b>My pen alone, no call and no urgency:</b> the prescriber's first name, the phone number, the reference to a medication plan — where known to me beyond doubt.",
      "<b>My pen only in an urgent case, when nobody can be reached:</b> date of birth, date of issue, dosage form, usage instructions, dosage.",
      "<b>Never my pen:</b> the signature. A pack size upward that the doctor decided. The date of issue on a T-Rezept.",
      "And a fourth line, the most important: before I lift the receiver I ask myself two questions instead of one — may I complete this myself? And will I be clawed back at all if I leave it as it is? Most of the calls of my working life would have ended at those two questions."]
},
ar:{
  titel:"ثلاثة أقلام",
  /* Kicker AR fehlen in der Stufendatei: Kategoriezeile der Stufe */
  k1:"18:40", k2:"المكتب · فحص الوصفات (Rezeptprüfung)", k3:"المكتب · فحص الوصفات (Rezeptprüfung)", k4:"المكتب · فحص الوصفات (Rezeptprüfung)",
  k5:"المكتب · فحص الوصفات (Rezeptprüfung)", k6:"المكتب · فحص الوصفات (Rezeptprüfung)", k7:"المكتب · فحص الوصفات (Rezeptprüfung)", k8:"المكتب · فحص الوصفات (Rezeptprüfung)",
  wer:"المكتب", cta:"متابعة ←", ja:"صح", nein:"خطأ",
  s1:["الساعة 18:40. أُغلق المحل، وأمامي سلة التدقيق: ستّ وصفات من اليوم، في كل واحدة خلل.",
      "أنظر من النافذة إلى العيادة المقابلة. الأنوار مطفأة منذ الساعة السادسة.",
      "أرفع السماعة فيردّ المجيب الآلي ويعطي رقم الطوارئ. رقم يُطلب عند الضرورة، لا ستّ مرات في مساء واحد.",
      "فالسؤال الليلة ليس: ما الخطأ في هذه الوصفات؟ السؤال: <b>أيّها أستطيع إصلاحه بقلمي وحدي، وأيّها لا يُصلحه إلا الطبيب؟</b>"],
  a2_1:"اضغط على الموضعين الناقصين في ختم الطبيب.",
  a2_2:"والآن قرّر.",
  lage2:"عيادة Dr. Hellwig، على بُعد بيتين، أتعامل معها منذ سنوات، والختم يحمل بقية البيانات.",
  e2:"هذه أسهل حالة في الملف كله، ومع ذلك تُهدر عليها مكالمات كل يوم.<br><br>"+
     "المادة 2 فقرة 6a من نظام الوصفات (AMVV) تسمح لي بإكمال <b>الاسم الأول للطبيب ورقم هاتفه</b> بنفسي، <b>بلا مراجعة ولا استعجال</b>، بشرط واحد: أن تكون هذه البيانات معلومة لي بلا أدنى شك. عيادة أتعامل معها منذ سنوات وختمها أمامي تحقق الشرط.<br><br>"+
     "وأهم ما في الفقرة أنها لا تشترط حالة مستعجلة. هي رخصة دائمة، لا مخرج طوارئ.",
  karten:[
    ["وصفة تأمينية (Muster 16)","Ramipril 5 mg","خانة الجرعة فارغة","دواء مزمن، المريض عليه منذ سنوات"],
    ["وصفة تأمينية (Muster 16)","Ibuprofen 600 mg","لا كمية ولا شكل صيدلاني","أقراص أم حبيبات أم فوّار؟ الدواء غير محدَّد"],
    ["وصفة تأمينية (Muster 16)","Metoprolol 50 mg","التركيز مشطوب ومكتوب بخط اليد","الخط بحبر آخر وبلا توقيع بجانبه"],
    ["وصفة T (T-Rezept)","Lenalidomid","تاريخ التحرير غير مكتوب","المجموعة الكربونية كاملة وسليمة"],
    ["وصفة تأمينية (Muster 16)","Pantoprazol 40 mg","خانة التوقيع فارغة","الختم موجود وكل شيء آخر مكتمل"]],
  grund3:["الجرعة الناقصة لا تُستردّ أصلاً — المكالمة هدر لعلامة",
          "بلا كمية ولا شكل صيدلاني لا يتحدّد الدواء، والإكمال يحتاج مراجعة الطبيب",
          "تغيير بخط الطبيب بلا توقيعه: ممنوع الصرف قبل المراجعة",
          "تاريخ التحرير في وصفة T يكتبه الطبيب بنفسه، لا أنا",
          "التوقيع لا يداويه أحد غير الطبيب، والمكالمة لا تكفي"],
  marken:"علامتا اتصال", eine:"بقيت علامة واحدة", keine:"لم تبقَ علامة. الوصفة تبقى إلى الغد.",
  hinweis3:"انظر الوصفات الخمس كلها أولاً، ثم قرّر.",
  e3:"خمس وصفات، وعلامتان. وصفتان لا تُصرفان مهما فعلت، ووصفة واحدة لا تحتاج شيئاً أصلاً، ووصفتان فقط تستحقان المكالمة.<br><br>"+
     "من اتصل من أجل الجرعة الناقصة خسر علامة، ثم وقف عاجزاً أمام الوصفة التي كانت تحتاجها فعلاً.<br><br>"+
     "المعرفة هنا ليست ترفاً فكرياً. المعرفة هي التي تحدّد كم مريضاً يخرج الليلة بدوائه.",
  v4:"Ramipril 5 ملغ، دواء مزمن، وخانة الجرعة فارغة. الغريزة تقول: اتصل.",
  q4:"لماذا لا أتصل؟",
  a4:["الجرعة الناقصة لا تُستردّ أصلاً","الجرعة مكتوبة على العلبة على أي حال","المريض يعرف جرعته منذ سنوات طويلة","الخطأ خطأ العيادة وليس خطأ الصيدلية"],
  x4:["هنا تنفصل الطبقتان. الجرعة واجبة على الطبيب بحسب المادة 2 فقرة 1 رقم 7 من نظام الوصفات (AMVV) — هذا صحيح ولا يتغيّر. لكن على مستوى المحاسبة تقول المادة 129 فقرة 4d صراحةً إن الاسترداد ممنوع إذا نقصت الجرعة. فالخلل قائم والمال محفوظ. ولا أستطيع أنا إكمال الجرعة الليلة على أي حال: المادة 2 فقرة 6 تسمح بذلك في الحالة المستعجلة التي يتعذّر فيها الاتصال، وهذه وصفة مزمنة لا استعجال فيها. والفوترة ليست الصرف: سؤال الاسترداد (Retax) يخص تدقيق الفواتير لاحقاً. وقبل الصرف أتحقق هل توجد خطة دوائية (Medikationsplan) أو جرعة مكتوبة، وأسأل المريض، وإن بقي شك في سلامة الاستعمال أوضّحه مع العيادة.",
      "ما يُطبع على العلبة إرشاد الشركة، لا جرعة هذا المريض. التعليل خاطئ حتى لو صادف أن القرار صحيح، والقرار المبني على تعليل خاطئ ينهار في الحالة التالية.",
      "معرفة المريض بجرعته لا تحمي الصيدلية من شيء، ولا تحلّ محلّ قاعدة قانونية. وهي أيضاً فرضية: المرضى يخلطون جرعاتهم باستمرار.",
      "الاسترداد لا يسأل عمّن أخطأ، بل عن الوصفة التي قُدّمت للمحاسبة. من ينتظر العدالة من الصندوق يدفع من جيبه."],
  v5:"على الوصفة N1. المريض يسأل عن N3 لأنه مسافر. أتصل بالطبيب فيوافق هاتفياً.",
  q5:"ما الذي يجوز الآن؟",
  a5:["حجم العبوة يبقى N1","N3 جائزة، فالطبيب وافق","N3 مع تدوين المكالمة","N3 برقم PZN خاص وحده"],
  x5:["هنا الفخّ الذي يقع فيه كثيرون، لأن القاعدتين متشابهتان في الظاهر ومتعاكستان في النتيجة. <b>الكمية الناقصة</b> تُستكمل بعد مراجعة الطبيب إذا كان الدواء غير محدَّد بدونها — وهذا ما فعلناه مع الإيبوبروفين في السلة. أما <b>رفع كمية موجودة إلى عبوة أكبر</b> فغير جائز حتى بعد موافقة الطبيب هاتفياً. الفرق أن الحالة الأولى إكمال لوصفة ناقصة، والثانية تغيير لقرار طبي مكتمل. وإن أراد الطبيب N3 فعليه أن يحرّر وصفة جديدة.",
      "موافقة الطبيب الهاتفية توسّع صلاحيتي في الإكمال، لا في التغيير. وهي لا تنشئ وصفة جديدة.",
      "التوثيق يُثبت ما جرى، ولا يجعل الممنوع جائزاً. هنا يتحوّل الوثيق إلى دليل ضدّي بخط يدي.",
      "الرقم الخاص (Sonder-PZN) مكانه الخروج عن ترتيب الصرف وتعذّر التوريد، لا تكبير العبوة."],
  tf6:[["إذا نسيت توقيعي بالأحرف الأولى تحت تصحيح، تُستردّ الوصفة",false,"العكس هو الصحيح: إذا نقص توقيعي بالأحرف الأولى فالاسترداد غير جائز، والنقص يُستدرك لاحقاً. وهذه من القواعد القليلة التي تعمل لمصلحة الصيدلية، ومع ذلك يجهلها كثيرون فيصابون بالذعر من تصحيح غير موقَّع."],
       ["كل تصحيح يجب أن يحمل تاريخاً إلى جانب التوقيع",false,"التاريخ يُكتب <b>فقط</b> إذا اختلف يوم التصحيح عن يوم الصرف. إن صحّحتُ ووزّعتُ في اليوم نفسه، يكفي التوقيع وحده. تفصيل صغير يوفّر ثانيتين في كل وصفة وخطأً في المراجعة."],
       ["تغيير بخط الطبيب دون توقيعه يمنع الصرف قبل المراجعة",true,"صحيح. التغيير بخط الطبيب من دون توقيعه يشمل اسم الدواء والتركيز والشكل والكمية، وقبل الصرف عليّ مراجعة الطبيب. ويضاف واجب ثانٍ يُنسى غالباً: أن أستبعد أن يكون شخص ثالث هو من كتب التغيير — وهنا تلتقي هذه المرحلة بمرحلة التزوير."],
       ["نقص الجرعة على وصفة تأمينية لا يبيح الاسترداد",true,"صحيح بنص المادة 129 فقرة 4d. ويبقى الفارق قائماً: الجرعة تظل واجبة على الطبيب، والمنع يخصّ الاسترداد لا الواجب."]],
  g1:"أين تكتب الإضافة؟", g2:"بأي قلم؟", g3:"ماذا تضيف تحتها؟",
  ziel:["خانة ختم الطبيب","خانة التسعير","حافة الورقة"],
  stift:["قلم أزرق","قلم أسود","قلم أحمر","شريط التصحيح"],
  hz:["التوقيع بالأحرف الأولى وحده","التوقيع مع التاريخ","لا شيء، التصحيح واضح"],
  e7:"ثلاثة أقلام على الطاولة، واحد منها يُفسد الوصفة. التيب-إكس (Tipp-Ex) على وصفة يجعلها غير قابلة للمحاسبة، والوصفة وثيقة لا تُمحى. وإن احتجت إلى ملصق تصحيح فالزاوية السفلى اليمنى منه تُوقَّع بحيث يمتد التوقيع من الملصق إلى الورقة نفسها — هكذا يُرى أن الملصق لم يُستبدل.",
  b8:["السلة فرغت إلا من وصفتين تنتظران الطبيب غداً. أكتب لنفسي ثلاثة أسطر:",
      "<b>بقلمي وحدي، بلا مكالمة ولا استعجال:</b> الاسم الأول للطبيب، رقم هاتفه، والإشارة إلى خطة الدواء — إن كانت معلومة لي بلا شك.",
      "<b>بقلمي في الحالة المستعجلة وحدها، حين يتعذّر الاتصال:</b> تاريخ الميلاد، تاريخ التحرير، الشكل الصيدلاني، إرشاد الاستعمال، الجرعة.",
      "<b>ليس بقلمي أبداً:</b> التوقيع. وتكبير عبوة قرّرها الطبيب. وتاريخ التحرير على وصفة T.",
      "وسطر رابع هو الأهم: قبل أن أرفع السماعة أسأل نفسي سؤالين لا سؤالاً واحداً — هل يحق لي أن أكمل هذا بنفسي؟ وهل أُسترَدّ أصلاً إن تركته كما هو؟ أكثر المكالمات التي أجريتُها في حياتي كان جوابهما يغنيني عنها."]
}
};

/* Bilder der fünf Karten (Abschnitt 6) und richtige Aktion (Abschnitt 4) */
var KARTE_BILD=["heil_rezept_dosierung.webp","heil_rezept_menge_fehlt.webp","heil_rezept_handaenderung.webp","heil_t_rezept_leer.webp","heil_rezept_ohne_unterschrift.webp"];
var KARTE_RICHTIG=[0,1,1,2,2]; /* A · B · B · C · C */

function antworten(a, x){ return a.map(function(t,i){ return {t:t, ok:i===0, fb:x[i]||""}; }); }

function bau(l){
  var T=TX[l], AK=AKT[l];
  return [
  {mech:"comic", data:{kicker:T.k1, title:T.titel, cta:T.cta, img:A+"heil_korb_1840.webp",
    bubbles:T.s1.map(function(s){ return {who:T.wer, txt:s}; }),
    extra:{bilder:[A+"heil_praxis_dunkel.webp", A+"heil_anrufbeantworter.webp"]}}},

  /* Schritt 2: Aufgabe 1 zwei Stellen im Stempel (10), Aufgabe 2 Aktion (15) */
  {mech:"rezept", data:{kicker:T.k2, title:T.titel, p:25, pFelder:10, pAktion:15,
    bilder:[A+"heil_rezept_stempel.webp", A+"heil_stift_schwarz.webp"],
    doc:{type:"m16heil", set:REZ, checks:["gebuehr_pflicht"]},
    text:T.a2_1, ziele:["st2","st5"], ablenker:["bsnr","kassen_nr","zuzahlung"],
    aufgabe2:T.a2_2, lage:T.lage2, aktionen:AK.map(function(t){ return {t:t}; }), richtig:0,
    expl:T.e2}},

  {mech:"rueckfrage", data:{kicker:T.k3, title:T.titel, p:60, punkteJe:12, marken:2,
    bilder:[A+"heil_fuenf_rezepte.webp", A+"heil_telefon_marken.webp"],
    hinweis:T.hinweis3, markenText:T.marken, eineText:T.eine, keineText:T.keine,
    aktionen:AK.map(function(t){ return {t:t}; }),
    karten:T.karten.map(function(k,i){
      return {id:i+1, art:k[0], am:k[1], mangel:k[2], lage:k[3], img:A+KARTE_BILD[i],
              richtig:KARTE_RICHTIG[i], grund:T.grund3[i]}; }),
    imgNach:A+"heil_hoerer_abgelegt.webp", expl:T.e3}},

  {mech:"nachpruefung", data:{kicker:T.k4, title:T.titel, p:25,
    bilder:[A+"heil_rezept_dosierung.webp"], vorspann:[T.v4], frage:T.q4,
    antworten:antworten(T.a4, T.x4)}},

  {mech:"nachpruefung", data:{kicker:T.k5, title:T.titel, p:25,
    bilder:[A+"heil_rezept_menge_fehlt.webp"], vorspann:[T.v5], frage:T.q5,
    antworten:antworten(T.a5, T.x5)}},

  {mech:"truefalse", data:{kicker:T.k6, title:T.titel, p:40,
    bilder:[A+"heil_handzeichen.webp", A+"heil_korrekturetikett.webp"],
    trueLabel:T.ja, falseLabel:T.nein, maxWrong:1,
    items:T.tf6.map(function(z){ return {t:z[0], ok:z[1], why:z[2], p:10}; }),
    okH:T.titel, badH:T.titel, expl:""}},

  /* Schritt 7: Erweiterung von rezept, drei Griffe 10 / 10 / 5 */
  {mech:"rezept", data:{kicker:T.k7, title:T.titel, p:25,
    doc:{type:"m16heil", set:REZ, checks:["gebuehr_pflicht"]},
    ergaenzung:ERG,
    griffe:[
      {art:"ort", frage:T.g1, p:10, optionen:[
        {id:"stempel", t:T.ziel[0], p:10}, {id:"tax", t:T.ziel[1], p:0}, {id:"rand", t:T.ziel[2], p:0}]},
      {art:"stift", frage:T.g2, p:10, bild:A+"heil_stift_schwarz.webp", optionen:[
        {id:"blau", t:T.stift[0], p:10, farbe:"#1d3b8f"}, {id:"schwarz", t:T.stift[1], p:5, farbe:"#111111"},
        {id:"rot", t:T.stift[2], p:0, farbe:"#c8102e"}, {id:"roller", t:T.stift[3], p:0, farbe:null, verliert:true}]},
      {art:"zeichen", frage:T.g3, p:5, bilder:[A+"heil_handzeichen.webp", A+"heil_korrekturetikett.webp"], optionen:[
        {id:"hz", t:T.hz[0], p:5}, {id:"hzdatum", t:T.hz[1], p:0}, {id:"nichts", t:T.hz[2], p:0}]}],
    okH:T.titel, expl:T.e7}},

  {mech:"bilanz", data:{art:"text", kicker:T.k8, title:T.titel, p:0,
    img:A+"heil_korb_leer.webp", absaetze:T.b8}}
  ];
}

var stub=TOPICS.pruef_heilung_01||{};
stub.steps=bau("de");
stub.steps_de=stub.steps;
stub.steps_en=bau("en");
stub.steps_ar=bau("ar");
TOPICS.pruef_heilung_01=stub;
})();
