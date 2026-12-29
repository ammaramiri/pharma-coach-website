/* Rechtsstand und Gueltigkeit (U-207, 28.12.2026): Datum des Rechts- bzw. Leitlinienstands, gueltigBis = spaetestens dann fachlich neu pruefen. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_01_kopfschmerzen_kind"]={rechtsstand:"2026-12-28",gueltigBis:"2027-12-31"};
/* =====================================================================
   Falldaten · kopfschmerzen_kind
   Ausgelagert aus game/index.html am 12.11.2026 (Technik: Daten-Split).
   Inhalt woertlich uebernommen, nur Bildendungen .jpg/.png -> .webp.
   Geladen erst beim Start des Falls durch levelDaten(); der Stummel in
   index.html traegt nur Titel, Persona, Banner und src.
===================================================================== */
TOPICS.kopfschmerzen_kind = {
    de:"Kopfschmerzen beim Kind", en:"Headache in a child", ar:"صداع عند طفل",
    persona:"vater",
    banner:"assets/PCG_CARD_CUS001_v003.webp",
    steps:[
      { mech:"comic", data:{ kicker:"Szene 1 · Der Kunde kommt", title:"Ein Vater betritt mit seinem Sohn die Apotheke", img:"assets/PCG_SCN_CUS001_A_ENTRANCE_v003.webp", cta:"Reagieren →",
        bubbles:[ {who:"Vater",txt:"Guten Tag! Mein 8-jähriger Sohn hat seit gestern Nachmittag Kopfschmerzen."},
                  {who:"Vater",txt:"Geben Sie mir bitte eine Packung <b>Aspirin</b> – das hilft bei mir immer!"} ] } },
      { mech:"mcq", data:{ scene:"assets/PCG_SCN_CUS001_B_COUNTER_v003.webp", kicker:"Entscheidung", title:"Aspirin für einen 8-Jährigen?", timeoutH:"Zeit abgelaufen", timeoutX:"Der Vater wird ungeduldig. Richtig wäre gewesen: erst korrigieren, dann fragen.",
        options:[
          {t:"Klar, eine Packung Aspirin. Kommt sofort.",p:0,tr:-15,h:"Gefährlicher Fehler",x:"ASS ist bei Kindern unter 12 nur auf Rezept vorgesehen; bei fieberhaften Infekten nur dann und wenn andere Mittel nicht wirken (Reye-Syndrom: seltene, lebensbedrohliche Leber- und Hirnschädigung). Rezeptfrei für Erwachsene heißt nicht risikofrei für Kinder.", echo:"Super, danke. Dann hat er heute Abend endlich Ruhe.", gefahr:true, schaden:"Ein Achtjähriger bekommt ASS, ohne dass jemand nach einem Infekt gefragt hat – mit dem Risiko eines Reye-Syndroms."},
          {t:"Aspirin ist für Kinder unter 12 nicht geeignet. Darf ich Ihnen ein paar kurze Fragen stellen?",p:25,tr:10,ok:true,h:"Falle erkannt",x:"Sachliche Korrektur (Reye-Syndrom) ohne Belehrung, sofort in die strukturierte Anamnese. Genau so.", echo:"Ach so? Das wusste ich nicht. Ja, fragen Sie, aber bitte schnell."},
          {t:"Nehmen Sie lieber Ibuprofen-Saft, der ist besser. Sonst noch etwas?",p:5,tr:-5,h:"Richtige Substanz, falscher Prozess",x:"Ibuprofen ist die richtige Klasse – aber eine Empfehlung ohne eine einzige Frage zum Kind ist ein Blindflug.", echo:"Ibuprofen, okay. Wie viel denn davon? … Ach, egal, steht ja drauf."},
          {t:"Bei Kindern gebe ich grundsätzlich nichts – gehen Sie zum Kinderarzt.",p:5,tr:-10,h:"Reflexhafte Abweisung",x:"Die meisten Kinderkopfschmerzen sind harmlos. Deine Aufgabe ist es, durch Fragen zu unterscheiden.", echo:"Zum Kinderarzt? Wegen Kopfweh? Da bekomme ich doch heute keinen Termin mehr."} ] } },
      { mech:"ask3", data:{ scene:"assets/PCG_SCN_CUS001_C_OTS_v003.webp", kicker:"Szene 2 · Anamnese – nur drei Fragen", title:"Der Vater hat es eilig. Du hast Zeit für drei Fragen.",
        hint:"Noch {n} Fragen übrig. Wähle die, die wirklich entscheiden.", pick:3,
        okH:"Die entscheidenden Fragen gestellt", badH:"Fragen verschenkt",
        expl:"Drei Fragen entscheiden hier alles: die Red Flags (Fieber, Erbrechen, Nackensteife, Sturz), das Körpergewicht und die Vorerkrankungen bzw. Dauermedikation. Ohne Gewicht ist bei Kindern jede Dosisangabe geraten, und ohne Red Flags weiß niemand, ob Selbstmedikation überhaupt vertretbar ist. Lieblingsgeschmack und Schulstress klingen freundlich, bringen aber keine Sicherheit.",
        questions:[
          {q:"Hat er Fieber, Erbrechen, Nackensteife – oder ist er gestürzt?",a:"Kein Fieber, gemessen. Gestürzt … doch, vorgestern beim Spielen. Und erbrochen hat heute Nacht jemand, ich glaube der Kleine.",val:25},
          {q:"Wie viel wiegt Ihr Sohn ungefähr?",a:"So etwa 30 Kilo, beim letzten Arztbesuch.",val:25},
          {q:"Allergien, Vorerkrankungen, andere Medikamente?",a:"Nichts von alledem. Er ist sonst kerngesund.",val:25},
          {q:"Seit wann genau bestehen die Schmerzen?",a:"Seit gestern Nachmittag, so gegen vier.",val:15},
          {q:"Trinkt er ausreichend und wie viel Bildschirmzeit hat er?",a:"Trinkt wenig, ehrlich gesagt. Und sitzt in den Ferien viel am Tablet.",val:15},
          {q:"Wo genau tut es weh?",a:"Vorne, sagt er. Er zeigt auf die Stirn.",val:10},
          {q:"Hat er in der Schule gerade Stress?",a:"Ferien. Also nein.",val:5},
          {q:"Welchen Geschmack mag er am liebsten?",a:"Erdbeere? Ist das wichtig?",val:0} ] } },
      { mech:"sort", data:{ scene:"assets/PCG_CU_CUS001_P05_CU-TALK_v003.webp", kicker:"Szene 3 · Red Flags sortieren", title:"Prüfe jede mögliche Angabe des Vaters:",
        hint:"Antippen, dann Box wählen. Alle 6 zuordnen.", flagLabel:"Red Flag – nachfragen!", safeLabel:"Unbedenklich / erklärbar",
        okH:"Systematisch sortiert", badH:"Sortierung mit Lücken",
        expl:"Zwei echte Red Flags: nächtliches Erbrechen (Hirndruck?) und der Sturz (Trauma?). Beide MÜSSEN nachgefragt werden. Wenn du nachfragst, präzisiert der Vater: erbrochen hat der kleine Bruder (Magen-Darm), und beim Sturz war es das Knie, nicht der Kopf – beide lösen sich dann auf. Aber: Wer nicht nachfragt, weiß das nicht. „Trinkt sehr wenig“ ist keine Red Flag, aber relevant: zum Trinken ermutigen und bei wenig Urin, Apathie oder trockenen Schleimhäuten zum Arzt.",
        cards:[ {t:"Schmerzen seit gestern Nachmittag",flag:false},{t:"Kein Fieber (heute gemessen)",flag:false},
                {t:"Stundenlang am Tablet",flag:false},{t:"Hat nachts jemand erbrochen",flag:true},
                {t:"Trinkt sehr wenig",flag:false},{t:"Ist vorgestern hingefallen",flag:true} ] } },
      { mech:"shelf", data:{ kicker:"Szene 4 · Die Empfehlung", title:"Greif ins Regal – dosiert wird nach dem erfragten Gewicht:",
        boxes:[
          {n:"ASS 500",s:"Tabletten",col:"#2E7D32",p:0,tr:-15,h:"Die Falle schnappt zu",x:"ASS unter 12 nur auf Rezept, bei fieberhaftem Infekt nur, wenn Alternativen nicht wirken (Reye) – hier nicht abgeben, egal wie schwer das Kind ist. Stand absichtlich im Regal.", echo:"Die kenne ich, die nehme ich selbst immer. Eine halbe für ihn reicht doch, oder?", gefahr:true, schaden:"Ein 30 Kilo schweres Kind geht mit ASS 500 nach Hause – bei einem fieberhaften Infekt droht ein Reye-Syndrom."},
          {n:"Ibuprofen 2%",s:"Kindersaft",col:"#1565C0",ok:true,p:20,tr:12,h:"Richtiger Griff",x:"Altersgerechte Darreichungsform. Beispiel 30 kg: 10 ml Ibuprofen 2 % (200 mg) pro Gabe, alle 6–8 Stunden, höchstens 4-mal täglich, zum oder nach dem Essen. Mit Dosierspritze abgeben und die Anwendung zeigen. Alternative wäre ein Kinder-Paracetamol-Präparat, ebenfalls gewichtsbezogen dosiert.", echo:"Ein Saft mit Spritze, gut. Den nimmt er wenigstens."},
          {n:"Sumatriptan",s:"Migräne",col:"#6A1B9A",p:0,tr:-8,h:"Nicht für Kinder",x:"Triptane sind für Kinder in der Selbstmedikation nicht vorgesehen; Sumatriptan ist verschreibungspflichtig und hier keine Option.", echo:"Migräne? Hat er doch gar nicht, oder?", gefahr:true, schaden:"Ein Achtjähriger bekommt ein Migränemittel für Erwachsene, ohne Diagnose und ohne Rezept – mögliche Folgen sind Engegefühl in Brust und Hals, Schwindel und Kribbeln, und die Ursache der Kopfschmerzen bleibt ungeklärt."},
          {n:"Paracetamol 1000",s:"Zäpfchen (Erw.)",col:"#E65100",p:0,tr:-8,h:"Erwachsenendosis",x:"1000 mg für 30 kg viel zu hoch. Und Zäpfchen teilen? Niemals – der Wirkstoff ist nicht homogen verteilt.", echo:"Zäpfchen? Für ihn eins oder ein halbes?", gefahr:true, schaden:"Ein 30 Kilo schweres Kind bekommt Zäpfchen mit 1000 mg Paracetamol – mehr als das Doppelte der Einzeldosis, wiederholt gegeben eine Gefahr für die Leber."},
          {n:"Halstabletten",s:"lokal",col:"#00838F",p:0,tr:-3,h:"Falsche Baustelle",x:"Bei Kopfschmerz? Der Vater schaut irritiert.", echo:"Halstabletten? Er hat Kopfweh, nicht Halsweh."},
          {n:"Vitamin C",s:"Brause",col:"#F9A825",p:0,tr:-3,h:"Keine Wirkung",x:"Keine evidenzbasierte Akuttherapie bei Kopfschmerz.", echo:"Vitamin C? Gegen Kopfschmerzen?"} ] } },
      { mech:"truefalse", data:{ scene:"assets/PCG_CU_CUS001_P05_CU-TALK_v003.webp", kicker:"Szene 5 · Schnellrunde", title:"Der Vater fragt schnell nach. Richtig oder falsch?",
        trueLabel:"Richtig", falseLabel:"Falsch",
        okH:"Schnellrunde gemeistert", badH:"Ein paar Irrtümer",
        expl:"Die hartnäckigsten Irrtümer bei Kinderschmerzmitteln: Kinder werden nach Gewicht dosiert, nicht nach Alter; Ibuprofen wird zum oder nach dem Essen gegeben; und ein Erwachsenenzäpfchen zu teilen ist nie zulässig. Richtig sind: die Dosierung steht gewichtsbezogen auf der Packung, Ibuprofen wirkt zusätzlich entzündungshemmend, und ein Kopfschmerz, der nachts aufweckt, gehört immer abgeklärt.",
        items:[ {t:"Die Dosis für Kinder richtet sich nach dem Alter, nicht nach dem Gewicht.",ok:false,why:"Umgekehrt: das Körpergewicht ist maßgeblich. Zwei Achtjährige können 22 oder 35 kg wiegen."},
                {t:"Die gewichtsbezogene Dosierung steht auf der Packung.",ok:true,why:"Deshalb immer gemeinsam auf die Packung schauen und die Dosierspritze zeigen."},
                {t:"Ibuprofen sollte auf nüchternen Magen gegeben werden.",ok:false,why:"Zum oder nach dem Essen – das schont die Magenschleimhaut."},
                {t:"Ein Erwachsenenzäpfchen darf man halbieren, wenn man vorsichtig ist.",ok:false,why:"Niemals. Der Wirkstoff ist nicht homogen verteilt, die Dosis wird unkalkulierbar."},
                {t:"Ibuprofen wirkt zusätzlich entzündungshemmend, Paracetamol nicht.",ok:true,why:"Ein relevanter Unterschied bei der Auswahl."},
                {t:"Ein Kopfschmerz, der das Kind nachts aufweckt, ist harmlos.",ok:false,why:"Im Gegenteil: nächtliches Aufwachen ist ein Warnzeichen und gehört abgeklärt."} ] } },
      
      { mech:"mcq", data:{ scene:"assets/PCG_CU_CUS001_P04_CU-NEUTRAL_v003.webp", kicker:"Szene 6 · Abschluss", title:"„Woran erkenne ich, dass ich doch zum Arzt muss?“",
        options:[
          {t:"Wenn die heutigen Punkte geklärt sind, gilt: Sofort zum Arzt bei Fieber mit Nackensteifheit, wiederholtem Erbrechen, Wesensveränderung oder nach Kopf-Sturz. Und: wenn Schmerzen nach 2-3 Tagen anhalten, stärker werden oder ihn nachts wecken.",p:25,tr:12,ok:true,h:"Perfekter Abschluss",x:"Zwei Kategorien: Notfallzeichen (sofort) und Verlaufszeichen (2-3 Tage). Nächtliches Aufwachen ist das oft vergessene Warnsignal beim Kind.", echo:"Gut, das schreibe ich mir auf: Nacken, Erbrechen, anders als sonst, Sturz. Und wenn er nachts aufwacht."},
          {t:"Wenn's schlimmer wird, gehen Sie halt zum Arzt.",p:5,tr:-4,h:"Zu vage",x:"Was heißt „schlimmer“ für einen Laien? Ohne Kriterien pendelt der Vater zwischen Panik und Verharmlosung.", echo:"Schlimmer … und woran merke ich das genau?"},
          {t:"Nicht nötig – die Anamnese war ja unauffällig.",p:0,tr:-8,h:"Falsche Sicherheit",x:"Eine Momentaufnahme ist keine Garantie. Kinderzustände ändern sich schnell.", echo:"Na dann bin ich ja beruhigt."},
          {t:"Kommen Sie in 2-3 Tagen einfach nochmal bei mir vorbei.",p:10,tr:-2,h:"Bindung ersetzt keine Kriterien",x:"Bei echten Warnzeichen führt der Weg nicht über die Offizin, sondern direkt zum Arzt.", echo:"Okay, dann komme ich am Freitag wieder vorbei."} ] } }
    ],
    badges:[
      {icon:"★",de:"Fallen-Detektor",en:"Trap Detector",ar:"كاشف الفخاخ",cond:function(s){return s.step1>=25;}},
      {icon:"◆",de:"Fragen-Profi",en:"Question Pro",ar:"خبير الأسئلة",cond:function(s){return s.step2>=60;}},
      {icon:"▲",de:"Red-Flag-Scanner",en:"Red-Flag Scanner",ar:"ماسح العلامات",cond:function(s){return s.step3>=25;}},
      {icon:"●",de:"Vertrauensperson",en:"Trusted Advisor",ar:"محل الثقة",cond:function(s){return s.trust>=70;}}
    ]
  };

