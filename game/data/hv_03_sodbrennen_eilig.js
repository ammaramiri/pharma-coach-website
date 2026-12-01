/* =====================================================================
   Falldaten · sodbrennen_eilig
   Ausgelagert aus game/index.html am 12.11.2026 (Technik: Daten-Split).
   Inhalt woertlich uebernommen, nur Bildendungen .jpg/.png -> .webp.
   Geladen erst beim Start des Falls durch levelDaten(); der Stummel in
   index.html traegt nur Titel, Persona, Banner und src.
===================================================================== */
TOPICS.sodbrennen_eilig = {
  de:"Sodbrennen", en:"Heartburn", ar:"حرقة المعدة",
  persona:"eilig",
  banner:"assets/PCG_CARD_CUS003_v003.webp",
  steps:[
   {mech:"comic",data:{kicker:"Szene 1 · Der Kunde kommt",title:"Ein Mann eilt herein – Jacke offen, Blick zur Tür zurück",img:"assets/PCG_SCN_CUS003_A_ENTRANCE_v003.webp",cta:"Reagieren →",
    bubbles:[{who:"Kunde",txt:"Schnell bitte – <b>Sodbrennen</b>, seit Tagen jeden Abend. Ich muss in fünf Minuten weiter."},{who:"Kunde",txt:"Geben Sie mir einfach <b>das Stärkste</b>, was Sie haben."}]}},
   {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS003_B_COUNTER_v003.webp",kicker:"Entscheidung",title:"Der Eilige will das Stärkste – sofort. Deine Reaktion?",timeoutH:"Zeit abgelaufen",timeoutX:"Er dreht sich demonstrativ zur Tür. Richtig wäre gewesen: Tempo zusagen, Führung behalten.",
    options:[
     {t:"Kommt sofort – hier, ein Protonenpumpenhemmer.",p:5,tr:-3,h:"Schnell, aber blind",x:"Tempo ersetzt keine Triage. Ohne eine einzige Frage weißt du nicht, ob Selbstmedikation überhaupt vertretbar ist."},
     {t:"Geht ganz schnell: Zwei gezielte Fragen, dann haben Sie in einer Minute genau das Richtige.",p:25,tr:10,ok:true,h:"Führung + Tempo",x:"Du nimmst sein Zeitlimit ernst UND behältst die fachliche Kontrolle. Genau die Sprache, die dieser Kundentyp versteht."},
     {t:"Dafür brauche ich erst eine ausführliche Anamnese – etwa zehn Minuten.",p:5,tr:-12,h:"Kunde verloren",x:"Fachlich gemeint, kommunikativ tödlich. Der Eilige ist zur Tür raus, bevor du zu Ende gesprochen hast."},
     {t:"Dann nehmen Sie irgendein Antazidum aus dem Regal da drüben.",p:0,tr:-8,h:"Beratung abgegeben",x:"Du delegierst deine Kernaufgabe an ein Regal. Das ist Abverkauf, keine Beratung."}]}},
   {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS003_C_OTS_v003.webp",kicker:"Turbo-Anamnese",title:"Zeit für EINE Frage zuerst. Welche?",timeoutH:"Zeit abgelaufen",timeoutX:"Zu langsam für den Eiligen. Richtig wäre gewesen: vier Alarmzeichen in einer Frage.",
    options:[
     {t:"Haben Sie Schluckbeschwerden, Blut im Stuhl, ungewollten Gewichtsverlust – oder die Beschwerden seit mehr als zwei Wochen täglich?",p:25,tr:10,ok:true,h:"Red Flags im Paket",x:"Eine Frage, vier Alarmzeichen – maximale Sicherheit pro Sekunde. Er verneint alles: seit fünf Tagen, nach späten Geschäftsessen, viel Kaffee, Stress. Selbstmedikation vertretbar."},
     {t:"Was genau haben Sie zuletzt gegessen?",p:5,tr:0,h:"Nebenschauplatz",x:"Auslöser sind interessant – aber erst NACH dem Ausschluss der Alarmzeichen."},
     {t:"Nehmen Sie regelmäßig Schmerzmittel wie Ibuprofen oder ASS?",p:15,tr:3,h:"Gut, aber zweite Priorität",x:"NSAR sind ein relevanter Ulkus-Faktor – doch die Red Flags kommen zuerst. Er verneint übrigens."},
     {t:"Möchten Sie lieber Tabletten oder Kautabletten?",p:0,tr:-6,h:"Produktfrage vor Sicherheit",x:"Du planst die Abgabe, bevor du weißt, ob abgegeben werden darf."}]}},
 {mech:"shelf",data:{kicker:"Szene 2 · Die Empfehlung",title:"Seit 5 Tagen abendlich, keine Red Flags, kein NSAR. Griff ins Regal:",
    boxes:[
     {n:"Omeprazol 20",s:"OTC, max. 14 Tage",col:"#1565C0",ok:true,p:20,tr:12,h:"Richtiger Griff",x:"Bei mehrtägigem, wiederkehrendem Sodbrennen ist der OTC-PPI erste Wahl: 1x täglich morgens nüchtern, maximal 14 Tage ohne Arzt."},
     {n:"Antazida",s:"Kautabletten",col:"#2E7D32",p:12,tr:4,h:"Schnell, aber kurz",x:"Wirkt in Minuten – gut für den Akutmoment, bei täglichen Beschwerden seit fünf Tagen aber zu kurz gedacht. Als Ergänzung ok."},
     {n:"Omeprazol 40",s:"hochdosiert",col:"#E65100",p:0,tr:-8,h:"Nicht ohne Rezept",x:"Die 40-mg-Stärke ist verschreibungspflichtig. Das Stärkste hat in der Selbstmedikation Grenzen."},
     {n:"Pfefferminz",s:"Dragees",col:"#00838F",p:0,tr:-6,h:"Verschlimmert es",x:"Pfefferminzöl senkt den Tonus des unteren Ösophagussphinkters – der Reflux wird schlimmer. Beliebte Laienfalle."},
     {n:"Natron",s:"Hausmittel-Pulver",col:"#F9A825",p:0,tr:-4,h:"Von gestern",x:"Säure-Rebound und CO2-Bildung – überholtes Hausmittel."},
     {n:"Ibuprofen 400",s:"Tabletten",col:"#6A1B9A",p:0,tr:-8,h:"Kontraproduktiv",x:"NSAR reizen die Magenschleimhaut – bei Sodbrennen genau die falsche Richtung."}]}},
   {mech:"sequence",data:{scene:"assets/PCG_SCN_CUS003_C_OTS_v003.webp",kicker:"Szene 3 · Die Einnahme ordnen",title:"Bring die Anwendung des PPI in die richtige Reihenfolge:",hint:"Tippe die Schritte in der Reihenfolge an, in der sie ablaufen.",okH:"Einnahme sitzt",badH:"Reihenfolge durcheinander",expl:"Der PPI wird morgens vor dem Frühstück eingenommen, weil er nur an aktiven Protonenpumpen wirkt – die werden durch die erste Mahlzeit aktiviert. Danach folgt die Wirkung über Tage, nicht Minuten. Und die Vierzehn-Tage-Grenze steht am Ende: wer sie überschreitet, gehört zum Arzt.",steps:["Morgens nüchtern, 30 Minuten vor dem Frühstück einnehmen","Kapsel unzerkaut mit Wasser schlucken","Volle Wirkung erst nach 2-3 Tagen erwarten","Auslöser reduzieren: späte Mahlzeiten, Kaffee, Alkohol","Nach 14 Tagen ohne Besserung zum Arzt"]}},
   {mech:"truefalse",data:{scene:"assets/PCG_CU_CUS003_P05_CU-TALK_v003.webp",kicker:"Szene 4 · Schnellrunde · Tempo",title:"Er hat noch zwei Minuten. Richtig oder falsch?",trueLabel:"Richtig",falseLabel:"Falsch",okH:"Schnellrunde gemeistert",badH:"Ein paar Irrtümer",expl:"Die klassischen Sodbrennen-Irrtümer: Milch puffert nur kurz und regt danach die Säureproduktion an, Pfefferminze entspannt den unteren Ösophagussphinkter und verschlimmert den Reflux, und ein PPI wirkt nicht sofort. Richtig sind: Antazida wirken in Minuten, spätes Essen ist ein Hauptauslöser, und eine erhöhte Oberkörperlage hilft nachts messbar.",items:[{t:"Ein Glas Milch ist gut gegen Sodbrennen.",ok:false,why:"Puffert kurz, regt danach die Säureproduktion an."},{t:"Pfefferminztee beruhigt den Magen bei Reflux.",ok:false,why:"Pfefferminzöl senkt den Sphinktertonus – der Reflux wird schlimmer."},{t:"Antazida wirken innerhalb weniger Minuten.",ok:true,why:"Deshalb sind sie für den Akutmoment sinnvoll, nicht für die Dauertherapie."},{t:"Ein PPI wirkt sofort nach der ersten Tablette.",ok:false,why:"Die volle Wirkung baut sich über 2-3 Tage auf."},{t:"Späte Mahlzeiten sind ein Hauptauslöser.",ok:true,why:"Deshalb: letzte Mahlzeit 3 Stunden vor dem Hinlegen."},{t:"Mit erhöhtem Oberkörper zu schlafen bringt nichts.",ok:false,why:"Erhöhte Lage reduziert nächtlichen Reflux messbar."}]}},
 {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS003_D_HANDOVER_v003.webp",kicker:"Szene 5 · Abschluss",title:"„Und wann muss ich damit zum Arzt?“",
    options:[
     {t:"Sofort bei Schluckbeschwerden, Blut oder schwarzem Stuhl, ungewolltem Gewichtsverlust. Und: wenn es nach 14 Tagen PPI nicht weg ist – oder Beschwerden neu auftreten und Sie über 55 sind.",p:25,tr:12,ok:true,h:"Sicherheit im Eilige-Format",x:"Alle relevanten Kriterien in fünfzehn Sekunden, plus der 14-Tage-Deckel des OTC-PPI. Er speichert es auf dem Weg zur Tür."},
     {t:"Wenn es nicht besser wird, kommen Sie einfach wieder.",p:5,tr:-4,h:"Zu vage",x:"Ohne konkrete Kriterien weiß er nicht, worauf er achten soll."},
     {t:"Gar nicht – das reguliert der Magen von allein.",p:0,tr:-8,h:"Falsche Sicherheit",x:"Anhaltendes Sodbrennen kann eine Refluxkrankheit oder Schlimmeres maskieren."},
     {t:"Lesen Sie einfach die Packungsbeilage.",p:5,tr:-6,h:"Delegiert",x:"Die liest er nie – das wisst ihr beide."}]}}
  ],
  badges:[
   {icon:"⚡",de:"Tempo-Berater",en:"Speed Advisor",ar:"مستشار سريع",cond:function(s){return s.step1>=25;}},
   {icon:"🎯",de:"Eine-Frage-Meister",en:"One-Question Master",ar:"خبير السؤال الواحد",cond:function(s){return s.step2>=25;}},
   {icon:"🚩",de:"Red-Flag-Scanner",en:"Red-Flag Scanner",ar:"كاشف علامات الخطر",cond:function(){return true;}},
   {icon:"🤝",de:"Vertrauensperson",en:"Trusted Advisor",ar:"محل الثقة",cond:function(s){return s.trust>=70;}}
  ]
};

