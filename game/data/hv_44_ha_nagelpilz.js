/* Rechtsstand und Gueltigkeit (U-207): fachlich geprueft am 27.12.2026 laut FALL_HV_44, Fachlicher Kern. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_44_ha_nagelpilz"]={rechtsstand:"2026-12-27",gueltigBis:"2027-04-30"};
/* Quellen (aus FALL_HV_44, Fachlicher Kern):
   - Fachinformation 005605, aponet.de
   - Fachinformation 022906, dm.de
   - Gebrauchsinformation
   - dm.de, DocMorris
   - Fachinformation 002612
   - aponet.de, dm.de
   - S1-Leitlinie Onychomykose 2022, Pharmazeutische Zeitung 23.06.2026, PTAheute
   - PTAheute, DIE PTA IN DER APOTHEKE 03/2020, Leitlinie (Schuhe)
*/
/* =====================================================================
   HV-TISCH · CUS044 · ha_nagelpilz · Der Schwimmtrainer
   Nagelpilz: wasserlöslicher Lack eine halbe Stunde vor dem Schwimmen,
   fünf Mittel mit fünf Rhythmen, Loceryl für den Schwimmer, drei Wege am
   Nagelmodell (Mechanik nagel), Pilzverstecke im Bad (Mechanik versteck),
   neun bis zwölf Monate Geduld. Motor: js/nagel_engine.js.
   Inhalt: 02_Fallsammlungen/FALL_HV_44_nagelpilz_v2.md, von Ammar
   abgenommen (27.12.2026). Wortgetreu übernommen, nur Felder umgesetzt.
   Punkte: ask3 40 · gespraech 35 · connect 40 · shelf 50 · nagel 60 ·
   versteck 30 · gespraech 35 = 290.
   Gefahr: S3 C, S5 Packung 4 (Guttaplast), S8 C.
   Situation (Text unter dem Bild) steht im Feld hint. Comics: Bildfolge
   im Takt der Sprechblasen.
   PCG44_GEO / PCG44_ZEH / PCG44_ZEHTEIL: Nagelform, gelbe Grenze, Ziele
   und Bilder des Nagelmodells. Die Stellen im Bad stehen in spots/no.
   Nach Eingang der Bilder werden die Werte hier angepasst, nicht im Motor.
===================================================================== */

var HV44_IMG = {
  a:"assets/PCG_SCN_CUS044_A_ENTRANCE_v001.webp",
  b:"assets/PCG_SCN_CUS044_B_COUNTER_v001.webp",
  c:"assets/PCG_SCN_CUS044_C_HALBSECHS_v001.webp",
  d:"assets/PCG_SCN_CUS044_D_BECKEN_v001.webp",
  e:"assets/PCG_SCN_CUS044_E_FUENF_MITTEL_v001.webp",
  f:"assets/PCG_SCN_CUS044_F_REGAL_v001.webp",
  g:"assets/PCG_SCN_CUS044_G_MODELL_v001.webp",
  h:"assets/PCG_SCN_CUS044_H_STEG_v001.webp",
  i:"assets/PCG_SCN_CUS044_I_BADESCHLAPPEN_v001.webp",
  j:"assets/PCG_SCN_CUS044_J_PODEST_v001.webp",
  k:"assets/PCG_SCN_CUS044_K_AUFWAERMEN_v001.webp",
  uhr:"assets/PCG_DET_CUS044_01_UHR_v001.webp",
  foto:"assets/PCG_DET_CUS044_02_FOTO_v001.webp",
  kal:"assets/PCG_DET_CUS044_03_KALENDER_v001.webp",
  medaille:"assets/PCG_DET_CUS044_04_MEDAILLE_v001.webp",
  m1:"assets/PCG_NAGEL_CUS044_MITTEL_1_v001.webp",
  m2:"assets/PCG_NAGEL_CUS044_MITTEL_2_v001.webp",
  m3:"assets/PCG_NAGEL_CUS044_MITTEL_3_v001.webp",
  m4:"assets/PCG_NAGEL_CUS044_MITTEL_4_v001.webp",
  m5:"assets/PCG_NAGEL_CUS044_MITTEL_5_v001.webp",
  bad:"assets/PCG_VERST_CUS044_BAD_v001.webp",
  neutral:"assets/PCG_CU_CUS044_P04_CU-NEUTRAL_v001.webp",
  talk:"assets/PCG_CU_CUS044_P05_CU-TALK_v001.webp",
  happy:"assets/PCG_CU_CUS044_P06_CU-HAPPY_v001.webp",
  upset:"assets/PCG_CU_CUS044_P07_CU-SHOCKED_v001.webp"
};

/* Nagelmodell: Leinwand 0 bis 1000. nail = Umriss, yb = untere Grenze des gelben Teils,
   bin/bag = Mülleimer und Täschchen, morgen/abend = Mitte der Uhrzeit-Karten. */
var PCG44_GEO = {"nail":"M300 640 C285 500 285 360 312 262 Q330 196 500 184 Q670 196 688 262 C715 360 715 500 700 640 Q690 712 500 716 Q310 712 300 640Z","yb":420,"bin":[250,800],"bag":[750,800],"morgen":[250,800],"abend":[750,800]};
/* Die zehn Zustände des Nagels (pixelgleich) */
var PCG44_ZEH = {
  DUENN:"assets/PCG_NAGEL_CUS044_ZEH_DUENN_v001.webp", GELB:"assets/PCG_NAGEL_CUS044_ZEH_GELB_v001.webp",
  STAUB:"assets/PCG_NAGEL_CUS044_ZEH_STAUB_v001.webp", NASS:"assets/PCG_NAGEL_CUS044_ZEH_NASS_v001.webp",
  LACK_NAGEL:"assets/PCG_NAGEL_CUS044_ZEH_LACK_NAGEL_v001.webp", LACK_HAUT:"assets/PCG_NAGEL_CUS044_ZEH_LACK_HAUT_v001.webp",
  SALBE:"assets/PCG_NAGEL_CUS044_ZEH_SALBE_v001.webp", PFLASTER:"assets/PCG_NAGEL_CUS044_ZEH_PFLASTER_v001.webp",
  WEICH:"assets/PCG_NAGEL_CUS044_ZEH_WEICH_v001.webp", GLATT:"assets/PCG_NAGEL_CUS044_ZEH_GLATT_v001.webp"
};
/* Werkzeuge (freigestellt, 28.12.2026): a = Punkt im Bild (Anteil von Breite und Hoehe), der auf
   den Arbeitspunkt des Motors kommt; w = Breite auf der Leinwand (0 bis 1000). Fehlt ein Bild,
   zeichnet der Motor das Werkzeug selbst. */
var PCG44_WERKZEUG = {
  FEILE:{src:"assets/PCG_NAGEL_CUS044_FEILE_v001.webp",a:[0.74,0.27],w:300},
  TUPFER:{src:"assets/PCG_NAGEL_CUS044_TUPFER_v001.webp",a:[0.5,0.5],w:170},
  PINSEL:{src:"assets/PCG_NAGEL_CUS044_PINSEL_v001.webp",a:[0.1,0.09],w:260},
  TUBE:{src:"assets/PCG_NAGEL_CUS044_TUBE_v001.webp",a:[0.07,0.07],w:240},
  SPATEL:{src:"assets/PCG_NAGEL_CUS044_SPATEL_v001.webp",a:[0.2,0.2],w:260},
  FLASCHE:{src:"assets/PCG_NAGEL_CUS044_FLASCHE_v001.webp",a:[0.5,0.55],w:130},
  PFLASTER:{src:"assets/PCG_NAGEL_CUS044_PFLASTER_v001.webp",a:[0.5,0.5],w:580},
  EIMER:{src:"assets/PCG_NAGEL_CUS044_EIMER_v001.webp",a:[0.5,0.42],w:190},
  TASCHE:{src:"assets/PCG_NAGEL_CUS044_TASCHE_v001.webp",a:[0.5,0.45],w:240},
  ZEIT_BECKEN:{src:"assets/PCG_NAGEL_CUS044_ZEIT_BECKEN_v001.webp",a:[0.5,0.5],w:340},
  ZEIT_BETT:{src:"assets/PCG_NAGEL_CUS044_ZEIT_BETT_v001.webp",a:[0.5,0.5],w:340}
};
/* je Teil: [Grund, Schicht (wird gewischt oder gemalt), danach ganz] */
var PCG44_ZEHTEIL = {"file":["DUENN","GELB"],"swab":["DUENN","STAUB"],"paint":["DUENN","LACK_NAGEL"],"tidy":["LACK_NAGEL"],
  "dry":["GELB","NASS"],"skin":["GELB","LACK_HAUT"],"time":["LACK_HAUT"],"salve":["GELB","SALBE"],
  "plaster":["SALBE",null,"PFLASTER"],"bath":["PFLASTER",null,"WEICH"],"scrape":["GLATT","WEICH"]};

