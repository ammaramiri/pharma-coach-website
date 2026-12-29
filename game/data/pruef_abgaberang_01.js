/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["pruef_abgaberang_01"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* =====================================================================
   BÜRO · Rezeptprüfung · pruef_abgaberang_01 · 111 oder 128?
   Inhalt: 02_Fallsammlungen/STUFE_pruef_abgaberang_01_v2.0.md
   (Drive 1Lf5UATBz2MkNjoiDgTGWeAnuvYJQuhTj), Texte woertlich.
   Version 1.0 ist verworfen und hier nicht verwendet.
   Mechaniken: js/pruef_engine.js (nachpruefung · korrektur · Erweiterungen
   von rezept, euro, bilanz). Rezept: rotes Muster 16 mit vier Taxzeilen
   (js/m16.js, taxe()), ganzes Blatt, kein Wischen.
   Punkte (Stufendatei, Summe 200 = PLAN):
     comic 0 · rezept 25 · nachpruefung 25 · nachpruefung 40 ·
     nachpruefung 40 · korrektur 30 · euro 20 · bilanz 20
   Abzug 5 je falscher Wahl in den Schritten 2 bis 6, Boden 0 je Schritt.
   Keine Figuren. Der Patient ist nur ein Name auf dem Papier.
   Mit TECHNIK markiert: Texte, die die Stufendatei nicht in allen drei
   Sprachen liefert (Bedienzeilen, Belegtexte auf Papier, Abrechnungs-
   zeilen, die EN-Saetze zu den Folgefragen). Freigabe Ammar offen.
   Arzt, Praxis, Versichertennummer: konstruiert.
===================================================================== */
(function(){
var A="assets/Rezeptpruefung/";

var REZ={
  kasse:"NORDWALDT KASSE", kassen_nr:"103411401", vnr:"N602814937", status:"5",
  bsnr:"556677100", lanr:"556677123", datum:"04.12.26",
  vname:"Köhler", vvorname:"Wilhelm", vstrasse:"Ahornweg 5", vort:"50667 Köln", geb:"14.03.49",
  rx1:"Ramipril 5 mg 100 St. N3 >>1-0-0<<",
  rx2:"Metoprololsuccinat 47,5 mg 100 St. N3 >>1-0-0<<",
  rx3:"Formoterol 12 µg Inhalation 60 ED N2 >>1-0-1<<",
  st1:"BSNR 556677100", st2:"Dr. med. K. Brandt", st3:"Fachärztin für Allgemeinmedizin",
  st4:"Kirchplatz 3", st5:"50667 Köln",
  barcode:"556677100"
};
var TAXE={ zeilen:[
    {pzn:"02567024", fak:"111", taxe:"0,00"},
    {pzn:"RamiLich", fak:"1", taxe:"15,80"},
    {pzn:"Metoprolol AbZ", fak:"1", taxe:"21,30"},
    {pzn:"Foradil Aerolizer", fak:"1", taxe:"58,00"}],
  brutto:"95,10", abgabe:"041226" };

/* Belege auf Papier und Bildschirm: deutsch in allen Sprachen, wie das
   Rezept. Inhalt aus Abschnitt 2 und 3 der Stufendatei. TECHNIK. */
var AKTE={img:A+"nach_patientenakte.webp", c:{x0:20,y0:28,x1:78,y1:90}, layer:[
  {x:26.2,y:36.5,w:21.5,fs:3.0,h:"<b>Patientendatei</b><br>Köhler, Wilhelm<br>geb. 14.03.49<br><br>Formoterol 12 µg<br><b>Foradil Aerolizer</b><br>seit 11/2022<br>ohne Unterbrechung"},
  {x:51.6,y:36.5,w:23,fs:3.0,h:"<b>Abgaben</b><br>04.12.26 · Foradil<br>06.11.26 · Foradil<br>04.10.26 · Foradil<br>05.09.26 · Foradil<br>02.08.26 · Foradil<br>…"}]};
var ORDNER={img:A+"nach_defektordner.webp", c:{x0:44,y0:28,x1:84,y1:90}, layer:[
  {x:52.5,y:39,w:24,fs:3.7,h:"<b>Nichtverfügbarkeit</b><br>Köhler, W. · 04.12.26<br>MetoHEXAL succ 47,5 mg<br>100 St. N3<br>09:12 · Großhandel 1<br><span class=\"rt\">nicht lieferbar</span><br>09:41 · Großhandel 2<br><span class=\"rt\">nicht lieferbar</span>"}]};
var SOFT={img:A+"nach_softwarezeile.webp", c:{x0:20,y0:2,x1:73,y1:58}, layer:[
  {x:28,y:10,w:38,fs:3.4,h:"<b>Ramipril 5 mg 100 St. N3</b><br><span class=\"gr\">●</span> RamiLich 5 mg<br>Rabattvertrag NORDWALDT KASSE<br>lieferbar · abgegeben 04.12.26<br>Faktor: 1"}]};

var TX={
de:{
  titel:"111 oder 128?",
  k1:"Büro · 18:40", k2:"Apothekendruck", k3:"Zeile 1 · Ramipril", k4:"Zeile 2 · Metoprolol", k5:"Zeile 3 · Formoterol",
  k6:"Korrektur", k7:"Abrechnung", k8:"Bilanz",
  wer:"Büro", cta:"Stapel durchgehen →", /* TECHNIK */
  akte:"Patientenakte", ordner:"Ordner Nichtverfügbarkeit", /* TECHNIK */
  s1:"Achtzehn Uhr vierzig. Die Tür ist abgeschlossen, die Kasse gezählt. Auf dem Schreibtisch liegt der Stapel des Tages, bereit für das Rechenzentrum. Morgen früh geht er raus. Was heute Abend durch meine Hand geht, prüft danach niemand mehr.",
  s2:"Dieses Rezept habe ich heute Morgen selbst beliefert. Drei Zeilen, drei Entscheidungen. Eines der Felder im Apothekendruck trägt alle drei. Tippe es an.",
  w2:{taxe:"Die Einzelpreise. Was ich abgegeben habe, nicht warum.",
      pzn2:"Die PZN des abgegebenen Präparats. Sie sagt, was im Beutel war.",
      brutto:"Die Summe. Sie stimmt rechnerisch und erzählt trotzdem nichts.",
      zuzahlung:"Die Zuzahlung des Patienten. Mit der Abgaberangfolge hat sie nichts zu tun."},
  ok2:"Das Faktorfeld", /* TECHNIK */
  e2:"Die Sonder-PZN 02567024 steht in der ersten Taxzeile, der Betrag daneben ist 0,00. Das Faktorfeld trägt dann keine Packungszahl mehr, sondern eine dreistellige Schlüsselzahl: erste Stelle für die erste Verordnungszeile, zweite für die zweite, dritte für die dritte. Drei Stellen, weil eine Verordnung bis zu drei Arznei- oder Verbandmittel tragen darf. Hier stehen drei Einsen. Das sagt: alles lief nach Rahmenvertrag. Die Frage dieses Abends ist, ob das stimmt.",
  q3:"Stimmt die 1 in der ersten Stelle?",
  f3:["Zeile 1 · Ramipril 5 mg · gedruckt: 1","Abgegeben: RamiLich 5 mg · Rabattkennzeichen"], /* TECHNIK, Daten Abschn. 3 */
  w3:{"2":"Die 2 steht für Nichtverfügbarkeit des Rabattarzneimittels. Es war verfügbar und ich habe es abgegeben.",
      "8":"Die 8 behauptet pharmazeutische Bedenken. Gegen ein Rabattarzneimittel, das ich selbst abgegeben habe, hatte ich keine."},
  ok3:"Die 1 bleibt", /* TECHNIK */
  e3:"§ 11 Rahmenvertrag: Vorrangig ist ein Fertigarzneimittel abzugeben, für das ein Rabattvertrag besteht. Gibt es mehrere, wähle ich frei. Die 1 bedeutet zweierlei: Abgabe nach Rahmenvertrag, oder leere Verordnungszeile. Eine Zeile, die richtig gelaufen ist, braucht keine Begründung, und genau deshalb ist die 1 die Voreinstellung der Software. Sie ist bequem und in zwei von drei Zeilen dieses Rezepts falsch.",
  q4:"Welche Ziffer gehört in die zweite Stelle?",
  f4:["Zeile 2 · Metoprololsuccinat 47,5 mg · gedruckt: 1","Abgegeben: Metoprolol AbZ succ 47,5 mg · kein Rabattkennzeichen","Ordner: zwei Anfragen zu MetoHEXAL succ · 04.12.26 · 09:12 und 09:41"], /* TECHNIK */
  w4:{"1":"Damit behaupte ich, ich hätte das Rabattarzneimittel abgegeben. Im Beutel war ein anderes. Die Zeile widerspricht sich selbst.",
      "5":"Die 5 ist der dringende Fall, die sofortige Abgabe ohne Zeit für Beschaffung. Hier war Zeit, ich habe zweimal angefragt.",
      "4":"Die 4 sagt, weder das Rabattarzneimittel noch eines der vier preisgünstigsten sei verfügbar gewesen. Abgegeben habe ich aber genau eines davon."},
  fq4:"Was belegt die Nichtverfügbarkeit?", /* TECHNIK, Ueberschrift der Folgefrage nur AR in der Stufendatei */
  a4:["Zwei Verfügbarkeitsanfragen im Ordner","Der Lagerbestand war an jenem Tag leer","Die Software zeigte es damals rot an","Ich erinnere mich an das Telefonat"],
  fb4:["","Mein eigener Bestand sagt nichts über die Lieferfähigkeit des Großhandels.","Die Anzeige ist ein Hinweis, kein Nachweis. Sie wird nicht archiviert.","Im Beanstandungsverfahren zählt, was im Ordner liegt, nicht was ich erinnere."],
  ok4:"Die 2, belegt", /* TECHNIK */
  e4:"Nicht verfügbar heißt nach § 2 Rahmenvertrag: innerhalb angemessener Zeit nicht beschaffbar, nachzuweisen durch zwei Verfügbarkeitsanfragen in unmittelbarem zeitlichem Zusammenhang mit der Vorlage des Rezepts. Die Belege gehören archiviert. Fällt das Rabattarzneimittel aus, gebe ich nach § 12 eines der vier preisgünstigsten Fertigarzneimittel ab, das den Aut-idem-Kriterien entspricht und nicht teurer ist als das verordnete. Hier ist alles richtig gelaufen, zweimal angefragt und sauber abgelegt. Nur die Ziffer fehlt. Die Arbeit ist getan, der Satz dazu nicht.",
  q5:"Welche Ziffer gehört in die dritte Stelle?",
  f5:["Zeile 3 · Formoterol 12 µg · gedruckt: 1","Abgegeben: Foradil Aerolizer · 58,00 € · kein Rabattkennzeichen","Liste am 04.12.26: Formatris · 42,30 € · Rabattkennzeichen · lieferbar","Patientenakte: Foradil Aerolizer seit 11/2022, ohne Unterbrechung"], /* TECHNIK */
  w5:{"1":"Die 1 sagt, ich hätte nach Rangfolge abgegeben. Ich habe das teurere Original abgegeben, während das Rabattarzneimittel lieferbar war. Keine Zeile dieses Rezepts ist so weit von der Wahrheit entfernt wie diese.",
      "7":"Die 7 ist das Wunscharzneimittel. Dann hätte Herr Köhler die Packung vollständig selbst bezahlt und eine Kopie des Rezepts zur Erstattung bei seiner Kasse bekommen. Er hat nichts gewünscht. Die Entscheidung ging von mir aus.",
      "2":"Die 2 behauptet Nichtverfügbarkeit. Formatris stand lieferbar in der Liste und steht es heute noch. Eine unzutreffende Begründung ist schlechter als eine fehlende."},
  fq5:"Was schreibe ich von Hand dazu?", /* TECHNIK */
  a5:["Gerätewechsel bei 77-jährigem Patienten","Pharmazeutische Bedenken geltend gemacht","Patient wünscht dieses Präparat ausdrücklich","Rabattarzneimittel war nicht lieferbar"],
  fb5:["","Das ist die Überschrift, nicht die Begründung. Dem Prüfer sagt sie nichts über diesen Patienten.","Das wäre die 7 und verschiebt die Kosten auf den Patienten.","Das wäre die 2 und ist schlicht unwahr."],
  ok5:"Die 8, begründet", /* TECHNIK */
  e5:"Die Leitlinie Gute Substitutionspraxis der DPhG nennt Darreichungsformen, bei denen die Eigenschaften des Geräts die Bioverfügbarkeit mitbestimmen. Inhalativa gehören dazu: Ein Wechsel zwischen zwei Pulverinhalatoren ist kein bloßer Produkttausch, sondern ein Gerätewechsel, und beim geübten älteren Patienten ist er praktisch nicht zumutbar: Wer das Gerät falsch bedient, bekommt keinen Wirkstoff, und der nächste Anfall bleibt unbehandelt. Meine Entscheidung heute Morgen war richtig. Zwei Dinge gehören dazu und keines ersetzt das andere: die 8 im Faktorfeld und ein handschriftlicher Vermerk mit konkretem Grund, Datum und Handzeichen. Beide fehlen.",
  q6:"Wie korrigiere ich den Apothekendruck?",
  t6:"",
  a6:["Korrekturetikett aufkleben und abzeichnen","Mit Tipp-Ex überdecken und neu bedrucken","Die falsche Ziffer durchstreichen und ändern","So lassen, der Fehler ist nicht retaxfähig"],
  fb6:["","Tipp-Ex macht das Rezept abrechnungsunfähig. Das gilt für jedes Feld des Apothekendrucks, auch für ein falsch gedrucktes Abgabedatum.",
       "Durchstreichen und handschriftlich ändern ist beim Apothekendruck nicht vorgesehen. Beim Abgabedatum ist es die Notlösung, beim Faktorfeld nicht.",
       "Richtig ist, dass eine fehlende Sonder-PZN oder Begründung seit § 129 Abs. 4d nicht mehr auf null retaxiert wird. Falsch ist der Schluss daraus. Die Apotheke verliert ihren Vergütungsanspruch nach AMPreisV und bekommt nur noch den Einkaufspreis. Und hier steht nicht nur eine fehlende Ziffer, sondern eine falsche: Die 1 behauptet etwas, das nicht stattgefunden hat."],
  ok6:"Korrekturetikett", /* TECHNIK */
  /* Folge der ersten Wahl, im Feedback sichtbar. TECHNIK */
  fo6:{B:"Meine erste Wahl war Tipp-Ex. Damit wäre die ganze Zeile verloren, nicht neun Euro.",
       C:"Meine erste Wahl war Durchstreichen. Damit wäre die ganze Zeile verloren, nicht neun Euro.",
       D:"Meine erste Wahl war, es so zu lassen. Dann geht morgen 111 raus."},
  e6:"Korrigiert wird ausschließlich mit Etiketten, die dem in der Technischen Anlage 2 vereinbarten Muster entsprechen, sich durch ihre Klebeeigenschaft untrennbar mit dem Rezept verbinden und in den Abmessungen dem Muster 16 entsprechen. Das Etikett muss Apothekennummer, Zuzahlung, Gesamt-Brutto und die Taxzeilen mit Arzneimittel-Nr., Faktor und Taxe abdecken. Abgezeichnet wird in der rechten unteren Ecke, über Aufkleber und Verordnungsblatt zugleich. Nicht überklebt werden dürfen die Felder BVG, Hilfsmittel, Impfstoff, Sprechstundenbedarf und Begründungspflicht. Der handschriftliche Vermerk zur 8 kommt heute Abend dazu, und weil Änderung und Abgabedatum nicht auf denselben Tag fallen, gehört das heutige Datum dazu.",
  t7:"Zeile 3 · Foradil 12 µg Aerolizer", /* Stufendatei, Kopf der Rechnung */
  ok7:"Keine Nullretax", /* Satz 1 des Textes */
  e7:"Keine Nullretax. Das Abweichen von der Abgaberangfolge ohne Dokumentation darf nach § 129 Abs. 4d nicht mehr auf null gekürzt werden. Die Apotheke verliert aber ihren Anspruch auf die Vergütung nach AMPreisV und erhält nur den Einkaufspreis. Die Ware ist bezahlt, die Arbeit nicht. Neun Euro dreiundsiebzig auf einer Zeile fallen niemandem auf, und das ist genau ihre Eigenschaft: Dieser Fehler meldet sich nie. Er erscheint am Jahresende als Zahl, von der keiner weiß, woher sie kommt. Heute Abend sind es neun Euro. Der Stapel auf meinem Schreibtisch hat vierzig Rezepte.",
  /* Abrechnungszeilen · TECHNIK (Zahlen aus der Stufendatei) */
  L:{vk:"Verkaufspreis inkl. MwSt.", netto:"Netto", ek:"Einkaufspreis", sp:"Spanne",
     mit8:"Mit 8 und Begründung → Vergütung", mit111:"Mit 111 wie gedruckt → Vergütung", diff:"Differenz",
     mein:"Mein Rezept ({c}) → Vergütung", meinZ:"Mein Rezept · Zeile beschädigt → Vergütung", verl:"Mein Verlust auf dieser Zeile"},
  zerst:"Tipp-Ex oder Durchstreichen: Die Zeile ist abrechnungsunfähig. Verloren sind 48,74 €, nicht 9,73 €.", /* TECHNIK */
  t8:"Drei Zeilen, eine Zahl", /* TECHNIK */
  z8:["Zeile 1 · Ramipril","Zeile 2 · Metoprolol","Zeile 3 · Formoterol"], kurz8:["Ramipril","Metoprolol","Formoterol"],
  korr8:{A:"Korrekturetikett, abgezeichnet",B:"Tipp-Ex",C:"Durchgestrichen",D:"So gelassen"}, /* TECHNIK */
  raus8:"Morgen früh geht raus: {c}", /* TECHNIK */
  b8ok:"Drei Zeilen, drei verschiedene Gründe, eine Zahl. Was heute Morgen im Beutel war, war richtig. Was heute Abend auf dem Papier steht, stimmt jetzt damit überein. Beides zusammen ist der Beruf: Die Arzneimittelsicherheit entscheidet am Tresen, und die Abrechnung erzählt davon dieselbe Geschichte.",
  b8zer:"Ich habe die Zahl erkannt und das Blatt beschädigt. Ein mit Tipp-Ex überdecktes oder handschriftlich überschriebenes Faktorfeld macht das Rezept abrechnungsunfähig, und dann geht es nicht mehr um neun Euro, sondern um die ganze Zeile.",
  b8f:"Die Zahl, die morgen früh rausgeht, erzählt eine andere Geschichte als der Tresen heute Morgen. Keine davon ist erfunden, alle drei Gründe lagen vor, zwei davon sogar belegt im Ordner. Nur stehen sie nicht auf dem Papier, und was nicht auf dem Papier steht, hat es im Beanstandungsverfahren nie gegeben.",
  h8ok:"128 auf dem Papier", h8no:"Nicht 128 auf dem Papier", /* TECHNIK */
  schluss:"Die Rangfolge steht in vier Paragraphen: § 11 das Rabattarzneimittel, § 12 eines der vier preisgünstigsten, § 13 der günstige Import, § 14 die Kennzeichnung beim Abweichen. Jede Abweichung kostet eine Ziffer und einen Satz. Die Ziffer setzt die Software nicht von selbst: Sie setzt die 1, und die 1 behauptet, es habe keine Abweichung gegeben. Deshalb ist der Stapel am Abend keine Formsache. Er ist die letzte Stelle, an der die Abrechnung noch erzählen kann, was am Tresen wirklich passiert ist."
},
en:{
  titel:"111 or 128?",
  k1:"Office · 18:40", k2:"Pharmacy print", k3:"Line 1 · Ramipril", k4:"Line 2 · Metoprolol", k5:"Line 3 · Formoterol",
  k6:"Correction", k7:"Billing", k8:"Balance",
  wer:"Office", cta:"Go through the stack →",
  akte:"Patient file", ordner:"Non-availability folder",
  s1:"Eighteen forty. The door is locked, the till counted. On the desk lies the day's stack, ready for the billing centre. It goes out tomorrow morning. Whatever passes through my hands tonight, nobody checks after me.",
  s2:"I dispensed this prescription myself this morning. Three lines, three decisions. One field in the pharmacy print carries all three. Tap it.",
  w2:{taxe:"The unit prices. What I dispensed, not why.",
      pzn2:"The product code of what was dispensed. It says what was in the bag.",
      brutto:"The total. Arithmetically correct and telling nothing.",
      zuzahlung:"The patient's co-payment. Nothing to do with the dispensing hierarchy."},
  ok2:"The factor field",
  e2:"The special code 02567024 sits in the first tax line, with 0.00 beside it. The factor field then carries no pack count but a three-digit key: first digit for the first prescription line, second for the second, third for the third. Three digits, because a prescription may carry up to three medicines or dressings. Here stand three ones. That says: everything ran per the framework contract. Tonight's question is whether that is true.",
  q3:"Is the 1 in the first position correct?",
  w3:{"2":"The 2 stands for unavailability of the rabatt product. It was available and I dispensed it.",
      "8":"The 8 claims pharmaceutical concerns. I had none against a rebate product I dispensed myself."},
  ok3:"The 1 stays",
  e3:"§ 11 of the framework contract: a product covered by a rebate contract takes priority. Where several exist, I choose freely. The 1 means two things: dispensing per the framework contract, or an empty prescription line. A line that ran correctly needs no justification, and that is exactly why the 1 is the software's default. It is convenient, and wrong in two of this prescription's three lines.",
  q4:"Which digit belongs in the second position?",
  w4:{"1":"With that I claim I dispensed the rebate product. Something else was in the bag. The line contradicts itself.",
      "5":"The 5 is the urgent case, immediate supply with no time to procure. There was time here; I enquired twice.",
      "4":"The 4 says neither the rebate product nor one of the four cheapest was available. But I dispensed exactly one of those four."},
  fq4:"What proves the non-availability?",
  a4:["Two availability enquiries on file","The shelf was empty that morning","The software flagged it in red","I remember the call to the wholesaler"],
  /* TECHNIK: EN fehlt in der Stufendatei */
  fb4:["","My own stock says nothing about whether the wholesaler can supply.","The display is a hint, not proof. It is not archived.","In the appeal procedure, what counts is what is in the folder, not what I remember."],
  ok4:"The 2, documented",
  e4:"Unavailable means, under § 2 of the framework contract: not obtainable within a reasonable time, proven by two availability enquiries in direct temporal connection with the presentation of the prescription. The records belong in the file. When the rebate product drops out, § 12 has me dispense one of the four cheapest products meeting the aut-idem criteria and costing no more than the one prescribed. Here everything ran correctly, enquired twice and filed cleanly. Only the digit is missing. The work is done, the sentence about it is not.",
  q5:"Which digit belongs in the third position?",
  w5:{"1":"The 1 says I dispensed per the hierarchy. I dispensed the dearer original while the rebate product was available. No line of this prescription sits further from the truth than this one.",
      "7":"The 7 is the requested product. Then Mr Köhler would have paid for the pack in full and received a copy of the prescription to claim from his insurer. He requested nothing. The decision came from me.",
      "2":"The 2 claims unavailability. Formatris was listed as available and still is. An untrue justification is worse than a missing one."},
  fq5:"What do I add by hand?",
  a5:["Device change in a 77-year-old patient","Pharmaceutical concerns were raised here","Patient specifically requests this product","The rabatt product was not available"],
  /* TECHNIK: EN fehlt in der Stufendatei */
  fb5:["","That is the heading, not the justification. It tells the auditor nothing about this patient.","That would be the 7 and shifts the cost to the patient.","That would be the 2 and is simply untrue."],
  ok5:"The 8, justified",
  e5:"The DPhG guideline on good substitution practice names dosage forms where the device's properties co-determine bioavailability. Inhaled medicines belong to them: switching between two powder inhalers is not a simple product swap but a device change, and in a practised elderly patient it is practically not reasonable: whoever operates the device wrongly receives no active substance, and the next attack goes untreated. My decision this morning was right. Two things belong with it and neither replaces the other: the 8 in the factor field and a handwritten note with a concrete reason, date and initials. Both are missing.",
  q6:"How do I correct the pharmacy print?",
  a6:["Apply an approved correction label here","Cover it with correction fluid and print","Cross out the wrong digit and fix it","Leave it, this cannot be clawed back"],
  fb6:["","Correction fluid makes the prescription unbillable. That applies to every field of the pharmacy print, including a wrongly printed dispensing date.",
       "Crossing out and amending by hand is not provided for in the pharmacy print. For the dispensing date it is the fallback; for the factor field it is not.",
       "It is true that a missing special code or justification has not been clawed back to zero since § 129 (4d). The conclusion drawn from it is false. The pharmacy loses its remuneration claim under the pricing ordinance and receives only the purchase price. And what stands here is not a missing digit but a wrong one: the 1 asserts something that did not happen."],
  ok6:"Correction label",
  fo6:{B:"My first choice was correction fluid. That would have cost the whole line, not nine euros.",
       C:"My first choice was crossing out. That would have cost the whole line, not nine euros.",
       D:"My first choice was to leave it. Then 111 goes out tomorrow."},
  e6:"Correction is made exclusively with labels matching the pattern agreed in Technical Annex 2, bonding inseparably with the prescription through their adhesive and matching Muster 16 in dimensions. The label must cover the pharmacy number, the co-payment, the gross total and the tax lines with product number, factor and price. It is initialled in the bottom right corner, across label and prescription sheet at once. The fields BVG, aids, vaccine, practice supply and justification requirement may not be covered. The handwritten note for the 8 is added tonight, and because the change and the dispensing date fall on different days, today's date belongs with it.",
  t7:"Line 3 · Foradil 12 µg Aerolizer",
  ok7:"No zero clawback",
  e7:"No zero clawback. Departing from the dispensing hierarchy without documentation may no longer be cut to zero under § 129 (4d). But the pharmacy loses its claim to remuneration under the pricing ordinance and receives only the purchase price. The goods are paid for, the work is not. Nine euros seventy-three on one line catches nobody's eye, and that is precisely its property: this error never announces itself. It appears at year's end as a figure nobody can place. Tonight it is nine euros. The stack on my desk holds forty prescriptions.",
  L:{vk:"Retail price incl. VAT", netto:"Net", ek:"Purchase price", sp:"Margin",
     mit8:"With 8 and justification → paid", mit111:"With 111 as printed → paid", diff:"Difference",
     mein:"My prescription ({c}) → paid", meinZ:"My prescription · line damaged → paid", verl:"My loss on this line"},
  zerst:"Correction fluid or crossing out: the line is unbillable. The loss is €48.74, not €9.73.",
  t8:"Three lines, one number",
  z8:["Line 1 · Ramipril","Line 2 · Metoprolol","Line 3 · Formoterol"], kurz8:["Ramipril","Metoprolol","Formoterol"],
  korr8:{A:"Correction label, initialled",B:"Correction fluid",C:"Crossed out",D:"Left as it was"},
  raus8:"Going out tomorrow morning: {c}",
  b8ok:"Three lines, three different reasons, one number. What was in the bag this morning was right. What stands on the paper tonight now matches it. Both together are the profession: medicines safety decides at the counter, and the billing tells the same story about it.",
  b8zer:"I identified the number and damaged the sheet. A factor field covered with correction fluid or overwritten by hand makes the prescription unbillable, and then it is no longer about nine euros but about the whole line.",
  b8f:"The number going out tomorrow morning tells a different story than the counter did this morning. None of it is invented; all three reasons existed, two of them even documented in the file. They are simply not on the paper, and what is not on the paper never existed in the appeal procedure.",
  h8ok:"128 on the paper", h8no:"Not 128 on the paper",
  schluss:"The hierarchy sits in four sections: § 11 the rebate product, § 12 one of the four cheapest, § 13 the low-priced import, § 14 the marking when departing from it. Every departure costs one digit and one sentence. The software does not set the digit by itself: it sets a 1, and the 1 asserts there was no departure. That is why the evening stack is no formality. It is the last place where the billing can still tell what really happened at the counter."
},
ar:{
  titel:"111 أم 128؟",
  k1:"المكتب · 18:40", k2:"طباعة الصيدلية", k3:"السطر 1 · راميبريل", k4:"السطر 2 · ميتوبرولول", k5:"السطر 3 · فورموتيرول",
  k6:"التصحيح", k7:"الحساب", k8:"الحصيلة",
  wer:"المكتب", cta:"أراجع الكومة ←",
  akte:"ملف المريض", ordner:"مجلد عدم التوفّر (Nichtverfügbarkeit)",
  s1:"السادسة وأربعون دقيقة. الباب مغلق والصندوق مُحصى. على المكتب كومة اليوم، جاهزة لمركز الحساب. تخرج صباح الغد. وما يمرّ من يدي هذا المساء لا يفحصه أحد بعدي.",
  s2:"هذه الوصفة صرفتُها بنفسي هذا الصباح. ثلاثة أسطر، ثلاثة قرارات. أحد الحقول في طباعة الصيدلية يحملها كلها. اضغطه.",
  w2:{taxe:"الأسعار المفردة. ما صرفتُه، لا لماذا.",
      pzn2:"رمز المستحضر المصروف. يقول ما كان في الكيس.",
      brutto:"المجموع. صحيح حسابياً ولا يروي شيئاً.",
      zuzahlung:"الدفع الذاتي (Zuzahlung) للمريض. لا علاقة له بترتيب الصرف (Abgaberangfolge)."},
  ok2:"حقل العامل (Faktorfeld)",
  e2:"الرمز الخاص (Sonder-PZN) 02567024 في سطر الحساب الأول، وبجانبه 0,00. وعندها لا يحمل حقل العامل (Faktorfeld) عدد علب بل رقم مفتاح من ثلاث خانات: الأولى للسطر الأول من الوصف، والثانية للثاني، والثالثة للثالث. ثلاث خانات لأن الوصفة تحمل حتى ثلاثة أدوية أو مستلزمات ضماد. وهنا ثلاثة آحاد. وهذا يقول إن كل شيء جرى بحسب العقد الإطاري (Rahmenvertrag). وسؤال هذا المساء: هل هذا صحيح؟",
  q3:"هل الرقم 1 في الخانة الأولى صحيح؟",
  w3:{"2":"الرقم 2 يعني عدم توفّر (Nichtverfügbarkeit) دواء عقد الرابات (Rabattarzneimittel). وقد كان متوفراً وصرفتُه.",
      "8":"الرقم 8 يدّعي تحفّظات صيدلانية. ولم تكن لي تحفّظات على دواء صرفتُه بنفسي."},
  ok3:"الرقم 1 يبقى",
  e3:"§11 من العقد الإطاري (Rahmenvertrag): الأولوية لمستحضر جاهز (Fertigarzneimittel) يغطّيه عقد رابات (Rabattvertrag). وإن تعدّدت اخترتُ بحرية. والرقم 1 يعني أمرين: صرف (Abgabe) بحسب العقد الإطاري، أو سطر وصف فارغ. والسطر الذي جرى صحيحاً لا يحتاج تعليلاً، ولهذا بالضبط جعل البرنامج الرقم 1 افتراضياً. وهو مريح، وخاطئ في سطرين من ثلاثة على هذه الوصفة.",
  q4:"أي رقم يخصّ الخانة الثانية؟",
  w4:{"1":"بهذا أدّعي أنني صرفتُ دواء عقد الرابات (Rabattarzneimittel). وكان في الكيس غيره. والسطر يناقض نفسه.",
      "5":"الرقم 5 هو الحالة العاجلة، أي الصرف (Abgabe) الفوري بلا وقت للتدبير. وهنا كان هناك وقت، واستفسرتُ مرتين.",
      "4":"الرقم 4 يقول إن لا دواء عقد الرابات (Rabattarzneimittel) ولا أحد أرخص أربعة كان متوفراً. وأنا صرفتُ واحداً منها بالضبط."},
  fq4:"ما الذي يُثبت عدم التوفّر (Nichtverfügbarkeit)؟",
  a4:["استفساران عن التوفّر في الأرشيف","المخزون كان فارغاً في ذلك اليوم","البرنامج عرضه بالأحمر حينها","أتذكّر المكالمة مع المستودع"],
  fb4:["","مخزوني لا يقول شيئاً عن قدرة المستودع (Großhandel) على التوريد.","العرض مؤشر لا إثبات. وهو لا يُؤرشَف.","في إجراء الاعتراض يُحسب ما في المجلد لا ما أتذكّره."],
  ok4:"الرقم 2 موثّقاً",
  e4:"عدم التوفّر يعني بحسب §2 من العقد الإطاري (Rahmenvertrag): تعذّر الحصول عليه في وقت معقول، ويُثبَت باستفسارين عن التوفّر في ارتباط زمني مباشر بتقديم الوصفة. والمستندات تُؤرشَف. وعند سقوط دواء عقد الرابات (Rabattarzneimittel) أصرف بحسب §12 أحد أرخص أربعة مستحضرات يطابق معايير Aut-idem ولا يكون أغلى من الموصوف. وهنا جرى كل شيء صحيحاً، استفسرتُ مرتين وأودعتُ المستندين. ولم يبقَ ناقصاً إلا الرقم. العمل تمّ، والجملة التي تصفه لم تتمّ.",
  q5:"أي رقم يخصّ الخانة الثالثة؟",
  w5:{"1":"الرقم 1 يقول إنني صرفتُ بحسب الترتيب. وأنا صرفتُ الأصلي الأغلى ودواء عقد الرابات (Rabattarzneimittel) متوفر. ولا سطر في هذه الوصفة أبعد عن الحقيقة من هذا.",
      "7":"الرقم 7 هو الدواء بناء على رغبة المريض. وعندها كان السيد كولر سيدفع ثمن العلبة كاملاً ويأخذ نسخة من الوصفة ليستردّها من صندوقه. وهو لم يطلب شيئاً. القرار جاء مني.",
      "2":"الرقم 2 يدّعي عدم التوفّر (Nichtverfügbarkeit). وكان Formatris مدرجاً متوفراً ولا يزال. والتعليل غير المطابق أسوأ من غيابه."},
  fq5:"ما الذي أكتبه بخط اليد؟",
  a5:["تغيير الجهاز لمريض في السابعة والسبعين","أبديتُ تحفّظات صيدلانية على هذا البديل","المريض يطلب هذا المستحضر الأصلي تحديداً","دواء عقد الرابات (Rabattarzneimittel) لم يكن متوفراً (Nichtverfügbarkeit) لدينا"],
  fb5:["","هذا عنوان لا تعليل. ولا يقول للمدقّق شيئاً عن هذا المريض.","هذه هي الخانة 7، وتنقل الكلفة إلى المريض.","هذه هي الخانة 2 وهي ببساطة غير صحيحة."],
  ok5:"الرقم 8 معلّلاً",
  e5:"إرشاد «الممارسة الجيدة للاستبدال» الصادر عن الجمعية الصيدلانية الألمانية يسمّي أشكالاً صيدلانية تُسهم خصائص الجهاز فيها في تحديد التوافر الحيوي. وأدوية الاستنشاق منها: فالانتقال من جهاز استنشاق مسحوق (Pulverinhalator) إلى آخر ليس مجرد تبديل منتج، بل تغيير جهاز، وهو عند مريض مسنّ اعتاد جهازه غير مقبول عملياً: من يسيء تشغيل الجهاز لا تصله المادة الفعالة، والنوبة التالية تبقى بلا علاج. وقراري هذا الصباح كان صحيحاً. ويلزمه شيئان لا يغني أحدهما عن الآخر: الرقم 8 في حقل العامل (Faktorfeld)، وملاحظة (Vermerk) مكتوبة بخط اليد بسبب محدد وتاريخ وحرف أول. وكلاهما ناقص.",
  q6:"كيف أصحّح طباعة الصيدلية؟",
  a6:["ألصق ملصق تصحيح معتمداً وأؤشّره","أغطّيه بالتيبيكس وأعيد الطباعة","أشطب الرقم الخاطئ وأكتب الصحيح","أتركها، فالخطأ لا يُصفَّر أصلاً"],
  fb6:["","التيبيكس يجعل الوصفة غير صالحة للحساب. وهذا يسري على كل حقل في طباعة الصيدلية، حتى تاريخ الصرف (Abgabedatum) المطبوع خطأً.",
       "الشطب والتعديل بخط اليد غير منصوص عليه في طباعة الصيدلية. هو الحل الاضطراري لتاريخ الصرف (Abgabedatum)، لا لحقل العامل (Faktorfeld).",
       "صحيح أن نقص الرمز الخاص (Sonder-PZN) أو التعليل لم يعد يُصفَّر منذ §129 Abs. 4d. والخطأ هو ما يُستنتَج من ذلك. فالصيدلية تفقد حقها في الأجر بحسب لائحة التسعير ولا تقبض إلا سعر الشراء. وهنا ليس رقماً ناقصاً بل رقماً خاطئاً: الرقم 1 يدّعي ما لم يحدث."],
  ok6:"ملصق التصحيح",
  fo6:{B:"اختياري الأول كان التيبيكس. وبه كنتُ سأخسر السطر كله، لا تسعة يورو.",
       C:"اختياري الأول كان الشطب. وبه كنتُ سأخسر السطر كله، لا تسعة يورو.",
       D:"اختياري الأول كان الترك. وعندها يخرج 111 صباح الغد."},
  e6:"التصحيح يكون حصراً بملصقات مطابقة للنموذج المتفق عليه في الملحق التقني 2، ترتبط بالوصفة بلا انفصال بفضل خاصيتها اللاصقة، وتطابق أبعاد Muster 16. والملصق يجب أن يغطّي رقم الصيدلية والدفع الذاتي (Zuzahlung) والإجمالي وسطور الحساب برقم الدواء والعامل والسعر. والتأشير في الزاوية اليمنى السفلى فوق الملصق والوصفة معاً. ويُمنع تغطية حقول BVG والمستلزمات واللقاح وحاجة العيادة وواجب التعليل. والملاحظة (Vermerk) المكتوبة بخط اليد للرقم 8 تُضاف هذا المساء، ولأن التعديل وتاريخ الصرف (Abgabedatum) لا يقعان في يوم واحد يُضاف تاريخ اليوم معهما.",
  t7:"السطر 3 · Foradil 12 µg Aerolizer",
  ok7:"لا تصفير",
  e7:"لا تصفير. فالخروج عن ترتيب الصرف (Abgaberangfolge) بلا توثيق لم يعد جائزاً تخفيضه إلى الصفر منذ §129 Abs. 4d. لكن الصيدلية تفقد حقها في الأجر بحسب لائحة التسعير ولا تقبض إلا سعر الشراء. البضاعة مدفوعة والعمل لا. وتسعة يورو وثلاثة وسبعون سنتاً على سطر واحد لا يلحظها أحد، وهذه بالضبط خاصيتها: هذا الخطأ لا يُعلن عن نفسه أبداً. يظهر آخر السنة رقماً لا يعرف أحد من أين جاء. هذا المساء تسعة يورو. والكومة على مكتبي أربعون وصفة.",
  L:{vk:"سعر البيع شاملاً الضريبة", netto:"صافياً", ek:"سعر الشراء", sp:"الهامش",
     mit8:"مع الرقم 8 والتعليل المكتوب ← التعويض", mit111:"بالرقم 111 كما طُبع ← التعويض", diff:"الفارق",
     mein:"وصفتي ({c}) ← التعويض", meinZ:"وصفتي · السطر تالف ← التعويض", verl:"خسارتي على هذا السطر"},
  zerst:"التيبيكس أو الشطب: السطر غير صالح للحساب. الخسارة 48,74 € لا 9,73 €.",
  t8:"ثلاثة أسطر، رقم واحد",
  z8:["السطر 1 · راميبريل","السطر 2 · ميتوبرولول","السطر 3 · فورموتيرول"], kurz8:["Ramipril","Metoprolol","Formoterol"],
  korr8:{A:"ملصق تصحيح مؤشَّر",B:"تيبيكس",C:"شطب",D:"تركتُها كما هي"},
  raus8:"يخرج صباح الغد: {c}",
  b8ok:"ثلاثة أسطر، ثلاثة أسباب مختلفة، رقم واحد. ما كان في الكيس هذا الصباح كان صحيحاً. وما على الورق هذا المساء صار مطابقاً له. والاثنان معاً هما المهنة: سلامة الدواء تُقرَّر عند الكاونتر، والحساب يروي عنها القصة نفسها.",
  b8zer:"عرفتُ الرقم وأتلفتُ الورقة. وحقل العامل (Faktorfeld) المغطّى بالتيبيكس أو المكتوب فوقه بخط اليد يجعل الوصفة غير صالحة للحساب، وعندها لا تعود المسألة تسعة يورو بل السطر كله.",
  b8f:"الرقم الذي يخرج صباح الغد يروي قصة غير التي جرت عند الكاونتر هذا الصباح. ولا شيء فيها مُختلَق، فالأسباب الثلاثة كانت قائمة، واثنان منها موثّقان في المجلد. لكنها ليست على الورق، وما ليس على الورق لم يوجد قط في إجراء الاعتراض.",
  h8ok:"128 على الورق", h8no:"ليس 128 على الورق",
  schluss:"الترتيب قائم في أربع مواد: §11 دواء عقد الرابات (Rabattarzneimittel)، و§12 أحد أرخص أربعة، و§13 المستورد الرخيص، و§14 الترميز عند الخروج عنه. وكل خروج يكلّف رقماً وجملة. والبرنامج لا يضع الرقم من تلقائه: يضع 1، والرقم 1 يدّعي أنه لم يكن هناك خروج. ولهذا ليست كومة المساء إجراءً شكلياً. هي آخر موضع يستطيع فيه الحساب أن يروي ما جرى فعلاً عند الكاونتر."
}
};
/* Fakten der Schritte 3 bis 5: deutsch in allen Sprachen (Papier und Software) */
/* R02 C2-007 (22.12.2026): Infokarten uebersetzt; Namen und Zahlen wie im Original */
TX.en.f3=["Line 1 · Ramipril 5 mg · printed: 1","Dispensed: RamiLich 5 mg · discount flag (Rabattkennzeichen)"];
TX.en.f4=["Line 2 · Metoprolol succinate 47,5 mg · printed: 1","Dispensed: Metoprolol AbZ succ 47,5 mg · no discount flag","Folder: two enquiries about MetoHEXAL succ · 04.12.26 · 09:12 and 09:41"];
TX.en.f5=["Line 3 · Formoterol 12 µg · printed: 1","Dispensed: Foradil Aerolizer · 58,00 € · no discount flag","List on 04.12.26: Formatris · 42,30 € · discount flag · available","Patient record: Foradil Aerolizer since 11/2022, without interruption"];
TX.ar.f3=["السطر (Zeile) 1 · Ramipril 5 mg · المطبوع: 1","المصروف: RamiLich 5 mg · علامة عقد الخصم (Rabattkennzeichen)"];
TX.ar.f4=["السطر (Zeile) 2 · Metoprololsuccinat 47,5 mg · المطبوع: 1","المصروف: Metoprolol AbZ succ 47,5 mg · بلا علامة عقد الخصم (Rabattkennzeichen)","ملف عدم التوفر (Ordner): استعلامان عن MetoHEXAL succ · 04.12.26 · 09:12 و09:41"];
TX.ar.f5=["السطر (Zeile) 3 · Formoterol 12 µg · المطبوع: 1","المصروف: Foradil Aerolizer · 58,00 € · بلا علامة عقد الخصم (Rabattkennzeichen)","القائمة يوم 04.12.26: Formatris · 42,30 € · علامة عقد الخصم (Rabattkennzeichen) · متوفر (lieferbar)","ملف المريض (Patientenakte): Foradil Aerolizer منذ 11/2022 دون انقطاع"];

function ziffern(liste, w){
  return liste.map(function(z){ return {z:z[0], ok:!!z[1], fb:w[z[0]]||""}; });
}
function antworten(a, fb){
  return a.map(function(t,i){ return {t:t, ok:i===0, fb:fb[i]||""}; });
}
function eur(x){ return x.toFixed(2).replace('.',',')+' €'; }
/* Betrag immer links nach rechts, auch in der arabischen Seite */
function lr(t){ return '<bdi dir="ltr">'+t+'</bdi>'; }

function bau(l){
  var T=TX[l];
  var belege=[{name:T.akte, img:AKTE.img, c:AKTE.c, layer:AKTE.layer},
              {name:T.ordner, img:ORDNER.img, c:ORDNER.c, layer:ORDNER.layer}];
  return [
  {mech:"comic", data:{kicker:T.k1, title:T.titel, cta:T.cta, img:A+"nach_stapel_abend.webp",
    bubbles:[{who:T.wer, txt:T.s1}]}},

  {mech:"rezept", data:{kicker:T.k2, title:T.titel, text:T.s2, p:25,
    doc:{type:"m16r4", set:REZ, checks:["gebuehr_pflicht"], taxe:TAXE, sig:"K. Brandt"},
    answer:"fak1", loesung:T.ok2,
    wrong:{taxe:T.w2.taxe, pzn2:T.w2.pzn2, brutto:T.w2.brutto, zuzahlung:T.w2.zuzahlung},
    okH:T.ok2, expl:T.e2}},

  {mech:"nachpruefung", data:{kicker:T.k3, title:T.q3, p:25, pos:1, gedruckt:"1",
    bilder:[A+"nach_packung_rabatt.webp"], lupe:SOFT, fakten:T.f3, belege:belege,
    ziffern:ziffern([["1",1],["2"],["8"]], T.w3), loesung:"1",
    okH:T.ok3, expl:T.e3}},

  {mech:"nachpruefung", data:{kicker:T.k4, title:T.q4, p:40, pos:2, gedruckt:"1",
    bilder:[A+"nach_zwei_belege.webp"], fakten:T.f4, belege:belege,
    ziffern:ziffern([["1"],["2",1],["4"],["5"]], T.w4), loesung:"2",
    folge:{frage:T.fq4, antworten:antworten(T.a4, T.fb4)},
    okH:T.ok4, expl:T.e4}},

  {mech:"nachpruefung", data:{kicker:T.k5, title:T.q5, p:40, pos:3, gedruckt:"1",
    bilder:[A+"nach_geraete_vergleich.webp"], fakten:T.f5, belege:belege,
    ziffern:ziffern([["1"],["2"],["7"],["8",1]], T.w5), loesung:"8",
    folge:{frage:T.fq5, antworten:antworten(T.a5, T.fb5)},
    imgNach:A+"nach_akte_zeitleiste.webp",
    okH:T.ok5, expl:T.e5}},

  {mech:"korrektur", data:{kicker:T.k6, title:T.q6, p:30,
    bilder:[A+"nach_etikett_bogen.webp"],
    antworten:[{id:"A", t:T.a6[0], ok:true},
               {id:"B", t:T.a6[1], fb:T.fb6[1], bild:A+"nach_tippex_verboten.webp"},
               {id:"C", t:T.a6[2], fb:T.fb6[2]},
               {id:"D", t:T.a6[3], fb:T.fb6[3]}],
    folgeText:T.fo6, imgNach:A+"nach_abzeichnen.webp", loesung:T.a6[0],
    okH:T.ok6, expl:T.e6}},

  {mech:"euro", data:{kicker:T.k7, title:T.t7, p:20,
    bilder:[A+"nach_euro_zwei_stapel.webp", A+"nach_kassenbeleg.webp"],
    ledgerVon:function(run){
      var pa=(run&&run.pa)||{z:{}}, L=T.L;
      var vk=58.00, netto=48.74, ek=39.01;
      var zerst=(pa.korr==="B"||pa.korr==="C");
      var raus = pa.korr==="A" ? [1,2,3].map(function(k){ return pa.z[k]==null?"1":pa.z[k]; }).join("") : "111";
      var meins = zerst ? 0 : (raus.charAt(2)==="8" ? netto : ek);
      var led=[
        {l:L.vk, v:lr(eur(vk))}, {l:L.netto, v:lr(eur(netto))}, {l:L.ek, v:lr(eur(ek))}, {l:L.sp, v:lr(eur(netto-ek))},
        {l:L.mit8, v:lr(eur(netto))}, {l:L.mit111, v:lr(eur(ek))}, {l:L.diff, v:lr('−'+eur(netto-ek))},
        {l:(zerst?L.meinZ:L.mein.replace('{c}', raus)), v:lr(eur(meins)), cls:"verlust"},
        {l:L.verl, v:lr((netto-meins>0?'−':'')+eur(netto-meins)), cls:(netto-meins>0?"verlust":"")}];
      return {ledger:led, vorText: zerst ? T.zerst : ""};
    },
    okH:T.ok7, expl:T.e7}},

  {mech:"bilanz", data:{art:"abgaberang", kicker:T.k8, title:T.t8, p:20,
    img:A+"nach_bilanz_drei_zeilen.webp", imgSchluss:A+"nach_stapel_fertig.webp",
    zeilen:[{label:T.z8[0], kurz:T.kurz8[0], soll:"1"},
            {label:T.z8[1], kurz:T.kurz8[1], soll:"2"},
            {label:T.z8[2], kurz:T.kurz8[2], soll:"8"}],
    korrLabel:T.korr8, rausLabel:T.raus8,
    texte:{ok:T.b8ok, zerstoert:T.b8zer, falsch:T.b8f},
    okH:T.h8ok, badH:T.h8no, schluss:T.schluss, expl:T.schluss}}
  ];
}

var stub=TOPICS.pruef_abgaberang_01||{};
stub.steps=bau("de");
stub.steps_de=stub.steps;
stub.steps_en=bau("en");
stub.steps_ar=bau("ar");
TOPICS.pruef_abgaberang_01=stub;
})();