TOPICS.sodbrennen_eilig.steps_en=[
 {mech:"comic",data:{kicker:"Scene 1 · The customer arrives",title:"A man rushes in – jacket open, glancing back at the door",img:"assets/PCG_SCN_CUS003_A_ENTRANCE_v003.webp",cta:"React →",
  bubbles:[{who:"Customer",txt:"Quick please – <b>heartburn</b>, every evening for days. I have to leave in five minutes."},{who:"Customer",txt:"Just give me <b>the strongest thing</b> you have."}]}},
 {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS003_B_COUNTER_v003.webp",kicker:"Decision",title:"He wants the strongest thing – now. Your reaction?",timeoutH:"Time's up",timeoutX:"He turns pointedly towards the door. The right move: promise speed, keep the lead.",
  options:[
   {t:"Coming right up – here, a proton pump inhibitor.",p:5,tr:-3,h:"Fast but blind",x:"Speed is no substitute for triage. Without a single question you don't even know if self-medication is acceptable."},
   {t:"Super quick: two targeted questions, and in one minute you'll have exactly the right thing.",p:25,tr:10,ok:true,h:"Lead + speed",x:"You take his time limit seriously AND keep professional control. Exactly the language this customer type understands."},
   {t:"First I need a thorough history – about ten minutes.",p:5,tr:-12,h:"Customer lost",x:"Professionally meant, communicatively fatal. He's out the door before you finish the sentence."},
   {t:"Then just grab any antacid from that shelf over there.",p:0,tr:-8,h:"Counselling abandoned",x:"You delegate your core duty to a shelf. That's just selling, not counselling."}]}},
 {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS003_C_OTS_v003.webp",kicker:"Turbo history",title:"Time for ONE question first. Which?",timeoutH:"Time's up",timeoutX:"Too slow for this one. The right move: four alarm signs in one question.",
  options:[
   {t:"Any trouble swallowing, blood in the stool, unintended weight loss – or daily symptoms for more than two weeks?",p:25,tr:10,ok:true,h:"Red flags bundled",x:"One question, four alarm signs – maximum safety per second. He says no to all of them: five days, after late business dinners, lots of coffee, stress. Self-medication acceptable."},
   {t:"What exactly did you eat last?",p:5,tr:0,h:"Side issue",x:"Triggers are interesting – but only AFTER ruling out the alarm signs."},
   {t:"Do you regularly take painkillers like ibuprofen or ASA?",p:15,tr:3,h:"Good, but second priority",x:"NSAIDs are a relevant ulcer factor – but red flags come first. He says no, by the way."},
   {t:"Would you prefer tablets or chewables?",p:0,tr:-6,h:"Product before safety",x:"You plan the sale before knowing whether selling is allowed."}]}},
 {mech:"shelf",data:{kicker:"Scene 2 · The recommendation",title:"Five evenings in a row, no red flags, no NSAIDs. Pick from the shelf:",
  boxes:[
   {n:"Omeprazole 20",s:"OTC, max 14 days",col:"#1565C0",ok:true,p:20,tr:12,h:"Right pick",x:"For recurring multi-day heartburn the OTC PPI is first choice: once daily, morning, empty stomach, max 14 days without a doctor."},
   {n:"Antacid",s:"chewables",col:"#2E7D32",p:12,tr:4,h:"Fast but short",x:"Works in minutes – fine for the acute moment, but not enough for symptoms every evening for five days. Fine as an add-on."},
   {n:"Omeprazole 40",s:"high dose",col:"#E65100",p:0,tr:-8,h:"Not without prescription",x:"The 40 mg strength is prescription-only. Even \"the strongest\" has limits in self-medication."},
   {n:"Peppermint",s:"dragees",col:"#00838F",p:0,tr:-6,h:"Makes it worse",x:"Peppermint oil lowers the pressure of the lower oesophageal sphincter – reflux worsens. A common lay misconception."},
   {n:"Baking soda",s:"home remedy",col:"#F9A825",p:0,tr:-4,h:"Outdated",x:"Acid rebound and CO2 formation – an outdated home remedy."},
   {n:"Ibuprofen 400",s:"tablets",col:"#6A1B9A",p:0,tr:-8,h:"Counterproductive",x:"NSAIDs irritate the gastric mucosa – exactly the wrong direction for heartburn."}]}},
 {mech:"sequence",data:{scene:"assets/PCG_SCN_CUS003_C_OTS_v003.webp",kicker:"Scene 3 · Order the intake",title:"Put the PPI regimen in the correct order:",hint:"Tap the steps in the order they happen.",okH:"Regimen correct",badH:"Order muddled",expl:"The PPI is taken in the morning before breakfast because it only acts on active proton pumps – and these are activated by the first meal. The effect then builds over days, not minutes. And the fourteen-day limit comes last: anyone who goes beyond it needs to see a doctor.",steps:["Take in the morning, 30 minutes before breakfast","Swallow the capsule whole with water","Expect the full effect only after 2–3 days","Reduce triggers: late meals, coffee, alcohol","See a doctor if no improvement after 14 days"]}},
 {mech:"truefalse",data:{scene:"assets/PCG_CU_CUS003_P05_CU-TALK_v003.webp",kicker:"Scene 4 · Rapid round · pace",title:"He has two minutes left. True or false?",trueLabel:"True",falseLabel:"False",okH:"Rapid round mastered",badH:"A few misconceptions",expl:"The classic heartburn misconceptions: milk buffers only briefly and then stimulates acid production, peppermint relaxes the lower oesophageal sphincter and worsens reflux, and a PPI does not work immediately. Correct: antacids work within minutes, late meals are a main trigger, and sleeping with the upper body raised measurably helps.",items:[{t:"A glass of milk is good against heartburn.",ok:false,why:"Buffers briefly, then stimulates acid production."},{t:"Peppermint tea soothes the stomach in reflux.",ok:false,why:"Peppermint oil lowers sphincter tone – reflux worsens."},{t:"Antacids work within a few minutes.",ok:true,why:"Which is why they suit the acute moment, not long-term therapy."},{t:"A PPI works immediately after the first tablet.",ok:false,why:"The full effect builds up over 2–3 days."},{t:"Late meals are a main trigger.",ok:true,why:"Hence: last meal 3 hours before lying down."},{t:"Sleeping with the upper body raised achieves nothing.",ok:false,why:"An elevated position measurably reduces nocturnal reflux."}]}},
 {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS003_D_HANDOVER_v003.webp",kicker:"Scene 5 · Closing",title:"\u201cAnd when do I need a doctor for this?\u201d",
  options:[
   {t:"Immediately for trouble swallowing, blood or black stool, unintended weight loss. And: if it's not gone after 14 days of PPI – or symptoms are new and you're over 55.",p:25,tr:12,ok:true,h:"Safety in express format",x:"All relevant criteria in fifteen seconds, plus the 14-day cap of the OTC PPI. He memorises it on his way out."},
   {t:"If it doesn't get better, just come back.",p:5,tr:-4,h:"Too vague",x:"Without concrete criteria he doesn't know what to watch for."},
   {t:"You don't – the stomach sorts itself out.",p:0,tr:-8,h:"False reassurance",x:"Persistent heartburn can mask reflux disease or worse."},
   {t:"Just read the package leaflet.",p:5,tr:-6,h:"Delegated",x:"He'll never read it – you both know that."}]}}
];

