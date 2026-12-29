/* Rechtsstand und Gueltigkeit (U-207): fachlich geprueft am 26.12.2026 laut FALL_HV_42, Fachlicher Kern. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_42_mg_zahnfleisch"]={rechtsstand:"2026-12-26",gueltigBis:"2028-12-31"};
/* Quellen (aus FALL_HV_42, Fachlicher Kern):
   - Barmer
   - Apotheken Umschau
   - Gebrauchsinformation (apotheken.de, patienteninfo-service.de), Beipackzettel (Apotheken Umschau)
   - Produktangaben dm.de, aponet.de
*/
/* =====================================================================
   HV-TISCH · CUS042 · mg_zahnfleisch · Der Konditor
   Zahnfleischentzündung: die blutende Stelle weiter sanft putzen,
   Putzen am Modell (Mechanik putzen, js/putz_engine.js), Chlorhexidin
   höchstens drei Wochen, kein ASS, Zahnarzttermin.
   Inhalt: 02_Fallsammlungen/FALL_HV_42_zahnfleisch_v1.md, von Ammar
   abgenommen (26.12.2026). Wortgetreu übernommen, nur Felder umgesetzt.
   Punkte: ask3 40 · gespraech 45 · putzen 30 · shelf 50 · gespraech 35 = 200.
   Gefahr: S3 C, S5 Packung 4 (Aspirin), S6 C.
   Situation (Text unter dem Bild) steht im Feld hint. Comics: Bildfolge
   im Takt der Sprechblasen.
   PCG42_STATIONEN: Lage der Zähne und Messpunkte je Station (Einheiten
   0 bis 1000 auf der Leinwand), dazu die Bilder. Nach Eingang der
   Bilder werden die Werte hier angepasst, nicht im Motor.
===================================================================== */

var HV42_IMG = {
  a:"assets/PCG_SCN_CUS042_A_ENTRANCE_v001.webp",
  b:"assets/PCG_SCN_CUS042_B_COUNTER_v001.webp",
  c:"assets/PCG_SCN_CUS042_C_WASCHBECKEN_v001.webp",
  d:"assets/PCG_SCN_CUS042_D_MODELL_v001.webp",
  e:"assets/PCG_SCN_CUS042_E_REGAL_v001.webp",
  f:"assets/PCG_SCN_CUS042_F_STAPEL_v001.webp",
  g:"assets/PCG_SCN_CUS042_G_NACHT_BAD_v001.webp",
  h:"assets/PCG_SCN_CUS042_H_TORTE_v001.webp",
  i:"assets/PCG_SCN_CUS042_I_ZAHNTORTE_v001.webp",
  buerste:"assets/PCG_DET_CUS042_01_BUERSTE_ALT_v001.webp",
  kal:"assets/PCG_DET_CUS042_02_KALENDER_v001.webp",
  tel:"assets/PCG_DET_CUS042_03_TELEFON_v001.webp",
  zahn:"assets/PCG_DET_CUS042_04_ZAHN_v001.webp",
  brush:"assets/PCG_PUTZ_CUS042_BRUSH_v001.webp",
  gapbrush:"assets/PCG_PUTZ_CUS042_GAPBRUSH_v001.webp",
  neutral:"assets/PCG_CU_CUS042_P04_CU-NEUTRAL_v001.webp",
  talk:"assets/PCG_CU_CUS042_P05_CU-TALK_v001.webp",
  happy:"assets/PCG_CU_CUS042_P06_CU-HAPPY_v001.webp",
  upset:"assets/PCG_CU_CUS042_P07_CU-WORRIED_v001.webp"
};

