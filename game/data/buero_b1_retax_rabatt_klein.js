/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["buero_b1_retax_rabatt_klein"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* =====================================================================
   Falldaten · retax_rabatt_klein
   Ausgelagert aus game/index.html am 12.11.2026 (Technik: Daten-Split).
   Inhalt woertlich uebernommen, nur Bildendungen .jpg/.png -> .webp.
   Geladen erst beim Start des Falls durch levelDaten(); der Stummel in
   index.html traegt nur Titel, Persona, Banner und src.
===================================================================== */
/* =====================================================================
   BÜRO · RETAX · B1 · retax_rabatt_klein
   Quelle: FALL_Retax_Level_01_retax_rabatt_klein_v3.md (02_Fallsammlungen)
   Zeichen, PIC und IK sind konstruiert. Beträge, Codes und Zeitabstände echt.
   Punkte: 0 + 25×6 + 50 = 200
===================================================================== */
TOPICS.retax_rabatt_klein = {
  de:"Vier Positionen, ein Betrag", en:"Four Positions, One Amount", ar:"أربعة بنود ومبلغ واحد",
  tag:"Retax",
  banner:"assets/Retax/retax_card_b1.webp",
  sub:{de:"Büro · Retax", en:"Office · Claw-back", ar:"المكتب · ريتاكس (Retax)"},
  badges:[],
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Montagmorgen im Büro",
  title:"Ein Bescheid der Bruncker Classic liegt auf dem Schreibtisch", cta:"Bescheid prüfen →",
  visual:{seq:RETAX_SEQ1},
  bubbles:[
   {who:"Büro",txt:"Montagmorgen im Büro. Die Post liegt geöffnet auf dem Schreibtisch. Ein Bescheid der Bruncker Classic, Zeichen 700-318052."},
   {who:"Büro",txt:"Eine einzige Zahl steht darauf: <b>35,83 EUR netto</b>. Dahinter geheftet zwei Imageausdrucke, die noch niemand gelesen hat."},
   {who:"Büro",txt:"Die betroffenen Abgaben sind vom August. Es ist Mai."}]}},

 {mech:"mcq",data:{kicker:"Entscheidung · Erster Arbeitsschritt", title:"Was ist der erste Arbeitsschritt?",
  visual:retaxBlatt(RETAX_SPLIT),
  reveal:{id:"ia", kicker:"Imageausdruck · aufgedeckt", html:IA.build(objWith(RETAX_IA,{static:true}))},
  options:[
   {t:"Den Gesamtbetrag prüfen und entscheiden",p:0,tr:0,h:"Zu grob",
    x:"Der Gesamtbetrag ist eine Summe aus verschiedenen Gründen. Er sagt nichts darüber, was angreifbar ist."},
   {t:"Je Position einzeln entscheiden",p:25,tr:0,ok:true,h:"Richtig aufgeteilt",
    x:"Jede Position trägt ihre eigene Begründung und ihre eigene Erfolgsaussicht."},
   {t:"Pauschal gegen den ganzen Bescheid",p:0,tr:0,h:"Schwächt die guten Positionen",
    x:"Die Kasse prüft den pauschalen Einspruch als Ganzes und weist ihn als Ganzes zurück."},
   {t:"Akzeptieren, es sind unter fünfzig Euro",p:0,tr:0,h:"Der Betrag ist nicht der Maßstab",
    x:"Kleinstbeträge sind oft der deutlichste Hinweis auf einen systematischen Fehler."}],
  okH:"Position für Position",badH:"Nicht der erste Schritt",
  expl:"Der Bescheid trägt eine einzige Nettosumme. Die eigentliche Information steht im Imageausdruck: je Position eine PIC-Nummer, ein Präparat, ein Beanstandungscode, ein Betrag. Hier sind es vier Positionen mit zwei verschiedenen Begründungen, und jede hat ihre eigene Erfolgsaussicht. Ein pauschaler Einspruch schwächt die begründeten Positionen, weil die Kasse ihn als Ganzes prüft. Wichtig: Die vier Positionen ergeben 35,77 €, der Bescheid nennt 35,83 €. Die Differenz stammt aus abhängigen Korrekturzeilen für Umsatzsteuer und Zuzahlung. Solche Cent-Differenzen sind normal und kein Einspruchsgrund."}},

 {mech:"truefalse",data:{kicker:"Aussage · Beanstandungscodes", title:"Richtig oder falsch?",
  visual:{doc:objWith(RETAX_IA,{pulse:["cod","rbt"],static:true})}, skipDocs:["ia"],
  trueLabel:"richtig", falseLabel:"falsch", maxWrong:0,
  items:[{t:"Code 63 Rabattkorrektur wirft der Apotheke vor, das falsche Präparat abgegeben zu haben.",
    ok:false, p:25, why:"Bei 63 war das Präparat richtig, der Apothekenabschlag fehlte im Datensatz."}],
  okH:"Sauber unterschieden", badH:"Die Codes verwechselt",
  expl:"Bei den beiden 63er-Positionen wurde das richtige Präparat abgegeben. Sichtbar wird es im Feld <b>RBT Apo</b>: Es stand auf 0,00 und wurde auf 1,86 bzw. 2,09 korrigiert. Der Apothekenabschlag war schlicht nicht im Datensatz. Ein Einspruch hat hier keine Aussicht, weil die Berechnung objektiv unvollständig war. Der Code <b>421 Nichtbeachtung Rabattverträge</b> ist demgegenüber der echte Vorwurf: dass das Präparat selbst falsch war. Die beiden Codes wirken verwandt und sind in ihrer Angreifbarkeit gegensätzlich. Entscheidend ist die andere Konsequenz: 63 ist ein Signal für eine Fehlkonfiguration im Warenwirtschaftssystem oder in der Übertragung ans Rechenzentrum, nicht für einen Fehler im HV. Es wiederholt sich still in jedem Monat, in dem die Ursache besteht."}},

 {mech:"sort",data:{kicker:"Sortierung · vier Positionen", title:"Welche Positionen sind angreifbar?",
  visual:{img:"assets/Retax/retax_scene_karte_in_fach.webp", bg:true},
  hint:"Maßstab ist die Begründung, nicht der Betrag.", pts:25,
  flagLabel:"Angreifbar", safeLabel:"Nicht angreifbar",
  cards:[
   {t:"Macrogol AbZ Pulver 50 Beutel<small>PZN 10398914 · Code 63 · −1,86 €</small>",flag:false},
   {t:"Candesartan 1A Pharma 32 mg N3<small>PZN 09273219 · Code 421 · −21,30 €</small>",flag:true},
   {t:"Bisoprolol 5 1A Pharma FTA 100 St. N3<small>PZN 03820525 · Code 421 · −10,52 €</small>",flag:true},
   {t:"Isotonische Kochsalzlösung z. Inhalation<small>PZN 05450802 · Code 63 · −2,09 €</small>",flag:false}],
  okH:"Nach dem Code sortiert", badH:"Nach dem Betrag sortiert",
  expl:"Sortiert wird nach dem Code, nicht nach dem Betrag. Die Positionen 2 und 3 tragen 421: Die Kasse behauptet, ein Rabattarzneimittel sei lieferbar gewesen. Das ist eine Tatsachenbehauptung, und die Kasse muss sie belegen. Die Positionen 1 und 4 tragen 63: Dort war die Berechnung objektiv unvollständig, ein Ansatzpunkt für den Einspruch fehlt. Das ist erst die halbe Entscheidung: Die Sortierung sagt, welche Positionen angefochten werden können. Welche den Einspruch lohnen, ist die nächste Frage."}},

 {mech:"mcq",data:{kicker:"Entscheidung · Wirtschaftlichkeit", title:"Wann lohnt ein Einspruch wirtschaftlich nicht mehr?",
  visual:{img:"assets/Retax/retax_scene_waage_zeit_geld.webp", after:{tilt:true}},
  options:[
   {t:"Nie, jede Position gehört angefochten",p:0,tr:0,h:"Kostet mehr als sie holt",
    x:"Eine Viertelstunde Arbeitszeit für 1,86 € ist ein Verlustgeschäft."},
   {t:"Unter etwa fünf Euro je Position",p:25,tr:0,ok:true,h:"Die Schwelle sitzt richtig",
    x:"Unter dieser Grenze kostet der Einspruch mehr Arbeitszeit, als er zurückholt."},
   {t:"Unter fünfzig Euro je Bescheid",p:0,tr:0,h:"Falsche Bezugsgröße",
    x:"Entschieden wird je Position, nicht je Bescheid."},
   {t:"Nach einem halben Jahr Abstand",p:0,tr:0,h:"Der Abstand ist normal",
    x:"Fünf bis neun Monate sind der Regelfall, kein Ausschlussgrund."}],
  okH:"Wirtschaftlich gedacht", badH:"Rechnung geht nicht auf",
  expl:"Ein Einspruch kostet mindestens eine Viertelstunde: Position heraussuchen, Nachweise ziehen, Begründung formulieren, versenden, Wiedervorlage setzen. Bei einem Positionsmedian von rund zehn Euro ist die Grenze schnell erreicht. Positionen unter fünf Euro kosten mehr Arbeitszeit, als sie zurückholen. Beide Filter zusammen auf diesen Bescheid angewandt: Die Positionen 2 und 3 sind angreifbar und liegen über der Schwelle, sie werden angefochten. Die Positionen 1 und 4 fallen an beiden Filtern durch. Das gilt für die Einzelentscheidung. Es gilt ausdrücklich nicht für die Ursache: Vier Kleinstpositionen von je ein bis zwei Euro sind wirtschaftlich belanglos und zugleich der deutlichste Hinweis auf ein systematisches Problem. Die Antwort mit dem halben Jahr ist falsch: Ein Abstand von einem halben bis einem Dreivierteljahr ist der Normalfall, kein Ausschlussgrund."}},

 {mech:"rezept",data:{kicker:"Einspruch · Position 2", title:"Tippe das Feld an, ohne das die Kasse die Position nicht zuordnen kann",
  hint:"Du schreibst den Einspruch gegen Position 2, Candesartan 1A Pharma 32 mg N3.",
  doc:RETAX_IA, skipDocs:["ia"],
  answer:"pic:2", p:25, p2:10, tries:3,
  hintImg:"assets/Retax/retax_scene_lupe.webp",
  missNote:"Nicht dieses Feld. Die Kasse muss die einzelne Verordnungszeile wiederfinden.",
  okH:"Die Vorgangsnummer",
  badH:"Damit kann die Kasse nicht zuordnen",
  wrong:{pzn:"Die PZN reicht nicht", cod:"Der Code ist der Vorwurf, nicht die Adresse",
   rbt:"Ein Folgefeld, keine Zuordnung", bet:"Der Betrag ordnet nichts zu",
   nam:"Der Name steht in mehreren Bescheiden", pic:"Richtige Spalte, falsche Zeile"},
  expl:"Die Bruncker Classic verlangt im Bescheid wörtlich <b>unter Angabe von Gründen und den jeweiligen PIC-Nummern</b>. Die PIC ist die Vorgangsnummer der einzelnen Verordnungszeile. Ohne sie kann die Kasse nicht zuordnen, worauf sich der Einspruch bezieht, und er wird ungeprüft zurückgelegt. Die PZN allein genügt nicht: Dasselbe Präparat kann in mehreren Bescheiden auftauchen. Nun zur Begründung, die neben die PIC gehört. Der Einspruch gegen 421 stützt sich nicht auf eine Rechtsnorm, sondern auf die Beweislast. Die Kasse behauptet eine Tatsache: dass am Abgabetag ein Rabattarzneimittel lieferbar war. Also ist sie aufzufordern, es zu benennen. Ein Teil dieser Retaxationen endet genau hier, weil die maschinelle Prüfung nur feststellt, ob zum Wirkstoff ein Rabattvertrag besteht, nicht ob das Präparat tatsächlich abgabefähig war. War Nichtverfügbarkeit der Grund, gehört zusätzlich das Nichtverfügbarkeitsprotokoll mit Abfragezeitstempel dazu. Und noch ein Blick auf das Feld <b>RBT Apo</b>: Es steht hier auf 0,00, wie bei den 63er-Positionen. Bei einer 421er-Position ist das kein zweiter Fehler, sondern eine Folge der Korrektur."}},

 {mech:"mcq",data:{kicker:"Entscheidung · Der Zeitabstand", title:"Abgabe im August, Bescheid im Mai. Wichtigste Folge?",
  visual:{img:"assets/Retax/retax_scene_kalender_acht_monate.webp", enter:"flip"},
  options:[
   {t:"Die Frist ist abgelaufen, Einspruch zwecklos",p:0,tr:0,h:"Die Frist läuft ab dem Bescheid",
    x:"Nicht ab der Abgabe. Der Einspruch ist fristgerecht möglich."},
   {t:"Ein Fehler läuft monatelang unbemerkt weiter",p:25,tr:0,ok:true,h:"Die eigentliche Folge",
    x:"Acht Monate lang produziert die Ursache Positionen, bevor sie sichtbar wird."},
   {t:"Die Kasse verliert ihr Recht nach sechs Monaten",p:0,tr:0,h:"So ist es nicht",
    x:"Der Abstand von fünf bis neun Monaten ist der Regelfall."},
   {t:"Keine Folge, entscheidend ist der Betrag",p:0,tr:0,h:"Der Betrag ist das Nebenthema",
    x:"Der Zeitabstand entscheidet über Nachweise und über die Wiederholung."}],
  okH:"Auf die Ursache geschaut", badH:"Die Folge verfehlt",
  expl:"Ein Abstand von fünf bis neun Monaten ist der Normalfall, der Median liegt bei acht, und er ist über AOK, IKK, spectrumK und GFS hinweg stabil. Drei Folgen. Erstens kann die Person, die die Verordnung beliefert hat, das Team längst verlassen haben, und niemand erinnert den Vorgang. Zweitens produziert ein systematischer Fehler wie der, der den Code 63 erzeugt, acht Monate lang Positionen, bevor der erste Bescheid ihn sichtbar macht. Drittens werden Nachweise erst angefordert, wenn ihre Zeit vorbei ist: In einem dokumentierten Fall wurde die Nichtverfügbarkeit am 07.02.2024 um 09:38:07 abgefragt und das Protokoll am 29.01.2025 gedruckt, fast ein Jahr später, für einen späteren Einspruch. Gerettet hat den Vorgang allein die Archivierung im Moment der Abgabe. Die Antworten zur abgelaufenen Frist und zum Rechtsverlust der Kasse sind falsch: Weder ist die Frist abgelaufen noch verliert die Kasse ihr Recht. Die Einspruchsfrist läuft ab dem Bescheid, nicht ab der Abgabe."}},

 {mech:"euro",data:{kicker:"Bilanz · Was bleibt hängen", title:"Einspruch gegen die Positionen 2 und 3. Was bleibt am Ende hängen?",
  visual:{img:"assets/Retax/retax_scene_undichte_kiste.webp",
   after:{count:{from:35.83, to:3.95, ms:1200, dec:",", suffix:" €", top:62, size:7}}},
  options:[{t:"0,00 €",p:0},{t:"3,95 €",p:50,ok:true},{t:"35,83 €",p:0},{t:"21,30 €",p:0}],
  ledger:[
   {l:"Bescheid gesamt",v:"−35,83 €",cls:"minus"},
   {l:"Vier Positionen",v:"−35,77 €",cls:"minus"},
   {l:"Abhängige Korrekturzeilen zu Pos. 2 und 3",v:"−0,06 €",cls:"minus"},
   {l:"Einspruch Positionen 2 und 3",v:"+31,88 €",cls:"plus"},
   {l:"Bleibt hängen",v:"−3,95 €",cls:"big minus"}],
  okH:"Genau gerechnet", badH:"Die Rechnung geht anders",
  expl:"1,86 + 2,09 = 3,95 €. Mehr ist nicht zu holen, weniger auch nicht. Drei Punkte, die über diesen Bescheid hinausgehen. Erstens: Ein Vergleichsfall bei einer BKK endete genau so. Von 36,41 € wurde nur die Rezepturposition über 24,97 € anerkannt, die Rabattposition über 11,44 € blieb. Teilerfolg ist der Normalfall, nicht die Ausnahme. Zweitens: Anerkennung schafft keinen Präzedenzfall. Wörtlich aus einem echten Bescheid: <b>Sollte dies im Rahmen einer Einzelfallentscheidung erfolgt sein, ist damit keine präjudizierende Wirkung für die Zukunft verbunden.</b> Dieselbe Begründung kommt im nächsten Prüflauf wieder. Drittens, und das ist der eigentliche Ertrag dieser Stunde: Die beiden aussichtslosen 63er-Positionen sind wertvoller als der gewonnene Einspruch. Sie zeigen, dass der Apothekenabschlag seit Monaten nicht sauber übertragen wird. Wer nur widerspricht und die Ursache nicht abstellt, arbeitet acht Monate blind weiter."}}
],
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · Monday morning in the office",
  title:"A claw-back notice from Bruncker Classic is on the desk", cta:"Check the notice →",
  visual:{seq:RETAX_SEQ1},
  bubbles:[
   {who:"Office",txt:"Monday morning in the office. The post has been opened. Among it: a notice from Bruncker Classic, reference 700-318052."},
   {who:"Office",txt:"It shows a single figure: <b>35.83 EUR net</b>. Stapled behind it are two image printouts that nobody has read yet."},
   {who:"Office",txt:"The dispensings concerned date from August. It is now May."}]}},

 {mech:"mcq",data:{kicker:"Decision · First step", title:"What is the first step?",
  visual:retaxBlatt(RETAX_SPLIT),
  reveal:{id:"ia", kicker:"Image printout · revealed", html:IA.build(objWith(RETAX_IA,{static:true}))},
  options:[
   {t:"Check the total, then decide",p:0,tr:0,h:"Too broad",
    x:"The total adds up different reasons. It says nothing about what can be contested."},
   {t:"Decide each position separately",p:25,tr:0,ok:true,h:"Correctly broken down",
    x:"Every position carries its own reason and its own prospect of success."},
   {t:"Appeal the whole notice at once",p:0,tr:0,h:"Weakens the strong positions",
    x:"The insurer reviews a blanket appeal as a whole and rejects it as a whole."},
   {t:"Accept it, under fifty euros",p:0,tr:0,h:"The amount is not the yardstick",
    x:"Very small amounts are often the clearest sign of a systematic fault."}],
  okH:"Position by position",badH:"Not the first step",
  expl:"The notice shows a single net total. The real information is in the image printout: for each position a PIC number, a product, an objection code and an amount. Here there are four positions with two different reasons, and each has its own prospect of success. A blanket appeal weakens the well-founded positions, because the insurer reviews it as a whole. Note: the four positions add up to 35.77 €, while the notice states 35.83 €. The difference comes from dependent correction lines for VAT and co-payment. Cent differences like these are normal and are not grounds for an appeal."}},

 {mech:"truefalse",data:{kicker:"Statement · objection codes", title:"True or false?",
  visual:{doc:objWith(RETAX_IA,{pulse:["cod","rbt"],static:true})}, skipDocs:["ia"],
  trueLabel:"true", falseLabel:"false", maxWrong:0,
  items:[{t:"Code 63 Rabattkorrektur alleges that the pharmacy dispensed the wrong product.",
    ok:false, p:25, why:"Under code 63 the product was correct; the pharmacy discount was missing from the record."}],
  okH:"Clearly distinguished", badH:"The codes got mixed up",
  expl:"On both code 63 positions the correct product was dispensed. You can see it in the <b>RBT Apo</b> field: it stood at 0.00 and was corrected to 1.86 and 2.09. The pharmacy discount was simply absent from the record. An appeal has no prospect of success here, because the calculation was objectively incomplete. Code <b>421 Nichtbeachtung Rabattverträge</b>, by contrast, is the real allegation: that the product itself was wrong. The two codes look related, yet they are opposites when it comes to contesting them. What matters most is the other consequence: 63 points to a misconfiguration in the pharmacy software or in the transfer to the billing centre, not to an error at the counter. It recurs silently every month for as long as the cause persists."}},

 {mech:"sort",data:{kicker:"Sorting · four positions", title:"Which positions can be contested?",
  visual:{img:"assets/Retax/retax_scene_karte_in_fach.webp", bg:true},
  hint:"The criterion is the reason, not the amount.", pts:25,
  flagLabel:"Contestable", safeLabel:"Not contestable",
  cards:[
   {t:"Macrogol AbZ Pulver 50 Beutel<small>PZN 10398914 · code 63 · −1.86 €</small>",flag:false},
   {t:"Candesartan 1A Pharma 32 mg N3<small>PZN 09273219 · code 421 · −21.30 €</small>",flag:true},
   {t:"Bisoprolol 5 1A Pharma FTA 100 St. N3<small>PZN 03820525 · code 421 · −10.52 €</small>",flag:true},
   {t:"Isotonische Kochsalzlösung z. Inhalation<small>PZN 05450802 · code 63 · −2.09 €</small>",flag:false}],
  okH:"Sorted by the code", badH:"Sorted by the amount",
  expl:"Sort by the code, not by the amount. Positions 2 and 3 carry code 421: the insurer asserts that a rebate-contract product was available. That is an assertion of fact, and the insurer has to prove it. Positions 1 and 4 carry code 63: the calculation was objectively incomplete, so there is nothing to contest. This is only half the decision: sorting tells you which positions can be contested. Which ones are worth contesting is the next question."}},

 {mech:"mcq",data:{kicker:"Decision · economics", title:"When does an appeal stop being worthwhile?",
  visual:{img:"assets/Retax/retax_scene_waage_zeit_geld.webp", after:{tilt:true}},
  options:[
   {t:"Never, each position is contested",p:0,tr:0,h:"Costs more than it recovers",
    x:"Fifteen minutes of working time for 1.86 € is a losing deal."},
   {t:"Below five euros per position",p:25,tr:0,ok:true,h:"The right threshold",
    x:"Below that line, the appeal costs more working time than it recovers."},
   {t:"Below fifty euros per notice",p:0,tr:0,h:"Wrong unit of reference",
    x:"The decision is taken per position, not per notice."},
   {t:"After a six-month time gap",p:0,tr:0,h:"The gap is normal",
    x:"Five to nine months is the usual gap, not a reason to give up."}],
  okH:"Economically sound", badH:"The numbers do not add up",
  expl:"An appeal costs at least fifteen minutes: locate the position, pull the evidence, write the reasoning, send it, diarise it. With a median of around ten euros per position, that threshold is reached quickly. Positions under five euros cost more working time than they recover. Apply both filters to this notice: positions 2 and 3 are contestable and above the threshold, so they are contested. Positions 1 and 4 fail both filters. That settles the individual decision. It does not settle the cause: four tiny positions of one to two euros each are economically trivial and at the same time the clearest sign of a systematic problem. The half-year answer is wrong: a gap of six to nine months is the normal case, not a reason to give up."}},

 {mech:"rezept",data:{kicker:"Appeal · position 2", title:"Tap the field without which the insurer cannot locate the position",
  hint:"You are writing the appeal against position 2, Candesartan 1A Pharma 32 mg N3.",
  doc:RETAX_IA, skipDocs:["ia"],
  answer:"pic:2", p:25, p2:10, tries:3,
  hintImg:"assets/Retax/retax_scene_lupe.webp",
  missNote:"Not this field. The insurer has to be able to identify the individual prescription line.",
  okH:"The transaction number",
  badH:"The insurer cannot identify it with this",
  wrong:{pzn:"The PZN is not enough", cod:"The code is the allegation, not the reference",
   rbt:"A dependent field, not a reference", bet:"The amount identifies nothing",
   nam:"The name appears in several notices", pic:"Right column, wrong row"},
  expl:"Bruncker Classic's notice explicitly requires <b>unter Angabe von Gründen und den jeweiligen PIC-Nummern</b>. The PIC is the transaction number of the individual prescription line. Without it the insurer cannot tell what the appeal refers to, and the appeal is set aside unexamined. The PZN alone does not suffice: the same product can appear in several notices. Now for the reasoning that belongs beside the PIC. An appeal against 421 rests not on a legal provision but on the burden of proof. The insurer asserts a fact: that a rebate-contract product was available on the day of dispensing. So it must be asked to name that product. Some of these claw-backs end right here, because the automated check only establishes whether a rebate contract exists for the substance, not whether the product could actually be supplied. If unavailability was the reason, enclose the unavailability log with its query timestamp. And a glance at the <b>RBT Apo</b> field: it stands at 0.00 here, as on the 63 positions. On a 421 position that is not a second error but a consequence of the correction."}},

 {mech:"mcq",data:{kicker:"Decision · the time gap", title:"Dispensed in August, notice in May. Main consequence?",
  visual:{img:"assets/Retax/retax_scene_kalender_acht_monate.webp", enter:"flip"},
  options:[
   {t:"The deadline passed, an appeal is pointless",p:0,tr:0,h:"The deadline runs from the notice",
    x:"Not from the dispensing. An appeal is still within the deadline."},
   {t:"A fault runs on unnoticed for months",p:25,tr:0,ok:true,h:"The real consequence",
    x:"For eight months the cause produces positions before it becomes visible."},
   {t:"The insurer loses its right after six months",p:0,tr:0,h:"That is not so",
    x:"A gap of five to nine months is the usual case."},
   {t:"No consequence, the amount is what counts",p:0,tr:0,h:"The amount is the side issue",
    x:"The time gap determines what evidence is still available and how often the fault repeats."}],
  okH:"Focused on the cause", badH:"Missed the consequence",
  expl:"A gap of five to nine months is the normal case, with a median of eight, and it is stable across AOK, IKK, spectrumK and GFS. Three consequences. First, whoever dispensed the prescription may long since have left the team, and nobody remembers the transaction. Second, a systematic fault such as the one producing code 63 generates positions for eight months before the first notice makes it visible. Third, evidence is only requested once it is too late: in a documented case, unavailability was queried on 07.02.2024 at 09:38:07 and the log was printed on 29.01.2025, almost a year later, for a subsequent appeal. Only archiving at the moment of dispensing saved the case. The answers about the lapsed deadline and the insurer losing its right are wrong: the deadline has not lapsed and the insurer loses nothing. The appeal period runs from the notice, not from the dispensing."}},

 {mech:"euro",data:{kicker:"Bottom line · what remains", title:"Appeal against positions 2 and 3. What remains in the end?",
  visual:{img:"assets/Retax/retax_scene_undichte_kiste.webp",
   after:{count:{from:35.83, to:3.95, ms:1200, dec:".", suffix:" €", top:62, size:7}}},
  options:[{t:"0.00 €",p:0},{t:"3.95 €",p:50,ok:true},{t:"35.83 €",p:0},{t:"21.30 €",p:0}],
  ledger:[
   {l:"Notice in total",v:"−35.83 €",cls:"minus"},
   {l:"Four positions",v:"−35.77 €",cls:"minus"},
   {l:"Dependent correction lines for items 2 and 3",v:"−0.06 €",cls:"minus"},
   {l:"Appeal on positions 2 and 3",v:"+31.88 €",cls:"plus"},
   {l:"Remains lost",v:"−3.95 €",cls:"big minus"}],
  okH:"Calculated exactly", badH:"The calculation works out differently",
  expl:"1.86 + 2.09 = 3.95 €. Nothing more can be recovered, and nothing less. Three points beyond this notice. First: a comparable case at a BKK ended exactly this way. Of 36.41 €, only the compounding position of 24.97 € was accepted; the rebate position of 11.44 € was upheld. Partial success is the normal case, not the exception. Second: acceptance sets no precedent. Verbatim from a real notice: <b>Sollte dies im Rahmen einer Einzelfallentscheidung erfolgt sein, ist damit keine präjudizierende Wirkung für die Zukunft verbunden.</b> The same objection comes back in the next audit run. Third, and this is the real gain of the hour: the two hopeless code 63 positions are worth more than the appeal you won. They show the pharmacy discount has not been transmitted cleanly for months. Anyone who only appeals without fixing the cause keeps working blind for another eight months."}}
],
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · صباح الاثنين في المكتب",
  title:"رسالة خصم (Bescheid) من Bruncker Classic على مكتبي", cta:"افحص الرسالة (Bescheid) ←",
  visual:{seq:RETAX_SEQ1},
  bubbles:[
   {who:"المكتب",txt:"صباح الاثنين في المكتب. بريد اليوم مفتوح على المكتب، وبينه رسالة (Bescheid) من شركة التأمين Bruncker Classic، رقمها 700-318052. شركة التأمين تخصم من الصيدلية مبلغاً (Retax)."},
   {who:"المكتب",txt:"في الرسالة رقم واحد فقط: <b>35,83 يورو صافي</b>. ومعها ورقتان مدبّستان فيهما تفاصيل الخصم (Imageausdruck)، لم يقرأهما أحد بعد."},
   {who:"المكتب",txt:"الأدوية المعنية صُرفت في شهر آب (أغسطس)، ونحن الآن في أيار (مايو)."}]}},

 {mech:"mcq",data:{kicker:"القرار · الخطوة الأولى", title:"بماذا أبدأ؟",
  visual:retaxBlatt(RETAX_SPLIT),
  reveal:{id:"ia", kicker:"ورقة التفاصيل (Imageausdruck)", html:IA.build(objWith(RETAX_IA,{static:true}))},
  options:[
   {t:"أنظر إلى المبلغ الإجمالي وأقرر",p:0,tr:0,h:"نظرة عامة أكثر من اللازم",
    x:"المبلغ الإجمالي يجمع بنوداً خُصمت لأسباب مختلفة، ولا يخبرني أي بند منها يمكن الاعتراض عليه."},
   {t:"أقرر في كل بند منها على حدة",p:25,tr:0,ok:true,h:"صحيح، بنداً بنداً",
    x:"لكل بند سبب خصم خاص به، وفرصة مختلفة للنجاح في الاعتراض."},
   {t:"أعترض على الرسالة (Bescheid) كلها مرة واحدة",p:0,tr:0,h:"هذا يضعف البنود القوية",
    x:"شركة التأمين (Krankenkasse) تدرس الاعتراض (Einspruch) العام كأنه شيء واحد، وترفضه كله مرة واحدة."},
   {t:"أقبل الخصم لأن المبلغ صغير",p:0,tr:0,h:"المبلغ ليس هو المقياس",
    x:"المبالغ الصغيرة جداً هي غالباً أوضح علامة على خطأ يتكرر في النظام."}],
  okH:"بنداً بنداً",badH:"ليست هذه الخطوة الأولى",
  expl:"رسالة الخصم (Bescheid) فيها مبلغ واحد فقط. أما المعلومات المهمة فهي في ورقة التفاصيل (Imageausdruck): لكل بند رقم معاملة (PIC)، واسم الدواء، ورمز سبب الخصم، والمبلغ. هنا أربعة بنود، خُصمت لسببين مختلفين، وكل بند فرصته في الاعتراض (Einspruch) مختلفة. فإذا اعترضت على كل شيء مرة واحدة أضعفت البنود القوية، لأن شركة التأمين (Krankenkasse) تدرس الاعتراض كله كشيء واحد. وانتبه: مجموع البنود الأربعة 35,77 €، والرسالة تقول 35,83 €. الفرق الصغير يأتي من تصحيحات تلقائية في الضريبة ومساهمة المريض (Zuzahlung). فروق السنتات هذه طبيعية، ولا تصلح سبباً للاعتراض."}},

 {mech:"truefalse",data:{kicker:"سؤال · رموز الخصم", title:"هل هذه الجملة صحيحة أم خاطئة؟",
  visual:{doc:objWith(RETAX_IA,{pulse:["cod","rbt"],static:true})}, skipDocs:["ia"],
  trueLabel:"صحيحة", falseLabel:"خاطئة", maxWrong:0,
  items:[{t:"الرمز 63 (Rabattkorrektur) يعني أن شركة التأمين تتهم الصيدلية بصرف (Abgabe) دواء خاطئ.",
    ok:false, p:25, why:"في الرمز 63 كان الدواء صحيحاً. الذي نقص هو خصم الصيدلية (Apothekenabschlag) في البيانات المرسلة."}],
  okH:"فرّقتُ بين الرمزين", badH:"خلطتُ بين الرمزين",
  expl:"في البندين اللذين يحملان الرمز 63 صُرف الدواء (Abgabe) الصحيح. والدليل في حقل <b>RBT Apo</b>: كانت قيمته صفراً، فصححتها شركة التأمين إلى 1,86 و2,09. أي أن خصم الصيدلية (Apothekenabschlag) لم يُكتب أصلاً في البيانات. لذلك لا فائدة من الاعتراض (Einspruch) هنا، لأن الحساب كان ناقصاً فعلاً. أما الرمز <b>421 (Nichtbeachtung Rabattverträge)</b> فهو الاتهام الحقيقي: أن الدواء نفسه كان خطأ، لأن الصيدلية لم تلتزم بعقد الرابات (Rabattvertrag). الرمزان متشابهان في الشكل، لكنهما متعاكسان تماماً في إمكانية الاعتراض. والأهم: الرمز 63 يدل على خطأ في إعدادات برنامج الصيدلية أو في إرسال البيانات إلى مركز المحاسبة، وليس على خطأ من الموظف عند الكاونتر. وهذا الخطأ يتكرر بصمت كل شهر ما دام سببه موجوداً."}},

 {mech:"sort",data:{kicker:"الفرز · أربعة بنود", title:"على أي البنود أستطيع الاعتراض؟",
  visual:{img:"assets/Retax/retax_scene_karte_in_fach.webp", bg:true},
  hint:"افرز حسب سبب الخصم، لا حسب المبلغ.", pts:25,
  flagLabel:"أستطيع الاعتراض", safeLabel:"لا أستطيع الاعتراض",
  cards:[
   {t:"Macrogol AbZ Pulver 50 Beutel<small>PZN 10398914 · الرمز 63 · −1,86 €</small>",flag:false},
   {t:"Candesartan 1A Pharma 32 mg N3<small>PZN 09273219 · الرمز 421 · −21,30 €</small>",flag:true},
   {t:"Bisoprolol 5 1A Pharma FTA 100 St. N3<small>PZN 03820525 · الرمز 421 · −10,52 €</small>",flag:true},
   {t:"Isotonische Kochsalzlösung z. Inhalation<small>PZN 05450802 · الرمز 63 · −2,09 €</small>",flag:false}],
  okH:"فرزتُ حسب الرمز", badH:"فرزتُ حسب المبلغ",
  expl:"الفرز الصحيح يكون حسب الرمز، لا حسب المبلغ. البندان 2 و3 يحملان الرمز 421: شركة التأمين (Krankenkasse) تقول إن دواءً عليه عقد رابات (Rabattarzneimittel) كان متوفراً يوم الصرف. هذا ادعاء، وعليها هي أن تثبته. أما البندان 1 و4 فيحملان الرمز 63: الحساب فيهما كان ناقصاً فعلاً، فلا يوجد ما أعترض عليه. لكن هذا نصف القرار فقط. الفرز يقول لي على أي البنود أستطيع الاعتراض (Einspruch). أما أي البنود يستحق الاعتراض فعلاً، فهذا هو السؤال التالي."}},

 {mech:"mcq",data:{kicker:"القرار · هل يستحق الاعتراض؟", title:"متى يصبح الاعتراض (Einspruch) خسارة لا ربحاً؟",
  visual:{img:"assets/Retax/retax_scene_waage_zeit_geld.webp", after:{tilt:true}},
  options:[
   {t:"أبداً، أعترض على كل بند دائماً",p:0,tr:0,h:"يكلفني أكثر مما يعيد",
    x:"ربع ساعة من وقت العمل مقابل 1,86 € خسارة واضحة."},
   {t:"إذا كان البند أقل من خمسة يورو",p:25,tr:0,ok:true,h:"هذا هو الحد الصحيح",
    x:"تحت هذا الحد يأخذ الاعتراض (Einspruch) من وقت العمل أكثر مما يعيد من مال."},
   {t:"إذا كانت الرسالة (Bescheid) أقل من خمسين يورو",p:0,tr:0,h:"أقيس الشيء الخطأ",
    x:"القرار يكون لكل بند وحده، لا للرسالة (Bescheid) كلها."},
   {t:"إذا مر على الصرف أكثر من نصف سنة",p:0,tr:0,h:"هذه المدة طبيعية",
    x:"بين خمسة وتسعة أشهر هي المدة المعتادة، ولا تمنع الاعتراض."}],
  okH:"فكرتُ بالتكلفة والفائدة", badH:"الحساب لا يصح",
  expl:"كل اعتراض يأخذ ربع ساعة على الأقل: أبحث عن البند، وأجمع الأدلة، وأكتب السبب، وأرسل الاعتراض (Einspruch)، وأحدد موعداً لمتابعته. ومتوسط البند الواحد نحو عشرة يورو، فالحد يُبلغ بسرعة. البنود التي تقل عن خمسة يورو تأخذ من وقت العمل أكثر مما تعيد. والآن أطبق السؤالين معاً على هذه الرسالة (Bescheid): البندان 2 و3 يمكن الاعتراض عليهما ومبلغهما فوق الحد، فأعترض عليهما. والبندان 1 و4 لا يصلحان، لا من حيث السبب ولا من حيث المبلغ. لكن هذا يخص قرار الاعتراض فقط، لا سبب الخطأ. فأربعة بنود صغيرة، كل منها يورو أو يوروان، لا قيمة لها مالياً، لكنها أوضح علامة على خطأ يتكرر في النظام. أما خيار «إذا مر على الصرف أكثر من نصف سنة» فخاطئ: مرور ستة إلى تسعة أشهر أمر طبيعي، ولا يمنع الاعتراض."}},

 {mech:"rezept",data:{kicker:"الاعتراض (Einspruch) · البند 2", title:"اضغط على المعلومة التي لا تستطيع شركة التأمين (Krankenkasse) دونها أن تعرف أي بند أقصد",
  hint:"أكتب الآن الاعتراض (Einspruch) على البند 2: Candesartan 1A Pharma 32 mg N3.",
  doc:RETAX_IA, skipDocs:["ia"],
  answer:"pic:2", p:25, p2:10, tries:3,
  hintImg:"assets/Retax/retax_scene_lupe.webp",
  missNote:"ليست هذه. شركة التأمين (Krankenkasse) تحتاج ما يدلها على سطر هذه الوصفة بالذات.",
  okH:"رقم المعاملة (PIC)",
  badH:"بهذه المعلومة لا تعرف شركة التأمين (Krankenkasse) أي بند أقصد",
  wrong:{pzn:"رقم الدواء (PZN) وحده لا يكفي", cod:"الرمز هو سبب الخصم، لا رقم البند",
   rbt:"هذا حقل ناتج عن الحساب، لا يحدد البند", bet:"المبلغ لا يحدد البند",
   nam:"الاسم نفسه قد يظهر في رسائل كثيرة", pic:"العمود صحيح، لكن السطر خطأ"},
  expl:"شركة Bruncker Classic تطلب في رسالتها حرفياً: <b>unter Angabe von Gründen und den jeweiligen PIC-Nummern</b>، أي مع ذكر الأسباب وأرقام PIC. ورقم PIC هو رقم المعاملة لسطر واحد من الوصفة. بدونه لا تعرف شركة التأمين (Krankenkasse) على أي بند أعترض، فتضع الاعتراض (Einspruch) جانباً دون أن تدرسه. ورقم الدواء (PZN) وحده لا يكفي، لأن الدواء نفسه قد يظهر في أكثر من رسالة (Bescheid). والآن السبب الذي أكتبه بجانب رقم PIC: الاعتراض على الرمز 421 لا يعتمد على مادة قانونية، بل على أن الإثبات مسؤولية شركة التأمين. هي تقول إن دواءً عليه عقد رابات (Rabattvertrag) كان متوفراً يوم الصرف (Abgabe)، فأطلب منها أن تذكر اسم هذا الدواء. وكثير من هذه الخصومات ينتهي هنا، لأن الفحص الآلي يتحقق فقط من وجود عقد رابات للمادة الفعالة، ولا يتحقق من أن الدواء كان متوفراً فعلاً. وإذا كان سبب صرفي لدواء آخر هو عدم توفر (Nichtverfügbarkeit) الدواء، أرفق أيضاً سجل الاستعلام عن التوفر مع وقته وتاريخه. وملاحظة أخيرة عن حقل <b>RBT Apo</b>: قيمته هنا صفر، كما في بندي الرمز 63. لكنه في بند الرمز 421 ليس خطأ ثانياً، بل نتيجة طبيعية لتصحيح شركة التأمين."}},

 {mech:"mcq",data:{kicker:"القرار · الوقت بين الصرف والخصم", title:"الدواء صُرف (Abgabe) في آب، والخصم وصل في أيار. ما أهم نتيجة لذلك؟",
  visual:{img:"assets/Retax/retax_scene_kalender_acht_monate.webp", enter:"flip"},
  options:[
   {t:"فات موعد الاعتراض (Einspruch)، فلا فائدة من رفعه",p:0,tr:0,h:"المهلة (Frist) تبدأ من تاريخ الرسالة (Bescheid)",
    x:"المهلة تبدأ من تاريخ رسالة الخصم، لا من يوم الصرف (Abgabe). فالاعتراض (Einspruch) ما زال ممكناً."},
   {t:"الخطأ يستمر شهوراً دون أن ينتبه أحد",p:25,tr:0,ok:true,h:"هذه هي النتيجة الحقيقية",
    x:"ثمانية أشهر والسبب يصنع خصومات جديدة، قبل أن يظهر في أول رسالة."},
   {t:"شركة التأمين (Krankenkasse) تفقد حقها بعد ستة أشهر",p:0,tr:0,h:"هذا غير صحيح",
    x:"مرور خمسة إلى تسعة أشهر هو الوضع الطبيعي."},
   {t:"لا نتيجة تُذكر، فالمهم هو المبلغ",p:0,tr:0,h:"المبلغ أمر ثانوي هنا",
    x:"طول المدة يحدد هل ما زالت الأدلة موجودة، وهل الخطأ يتكرر."}],
  okH:"فكرتُ في سبب الخطأ", badH:"فاتتني النتيجة الأهم",
  expl:"مرور خمسة إلى تسعة أشهر بين الصرف (Abgabe) والخصم أمر طبيعي، والمتوسط ثمانية أشهر، وهذا ثابت عند AOK وIKK وspectrumK وGFS. ولهذا ثلاث نتائج. أولاً: الموظف الذي صرف الوصفة قد يكون ترك الصيدلية، ولا أحد يتذكر ما حدث. ثانياً: الخطأ الذي يتكرر في النظام، مثل الخطأ الذي يسبب الرمز 63، يستمر ثمانية أشهر كاملة قبل أن تكشفه أول رسالة. ثالثاً: الأدلة لا يبحث عنها أحد إلا بعد فوات الأوان. ففي حالة حقيقية، استُعلم عن توفر الدواء يوم 07.02.2024 الساعة 09:38:07، ولم يُطبع السجل إلا يوم 29.01.2025، أي بعد سنة تقريباً، من أجل اعتراض. وما أنقذ الملف هو فقط أن السجل حُفظ لحظة الصرف. أما خيارا «فات موعد الاعتراض (Einspruch)» و«شركة التأمين (Krankenkasse) تفقد حقها» فخاطئان: المهلة (Frist) لم تنته، وشركة التأمين لم تفقد حقها. مهلة الاعتراض تبدأ من تاريخ رسالة الخصم (Bescheid)، لا من يوم الصرف."}},

 {mech:"euro",data:{kicker:"النتيجة · كم أخسر في النهاية؟", title:"اعترضتُ على البندين 2 و3. كم يبقى عليّ في النهاية؟",
  visual:{img:"assets/Retax/retax_scene_undichte_kiste.webp",
   after:{count:{from:35.83, to:3.95, ms:1200, dec:",", suffix:" €", top:62, size:7}}},
  options:[{t:"0,00 €",p:0},{t:"3,95 €",p:50,ok:true},{t:"35,83 €",p:0},{t:"21,30 €",p:0}],
  ledger:[
   {l:"مبلغ الخصم في الرسالة (Bescheid)",v:"−35,83 €",cls:"minus"},
   {l:"البنود الأربعة",v:"−35,77 €",cls:"minus"},
   {l:"تصحيحات تلقائية تابعة للبندين 2 و3",v:"−0,06 €",cls:"minus"},
   {l:"ما يعود بالاعتراض (Einspruch) على البندين 2 و3",v:"+31,88 €",cls:"plus"},
   {l:"ما تخسره الصيدلية",v:"−3,95 €",cls:"big minus"}],
  okH:"حسبتُها بدقة", badH:"الحساب غير ذلك",
  expl:"1,86 + 2,09 = 3,95 €. هذا ما يبقى، لا أكثر ولا أقل. وهناك ثلاث نقاط أهم من هذه الرسالة (Bescheid) نفسها. أولاً: حالة مشابهة عند شركة BKK انتهت بالطريقة نفسها. من أصل 36,41 € قُبل الاعتراض (Einspruch) على بند التحضير (Rezeptur) فقط، وقيمته 24,97 €، وبقي خصم بند التخفيض، وقيمته 11,44 €. النجاح الجزئي هو المعتاد، لا الاستثناء. ثانياً: إذا قبلت شركة التأمين الاعتراض مرة، فهذا لا يعني أنها ستقبله في المرة القادمة. ففي رسالة حقيقية كُتب: <b>Sollte dies im Rahmen einer Einzelfallentscheidung erfolgt sein, ist damit keine präjudizierende Wirkung für die Zukunft verbunden.</b> أي أن القبول كان لهذه الحالة وحدها، ولا يُلزمها في المستقبل. وسيعود السبب نفسه في الفحص القادم. ثالثاً، وهذا أهم ما خرجتُ به: البندان الصغيران بالرمز 63، اللذان لا فائدة من الاعتراض عليهما، أهم من الاعتراض الذي ربحته. فهما يكشفان أن خصم الصيدلية لا يُرسل بشكل صحيح منذ أشهر. ومن يكتفي بالاعتراض ولا يصلح السبب، يبقى ثمانية أشهر أخرى يخسر دون أن يدري."}}
]
};