TOPICS.sodbrennen_eilig.steps_ar=[
 {mech:"comic",data:{kicker:"المشهد 1 · وصول الزبون",title:"رجل يدخل مسرعاً، سترته مفتوحة، وعينه على الباب",img:"assets/PCG_SCN_CUS003_A_ENTRANCE_v003.webp",cta:"تصرّف ←",
  bubbles:[{who:"الزبون",txt:"بسرعة من فضلك. عندي <b>حرقة في المعدة</b> كل مساء منذ أيام، ويجب أن أخرج بعد خمس دقائق."},{who:"الزبون",txt:"أعطني <b>أقوى دواء عندك</b> فقط."}]}},
 {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS003_B_COUNTER_v003.webp",kicker:"قرار",title:"يريد أقوى دواء، وفوراً. ماذا أقول له؟",timeoutH:"انتهى الوقت",timeoutX:"يلتفت إلى الباب ليُظهر استعجاله. الصحيح كان: أعده بالسرعة، وأبقى أنا من يقود الحديث.",
  options:[
   {t:"حاضر فوراً، تفضل: دواء يمنع إفراز الحمض (مثبط مضخة البروتون).",p:5,tr:-3,h:"سريع، لكن دون أي معلومة",x:"السرعة لا تغني عن الأسئلة المهمة. دون سؤال واحد لا أعرف أصلاً هل يجوز علاجه دون طبيب."},
   {t:"بسرعة تماماً: سؤالان محددان، وخلال دقيقة يكون معك الدواء المناسب بالضبط.",p:25,tr:10,ok:true,h:"قيادة وسرعة معاً",x:"احترمتُ وقته، وبقيتُ أنا من يقود الحديث بخبرتي. وهذه بالضبط اللغة التي يفهمها هذا النوع من الزبائن."},
   {t:"أحتاج أولاً أن أسألك أسئلة مفصلة عن حالتك، نحو عشر دقائق.",p:5,tr:-12,h:"خسرتُ الزبون",x:"صحيح مهنياً، لكنه كارثي في التواصل. سيخرج من الباب قبل أن أنهي جملتي."},
   {t:"خذ أي دواء ضد الحموضة من ذلك الرف.",p:0,tr:-8,h:"تخلٍّ عن النصيحة",x:"تركتُ عملي الأساسي للرف. هذا بيع، وليس عمل صيدلي."}]}},
 {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS003_C_OTS_v003.webp",kicker:"أسئلة سريعة عن الحالة",title:"وقته يكفي لسؤال واحد في البداية. أي سؤال أختار؟",timeoutH:"انتهى الوقت",timeoutX:"كنتُ أبطأ مما يحتمل. الصحيح كان: أربع علامات خطر في سؤال واحد.",
  options:[
   {t:"هل تجد صعوبة في البلع، أو دماً في البراز، أو نقص وزن دون سبب؟ أو هل الأعراض كل يوم منذ أكثر من أسبوعين؟",p:25,tr:10,ok:true,h:"علامات الخطر كلها في سؤال واحد",x:"سؤال واحد فيه أربع علامات خطر: أكبر قدر من الأمان في أقل وقت. يجيب بالنفي عنها كلها: الأعراض منذ خمسة أيام، وسببها عشاء العمل المتأخر، والقهوة الكثيرة، والتوتر. فيجوز علاجه دون طبيب."},
   {t:"ماذا أكلت آخر مرة بالضبط؟",p:5,tr:0,h:"سؤال جانبي",x:"أسباب الحرقة مهمة، لكن بعد أن أستبعد علامات الخطر."},
   {t:"هل تأخذ مسكنات بانتظام، مثل الإيبوبروفين أو الأسبرين؟",p:15,tr:3,h:"سؤال جيد، لكنه ليس الأهم الآن",x:"مسكنات الالتهاب سبب مهم لقرحة المعدة، لكن علامات الخطر أولاً. وهو بالمناسبة لا يأخذ أياً منها."},
   {t:"هل تفضل أقراصاً عادية أم أقراصاً للمضغ؟",p:0,tr:-6,h:"سؤال عن الدواء قبل سؤال الأمان",x:"أفكر في البيع قبل أن أعرف هل يجوز البيع أصلاً."}]}},
 {mech:"shelf",data:{kicker:"المشهد 2 · التوصية",title:"خمسة أيام متتالية في المساء، ولا علامات خطر، ولا مسكنات التهاب. اختر من الرف:",
  boxes:[
   {n:"أوميبرازول 20",s:"دون وصفة، حتى 14 يوماً",col:"#1565C0",ok:true,p:20,tr:12,h:"الاختيار الصحيح",x:"إذا تكررت الحرقة عدة أيام، فدواء مثبط مضخة البروتون دون وصفة هو الخيار الأول: مرة واحدة صباحاً على معدة فارغة، و14 يوماً على الأكثر دون طبيب."},
   {n:"دواء ضد الحموضة (Antazidum)",s:"أقراص للمضغ",col:"#2E7D32",p:12,tr:4,h:"سريع، لكن مفعوله قصير",x:"يعمل خلال دقائق، وهو جيد للحظة الألم، لكنه لا يكفي لحرقة تتكرر كل مساء منذ خمسة أيام. يمكن إعطاؤه إضافة إلى العلاج."},
   {n:"أوميبرازول 40",s:"تركيز عالٍ",col:"#E65100",p:0,tr:-8,h:"يحتاج إلى وصفة",x:"تركيز 40 mg لا يُصرف إلا بوصفة. و«الأقوى» له حدود في العلاج دون طبيب."},
   {n:"نعناع",s:"حبوب ملبسة",col:"#00838F",p:0,tr:-6,h:"يزيد الحرقة",x:"زيت النعناع يُرخي الصمام بين المريء والمعدة، فيزيد رجوع الحمض. وهذا خطأ شائع عند الناس."},
   {n:"بيكربونات الصودا",s:"وصفة منزلية",col:"#F9A825",p:0,tr:-4,h:"طريقة قديمة",x:"تسبب ارتداد الحمض بعدها، وتطلق غازاً في المعدة. وصفة منزلية لم تعد مناسبة."},
   {n:"إيبوبروفين 400",s:"أقراص",col:"#6A1B9A",p:0,tr:-8,h:"عكس المطلوب",x:"مسكنات الالتهاب تهيج جدار المعدة، فهي عكس المطلوب تماماً مع الحرقة."}]}},
 {mech:"sequence",data:{scene:"assets/PCG_SCN_CUS003_C_OTS_v003.webp",kicker:"المشهد 3 · رتّب طريقة الاستعمال",title:"رتّب خطوات استعمال دواء مثبط مضخة البروتون:",hint:"اضغط على الخطوات بالترتيب الذي تحدث به.",okH:"الترتيب صحيح",badH:"الترتيب خاطئ",expl:"يؤخذ الدواء صباحاً قبل الفطور، لأنه لا يعمل إلا على المضخات النشطة، وهي تنشط مع أول وجبة. ثم يزداد مفعوله على مدى أيام، لا دقائق. وفي النهاية حد الأربعة عشر يوماً: من تجاوزه دون تحسن يجب أن يذهب إلى الطبيب.",steps:["يؤخذ صباحاً، قبل الفطور بثلاثين دقيقة","تُبلع الكبسولة كاملة مع الماء","المفعول الكامل بعد يومين أو ثلاثة","التقليل من الأسباب: الأكل المتأخر، والقهوة، والكحول","الذهاب إلى الطبيب إذا لم يتحسن خلال 14 يوماً"]}},
 {mech:"truefalse",data:{scene:"assets/PCG_CU_CUS003_P05_CU-TALK_v003.webp",kicker:"المشهد 4 · أسئلة سريعة",title:"بقيت له دقيقتان. هل الجملة صحيحة أم خاطئة؟",trueLabel:"صحيحة",falseLabel:"خاطئة",okH:"أجبتُ على الأسئلة السريعة كلها",badH:"بعض المعلومات الخاطئة",expl:"أشهر المعلومات الخاطئة عن حرقة المعدة: الحليب يخفف الحموضة لوقت قصير، ثم يزيد إفرازها. والنعناع يرخي الصمام بين المريء والمعدة فيزيد رجوع الحمض. ودواء مثبط المضخة لا يعمل فوراً. أما الصحيح: أدوية الحموضة تعمل خلال دقائق، والأكل المتأخر سبب رئيسي، ورفع الرأس والصدر أثناء النوم يساعد فعلاً.",items:[{t:"كوب حليب يفيد ضد حرقة المعدة.",ok:false,why:"يخفف الحموضة لوقت قصير، ثم يزيد إفراز الحمض."},{t:"شاي النعناع يهدئ المعدة عند رجوع الحمض.",ok:false,why:"زيت النعناع يرخي الصمام بين المريء والمعدة، فيزيد رجوع الحمض."},{t:"أدوية الحموضة تعمل خلال دقائق قليلة.",ok:true,why:"ولهذا تناسب لحظة الألم، لا العلاج لمدة طويلة."},{t:"دواء مثبط المضخة يعمل فوراً بعد أول قرص.",ok:false,why:"المفعول الكامل يزداد خلال يومين أو ثلاثة."},{t:"الأكل المتأخر سبب رئيسي للحرقة.",ok:true,why:"لذلك: آخر وجبة قبل النوم بثلاث ساعات."},{t:"رفع الرأس والصدر أثناء النوم لا يفيد.",ok:false,why:"رفع الجزء العلوي من الجسم يقلل رجوع الحمض في الليل بشكل واضح."}]}},
 {mech:"mcq",data:{scene:"assets/PCG_SCN_CUS003_D_HANDOVER_v003.webp",kicker:"المشهد 5 · الختام",title:"«ومتى يجب أن أذهب إلى الطبيب بسببها؟»",
  options:[
   {t:"فوراً إذا ظهرت: صعوبة في البلع، أو دم، أو براز أسود، أو نقص وزن دون سبب. وكذلك إذا لم تزل بعد 14 يوماً من الدواء، أو إذا ظهرت لأول مرة وعمرك فوق 55 سنة.",p:25,tr:12,ok:true,h:"الأمان بطريقة تناسب المستعجل",x:"كل العلامات المهمة في خمس عشرة ثانية، مع حد الـ14 يوماً للدواء. سيتذكرها وهو في طريقه إلى الباب."},
   {t:"إذا لم تتحسن فارجع إلينا فقط.",p:5,tr:-4,h:"كلام غير واضح",x:"دون علامات واضحة لا يعرف ماذا يراقب."},
   {t:"لا داعي، المعدة تصلح نفسها بنفسها.",p:0,tr:-8,h:"طمأنة في غير مكانها",x:"الحرقة المستمرة قد يكون وراءها مرض ارتجاع، أو ما هو أخطر."},
   {t:"اقرأ النشرة الداخلية فقط.",p:5,tr:-6,h:"تحميله المسؤولية",x:"لن يقرأها أبداً، وكلانا يعرف ذلك."}]}}
];