var PCG42_STATIONEN = [
  {"typ":"kau","hard":3.4,"R":82,"brush":"top","bogen":[500,690,330,440],"zaehne":[{"w":112,"h":120,"cx":171.5,"cy":648.6,"rot":-1.5,"big":1,"pts":[[171.5,648.6],[173,626.6],[169.9,670.5]]},{"w":112,"h":120,"cx":191.5,"cy":533.9,"rot":-1.29,"big":1,"pts":[[191.5,533.9],[197.5,512.7],[185.4,555]]},{"w":112,"h":120,"cx":233.6,"cy":430.4,"rot":-1.07,"big":1,"pts":[[233.6,430.4],[244.2,411.1],[223,449.7]]},{"w":112,"h":120,"cx":294.8,"cy":345.4,"rot":-0.81,"big":1,"pts":[[294.8,345.4],[309.9,329.4],[279.7,361.4]]},{"w":88,"h":76,"cx":370.7,"cy":285.2,"rot":-0.52,"big":0,"pts":[[370.7,285.2],[389.8,274.3],[351.5,296.1]]},{"w":88,"h":76,"cx":455.8,"cy":254.0,"rot":-0.18,"big":0,"pts":[[455.8,254],[477.5,250.1],[434.2,257.9]]},{"w":88,"h":76,"cx":544.2,"cy":254.0,"rot":0.18,"big":0,"pts":[[544.2,254],[565.8,257.9],[522.5,250.1]]},{"w":88,"h":76,"cx":629.3,"cy":285.2,"rot":0.52,"big":0,"pts":[[629.3,285.2],[648.5,296.1],[610.2,274.3]]},{"w":112,"h":120,"cx":705.2,"cy":345.4,"rot":0.81,"big":1,"pts":[[705.2,345.4],[720.3,361.4],[690.1,329.4]]},{"w":112,"h":120,"cx":766.4,"cy":430.4,"rot":1.07,"big":1,"pts":[[766.4,430.4],[777,449.7],[755.8,411.1]]},{"w":112,"h":120,"cx":808.5,"cy":533.9,"rot":1.29,"big":1,"pts":[[808.5,533.9],[814.6,555],[802.5,512.7]]},{"w":112,"h":120,"cx":828.5,"cy":648.6,"rot":1.5,"big":1,"pts":[[828.5,648.6],[830.1,670.5],[827,626.6]]}],"img":{"clean":"assets/PCG_PUTZ_CUS042_M1_CLEAN_v001.webp","dirty":"assets/PCG_PUTZ_CUS042_M1_DIRTY_v001.webp"}},
  {"typ":"reihe","hard":2.1,"R":74,"brush":"front","deko":"aussen","reihen":[{"y":300,"up":1,"g":120,"zaehne":[{"x":96.0,"y":266.7,"w":92,"h":190,"cx":142.0,"cy":342.7,"pts":[[119.0,270.5],[119.0,321.8],[119.0,373.1],[142.0,270.5],[142.0,321.8],[142.0,373.1],[165.0,270.5],[165.0,321.8],[165.0,373.1]]},{"x":188.0,"y":281.6,"w":92,"h":190,"cx":234.0,"cy":357.6,"pts":[[211.0,285.4],[211.0,336.7],[211.0,388.0],[234.0,285.4],[234.0,336.7],[234.0,388.0],[257.0,285.4],[257.0,336.7],[257.0,388.0]]},{"x":280.0,"y":292.7,"w":104,"h":190,"spot":1,"cx":332.0,"cy":368.7,"pts":[[306.0,296.5],[306.0,347.8],[306.0,399.1],[332.0,296.5],[332.0,347.8],[332.0,399.1],[358.0,296.5],[358.0,347.8],[358.0,399.1]]},{"x":384.0,"y":299.1,"w":116,"h":190,"cx":442.0,"cy":375.1,"pts":[[413.0,302.9],[413.0,354.2],[413.0,405.5],[442.0,302.9],[442.0,354.2],[442.0,405.5],[471.0,302.9],[471.0,354.2],[471.0,405.5]]},{"x":500.0,"y":299.1,"w":116,"h":190,"cx":558.0,"cy":375.1,"pts":[[529.0,302.9],[529.0,354.2],[529.0,405.5],[558.0,302.9],[558.0,354.2],[558.0,405.5],[587.0,302.9],[587.0,354.2],[587.0,405.5]]},{"x":616.0,"y":292.7,"w":104,"h":190,"cx":668.0,"cy":368.7,"pts":[[642.0,296.5],[642.0,347.8],[642.0,399.1],[668.0,296.5],[668.0,347.8],[668.0,399.1],[694.0,296.5],[694.0,347.8],[694.0,399.1]]},{"x":720.0,"y":281.6,"w":92,"h":190,"cx":766.0,"cy":357.6,"pts":[[743.0,285.4],[743.0,336.7],[743.0,388.0],[766.0,285.4],[766.0,336.7],[766.0,388.0],[789.0,285.4],[789.0,336.7],[789.0,388.0]]},{"x":812.0,"y":266.7,"w":92,"h":190,"cx":858.0,"cy":342.7,"pts":[[835.0,270.5],[835.0,321.8],[835.0,373.1],[858.0,270.5],[858.0,321.8],[858.0,373.1],[881.0,270.5],[881.0,321.8],[881.0,373.1]]}]},{"y":740,"up":0,"g":120,"zaehne":[{"x":138.0,"y":766.3,"w":88,"h":176,"cx":182.0,"cy":695.9,"pts":[[160.0,762.8],[160.0,715.3],[160.0,667.7],[182.0,762.8],[182.0,715.3],[182.0,667.7],[204.0,762.8],[204.0,715.3],[204.0,667.7]]},{"x":226.0,"y":753.8,"w":88,"h":176,"cx":270.0,"cy":683.4,"pts":[[248.0,750.2],[248.0,702.7],[248.0,655.2],[270.0,750.2],[270.0,702.7],[270.0,655.2],[292.0,750.2],[292.0,702.7],[292.0,655.2]]},{"x":314.0,"y":745.1,"w":92,"h":176,"cx":360.0,"cy":674.7,"pts":[[337.0,741.6],[337.0,694.1],[337.0,646.5],[360.0,741.6],[360.0,694.1],[360.0,646.5],[383.0,741.6],[383.0,694.1],[383.0,646.5]]},{"x":406.0,"y":740.6,"w":94,"h":176,"cx":453.0,"cy":670.2,"pts":[[429.5,737.1],[429.5,689.5],[429.5,642.0],[453.0,737.1],[453.0,689.5],[453.0,642.0],[476.5,737.1],[476.5,689.5],[476.5,642.0]]},{"x":500.0,"y":740.6,"w":94,"h":176,"cx":547.0,"cy":670.2,"pts":[[523.5,737.1],[523.5,689.5],[523.5,642.0],[547.0,737.1],[547.0,689.5],[547.0,642.0],[570.5,737.1],[570.5,689.5],[570.5,642.0]]},{"x":594.0,"y":745.1,"w":92,"h":176,"cx":640.0,"cy":674.7,"pts":[[617.0,741.6],[617.0,694.1],[617.0,646.5],[640.0,741.6],[640.0,694.1],[640.0,646.5],[663.0,741.6],[663.0,694.1],[663.0,646.5]]},{"x":686.0,"y":753.8,"w":88,"h":176,"cx":730.0,"cy":683.4,"pts":[[708.0,750.2],[708.0,702.7],[708.0,655.2],[730.0,750.2],[730.0,702.7],[730.0,655.2],[752.0,750.2],[752.0,702.7],[752.0,655.2]]},{"x":774.0,"y":766.3,"w":88,"h":176,"cx":818.0,"cy":695.9,"pts":[[796.0,762.8],[796.0,715.3],[796.0,667.7],[818.0,762.8],[818.0,715.3],[818.0,667.7],[840.0,762.8],[840.0,715.3],[840.0,667.7]]}]}],"img":{"clean":"assets/PCG_PUTZ_CUS042_M2_CLEAN_v001.webp","dirty":"assets/PCG_PUTZ_CUS042_M2_DIRTY_v001.webp","angry":"assets/PCG_PUTZ_CUS042_M2_ANGRY_v001.webp"}},
  {"typ":"reihe","hard":2.1,"R":80,"brush":"front","deko":"innen","reihen":[{"y":620,"up":0,"g":150,"zaehne":[{"x":70.0,"y":534.3,"w":104,"h":230,"cx":122.0,"cy":442.3,"pts":[[96.0,529.7],[96.0,467.6],[96.0,405.5],[122.0,529.7],[122.0,467.6],[122.0,405.5],[148.0,529.7],[148.0,467.6],[148.0,405.5]]},{"x":174.0,"y":575.0,"w":104,"h":230,"cx":226.0,"cy":483.0,"pts":[[200.0,570.4],[200.0,508.3],[200.0,446.2],[226.0,570.4],[226.0,508.3],[226.0,446.2],[252.0,570.4],[252.0,508.3],[252.0,446.2]]},{"x":278.0,"y":603.3,"w":110,"h":230,"cx":333.0,"cy":511.3,"pts":[[305.5,598.7],[305.5,536.6],[305.5,474.5],[333.0,598.7],[333.0,536.6],[333.0,474.5],[360.5,598.7],[360.5,536.6],[360.5,474.5]]},{"x":388.0,"y":618.1,"w":112,"h":230,"cx":444.0,"cy":526.1,"pts":[[416.0,613.5],[416.0,551.4],[416.0,489.3],[444.0,613.5],[444.0,551.4],[444.0,489.3],[472.0,613.5],[472.0,551.4],[472.0,489.3]]},{"x":500.0,"y":618.1,"w":112,"h":230,"cx":556.0,"cy":526.1,"pts":[[528.0,613.5],[528.0,551.4],[528.0,489.3],[556.0,613.5],[556.0,551.4],[556.0,489.3],[584.0,613.5],[584.0,551.4],[584.0,489.3]]},{"x":612.0,"y":603.3,"w":110,"h":230,"spot":1,"cx":667.0,"cy":511.3,"pts":[[639.5,598.7],[639.5,536.6],[639.5,474.5],[667.0,598.7],[667.0,536.6],[667.0,474.5],[694.5,598.7],[694.5,536.6],[694.5,474.5]]},{"x":722.0,"y":575.0,"w":104,"h":230,"cx":774.0,"cy":483.0,"pts":[[748.0,570.4],[748.0,508.3],[748.0,446.2],[774.0,570.4],[774.0,508.3],[774.0,446.2],[800.0,570.4],[800.0,508.3],[800.0,446.2]]},{"x":826.0,"y":534.3,"w":104,"h":230,"cx":878.0,"cy":442.3,"pts":[[852.0,529.7],[852.0,467.6],[852.0,405.5],[878.0,529.7],[878.0,467.6],[878.0,405.5],[904.0,529.7],[904.0,467.6],[904.0,405.5]]}]}],"img":{"clean":"assets/PCG_PUTZ_CUS042_M3_CLEAN_v001.webp","dirty":"assets/PCG_PUTZ_CUS042_M3_DIRTY_v001.webp","angry":"assets/PCG_PUTZ_CUS042_M3_ANGRY_v001.webp"}},
  {"typ":"luecke","hard":2.6,"R":60,"brush":"gap","reihen":[{"y":330,"up":1,"g":190,"zaehne":[{"x":110.0,"y":330.0,"w":190,"h":400},{"x":300.0,"y":330.0,"w":200,"h":400},{"x":500.0,"y":330.0,"w":200,"h":400},{"x":700.0,"y":330.0,"w":190,"h":400}]}],"luecken":[{"x":270,"y":350,"w":60,"h":330,"cx":300,"cy":500,"gap":1,"pts":[[300,380],[300,440],[300,500],[300,560],[300,620]]},{"x":470,"y":350,"w":60,"h":330,"cx":500,"cy":500,"gap":1,"pts":[[500,380],[500,440],[500,500],[500,560],[500,620]]},{"x":670,"y":350,"w":60,"h":330,"cx":700,"cy":500,"gap":1,"pts":[[700,380],[700,440],[700,500],[700,560],[700,620]]}],"img":{"clean":"assets/PCG_PUTZ_CUS042_M4_CLEAN_v001.webp","dirty":"assets/PCG_PUTZ_CUS042_M4_DIRTY_v001.webp"}}
];