TOPICS.ha_nagelpilz = {
  persona:"schwimm", cus:"CUS044",
  de:"Geben Sie mir den stärksten Lack!", en:"Give me your strongest lacquer!", ar:"أعطني أقوى طلاء عندكم!",
  tag:"HV",
  banner:"assets/PCG_CARD_CUS044_v001.webp",
  sub:{de:"HV-Tisch · Nagelpilz", en:"Counter · Nail fungus", ar:"الكاونتر · فطر الأظافر"},
  badges:[], src:"data/hv_44_ha_nagelpilz.js",

/* ============================== DEUTSCH ============================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Montag, 14:30",
  title:"Der Trainer und der gelbe Zeh",
  cta:"Weiter →",
  bubbles:[
   {"who": "Ich", "txt": "Eine Apotheke in Rostock. Ein Mann mit orangefarbener Badekappe kommt herein. Um seinen Hals baumelt eine Trillerpfeife."},
   {"who": "Kunde", "txt": "Vier Monate pinsle ich schon! Jeden Morgen! Und was sagt mein Zeh? Nichts."},
   {"who": "Kunde", "txt": "Der Lack taugt nichts. Geben Sie mir den stärksten, den Sie haben."}],
  visual:{seq:[{img:HV44_IMG.a, ms:5220},{img:HV44_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Szene 2 · Er hält ein kleines Fläschchen hoch",
  title:"Ein Pfiff, und er ist weg. Wähle die drei Fragen, die zählen.",
  scene:HV44_IMG.b,
  hint:"Fragen übrig: {n}.",
  pick:3,
  goodVal:10,
  okH:"Die richtigen Fragen gestellt",
  badH:"Wichtige Fragen fehlen",
  questions:[
   {"q": "Wann am Tag tragen Sie den Lack auf?", "a": "„Um halb sechs. Um sechs bin ich im Becken.“", "val": 20},
   {"q": "Welche Nägel sind gelb, und wie viel?", "a": "„Nur der große Zeh, vorne ein Drittel.“", "val": 10},
   {"q": "Hat das schon ein Arzt angeschaut?", "a": "„Im Frühjahr. Pilz, sagt er. Sonst bin ich gesund.“", "val": 10},
   {"q": "Welche Farbe hat Ihre Badehose denn?", "a": "„Orange. Passend zur Kappe.“", "val": 0},
   {"q": "Wie schnell schwimmen Sie 100 Meter?", "a": "„Schneller, als Sie fragen.“", "val": 0},
   {"q": "Ist die Pfeife nicht furchtbar laut?", "a": "Er führt es kurz vor. Zwei Kunden stehen stramm.", "val": 0}],
  expl:"Wie viele Nägel, wie viel davon und was der Arzt sagt: Das entscheidet, ob ein Lack überhaupt reicht. Die Lösung steckt aber in der Uhrzeit. Halb sechs lackiert, um sechs im Wasser."}},

 {mech:"gespraech",data:{kicker:"Szene 3 · Herr Voss, 56",
  merk:{"k": "Was ich weiß", "z": [["Bisheriger Lack", "Ciclopirox, wasserlöslich, jeden Morgen", 1], ["Eine halbe Stunde später", "im Schwimmbecken", 1], ["Nagel", "ein großer Zeh, vorderes Drittel, dick und gelb"], ["Hautarzt", "Pilz bestätigt, kein Diabetes"]]},
  title:"Was antworte ich ihm?",
  hint:"Er stellt das Fläschchen auf den Tresen und verschränkt die Arme. „Geben Sie es zu. Da ist nur Wasser drin.“",
  visual:{seq:[{img:HV44_IMG.uhr, ms:1800},{img:HV44_IMG.c, ms:1800},{img:HV44_IMG.d, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Der Lack ist gut, aber er löst sich in Wasser. Sie waschen ihn jeden Morgen gleich ab.“",p:35,tr:8,ok:true,img:HV44_IMG.upset,a:"Er lässt die Pfeife fallen. „Vier Monate. Und mein Zeh war jedes Mal geduscht.“",h:"Den Fehler in der Uhrzeit gefunden",x:"Ein wasserlöslicher Lack braucht nach dem Auftragen mindestens sechs Stunden ohne Wasser. Eine halbe Stunde vor dem Training kann er nicht wirken. Am Wirkstoff liegt es nicht."},
   {t:"„Vier Monate sind einfach zu kurz. Machen Sie genauso weiter, das dauert bei Zehen eben.“",p:15,tr:-2,img:HV44_IMG.neutral,a:"„Genauso weiter. Aye, aye.“",h:"Geduld stimmt, der Plan nicht",x:"Ein Zehennagel braucht wirklich neun bis zwölf Monate. Aber wenn der Lack jeden Morgen abgewaschen wird, hilft auch ein ganzes Jahr nicht."},
   {t:"„Schneiden Sie den gelben Teil so tief ab, wie Sie kommen. Dann ist der Pilz auch weg.“",p:0,tr:-30,img:HV44_IMG.happy,a:"„Mit der Gartenschere? Endlich mal ein Plan!“",h:"Mit der Schere gegen den Pilz",x:"Der Pilz sitzt auch im Nagelbett. Wer zu tief schneidet, verletzt die Haut und öffnet Keimen die Tür. Befallenen Nagel feilt man dünn, man schneidet ihn nicht heraus.",gefahr:true,schaden:"Die Schere rutscht ab, der Zeh blutet. Am nächsten Tag steht er im Becken, und zwei Tage später ist der Zeh dick und pocht."},
   {t:"„Dann ist Ihr Pilz wohl resistent. Lassen Sie sich vom Hautarzt lieber Tabletten geben.“",p:5,tr:-4,img:HV44_IMG.talk,a:"„Tabletten? Wegen eines Zehs?“",h:"Zu schnell aufgegeben",x:"Der Lack hatte nie eine Chance, also weiß niemand, ob er wirkt. Tabletten sind für stärkeren Befall gedacht. Bei einem Nagel und einem Drittel Fläche reicht ein Lack, wenn er haften darf."}]}},

 {mech:"connect",data:{scene:HV44_IMG.e,
  kicker:"Szene 4 · Vier Fläschchen und eine Schachtel auf dem Tresen",
  progress:"{a} von {b} Paaren gefunden",
  title:"„Das ist doch alles dasselbe“, sagt er. Welcher Rhythmus gehört zu welchem Mittel?",
  hint:"Tippe ein Mittel an, dann seinen Rhythmus.",
  okH:"Kein Mittel mehr verwechselt",
  badH:"Zwei Fläschchen vertauscht",
  per:8,
  expl:"Merk dir drei Fragen. Ist der Lack wasserfest? Dann gehören Feile und Alkohol dazu. Ist er wasserlöslich? Dann braucht er Stunden ohne Wasser. Ist es eine Salbe mit Harnstoff? Dann gehört ein Pflaster darüber. Den genauen Rhythmus liest du immer in der Packungsbeilage nach.",
  items:[
   {"n": "Loceryl", "s": "Amorolfin, wasserfest", "col": "#0F7F72",img:HV44_IMG.m1},
   {"n": "Ciclopoli", "s": "Ciclopirox, wasserlöslich", "col": "#0F7F72",img:HV44_IMG.m2},
   {"n": "Ciclocutan", "s": "Ciclopirox, wasserfest", "col": "#0F7F72",img:HV44_IMG.m3},
   {"n": "Terbinafin – 1 A Pharma", "s": "Terbinafin, wasserlöslich", "col": "#0F7F72",img:HV44_IMG.m4},
   {"n": "Canesten Extra Nagelset", "s": "Bifonazol mit Harnstoff, Salbe", "col": "#0F7F72",img:HV44_IMG.m5},
   {"n": "Vier Wochen täglich", "s": "danach einmal pro Woche", "col": "#6A4C93"},
   {"n": "Einmal pro Woche", "s": "von Anfang an, vorher feilen", "col": "#6A4C93"},
   {"n": "Jeden Tag unter ein neues Pflaster", "s": "7 bis 14 Tage, danach vier Wochen Creme", "col": "#6A4C93"},
   {"n": "Jeden zweiten Tag", "s": "dann zweimal, ab dem dritten Monat einmal pro Woche", "col": "#6A4C93"},
   {"n": "Jeden Abend", "s": "danach sechs Stunden kein Wasser", "col": "#6A4C93"}],
  pairs:[
   [0, 6, "Wasserfest und bequem. Er denkt einmal pro Woche daran, dafür gehört das Feilen dazu."],
   [1, 9, "Ohne Feilen, mit Wasser abwaschbar. Genau darum am Abend und nicht vor dem Schwimmen."],
   [2, 8, "Der Rhythmus wird jeden Monat lockerer. Einmal pro Woche kommt der alte Lack mit Alkohol herunter."],
   [3, 5, "Erst fleißig, dann bequem. Feilen ist nicht nötig, der Lack geht mit Wasser ab."],
   [4, 7, "Das ist kein Lack. Die Salbe weicht den kranken Nagel unter dem Pflaster auf, danach wird er abgeschabt."]]}},

 {mech:"shelf",data:{kicker:"Szene 5 · Er schaut zur Uhr",
  merk:{"k": "Was ich weiß", "z": [["Im Wasser", "jeden Morgen und jeden Abend", 1], ["Nagel", "ein Zeh, vorderes Drittel, dick"], ["Er sagt", "„Einmal pro Woche schaffe ich. Sonntags ist frei.“"]]},
  title:"Womit fängt er neu an?",
  scene:HV44_IMG.f,
  wer:"Kunde",
  boxes:[
   {"n": "Loceryl gegen Nagelpilz", "s": "Nagellack, Amorolfin, wasserfest", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "Einmal pro Woche? Und das Wasser macht nichts?", "h": "Der Lack passt zu seinem Leben", "x": "Er ist wasserfest und bleibt eine Woche auf dem Nagel, auch im Becken. Sonntags feilen, reinigen, lackieren, das passt in seinen Plan. Der Nagel ist dick, darum zeige ich ihm das Feilen gleich."},
   {"n": "Ciclopoli gegen Nagelpilz", "s": "Nagellack, Ciclopirox, wasserlöslich", "col": "#16B8A6", "p": 25, "tr": 2, "echo": "Der hier? Der hat mich doch im Stich gelassen.", "h": "Geht auch, wenn die Uhrzeit stimmt", "x": "Am späten Abend aufgetragen, hätte er bis zum Training seine sechs Stunden. Das ist ein richtiger Weg. Aber jeden Tag daran zu denken fällt ihm schwerer als einmal am Sonntag."},
   {"n": "Ciclocutan", "s": "Nagellack, Ciclopirox, wasserfest", "col": "#16B8A6", "p": 20, "tr": 0, "echo": "Moment, ich schreibe mit. Jeden zweiten Tag, dann … Stopp.", "h": "Wirksam, aber viel zu merken", "x": "Auch dieser Lack hält im Wasser. Der Rhythmus wechselt jeden Monat, und am Anfang muss er oft daran denken. Für ihn ist einmal pro Woche einfacher."},
   {"n": "Guttaplast", "s": "Pflaster, Salicylsäure", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "Säure! Das klingt endlich stark.", "gefahr": true, "schaden": "Die Säure frisst sich in die Haut neben dem Nagel. Mit einem offenen Zeh darf er nicht ins Becken, und der Pilz ist noch da.", "h": "Stark gegen die Falschen", "x": "Das Pflaster löst Hornhaut. Gegen den Pilz im Nagel ist es nicht gedacht, und gesunde Haut verträgt die Säure nicht."},
   {"n": "Canesten Extra Nagelset", "s": "Salbe mit Harnstoff und Bifonazol, unter Pflaster", "col": "#16B8A6", "p": 15, "tr": -2, "echo": "Ein Pflaster, das 24 Stunden trocken bleibt? Ich bin Schwimmtrainer!", "h": "Gute Methode für trockene Füße", "x": "Der Harnstoff löst den kranken Nagel schmerzlos ab, danach folgen vier Wochen Creme. Bei dicken Nägeln ist das ein guter Weg. Sein Pflaster hält im Becken aber keinen Tag."},
   {"n": "Canesten Creme", "s": "Creme, Clotrimazol", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Die hatte ich mal zwischen den Zehen.", "h": "Gut für die Haut, zu schwach für den Nagel", "x": "Eine Creme gegen Fußpilz dringt kaum durch den harten Nagel. Hat er auch Pilz zwischen den Zehen, gehört der zusätzlich behandelt, sonst steckt er den Nagel wieder an."}]}},

 {mech:"nagel",data:{kicker:"Szene 6 · Ich hole das große Modell unter dem Tresen hervor",
  title:"Drei Mittel, drei Wege. Ich zeige ihm jeden am Modell.",
  intro:HV44_IMG.g,
  nagel:"Nagel {a} von {b}",
  wege:[
   {"name": "Wasserfester Lack", "mittel": "Loceryl, Ciclocutan", "p": 20, "teile": [{"typ": "file", "name": "Feilen", "say": "Feile den gelben Teil sanft hin und her, bis er dünn und matt ist.", "hello": {"k": "Feilen? In meiner Packungsbeilage stand so etwas nicht."}, "ok": {"i": "Dünn und matt. So kommt der Wirkstoff hinein."}, "x": {"k": "He, das ist Haut!", "i": "Feile nur auf dem Nagel."}}, {"typ": "swab", "name": "Reinigen", "say": "Wisch Staub und Fett mit dem Alkoholtupfer ab.", "hello": {"k": "Das riecht wie das Büro vom Hausmeister."}, "ok": {"i": "Sauber und fettfrei. Jetzt hält der Lack."}, "x": ""}, {"typ": "paint", "name": "Lackieren", "say": "Streich den Lack dünn auf den ganzen Nagel, bis an die Ränder.", "hello": {"k": "Ganz dünn? Ich habe immer extra viel genommen."}, "ok": {"i": "Fertig. Der Lack muss noch gut trocknen, bei Loceryl etwa zehn Minuten."}, "x": {"i": "Es fehlt noch der Rand. Auch dort sitzt der Pilz."}}, {"typ": "tidy", "name": "Aufräumen", "say": "Wohin mit der Feile? Zieh sie an den richtigen Platz.", "hello": {"k": "Die gehört meiner Frau. Die kommt zurück in ihr Täschchen."}, "ok": {"k": "In den Müll? Dann muss ich ihr eine neue kaufen."}, "x": {"i": "Lieber nicht. An der Feile hängt jetzt der Pilz, und die gesunden Nägel stecken sich an."}}]},
   {"name": "Wasserlöslicher Lack", "mittel": "Ciclopoli, Terbinafin – 1 A Pharma", "p": 20, "teile": [{"typ": "dry", "name": "Trocknen", "say": "Gewaschen ist der Zeh schon. Tupfe Nagel und Haut trocken.", "hello": {"k": "Und wo ist die Feile?", "i": "Die brauchst du hier nicht."}, "ok": {"i": "Sauber und trocken. Das reicht, gefeilt wird nicht."}, "x": ""}, {"typ": "skin", "name": "Lackieren", "say": "Streich den Lack dünn auf den Nagel und auch auf die Haut rundherum.", "hello": {"k": "Auf die Haut? Ich habe immer brav im Nagel gemalt."}, "ok": {"i": "Gut. Nach etwa 30 Sekunden ist er trocken."}, "x": {"i": "Noch nicht ganz. Etwa fünf Millimeter Haut und der vordere Rand gehören dazu."}}, {"typ": "time", "name": "Uhrzeit", "say": "Wann trägt er diesen Lack auf? Zieh das Fläschchen auf die richtige Zeit.", "hello": {"k": "Morgens, wie immer. Oder?"}, "ok": {"k": "Abends also. Im Bett schwimme ich selten."}, "x": {"i": "Dann schwimmt der Lack davon. Er braucht mindestens sechs Stunden ohne Wasser."}}]},
   {"name": "Nagelset mit Harnstoff", "mittel": "Canesten Extra Nagelset", "p": 20, "teile": [{"typ": "salve", "name": "Salbe", "say": "Bedecke den ganzen Nagel dünn mit der festen Salbe.", "hello": {"k": "Salbe auf den Nagel? Der hat doch keinen Sonnenbrand."}, "ok": {"i": "Dünn bedeckt. Der Harnstoff weicht nur den kranken Nagel auf."}, "x": {"i": "Es fehlt noch der Rand."}}, {"typ": "plaster", "name": "Pflaster", "say": "Zieh das wasserfeste Pflaster über den Nagel.", "hello": {"i": "Die Pflaster liegen im Set dabei."}, "ok": {"i": "Es bleibt 24 Stunden darauf. Jeden Tag kommt ein neues."}, "x": ""}, {"typ": "bath", "name": "Baden", "say": "Einen Tag später: Zieh das Pflaster wieder ab.", "hello": {"k": "Und jetzt?", "i": "Jetzt kommt dein Element."}, "ok": {"i": "Zehn Minuten in warmes Wasser. Der kranke Nagel wird weich."}, "x": ""}, {"typ": "scrape", "name": "Schaben", "say": "Schabe das Weiche sanft mit dem Spatel ab.", "hello": {"k": "Tut das weh?", "i": "Nein, nur der weiche, kranke Teil löst sich."}, "ok": {"i": "So geht das 7 bis 14 Tage, bis nichts Weiches mehr da ist. Danach vier Wochen täglich Bifonazol-Creme."}, "x": ""}]}],
  morgen:"morgens, vor dem Training",
  abend:"abends, vor dem Schlafen",
  zeig:"Zeig mir die Bewegung",
  okH:"Drei Mittel, drei Wege",
  expl:"<ul class=\"ng-li\"><li>Wasserfester Lack: feilen, mit Alkohol reinigen, dünn auf den ganzen Nagel.</li><li>Wasserlöslicher Lack: nicht feilen. Sauber und trocken, auch auf die Haut rundherum, und abends.</li><li>Nagelset: Salbe unter Pflaster, 24 Stunden, baden, abschaben. 7 bis 14 Tage lang, danach vier Wochen Creme.</li><li>Eine Feile für den kranken Nagel nie für die gesunden benutzen. Am besten Einmalfeilen.</li></ul>",
  geo:PCG44_GEO,
  zeh:PCG44_ZEH,
  zehTeil:PCG44_ZEHTEIL,
  werkzeug:PCG44_WERKZEUG}},

 {mech:"versteck",data:{kicker:"Szene 7 · Er zeigt mir ein Foto von seinem Bad",
  title:"Der Lack allein reicht nicht. Der Pilz wartet auch zu Hause.",
  p:30,
  intro:HV44_IMG.foto,
  img:HV44_IMG.bad,
  say:"Wo wartet der Pilz? Finde sechs Stellen in seinem Bad.",
  hello:{"k": "Mein Bad? Blitzsauber! Suchen Sie ruhig."},
  cnt:"von 6 gefunden",
  spots:[
   {"id": "matte", "n": "Badematte", "t": "Alle laufen barfuß darüber. Bei mindestens 60 Grad waschen, sonst mit Hygienespüler.", "x": 470, "y": 858, "rx": 190, "ry": 62},
   {"id": "tuch", "n": "Handtuch", "t": "Ein eigenes Handtuch nur für die Füße, und auch das bei 60 Grad waschen.", "x": 150, "y": 370, "rx": 78, "ry": 130},
   {"id": "socken", "n": "Socken", "t": "Jeden Tag frische. Bei 60 Grad waschen oder Hygienespüler dazugeben.", "x": 800, "y": 872, "rx": 88, "ry": 56},
   {"id": "schuhe", "n": "Turnschuhe", "t": "Innen warm und feucht, das mag der Pilz. Schuhspray gegen Pilze benutzen und gut trocknen lassen.", "x": 150, "y": 880, "rx": 120, "ry": 60},
   {"id": "schlappen", "n": "Badeschlappen", "t": "Sie hängen noch am Preisschild! In Dusche, Umkleide und am Becken gehören sie an die Füße.", "x": 842, "y": 430, "rx": 84, "ry": 86},
   {"id": "zehen", "n": "Föhn", "t": "Den braucht er: Nach jedem Training die Füße gut trocknen, auch zwischen den Zehen. Kurz föhnen hilft.", "x": 610, "y": 508, "rx": 74, "ry": 62}],
  no:[
   {"id": "ente", "t": {"k": "Lassen Sie Kapitän Quietsch da raus!"}, "x": 400, "y": 640, "rx": 58, "ry": 50},
   {"id": "radio", "t": "Das Radio ist unschuldig. Es spielt nur alte Schlager.", "x": 590, "y": 250, "rx": 84, "ry": 56},
   {"id": "pflanze", "t": "Der Pflanze geht es prächtig. Sie steht ja auch nicht barfuß da.", "x": 866, "y": 196, "rx": 72, "ry": 96}],
  okH:"Kein Versteck mehr",
  expl:"<ul class=\"ng-li\"><li>Socken, Handtücher und Badematte: mindestens 60 Grad oder Hygienespüler.</li><li>Schuhe trocknen lassen und mit Pilzspray behandeln.</li><li>In Dusche, Umkleide und Schwimmbad Badeschlappen tragen.</li><li>Füße nach dem Wasser gut abtrocknen, auch zwischen den Zehen.</li><li>Diese Gewohnheiten behalten, auch wenn der Nagel wieder schön ist.</li></ul>"}},

 {mech:"gespraech",data:{kicker:"Szene 8 · Er steckt die Badeschlappen schon in die Tasche",
  merk:{"k": "Was ich weiß", "z": [["Lack", "ab Sonntag, einmal pro Woche"], ["Vereinsfest am See", "in zwei Wochen", 1], ["Seine Erwartung", "Bis dahin ist der Zeh wieder schön", 1]]},
  title:"Was sage ich ihm ehrlich?",
  hint:"„In zwei Wochen laufe ich beim Vereinsfest barfuß über den Steg“, sagt er. „Bis dahin ist er wieder schön, oder?“",
  visual:{seq:[{img:HV44_IMG.h, ms:1800}]},
  nachImg:HV44_IMG.kal,
  wer:"Kunde",
  options:[
   {t:"„Rechnen Sie mit neun bis zwölf Monaten. Der Nagel muss einmal ganz nachwachsen.“",p:35,tr:8,ok:true,img:HV44_IMG.happy,a:"Er atmet aus. „Eine ganze Saison also. Na gut. Ich trainiere ja auch für länger.“",h:"Ehrlich, damit er durchhält",x:"Der kranke Teil wird nicht wieder schön, er wächst heraus. Wer das weiß, hört nach zwei Monaten nicht auf. Ist nach drei Monaten nichts besser oder werden mehr Nägel gelb, geht er wieder zum Arzt."},
   {t:"„Das dauert etwas länger. Machen Sie weiter, bis der Nagel wieder besser aussieht.“",p:15,tr:-2,img:HV44_IMG.talk,a:"„Besser heißt also: fertig?“",h:"Zu früh abgepfiffen",x:"Besser ist noch nicht geheilt. Er behandelt weiter, bis der ganze Nagel gesund nachgewachsen ist. Sonst kommt der Pilz zurück."},
   {t:"„Kein Problem. Und werden noch mehr Nägel gelb, pinseln Sie den Lack dort einfach mit.“",p:0,tr:-30,img:HV44_IMG.neutral,a:"„Dann nehme ich gleich zwei Fläschchen.“",h:"Den Weg zum Arzt übersprungen",x:"Ab mehr als drei Nägeln oder wenn die Nagelwurzel befallen ist, reicht ein Lack allein nicht. Diese Grenze muss er kennen.",gefahr:true,schaden:"Ein Jahr später sind sechs Nägel gelb. Jetzt hilft kein Lack allein mehr, und er braucht lange Tabletten vom Arzt."},
   {t:"„In zwei Wochen geht das nicht. Bleiben Sie beim Fest dann lieber in festen Schuhen.“",p:5,tr:-4,img:HV44_IMG.upset,a:"„Am See? Im August? In Stiefeln?“",h:"Nein gesagt, aber nicht, wie lange",x:"Er weiß jetzt, was nicht geht, aber nicht, wie lange es dauert. Und Badeschlappen reichen beim Fest völlig."}]}},

 {mech:"comic",data:{kicker:"Szene 9 · Elf Monate später",
  title:"Gold für den großen Zeh",
  cta:"Fertig →",
  bubbles:[
   {"who": "Ich", "txt": "Kurz vor sechs am Beckenrand. Herr Voss steht in Badeschlappen da. Hinter ihm die ganze Mannschaft, auch in Badeschlappen."},
   {"who": "Ich", "txt": "Heute in der Apotheke. Er stellt den Fuß auf den Hocker wie auf ein Siegertreppchen."},
   {"who": "Kunde", "txt": "Elf Monate! Jeden Sonntag feilen, wischen, lackieren. Kein einziges Training verpasst!"},
   {"who": "Ich", "txt": "Er hängt dem Zeh eine winzige Medaille um."},
   {"who": "Ich", "txt": "Dann hat er gepfiffen. Drei Kunden haben angefangen, sich aufzuwärmen."}],
  visual:{seq:[{img:HV44_IMG.i, ms:5288},{img:HV44_IMG.j, ms:7220},{img:HV44_IMG.medaille, ms:2068},{img:HV44_IMG.k, ms:1800}]}}}
  ],

/* ============================== ENGLISH ============================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · Monday, 2:30 pm",
  title:"The coach and the yellow toe",
  cta:"Next →",
  bubbles:[
   {"who": "Me", "txt": "A pharmacy in Rostock. A man in an orange swimming cap comes in. A whistle dangles around his neck."},
   {"who": "Customer", "txt": "Four months I've been painting! Every morning! And what does my toe say? Nothing."},
   {"who": "Customer", "txt": "That lacquer is useless. Give me the strongest one you've got."}],
  visual:{seq:[{img:HV44_IMG.a, ms:4506},{img:HV44_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Scene 2 · He holds up a little bottle",
  title:"One whistle and he's gone. Choose the three questions that count.",
  scene:HV44_IMG.b,
  hint:"Questions left: {n}.",
  pick:3,
  goodVal:10,
  okH:"The right questions",
  badH:"Important questions missing",
  questions:[
   {"q": "What time do you put the lacquer on?", "a": "\"Half past five. At six I'm in the pool.\"", "val": 20},
   {"q": "Which nails are yellow, and how much?", "a": "\"Just the big toe, the front third.\"", "val": 10},
   {"q": "Has a doctor had a look at it yet?", "a": "\"In spring. Fungus, he says. Otherwise I'm healthy.\"", "val": 10},
   {"q": "What colour are your swimming trunks?", "a": "\"Orange. To match the cap.\"", "val": 0},
   {"q": "How fast do you swim 100 metres?", "a": "\"Faster than you ask questions.\"", "val": 0},
   {"q": "Isn't that whistle terribly loud?", "a": "He gives a short demonstration. Two customers stand to attention.", "val": 0}],
  expl:"How many nails, how much of them and what the doctor says: that decides whether a lacquer is enough at all. But the solution is in the time of day. Painted at half past five, in the water at six."}},

 {mech:"gespraech",data:{kicker:"Scene 3 · Mr Voss, 56",
  merk:{"k": "What I know", "z": [["Lacquer so far", "ciclopirox, water-soluble, every morning", 1], ["Half an hour later", "in the swimming pool", 1], ["Nail", "one big toe, front third, thick and yellow"], ["Dermatologist", "fungus confirmed, no diabetes"]]},
  title:"What do I answer?",
  hint:"He puts the little bottle on the counter and folds his arms. \"Admit it. That's just water in there.\"",
  visual:{seq:[{img:HV44_IMG.uhr, ms:1800},{img:HV44_IMG.c, ms:1800},{img:HV44_IMG.d, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"The lacquer is good, but it dissolves in water. You wash it straight off every morning.\"",p:35,tr:8,ok:true,img:HV44_IMG.upset,a:"He drops his whistle. \"Four months. And my toe just had a shower every time.\"",h:"Found the mistake in the timing",x:"A water-soluble lacquer needs at least six hours without water after it is applied. Half an hour before training it can't work. The active ingredient is not to blame."},
   {t:"\"Four months is simply too short. Carry on in just the same way, toes take their time.\"",p:15,tr:-2,img:HV44_IMG.neutral,a:"\"Just the same way. Aye, aye.\"",h:"Right about patience, wrong about the plan",x:"A toenail really does take nine to twelve months. But if the lacquer is washed off every morning, even a whole year won't help."},
   {t:"\"Cut the yellow part off as far down as you can get. Then the fungus will be gone too.\"",p:0,tr:-30,img:HV44_IMG.happy,a:"\"With the garden shears? A plan at last!\"",h:"Scissors against fungus",x:"The fungus is in the nail bed as well. Anyone who cuts too deep injures the skin and lets germs in. You file an affected nail thin, you don't cut it out.",gefahr:true,schaden:"The scissors slip and the toe bleeds. The next day he is in the pool, and two days later the toe is swollen and throbbing."},
   {t:"\"Then your fungus must be resistant. It would be better to ask the dermatologist for tablets.\"",p:5,tr:-4,img:HV44_IMG.talk,a:"\"Tablets? For one toe?\"",h:"Gave up too soon",x:"The lacquer never had a chance, so nobody knows whether it works. Tablets are meant for more severe infections. With one nail and a third of its surface a lacquer is enough, if it is allowed to stay on."}]}},

 {mech:"connect",data:{scene:HV44_IMG.e,
  kicker:"Scene 4 · Four little bottles and a box on the counter",
  progress:"{a} of {b} pairs found",
  title:"\"It's all the same stuff,\" he says. Which rhythm goes with which product?",
  hint:"Tap a product, then its rhythm.",
  okH:"No more mix-ups",
  badH:"Two bottles swapped",
  per:8,
  expl:"Remember three questions. Is the lacquer water-resistant? Then file and alcohol go with it. Is it water-soluble? Then it needs hours without water. Is it an ointment with urea? Then a plaster goes over it. You always check the exact rhythm in the package leaflet.",
  items:[
   {"n": "Loceryl", "s": "amorolfine, water-resistant", "col": "#0F7F72",img:HV44_IMG.m1},
   {"n": "Ciclopoli", "s": "ciclopirox, water-soluble", "col": "#0F7F72",img:HV44_IMG.m2},
   {"n": "Ciclocutan", "s": "ciclopirox, water-resistant", "col": "#0F7F72",img:HV44_IMG.m3},
   {"n": "Terbinafin – 1 A Pharma", "s": "terbinafine, water-soluble", "col": "#0F7F72",img:HV44_IMG.m4},
   {"n": "Canesten Extra Nagelset", "s": "bifonazole with urea, ointment", "col": "#0F7F72",img:HV44_IMG.m5},
   {"n": "Daily for four weeks", "s": "then once a week", "col": "#6A4C93"},
   {"n": "Once a week", "s": "right from the start, file first", "col": "#6A4C93"},
   {"n": "Every day under a new plaster", "s": "7 to 14 days, then cream for four weeks", "col": "#6A4C93"},
   {"n": "Every other day", "s": "then twice, from the third month once a week", "col": "#6A4C93"},
   {"n": "Every evening", "s": "then six hours without water", "col": "#6A4C93"}],
  pairs:[
   [0, 6, "Water-resistant and convenient. He thinks of it once a week, but filing is part of it."],
   [1, 9, "No filing, washes off with water. That is exactly why it goes on in the evening and not before a swim."],
   [2, 8, "The rhythm gets easier every month. Once a week the old lacquer comes off with alcohol."],
   [3, 5, "Hard work first, then easy. No filing needed, and the lacquer comes off with water."],
   [4, 7, "That is not a lacquer. The ointment softens the diseased nail under the plaster, then it is scraped off."]]}},

 {mech:"shelf",data:{kicker:"Scene 5 · He looks at the clock",
  merk:{"k": "What I know", "z": [["In the water", "every morning and every evening", 1], ["Nail", "one toe, front third, thick"], ["He says", "\"Once a week I can manage. Sundays are free.\""]]},
  title:"What does he start again with?",
  scene:HV44_IMG.f,
  wer:"Customer",
  boxes:[
   {"n": "Loceryl gegen Nagelpilz", "s": "nail lacquer, amorolfine, water-resistant", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "Once a week? And the water doesn't matter?", "h": "The lacquer fits his life", "x": "It is water-resistant and stays on the nail for a week, even in the pool. Filing, cleaning and painting on Sundays fits into his plan. The nail is thick, so I show him the filing right away."},
   {"n": "Ciclopoli gegen Nagelpilz", "s": "nail lacquer, ciclopirox, water-soluble", "col": "#16B8A6", "p": 25, "tr": 2, "echo": "This one? This is the one that let me down.", "h": "Works too, if the timing is right", "x": "Applied late in the evening, it would get its six hours before training. That is a proper way to do it. But remembering it every day is harder for him than once on Sunday."},
   {"n": "Ciclocutan", "s": "nail lacquer, ciclopirox, water-resistant", "col": "#16B8A6", "p": 20, "tr": 0, "echo": "Hang on, I'm taking notes. Every other day, then … stop.", "h": "Effective, but a lot to remember", "x": "This lacquer holds in water too. The rhythm changes every month, and at first he has to think of it often. Once a week is easier for him."},
   {"n": "Guttaplast", "s": "plaster, salicylic acid", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "Acid! Finally something that sounds strong.", "gefahr": true, "schaden": "The acid eats into the skin beside the nail. With an open toe he is not allowed in the pool, and the fungus is still there.", "h": "Strong against the wrong thing", "x": "The plaster dissolves hard skin. It is not meant for fungus in the nail, and healthy skin does not tolerate the acid."},
   {"n": "Canesten Extra Nagelset", "s": "ointment with urea and bifonazole, under a plaster", "col": "#16B8A6", "p": 15, "tr": -2, "echo": "A plaster that stays dry for 24 hours? I'm a swimming coach!", "h": "Good method for dry feet", "x": "The urea loosens the diseased nail painlessly, followed by four weeks of cream. With thick nails that is a good way. But his plaster won't last a day in the pool."},
   {"n": "Canesten Creme", "s": "cream, clotrimazole", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "I once had that between my toes.", "h": "Good for skin, too weak for the nail", "x": "A cream for athlete's foot hardly gets through the hard nail. If he also has fungus between his toes, that needs treating as well, or it will infect the nail again."}]}},

 {mech:"nagel",data:{kicker:"Scene 6 · I take the big model out from under the counter",
  title:"Three products, three ways. I show him each one on the model.",
  intro:HV44_IMG.g,
  nagel:"Nail {a} of {b}",
  wege:[
   {"name": "Water-resistant lacquer", "mittel": "Loceryl, Ciclocutan", "p": 20, "teile": [{"typ": "file", "name": "File", "say": "File the yellow part gently back and forth until it is thin and matt.", "hello": {"k": "File it? My package leaflet didn't say anything like that."}, "ok": {"i": "Thin and matt. Now the active ingredient can get in."}, "x": {"k": "Hey, that's skin!", "i": "File only on the nail."}}, {"typ": "swab", "name": "Clean", "say": "Wipe off dust and grease with the alcohol swab.", "hello": {"k": "That smells like the caretaker's office."}, "ok": {"i": "Clean and free of grease. The lacquer will hold now."}, "x": ""}, {"typ": "paint", "name": "Paint", "say": "Brush the lacquer thinly over the whole nail, right up to the edges.", "hello": {"k": "Really thin? I always took extra."}, "ok": {"i": "Done. The lacquer still has to dry well, with Loceryl for about ten minutes."}, "x": {"i": "The edge is still missing. The fungus sits there too."}}, {"typ": "tidy", "name": "Tidy up", "say": "Where does the file go? Drag it to the right place.", "hello": {"k": "That's my wife's. It goes back into her little bag."}, "ok": {"k": "In the bin? Then I have to buy her a new one."}, "x": {"i": "Better not. The fungus is on the file now, and the healthy nails would catch it."}}]},
   {"name": "Water-soluble lacquer", "mittel": "Ciclopoli, Terbinafin – 1 A Pharma", "p": 20, "teile": [{"typ": "dry", "name": "Dry", "say": "The toe has been washed already. Dab the nail and skin dry.", "hello": {"k": "And where is the file?", "i": "You don't need it here."}, "ok": {"i": "Clean and dry. That's enough, there is no filing."}, "x": ""}, {"typ": "skin", "name": "Paint", "say": "Brush the lacquer thinly over the nail and the skin around it too.", "hello": {"k": "On the skin? I always stayed neatly inside the nail."}, "ok": {"i": "Good. It is dry after about 30 seconds."}, "x": {"i": "Not quite yet. About five millimetres of skin and the front edge belong to it."}}, {"typ": "time", "name": "Time", "say": "When does he put this lacquer on? Drag the bottle to the right time.", "hello": {"k": "In the morning, as always. Right?"}, "ok": {"k": "Evenings, then. I rarely swim in bed."}, "x": {"i": "Then the lacquer swims away. It needs at least six hours without water."}}]},
   {"name": "Nail set with urea", "mittel": "Canesten Extra Nagelset", "p": 20, "teile": [{"typ": "salve", "name": "Ointment", "say": "Cover the whole nail thinly with the firm ointment.", "hello": {"k": "Ointment on a nail? It hasn't got sunburn."}, "ok": {"i": "Thinly covered. The urea only softens the diseased nail."}, "x": {"i": "The edge is still missing."}}, {"typ": "plaster", "name": "Plaster", "say": "Drag the waterproof plaster over the nail.", "hello": {"i": "The plasters come with the set."}, "ok": {"i": "It stays on for 24 hours. There is a new one every day."}, "x": ""}, {"typ": "bath", "name": "Bathe", "say": "One day later: pull the plaster off again.", "hello": {"k": "And now?", "i": "Now comes your element."}, "ok": {"i": "Ten minutes in warm water. The diseased nail turns soft."}, "x": ""}, {"typ": "scrape", "name": "Scrape", "say": "Gently scrape off the soft part with the spatula.", "hello": {"k": "Does it hurt?", "i": "No, only the soft, diseased part comes off."}, "ok": {"i": "This goes on for 7 to 14 days until nothing soft is left. Then bifonazole cream daily for four weeks."}, "x": ""}]}],
  morgen:"mornings, before training",
  abend:"evenings, before bed",
  zeig:"Show me the movement",
  okH:"Three products, three ways",
  expl:"<ul class=\"ng-li\"><li>Water-resistant lacquer: file, clean with alcohol, thinly over the whole nail.</li><li>Water-soluble lacquer: no filing. Clean and dry, on the skin around it too, and in the evening.</li><li>Nail set: ointment under a plaster, 24 hours, bathe, scrape. For 7 to 14 days, then cream for four weeks.</li><li>Never use a file from the affected nail on healthy ones. Disposable files are best.</li></ul>",
  geo:PCG44_GEO,
  zeh:PCG44_ZEH,
  zehTeil:PCG44_ZEHTEIL,
  werkzeug:PCG44_WERKZEUG}},

 {mech:"versteck",data:{kicker:"Scene 7 · He shows me a photo of his bathroom",
  title:"The lacquer alone is not enough. The fungus is waiting at home too.",
  p:30,
  intro:HV44_IMG.foto,
  img:HV44_IMG.bad,
  say:"Where is the fungus waiting? Find six places in his bathroom.",
  hello:{"k": "My bathroom? Spotless! Go ahead and look."},
  cnt:"of 6 found",
  spots:[
   {"id": "matte", "n": "Bath mat", "t": "Everyone walks over it barefoot. Wash it at 60 degrees or more, or add a hygiene rinse.", "x": 470, "y": 858, "rx": 190, "ry": 62},
   {"id": "tuch", "n": "Towel", "t": "A separate towel just for the feet, and wash that at 60 degrees too.", "x": 150, "y": 370, "rx": 78, "ry": 130},
   {"id": "socken", "n": "Socks", "t": "Fresh ones every day. Wash them at 60 degrees or add a hygiene rinse.", "x": 800, "y": 872, "rx": 88, "ry": 56},
   {"id": "schuhe", "n": "Trainers", "t": "Warm and damp inside, just what the fungus likes. Use an antifungal shoe spray and let them dry well.", "x": 150, "y": 880, "rx": 120, "ry": 60},
   {"id": "schlappen", "n": "Flip-flops", "t": "The price tag is still on! In the shower, the changing room and at the pool they belong on his feet.", "x": 842, "y": 430, "rx": 84, "ry": 86},
   {"id": "zehen", "n": "Hairdryer", "t": "He needs it: dry the feet well after every training, between the toes too. A quick blow-dry helps.", "x": 610, "y": 508, "rx": 74, "ry": 62}],
  no:[
   {"id": "ente", "t": {"k": "Leave Captain Squeak out of this!"}, "x": 400, "y": 640, "rx": 58, "ry": 50},
   {"id": "radio", "t": "The radio is innocent. It only plays old hits.", "x": 590, "y": 250, "rx": 84, "ry": 56},
   {"id": "pflanze", "t": "The plant is doing splendidly. Then again, it isn't standing there barefoot.", "x": 866, "y": 196, "rx": 72, "ry": 96}],
  okH:"No hiding places left",
  expl:"<ul class=\"ng-li\"><li>Socks, towels and bath mat: at least 60 degrees, or a hygiene rinse.</li><li>Let shoes dry and treat them with an antifungal spray.</li><li>Wear flip-flops in the shower, changing room and swimming pool.</li><li>Dry the feet well after swimming, between the toes too.</li><li>Keep these habits even when the nail looks good again.</li></ul>"}},

 {mech:"gespraech",data:{kicker:"Scene 8 · He is already packing the flip-flops into his bag",
  merk:{"k": "What I know", "z": [["Lacquer", "from Sunday, once a week"], ["Club party at the lake", "in two weeks", 1], ["His expectation", "the toe will look good again by then", 1]]},
  title:"What do I tell him honestly?",
  hint:"\"In two weeks I'll be walking barefoot across the jetty at our club party,\" he says. \"It'll look good again by then, won't it?\"",
  visual:{seq:[{img:HV44_IMG.h, ms:1800}]},
  nachImg:HV44_IMG.kal,
  wer:"Customer",
  options:[
   {t:"\"Reckon with nine to twelve months. The nail has to grow out completely once.\"",p:35,tr:8,ok:true,img:HV44_IMG.happy,a:"He breathes out. \"A whole season, then. All right. I train for the long run anyway.\"",h:"Honest, so that he keeps going",x:"The diseased part won't look good again, it grows out. Someone who knows that won't stop after two months. If nothing has improved after three months or more nails turn yellow, he goes back to the doctor."},
   {t:"\"It will take a little longer. Carry on until the nail is looking better again.\"",p:15,tr:-2,img:HV44_IMG.talk,a:"\"So better means finished?\"",h:"Blew the final whistle too early",x:"Better is not yet healed. He goes on treating it until the whole nail has grown back healthy. Otherwise the fungus returns."},
   {t:"\"No problem. And if any more nails turn yellow, just paint the lacquer on those too.\"",p:0,tr:-30,img:HV44_IMG.neutral,a:"\"Then I'll take two bottles straight away.\"",h:"Skipped the way to the doctor",x:"With more than three nails, or if the root of the nail is affected, a lacquer alone is not enough. He has to know this limit.",gefahr:true,schaden:"A year later six nails are yellow. Now no lacquer alone will help, and he needs a long course of tablets from the doctor."},
   {t:"\"Two weeks won't be enough. You'd better keep solid shoes on at the party, then.\"",p:5,tr:-4,img:HV44_IMG.upset,a:"\"At the lake? In August? In boots?\"",h:"Said no, but not how long",x:"He now knows what won't work, but not how long it takes. And flip-flops are quite enough for the party."}]}},

 {mech:"comic",data:{kicker:"Scene 9 · Eleven months later",
  title:"Gold for the big toe",
  cta:"Done →",
  bubbles:[
   {"who": "Me", "txt": "Just before six at the poolside. Mr Voss is standing there in flip-flops. Behind him the whole team, in flip-flops too."},
   {"who": "Me", "txt": "Today in the pharmacy. He puts his foot on the stool as if it were a winners' podium."},
   {"who": "Customer", "txt": "Eleven months! Filing, wiping, painting every Sunday. Didn't miss a single session!"},
   {"who": "Me", "txt": "He hangs a tiny medal around his toe."},
   {"who": "Me", "txt": "Then he blew his whistle. Three customers started to warm up."}],
  visual:{seq:[{img:HV44_IMG.i, ms:5186},{img:HV44_IMG.j, ms:7152},{img:HV44_IMG.medaille, ms:1898},{img:HV44_IMG.k, ms:1800}]}}}
  ],

/* ============================== العربية ============================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · الاثنين، الساعة 14:30",
  title:"المدرّب والإصبع الأصفر",
  cta:"التالي ←",
  bubbles:[
   {"who": "أنا", "txt": "صيدلية في Rostock. يدخل رجل بقبعة سباحة برتقالية، وتتدلى من رقبته صافرة."},
   {"who": "الزبون", "txt": "أربعة أشهر وأنا أطلي! كل صباح! وماذا يقول إصبعي؟ لا شيء."},
   {"who": "الزبون", "txt": "هذا الطلاء بلا فائدة. أعطني أقوى طلاء عندكم."}],
  visual:{seq:[{img:HV44_IMG.a, ms:3588},{img:HV44_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"المشهد 2 · يرفع عبوة صغيرة",
  title:"صفرة واحدة ويختفي. اختر الأسئلة الثلاثة المهمة.",
  scene:HV44_IMG.b,
  hint:"الأسئلة المتبقية: {n}.",
  pick:3,
  goodVal:10,
  okH:"الأسئلة الصحيحة",
  badH:"تنقص أسئلة مهمة",
  questions:[
   {"q": "في أي ساعة تضع الطلاء؟", "a": "«الخامسة والنصف. وفي السادسة أكون في المسبح.»", "val": 20},
   {"q": "أي ظفر أصفر، وكم منه؟", "a": "«إصبع القدم الكبير فقط، الثلث الأمامي.»", "val": 10},
   {"q": "هل فحصه طبيب من قبل؟", "a": "«في الربيع. قال إنه فطر. وغير ذلك أنا سليم.»", "val": 10},
   {"q": "ما لون سروال السباحة؟", "a": "«برتقالي. يناسب القبعة.»", "val": 0},
   {"q": "كم تسبح في مئة متر؟", "a": "«أسرع من أسئلتك.»", "val": 0},
   {"q": "أليست صافرتك عالية؟", "a": "يجرّبها قليلاً، فيقف زبونان في وضع الاستعداد.", "val": 0}],
  expl:"كم ظفراً، وكم من مساحته، وماذا قال الطبيب: هذا يحدد هل يكفي الطلاء أصلاً. لكن الحل في الساعة. يطلي في الخامسة والنصف، وفي السادسة هو في الماء."}},

 {mech:"gespraech",data:{kicker:"المشهد 3 · السيد Voss، ‏56 عاماً",
  merk:{"k": "ما أعرفه", "z": [["الطلاء حتى الآن", "سيكلوبيروكس، يذوب في الماء، كل صباح", 1], ["بعد نصف ساعة", "في المسبح", 1], ["الظفر", "إصبع كبير واحد، الثلث الأمامي، سميك وأصفر"], ["طبيب الجلد", "أكّد الفطر، ولا سكري"]]},
  title:"بماذا أجيبه؟",
  hint:"يضع العبوة على الطاولة ويعقد ذراعيه. «اعترف. ليس فيها إلا ماء.»",
  visual:{seq:[{img:HV44_IMG.uhr, ms:1800},{img:HV44_IMG.c, ms:1800},{img:HV44_IMG.d, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«الطلاء جيد، لكنه يذوب في الماء. وأنت تغسله كل صباح بعد وضعه.»",p:35,tr:8,ok:true,img:HV44_IMG.upset,a:"تسقط الصافرة من فمه. «أربعة أشهر، وإصبعي يستحم كل مرة.»",h:"وجدتَ الخطأ في الساعة",x:"الطلاء الذي يذوب في الماء يحتاج بعد وضعه إلى ست ساعات على الأقل بلا ماء. وقبل التدريب بنصف ساعة لا يمكن أن يعمل. المشكلة ليست في المادة الفعالة."},
   {t:"«أربعة أشهر مدة قصيرة. واصل كما أنت تماماً، فأصابع القدم بطيئة.»",p:15,tr:-2,img:HV44_IMG.neutral,a:"«كما أنا تماماً. حاضر.»",h:"الصبر صحيح والخطة خاطئة",x:"ظفر القدم يحتاج فعلاً إلى تسعة أشهر حتى اثني عشر. لكن إذا غُسل الطلاء كل صباح، فلن تنفع سنة كاملة."},
   {t:"«قصّ الجزء الأصفر إلى أعمق ما تستطيع. وعندها يزول الفطر معه أيضاً.»",p:0,tr:-30,img:HV44_IMG.happy,a:"«بمقص الحديقة؟ أخيراً خطة واضحة!»",h:"مقص ضد الفطر",x:"الفطر موجود في سرير الظفر أيضاً. ومن يقصّ عميقاً يجرح الجلد ويفتح الباب للجراثيم. الظفر المصاب يُبرد حتى يرقّ، ولا يُقصّ من جذوره.",gefahr:true,schaden:"ينزلق المقص وينزف الإصبع. في اليوم التالي ينزل إلى المسبح، وبعد يومين يتورم الإصبع وينبض."},
   {t:"«إذن الفطر عندك مقاوم. اطلب من طبيب الجلد أقراصاً، فهي أفضل لك.»",p:5,tr:-4,img:HV44_IMG.talk,a:"«أقراص؟ من أجل إصبع واحد؟»",h:"استسلمتَ بسرعة",x:"لم تُعطَ للطلاء فرصة أصلاً، فلا أحد يعرف هل يعمل. والأقراص للإصابات الأشد. ومع ظفر واحد وثلث مساحته يكفي الطلاء، إذا بقي في مكانه."}]}},

 {mech:"connect",data:{scene:HV44_IMG.e,
  kicker:"المشهد 4 · أربع عبوات صغيرة وعلبة على الطاولة",
  progress:"{a} من {b} أزواج",
  title:"يقول: «كلها الشيء نفسه.» أي موعد يخص أي دواء؟",
  hint:"اضغط على دواء، ثم على موعده.",
  okH:"لن تخلط بينها بعد الآن",
  badH:"تبادلت عبوتان مكانيهما",
  per:8,
  expl:"تذكّر ثلاثة أسئلة. هل الطلاء مقاوم للماء؟ إذن معه المبردة والكحول. هل يذوب في الماء؟ إذن يحتاج إلى ساعات بلا ماء. هل هو مرهم باليوريا؟ إذن توضع فوقه لاصقة. والموعد الدقيق تقرؤه دائماً في النشرة.",
  items:[
   {"n": "<bdi lang=\"de\" dir=\"ltr\">Loceryl</bdi>", "s": "أمورولفين، مقاوم للماء", "col": "#0F7F72",img:HV44_IMG.m1},
   {"n": "<bdi lang=\"de\" dir=\"ltr\">Ciclopoli</bdi>", "s": "سيكلوبيروكس، يذوب في الماء", "col": "#0F7F72",img:HV44_IMG.m2},
   {"n": "<bdi lang=\"de\" dir=\"ltr\">Ciclocutan</bdi>", "s": "سيكلوبيروكس، مقاوم للماء", "col": "#0F7F72",img:HV44_IMG.m3},
   {"n": "<bdi lang=\"de\" dir=\"ltr\">Terbinafin – 1 A Pharma</bdi>", "s": "تيربينافين، يذوب في الماء", "col": "#0F7F72",img:HV44_IMG.m4},
   {"n": "<bdi lang=\"de\" dir=\"ltr\">Canesten Extra Nagelset</bdi>", "s": "بيفونازول مع اليوريا، مرهم", "col": "#0F7F72",img:HV44_IMG.m5},
   {"n": "أربعة أسابيع كل يوم", "s": "ثم مرة في الأسبوع", "col": "#6A4C93"},
   {"n": "مرة في الأسبوع", "s": "من البداية، مع البرد قبله", "col": "#6A4C93"},
   {"n": "كل يوم تحت لاصقة جديدة", "s": "من 7 إلى 14 يوماً، ثم أربعة أسابيع من الكريم", "col": "#6A4C93"},
   {"n": "يوماً بعد يوم", "s": "ثم مرتين، ومن الشهر الثالث مرة في الأسبوع", "col": "#6A4C93"},
   {"n": "كل مساء", "s": "وبعده ست ساعات بلا ماء", "col": "#6A4C93"}],
  pairs:[
   [0, 6, "مقاوم للماء ومريح. يتذكره مرة في الأسبوع، لكن البرد جزء منه."],
   [1, 9, "بلا برد، ويُغسل بالماء. لذلك يوضع مساءً، لا قبل السباحة."],
   [2, 8, "يخفّ الموعد كل شهر. ومرة في الأسبوع يُزال الطلاء القديم بالكحول."],
   [3, 5, "جهد في البداية ثم راحة. لا يحتاج إلى برد، ويُزال بالماء."],
   [4, 7, "هذا ليس طلاءً. المرهم يليّن الظفر المصاب تحت اللاصقة، ثم يُكشط."]]}},

 {mech:"shelf",data:{kicker:"المشهد 5 · ينظر إلى الساعة",
  merk:{"k": "ما أعرفه", "z": [["في الماء", "كل صباح وكل مساء", 1], ["الظفر", "إصبع واحد، الثلث الأمامي، سميك"], ["يقول", "«مرة في الأسبوع أستطيع. الأحد عطلتي.»"]]},
  title:"بماذا يبدأ من جديد؟",
  scene:HV44_IMG.f,
  wer:"الزبون",
  boxes:[
   {"n": "Loceryl gegen Nagelpilz", "s": "طلاء أظافر، أمورولفين، مقاوم للماء", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "مرة في الأسبوع؟ والماء لا يؤثر فيه؟", "h": "الطلاء يناسب حياته", "x": "هو مقاوم للماء ويبقى أسبوعاً على الظفر حتى في المسبح. يوم الأحد يبرد وينظّف ويطلي، وهذا يناسب برنامجه. والظفر سميك، لذلك أريه البرد الآن."},
   {"n": "Ciclopoli gegen Nagelpilz", "s": "طلاء أظافر، سيكلوبيروكس، يذوب في الماء", "col": "#16B8A6", "p": 25, "tr": 2, "echo": "هذا؟ لقد خذلني!", "h": "يصلح أيضاً إذا صحّت الساعة", "x": "إذا وضعه في آخر المساء حصل على ساعاته الست قبل التدريب. وهذه طريقة صحيحة. لكن تذكّره كل يوم أصعب عليه من مرة يوم الأحد."},
   {"n": "Ciclocutan", "s": "طلاء أظافر، سيكلوبيروكس، مقاوم للماء", "col": "#16B8A6", "p": 20, "tr": 0, "echo": "لحظة، أكتب. يوماً بعد يوم، ثم … توقف.", "h": "فعّال، لكن مواعيده كثيرة", "x": "هذا الطلاء أيضاً يثبت في الماء. لكن موعده يتغير كل شهر، وفي البداية عليه أن يتذكره كثيراً. مرة في الأسبوع أسهل له."},
   {"n": "Guttaplast", "s": "لاصقة، حمض الساليسيليك", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "حمض! أخيراً شيء يبدو قوياً.", "gefahr": true, "schaden": "يأكل الحمض الجلد بجانب الظفر. وبإصبع مجروح لا يُسمح له بالمسبح، والفطر ما زال موجوداً.", "h": "قوي على الهدف الخطأ", "x": "هذه اللاصقة تذيب الجلد القاسي. وهي ليست لفطر الأظافر، والجلد السليم لا يتحمّل الحمض."},
   {"n": "Canesten Extra Nagelset", "s": "مرهم باليوريا والبيفونازول، تحت لاصقة", "col": "#16B8A6", "p": 15, "tr": -2, "echo": "لاصقة تبقى جافة 24 ساعة؟ أنا مدرّب سباحة!", "h": "طريقة جيدة لقدمين جافتين", "x": "اليوريا (Harnstoff) تفكك الظفر المصاب بلا ألم، وبعدها أربعة أسابيع من الكريم. وهي طريقة جيدة للأظافر السميكة. لكن لاصقته لن تصمد يوماً في المسبح."},
   {"n": "Canesten Creme", "s": "كريم، كلوتريمازول", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "استعملته مرة بين أصابع قدمي.", "h": "جيد للجلد وضعيف للظفر", "x": "كريم فطر القدم لا يكاد يخترق الظفر القاسي. وإذا كان عنده فطر بين الأصابع أيضاً، فيجب علاجه معه، وإلا عادت العدوى إلى الظفر."}]}},

 {mech:"nagel",data:{kicker:"المشهد 6 · أُخرج النموذج الكبير من تحت الطاولة",
  title:"ثلاثة أدوية وثلاث طرق. أريه كل طريقة على النموذج.",
  intro:HV44_IMG.g,
  nagel:"الظفر {a} من {b}",
  wege:[
   {"name": "طلاء مقاوم للماء", "mittel": "Loceryl, Ciclocutan", "p": 20, "teile": [{"typ": "file", "name": "البرد", "say": "ابرد الجزء الأصفر بلطف ذهاباً وإياباً حتى يصير رقيقاً بلا لمعان.", "hello": {"k": "أبرده؟ لم أقرأ هذا في نشرتي."}, "ok": {"i": "رقيق وبلا لمعان. هكذا تدخل المادة الفعالة."}, "x": {"k": "مهلاً، هذا جلد!", "i": "ابرد الظفر فقط."}}, {"typ": "swab", "name": "التنظيف", "say": "امسح الغبار والدهون بالمسحة الكحولية.", "hello": {"k": "رائحته مثل غرفة عامل الصيانة."}, "ok": {"i": "نظيف وبلا دهون. الآن يثبت الطلاء."}, "x": ""}, {"typ": "paint", "name": "الطلاء", "say": "ضع الطلاء طبقة رقيقة على الظفر كله، حتى الحواف.", "hello": {"k": "طبقة رقيقة؟ كنت دائماً أضع الكثير."}, "ok": {"i": "انتهى. يبقى أن يجف الطلاء جيداً، ومع Loceryl نحو عشر دقائق."}, "x": {"i": "بقيت الحافة. الفطر موجود هناك أيضاً."}}, {"typ": "tidy", "name": "الترتيب", "say": "أين تذهب المبردة؟ اسحبها إلى المكان الصحيح.", "hello": {"k": "هذه لزوجتي. سأعيدها إلى حقيبتها الصغيرة."}, "ok": {"k": "في القمامة؟ إذن عليّ أن أشتري لها واحدة جديدة."}, "x": {"i": "الأفضل ألا تعيدها. الفطر صار على المبردة، وقد تنتقل العدوى إلى الأظافر السليمة."}}]},
   {"name": "طلاء يذوب في الماء", "mittel": "Ciclopoli, Terbinafin – 1 A Pharma", "p": 20, "teile": [{"typ": "dry", "name": "التجفيف", "say": "غُسل الإصبع من قبل. جفّف الظفر والجلد بلطف.", "hello": {"k": "وأين المبردة؟", "i": "لا تحتاج إليها هنا."}, "ok": {"i": "نظيف وجاف. هذا يكفي، ولا نبرد."}, "x": ""}, {"typ": "skin", "name": "الطلاء", "say": "ضع الطلاء طبقة رقيقة على الظفر وعلى الجلد حوله أيضاً.", "hello": {"k": "على الجلد؟ كنت دائماً ألتزم بحدود الظفر."}, "ok": {"i": "جيد. يجف بعد نحو 30 ثانية."}, "x": {"i": "لم ينتهِ بعد. نحو خمسة مليمترات من الجلد والحافة الأمامية من ضمنه."}}, {"typ": "time", "name": "الوقت", "say": "متى يضع هذا الطلاء؟ اسحب العبوة إلى الوقت الصحيح.", "hello": {"k": "صباحاً كالعادة. صحيح؟"}, "ok": {"k": "مساءً إذن. نادراً ما أسبح في السرير."}, "x": {"i": "عندها يسبح الطلاء بعيداً. يحتاج إلى ست ساعات على الأقل بلا ماء."}}]},
   {"name": "طقم الأظافر باليوريا", "mittel": "Canesten Extra Nagelset", "p": 20, "teile": [{"typ": "salve", "name": "المرهم", "say": "غطِّ الظفر كله بطبقة رقيقة من المرهم المتماسك.", "hello": {"k": "مرهم على الظفر؟ لم تحرقه الشمس."}, "ok": {"i": "طبقة رقيقة. اليوريا تليّن الظفر المصاب فقط."}, "x": {"i": "بقيت الحافة."}}, {"typ": "plaster", "name": "اللاصقة", "say": "اسحب اللاصقة المقاومة للماء فوق الظفر.", "hello": {"i": "اللاصقات موجودة داخل الطقم."}, "ok": {"i": "تبقى 24 ساعة. وكل يوم لاصقة جديدة."}, "x": ""}, {"typ": "bath", "name": "الحمّام المائي", "say": "بعد يوم: انزع اللاصقة من جديد.", "hello": {"k": "والآن؟", "i": "الآن يأتي عالمك."}, "ok": {"i": "عشر دقائق في ماء دافئ. فيلين الظفر المصاب."}, "x": ""}, {"typ": "scrape", "name": "الكشط", "say": "اكشط الجزء اللين بلطف بالملعقة الصغيرة (Spatel).", "hello": {"k": "هل يؤلم؟", "i": "لا، يخرج الجزء اللين المصاب فقط."}, "ok": {"i": "يتكرر ذلك من 7 إلى 14 يوماً حتى لا يبقى شيء لين. ثم أربعة أسابيع من كريم Bifonazol كل يوم."}, "x": ""}]}],
  morgen:"صباحاً، قبل التدريب",
  abend:"مساءً، قبل النوم",
  zeig:"أرني الحركة",
  okH:"ثلاثة أدوية وثلاث طرق",
  expl:"<ul class=\"ng-li\"><li>طلاء مقاوم للماء: برد، ثم تنظيف بالكحول، ثم طبقة رقيقة على الظفر كله.</li><li>طلاء يذوب في الماء: بلا برد. ظفر نظيف وجاف، وعلى الجلد حوله أيضاً، وفي المساء.</li><li>طقم الأظافر: مرهم تحت لاصقة 24 ساعة، ثم ماء دافئ، ثم كشط. من 7 إلى 14 يوماً، وبعدها أربعة أسابيع من الكريم.</li><li>مبردة الظفر المصاب لا تُستعمل للأظافر السليمة أبداً. والأفضل مبارد لمرة واحدة.</li></ul>",
  geo:PCG44_GEO,
  zeh:PCG44_ZEH,
  zehTeil:PCG44_ZEHTEIL,
  werkzeug:PCG44_WERKZEUG}},

 {mech:"versteck",data:{kicker:"المشهد 7 · يريني صورة حمّامه",
  title:"الطلاء وحده لا يكفي. الفطر ينتظر في البيت أيضاً.",
  p:30,
  intro:HV44_IMG.foto,
  img:HV44_IMG.bad,
  say:"أين يختبئ الفطر؟ ابحث عن ستة أماكن في حمّامه.",
  hello:{"k": "حمّامي؟ يلمع نظافة! ابحث كما تشاء."},
  cnt:"من 6",
  spots:[
   {"id": "matte", "n": "سجادة الحمّام", "t": "يمشي عليها الجميع حفاة. تُغسل على 60 درجة على الأقل، أو مع معقّم غسيل (Hygienespüler).", "x": 470, "y": 858, "rx": 190, "ry": 62},
   {"id": "tuch", "n": "المنشفة", "t": "منشفة خاصة للقدمين فقط، وتُغسل هي أيضاً على 60 درجة.", "x": 150, "y": 370, "rx": 78, "ry": 130},
   {"id": "socken", "n": "الجوارب", "t": "جوارب نظيفة كل يوم. تُغسل على 60 درجة، أو مع معقّم غسيل.", "x": 800, "y": 872, "rx": 88, "ry": 56},
   {"id": "schuhe", "n": "الحذاء الرياضي", "t": "داخله دافئ ورطب، والفطر يحب ذلك. يستعمل بخاخ أحذية مضاداً للفطر ويتركه يجف جيداً.", "x": 150, "y": 880, "rx": 120, "ry": 60},
   {"id": "schlappen", "n": "الشبشب", "t": "ما زال عليه السعر! مكانه في القدمين: في الدش وغرفة الملابس وعند المسبح.", "x": 842, "y": 430, "rx": 84, "ry": 86},
   {"id": "zehen", "n": "مجفف الشعر", "t": "يحتاج إليه: يجفف قدميه جيداً بعد كل تدريب، وبين الأصابع أيضاً. وتجفيف قصير بالهواء يساعد.", "x": 610, "y": 508, "rx": 74, "ry": 62}],
  no:[
   {"id": "ente", "t": {"k": "اترك القبطان بطّوط وشأنه!"}, "x": 400, "y": 640, "rx": 58, "ry": 50},
   {"id": "radio", "t": "الراديو بريء. لا يبثّ إلا أغاني قديمة.", "x": 590, "y": 250, "rx": 84, "ry": 56},
   {"id": "pflanze", "t": "النبتة بأحسن حال. فهي لا تقف هنا حافية.", "x": 866, "y": 196, "rx": 72, "ry": 96}],
  okH:"لم يبقَ مخبأ",
  expl:"<ul class=\"ng-li\"><li>الجوارب والمناشف وسجادة الحمّام: 60 درجة على الأقل، أو معقّم غسيل.</li><li>يترك الحذاء يجف ويستعمل له بخاخاً مضاداً للفطر.</li><li>يلبس الشبشب في الدش وغرفة الملابس والمسبح.</li><li>يجفف قدميه جيداً بعد الماء، وبين الأصابع أيضاً.</li><li>يحافظ على هذه العادات حتى بعد أن يعود الظفر جميلاً.</li></ul>"}},

 {mech:"gespraech",data:{kicker:"المشهد 8 · يضع الشبشب في حقيبته",
  merk:{"k": "ما أعرفه", "z": [["الطلاء", "من يوم الأحد، مرة في الأسبوع"], ["حفل النادي عند البحيرة", "بعد أسبوعين", 1], ["ما يتوقعه", "أن يعود الظفر جميلاً حتى ذلك اليوم", 1]]},
  title:"ماذا أقول له بصراحة؟",
  hint:"يقول: «بعد أسبوعين أمشي حافياً على الرصيف في حفل النادي. سيكون جميلاً حتى ذلك اليوم، صحيح؟»",
  visual:{seq:[{img:HV44_IMG.h, ms:1800}]},
  nachImg:HV44_IMG.kal,
  wer:"الزبون",
  options:[
   {t:"«توقّع تسعة أشهر حتى اثني عشر. يجب أن ينمو الظفر كله من جديد.»",p:35,tr:8,ok:true,img:HV44_IMG.happy,a:"يزفر. «موسم كامل إذن. حسناً. أنا أتدرب دائماً لمدة طويلة.»",h:"صراحة تجعله يستمر",x:"الجزء المصاب لا يعود جميلاً، بل ينمو إلى الخارج. ومن يعرف ذلك لا يتوقف بعد شهرين. وإذا لم يتحسن شيء بعد ثلاثة أشهر أو اصفرّت أظافر أخرى، يعود إلى الطبيب."},
   {t:"«يحتاج إلى وقت أطول قليلاً. واصل إلى أن يصبح شكل الظفر أفضل.»",p:15,tr:-2,img:HV44_IMG.talk,a:"«أفضل يعني انتهينا؟»",h:"صفرة النهاية قبل وقتها",x:"الأفضل ليس شفاءً. يواصل العلاج إلى أن ينمو ظفر سليم كامل. وإلا عاد الفطر."},
   {t:"«لا مشكلة. وإذا اصفرّت أظافر أخرى، فضع عليها الطلاء نفسه أيضاً.»",p:0,tr:-30,img:HV44_IMG.neutral,a:"«إذن آخذ عبوتين فوراً.»",h:"تجاوزتَ الطريق إلى الطبيب",x:"مع أكثر من ثلاثة أظافر، أو إذا أصيب جذر الظفر، لا يكفي الطلاء وحده. ويجب أن يعرف هذا الحد.",gefahr:true,schaden:"بعد عام تصفرّ ستة أظافر. لم يعد الطلاء وحده يكفي، ويحتاج إلى أقراص من الطبيب مدة طويلة."},
   {t:"«لا يمكن ذلك في أسبوعين. الأفضل أن تبقى في الحفل بحذاء مغلق.»",p:5,tr:-4,img:HV44_IMG.upset,a:"«عند البحيرة؟ في آب؟ بجزمة؟»",h:"قلتَ لا، ولم تقل كم المدة",x:"صار يعرف ما لا يمكن، لكنه لا يعرف كم يحتاج. والشبشب يكفي في الحفل تماماً."}]}},

 {mech:"comic",data:{kicker:"المشهد 9 · بعد أحد عشر شهراً",
  title:"ذهبية للإصبع الكبير",
  cta:"انتهى ←",
  bubbles:[
   {"who": "أنا", "txt": "قبيل السادسة عند حافة المسبح. يقف السيد Voss بالشبشب، وخلفه الفريق كله بالشبشب أيضاً."},
   {"who": "أنا", "txt": "اليوم في الصيدلية. يضع قدمه على الكرسي الصغير كأنه منصة الفائزين."},
   {"who": "الزبون", "txt": "أحد عشر شهراً! كل أحد أبرد وأمسح وأطلي. لم يفتني تدريب واحد!"},
   {"who": "أنا", "txt": "يعلّق ميدالية صغيرة جداً على إصبع قدمه."},
   {"who": "أنا", "txt": "ثم أطلق صافرته. فبدأ ثلاثة زبائن بالإحماء."}],
  visual:{seq:[{img:HV44_IMG.i, ms:4030},{img:HV44_IMG.j, ms:5690},{img:HV44_IMG.medaille, ms:1966},{img:HV44_IMG.k, ms:1800}]}}}
  ]
};
