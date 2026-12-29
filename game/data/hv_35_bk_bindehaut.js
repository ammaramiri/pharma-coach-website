/* Rechtsstand und Gueltigkeit (U-207): fachlich geprueft am 24.12.2026 laut FALL_HV_35, Fachlicher Kern. */
window.PC_STAND=window.PC_STAND||{};window.PC_STAND["hv_35_bk_bindehaut"]={rechtsstand:"2026-12-24",gueltigBis:"2027-12-31"};
/* Quellen (aus FALL_HV_35, Fachlicher Kern):
   - gesund.bund.de „Bindehautentzündung“
   - gesund.bund.de; aponet.de
   - apotheken.de; KRH-Liste „Haltbarkeit nach Anbruch“
   - LZG NRW, Merkblatt „Augengrippe“
   - LZG NRW, Empfehlungen für Gemeinschaftseinrichtungen (11/2024)
   - LGL Bayern; infektionsschutz.de
   - Kreis Stormarn, Merkblatt Adenovirus 2025
   - Fachinformation Visine Yxin (Stand 05/2025)
   - aponet.de
*/
/* =====================================================================
   HV-TISCH · CUS035 · bk_bindehaut · Der Friseur
   Bindehautentzündung, beide Augen, nach Erkältung: keine fremden
   Antibiotika-Tropfen, Verdacht auf Ansteckung, Salon schützen.
   Inhalt: 02_Fallsammlungen/FALL_HV_35_bindehaut_v2.md, von Ammar
   abgenommen (24.12.2026). Wortgetreu übernommen, nur Felder umgesetzt.
   Punkte: ask3 40 · gespraech 45 · mcq 50 · gespraech 35 · truefalse 30 = 200.
   mcq: 1 von höchstens 3. Gefahr: S3 C, S4 C, S5 C.
   Keine neue Mechanik. Personen und Orte konstruiert. Keine Markennamen.
   Situation (Text unter dem Bild) steht im Feld hint. Comics: Bildfolge
   im Takt der Sprechblasen. P06 (klare Augen) erst am Ende.
   27.12.2026: Schritt 4 ist jetzt ein Regal (shelf, 6 Packungen) statt mcq
   (Auftrag HV-Tisch, AUFTRAG_Technik_Regale_HV33_bis_HV41).
===================================================================== */

var HV35_IMG = {
  a:"assets/PCG_SCN_CUS035_A_ENTRANCE_v001.webp",
  b:"assets/PCG_SCN_CUS035_B_COUNTER_v001.webp",
  c:"assets/PCG_SCN_CUS035_C_GESPRAECH_v001.webp",
  d:"assets/PCG_SCN_CUS035_D_HANDTUCH_v001.webp",
  e:"assets/PCG_SCN_CUS035_E_ANRUF_v001.webp",
  f:"assets/PCG_SCN_CUS035_F_BERATUNG_v001.webp",
  g:"assets/PCG_SCN_CUS035_G_SOFA_v001.webp",
  h:"assets/PCG_SCN_CUS035_H_SALON_v001.webp",
  i:"assets/PCG_SCN_CUS035_I_ZURUECK_v001.webp",
  flasche:"assets/PCG_DET_CUS035_01_FLAESCHCHEN_v001.webp",
  augen:"assets/PCG_DET_CUS035_02_AUGEN_v001.webp",
  spiegel:"assets/PCG_DET_CUS035_03_SPIEGEL_v001.webp",
  regeln:"assets/PCG_DET_CUS035_04_REGELN_v001.webp",
  neutral:"assets/PCG_CU_CUS035_P04_CU-NEUTRAL_v001.webp",
  talk:"assets/PCG_CU_CUS035_P05_CU-TALK_v001.webp",
  upset:"assets/PCG_CU_CUS035_P07_CU-WORRIED_v001.webp"
};