TOPICS.mg_zahnfleisch = {
  persona:"kondit", cus:"CUS042",
  de:"Mein Zahnfleisch blutet.", en:"My gums are bleeding.", ar:"لثتي تنزف.",
  tag:"HV",
  banner:"assets/PCG_CARD_CUS042_v001.webp",
  sub:{de:"HV-Tisch · Zahnfleisch", en:"Counter · Gums", ar:"الكاونتر · اللثة"},
  badges:[],

/* ============================== DEUTSCH ============================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Montag, 15:40",
  title:"Die Stelle, die niemand anfassen darf",
  cta:"Weiter →",
  bubbles:[
   {"who": "Ich", "txt": "Eine Apotheke in Stuttgart. Ein Mann mit Mehl an den Ärmeln kommt herein und hält sich die Wange."},
   {"who": "Kunde", "txt": "Mein Zahnfleisch blutet. Jeden Abend ist das Waschbecken rosa."},
   {"who": "Kunde", "txt": "Haben Sie eine Spülung? Eine starke. Am liebsten für immer."}],
  visual:{seq:[{img:HV42_IMG.a, ms:4438},{img:HV42_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Szene 2 · Er schaut schon zum Regal",
  title:"Er will schnell zurück in die Backstube. Wähle die drei Fragen, die zählen.",
  scene:HV42_IMG.b,
  hint:"Fragen übrig: {n}.",
  pick:3,
  goodVal:10,
  okH:"Die richtigen Fragen gestellt",
  badH:"Wichtige Fragen fehlen",
  questions:[
   {"q": "Wie putzen Sie denn die blutende Stelle?", "a": "„Gar nicht mehr. Ich will sie doch schonen.“", "val": 20},
   {"q": "Seit wann blutet es, und wobei genau?", "a": "„Seit zwei Wochen. Nur beim Zähneputzen.“", "val": 10},
   {"q": "Nehmen Sie etwas ein, das Blut verdünnt?", "a": "„Nein, ich nehme gar nichts.“", "val": 10},
   {"q": "Welche Zahnpasta benutzen Sie zu Hause?", "a": "„Die blaue. Oder war sie grün?“", "val": 0},
   {"q": "Essen Sie bei der Arbeit viel Süßes?", "a": "„Ich bin Konditor. Was glauben Sie?“", "val": 0},
   {"q": "Haben Sie vielleicht zu fest gegähnt?", "a": "„Bitte?“", "val": 0}],
  expl:"Seit wann, wobei und ob er Blutverdünner nimmt: Das klärst du immer zuerst. Die wichtigste Antwort ist aber die unscheinbare: Er putzt dort nicht mehr. Damit pflegt er genau das, was er loswerden will."}},

 {mech:"gespraech",data:{kicker:"Szene 3 · Herr Lindner, 46",
  merk:{"k": "Was ich weiß", "z": [["Blutet", "seit zwei Wochen, nur beim Putzen"], ["Die Stelle", "seit zwei Wochen nicht geputzt", 1], ["Sonst", "keine Schmerzen, kein Fieber, keine Medikamente"]]},
  title:"Was antworte ich ihm?",
  hint:"„Wenn etwas blutet, lässt man es in Ruhe“, sagt er. „Das macht man bei jeder Wunde so.“",
  visual:{seq:[{img:HV42_IMG.buerste, ms:1800},{img:HV42_IMG.c, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Putzen Sie bitte genau dort weiter, nur sanfter. Der Belag reizt das Zahnfleisch.“",p:45,tr:8,ok:true,img:HV42_IMG.talk,a:"Er nimmt die Hand von der Wange. „Weiterputzen? Obwohl es blutet?“",h:"Den Denkfehler erkannt",x:"Meist blutet es, weil sich am Zahnfleischrand Belag festsetzt. Lässt er die Stelle aus, wächst der Belag, und es blutet noch mehr. Sanft und mit weicher Bürste geht er weg."},
   {t:"„Putzen Sie dort weiter, am besten richtig kräftig, damit der ganze Belag auch abgeht.“",p:15,tr:-2,img:HV42_IMG.happy,a:"„Kräftig kann ich. Ich knete jeden Tag Teig.“",h:"Richtige Stelle, falsche Kraft",x:"Weiterputzen stimmt. Aber Schrubben verletzt das Zahnfleisch zusätzlich. Belag ist weich, dafür braucht es keine Kraft, nur Geduld."},
   {t:"„Das ist vernünftig. Lassen Sie die Stelle in Ruhe, bis es nicht mehr blutet.“",p:0,tr:-30,img:HV42_IMG.happy,a:"„Sehen Sie. Sag ich doch.“",h:"Schonen macht es schlimmer",x:"Zahnfleisch ist keine Schürfwunde. Ohne Putzen bleibt der Belag, und mit ihm die Entzündung. Aus ihr kann eine Parodontitis werden.",gefahr:true,schaden:"Er putzt die Stelle monatelang nicht. Die Entzündung wandert unter das Zahnfleisch, und eines Tages wackelt der Zahn."},
   {t:"„Das haben viele Leute. Meistens hört es nach ein paar Tagen von allein auf.“",p:5,tr:-4,img:HV42_IMG.neutral,a:"„Es sind aber schon zwei Wochen.“",h:"Abgewinkt",x:"Von allein hört es nicht auf, solange der Belag bleibt. Und du hast nicht gesagt, dass er dort wieder putzen muss."}]}},

 {mech:"putzen",data:{kicker:"Szene 4 · Ich hole das große Modell unter dem Tresen hervor",
  title:"Ich zeige ihm am Modell, wie es richtig geht.",
  p:30,
  wer:"Kunde",
  teile:[{"name": "Kauflächen", "say": "Bürste die Kauflächen sanft hin und her.", "hello": {"k": "Kauflächen? Das kann ich."}}, {"name": "Außen", "say": "Setz am Zahnfleisch an und bürste sanft zum Zahn. Lass die rote Stelle nicht aus.", "hello": {"k": "An der roten Stelle höre ich immer auf. Da blutet es ja."}}, {"name": "Innen", "say": "Jetzt die Innenseite. Auch hier vom Zahnfleisch zum Zahn.", "hello": {"k": "Innen? Ehrlich gesagt vergesse ich das jeden Tag."}}, {"name": "Dazwischen", "say": "Setz die kleine Bürste zwischen die Zähne und beweg sie ein wenig.", "hello": {"k": "Es gibt eine Bürste für dazwischen?"}}],
  hart:[{"k": "Aua! So putze ich zu Hause.", "i": "Etwas sanfter."}, {"i": "Sanfter. Zahnfleisch mag keine Kraft."}],
  gut:["Prima. Der Zahn glänzt.", "Genau so weiter.", "Richtig. Ganz ruhig."],
  rotFehlt:"Die rote Stelle fehlt noch. Putz sie sanft, sie braucht es am meisten.",
  rotSauber:{"k": "Hier auch putzen? Ich habe genau das Gegenteil gemacht!"},
  fertig:"Diese Seite ist fertig.",
  zeig:"Zeig mir die Bewegung",
  skipText:"Überspringen",
  sanft:"sanft",
  fest:"zu fest",
  okH:"Jetzt weiß er, wie es geht",
  expl:"<ul class=\"pz-li\"><li>Wenn es blutet, putzt man weiter: sanft, mit weicher Bürste, genau dort.</li><li>Vom Zahnfleisch zum Zahn, ohne Druck.</li><li>Kauflächen, außen, innen, dann dazwischen.</li><li>Am Modell geht es sofort. Im echten Mund braucht das Zahnfleisch einige Tage.</li></ul>",
  stationen:PCG42_STATIONEN,
  brushImg:HV42_IMG.brush,
  gapbrushImg:HV42_IMG.gapbrush,
  brushAnker:[0.14,0.14,520], gapbrushAnker:[0.49,0.25,110]}},

 {mech:"shelf",data:{kicker:"Szene 5 · Dazu bekommt er etwas für die nächsten Wochen",
  merk:{"k": "Was ich weiß", "z": [["Zahnfleisch", "rot, blutet beim Putzen"], ["Schmerzen", "keine"], ["Ab heute", "putzt er die Stelle wieder"]]},
  title:"Welches Mittel unterstützt ihn, bis das Zahnfleisch ruhig ist?",
  scene:HV42_IMG.e,
  wer:"Kunde",
  boxes:[
   {"n": "Chlorhexamed FORTE alkoholfrei 0,2 %", "s": "Mundspülung, Chlorhexidin", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "Und die nehme ich statt der Zahnbürste?", "h": "Richtiger Griff", "x": "Chlorhexidin hemmt die Bakterien im Belag. Es ergänzt das Putzen, es ersetzt es nicht. Zweimal täglich eine Minute spülen. Vorher putzen, gut ausspülen und mindestens fünf Minuten warten, sonst können sich die Zähne leichter verfärben."},
   {"n": "Salviathymol N", "s": "Tropfen mit ätherischen Ölen", "col": "#16B8A6", "p": 25, "tr": 2, "echo": "Das riecht wie bei meiner Großmutter.", "h": "Geht bei leichten Fällen", "x": "Es ist für leichte Entzündungen im Mund gedacht und enthält Alkohol, der auf gereiztem Zahnfleisch brennen kann. Nach zwei Wochen Bluten ist Chlorhexidin die stärkere Wahl."},
   {"n": "Dynexan Mundgel", "s": "Gel, Lidocain 2 %", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Betäuben? Es tut ja gar nicht weh.", "h": "Gegen den falschen Gegner", "x": "Das Gel nimmt Schmerzen. Er hat keine. Am Belag ändert es nichts."},
   {"n": "Aspirin 500 mg", "s": "Tabletten, Acetylsalicylsäure", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "Gegen Entzündung, klar. Das kenne ich.", "gefahr": true, "schaden": "Das Zahnfleisch blutet jetzt viel stärker. Er bekommt Angst und fasst die Stelle gar nicht mehr an.", "h": "Mehr Blut statt weniger", "x": "Acetylsalicylsäure hemmt die Blutgerinnung. Wer am Zahnfleisch blutet, blutet damit länger. Und gegen den Belag hilft es nicht."},
   {"n": "Bepanthen Lösung", "s": "Dexpanthenol 5 %", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Das ist doch für die Haut, oder?", "h": "Pflegt, aber heilt die Ursache nicht", "x": "Dexpanthenol pflegt wunde Schleimhaut. Hier ist sie nicht wund, sie ist durch Belag gereizt. Der bleibt, wo er ist."},
   {"n": "Listerine", "s": "Mundspülung aus der Drogerie", "col": "#16B8A6", "p": 15, "tr": 0, "echo": "Die habe ich schon zu Hause. Die brennt so schön.", "h": "Gut für jeden Tag, zu wenig für jetzt", "x": "Spülungen mit ätherischen Ölen können vorbeugend helfen. Für ein Zahnfleisch, das seit zwei Wochen blutet, nimmst du ein Arzneimittel."}]}},

 {mech:"gespraech",data:{kicker:"Szene 6 · Er stapelt schon",
  merk:{"k": "Was ich weiß", "z": [["Spülung", "höchstens drei Wochen", 1], ["Letzter Zahnarztbesuch", "vor vier Jahren", 1], ["Nächster Termin", "keiner"]]},
  title:"Was sage ich dazu?",
  hint:"„Geben Sie mir gleich drei Flaschen“, sagt er. „Dann spüle ich jeden Tag und brauche keinen Zahnarzt.“",
  visual:{seq:[{img:HV42_IMG.kal, ms:1800},{img:HV42_IMG.f, ms:1800},{img:HV42_IMG.tel, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Eine Flasche, höchstens drei Wochen. Und dazu bitte ein Termin beim Zahnarzt.“",p:35,tr:8,ok:true,img:HV42_IMG.upset,a:"Er schaut auf seine Schuhe. „Vier Jahre war ich nicht dort. Ich habe … na ja, Angst.“",h:"Grenze gesetzt, Weg gezeigt",x:"Zu lange Chlorhexidin kann Zunge und Zähne verfärben. Und Zahnstein bekommt weder er noch die Spülung weg. Wer Angst hat, sagt das am besten schon am Telefon. Praxen kennen das und nehmen sich mehr Zeit."},
   {t:"„Eine Flasche reicht. Spülen Sie einfach so lange, bis es nicht mehr blutet.“",p:15,tr:-2,img:HV42_IMG.neutral,a:"„Und wenn es nicht aufhört?“",h:"Weniger Flaschen, aber keine Grenze",x:"Eine Flasche ist richtig. Aber er braucht eine klare Zeit: höchstens drei Wochen. Und den Zahnarzt hast du nicht erwähnt."},
   {t:"„Gern, drei Flaschen. Wer jeden Tag gründlich spült, braucht den Zahnarzt fast nie.“",p:0,tr:-30,img:HV42_IMG.happy,a:"„Das ist der beste Satz, den ich heute gehört habe!“",h:"Verkauft, was ihm schadet",x:"Die Spülung ist für wenige Wochen gedacht. Sie verdeckt das Bluten, aber den Zahnstein lässt sie, wo er ist. Den Zahnarzt ersetzt keine Flasche.",gefahr:true,schaden:"Nach Monaten sind Zunge und Zähne braun. Unter dem Zahnfleisch geht die Entzündung weiter, bis sich ein Zahn lockert."},
   {t:"„Dann gebe ich Ihnen lieber nichts. Gehen Sie bitte zuerst zu einem Zahnarzt.“",p:5,tr:-4,img:HV42_IMG.neutral,a:"„Dann putze ich eben weiter drumherum.“",h:"Alles oder nichts",x:"Der Zahnarzt ist richtig, aber er geht seit vier Jahren nicht hin. Mit leeren Händen kommt er dem Termin nicht näher. Beides zusammen hilft ihm."}]}},

 {mech:"comic",data:{kicker:"Szene 7 · Drei Wochen später",
  title:"Der süßeste Zahn von Stuttgart",
  cta:"Fertig →",
  bubbles:[
   {"who": "Ich", "txt": "Abends im Bad: Herr Lindner putzt ganz langsam, mit geschlossenen Augen. Das Waschbecken ist weiß."},
   {"who": "Ich", "txt": "Heute in der Apotheke. Er trägt eine große Kuchenschachtel herein und lächelt mit allen Zähnen."},
   {"who": "Kunde", "txt": "Ich war beim Zahnarzt! Er hat gefragt, wer mir das Putzen gezeigt hat."},
   {"who": "Ich", "txt": "Er öffnet die Schachtel: eine Torte in Form eines riesigen Backenzahns. „Für Sie. Ohne Zucker, versprochen.“"},
   {"who": "Ich", "txt": "Sie war nicht ohne Zucker. Danach haben wir alle Zähne geputzt."}],
  visual:{seq:[{img:HV42_IMG.g, ms:4472},{img:HV42_IMG.h, ms:7050},{img:HV42_IMG.i, ms:4312},{img:HV42_IMG.zahn, ms:1800}]}}}
  ],

/* ============================== ENGLISH ============================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · Monday, 3:40 pm",
  title:"The spot nobody may touch",
  cta:"Next →",
  bubbles:[
   {"who": "Me", "txt": "A pharmacy in Stuttgart. A man with flour on his sleeves comes in, holding his cheek."},
   {"who": "Customer", "txt": "My gums are bleeding. Every evening the basin turns pink."},
   {"who": "Customer", "txt": "Do you have a mouthwash? A strong one. Ideally for ever."}],
  visual:{seq:[{img:HV42_IMG.a, ms:4030},{img:HV42_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Scene 2 · He is already looking at the shelf",
  title:"He wants to get back to the bakery. Choose the three questions that count.",
  scene:HV42_IMG.b,
  hint:"Questions left: {n}.",
  pick:3,
  goodVal:10,
  okH:"The right questions",
  badH:"Important questions missing",
  questions:[
   {"q": "How do you brush the bleeding spot?", "a": "\"I don't any more. I want to spare it.\"", "val": 20},
   {"q": "Since when does it bleed, and when?", "a": "\"For two weeks. Only when I brush.\"", "val": 10},
   {"q": "Do you take anything to thin the blood?", "a": "\"No, I don't take anything.\"", "val": 10},
   {"q": "Which toothpaste do you use at home?", "a": "\"The blue one. Or was it green?\"", "val": 0},
   {"q": "Do you eat a lot of sweets at work?", "a": "\"I'm a pastry chef. What do you think?\"", "val": 0},
   {"q": "Did you perhaps yawn too hard lately?", "a": "\"Pardon?\"", "val": 0}],
  expl:"Since when, during what, and whether he takes blood thinners: you always clear that up first. But the most important answer is the inconspicuous one: he no longer brushes there. That way he looks after the very thing he wants to get rid of."}},

 {mech:"gespraech",data:{kicker:"Scene 3 · Mr Lindner, 46",
  merk:{"k": "What I know", "z": [["Bleeding", "for two weeks, only when brushing"], ["The spot", "not brushed for two weeks", 1], ["Otherwise", "no pain, no fever, no medicines"]]},
  title:"What do I answer?",
  hint:"\"If something bleeds, you leave it alone,\" he says. \"That's what you do with any wound.\"",
  visual:{seq:[{img:HV42_IMG.buerste, ms:1800},{img:HV42_IMG.c, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"Please go on brushing right there, only more gently. Plaque irritates the gums.\"",p:45,tr:8,ok:true,img:HV42_IMG.talk,a:"He takes his hand off his cheek. \"Go on brushing? Even though it bleeds?\"",h:"Spotted the error in his thinking",x:"It usually bleeds because plaque settles along the gum line. If he leaves the spot out, the plaque grows and it bleeds even more. Gently and with a soft brush, it comes off."},
   {t:"\"Go on brushing there, and preferably quite hard, so that all of the plaque comes off.\"",p:15,tr:-2,img:HV42_IMG.happy,a:"\"Hard is no problem. I knead dough every day.\"",h:"Right spot, wrong force",x:"Going on brushing is correct. But scrubbing injures the gums further. Plaque is soft; it takes no force, only patience."},
   {t:"\"That's sensible. Leave the spot alone until the bleeding has stopped for good.\"",p:0,tr:-30,img:HV42_IMG.happy,a:"\"You see. That's what I said.\"",h:"Sparing it makes it worse",x:"Gums are not a grazed knee. Without brushing the plaque stays, and the inflammation with it. It can turn into periodontitis.",gefahr:true,schaden:"For months he doesn't brush the spot. The inflammation moves under the gum, and one day the tooth is loose."},
   {t:"\"Many people have that. It usually stops all by itself after a few days or so.\"",p:5,tr:-4,img:HV42_IMG.neutral,a:"\"But it's been two weeks already.\"",h:"Waved it aside",x:"It doesn't stop by itself as long as the plaque stays. And you didn't tell him that he has to brush there again."}]}},

 {mech:"putzen",data:{kicker:"Scene 4 · I take the big model out from under the counter",
  title:"I use the model to show him how it is done.",
  p:30,
  wer:"Customer",
  teile:[{"name": "Chewing side", "say": "Brush the chewing surfaces gently back and forth.", "hello": {"k": "Chewing surfaces? I know that one."}}, {"name": "Outside", "say": "Start at the gum and brush gently towards the tooth. Don't leave out the red spot.", "hello": {"k": "I always stop at the red spot, because it bleeds."}}, {"name": "Inside", "say": "Now the inside. Again from the gum towards the tooth.", "hello": {"k": "Inside? Honestly, I forget that every day."}}, {"name": "In between", "say": "Put the small brush between the teeth and move it a little.", "hello": {"k": "There is a brush for in between?"}}],
  hart:[{"k": "Ouch! That's how I brush at home.", "i": "A little gentler."}, {"i": "Gentler. Gums don't like force."}],
  gut:["Great. The tooth is shining.", "Just like that.", "Right. Nice and calm."],
  rotFehlt:"The red spot is still missing. Brush it gently, it needs it most.",
  rotSauber:{"k": "Brush here too? I did the exact opposite!"},
  fertig:"This side is done.",
  zeig:"Show me the movement",
  skipText:"Skip",
  sanft:"gentle",
  fest:"too hard",
  okH:"Now he knows how to do it",
  expl:"<ul class=\"pz-li\"><li>If it bleeds, keep brushing: gently, with a soft brush, right there.</li><li>From the gum towards the tooth, without pressure.</li><li>Chewing surfaces, outside, inside, then in between.</li><li>On the model it works at once. In a real mouth the gums need a few days.</li></ul>",
  stationen:PCG42_STATIONEN,
  brushImg:HV42_IMG.brush,
  gapbrushImg:HV42_IMG.gapbrush,
  brushAnker:[0.14,0.14,520], gapbrushAnker:[0.49,0.25,110]}},

 {mech:"shelf",data:{kicker:"Scene 5 · He also gets something for the next few weeks",
  merk:{"k": "What I know", "z": [["Gums", "red, bleed when brushed"], ["Pain", "none"], ["From today", "he brushes the spot again"]]},
  title:"Which product supports him until the gums have calmed down?",
  scene:HV42_IMG.e,
  wer:"Customer",
  boxes:[
   {"n": "Chlorhexamed FORTE alkoholfrei 0,2 %", "s": "mouthwash, chlorhexidine", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "And I use that instead of the toothbrush?", "h": "Right pick", "x": "Chlorhexidine inhibits the bacteria in the plaque. It adds to brushing, it doesn't replace it. Rinse twice a day for one minute. Brush first, rinse well and wait at least five minutes, otherwise the teeth stain more easily."},
   {"n": "Salviathymol N", "s": "drops with essential oils", "col": "#16B8A6", "p": 25, "tr": 2, "echo": "That smells like my grandmother's house.", "h": "Fine for mild cases", "x": "It is meant for mild inflammation in the mouth and contains alcohol, which can sting on irritated gums. After two weeks of bleeding chlorhexidine is the stronger choice."},
   {"n": "Dynexan Mundgel", "s": "gel, lidocaine 2%", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Numb it? But it doesn't hurt at all.", "h": "Against the wrong enemy", "x": "The gel takes away pain. He has none. It changes nothing about the plaque."},
   {"n": "Aspirin 500 mg", "s": "tablets, acetylsalicylic acid", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "Against inflammation, sure. I know that one.", "gefahr": true, "schaden": "The gums now bleed much more. He gets scared and doesn't touch the spot at all any more.", "h": "More blood instead of less", "x": "Acetylsalicylic acid inhibits blood clotting. Anyone with bleeding gums will bleed longer with it. And it does nothing against plaque."},
   {"n": "Bepanthen Lösung", "s": "dexpanthenol 5%", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Isn't that for the skin?", "h": "Soothes, but leaves the cause", "x": "Dexpanthenol cares for sore mucous membranes. Here they are not sore but irritated by plaque. That stays where it is."},
   {"n": "Listerine", "s": "mouthwash from the drugstore", "col": "#16B8A6", "p": 15, "tr": 0, "echo": "I've got that at home. It burns so nicely.", "h": "Good for every day, too little for now", "x": "Rinses with essential oils can help to prevent problems. For gums that have been bleeding for two weeks you take a medicine."}]}},

 {mech:"gespraech",data:{kicker:"Scene 6 · He is already stacking them",
  merk:{"k": "What I know", "z": [["Mouthwash", "three weeks at most", 1], ["Last visit to the dentist", "four years ago", 1], ["Next appointment", "none"]]},
  title:"What do I say to that?",
  hint:"\"Give me three bottles right away,\" he says. \"Then I'll rinse every day and won't need a dentist.\"",
  visual:{seq:[{img:HV42_IMG.kal, ms:1800},{img:HV42_IMG.f, ms:1800},{img:HV42_IMG.tel, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"One bottle, three weeks at most. And please make an appointment with a dentist.\"",p:35,tr:8,ok:true,img:HV42_IMG.upset,a:"He looks at his shoes. \"I haven't been for four years. I'm … well, scared.\"",h:"Set a limit, showed a way",x:"Chlorhexidine for too long can stain the tongue and teeth. And neither he nor the mouthwash can remove tartar. Anyone who is scared should say so on the phone. Practices know this and take more time."},
   {t:"\"One bottle is enough. Just go on rinsing until the bleeding has stopped.\"",p:15,tr:-2,img:HV42_IMG.neutral,a:"\"And if it doesn't stop?\"",h:"Fewer bottles, but no limit",x:"One bottle is right. But he needs a clear time: three weeks at most. And you didn't mention the dentist."},
   {t:"\"Of course, three bottles. If you rinse every day, you hardly need a dentist at all.\"",p:0,tr:-30,img:HV42_IMG.happy,a:"\"That's the best thing I've heard all day!\"",h:"Sold him what harms him",x:"The mouthwash is meant for a few weeks. It hides the bleeding but leaves the tartar where it is. No bottle replaces the dentist.",gefahr:true,schaden:"After months his tongue and teeth are brown. Under the gums the inflammation goes on until a tooth comes loose."},
   {t:"\"Then I'd rather not give you anything. Please go and see a dentist first.\"",p:5,tr:-4,img:HV42_IMG.neutral,a:"\"Then I'll just go on brushing around it.\"",h:"All or nothing",x:"The dentist is right, but he hasn't been for four years. Empty hands don't bring him any closer to an appointment. Both together help him."}]}},

 {mech:"comic",data:{kicker:"Scene 7 · Three weeks later",
  title:"The sweetest tooth in Stuttgart",
  cta:"Done →",
  bubbles:[
   {"who": "Me", "txt": "Evening in the bathroom: Mr Lindner brushes very slowly, his eyes closed. The basin is white."},
   {"who": "Me", "txt": "Today in the pharmacy. He carries in a large cake box and smiles with all his teeth."},
   {"who": "Customer", "txt": "I went to the dentist! He asked who had shown me how to brush."},
   {"who": "Me", "txt": "He opens the box: a cake in the shape of a giant molar. \"For you. No sugar, I promise.\""},
   {"who": "Me", "txt": "It was not without sugar. Afterwards we all brushed our teeth."}],
  visual:{seq:[{img:HV42_IMG.g, ms:4302},{img:HV42_IMG.h, ms:6404},{img:HV42_IMG.i, ms:3598},{img:HV42_IMG.zahn, ms:1800}]}}}
  ],

/* ============================== العربية ============================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · الاثنين، الساعة 15:40",
  title:"المكان الذي لا يلمسه أحد",
  cta:"التالي ←",
  bubbles:[
   {"who": "أنا", "txt": "صيدلية في Stuttgart. يدخل رجل على كمّيه طحين، ويضع يده على خده."},
   {"who": "الزبون", "txt": "لثتي تنزف. كل مساء يصبح المغسل وردياً."},
   {"who": "الزبون", "txt": "هل عندكم غسول للفم؟ غسول قوي. وأستعمله دائماً إن أمكن."}],
  visual:{seq:[{img:HV42_IMG.a, ms:3282},{img:HV42_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"المشهد 2 · ينظر إلى الرف منذ الآن",
  title:"يريد أن يعود إلى محل الحلويات. اختر الأسئلة الثلاثة المهمة.",
  scene:HV42_IMG.b,
  hint:"الأسئلة المتبقية: {n}.",
  pick:3,
  goodVal:10,
  okH:"الأسئلة الصحيحة",
  badH:"تنقص أسئلة مهمة",
  questions:[
   {"q": "كيف تفرّش المكان الذي ينزف؟", "a": "«لم أعد أفرّشه. أريد أن أريحه.»", "val": 20},
   {"q": "منذ متى ينزف، ومتى بالضبط؟", "a": "«منذ أسبوعين. وعند التفريش فقط.»", "val": 10},
   {"q": "هل تأخذ دواءً يميّع الدم؟", "a": "«لا، لا آخذ أي دواء.»", "val": 10},
   {"q": "أي معجون أسنان عندك في البيت؟", "a": "«الأزرق. أم كان أخضر؟»", "val": 0},
   {"q": "هل تأكل حلويات كثيرة في العمل؟", "a": "«أنا صانع حلويات. ماذا تظن؟»", "val": 0},
   {"q": "هل تثاءبتَ بقوة في هذه الأيام؟", "a": "«عفواً؟»", "val": 0}],
  expl:"منذ متى، ومتى بالضبط، وهل يأخذ مميّعاً للدم: هذه تسأل عنها أولاً دائماً. لكن أهم جواب هو الذي يبدو عادياً: لم يعد يفرّش هناك. وبهذا يغذّي المشكلة التي يريد أن يتخلص منها."}},

 {mech:"gespraech",data:{kicker:"المشهد 3 · السيد Lindner، ‏46 عاماً",
  merk:{"k": "ما أعرفه", "z": [["النزيف", "منذ أسبوعين، عند التفريش فقط"], ["المكان", "لم يُفرَّش منذ أسبوعين", 1], ["غير ذلك", "لا ألم ولا حمّى ولا أدوية"]]},
  title:"بماذا أجيبه؟",
  hint:"يقول: «ما ينزف نتركه وشأنه. هكذا نفعل مع كل جرح.»",
  visual:{seq:[{img:HV42_IMG.buerste, ms:1800},{img:HV42_IMG.c, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«واصل التفريش هناك بالذات، لكن بلطف. فالطبقة تهيّج اللثة.»",p:45,tr:8,ok:true,img:HV42_IMG.talk,a:"يُبعد يده عن خده. «أواصل؟ مع أنها تنزف؟»",h:"كشفتَ الخطأ في تفكيره",x:"تنزف اللثة غالباً لأن طبقة البلاك (Zahnbelag) تلتصق بحافتها. فإذا ترك المكان زادت الطبقة وزاد النزيف. وتزول هذه الطبقة بلطف وبفرشاة ناعمة."},
   {t:"«واصل التفريش هناك، وبقوة إن أمكن، حتى تزول الطبقة كلها.»",p:15,tr:-2,img:HV42_IMG.happy,a:"«القوة سهلة عليّ. أعجن كل يوم.»",h:"المكان صحيح والقوة خاطئة",x:"مواصلة التفريش صحيحة. لكن الفرك يجرح اللثة أكثر. الطبقة طرية، ولا تحتاج إلى قوة، بل إلى صبر."},
   {t:"«هذا تصرف سليم. اترك المكان وشأنه إلى أن يتوقف النزيف تماماً.»",p:0,tr:-30,img:HV42_IMG.happy,a:"«أرأيت؟ هذا ما قلته.»",h:"الراحة تزيده سوءاً",x:"اللثة ليست ركبة مجروحة. من دون تفريش تبقى الطبقة ويبقى معها الالتهاب. وقد يتحول إلى التهاب الأنسجة حول السن (Parodontitis).",gefahr:true,schaden:"لا يفرّش المكان أشهراً. ينتقل الالتهاب إلى ما تحت اللثة، وذات يوم يتحرك السن."},
   {t:"«هذا يحدث لكثير من الناس، ويتوقف غالباً وحده بعد أيام.»",p:5,tr:-4,img:HV42_IMG.neutral,a:"«لكن مرّ أسبوعان.»",h:"استخففتَ بالأمر",x:"لا يتوقف وحده ما دامت الطبقة موجودة. ولم تقل له إن عليه أن يفرّش هناك من جديد."}]}},

 {mech:"putzen",data:{kicker:"المشهد 4 · أُخرج النموذج الكبير من تحت الطاولة",
  title:"أشرح له على النموذج كيف يفرّش.",
  p:30,
  wer:"الزبون",
  teile:[{"name": "سطح المضغ", "say": "حرّك الفرشاة على سطح الأسنان ذهاباً وإياباً، بلطف.", "hello": {"k": "سطح المضغ؟ هذا أعرفه."}}, {"name": "من الخارج", "say": "ابدأ من اللثة وحرّك الفرشاة بلطف نحو السن. ولا تترك المكان الأحمر.", "hello": {"k": "عند المكان الأحمر أتوقف دائماً، لأنه ينزف."}}, {"name": "من الداخل", "say": "الآن من الداخل. من اللثة نحو السن أيضاً.", "hello": {"k": "من الداخل؟ بصراحة، أنساه كل يوم."}}, {"name": "بين الأسنان", "say": "ضع الفرشاة الصغيرة بين الأسنان وحرّكها قليلاً.", "hello": {"k": "توجد فرشاة لما بين الأسنان؟"}}],
  hart:[{"k": "آي! هكذا أفرّش أنا في البيت.", "i": "خفّف قليلاً."}, {"i": "بلطف أكثر. اللثة لا تحب القوة."}],
  gut:["ممتاز. السن يلمع.", "أحسنت، تابع هكذا.", "بالضبط. حركة هادئة."],
  rotFehlt:"بقي المكان الأحمر. نظّفه بلطف، فهو يحتاج إلى التنظيف أكثر من غيره.",
  rotSauber:{"k": "هنا أنظّف أيضاً؟ كنت أفعل العكس تماماً!"},
  fertig:"هذه الخطوة تمّت.",
  zeig:"أرني الحركة",
  skipText:"تخطّي",
  sanft:"بلطف",
  fest:"بقوة",
  okH:"الآن يعرف كيف يفرّش",
  expl:"<ul class=\"pz-li\"><li>عند النزيف لا نتوقف. ننظّف المكان نفسه بلطف وبفرشاة ناعمة.</li><li>من اللثة نحو السن، بلا ضغط.</li><li>سطح المضغ، ثم الخارج، ثم الداخل، ثم ما بين الأسنان.</li><li>على النموذج تهدأ اللثة فوراً. وفي الفم الحقيقي تحتاج إلى أيام.</li></ul>",
  stationen:PCG42_STATIONEN,
  brushImg:HV42_IMG.brush,
  gapbrushImg:HV42_IMG.gapbrush,
  brushAnker:[0.14,0.14,520], gapbrushAnker:[0.49,0.25,110]}},

 {mech:"shelf",data:{kicker:"المشهد 5 · ويأخذ معه شيئاً للأسابيع القادمة",
  merk:{"k": "ما أعرفه", "z": [["اللثة", "حمراء وتنزف عند التفريش"], ["الألم", "لا يوجد"], ["من اليوم", "يعود إلى تفريش المكان"]]},
  title:"أي منتج يساعده إلى أن تهدأ اللثة؟",
  scene:HV42_IMG.e,
  wer:"الزبون",
  boxes:[
   {"n": "Chlorhexamed FORTE alkoholfrei 0,2 %", "s": "غسول للفم، كلورهيكسيدين", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "وأستعمله بدل فرشاة الأسنان؟", "h": "اختيار صحيح", "x": "يثبّط الكلورهيكسيدين (Chlorhexidin) البكتيريا في الطبقة. وهو يكمّل التفريش ولا يحل محله. يتمضمض به مرتين يومياً، دقيقة في كل مرة. ويفرّش قبله، ثم يشطف فمه جيداً وينتظر خمس دقائق على الأقل، وإلا تصبّغت الأسنان بسهولة أكبر."},
   {"n": "Salviathymol N", "s": "قطرات بزيوت عطرية", "col": "#16B8A6", "p": 25, "tr": 2, "echo": "رائحته تذكّرني ببيت جدّتي.", "h": "يناسب الحالات الخفيفة", "x": "هو للالتهابات الخفيفة في الفم، وفيه كحول قد يحرق اللثة المتهيّجة. وبعد أسبوعين من النزيف يكون الكلورهيكسيدين هو الخيار الأقوى."},
   {"n": "Dynexan Mundgel", "s": "جل، ليدوكائين 2 %", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "تخدير؟ لكنها لا تؤلمني أصلاً.", "h": "ضد الخصم الخطأ", "x": "هذا الجل يزيل الألم، ولا ألم عنده. ولا يغيّر شيئاً في الطبقة."},
   {"n": "Aspirin 500 mg", "s": "أقراص، حمض الأسيتيل ساليسيليك", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "ضد الالتهاب، طبعاً. أعرفه.", "gefahr": true, "schaden": "صارت اللثة تنزف أكثر بكثير. يخاف ولا يعود يلمس المكان أبداً.", "h": "دم أكثر لا أقل", "x": "يثبّط حمض الأسيتيل ساليسيليك تخثر الدم، فيطول النزيف عند من تنزف لثته. ولا يفيد ضد الطبقة."},
   {"n": "Bepanthen Lösung", "s": "محلول ديكسبانثينول 5 %", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "أليس هذا للجلد؟", "h": "يلطّف ولا يزيل السبب", "x": "يعتني الديكسبانثينول بالغشاء المخاطي المجروح. واللثة هنا ليست مجروحة، بل متهيّجة بسبب الطبقة، وهي تبقى في مكانها."},
   {"n": "Listerine", "s": "غسول فم من متجر العناية", "col": "#16B8A6", "p": 15, "tr": 0, "echo": "عندي منه في البيت. يحرق بشكل لطيف.", "h": "جيد لكل يوم، وقليل الآن", "x": "قد يفيد الغسول بالزيوت العطرية في الوقاية. أما اللثة التي تنزف منذ أسبوعين فتختار لها دواءً."}]}},

 {mech:"gespraech",data:{kicker:"المشهد 6 · بدأ يكدّس العبوات",
  merk:{"k": "ما أعرفه", "z": [["الغسول", "ثلاثة أسابيع على الأكثر", 1], ["آخر زيارة لطبيب الأسنان", "قبل أربعة أعوام", 1], ["الموعد القادم", "لا يوجد"]]},
  title:"ماذا أقول له؟",
  hint:"يقول: «أعطني ثلاث عبوات دفعة واحدة. أتمضمض كل يوم، ولا أحتاج إلى طبيب أسنان.»",
  visual:{seq:[{img:HV42_IMG.kal, ms:1800},{img:HV42_IMG.f, ms:1800},{img:HV42_IMG.tel, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«عبوة واحدة، لثلاثة أسابيع على الأكثر. ومعها موعد عند طبيب الأسنان.»",p:35,tr:8,ok:true,img:HV42_IMG.upset,a:"ينظر إلى حذائه. «لم أزره منذ أربعة أعوام. أنا… بصراحة، أخاف.»",h:"وضعتَ حداً ودللتَه على الطريق",x:"استعمال الكلورهيكسيدين مدة طويلة قد يصبّغ اللسان والأسنان. والجير (Zahnstein) لا يزيله هو ولا الغسول. ومن يخاف من طبيب الأسنان فليقل ذلك على الهاتف، فالعيادات تعرف هذا وتعطيه وقتاً أطول."},
   {t:"«عبوة واحدة تكفي. تمضمض بها كل يوم إلى أن يتوقف النزيف تماماً.»",p:15,tr:-2,img:HV42_IMG.neutral,a:"«وإن لم يتوقف؟»",h:"عبوات أقل، لكن بلا حد",x:"عبوة واحدة صحيح. لكنه يحتاج إلى مدة واضحة: ثلاثة أسابيع على الأكثر. ولم تذكر طبيب الأسنان."},
   {t:"«بكل سرور، ثلاث عبوات. من يتمضمض به كل يوم لا يحتاج أبداً إلى طبيب أسنان.»",p:0,tr:-30,img:HV42_IMG.happy,a:"«هذه أجمل جملة سمعتها اليوم!»",h:"بعتَه ما يضره",x:"الغسول مخصص لأسابيع قليلة. وهو يخفي النزيف ويترك الجير في مكانه. ولا توجد عبوة تحل محل طبيب الأسنان.",gefahr:true,schaden:"بعد أشهر يصبح لسانه وأسنانه بنية اللون. ويستمر الالتهاب تحت اللثة إلى أن يتحرك أحد أسنانه."},
   {t:"«إذن لن أعطيك شيئاً الآن. اذهب أولاً إلى طبيب الأسنان من فضلك.»",p:5,tr:-4,img:HV42_IMG.neutral,a:"«إذن أواصل التفريش حول المكان.»",h:"كل شيء أو لا شيء",x:"طبيب الأسنان صحيح، لكنه لا يذهب إليه منذ أربعة أعوام. ويداه الفارغتان لا تقرّبانه من الموعد. الأمران معاً يفيدانه."}]}},

 {mech:"comic",data:{kicker:"المشهد 7 · بعد ثلاثة أسابيع",
  title:"أحلى سن في Stuttgart",
  cta:"انتهى ←",
  bubbles:[
   {"who": "أنا", "txt": "مساءً في الحمّام: يفرّش السيد Lindner ببطء شديد وعيناه مغمضتان. والمغسل أبيض."},
   {"who": "أنا", "txt": "اليوم في الصيدلية. يدخل حاملاً علبة حلويات كبيرة، ويبتسم بكل أسنانه."},
   {"who": "الزبون", "txt": "زرتُ طبيب الأسنان! سألني من علّمني التفريش."},
   {"who": "أنا", "txt": "يفتح العلبة: كعكة على شكل ضرس عملاق. «هذه لك. بلا سكر، أعدك.»"},
   {"who": "أنا", "txt": "لم تكن بلا سكر. وبعدها فرّشنا أسناننا كلنا."}],
  visual:{seq:[{img:HV42_IMG.g, ms:3758},{img:HV42_IMG.h, ms:5214},{img:HV42_IMG.i, ms:2714},{img:HV42_IMG.zahn, ms:1800}]}}}
  ]
};