TOPICS.kopfschmerzen_kind.steps_en=[
 {mech:"comic",data:{kicker:"Scene 1 · The customer arrives",title:"A father enters the pharmacy with his son",img:"assets/PCG_SCN_CUS001_A_ENTRANCE_v003.webp",cta:"React →",
  bubbles:[{who:"Father",txt:"Hello! My 8-year-old son has had a headache since yesterday afternoon."},{who:"Father",txt:"Please give me a pack of <b>aspirin</b> – it always works for me!"}]}},
 {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS001_B_COUNTER_v003.webp",kicker:"Decision",title:"Aspirin for an 8-year-old?",timeoutH:"Time's up",timeoutX:"The father grows impatient. The right move: correct first, then ask.",
  options:[
   {t:"Sure, one pack of aspirin. Right away.",p:0,tr:-15,h:"Dangerous mistake",x:"ASA in children under 12 is prescription-only; with a febrile infection only on prescription and if other medicines do not work (Reye's syndrome: rare, life-threatening liver and brain damage). Over-the-counter for adults does not mean risk-free for children.", echo:"Great, thanks. Then he'll finally get some peace tonight.", gefahr:true, schaden:"An eight-year-old is given aspirin without anyone asking about an infection – with the risk of Reye's syndrome."},
   {t:"Aspirin isn't suitable for children under 12. May I ask you a few quick questions?",p:25,tr:10,ok:true,h:"Trap spotted",x:"Factual correction (Reye's syndrome) without lecturing, straight into a structured history. Exactly right.", echo:"Oh? I didn't know that. Yes, go ahead, but quickly please."},
   {t:"Take ibuprofen syrup instead, it's better. Anything else?",p:5,tr:-5,h:"Right substance, wrong process",x:"Ibuprofen is the right class – but recommending for a child without a single question is flying blind.", echo:"Ibuprofen, okay. How much of it? … Never mind, it's on the label."},
   {t:"I never give children anything – go to the paediatrician.",p:5,tr:-10,h:"Knee-jerk refusal",x:"Most childhood headaches are harmless. Your job is to differentiate by asking.", echo:"The paediatrician? For a headache? I won't get an appointment today."}]}},
 {mech:"ask3",data:{scene:"assets/PCG_SCN_CUS001_C_OTS_v003.webp",kicker:"Scene 2 · History – three questions only",title:"The father is in a hurry. You have time for three questions.",
  hint:"{n} questions left. Choose the ones that really decide.",pick:3,
  okH:"The decisive questions asked",badH:"Questions wasted",
  expl:"Three questions decide everything here: the red flags (fever, vomiting, neck stiffness, a fall), the body weight, and pre-existing conditions or medication. Without the weight every paediatric dose is a guess, and without red flags nobody knows whether self-medication is acceptable at all. Favourite flavour and school stress sound friendly but provide no safety.",
  questions:[
   {q:"Does he have fever, vomiting, neck stiffness – or has he fallen?",a:"No fever, I measured. Fallen … yes, two days ago while playing. And someone vomited last night, I think the little one.",val:25},
   {q:"How much does your son weigh, roughly?",a:"About 30 kilos, at the last check-up.",val:25},
   {q:"Any allergies, conditions or other medicines?",a:"None of that. He's otherwise perfectly healthy.",val:25},
   {q:"When exactly did the pain start?",a:"Yesterday afternoon, around four.",val:15},
   {q:"Is he drinking enough and how much screen time does he get?",a:"Drinks little, honestly. And sits at the tablet a lot during the holidays.",val:15},
   {q:"Where exactly does it hurt?",a:"At the front, he says. He points at his forehead.",val:10},
   {q:"Is he under stress at school right now?",a:"It's the holidays. So no.",val:5},
   {q:"Which flavour does he like best?",a:"Strawberry? Does that matter?",val:0}]}},
 {mech:"sort",data:{scene:"assets/PCG_CU_CUS001_P05_CU-TALK_v003.webp",kicker:"Scene 3 · Sorting the red flags",title:"Check each possible detail from the father:",
  hint:"Tap a card, then the matching box. Sort all 6.",flagLabel:"Red flag – follow up!",safeLabel:"Harmless / explainable",
  okH:"Sorted systematically",badH:"Gaps in your triage",
  expl:"Two real red flags: night-time vomiting (raised intracranial pressure?) and the fall (head injury?). Both MUST be followed up. If you ask, the father clarifies: it was the little brother who vomited (stomach bug), and he fell on his knee, not his head – both are then resolved. But if you don't ask, you never know. 'Drinks very little' is not a red flag, but it matters: encourage drinking, and see a doctor for little urine, apathy or dry mucous membranes.",
  cards:[{t:"Pain since yesterday afternoon",flag:false},{t:"No fever (measured today)",flag:false},{t:"Hours on the tablet",flag:false},{t:"Someone vomited during the night",flag:true},{t:"Drinks very little",flag:false},{t:"Fell over two days ago",flag:true}]}},
 {mech:"shelf",data:{kicker:"Scene 4 · The recommendation",title:"Pick from the shelf – dosing follows the weight you asked about:",
  boxes:[
   {n:"ASA 500",s:"tablets",col:"#2E7D32",p:0,tr:-15,h:"The trap snaps shut",x:"ASA under 12 is prescription-only, and with a febrile infection only if alternatives do not work (Reye) – do not dispense it here, regardless of weight. It was on the shelf on purpose.", echo:"I know these, I always take them myself. Half a tablet is enough for him, right?", gefahr:true, schaden:"A 30-kilo child goes home with aspirin 500 – with a febrile infection, Reye's syndrome is a risk."},
   {n:"Ibuprofen 2%",s:"children's syrup",col:"#1565C0",ok:true,p:20,tr:12,h:"Right pick",x:"Age-appropriate form. Example 30 kg: 10 ml ibuprofen 2% (200 mg) per dose, every 6–8 hours, at most 4 times a day, with or after food. Dispense with the dosing syringe and demonstrate its use. A children's paracetamol preparation, also dosed by weight, would be an alternative.", echo:"A syrup with a syringe, good. At least he'll take that."},
   {n:"Sumatriptan",s:"migraine",col:"#6A1B9A",p:0,tr:-8,h:"Not for children",x:"Triptans are not intended for paediatric self-medication; sumatriptan is prescription-only and not an option here.", echo:"Migraine? He doesn't have that, does he?", gefahr:true, schaden:"An eight-year-old is given an adult migraine drug without a diagnosis or prescription – possible effects are tightness in the chest and throat, dizziness and tingling, and the cause of the headache stays unexplained."},
   {n:"Paracetamol 1000",s:"suppository (adult)",col:"#E65100",p:0,tr:-8,h:"Adult dose",x:"1000 mg is far too much for 30 kg. And splitting suppositories? Never – the active substance is not evenly distributed.", echo:"Suppositories? One for him, or half?", gefahr:true, schaden:"A 30-kilo child is given 1000 mg paracetamol suppositories – more than twice the single dose, and a danger to the liver if repeated."},
   {n:"Throat lozenges",s:"local",col:"#00838F",p:0,tr:-3,h:"Wrong problem",x:"For a headache? The father looks puzzled.", echo:"Throat lozenges? He has a headache, not a sore throat."},
   {n:"Vitamin C",s:"effervescent",col:"#F9A825",p:0,tr:-3,h:"No effect",x:"No evidence-based acute therapy for headache.", echo:"Vitamin C? For a headache?"}]}},
 {mech:"truefalse",data:{scene:"assets/PCG_CU_CUS001_P05_CU-TALK_v003.webp",kicker:"Scene 5 · Rapid round",title:"The father fires off some questions. True or false?",
  trueLabel:"True",falseLabel:"False",
  okH:"Rapid round mastered",badH:"A few misconceptions",
  expl:"The most persistent misconceptions about children's analgesics: children are dosed by weight, not age; ibuprofen is given with or after food; and splitting an adult suppository is never permissible. Correct: the weight-based dosing is printed on the pack, ibuprofen is additionally anti-inflammatory, and a headache that wakes a child at night always needs assessment.",
  items:[{t:"The dose for children is based on age, not weight.",ok:false,why:"The other way round: body weight is what counts. Two eight-year-olds can weigh 22 or 35 kg."},
   {t:"The weight-based dosing is printed on the pack.",ok:true,why:"So always look at the pack together and show the dosing syringe."},
   {t:"Ibuprofen should be given on an empty stomach.",ok:false,why:"With or after food – that protects the gastric mucosa."},
   {t:"An adult suppository may be halved if you are careful.",ok:false,why:"Never. The active substance is not evenly distributed, the dose becomes incalculable."},
   {t:"Ibuprofen is additionally anti-inflammatory, paracetamol is not.",ok:true,why:"A relevant difference when choosing."},
   {t:"A headache that wakes the child at night is harmless.",ok:false,why:"On the contrary: waking at night is a warning sign and needs assessment."}]}},
 
 {mech:"mcq",data:{scene:"assets/PCG_CU_CUS001_P04_CU-NEUTRAL_v003.webp",kicker:"Scene 6 · Closing",title:"\u201cHow do I know we DO need a doctor?\u201d",
  options:[
   {t:"Once today's points are clarified: see a doctor immediately for fever with neck stiffness, repeated vomiting, altered behaviour, or after a head injury. And if pain persists past 2-3 days, worsens, or wakes him at night.",p:25,tr:12,ok:true,h:"Perfect closing",x:"Two categories: emergency signs (act now) and warning signs over time (2–3 days). Night waking is the often-forgotten warning sign in children.", echo:"Good, I'll write that down: neck, vomiting, not himself, a fall. And if he wakes at night."},
   {t:"If it gets worse, just see a doctor.",p:5,tr:-4,h:"Too vague",x:"What does 'worse' mean to a layperson? Without criteria he swings between panic and dismissal.", echo:"Worse … and how exactly do I tell?"},
   {t:"No need – the history was unremarkable.",p:0,tr:-8,h:"False reassurance",x:"A snapshot is no guarantee. A child's condition can change quickly.", echo:"Well, that's a relief then."},
   {t:"Just come back to me in 2-3 days.",p:10,tr:-2,h:"Loyalty is no substitute for criteria",x:"With true warning signs the path leads to the doctor, not through the pharmacy.", echo:"Okay, then I'll come back on Friday."}]}}
];

