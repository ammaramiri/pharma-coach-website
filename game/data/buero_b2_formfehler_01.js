/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["buero_b2_formfehler_01"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* =====================================================================
   Falldaten · buero_formfehler_01
   Ausgelagert aus game/index.html am 12.11.2026 (Technik: Daten-Split).
   Inhalt woertlich uebernommen, nur Bildendungen .jpg/.png -> .webp.
   Geladen erst beim Start des Falls durch levelDaten(); der Stummel in
   index.html traegt nur Titel, Persona, Banner und src.
===================================================================== */
/* =====================================================================
   BÜRO · REZEPTPRÜFUNG · B2 · buero_formfehler_01
   Quelle: LEVEL_buero_formfehler_01_v1.0.md · 12.09.2026
   Acht Schritte. Punkte auf den Hausstandard geeicht: 0 + 25x6 + 50 = 200.
   Spieldatum fest 19.08. Alle Texte stammen aus der Vorlage.
===================================================================== */
/* =====================================================================
   Die drei Rezepte der Stufe (aus index.html hierher verlegt, 01.12.2026)
   Rotes Muster 16 (js/m16.js): set = Werte fuer das Blatt, sig = Unterschrift
   (leer = fehlt), checks = Kreuze. Alles, was nicht Teil der Falle ist, ist
   vollstaendig ausgefuellt, damit kein leeres Feld als Fehler gelesen wird.
===================================================================== */
var REZ_A = { set:{ kasse:"NORDWALDT KASSE", kassen_nr:"103411401", vnr:"A000000101", status:"5",
    bsnr:"123456700", lanr:"123456789", datum:"12.08.26",
    vname:"Mustermann", vvorname:"Johanna", vstrasse:"Musterweg 6", vort:"53111 Bonn", geb:"20.10.45",
    rx1:"1 × Madopar LT 100 St. N3", rx2:">>Dj<<",
    st1:"BSNR 123456700", st2:"Dr. Gregory House", st3:"Facharzt für Neurologie", st4:"Versorgungsstr. 25", st5:"53111 Bonn",
    barcode:"123456700" },
  checks:["gebuehr_pflicht"], sig:"" };

var REZ_B = { set:{ kasse:"BRUNCKER CLASSIC", kassen_nr:"103480007", vnr:"H000000102", status:"5",
    bsnr:"593214500", lanr:"593214511", datum:"",
    vname:"Kleinschmidt", vvorname:"Heinz", vstrasse:"Am Mühlenbach 14", vort:"53111 Bonn", geb:"29.12.38",
    rx1:"1 × Ramipril 5 mg 100 St. N3", rx2:"",
    st1:"BSNR 593214500", st2:"Dr. med. Anke Reuter", st3:"Hausärztin", st4:"Lindenplatz 3", st5:"53111 Bonn",
    barcode:"593214500" },
  checks:["gebuehr_pflicht"], sig:"i. V. Reuter" };

var REZ_C = { set:{ kasse:"SPEKTRION", kassen_nr:"104212505", vnr:"K000000103", status:"1",
    bsnr:"593214500", lanr:"593214511", datum:"17.08.26",
    vname:"Kellermann", vvorname:"Peter", vstrasse:"Kirchstraße 8", vort:"53111 Bonn", geb:"24.12.91",
    rx1:"1 × Ibuprofen 600 mg 50 St. N2", rx2:">>1-1-1<<",
    st1:"BSNR 593214500", st2:"Dr. med. Anke Reuter", st3:"Hausärztin", st4:"Lindenplatz 3", st5:"53111 Bonn",
    barcode:"593214500" },
  checks:["gebuehr_pflicht"], sig:"i. V. Reuter" };

var KARTEI_C = {
  de:[{k:"marcumar",l:"Dauermedikation",v:"Marcumar 3 mg 100 St. · letzte Abgabe 09.08.26"},
      {k:"panto",   l:"Dauermedikation",v:"Pantoprazol 20 mg · letzte Abgabe 09.08.26"},
      {k:"inr",     l:"Laborwert",      v:"INR letzter Wert 2,8 (11.08.26)"},
      {k:"abgabe",  l:"Letzte Abgabe",  v:"09.08.26"}],
  en:[{k:"marcumar",l:"Long-term medication",v:"Marcumar 3 mg 100 St. · last dispensed 09.08.26"},
      {k:"panto",   l:"Long-term medication",v:"Pantoprazole 20 mg · last dispensed 09.08.26"},
      {k:"inr",     l:"Lab value",           v:"INR last value 2.8 (11.08.26)"},
      {k:"abgabe",  l:"Last dispensed",      v:"09.08.26"}],
  ar:[{k:"marcumar",l:"دواء دائم", v:"<bdi dir=\"ltr\">Marcumar 3 mg 100 St.</bdi> · آخر صرف (Abgabe) <bdi dir=\"ltr\">09.08.26</bdi>"},
      {k:"panto",   l:"دواء دائم", v:"<bdi dir=\"ltr\">Pantoprazol 20 mg</bdi> · آخر صرف (Abgabe) <bdi dir=\"ltr\">09.08.26</bdi>"},
      {k:"inr",     l:"قيمة مخبرية",v:"INR آخر قيمة <bdi dir=\"ltr\">2,8 (11.08.26)</bdi>"},
      {k:"abgabe",  l:"آخر صرف (Abgabe)",   v:"<bdi dir=\"ltr\">09.08.26</bdi>"}]
};

TOPICS.buero_formfehler_01 = {
  de:"Drei Rezepte, drei Fallen", en:"Three Prescriptions, Three Traps",
  ar:"ثلاث وصفات، ثلاثة فخاخ",
  tag:"Rezeptprüfung",
  banner:"assets/Retax/retax_scene_lupe.webp",
  sub:{de:"Büro · Rezeptprüfung", en:"Office · Prescription review", ar:"المكتب · تدقيق الوصفات"},
  badges:[],
  reqRank:0,
  steps:[
  {mech:"comic",data:{kicker:"Szene 1 · Der Prüfkorb",
    title:"Drei Rezepte aus der Frühschicht",
    img:"assets/Rezeptpruefung/pruef_korb_drei_rezepte.webp", cta:"Prüfen →",
    bubbles:[{who:"Büro",txt:"Der Prüfkorb auf meinem Schreibtisch. Drei Rezepte aus der Frühschicht. Bevor sie ins Rechenzentrum gehen, gehen sie durch meine Hand. Was hier durchgeht, ist <b>meine Verantwortung</b>."}]}},

  {mech:"rezept",data:{kicker:"Rezept A · Nordwaldt Kasse", penalty:true, p:25,
    title:"Was stimmt an diesem Rezept nicht? Ich tippe direkt auf das Feld.",
    scene:"assets/Rezeptpruefung/pruef_stift_gebrochen_v002.webp",
    doc:{type:"m16", r:REZ_A, open:["unterschrift","datum","dosis","status","ktk"]},
    answer:"unterschrift", okH:"Die fehlende Unterschrift",
    wrong:{datum:"Das Datum liegt sieben Tage zurück. Die 28-Tage-Frist läuft.",
           dosis:"Korrekt. Das Kürzel bedeutet, dass eine schriftliche Dosierungsanweisung vorliegt.",
           status:"Status 5 bedeutet Rentnerin. Passt zum Geburtsdatum.",
           ktk:"Neunstellig und vorhanden. In Ordnung."},
    expl:"Die eigenhändige Unterschrift ist Pflicht nach § 2 Abs. 1 Nr. 10 AMVV. Eine fehlende Unterschrift lässt den Erstattungsanspruch gegenüber der Kasse verfallen. Das ist keine Ermessensfrage und keine Teilkürzung. Das Retaxverbot des § 129 Abs. 4d SGB V, das die meisten anderen Formfehler entschärft hat, greift hier nicht."}},

  {mech:"mcq",data:{kicker:"Szene 2 · Kundin wartet · HV 2 · 4 Min",
    scene:"assets/Rezeptpruefung/pruef_telefonhoerer.webp", title:"Was tue ich?",
    options:[
      {t:"Ich gebe ab und lasse die Unterschrift später nachreichen.",p:0,tr:-6,h:"Verbreitet und trotzdem ungedeckt",
       x:"In der Praxis verbreitet und trotzdem ungedeckt. Der Vergütungsanspruch entsteht erst, wenn ich eine ordnungsgemäße Verordnung beliefere."},
      {t:"Ich zeichne selbst ab, die Praxis kenne ich ja.",p:0,tr:-10,h:"Das wäre Urkundenfälschung",
       x:"Ergänzen darf ich Ausstellungsdatum, Dosierung, LANR, Geburtsdatum und IK. Die Unterschrift nie. Das wäre Urkundenfälschung."},
      {t:"Ich rufe die Praxis an, gebe das Rezept zur Unterschrift zurück und erkläre der Kundin, warum.",ok:true,p:25,tr:9,h:"Der tragfähige Weg",
       x:"Die Praxis korrigiert ihren eigenen Fehler, der Anspruch bleibt bestehen, und die Kundin weiß, woran sie ist."},
      {t:"Ich gebe gegen Privatrechnung ab.",p:0,tr:-8,h:"Die Kundin zahlt für einen fremden Fehler",
       x:"Die Kundin verliert ihren Leistungsanspruch wegen eines Fehlers, den die Praxis gemacht hat."}]}},

  {mech:"rezept",data:{kicker:"Rezept B · Bruncker Classic", penalty:true,
    title:"Zwei Angaben fehlen",
    scene:"assets/Rezeptpruefung/pruef_lupe_rezept.webp",
    doc:{type:"m16", r:REZ_B, open:["datum","dosis","vers","status","verordnung"]},
    phases:[
      {q:"Eine fehlende Angabe stoppt hier jede weitere Prüfung. Ich tippe sie an.",
       answer:"datum", p:25, okH:"Ohne Datum keine Prüfung",
       img:"assets/Rezeptpruefung/pruef_feld_leer_lupe.webp",
       wrong:{dosis:"Richtig gesehen, und gleich ist sie dran. Aber diese Angabe hindert mich nicht daran, weiterzuprüfen."},
       expl:"Ohne Ausstellungsdatum kann ich die Gültigkeit überhaupt nicht beurteilen. Ich weiß nicht, ob die 28-Tage-Frist läuft, abgelaufen ist oder im Drei-Tage-Puffer liegt. Das Datum ist die Voraussetzung jeder weiteren Prüfung."},
      {q:"Eine zweite Angabe fehlt ebenfalls. Ich tippe sie an.",
       answer:"dosis", p:25, okH:"Die fehlende Dosierung",
       img:"assets/Retax/retax_scene_textmarker.webp",
       expl:"Die fehlende Dosierung ist seit § 129 Abs. 4d SGB V retaxgeschützt. Ergänzen darf ich die Dosierung selbst aber nur, wenn ein dringender Fall vorliegt und der Arzt nicht erreichbar ist (§ 2 Abs. 6 AMVV). Ohne Rücksprache und ohne Eile ergänzen darf ich nur den Hinweis auf einen Medikationsplan oder eine schriftliche Dosierungsanweisung, und auch das nur, wenn er mir zweifelsfrei bekannt ist (§ 2 Abs. 6a AMVV). Zwei fehlende Angaben auf einem Rezept, zwei völlig verschiedene Folgen. Genau diesen Unterschied muss ich erkennen."}]}},

  {mech:"truefalse",data:{kicker:"Szene 3 · Schnellprüfung", title:"Richtig oder falsch?",
    scene:"assets/Rezeptpruefung/pruef_sanduhr_rezept.webp",
    trueLabel:"Richtig", falseLabel:"Falsch",
    okH:"Sauber unterschieden", badH:"Der Zusatz war die Falle",
    expl:"Der erste Teil stimmt, der Zusatz „auf jedem Rezepttyp\" nicht. Auf T-Rezepten darf das Ausstellungsdatum weder ergänzt noch korrigiert werden, auch nicht nach Rücksprache. T-Rezepte sind arztgebunden und nur 7 Tage inklusive Verschreibungstag gültig. Für Papierrezepte nach Rahmenvertrag gilt: Jede zulässige Ergänzung zeichne ich mit eigener Unterschrift ab und setze das Datum der Änderung dazu, wenn es vom Abgabetag abweicht. Für Sonderrezepte wie BtM- und T-Rezepte gelten eigene Regeln.",
    items:[{t:"„Ein fehlendes Ausstellungsdatum darf die Apotheke nach Rücksprache mit der Praxis ergänzen, auf jedem Rezepttyp.\"",ok:false,p:25,
      why:"Auf T-Rezepten gilt das nicht, auch nicht nach Rücksprache."}]}},

  {mech:"euro",data:{kicker:"Szene 4 · Was es kostet",
    title:"Rezept A wurde ohne Unterschrift abgerechnet. Was erstattet die Kasse?",
    p:25, okH:"Die zwei Stufen", badH:"Das ist die andere Stufe",
    options:[
      {t:"Erstattung zum Einkaufspreis", p:0},
      {t:"Erstattungsanspruch 0 €", ok:true, p:25},
      {t:"Keine Retaxation, alles bleibt", p:0}],
    scene:"assets/Retax/retax_scene_waage_zeit_geld.webp",
    scene2:"assets/Retax/retax_scene_zwei_packungsgroessen.webp",
    ledger:[
      {l:"Madopar LT 100 St. N3 · Apothekenverkaufspreis", v:"78 €"},
      {l:"Erstattungsanspruch", v:"0 €", cls:"bad"},
      {l:"Tatsächlicher Wareneinsatz (Einkaufspreis)", v:"nicht angegeben", cls:"bad"},
      {l:"Zum Vergleich · Abweichung von der Abgaberangfolge ohne Dokumentation", v:"Erstattung = Einkaufspreis"}],
    expl:"Zwei verschiedene Schweregrade. Die fehlende Unterschrift lässt den gesamten Erstattungsanspruch verfallen. Weicht die Apotheke dagegen ohne Dokumentation von der Abgaberangfolge ab, wird seit § 129 Abs. 4d nicht mehr auf null retaxiert, sondern nur noch der Einkaufspreis erstattet: Die Marge ist weg, die Ware nicht."}},

  {mech:"hunt",data:{kicker:"Rezept C · Spektrion", penalty:true, p:25, title:"Formal ist alles korrekt. Trotzdem gibt es ein Problem. Ich suche es.",
    doc:{type:"m16", r:REZ_C, kartei:KARTEI_C.de,
         open:["marcumar","panto","inr","abgabe","datum","verordnung","dosis","unterschrift"]},
    answer:"marcumar", okH:"Die Wechselwirkung gefunden", badH:"Nicht gefunden",
    timeoutH:"Zeit abgelaufen",
    timeoutX:"Zeit abgelaufen. Mein Blick blieb auf dem Rezept, das Problem stand daneben.",
    missNote:"Formal in Ordnung. Das Problem liegt woanders.",
    expl:"Ibuprofen und Phenprocoumon zusammen erhöhen das Blutungsrisiko doppelt: NSAR hemmen die Thrombozytenaggregation und schädigen die Magenschleimhaut, zusätzlich kann die INR steigen. Das Pantoprazol schützt den Magen, nicht die Gerinnung. Das ist kein Retaxthema, sondern Patientensicherheit. Ich spreche mit der Praxis und schlage je nach Indikation Metamizol oder Paracetamol vor. Zusatz: Phenprocoumon steht auf der Substitutionsausschlussliste und darf auch ohne Aut-idem-Kreuz nicht ausgetauscht werden."}},

  {mech:"triage",data:{kicker:"Szene 5 \u00b7 Drei Fächer", per:5,
    scene:"assets/Rezeptpruefung/pruef_drei_stapel.webp",
    title:"In welches Fach gehört der Fehler?",
    progress:"{a} von {b} einsortiert",
    okH:"Alle fünf richtig einsortiert", badH:"Nicht alle saßen richtig",
    trays:[
      {n:"Vollständiger Verlust", s:"Der Erstattungsanspruch entfällt ganz"},
      {n:"Keine Retaxation", s:"Seit § 129 Abs. 4d folgenlos"},
      {n:"Nur der Einkaufspreis", s:"Die Marge fällt weg, die Ware nicht"}],
    items:[
      {n:"Fehlende Arztunterschrift", s:"Rezept A", tray:0,
       why:"Die eine Ausnahme, bei der es um alles geht."},
      {n:"Fehlendes Ausstellungsdatum", s:"Rezept B", tray:1,
       why:"Seit § 129 Abs. 4d retaxgeschützt und ergänzbar."},
      {n:"Fehlende Dosierungsangabe", s:"Rezept B", tray:1,
       why:"Retaxgeschützt. Selbst ergänzen nur im dringenden Fall ohne erreichbaren Arzt."},
      {n:"Abweichung von der Abgaberangfolge", s:"ohne Dokumentation", tray:2,
       why:"Keine Nullretaxation mehr, aber die Marge ist weg."},
      {n:"Abgabe am 30. Tag", s:"Kassenrezept", tray:1,
       why:"Tag 30 liegt noch im Drei-Tage-Puffer."}],
    expl:"Drei Stufen statt einer. Vieles, was im Kopf noch als Nullretax gilt, ist heute entweder folgenlos oder nur noch eine Margenkürzung. Die eine Ausnahme, bei der es um alles geht, ist die fehlende Unterschrift. Die 28-Tage-Frist ist bis zu drei Tage geschützt: Tag 30 liegt noch im Puffer, Tag 32 nicht mehr. Vom Schutz ausgenommen bleiben BtM-Rezepte, T-Rezepte, Entlassrezepte und oral einzunehmende Retinoide bei Frauen im gebärfähigen Alter."}}
  ]
};

TOPICS.buero_formfehler_01.steps_en = [
  {mech:"comic",data:{kicker:"Scene 1 · The review basket",
    title:"Three prescriptions from the morning shift",
    img:"assets/Rezeptpruefung/pruef_korb_drei_rezepte.webp", cta:"Check →",
    bubbles:[{who:"Office",txt:"The review basket on my desk. Three prescriptions from the morning shift. Before they go to the billing centre, they pass through my hands. Whatever gets through here is <b>my responsibility</b>."}]}},

  {mech:"rezept",data:{kicker:"Prescription A · Nordwaldt Kasse", penalty:true, p:25,
    title:"What is wrong with this prescription? I tap the field directly.",
    scene:"assets/Rezeptpruefung/pruef_stift_gebrochen_v002.webp",
    doc:{type:"m16", r:REZ_A, open:["unterschrift","datum","dosis","status","ktk"]},
    answer:"unterschrift", okH:"The missing signature",
    wrong:{datum:"The date is seven days old. The 28-day window is running.",
           dosis:"Correct. The marking means a written dosage instruction exists.",
           status:"Status 5 means pensioner. Consistent with the date of birth.",
           ktk:"Nine digits and present. Fine."},
    expl:"A handwritten signature is mandatory under § 2 (1) no. 10 AMVV. A missing signature forfeits the reimbursement claim against the insurer. This is not discretionary and not a partial reduction. The clawback ban in § 129 (4d) SGB V, which defused most other formal defects, does not apply here."}},

  {mech:"mcq",data:{kicker:"Scene 2 · Patient waiting · Counter 2 · 4 min",
    scene:"assets/Rezeptpruefung/pruef_telefonhoerer.webp", title:"What do I do?",
    options:[
      {t:"I dispense and have the signature added later.",p:0,tr:-6,h:"Common and still unsupported",
       x:"Common in practice and still unsupported. The payment claim only arises when I dispense a properly issued prescription."},
      {t:"I sign it myself – I know the practice.",p:0,tr:-10,h:"That would be document forgery",
       x:"I may add the issue date, dosage, physician number, date of birth and insurer code. Never the signature. That would be document forgery."},
      {t:"I call the practice, return the prescription for signature and explain the delay to the patient.",ok:true,p:25,tr:9,h:"The workable way",
       x:"The practice corrects its own mistake, the claim stands, and the patient knows where she is."},
      {t:"I dispense against a private invoice.",p:0,tr:-8,h:"She pays for someone else's error",
       x:"The patient loses her benefit entitlement because of an error the practice made."}]}},

  {mech:"rezept",data:{kicker:"Prescription B · Bruncker Classic", penalty:true,
    title:"Two entries are missing",
    scene:"assets/Rezeptpruefung/pruef_lupe_rezept.webp",
    doc:{type:"m16", r:REZ_B, open:["datum","dosis","vers","status","verordnung"]},
    phases:[
      {q:"One missing entry stops every further check here. I tap it.",
       answer:"datum", p:25, okH:"No date, no check",
       img:"assets/Rezeptpruefung/pruef_feld_leer_lupe.webp",
       wrong:{dosis:"Well spotted, and its turn comes next. But that entry does not stop me from checking further."},
       expl:"Without an issue date I cannot assess validity at all. I do not know whether the 28-day window is running, expired, or inside the three-day buffer. The date is the precondition for every further check."},
      {q:"A second entry is missing too. I tap it.",
       answer:"dosis", p:25, okH:"The missing dosage",
       img:"assets/Retax/retax_scene_textmarker.webp",
       expl:"A missing dosage has been clawback-protected since § 129 (4d) SGB V. But I may add the dosage myself only in an urgent case when the prescriber cannot be reached (§ 2 (6) AMVV). Without consultation and without urgency I may add only the reference to a medication plan or written dosage instruction, and only when I know it beyond doubt (§ 2 (6a) AMVV). Two missing entries on one prescription, two entirely different consequences. That difference is exactly what I have to recognise."}]}},

  {mech:"truefalse",data:{kicker:"Scene 3 · Quick check", title:"True or false?",
    scene:"assets/Rezeptpruefung/pruef_sanduhr_rezept.webp",
    trueLabel:"True", falseLabel:"False",
    okH:"Cleanly distinguished", badH:"The qualifier was the trap",
    expl:"The first part is right, the qualifier \"on every type\" is not. On T-prescriptions the issue date may neither be added nor corrected, not even after consultation. T-prescriptions are tied to the prescriber and valid for only 7 days including the day of issue. For paper prescriptions under the framework contract: I sign every permitted addition separately and add the date of the change if it differs from the dispensing day. Special prescriptions such as narcotic and T-prescriptions have their own rules.",
    items:[{t:"\"A missing issue date may be added by the pharmacy after consulting the practice, on every type of prescription.\"",ok:false,p:25,
      why:"On T-prescriptions it does not apply, not even after consultation."}]}},

  {mech:"euro",data:{kicker:"Scene 4 · What it costs",
    title:"Prescription A was billed without a signature. What does the insurer reimburse?",
    p:25, okH:"The two tiers", badH:"That is the other tier",
    options:[
      {t:"Reimbursement at cost price", p:0},
      {t:"Reimbursement claim 0 €", ok:true, p:25},
      {t:"No clawback, everything stands", p:0}],
    scene:"assets/Retax/retax_scene_waage_zeit_geld.webp",
    scene2:"assets/Retax/retax_scene_zwei_packungsgroessen.webp",
    ledger:[
      {l:"Madopar LT 100 St. N3 · pharmacy retail price", v:"78 €"},
      {l:"Reimbursement claim", v:"0 €", cls:"bad"},
      {l:"Actual cost of goods (purchase price)", v:"not stated", cls:"bad"},
      {l:"For comparison · undocumented departure from the dispensing hierarchy", v:"reimbursement = cost price"}],
    expl:"Two different severities. A missing signature forfeits the entire reimbursement claim. Departing from the dispensing hierarchy without documentation, by contrast, no longer permits a zero clawback under § 129 (4d), only reimbursement at cost price: the margin is gone, the goods are not."}},

  {mech:"hunt",data:{kicker:"Prescription C · Spektrion", penalty:true, p:25, title:"Formally everything is correct. There is still a problem. I look for it.",
    doc:{type:"m16", r:REZ_C, kartei:KARTEI_C.en,
         open:["marcumar","panto","inr","abgabe","datum","verordnung","dosis","unterschrift"]},
    answer:"marcumar", okH:"Interaction found", badH:"Not found",
    timeoutH:"Time is up",
    timeoutX:"Time is up. My eyes stayed on the prescription; the problem was sitting next to it.",
    missNote:"Formally fine. The problem is elsewhere.",
    expl:"Ibuprofen and phenprocoumon together raise bleeding risk twice over: NSAIDs inhibit platelet aggregation and damage gastric mucosa, and the INR may rise. The pantoprazole protects the stomach, not the coagulation. This is not a billing issue but patient safety. I consult the practice and propose metamizole or paracetamol depending on the indication. Note: phenprocoumon is on the substitution-exclusion list and must not be substituted even without an aut-idem cross."}},

  {mech:"triage",data:{kicker:"Scene 5 · Three trays", per:5,
    scene:"assets/Rezeptpruefung/pruef_drei_stapel.webp",
    title:"Which tray does the defect belong in?",
    progress:"{a} of {b} sorted",
    okH:"All five sorted correctly", badH:"Not all of them landed right",
    trays:[
      {n:"Full loss", s:"The reimbursement claim is gone entirely"},
      {n:"No clawback", s:"Without consequence since § 129 (4d)"},
      {n:"Cost price only", s:"The margin goes, the goods do not"}],
    items:[
      {n:"Missing physician signature", s:"Prescription A", tray:0,
       why:"The one exception where everything is at stake."},
      {n:"Missing issue date", s:"Prescription B", tray:1,
       why:"Clawback-protected and addable since § 129 (4d)."},
      {n:"Missing dosage statement", s:"Prescription B", tray:1,
       why:"Clawback-protected. I add it myself only in an urgent case when the prescriber cannot be reached."},
      {n:"Departure from the dispensing hierarchy", s:"undocumented", tray:2,
       why:"No zero clawback any more, but the margin is gone."},
      {n:"Dispensing on day 30", s:"statutory prescription", tray:1,
       why:"Day 30 is still inside the three-day buffer."}],
    expl:"Three tiers, not one. Much that is still remembered as a zero clawback is today either without consequence or merely a margin cut. The one exception where everything is at stake is the missing signature. The 28-day window is protected for up to three days: day 30 is inside the buffer, day 32 is not. Excluded from protection: narcotics, T-prescriptions, discharge prescriptions and oral retinoids for women of childbearing potential."}}
];

TOPICS.buero_formfehler_01.steps_ar = [
  {mech:"comic",data:{kicker:"المشهد 1 · سلة الوصفات",
    title:"ثلاث وصفات من الدوام الصباحي",
    img:"assets/Rezeptpruefung/pruef_korb_drei_rezepte.webp", cta:"ابدأ الفحص ←",
    bubbles:[{who:"المكتب",txt:"على مكتبي سلة فيها ثلاث وصفات صُرفت في الدوام الصباحي. قبل أن نرسلها إلى مركز المحاسبة (Rechenzentrum) لا بد أن أفحصها واحدة واحدة. وأي خطأ يفوتني الآن <b>أتحمّل أنا مسؤوليته</b>."}]}},

  {mech:"rezept",data:{kicker:"الوصفة A · Nordwaldt Kasse", penalty:true, p:25,
    title:"في هذه الوصفة خطأ واحد. أضغط على الحقل الذي فيه الخطأ.",
    scene:"assets/Rezeptpruefung/pruef_stift_gebrochen_v002.webp",
    doc:{type:"m16", r:REZ_A, open:["unterschrift","datum","dosis","status","ktk"]},
    answer:"unterschrift", okH:"توقيع الطبيب غير موجود",
    wrong:{datum:"الوصفة مكتوبة قبل سبعة أيام، وصلاحيتها 28 يوماً، فهي ما زالت صالحة.",
           dosis:"هذا سليم. الرمز يعني أن المريضة معها ورقة مكتوبة فيها الجرعة.",
           status:"الرقم 5 يعني أنها متقاعدة، وهذا يناسب تاريخ ميلادها.",
           ktk:"رقم من تسع خانات، وهو موجود. لا مشكلة فيه."},
    expl:"توقيع الطبيب بخط يده شرط إلزامي، بحسب المادة AMVV §2 Abs. 1 Nr. 10. فإذا غاب التوقيع لم تدفع شركة التأمين (Krankenkasse) شيئاً عن الوصفة. وليس في هذا تقدير ولا خصم (Retax) جزئي: الخسارة كاملة. والقانون §129 Abs. 4d SGB V، الذي يحمي الصيدلية اليوم من الخصم في أغلب الأخطاء الشكلية، لا يشمل التوقيع."}},

  {mech:"mcq",data:{kicker:"المشهد 2 · المريضة تنتظر عند الكاونتر 2 منذ 4 دقائق",
    scene:"assets/Rezeptpruefung/pruef_telefonhoerer.webp", title:"ماذا أفعل الآن؟",
    options:[
      {t:"أصرف الدواء، وأطلب من العيادة أن ترسل التوقيع لاحقاً",p:0,tr:-6,h:"يفعله كثيرون، لكنه غير مضمون",
       x:"كثير من الصيدليات تفعل هذا، لكنه لا يحميني. فالصيدلية لا تستحق ثمن الدواء إلا إذا صرفته على وصفة سليمة من البداية."},
      {t:"أوقّع أنا مكان الطبيب، فالعيادة نعرفها",p:0,tr:-10,h:"هذا تزوير",
       x:"يُسمح لي أن أكمل بعض البيانات الناقصة: تاريخ الوصفة، والجرعة، ورقم الطبيب (LANR)، وتاريخ الميلاد، ورقم المؤسسة (IK). أما التوقيع فلا، أبداً. التوقيع مكان الطبيب تزوير لمستند."},
      {t:"أتصل بالعيادة، وأعيد الوصفة لتوقيعها، وأشرح للمريضة ما حدث",ok:true,p:25,tr:9,h:"هذا هو الحل الصحيح",
       x:"العيادة تصلح خطأها بنفسها، وحق الصيدلية في ثمن الدواء يبقى محفوظاً، والمريضة تعرف ما الذي يحدث ولماذا."},
      {t:"أصرف الدواء وتدفع المريضة ثمنه من جيبها",p:0,tr:-8,h:"المريضة تدفع ثمن خطأ غيرها",
       x:"بهذا تخسر المريضة حقها في أن يدفع التأمين عنها، بسبب خطأ ارتكبته العيادة لا هي."}]}},

  {mech:"rezept",data:{kicker:"الوصفة B · Bruncker Classic", penalty:true,
    title:"في هذه الوصفة معلومتان ناقصتان",
    scene:"assets/Rezeptpruefung/pruef_lupe_rezept.webp",
    doc:{type:"m16", r:REZ_B, open:["datum","dosis","vers","status","verordnung"]},
    phases:[
      {q:"إحدى المعلومتين الناقصتين تمنعني من فحص أي شيء آخر. أضغط عليها.",
       answer:"datum", p:25, okH:"دون تاريخ لا أستطيع أن أفحص",
       img:"assets/Rezeptpruefung/pruef_feld_leer_lupe.webp",
       wrong:{dosis:"صحيح، الجرعة ناقصة أيضاً، وسيأتي دورها بعد قليل. لكن نقصها لا يمنعني من متابعة الفحص."},
       expl:"إذا لم يكن على الوصفة تاريخ، فلا أعرف إن كانت صالحة أم لا: هل ما زالت ضمن الـ28 يوماً، أم انتهت، أم أنها في الأيام الثلاثة الإضافية المسموحة؟ لذلك التاريخ هو أول ما أحتاجه قبل أي فحص آخر."},
      {q:"وهناك معلومة ثانية ناقصة. أضغط عليها.",
       answer:"dosis", p:25, okH:"الجرعة غير مكتوبة",
       img:"assets/Retax/retax_scene_textmarker.webp",
       expl:"نقص الجرعة لم يعد سبباً لخصم ثمن الدواء منذ القانون §129 Abs. 4d SGB V. لكن لا يحق لي أن أكتب الجرعة بنفسي إلا في حالة مستعجلة يتعذر فيها الوصول إلى الطبيب (§ 2 Abs. 6 AMVV). أما دون حالة مستعجلة ودون الاتصال بالطبيب (Rücksprache)، فلا أكتب إلا الإشارة إلى خطة الأدوية (Medikationsplan) أو إلى تعليمات الجرعة المكتوبة (Dj)، وبشرط أن أعرفها يقيناً (§ 2 Abs. 6a AMVV). إذن: معلومتان ناقصتان في وصفة واحدة، ونتيجة كل منهما مختلفة تماماً عن الأخرى. وهذا الفرق هو ما يجب أن أميّزه."}]}},

  {mech:"truefalse",data:{kicker:"المشهد 3 · سؤال سريع", title:"هل هذه الجملة صحيحة أم خاطئة؟",
    scene:"assets/Rezeptpruefung/pruef_sanduhr_rezept.webp",
    trueLabel:"صحيحة", falseLabel:"خاطئة",
    okH:"أصبت، الإضافة الأخيرة هي الفخ", badH:"الفخ كان في آخر الجملة",
    expl:"أول الجملة صحيح، لكن عبارة «على كل أنواع الوصفات» خاطئة. ففي وصفة T-Rezept لا يجوز أبداً أن أكمل التاريخ أو أصححه، حتى لو اتصلت بالطبيب. هذه الوصفة لا يكتبها إلا طبيب مسجّل لهذا الغرض، وهي صالحة سبعة أيام فقط، يُحسب منها يوم كتابتها. وفي الوصفات الورقية بحسب العقد الإطاري (Rahmenvertrag): أوقّع بجانب كل إضافة مسموحة توقيعاً منفصلاً، وأكتب تاريخ التعديل إن اختلف عن يوم الصرف. وللوصفات الخاصة مثل وصفة المخدرات (BtM) ووصفة T قواعدها الخاصة.",
    items:[{t:"«إذا لم يكن على الوصفة تاريخ، يجوز للصيدلية أن تكتبه بعد الاتصال بالعيادة، وذلك على كل أنواع الوصفات.»",ok:false,p:25,
      why:"هذا لا يجوز في وصفة T-Rezept، حتى بعد الاتصال بالعيادة."}]}},

  {mech:"euro",data:{kicker:"المشهد 4 · كم تخسر الصيدلية؟",
    title:"أُرسلت الوصفة A للمحاسبة دون توقيع الطبيب. كم ستدفع شركة التأمين (Krankenkasse)؟",
    p:25, okH:"فرّقت بين الحالتين", badH:"هذا ما يحدث في الحالة الأخرى",
    options:[
      {t:"تدفع سعر شراء الدواء فقط", p:0},
      {t:"لا تدفع شيئاً: 0 يورو", ok:true, p:25},
      {t:"تدفع المبلغ كاملاً، ولا خصم (Retax)", p:0}],
    scene:"assets/Retax/retax_scene_waage_zeit_geld.webp",
    scene2:"assets/Retax/retax_scene_zwei_packungsgroessen.webp",
    ledger:[
      {l:"Madopar LT 100 St. N3 · سعر البيع في الصيدلية", v:"78 €"},
      {l:"ما تدفعه شركة التأمين", v:"0 €", cls:"bad"},
      {l:"تكلفة الشراء الفعلية (Einkaufspreis)", v:"غير مذكورة", cls:"bad"},
      {l:"للمقارنة · صرف دواء غير الذي يحدده ترتيب الصرف (Abgaberangfolge)، دون توثيق السبب", v:"تدفع سعر الشراء"}],
    expl:"هناك حالتان مختلفتان في شدتهما. غياب التوقيع يعني أن شركة التأمين لا تدفع أي شيء. أما إذا صرفت الصيدلية دواءً غير الذي يفرضه ترتيب الصرف (Abgaberangfolge) ولم توثق السبب، فمنذ القانون §129 Abs. 4d لم يعد المبلغ يُخصم كله، بل تدفع شركة التأمين سعر شراء الدواء. أي أن الصيدلية تخسر ربحها فقط، لا ثمن الدواء."}},

  {mech:"hunt",data:{kicker:"الوصفة C · Spektrion", penalty:true, p:25, title:"هذه الوصفة سليمة من حيث الشكل، لكن فيها مشكلة. أبحث عنها.",
    doc:{type:"m16", r:REZ_C, kartei:KARTEI_C.ar,
         open:["marcumar","panto","inr","abgabe","datum","verordnung","dosis","unterschrift"]},
    answer:"marcumar", okH:"وجدتُ التداخل الدوائي", badH:"لم أجد المشكلة",
    timeoutH:"انتهى الوقت",
    timeoutX:"انتهى الوقت. بقيت أنظر إلى الوصفة، والمشكلة كانت في ملف المريض بجانبها.",
    missNote:"هذا سليم. المشكلة في مكان آخر.",
    expl:"الـIbuprofen مع الـPhenprocoumon (Marcumar) يزيدان خطر النزيف من جهتين: مضادات الالتهاب (NSAR) تضعف عمل الصفائح الدموية وتؤذي جدار المعدة، وقد ترفع قيمة INR أيضاً. والـPantoprazol يحمي المعدة فقط، ولا يمنع النزيف. المسألة هنا ليست مالاً، بل سلامة المريض. الصحيح أن أتصل بالعيادة وأقترح بديلاً حسب سبب الوصف، مثل Metamizol أو Paracetamol. ومعلومة إضافية: الـPhenprocoumon على قائمة الأدوية الممنوع استبدالها (Substitutionsausschlussliste)، فلا أستبدله بدواء آخر حتى لو لم يضع الطبيب إشارة Aut-idem."}},

  {mech:"triage",data:{kicker:"المشهد 5 · ثلاثة أدراج", per:5,
    scene:"assets/Rezeptpruefung/pruef_drei_stapel.webp",
    title:"أضع كل خطأ في الدرج المناسب لنتيجته.",
    progress:"{a} من {b}",
    okH:"الأخطاء الخمسة كلها في مكانها", badH:"بعض الأخطاء في الدرج الخطأ",
    trays:[
      {n:"خسارة كاملة", s:"شركة التأمين لا تدفع شيئاً"},
      {n:"لا خصم (Retax)", s:"لا عقوبة منذ القانون §129 Abs. 4d"},
      {n:"سعر الشراء فقط", s:"تضيع الأرباح، ويبقى ثمن الدواء"}],
    items:[
      {n:"توقيع الطبيب غير موجود", s:"الوصفة A", tray:0,
       why:"هذه هي الحالة الوحيدة التي تخسر فيها الصيدلية كل شيء."},
      {n:"تاريخ الوصفة غير موجود", s:"الوصفة B", tray:1,
       why:"يجوز إكماله، ولا يُخصم بسببه شيء منذ القانون §129 Abs. 4d."},
      {n:"الجرعة غير مكتوبة", s:"الوصفة B", tray:1,
       why:"لا يُخصم بسببها شيء، لكنني لا أكتبها بنفسي إلا في حالة مستعجلة يتعذر فيها الوصول إلى الطبيب."},
      {n:"صرف دواء خارج ترتيب الصرف (Abgaberangfolge)", s:"دون توثيق السبب", tray:2,
       why:"لا يُخصم المبلغ كله، لكن الأرباح تضيع."},
      {n:"صرف الوصفة (Abgabe) في اليوم الثلاثين", s:"وصفة تأمين حكومي (Kassenrezept)", tray:1,
       why:"اليوم الثلاثون ما زال ضمن الأيام الثلاثة الإضافية المسموحة."}],
    expl:"النتائج ثلاث درجات، لا درجة واحدة. كثير من الأخطاء التي ما زلنا نظنها خسارة كاملة، لم تعد اليوم تكلف شيئاً، أو صارت تكلف الأرباح فقط. والحالة الوحيدة التي تُخسر فيها كل شيء هي غياب توقيع الطبيب. أما مدة الـ28 يوماً، فبعدها ثلاثة أيام إضافية لا يُخصم فيها شيء: اليوم الثلاثون مسموح، واليوم الثاني والثلاثون لا. وهذه الحماية لا تشمل: وصفات المخدرات (BtM)، ووصفات T-Rezept، ووصفات الخروج من المستشفى (Entlassrezept)، والريتينويدات التي تؤخذ بالفم عند النساء في سن الإنجاب."}}
];