TOPICS.bk_bindehaut = {
  persona:"friseur", cus:"CUS035",
  de:"Sind diese Augentropfen noch gut?", en:"Are these eye drops still good?", ar:"هل ما زالت هذه القطرة صالحة؟",
  tag:"HV",
  banner:"assets/PCG_CARD_CUS035_v001.webp",
  sub:{de:"HV-Tisch · Bindehautentzündung", en:"Counter · Conjunctivitis", ar:"الكاونتر · التهاب الملتحمة"},
  badges:[],

/* ============================== DEUTSCH ============================== */
  steps:[
 {mech:"comic",data:{kicker:"Szene 1 · Donnerstag, 8:40",
  title:"Ein Friseur mit roten Augen",
  cta:"Weiter →",
  bubbles:[
   {"who": "Ich", "txt": "Eine Apotheke in Nürnberg, kurz nach dem Öffnen. Ein Mann in Friseurschürze kommt herein, beide Augen rot und nass."},
   {"who": "Kunde", "txt": "Guten Morgen. Nur eine kurze Frage: Sind diese Augentropfen noch gut?"},
   {"who": "Kunde", "txt": "Um neun sitzt der erste Kunde bei mir. So kann ich keinen Bart schneiden."}],
  visual:{seq:[{img:HV35_IMG.a, ms:5050},{img:HV35_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Szene 2 · Beide Augen rot, seit zwei Tagen · nach einer Erkältung",
  title:"Herr Reinhardt will nur eine Antwort. Wähle die drei Fragen, die jetzt entscheiden.",
  visual:{seq:[{img:HV35_IMG.c, ms:1800},{img:HV35_IMG.augen, ms:1800}]},
  hint:"Fragen übrig: {n}.",
  pick:3,
  goodVal:10,
  okH:"Die richtigen Fragen gestellt",
  badH:"Wichtige Fragen fehlen",
  questions:[
   {"q": "Haben Sie Schmerzen, oder sehen Sie schlechter?", "a": "„Nein. Es brennt nur, und ich sehe scharf.“", "val": 20},
   {"q": "Tragen Sie Kontaktlinsen, auch nur manchmal?", "a": "„Nein, noch nie. Ich brauche auch keine Brille.“", "val": 10},
   {"q": "Kommen Sie Ihren Kunden bei der Arbeit nahe?", "a": "„Den ganzen Tag. Bärte, Augenbrauen, alles.“", "val": 10},
   {"q": "Seit wann ist das Fläschchen schon offen?", "a": "„Seit drei Monaten. Es war im Kühlschrank.“", "val": 0},
   {"q": "Nehmen Sie etwas gegen die Erkältung ein?", "a": "„Nur Hustenbonbons. Die ist fast weg.“", "val": 0},
   {"q": "Haben Sie heute viele Termine im Salon?", "a": "„Elf. Der erste ist um neun.“", "val": 0}],
  expl:"Schmerzen und schlechteres Sehen wären Warnzeichen. Mit Kontaktlinsen müsste er sofort zum Augenarzt. Und seine Arbeit zeigt, wen er anstecken könnte. Die Frage nach dem Fläschchen klingt wichtig, führt aber in die falsche Richtung: Auch in einem frischen Fläschchen wären es die Tropfen seiner Frau."}},

 {mech:"gespraech",data:{kicker:"Szene 3 · Herr Reinhardt, 38 · hält das Fläschchen hoch",
  merk:{"k": "Was ich weiß", "z": [["Augen", "beide rot, wässrig, seit 2 Tagen"], ["Warnzeichen", "keine"], ["Kontaktlinsen", "keine"], ["Fläschchen", "Antibiotikum seiner Frau, seit 3 Monaten offen", 1]]},
  title:"Er wartet auf ein Ja. Was antworte ich?",
  hint:"Auf dem Fläschchen steht Ofloxacin. „Meine Frau hatte im Sommer dasselbe. Da hat es super geholfen.“",
  visual:{seq:[{img:HV35_IMG.flasche, ms:1800},{img:HV35_IMG.b, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Die wurden Ihrer Frau verschrieben. Ob Sie ein Antibiotikum brauchen, klärt ein Arzt.“",p:45,tr:8,ok:true,img:HV35_IMG.upset,a:"„Ein Arzt? Und was mache ich bis dahin?“",h:"Klar abgelehnt, ohne selbst zu diagnostizieren",x:"Ofloxacin ist verschreibungspflichtig und war für seine Frau gedacht. Nicht jedes rote Auge ist bakteriell: Wässriges Sekret nach einer Erkältung kann auch zu einem Virus passen, und dagegen hilft kein Antibiotikum. Was es ist, entscheidet der Arzt, nicht der Blick über den Tresen."},
   {t:"„Drei Monate offen, das ist zu lange. Lassen Sie sich lieber ein frisches verschreiben.“",p:15,tr:-2,img:HV35_IMG.talk,a:"„Also die gleichen, nur neu. Verstanden.“",h:"Richtig gerechnet, falsch gefolgert",x:"Angebrochene Augentropfen halten meist nur wenige Wochen, das stimmt. Aber jetzt glaubt er, dass er ein Antibiotikum braucht. Er sucht einen Arzt, der es verschreibt, und arbeitet bis dahin weiter."},
   {t:"„Im Kühlschrank hält sich das gut. Nehmen Sie es dreimal täglich in beide Augen.“",p:0,tr:-30,img:HV35_IMG.talk,a:"„Perfekt, dann schaffe ich den ersten Kunden.“",h:"Zwei Augenpaare, ein Fläschchen",x:"Nach drei Monaten schützt auch der Kühlschrank nicht mehr sicher. Und die Tropferspitze trägt Erreger von seinen Augen zu ihren.",gefahr:true,schaden:"Er tropft aus einem Fläschchen, in dem längst Keime sein können. Abends stellt er es zurück, und seine Frau benutzt es wieder."},
   {t:"„Das kann ich so nicht beurteilen. Fragen Sie bitte den Augenarzt Ihrer Frau danach.“",p:5,tr:-4,img:HV35_IMG.neutral,a:"„Dafür brauche ich doch keinen Arzt. Ist nur eine Frage.“",h:"Eine Frage, die in die Apotheke gehört",x:"Ob jemand fremde, angebrochene Tropfen nehmen darf, weißt du selbst. Wer hier ausweicht, überlässt ihn dem Fläschchen in seiner Hand."}]}},

 {mech:"shelf",data:{kicker:"Szene 4 · 8:50 · in zehn Minuten öffnet der Salon",
  merk:{"k": "Was ich weiß", "z": [["Verdacht", "ansteckende Entzündung", 1], ["Warnzeichen", "keine"], ["Heute", "11 Kunden, Bart und Augenbrauen"], ["Handtuch", "eines für alle", 1]]},
  title:"Welches Mittel nimmt er mit nach Hause?",
  hint:"Er wischt sich mit einem Handtuch über die Augen und steckt es zurück in die Schürze. Es ist dasselbe, mit dem er seinen Kunden den Nacken trocknet. Ich sage: „Heute bitte keine Kunden, und ein Handtuch nur für Sie.“ – „Elf Leute absagen? Das meinen Sie ernst.“",
  scene:HV35_IMG.d,
  wer:"Kunde",
  boxes:[
   {"n": "HYLO COMOD", "s": "Augentropfen, Hyaluronsäure, ohne Konservierung", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "Und davon werde ich gesund?", "h": "Lindert, ohne etwas zu verstecken", "x": "Die Tropfen befeuchten und lindern das Brennen, heilen muss der Körper. Das Fläschchen gehört nur ihm. Und der wichtigere Teil bleibt der Abstand zu seinen Kunden."},
   {"n": "Vidisic Augengel", "s": "Gel, Carbomer, mit Konservierungsmittel", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "Jetzt sehe ich alles wie durch Milchglas.", "h": "Befeuchtet auch, reizt aber eher", "x": "Das Gel befeuchtet lange. Es enthält aber das Konservierungsmittel Cetrimid, das ein gereiztes Auge zusätzlich reizen kann. Ohne ist besser."},
   {"n": "Berberil N", "s": "Augentropfen, Tetryzolin, gegen Rötung", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "Genau so etwas habe ich gesucht!", "gefahr": true, "schaden": "Nach zehn Minuten sieht man nichts mehr, und er öffnet doch. Er schneidet elf Kunden den Bart, und die Erreger gehen mit nach Hause.", "h": "Das Zeichen versteckt, die Ansteckung nicht", "x": "Tetryzolin verengt nur die Gefäße. Es ist für Reizung durch Rauch oder Wind gedacht, nicht für eine Infektion. Ohne Rötung warnt ihn und seine Kunden nichts mehr."},
   {"n": "Livocab direkt", "s": "Augentropfen, Levocabastin, gegen Allergie", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "Allergie? Dann darf ich ja arbeiten!", "h": "Falsche Spur", "x": "Allergische Augen jucken vor allem. Seine sind nach einer Erkältung rot und wässrig. Mit einem Allergiemittel hält er sich für nicht ansteckend."},
   {"n": "Bepanthen Augen- und Nasensalbe", "s": "Salbe, Dexpanthenol 5 %", "col": "#16B8A6", "p": 15, "tr": -2, "echo": "Eine Salbe ins Auge? Und dann eine Rasierklinge in die Hand?", "h": "Für kleine Verletzungen gedacht", "x": "Die Salbe hilft bei leichten Verletzungen am Auge und macht die Sicht verschwommen. Tagsüber lindern Tropfen das Brennen einfacher."},
   {"n": "Kamillentee", "s": "Beutel, für warme Kompressen", "col": "#16B8A6", "p": 5, "tr": -4, "echo": "Kamille, wie bei Oma.", "h": "Gut gemeint, reizt das Auge", "x": "Kamille gehört nicht ans Auge. Sie ist nicht steril, kann reizen und Allergien auslösen."}]}},

 {mech:"gespraech",data:{kicker:"Szene 5 · 8:55 · das Handy klingelt",
  merk:{"k": "Was ich weiß", "z": [["Herr Reinhardt", "seit 2 Tagen krank", 1], ["Kollege", "ein Auge rot, seit heute früh", 1], ["Salon", "vier Leute, gemeinsame Handtücher"]]},
  title:"Was rate ich ihm für den Salon?",
  hint:"Er hört zu und wird blass. „Bei meinem Kollegen wird jetzt auch ein Auge rot. Wir benutzen alle dieselben Handtücher.“",
  visual:{seq:[{img:HV35_IMG.e, ms:1800},{img:HV35_IMG.spiegel, ms:1800}]},
  wer:"Kunde",
  options:[
   {t:"„Beide heim und zum Augenarzt. Rufen Sie vorher an, es könnte ansteckend sein.“",p:35,tr:8,ok:true,img:HV35_IMG.talk,a:"„Vorher anrufen, damit ich dort niemanden anstecke. Klar.“",h:"Kette unterbrochen",x:"Zwei Fälle an einem Arbeitsplatz sprechen für eine ansteckende Form. Der Arzt klärt die Ursache und schreibt beide krank. Der Anruf schützt das Wartezimmer."},
   {t:"„Dann bleiben Sie beide zwei Tage zu Hause. Danach ist das Schlimmste überstanden.“",p:15,tr:-2,img:HV35_IMG.talk,a:"„Zwei Tage, das kriege ich hin. Samstag bin ich wieder da.“",h:"Richtige Richtung, zu kurz",x:"Das Brennen lässt vielleicht nach, die Ansteckung bleibt. Ist es ein Virus, kann sie etwa zwei Wochen dauern, und am Samstag ist der Salon am vollsten."},
   {t:"„Das ist sicher nur Zugluft. Ohne Eiter steckt sich in Ihrem Salon niemand an.“",p:0,tr:-30,img:HV35_IMG.neutral,a:"„Dann bin ich beruhigt. Ich muss los!“",h:"Eiter ist nicht das Zeichen",x:"Auch ein wässriges Auge kann sehr ansteckend sein. Wer auf Eiter wartet, wartet auf das falsche Zeichen.",gefahr:true,schaden:"Zehn Tage später haben alle vier im Salon rote Augen. Und sechs Kunden auch."},
   {t:"„Schließen Sie den Salon für zwei Wochen, und melden Sie sich beim Gesundheitsamt.“",p:10,tr:-4,img:HV35_IMG.upset,a:"„Zwei Wochen zu? Dann kann ich gleich ganz aufhören.“",h:"Zu groß geschossen",x:"Die beiden Gesunden dürfen mit eigenen Handtüchern und sauberem Werkzeug weiterarbeiten. Um eine Meldung kümmern sich Arzt und Labor, nicht der Kunde."}]}},

 {mech:"truefalse",data:{kicker:"Szene 6 · Er schreibt mit",
  title:"Was gilt in den nächsten zwei Wochen, und was nicht?",
  visual:{seq:[{img:HV35_IMG.f, ms:1800},{img:HV35_IMG.regeln, ms:1800}]},
  trueLabel:"Stimmt",
  falseLabel:"Stimmt nicht",
  okH:"Regeln sitzen",
  badH:"Da fehlt noch etwas",
  items:[
   {"t": "Jeder benutzt sein eigenes Handtuch, gewaschen bei mindestens 60 Grad", "ok": true, "why": "Das Handtuch ist einer der häufigsten Wege von Auge zu Auge."},
   {"t": "Das übliche Händedesinfektionsmittel im Salon reicht aus", "ok": false, "why": "Falls Viren dahinterstecken, können sie sehr widerstandsfähig sein. Er braucht ein Mittel, das als „viruzid“ gekennzeichnet ist."},
   {"t": "Hat er ein Auge berührt, wäscht er sich gründlich die Hände", "ok": true, "why": "Sonst wandern die Erreger an die Türklinke und von dort weiter."},
   {"t": "Für beide Augen kann er dasselbe Taschentuch nehmen", "ok": false, "why": "Für jedes Auge ein frisches, danach in den Müll."},
   {"t": "Schmerzen, Lichtscheu oder schlechteres Sehen: sofort zum Augenarzt", "ok": true, "why": "Dann kann die Hornhaut betroffen sein, und Tropfen aus der Apotheke genügen nicht."},
   {"t": "Nach fünf Tagen ist er sicher nicht mehr ansteckend", "ok": false, "why": "Rechnen muss er mit etwa zwei Wochen, auch wenn die Augen schon besser aussehen."}],
  expl:"Bei den meisten heilt es von selbst. Die Regeln sind weniger für seine Augen da als für die der anderen."}},

 {mech:"comic",data:{kicker:"Szene 7 · Zwei Wochen später",
  title:"Vier Farben",
  cta:"Fertig →",
  bubbles:[
   {"who": "Ich", "txt": "Zu Hause: Herr Reinhardt liegt mit einer kühlen Kompresse auf dem Sofa und sagt am Telefon Termine ab."},
   {"who": "Ich", "txt": "Zwei Wochen später: Im Salon hängen vier Haken mit Handtüchern in vier Farben, für jeden Mitarbeiter eine."},
   {"who": "Ich", "txt": "Er steht wieder in der Apotheke, die Augen klar. Herr Reinhardt: „Der Augenarzt sagt, es war ein Virus. Von den Kunden hat es keiner bekommen.“"},
   {"who": "Kunde", "txt": "Und das Fläschchen meiner Frau? Habe ich entsorgt."},
   {"who": "Ich", "txt": "Er fragte, ob die Tropfen noch gut sind. Wichtiger war, wer sein Handtuch benutzt."}],
  visual:{seq:[{img:HV35_IMG.g, ms:4608},{img:HV35_IMG.h, ms:4244},{img:HV35_IMG.i, ms:1800}]}}}
  ],

/* ============================== ENGLISH ============================== */
  steps_en:[
 {mech:"comic",data:{kicker:"Scene 1 · Thursday, 8:40 am",
  title:"A barber with red eyes",
  cta:"Next →",
  bubbles:[
   {"who": "Me", "txt": "A pharmacy in Nürnberg, just after opening. A man in a barber's apron comes in, both eyes red and wet."},
   {"who": "Customer", "txt": "Good morning. Just a quick question: are these eye drops still good?"},
   {"who": "Customer", "txt": "My first customer is in the chair at nine. I can't trim a beard like this."}],
  visual:{seq:[{img:HV35_IMG.a, ms:4608},{img:HV35_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"Scene 2 · Both eyes red for two days · after a cold",
  title:"Mr Reinhardt only wants one answer. Choose the three questions that decide things now.",
  visual:{seq:[{img:HV35_IMG.c, ms:1800},{img:HV35_IMG.augen, ms:1800}]},
  hint:"Questions left: {n}.",
  pick:3,
  goodVal:10,
  okH:"The right questions",
  badH:"Important questions missing",
  questions:[
   {"q": "Do you have any pain, or is your sight worse?", "a": "\"No. It just burns, and I can see clearly.\"", "val": 20},
   {"q": "Do you ever wear any contact lenses?", "a": "\"No, never. I don't need glasses either.\"", "val": 10},
   {"q": "Do you get very close to your customers?", "a": "\"All day long. Beards, eyebrows, everything.\"", "val": 10},
   {"q": "How long has that bottle been open now?", "a": "\"Three months. It was in the fridge.\"", "val": 0},
   {"q": "Are you taking anything for your cold?", "a": "\"Just cough sweets. It's nearly gone.\"", "val": 0},
   {"q": "Do you have many appointments today?", "a": "\"Eleven. The first one is at nine.\"", "val": 0}],
  expl:"Pain and worse sight would be warning signs. With contact lenses he would have to see an eye doctor at once. And his job shows whom he could infect. The question about the bottle sounds important but leads the wrong way: even in a fresh bottle they would still be his wife's drops."}},

 {mech:"gespraech",data:{kicker:"Scene 3 · Mr Reinhardt, 38 · holds up the bottle",
  merk:{"k": "What I know", "z": [["Eyes", "both red, watery, for 2 days"], ["Warning signs", "none"], ["Contact lenses", "none"], ["Bottle", "his wife's antibiotic, open for 3 months", 1]]},
  title:"He is waiting for a yes. What do I answer?",
  hint:"The bottle says ofloxacin. \"My wife had the same thing in summer. It worked brilliantly for her.\"",
  visual:{seq:[{img:HV35_IMG.flasche, ms:1800},{img:HV35_IMG.b, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"They were prescribed for your wife. Whether you need antibiotics is up to a doctor.\"",p:45,tr:8,ok:true,img:HV35_IMG.upset,a:"\"A doctor? And what do I do until then?\"",h:"A clear no, without making a diagnosis",x:"Ofloxacin is prescription-only and was meant for his wife. Not every red eye is bacterial: watery discharge after a cold can also fit a virus, and antibiotics do nothing against that. The doctor decides what it is, not a glance across the counter."},
   {t:"\"Open for three months is too long. You had better have a fresh one prescribed for you.\"",p:15,tr:-2,img:HV35_IMG.talk,a:"\"So the same ones, just new. Got it.\"",h:"Counted right, concluded wrong",x:"Opened eye drops usually keep for only a few weeks, that is true. But now he believes he needs an antibiotic. He looks for a doctor to prescribe it and keeps working until then."},
   {t:"\"They keep well in the fridge. Use them three times a day, and put them in both eyes.\"",p:0,tr:-30,img:HV35_IMG.talk,a:"\"Perfect, then I'll make it to my first customer.\"",h:"Two pairs of eyes, one bottle",x:"After three months even the fridge gives no reliable protection. And the dropper tip carries germs from his eyes to hers.",gefahr:true,schaden:"He uses drops from a bottle that may have contained germs for weeks. In the evening he puts it back, and his wife uses it again."},
   {t:"\"I'm not able to judge that here. Please ask the eye doctor who treated your wife.\"",p:5,tr:-4,img:HV35_IMG.neutral,a:"\"I don't need a doctor for that. It's only a question.\"",h:"A question that belongs in the pharmacy",x:"You know yourself whether someone may use another person's opened drops. If you dodge it, you leave him with the bottle in his hand."}]}},

 {mech:"shelf",data:{kicker:"Scene 4 · 8:50 am · the barbershop opens in ten minutes",
  merk:{"k": "What I know", "z": [["Suspected", "contagious inflammation", 1], ["Warning signs", "none"], ["Today", "11 customers, beards and eyebrows"], ["Towel", "one for everyone", 1]]},
  title:"Which product does he take home?",
  hint:"He wipes his eyes with a towel and tucks it back into his apron. It is the same one he uses to dry his customers' necks. I say: \"No customers today, please, and a towel just for you.\" – \"Cancel eleven people? You're serious.\"",
  scene:HV35_IMG.d,
  wer:"Customer",
  boxes:[
   {"n": "HYLO COMOD", "s": "eye drops, hyaluronic acid, preservative-free", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "And that will cure me?", "h": "Relieves without hiding anything", "x": "The drops moisten the eye and ease the burning; the healing is up to his body. The bottle is his alone. And the more important part is still the distance from his customers."},
   {"n": "Vidisic Augengel", "s": "gel, carbomer, with preservative", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "Now I see everything as if through frosted glass.", "h": "Moistens too, but irritates more easily", "x": "The gel keeps the eye moist for a long time. But it contains the preservative cetrimide, which can irritate an already irritated eye further. Better without."},
   {"n": "Berberil N", "s": "eye drops, tetryzoline, against redness", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "That's exactly what I was looking for!", "gefahr": true, "schaden": "Ten minutes later nothing can be seen, and he opens after all. He trims eleven beards, and the germs go home with his customers.", "h": "Hid the sign, not the infection", "x": "Tetryzoline only narrows the blood vessels. It is meant for irritation from smoke or wind, not for an infection. Without the redness nothing warns him or his customers any more."},
   {"n": "Livocab direkt", "s": "eye drops, levocabastine, for allergy", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "An allergy? Then I can work!", "h": "The wrong track", "x": "Allergic eyes mainly itch. His have been red and watery since a cold. With an allergy product he will think he is not contagious."},
   {"n": "Bepanthen Augen- und Nasensalbe", "s": "ointment, dexpanthenol 5%", "col": "#16B8A6", "p": 15, "tr": -2, "echo": "An ointment in my eye? And then a razor in my hand?", "h": "Meant for small injuries", "x": "The ointment helps with minor injuries of the eye and blurs the vision. During the day drops ease the burning more easily."},
   {"n": "Camomile tea", "s": "bags, for warm compresses", "col": "#16B8A6", "p": 5, "tr": -4, "echo": "Camomile, like at Grandma's.", "h": "Well meant, irritates the eye", "x": "Camomile does not belong on the eye. It is not sterile, and it can irritate and cause allergies."}]}},

 {mech:"gespraech",data:{kicker:"Scene 5 · 8:55 am · his phone rings",
  merk:{"k": "What I know", "z": [["Mr Reinhardt", "ill for 2 days", 1], ["Colleague", "one red eye since this morning", 1], ["Shop", "four people, shared towels"]]},
  title:"What do I advise him for the shop?",
  hint:"He listens and turns pale. \"My colleague's eye is going red now too. We all use the same towels.\"",
  visual:{seq:[{img:HV35_IMG.e, ms:1800},{img:HV35_IMG.spiegel, ms:1800}]},
  wer:"Customer",
  options:[
   {t:"\"Both of you go home and see an eye doctor. Call first, it may be contagious.\"",p:35,tr:8,ok:true,img:HV35_IMG.talk,a:"\"Call first so I don't infect anyone there. Got it.\"",h:"Broke the chain",x:"Two cases at one workplace suggest a contagious form. The doctor finds out the cause and signs both of them off work. The call protects the waiting room."},
   {t:"\"Then both of you stay at home for two days. The worst of it will be over after that.\"",p:15,tr:-2,img:HV35_IMG.talk,a:"\"Two days, I can manage that. I'll be back on Saturday.\"",h:"Right direction, too short",x:"The burning may ease, but he stays contagious. If it is a virus, that can last about two weeks, and Saturday is the shop's busiest day."},
   {t:"\"I'm sure it's only a draught. Without any pus nobody in your shop will catch it.\"",p:0,tr:-30,img:HV35_IMG.neutral,a:"\"That's a relief. I have to go!\"",h:"Pus is not the sign",x:"A watery eye can be very contagious too. If you wait for pus, you are waiting for the wrong sign.",gefahr:true,schaden:"Ten days later all four people in the shop have red eyes. And so do six customers."},
   {t:"\"Close the shop for two weeks, and report it to the public health office yourself.\"",p:10,tr:-4,img:HV35_IMG.upset,a:"\"Closed for two weeks? Then I might as well give up.\"",h:"Overshot the mark",x:"The two healthy colleagues can keep working with their own towels and clean tools. Any notification is handled by the doctor and the laboratory, not by the customer."}]}},

 {mech:"truefalse",data:{kicker:"Scene 6 · He is taking notes",
  title:"What applies for the next two weeks, and what doesn't?",
  visual:{seq:[{img:HV35_IMG.f, ms:1800},{img:HV35_IMG.regeln, ms:1800}]},
  trueLabel:"True",
  falseLabel:"Not true",
  okH:"Rules are clear",
  badH:"Something is still missing",
  items:[
   {"t": "Everyone uses their own towel, washed at 60 degrees or hotter", "ok": true, "why": "Towels are one of the most common routes from eye to eye."},
   {"t": "The usual hand disinfectant in the shop is good enough", "ok": false, "why": "If viruses are behind it, they can be very resistant. He needs a product labelled \"virucidal\"."},
   {"t": "After touching an eye he washes his hands thoroughly", "ok": true, "why": "Otherwise the germs move to the door handle and on from there."},
   {"t": "He can use the same tissue for both eyes", "ok": false, "why": "A fresh one for each eye, then into the bin."},
   {"t": "Pain, sensitivity to light or worse sight: straight to the eye doctor", "ok": true, "why": "The cornea may then be affected, and drops from the pharmacy are not enough."},
   {"t": "After five days he is certainly no longer contagious", "ok": false, "why": "He has to reckon with about two weeks, even if his eyes already look better."}],
  expl:"In most people it heals by itself. The rules are there less for his eyes than for everyone else's."}},

 {mech:"comic",data:{kicker:"Scene 7 · Two weeks later",
  title:"Four colours",
  cta:"Done →",
  bubbles:[
   {"who": "Me", "txt": "At home: Mr Reinhardt lies on the sofa with a cool compress, cancelling appointments on the phone."},
   {"who": "Me", "txt": "Two weeks later: four hooks in the shop hold towels in four colours, one for each member of staff."},
   {"who": "Me", "txt": "He is back in the pharmacy, his eyes clear. Mr Reinhardt: \"The eye doctor says it was a virus. None of my customers caught it.\""},
   {"who": "Customer", "txt": "And my wife's bottle? I got rid of it."},
   {"who": "Me", "txt": "He asked whether the drops were still good. What mattered more was who used his towel."}],
  visual:{seq:[{img:HV35_IMG.g, ms:4472},{img:HV35_IMG.h, ms:3972},{img:HV35_IMG.i, ms:1800}]}}}
  ],

/* ============================== العربية ============================== */
  steps_ar:[
 {mech:"comic",data:{kicker:"المشهد 1 · الخميس، الساعة 8:40",
  title:"حلّاق بعينين حمراوين",
  cta:"التالي ←",
  bubbles:[
   {"who": "أنا", "txt": "صيدلية في Nürnberg بُعيد الافتتاح. يدخل رجل بمئزر الحلاقة، وعيناه حمراوان دامعتان."},
   {"who": "الزبون", "txt": "صباح الخير. سؤال سريع فقط: هل ما زالت هذه القطرة صالحة؟"},
   {"who": "الزبون", "txt": "أول زبون عندي في التاسعة. لا أستطيع أن أحلق لحية وأنا هكذا."}],
  visual:{seq:[{img:HV35_IMG.a, ms:3928},{img:HV35_IMG.b, ms:1800}]}}},

 {mech:"ask3",data:{kicker:"المشهد 2 · عيناه حمراوان منذ يومين · بعد زكام",
  title:"السيد Reinhardt يريد جواباً واحداً فقط. اختر الأسئلة الثلاثة التي تحسم الأمر الآن.",
  visual:{seq:[{img:HV35_IMG.c, ms:1800},{img:HV35_IMG.augen, ms:1800}]},
  hint:"الأسئلة المتبقية: {n}.",
  pick:3,
  goodVal:10,
  okH:"الأسئلة الصحيحة",
  badH:"تنقص أسئلة مهمة",
  questions:[
   {"q": "هل عندك ألم أو ضعف في النظر؟", "a": "«لا، حرقة فقط، وأرى بوضوح.»", "val": 20},
   {"q": "هل تضع عدسات لاصقة أحياناً؟", "a": "«لا، أبداً. ولا أحتاج حتى إلى نظارة.»", "val": 10},
   {"q": "هل تقترب كثيراً من زبائنك؟", "a": "«طوال اليوم. لحى وحواجب وكل شيء.»", "val": 10},
   {"q": "منذ متى والقطرة مفتوحة؟", "a": "«منذ ثلاثة أشهر، وكانت في الثلاجة.»", "val": 0},
   {"q": "هل تأخذ دواءً للزكام الآن؟", "a": "«سكاكر للسعال فقط، وقد شُفيت تقريباً.»", "val": 0},
   {"q": "هل مواعيدك كثيرة اليوم؟", "a": "«أحد عشر موعداً، أولها في التاسعة.»", "val": 0}],
  expl:"الألم وضعف النظر علامتا إنذار. ولو كان يضع عدسات لوجب أن يرى طبيب العيون فوراً. وعمله يبيّن من قد تنتقل إليه العدوى. السؤال عن مدة فتح القطرة يبدو مهماً لكنه يقود إلى الاتجاه الخطأ، فحتى لو كانت جديدة فهي موصوفة لزوجته لا له."}},

 {mech:"gespraech",data:{kicker:"المشهد 3 · السيد Reinhardt، ‏38 عاماً · يرفع القطرة أمامي",
  merk:{"k": "ما أعرفه", "z": [["العينان", "حمراوان، إفراز مائي، منذ يومين"], ["علامات الإنذار", "لا توجد"], ["عدسات لاصقة", "لا"], ["القطرة", "مضاد حيوي لزوجته، مفتوحة منذ 3 أشهر", 1]]},
  title:"ينتظر كلمة «نعم». بماذا أجيبه؟",
  hint:"على العبوة اسم أوفلوكساسين (Ofloxacin). «أصيبت زوجتي بالشيء نفسه في الصيف، ونفعتها كثيراً.»",
  visual:{seq:[{img:HV35_IMG.flasche, ms:1800},{img:HV35_IMG.b, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«هذه وُصفت لزوجتك. والطبيب يقرر إن كنت تحتاج مضاداً حيوياً.»",p:45,tr:8,ok:true,img:HV35_IMG.upset,a:"«الطبيب؟ وماذا أفعل حتى ذلك الحين؟»",h:"رفض واضح من دون أن تشخّص",x:"الأوفلوكساسين لا يُصرف إلا بوصفة، وقد وُصف لزوجته. وليست كل عين حمراء التهاباً بكتيرياً: الإفراز المائي بعد الزكام قد يناسب الفيروس أيضاً، ولا ينفع معه مضاد حيوي. وما السبب؟ هذا يقرره الطبيب، لا نظرة من خلف الطاولة."},
   {t:"«ثلاثة أشهر مدة طويلة. الأفضل أن يصف لك الطبيب قطرة جديدة.»",p:15,tr:-2,img:HV35_IMG.talk,a:"«أي القطرة نفسها ولكن جديدة. فهمت.»",h:"حساب صحيح واستنتاج خاطئ",x:"القطرة المفتوحة تصلح غالباً بضعة أسابيع فقط، هذا صحيح. لكنه يظن الآن أنه يحتاج إلى مضاد حيوي. فيبحث عن طبيب يصفه له، ويواصل العمل حتى ذلك الحين."},
   {t:"«الثلاجة تحفظها جيداً. ضعها في عينيك الاثنتين ثلاث مرات يومياً.»",p:0,tr:-30,img:HV35_IMG.talk,a:"«ممتاز، سألحق بأول زبون إذن.»",h:"أربع عيون وقطرة واحدة",x:"بعد ثلاثة أشهر لا تكفي الثلاجة لحمايتها. ورأس القطّارة ينقل الجراثيم من عينيه إلى عيني زوجته.",gefahr:true,schaden:"يستعمل قطرة ربما تكاثرت فيها الجراثيم منذ أسابيع. وفي المساء يعيدها إلى مكانها، فتستعملها زوجته من جديد."},
   {t:"«لا أستطيع أن أحكم على هذا هنا. اسأل طبيب العيون عند زوجتك.»",p:5,tr:-4,img:HV35_IMG.neutral,a:"«لا أحتاج إلى طبيب من أجل هذا، إنه مجرد سؤال.»",h:"سؤال مكانه الصيدلية",x:"أنت تعرف هل يجوز استعمال قطرة مفتوحة تخص شخصاً آخر. ومن يتهرب من الجواب يتركه مع العبوة التي في يده."}]}},

 {mech:"shelf",data:{kicker:"المشهد 4 · الساعة 8:50 · يفتح الصالون بعد عشر دقائق",
  merk:{"k": "ما أعرفه", "z": [["الاشتباه", "التهاب مُعدٍ", 1], ["علامات الإنذار", "لا توجد"], ["اليوم", "11 زبوناً، لحى وحواجب"], ["المنشفة", "واحدة للجميع", 1]]},
  title:"أي منتج يأخذه معه إلى البيت؟",
  hint:"يمسح عينيه بمنشفة ثم يعيدها إلى مئزره. وهي نفسها التي يجفف بها رقاب زبائنه. أقول له: «لا زبائن اليوم من فضلك، ومنشفة لك وحدك.» – «ألغي أحد عشر موعداً؟ هل أنت جاد؟»",
  scene:HV35_IMG.d,
  wer:"الزبون",
  boxes:[
   {"n": "HYLO COMOD", "s": "قطرة، حمض الهيالورونيك، بلا مواد حافظة", "col": "#16B8A6", "p": 50, "tr": 8, "ok": true, "echo": "وهذه تشفيني؟", "h": "تخفف ولا تخفي شيئاً", "x": "القطرة ترطّب وتخفف الحرقة، أما الشفاء فيتولاه الجسم. والعبوة له وحده. ويبقى الأهم هو الابتعاد عن زبائنه."},
   {"n": "Vidisic Augengel", "s": "جل، كاربومر، فيه مادة حافظة", "col": "#16B8A6", "p": 20, "tr": -2, "echo": "صرت أرى كل شيء كأنه خلف زجاج ضبابي.", "h": "يرطّب أيضاً، لكنه أقرب إلى التهييج", "x": "يرطّب الجل مدة طويلة. لكن فيه المادة الحافظة سيتريميد (Cetrimid)، وقد تزيد تهيّج العين. الأفضل من دونها."},
   {"n": "Berberil N", "s": "قطرة، تيتريزولين، ضد الاحمرار", "col": "#16B8A6", "p": 0, "tr": -30, "echo": "هذا بالضبط ما كنت أبحث عنه!", "gefahr": true, "schaden": "بعد عشر دقائق لا يظهر شيء، فيفتح الصالون. يحلق لأحد عشر زبوناً، وتذهب العدوى معهم إلى بيوتهم.", "h": "أخفيتَ العلامة وبقيت العدوى", "x": "التيتريزولين (Tetryzolin) يضيّق الأوعية فقط. وهو لتهيّج العين من الدخان أو الريح، لا للعدوى. ومن دون الاحمرار لا شيء ينبّهه أو ينبّه زبائنه."},
   {"n": "Livocab direkt", "s": "قطرة، ليفوكاباستين، للحساسية", "col": "#16B8A6", "p": 10, "tr": -2, "echo": "حساسية؟ إذن يمكنني أن أعمل!", "h": "طريق خاطئ", "x": "العين التحسسية تحكّ أولاً. أما عيناه فحمراوان دامعتان بعد زكام. وبدواء للحساسية سيظن أنه لا يُعدي أحداً."},
   {"n": "Bepanthen Augen- und Nasensalbe", "s": "مرهم، ديكسبانثينول 5 %", "col": "#16B8A6", "p": 15, "tr": -2, "echo": "مرهم في العين؟ ثم أمسك شفرة الحلاقة؟", "h": "للجروح الصغيرة", "x": "يفيد المرهم في الجروح الخفيفة في العين، ويشوّش الرؤية. وفي النهار تخفف القطرة الحرقة بشكل أسهل."},
   {"n": "شاي البابونج (Kamillentee)", "s": "أكياس، لكمّادات دافئة", "col": "#16B8A6", "p": 5, "tr": -4, "echo": "بابونج، كما كانت جدتي تفعل.", "h": "نية طيبة تهيّج العين", "x": "البابونج لا يوضع على العين. فهو غير معقّم، وقد يهيّجها أو يسبب حساسية."}]}},

 {mech:"gespraech",data:{kicker:"المشهد 5 · الساعة 8:55 · يرنّ هاتفه",
  merk:{"k": "ما أعرفه", "z": [["السيد Reinhardt", "مريض منذ يومين", 1], ["زميله", "عين واحدة حمراء منذ الصباح", 1], ["الصالون", "أربعة أشخاص ومناشف مشتركة"]]},
  title:"بماذا أنصحه من أجل الصالون؟",
  hint:"يستمع ثم يشحب وجهه. «عين زميلي بدأت تحمرّ أيضاً. كلنا نستعمل المناشف نفسها.»",
  visual:{seq:[{img:HV35_IMG.e, ms:1800},{img:HV35_IMG.spiegel, ms:1800}]},
  wer:"الزبون",
  options:[
   {t:"«اذهبا الآن إلى طبيب العيون، واتصلا به أولاً، فقد يكون مُعدياً.»",p:35,tr:8,ok:true,img:HV35_IMG.talk,a:"«أتصل أولاً حتى لا أعدي أحداً هناك. واضح.»",h:"قطعتَ سلسلة العدوى",x:"إصابتان في مكان عمل واحد ترجّحان نوعاً مُعدياً. الطبيب يحدد السبب ويكتب لهما إجازة مرضية. والاتصال المسبق يحمي غرفة الانتظار."},
   {t:"«ابقيا في البيت يومين كاملين. بعدها يكون أصعب ما في الأمر قد مرّ.»",p:15,tr:-2,img:HV35_IMG.talk,a:"«يومان، هذا ممكن. سأعود يوم السبت.»",h:"الاتجاه صحيح والمدة قصيرة",x:"قد تخفّ الحرقة، لكن العدوى تبقى. وإن كان السبب فيروساً فقد تستمر نحو أسبوعين، والسبت أكثر أيام الصالون ازدحاماً."},
   {t:"«هذا من تيار الهواء فقط. ما دام لا يوجد قيح فلن يُعدى أحد عندك.»",p:0,tr:-30,img:HV35_IMG.neutral,a:"«ارتحت الآن. يجب أن أذهب!»",h:"القيح ليس هو العلامة",x:"العين الدامعة أيضاً قد تكون شديدة العدوى. ومن ينتظر القيح ينتظر العلامة الخطأ.",gefahr:true,schaden:"بعد عشرة أيام صارت عيون الأربعة في الصالون حمراء، ومعهم ستة زبائن."},
   {t:"«أغلق الصالون أسبوعين، وأبلغ دائرة الصحة (Gesundheitsamt) بنفسك.»",p:10,tr:-4,img:HV35_IMG.upset,a:"«أسبوعان من الإغلاق؟ الأفضل أن أترك المهنة إذن.»",h:"أكثر من اللازم",x:"الزميلان السليمان يستطيعان العمل بمناشف خاصة وأدوات نظيفة. أما التبليغ فيتولاه الطبيب والمختبر، وليس الزبون."}]}},

 {mech:"truefalse",data:{kicker:"المشهد 6 · يدوّن ما أقوله",
  title:"ما الذي يصحّ في الأسبوعين القادمين، وما الذي لا يصحّ؟",
  visual:{seq:[{img:HV35_IMG.f, ms:1800},{img:HV35_IMG.regeln, ms:1800}]},
  trueLabel:"صحيح",
  falseLabel:"خاطئ",
  okH:"القواعد واضحة",
  badH:"ما زال ينقص شيء",
  items:[
   {"t": "لكل شخص منشفته الخاصة، وتُغسل على 60 درجة أو أكثر", "ok": true, "why": "المنشفة من أكثر الطرق التي تنقل العدوى من عين إلى عين."},
   {"t": "مطهّر اليدين المعتاد في الصالون يكفي", "ok": false, "why": "إن كان السبب فيروساً فقد يكون شديد المقاومة. يحتاج إلى مطهّر مكتوب عليه أنه قاتل للفيروسات (viruzid)."},
   {"t": "إذا لمس عينه يغسل يديه جيداً", "ok": true, "why": "وإلا انتقلت العدوى إلى مقبض الباب ومنه إلى غيره."},
   {"t": "يمكنه أن يمسح عينيه الاثنتين بالمنديل نفسه", "ok": false, "why": "منديل جديد لكل عين، ثم إلى القمامة."},
   {"t": "الألم أو الانزعاج من الضوء أو ضعف النظر يعني طبيب العيون فوراً", "ok": true, "why": "قد تكون القرنية مصابة عندها، ولا تكفي قطرة من الصيدلية."},
   {"t": "بعد خمسة أيام لا يعود مُعدياً بالتأكيد", "ok": false, "why": "عليه أن يحسب نحو أسبوعين، حتى لو بدت عيناه أفضل."}],
  expl:"عند أغلب الناس يشفى الالتهاب وحده. وهذه القواعد ليست لعينيه بقدر ما هي لعيون الآخرين."}},

 {mech:"comic",data:{kicker:"المشهد 7 · بعد أسبوعين",
  title:"أربعة ألوان",
  cta:"انتهى ←",
  bubbles:[
   {"who": "أنا", "txt": "في البيت: السيد Reinhardt على الأريكة وعلى عينيه كمّادة باردة، ويلغي مواعيده بالهاتف."},
   {"who": "أنا", "txt": "بعد أسبوعين: في الصالون أربع علّاقات عليها مناشف بأربعة ألوان، لون لكل عامل."},
   {"who": "أنا", "txt": "يعود إلى الصيدلية وعيناه صافيتان. السيد Reinhardt: «قال طبيب العيون إنه فيروس. ولم يُصب أحد من الزبائن.»"},
   {"who": "الزبون", "txt": "وقطرة زوجتي؟ تخلّصت منها."},
   {"who": "أنا", "txt": "سألني إن كانت القطرة صالحة. والأهم كان: من يستعمل منشفته؟"}],
  visual:{seq:[{img:HV35_IMG.g, ms:4030},{img:HV35_IMG.h, ms:3224},{img:HV35_IMG.i, ms:1800}]}}}
  ]
};