TOPICS.kopfschmerzen_kind.steps_ar=[
 {mech:"comic",data:{kicker:"المشهد 1 · وصول الزبون",title:"أب يدخل الصيدلية ومعه ابنه",img:"assets/PCG_SCN_CUS001_A_ENTRANCE_v003.webp",cta:"تصرّف ←",
  bubbles:[{who:"الأب",txt:"مرحباً! ابني عمره 8 سنوات، وعنده صداع منذ عصر أمس."},{who:"الأب",txt:"أعطني من فضلك علبة <b>أسبرين</b>، فهو ينفعني دائماً!"}]}},
 {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS001_B_COUNTER_v003.webp",kicker:"قرار",title:"أسبرين لطفل عمره 8 سنوات؟",timeoutH:"انتهى الوقت",timeoutX:"نفد صبر الأب. الصحيح كان: أصحح المعلومة أولاً، ثم أسأل.",
  options:[
   {t:"طبعاً، علبة أسبرين. حالاً.",p:0,tr:-15,h:"خطأ خطير",x:"الأسبرين للأطفال تحت 12 سنة لا يكون إلا بوصفة طبية، وعند عدوى مع حرارة لا يكون إلا بوصفة وإذا لم تنفع الأدوية الأخرى، بسبب متلازمة راي: تلف نادر في الكبد والدماغ قد يهدد الحياة. وكونه بلا وصفة للكبار لا يعني أنه بلا خطر على الأطفال.", echo:"ممتاز، شكراً. سيرتاح الليلة أخيراً.", gefahr:true, schaden:"طفل في الثامنة أخذ الأسبرين دون أن يسأل أحد عن عدوى، مع خطر الإصابة بمتلازمة راي (Reye-Syndrom)."},
   {t:"الأسبرين لا يناسب الأطفال تحت 12 سنة. هل تسمح لي ببعض الأسئلة السريعة؟",p:25,tr:10,ok:true,h:"كشف الفخ",x:"صححتُ المعلومة العلمية (متلازمة راي) دون تعالٍ، ثم انتقلتُ مباشرة إلى الأسئلة المنظمة عن الحالة. هذا هو الصحيح تماماً.", echo:"حقاً؟ لم أكن أعرف. تفضّل اسأل، لكن بسرعة من فضلك."},
   {t:"خذ بدلاً منه شراب إيبوبروفين، فهو أفضل للأطفال. هل تحتاج شيئاً آخر؟",p:5,tr:-5,h:"الدواء صحيح، لكن الطريقة خاطئة",x:"الإيبوبروفين من المجموعة الصحيحة، لكن أن أنصح به لطفل دون أن أسأل سؤالاً واحداً هو عمل دون أي معلومة.", echo:"إيبوبروفين، حسناً. وكم يأخذ منه؟… لا يهم، الجرعة مكتوبة على العلبة."},
   {t:"لا أعطي الأطفال أي دواء أبداً، اذهبوا إلى طبيب الأطفال.",p:5,tr:-10,h:"رفض دون تفكير",x:"أغلب حالات الصداع عند الأطفال غير خطيرة. ومهمتي أن أميّز الخطير منها بالأسئلة.", echo:"طبيب الأطفال؟ من أجل صداع؟ لن أجد موعداً اليوم."}]}},
 {mech:"ask3",data:{scene:"assets/PCG_SCN_CUS001_C_OTS_v003.webp",kicker:"المشهد 2 · الأسئلة عن الحالة: ثلاثة أسئلة فقط",title:"الأب مستعجل. عندي وقت لثلاثة أسئلة فقط.",
  hint:"بقي لك {n} من الأسئلة. اختر الأسئلة التي تحسم الأمر فعلاً.",pick:3,
  okH:"الأسئلة المهمة",badH:"أسئلة ضائعة",
  expl:"ثلاثة أسئلة تحسم كل شيء هنا: علامات الخطر (حرارة، أو قيء، أو تيبس في الرقبة، أو سقوط)، ووزن الطفل، والأمراض المزمنة أو الأدوية الأخرى. فدون معرفة الوزن تصبح أي جرعة للطفل مجرد تخمين، ودون السؤال عن علامات الخطر لا أعرف أصلاً هل يجوز العلاج دون طبيب. أما النكهة المفضلة وضغط المدرسة فأسئلة لطيفة، لكنها لا تحمي الطفل من شيء.",
  questions:[
   {q:"هل عنده حرارة، أو قيء، أو تيبس في الرقبة؟ وهل سقط؟",a:"لا حرارة، قستُها. سقط؟ نعم، قبل يومين وهو يلعب. وتقيأ أحد الأولاد في الليل، أظنه الصغير.",val:25},
   {q:"كم يزن ابنك تقريباً؟",a:"نحو 30 كيلوغراماً في آخر زيارة للطبيب.",val:25},
   {q:"هل عنده حساسية، أو أمراض، أو يأخذ أدوية أخرى؟",a:"لا شيء من هذا. هو بصحة جيدة تماماً، ما عدا هذا الصداع.",val:25},
   {q:"متى بدأ الألم بالضبط؟",a:"أمس بعد الظهر، نحو الساعة الرابعة.",val:15},
   {q:"هل يشرب ما يكفي من الماء؟ وكم يقضي أمام الشاشة؟",a:"بصراحة يشرب قليلاً. ويجلس كثيراً على التابلت لأنها عطلة.",val:15},
   {q:"أين يؤلمه بالضبط؟",a:"في الأمام كما يقول، ويشير إلى جبهته.",val:10},
   {q:"هل عنده ضغط في المدرسة؟",a:"المدارس في عطلة الآن، فلا.",val:5},
   {q:"أي نكهة يحبها أكثر؟",a:"الفراولة؟ وهل هذا مهم؟",val:0}]}},
 {mech:"sort",data:{scene:"assets/PCG_CU_CUS001_P05_CU-TALK_v003.webp",kicker:"المشهد 3 · فرز علامات الخطر",title:"افحص كل معلومة ممكنة من الأب:",
  hint:"اضغط على البطاقة، ثم على الخانة المناسبة. صنّف البطاقات الست كلها.",flagLabel:"علامة خطر: اسأل عنها!",safeLabel:"غير مقلق، أو له تفسير",
  okH:"فرز صحيح",badH:"في الفرز أخطاء",
  expl:"هناك علامتان تستحقان الانتباه: القيء في الليل (هل هناك ضغط في الدماغ؟) والسقوط (هل أُصيب في رأسه؟). ويجب السؤال عنهما. فإذا سألتَ يوضح الأب: الذي تقيأ هو الأخ الأصغر (عنده التهاب معدة وأمعاء)، والسقوط كان على الركبة لا على الرأس، فتزول العلامتان. لكن من لا يسأل لا يعرف. أما «يشرب قليلاً جداً» فليست علامة خطر، لكنها مهمة: شجّعوه على الشرب، واذهبوا إلى الطبيب إذا قلّ البول أو ظهر خمول أو جفاف في الفم.",
  cards:[{t:"الألم بدأ أمس بعد الظهر",flag:false},{t:"لا حرارة (قيست اليوم)",flag:false},{t:"ساعات كل يوم على التابلت",flag:false},{t:"تقيأ أحد الأولاد في الليل",flag:true},{t:"يشرب قليلاً جداً",flag:false},{t:"سقط قبل يومين",flag:true}]}},
 {mech:"shelf",data:{kicker:"المشهد 4 · التوصية",title:"اختر من الرف، فالجرعة تُحسب حسب الوزن الذي سألتَ عنه:",
  boxes:[
   {n:"أسبرين 500",s:"أقراص",col:"#2E7D32",p:0,tr:-15,h:"الوقوع في الفخ",x:"الأسبرين تحت 12 سنة لا يكون إلا بوصفة، وعند عدوى مع حرارة لا يكون إلا إذا لم تنفع البدائل (متلازمة راي)، فلا يُصرف هنا مهما كان الوزن. وُضع على الرف عمداً.", echo:"أعرف هذا الدواء، آخذه دائماً. نصف قرص يكفيه، أليس كذلك؟", gefahr:true, schaden:"طفل وزنه 30 كغ عاد إلى البيت ومعه أسبرين 500، ومع عدوى مصحوبة بحرارة يهدّده خطر متلازمة راي (Reye-Syndrom)."},
   {n:"إيبوبروفين 2 %",s:"شراب أطفال",col:"#1565C0",ok:true,p:20,tr:12,h:"الاختيار الصحيح",x:"شكل مناسب لعمر الطفل. مثال وزن 30 kg: ‏10 ml من إيبوبروفين 2 % (200 mg) في الجرعة الواحدة، كل 6–8 ساعات، وبحد أقصى 4 مرات في اليوم، مع الطعام أو بعده. يُصرف مع حقنة القياس مع شرح طريقة استعمالها. والبديل الممكن مستحضر باراسيتامول للأطفال، وتُحسب جرعته أيضاً حسب الوزن.", echo:"شراب مع حقنة قياس، جيد. هذا على الأقل سيأخذه."},
   {n:"سوماتريبتان",s:"للشقيقة",col:"#6A1B9A",p:0,tr:-8,h:"ليس للأطفال",x:"أدوية التريبتان ليست للأطفال دون وصفة، والسوماتريبتان يحتاج إلى وصفة طبية، فليس خياراً هنا.", echo:"الشقيقة؟ ليست عنده، أليس كذلك؟", gefahr:true, schaden:"طفل في الثامنة أخذ دواء شقيقة للبالغين دون تشخيص ودون وصفة، وقد يسبّب له ضيقاً في الصدر والحلق ودواراً وتنميلاً، ويبقى سبب الصداع مجهولاً."},
   {n:"باراسيتامول 1000",s:"تحميلة (للكبار)",col:"#E65100",p:0,tr:-8,h:"جرعة للكبار",x:"1000 mg كثير جداً لطفل وزنه 30 kg. وتقسيم التحميلة؟ أبداً، لأن المادة الفعالة غير موزعة فيها بالتساوي.", echo:"تحاميل؟ أعطيه واحدة أم نصفاً؟", gefahr:true, schaden:"طفل وزنه 30 كغ أخذ تحاميل باراسيتامول 1000 mg، أي أكثر من ضعف الجرعة الواحدة، وتكرارها خطر على الكبد."},
   {n:"أقراص مص للحلق",s:"تعمل في الحلق فقط",col:"#00838F",p:0,tr:-3,h:"لمشكلة أخرى",x:"للصداع؟ الأب ينظر إليّ مستغرباً.", echo:"أقراص للحلق؟ عنده صداع، لا ألم في الحلق."},
   {n:"فيتامين C",s:"فوّار",col:"#F9A825",p:0,tr:-3,h:"لا فائدة منه",x:"لا يوجد دليل علمي على أنه يعالج الصداع.", echo:"فيتامين C؟ للصداع؟"}]}},
 {mech:"truefalse",data:{scene:"assets/PCG_CU_CUS001_P05_CU-TALK_v003.webp",kicker:"المشهد 5 · أسئلة سريعة",title:"الأب يسأل بسرعة. هل الجملة صحيحة أم خاطئة؟",
  trueLabel:"صحيحة",falseLabel:"خاطئة",
  okH:"إجابات سريعة صحيحة",badH:"بعض المعلومات الخاطئة",
  expl:"أكثر المعلومات الخاطئة انتشاراً عن مسكنات الأطفال: أن الجرعة تُحسب بالعمر، وهي تُحسب بالوزن؛ وأن الإيبوبروفين يؤخذ على معدة فارغة، وهو يؤخذ مع الطعام أو بعده؛ وأن تحميلة الكبار يمكن تقسيمها، وهذا لا يجوز أبداً. والصحيح أيضاً: الجرعة حسب الوزن مكتوبة على العلبة، والإيبوبروفين يخفف الالتهاب إضافة إلى الألم، والصداع الذي يوقظ الطفل في الليل يحتاج دائماً إلى فحص الطبيب.",
  items:[{t:"جرعة الطفل تُحسب حسب عمره، لا حسب وزنه.",ok:false,why:"العكس هو الصحيح: الوزن هو الأساس. فطفلان عمرهما 8 سنوات قد يزن أحدهما 22 kg والآخر 35 kg."},
   {t:"الجرعة حسب الوزن مكتوبة على العلبة.",ok:true,why:"لذلك أنظر مع الأب إلى العلبة، وأريه حقنة القياس."},
   {t:"الأفضل أن يؤخذ الإيبوبروفين على معدة فارغة.",ok:false,why:"لا، بل مع الطعام أو بعده، فهذا يحمي جدار المعدة."},
   {t:"يجوز قطع تحميلة الكبار إلى نصفين بحذر.",ok:false,why:"أبداً. المادة الفعالة غير موزعة فيها بالتساوي، فلا نعرف كم أخذ الطفل."},
   {t:"الإيبوبروفين يخفف الالتهاب أيضاً، بخلاف الباراسيتامول.",ok:true,why:"فرق مهم عند اختيار الدواء."},
   {t:"الصداع الذي يوقظ الطفل في الليل ليس خطيراً.",ok:false,why:"بالعكس: استيقاظ الطفل من الألم في الليل علامة خطر، ويحتاج إلى فحص الطبيب."}]}},
 
 {mech:"mcq",data:{scene:"assets/PCG_CU_CUS001_P04_CU-NEUTRAL_v003.webp",kicker:"المشهد 6 · الختام",title:"«متى نعرف أننا يجب أن نذهب إلى الطبيب؟»",
  options:[
   {t:"إذا اتضحت نقاط اليوم، فالقاعدة هي: اذهبوا فوراً إلى الطبيب إذا ظهرت حرارة مع تيبس في الرقبة، أو قيء يتكرر، أو تغير في الوعي أو التصرفات، أو إذا أُصيب في رأسه. وكذلك إذا استمر الألم بعد يومين أو ثلاثة، أو اشتد، أو أيقظه من النوم.",p:25,tr:12,ok:true,h:"ختام ممتاز",x:"نوعان من العلامات: علامات الطوارئ (اذهبوا فوراً) وعلامات المتابعة (بعد يومين أو ثلاثة). والاستيقاظ في الليل بسبب الصداع هو العلامة التي ينساها كثيرون عند الأطفال.", echo:"جيد، سأكتبها: تيبس الرقبة، القيء، تغيّر تصرفه، السقوط. وإذا استيقظ ليلاً."},
   {t:"إذا ساءت حالته فاذهبوا إلى الطبيب.",p:5,tr:-4,h:"كلام غير واضح",x:"ماذا تعني «ساءت» لشخص غير مختص؟ دون علامات واضحة سيتنقل الأب بين الخوف الزائد والإهمال.", echo:"ساءت… وكيف أعرف ذلك بالضبط؟"},
   {t:"لا داعي، فالأسئلة لم تكشف شيئاً.",p:0,tr:-8,h:"طمأنة في غير مكانها",x:"ما رأيته اليوم لا يضمن ما سيحدث غداً. وحالة الأطفال تتغير بسرعة.", echo:"إذن اطمأننت."},
   {t:"ارجعوا إليّ فقط بعد يومين أو ثلاثة.",p:10,tr:-2,h:"الثقة بالصيدلية لا تغني عن علامات واضحة",x:"إذا ظهرت علامات خطر حقيقية فالطريق إلى الطبيب مباشرة، لا عبر الصيدلية.", echo:"حسناً، سأمرّ عليك يوم الجمعة."}]}}
];
