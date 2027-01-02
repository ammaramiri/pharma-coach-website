/* =====================================================================
   REZEPTUR-MOTOR · Werkbank (PLAN §52) · 14.11.2026 (Technik)
   Geladen erst beim Oeffnen der Rezeptur-Arbeit (index.html:
   rezStarten). Laedt selbst data/rez_meta.js und die Falldatei.

   Wiederverwendet, nicht neu geschrieben:
   - Pistill-Geste aus game/proto/reibschale.html (Modus A: Finger am
     oberen Stiel, Bahn, Neigung, Tiefe, Schatten, Rauschton, Rasten).
   - Waagenplatz aus game/proto/waage.html (Tara, Tuer, Ruhe der
     Anzeige, Spatel mit Spuren, Halten = Dauerfluss, Abfall, Rueckgabe).
   - Rezeptformular Muster 16 aus js/m16.js (Leitung 14.11.2026).

   Regeln (Brief §2): keine Fehlermeldung an der Werkbank; jeder Fehler
   wird still notiert und zeigt sich erst bei Pruefung, Protokoll oder
   Freigabe. Tempo wird nie bestraft. Ton nur WebAudio. Kein Spielstand
   mitten im Fall: wer geht, beginnt neu.
===================================================================== */
(function(){
'use strict';

var META=null, F=null;           /* Kategorie und Fall */
var root=null, buehne=null, kopf=null, debugEl=null, tippZeile=null, obenDock=null, untenDock=null, wrapEl=null;
var R=null;                       /* Lauf */
var DEBUG=pcTestErlaubt('debug') && /[?&]debug=1/.test(location.search);

/* ---------- Woerter der Oberflaeche (de · en · ar) ---------- */
var WT={
  titel:['Rezeptur','Compounding','مكان التحضير (Rezeptur)'],
  start:['Beginnen','Start','ابدأ'],
  weiter:['Weiter','Continue','متابعة'],
  pruefen:['Prüfen','Check','افحص'],
  ueberspringen:['Überspringen','Skip','تخطَّ هذه الخطوة'],
  abbrechen:['Fall verlassen? Der Fall beginnt dann wieder von vorn.','Leave the case? It will start again from the beginning.','هل تريد الخروج من الحالة؟ إذا خرجت فستبدأ من أولها في المرة القادمة.'],
  laden:['Rezeptur wird geladen …','Loading the compounding bench …','جارٍ تحميل مكان التحضير …'],
  ladeFehler:['Die Rezeptur konnte nicht geladen werden. Bitte Verbindung prüfen.','The compounding stage could not be loaded. Please check your connection.','لم يتم تحميل المرحلة. تأكد من اتصالك بالإنترنت.'],
  zurueck:['Zurück in die Rezeptur','Back to the compounding room','العودة إلى مكان التحضير'],
  st:[['Rezept','Prescription','الوصفة'],['Plausibilität','Plausibility check','المعقولية'],['Rechnen','Calculation','الحساب'],
      ['Wiegen','Weighing','الوزن'],['Herstellen','Compounding','التحضير'],['Prüfen und Abfüllen','Check and fill','الفحص والتعبئة'],
      ['Etikett','Label','الملصق'],['Freigabe','Release','قرار الصرف']],
  /* REZ_03 (07.12.2026): zehn Stationen */
  st3:[['Rezept','Prescription','الوصفة'],['Plausibilität','Plausibility check','المعقولية'],['Dichte','Density','الكثافة'],
      ['Rechnen','Calculation','الحساب'],['Wiegen','Weighing','الوزن'],['Mischen','Mixing','الخلط'],['Kapseln füllen','Filling capsules','تعبئة الكبسولات'],
      ['Prüfen','Check','الفحص'],['Etikett','Label','الملصق'],['Freigabe','Release','قرار الصرف']],
  /* REZ_04 (12.12.2026): Fall ohne Herstellung, fünf Stationen */
  st4:[['Rezept','Prescription','الوصفة'],['Plausibilität','Plausibility check','المعقولية'],['Arzt','Doctor','الطبيب'],
      ['Dokumentation','Documentation','التوثيق'],['Eltern','Parents','الأهل']],
  gefunden:['Gefunden','Found','وجدتُه'],
  blatt:['Arbeitsblatt','Worksheet','ورقة العمل'],
  waage:['Waage','Balance','الميزان'],
  schale:['Fantaschale','Mixing bowl','وعاء الخلط (Fantaschale)'],
  fertig:['Fertig','Done','انتهيت'],
  welcheZutat:['Was wiege ich ein?','What do I weigh?','ماذا أزن؟'],
  welcheWaage:['Welche Waage?','Which balance?','أي ميزان أستعمل؟'],
  analyse:['Analysenwaage · d = 0,1 mg','Analytical balance · d = 0.1 mg','الميزان التحليلي (Analysenwaage) · d = 0,1 mg'],
  praezision:['Präzisionswaage · d = 10 mg','Precision balance · d = 10 mg','الميزان الدقيق (Präzisionswaage) · d = 10 mg'],
  minMax:['Mindestlast {min} g · Höchstlast {max} g','Minimum load {min} g · maximum load {max} g','أقل وزن {min} g · أكبر وزن {max} g'],
  tara:['Tara','Tare','تصفير (Tara)'],
  uebernehmen:['Übernehmen','Accept','اعتمد الرقم'],
  tuerZu:['Tür schließen','Close door','أغلق الباب'],
  tuerAuf:['Tür öffnen','Open door','افتح الباب'],
  stabil:['stabil','stable','مستقر'], instabil:['instabil','unstable','غير مستقر'],
  uebernommen:['übernommen','accepted','اعتُمد'],
  sollIst:['Soll','Target','المطلوب'],
  etFalsch:['Passt nicht aufs Etikett','Doesn’t belong on the label','لا يناسب الملصق'],
  etEntfernen:['Tippe die rote Angabe an, um sie zu entfernen.','Tap the red item to remove it.','أضغط على المعلومة الحمراء لأزيلها.'],
  etListe:['Dein Etikett im Überblick','Your label at a glance','ملصقي باختصار'],
  etRichtig:['richtig','correct','صحيح'],
  etFalle:['falsch','wrong','خطأ'],
  etFehlt:['fehlt','missing','ناقصة'],
  etKurzFalsch:['zwischendurch falsch gewählt','chosen wrongly along the way','اخترتُه خطأً ثم أزلتُه'],
  progAbw:['Das Programm weicht von der Herstellungsanweisung ab:','The programme differs from the compounding instructions:','البرنامج لا يطابق تعليمات التحضير:'],
  progKurz:['Zeit zu kurz','time too short','الوقت قصير جداً'],
  progLang:['Zeit zu lang','time too long','الوقت طويل جداً'],
  progLangsam:['Drehzahl zu niedrig','speed too low','السرعة منخفضة جداً'],
  progSchnell:['Drehzahl zu hoch','speed too high','السرعة عالية جداً'],
  progKorr:['Korrigiere die Werte oder starte trotzdem.','Correct the values or start anyway.','أصحّح القيم، أو أبدأ رغم ذلك.'],
  progTrotzdem:['Trotzdem starten','Start anyway','ابدأ رغم ذلك'],
  progVorgabe:['Vorgabe der Herstellungsanweisung','Set as in the instructions','البرنامج المطلوب حسب التعليمات'],
  waageRichtig:['Passt: {soll} g liegt zwischen Mindest- und Höchstlast dieser Waage.','Right: {soll} g lies between this balance’s minimum and maximum load.','مناسب: {soll} g بين أقل وزن وأكبر وزن لهذا الميزان.'],
  waageZuKlein:['Diese Waage passt nicht: Mindestlast {min} g, du brauchst nur {soll} g. Unter der Mindestlast ist die relative Messabweichung zu groß. Nimm die {andere}.','This balance doesn’t fit: minimum load {min} g, you only need {soll} g. Below the minimum load the relative measuring error is too large. Use the {andere}.','هذا الميزان غير مناسب: أقل وزن له {min} g، وأنا أحتاج {soll} g فقط. تحت أقل وزن يصبح الخطأ النسبي في القياس كبيراً. أستعمل {andere}.'],
  waageZuGross:['Diese Waage passt nicht: Höchstlast {max} g, du brauchst {soll} g. Nimm die {andere}.','This balance doesn’t fit: maximum load {max} g, you need {soll} g. Use the {andere}.','هذا الميزان غير مناسب: أكبر وزن له {max} g، وأنا أحتاج {soll} g. أستعمل {andere}.'],
  kurz_analyse:['Analysenwaage','analytical balance','الميزان التحليلي'],
  kurz_praezision:['Präzisionswaage','precision balance','الميزان الدقيق'],
  sollErreicht:['✓ Soll erreicht','✓ Target reached','✓ وصلتُ إلى المطلوب'],
  sollRest:['Übernommen · noch {rest} g','Recorded · {rest} g to go','سُجّل · بقي {rest} g'],
  sollAbw:['Übernommen · weicht vom Soll ab','Recorded · differs from target','سُجّل · يختلف عن المطلوب'],
  zumBlatt:['Zum Arbeitsblatt','To the worksheet','إلى ورقة العمل'],
  tTippen:['+ tippen = kleine Menge · halten = immer schneller · − nimmt zurück','Tap + = small amount · hold = faster and faster · − = take back','اضغط + مرة = كمية صغيرة · اضغط باستمرار = تزداد السرعة · زر − يعيد المادة إلى الملعقة'],
  tLeer:['Spatel leer · im Gefäß nachladen','Spatula empty · reload from the jar','الملعقة فارغة · خذ مادة من العلبة مرة أخرى'],
  tZuviel:['Zu viel: − nimmt zurück auf den Spatel, dann Spatel in den Abfall','Too much: − puts it back on the spatula, then discard it','الكمية زائدة: اضغط − لتعيد الزائد إلى الملعقة، ثم أفرغ الملعقة في سلة النفايات'],
  tRest:['Rest am Spatel in den Abfall, nie zurück ins Gefäß','Discard what is left on the spatula, never put it back into the jar','ما بقي على الملعقة يذهب إلى سلة النفايات، ولا يعود إلى العلبة أبداً'],
  wiegenAuto:['Wiegen übersprungen: Jeder Bestandteil kommt mit dem richtigen Gewicht in die Schale, sobald du ihn wählst. Anreiben und Mischen machst du selbst.','Weighing skipped: each ingredient goes into the bowl at the right weight as soon as you pick it. Levigating and mixing are still up to you.','تخطيت خطوة الوزن: كل مكون تختاره يدخل وعاء الخلط بالوزن الصحيح تلقائياً. أما الفرك والخلط فتقوم بهما أنت بيدك.'],
  tTropfen:['Tippen = ein Tropfen · Halten = Tropfen in Folge','Tap = one drop · hold = drops in a row','اضغط مرة = قطرة واحدة · اضغط باستمرار = قطرات متتالية'],
  tBehaelter:['Behälter auf die Waagschale ziehen','Drag the container onto the weighing pan','اسحب الوعاء وضعه على كفة الميزان'],
  tGefaess:['Standgefäß antippen · öffnen oder schließen','Tap the stock jar · open or close','اضغط على علبة المادة لتفتحها أو تغلقها'],
  tSpatel:['Spatel ins Gefäß, dann über den Behälter ziehen','Spatula into the jar, then over the container','أدخل الملعقة في العلبة، ثم اسحبها فوق الوعاء'],
  tFlasche:['Tropfflasche über den Behälter ziehen','Drag the dropper bottle over the container','اسحب زجاجة التنقيط فوق الوعاء'],
  tSchiff:['Wägeschiffchen über die Schale ziehen und kippen','Drag the weighing boat over the bowl to tip it','اسحب وعاء الوزن الصغير فوق وعاء الخلط لتفرغه فيه'],
  tPistill:['Pistill oben am Stiel fassen und kreisen','Hold the pestle at the top and move it in circles','أمسك المدقة من أعلى مقبضها وحرّكها حركة دائرية'],
  tWeiter:['Zum Arbeitsblatt: nächsten Bestandteil wählen','To the worksheet: pick the next ingredient','عُد إلى ورقة العمل واختر المكون التالي'],
  tFertig:['Alle Bestandteile verarbeitet','All ingredients worked in','أُضيفت كل المكونات'],
  rechnenWert:['Wert','Value','القيمة'],
  protokoll:['Herstellungsprotokoll','Compounding record','محضر التحضير (Herstellungsprotokoll)'],
  etikettAuf:['Ziehe die Angaben auf das Etikett. Antippen geht auch.','Drag the items onto the label. Tapping works too.','اسحب المعلومات إلى الملصق، أو اضغط عليها فقط.'],
  etikettFertig:['Etikett fertig','Label done','الملصق جاهز'],
  vorschlag:['Vorschlag Prüfprogramm','Suggested by the checking software','اقتراح البرنامج'],
  freigabeFrage:['Protokoll und Etikett geprüft. Ich entscheide:','Record and label checked. My decision:','راجعتُ المحضر والملصق. قراري:'],
  freigeben:['freigeben','release','أوافق على الصرف (Freigabe)'],
  nichtFreigeben:['nicht freigeben','do not release','لا أوافق على الصرف (Freigabe)'],
  freigegeben:['Freigegeben','Released','جاهز للصرف'],
  gesperrt:['Nicht freigegeben','Not released','غير صالح للصرف'],
  richtigEntschieden:['Richtig entschieden','Right decision','قرار صحيح'],
  falschEntschieden:['Falsch entschieden','Wrong decision','قرار خاطئ'],
  keineFehler:['Im Protokoll steht keine Abweichung. Die Zubereitung ist abgabefähig.','The record shows no deviations. The preparation can be dispensed.','لا يوجد في المحضر أي خطأ. المستحضر صالح للصرف.'],
  fehlerListe:['Abweichungen im Protokoll','Deviations in the record','الأخطاء المسجلة في المحضر'],
  auswertung:['Auswertung','Results','النتيجة'],
  punkte:['Punkte','Points','نقاط'],
  nochmal:['Noch einmal','Play again','العب مرة أخرى'],
  station:['Station','Station','المحطة'],
  ersteMal:['Punkte zählen beim ersten Durchgang.','Points only count on the first attempt.','النقاط تُحسب في المرة الأولى فقط.'],
  uebersprungen:['übersprungen','skipped','تخطيتها'],
  nachbearbeiten:['Weiter anreiben, bis die Creme homogen ist','Keep working until the cream is homogeneous','تابع الفرك حتى يصبح الكريم متجانساً'],
  spenderdose:['Spenderdose','Dispensing jar','علبة الضخ (Spenderdose)'],
  kruke:['Kruke','Ointment jar','علبة عادية (Kruke)'],
  tFuellen:['Spatel in die Schale, dann in das Gefäß · dreimal','Spatula into the bowl, then into the jar · three times','خذ بالملعقة من وعاء الخلط وضعها في العلبة · ثلاث مرات'],
  tDeckel:['Gefäß antippen, um es zu verschließen','Tap the jar to close it','اضغط على العلبة لتغلقها'],
  waageWahlFrei:['Waage','Balance','الميزان']
};
function w(k){ var i=(state.lang==='en')?1:(state.lang==='ar'?2:0); var v=WT[k]; return v? v[i] : k; }
function stName(n){ var i=(state.lang==='en')?1:(state.lang==='ar'?2:0);
  if(kaps()) return WT.st3[n-1][i];
  if(steril()) return ST5[n-1][i];
  if(dialogWeg()) return WT.st4[n-1][i];
  if(F && F.stationen && F.stationen[n]) return tr(F.stationen[n]);
  return WT.st[n-1][i]; }
/* REZ_02: Ruehrsystem statt Fantaschale (data/rez_02.js geraet:"ruehrsystem") */
function ruehr(){ return !!(F && F.geraet==='ruehrsystem'); }
/* REZ_03: Kapseln, zehn Stationen (data/rez_03.js geraet:"kapselbrett").
   Interne Stationskennung -> angezeigte Nummer. Alte Stationen behalten
   ihre Nummer im Code (1,2,3,4,7,8), neue heissen D, M, K, P. */
function kaps(){ return !!(F && F.geraet==='kapselbrett'); }
/* REZ_04: Fall ohne Herstellung (data/rez_04.js ohneHerstellung:true).
   Richtiger Weg mit fünf Stationen: 1 Rezept, 2 Plausi, A Arzt, O Doku,
   E Eltern. Auf den falschen Wegen b und c gilt die Werkbank wie REZ_01. */
function ohneH(){ return !!(F && F.ohneHerstellung); }
function dialogWeg(){ return ohneH() && !(R && R.falsch); }
var NR4={0:0,1:1,2:2,A:3,O:4,E:5};
var NR3={0:0,1:1,2:2,D:3,3:4,4:5,5:5,M:6,K:7,P:8,6:8,7:9,8:10};
function anzNr(nr){ if(steril()) return NR5[nr]!=null? NR5[nr] : nr; if(dialogWeg()) return NR4[nr]!=null? NR4[nr] : nr; return kaps()? (NR3[nr]!=null? NR3[nr] : nr) : nr; }
function stZahl(){ if(frei6()) return 6; return (kaps()||steril())? 10 : (dialogWeg()? 5 : 8); }
function pulver(z){ var b=z&&zutatDef(z); return !!(b && b.art==='pulver'); }
function tr(o){ return (o && (o[state.lang]||o.de)) || ''; }
function pfad(p){ var o=F; p.split('.').forEach(function(k){ o=o&&o[k]; }); return o; }
function zahl(v,nk){ return (Math.round(v*Math.pow(10,nk))/Math.pow(10,nk)).toFixed(nk).replace('.',','); }
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }

/* ---------- Datum ---------- */
function datum(d){ return ('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2)+'.'+d.getFullYear(); }
function plusMonate(n){ var d=new Date(); var t=d.getDate(); d.setDate(1); d.setMonth(d.getMonth()+n);
  var letzter=new Date(d.getFullYear(), d.getMonth()+1, 0).getDate(); d.setDate(Math.min(t,letzter)); return d; }
function ersetzen(s){
  var heute=new Date(), gestern=new Date(Date.now()-864e5);
  /* REZ_02: Monate und Wochen mit Einheit, vor @plus2/@plus6 ersetzen */
  s=String(s).replace('@plus12m',datum(plusMonate(12))).replace('@plus1j',datum(plusMonate(12))).replace('@plus6m',datum(plusMonate(6))).replace('@plus2m',datum(plusMonate(2)))
    .replace('@plus4w',datum(new Date(Date.now()+28*864e5)));
  return String(s).replace('@heute',datum(heute)).replace('@gestern',datum(gestern))
    .replace('@plus2',datum(plusMonate(2))).replace('@plus6',datum(plusMonate(6)))
    .replace('@apotheke',F.apotheke)
    .replace('@datum',String(heute.getFullYear()).slice(2)+('0'+(heute.getMonth()+1)).slice(-2)+('0'+heute.getDate()).slice(-2));
}

/* ---------- DOM ---------- */
function el(tag,cls,eltern,text){ var e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; if(eltern) eltern.appendChild(e); return e; }
function bildEl(src,cls,eltern){ var e=el('img',cls,eltern); e.alt=''; e.draggable=false; e.decoding='async'; e.src=src; return e; }
function knopf(text,fn,eltern,cls){ var b=el('button',cls||'rz-btn',eltern,text); b.type='button'; b.addEventListener('click',function(ev){ tonAn(); fn(ev); }); return b; }
function setze(e,p,breite){ e.style.left=(p.x/META.W*100)+'%'; e.style.top=(p.y/META.H*100)+'%'; if(breite!=null) e.style.width=(breite/META.W*100)+'%'; }
function inBild(ev){ var r=buehne.getBoundingClientRect(); if(!r.width) return {x:0,y:0};
  return { x:(ev.clientX-r.left)/r.width*META.W, y:(ev.clientY-r.top)/r.height*META.H }; }
function nah(p,q,r){ var dx=p.x-q.x, dy=p.y-q.y; return dx*dx+dy*dy<=r*r; }

/* ---------- Ton (WebAudio, keine Dateien) ---------- */
var AC=null, rausch=null;
function tonAn(){
  if(AC){ try{ if(AC.state==='suspended') AC.resume(); }catch(e){} return; }
  try{
    var C=window.AudioContext||window.webkitAudioContext; if(!C) return;
    AC=new C();
    var len=Math.floor(AC.sampleRate*2), buf=AC.createBuffer(1,len,AC.sampleRate), d=buf.getChannelData(0);
    for(var i=0;i<len;i++) d[i]=(Math.random()*2-1)*0.7;
    var q=AC.createBufferSource(); q.buffer=buf; q.loop=true;
    var f=AC.createBiquadFilter(); f.type='bandpass'; f.frequency.value=1150; f.Q.value=0.8;
    var g=AC.createGain(); g.gain.value=0;
    q.connect(f); f.connect(g); g.connect(AC.destination); q.start();
    rausch={f:f,g:g};
  }catch(e){ AC=null; }
}
function rauschen(laut,freq){
  if(!rausch) return;
  try{ rausch.g.gain.setTargetAtTime(laut,AC.currentTime,0.06);
       if(freq) rausch.f.frequency.setTargetAtTime(freq,AC.currentTime,0.08); }catch(e){}
}
function klack(f,dauer,typ){
  if(!AC) return;
  try{
    var o=AC.createOscillator(), g=AC.createGain(), t=AC.currentTime, d=dauer||0.12;
    o.type=typ||'triangle'; o.frequency.value=f||440;
    g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(0.12,t+0.01);
    g.gain.exponentialRampToValueAtTime(0.0001,t+d);
    o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t+d+0.02);
  }catch(e){}
}
function tropfTon(){
  if(!AC) return;
  try{ var o=AC.createOscillator(), g=AC.createGain(), t=AC.currentTime;
    o.type='sine'; o.frequency.setValueAtTime(1400,t); o.frequency.exponentialRampToValueAtTime(520,t+0.09);
    g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(0.10,t+0.006); g.gain.exponentialRampToValueAtTime(0.0001,t+0.11);
    o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t+0.13); }catch(e){}
}
function vib(ms){ try{ if(navigator.vibrate) navigator.vibrate(ms||8); }catch(e){} }
function gut(){ klack(660,0.12); setTimeout(function(){ klack(880,0.16); },110); }
function schlecht(){ klack(220,0.22,'sawtooth'); }

/* ---------- Laden ---------- */
function skript(src){ return pcSkriptP(src); }   /* Paket 04: Lader in index.html */
function bilderVorladen(liste){ liste.forEach(function(u){ var i=new Image(); i.decoding='async'; i.src=u; }); }

/* ---------- Bild fehlt (Paket 04, U-361) ----------
   Erst ein stiller zweiter Versuch, dann ein Ersatz in derselben Groesse. Er sagt in Worten,
   was das Bild zeigt, wenn die Entscheidung daran haengt; Texte auf Blaettern bleiben lesbar. */
var BILDTEXT=[
  [/BOTTOM_LUMPS|CREAM_LUMPS|PASTE_LUMPY/,['Klumpen sichtbar','Lumps visible','تكتّلات ظاهرة']],
  [/BOTTOM_SMOOTH|CREAM_SMOOTH|PASTE_SMOOTH/,['glatt und gleichmäßig','smooth and even','أملس ومتجانس']],
  [/BOTTOM_POCKETS/,['Pulvernester sichtbar','Pockets of powder visible','جيوب مسحوق ظاهرة']],
  [/BOTTOM_AIR/,['Luftblasen sichtbar','Air bubbles visible','فقاعات هواء ظاهرة']],
  [/UNEVEN/,['ungleich gefüllt','filled unevenly','تعبئة غير متساوية']],
  [/KAPSELGERAET_FILLED/,['gleichmäßig gefüllt','filled evenly','تعبئة متساوية']]
];
function bildErsatz(src,voll){
  var i=(state.lang==='en')?1:(state.lang==='ar'?2:0), B=voll?864:420, H=voll?1536:420, tx='';
  BILDTEXT.forEach(function(x){ if(!tx && x[0].test(src)) tx=x[1][i]; });
  var z=function(t,y,g){ return '<text x="'+B/2+'" y="'+y+'" font-size="'+g+'" font-family="Inter,Arial,sans-serif" font-weight="700" text-anchor="middle" fill="#23272E">'+t+'</text>'; };
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+B+'" height="'+H+'" viewBox="0 0 '+B+' '+H+'"><rect x="3" y="3" width="'+(B-6)+'" height="'+(H-6)+'" rx="'+(voll?0:40)+'" fill="#F3ECDF" stroke="#B9A98A" stroke-width="6" stroke-dasharray="18 14"/>'+
    (tx ? z(tx,H/2,voll?52:38) : z(pcLadeText('bild'),H/2,voll?44:32))+'</svg>');
}
function bildFehler(ev){
  var im=ev.target; if(!im || im.tagName!=='IMG') return;
  var src=im.getAttribute('src')||''; if(!src || src.indexOf('data:')===0) return;
  var rein=src.replace(/[?&]r=\d+$/,'');
  if(rein===src){ setTimeout(function(){ if(im.getAttribute('src')===src) im.src=src+'?r='+Date.now(); },600); return; }
  im._fehlt=rein; im.src=bildErsatz(rein, /rz-szene|f6-bild/.test(im.className));
  bildLeiste();
}
function bildLeiste(){
  if(!root || root.querySelector('.rz-bildfehlt')) return;
  var b=el('button','rz-bildfehlt',root,pcLadeText('bild')+' · '+pcLadeText('nochmal')); b.type='button'; b.dir=state.lang==='ar'?'rtl':'ltr';
  b.style.cssText='position:fixed;left:50%;top:58px;transform:translateX(-50%);z-index:90;min-height:44px;padding:8px 16px;border:0;border-radius:14px;background:#23272E;color:#fff;font:600 13px Inter,sans-serif;max-width:92vw';
  b.addEventListener('click',function(ev){ ev.stopPropagation(); b.remove();
    [].forEach.call(root.querySelectorAll('img'),function(im){ if(im._fehlt && (im.getAttribute('src')||'').indexOf('data:')===0){ var s=im._fehlt; im._fehlt=null; im.src=s+'?r='+Date.now(); } }); });
}

/* ---------- Geruest ---------- */
function geruest(){
  stil();
  if(!root){
    root=el('section','screen',document.body); root.id='rezScreen';
    root.addEventListener('error',bildFehler,true);   /* U-361: Bildfehler aller Bilder der Rezeptur */
  }
  root.replaceChildren();
  root.dir=state.lang==='ar'?'rtl':'ltr';
  var wrap=wrapEl=el('div','rz-wrap',root);
  kopf=el('header','rz-kopf',wrap);
  /* R2-01 (01.12.2026): Text nie ueber dem Bild. Hinweiszeile und
     Textkarten liegen ausserhalb der Buehne; die Buehne wird kleiner. */
  tippZeile=el('div','rz-tippzeile',wrap); tippZeile.dir=state.lang==='ar'?'rtl':'ltr';
  obenDock=el('div','rz-dock rz-dock-oben',wrap);
  buehne=el('div','rz-buehne',wrap); buehne.dir='ltr';
  untenDock=el('div','rz-dock rz-dock-unten',wrap);
  if(window.ResizeObserver){ var ro=new ResizeObserver(function(){ masse(); }); [tippZeile,obenDock,untenDock,wrap].forEach(function(x){ ro.observe(x); }); }
  if(DEBUG){ debugEl=el('pre','rz-debug',root); }
  showNow('rezScreen');
  desktopMass();
  if(!desktopMass.an){ desktopMass.an=true; window.addEventListener('resize',desktopMass); }
}
/* ---------- Computer (15.11.2026) ----------
   Ab 700 px Fensterbreite: Kopf und Buehne werden in Telefongroesse
   gebaut (400 px breit) und als Ganzes per CSS-zoom auf die Fensterhoehe
   vergroessert. Schrift, Knoepfe und Bild wachsen gemeinsam, das Bild
   bleibt wie auf dem Telefon. Unter 700 px aendert sich nichts. */
var DESK_B=400, DESK_H=52+Math.round(DESK_B*1536/864);
function desktopMass(){
  if(!root) return;
  var wrap=root.querySelector('.rz-wrap'); if(!wrap) return;
  var d = window.innerWidth>=700;
  root.classList.toggle('rz-desk',d);
  wrap.style.zoom = d? String(Math.min((window.innerHeight-16)/DESK_H,(window.innerWidth-16)/DESK_B)) : '';
  masse();
}
/* Buehnengroesse: was Kopf, Hinweiszeile und Karten uebrig lassen */
function masse(){
  if(!wrapEl||!buehne) return;
  var d=root.classList.contains('rz-desk');
  var H=d? DESK_H : wrapEl.clientHeight-(parseFloat(getComputedStyle(wrapEl).paddingTop)||0);
  var Bw=d? DESK_B : wrapEl.clientWidth;
  var rest=H-kopf.offsetHeight-tippZeile.offsetHeight-obenDock.offsetHeight-untenDock.offsetHeight-6;
  var b=Math.max(120,Math.min(Bw,rest*864/1536));
  buehne.style.width=Math.floor(b)+'px';
  buehne.classList.toggle('rz-nurtext',!!buehne.querySelector(':scope > .rz-karte.rz-voll'));
}
function kopfZeichnen(nr){
  kopf.replaceChildren();
  var zu=knopf('✕',function(){ if(typeof uiConfirm==='function') uiConfirm(w('abbrechen'),raus); else if(window.confirm(w('abbrechen'))) raus(); },kopf,'rz-zu');
  zu.setAttribute('aria-label','close');
  /* dir=auto: "1%" bleibt im arabischen Titel an seinem Platz */
  var an=anzNr(nr);
  el('span','rz-kopf-titel',kopf, nr? (an+' · '+stName(an)) : tr(R.fall.titel)).dir='auto';
  var p=el('span','rz-punkte',kopf);
  for(var i=1;i<=stZahl();i++){ el('span','rz-dot'+(i<an?' fertig':'')+(i===an?' jetzt':''),p); }
  if(nr && (typeof nr==='string' || nr>=1) && !R.uebersprungen[nr] && !R.fertig[nr]) knopf(w('ueberspringen'),function(){ ueberspringen(nr); },kopf,'rz-skip');
  /* 08.12.2026: Rezept und eigene Werte jederzeit einsehbar (ab Station 2) */
  if(nr && an>=2 && F && F.rezept && F.rezept.r){ var mk=knopf('📋',merkZeigen,kopf,'rz-skip rz-merkk'); mk.setAttribute('aria-label',k3('merkK')); mk.title=k3('merkK'); }
}
function merkZeilen(ziel){
  var r=F.rezept.r, d=el('div','rz-merk',ziel);
  function z(l,v){ var p=el('p',null,d); el('b',null,p,l+': '); el('bdi',null,p,v).dir='ltr'; }
  if(r.name) z(k3('merkPat'), r.name+(r.geb?' · '+r.geb:''));
  if(r.verordnung) z(k3('merkVo'), r.verordnung);
  if(r.dosis) z(k3('merkDos'), r.dosis);
  if(kaps() && R.dichte) z(k3('merkDichte'), z3(R.dichte,3)+' g/ml');
  if(R.werte){ var t=[]; zutaten().forEach(function(b){ if(R.werte[b.id]!=null) t.push(b.name+' '+zahl(R.werte[b.id],b.nk)+' g'); }); if(t.length) z(k3('merkWerte'), t.join(' · ')); }
  return d;
}
function merkZeigen(){
  var alt=document.getElementById('rzMerk'); if(alt){ alt.remove(); return; }
  var m=el('div','rz-merkfenster',root); m.id='rzMerk';
  var k=el('div','rz-karte',m); k.dir=state.lang==='ar'?'rtl':'ltr';
  el('p','rz-frage',k,k3('merkTitel')); merkZeilen(k);
  knopf(k3('merkZu'),function(){ m.remove(); },k,'rz-btn rz-haupt');
  m.addEventListener('click',function(e){ if(e.target===m) m.remove(); });
}
function stFertig(n){ R.fertig[n]=true; var x=kopf&&kopf.querySelector('.rz-skip'); if(x) x.remove(); }
function leeren(){
  /* Neue Buehne statt replaceChildren: so haengen keine Zeiger-Lauscher
     einer frueheren Ansicht mehr daran. */
  var neu=buehne.cloneNode(false); buehne.parentNode.replaceChild(neu,buehne); buehne=neu;
  neu.classList.remove('rz-nurtext'); neu.style.display='';
  var alt=wrapEl&&wrapEl.querySelector('.rz-ausschnitt'); if(alt) alt.remove();
  var mf=document.getElementById('rzMerk'); if(mf) mf.remove();
  if(tippZeile){ tippZeile.replaceChildren(); obenDock.replaceChildren(); untenDock.replaceChildren(); }
  if(window.MutationObserver){ new MutationObserver(function(){ masse(); }).observe(neu,{childList:true}); }
  rauschen(0); R.ticks=[]; zieht=null; sZieht=null;
}
function hintergrund(src){ bildEl(src,'rz-szene',buehne); }
function karte(cls){
  cls=cls||'';
  var ort=/rz-voll/.test(cls)? buehne : (/rz-oben/.test(cls)? obenDock : untenDock);
  var k=el('div','rz-karte '+cls,ort); k.dir=state.lang==='ar'?'rtl':'ltr';
  if(ort===buehne) buehne.classList.add('rz-nurtext');
  return k;
}
/* Hinweiszeile ueber der Buehne (eine je Ansicht) */
function tippEl(txt){ var t=tippZeile.querySelector('.rz-tipp')||el('div','rz-tipp',tippZeile); if(txt!=null) t.textContent=txt; return t; }
var OFFEN=0;
function raus(){
  OFFEN++; stopSchleife();
  try{ enterRoom('rezeptur'); openWorld(); }catch(e){ try{ showNow('worldScreen'); }catch(e2){} }
}

/* ---------- Fehler und Punkte ---------- */
function fehler(id, wo, detail){
  var key=id+(wo?':'+wo:'');
  if(R.fehler.some(function(f){ return f.key===key; })) return;
  var def=F.fehler[id]; if(!def) return;
  R.fehler.push({ key:key, id:id, st:def.st, art:def.art, wo:wo||null, detail:detail||null });
  debugMalen();
}
/* 20.12.2026: Nur ein offener Fehler, der das Produkt selbst betrifft, verbietet die
   Freigabe. Leichte Fehler und Fehler der Etikettstation (Etikett wird vor der Abgabe
   neu gedruckt) sind Abzug, aber kein Grund, das Produkt zu verwerfen. */
function sperrt(f){ return !f.erledigt && f.art!=='leicht' && f.st!==anzNr(7); }
function hatFehler(id){ return R.fehler.some(function(f){ return f.id===id; }); }
function grundText(id){ var g=F.fehler[id].grund; return typeof g==='string'? tr(pfad(g)) : tr(g); }
function stationsPunkte(){
  if(frei6()) return stationsPunkte6();
  if(kaps()) return stationsPunkte3();
  if(steril()) return stationsPunkte5();
  if(ohneH()){
    /* Richtiger Weg: Stationspunkte direkt. b, c, d: nur das Rezept. */
    var o={1:R.p1||0, 2:R.p2||0, 3:R.pA||0, 4:R.pO||0, 5:R.pE||0};
    if(R.falsch || R.beendet){ o[2]=o[3]=o[4]=o[5]=0; }
    for(var q=1;q<=5;q++) if(R.uebersprungen[q] && (q===1 || !R.falsch)) o[q]=0;
    return o;
  }
  var P=F.punkte, a=META.abzug, out={};
  function minus(st,basis){
    var s=basis; R.fehler.forEach(function(f){ if(f.st===st) s-= (f.art==='leicht'?a.leicht:a.voll); });
    return Math.max(0,s);
  }
  out[1]=R.p1; out[2]=R.p2;
  out[3]=minus(3,P.rechnen); out[4]=minus(4,P.wiegen); out[5]=minus(5,P.herstellen);
  out[6]=minus(6,R.nachbearbeitet? P.pruefen-META.abzug.leicht : P.pruefen);
  out[7]=minus(7,P.etikett); out[8]=R.p8;
  if(R.falsch){ out[3]=out[4]=out[5]=out[6]=0; out[8]=0; }
  /* REZ_02 Option b: nach der Weiche keine Station mehr */
  if(R.beendet){ for(var m=2;m<=8;m++) out[m]=0; }
  for(var n=1;n<=8;n++) if(R.uebersprungen[n]) out[n]=0;
  return out;
}
function debugMalen(){
  if(!debugEl||!R) return;
  var p=stationsPunkte(), s=0; for(var k in p) s+=p[k]||0;
  debugEl.textContent='fps '+(R.fps||0)+' · Weg '+(R.falsch?'falsch':'richtig')+'\n'+
    'Punkte '+JSON.stringify(p)+' = '+s+'\n'+
    R.fehler.map(function(f){ return f.st+' '+f.id+(f.wo?' ('+f.wo+')':'')+' '+f.art; }).join('\n');
}

/* ---------- Schleife ---------- */
var raf=0, letzte=0, fpsN=0, fpsT=0;
function schleife(t){
  raf=requestAnimationFrame(schleife);
  if(!letzte) letzte=t; var dt=Math.max(0.001,Math.min(0.1,(t-letzte)/1000)); letzte=t;
  fpsN++; if(!fpsT) fpsT=t; if(t-fpsT>=500){ R.fps=Math.round(fpsN*1000/(t-fpsT)); fpsN=0; fpsT=t; if(DEBUG) debugMalen(); }
  (R.ticks||[]).forEach(function(f){ try{ f(t,dt); }catch(e){} });
}
function startSchleife(){ if(!raf){ letzte=0; raf=requestAnimationFrame(schleife); } }
function stopSchleife(){ if(raf){ cancelAnimationFrame(raf); raf=0; } rauschen(0); }

/* =====================================================================
   0 · EINSTIEG
===================================================================== */
function s0(){
  if(frei6()) return f6Intro();
  if(ohneH()||steril()) return s0ohne();
  kopfZeichnen(0); leeren();
  hintergrund(F.szenen.intro);
  F.etiketten.intro.forEach(function(e){ etikettAuf(buehne,e,e.text,'rz-etik-klein'); });
  var k=karte('rz-unten');
  el('p','rz-text',k,tr(F.intro));
  knopf(w('start'),s1,k,'rz-btn rz-haupt');
}
function etikettAuf(eltern,pos,html,cls){
  var e=el('div','rz-etik '+(cls||''),eltern);
  e.style.left=pos.x0+'%'; e.style.top=pos.y0+'%';
  e.style.width=(pos.x1-pos.x0)+'%'; e.style.height=(pos.y1-pos.y0)+'%';
  if(/rz-etik-mini/.test(cls||'')){ e.innerHTML=etikettGewickelt(pos.sag); e.setAttribute('aria-label',(html||'').replace(/<[^>]+>/g,' ')); return e; }
  var i=el('div','rz-etik-in',e); i.innerHTML=html; return e;
}
/* R2-10 (01.12.2026): Etikett auf der Dose. Papier, um den Zylinder
   gewoelbt (Kanten nach unten gebogen), Schatten zum Rand hin,
   Textzeilen als Striche. Lesbar ist der Inhalt im Dock darunter. */
function etikettGewickelt(sag){
  var S=(sag==null?0.2:sag)*100, id='eg'+Math.random().toString(36).slice(2,7);
  function kurve(y,x0,x1){ var d=''; for(var k=0;k<=8;k++){ var x=x0+(x1-x0)*k/8, u=(x-50)/50; d+=(k?' L':'M')+x.toFixed(2)+','+(y+S*(1-u*u)).toFixed(2); } return d; }
  var linien=[[20,13,84,1.0,0.55],[36,13,76,0.7,0.32],[50,13,80,0.7,0.32],[64,13,62,0.7,0.32],[78,13,70,0.7,0.32]];
  var h='<svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%" style="overflow:visible">'+
    '<defs><linearGradient id="'+id+'g" x1="0" x2="1" y1="0" y2="0">'+
      '<stop offset="0" stop-color="#C9C3BA"/><stop offset=".14" stop-color="#ECE8E1"/><stop offset=".42" stop-color="#FCFBF8"/>'+
      '<stop offset=".62" stop-color="#F7F5F1"/><stop offset=".88" stop-color="#DDD7CE"/><stop offset="1" stop-color="#BDB6AC"/></linearGradient></defs>'+
    '<path d="M0,0 Q50,'+(2*S)+' 100,0 L100,'+(100-S)+' Q50,'+(100+S)+' 0,'+(100-S)+' Z" fill="url(#'+id+'g)" stroke="rgba(0,0,0,.10)" stroke-width=".6" vector-effect="non-scaling-stroke"/>';
  linien.forEach(function(l){ var y=l[0]*(100-S)/100; h+='<path d="'+kurve(y,l[1],l[2])+'" fill="none" stroke="rgba(55,60,68,'+l[4]+')" stroke-width="'+l[3]+'" stroke-linecap="round" vector-effect="non-scaling-stroke"/>'; });
  return h+'</svg>';
}

/* =====================================================================
   1 · REZEPT · Muster 16 aus js/m16.js (Leitung 14.11.2026)
   Das eine Rezeptformular des Spiels. Zwei Ziele (Verordnung und
   Dosierung) in beliebiger Reihenfolge: target() nimmt die Liste und
   sperrt das Blatt, wenn beide gefunden sind. Ein Fehlgriff kostet fuenf
   Punkte, je Feld einmal, Boden null.
===================================================================== */
function s1(){
  kopfZeichnen(1); leeren(); hintergrund(META.bilder.bank);
  var rz=F.rezept, r={}; Object.keys(rz.r).forEach(function(k){ r[k]=ersetzen(rz.r[k]); });
  var k=karte('rz-voll rz-auto rz-papier');
  el('p','rz-frage',k,tr(rz.aufgabe));
  var host=el('div','rz-m16',k);
  var fb=el('div','rz-fb',k);
  var punkte=(F.punkte&&F.punkte.rezept)||25, fertig=false, daneben={};
  var I=M16.create(host,{gross:true});
  I.clear();
  I.set(M16.ausAlt(r));
  /* Felder des Falls (alte Namen) auf die Felder des Formulars */
  var ziele=rz.richtig.map(function(x){ return M16.altFeld(x); });
  I.target(ziele);
  I.onTap(function(f,ok){
    tonAn();
    if(ok){ klack(880,0.1); vib(10); return; }
    if(daneben[f]) return; daneben[f]=true;
    if(F.fehler && F.fehler.rezeptfeld) fehler('rezeptfeld',null);
    punkte=Math.max(0,punkte-5); schlecht(); vib(20);
  });
  I.onDone(function(){
    if(fertig) return; fertig=true; R.p1=punkte; gut(); stFertig(1);
    I.lehre(true);
    rueckmeldung(fb,true,w('gefunden'),tr(rz.erkl),nach1);
  });
  R.s1Loesen=function(){ if(fertig) return; fertig=true; I.reveal(); I.lehre(true);
    rueckmeldung(fb,true,w('uebersprungen'),tr(rz.erkl),nach1); };
}
/* REZ_04: nach dem Rezept zuerst Lenas Arm (DET_HAUT) */
function nach1(){ if(frei6()) return f6Suchen(); if((ohneH()||steril()) && F.haut) return sHaut(); s2(); }
function rueckmeldung(zone,gutes,kopfTxt,text,weiter){
  zone.innerHTML='';
  var b=el('div','rz-fbk '+(gutes?'gut':'schlecht'),zone);
  el('h5',null,b,kopfTxt); if(text) el('p',null,b,text);
  knopf(w('weiter'),weiter,zone,'rz-btn rz-haupt');
  try{ zone.scrollIntoView({block:'nearest',behavior:'smooth'}); }catch(e){}
}

/* =====================================================================
   2 · PLAUSIBILITAET · Weiche
   Option a setzt den falschen Weg, still. Keine Meldung, keine Zahl.
===================================================================== */
function s2(){
  kopfZeichnen(2); leeren(); hintergrund(META.bilder.bank);
  var P=F.plausi, k=karte('rz-voll');
  /* REZ_04: die Bank mit Bufexamac und Basiscreme über der Entscheidung */
  /* Nur der obere Teil der Szene (Flasche und Creme), Etiketten im vollen Bildrahmen */
  if((ohneH()||steril()) && F.szenen.intro){ var kb=el('div','rz-kartenbild',k), kin=el('div','rz-kb-in',kb); bildEl(F.szenen.intro,null,kin);
    (F.etiketten.intro||[]).forEach(function(e){ etikettAuf(kin,e,e.text,'rz-etik-klein '+(e.cls||'')); }); }
  var mon=el('div','rz-monitor',k);
  el('div','rz-monitor-kopf',mon,'Plausibilitätsprüfung · Rezeptur');
  if(F.rezept && F.rezept.r) merkZeilen(mon).classList.add('rz-merk-mon');
  el('p','rz-cave',mon,tr(P.cave));
  el('p','rz-frage',k,tr(P.frage));
  var liste=el('div','rz-optionen',k), fb=el('div','rz-fb',k);
  var opts=P.optionen.slice(); mischen(opts);
  var fertig=false;
  opts.forEach(function(o){
    var b=knopf(tr(o.text),function(){
      if(fertig) return; fertig=true; stFertig(2);
      liste.querySelectorAll('button').forEach(function(x){ x.disabled=true; });
      b.classList.add('gewaehlt');
      if(o.pfad==='falsch' && steril()){ R.falsch=true; R.p2=0; R.variante=o.variante; R.wegText=o.weg; klack(520,0.08); return setTimeout(falschStart5,260); }
      if(o.pfad==='falsch' && ohneH()){ R.falsch=true; R.p2=0; R.variante=o.variante; R.wegText=o.weg; klack(520,0.08); return setTimeout(bankOhne,260); }
      if(o.pfad==='falsch'){ R.falsch=true; R.p2=0; klack(520,0.08); return setTimeout(s3,260); }
      /* REZ_02 Option b: Fall endet nach der Weiche */
      /* REZ_03 b, d: Fall endet sofort mit dem Text des falschen Wegs */
      if(o.pfad==='ende' && o.weg){ R.p2=0; R.beendet=true; R.endeWeg=o.weg; return setTimeout(weicheEnde,260); }
      if(o.pfad==='ende'){ R.p2=0; R.beendet=true; schlecht(); return rueckmeldung(fb,false,'✕',tr(o.erkl),weicheEnde); }
      /* REZ_02 Option c: Antwort des Arztes, Erklaerung, dann normale Herstellung */
      if(o.pfad==='arzt'){ R.p2=0; klack(520,0.08); return rueckmeldung(fb,false,'☎',tr(o.antwort)+'\n\n'+tr(o.erkl),nach2); }
      if(o.richtig){ R.p2=(F.punkte&&F.punkte.plausi)||25; gut(); return rueckmeldung(fb,true,'✓',tr(o.erkl),steril()? sArzt5 : (ohneH()? sArzt : nach2)); }
      R.p2=0; schlecht();
      var d=P.optionen.filter(function(x){ return x.richtig; })[0];
      rueckmeldung(fb,false,'✕',tr(o.erkl)+'\n\n'+tr(d.text),nach2);
    },liste,'rz-option');
  });
  R.s2Loesen=function(){ if(fertig) return; fertig=true; R.p2=0;
    var d=P.optionen.filter(function(x){ return x.richtig; })[0];
    rueckmeldung(fb,true,w('uebersprungen'),tr(d.text)+'\n\n'+tr(d.erkl),steril()? sArzt5 : (ohneH()? sArzt : nach2)); };
}
/* Nach der Weiche: REZ_03 zuerst die Dichte, sonst Rechnen */
function nach2(){ if(kaps()) return sDichte(); s3(); }
function weicheEnde(){
  /* Kein Arbeitsgang an der Werkbank: Text des falschen Wegs, dann Auswertung */
  for(var n=3;n<=8;n++) R.fertig[n]=true;
  ['D','M','K','P','A','H','F'].forEach(function(x){ R.fertig[x]=true; });
  schlecht(); kopfZeichnen(ohneH()? 2 : 8); leeren(); hintergrund(F.szenen.ende||F.szenen.freigabe);
  var k=karte('rz-unten'); el('p','rz-text',k,tr(R.endeWeg? F.falscherWeg[R.endeWeg] : ((F.falscherWeg&&F.falscherWeg.lotricomb)||F.falscherWeg)));
  knopf(w('auswertung'),auswertung,k,'rz-btn rz-haupt');
}

/* =====================================================================
   REZ_04 · Fall ohne Herstellung (12.12.2026, Brief REZ_04 §1-§6)
   Gebaut aus vorhandenen Bausteinen: Szene, Karte, Auswahlfragen,
   Mehrfachauswahl wie die Etikett-Bausteine. Keine neue Handarbeit.
===================================================================== */
function sprechblase(k,txt){ var b=el('p','rz-text rz-blase',k,txt); b.dir='auto'; return b; }
function s0ohne(){
  kopfZeichnen(0); leeren(); hintergrund(F.szenen.ankunft);
  var k=karte('rz-unten');
  el('p','rz-text',k,tr(F.intro));
  if(F.vater) sprechblase(k,tr(F.vater));
  knopf(w('start'),s1,k,'rz-btn rz-haupt');
}
function sHaut(){
  kopfZeichnen(1); leeren(); hintergrund(F.szenen.haut);
  var k=karte('rz-unten'); el('p','rz-text',k,tr(F.haut));
  knopf(w('weiter'),s2,k,'rz-btn rz-haupt');
}
/* Eine Auswahlfrage mit Szene: richtig = volle Punkte, sonst null und Fehler */
function frageStation(nr,szene,D,fehlerId,punkteKey,setz,weiter,zusatz){
  kopfZeichnen(nr); leeren(); hintergrund(szene);
  var k=karte('rz-unten');
  el('p','rz-frage',k,tr(D.frage));
  var liste=el('div','rz-optionen',k), fb=el('div','rz-fb',k), fertig=false;
  var richtigO=D.optionen.filter(function(o){ return o.richtig; })[0];
  mischen(D.optionen.slice()).forEach(function(o){
    var b=knopf(tr(o.text),function(){
      if(fertig) return; fertig=true; stFertig(nr);
      liste.querySelectorAll('button').forEach(function(x){ x.disabled=true; });
      b.classList.add('gewaehlt');
      var ok=!!o.richtig; setz(ok? ((F.punkte&&F.punkte[punkteKey])||40) : 0);
      if(ok) gut(); else { schlecht(); fehler(fehlerId,null); }
      var t=(zusatz? tr(zusatz)+'\n\n' : '')+tr(D.erkl)+(ok? '' : '\n\n'+tr(richtigO.text));
      rueckmeldung(fb,ok,ok?'✓':'✕',t,weiter);
      if(D.vater){ var v=el('p','rz-text rz-blase',null,tr(D.vater)); v.dir='auto'; fb.insertBefore(v,fb.lastChild); }
    },liste,'rz-option');
  });
  R.skip4=R.skip4||{};
  R.skip4[nr]=function(){ if(fertig) return; fertig=true; setz(0); stFertig(nr);
    liste.querySelectorAll('button').forEach(function(x){ x.disabled=true; });
    rueckmeldung(fb,true,w('uebersprungen'),(zusatz? tr(zusatz)+'\n\n' : '')+tr(richtigO.text)+'\n\n'+tr(D.erkl),weiter); };
}
function sArzt(){
  /* Die Antwort des Arztes erscheint nach jeder Wahl (Anhang §3) */
  frageStation('A',F.szenen.telefon,F.arzt,'arztGrund','arzt',function(p){ R.pA=p; },sDoku,F.arzt.antwort);
}
function sDoku(){
  kopfZeichnen('O'); leeren(); hintergrund(META.bilder.bank);
  var D=F.doku, k=karte('rz-voll rz-papier');
  el('p','rz-frage',k,tr(D.aufgabe));
  var liste=el('div','rz-optionen',k), fb=el('div','rz-fb',k), gew={}, fertig=false;
  var karten=mischen(D.karten.slice()), knoepfe={};
  karten.forEach(function(c){
    knoepfe[c.id]=knopf(tr(c.text),function(){ if(fertig) return; gew[c.id]=!gew[c.id];
      knoepfe[c.id].classList.toggle('gewaehlt',!!gew[c.id]); klack(gew[c.id]?800:400,0.05); },liste,'rz-option');
  });
  var ok=knopf(w('fertig'),function(){
    if(fertig) return; fertig=true; ok.remove(); stFertig('O');
    liste.querySelectorAll('button').forEach(function(x){ x.disabled=true; });
    var P=(F.punkte&&F.punkte.doku)||40, a=META.abzug;
    D.karten.forEach(function(c){
      if(c.richtig && !gew[c.id]){ fehler('dokuFehlt',c.id); P-=a.leicht; }
      if(!c.richtig && gew[c.id]){ fehler('dokuFalle',c.id); P-=a.voll; }
    });
    R.pO=Math.max(0,P);
    var gutes=R.pO===((F.punkte&&F.punkte.doku)||40); if(gutes) gut(); else schlecht();
    rueckmeldung(fb,gutes,gutes?'✓':'✕',tr(D.erkl),sEltern);
    var li=el('div','rz-etliste',null); fb.insertBefore(li,fb.firstChild);
    D.karten.forEach(function(c){ var art= c.richtig? (gew[c.id]?'ok':'fehlt') : (gew[c.id]?'falsch':null); if(!art) return;
      var z=el('div','rz-etz '+art,li); el('span','rz-etz-m',z,art==='ok'?'✓':'✗');
      var t=el('span',null,z,tr(c.text)); el('small',null,t,' · '+w(art==='ok'?'etRichtig':(art==='falsch'?'etFalle':'etFehlt'))); });
  },k,'rz-btn rz-haupt');
  R.skip4=R.skip4||{};
  R.skip4.O=function(){ if(fertig) return; fertig=true; ok.remove(); R.pO=0; stFertig('O');
    D.karten.forEach(function(c){ if(c.richtig){ gew[c.id]=true; knoepfe[c.id].classList.add('gewaehlt'); } knoepfe[c.id].disabled=true; });
    rueckmeldung(fb,true,w('uebersprungen'),tr(D.erkl),sEltern); };
  R.dokuWaehlen=function(ids){ ids.forEach(function(id){ knoepfe[id].click(); }); ok.click(); };
}
function sEltern(){
  frageStation('E',F.szenen.gespraech,F.eltern,'elternSatz','eltern',function(p){ R.pE=p; },endeOhne,null);
}
function endeOhne(){
  for(var n=3;n<=8;n++) R.fertig[n]=true;
  kopfZeichnen('E'); leeren(); hintergrund(F.szenen.gespraech);
  var k=karte('rz-unten'); el('p','rz-text',k,tr(F.endeRichtig));
  knopf(w('auswertung'),auswertung,k,'rz-btn rz-haupt');
}
/* Wege b und c: Werkbank wie REZ_01, Sollwerte stehen fest (kein Rechnen) */
function bankOhne(){
  R.werte={}; zutaten().forEach(function(b){ R.werte[b.id]=richtigerWert(b); });
  R.fertig[3]=true;
  kopfZeichnen(4); leeren(); hintergrund(F.szenen.intro);
  (F.etiketten.intro||[]).forEach(function(e){ etikettAuf(buehne,e,e.text,'rz-etik-klein '+(e.cls||'')); });
  var k=karte('rz-unten'); el('p','rz-text',k,tr(F.herstellen.anleitung));
  knopf(w('weiter'),s4,k,'rz-btn rz-haupt');
}
function mischen(a){ for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }

/* =====================================================================
   3 · RECHNEN · Ziffernfeld, keine Auswahl
   Werte gelten als Sollwerte fuer die Waage, auch falsche: gewogen wird,
   was gerechnet wurde. 0,30 fuer Erythromycin gilt ausdruecklich als
   angenommen und wird still als Fehler notiert.
===================================================================== */
function zutaten(){ return F.bestandteile.filter(function(b){ return !(b.nurMitSaeure && R.falsch) && !(b.nurFalsch && !R.falsch) && !(b.nurKonserviert && R.variante==='b'); }); }
function richtigerWert(b){
  if(kaps() && b.id==='fm') return fmSoll(zutatDef('hc').korr);
  if((ohneH()||steril()) && R.variante && F.varianten && F.varianten[R.variante] && F.varianten[R.variante][b.id]!=null) return F.varianten[R.variante][b.id];
  return (b.id==='creme' && R.falsch)? b.korrFalsch : b.korr; }
/* REZ_03: Fuellmittel folgt aus der eingegebenen Dichte und dem eingegebenen Hydrocortison */
function fmSoll(hc){ var K=F.kapseln; return Math.round((K.anzahl*K.volumen*(R.dichte||0) - hc)*100)/100; }
function rechenZutaten(){ return zutaten().filter(function(b){ return !b.fest; }); }
function s3(){
  kopfZeichnen(3); leeren(); hintergrund(META.bilder.bank);
  var k=karte('rz-voll rz-papier');
  el('p','rz-frage',k,tr(F.rechnen.aufgabe));
  if(F.rezept && F.rezept.r) merkZeilen(k);
  if(F.rechnen.hilfe) el('div','rz-hilfe',k,F.rechnen.hilfe);
  var tab=el('div','rz-rechnen',k), felder={}, aktiv=null;
  rechenZutaten().forEach(function(b){
    var z=el('button','rz-rfeld',tab); z.type='button';
    el('span','rz-rname',z,b.anzeige||(b.name+(b.ad?' (ad '+zahl(b.ad,2)+' g)':(b.faktor?' · '+zahl(b.soll,2)+' g':''))));
    var v=el('span','rz-rwert',z,''); el('span','rz-reinh',z,'g');
    felder[b.id]={b:b,el:z,v:v,text:''};
    z.addEventListener('click',function(){ aktiv=b.id; markieren(); });
  });
  aktiv=rechenZutaten()[0].id;
  function markieren(){ Object.keys(felder).forEach(function(id){ felder[id].el.classList.toggle('aktiv',id===aktiv); }); }
  markieren();
  /* R2-02 (01.12.2026): Ziffernblock mit Grundrechenarten.
     Rechnung im aktiven Feld, "=" setzt das Ergebnis ein; runden muss
     der Spieler selbst. */
  var pad=el('div','rz-pad rz-pad-rechner',k);
  var OPS='+−×÷';
  function letzteZahl(t){ var m=t.split(/[+−×÷]/); return m[m.length-1]; }
  function rechne(t){
    var tok=t.match(/(\d+(?:,\d*)?|,\d+|[+−×÷])/g); if(!tok||tok.join('')!==t) return null;
    var z=[],o=[];
    tok.forEach(function(x){ if(OPS.indexOf(x)>=0) o.push(x); else z.push(parseFloat(x.replace(',','.'))); });
    if(z.length!==o.length+1||z.some(function(v){ return !isFinite(v); })) return null;
    for(var i=0;i<o.length;){ if(o[i]==='×'||o[i]==='÷'){ var r=o[i]==='×'? z[i]*z[i+1] : (z[i+1]===0? NaN : z[i]/z[i+1]); z.splice(i,2,r); o.splice(i,1); } else i++; }
    var v=z[0]; for(var j=0;j<o.length;j++) v= o[j]==='+'? v+z[j+1] : v-z[j+1];
    if(!isFinite(v)) return null;
    return String(Math.round(v*1e5)/1e5).replace('.',',');
  }
  function ausrechnen(f){ if(!/[+−×÷]/.test(f.text.slice(1))) return true; var r=rechne(f.text); if(r==null){ f.el.classList.add('leer'); setTimeout(function(){ f.el.classList.remove('leer'); },500); vib(20); return false; } f.text=r; f.v.textContent=r; return true; }
  ['7','8','9','÷','4','5','6','×','1','2','3','−',',','0','⌫','+','C','='].forEach(function(z){
    var b=knopf(z,function(){
      var f=felder[aktiv]; if(!f) return;
      var letzt=f.text.slice(-1);
      if(z==='⌫') f.text=f.text.slice(0,-1);
      else if(z==='C') f.text='';
      else if(z==='='){ ausrechnen(f); }
      else if(OPS.indexOf(z)>=0){ if(!f.text) return; if(OPS.indexOf(letzt)>=0||letzt===',') f.text=f.text.slice(0,-1); if(f.text.length<20) f.text+=z; }
      else if(z===','){ if(letzteZahl(f.text).indexOf(',')<0 && f.text.length<20) f.text+=(!f.text||OPS.indexOf(letzt)>=0?'0':'')+','; }
      else if(letzteZahl(f.text).replace(',','').length<7 && f.text.length<20) f.text+=z;
      f.v.textContent=f.text; klack(1200,0.03);
    },pad,'rz-taste'+(OPS.indexOf(z)>=0?' rz-op':'')+(z==='='?' rz-gleich':'')+(z==='C'||z==='='?' rz-breit':''));
    if(z==='÷') b.setAttribute('aria-label','geteilt');
  });
  var ok=knopf(w('pruefen'),pruefen,k,'rz-btn rz-haupt');
  var okWeg=function(){ ok.style.display='none'; };
  function pruefen(){
    var alle=true, werte={};
    Object.keys(felder).forEach(function(id){ ausrechnen(felder[id]); });
    Object.keys(felder).forEach(function(id){
      var v=/[+−×÷]/.test(felder[id].text.slice(1))? NaN : parseFloat(felder[id].text.replace(',','.'));
      if(!isFinite(v)||v<=0||v>=100){ alle=false; felder[id].el.classList.add('leer'); setTimeout(function(){ felder[id].el.classList.remove('leer'); },500); }
      werte[id]=v;
    });
    if(!alle){ vib(20); return; }
    Object.keys(werte).forEach(function(id){
      var b=felder[id].b, soll=richtigerWert(b), v=werte[id];
      /* REZ_03: Fuellmittel gegen die eigene Dichte und das eigene Hydrocortison */
      if(kaps() && id==='fm') soll=fmSoll(isFinite(werte.hc)? werte.hc : zutatDef('hc').korr);
      if(Math.abs(v-soll)<=b.tol+1e-9) return;
      if(b.fallen){ var fg=null; b.fallen.forEach(function(f){ var fv=f.ausDichte? Math.round(F.kapseln.anzahl*F.kapseln.volumen*(R.dichte||0)*100)/100 : f.v;
          if(!fg && Math.abs(v-fv)<1e-9) fg=f.f; }); if(fg) return fehler(fg,id); }
      if(b.falle!=null && Math.abs(v-b.falle)<1e-9) return fehler('faktor',id);
      fehler('rechnen',id);
    });
    if(kaps()) zutaten().forEach(function(b){ if(b.fest) werte[b.id]=b.korr; });
    R.werte=werte; ok.disabled=true; klack(900,0.1); stFertig(3);
    /* Nichts verraten: jeder Wert erscheint als uebernommen. */
    Object.keys(felder).forEach(function(id){ felder[id].el.classList.add('ok'); });
    setTimeout(nach3,450);
  }
  R.s3Loesen=function(){ var werte={}; zutaten().forEach(function(b){ werte[b.id]=richtigerWert(b); if(!felder[b.id]) return; felder[b.id].text=zahl(werte[b.id],b.nk); felder[b.id].v.textContent=felder[b.id].text; });
    R.werte=werte; var fb=el('div','rz-fb',k); ok.disabled=true; okWeg(); rueckmeldung(fb,true,w('uebersprungen'),tr(F.rechnen.erkl),nach3); };
}

/* =====================================================================
   4 + 5 · WERKBANK · Wiegen und Herstellen als ein Arbeitsgang
===================================================================== */
var B=null;   /* Zustand der Werkbank */
function bankNeu(){
  B={
    ansicht:'blatt', zutat:null, waage:null,
    tara:{analyse:0,praezision:0}, tuerZu:false,
    schaleOrt:'bank', schiffOrt:'bank',
    schiff:0,                 /* Pulver auf dem Wägeschiffchen */
    inSchale:{ery:0,mct:0,cit:0,creme:0},
    gefaessOffen:false,
    spatel:{zustand:'leer',menge:0,rest:0,art:null},
    flascheUeber:false, spatelUeber:false,
    ist:{},                   /* je Zutat: masse, abgelesen, waage */
    erledigt:{},              /* angenommen (und bei ery umgefuellt) */
    schiffLeer:false,
    ruhigBis:0, fliesst:false,
    sitzungStart:0,           /* Cremeanteil zu Beginn der Sitzung */
    portionen:[], 
    anreib:0, misch:0, end:0, rot:0,
    wandSauber:0,
    phi:-Math.PI/2, greift:false, zeiger:null, letztePhi:0, tempoRoh:0, tempo:0, rastend:0
  };
}
function s4(){
  bankNeu(); startSchleife();
  if(ruehr()) return s4R();
  if(kaps()) return s4K();
  bilderVorladen([META.waagen.analyse.bild,META.waagen.analyse.bildZu,META.waagen.praezision.bild,
    META.bilder.schaleKlein,META.bilder.flasche,META.bilder.topf,META.bilder.spatelCreme,META.bilder.pistill,META.bilder.rand]
    .concat(Object.keys(META.bilder.schale).map(function(k){ return META.bilder.schale[k]; })));
  blatt();
}
function cfg(){ return B.waage? META.waagen[B.waage] : null; }
function sollVon(id){ return R.werte[id]; }
function zutatDef(id){ return F.bestandteile.filter(function(b){ return b.id===id; })[0]; }
function cremeSoll(){ return sollVon('creme'); }
function alleDrin(){ return zutaten().every(function(b){ return B.erledigt[b.id]; }); }

/* ---------- Arbeitsblatt: Auswahl der Zutat ---------- */
function blatt(){
  if(ruehr()) return blattR();
  if(kaps()) return blattK();
  kopfZeichnen(R.wiegenAuto? 5 : (B.zutat? 4 : (B.inSchale.mct>0? 5:4)));
  B.ansicht='blatt'; leeren(); hintergrund(META.bilder.bank);
  var k=karte('rz-voll');
  el('p','rz-frage',k,tr(F.wiegen.aufgabe));
  el('p','rz-klein',k,tr(F.herstellen.anleitung));
  el('h4','rz-h4',k,w('welcheZutat'));
  var liste=el('div','rz-optionen',k);
  zutaten().forEach(function(b){
    var gesperrt = b.id!=='ery' && !(B.inSchale.ery>0);
    var t=b.name+' · '+w('sollIst')+' '+zahl(sollVon(b.id),b.nk)+' g';
    var bt=knopf((B.erledigt[b.id]?'✓ ':'')+t,function(){ zutatWaehlen(b.id); },liste,'rz-option'+(B.erledigt[b.id]?' erledigt':''));
    if(gesperrt) bt.disabled=true;
  });
  var reihe=el('div','rz-reihe',k);
  if(B.inSchale.ery>0 || (B.eryAngenommen && B.schiff>0)) knopf(w('schale'),schaleAnsicht,reihe,'rz-btn');
}
function zutatWaehlen(id){
  if(R.wiegenAuto) return autoWiegen(id);
  B.zutat=id; B.spatelUeber=false; B.flascheUeber=false;
  B.spatel={zustand:'leer',menge:0,rest:0,art:null};
  if(pulver(id)){ B.schiffOrt=B.schiffOrt||'bank'; }
  if((ruehr()||kaps()) && pulver(id)){ B.schiff=(B.boot&&B.boot[id])||0; B.gefaessOffen=false; B.schiffOrt='bank'; }
  if(kaps()) B.kapN=(id==='kap')? Math.round(B.schiff/zutatDef('kap').stueckMasse) : 0;
  /* Waage waehlen */
  leeren(); hintergrund(META.bilder.bank); kopfZeichnen(4);
  var k=karte('rz-voll');
  el('h4','rz-h4',k,w('welcheWaage'));
  ['analyse','praezision'].forEach(function(n){
    var c=META.waagen[n];
    var b=knopf('',function(){ waageWahlPruefen(n,b,k); },k,'rz-wkarte');
    el('b',null,b,w(n));
    el('span',null,b,w('minMax').replace('{min}',zahl(c.min,2)).replace('{max}',String(c.max)));
  });
  knopf(w('zumBlatt'),blatt,k,'rz-btn');
}
/* R2-04 (01.12.2026): sofortige Rueckmeldung zur Waagenwahl.
   Falsche Wahl: Fehler wie bisher gebucht, Begruendung, andere Waage waehlen. */
function waageWahlPruefen(n,b,k){
  if(k.dataset.fertig) return;
  var c=META.waagen[n], soll=sollVon(B.zutat), andere=n==='analyse'?'praezision':'analyse';
  var alt=k.querySelector('.rz-wmeldung'); if(alt) alt.remove();
  var m=el('p','rz-wmeldung',null);
  if(soll<c.min || soll>c.max){
    if(soll<c.min) fehler('mindestlast',B.zutat);
    m.classList.add('falsch'); vib(20); klack(300,0.06);
    m.textContent=w(soll<c.min?'waageZuKlein':'waageZuGross').replace('{min}',zahl(c.min,2)).replace('{max}',String(c.max)).replace('{soll}',zahl(soll,zutatDef(B.zutat).nk)).replace('{andere}',w('kurz_'+andere));
    b.classList.add('falsch'); b.disabled=true;
    b.parentNode.insertBefore(m,b.nextSibling);
    return;
  }
  k.dataset.fertig='1';
  m.classList.add('richtig'); klack(900,0.1);
  m.textContent=w('waageRichtig').replace('{soll}',zahl(soll,zutatDef(B.zutat).nk));
  b.classList.add('richtig'); b.parentNode.insertBefore(m,b.nextSibling);
  setTimeout(function(){ waageWaehlen(n); },900);
}
function waageWaehlen(n){
  B.waage=n; B.ansicht='waage'; B.tuerZu=false;
  if(pulver(B.zutat)){ B.schiffOrt='bank'; }
  else { B.schaleOrt='bank'; }
  /* Creme: Anteil zu Beginn der Sitzung merken (Portionen) */
  B.sitzungStart=B.inSchale.creme;
  /* Mindestlast: was unter 5 g liegt, gehoert nicht auf die Praezisionswaage */
  if(sollVon(B.zutat) < META.waagen[n].min) fehler('mindestlast',B.zutat);
  waageAnsicht();
}

/* ---------- Waagenplatz ---------- */
var WV={};   /* Elemente des Waagenplatzes */
function waageAnsicht(){
  kopfZeichnen(4); leeren();
  var c=cfg(), z=B.zutat, bank=META.bank;
  WV={};
  WV.szene=bildEl(c.bildZu && B.tuerZu? c.bildZu : c.bild,'rz-szene',buehne);
  WV.pos={};
  if(pulver(z) && zutatDef(z).kapseln){
    /* REZ_03: zehn leere Kapseln. Antippen legt eine Kapsel auf das Schiffchen. */
    WV.gefaess=teil(LAB+'PCG_LAB_KAPSEL_CLOSED_v001.webp','gefaess',{x:bank.gefaess.x,y:bank.gefaess.y+30},120,true);
    WV.gefaessEt=el('div','rz-etik rz-etik-teil',buehne); WV.gefaessEt.innerHTML='<div class="rz-etik-in">'+esc(zutatDef(z).etikett)+'</div>';
    WV.schiff=teil(META.bilder.schiff,'schiff',bank.schiff,c.schiffBreite,true);
    WV.haufen=teil(META.bilder.haufen,'haufen',bank.schiff,60,false); WV.haufen.classList.add('rz-haufen');
    WV.kapsel=el('div','rz-kapzahl',buehne);
    WV.abfall=teil(META.bilder.abfall,'abfall',bank.abfall,112,false);
    WV.kapMinus=el('button','rz-dos rz-dos-minus',buehne,'−'); WV.kapMinus.type='button';
    WV.kapMinus.addEventListener('pointerdown',function(ev){ tonAn(); ev.preventDefault(); ev.stopPropagation(); kapselNehmen(); },{passive:false});
  } else if(pulver(z)){
    WV.gefaess=teil(B.gefaessOffen?META.bilder.gefaessAuf:META.bilder.gefaessZu,'gefaess',bank.gefaess,147,true);
    WV.gefaessEt=el('div','rz-etik rz-etik-teil',buehne); WV.gefaessEt.innerHTML='<div class="rz-etik-in">'+esc(zutatDef(z).etikett||zutatDef(z).name)+'</div>';
    WV.deckel=teil(META.bilder.deckel,'deckel',bank.deckel,95,false); WV.deckel.style.display=B.gefaessOffen?'block':'none';
    WV.schiff=teil(META.bilder.schiff,'schiff',bank.schiff,c.schiffBreite,true);
    WV.haufen=teil(META.bilder.haufen,'haufen',bank.schiff,60,false); WV.haufen.classList.add('rz-haufen');
    WV.spatel=teil(META.bilder.spatel,'spatel',bank.spatel,216,true);
    WV.abfall=teil(META.bilder.abfall,'abfall',bank.abfall,112,false);
  } else {
    /* REZ_02: die offene Ruehrkruke ist der Behaelter auf der Waage (04.12.2026) */
    WV.schale=teil(ruehr()? kruckeAufBild() : META.bilder.schaleKlein,'schale',bank.schale,ruehr()? kruckeBreite() : c.schaleBreite,true);
    WV.schale.classList.add(ruehr()? 'rz-tkruke' : 'rz-schale-klein');
    WV.blob=teil(META.bilder.blob,'blob',bank.schale,10,false); WV.blob.classList.add('rz-blob');
    if(z==='creme'){
      WV.topf=teil(META.bilder.topf,'topf',bank.topf,220,false);
      WV.topfEt=el('div','rz-etik rz-etik-teil',buehne); WV.topfEt.innerHTML='<div class="rz-etik-in">'+esc(zutatDef('creme').etikett||zutatDef('creme').name)+'</div>';
      WV.spatel=teil(META.bilder.spatel,'spatel',bank.spatel,216,true);
      WV.abfall=teil(META.bilder.abfall,'abfall',bank.abfall,112,false);
    } else {
      WV.flasche=teil(META.bilder.flasche,'flasche',bank.flasche,92,true);
      WV.flascheEt=el('div','rz-etik rz-etik-teil rz-etik-schmal',buehne);
      WV.flascheEt.innerHTML='<div class="rz-etik-in">'+esc(zutatDef(z).etikett)+'</div>';
    }
  }
  if(c.bildZu){
    WV.tuer=el('button','rz-tuer',buehne); WV.tuer.type='button';
    setze(WV.tuer,{x:c.tuer.x,y:c.tuer.y}); WV.tuer.style.width=(c.tuer.w/META.W*100)+'%'; WV.tuer.style.height=(c.tuer.h/META.H*100)+'%';
    el('span',null,WV.tuer,'');
    WV.tuer.addEventListener('pointerdown',function(ev){ tuer(); ev.preventDefault(); });
  }
  WV.anzeige=el('div','rz-anzeige',buehne); setze(WV.anzeige,c.anzeige);
  WV.wert=el('div','rz-wert',WV.anzeige,'0');
  var sm=el('small',null,WV.anzeige); WV.stabil=el('span','rz-stabil',sm); WV.stabilTxt=el('span',null,sm,'');
  /* Sollwert immer sichtbar: kein Zurueckblaettern zum Arbeitsblatt */
  WV.soll=el('div','rz-soll',tippZeile);
  el('span',null,WV.soll,zutatDef(z).name); el('b',null,WV.soll,w('sollIst')+' '+zahl(sollVon(z),zutatDef(z).nk)+' g');
  WV.sollStatus=el('i',null,WV.soll,''); sollStatus();
  WV.tara=knopf(w('tara'),tara,buehne,'rz-wknopf'); setze(WV.tara,c.tara);
  WV.ueber=knopf(w('uebernehmen'),uebernehmen,buehne,'rz-wknopf hell'); setze(WV.ueber,c.uebernehmen);
  WV.tipp=tippEl('');
  var leiste=el('div','rz-leiste',buehne);
  if(ruehr() && z==='creme') knopf(w('weiter'),sitzungEnde,leiste,'rz-btn rz-haupt');
  else knopf(w('zumBlatt'),sitzungEnde,leiste,'rz-btn');
  if(!ruehr() && (B.inSchale.ery>0 || B.eryAngenommen)) knopf(w('schale'),function(){ sitzungEnde(true); },leiste,'rz-btn');
  WV.leiste=leiste;
  ['gefaess','schiff','spatel','schale','flasche'].forEach(function(n){ if(WV[n]) WV[n].addEventListener('pointerdown',runter,{passive:false}); });
  /* + und - erscheinen, sobald der Spatel ueber dem Behaelter steht:
     tippen = eine Spur, halten = Fluss. Minus nimmt auf den Spatel zurueck. */
  if(WV.spatel){
    [['plus',1,'+'],['minus',-1,'−']].forEach(function(d){
      var b=el('button','rz-dos rz-dos-'+d[0],buehne,d[2]); b.type='button'; WV[d[0]]=b;
      b.addEventListener('pointerdown',function(ev){
        tonAn(); zieht={el:b,n:d[0],modus:'knopf',richtung:d[1],zeit:performance.now(),bewegt:false,id:ev.pointerId};
        try{ buehne.setPointerCapture(ev.pointerId); }catch(x){} ev.preventDefault(); ev.stopPropagation();
      },{passive:false});
    });
  }
  buehne.addEventListener('pointermove',bewegen,{passive:false});
  buehne.addEventListener('pointerup',hoch); buehne.addEventListener('pointercancel',hoch);
  R.ticks=[waageTick];
  waageZeichnen(); tuerMalen();
}
function teil(src,name,p,breite,greifbar){
  var e=bildEl(src,'rz-teil'+(greifbar?' greifbar':''),buehne); e.dataset.n=name;
  WV.pos[name]={x:p.x,y:p.y}; WV.pos[name+'_b']=breite; setze(e,p,breite); return e;
}
function aufPfanne(n){ return n==='schiff'? B.schiffOrt===B.waage : B.schaleOrt===B.waage; }
function brutto(){
  var m=0;
  if(pulver(B.zutat)){ if(aufPfanne('schiff')) m+=META.massen.schiffchen+B.schiff; }
  /* REZ_02: in der Kruke zaehlt nur die Salbe (Brief §4: Anzeige = Salbe seit der ersten Tara) */
  else if(aufPfanne('schale') && ruehr()) m+=kruckeMasse()+B.inSchale.creme;
  else if(aufPfanne('schale')){ var s=B.inSchale; m+=META.massen.schale+s.ery+s.mct+s.cit+s.creme; }
  return m;
}
function ruhig(t){
  var c=cfg(); if(!c) return false;
  if(c.bildZu && !B.tuerZu) return false;
  if(B.fliesst) return false;
  return t>=B.ruhigBis;
}
function ablesung(t){
  var c=cfg(); var roh=brutto()-B.tara[B.waage];
  var st=(!ruhig(t)? (Math.random()-0.5)*c.d*6 : 0) +
         (c.bildZu && !B.tuerZu ? Math.sin(t/180)*c.d*7 + (Math.random()-0.5)*c.d*5 : 0);
  return Math.round((roh+st)/c.d)*c.d;
}
function waageTick(t,dt){
  var c=cfg(); if(!c||B.ansicht!=='waage') return;
  if(brutto()>c.max){ WV.wert.textContent='OL'; }
  else WV.wert.textContent=zahl(ablesung(t),c.nk)+' g';
  var r=ruhig(t); WV.stabil.classList.toggle('an',r); WV.stabilTxt.textContent=r?w('stabil'):w('instabil');
  /* Halten: Dauerfluss am Spatel oder an der Tropfflasche */
  if(zieht && zieht.modus==='dosieren' && !zieht.bewegt && t-zieht.zeit>320){
    if(!B.fliesst){ B.fliesst=true; rauschen(zieht.el===WV.flasche?0:0.14,2600); }
    if(zieht.el===WV.flasche){
      /* Tropfen werden schneller, je laenger man drueckt: 4 bis 30 je Sekunde */
      var rate=Math.min(30, 4+ (t-zieht.zeit-320)/1000*9);
      B.flussRest=(B.flussRest||0)+rate*dt;
      while(B.flussRest>=1){ B.flussRest-=1; tropfen(); }
    } else {
      B.flussRest=(B.flussRest||0)+flussRate(t)*dt;
      if(B.flussRest>=1){ var n=Math.floor(B.flussRest); B.flussRest-=n; dosieren(n); }
    }
  }
  /* + und - halten: Fluss wird schneller, je laenger man drueckt */
  if(zieht && zieht.modus==='knopf' && t-zieht.zeit>300){
    zieht.fluss=true;
    if(!B.fliesst){ B.fliesst=true; rauschen(0.14,2600); }
    B.flussRest=(B.flussRest||0)+flussRate(t)*dt;
    if(B.flussRest>=1){ var m=Math.floor(B.flussRest); B.flussRest-=m;
      if(zieht.richtung>0) dosieren(m); else abnehmen(m); }
  }
  tippSetzen();
}
/* Spuren je Sekunde: 5 am Anfang, nach zwei Sekunden 25 (Soll = 25 Spuren) */
function flussRate(t){ return Math.min(25, 5+Math.max(0,t-zieht.zeit-300)/1000*10); }
function zuviel(){ var soll=B.zutat==='creme'? cremeSoll() : sollVon(B.zutat); var ist=pulver(B.zutat)? B.schiff : B.inSchale.creme;
  return B.zutat==='creme'? ist > soll*1.02 : ist > soll*1.02; }
function tippSetzen(){
  var t;
  if(kaps() && zutatDef(B.zutat).kapseln){
    t = !aufPfanne('schiff')? w('tBehaelter') : k3('tKapsel');
  } else if(pulver(B.zutat)){
    if(!aufPfanne('schiff')) t=w('tBehaelter');
    else if(B.spatel.rest>0 && B.spatel.zustand!=='ueber') t=w('tRest');
    else if(B.spatel.zustand==='ueber' && zuviel()) t=w('tZuviel');
    else if(!B.gefaessOffen && B.spatel.menge<=0) t=w('tGefaess');
    else if(B.spatel.zustand!=='ueber') t=w('tSpatel');
    else if(B.spatel.menge<=0) t=w('tLeer');
    else t=w('tTippen');
  } else if(B.zutat==='creme'){
    if(!aufPfanne('schale')) t=w('tBehaelter');
    else if(B.spatel.rest>0 && B.spatel.zustand!=='ueber') t=w('tRest');
    else if(B.spatel.zustand==='ueber' && zuviel()) t=w('tZuviel');
    else if(B.spatel.zustand!=='ueber') t=w('tSpatel');
    else if(B.spatel.menge<=0) t=w('tLeer');
    else t=w('tTippen');
  } else {
    if(!aufPfanne('schale')) t=w('tBehaelter');
    else if(!B.flascheUeber) t=w('tFlasche');
    else t=w('tTropfen');
  }
  if(WV.tipp.textContent!==t) WV.tipp.textContent=t;
}
function waageZeichnen(){
  var c=cfg(), P=WV.pos;
  if(WV.schiff){
    var ps=aufPfanne('schiff')? c.pfanne : P.schiff; if(aufPfanne('schiff')){ P.schiff.x=c.pfanne.x; P.schiff.y=c.pfanne.y; }
    setze(WV.schiff,P.schiff,c.schiffBreite);
    if(B.schiff>0){ var f=Math.cbrt(B.schiff/Math.max(sollVon(B.zutat),1e-6));
      WV.haufen.style.display='block'; setze(WV.haufen,{x:P.schiff.x,y:P.schiff.y+6},Math.max(34,Math.min(150,118*f))); }
    else WV.haufen.style.display='none';
  }
  if(WV.schale){
    if(aufPfanne('schale')){ P.schale.x=c.pfanne.x; P.schale.y=c.pfanne.y; }
    setze(WV.schale,P.schale,ruehr()? kruckeBreite() : c.schaleBreite);
    var cr=B.inSchale.creme;
    if(ruehr()){ WV.blob.style.display='none'; var kb=kruckeAufBild(); if(WV.schale.dataset.src!==kb){ WV.schale.src=kb; WV.schale.dataset.src=kb; } }
    else if(cr>0){ WV.blob.style.display='block'; setze(WV.blob,{x:P.schale.x,y:P.schale.y-c.schaleBreite*0.06},Math.max(30,c.schaleBreite*0.62*Math.cbrt(cr/30))); }
    else WV.blob.style.display='none';
  }
  if(WV.kapsel){
    /* Kapseln statt Pulverhaufen; Gefaess bleibt das Kapselbild */
    WV.haufen.style.display='none';
    setze(WV.gefaess,P.gefaess,120); etikettTeil(WV.gefaessEt,{x:P.gefaess.x,y:P.gefaess.y+95},150,0.05);
    var ps2=WV.pos.schiff; setze(WV.kapsel,{x:ps2.x,y:ps2.y-8});
    WV.kapsel.replaceChildren(); for(var ki=0;ki<(B.kapN||0);ki++) bildEl(LAB+'PCG_LAB_KAPSEL_CLOSED_v001.webp',null,WV.kapsel);
    var py2=c.pfanne.y+(B.waage==='analyse'?300:330);
    WV.kapMinus.style.display=(aufPfanne('schiff') && B.kapN>0)?'flex':'none'; setze(WV.kapMinus,{x:c.pfanne.x-90,y:py2});
  } else if(WV.gefaess){ setze(WV.gefaess,P.gefaess,147); WV.gefaess.src=B.gefaessOffen?META.bilder.gefaessAuf:META.bilder.gefaessZu;
    WV.deckel.style.display=B.gefaessOffen?'block':'none';
    etikettTeil(WV.gefaessEt,P.gefaess,120,0.06); }
  if(WV.topfEt) etikettTeil(WV.topfEt,P.topf,150,0.06);
  if(WV.plus){
    var an=B.spatel.zustand==='ueber', py=c.pfanne.y+(B.waage==='analyse'?300:330);
    WV.plus.style.display=WV.minus.style.display=an?'flex':'none';
    setze(WV.minus,{x:c.pfanne.x-90,y:py}); setze(WV.plus,{x:c.pfanne.x+90,y:py});
  }
  if(WV.spatel){ setze(WV.spatel,P.spatel,216);
    WV.spatel.src = B.spatel.menge>0 ? (B.spatel.art==='creme'?META.bilder.spatelCreme:META.bilder.spatelVoll) : META.bilder.spatel; }
  if(WV.flasche){
    if(B.flascheUeber){ var pf=WV.pos.schale; P.flasche.x=pf.x; P.flasche.y=pf.y-210; WV.flasche.classList.add('kopf'); }
    else WV.flasche.classList.remove('kopf');
    setze(WV.flasche,P.flasche,92);
    etikettTeil(WV.flascheEt,{x:P.flasche.x,y:P.flasche.y+(B.flascheUeber?-40:40)},70,0.05);
    WV.flascheEt.classList.toggle('kopf',B.flascheUeber);
  }
}
function etikettTeil(e,p,breite,h){
  e.style.left=((p.x-breite/2)/META.W*100)+'%'; e.style.top=((p.y)/META.H*100-h*50)+'%';
  e.style.width=(breite/META.W*100)+'%'; e.style.height=(h*100)+'%';
}
function tuer(){
  tonAn(); B.tuerZu=!B.tuerZu; tuerMalen();
  rauschen(0.12,2600); setTimeout(function(){ rauschen(0); },170); vib(10);
  if(B.tuerZu) B.ruhigBis=performance.now()+700;
}
function tuerMalen(){
  var c=cfg(); if(!c||!WV.szene) return;
  WV.szene.src=c.bildZu && B.tuerZu? c.bildZu : c.bild;
  if(WV.tuer) WV.tuer.querySelector('span').textContent=B.tuerZu? w('tuerAuf') : w('tuerZu');
}
function tara(){
  B.tara[B.waage]=brutto(); B.ruhigBis=performance.now()+400; klack(700,0.08); vib(8);
}
function uebernehmen(){
  var c=cfg(), t=performance.now(), z=B.zutat;
  if(brutto()>c.max) return;
  var v=ablesung(t), r=ruhig(t);
  /* Ohne Behaelter auf der Schale gibt es nichts zu uebernehmen. */
  var behaelter = pulver(z)? aufPfanne('schiff') : aufPfanne('schale');
  if(!behaelter) { klack(300,0.06); return; }
  if(!r) fehler('instabil',z);
  /* Tara: was ausser der Zutat selbst auf der Schale liegt, muss weg sein */
  var eigen = pulver(z)? B.schiff : (z==='creme'? B.inSchale.creme : B.inSchale[z]);
  var basis = brutto()-eigen;
  if(B.tara[B.waage] < basis - 3*c.d) fehler('tara',z);
  var vorher=B.ist[z]||{};
  B.ist[z]={ masse:eigen, abgelesen:v, waage:B.waage, sitzungen:(vorher.sitzungen||0)+1 };
  B.erledigt[z]= (!pulver(z) || ruehr() || kaps()) ? true : B.erledigt[z];
  if(z==='ery') B.eryAngenommen=true;
  klack(900,0.1); vib(12);
  WV.ueber.classList.add('ok'); setTimeout(function(){ if(WV.ueber) WV.ueber.classList.remove('ok'); },600);
  sollStatus();
}
/* R2-04: Zustand der Soll-Karte nach "Uebernehmen" */
function sollStatus(){
  if(!WV.soll||!WV.sollStatus) return;
  var z=B.zutat, ist=B.ist[z]; WV.soll.classList.remove('ok','abw','teil');
  if(!ist){ WV.sollStatus.textContent=''; return; }
  var soll=sollVon(z), tol=F.wiegen.toleranz*soll, m=ist.masse;
  if(Math.abs(m-soll)<=tol){ WV.soll.classList.add('ok'); WV.sollStatus.textContent=w('sollErreicht'); }
  else if(z==='creme' && m<soll){ WV.soll.classList.add('teil'); WV.sollStatus.textContent=w('sollRest').replace('{rest}',zahl(soll-m,2)); }
  else { WV.soll.classList.add('abw'); WV.sollStatus.textContent=w('sollAbw'); }
}
function sitzungEnde(zurSchale){
  if(ruehr()) return sitzungEndeR();
  if(kaps()) return sitzungEndeK();
  var z=B.zutat;
  if(z==='ery' && B.gefaessOffen){ fehler('offen','ery'); B.gefaessOffen=false; }
  if(z==='creme'){
    var portion=B.inSchale.creme-B.sitzungStart;
    if(portion>0){
      var mitCreme=F.herstellen && F.herstellen.anreibenMitCreme;
      if(B.portionen.length===(mitCreme?1:0) && B.anreib < META.schale.umdrehungen*2*Math.PI - 1e-6) fehler('anreiben');
      B.portionen.push(portion);
      if(B.portionen.length===1 && portion >= F.herstellen.einmal*cremeSoll()) fehler('einmal');
      B.wandSauber=0; B.rot=0; B.misch=0;
    }
  }
  if((z==='mct'||z==='cit') && B.ist[z]){
    if(z==='cit'){
      if(B.inSchale.creme < 0.95*cremeSoll()) fehler('saeure');
      if(B.inSchale.creme<=0 && B.anreib < META.schale.umdrehungen*2*Math.PI - 1e-6) fehler('anreiben');
      B.end=0; B.rot=0;
    }
  }
  if(z==='creme' && B.ist.creme){ B.erledigt.creme = B.inSchale.creme >= 0.95*cremeSoll(); }
  B.schaleOrt='bank'; B.schiffOrt= z==='ery'? (B.schiff>0?'bank':'weg') : B.schiffOrt;
  B.zutat=null; B.waage=null; B.flascheUeber=false; B.fliesst=false; rauschen(0);
  if(zurSchale===true) schaleAnsicht(); else blatt();
}

/* ---------- Ziehen am Waagenplatz (nach waage.html) ---------- */
var zieht=null, FANG=230, FINGER=null;
function runter(ev){
  tonAn();
  var p=inBild(ev), e=ev.currentTarget, n=e.dataset.n;
  if(n==='gefaess' && WV.kapsel){ kapselLegen(); ev.preventDefault(); return; }
  if(n==='gefaess'){ B.gefaessOffen=!B.gefaessOffen; klack(B.gefaessOffen?320:260,0.1); vib(10); waageZeichnen(); ev.preventDefault(); return; }
  if((n==='spatel' && B.spatel.zustand==='ueber') || (n==='flasche' && B.flascheUeber)){
    zieht={el:e,n:n,modus:'dosieren',start:p,zeit:performance.now(),bewegt:false,id:ev.pointerId};
    try{ buehne.setPointerCapture(ev.pointerId); }catch(x){} ev.preventDefault(); return;
  }
  var pos=WV.pos[n]; if(!pos) return;
  zieht={el:e,n:n,modus:'ziehen',id:ev.pointerId,dx:pos.x-p.x,dy:pos.y-p.y,start:p,zeit:performance.now(),bewegt:false};
  try{ buehne.setPointerCapture(ev.pointerId); }catch(x){} ev.preventDefault();
}
function bewegen(ev){
  if(!zieht||ev.pointerId!==zieht.id) return;
  if(zieht.modus==='knopf'){ ev.preventDefault(); return; }
  var p=inBild(ev);
  if(zieht.modus==='ziehen'){
    var pos=WV.pos[zieht.n]; pos.x=p.x+zieht.dx; pos.y=p.y+zieht.dy; FINGER=p;
    if(Math.abs(p.x-zieht.start.x)+Math.abs(p.y-zieht.start.y)>18) zieht.bewegt=true;
    if(zieht.n==='schiff') B.schiffOrt='bank';
    if(zieht.n==='schale') B.schaleOrt='bank';
    waageZeichnen();
  } else if(Math.abs(p.x-zieht.start.x)+Math.abs(p.y-zieht.start.y)>26){
    zieht.bewegt=true; B.fliesst=false; rauschen(0); B.ruhigBis=performance.now()+600;
    if(zieht.n==='spatel') B.spatel.zustand = B.spatel.menge>0?'voll':'leer';
    if(zieht.n==='flasche') B.flascheUeber=false;
    zieht.modus='ziehen'; var ps=WV.pos[zieht.n]; zieht.dx=ps.x-p.x; zieht.dy=ps.y-p.y;
  }
  ev.preventDefault();
}
function hoch(ev){
  if(!zieht||ev.pointerId!==zieht.id) return;
  var z=zieht; zieht=null; B.fliesst=false; B.flussRest=0; rauschen(0);
  if(z.modus==='knopf'){
    if(!z.fluss){ if(z.richtung>0) dosieren(1); else abnehmen(1); }
    B.ruhigBis=performance.now()+600; waageZeichnen(); return;
  }
  if(z.modus==='dosieren'){
    if(!z.bewegt && performance.now()-z.zeit<320){
      if(z.n==='flasche') tropfen();
      else if(B.spatel.menge>0) dosieren(1); else abnehmen();
    }
    B.ruhigBis=performance.now()+600; return;
  }
  ablegen(z.n);
}
function ablegen(n){
  var c=cfg(), p=WV.pos[n], bank=META.bank, f=FINGER; FINGER=null;
  /* Treffer, wenn Bildmitte ODER Finger am Ziel ist: der Spieler haelt
     das Teil selten genau in der Mitte. */
  function treffer(q,r){ return nah(p,q,r) || (f? nah(f,q,r) : false); }
  if(n==='schiff' && WV.abfall && B.schiff>0 && treffer({x:WV.pos.abfall.x,y:WV.pos.abfall.y-40},FANG)){
    /* Fehlwaegung verwerfen: Pulver in den Abfall, Schiffchen zurueck */
    if(ruehr()||kaps()){ B.schiff=0; B.kapN=0; delete B.ist[B.zutat]; B.erledigt[B.zutat]=false; if(B.boot) B.boot[B.zutat]=0; }
    else { B.schiff=0; B.eryAngenommen=false; delete B.ist.ery; }
    B.schiffOrt='bank';
    WV.pos.schiff.x=bank.schiff.x; WV.pos.schiff.y=bank.schiff.y;
    klack(200,0.14); rauschen(0.12,2600); setTimeout(function(){ rauschen(0); },200); waageZeichnen(); return;
  }
  if(n==='schiff' || n==='schale'){
    if(treffer(c.pfanne,FANG)){
      if(n==='schiff') B.schiffOrt=B.waage; else B.schaleOrt=B.waage;
      B.ruhigBis=performance.now()+600; klack(520,0.08);
    }
    waageZeichnen(); return;
  }
  if(n==='flasche'){
    if(aufPfanne('schale') && treffer({x:WV.pos.schale.x,y:WV.pos.schale.y-120},FANG)){ B.flascheUeber=true; klack(420,0.08); }
    else { WV.pos.flasche.x=bank.flasche.x; WV.pos.flasche.y=bank.flasche.y; }
    waageZeichnen(); return;
  }
  if(n==='spatel'){
    var s=B.spatel, creme=B.zutat==='creme';
    var vorrat = creme? {x:WV.pos.topf.x,y:WV.pos.topf.y-40} : {x:WV.pos.gefaess.x,y:WV.pos.gefaess.y-90};
    var vorratOffen = creme || B.gefaessOffen;
    var behaelter = creme? (aufPfanne('schale')? {x:WV.pos.schale.x,y:WV.pos.schale.y} : null)
                         : (aufPfanne('schiff')? {x:WV.pos.schiff.x,y:WV.pos.schiff.y} : null);
    if(s.rest>0 && vorratOffen && treffer(vorrat,FANG)){
      fehler('rueckgabe',B.zutat); s.menge=0; s.rest=0; s.zustand='leer'; klack(300,0.1);
      waageZeichnen(); return;
    }
    if(vorratOffen && treffer(vorrat,FANG)){
      /* Ladung: Pulver reicht fuer das ganze Soll (ein Gang), Creme fuer
         eine Portion. Vorher acht Spuren: zu viele Wege. */
      s.menge=raster(creme? cremeSoll()*0.4 : sollVon(B.zutat)*1.3); s.rest=0; s.zustand='voll'; s.art=creme?'creme':'pulver';
      klack(380,0.1); if(!creme){ rauschen(0.1,2600); setTimeout(function(){ rauschen(0); },160); }
      waageZeichnen(); return;
    }
    if(treffer({x:WV.pos.abfall.x,y:WV.pos.abfall.y-40},FANG)){
      s.menge=0; s.rest=0; s.zustand='leer'; klack(200,0.14); waageZeichnen(); return;
    }
    if(behaelter && treffer(behaelter,FANG)){
      p.x=behaelter.x+150; p.y=behaelter.y-(creme?(ruehr()?290:230):190); s.zustand='ueber'; waageZeichnen(); return;
    }
    if(s.zustand==='ueber') s.zustand='voll';
    waageZeichnen();
  }
}
function spur(){
  var c=cfg(), soll=sollVon(B.zutat); var roh=soll/25;
  return Math.max(c.d, Math.round(roh/c.d)*c.d);
}
function raster(v){ var c=cfg(); return Math.max(0, Math.round(v/c.d)*c.d); }
function dosieren(n){
  var s=B.spatel; if(s.zustand!=='ueber') return;
  if(s.menge<=0){ klack(300,0.06); return; }
  var e=spur(), ab=0;
  for(var i=0;i<(n||1);i++){
    if(s.menge<=1e-9) break;
    var fehlt;
    if(pulver(B.zutat)) fehlt=sollVon(B.zutat)-B.schiff;
    else fehlt=cremeSoll()-B.inSchale.creme;
    /* Der letzte Tipp vor dem Soll gibt genau den Rest: so ist das Soll
       erreichbar, ohne dass Tempo bestraft wird. Halten schiesst ueber. */
    var gabe = (n===1 && fehlt>0 && fehlt<e) ? raster(fehlt) : e;
    gabe=Math.min(gabe,s.menge); ab+=gabe; s.menge=raster(s.menge-gabe);
  }
  if(pulver(B.zutat)) B.schiff=raster(B.schiff+ab); else B.inSchale.creme=raster(B.inSchale.creme+ab);
  if(s.menge<=1e-9){ s.menge=0; s.rest=0; B.fliesst=false; rauschen(0); }
  B.ruhigBis=performance.now()+600; klack(1500,0.05); vib(6); waageZeichnen();
}
function abnehmen(n){
  var e=spur()*(n||1), s=B.spatel;
  var vorhanden = pulver(B.zutat)? B.schiff : (B.inSchale.creme-B.sitzungStart);
  if(vorhanden<=0) return;
  var ab=Math.min(vorhanden,e);
  if(pulver(B.zutat)) B.schiff=raster(B.schiff-ab); else B.inSchale.creme=raster(B.inSchale.creme-ab);
  s.menge=raster(s.menge+ab); s.rest+=ab; s.art=B.zutat==='creme'?'creme':'pulver';
  B.ruhigBis=performance.now()+600; klack(1100,0.06); vib(6); waageZeichnen();
}
function tropfen(){
  if(!B.flascheUeber) return;
  var tf=F.wiegen, m=tf.tropfen+(Math.random()*2-1)*tf.tropfenStreu;
  m=Math.round(m*1e4)/1e4;
  B.inSchale[B.zutat]=Math.round((B.inSchale[B.zutat]+m)*1e4)/1e4;
  B.ruhigBis=performance.now()+500; tropfTon(); vib(4);
  /* Tropfen faellt sichtbar von der Spitze in die Schale */
  var t=el('div','rz-tropfen',buehne); var s=WV.pos.schale;
  setze(t,{x:s.x,y:s.y-150}); setTimeout(function(){ t.remove(); },360);
}

/* ---------- Fantaschale ---------- */
var SV={};
function inhaltZustand(){
  var s=B.inSchale;
  if(s.ery<=0) return 'EMPTY';
  if(s.mct<=0 && s.creme<=0) return 'POWDER';
  if(s.creme<=0) return 'PASTE';
  /* REZ_04: angerieben wird mit der ersten Cremeportion */
  if(F.herstellen && F.herstellen.anreibenMitCreme && B.portionen.length<=1 && (B.portionen.length===1 || B.zutat!=='creme')) return 'PASTE';
  if(s.cit>0 && B.erledigt.creme) return 'ACID';
  if(R.falsch && B.erledigt.creme) return 'ENDE';
  return 'CREAM';
}
function schaleAnsicht(){
  B.ansicht='schale'; kopfZeichnen(5); leeren();
  var BS=META.bilder.schale; SV={};
  SV.leer=bildEl(BS.EMPTY,'rz-szene',buehne);
  SV.a=bildEl(BS.EMPTY,'rz-szene rz-blende',buehne);
  SV.b=bildEl(BS.EMPTY,'rz-szene rz-blende',buehne);
  SV.wand=el('canvas','rz-szene rz-wand',buehne); SV.wand.width=META.W; SV.wand.height=META.H;
  wandBauen();
  SV.schatten=el('div','rz-pschatten',buehne);
  SV.pistill=bildEl(META.bilder.pistill,'rz-pistill',buehne);
  SV.pistill.style.width=(META.schale.pistill.w*META.schale.pistill.scale/META.W*100)+'%';
  SV.griff=el('div','rz-griff',buehne);
  SV.griff.style.width=(340/META.W*100)+'%'; SV.griff.style.height=(320/META.H*100)+'%';
  SV.rand=bildEl(META.bilder.rand,'rz-szene rz-rand',buehne);
  if(B.erledigt.ery===undefined && B.eryAngenommen && B.schiff>0){
    SV.schiff=bildEl(META.bilder.schiff,'rz-teil greifbar',buehne); SV.spos={x:200,y:1250}; setze(SV.schiff,SV.spos,190);
    SV.haufen=bildEl(META.bilder.haufen,'rz-teil rz-haufen',buehne); setze(SV.haufen,{x:200,y:1256},90);
  }
  SV.ring=el('div','rz-ring',buehne); SV.ring.innerHTML='<svg viewBox="0 0 40 40"><circle class="bg" cx="20" cy="20" r="16"/><circle class="fg" cx="20" cy="20" r="16" stroke-dasharray="100.53" stroke-dashoffset="100.53" transform="rotate(-90 20 20)"/></svg>';
  SV.tipp=tippEl('');
  var leiste=el('div','rz-leiste',buehne);
  knopf(w('zumBlatt'),blatt,leiste,'rz-btn');
  SV.fertig=knopf(w('fertig'),bankFertig,leiste,'rz-btn rz-haupt'); SV.fertig.style.display='none';
  buehne.addEventListener('pointerdown',schaleRunter,{passive:false});
  buehne.addEventListener('pointermove',schaleBewegen,{passive:false});
  buehne.addEventListener('pointerup',schaleHoch); buehne.addEventListener('pointercancel',schaleHoch);
  R.ticks=[schaleTick];
  schaleMalen();
}
/* Wandbelag: CREAM_PARTIAL zeigt Creme an der Innenwand. Mischen
   legt die saubere Wand aus EMPTY darueber, nur ausserhalb des Sees. */
function wandBauen(){
  var cv=SV.wand, ctx=null; try{ ctx=cv.getContext('2d'); }catch(e){}
  if(!ctx) return;
  var leer=new Image(); leer.onload=function(){
    try{
      var o=META.schale.oeffnung, s=META.schale.see;
      var m=document.createElement('canvas'); m.width=META.W; m.height=META.H; var mc=m.getContext('2d');
      mc.drawImage(leer,0,0,META.W,META.H);
      mc.globalCompositeOperation='destination-in';
      mc.beginPath(); mc.ellipse(o.x,o.y,o.rx-4,o.ry-4,0,0,Math.PI*2); mc.fill();
      mc.globalCompositeOperation='destination-out';
      mc.save(); mc.translate(s.x,s.y); mc.scale(1,s.ry/s.rx);
      var g=mc.createRadialGradient(0,0,s.rx*0.85,0,0,s.rx*1.12);
      g.addColorStop(0,'rgba(0,0,0,1)'); g.addColorStop(1,'rgba(0,0,0,0)');
      mc.fillStyle=g; mc.beginPath(); mc.arc(0,0,s.rx*1.12,0,Math.PI*2); mc.fill(); mc.restore();
      ctx.clearRect(0,0,META.W,META.H); ctx.drawImage(m,0,0);
    }catch(e){}
  };
  leer.src=META.bilder.schale.EMPTY;
}
function schaleMalen(){
  var BS=META.bilder.schale, z=inhaltZustand(), U=META.schale.umdrehungen*2*Math.PI;
  var a='EMPTY', b=null, f=0, wand=0;
  if(z==='POWDER') a='POWDER';
  else if(z==='PASTE'){ a='PASTE_LUMPY'; b='PASTE_SMOOTH'; f=Math.min(1,B.anreib/U); }
  else if(z==='CREAM'){ a='CREAM_PARTIAL'; wand=Math.min(1,B.misch/(U/2)); }   /* 04.12.2026: kein Kartenblatt mehr, Mischen reinigt die Wand */
  else if(z==='ACID'){ a='CREAM_ACID'; b='CREAM_SMOOTH'; f=Math.min(1,B.end/U); }
  else if(z==='ENDE'){ a='CREAM_PARTIAL'; b='CREAM_SMOOTH'; f=Math.min(1,B.end/U); wand=1; }
  if(SV.a.dataset.k!==a){ SV.a.src=BS[a]; SV.a.dataset.k=a; }
  SV.a.style.opacity='1';
  if(b){ if(SV.b.dataset.k!==b){ SV.b.src=BS[b]; SV.b.dataset.k=b; } SV.b.style.opacity=f.toFixed(3); } else SV.b.style.opacity='0';
  SV.wand.style.opacity = (a==='CREAM_PARTIAL'? wand*(1-f) : 0).toFixed(3);
  var aktiv=z!=='EMPTY' && z!=='POWDER';
  SV.pistill.style.display=aktiv?'block':'none'; SV.schatten.style.display=aktiv?'block':'none';
  SV.griff.style.display=aktiv && !B.greift?'block':'none';
  pistillMalen();
  /* Ring: Anreiben oder Endmischen */
  var rf=0; if(z==='PASTE') rf=Math.min(1,B.anreib/U); else if(z==='ACID'||z==='ENDE') rf=Math.min(1,B.end/U); else if(z==='CREAM') rf=Math.min(1,B.misch/(U/2));
  SV.ring.querySelector('.fg').setAttribute('stroke-dashoffset',(100.53*(1-rf)).toFixed(2));
  SV.ring.style.display=aktiv?'block':'none';
  var fertig = alleDrin() && (z==='ACID'||z==='ENDE') && f>=0.999;
  SV.fertig.style.display=fertig?'inline-block':'none';
  var t = SV.schiff? w('tSchiff') : (fertig? w('tFertig') : (aktiv? w('tPistill') : (B.eryAngenommen && B.schiff>0? w('tSchiff') : w('tWeiter'))));
  if(SV.tipp.textContent!==t) SV.tipp.textContent=t;
}
function spitze(phi){ var b=META.schale.bahn; return {x:b.x+b.rx*Math.cos(phi), y:b.y+b.ry*Math.sin(phi)}; }
function pistH(){ var P=META.schale.pistill; return P.h*P.scale; }
function griffPunkt(phi){ var s=spitze(phi); return {x:s.x, y:s.y-pistH()*META.schale.pistill.griff}; }
function pistillMalen(){
  var p=spitze(B.phi), tiefe=0.965+0.035*Math.sin(B.phi), grad=META.schale.pistill.neigung*Math.cos(B.phi);
  SV.pistill.style.left=(p.x/META.W*100)+'%'; SV.pistill.style.top=(p.y/META.H*100)+'%';
  SV.pistill.style.transform='translate(-50%,-100%) rotate('+grad.toFixed(2)+'deg) scale('+tiefe.toFixed(3)+')';
  var g=griffPunkt(B.phi); SV.griff.style.left=(g.x/META.W*100)+'%'; SV.griff.style.top=((g.y+40)/META.H*100)+'%';
  SV.schatten.style.left=(p.x/META.W*100)+'%'; SV.schatten.style.top=((p.y+10)/META.H*100)+'%';
  SV.schatten.style.opacity=(0.55+0.25*Math.sin(B.phi)).toFixed(2);
}
var sZieht=null;
function schaleRunter(ev){
  tonAn();
  var p=inBild(ev), z=inhaltZustand();
  if(SV.schiff && nah(p,SV.spos,140)){ sZieht={n:'schiff',id:ev.pointerId,dx:SV.spos.x-p.x,dy:SV.spos.y-p.y}; fang(ev); return; }
  if(z==='EMPTY'||z==='POWDER') return;
  var g=griffPunkt(B.phi);
  if(Math.abs(p.x-g.x)<=170 && p.y>=g.y-120 && p.y<=g.y+200){
    B.greift=true; B.zeiger=ev.pointerId; B.letztePhi=neuerWinkel(p); sZieht={n:'pistill',id:ev.pointerId}; fang(ev);
  }
}
function fang(ev){ try{ buehne.setPointerCapture(ev.pointerId); }catch(e){} ev.preventDefault(); }
function neuerWinkel(p){ var b=META.schale.bahn; var dy=pistH()*META.schale.pistill.griff;
  return Math.atan2((p.y+dy-b.y)/b.ry,(p.x-b.x)/b.rx); }
function schaleBewegen(ev){
  if(!sZieht||ev.pointerId!==sZieht.id) return;
  var p=inBild(ev);
  if(sZieht.n==='pistill'){ var neu=neuerWinkel(p), d=neu-B.letztePhi;
    while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI; B.letztePhi=neu; drehen(d); }
  else if(sZieht.n==='schiff'){ SV.spos.x=p.x+sZieht.dx; SV.spos.y=p.y+sZieht.dy; setze(SV.schiff,SV.spos,190); setze(SV.haufen,{x:SV.spos.x,y:SV.spos.y+6},90);
    var o=META.schale.oeffnung; SV.schiff.style.transform='translate(-50%,-50%)'+(nah(SV.spos,{x:o.x,y:o.y-40},200)?' rotate(-28deg)':''); }
  ev.preventDefault();
}
function schaleHoch(ev){
  if(!sZieht||ev.pointerId!==sZieht.id) return;
  var z=sZieht; sZieht=null; B.greift=false; rauschen(0);
  if(z.n==='schiff'){ var o=META.schale.oeffnung;
    if(nah(SV.spos,{x:o.x,y:o.y-40},200)) schiffLeeren();
    else { SV.spos={x:200,y:1250}; setze(SV.schiff,SV.spos,190); setze(SV.haufen,{x:200,y:1256},90); SV.schiff.style.transform=''; } }
  schaleMalen();
}
function schiffLeeren(){
  B.inSchale.ery=B.schiff; B.schiff=0; B.erledigt.ery=true;
  rauschen(0.14,2600); setTimeout(function(){ rauschen(0); },380); vib(15);
  if(SV.schiff){ SV.schiff.remove(); SV.haufen.remove(); SV.schiff=null; }
  schaleMalen();
}
function drehen(d){
  var z=inhaltZustand(); B.phi+=d; var a=Math.abs(d);
  if(z==='PASTE') B.anreib+=a;
  else if(z==='CREAM') B.misch+=a;
  else if(z==='ACID'||z==='ENDE') B.end+=a;
  B.tempoRoh=(B.tempoRoh||0)+a;
  var stufe=Math.floor((B.anreib+B.misch+B.end)/(Math.PI/2)); if(stufe!==B.rastend){ B.rastend=stufe; vib(8); }
}
function schaleTick(t,dt){
  var roh=(B.tempoRoh||0)/dt; B.tempoRoh=0; B.tempo=B.tempo+(roh-B.tempo)*0.25;
  if(B.greift) rauschen(Math.min(0.30,B.tempo*0.045),900+Math.min(900,B.tempo*110));
  if(B.greift||B.tempo>0.01) schaleMalen();
}
function bankFertig(){
  /* Toleranz: Ist gegen das eigene Soll */
  zutaten().forEach(function(b){
    var ist=B.ist[b.id], soll=sollVon(b.id);
    var masse = b.id==='ery'? B.inSchale.ery : B.inSchale[b.id];
    if(!ist || Math.abs(masse-soll) > F.wiegen.toleranz*soll) fehler('toleranz',b.id);
  });
  if(R.uebersprungen[4]) R.fehler=R.fehler.filter(function(f){ return f.st!==4; });
  R.klumpen = hatFehler('anreiben')||hatFehler('einmal');
  R.fertig[4]=R.fertig[5]=true; s6();
}
/* ---------- Nur Wiegen ueberspringen (15.11.2026) ----------
   Station 4 aus, Station 5 bleibt Handarbeit: jede gewaehlte Zutat
   kommt mit dem richtigen Gewicht in die Schale, der Spieler reibt an,
   mischt und schabt selbst. Die Regeln der Station 5 gelten weiter. */
function wiegenUeberspringen(){
  if(B.zutat) sitzungEnde();
  R.uebersprungen[4]=true; R.wiegenAuto=true;
  if(!B.erledigt.ery){ B.schiff=0; B.eryAngenommen=false; delete B.ist.ery; }
  R.fehler=R.fehler.filter(function(f){ return f.st!==4; });
  blatt();
  var k=wrapEl.querySelector('.rz-karte');
  if(k){ var fb=el('div','rz-fbk gut',k); k.insertBefore(fb,k.firstChild); el('h5',null,fb,w('uebersprungen')); el('p',null,fb,w('wiegenAuto')); }
}
function autoWiegen(id){
  var soll=sollVon(id), U=META.schale.umdrehungen*2*Math.PI, r2=function(v){ return Math.round(v*1e4)/1e4; };
  if(id==='ery'){ if(B.erledigt.ery) return; B.inSchale.ery=soll; B.erledigt.ery=true; B.eryAngenommen=true; B.schiff=0; }
  else if(id==='mct'){ if(B.erledigt.mct) return; B.inSchale.mct=soll; B.erledigt.mct=true; }
  else if(id==='creme'){
    if(B.erledigt.creme) return;
    var rest=r2(soll-B.inSchale.creme), portion=Math.min(rest, Math.round(soll/3*100)/100);
    if(rest-portion < 0.05) portion=rest;
    if(B.portionen.length===((F.herstellen&&F.herstellen.anreibenMitCreme)?1:0) && B.anreib < U-1e-6) fehler('anreiben');
    if(F.herstellen&&F.herstellen.anreibenMitCreme && B.portionen.length===0) portion=Math.min(rest, Math.round(soll*0.1*100)/100);
    B.sitzungStart=B.inSchale.creme; B.inSchale.creme=r2(B.inSchale.creme+portion); B.portionen.push(portion);
    B.wandSauber=0; B.rot=0; B.misch=0;
    B.erledigt.creme = B.inSchale.creme >= 0.95*soll;
  }
  else if(id==='cit'){
    if(B.erledigt.cit) return;
    if(B.inSchale.creme < 0.95*cremeSoll()) fehler('saeure');
    if(B.inSchale.creme<=0 && B.anreib < U-1e-6) fehler('anreiben');
    B.inSchale.cit=soll; B.erledigt.cit=true; B.end=0; B.rot=0;
  }
  B.ist[id]={ masse:(id==='creme'? B.inSchale.creme : soll), abgelesen:soll, waage:(soll<5?'analyse':'praezision'), sitzungen:1 };
  klack(520,0.08); vib(8);
  schaleAnsicht();
}
function bankUeberspringen(){
  zutaten().forEach(function(b){ var v=richtigerWert(b);
    B.ist[b.id]={masse:v,abgelesen:v,waage:(v<5?'analyse':'praezision'),sitzungen:1}; B.inSchale[b.id]=v; B.erledigt[b.id]=true; });
  R.werte=R.werte||{};
  R.uebersprungen[4]=true; R.uebersprungen[5]=true;
  R.fehler=R.fehler.filter(function(f){ return f.st!==4 && f.st!==5; });
  R.klumpen=false;
  stopSchleifeTicks();
  leeren(); hintergrund(META.bilder.bank); kopfZeichnen(5);
  var k=karte('rz-voll'); var fb=el('div','rz-fb',k);
  rueckmeldung(fb,true,w('uebersprungen'),tr(F.wiegen.erkl)+'\n\n'+tr(F.herstellen.anleitung),s6);
}
function stopSchleifeTicks(){ R.ticks=[]; rauschen(0); }

/* =====================================================================
   6 · PRUEFEN UND ABFUELLEN
===================================================================== */
function s6(){
  stopSchleifeTicks(); kopfZeichnen(6); leeren();
  var BS=META.bilder.schale;
  var bild=bildEl(R.klumpen? BS.CREAM_LUMPS : BS.CREAM_SMOOTH,'rz-szene',buehne);
  var k=karte('rz-unten');
  el('p','rz-frage',k,tr(F.pruefen.frage));
  var liste=el('div','rz-optionen',k), fertig=false;
  [['homogen',F.pruefen.homogen],['nach',F.pruefen.nach]].forEach(function(o){
    knopf(typeof o[1]==='string'? o[1] : tr(o[1]),function(){
      if(fertig) return; fertig=true;
      R.pruefung=o[0];
      if(o[0]==='homogen'){ if(R.klumpen) fehler('homogen'); klack(700,0.1); fuellen(); }
      else { if(!R.klumpen){ fehler('unnoetig'); klack(700,0.1); fuellen(); } else { R.nachbearbeitet=true; nacharbeit(); } }
    },liste,'rz-option');
  });
  R.s6Loesen=function(){ R.uebersprungen[6]=true; R.klumpen=false; R.pruefung='homogen'; R.gefaess='dose'; R.fehler=R.fehler.filter(function(f){ return f.st!==6; });
    leeren(); kopfZeichnen(6); bildEl(META.bilder.dose.CLOSED,'rz-teil rz-mitte',buehne);
    var kk=karte('rz-unten'); var fb=el('div','rz-fb',kk); rueckmeldung(fb,true,w('uebersprungen'),tr(F.pruefen.fuellen)+'\n\n'+tr(F.pruefen.kruke),s7Protokoll); };
}
function nacharbeit(){
  /* Weiter anreiben: LUMPS blendet nach 16 Umdrehungen in SMOOTH */
  bankFortsetzen();
  leeren(); kopfZeichnen(6);
  var BS=META.bilder.schale; SV={};
  SV.a=bildEl(BS.CREAM_LUMPS,'rz-szene',buehne); SV.b=bildEl(BS.CREAM_SMOOTH,'rz-szene rz-blende',buehne); SV.b.style.opacity='0';
  SV.schatten=el('div','rz-pschatten',buehne);
  SV.pistill=bildEl(META.bilder.pistill,'rz-pistill',buehne);
  SV.pistill.style.width=(META.schale.pistill.w*META.schale.pistill.scale/META.W*100)+'%';
  SV.griff=el('div','rz-griff',buehne); SV.griff.style.width=(340/META.W*100)+'%'; SV.griff.style.height=(320/META.H*100)+'%';
  bildEl(META.bilder.rand,'rz-szene rz-rand',buehne);
  SV.tipp=tippEl(w('nachbearbeiten'));
  var leiste=el('div','rz-leiste',buehne);
  var weiter=knopf(w('weiter'),function(){ R.klumpen=false; fuellen(); },leiste,'rz-btn rz-haupt'); weiter.style.display='none';
  B.nach=0; B.phi=-Math.PI/2; pistillMalen();
  var U=META.schale.umdrehungen*2*Math.PI;
  function malen(){ var f=Math.min(1,B.nach/U); SV.b.style.opacity=f.toFixed(3); pistillMalen();
    SV.griff.style.display=B.greift?'none':'block'; if(f>=0.999) weiter.style.display='inline-block'; }
  R.nachDreh=function(d){ B.phi+=d; B.nach+=Math.abs(d); B.tempoRoh=(B.tempoRoh||0)+Math.abs(d); malen(); };
  buehne.addEventListener('pointerdown',function(ev){ tonAn(); var p=inBild(ev), g=griffPunkt(B.phi);
    if(Math.abs(p.x-g.x)<=170 && p.y>=g.y-120 && p.y<=g.y+200){ B.greift=true; B.letztePhi=neuerWinkel(p); sZieht={n:'pistill',id:ev.pointerId}; fang(ev); } },{passive:false});
  buehne.addEventListener('pointermove',function(ev){ if(!sZieht||ev.pointerId!==sZieht.id) return; var neu=neuerWinkel(inBild(ev)), d=neu-B.letztePhi;
    while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI; B.letztePhi=neu; R.nachDreh(d); ev.preventDefault(); },{passive:false});
  var los=function(ev){ if(sZieht&&ev.pointerId===sZieht.id){ sZieht=null; B.greift=false; rauschen(0); malen(); } };
  buehne.addEventListener('pointerup',los); buehne.addEventListener('pointercancel',los);
  R.ticks=[function(t,dt){ var roh=(B.tempoRoh||0)/dt; B.tempoRoh=0; B.tempo=B.tempo+(roh-B.tempo)*0.25;
    if(B.greift) rauschen(Math.min(0.30,B.tempo*0.045),900+Math.min(900,B.tempo*110)); }];
  malen();
}
function bankFortsetzen(){ if(!B) bankNeu(); startSchleife(); }

var FV={};
function fuellen(){
  bankFortsetzen(); stopSchleifeTicks(); leeren(); kopfZeichnen(6);
  hintergrund(META.bilder.bank);
  var BS=META.bilder.schale, S=FUELL.schale;
  FV={ ladungen:{dose:0,kruke:0}, zu:{dose:false,kruke:false}, wahl:null, spatelVoll:false };
  FV.pos={ dose:{x:650,y:760}, kruke:{x:650,y:1130}, spatel:{x:470,y:1330} };
  /* Die Schale mit der Creme darin: Ausschnitt aus dem Schalenbild,
     nicht ein Haeufchen darueber. Je Ladung blendet die leere Schale ein. */
  FV.schale=el('div','rz-fschale',buehne);
  FV.schale.style.left=(S.x0/META.W*100)+'%'; FV.schale.style.top=(S.y0/META.H*100)+'%';
  FV.schale.style.width=(S.w/META.W*100)+'%'; FV.schale.style.height=(S.h/META.H*100)+'%';
  [BS[R.klumpen?'CREAM_LUMPS':'CREAM_SMOOTH'], BS.EMPTY].forEach(function(src,i){
    var im=bildEl(src,'rz-fschale-bild',FV.schale);
    im.style.width=(META.W/S.cw*100)+'%'; im.style.left=(-S.cx/S.cw*100)+'%'; im.style.top=(-S.cy/S.ch*100)+'%';
    if(i===1){ im.style.opacity='0'; FV.leer=im; }
  });
  FV.dose=bildEl(META.bilder.dose.EMPTY,'rz-teil',buehne); setze(FV.dose,FV.pos.dose,190);
  FV.kruke=bildEl(META.bilder.kruke.EMPTY,'rz-teil',buehne); setze(FV.kruke,FV.pos.kruke,190);
  el('div','rz-schild',buehne,w('spenderdose')).style.cssText='left:'+(650/8.64)+'%;top:'+(905/15.36)+'%';
  el('div','rz-schild',buehne,w('kruke')).style.cssText='left:'+(650/8.64)+'%;top:'+(1275/15.36)+'%';
  FV.spatel=bildEl(META.bilder.spatel,'rz-teil greifbar',buehne); setze(FV.spatel,FV.pos.spatel,216);
  var k=karte('rz-oben'); el('p','rz-frage',k,tr(F.pruefen.fuellen));
  FV.tipp=el('p','rz-klein',k,w('tFuellen'));
  var leiste=el('div','rz-leiste',buehne);
  FV.weiter=knopf(w('weiter'),fuellenEnde,leiste,'rz-btn rz-haupt'); FV.weiter.style.display='none';
  var zh=null;
  /* Der Spatel ist ueberall greifbar. Massgeblich ist seine Spitze: sie
     nimmt Creme auf, sobald sie in der Schale ist, und gibt sie ab,
     sobald sie ueber einem offenen Gefaess ist. Kein Loslassen noetig. */
  buehne.addEventListener('pointerdown',function(ev){ tonAn(); var p=inBild(ev);
    var sp=FV.pos.spatel;
    if(Math.abs(p.x-sp.x)<150 && Math.abs(p.y-sp.y)<190){ zh={id:ev.pointerId,dx:sp.x-p.x,dy:sp.y-p.y}; fang(ev); return; }
    ['dose','kruke'].forEach(function(g){ if(nah(p,FV.pos[g],130) && FV.ladungen[g]>=F.pruefen.ladungen && !FV.zu[g]) zumachen(g); });
  },{passive:false});
  buehne.addEventListener('pointermove',function(ev){ if(!zh||ev.pointerId!==zh.id) return; var p=inBild(ev);
    FV.pos.spatel={x:p.x+zh.dx,y:p.y+zh.dy}; setze(FV.spatel,FV.pos.spatel,216); spatelSpitze(); ev.preventDefault(); },{passive:false});
  var los=function(ev){ if(!zh||ev.pointerId!==zh.id) return; zh=null; spatelSpitze();
    FV.pos.spatel={x:470,y:1330}; setze(FV.spatel,FV.pos.spatel,216); };
  buehne.addEventListener('pointerup',los); buehne.addEventListener('pointercancel',los);
}
/* Schalenausschnitt (Bildkoordinaten des Schalenbilds) und Lage auf der Bank */
var FUELL={ schale:{ cx:100, cy:470, cw:660, ch:530, x0:30, y0:690, w:440, h:353 },
            spitze:{ dx:-84, dy:126 } };
function spitzePunkt(){ var p=FV.pos.spatel; return {x:p.x+FUELL.spitze.dx, y:p.y+FUELL.spitze.dy}; }
function spatelSpitze(){
  var t=spitzePunkt(), S=FUELL.schale;
  var mitte={x:S.x0+S.w/2, y:S.y0+S.h*0.52};
  var inSchale=Math.abs(t.x-mitte.x)<S.w*0.40 && Math.abs(t.y-mitte.y)<S.h*0.34;
  var rest=F.pruefen.ladungen-Math.max(FV.ladungen.dose,FV.ladungen.kruke);
  if(!FV.spatelVoll && inSchale && rest>0){
    FV.spatelVoll=true; FV.spatel.src=META.bilder.spatelCreme; klack(380,0.08); vib(8);
    rauschen(0.08,1400); setTimeout(function(){ rauschen(0); },140);
    return;
  }
  if(!FV.spatelVoll) return;
  ['dose','kruke'].some(function(g){
    if(FV.zu[g] || (FV.wahl && FV.wahl!==g)) return false;
    var o={x:FV.pos[g].x, y:FV.pos[g].y-60};
    if(!(Math.abs(t.x-o.x)<120 && Math.abs(t.y-o.y)<130)) return false;
    if(!FV.wahl){ FV.wahl=g; R.gefaess=g; if(g==='kruke') fehler('kruke'); }
    FV.ladungen[g]++; FV.spatelVoll=false; FV.spatel.src=META.bilder.spatel;
    klack(520,0.1); vib(12);
    /* Die Ladung faellt sichtbar ins Gefaess */
    var b=bildEl(META.bilder.blob,'rz-teil rz-plopp',buehne); setze(b,{x:o.x,y:o.y-30},70);
    setTimeout(function(){ b.remove(); },420);
    FV.leer.style.opacity=(FV.ladungen[g]/F.pruefen.ladungen).toFixed(2);
    if(FV.ladungen[g]>=F.pruefen.ladungen){ FV[g].src=META.bilder[g==='dose'?'dose':'kruke'].FILLED; FV.tipp.textContent=w('tDeckel'); }
    return true;
  });
}
function spatelAblegen(p){ FV.pos.spatel={x:p.x-FUELL.spitze.dx, y:p.y-FUELL.spitze.dy}; spatelSpitze(); }
function zumachen(g){
  FV.zu[g]=true; FV[g].src=META.bilder[g==='dose'?'dose':'kruke'].CLOSED; klack(300,0.12); vib(15);
  FV.weiter.style.display='inline-block';
}
function fuellenEnde(){ stFertig(6); s7Protokoll(); }

/* =====================================================================
   7 · PROTOKOLL · ETIKETT · FREIGABE
===================================================================== */
function fehlerBei(st,wo){ return R.fehler.some(function(f){ return f.st===st && (!wo || f.wo===wo); }); }
function s7Protokoll(){
  if(ruehr()) return s7ProtokollR();
  if(kaps()) return s7ProtokollK();
  if(steril()) return s7Protokoll5();
  stopSchleifeTicks(); kopfZeichnen(7); leeren(); hintergrund(META.bilder.bank);
  var k=karte('rz-voll rz-papier rz-protokoll'); k.dir='ltr';
  el('h3','rz-doc-titel',k,'Herstellungsprotokoll');
  var kopfZ=el('div','rz-doc-zeile',k);
  var pt=(F.protokoll&&F.protokoll.titel)? (R.variante==='c'&&F.protokoll.titelC? F.protokoll.titelC : F.protokoll.titel) : 'Erythromycin-Creme 1 % · 30 g';
  kopfZ.innerHTML='<span>'+esc(pt)+'</span><span>Charge '+esc(ersetzen(F.protokoll.charge))+'</span>';
  var tab=el('table','rz-tab',k);
  tab.innerHTML='<colgroup><col class="c1"><col class="c2"><col class="c3"><col class="c4"><col class="c5"><col class="c6"></colgroup>'+
    '<thead><tr><th>Bestand\u00adteil</th><th>Soll</th><th>Fak\u00adtor</th><th>Soll korr.</th><th>Ist</th><th>Waage</th></tr></thead>';
  var tb=el('tbody',null,tab);
  zutaten().forEach(function(b){
    var ist=B&&B.ist[b.id], tr_=el('tr',null,tb);
    var rechenF=fehlerBei(3,b.id), wiegeF=fehlerBei(4,b.id)||(b.id==='ery'&&hatFehler('offen'));
    var soll=b.ad? 'ad '+zahl(b.ad,2) : zahl(b.soll,2);
    var masse = ist? (b.id==='ery'? (B.inSchale.ery||ist.masse) : B.inSchale[b.id]) : null;
    var zellen=[b.name, soll, b.faktor? zahl(b.faktor,3).replace(/0+$/,'').replace(/,$/,''):'—',
      zahl(R.werte[b.id],b.nk), masse!=null? zahl(masse,b.id==='ery'?4:2) : '—',
      ist? (ist.waage==='analyse'?'Analysen\u00adwaage':'Präzisions\u00adwaage') : '—'];
    zellen.forEach(function(z,i){ var td=el('td',null,tr_,z);
      if((i===3 && rechenF) || ((i===4||i===5) && wiegeF)) td.className='rz-abw'; });
  });
  var hz=el('div','rz-doc-zeile',k);
  var pr = R.pruefung==='nach'? 'Agglomerate · nachbearbeitet · homogen' : (R.klumpen? 'homogen (Agglomerate sichtbar)' : 'homogen');
  var herst = hatFehler('anreiben')||hatFehler('einmal')||hatFehler('saeure');
  hz.innerHTML='<span class="'+(herst?'rz-abw':'')+'">Herstellung: Fantaschale, Pistill</span>';
  var pz=el('div','rz-doc-zeile',k); pz.innerHTML='<span class="'+(fehlerBei(6,null)&&!hatFehler('kruke')?'rz-abw':'')+'">Inprozesskontrolle: '+esc(pr)+'</span>';
  var gz=el('div','rz-doc-zeile',k); gz.innerHTML='<span class="'+(hatFehler('kruke')?'rz-abw':'')+'">Abgabegefäß: '+(R.gefaess==='kruke'?'Kruke':'Spenderdose')+'</span><span>'+esc(datum(new Date()))+'</span>';
  var leiste=el('div','rz-reihe',k);
  knopf(w('weiter'),s7Etikett,leiste,'rz-btn rz-haupt');
  R.s7Loesen=s7Etikett;
}
function bausteinText(b){ if(R.variante && b['text_'+R.variante]) return ersetzen(b['text_'+R.variante]); return ersetzen(R.falsch && b.textFalsch? b.textFalsch : b.text); }
function s7Etikett(){
  kopfZeichnen(7); leeren(); hintergrund(META.bilder.bank);
  var k=karte('rz-voll');
  el('p','rz-frage',k,w('etikettAuf'));
  var etikett=el('div','rz-etikett-blatt',k); etikett.dir='ltr';
  var pool=el('div','rz-pool',k); pool.dir='ltr';
  var gesetzt=[];
  var bausteine=F.etikett.bausteine.slice(); var reihe=bausteine.slice(); mischen(reihe);
  function malen(){
    etikett.replaceChildren();
    if(!gesetzt.length) el('div','rz-etikett-leer',etikett,'—');
    bausteine.forEach(function(b){ if(gesetzt.indexOf(b.id)<0) return;
      var z=el('button','rz-chip gesetzt'+(b.falle?' falsch':''),etikett,bausteinText(b)); z.type='button';
      z.addEventListener('click',function(){ gesetzt.splice(gesetzt.indexOf(b.id),1); klack(400,0.05); malen(); }); });
    pool.replaceChildren();
    reihe.forEach(function(b){ if(gesetzt.indexOf(b.id)>=0) return;
      var z=el('button','rz-chip',pool); z.type='button'; el('span',null,z,bausteinText(b));
      if(b.auto) el('small',null,z,w('vorschlag'));
      ziehbar(z,etikett,function(){ gesetzt.push(b.id); klack(800,0.05);
        /* R2-09 (01.12.2026): falsche Angabe sofort melden; der Fehler zaehlt ab hier */
        if(b.falle){ R.etGewaehlt[b.id]=true; fehler(b.fehler||'etikettFalle',b.id); vib(20); klack(300,0.06); warnen(b); }
        malen(); }); });
  }
  R.etGewaehlt=R.etGewaehlt||{};
  var warn=el('div','rz-etwarn',null); k.insertBefore(warn,pool);
  function warnen(b){ warn.replaceChildren(); var x=el('div',null,warn);
    var bb=el('b',null,x,'⚠ '+w('etFalsch')+': '); el('bdi',null,bb,bausteinText(b)).dir='ltr'; if(b.warum) el('p',null,x,tr(b.warum)); el('p','rz-klein',x,w('etEntfernen')); }
  malen();
  var fb=el('div','rz-fb',k);
  var fertig=knopf(w('etikettFertig'),function(){
    fertig.disabled=true; fertig.style.display='none'; stFertig(7);
    bausteine.forEach(function(b){
      var drin=gesetzt.indexOf(b.id)>=0;
      if(b.falle && drin) fehler(b.fehler||'etikettFalle',b.id);
      if(!b.falle && !drin) fehler(b.fehlt||'etikettFehlt',b.id);
    });
    R.etikett=bausteine.filter(function(b){ return gesetzt.indexOf(b.id)>=0; }).map(bausteinText);
    var falle=hatFehler('etikettFalle');
    if(falle) schlecht(); else gut();
    warn.replaceChildren(); pool.style.display='none';
    rueckmeldung(fb,!falle,'',tr(F.etikett.erkl),nachEtikett);
    /* R2-09: Liste aller Angaben, richtig, falsch oder fehlend */
    var li=el('div','rz-etliste',null); fb.insertBefore(li,fb.firstChild); el('h5',null,li,w('etListe'));
    bausteine.forEach(function(b){ var drin=gesetzt.indexOf(b.id)>=0, art;
      if(b.falle){ if(!drin && !R.etGewaehlt[b.id]) return; art=drin? 'falsch' : 'weg'; }
      else art=drin? 'ok' : 'fehlt';
      var z=el('div','rz-etz '+art,li); el('span','rz-etz-m',z,art==='ok'?'✓':(art==='weg'?'↺':'✗'));
      var t=el('span',null,z); el('bdi',null,t,bausteinText(b)).dir='ltr';
      el('small',null,t,' · '+w(art==='ok'?'etRichtig':(art==='falsch'?'etFalle':(art==='weg'?'etKurzFalsch':'etFehlt'))));
      if(b.falle && b.warum) el('em',null,t,tr(b.warum)); });
  },k,'rz-btn rz-haupt');
  R.s7Loesen=function(){ R.uebersprungen[7]=true; R.fehler=R.fehler.filter(function(f){ return f.st!==anzNr(7); });
    gesetzt=bausteine.filter(function(b){ return !b.falle; }).map(function(b){ return b.id; }); malen(); fertig.disabled=true; fertig.style.display='none';
    R.etikett=bausteine.filter(function(b){ return !b.falle; }).map(bausteinText);
    rueckmeldung(fb,true,w('uebersprungen'),tr(F.etikett.erkl),nachEtikett); };
}
/* Ziehen auf das Etikett, mit Antippen als Abkuerzung */
function ziehbar(z,ziel,fn){
  var start=null, geist=null;
  z.addEventListener('pointerdown',function(ev){ tonAn(); start={x:ev.clientX,y:ev.clientY,id:ev.pointerId,zieht:false}; try{ z.setPointerCapture(ev.pointerId); }catch(e){} });
  z.addEventListener('pointermove',function(ev){
    if(!start||ev.pointerId!==start.id) return;
    if(!start.zieht && Math.abs(ev.clientX-start.x)+Math.abs(ev.clientY-start.y)>10){
      start.zieht=true; geist=z.cloneNode(true); geist.className='rz-chip rz-geist'; document.body.appendChild(geist); }
    if(geist){ geist.style.left=ev.clientX+'px'; geist.style.top=ev.clientY+'px'; }
    ev.preventDefault();
  });
  function ende(ev){
    if(!start||ev.pointerId!==start.id) return;
    var war=start.zieht; start=null;
    if(geist){ geist.remove(); geist=null; }
    if(!war){ fn(); return; }
    var r=ziel.getBoundingClientRect();
    if(ev.clientX>=r.left-20 && ev.clientX<=r.right+20 && ev.clientY>=r.top-20 && ev.clientY<=r.bottom+20) fn();
  }
  z.addEventListener('pointerup',ende); z.addEventListener('pointercancel',function(){ start=null; if(geist){ geist.remove(); geist=null; } });
}
function etikettHTML(zeilen){ return zeilen.map(function(z){ return '<div>'+esc(z)+'</div>'; }).join(''); }
function s7Freigabe(){
  /* Szene statt leerer Bank: die Dose mit dem Etikett auf dem Tisch,
     die Entscheidung darunter. Die Szene verraet das Ergebnis nicht. */
  kopfZeichnen(8); leeren(); hintergrund(F.szenen.freigabe);
  etikettAuf(buehne,F.etiketten.freigabe,etikettHTML(R.etikett||[]),'rz-etik-mini');
  /* Karte oben: die Dose (57-70 % der Bildhoehe) bleibt sichtbar */
  var k=karte('rz-oben rz-oben-lang');
  el('p','rz-frage',k,w('freigabeFrage'));
  var vorschau=el('div','rz-etikett-blatt klein',k); vorschau.dir='ltr'; vorschau.innerHTML=etikettHTML(R.etikett||[]);
  /* Knoepfe in eigener Karte unten: nie abgeschnitten, auch bei
     langem Etikett oder grosser Systemschrift */
  var unten=karte('rz-unten rz-knopfkarte');
  var reihe=el('div','rz-reihe',unten);
  var de=state.lang==='de';
  knopf('freigeben'+(de?'':' · '+w('freigeben')),function(){ entscheiden(true); },reihe,'rz-btn rz-haupt');
  knopf('nicht freigeben'+(de?'':' · '+w('nichtFreigeben')),function(){ entscheiden(false); },reihe,'rz-btn rz-warn');
  R.s8Loesen=function(){ R.uebersprungen[8]=true; entscheiden(!R.fehler.some(sperrt) && !R.falsch, true); };
}
function entscheiden(frei, skip){
  if(R.fertig[8]) return; R.fertig[8]=true;
  var mitFehler = R.fehler.some(sperrt);
  if(R.falsch){ R.p8=0; return falscherWeg(); }
  var richtig = frei? !mitFehler : mitFehler;
  R.p8 = richtig && !skip ? ((F.punkte&&F.punkte.freigabe)||25) : 0;
  R.freigegeben=frei;
  var zeigen=function(){ if(frei && !mitFehler) return freigabeSzene(); ergebnisListe(richtig, frei); };
  /* REZ_05: Gespräch mit dem Großvater nach der Freigabe (nur Weg a) */
  if(steril() && frei) return sGespraech5(zeigen);
  zeigen();
}
function etikettSzene(szene,pos,mitLupe){
  leeren(); hintergrund(szene);
  var e=etikettAuf(buehne,pos,etikettHTML(R.etikett||[]),'rz-etik-mini');
  if(mitLupe){
    /* R2-01: Etikett-Lupe unter dem Bild statt darueber */
    var lupe=el('div','rz-lupe',untenDock); lupe.dir='ltr';
    lupe.innerHTML='<div class="rz-etikett-blatt">'+etikettHTML(R.etikett||[])+'</div>';
  }
}
function freigabeSzene(){
  gut(); kopfZeichnen(8);
  etikettSzene(F.szenen.freigabe,F.etiketten.freigabe,true);
  var k=karte('rz-oben'); el('h4','rz-h4',k,w('freigegeben')+' · '+w('richtigEntschieden')); el('p','rz-text',k,F.freigabeRichtig? tr(F.freigabeRichtig) : w('keineFehler'));
  knopf(w('auswertung'),auswertung,k,'rz-btn rz-haupt');
}
function falscherWeg(){
  schlecht(); kopfZeichnen(8);
  etikettSzene(F.szenen.kuehl||F.szenen.freigabe,F.etiketten.kuehl||F.etiketten.freigabe,false);
  var k=karte('rz-unten'); el('p','rz-text',k,tr(R.wegText&&F.falscherWeg[R.wegText]? F.falscherWeg[R.wegText] : ((F.falscherWeg&&F.falscherWeg.saeure)||F.falscherWeg)));
  knopf(w('auswertung'),auswertung,k,'rz-btn rz-haupt');
}
function ergebnisListe(richtig,frei){
  if(richtig) gut(); else schlecht();
  kopfZeichnen(8); leeren(); hintergrund(META.bilder.bank);
  var k=karte('rz-voll');
  el('h4','rz-h4',k,(frei?w('freigegeben'):w('gesperrt'))+' · '+(richtig?w('richtigEntschieden'):w('falschEntschieden')));
  /* REZ_03: Folge, die erst bei der Freigabe sichtbar wird (Gehalt) */
  if(frei && F.freigabeFehler) Object.keys(F.freigabeFehler).forEach(function(key){ var ff=F.freigabeFehler[key];
    if((ff.wenn||[]).some(hatFehler) || (ff.flag && R[ff.flag])) el('p','rz-text rz-folge',k,tr(ff)); });
  if(!R.fehler.length) el('p','rz-text',k,w('keineFehler'));
  else { el('p','rz-klein',k,w('fehlerListe')); fehlerAusgeben(k); }
  knopf(w('auswertung'),auswertung,k,'rz-btn rz-haupt');
}
function fehlerAusgeben(k){
  /* Ein Eintrag je Fehlerart: Station, Grund, darunter die betroffenen
     Dinge (Zutat oder Etikett-Baustein). So steht kein Eintrag ohne Text. */
  var ul=el('ul','rz-fehlerliste',k), gruppen=[], nachId={};
  R.fehler.forEach(function(f){
    var g=nachId[f.id]; if(!g){ g=nachId[f.id]={f:f,wo:[]}; gruppen.push(g); }
    var n=woName(f.wo); if(n && g.wo.indexOf(n)<0) g.wo.push(n);
  });
  gruppen.forEach(function(g){
    var li=el('li',null,ul); el('b',null,li,stName(g.f.st)); el('span',null,li,grundText(g.f.id));
    if(g.wo.length){ var d=el('div','rz-fehler-wo',li); d.dir='ltr'; g.wo.forEach(function(n){ el('span',null,d,n); }); }
  });
}
function woName(wo){
  if(!wo) return '';
  var z=zutatDef(wo); if(z) return z.name;
  var dk=((F.doku&&F.doku.karten)||[]).filter(function(x){ return x.id===wo; })[0]; if(dk) return tr(dk.text);
  var b=((F.etikett&&F.etikett.bausteine)||[]).filter(function(x){ return x.id===wo; })[0];
  return b? bausteinText(b) : '';
}

/* ---------- Auswertung und Spielstand ---------- */
function auswertung(){
  stopSchleife(); kopfZeichnen(0); leeren(); hintergrund(META.bilder.bank);
  var p=stationsPunkte(), summe=0, N=ohneH()? 5 : stZahl(), MX=(kaps()||steril())? 20 : (ohneH()? 40 : 25);
  /* REZ_06: Hoechstpunkte je Station verschieden (F.punkte) */
  function mxN(n){ return frei6()? f6Max(n) : MX; } for(var n=1;n<=N;n++) summe+=p[n]||0;
  summe=Math.round(summe);
  var q=summe/200, S=META.sterne, sterne=q>=S[2]?3:q>=S[1]?2:q>=S[0]?1:0;
  var k=karte('rz-voll');
  bildEl(R.fall.karte,'rz-fallkarte',k);
  el('h3','rz-doc-titel',k,w('auswertung')+' · '+summe+' / 200 '+w('punkte'));
  el('div','rz-sterne',k,'★★★'.slice(0,sterne)+'☆☆☆'.slice(0,3-sterne));
  var tab=el('table','rz-tab rz-auswertung',k), tb=el('tbody',null,tab);
  var i4=(state.lang==='en')?1:(state.lang==='ar'?2:0);
  for(n=1;n<=N;n++){ var z=el('tr',null,tb); el('td',null,z,n+' · '+(ohneH()? WT.st4[n-1][i4] : stName(n))); el('td',null,z,(uebersprungenAnz(n)?w('uebersprungen')+' · ':'')+(Math.round((p[n]||0)*2)/2)+' / '+mxN(n)); }
  if(R.fehler.length){ el('p','rz-klein',k,w('fehlerListe')); fehlerAusgeben(k); }
  (frei6()? [F.entscheidung.erkl] : ohneH()? [F.plausi.optionen.filter(function(o){ return o.richtig; })[0].erkl, F.arzt&&F.arzt.erkl] : [F.dichte&&F.dichte.erkl,F.rechnen&&F.rechnen.erkl,F.wiegen.erkl,F.herstellen.anleitung,F.fuellen&&F.fuellen.anleitung]).filter(Boolean).forEach(function(t){ el('p','rz-klein rz-lehre',k,tr(t)); });
  var neu=sichern(summe,sterne);
  el('p','rz-klein',k,w('ersteMal'));
  var reihe=el('div','rz-reihe',k);
  knopf(w('nochmal'),function(){ start(R.fall.id); },reihe,'rz-btn');
  knopf(w('zurueck'),function(){ if(neu.rang) { try{ showRankup(neu.rang,raus); return; }catch(e){} } raus(); },reihe,'rz-btn rz-haupt');
}
function sichern(summe,sterne){
  var id=R.fall.level, best=state.levelBest[id], vorher=state.rankIdx, rang=null;
  if(window.pcTrack && !R.gemessen){ R.gemessen=true; pcTrack('case-done-rez_'+R.fall.id); }
  if(!best){
    state.totalPts=(state.totalPts||0)+summe;
    if(typeof KRAFT_PRO_FALL!=='undefined') state.kraft=Math.max(0,(state.kraft||0)-KRAFT_PRO_FALL);
  }
  var rec=Object.assign({},best||{});
  if(!best || summe>best.score){ rec.score=summe; rec.stars=sterne; }
  rec.firstScore = best && best.firstScore!=null ? best.firstScore : (best?best.score:summe);
  rec.lastScore=summe; rec.lastStars=sterne; rec.lastAt=Date.now(); rec.attempts=(rec.attempts||(best?1:0))+1;
  state.levelBest[id]=rec;
  var neuRang=Math.max(state.rankIdx||0, rankForPts(state.totalPts));
  if(neuRang>vorher) rang=neuRang;
  state.rankIdx=neuRang;
  try{ save(); }catch(e){} try{ pcSync(); }catch(e){}
  return {rang:rang};
}

/* ---------- Ueberspringen (PLAN §24): Station richtig ausgefuehrt, null Punkte ---------- */
function uebersprungenAnz(n){ if(ohneH() && R.falsch) return n===1 && !!R.uebersprungen[1]; /* REZ_04: Werkbank-Sprünge zählen nicht als Station 2-5 */
  if(!kaps() && !steril()) return !!R.uebersprungen[n];
  return Object.keys(R.uebersprungen).some(function(k){ return R.uebersprungen[k] && anzNr(isNaN(k)? k : +k)===n; }); }
function ueberspringen(nr){
  if(R.uebersprungen[nr] || R.fertig[nr]) return;
  /* REZ_06: jede Station hat ihre eigene Sprungfunktion (setzt uebersprungen selbst) */
  if(frei6() && R.skip6 && R.skip6[nr]){ var g6=R.skip6[nr]; g6(); return; }
  if(steril() && R.skip4 && R.skip4[nr]){ var f5=R.skip4[nr]; delete R.skip4[nr]; R.uebersprungen[nr]=true; f5(); return; }
  if(steril() && R.skip5 && R.skip5[nr]){ var g5=R.skip5[nr]; delete R.skip5[nr]; R.uebersprungen[nr]=true; g5(); return; }
  if(ohneH() && R.skip4 && R.skip4[nr]){ var f4=R.skip4[nr]; delete R.skip4[nr]; R.uebersprungen[anzNr(nr)]=true; f4(); return; }
  if(kaps() && R.skip3 && R.skip3[nr]){ R.uebersprungen[nr]=true; var fn=R.skip3[nr]; delete R.skip3[nr]; fn(); return; }
  if(nr===1 && R.s1Loesen){ R.uebersprungen[1]=true; R.p1=0; R.s1Loesen(); }
  else if(nr===2 && R.s2Loesen){ R.uebersprungen[2]=true; R.s2Loesen(); }
  else if(nr===3 && R.s3Loesen){ R.uebersprungen[3]=true; R.fehler=R.fehler.filter(function(f){ return f.st!==anzNr(3); }); R.s3Loesen(); }
  else if(ruehr() && (nr===4 || nr===5)){ ueberspringenR(nr); return; }
  else if(nr===4 && B && !R.fertig[4]){ wiegenUeberspringen(); return; }
  else if(nr===4 || nr===5){ bankUeberspringen(); }
  else if(nr===6 && R.s6Loesen){ R.s6Loesen(); }
  else if(nr===7 && R.s7Loesen){ R.s7Loesen(); }
  else if(nr===8 && R.s8Loesen){ R.s8Loesen(); }
  kopfZeichnen(nr===4?5:nr);
}

/* =====================================================================
   REZ_02 · RUEHRSYSTEM (29.11.2026, Technik)
   Brief REZ_02_TECHNIK_KOMPLETT.md §3-§7. Uebernommen aus dem Prototyp
   game/proto/topitec.html (Gesten, Lagen in Prozent der Bildflaeche,
   Displaykarte, Lauf, Meldungen), ergaenzt um das echte Wiegen der Salbe
   in die Kruke auf der Praezisionswaage. Keine Meldung bei Fehlern:
   alles wird still notiert und zeigt sich im Pruefbild, im Protokoll
   oder bei der Freigabe.
===================================================================== */
var LAB='assets/lab/';
var OEFF={x:49.2, y:35.9, rx:25.2, ry:10.2};
var DECKEL={x:49.0, y:35.2, w:62};                  /* Deckel auf der Kruke (R2-07) */          /* Krukenoeffnung (Prototyp §3) */
var RING={x:50.35, y:78.1, w:15.1};                   /* Kruke im Ring (JAR) */
/* 04.12.2026: offene Kruke auf der Waage, Fuellung je nach Stand */
function kruckeAufBild(){
  var cr=B.inSchale.creme||0, n;
  if(!B.portionen.length) n = cr>0.005? 'BASIS' : 'LEER';
  else n = cr>(B.sitzungStart||0)+0.005? 'VOLL' : 'PULVER';
  return LAB+'PCG_LAB_TKRUKE_AUF_'+n+'_v001.webp';
}
function kruckeBreite(){ return R.kruke===100? 235 : 165; }
function kruckeMasse(){ var b=F.behaelter||{}; return R.kruke===100? (b.masse100||40) : (b.masse50||27); }
function gName(){ return tr(F.geraetName); }

/* ---------- Werkzeuge in Prozent (wie im Prototyp) ---------- */
function pz(ev){ var r=buehne.getBoundingClientRect(); return { x:(ev.clientX-r.left)/r.width*100, y:(ev.clientY-r.top)/r.height*100 }; }
function pSetze(e,x,y,wd){ e.style.left=x+'%'; e.style.top=y+'%'; if(wd!=null) e.style.width=wd+'%'; }
function pBild(src,x,y,wd,cls){ var i=bildEl(LAB+src,'rz-r '+(cls||''),buehne); if(x!=null) pSetze(i,x,y,wd); return i; }
function pZone(x1,x2,y1,y2,eckig){ var z=el('div','rz-zone'+(eckig?' eckig':''),buehne);
  z.style.left=x1+'%'; z.style.top=y1+'%'; z.style.width=(x2-x1)+'%'; z.style.height=(y2-y1)+'%'; return z; }
function pFeld(x1,x2,y1,y2){ var f=el('div','rz-feld',buehne);
  f.style.left=x1+'%'; f.style.top=y1+'%'; f.style.width=(x2-x1)+'%'; f.style.height=(y2-y1)+'%'; return f; }
function pEtikett(txt,x,y){ var e=el('div','rz-rlabel',buehne,txt); pSetze(e,x,y); return e; }
function pTipp(txt){ return tippEl(txt); }
function pWeiter(fn,haupt){ var l=buehne.querySelector('.rz-leiste')||el('div','rz-leiste',buehne); l.replaceChildren();
  el('span',null,l); return knopf(w('weiter'),fn,l,'rz-btn'+(haupt===false?'':' rz-haupt')); }
function pZiehbar(e,opt){
  e.style.pointerEvents='auto'; e.style.touchAction='none'; e.style.cursor='grab';
  var start=null, ab=null;
  e.addEventListener('pointerdown',function(ev){
    if(opt.darf && !opt.darf()) return; tonAn();
    var p=pz(ev); start={x:parseFloat(e.style.left), y:parseFloat(e.style.top), px:p.x, py:p.y};
    ab=ev.pointerId; try{ e.setPointerCapture(ev.pointerId); }catch(x){}
    e.classList.add('zieht'); ev.preventDefault(); ev.stopPropagation();
  });
  e.addEventListener('pointermove',function(ev){
    if(ev.pointerId!==ab||!start) return;
    var p=pz(ev), x=start.x+(p.x-start.px), y=start.y+(p.y-start.py);
    pSetze(e,x,y); if(opt.bewegt) opt.bewegt(x,y); ev.preventDefault();
  });
  function los(ev){
    if(ev.pointerId!==ab||!start) return;
    var x=parseFloat(e.style.left), y=parseFloat(e.style.top), heim=start;
    e.classList.remove('zieht'); ab=null; start=null;
    if(!(opt.abwurf && opt.abwurf(x,y))) pSetze(e,heim.x,heim.y);
  }
  e.addEventListener('pointerup',los); e.addEventListener('pointercancel',los);
}
function pDrehung(feld,mitte,opt){
  feld.style.pointerEvents='auto'; feld.style.touchAction='none';
  var ab=null, letzt=0, summe=0;
  function winkel(p){ var r=buehne.getBoundingClientRect(); return Math.atan2((p.y-mitte.y)*r.height,(p.x-mitte.x)*r.width); }
  feld.addEventListener('pointerdown',function(ev){ tonAn(); ab=ev.pointerId; letzt=winkel(pz(ev)); summe=0;
    try{ feld.setPointerCapture(ev.pointerId); }catch(x){} ev.preventDefault(); });
  feld.addEventListener('pointermove',function(ev){
    if(ev.pointerId!==ab) return;
    var wi=winkel(pz(ev)), d=wi-letzt; while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI;
    letzt=wi; summe+=d; opt.dreh(d,summe); ev.preventDefault(); });
  function los(ev){ if(ev.pointerId!==ab) return; ab=null; if(opt.ende) opt.ende(summe); }
  feld.addEventListener('pointerup',los); feld.addEventListener('pointercancel',los);
}
function inOeffnung(x,y,rand){ var q=rand||1.35, dx=(x-OEFF.x)/(OEFF.rx*q), dy=(y-OEFF.y)/(OEFF.ry*q*1.6); return dx*dx+dy*dy<=1; }
/* Motor und Luft: eigene Klangquellen, gleicher AudioContext wie die Werkbank */
var motor=null, luft=null;
function motorAn(){ if(!AC||motor) return;
  try{ var o=AC.createOscillator(), o2=AC.createOscillator(), f=AC.createBiquadFilter(), g=AC.createGain();
    o.type='sawtooth'; o2.type='square'; f.type='lowpass'; f.frequency.value=900; g.gain.value=0;
    o.connect(f); o2.connect(f); f.connect(g); g.connect(AC.destination); o.start(); o2.start(); motor={o:o,o2:o2,g:g}; }catch(e){ motor=null; } }
function motorDreh(rpm){ if(!motor) return; var hz=60+rpm*0.07;
  try{ motor.o.frequency.setTargetAtTime(hz,AC.currentTime,0.15); motor.o2.frequency.setTargetAtTime(hz*0.5,AC.currentTime,0.15);
       motor.g.gain.setTargetAtTime(rpm?0.05:0,AC.currentTime,0.12); }catch(e){} }
function motorAus(){ if(motor){ try{ motor.o.stop(); motor.o2.stop(); }catch(e){} motor=null; } }
function luftAn(){ if(!AC||luft) return;
  try{ var len=AC.sampleRate*2, buf=AC.createBuffer(1,len,AC.sampleRate), d=buf.getChannelData(0);
    for(var i=0;i<len;i++) d[i]=Math.random()*2-1;
    var q=AC.createBufferSource(); q.buffer=buf; q.loop=true;
    var f=AC.createBiquadFilter(); f.type='bandpass'; f.frequency.value=2400; f.Q.value=0.7;
    var g=AC.createGain(); g.gain.value=0; q.connect(f); f.connect(g); g.connect(AC.destination); q.start(); luft={q:q,g:g}; }catch(e){ luft=null; } }
function luftStaerke(v){ if(luft) try{ luft.g.gain.setTargetAtTime(v,AC.currentTime,0.08); }catch(e){} }
function luftAus(){ if(luft){ try{ luft.q.stop(); }catch(e){} luft=null; } }
function geraetStill(){ motorAus(); luftAus(); if(R) R.lauf=(R.lauf||0)+1; }

/* ---------- Texte der Oberflaeche am Geraet (TECHNIK: Gestenhinweise, Teilenamen) ---------- */
var GT={
  krukeWahl:['Kruke wählen: tippe eine an.','Choose a jar: tap one.','اختر العلبة المناسبة واضغط عليها.'],
  portion1:['Salbe · Portion 1: Kruke auf die Waage, Tara, dann die erste Hälfte der Salbe.','Ointment · portion 1: jar on the balance, tare, then the first half of the ointment.','المرهم · الجزء الأول: ضع العلبة على الميزان، واضغط تصفير (Tara)، ثم زِن النصف الأول من المرهم.'],
  portion2:['Salbe · Portion 2: Kruke zurück auf die Waage, auffüllen bis zur Einwaage.','Ointment · portion 2: jar back on the balance, fill up to the target weight.','المرهم · الجزء الثاني: أعد العلبة إلى الميزان، وأضف المرهم حتى تصل إلى الوزن المطلوب.'],
  sandwich:['Wägeschiffchen in die Kruke leeren.','Empty the weighing boats into the jar.','أفرغ وعاءي الوزن الصغيرين في العلبة.'],
  saeure:['Tropfflasche über die Kruke ziehen.','Drag the dropper bottle over the jar.','اسحب زجاجة التنقيط فوق العلبة.'],
  welle:['Rührwerkzeug in die Mitte der Kruke ziehen.','Drag the mixing tool into the centre of the jar.','اسحب أداة الخلط وضعها في وسط العلبة.'],
  deckel:['Deckel auf die Kruke ziehen.','Drag the lid onto the jar.','اسحب الغطاء وضعه على العلبة.'],
  zudrehen:['Deckel zudrehen: zweimal mit dem Finger drehen.','Screw the lid on: turn it twice with your finger.','أغلق الغطاء: أدِره بإصبعك مرتين.'],
  ring:['Kruke in den Ring ziehen.','Drag the jar into the ring.','اسحب العلبة وضعها في الحلقة.'],
  buegelZu:['Beide Bügel nach innen ziehen.','Pull both clamps inwards.','اسحب المشبكين إلى الداخل.'],
  display:['Display antippen und Programm eingeben.','Tap the display and enter the programme.','اضغط على شاشة الجهاز وأدخل البرنامج.'],
  welleLoesen:['Werkzeugwelle antippen.','Tap the tool shaft.','اضغط على عمود أداة الخلط.'],
  schlitten:['Schlitten nach unten ziehen.','Drag the slide down.','اسحب الحامل إلى الأسفل.'],
  buegelAuf:['Beide Bügel nach außen ziehen.','Pull both clamps outwards.','اسحب المشبكين إلى الخارج.'],
  krukeRaus:['Kruke nach oben herausziehen.','Lift the jar out.','اسحب العلبة إلى الأعلى لتخرجها.'],
  welleRaus:['Rührwerkzeug nach oben herausziehen.','Pull the mixing tool up and out.','اسحب أداة الخلط إلى الأعلى لتخرجها.'],
  entlueften:['Boden drehen, bis die Salbe an der Öffnung steht, dann weiter.','Turn the bottom until the ointment reaches the opening, then continue.','أدِر قاعدة العلبة حتى يصل المرهم إلى الفتحة، ثم تابع.'],
  bodenAuf:['Boden aufdrehen.','Unscrew the bottom.','أدِر قاعدة العلبة لتفكها.'],
  bodenWeg:['Boden abziehen.','Pull the bottom away.','اسحب القاعدة وأبعدها.'],
  zurHerstellung:['Zur Herstellung','To compounding','إلى التحضير'],
  programm:['Programm','Programme','البرنامج'],
  nochmalRuehren:['Erneut rühren: Programm eingeben.','Mix again: enter the programme.','أعد الخلط: أدخل البرنامج مرة أخرى.']
};
function g(k){ var i=(state.lang==='en')?1:(state.lang==='ar'?2:0); return GT[k][i]; }

/* ---------- 4 · Wiegen der Wirkstoffe ---------- */
function s4R(){
  B.boot={}; B.inKruke={}; R.s5=false;
  bilderVorladen(['PCG_LAB_TOPITEC_EMPTY_v001.webp','PCG_LAB_TOPITEC_JAR_v001.webp','PCG_LAB_TOPITEC_RUN_v001.webp',
    'PCG_LAB_TKRUKE_OPEN_EMPTY_v001.webp','PCG_LAB_TKRUKE_LAYER_BASE_v001.webp','PCG_LAB_TKRUKE_LAYER_POWDER_v001.webp',
    'PCG_LAB_TKRUKE_LAYER_FULL_v001.webp','PCG_LAB_TKRUKE_MIXED_v001.webp','PCG_LAB_TKRUKE_CLOSED_v001.webp','PCG_LAB_TKRUKE_GROSS_v001.webp',
    'PCG_LAB_TKRUKE_DECKEL_v001.webp','PCG_LAB_TKRUKE_BODEN_v001.webp','PCG_LAB_TKRUKE_AUF_LEER_v001.webp','PCG_LAB_TKRUKE_AUF_BASIS_v001.webp','PCG_LAB_TKRUKE_AUF_PULVER_v001.webp','PCG_LAB_TKRUKE_AUF_VOLL_v001.webp','PCG_LAB_RUEHRWELLE_CLEAN_v001.webp','PCG_LAB_RUEHRWELLE_CREME_v001.webp']
    .map(function(n){ return LAB+n; }).concat([META.waagen.analyse.bild,META.waagen.analyse.bildZu,META.waagen.praezision.bild]));
  blattR();
}
function blattR(){
  kopfZeichnen(4); B.ansicht='blatt'; leeren(); hintergrund(META.bilder.bank);
  var k=karte('rz-voll');
  el('p','rz-frage',k,tr(F.wiegen.aufgabe));
  el('h4','rz-h4',k,w('welcheZutat'));
  var liste=el('div','rz-optionen',k);
  zutaten().filter(function(b){ return pulver(b.id); }).forEach(function(b){
    var t=b.name+' · '+w('sollIst')+' '+zahl(sollVon(b.id),b.nk)+' g';
    knopf((B.erledigt[b.id]?'✓ ':'')+t,function(){ zutatWaehlen(b.id); },liste,'rz-option'+(B.erledigt[b.id]?' erledigt':''));
  });
  var c=zutatDef('creme');
  el('p','rz-klein',k,c.name+' · '+w('sollIst')+' '+zahl(sollVon('creme'),c.nk)+' g → '+gName());
  var reihe=el('div','rz-reihe',k);
  var ok=knopf(g('zurHerstellung'),s5R,reihe,'rz-btn rz-haupt');
  ok.disabled=!zutaten().filter(function(b){ return pulver(b.id); }).every(function(b){ return B.erledigt[b.id]; });
}
function sitzungEndeR(){
  var z=B.zutat;
  if(pulver(z)){
    if(B.gefaessOffen){ fehler('offen',z); B.gefaessOffen=false; }
    B.boot[z]=B.schiff; B.schiff=0;
  }
  if(z==='creme'){
    var portion=Math.round((B.inSchale.creme-B.sitzungStart)*100)/100;
    B.portionen.push(portion);
  }
  B.schaleOrt='bank'; B.schiffOrt='bank';
  B.zutat=null; B.waage=null; B.flascheUeber=false; B.fliesst=false; rauschen(0);
  if(z==='creme' && R.nachSalbe){ var f=R.nachSalbe; R.nachSalbe=null; return f(); }
  blattR();
}
/* Salbe direkt in die Kruke, auf der Praezisionswaage (Brief §4/5) */
function salbeWiegen(weiter,tipp){
  R.nachSalbe=weiter;
  if(R.wiegenAutoR){
    /* Wiegen uebersprungen: Portion mit richtigem Gewicht */
    var soll=sollVon('creme'), vorher=B.inSchale.creme;
    var portion = B.portionen.length===0 ? Math.round(soll/2*100)/100 : Math.round((soll-vorher)*100)/100;
    B.zutat='creme'; B.sitzungStart=vorher; B.inSchale.creme=Math.round((vorher+portion)*100)/100;
    B.ist.creme={masse:B.inSchale.creme,abgelesen:B.inSchale.creme,waage:'praezision',sitzungen:B.portionen.length+1};
    return sitzungEndeR();
  }
  B.zutat='creme'; B.spatelUeber=false; B.flascheUeber=false;
  B.spatel={zustand:'leer',menge:0,rest:0,art:null};
  B.waage='praezision'; B.ansicht='waage'; B.tuerZu=false; B.schaleOrt='bank';
  B.sitzungStart=B.inSchale.creme;
  waageAnsicht();
  if(WV.tipp){ var h=el('div','rz-rhinweis',untenDock,tipp); }
}

/* ---------- 5 · Herstellung ---------- */
function s5R(){
  R.s5=true; stopSchleifeTicks(); geraetStill();
  kopfZeichnen(5); leeren(); hintergrund(META.bilder.bank);
  pTipp(g('krukeWahl'));
  var K=F.herstellen.kruken;
  [[K[0],'PCG_LAB_TKRUKE_CLOSED_v001.webp',30,50,24,67],[K[1],'PCG_LAB_TKRUKE_GROSS_v001.webp',70,48,34,72]].forEach(function(q){
    var b=pBild(q[1],q[2],q[3],q[4]); b.style.pointerEvents='auto'; b.style.cursor='pointer';
    pEtikett(q[0].g+' g / '+q[0].ml+' mL',q[2],q[5]);
    b.addEventListener('click',function(){
      tonAn(); R.kruke=q[0].g; if(!q[0].richtig) fehler('kruke'); klack(520,0.08); vib(8);
      salbeWiegen(nachPortion1,g('portion1'));
    });
  });
}
function nachPortion1(){
  var p1=B.portionen[0]||0, gr=F.wiegen.portion1;
  if(p1<gr[0] || p1>gr[1]) fehler('sandwich');
  sandwichR();
}
function sandwichR(){
  kopfZeichnen(5); leeren();
  var basis=(B.portionen[0]||0)>0;
  var hg=bildEl(LAB+(basis?'PCG_LAB_TKRUKE_LAYER_BASE_v001.webp':'PCG_LAB_TKRUKE_OPEN_EMPTY_v001.webp'),'rz-szene',buehne);
  var hBoden=pBild('PCG_LAB_PULVER_HEAP_v001.webp',49.2,40.5,13,'weg');
  el('div','rz-tablett',buehne);
  pTipp(g('sandwich'));
  var boote=zutaten().filter(function(b){ return pulver(b.id); }).map(function(b,i){ return {id:b.id,name:b.etikett||b.name,x:[38,62][i]||50,y:86,w:19}; });
  var gelegt=0;
  boote.forEach(function(T){
    T.el=pBild('PCG_LAB_WAEGESCHIFFCHEN_v001.webp',T.x,T.y,T.w); T.el.style.zIndex=25;
    T.h=pBild('PCG_LAB_PULVER_HEAP_v001.webp',T.x,T.y-1.2,T.w*0.55); T.h.style.zIndex=26;
    if(!(B.boot[T.id]>0)) T.h.classList.add('weg');
    T.lbl=pEtikett(T.name,T.x,T.y+5.2);
    pZiehbar(T.el,{
      darf:function(){ return !T.gelegt; },
      bewegt:function(x,y){ pSetze(T.h,x,y-1.2); },
      abwurf:function(x,y){
        if(!inOeffnung(x,y)){ pSetze(T.h,T.x,T.y-1.2); return false; }
        T.gelegt=true; gelegt++; vib(8); klack(420,0.06);
        B.inKruke[T.id]=B.boot[T.id]||0;
        pSetze(T.el,T.x,T.y); T.el.style.cursor='default';
        /* 04.12.2026: kein Kartenblatt mehr, das Pulver geht ganz in die Kruke */
        T.h.classList.add('weg'); T.el.classList.add('weg'); T.lbl.classList.add('weg');
        if(basis) hg.src=LAB+'PCG_LAB_TKRUKE_LAYER_POWDER_v001.webp'; else hBoden.classList.remove('weg');
        if(gelegt===boote.length) setTimeout(function(){ salbeWiegen(nachPortion2,g('portion2')); },600);
        return true;
      }
    });
  });
}
function nachPortion2(){
  if(R.falsch) return saeureR();
  welleR();
}
/* Weg d: Citronensaeure-Loesung mit der Tropfflasche, ohne Hinweis (Brief §3) */
function saeureR(){
  kopfZeichnen(5); leeren(); bildEl(LAB+'PCG_LAB_TKRUKE_LAYER_FULL_v001.webp','rz-szene',buehne);
  pTipp(g('saeure'));
  var f=pBild('PCG_LAB_TROPFFLASCHE_v002.webp',84,83,11); f.style.zIndex=30;   /* R2-06: neue Tropfflasche */
  pEtikett(zutatDef('cit').etikett,84,93);
  pZiehbar(f,{abwurf:function(x,y){
    if(!inOeffnung(x,y+8,1.8)) return false;
    pSetze(f,OEFF.x,OEFF.y-14); f.style.transform='translate(-50%,-50%) rotate(180deg)'; f.style.pointerEvents='none';
    var n=0, soll=sollVon('cit')||4;
    var uhr=setInterval(function(){
      n++; tropfTon(); var t=el('div','rz-tropfen',buehne); pSetze(t,OEFF.x,OEFF.y-6); setTimeout(function(){ t.remove(); },360);
      if(n>=10){ clearInterval(uhr); B.inSchale.cit=soll; B.ist.cit={masse:soll,abgelesen:soll,waage:'praezision',sitzungen:1};
        setTimeout(welleR,300); }
    },120);
    return true;
  }});
}
function welleR(){
  kopfZeichnen(5); leeren(); bildEl(LAB+'PCG_LAB_TKRUKE_LAYER_FULL_v001.webp','rz-szene',buehne);
  var tablett=el('div','rz-tablett',buehne);
  pTipp(g('welle'));
  var z=pZone(OEFF.x-8,OEFF.x+8,OEFF.y-6,OEFF.y+6);
  var wl=pBild('PCG_LAB_RUEHRWELLE_CLEAN_v001.webp',50,87,42); wl.style.zIndex=30;
  pZiehbar(wl,{abwurf:function(x,y){
    if(!inOeffnung(x,y,1.6)) return false;
    wl.style.transform='translate(-50%,-50%) rotate(-52deg)';
    pSetze(wl,OEFF.x,OEFF.y-17,58); wl.style.pointerEvents='none'; z.remove(); vib(8); klack(420,0.06);
    deckel(); return true;
  }});
  function deckel(){
    pTipp(g('deckel'));
    var z2=pZone(OEFF.x-OEFF.rx,OEFF.x+OEFF.rx,OEFF.y-OEFF.ry,OEFF.y+OEFF.ry);
    var d=pBild('PCG_LAB_TKRUKE_DECKEL_v001.webp',50,87,34); d.style.zIndex=35;
    pZiehbar(d,{abwurf:function(x,y){
      if(!inOeffnung(x,y,1.6)) return false;
      /* R2-07 (01.12.2026): Deckel deckt Rand und Gewinde ganz ab; Ablage weg */
      pSetze(d,DECKEL.x,DECKEL.y,DECKEL.w); z2.remove(); wl.classList.add('weg'); tablett.remove(); vib(8);
      d.style.pointerEvents='none'; zudrehen(d); return true;
    }});
  }
  function zudrehen(d){
    pTipp(g('zudrehen'));
    var f=pFeld(OEFF.x-OEFF.rx-4,OEFF.x+OEFF.rx+4,OEFF.y-OEFF.ry-8,OEFF.y+OEFF.ry+10);
    var gesten=0;
    /* mindestens eine Viertelumdrehung, zweimal (Prototyp §4/3).
       Ein perspektivisches Bild laesst sich nicht glaubhaft drehen: der
       Deckel bleibt liegen und setzt sich mit jeder Drehung etwas tiefer. */
    var zl=el('div','rz-zaehler',buehne,'↻ 0/2'); pSetze(zl,DECKEL.x,DECKEL.y+16);
    pDrehung(f,{x:DECKEL.x,y:DECKEL.y},{
      dreh:function(dw){},
      ende:function(summe){ if(Math.abs(summe)>=Math.PI/2 && gesten<2){ gesten++; vib(10); klack(660,0.06);
          pSetze(d,DECKEL.x,DECKEL.y+gesten*0.45,DECKEL.w); zl.textContent=gesten<2? '↻ '+gesten+'/2' : '✓'; if(gesten>=2) zl.classList.add('ok'); }
        if(gesten>=2){ f.remove(); setTimeout(einspannenR,450); } }
    });
  }
}
function buegelFeld(seite,offen,fertigFn){
  var o = seite==='l' ? (offen?[19.1,28.9,71.9,76.2]:[27.8,44.6,74.2,77.1]) : (offen?[71.5,81.6,71.9,76.1]:[56.1,72.3,74.2,77.1]);
  var z=pZone(o[0],o[1],o[2],o[3],true), f=pFeld(o[0]-3,o[1]+3,o[2]-3,o[3]+3), ab=null, x0=0;
  f.style.pointerEvents='auto'; f.style.touchAction='none';
  f.addEventListener('pointerdown',function(ev){ tonAn(); ab=ev.pointerId; x0=pz(ev).x; try{ f.setPointerCapture(ev.pointerId); }catch(e){} ev.preventDefault(); });
  f.addEventListener('pointermove',function(ev){
    if(ev.pointerId!==ab) return;
    var dx=pz(ev).x-x0, innen=(seite==='l')?dx:-dx, ziel=offen?innen:-innen;
    if(ziel>6){ ab=null; z.classList.add('ok'); f.remove(); vib(10); klack(520,0.05); setTimeout(function(){ z.remove(); },300); fertigFn(); }
    ev.preventDefault();
  });
  f.addEventListener('pointerup',function(){ ab=null; });
}
function einspannenR(){
  kopfZeichnen(5); leeren();
  var hg=bildEl(LAB+'PCG_LAB_TOPITEC_EMPTY_v001.webp','rz-szene',buehne);
  pTipp(g('ring'));
  var z=pZone(37,64,80,87);
  var k=pBild('PCG_LAB_TKRUKE_CLOSED_v001.webp',86,86,13); k.style.zIndex=30;
  pZiehbar(k,{abwurf:function(x,y){
    if(!(x>=33 && x<=68 && y>=70 && y<=92)) return false;
    pSetze(k,RING.x,RING.y,RING.w); k.style.pointerEvents='none'; z.remove(); vib(8);
    pTipp(g('buegelZu'));
    var n=0;
    function eins(){ n++; if(n===2) setTimeout(function(){ k.remove(); hg.src=LAB+'PCG_LAB_TOPITEC_JAR_v001.webp'; programmR(hg,laufR); },250); }
    buegelFeld('l',true,eins); buegelFeld('r',true,eins);
    return true;
  }});
}
function mmss(s){ return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2); }
/* Displaykarte: zwei Phasen, Zeit und Drehzahl mit - und + (Prototyp §4/5) */
function programmR(hg,weiter,tipp){
  pTipp(tipp||g('display'));
  var H=F.herstellen, D=H.display;
  var werte=[{z:H.programmStart.z,d:H.programmStart.d},{z:H.programmStart.z,d:H.programmStart.d}];
  var z=pZone(38.1,61.9,15.5,33.5,true), f=pFeld(38.1,61.9,15.5,33.5);
  f.style.pointerEvents='auto'; f.style.cursor='pointer';
  /* 04.12.2026: Vorgabe oben sichtbar, der Spieler stellt nur ein */
  var vg=el('div','rz-soll rz-pvorgabe',tippZeile); vg.dir=state.lang==='ar'?'rtl':'ltr';
  el('span',null,vg,w('progVorgabe'));
  H.programm.forEach(function(s,i){ var r=el('b',null,vg,(i?D.ph2:D.ph1)+' · '+mmss(s.z)+' · '+s.d+' U/min'); r.dir='ltr'; });
  f.addEventListener('click',function(){
    tonAn(); if(untenDock.querySelector('.rz-displaykarte')) return;
    var k=el('div','rz-displaykarte',untenDock); k.dir='ltr';
    /* Waehrend der Eingabe: Ausschnitt des Geraets in voller Breite
       statt des ganzen, stark verkleinerten Bildes */
    var aus=el('div','rz-ausschnitt'); aus.style.backgroundImage='url("'+hg.src+'")';
    wrapEl.insertBefore(aus,buehne); buehne.style.display='none';
    el('h4',null,k,g('programm'));
    [0,1].forEach(function(i){
      var ph=el('div','rz-phase',k); el('b',null,ph,i?D.ph2:D.ph1);
      [['z',D.zeit,H.zeit,mmss],['d',D.dreh,H.dreh,String]].forEach(function(q){
        var zl=el('div','rz-pzeile',ph); el('span','rz-plbl',zl,q[1]);
        var minus=el('button','rz-pm',zl,'−'), wv=el('span','rz-pwert',zl), plus=el('button','rz-pm',zl,'+');
        minus.type=plus.type='button';
        function zeig(){ wv.textContent=q[3](werte[i][q[0]]); wv.classList.toggle('ok',werte[i][q[0]]===H.programm[i][q[0]]); }
        minus.addEventListener('click',function(){ werte[i][q[0]]=Math.max(q[2][0],werte[i][q[0]]-q[2][2]); klack(1200,0.03); zeig(); });
        plus.addEventListener('click',function(){ werte[i][q[0]]=Math.min(q[2][1],werte[i][q[0]]+q[2][2]); klack(1200,0.03); zeig(); });
        zeig();
      });
    });
    /* R2-08 (01.12.2026): Rueckmeldung vor dem Start, was vom Soll abweicht.
       Der erste falsche Start zaehlt als Fehler (wie bisher); danach darf
       korrigiert werden. */
    var fb=el('div','rz-pfb',k), erstFalsch=false; fb.dir=state.lang==='ar'?'rtl':'ltr';
    var st=el('button','rz-btn rz-haupt rz-pstart',k,D.start); st.type='button';
    function abw(){ var l=[]; werte.forEach(function(p,i){ var s=H.programm[i], t=[];
      if(p.z<s.z) t.push(w('progKurz')); else if(p.z>s.z) t.push(w('progLang'));
      if(p.d<s.d) t.push(w('progLangsam')); else if(p.d>s.d) t.push(w('progSchnell'));
      if(t.length) l.push((i?D.ph2:D.ph1)+': '+t.join(' · ')); }); return l; }
    k.addEventListener('click',function(ev){ if(erstFalsch && ev.target.classList.contains('rz-pm')){ var l=abw(); st.textContent=l.length? w('progTrotzdem') : D.start; } });
    st.addEventListener('click',function(){
      tonAn();
      var l=abw();
      if(l.length && !erstFalsch){
        erstFalsch=true; vib(20); klack(300,0.06);
        fb.replaceChildren(); el('b',null,fb,w('progAbw'));
        var ul=el('ul',null,fb); l.forEach(function(t){ el('li',null,ul,t); });
        el('p',null,fb,w('progKorr')); st.textContent=w('progTrotzdem');
        try{ st.scrollIntoView({block:'nearest'}); }catch(e){}
        return;
      }
      k.remove(); z.remove(); f.remove(); aus.remove(); vg.remove(); buehne.style.display=''; masse();
      weiter(werte,!l.length,erstFalsch);
    });
  });
  R.programmTest=function(v){ werte=v; };
}
function laufStarten(hg,werte,ende){
  hg.src=LAB+'PCG_LAB_TOPITEC_RUN_v001.webp';
  var w_=el('div','rz-wackel',buehne); w_.style.backgroundImage='url('+LAB+'PCG_LAB_TOPITEC_RUN_v001.webp)';
  var still=window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!still) w_.style.animation='rzWackel .09s steps(4) infinite';
  var anz=el('div','rz-geraetanzeige',buehne);
  tonAn(); motorAn();
  var token=R.lauf=(R.lauf||0)+1, i=0, rest=werte[0].z, letzt=performance.now();
  var D=F.herstellen.display;
  function malen(){ anz.innerHTML='<div>'+(i?D.ph2:D.ph1)+'</div><div class="gross">'+mmss(Math.ceil(rest))+'</div><div>'+werte[i].d+' '+(state.lang==='de'?'U/min':'rpm')+'</div>'; }
  motorDreh(werte[0].d); malen();
  (function tick(now){
    if(R.lauf!==token) return;
    var dt=(now-letzt)/1000; letzt=now;
    rest-=dt*10*(R.schnell||1);                  /* 10 s Programmzeit = 1 s */
    if(rest<=0){ i++; if(i>=werte.length){ motorDreh(0); w_.remove(); return ende(anz); } rest=werte[i].z; motorDreh(werte[i].d); }
    malen(); requestAnimationFrame(tick);
  })(performance.now());
}
function laufR(werte,richtig,erstFalsch){
  R.programm=werte.map(function(p){ return {z:p.z,d:p.d}; });
  if(!richtig || erstFalsch) fehler('programm');
  /* Vor dem Start korrigiert: kleiner Abzug, das Produkt ist in Ordnung */
  if(richtig && erstFalsch) R.fehler.forEach(function(f){ if(f.id==='programm'){ f.art='leicht'; f.erledigt=true; } });
  R.programmKorrigiert = !!(richtig && erstFalsch);
  var hg=buehne.querySelector('.rz-szene');
  var tp=tippZeile.querySelector('.rz-tipp'); if(tp) tp.style.visibility='hidden';
  laufStarten(hg,werte,function(anz){
    var M=tr(F.herstellen.meldungen);
    anz.innerHTML='<div class="meldung">'+esc(M[0])+'</div>';
    setTimeout(function(){
      klack(988,0.22,'sine');
      anz.innerHTML='<div class="meldung">'+esc(M[1])+'</div>';
      if(tp){ tp.style.visibility=''; } pTipp(g('welleLoesen'));
      var z=pZone(45,55,50,66,true), f=pFeld(43,57,48,68); f.style.pointerEvents='auto'; f.style.cursor='pointer';
      f.addEventListener('click',function(){
        z.remove(); f.remove(); vib(8); klack(520,0.05);
        anz.innerHTML='<div class="meldung">'+esc(M[2])+'</div>';
        pTipp(g('schlitten'));
        var z2=pZone(27.9,72.2,59,80.4,true), f2=pFeld(27.9,72.2,59,80.4), ab=null, y0=0;
        f2.style.pointerEvents='auto'; f2.style.touchAction='none';
        f2.addEventListener('pointerdown',function(ev){ ab=ev.pointerId; y0=pz(ev).y; try{ f2.setPointerCapture(ev.pointerId); }catch(e){} ev.preventDefault(); });
        f2.addEventListener('pointermove',function(ev){
          if(ev.pointerId!==ab) return;
          if(pz(ev).y-y0>5){ ab=null; z2.remove(); f2.remove(); vib(8); anz.innerHTML=''; hg.src=LAB+'PCG_LAB_TOPITEC_JAR_v001.webp'; oeffnen(); }
          ev.preventDefault();
        });
      });
    },2000);
    function oeffnen(){
      pTipp(g('buegelAuf'));
      var n=0;
      function eins(){ n++; if(n===2){
        hg.src=LAB+'PCG_LAB_TOPITEC_EMPTY_v001.webp';
        var k=pBild('PCG_LAB_TKRUKE_CLOSED_v001.webp',RING.x,RING.y,RING.w); k.style.zIndex=30;
        pTipp(g('krukeRaus'));
        pZiehbar(k,{abwurf:function(x,y){ if(y>RING.y-10) return false; vib(8); anz.remove(); motorAus(); werkzeugR(); return true; }});
      } }
      buegelFeld('l',false,eins); buegelFeld('r',false,eins);
    }
  });
}
function werkzeugR(){
  kopfZeichnen(5); leeren(); bildEl(LAB+'PCG_LAB_TKRUKE_MIXED_v001.webp','rz-szene',buehne);
  pTipp(g('welleRaus'));
  var wl=pBild('PCG_LAB_RUEHRWELLE_CREME_v001.webp',OEFF.x,OEFF.y-17,58);
  wl.style.transform='translate(-50%,-50%) rotate(-52deg)'; wl.style.zIndex=30;
  pZiehbar(wl,{abwurf:function(x,y){
    if(y>OEFF.y-24) return false;
    wl.style.transform='translate(-50%,-50%)'; pSetze(wl,50,74,62); wl.style.pointerEvents='none'; vib(8);
    setTimeout(entlueftenR,450); return true;
  }});
}
function entlueftenR(){
  kopfZeichnen(5); leeren(); hintergrund(META.bilder.bank);
  pBild('PCG_LAB_TKRUKE_CLOSED_v001.webp',50,48,52);
  var fb=el('div','rz-fortschritt',buehne), fi=el('i',null,fb);
  var z=pZone(23,77,62,74,true), f=pFeld(18,82,56,80), weg=0;
  R.entlueftet=false; tonAn(); luftAn();
  pTipp(g('entlueften'));
  pDrehung(f,{x:50,y:66},{
    dreh:function(d){ weg+=Math.abs(d); var p=Math.min(1,weg/(4*Math.PI)); fi.style.width=(p*100)+'%';
      luftStaerke(R.entlueftet?0:0.16*(1-p));
      if(p>=1 && !R.entlueftet){ R.entlueftet=true; z.classList.add('ok'); klack(784,0.12,'sine'); luftStaerke(0); } },
    ende:function(){ luftStaerke(0); }
  });
  pWeiter(function(){ luftAus(); if(!R.entlueftet) fehler('entlueften'); herstellenEnde(); });
}
function herstellenEnde(){
  /* Toleranz: Ist gegen das eigene Soll (wie REZ_01) */
  zutaten().forEach(function(b){
    var ist=B.ist[b.id], soll=sollVon(b.id);
    var masse = pulver(b.id)? (B.boot[b.id]||0) : (b.id==='creme'? B.inSchale.creme : (B.inSchale[b.id]||0));
    if(!ist || Math.abs(masse-soll) > F.wiegen.toleranz*soll) fehler('toleranz',b.id);
  });
  if(R.uebersprungen[4]) R.fehler=R.fehler.filter(function(f){ return f.st!==4; });
  R.fertig[4]=R.fertig[5]=true; geraetStill();
  s6R();
}

/* ---------- 6 · Pruefen durch Oeffnen des Bodens ---------- */
function pruefBild(){
  if(R.nachgeruehrt) return R.remixOk? 'SMOOTH' : 'LUMPS';
  return hatFehler('sandwich')? 'POCKETS' : (hatFehler('programm') && !R.programmKorrigiert? 'LUMPS' : (hatFehler('kruke')? 'AIR' : 'SMOOTH'));
}
function s6R(){
  stopSchleifeTicks(); kopfZeichnen(6); leeren(); hintergrund(META.bilder.bank);
  pTipp(g('bodenAuf'));
  var bo=pBild('PCG_LAB_TKRUKE_BODEN_v001.webp',50,50,62), f=pFeld(14,86,36,64), winkel=0, auf=false;
  pDrehung(f,{x:50,y:50},{
    dreh:function(d){ winkel+=d; bo.style.transform='translate(-50%,-50%) rotate('+(winkel*180/Math.PI).toFixed(1)+'deg)'; },
    ende:function(){
      if(auf || Math.abs(winkel)<Math.PI/2) return;
      auf=true; f.remove(); vib(8); pTipp(g('bodenWeg'));
      pZiehbar(bo,{abwurf:function(x,y){ if(Math.hypot(x-50,(y-50)*0.56)<18) return false; bo.remove(); frage(); return true; }});
    }
  });
  function frage(){ pruefFrage(); }
  R.s6Loesen=function(){ R.uebersprungen[6]=true; R.fehler=R.fehler.filter(function(f){ return f.st!==6; }); R.pruefung='homogen';
    stFertig(6); s7Protokoll(); };
}
function pruefFrage(){
  kopfZeichnen(6); leeren();
  var b=pruefBild(); R.pruefbild=b;
  bildEl(LAB+'PCG_LAB_TKRUKE_BOTTOM_'+b+'_v001.webp','rz-szene',buehne);
  tippEl(tr(F.pruefen.bodenOffen));
  var k=karte('rz-unten');
  el('p','rz-frage',k,tr(F.pruefen.frage));
  var liste=el('div','rz-optionen',k), fertig=false;
  var soll = b==='SMOOTH'? 'homogen' : (b==='AIR'? 'luft' : 'ruehren');
  F.pruefen.antworten.forEach(function(a){
    knopf(tr(a),function(){
      if(fertig) return; fertig=true; R.pruefung=a.id; klack(700,0.1);
      if(a.id==='ruehren' && soll==='ruehren'){ R.nachbearbeitet=true; return nachruehren(); }
      if(a.id!==soll){
        /* Nicht homogen abgegeben = voll; unnoetig nachgeruehrt oder entlueftet = leicht */
        if(soll==='ruehren') fehler('homogen'); else fehler('unnoetig');
      }
      stFertig(6); s7Protokoll();
    },liste,'rz-option');
  });
}
function nachruehren(){
  kopfZeichnen(6); leeren();
  var hg=bildEl(LAB+'PCG_LAB_TOPITEC_JAR_v001.webp','rz-szene',buehne);
  programmR(hg,function(werte,richtig){
    R.programm2=werte.map(function(p){ return {z:p.z,d:p.d}; }); R.nachgeruehrt=true; R.remixOk=richtig;
    var tp=tippZeile.querySelector('.rz-tipp'); if(tp) tp.style.visibility='hidden';
    laufStarten(hg,werte,function(anz){ anz.innerHTML='<div class="meldung">'+esc(tr(F.herstellen.meldungen)[0])+'</div>';
      setTimeout(function(){ klack(988,0.22,'sine'); motorAus(); pruefFrage(); },1200); });
  },g('nochmalRuehren'));
}

/* ---------- Ueberspringen (PLAN §24): Station richtig ausgefuehrt, null Punkte ---------- */
function ueberspringenR(nr){
  if(R.uebersprungen[nr] || R.fertig[nr]) return;
  zutaten().forEach(function(b){ if(pulver(b.id) && !B.erledigt[b.id]){ var v=richtigerWert(b);
    B.boot[b.id]=v; B.ist[b.id]={masse:v,abgelesen:v,waage:'analyse',sitzungen:1}; B.erledigt[b.id]=true; } });
  if(nr===4){
    R.uebersprungen[4]=true; R.wiegenAutoR=true; R.fehler=R.fehler.filter(function(f){ return f.st!==4; });
    if(B.zutat==='creme' && R.nachSalbe){ var f=R.nachSalbe; B.inSchale.creme=B.sitzungStart; return salbeWiegen(f); }
    if(!R.s5) return s5R();
    return kopfZeichnen(5);
  }
  /* 5: ganze Herstellung als richtig, Wiegen der Salbe inklusive */
  geraetStill(); R.nachSalbe=null;
  if(!R.fertig[4] && !R.uebersprungen[4] && !(B.ist.creme)) R.uebersprungen[4]=true;
  R.kruke=R.kruke||50;
  zutaten().forEach(function(b){ var v=richtigerWert(b);
    if(pulver(b.id)){ B.inKruke[b.id]=B.boot[b.id]; }
    else if(!B.ist[b.id] || b.id==='creme'){ B.inSchale[b.id]=v; B.ist[b.id]={masse:v,abgelesen:v,waage:'praezision',sitzungen:1}; } });
  B.portionen=[Math.round(sollVon('creme')/2*100)/100];
  R.uebersprungen[5]=true; R.entlueftet=true;
  R.programm=F.herstellen.programm.map(function(p){ return {z:p.z,d:p.d}; });
  R.fehler=R.fehler.filter(function(f){ return f.st!==5 && f.id!=='entlueften' && !(R.uebersprungen[4] && f.st===4); });
  R.fertig[4]=R.fertig[5]=true;
  s6R();
}

/* ---------- 7 · Protokoll REZ_02 ---------- */
function s7ProtokollR(){
  stopSchleifeTicks(); geraetStill(); kopfZeichnen(7); leeren(); hintergrund(META.bilder.bank);
  var k=karte('rz-voll rz-papier rz-protokoll'); k.dir='ltr';
  el('h3','rz-doc-titel',k,'Herstellungsprotokoll');
  var kopfZ=el('div','rz-doc-zeile',k);
  kopfZ.innerHTML='<span>'+esc(F.protokoll.titel)+'</span><span>Charge '+esc(ersetzen(F.protokoll.charge))+'</span>';
  var tab=el('table','rz-tab',k);
  tab.innerHTML='<colgroup><col class="c1"><col class="c2"><col class="c3"><col class="c4"><col class="c5"><col class="c6"></colgroup>'+
    '<thead><tr><th>Bestand\u00adteil</th><th>Soll</th><th>Fak\u00adtor</th><th>Soll korr.</th><th>Ist</th><th>Waage</th></tr></thead>';
  var tb=el('tbody',null,tab);
  zutaten().forEach(function(b){
    var ist=B&&B.ist[b.id], tr_=el('tr',null,tb);
    var rechenF=fehlerBei(3,b.id), wiegeF=fehlerBei(4,b.id);
    var soll=b.ad? 'ad '+zahl(b.ad,2) : zahl(b.soll,b.nk>3?3:2);
    var masse = ist? (pulver(b.id)? (B.inKruke[b.id]!=null? B.inKruke[b.id] : B.boot[b.id]) : (b.id==='creme'? B.inSchale.creme : B.inSchale[b.id])) : null;
    var zellen=[b.name, soll, b.faktor? zahl(b.faktor,3) : '—',
      R.werte[b.id]!=null? zahl(R.werte[b.id],b.nk) : '—', masse!=null? zahl(masse,pulver(b.id)?4:2) : '—',
      ist? (ist.waage==='analyse'?'Analysen\u00adwaage':'Präzisions\u00adwaage') : '—'];
    zellen.forEach(function(z,i){ var td=el('td',null,tr_,z);
      if((i===3 && rechenF) || ((i===4||i===5) && wiegeF)) td.className='rz-abw'; });
  });
  function zeile(txt,abw){ var z=el('div','rz-doc-zeile',k); var s=el('span',abw?'rz-abw':null,z,txt); return z; }
  var K=(F.herstellen.kruken.filter(function(x){ return x.g===R.kruke; })[0])||F.herstellen.kruken[0];
  zeile('Kruke: '+K.g+' g / '+K.ml+' mL', hatFehler('kruke'));
  zeile('Gerät: '+F.geraetName.de+' · Sandwich, 1. Portion '+zahl(B.portionen[0]||0,2)+' g', hatFehler('sandwich'));
  var P=R.programm||[];
  zeile('Rührprogramm: Phase 1 '+(P[0]? mmss(P[0].z)+' / '+P[0].d+' U/min' : '—')+' · Phase 2 '+(P[1]? mmss(P[1].z)+' / '+P[1].d+' U/min' : '—'), hatFehler('programm') && !R.programmKorrigiert);
  zeile('Kruke entlüftet: '+(hatFehler('entlueften')?'nein':'ja'), hatFehler('entlueften'));
  var pr = R.pruefung==='ruehren'? 'Agglomerate · nachgerührt'+(R.remixOk?' · homogen':'') :
           (R.pruefung==='luft'? 'Lufteinschlüsse · entlüftet' : (R.pruefbild && R.pruefbild!=='SMOOTH'? 'homogen (Abweichung sichtbar)' : 'homogen'));
  var gz=zeile('Prüfung durch Öffnen des Bodens: '+pr, fehlerBei(6,null));
  el('span',null,gz,datum(new Date()));
  var leiste=el('div','rz-reihe',k);
  knopf(w('weiter'),s7Etikett,leiste,'rz-btn rz-haupt');
  R.s7Loesen=s7Etikett;
}

/* =====================================================================
   REZ_03 · KAPSELN (07.12.2026, Technik)
   Brief REZ_03_TECHNIK_KOMPLETT.md §2-§9. Zehn Stationen zu je 20:
   Rezept · Plausibilitaet · Dichte · Rechnen · Wiegen · Mischen ·
   Kapseln fuellen · Pruefen · Etikett · Freigabe.
   Keine blaue Karte (Ammar 04.12.2026); am Kapselfuellgeraet ein grauer
   Abstreifer (Ammar 07.12.2026). Keine Meldung bei Fehlern: alles wird
   still notiert und zeigt sich bei Pruefung, Protokoll oder Freigabe.
===================================================================== */
var KT={
  dSoll:['Füllmittel · 10,0 bis 10,5 g','Filler · 10.0 to 10.5 g','المادة المالئة · من 10,0 إلى 10,5 g'],
  dEinfuellen:['+ = Füllmittel einfüllen · halten = schneller · − = zurück','+ = add filler · hold = faster · − = take back','+ = أضيف المادة المالئة · اضغط باستمرار = أسرع · − = أعيد جزءاً'],
  dFenster:['Die Einwaage muss zwischen 10,0 und 10,5 g liegen.','The amount must be between 10.0 and 10.5 g.','يجب أن يكون الوزن بين 10,0 و10,5 g.'],
  dAblesen:['Messzylinder antippen, um die Skala aus der Nähe zu sehen.','Tap the measuring cylinder to see the scale close up.','اضغط على المخبار لترى التدريج عن قرب.'],
  dVolumen:['Volumen am Pulverspiegel','Volume at the powder surface','الحجم عند سطح المسحوق'],
  dRechnen:['Dichte = Masse ÷ Volumen. Gib die Dichte mit drei Nachkommastellen ein.','Density = mass ÷ volume. Enter the density to three decimal places.','الكثافة = الكتلة ÷ الحجم. أدخل الكثافة بثلاثة أرقام بعد الفاصلة.'],
  dMasse:['Masse','Mass','الكتلة'],
  tKapsel:['Leere Kapsel antippen = eine Kapsel auf das Schiffchen · − nimmt eine zurück','Tap the empty capsule = one capsule onto the boat · − takes one back','اضغط على الكبسولة الفارغة = كبسولة على وعاء الوزن · − يعيد واحدة'],
  zumMischen:['Weiter zum Mischen','On to mixing','إلى الخلط'],
  mSchiff:['Schiffchen über die Schale ziehen: Füllmittel portionsweise, Hydrocortison auf einmal','Drag a boat over the bowl: filler in portions, hydrocortisone all at once','اسحب وعاء الوزن فوق الطاسة: المادة المالئة على دفعات، والهيدروكورتيزون مرة واحدة'],
  mPistill:['Pistill oben am Stiel fassen und kreisen','Hold the pestle at the top and move it in circles','أمسك المدقة من أعلى مقبضها وحرّكها حركة دائرية'],
  mFertig:['Gemischt. Weiter zum Kapselfüllgerät.','Mixed. On to the capsule filler.','تمّ الخلط. إلى جهاز تعبئة الكبسولات.'],
  mRest:['Füllmittel: noch {n} von 4 Portionen','Filler: {n} of 4 portions left','المادة المالئة: بقي {n} من 4 دفعات'],
  kLaden:['Kapseln auf die Lochplatte ziehen','Drag the capsules onto the plate','اسحب الكبسولات إلى اللوح المثقّب'],
  kKlemmen:['Beide Drehknöpfe vorn antippen: festklemmen','Tap both knobs at the front: clamp','اضغط على المقبضين في الأمام: تثبيت'],
  kOeffnen:['Lochplatte mit den Oberteilen nach oben ziehen','Pull the plate with the caps upwards','اسحب اللوح مع الأنصاف العليا إلى أعلى'],
  kSchuetten:['Schale über die Lochplatte ziehen','Drag the bowl over the plate','اسحب الطاسة فوق اللوح'],
  kStreichen:['Mit dem Abstreifer über die Platte streichen · Gerät vorn an der Kante antippen = aufklopfen · Deckel nach unten ziehen = schließen','Sweep the plate with the scraper · tap the front edge = tap down · pull the lid down = close','امسح اللوح بالمكشطة · اضغط على الحافة الأمامية = دقّ · اسحب الغطاء إلى أسفل = إغلاق'],
  kDruecken:['Deckel antippen und andrücken','Tap the lid and press down','اضغط على الغطاء لإحكامه'],
  kLoesen:['Beide Drehknöpfe antippen: lösen','Tap both knobs: release','اضغط على المقبضين: فكّ التثبيت'],
  /* 08.12.2026 · Ammar: jede noetige Angabe auf dem Bildschirm (TECHNIK) */
  merkK:['Rezept','Prescription','الوصفة'],
  merkTitel:['Rezept und meine Werte','Prescription and my values','الوصفة وقيمي'],
  merkPat:['Patient','Patient','المريض'],
  merkVo:['Verordnung','Prescription line','الوصف'],
  merkDos:['Dosierung','Dosage','الجرعة'],
  merkDichte:['Dichte (Station 3)','Density (station 3)','الكثافة (المحطة 3)'],
  merkWerte:['Meine Einwaagen','My quantities','أوزاني'],
  merkZu:['Schließen','Close','إغلاق'],
  dMasseIst:['Masse im Zylinder','Mass in the cylinder','الكتلة في المخبار'],
  dFormel:['Dichte = Masse ÷ Volumen','Density = mass ÷ volume','الكثافة = الكتلة ÷ الحجم'],
  dTippSkala:['Tippe auf die Skala in Höhe der Pulveroberfläche. Mit + und − feinstellen.','Tap the scale at the height of the powder surface. Fine-tune with + and −.','اضغط على التدريج عند مستوى سطح المسحوق. واضبط بـ + و −.'],
  dRechner:['Rechne mit den Tasten: Masse ÷ Volumen, dann =. Runden auf drei Nachkommastellen.','Calculate with the keys: mass ÷ volume, then =. Round to three decimal places.','احسب بالأزرار: الكتلة ÷ الحجم ثم =. قرّب إلى ثلاثة أرقام بعد الفاصلة.'],
  dFuellmittel:['Füllmittel','Filler','المادة المالئة'],
  kAusstossen:['Vorn unten nach oben wischen: Kapseln ausstoßen','Swipe up at the front bottom: eject the capsules','اسحب من الأسفل في الأمام إلى أعلى: إخراج الكبسولات'],
  kUmfuellen:['In das Abgabegefäß füllen','Fill into the container','عبّئها في وعاء الصرف'],
  kKapseln:['60 Leerkapseln','60 empty capsules','60 كبسولة فارغة'],
  kAbstreifer:['Abstreifer','Scraper','المكشطة'],
  pLeer:['Leerkapsel','Empty capsule','الكبسولة الفارغة'],
  pLeerFehlt:['Leerkapselgewicht nicht bestimmt: Der Inhalt lässt sich nicht berechnen. Nur Bruttogewichte.','Empty-capsule weight not determined: the content cannot be calculated. Gross weights only.','وزن الكبسولة الفارغة غير معروف: لا يمكن حساب المحتوى. الأوزان الإجمالية فقط.'],
  pMittel:['Mittelwert Inhalt','Mean content','متوسط المحتوى'],
  pGrenzen:['Grenzen','Limits','الحدود'],
  pAnsatz:['Ansatz','Batch','الدفعة'],
  pInhalt60:['Inhalt 60 Kapseln','Content of 60 capsules','محتوى 60 كبسولة'],
  pVerlust:['Masseverlust','Mass loss','فقد الكتلة'],
  pBrutto:['Brutto','Gross','الإجمالي'],
  pNetto:['Inhalt','Content','المحتوى']
};
function k3(k){ var i=(state.lang==='en')?1:(state.lang==='ar'?2:0); return KT[k][i]; }
function z3(v,nk){ return zahl(v,nk); }

/* ---------- 3 · Dichte ---------- */
function sDichte(){
  kopfZeichnen('D'); leeren();
  bilderVorladen([LAB+'PCG_LAB_MESSZYLINDER_PULVER_v001.webp',LAB+'PCG_LAB_KAPSEL_CLOSED_v001.webp']);
  var D=F.dichte, hg=bildEl(LAB+'PCG_LAB_MESSZYLINDER_EMPTY_v001.webp','rz-szene',buehne); hg.dataset.k='EMPTY';
  var masse=0, schritt=0.40, halt=null;
  var anz=el('div','rz-anzeige',buehne); setze(anz,{x:690,y:330});
  /* 08.12.2026: sichtbares Einfuellen. Pulversaeule im Zylinder (innen
     41,6 bis 59,6 % breit, Boden 80 %, Spiegel bei Sollmasse 31,3 %),
     Pulverstrahl von oben bei jeder Gabe, Etikett der Dose. */
  var ZY={x0:41.6,x1:59.6,boden:80,voll:31.3,rand:11.5};
  var saeule=el('div','rz-zylpulver',buehne); saeule.style.left=ZY.x0+'%'; saeule.style.width=(ZY.x1-ZY.x0)+'%';
  var strahl=el('div','rz-zylstrahl',buehne); strahl.style.left='50%'; strahl.style.top='2%';
  var dose=el('div','rz-zyldose',buehne); pSetze(dose,50,3.5); el('span',null,dose,k3('dFuellmittel'));
  var wert=el('div','rz-wert',anz,'0,00 g'); var sm=el('small',null,anz); el('span','rz-stabil an',sm); el('span',null,sm,w('stabil'));
  var soll=el('div','rz-soll',tippZeile); el('b',null,soll,k3('dSoll'));
  tippEl(k3('dEinfuellen'));
  function malen(){ wert.textContent=z3(masse,2)+' g';
    var h=(ZY.boden-ZY.voll)*masse/D.masse; saeule.style.top=(ZY.boden-h)+'%'; saeule.style.height=h+'%';
    strahl.style.height=Math.max(0,ZY.boden-h-2)+'%'; }
  malen();
  var strahlZeit=null;
  function giessen(){ strahl.classList.add('an'); clearTimeout(strahlZeit); strahlZeit=setTimeout(function(){ strahl.classList.remove('an'); },380); }
  function gabe(n){
    for(var i=0;i<n;i++){
      var fehlt=D.masse-masse;
      /* letzter Tipp vor dem Soll gibt genau den Rest (wie an der Waage) */
      var g=(n===1 && fehlt>0 && fehlt<schritt)? fehlt : schritt;
      masse=Math.round((masse+g)*100)/100;
    }
    rauschen(0.1,2600); setTimeout(function(){ rauschen(0); },120); klack(1500,0.04); vib(5); giessen(); malen();
  }
  function weg(){ masse=Math.max(0,Math.round((masse-schritt)*100)/100); klack(1100,0.05); malen(); }
  var plus=el('button','rz-dos rz-dos-plus',buehne,'+'), minus=el('button','rz-dos rz-dos-minus',buehne,'−');
  [plus,minus].forEach(function(b){ b.type='button'; b.style.display='flex'; });
  setze(minus,{x:300,y:1290}); setze(plus,{x:560,y:1290});
  plus.addEventListener('pointerdown',function(ev){ tonAn(); ev.preventDefault(); var t0=performance.now(), lief=false;
    halt=setInterval(function(){ if(performance.now()-t0<320) return; lief=true; gabe(1+Math.floor((performance.now()-t0)/900)); },110);
    plus._lief=function(){ return lief; }; });
  function stopp(){ if(halt){ clearInterval(halt); halt=null; } }
  plus.addEventListener('pointerup',function(){ var l=plus._lief&&plus._lief(); stopp(); if(!l) gabe(1); });
  plus.addEventListener('pointercancel',stopp); plus.addEventListener('pointerleave',stopp);
  minus.addEventListener('click',function(){ tonAn(); weg(); });
  var leiste=el('div','rz-leiste',buehne); el('span',null,leiste);
  knopf(w('uebernehmen'),function(){
    if(masse<D.fenster[0]-1e-9 || masse>D.fenster[1]+1e-9){ klack(300,0.06); vib(20); tippEl(k3('dFenster')); return; }
    R.dMasse=masse; klack(900,0.1); plus.remove(); minus.remove(); leiste.remove(); soll.remove(); stopp();
    strahl.remove(); dose.remove();
    ablesen();
  },leiste,'rz-btn rz-haupt');
  function ablesen(){
    tippEl(k3('dAblesen'));
    var f=pFeld(30,70,4,88); f.style.pointerEvents='auto'; f.style.cursor='zoom-in';
    var z=pZone(30,70,4,88,true);
    f.addEventListener('click',function(){ tonAn(); f.remove(); z.remove(); skalaKarte(); });
  }
  function skalaKarte(){
    anz.remove();
    var k=karte('rz-unten rz-skalakarte');
    var mz=el('p','rz-dmasse',k); el('span',null,mz,k3('dMasseIst')+': '); el('bdi',null,mz,z3(R.dMasse,2)+' g').dir='ltr';
    el('p','rz-frage',k,k3('dVolumen'));
    el('p','rz-klein',k,k3('dTippSkala'));
    var sk=skalaSVG(D); k.appendChild(sk); sk.style.cursor='pointer';
    var v=null, reihe=el('div','rz-volreihe',k); reihe.dir='ltr';
    var mi=knopf('−',function(){ v=Math.max(0,(v==null?15:v)-0.5); zeig(); },reihe,'rz-taste');
    var anz2=el('div','rz-volwert',reihe); anz2.dir='ltr';
    var pl=knopf('+',function(){ v=Math.min(D.skala,(v==null?15:v)+0.5); zeig(); },reihe,'rz-taste');
    var mark=document.createElementNS('http://www.w3.org/2000/svg','line'); mark.setAttribute('x1',40); mark.setAttribute('x2',180);
    mark.setAttribute('stroke','#E30613'); mark.setAttribute('stroke-width',3); mark.style.display='none'; sk.appendChild(mark);
    function zeig(){ anz2.textContent=v==null? '— ml' : z3(v,1)+' ml'; if(v!=null){ var yy=skalaY(D,v); mark.setAttribute('y1',yy); mark.setAttribute('y2',yy); mark.style.display=''; } klack(1200,0.03); }
    sk.addEventListener('click',function(ev){ var r=sk.getBoundingClientRect(); var vy=(ev.clientY-r.top)/r.height*360;
      v=Math.round(skalaWert(D,vy)*2)/2; v=Math.max(12,Math.min(D.skala,v)); zeig(); });
    zeig();
    knopf(w('uebernehmen'),function(){
      if(v==null){ anz2.classList.add('leer'); setTimeout(function(){ anz2.classList.remove('leer'); },500); vib(20); return; }
      R.dVol=v; if(Math.abs(v-D.volumen)>0.01) fehler('ablesen');
      klack(900,0.1); rechnenKarte();
    },k,'rz-btn rz-haupt');
  }
  function rechnenKarte(){
    untenDock.replaceChildren();
    var k=karte('rz-unten');
    el('p','rz-frage',k,k3('dRechnen'));
    /* 08.12.2026: Formel in eigener Zeile (Bidi), Zahlen links nach rechts,
       echter Rechner wie in Station 4 */
    el('div','rz-dichtezeile',k,k3('dFormel')).dir='auto';
    var g=el('div','rz-dichtezeile rz-dichtezahlen',k); g.dir='ltr';
    g.textContent=z3(R.dMasse,2)+' g ÷ '+z3(R.dVol,1)+' ml =';
    el('p','rz-klein',k,k3('dRechner'));
    var fld=el('div','rz-rfeld aktiv rz-dichtefeld',k); fld.dir='ltr';
    var v=el('span','rz-rwert',fld,''); el('span','rz-reinh',fld,'g/ml');
    var text='', OPS='+−×÷';
    function letzteZahl(t){ var m=t.split(/[+−×÷]/); return m[m.length-1]; }
    function rechne(t){
      var tok=t.match(/(\d+(?:,\d*)?|,\d+|[+−×÷])/g); if(!tok||tok.join('')!==t) return null;
      var zz=[],o=[]; tok.forEach(function(x){ if(OPS.indexOf(x)>=0) o.push(x); else zz.push(parseFloat(x.replace(',','.'))); });
      if(zz.length!==o.length+1) return null;
      for(var i=0;i<o.length;){ if(o[i]==='×'||o[i]==='÷'){ var r=o[i]==='×'? zz[i]*zz[i+1] : (zz[i+1]===0? NaN : zz[i]/zz[i+1]); zz.splice(i,2,r); o.splice(i,1); } else i++; }
      var r2=zz[0]; for(var j=0;j<o.length;j++) r2= o[j]==='+'? r2+zz[j+1] : r2-zz[j+1];
      return isFinite(r2)? String(Math.round(r2*1e5)/1e5).replace('.',',') : null;
    }
    function ausrechnen(){ if(!/[+−×÷]/.test(text.slice(1))) return; var r=rechne(text); if(r!=null) text=r; v.textContent=text; }
    var pad=el('div','rz-pad rz-pad-rechner',k);
    ['7','8','9','÷','4','5','6','×','1','2','3','−',',','0','⌫','+','C','='].forEach(function(t){
      knopf(t,function(){
        var letzt=text.slice(-1);
        if(t==='⌫') text=text.slice(0,-1);
        else if(t==='C') text='';
        else if(t==='='){ ausrechnen(); }
        else if(OPS.indexOf(t)>=0){ if(!text) return; if(OPS.indexOf(letzt)>=0||letzt===',') text=text.slice(0,-1); if(text.length<20) text+=t; }
        else if(t===','){ if(letzteZahl(text).indexOf(',')<0 && text.length<20) text+=(!text||OPS.indexOf(letzt)>=0?'0':'')+','; }
        else if(letzteZahl(text).replace(',','').length<7 && text.length<20) text+=t;
        v.textContent=text; klack(1200,0.03);
      },pad,'rz-taste'+(OPS.indexOf(t)>=0?' rz-op':'')+(t==='='?' rz-gleich':'')+(t==='C'||t==='='?' rz-breit':''));
    });
    knopf(w('pruefen'),function(){
      ausrechnen();
      var d=parseFloat(text.replace(',','.'));
      if(!isFinite(d)||d<=0||d>=10){ fld.classList.add('leer'); setTimeout(function(){ fld.classList.remove('leer'); },500); vib(20); return; }
      var wahr=Math.round(R.dMasse/D.volumen*1000)/1000, eigen=Math.round(R.dMasse/R.dVol*1000)/1000;
      if(Math.abs(d-wahr)>0.0005 && Math.abs(d-eigen)>0.0005) fehler('dichte');
      R.dichte=d; klack(900,0.1); stFertig('D'); setTimeout(s3,350);
    },k,'rz-btn rz-haupt');
  }
  R.skip3=R.skip3||{};
  R.skip3.D=function(){ stopp(); R.dMasse=D.masse; R.dVol=D.volumen; R.dichte=Math.round(D.masse/D.volumen*1000)/1000;
    R.fehler=R.fehler.filter(function(f){ return f.st!==3; }); stFertig('D'); s3(); };
}
/* Skala im Messzylinder, aus dem Code gezeichnet (Brief §3): 0 bis 25 ml,
   lange Striche je 5 ml, kurze je 0,5 ml, Pulverspiegel bei 19,5 ml.
   Gezeigt wird der Ausschnitt 12 bis 25 ml, so gross, dass man zaehlen kann. */
function skalaY(D,v){ var lo=12, hi=D.skala, H=360; return 20+(hi-v)/(hi-lo)*(H-40); }
function skalaWert(D,y){ var lo=12, hi=D.skala, H=360; return hi-(y-20)/(H-40)*(hi-lo); }
function skalaSVG(D){
  var NS='http://www.w3.org/2000/svg', svg=document.createElementNS(NS,'svg');
  var lo=12, hi=D.skala, H=360, W=220, y=function(v){ return 20+(hi-v)/(hi-lo)*(H-40); };
  svg.setAttribute('viewBox','0 0 '+W+' '+H); svg.setAttribute('class','rz-skala');
  function n(tag,at){ var e=document.createElementNS(NS,tag); Object.keys(at).forEach(function(k){ e.setAttribute(k,at[k]); }); svg.appendChild(e); return e; }
  n('rect',{x:60,y:0,width:100,height:H,rx:6,fill:'#EEF3F5',stroke:'#B8C4CA','stroke-width':2});
  n('rect',{x:62,y:y(D.volumen),width:96,height:H-y(D.volumen),fill:'#E3DDD0'});
  n('line',{x1:62,x2:158,y1:y(D.volumen),y2:y(D.volumen),stroke:'#B9AE98','stroke-width':2});
  for(var v=lo; v<=hi+1e-9; v+=0.5){
    var lang=Math.abs(v/5-Math.round(v/5))<1e-9;
    n('line',{x1:62,x2:62+(lang?46:22),y1:y(v),y2:y(v),stroke:'#2F3A40','stroke-width':lang?2:1.2});
    if(lang){ var t=n('text',{x:116,y:y(v)+5,'font-size':15,'font-weight':700,fill:'#2F3A40','font-family':'Inter,sans-serif'}); t.textContent=String(v); }
  }
  var e=n('text',{x:150,y:16,'font-size':12,fill:'#5B6470','font-family':'Inter,sans-serif','text-anchor':'end'}); e.textContent='ml';
  return svg;
}

/* ---------- 5 · Wiegen: drei Dinge auf Schiffchen ---------- */
function s4K(){
  B.boot={}; B.kapN=0;
  bilderVorladen([META.waagen.analyse.bild,META.waagen.analyse.bildZu,META.waagen.praezision.bild,LAB+'PCG_LAB_KAPSEL_CLOSED_v001.webp']
    .concat(Object.keys(F.herstellen.bilder).map(function(k){ return F.herstellen.bilder[k]; })));
  R.skip3=R.skip3||{};
  R.skip3[4]=function(){
    zutaten().forEach(function(b){ var v=sollVon(b.id); B.boot[b.id]=v; B.ist[b.id]={masse:v,abgelesen:v,waage:b.id==='fm'?'praezision':'analyse',sitzungen:1}; B.erledigt[b.id]=true; });
    R.fehler=R.fehler.filter(function(f){ return f.st!==5; }); stFertig(4); sMischen(); };
  blattK();
}
function blattK(){
  kopfZeichnen(4); B.ansicht='blatt'; leeren(); hintergrund(META.bilder.bank);
  var k=karte('rz-voll');
  el('p','rz-frage',k,tr(F.wiegen.aufgabe));
  el('h4','rz-h4',k,w('welcheZutat'));
  var liste=el('div','rz-optionen',k);
  zutaten().forEach(function(b){
    var t=b.name+' · '+w('sollIst')+' '+zahl(sollVon(b.id),b.nk)+' g';
    knopf((B.erledigt[b.id]?'✓ ':'')+t,function(){ zutatWaehlen(b.id); },liste,'rz-option'+(B.erledigt[b.id]?' erledigt':''));
  });
  var reihe=el('div','rz-reihe',k);
  /* Weiter, sobald die beiden Pulver uebernommen sind; die Leerkapseln
     darf man vergessen (Fehler leerkapseln, Folge bei der Pruefung). */
  var go=knopf(k3('zumMischen'),wiegenEndeK,reihe,'rz-btn rz-haupt');
  if(!(B.erledigt.hc && B.erledigt.fm)) go.disabled=true;
}
function kapselLegen(){
  if(!aufPfanne('schiff')){ klack(300,0.06); return; }
  var m=zutatDef('kap').stueckMasse;
  B.kapN=(B.kapN||0)+1; B.schiff=Math.round((B.schiff+m)*1e4)/1e4;
  B.ruhigBis=performance.now()+600; klack(1300,0.05); vib(6); waageZeichnen();
}
function kapselNehmen(){
  if(!(B.kapN>0)) return;
  var m=zutatDef('kap').stueckMasse;
  B.kapN--; B.schiff=Math.max(0,Math.round((B.schiff-m)*1e4)/1e4);
  B.ruhigBis=performance.now()+600; klack(1000,0.05); waageZeichnen();
}
function sitzungEndeK(){
  var z=B.zutat;
  if(pulver(z) && !zutatDef(z).kapseln && B.gefaessOffen) fehler('offen',z);
  B.boot[z]=B.schiff;
  B.schiffOrt='bank'; B.zutat=null; B.waage=null; B.fliesst=false; B.gefaessOffen=false; rauschen(0);
  blattK();
}
function wiegenEndeK(){
  if(!B.ist.kap) fehler('leerkapseln');
  zutaten().forEach(function(b){
    var ist=B.ist[b.id]; if(!ist) return;
    var soll=sollVon(b.id), m=B.boot[b.id]||0;
    if(Math.abs(m-soll) > F.wiegen.toleranz*soll) fehler('toleranz',b.id);
  });
  stFertig(4); sMischen();
}

/* ---------- 6 · Mischen in der Fantaschale ---------- */
var MV={};
function sMischen(){
  kopfZeichnen('M'); leeren(); stopSchleifeTicks();
  var H=F.herstellen, BI=H.bilder;
  B.m3=B.m3||{ fm:0, hc:false, hcErst:false, seit:0, phi:-Math.PI/2 };
  var M=B.m3; MV={};
  MV.hg=bildEl(BI.EMPTY,'rz-szene',buehne);
  SV={};
  SV.schatten=el('div','rz-pschatten',buehne);
  SV.pistill=bildEl(META.bilder.pistill,'rz-pistill',buehne);
  SV.pistill.style.width=(META.schale.pistill.w*META.schale.pistill.scale/META.W*100)+'%';
  SV.griff=el('div','rz-griff',buehne);
  SV.griff.style.width=(340/META.W*100)+'%'; SV.griff.style.height=(320/META.H*100)+'%';
  bildEl(META.bilder.rand,'rz-szene rz-rand',buehne);
  MV.ring=el('div','rz-ring',buehne); MV.ring.innerHTML='<svg viewBox="0 0 40 40"><circle class="bg" cx="20" cy="20" r="16"/><circle class="fg" cx="20" cy="20" r="16" stroke-dasharray="100.53" stroke-dashoffset="100.53" transform="rotate(-90 20 20)"/></svg>';
  /* Schiffchen: Fuellmittel links, Hydrocortison rechts */
  function boot(id,x){
    var b=el('div','rz-boot',buehne); setze(b,{x:x,y:1300});
    bildEl(META.bilder.schiff,'rz-boot-s',b); var h=bildEl(META.bilder.haufen,'rz-boot-h',b);
    var et=el('div','rz-boot-et',b,zutatDef(id).name); et.dir='ltr';
    b._h=h; return b;
  }
  MV.fm=boot('fm',230); MV.hc=boot('hc',630);
  var o=META.schale.oeffnung;
  function ueberSchale(x,y){ var dx=(x-o.x/META.W*100)/(o.rx/META.W*100*1.15), dy=(y-(o.y-40)/META.H*100)/(o.ry/META.H*100*1.6); return dx*dx+dy*dy<=1; }
  pZiehbar(MV.fm,{ darf:function(){ return M.fm<4; }, abwurf:function(x,y){ if(!ueberSchale(x,y)) return false; fmDazu(); return false; } });
  pZiehbar(MV.hc,{ darf:function(){ return !M.hc; }, abwurf:function(x,y){ if(!ueberSchale(x,y)) return false; hcDazu(); return true; } });
  function fmDazu(){
    M.fm++; M.seit=0; rauschen(0.14,2600); setTimeout(function(){ rauschen(0); },380); vib(15); malen();
  }
  function hcDazu(){
    if(M.fm===0){ M.hcErst=true; fehler('sandwich'); }   /* still: Wirkstoff auf die leere Schale */
    M.hc=true; M.seit=0; MV.hc.style.display='none'; rauschen(0.14,2600); setTimeout(function(){ rauschen(0); },380); vib(15); malen();
  }
  function noetig(){ var U=H.umdrehungen; return (U[Math.min(U.length-1,Math.max(0,M.fm-2))])*2*Math.PI; }
  function zaehlt(){ return M.hc && M.fm>=2; }
  function gemischt(){ return zaehlt() && M.seit>=noetig()-1e-6; }
  function bild(){
    if(zaehlt()) return gemischt()? 'MIXED' : 'COVERED';
    if(M.hc && M.fm===1) return M.hcErst? 'LAYER' : 'API';
    if(M.hc) return 'NUR_WIRKSTOFF';
    return M.fm>=1? 'LAYER' : 'EMPTY';
  }
  var leiste=el('div','rz-leiste',buehne); el('span',null,leiste);
  var weiter=knopf(w('weiter'),function(){ stFertig('M'); sFuellen(); },leiste,'rz-btn rz-haupt'); weiter.style.display='none';
  function malen(){
    var b=bild(); if(MV.hg.dataset.k!==b){ MV.hg.src=BI[b]; MV.hg.dataset.k=b; }
    var aktiv=M.fm>0||M.hc;
    SV.pistill.style.display=SV.schatten.style.display=aktiv?'block':'none';
    SV.griff.style.display=aktiv && !MV.greift?'block':'none';
    B.phi=M.phi; pistillMalen();
    var rf=zaehlt()? Math.min(1,M.seit/noetig()) : 0;
    MV.ring.querySelector('.fg').setAttribute('stroke-dashoffset',(100.53*(1-rf)).toFixed(2));
    MV.ring.style.display=zaehlt()?'block':'none';
    var rest=4-M.fm, H2=MV.fm._h;
    if(rest<=0) MV.fm.style.display='none'; else H2.style.width=(40+60*rest/4)+'%';
    var fertig=M.fm>=4 && M.hc && gemischt();
    weiter.style.display=fertig?'inline-block':'none';
    var t = fertig? k3('mFertig') : (aktiv && (zaehlt() && !gemischt())? k3('mPistill') : k3('mSchiff'));
    tippEl(t+(M.fm<4 && !fertig? ' · '+k3('mRest').replace('{n}',String(4-M.fm)) : ''));
  }
  /* Pistill: wie REZ_01, ohne Kartenblatt */
  buehne.addEventListener('pointerdown',function(ev){
    if(!(M.fm>0||M.hc)) return;
    var p=inBild(ev), g=griffPunkt(M.phi);
    if(Math.abs(p.x-g.x)<=170 && p.y>=g.y-120 && p.y<=g.y+200){
      tonAn(); MV.greift=true; MV.id=ev.pointerId; MV.letzt=neuerWinkel(p); fang(ev);
    }
  },{passive:false});
  buehne.addEventListener('pointermove',function(ev){
    if(!MV.greift||ev.pointerId!==MV.id) return;
    var neu=neuerWinkel(inBild(ev)), d=neu-MV.letzt;
    while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI; MV.letzt=neu;
    M.phi+=d; if(zaehlt()) M.seit+=Math.abs(d);
    var st=Math.floor(M.seit/(Math.PI/2)); if(st!==MV.rast){ MV.rast=st; vib(6); }
    rauschen(0.18,1100); malen(); ev.preventDefault();
  },{passive:false});
  function los(ev){ if(ev.pointerId!==MV.id) return; MV.greift=false; MV.id=null; rauschen(0); malen(); }
  buehne.addEventListener('pointerup',los); buehne.addEventListener('pointercancel',los);
  malen();
  R.skip3=R.skip3||{};
  R.skip3.M=function(){ M.fm=4; M.hc=true; M.hcErst=false; M.seit=99; R.fehler=R.fehler.filter(function(f){ return f.st!==6; }); stFertig('M'); sFuellen(); };
  /* Pruefhilfe (jsdom/Playwright): Schritte ohne Gesten */
  MV.t={ fm:fmDazu, hc:hcDazu, drehen:function(n){ if(zaehlt()) M.seit+=n*2*Math.PI; M.phi+=n*2*Math.PI; malen(); }, M:M };
}

/* ---------- 7 · Kapselfuellgeraet ---------- */
var KV={};
function sFuellen(){
  kopfZeichnen('K'); leeren(); stopSchleifeTicks();
  var FU=F.fuellen, G=FU.gitter, BI=FU.bilder;
  var S={ phase:'laden', klemme:[0,0], striche:0, nach:0, klopf:0, geklopft:false, druck:false, sauber:false, zu:false };
  KV={ S:S };
  var hg=bildEl(LAB+BI.EMPTY,'rz-szene',buehne); KV.hg=hg;
  function bild(k){ hg.src=LAB+BI[k]; hg.dataset.k=k; }
  var weg=[];   /* Elemente der aktuellen Phase */
  function aufraeumen(){ weg.forEach(function(e){ e.remove(); }); weg=[]; }
  function tipp(k){ tippEl(k3(k)); }
  function phase(p){ S.phase=p; aufraeumen(); PH[p](); }
  var PH={};
  PH.laden=function(){
    tipp('kLaden'); weg.push(pZone(G.x0,G.x1,G.y0,G.y1,true));
    var b=el('div','rz-kapbeutel',buehne); pSetze(b,22,86); weg.push(b);
    for(var i=0;i<5;i++) bildEl(LAB+'PCG_LAB_KAPSEL_CLOSED_v001.webp',null,b);
    var et=el('div','rz-boot-et',b,k3('kKapseln'));
    pZiehbar(b,{abwurf:function(x,y){ if(x<G.x0-4||x>G.x1+4||y<G.y0-4||y>G.y1+4) return false;
      klack(700,0.08); vib(10); bild('LOADED'); phase('klemmen'); return true; }});
  };
  function knoepfe(fertig){
    var fertigN=0;
    FU.griffe.forEach(function(g,i){
      var z=pZone(g.x-9,g.x+9,g.y-5,g.y+5); weg.push(z);
      var f=pFeld(g.x-12,g.x+12,g.y-7,g.y+7); weg.push(f);
      var mk=el('div','rz-zaehler',buehne,'↻'); pSetze(mk,g.x,g.y-8); weg.push(mk);
      var summe=0, ok=false;
      function gedreht(){ if(ok) return; ok=true; mk.textContent='✓'; mk.classList.add('ok'); z.remove(); klack(600,0.1); vib(15);
        if(++fertigN===2) setTimeout(fertig,250); }
      pDrehung(f,{x:g.x,y:g.y},{ dreh:function(d){ summe+=d; if(Math.abs(summe)>=Math.PI) gedreht(); } });
      /* 08.12.2026 (Ammar: einfacher): Antippen genuegt */
      f.addEventListener('click',function(){ tonAn(); mk.classList.add('dreht'); gedreht(); });
    });
  }
  PH.klemmen=function(){ tipp('kKlemmen'); knoepfe(function(){ phase('oeffnen'); }); };
  PH.oeffnen=function(){
    tipp('kOeffnen'); var z=pZone(G.x0,G.x1,G.y0,G.y1,true); weg.push(z);
    var f=pFeld(G.x0,G.x1,G.y0,G.y1); weg.push(f); wisch(f,function(dx,dy){ if(dy<-8){ klack(500,0.1); vib(10); bild('OPEN'); phase('schuetten'); return true; } });
  };
  PH.schuetten=function(){
    tipp('kSchuetten'); weg.push(pZone(G.x0,G.x1,G.y0,G.y1,true));
    var s=bildEl(META.bilder.schaleKlein,'rz-r',buehne); pSetze(s,78,86,24); weg.push(s);
    pZiehbar(s,{abwurf:function(x,y){ if(x<G.x0-6||x>G.x1+6||y<G.y0-8||y>G.y1+6) return false;
      /* 08.12.2026: sichtbar ausschuetten. Schale kippt ueber der Platte,
         das Pulverbild blendet ueber 0,9 s ein. */
      pSetze(s,(G.x0+G.x1)/2,G.y0+4,24); s.classList.add('rz-kippt'); s.style.pointerEvents='none';
      var ov=bildEl(LAB+BI.RIDGES,'rz-szene rz-einblenden',buehne); weg.push(ov);
      rauschen(0.16,2600); setTimeout(function(){ rauschen(0); },800); vib(15);
      setTimeout(function(){ bild('RIDGES'); phase('streichen'); },950); return true; }});
  };
  PH.streichen=function(){
    tipp('kStreichen');
    /* Abstreifer: grauer Kunststoffstreifen (keine blaue Karte) */
    var a=el('div','rz-abstreifer',buehne); pSetze(a,50,84); weg.push(a);
    el('div','rz-pulverwelle',a);
    aufdeckenBauen();
    var aet=el('div','rz-rlabel',buehne,k3('kAbstreifer')); pSetze(aet,50,86.5); weg.push(aet);
    abstreiferGeste(a);
    /* Kante vorn: aufklopfen */
    var K=FU.kante, kf=pFeld(K.x0,K.x1,K.y0,K.y1); weg.push(kf); kf.style.pointerEvents='auto'; kf.style.cursor='pointer';
    kf.addEventListener('pointerdown',function(ev){ tonAn(); ev.preventDefault();
      klack(90,0.16,'triangle'); rauschen(0.2,500); setTimeout(function(){ rauschen(0); },90); vib([30,20,30]);
      hg.classList.remove('rz-klopf'); void hg.offsetWidth; hg.classList.add('rz-klopf');
      if(S.striche>=FU.mindestStriche){ S.klopf++; if(S.klopf>=FU.klopfen && !S.geklopft){ S.geklopft=true; S.nach=0; S.sauber=false; if(hg.dataset.k!=='SPREAD') bild('SPREAD'); aufdecken({x:-99,y:-99}); } } });
    /* Deckel nach unten: schliessen */
    var D=FU.deckel, df=pFeld(D.x0,D.x1,D.y0,D.y1); weg.push(df);
    wisch(df,function(dx,dy){ if(dy>8){ schliessen(); return true; } });
  };
  /* 08.12.2026 (Ammar: das Abstreifen muss man sehen): Raster aus Kacheln
     ueber der Lochplatte. Jede Kachel zeigt den naechsten Zustand
     (SPREAD, dann FILLED oder UNEVEN) und wird sichtbar, sobald der
     Abstreifer darueber faehrt. Gezaehlt wird weiter ueber strich(). */
  var KA=null;
  function zielBild(){ return (S.striche<FU.mindestStriche)? 'SPREAD' : ((S.druck||!S.geklopft)? 'UNEVEN':'FILLED'); }
  function aufdeckenBauen(){
    if(KA) KA.box.remove();
    var nx=12, ny=8, bw=G.x1-G.x0, bh=G.y1-G.y0, box=el('div','rz-aufdecken',buehne);
    box.style.left=G.x0+'%'; box.style.top=G.y0+'%'; box.style.width=bw+'%'; box.style.height=bh+'%';
    KA={box:box, ziel:zielBild(), k:[]};
    for(var j=0;j<ny;j++) for(var i=0;i<nx;i++){
      var t=el('div','rz-kachel',box); t.style.left=(i*100/nx)+'%'; t.style.top=(j*100/ny)+'%'; t.style.width=(100/nx+0.3)+'%'; t.style.height=(100/ny+0.3)+'%';
      var im=el('img',null,t); im.alt=''; im.draggable=false; im.src=LAB+BI[KA.ziel];
      /* Kachel-Ausschnitt: Bild in voller Buehnengroesse, verschoben */
      var tw=bw/nx, th=bh/ny, tx=G.x0+i*tw, ty=G.y0+j*th;
      im.style.width=(10000/tw)+'%'; im.style.height=(10000/th)+'%'; im.style.left=(-tx*100/tw)+'%'; im.style.top=(-ty*100/th)+'%';
      KA.k.push({el:t, img:im, x:tx+tw/2, y:ty+th/2});
    }
    weg.push(box);
  }
  function aufdecken(p){
    if(!KA) return;
    var z=zielBild();
    if(z!==KA.ziel){ KA.ziel=z; KA.k.forEach(function(c){ c.el.classList.remove('an'); c.img.src=LAB+BI[z]; }); }
    if(S.sauber || hg.dataset.k===z) return;   /* Zustand schon erreicht */
    KA.k.forEach(function(c){ if(Math.abs(c.x-p.x)<=15 && Math.abs(c.y-p.y)<=3.2) c.el.classList.add('an'); });
  }
  function strich(){
    S.striche++; klack(700+S.striche*20,0.04); rauschen(0.12,1800); setTimeout(function(){ rauschen(0); },120);
    if(S.striche===FU.mindestStriche){ bild('SPREAD'); if(KA){ KA.ziel=zielBild(); KA.k.forEach(function(c){ c.el.classList.remove('an'); c.img.src=LAB+BI[KA.ziel]; }); } return; }
    if(S.striche>FU.mindestStriche){ S.nach++;
      if(S.nach>=FU.nachStriche && !S.sauber){ S.sauber=true; bild((S.druck||!S.geklopft)? 'UNEVEN' : 'FILLED'); if(KA) KA.k.forEach(function(c){ c.el.classList.remove('an'); }); } }
  }
  function abstreiferGeste(a){
    a.style.pointerEvents='auto'; a.style.touchAction='none';
    var ab=null, heim={x:50,y:84}, weg2=0, letzt=null, ruhe=0, tick=null;
    a.addEventListener('pointerdown',function(ev){ tonAn(); ab=ev.pointerId; try{ a.setPointerCapture(ab); }catch(e){} letzt=pz(ev); weg2=0; ruhe=performance.now(); ev.preventDefault();
      clearInterval(tick); tick=setInterval(function(){
        /* Druck: der Abstreifer ruht laenger als druckMs auf dem Gitter */
        if(ab==null||!letzt) return; var auf=letzt.x>=G.x0&&letzt.x<=G.x1&&letzt.y>=G.y0&&letzt.y<=G.y1;
        if(auf && performance.now()-ruhe>FU.druckMs && !S.druck){ S.druck=true; fehler('druck'); }
      },100); });
    a.addEventListener('pointermove',function(ev){ if(ev.pointerId!==ab) return; var p=pz(ev);
      var d=Math.hypot(p.x-letzt.x,(p.y-letzt.y)*0.56);
      if(d>0.8) ruhe=performance.now();
      var auf=p.x>=G.x0&&p.x<=G.x1&&p.y>=G.y0-2&&p.y<=G.y1+2;
      a.classList.toggle('auf',auf);
      if(auf){ aufdecken(p); weg2+=d; if(weg2>=22){ weg2=0; strich(); } }
      letzt=p; pSetze(a,p.x,p.y); ev.preventDefault(); });
    function los(ev){ if(ev.pointerId!==ab) return; ab=null; clearInterval(tick); a.classList.remove('auf'); pSetze(a,heim.x,heim.y); }
    a.addEventListener('pointerup',los); a.addEventListener('pointercancel',los);
    KV.strich=strich;
  }
  function schliessen(){
    if(S.zu) return; S.zu=true;
    if(!S.sauber) fehler('rest');
    if(!S.geklopft) fehler('klopfen');
    klack(400,0.12); vib(15); bild('CLOSED'); phase('druecken');
  }
  PH.druecken=function(){
    tipp('kDruecken'); var z=pZone(G.x0,G.x1,G.y0,G.y1,true); weg.push(z);
    var f=pFeld(G.x0,G.x1,G.y0,G.y1); weg.push(f); f.style.pointerEvents='auto';
    f.addEventListener('pointerdown',function(ev){ tonAn(); ev.preventDefault(); klack(200,0.15); vib(25); phase('loesen'); });
  };
  PH.loesen=function(){ tipp('kLoesen'); knoepfe(function(){ phase('ausstossen'); }); };
  PH.ausstossen=function(){
    tipp('kAusstossen'); var z=pZone(30,70,64,78,true); weg.push(z);
    var f=pFeld(25,75,62,82); weg.push(f); wisch(f,function(dx,dy){ if(dy<-6){ klack(800,0.1); vib(15); bild('EJECTED'); phase('umfuellen'); return true; } });
  };
  PH.umfuellen=function(){
    tippEl(''); var l=el('div','rz-leiste',buehne); weg.push(l); el('span',null,l);
    knopf(k3('kUmfuellen'),function(){ rauschen(0.1,2200); setTimeout(function(){ rauschen(0); },300); stFertig('K'); sPruefenK(); },l,'rz-btn rz-haupt');
  };
  /* Wischgeste auf einem Feld: fn(dx,dy) in Prozent, true = erledigt */
  function wisch(f,fn){
    f.style.pointerEvents='auto'; f.style.touchAction='none';
    var st=null, ab=null;
    f.addEventListener('pointerdown',function(ev){ tonAn(); ab=ev.pointerId; st=pz(ev); try{ f.setPointerCapture(ab); }catch(e){} ev.preventDefault(); });
    f.addEventListener('pointermove',function(ev){ if(ev.pointerId!==ab||!st) return; var p=pz(ev);
      if(fn(p.x-st.x,p.y-st.y)){ st=null; ab=null; } ev.preventDefault(); });
    f.addEventListener('pointerup',function(){ st=null; ab=null; });
  }
  phase('laden');
  KV.t={ phase:function(){ return S.phase; }, weiter:function(){ var p=S.phase;
      if(p==='laden'){ bild('LOADED'); phase('klemmen'); } else if(p==='klemmen'){ phase('oeffnen'); } else if(p==='oeffnen'){ bild('OPEN'); phase('schuetten'); }
      else if(p==='schuetten'){ bild('RIDGES'); phase('streichen'); } else if(p==='druecken'){ phase('loesen'); } else if(p==='loesen'){ phase('ausstossen'); }
      else if(p==='ausstossen'){ bild('EJECTED'); phase('umfuellen'); } },
    strich:function(){ strich(); }, klopfen:function(){ if(S.striche>=FU.mindestStriche){ S.klopf++; if(S.klopf>=FU.klopfen && !S.geklopft){ S.geklopft=true; S.nach=0; S.sauber=false; } } },
    druck:function(){ if(!S.druck){ S.druck=true; fehler('druck'); } }, schliessen:schliessen, S:S, bild:function(){ return hg.dataset.k; } };
  R.skip3=R.skip3||{};
  R.skip3.K=function(){ R.fehler=R.fehler.filter(function(f){ return f.st!==7; }); stFertig('K'); sPruefenK(); };
}

/* ---------- 8 · Pruefen: Gleichfoermigkeit der Masse, Masseverlust ---------- */
function zufall(seed){ var x=seed||1; return function(){ x=(x*16807)%2147483647; return (x-1)/2147483646; }; }
function pruefDaten(){
  var P=F.pruefen, n=P.stichprobe, rnd=zufall(20261207);
  var ansatz=(B&&B.boot? (B.boot.hc||0)+(B.boot.fm||0) : 0) || (zutatDef('hc').korr+zutatDef('fm').korr);
  var verlust= hatFehler('rest')? P.verlust.rest : P.verlust.normal;
  var inhalt60=ansatz*(1-verlust), nenn=inhalt60/F.kapseln.anzahl*1000;   /* mg je Kapsel */
  var ungleich=hatFehler('druck')||hatFehler('klopfen');
  var f=[]; for(var i=0;i<n;i++) f.push(1+(rnd()*2-1)*0.04);
  if(ungleich){
    /* fuenf leichte Kapseln, -12 bis -18 % gegen den Mittelwert der Stichprobe */
    var idx=[2,6,9,13,17], soll=idx.map(function(){ return -0.12-rnd()*0.06; });
    for(var it=0;it<6;it++){
      var mN=f.filter(function(_,i){ return idx.indexOf(i)<0; }).reduce(function(a,b){ return a+b; },0);
      var mL=idx.reduce(function(a,i){ return a+f[i]; },0), mean=(mN+mL)/n;
      idx.forEach(function(i,j){ f[i]=mean*(1+soll[j]); });
    }
  }
  var inhalt=f.map(function(x){ return Math.round(nenn*x*10)/10; });
  var mittel=inhalt.reduce(function(a,b){ return a+b; },0)/n;
  var aus=inhalt.filter(function(v){ return Math.abs(v-mittel)>P.grenze*mittel+1e-9; }).length;
  var leer=P.leerMg;
  return { ansatz:ansatz, inhalt60:inhalt60, verlust:verlust, inhalt:inhalt, brutto:inhalt.map(function(v){ return Math.round((v+leer)*10)/10; }),
           mittel:mittel, aus:aus, leer:leer, leerBekannt:!!(B&&B.ist&&B.ist.kap) };
}
function sPruefenK(){
  kopfZeichnen('P'); leeren(); hintergrund(META.bilder.bank);
  var P=F.pruefen, d=pruefDaten(); R.pruefDaten=d;
  var k=karte('rz-voll rz-papier');
  el('p','rz-frage',k,tr(P.frage));
  var t=el('div','rz-prueftab',k);
  /* Zeile: Text in der Sprache, Zahlen immer links nach rechts (bdi) */
  function zeile(teile,cls){ var z=el('div','rz-pz'+(cls?' '+cls:''),t);
    teile.forEach(function(x){ if(typeof x==='string') z.appendChild(document.createTextNode(x)); else { var b=el('bdi',null,z,x.n); b.dir='ltr'; } }); return z; }
  function gitter(werte){ var g=el('div','rz-pgitter',t); g.dir='ltr';
    werte.forEach(function(v,i){ var c=el('div',null,g); el('small',null,c,String(i+1)); el('span',null,c,z3(v,1)); }); }
  if(d.leerBekannt){
    zeile([k3('pLeer')+': ',{n:z3(d.leer,1)+' mg'},' (10 × = ',{n:z3(d.leer*10/1000,3)+' g'},')']);
    zeile([k3('pNetto')+' (mg)']);
    gitter(d.inhalt);
    zeile([k3('pMittel')+': ',{n:z3(d.mittel,1)+' mg'}]);
    zeile([k3('pGrenzen')+' ',{n:'±10 %'},': ',{n:z3(d.mittel*0.9,1)+' – '+z3(d.mittel*1.1,1)+' mg'}]);
  } else {
    zeile([k3('pLeerFehlt')],'rz-abw');
    zeile([k3('pBrutto')+' (mg)']);
    gitter(d.brutto);
  }
  zeile([k3('pAnsatz')+': ',{n:z3(d.ansatz,2)+' g'}]);
  zeile([k3('pInhalt60')+': ',{n:z3(d.inhalt60,2)+' g'}]);
  zeile([k3('pVerlust')+': ',{n:z3(d.verlust*100,1)+' %'}]);
  var liste=el('div','rz-optionen',k), fertig=false;
  var ungleich=d.aus>P.maxAusreisser, verl=d.verlust>P.verlustMax;
  P.antworten.forEach(function(a){
    knopf(tr(a),function(){
      if(fertig) return; fertig=true; R.pruefung=a.id; klack(700,0.1);
      liste.querySelectorAll('button').forEach(function(x){ x.disabled=true; });
      var richtig = !d.leerBekannt? false :
        (a.id==='ok'? (!ungleich && !verl) : (a.id==='abweichung'? ungleich : verl));
      if(!richtig) fehler('pruefung');
      stFertig('P'); setTimeout(s7Protokoll,300);
    },liste,'rz-option');
  });
  R.skip3=R.skip3||{};
  R.skip3.P=function(){ R.fehler=R.fehler.filter(function(f){ return f.st!==8; }); R.pruefung='uebersprungen'; stFertig('P'); s7Protokoll(); };
}

/* ---------- Protokoll REZ_03 ---------- */
function s7ProtokollK(){
  stopSchleifeTicks(); kopfZeichnen(7); leeren(); hintergrund(META.bilder.bank);
  var k=karte('rz-voll rz-papier rz-protokoll'); k.dir='ltr';
  el('h3','rz-doc-titel',k,'Herstellungsprotokoll');
  var kopfZ=el('div','rz-doc-zeile',k);
  kopfZ.innerHTML='<span>'+esc(F.protokoll.titel)+'</span><span>Charge '+esc(ersetzen(F.protokoll.charge))+'</span>';
  function zeile(txt,abw){ var z=el('div','rz-doc-zeile',k); el('span',abw?'rz-abw':null,z,txt); return z; }
  zeile('Schüttdichte Füllmittel: '+z3(R.dMasse||0,2)+' g / '+z3(R.dVol||0,1)+' ml = '+z3(R.dichte||0,3)+' g/ml', hatFehler('ablesen')||hatFehler('dichte'));
  var tab=el('table','rz-tab',k);
  tab.innerHTML='<thead><tr><th>Bestand­teil</th><th>Soll</th><th>Ist</th><th>Waage</th></tr></thead>'; tab.classList.add('rz-tab4');
  var tb=el('tbody',null,tab);
  zutaten().forEach(function(b){
    var ist=B&&B.ist[b.id], tr_=el('tr',null,tb);
    var rechenF=fehlerBei(4,b.id), wiegeF=fehlerBei(5,b.id)||(b.id==='kap'&&hatFehler('leerkapseln'));
    var masse=ist? (B.boot[b.id]!=null? B.boot[b.id] : ist.masse) : null;
    var zellen=[b.name, R.werte[b.id]!=null? zahl(R.werte[b.id],b.nk) : '—', masse!=null? zahl(masse,b.nk) : '—',
      ist? (ist.waage==='analyse'?'Analysen­waage':'Präzisions­waage') : '—'];
    zellen.forEach(function(z,i){ var td=el('td',null,tr_,z);
      if((i===1 && rechenF) || ((i===2||i===3) && wiegeF)) td.className='rz-abw'; });
  });
  var M=B.m3||{};
  zeile('Mischen: Fantaschale, Pistill · '+(M.hcErst? 'Hydrocortison auf die leere Schale' : 'Füllmittel · Hydrocortison · Füllmittel')+' · Rest in 2 Portionen', hatFehler('sandwich'));
  var S=(KV&&KV.S)||{};
  zeile('Kapselfüllgerät: '+(S.druck?'mit Druck eingestrichen':'ohne Druck eingestrichen')+' · '+(S.geklopft?'aufgeklopft':'nicht aufgeklopft')+' · '+(S.sauber?'Platte sauber':'Pulverrest auf der Platte'),
    hatFehler('druck')||hatFehler('klopfen')||hatFehler('rest'));
  var d=R.pruefDaten, pr=d? ('20 Kapseln · '+(d.leerBekannt? 'außerhalb ±10 %: '+d.aus : 'Leerkapselgewicht fehlt')+' · Masseverlust '+z3(d.verlust*100,1)+' %') :
    (R.pruefung==='uebersprungen'? '20 Kapseln · außerhalb ±10 %: 0'+uebVermerk() : '—');
  var gz=zeile('Prüfung: '+pr, fehlerBei(8,null)||hatFehler('leerkapseln'));
  el('span',null,gz,datum(new Date()));
  var leiste=el('div','rz-reihe',k);
  knopf(w('weiter'),s7Etikett,leiste,'rz-btn rz-haupt');
  R.s7Loesen=s7Etikett;
}

/* ---------- Punkte REZ_03: zehn Stationen ---------- */
function stationsPunkte3(){
  var P=F.punkte, a=META.abzug, o={};
  function minus(st,basis){ var s=basis; R.fehler.forEach(function(f){ if(f.st===st) s-=(f.art==='leicht'?a.leicht:a.voll); }); return Math.max(0,s); }
  o[1]=R.p1; o[2]=R.p2;
  o[3]=minus(3,P.dichte); o[4]=minus(4,P.rechnen); o[5]=minus(5,P.wiegen);
  o[6]=minus(6,P.herstellen); o[7]=minus(7,P.fuellen);
  /* Ohne Leerkapselgewicht ist die richtige Antwort nicht moeglich (Brief §6) */
  o[8]=hatFehler('leerkapseln')? 0 : minus(8,P.pruefen);
  o[9]=minus(9,P.etikett); o[10]=R.p8;
  if(R.beendet){ for(var m=2;m<=10;m++) o[m]=0; }
  for(var n=1;n<=10;n++) if(uebersprungenAnz(n)) o[n]=0;
  /* Stationen, die nicht erreicht wurden, zaehlen nicht */
  ['D',3,4,'M','K','P',7].forEach(function(x){ if(!R.fertig[x] && !R.uebersprungen[x] && !R.beendet) o[anzNr(x)]=0; });
  return o;
}

/* =====================================================================
   REZ_05 · STERILE AUGENTROPFEN (18.12.2026, Technik)
   Brief REZ_05_TECHNIK_KOMPLETT.md §1-§12. Zehn Stationen zu je 20:
   1 Rezept · 2 Plausi · A Arzt · 3 Rechnen · H Hygiene · 4 Lösen ·
   F Filtrieren · P Filtertest · 7 Etikett (+ Faltschachtel) · 8 Freigabe
   (V = Vier-Augen-Frage, G = Gespräch mit dem Großvater, beide Station 10).
   Neu gebaut mit vorhandenen Bausteinen (Szene, Karte, frageStation,
   pZiehbar, pDrehung, Waagenbild, Tropfton): Hygiene, Wiegen in das
   tarierte Becherglas, Rühren, Filtrieren, Blasendrucktest, Schachtel.
   Wie bisher: keine Meldung an der Werkbank, Fehler still notiert, die
   Folge zeigt sich bei Filtertest und Freigabe. Tempo zählt nur beim
   Filtrieren (Membran reißt bei zu hohem Druck).
===================================================================== */
var ST5=[['Rezept','Prescription','الوصفة'],['Plausibilität','Plausibility check','المعقولية'],['Arzt','Doctor','الطبيب'],
  ['Rechnen','Calculation','الحساب'],['Hygiene','Hygiene','النظافة (Hygiene)'],['Lösen','Dissolving','الإذابة'],
  ['Filtrieren','Filtration','الترشيح'],['Filtertest','Filter test','فحص الفلتر'],['Etikett','Label','الملصق'],['Freigabe','Release','قرار الصرف']];
var T5={ /* TECHNIK: Hinweise der Oberflaeche */
  notiert:['Notiert','Noted','سُجّل'],
  tZonen:['Antippen wählt aus, nochmal antippen hebt auf. Dann „Fertig“.','Tap to select, tap again to unselect. Then “Done”.','أنقر لأختار، وأنقر مرة ثانية لألغي. ثم «انتهيت».'],
  tBecher:['Becherglas auf die Waagschale ziehen','Drag the beaker onto the weighing pan','أسحب الكأس إلى كفة الميزان'],
  tTara:['Tara drücken, dann einwiegen','Press Tare, then weigh in','أضغط تصفير (Tara)، ثم أبدأ الوزن'],
  tFlasche:['Flasche über das Becherglas ziehen','Drag the bottle over the beaker','أسحب القارورة فوق الكأس'],
  tWasser:['Halten = Strahl · Tippen = ein Tropfen','Hold = stream · tap = one drop','اضغط باستمرار = سكب · اضغط مرة = قطرة'],
  tPlus:['+ tippen = Spur · halten = schneller','Tap + = a trace · hold = faster','اضغط + مرة = كمية صغيرة · اضغط باستمرار = أسرع'],
  ziel:['Anzeige bis {v} g','Reading up to {v} g','حتى تُظهر الشاشة {v} g'],
  zumRuehren:['Zum Rühren','To stirring','إلى التحريك'],
  tRuehren:['Mit dem Finger im Becherglas kreisen','Circle your finger inside the beaker','أحرّك إصبعي دائرياً داخل الكأس'],
  tAufziehen:['Becherglas antippen: Lösung in die Spritze ziehen','Tap the beaker: draw the solution into the syringe','أنقر على الكأس لأسحب المحلول بالمحقنة'],
  tFilter:['Sterilfilter auf die Spritze ziehen','Drag the sterile filter onto the syringe','أسحب الفلتر المعقَّم (Sterilfilter) إلى المحقنة'],
  tDruecken:['Kolben nach unten ziehen · langsam und gleichmäßig','Pull the plunger down · slowly and evenly','أسحب المكبس إلى أسفل · ببطء وبضغط ثابت'],
  tVerschluss:['Erst den Tropfeinsatz, dann die Kappe antippen','Tap the dropper insert first, then the cap','أنقر على القطّارة أولاً، ثم على الغطاء'],
  tSchachtel:['Flasche in die Faltschachtel ziehen','Drag the bottle into the folding box','أسحب القارورة إلى العلبة الكرتونية (Faltschachtel)']
};
function t5(k){ var i=(state.lang==='en')?1:(state.lang==='ar'?2:0); return T5[k][i]; }
function steril(){ return !!(F && F.geraet==='steril'); }
var NR5={0:0,1:1,2:2,A:3,3:4,H:5,4:6,F:7,P:8,7:9,8:10,V:10,G:10};
function nach3(){ if(steril()) return sHygiene5(); s4(); }
function nachEtikett(){ if(steril()) return sSchachtel5(); s7Freigabe(); }
function neutral(zone,text,weiter){
  zone.innerHTML=''; var b=el('div','rz-fbk rz-neutral',zone); el('h5',null,b,t5('notiert')); if(text) el('p',null,b,text);
  knopf(w('weiter'),weiter,zone,'rz-btn rz-haupt'); try{ zone.scrollIntoView({block:'nearest',behavior:'smooth'}); }catch(e){}
}
/* Zwei gestapelte Szenen, Wechsel mit Überblendung */
function szene5(src){
  var a=bildEl(src,'rz-szene rz-s5',buehne), b=bildEl(src,'rz-szene rz-s5',buehne); b.style.opacity='0';
  var o={ a:a, b:b, src:src, zu:function(neu,ms){ if(neu===o.src) return; o.src=neu; b.style.transition='opacity '+(ms||250)+'ms'; b.src=neu; b.style.opacity='1';
    setTimeout(function(){ a.src=neu; b.style.transition='none'; b.style.opacity='0'; },(ms||250)+40); } };
  return o;
}
function prozZone(z){ return pZone(z.x0,z.x1,z.y0,z.y1,true); }
function prozFeld(z){ return pFeld(z.x0,z.x1,z.y0,z.y1); }
function inZ(p,z){ return p.x>=z.x0 && p.x<=z.x1 && p.y>=z.y0 && p.y<=z.y1; }

/* ---------- Wege b, c: Werkbank ohne Arzt und ohne Rechnen ---------- */
function falschStart5(){
  R.werte={}; zutaten().forEach(function(b){ R.werte[b.id]=richtigerWert(b); });
  R.fertig.A=true; R.fertig[3]=true;
  sHygiene5();
}
function sArzt5(){
  frageStation('A',F.szenen.telefon,F.arzt,'arztVorschlag','arzt',function(p){ R.pA=p; },function(){
    kopfZeichnen('A'); leeren(); hintergrund(F.szenen.telefon);
    var k=karte('rz-unten'); el('p','rz-text',k,tr(F.arzt.vermerk));
    knopf(w('weiter'),s3,k,'rz-btn rz-haupt');
  },F.arzt.antwort);
}

/* ---------- H · Hygiene (Brief §4) ---------- */
function sHygiene5(){
  kopfZeichnen('H'); leeren(); hintergrund(F.szenen.ausruestung);
  var H=F.hygiene, gew={}, fertig=false;
  tippEl(tr(H.aufgabe));
  H.zonen.forEach(function(z){
    var e=el('button','rz-hzone',buehne); e.type='button';
    e.style.left=z.x0+'%'; e.style.top=z.y0+'%'; e.style.width=(z.x1-z.x0)+'%'; e.style.height=(z.y1-z.y0)+'%';
    e.setAttribute('aria-label',tr(z.name)); e.dataset.id=z.id;
    e.addEventListener('click',function(){ if(fertig) return; tonAn(); gew[z.id]=!gew[z.id]; e.classList.toggle('an',!!gew[z.id]); klack(gew[z.id]?800:400,0.05); });
  });
  var k=karte('rz-unten'); el('p','rz-klein',k,t5('tZonen'));
  var fb=el('div','rz-fb',k);
  var ok=knopf(w('fertig'),function(){
    if(fertig) return; fertig=true; ok.remove();
    var fehlt=false, falsch=false;
    H.zonen.forEach(function(z){ if(z.richtig && !gew[z.id]) fehlt=true; if(!z.richtig && gew[z.id]) falsch=true; });
    if(fehlt) fehler('schutzFehlt',null); if(falsch) fehler('tuch',null);
    klack(700,0.08);
    neutral(fb,tr(H.erkl),sHygieneFrage5);
  },k,'rz-btn rz-haupt');
  R.skip5=R.skip5||{};
  R.skip5.H=function(){ fertig=true; stFertig('H'); s4S(); };
  R.hygWaehlen=function(ids){ ids.forEach(function(id){ var e=buehne.querySelector('.rz-hzone[data-id="'+id+'"]'); if(e) e.click(); }); ok.click(); };
}
function sHygieneFrage5(){
  kopfZeichnen('H'); leeren(); hintergrund(F.szenen.hygiene);
  var D=F.hygieneFrage, k=karte('rz-unten');
  el('p','rz-frage',k,tr(D.frage));
  var liste=el('div','rz-optionen',k), fb=el('div','rz-fb',k), fertig=false;
  mischen(D.optionen.slice()).forEach(function(o){
    var b=knopf(tr(o.text),function(){
      if(fertig) return; fertig=true;
      liste.querySelectorAll('button').forEach(function(x){ x.disabled=true; }); b.classList.add('gewaehlt');
      if(!o.richtig) fehler('spruehen',null);
      klack(700,0.08); stFertig('H');
      neutral(fb,tr(D.erkl),s4S);
    },liste,'rz-option');
  });
}

/* ---------- 4 · Lösen: Wiegen in das tarierte Becherglas (Brief §5a) ---------- */
var W5=null, WV5={};
function s4S(){
  var Wg=F.wiegen;
  W5={ aufPfanne:false, tara:0, taraGesetzt:false, tuerZu:false, inhalt:{atr:0,nacl:0,bac:0,wfi:0}, ist:{}, ok:{},
       zutat:null, ruhigBis:0, gefaessOffen:false, spatel:0, spatelUeber:false, flascheUeber:false, zieht:null, fluss:0, becher:Wg.becher };
  B=B||{}; startSchleife();
  R.skip5=R.skip5||{}; R.skip5[4]=skipLoesen5;
  bilderVorladen([META.waagen.analyse.bild,META.waagen.analyse.bildZu,F.lab.becherTeil,META.bilder.flasche,META.bilder.gefaessZu,META.bilder.gefaessAuf,META.bilder.spatel,META.bilder.spatelVoll,F.lab.kristalle,F.lab.loesung]);
  blatt5();
}
function brutto5(){ if(!W5.aufPfanne) return 0; var s=W5.inhalt; return W5.becher+s.atr+s.nacl+s.bac+s.wfi; }
function ruhig5(t){ if(!W5.tuerZu) return false; if(W5.zieht && W5.zieht.fliesst) return false; return t>=W5.ruhigBis; }
function ablesung5(t){ var c=META.waagen.analyse, roh=brutto5()-W5.tara;
  var st=(!ruhig5(t)? (Math.random()-0.5)*c.d*6 : 0)+(!W5.tuerZu? Math.sin(t/180)*c.d*7+(Math.random()-0.5)*c.d*5 : 0);
  return Math.round((roh+st)/c.d)*c.d; }
function blatt5(){
  kopfZeichnen(4); leeren(); hintergrund(META.bilder.bank);
  var k=karte('rz-voll');
  el('p','rz-frage',k,tr(F.wiegen.aufgabe));
  el('h4','rz-h4',k,w('welcheZutat'));
  var liste=el('div','rz-optionen',k);
  zutaten().forEach(function(b){
    var soll= b.art==='wasser'? t5('ziel').replace('{v}',zahl(F.ansatz,2)) : w('sollIst')+' '+zahl(R.werte[b.id],b.nk)+' g';
    var bt=knopf('',function(){ waage5(b.id); },liste,'rz-option'+(W5.ok[b.id]?' erledigt':''));
    if(W5.ok[b.id]) bt.appendChild(document.createTextNode('✓ '));
    el('bdi',null,bt,b.name).dir='ltr'; bt.appendChild(document.createTextNode(' · ')); el('bdi',null,bt,soll);
  });
  var alle=zutaten().every(function(b){ return W5.ok[b.id]; });
  var weiter=knopf(t5('zumRuehren'),function(){ if(W5.gefaessOffen){ fehler('offen','nacl'); W5.gefaessOffen=false; } stopSchleifeTicks(); sRuehren5(); },k,'rz-btn rz-haupt');
  if(!alle) weiter.disabled=true;
}
function waage5(id){
  var c=META.waagen.analyse, bank=META.bank, b=zutatDef(id);
  W5.zutat=id; W5.flascheUeber=false; W5.spatelUeber=false; W5.zieht=null;
  kopfZeichnen(4); leeren(); WV5={pos:{}};
  WV5.szene=bildEl(W5.tuerZu? c.bildZu : c.bild,'rz-szene',buehne);
  function teil5(src,name,p,breite,greifbar){ var e=bildEl(src,'rz-teil'+(greifbar?' greifbar':''),buehne); e.dataset.n=name; WV5.pos[name]={x:p.x,y:p.y,b:breite}; setze(e,p,breite); return e; }
  WV5.becher=teil5(F.lab.becherTeil,'becher',W5.aufPfanne? {x:c.pfanne.x,y:c.pfanne.y-40} : {x:430,y:1290},250,!W5.aufPfanne);
  if(b.art==='pulver'){
    WV5.gefaess=teil5(W5.gefaessOffen?META.bilder.gefaessAuf:META.bilder.gefaessZu,'gefaess',bank.gefaess,147,true);
    WV5.gefaessEt=el('div','rz-etik rz-etik-teil',buehne); WV5.gefaessEt.innerHTML='<div class="rz-etik-in">'+esc(b.etikett)+'</div>';
    WV5.deckel=teil5(META.bilder.deckel,'deckel',bank.deckel,95,false); WV5.deckel.style.display=W5.gefaessOffen?'block':'none';
    WV5.spatel=teil5(W5.spatel>0?META.bilder.spatelVoll:META.bilder.spatel,'spatel',bank.spatel,216,true);
    WV5.abfall=teil5(META.bilder.abfall,'abfall',bank.abfall,112,false);
    WV5.plus=el('button','rz-dos rz-dos-plus',buehne,'+'); WV5.plus.type='button'; WV5.plus.style.display='none';
    WV5.plus.addEventListener('pointerdown',function(ev){ tonAn(); W5.zieht={n:'plus',zeit:performance.now(),id:ev.pointerId}; try{ WV5.plus.setPointerCapture(ev.pointerId); }catch(x){} ev.preventDefault(); ev.stopPropagation(); },{passive:false});
    WV5.plus.addEventListener('pointerup',function(){ if(W5.zieht && W5.zieht.n==='plus'){ if(!W5.zieht.fliesst) dosieren5(1); W5.zieht=null; rauschen(0); W5.ruhigBis=performance.now()+600; } });
  } else {
    WV5.flasche=teil5(META.bilder.flasche,'flasche',bank.flasche,92,true);
    WV5.flascheEt=el('div','rz-etik rz-etik-teil rz-etik-schmal',buehne); WV5.flascheEt.innerHTML='<div class="rz-etik-in">'+esc(b.etikett)+'</div>';
  }
  WV5.tuer=el('button','rz-tuer',buehne); WV5.tuer.type='button';
  setze(WV5.tuer,{x:c.tuer.x,y:c.tuer.y}); WV5.tuer.style.width=(c.tuer.w/META.W*100)+'%'; WV5.tuer.style.height=(c.tuer.h/META.H*100)+'%';
  el('span',null,WV5.tuer,W5.tuerZu? w('tuerAuf') : w('tuerZu'));
  WV5.tuer.addEventListener('pointerdown',function(ev){ tuer5(); ev.preventDefault(); });
  WV5.anzeige=el('div','rz-anzeige',buehne); setze(WV5.anzeige,c.anzeige);
  WV5.wert=el('div','rz-wert',WV5.anzeige,'0');
  var sm=el('small',null,WV5.anzeige); WV5.stabil=el('span','rz-stabil',sm); WV5.stabilTxt=el('span',null,sm,'');
  WV5.soll=el('div','rz-soll',tippZeile);
  el('bdi',null,el('span',null,WV5.soll),b.name).dir='ltr';
  el('b',null,WV5.soll,b.art==='wasser'? t5('ziel').replace('{v}',zahl(F.ansatz,2)) : w('sollIst')+' '+zahl(R.werte[id],b.nk)+' g');
  WV5.sollStatus=el('i',null,WV5.soll,W5.ok[id]? w('uebernommen') : '');
  WV5.tara=knopf(w('tara'),tara5,buehne,'rz-wknopf'); setze(WV5.tara,c.tara);
  WV5.ueber=knopf(w('uebernehmen'),uebernehmen5,buehne,'rz-wknopf hell'); setze(WV5.ueber,c.uebernehmen);
  WV5.tipp=tippEl('');
  var leiste=el('div','rz-leiste',buehne);
  knopf(w('zumBlatt'),sitzungEnde5,leiste,'rz-btn');
  ['becher','gefaess','spatel','flasche'].forEach(function(n){ if(WV5[n]) WV5[n].addEventListener('pointerdown',runter5,{passive:false}); });
  buehne.addEventListener('pointermove',bewegen5,{passive:false});
  buehne.addEventListener('pointerup',hoch5); buehne.addEventListener('pointercancel',hoch5);
  R.ticks=[tick5]; zeichnen5();
}
function tuer5(){ tonAn(); W5.tuerZu=!W5.tuerZu; var c=META.waagen.analyse; WV5.szene.src=W5.tuerZu? c.bildZu : c.bild;
  WV5.tuer.querySelector('span').textContent=W5.tuerZu? w('tuerAuf') : w('tuerZu');
  rauschen(0.12,2600); setTimeout(function(){ rauschen(0); },170); if(W5.tuerZu) W5.ruhigBis=performance.now()+700; }
function tara5(){ W5.tara=brutto5(); if(W5.aufPfanne && brutto5()-W5.becher<1e-9) W5.taraGesetzt=true; W5.ruhigBis=performance.now()+400; klack(700,0.08); vib(8); }
function zugabe5(id,m){
  if(m<=0) return;
  if(!W5.taraGesetzt && !hatFehler('tara')) fehler('tara',id);
  W5.inhalt[id]+=m; W5.ruhigBis=performance.now()+600;
}
function tropfen5(){
  var id=W5.zutat, b=zutatDef(id), Wg=F.wiegen;
  var m=(b.art==='wasser'? Wg.tropfenWasser : Wg.tropfen)*(0.92+Math.random()*0.16);
  zugabe5(id,m); tropfTon(); vib(4);
}
function dosieren5(n){
  var Wg=F.wiegen, m=Math.min(W5.spatel, n*Wg.spur*(0.9+Math.random()*0.2)); if(m<=0) return;
  W5.spatel-=m; zugabe5('nacl',m); klack(1800+Math.random()*400,0.02);
  if(W5.spatel<=1e-9){ W5.spatel=0; WV5.spatel.src=META.bilder.spatel; }
}
function tick5(t,dt){
  if(!WV5.wert) return;
  var c=META.waagen.analyse;
  WV5.wert.textContent= brutto5()>c.max? 'OL' : zahl(ablesung5(t),c.nk)+' g';
  var r=ruhig5(t); WV5.stabil.classList.toggle('an',r); WV5.stabilTxt.textContent=r?w('stabil'):w('instabil');
  var Z=W5.zieht, b=zutatDef(W5.zutat);
  if(Z && Z.n==='flasche' && W5.flascheUeber && !Z.bewegt && t-Z.zeit>320){
    if(!Z.fliesst){ Z.fliesst=true; if(b.art==='wasser') rauschen(0.10,1400); }
    if(b.art==='wasser'){ zugabe5(W5.zutat,F.wiegen.strahl*dt); }
    else { var rate=Math.min(30,4+(t-Z.zeit-320)/1000*9); W5.fluss+=rate*dt; while(W5.fluss>=1){ W5.fluss-=1; tropfen5(); } }
  }
  if(Z && Z.n==='plus' && t-Z.zeit>300){
    if(!Z.fliesst){ Z.fliesst=true; rauschen(0.12,2600); }
    W5.fluss+=Math.min(25,5+(t-Z.zeit-300)/1000*10)*dt;
    if(W5.fluss>=1){ var n=Math.floor(W5.fluss); W5.fluss-=n; dosieren5(n); }
  }
  tipp5();
}
function tipp5(){
  var b=zutatDef(W5.zutat), t;
  if(!W5.aufPfanne) t=t5('tBecher');
  else if(!W5.taraGesetzt && brutto5()-W5.becher<1e-9) t=t5('tTara');
  else if(b.art==='pulver'){
    if(W5.spatelUeber && W5.spatel>0) t=t5('tPlus');
    else if(W5.spatel>0 && !W5.spatelUeber) t=w('tSpatel');
    else if(!W5.gefaessOffen) t=w('tGefaess');
    else t=w('tSpatel');
  } else if(!W5.flascheUeber) t=t5('tFlasche');
  else t= b.art==='wasser'? t5('tWasser') : w('tTropfen');
  if(WV5.tipp.textContent!==t) WV5.tipp.textContent=t;
}
function zeichnen5(){
  var c=META.waagen.analyse, P=WV5.pos;
  if(W5.aufPfanne){ P.becher.x=c.pfanne.x; P.becher.y=c.pfanne.y-40; WV5.becher.classList.remove('greifbar'); }
  setze(WV5.becher,P.becher,250);
  if(WV5.flasche){ var fp=W5.flascheUeber? {x:c.pfanne.x+70,y:c.pfanne.y-260} : P.flasche; setze(WV5.flasche,fp,92);
    WV5.flasche.classList.toggle('kopf',W5.flascheUeber); WV5.flasche.style.zIndex=W5.flascheUeber?'40':''; WV5.flascheEt.style.zIndex=W5.flascheUeber?'41':''; setze(WV5.flascheEt,{x:fp.x-30,y:fp.y+(W5.flascheUeber?-70:30)}); WV5.flascheEt.style.width=(60/META.W*100)+'%'; WV5.flascheEt.style.height=(60/META.H*100)+'%'; }
  if(WV5.gefaess){ setze(WV5.gefaess,P.gefaess,147); WV5.gefaess.src=W5.gefaessOffen?META.bilder.gefaessAuf:META.bilder.gefaessZu;
    setze(WV5.gefaessEt,{x:P.gefaess.x-48,y:P.gefaess.y+10}); WV5.gefaessEt.style.width=(96/META.W*100)+'%'; WV5.gefaessEt.style.height=(46/META.H*100)+'%';
    WV5.deckel.style.display=W5.gefaessOffen?'block':'none'; }
  if(WV5.spatel){ var sp=W5.spatelUeber? {x:c.pfanne.x+40,y:c.pfanne.y-170} : P.spatel; setze(WV5.spatel,sp,216); WV5.spatel.style.zIndex=W5.spatelUeber?'40':''; WV5.plus.style.zIndex='42';
    WV5.plus.style.display=W5.spatelUeber? 'block':'none'; if(W5.spatelUeber) setze(WV5.plus,{x:c.pfanne.x+250,y:c.pfanne.y-150}); }
}
function runter5(ev){
  tonAn(); var n=ev.currentTarget.dataset.n;
  if(n==='becher' && W5.aufPfanne) return;
  if(n==='flasche' && W5.flascheUeber){ W5.zieht={n:'flasche',zeit:performance.now(),bewegt:false,id:ev.pointerId,start:inBild(ev)}; W5.fluss=0;
    try{ buehne.setPointerCapture(ev.pointerId); }catch(x){} ev.preventDefault(); return; }
  if(n==='gefaess'){ W5.gefaessOffen=!W5.gefaessOffen; klack(W5.gefaessOffen?500:350,0.06); zeichnen5(); ev.preventDefault(); return; }
  if(n==='spatel' && W5.spatelUeber){ W5.spatelUeber=false; }
  var p=inBild(ev);
  W5.zieht={n:n,ziehen:true,dx:WV5.pos[n].x-p.x,dy:WV5.pos[n].y-p.y,id:ev.pointerId,heim:{x:WV5.pos[n].x,y:WV5.pos[n].y}};
  try{ buehne.setPointerCapture(ev.pointerId); }catch(x){} ev.preventDefault();
}
function bewegen5(ev){
  var Z=W5.zieht; if(!Z || ev.pointerId!==Z.id) return;
  var p=inBild(ev);
  if(Z.n==='flasche' && !Z.ziehen){ if(Z.start && Math.abs(p.x-Z.start.x)+Math.abs(p.y-Z.start.y)>60) Z.bewegt=true; return; }
  if(!Z.ziehen) return;
  WV5.pos[Z.n].x=p.x+Z.dx; WV5.pos[Z.n].y=p.y+Z.dy; setze(WV5[Z.n],WV5.pos[Z.n],WV5.pos[Z.n].b);
  if(Z.n==='flasche'){ setze(WV5.flascheEt,{x:WV5.pos.flasche.x-30,y:WV5.pos.flasche.y+30}); }
  ev.preventDefault();
}
function hoch5(ev){
  var Z=W5.zieht; if(!Z || ev.pointerId!==Z.id) return;
  var c=META.waagen.analyse, bank=META.bank;
  if(Z.n==='flasche' && !Z.ziehen){ if(!Z.fliesst && !Z.bewegt) tropfen5(); if(Z.bewegt){ W5.flascheUeber=false; WV5.pos.flasche={x:bank.flasche.x,y:bank.flasche.y,b:92}; }
    W5.zieht=null; rauschen(0); W5.ruhigBis=performance.now()+600; zeichnen5(); return; }
  if(!Z.ziehen){ W5.zieht=null; return; }
  var P=WV5.pos[Z.n], pf={x:c.pfanne.x,y:c.pfanne.y};
  if(Z.n==='becher'){ if(nah(P,pf,230)){ W5.aufPfanne=true; klack(600,0.06); W5.ruhigBis=performance.now()+700; } else { P.x=Z.heim.x; P.y=Z.heim.y; } }
  else if(Z.n==='flasche'){ if(W5.aufPfanne && nah(P,{x:pf.x,y:pf.y-150},260)){ W5.flascheUeber=true; klack(700,0.05); } P.x=bank.flasche.x; P.y=bank.flasche.y; }
  else if(Z.n==='spatel'){
    if(nah(P,bank.gefaess,140)){ if(W5.spatel>0){ fehler('rueckgabe','nacl'); W5.spatel=0; WV5.spatel.src=META.bilder.spatel; klack(300,0.06); }
      else if(W5.gefaessOffen){ W5.spatel=F.wiegen.spatel; WV5.spatel.src=META.bilder.spatelVoll; klack(900,0.05); } }
    else if(nah(P,bank.abfall,140) && W5.spatel>0){ W5.spatel=0; WV5.spatel.src=META.bilder.spatel; klack(400,0.05); }
    else if(W5.aufPfanne && nah(P,{x:pf.x,y:pf.y-150},260) && W5.spatel>0){ W5.spatelUeber=true; klack(700,0.05); }
    P.x=bank.spatel.x; P.y=bank.spatel.y;
  }
  W5.zieht=null; zeichnen5();
}
function uebernehmen5(){
  var id=W5.zutat, b=zutatDef(id), t=performance.now();
  if(!W5.aufPfanne || W5.inhalt[id]<=0){ klack(300,0.06); return; }
  if(!ruhig5(t)) fehler('instabil',id);
  var ist=W5.inhalt[id], soll=R.werte[id];
  if(!(soll>0) || Math.abs(ist-soll)>soll*F.wiegen.toleranz) fehler('toleranz',id);
  W5.ist[id]={masse:ist, waage:'analyse'}; W5.ok[id]=true; klack(900,0.1);
  WV5.sollStatus.textContent=w('uebernommen');
  setTimeout(sitzungEnde5,650);
}
function skipLoesen5(){
  R.fehler=R.fehler.filter(function(f){ return f.st!==6; });
  zutaten().forEach(function(b){ W5.ist[b.id]={masse:R.werte[b.id],waage:'analyse'}; W5.ok[b.id]=true; W5.inhalt[b.id]=R.werte[b.id]; });
  W5.gefaessOffen=false; R.ticks=[]; rauschen(0); R.geloest=true; stFertig(4); sFiltrieren5();
}
function sitzungEnde5(){
  if(W5.gefaessOffen){ fehler('offen','nacl'); W5.gefaessOffen=false; }
  W5.flascheUeber=false; W5.spatelUeber=false; W5.zieht=null; rauschen(0); R.ticks=[];
  blatt5();
}
/* ---------- 4 · Rühren (Brief §5b) ---------- */
function sRuehren5(){
  kopfZeichnen(4); leeren();
  var L=F.loesen, S=szene5(F.lab.kristalle), summe=0, fertig=false;
  tippEl(t5('tRuehren'));
  var oben=karte('rz-oben'); el('p','rz-text',oben,tr(L.aufgabe));
  var hinweis=prozZone(L.zone), feld=prozFeld(L.zone), mitte={x:(L.zone.x0+L.zone.x1)/2,y:(L.zone.y0+L.zone.y1)/2};
  pDrehung(feld,mitte,{ dreh:function(d){ if(fertig) return; summe+=Math.abs(d); rauschen(0.05,1700);
      if(summe>=L.runden*2*Math.PI && !R.geloest){ R.geloest=true; S.zu(F.lab.loesung,600); klack(880,0.12); hinweis.remove(); } },
    ende:function(){ rauschen(0); } });
  pWeiter(function(){ if(fertig) return; fertig=true; rauschen(0); if(!R.geloest) fehler('ungeloest','nacl'); stFertig(4); sFiltrieren5(); });
  R.ruehrenFertig=function(){ R.geloest=true; S.zu(F.lab.loesung,10); };
  R.skip5=R.skip5||{}; R.skip5[4]=skipLoesen5;
}
/* ---------- F · Filtrieren (Brief §6) ---------- */
function sFiltrieren5(){
  kopfZeichnen('F'); leeren();
  var L=F.lab, Hs=F.herstellen, S=szene5(R.geloest? L.loesung : L.kristalle), phase='ziehen', fertig=false;
  var oben=karte('rz-oben'); el('p','rz-text',oben,tr(Hs.anleitung));
  tippEl(t5('tAufziehen'));
  var zone=prozZone(F.loesen.zone), feld=prozFeld(F.loesen.zone);
  feld.style.pointerEvents='auto';
  feld.addEventListener('click',function(){ if(phase!=='ziehen') return; tonAn(); phase='filter'; zone.remove(); feld.remove();
    S.zu(L.aufziehen,300); rauschen(0.06,900); setTimeout(function(){ rauschen(0); },450); filterTeil(); });
  function filterTeil(){
    tippEl(t5('tFilter'));
    var f=bildEl(L.filter,'rz-r',buehne); pSetze(f,80,84,22);
    var ziel={x0:38,x1:80,y0:8,y1:64}, z=prozZone(ziel);
    pZiehbar(f,{ abwurf:function(x,y){ if(!inZ({x:x,y:y},ziel)) return false;
      f.classList.add('weg'); z.remove(); klack(700,0.06); phase='druecken'; S.zu(L.fStart,300); kolben(); return true; } });
    R.filterAufsetzen=function(){ if(phase!=='filter') return; f.classList.add('weg'); z.remove(); phase='druecken'; S.zu(L.fStart,10); kolben(); };
  }
  function kolben(){
    tippEl(t5('tDruecken'));
    var K=Hs.kolben, z=prozZone(K), fd=prozFeld(K); fd.style.pointerEvents='auto'; fd.style.touchAction='none';
    var prog=0, ab=null, y0=0, basis=0, t0=0;
    function setz(p,t){ prog=Math.max(prog,Math.min(1,p));
      S.zu(prog>=0.9? L.fEnde : (prog>=0.5? L.fHalb : L.fStart),180);
      if(prog>=1 && phase==='druecken'){ phase='zu'; if(t-t0<Hs.druckMs){ fehler('druck',null); R.druck=true; }
        rauschen(0); z.remove(); fd.remove(); verschluss(); } }
    fd.addEventListener('pointerdown',function(ev){ tonAn(); ab=ev.pointerId; y0=pz(ev).y; basis=prog; if(!t0) t0=performance.now();
      try{ fd.setPointerCapture(ev.pointerId); }catch(x){} ev.preventDefault(); });
    fd.addEventListener('pointermove',function(ev){ if(ev.pointerId!==ab) return; var y=pz(ev).y;
      rauschen(0.05,800); setz(basis+(y-y0)/Hs.weg,performance.now()); ev.preventDefault(); });
    function los(ev){ if(ev.pointerId!==ab) return; ab=null; rauschen(0); }
    fd.addEventListener('pointerup',los); fd.addEventListener('pointercancel',los);
    R.kolbenDruecken=function(ms){ t0=performance.now()-ms; setz(1,performance.now()); };
  }
  function verschluss(){
    tippEl(t5('tVerschluss'));
    var V=Hs.verschluss, einsatz={x0:V.x0,x1:(V.x0+V.x1)/2+1,y0:V.y0+4,y1:V.y1}, kappe={x0:(V.x0+V.x1)/2-1,x1:V.x1,y0:V.y0,y1:V.y1-3};
    var schritt=0, z1=prozZone(einsatz), fd=prozFeld(V); fd.style.pointerEvents='auto';
    fd.addEventListener('click',function(ev){ tonAn(); var p=pz(ev);
      if(schritt===0 && inZ(p,einsatz)){ schritt=1; klack(800,0.05); z1.remove(); z1=prozZone(kappe); }
      else if(schritt===1 && inZ(p,kappe)){ schritt=2; klack(600,0.08); z1.remove(); fd.remove(); zu(); } });
    R.verschliessen=function(){ if(schritt<2){ schritt=2; z1.remove(); fd.remove(); zu(); } };
  }
  function zu(){ S.zu(L.zu,300); tippEl(''); if(!fertig){ fertig=true; stFertig('F'); }
    pWeiter(sPruefen5); }
  R.skip5=R.skip5||{};
  R.skip5.F=function(){ fertig=true; stFertig('F'); S.zu(L.zu,10); buehne.querySelectorAll('.rz-zone,.rz-feld,img.rz-r').forEach(function(x){ x.remove(); }); pWeiter(sPruefen5); };
}
/* ---------- P · Filtertest (Brief §7) ---------- */
function sPruefen5(){
  kopfZeichnen('P'); leeren();
  var L=F.lab, P=F.pruefen, S=szene5(L.bStart), defekt=!!R.druck, prog=0, blasen=false, fertig=false;
  var oben=karte('rz-oben'); el('p','rz-text',oben,tr(P.aufgabe));
  tippEl(t5('tDruecken'));
  var K=F.herstellen.kolben, z=prozZone(K), fd=prozFeld(K); fd.style.pointerEvents='auto'; fd.style.touchAction='none';
  var ab=null, y0=0, basis=0;
  function blub(){ for(var i=0;i<7;i++) setTimeout(function(){ klack(1300+Math.random()*900,0.03,'sine'); },i*70); }
  function setz(p){ prog=Math.max(prog,Math.min(1,p)); var q=prog*100, bild;
    if(defekt) bild= q>=P.defekt? L.bDefekt : L.bStart;
    else bild= q>=P.ok? L.bOk : (q>=P.mitte? L.bMitte : L.bStart);
    if((bild===L.bDefekt||bild===L.bOk) && !blasen){ blasen=true; blub(); }
    S.zu(bild,180);
    if(prog>=0.98 && !fertig){ fertig=true; rauschen(0); z.remove(); fd.remove(); frage(); } }
  fd.addEventListener('pointerdown',function(ev){ tonAn(); ab=ev.pointerId; y0=pz(ev).y; basis=prog; try{ fd.setPointerCapture(ev.pointerId); }catch(x){} ev.preventDefault(); });
  fd.addEventListener('pointermove',function(ev){ if(ev.pointerId!==ab) return; rauschen(0.04,700); setz(basis+(pz(ev).y-y0)/F.herstellen.weg); ev.preventDefault(); });
  function los(ev){ if(ev.pointerId!==ab) return; ab=null; rauschen(0); }
  fd.addEventListener('pointerup',los); fd.addEventListener('pointercancel',los);
  function frage(){
    tippEl('');
    var k=karte('rz-unten'); el('p','rz-frage',k,tr(P.frage));
    var liste=el('div','rz-optionen',k), fb=el('div','rz-fb',k), gew=false;
    P.antworten.forEach(function(a){
      knopf(tr(a),function(){
        if(gew) return; gew=true; R.pruefung=a.id; klack(700,0.1);
        liste.querySelectorAll('button').forEach(function(x){ x.disabled=true; });
        var richtig = defekt? a.id==='verwerfen' : a.id==='frei';
        if(!richtig) fehler('pruefung',a.id);
        if(defekt && a.id==='frei') R.unsteril=true;
        stFertig('P');
        if(defekt && a.id==='verwerfen'){
          R.verworfen=true; R.fehler.forEach(function(f){ if(f.id==='druck') f.erledigt=true; });
          return neutral(fb,tr(P.neuAnsatz),s7Protokoll);
        }
        setTimeout(s7Protokoll,300);
      },liste,'rz-option');
    });
    R.pruefAntwort=function(id){ var i=P.antworten.map(function(a){ return a.id; }).indexOf(id); liste.querySelectorAll('button')[i].click(); };
  }
  R.kolbenTest=function(){ setz(1); };
  R.skip5=R.skip5||{};
  R.skip5.P=function(){ R.fehler=R.fehler.filter(function(f){ return f.st!==8; }); R.pruefung='uebersprungen';
    if(R.druck){ R.verworfen=true; R.fehler.forEach(function(f){ if(f.id==='druck') f.erledigt=true; }); }
    stFertig('P'); s7Protokoll(); };
}
/* R02 T2 (22.12.2026): Uebersprungene Station = im Protokoll der erzeugte Wert
   plus Vermerk, nie «—». */
function uebVermerk(){ return ' · '+({de:'übersprungen',en:'skipped',ar:'تم التخطّي'}[state.lang]||'übersprungen'); }
/* ---------- Protokoll REZ_05 ---------- */
function s7Protokoll5(){
  stopSchleifeTicks(); kopfZeichnen(7); leeren(); hintergrund(META.bilder.bank);
  var k=karte('rz-voll rz-papier rz-protokoll'); k.dir='ltr';
  el('h3','rz-doc-titel',k,'Herstellungsprotokoll');
  var kopfZ=el('div','rz-doc-zeile',k);
  kopfZ.innerHTML='<span>'+esc(R.variante==='b'? F.protokoll.titelB : F.protokoll.titel)+'</span><span>Charge '+esc(ersetzen(F.protokoll.charge))+'</span>';
  function zeile(txt,abw){ var z=el('div','rz-doc-zeile',k); el('span',abw?'rz-abw':null,z,txt); return z; }
  var tab=el('table','rz-tab rz-tab4',k);
  tab.innerHTML='<thead><tr><th>Bestand\u00adteil</th><th>Soll</th><th>Ist</th><th>Waage</th></tr></thead>';
  var tb=el('tbody',null,tab);
  zutaten().forEach(function(b){
    var ist=W5&&W5.ist[b.id], tr_=el('tr',null,tb);
    var ue4=!!R.uebersprungen[4];
    var zellen=[b.name, R.werte[b.id]!=null? zahl(R.werte[b.id],b.nk) : '—', ist? zahl(ist.masse,b.nk)+(ue4?uebVermerk():'') : '—', ist? 'Analysen\u00adwaage' : '—'];
    zellen.forEach(function(z,i){ var td=el('td',null,tr_,z); if((i===1 && fehlerBei(4,b.id)) || ((i===2||i===3) && fehlerBei(6,b.id))) td.className='rz-abw'; });
  });
  zeile('Hygiene: Haube, Mundschutz, Handschuhe, Wischdesinfektion', fehlerBei(5,null));
  zeile('Lösen: '+(R.geloest? 'klare Lösung' : 'Kristalle sichtbar')+(R.uebersprungen[4]?uebVermerk():''), hatFehler('ungeloest'));
  zeile('Sterilfiltration 0,22 µm in sterile Tropfflasche'+(R.verworfen? ' · verworfen und neu hergestellt' : '')+(R.uebersprungen.F?uebVermerk():''), hatFehler('druck') && !R.verworfen);
  var pt= R.pruefung==='uebersprungen'? 'bis 2 ml ohne Blasen'+uebVermerk() : (R.druck? 'Blasen vor 2 ml' : 'bis 2 ml ohne Blasen');
  var gz=zeile('Filtertest (Blasendrucktest): '+pt+(R.verworfen? ' · neuer Ansatz: dicht' : ''), fehlerBei(8,null));
  el('span',null,gz,datum(new Date()));
  var leiste=el('div','rz-reihe',k);
  knopf(w('weiter'),s7Etikett,leiste,'rz-btn rz-haupt');
  R.s7Loesen=s7Etikett;
}
/* ---------- 7 · Faltschachtel (Brief §8) ---------- */
function sSchachtel5(){
  kopfZeichnen(7); leeren(); hintergrund(META.bilder.bank);
  tippEl(t5('tSchachtel'));
  var L=F.lab, fertig=false;
  var box=bildEl(L.schachtel,'rz-r',buehne); pSetze(box,66,62,24);
  var fl=bildEl(L.flasche,'rz-r',buehne); pSetze(fl,30,64,13);
  function weiter(){ if(R.falsch) return s7Freigabe(); sVierAugen5(); }
  pZiehbar(fl,{ abwurf:function(x,y){ if(Math.abs(x-66)>14 || Math.abs(y-62)>20) return false;
    fl.classList.add('weg'); R.schachtel=true; fertig=true; klack(600,0.08); setTimeout(weiter,600); return true; } });
  pWeiter(function(){ if(fertig) return; fertig=true; if(!R.schachtel) fehler('schachtel',null); weiter(); });
  R.schachtelRein=function(){ if(fertig) return; fl.classList.add('weg'); R.schachtel=true; fertig=true; weiter(); };
}
/* ---------- 8 · Vier-Augen-Prinzip, Freigabe, Gespräch (Brief §9) ---------- */
function sVierAugen5(){
  frageStation('V',F.szenen.vierAugen,F.vierAugen,'vierAugen','vierAugen',function(){},s7Freigabe,null);
}
function sGespraech5(weiter){
  frageStation('G',F.szenen.gespraech,F.gespraech,'abgabe','gespraech',function(){},weiter,null);
}
/* ---------- Punkte REZ_05: zehn Stationen zu je 20 ---------- */
function stationsPunkte5(){
  var P=F.punkte, a=META.abzug, o={};
  function abz(st){ var s=0; R.fehler.forEach(function(f){ if(f.st===st) s+=(f.art==='leicht'?a.leicht:a.voll); }); return s; }
  function minus(st,basis){ return Math.max(0,basis-abz(st)); }
  o[1]=R.p1||0; o[2]=R.p2||0; o[3]=R.pA||0;
  o[4]=minus(4,P.rechnen); o[5]=minus(5,P.hygiene); o[6]=minus(6,P.loesen);
  o[7]=R.verworfen? 0 : minus(7,P.filtrieren);
  o[8]=minus(8,P.pruefen); o[9]=minus(9,P.etikett);
  o[10]=Math.max(0,(R.p8||0)-abz(10));
  if(R.falsch){ for(var m=3;m<=10;m++) o[m]=0; }
  if(R.beendet){ for(var q=2;q<=10;q++) o[q]=0; }
  for(var n=1;n<=10;n++) if(uebersprungenAnz(n)) o[n]=0;
  ['A',3,'H',4,'F','P',7].forEach(function(x){ if(!R.fertig[x] && !R.uebersprungen[x] && !R.beendet) o[NR5[x]]=0; });
  return o;
}

/* ---------- Stil ---------- */
/* =====================================================================
   REZ_06 · FREIGABE (20.12.2026, Technik)
   Brief REZ_06_TECHNIK_KOMPLETT.md. Fall ohne Herstellung: der Apotheker
   prueft eine fertige Harnstoff-Creme und entscheidet ueber die Freigabe.
   data/rez_06.js modus:"freigabe". Sechs Stationen, je eigene Hoechstpunkte
   (F.punkte): 1 Rezept 20 · 2 Suchen 60 · 3 Sinne 20 · 4 Entscheidung 40 ·
   5 Maengel 40 · 6 Abschluss 20. Nur die Station Suchen zeigt ihr
   Ergebnis sofort (Brief §4); sonst keine Meldung, die Folge kommt am Ende.
   Text auf Papier und Etiketten liegt ueber dem Bild (Lagen in Prozent,
   Brief §3). Schrift in cqw des Blattes, damit sie mit der Lupe waechst.
===================================================================== */
function frei6(){ return !!(F && F.modus==='freigabe'); }
var F6K=['rezept','suchen','sinne','entscheidung','maengel','abschluss'];
function f6Max(n){ return (F.punkte&&F.punkte[F6K[n-1]])||0; }
var F6T={
  tabs:{ rezept:['Rezept','Prescription','Rezept'], anweisung:['Anweisung','Instructions','Anweisung'], protokoll:['Protokoll','Record','Protokoll'],
         etikett:['Etikett','Label','Etikett'], streifen:['Waagestreifen','Balance strip','Waagestreifen'], gefaesse:['Standgefäße','Containers','Standgefäße'] },
  abschliessen:['Prüfung abschließen','Finish check','إنهاء المراجعة'],
  lupe:['Lupe','Zoom','تكبير'],
  markiert:['Markiert','Marked','عليها علامة'],
  ergebnis:['Ergebnis der Prüfung','Check result','نتيجة المراجعة'],
  gefunden:['Gefunden','Found','وجدتُه'],
  verpasst:['Übersehen','Missed','فاتني'],
  koeder:['Kein Fehler','Not an error','ليس خطأ'],
  falsch:['Weitere falsche Markierungen','Other wrong marks','علامات خاطئة أخرى'],
  kruke:['Tippe auf die Kruke.','Tap the jar.','أنقر على العلبة.'],
  spatel:['Tippe auf den Spatel.','Tap the spatula.','أنقر على الملعقة (Spatel).'],
  streichen:['Streiche die Probe mit dem Finger nach unten aus.','Spread the sample downwards with your finger.','أفرد العيّنة بإصبعي نحو الأسفل.'],
  stempel:['Tippe auf den Stempel.','Tap the stamp.','أنقر على الختم.'],
  stift:['Tippe auf den Stift.','Tap the pen.','أنقر على القلم.']
};
function t6(k){ var i=(state.lang==='en')?1:(state.lang==='ar'?2:0); var v=F6T[k]; return v? v[i] : k; }
function f6Tab(k){ var i=(state.lang==='en')?1:(state.lang==='ar'?2:0); return F6T.tabs[k][i]; }

/* ---------- Blatt: Bild plus Text in Prozentlagen ---------- */
function f6Blatt(src,stufe){
  buehne.replaceChildren(); buehne.classList.remove('rz-nurtext');
  var sc=el('div','f6-scroll f6-z'+(stufe||1),buehne);
  var b=el('div','f6-blatt',sc);
  var im=el('img','f6-bild',b); im.alt=''; im.draggable=false; im.decoding='async'; im.src=src;
  return b;
}
/* Lupe: Stufe 1 ganzes Bild, 2 = 125 %, 3 = 180 %; Mitte auf den Blickpunkt (Prozent) */
function f6Zoom(b,stufe,fokus){
  var sc=b.parentNode; if(stufe<2) return; fokus=fokus||{x:50,y:45};
  function setzen(){ sc.scrollLeft=Math.max(0,b.offsetWidth*fokus.x/100-sc.clientWidth/2); sc.scrollTop=Math.max(0,b.offsetHeight*fokus.y/100-sc.clientHeight/2); }
  var im=b.querySelector('img'); if(im && !im.complete) im.addEventListener('load',setzen); requestAnimationFrame(setzen);
}
var F6FOKUS={ anweisung:{x:50,y:42}, protokoll:{x:50,y:38}, etikett:{x:55,y:54.5}, streifen:{x:50,y:32}, gefaesse:{x:50,y:54} };
function f6T(b,x0,x1,y0,y1,html,cls,id){
  var e=el('div','f6-t '+(cls||''),b);
  e.style.left=x0+'%'; e.style.top=y0+'%'; e.style.width=(x1-x0)+'%'; e.style.height=(y1-y0)+'%';
  var i=el('span',null,e); i.innerHTML=html;
  if(id){ e.dataset.id=id; e.classList.add('f6-klick'); }
  return e;
}
function f6Hand(t){ return '<i class="f6-hand">'+esc(t)+'</i>'; }
/* Weiche Trennstellen fuer lange Woerter in schmalen Spalten (nur Anzeige) */
var F6SILBEN=[['Herstellungsanweisung','Herstellungs\u00adanweisung'],['Herstellungsprotokoll','Herstellungs\u00adprotokoll'],['Herstellungstechnik','Herstellungs\u00adtechnik'],
  ['Inprozesskontrolle','Inprozess\u00adkontrolle'],['Natriumlactat','Natrium\u00adlactat'],['Aufbrauchfrist','Aufbrauch\u00adfrist'],['Herstellung','Her\u00adstellung'],
  ['Bestandteil','Bestand\u00adteil'],['Präzisionswaage','Präzisions\u00adwaage'],['Plausibilität','Plausi\u00adbilität'],['Spenderdose','Spender\u00addose'],['hydrophile','hydro\u00adphile']];
function f6Sil(t){ t=esc(t); F6SILBEN.forEach(function(p){ t=t.split(p[0]).join(p[1]); }); return t; }

/* ---------- 0 · Einstieg ---------- */
function f6Intro(){
  R.p6={}; R.wahl6={}; R.skip6={};
  kopfZeichnen(0); leeren(); hintergrund(F.szenen.tisch);
  var k=karte('rz-unten'); el('p','rz-text',k,tr(F.intro));
  knopf(w('weiter'),f6Notiz,k,'rz-btn rz-haupt');
  bilderVorladen(Object.keys(F.szenen).map(function(x){ return F.szenen[x]; }));
}
function f6Notiz(){
  kopfZeichnen(0); leeren();
  var b=f6Blatt(F.szenen.notiz,1);
  f6T(b,30,71,37,60,f6Hand(F.notiz),'f6-notiz');
  var k=karte('rz-unten'); el('p','rz-text',k,tr(F.aufgabe0));
  knopf(w('start'),s1,k,'rz-btn rz-haupt');
}

/* ---------- 2 · Suchen ---------- */
function f6Suchen(){
  kopfZeichnen(2); leeren(); hintergrund(F.szenen.tisch);
  var S=F.suchen, k=karte('rz-unten');
  el('p','rz-text',k,tr(S.aufgabe));
  var ok=knopf(w('weiter'),f6SuchenTafel,k,'rz-btn rz-haupt');
  R.skip6={}; R.skip6[2]=function(){ f6SuchenErgebnis(true); };
  R.f6={ marks:{}, tab:'protokoll', zm:{ anweisung:1, protokoll:1, etikett:1, streifen:1, gefaesse:1 }  /* Ammar 22.12.: ganzes Blatt, Lupe fuer Naehe */, gefaess:0 };
  return ok;
}
function f6SuchenTafel(){
  kopfZeichnen(2); leeren();
  var tabs=el('div','f6-tabs',obenDock);
  ['rezept','anweisung','protokoll','etikett','streifen','gefaesse'].forEach(function(t){
    var b=knopf(f6Tab(t),function(){ R.f6.tab=t; f6Zeigen(); },tabs,'f6-tab'); b.dataset.tab=t;
  });
  var unter=el('div','f6-unter',obenDock);
  var leiste=el('div','f6-leiste',untenDock);
  var zaehler=el('span','f6-zahl',leiste);
  var lupe=knopf('🔍 '+t6('lupe'),function(){ var t=R.f6.tab; R.f6.zm[t] = R.f6.zm[t]>=3? 1 : R.f6.zm[t]+1; f6Zeigen(); },leiste,'rz-btn f6-lupe');
  knopf(t6('abschliessen'),function(){ f6SuchenErgebnis(false); },leiste,'rz-btn rz-haupt');
  R.f6.unter=unter; R.f6.zaehler=zaehler; R.f6.lupe=lupe;
  f6Zeigen();
}
function f6Zaehlen(){ var n=Object.keys(R.f6.marks).filter(function(x){ return R.f6.marks[x]; }).length;
  R.f6.zaehler.textContent=t6('markiert')+': '+n; }
function f6Zeigen(){
  var S=F.suchen, t=R.f6.tab;
  obenDock.querySelectorAll('.f6-tab').forEach(function(b){ b.classList.toggle('an',b.dataset.tab===t); });
  R.f6.unter.replaceChildren(); f6Zaehlen();
  R.f6.lupe.style.visibility = t==='rezept'? 'hidden' : '';
  if(t==='rezept'){
    buehne.replaceChildren();
    var rz=F.rezept, r={}; Object.keys(rz.r).forEach(function(x){ r[x]=ersetzen(rz.r[x]); });
    var k=karte('rz-voll rz-auto rz-papier'); var host=el('div','rz-m16',k);
    var I=M16.create(host,{gross:true}); I.clear(); I.set(M16.ausAlt(r));
    return;
  }
  var src = t==='gefaesse'? F.szenen[S.standgefaesse[R.f6.gefaess].id] : F.szenen[t];
  var b=f6Blatt(src,R.f6.zm[t]);
  if(t==='anweisung') f6Anweisung(b);
  else if(t==='protokoll') f6Protokoll(b);
  else if(t==='etikett') f6Etikett(b);
  else if(t==='streifen') f6Streifen(b);
  else if(t==='gefaesse'){
    S.standgefaesse.forEach(function(g,i){ var x=knopf(g.t[0],function(){ R.f6.gefaess=i; f6Zeigen(); },R.f6.unter,'f6-tab klein'+(i===R.f6.gefaess?' an':'')); x.dir='ltr'; });
    var g=S.standgefaesse[R.f6.gefaess], L=g.lage, h=(L.y1-L.y0)/g.t.length;
    g.t.forEach(function(z,i){ f6T(b,L.x0+2,L.x1-2,L.y0+h*i,L.y0+h*(i+1),esc(z),'f6-druck f6-gefaess'+(i===0?' f6-fett':'')); });
  }
  b.querySelectorAll('.f6-klick').forEach(function(e){
    var id=e.dataset.id; if(R.f6.marks[id]) e.classList.add('mark');
    e.addEventListener('click',function(){ tonAn(); R.f6.marks[id]=!R.f6.marks[id];
      b.querySelectorAll('[data-id="'+id+'"]').forEach(function(x){ x.classList.toggle('mark',!!R.f6.marks[id]); });
      klack(R.f6.marks[id]?760:420,0.05); vib(8); f6Zaehlen(); });
  });
  f6Zoom(b,R.f6.zm[t],F6FOKUS[t]);
}
function f6Anweisung(b){
  var A=F.suchen.anweisung, K=[[10,34.5],[37.8,62.3],[65.5,90.2]];
  A.kopf.forEach(function(z,i){ f6T(b,K[i][0]+1,K[i][1]-1,13,20,f6Sil(z),'f6-druck'+(i===0?' f6-fett':'')); });
  var C=[10,40,55,70,90.2], y=23.8, rh=5.4;
  A.spalten.forEach(function(s,i){ f6T(b,C[i]+0.8,C[i+1]-0.8,21,23.6,f6Sil(s),'f6-kopfz'); });
  A.zeilen.forEach(function(z,r){ z.forEach(function(c,i){ f6T(b,C[i]+0.8,C[i+1]-0.8,y+rh*r,y+rh*(r+1),f6Sil(c),'f6-druck'); }); });
  A.weitere.forEach(function(z,r){ var yy=y+rh*(r+4);
    f6T(b,10.8,29,yy,yy+rh,f6Sil(z[0]),'f6-druck f6-fett'); f6T(b,29.5,89.4,yy,yy+rh,f6Sil(z[1]),'f6-druck'); });
  f6T(b,10,90,74,77.2,f6Sil(A.unterschrift),'f6-druck f6-klein');
}
function f6Protokoll(b){
  var P=F.suchen.protokoll;
  var K1=[[10,34.5],[37.8,62.3],[65.5,90.2]], K2=[[10,48.4],[51.7,90.2]];
  ersetzen(P.kopf1).split(' · ').forEach(function(z,i){ if(K1[i]) f6T(b,K1[i][0]+0.8,K1[i][1]-0.8,13,17.2,f6Sil(z),'f6-druck','p_k1_'+i); });
  /* @heute kann zweimal vorkommen: ersetzen ersetzt je Aufruf einmal */
  ersetzen(ersetzen(P.kopf2)).split(' · ').forEach(function(z,i){ if(K2[i]) f6T(b,K2[i][0]+0.8,K2[i][1]-0.8,18.4,22.4,f6Sil(z),'f6-druck','p_k2_'+i); });
  var C=[10,23.4,36.6,50,63.5,76.7,90.2], y=25.5, rh=4.457;
  P.spalten.forEach(function(s,i){ f6T(b,C[i]+0.6,C[i+1]-0.6,23,25.4,f6Sil(s),'f6-kopfz'); });
  P.zeilen.forEach(function(r,ri){
    r.z.forEach(function(c,i){ if(!c) return;
      var id = i===1? (r.ch||'p_'+ri+'_1') : (i===3? (r.ist||'p_'+ri+'_3') : 'p_'+ri+'_'+i);
      var hand = i===3 || i===5;
      f6T(b,C[i]+0.6,C[i+1]-0.6,y+rh*ri,y+rh*(ri+1), hand? f6Hand(c) : f6Sil(c), hand? 'f6-druck' : 'f6-druck'+(i===0?' f6-eng':''), id); });
  });
  P.weitere.forEach(function(r,j){ var yy=y+rh*(P.zeilen.length+j);
    f6T(b,C[0]+0.6,C[1]-0.6,yy,yy+rh,f6Sil(r.z[0]),'f6-druck f6-eng',r.id);
    f6T(b,C[1]+0.6,C[5]-0.6,yy,yy+rh,f6Sil(r.z[1]),'f6-druck',r.id);
    f6T(b,C[5]+0.6,C[6]-0.6,yy,yy+rh,f6Hand(r.z[2]),'f6-druck',r.id); });
  f6T(b,11,89,60.5,69.5,f6Sil(P.technik.t),'f6-druck f6-oben',P.technik.id);
  var U=[[10,34.5],[37.8,62.3],[65.5,90.2]];
  P.unterschriften.forEach(function(z,i){
    var html = i===0? esc(z.replace('J.K. (PTA)','')).trim()+' '+f6Hand('J.K.')+' (PTA)' : f6Sil(z);
    f6T(b,U[i][0],U[i][1],74,77.2,html,'f6-druck f6-klein f6-unten', i===0? 'p_sig' : null);
  });
  if(R.f6Freigabe) f6T(b,U[1][0]+18,U[1][1],74,77.2,f6Hand('Freigegeben'),'f6-druck f6-unten');
}
function f6Etikett(b){
  var E=F.suchen.etikett, y0=46, y1=63, h=(y1-y0)/E.length;
  E.forEach(function(z,i){ f6T(b,29.5,80.5,y0+h*i,y0+h*(i+1),esc(ersetzen(z.t)),'f6-druck f6-etik'+(i===1?' f6-fett':''),z.id); });
}
function f6Streifen(b){
  var L=F.suchen.streifen, y0=13, y1=50, h=(y1-y0)/L.length;
  L.forEach(function(z,i){ f6T(b,38,62,y0+h*i,y0+h*(i+1),esc(ersetzen(z)).replace(/ /g,'&nbsp;'),'f6-mono'); });
}
/* Wertung: +20 je echter Fehler (Gruppe einmal), −10 je andere Markierung, Boden 0 */
function f6SuchenWertung(marks){
  var S=F.suchen, inGruppe={}, gef=[], verp=[], falsch=[];
  S.fehler.forEach(function(g){ g.forEach(function(id){ inGruppe[id]=true; }); if(g.some(function(id){ return marks[id]; })) gef.push(g[0]); else verp.push(g[0]); });
  Object.keys(marks).forEach(function(id){ if(marks[id] && !inGruppe[id]) falsch.push(id); });
  return { p:Math.max(0,20*gef.length-10*falsch.length), gef:gef, verp:verp, falsch:falsch };
}
function f6SuchenErgebnis(skip){
  var S=F.suchen, W=f6SuchenWertung(skip? {} : R.f6.marks);
  if(skip){ R.uebersprungen[2]=true; R.p6[2]=0; W.verp=S.fehler.map(function(g){ return g[0]; }); W.gef=[]; }
  else R.p6[2]=W.p;
  R.suchenErgebnis=W; stFertig(2); delete R.skip6[2];
  kopfZeichnen(2); leeren(); hintergrund(F.szenen.tisch);
  var k=karte('rz-voll');
  el('h4','rz-h4',k,t6('ergebnis'));
  if(skip) el('p','rz-klein',k,w('uebersprungen'));
  function block(ids,art,titel){ if(!ids.length) return; el('p','rz-frage f6-'+art,k,titel);
    ids.forEach(function(id){ var d=el('div','rz-fbk '+(art==='gef'?'gut':(art==='koeder'?'rz-neutral':'schlecht')),k); d.style.marginBottom='8px';
      el('p',null,d,tr(S.erkl[id]||S.erkl[f6KoederErkl(id)])); }); }
  block(W.gef,'gef','✓ '+t6('gefunden'));
  block(W.verp,'verp','✕ '+t6('verpasst'));
  var koeder=W.falsch.filter(function(id){ return S.koeder.indexOf(id)>=0; });
  /* Eine Erklaerung je Koederart, auch wenn zwei Koeder derselben Art markiert sind */
  var arten=[]; koeder.forEach(function(id){ var a=f6KoederErkl(id); if(arten.indexOf(a)<0) arten.push(a); });
  if(arten.length){ el('p','rz-frage f6-koeder',k,'• '+t6('koeder'));
    arten.forEach(function(a){ var d=el('div','rz-fbk rz-neutral',k); d.style.marginBottom='8px'; el('p',null,d,tr(S.erkl[a])); }); }
  var rest=W.falsch.length-koeder.length;
  if(rest>0) el('p','rz-klein',k,t6('falsch')+': '+rest);
  knopf(w('weiter'),f6Sinne,k,'rz-btn rz-haupt');
}
function f6KoederErkl(id){ return id==='p_ist_milch'? 'koeder_milch' : 'koeder_toleranz'; }

/* ---------- 3 · Sinnesprüfung: Ausstrich ---------- */
function f6Tipp(txt){ tippEl(txt); }
function f6Zone(b,x0,x1,y0,y1,fn){ var z=el('div','f6-zone f6-puls',b);  /* Ammar 22.12.: Ziel sichtbar */ z.style.left=x0+'%'; z.style.top=y0+'%'; z.style.width=(x1-x0)+'%'; z.style.height=(y1-y0)+'%';
  z.addEventListener('click',function(){ tonAn(); fn(); }); return z; }
function f6Sinne(){
  R.skip6={}; R.skip6[3]=function(){ R.uebersprungen[3]=true; R.p6[3]=0; stFertig(3); f6SinneFrage(true); };
  kopfZeichnen(3); leeren();
  var k=karte('rz-oben'); el('p','rz-text',k,tr(F.sinne.aufgabe));
  f6Tipp(t6('kruke'));
  var b=f6Blatt(F.szenen.offen,1);
  f6Zone(b,4,56,28,74,function(){ klack(520,0.06); f6Platte0(); });
}
function f6Platte0(){
  var b=f6Blatt(F.szenen.platte0,1); f6Tipp(t6('spatel'));
  f6Zone(b,56,94,66,88,function(){ klack(600,0.06); f6Platte1(); });
}
function f6Platte1(){
  var b=f6Blatt(F.szenen.platte1,1); f6Tipp(t6('streichen'));
  var ueber=bildEl(F.szenen.platte2,'f6-bild f6-ueber',b);
  ueber.style.clipPath='inset(0 0 100% 0)';
  var Z={x0:40,x1:62,y0:28,y1:68}, fertig=false, start=null;
  var zone=el('div','f6-zone f6-zieh',b); zone.style.left=(Z.x0-6)+'%'; zone.style.top=(Z.y0-4)+'%'; zone.style.width=(Z.x1-Z.x0+12)+'%'; zone.style.height=(Z.y1-Z.y0+8)+'%';
  /* Ammar 22.12.: Finger zeigt, wo und wohin gestrichen wird */
  var finger=el('div','f6-finger',zone); finger.innerHTML='<span class="f6-pfeil"></span><span class="f6-fhand">👆</span>';
  function lage(ev){ var r=b.getBoundingClientRect(); return { x:(ev.clientX-r.left)/r.width*100, y:(ev.clientY-r.top)/r.height*100 }; }
  function zeigen(f){ var yy=Z.y0+(Z.y1-Z.y0)*f; ueber.style.clipPath='inset(0 0 '+Math.max(0,100-yy).toFixed(1)+'% 0)'; }
  zone.addEventListener('pointerdown',function(ev){ if(fertig) return; tonAn(); start=lage(ev); try{ zone.setPointerCapture(ev.pointerId); }catch(e){} ev.preventDefault(); });
  zone.addEventListener('pointermove',function(ev){ if(fertig||!start) return; var p=lage(ev);
    var f=Math.max(0,Math.min(1,(p.y-Math.max(Z.y0,start.y-4))/(Z.y1-Z.y0))); zeigen(f); rauschen(0.15,900);
    if(f>0.05 && finger.parentNode) finger.remove();
    if(f>=0.7){ fertig=true; rauschen(0); f6Ausstrich(ueber); } });
  function los(){ start=null; rauschen(0); }
  zone.addEventListener('pointerup',los); zone.addEventListener('pointercancel',los);
  R.f6Streichen=function(){ if(fertig) return; fertig=true; f6Ausstrich(ueber); };
}
function f6Ausstrich(ueber){
  ueber.style.transition='clip-path 400ms ease, opacity 400ms ease'; ueber.style.clipPath='inset(0 0 0 0)';
  vib(10); setTimeout(function(){ f6SinneFrage(false); },420);
}
/* Frage ohne Meldung richtig/falsch; die Erklaerung folgt neutral (Brief §0) */
function f6Frage(D,setz,weiter,skip){
  var k=karte('rz-unten'); el('p','rz-frage',k,tr(D.frage));
  var liste=el('div','rz-optionen',k), fb=el('div','rz-fb',k), fertig=false;
  function nach(o){ fertig=true; liste.querySelectorAll('button').forEach(function(x){ x.disabled=true; }); setz(o); }
  mischen(D.optionen.slice()).forEach(function(o){
    var b=knopf(tr(o.text),function(){ if(fertig) return; b.classList.add('gewaehlt'); klack(700,0.05); nach(o); weiter(o,fb); },liste,'rz-option'); b.dataset.id=o.id;
  });
  if(skip){ var richtig=D.optionen.filter(function(o){ return o.richtig; })[0];
    liste.querySelector('[data-id="'+richtig.id+'"]').classList.add('gewaehlt'); fertig=true; liste.querySelectorAll('button').forEach(function(x){ x.disabled=true; }); weiter(richtig,fb,true); }
  return {k:k,liste:liste,fb:fb,fertig:function(){ return fertig; },waehlen:function(id){ var x=liste.querySelector('[data-id="'+id+'"]'); if(x) x.click(); }};
}
function f6SinneFrage(skip){
  kopfZeichnen(3); leeren();
  f6Blatt(F.szenen.platte2,1);
  var Q=f6Frage(F.sinne,function(o){ if(!skip){ R.p6[3]= o.richtig? f6Max(3) : 0; R.wahl6.sinne=o.id; stFertig(3); delete R.skip6[3]; } },
    function(o,fb,warSkip){
      var d=el('div','rz-fbk rz-neutral',fb); if(warSkip) el('h5',null,d,w('uebersprungen')); el('p',null,d,tr(F.sinne.erkl));
      knopf(w('weiter'),f6Entscheidung,fb,'rz-btn rz-haupt');
    },skip);
  R.skip6[3]=function(){ if(Q.fertig()) return; R.uebersprungen[3]=true; R.p6[3]=0; stFertig(3); f6SinneFrage(true); };
  R.f6Q=Q;
}

/* ---------- 4 · Entscheidung ---------- */
function f6Entscheidung(){
  kopfZeichnen(4); leeren(); hintergrund(F.szenen.tisch);
  var Q=f6Frage(F.entscheidung,function(o){ R.wahl6.entscheidung=o.id; R.p6[4]= o.richtig? f6Max(4) : 0; stFertig(4); },
    function(o){ setTimeout(function(){ f6Weg(o.id); },250); });
  R.skip6={}; R.skip6[4]=function(){ if(Q.fertig()) return; R.uebersprungen[4]=true; R.p6[4]=0; R.wahl6.entscheidung='a'; stFertig(4); f6Weg('a'); };
  R.f6Q=Q;
}
function f6Weg(id){
  if(id==='a') return f6Maengel();
  R.p6[5]=0; R.p6[6]=0; R.fertig[5]=true;
  if(id==='d'){ R.fertig[6]=true; return f6Ende('d'); }
  f6Unterschrift(id);
}

/* ---------- 5 · Maengel (nur Weg a) ---------- */
function f6Maengel(){
  kopfZeichnen(5); leeren();
  var b=f6Blatt(F.szenen.schreiben,1);
  var M=F.maengel, k=karte('rz-unten'); el('p','rz-frage',k,tr(M.aufgabe));
  var liste=el('div','rz-optionen',k), fb=el('div','rz-fb',k), gew={}, knoepfe={}, fertig=false;
  mischen(M.karten.slice()).forEach(function(c){
    knoepfe[c.id]=knopf(tr(c.text),function(){ if(fertig) return; gew[c.id]=!gew[c.id]; knoepfe[c.id].classList.toggle('gewaehlt',!!gew[c.id]); klack(gew[c.id]?800:400,0.05); },liste,'rz-option');
    knoepfe[c.id].dataset.id=c.id;
  });
  function vermerk(){ f6T(b,11,44,64.5,75,f6Hand(tr(M.vermerk)),'f6-druck f6-vermerk'); }
  var ok=knopf(w('fertig'),function(){
    if(fertig) return; fertig=true; ok.remove(); stFertig(5); delete R.skip6[5];
    liste.querySelectorAll('button').forEach(function(x){ x.disabled=true; });
    var r=0, f=0; M.karten.forEach(function(c){ if(gew[c.id]){ if(c.richtig) r++; else f++; } });
    var anzR=M.karten.filter(function(c){ return c.richtig; }).length;
    R.p6[5]=Math.max(0,(r===anzR? f6Max(5) : 13*r)-13*f);
    R.maengelWahl=Object.keys(gew).filter(function(x){ return gew[x]; });
    vermerk(); klack(600,0.08);
    var vd=el('div','rz-fbk rz-neutral',fb); el('p',null,vd,tr(M.vermerk));
    knopf(w('weiter'),f6Stempeln,fb,'rz-btn rz-haupt');
  },k,'rz-btn rz-haupt');
  R.skip6={}; R.skip6[5]=function(){ if(fertig) return; fertig=true; ok.remove(); R.uebersprungen[5]=true; R.p6[5]=0; stFertig(5);
    M.karten.forEach(function(c){ if(c.richtig) knoepfe[c.id].classList.add('gewaehlt'); knoepfe[c.id].disabled=true; });
    vermerk(); var d=el('div','rz-fbk rz-neutral',fb); el('h5',null,d,w('uebersprungen'));
    knopf(w('weiter'),f6Stempeln,fb,'rz-btn rz-haupt'); };
  R.maengelWaehlen=function(ids){ ids.forEach(function(id){ knoepfe[id].click(); }); ok.click(); };
}

/* ---------- 6 · Abschluss ---------- */
function f6Stempeln(){
  kopfZeichnen(6); leeren();
  var b=f6Blatt(F.szenen.stempeln,1); f6Tipp(t6('stempel'));
  var fertig=false;
  function weiter(p,skip){ if(fertig) return; fertig=true; R.p6[6]=p; stFertig(6); delete R.skip6[6]; if(skip) R.uebersprungen[6]=true; f6StempelBild(skip); }
  f6Zone(b,64,92,10,30,function(){ klack(180,0.12,'square'); vib(25); weiter(f6Max(6),false); });
  R.skip6={}; R.skip6[6]=function(){ weiter(0,true); };
}
function f6StempelBild(skip){
  kopfZeichnen(6); leeren();
  var b=f6Blatt(F.szenen.stempel,1);
  f6T(b,13,79,34.5,44.5,'ZURÜCK AN HERSTELLUNG','f6-stempel');
  var k=karte('rz-unten'); if(skip){ var d=el('div','rz-fbk rz-neutral',k); el('h5',null,d,w('uebersprungen')); }
  knopf(w('weiter'),function(){ f6Ende('a'); },k,'rz-btn rz-haupt');
}
function f6Unterschrift(id){
  R.fertig[6]=true; kopfZeichnen(6); leeren();
  var b=f6Blatt(F.szenen.schreiben,1); f6Tipp(t6('stift'));
  var fertig=false;
  f6Zone(b,40,82,60,80,function(){ if(fertig) return; fertig=true; klack(500,0.06);
    f6T(b,11,44,64.5,75,f6Hand('Freigegeben'),'f6-druck f6-vermerk f6-gross');
    R.f6Freigabe=true;
    setTimeout(function(){ f6Ende(id); },700); });
}
function f6Ende(id){
  R.weg6=id; for(var n=1;n<=6;n++) R.fertig[n]=true;
  kopfZeichnen(6); leeren();
  hintergrund(id==='a'||id==='d'? F.szenen.zurueck : F.szenen.fach);
  var k=karte('rz-unten');
  el('p','rz-text',k,tr(id==='a'? F.ergebnisRichtig : F.folge[id]));
  knopf(w('auswertung'),auswertung,k,'rz-btn rz-haupt');
}
function stationsPunkte6(){
  var o={}; for(var n=1;n<=6;n++){ o[n]= n===1? (R.p1||0) : (R.p6[n]||0); if(R.uebersprungen[n]) o[n]=0; }
  if(R.weg6 && R.weg6!=='a'){ o[5]=0; o[6]=0; }
  return o;
}
var F6STIL=[
'.f6-scroll{position:absolute;inset:0;overflow:hidden}',
'.f6-scroll.f6-z2,.f6-scroll.f6-z3{overflow:auto;touch-action:pan-x pan-y;-webkit-overflow-scrolling:touch}',
'.f6-blatt{position:relative;width:100%;container-type:inline-size}',
'.f6-z2 .f6-blatt{width:125%}.f6-z3 .f6-blatt{width:180%}',
'.rz-buehne .f6-blatt img.f6-bild{position:relative;display:block;width:100%;height:auto}',
'.rz-buehne .f6-blatt img.f6-ueber{position:absolute;left:0;top:0}',
'.f6-t{position:absolute;box-sizing:border-box;display:flex;align-items:center;color:#30343B;font:500 2.15cqw/1.15 Inter,system-ui,sans-serif;overflow:hidden;overflow-wrap:break-word;-webkit-hyphens:manual;hyphens:manual;padding:0 .3cqw;border:.25cqw solid transparent;border-radius:.6cqw}',
'.f6-t>span{display:block;width:100%}',
'.f6-fett{font-weight:700}.f6-klein{font-size:1.9cqw}.f6-eng{font-size:1.85cqw;line-height:1.05}.f6-oben{align-items:flex-start;padding-top:.8cqw}.f6-unten{align-items:flex-end}',
'.f6-kopfz{font:700 1.7cqw/1 Inter,sans-serif;color:#6B7280;align-items:flex-end}',
'.f6-hand{font-style:normal;font-family:"Segoe Print","Bradley Hand","Comic Sans MS","Chalkboard SE",cursive;color:#1F4FB3;font-weight:600}',
'.f6-notiz{font-size:5.2cqw;line-height:1.25;justify-content:center;text-align:center;transform:rotate(-2deg)}',
'.f6-etik{font-size:1.6cqw;line-height:1.05}',
'.f6-gefaess{font-size:3.6cqw;justify-content:center;text-align:center}.f6-gefaess>span{text-align:center}',
'.f6-mono{font:600 2.05cqw/1 ui-monospace,Menlo,Consolas,monospace;color:#2B2F36;white-space:nowrap;overflow:visible}',
'.f6-vermerk{font-size:3cqw;line-height:1.3;align-items:flex-start}.f6-gross{font-size:4.6cqw}',
'.f6-stempel{justify-content:center;text-align:center;color:#C8102E;font:900 4.4cqw/1.1 Montserrat,Inter,sans-serif;letter-spacing:.06em;transform:rotate(-3deg)}',
'.f6-klick{cursor:pointer;pointer-events:auto}',
'.f6-klick:active{background:rgba(232,25,43,.06)}',
'.f6-klick.mark{border-color:#E8192B;background:rgba(232,25,43,.08)}',
'.f6-klick.mark::after{content:"✕";position:absolute;right:-.2cqw;top:-.4cqw;font:900 2.2cqw/1 Inter,sans-serif;color:#E8192B}',
'.f6-zone{position:absolute;cursor:pointer;border-radius:3cqw}',
'.f6-zieh{touch-action:none;cursor:grab}',
'.f6-puls{border:.6cqw solid rgba(22,184,166,.95);box-shadow:0 0 0 0 rgba(22,184,166,.55);animation:f6puls 1.4s ease-out infinite}',
'@keyframes f6puls{0%{box-shadow:0 0 0 0 rgba(22,184,166,.55)}100%{box-shadow:0 0 0 4cqw rgba(22,184,166,0)}}',
'.f6-finger{position:absolute;left:50%;top:6%;height:88%;width:0;pointer-events:none}',
'.f6-pfeil{position:absolute;left:-.4cqw;top:0;width:.8cqw;height:100%;border-radius:1cqw;background:linear-gradient(rgba(22,184,166,0),rgba(22,184,166,.85))}',
'.f6-pfeil::after{content:"";position:absolute;left:50%;bottom:-2.6cqw;transform:translateX(-50%);border:2.4cqw solid transparent;border-top:3cqw solid rgba(22,184,166,.9)}',
'.f6-fhand{position:absolute;left:0;top:0;transform:translate(-50%,-30%);font-size:9cqw;filter:drop-shadow(0 1cqw 1.5cqw rgba(0,0,0,.5));animation:f6zieh 1.8s ease-in-out infinite}',
'@keyframes f6zieh{0%{top:0;opacity:0}15%{opacity:1}80%{top:80%;opacity:1}100%{top:85%;opacity:0}}',
'.f6-tabs,.f6-unter{display:flex;flex-wrap:wrap;gap:5px;padding:0 3% 5px;box-sizing:border-box;width:100%;max-width:600px;margin:0 auto}',
'.f6-unter:empty{display:none}',
'.f6-tab{font:700 12px Inter,sans-serif;border:1.5px solid #E5E0D8;background:#fff;color:#23272E;border-radius:10px;padding:6px 9px;cursor:pointer}',
'.f6-tab.klein{font-size:11.5px;padding:5px 8px}',
'.f6-tab.an{border-color:#16B8A6;background:#E9FBF8}',
'.f6-leiste{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:6px 3% 4px;box-sizing:border-box;width:100%;max-width:600px;margin:0 auto}',
'.f6-leiste .rz-btn{margin:0;padding:9px 12px;font-size:13px}.f6-zahl{flex:1 1 auto;font:600 12.5px Inter,sans-serif;color:#4B5563}',
'.rz-frage.f6-gef{color:#0E7C6E}.rz-frage.f6-verp{color:#B4141F}.rz-frage.f6-koeder{color:#4B5563}'
].join('\n');

var STIL=[
'#rezScreen{position:fixed;inset:0;z-index:60;background:#F6F3EC;color:#23272E;overflow:hidden}',
'#rezScreen.active{display:block}',
'.rz-wrap{height:100%;display:flex;flex-direction:column;align-items:center;padding-top:env(safe-area-inset-top,0px)}',
/* Computer: feste Telefonmasse, Vergroesserung per zoom (desktopMass) */
'#rezScreen.rz-desk.active{display:flex;align-items:center;justify-content:center}',
'#rezScreen.rz-desk .rz-wrap{height:'+DESK_H+'px;width:'+DESK_B+'px;padding-top:0}',
'#rezScreen.rz-desk .rz-kopf{max-width:none}',
'#rezScreen.rz-desk .rz-buehne{width:'+DESK_B+'px}',
'.rz-kopf{width:100%;max-width:600px;display:flex;align-items:center;gap:8px;padding:6px 10px;min-height:44px;font:600 13px/1.2 Inter,system-ui,sans-serif}',
'.rz-kopf-titel{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:Montserrat,Inter,sans-serif;font-weight:800}',
/* R2-01: Hinweiszeile und Karten ausserhalb der Buehne */
'.rz-kopf-titel{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.15}',
'.rz-tippzeile .rz-pvorgabe b{font-size:12.5px;white-space:nowrap}.rz-tippzeile .rz-pvorgabe span{font-size:10.5px;color:#4B5563;white-space:normal}.rz-pwert.ok{color:#5BE3A0}',
'.rz-tippzeile{width:100%;max-width:600px;box-sizing:border-box;padding:0 3% 6px;display:flex;gap:6px;align-items:stretch}',
'.rz-tippzeile:empty{display:none}',
'.rz-tippzeile .rz-tipp{position:static;flex:1 1 auto;min-height:32px;display:flex;align-items:center;justify-content:center;left:auto;right:auto;top:auto}',
'.rz-tippzeile .rz-tipp:empty{background:transparent}',
'.rz-tippzeile .rz-soll{position:static;transform:none;flex:0 0 auto;display:flex;flex-direction:column;justify-content:center}',
'.rz-dock{width:100%;max-width:600px;box-sizing:border-box;padding:0 3%;flex:0 0 auto}',
'.rz-dock:empty{display:none}',
'.rz-dock-oben{padding-bottom:6px;max-height:40%;overflow:auto}',
'.rz-dock-unten{padding-top:6px;max-height:58%;overflow:auto;-webkit-overflow-scrolling:touch}',
'.rz-buehne{container-type:inline-size}',
'.rz-dock-unten:has(.rz-displaykarte){max-height:none}',
'.rz-chip.gesetzt.falsch{border-color:#E8192B;background:#FDECEE;color:#9B1220}',
'.rz-etwarn:empty{display:none}.rz-etwarn{margin:0 0 8px;padding:9px 11px;border-radius:10px;background:#FDECEE;color:#9B1220;font:600 13px/1.4 Inter,sans-serif}.rz-etwarn p{margin:3px 0 0}.rz-etwarn .rz-klein{color:#B4434F}',
'.rz-etliste{margin:0 0 10px;padding:10px 12px;border-radius:12px;background:#fff;border:1.5px solid #E5E0D8}.rz-etliste h5{margin:0 0 6px;font:800 13px Inter,sans-serif}',
'.rz-etz{display:flex;gap:8px;align-items:flex-start;padding:4px 0;font:600 12.5px/1.35 Inter,sans-serif;border-top:1px solid #F0ECE4}.rz-etz small{font-weight:700}.rz-etz em{display:block;font-style:normal;font-weight:500;color:#6B7280}',
'.rz-etz-m{flex:0 0 18px;text-align:center;font-weight:800}.rz-etz.ok .rz-etz-m,.rz-etz.ok small{color:#22A565}.rz-etz.falsch .rz-etz-m,.rz-etz.falsch small,.rz-etz.fehlt .rz-etz-m,.rz-etz.fehlt small{color:#E8192B}.rz-etz.weg .rz-etz-m,.rz-etz.weg small{color:#D97706}',
'.rz-pfb:empty{display:none}.rz-pfb{margin:10px 0 0;padding:9px 11px;border-radius:10px;background:#4A2A2E;color:#FFD9DC;font:600 13px/1.4 Inter,sans-serif}.rz-pfb ul{margin:4px 0;padding-inline-start:18px}.rz-pfb p{margin:4px 0 0;color:#F3E6E7}',
'.rz-wmeldung{margin:-4px 0 10px;padding:9px 12px;border-radius:10px;font:600 13px/1.4 Inter,sans-serif}.rz-wmeldung.falsch{background:#FDECEE;color:#9B1220}.rz-wmeldung.richtig{background:#E9F8EF;color:#14683A}',
'.rz-wkarte.falsch{border-color:#E8192B;opacity:.75}.rz-wkarte.richtig{border-color:#22A565;background:#F2FBF5}',
'.rz-tippzeile .rz-soll i{display:block;font:700 10.5px/1.2 Inter,sans-serif;font-style:normal;margin-top:2px}.rz-tippzeile .rz-soll i:empty{display:none}',
'.rz-tippzeile .rz-soll.ok{border-color:#22A565;background:#EAF8EF;color:#14683A}.rz-tippzeile .rz-soll.teil{border-color:#16B8A6}.rz-tippzeile .rz-soll.abw{border-color:#F29E1F;background:#FFF6E6;color:#8A4B00}',
'.rz-zaehler{position:absolute;z-index:35;transform:translate(-50%,-50%);background:#23272E;color:#fff;border-radius:999px;padding:3px 9px;font:800 12px/1.2 Inter,sans-serif;pointer-events:none}.rz-zaehler.ok{background:#22A565}',
'',
'.rz-ausschnitt{flex:1 1 0;min-height:120px;width:100%;max-width:600px;box-sizing:border-box;border-radius:14px;background-color:#EDE9E1;background-repeat:no-repeat;background-size:100% auto;background-position:50% 22%}',
'.rz-wrap .rz-dock .rz-karte{position:relative;left:auto;right:auto;top:auto;bottom:auto;max-height:none!important;overflow:visible!important;box-shadow:0 3px 12px rgba(35,39,46,.10)}',
'.rz-wrap .rz-dock .rz-rhinweis,.rz-wrap .rz-dock .rz-lupe{position:static;transform:none;left:auto;top:auto;bottom:auto;width:auto;max-height:none;margin:0}',
'.rz-pad.rz-pad-rechner{grid-template-columns:repeat(4,1fr);gap:5px;margin:8px 0}.rz-pad-rechner .rz-taste{padding:7px 0;font-size:16px}',
'.rz-pad-rechner .rz-op{background:#EEF8F6;border-color:#BFE7DF;color:#0F7F72}.rz-pad-rechner .rz-breit{grid-column:span 2}.rz-pad-rechner .rz-gleich{background:#16B8A6;border-color:#16B8A6;color:#fff}',
'.rz-rwert{white-space:nowrap;overflow:hidden;direction:ltr;max-width:55%}',
'.rz-wrap .rz-dock .rz-displaykarte{position:relative;left:auto;top:auto;width:auto}',
'.rz-buehne.rz-nurtext{background:#F6F3EC}',
'.rz-buehne.rz-nurtext>:not(.rz-karte):not(.rz-leiste){visibility:hidden}',
'.rz-zu,.rz-skip{border:1.5px solid #E5E0D8;background:#fff;color:#23272E;border-radius:10px;padding:6px 10px;font:700 12px Inter,sans-serif;cursor:pointer}',
'.rz-punkte{display:flex;gap:4px}.rz-dot{width:7px;height:7px;border-radius:50%;background:#E5E0D8}.rz-dot.fertig{background:#16B8A6}.rz-dot.jetzt{background:#E8192B}',
'.rz-buehne{position:relative;flex:0 0 auto;width:min(100vw,calc((100dvh - 52px - env(safe-area-inset-top,0px)) * 864 / 1536));aspect-ratio:864/1536;overflow:hidden;background:#EDE9E1;border-radius:14px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}',
'.rz-buehne img{position:absolute;display:block;pointer-events:none;-webkit-user-drag:none}',
'.rz-szene{left:0;top:0;width:100%;height:100%;object-fit:cover;position:absolute}',
'.rz-blende{transition:opacity .12s linear}.rz-wand{pointer-events:none;transition:opacity .25s}.rz-rand{z-index:40}',
'.rz-teil{transform:translate(-50%,-50%);z-index:20}.rz-buehne img.greifbar{pointer-events:auto;cursor:grab;touch-action:none}',
'.rz-haufen{z-index:24;transform:translate(-50%,-85%)}.rz-schale-klein{transform:translate(-50%,-62%)}.rz-blob{z-index:22;transform:translate(-50%,-70%)}',
'.rz-teil.kopf{transform:translate(-50%,-50%) rotate(180deg)}.rz-karteblatt{z-index:45}',
'.rz-pistill{z-index:30;transform-origin:50% 100%}.rz-pschatten{position:absolute;z-index:18;pointer-events:none;width:17.4%;height:3%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(closest-side,rgba(40,34,26,.34),rgba(40,34,26,0))}',
'.rz-griff{position:absolute;z-index:25;border-radius:999px;border:2px dashed rgba(22,184,166,.55);background:rgba(22,184,166,.08);transform:translate(-50%,-50%);pointer-events:none}',
'.rz-ring{position:absolute;z-index:46;right:3%;top:8%;width:38px;height:38px}.rz-ring circle{fill:none;stroke-width:4}.rz-ring .bg{stroke:rgba(35,39,46,.15)}.rz-ring .fg{stroke:#16B8A6;stroke-linecap:round;transition:stroke-dashoffset .12s linear}',
'.rz-karte{position:absolute;z-index:50;left:4%;right:4%;background:rgba(255,255,255,.97);border-radius:16px;padding:12px 14px;box-shadow:0 10px 30px rgba(35,39,46,.18);font:500 14px/1.45 Inter,system-ui,sans-serif;color:#23272E}',
/* Hoehe nach Inhalt: keine leere weisse Flaeche unter kurzem Text */
'.rz-karte.rz-voll{top:2.5%;bottom:auto;max-height:95%;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y}',
'.rz-karte.rz-unten{bottom:3%;max-height:62%;overflow:auto;touch-action:pan-y}.rz-karte.rz-oben{top:2.5%;max-height:45%;overflow:auto}',
'.rz-papier{background:#FFFDF8}',
'.rz-text{margin:0 0 12px;font-size:15px}.rz-frage{margin:0 0 10px;font-weight:700;font-size:15px}.rz-klein{font-size:12.5px;color:#4B5563;margin:6px 0}.rz-h4{margin:4px 0 10px;font:800 15px Montserrat,Inter,sans-serif}',
'.rz-btn{font:700 14px Inter,sans-serif;border:1.5px solid #E5E0D8;background:#fff;color:#23272E;border-radius:12px;padding:10px 16px;cursor:pointer;margin:6px 6px 0 0}',
'.rz-btn.rz-haupt{background:#E8192B;border-color:#E8192B;color:#fff}.rz-btn.rz-warn{background:#23272E;border-color:#23272E;color:#fff}.rz-btn:disabled{opacity:.45}',
'.rz-optionen{display:flex;flex-direction:column;gap:8px}.rz-option{text-align:start;font:600 14px/1.4 Inter,sans-serif;border:2px solid #E5E0D8;background:#fff;border-radius:12px;padding:11px 12px;cursor:pointer;color:#23272E}',
'.rz-option.gewaehlt{border-color:#16B8A6;background:#E9FBF8}.rz-option.erledigt{border-color:#16B8A6}.rz-option:disabled{opacity:.6}',
'.rz-reihe{display:flex;flex-wrap:wrap;gap:4px;margin-top:8px}',
'.rz-fb{margin-top:10px}.rz-fbk{border-radius:12px;padding:10px 12px;white-space:pre-line}.rz-fbk.gut{background:#E9FBF8;border:1.5px solid #2DDDC4}.rz-fbk.schlecht{background:#FDECEE;border:1.5px solid #E8192B}.rz-fbk h5{margin:0 0 4px;font-size:14px}.rz-fbk p{margin:0}',
'.rz-m16{margin:4px -6px 0;direction:ltr}',
'.rz-monitor{background:#11241F;color:#D9F2E7;border-radius:12px;padding:10px 12px;margin-bottom:12px;font:500 13.5px/1.5 Inter,sans-serif}.rz-monitor-kopf{font-weight:800;color:#9BE7C8;margin-bottom:6px;font-size:12px;letter-spacing:.04em}.rz-cave{margin:0}',
'.rz-hilfe{background:#FFF6D6;border:1px dashed #D4A574;border-radius:10px;padding:6px 10px;font-size:13px;margin-bottom:10px;direction:ltr}',
'.rz-rechnen{display:flex;flex-direction:column;gap:6px;direction:ltr}.rz-rfeld{display:flex;align-items:center;gap:8px;border:2px solid #E5E0D8;border-radius:10px;padding:8px 10px;background:#fff;font:600 13px Inter,sans-serif;color:#23272E;cursor:pointer}',
'.rz-rfeld.aktiv{border-color:#16B8A6}.rz-rfeld.leer{border-color:#E8192B}.rz-rfeld.ok{border-color:#2DDDC4;background:#F2FDFB}.rz-rname{flex:1 1 auto;text-align:left}.rz-rwert{min-width:70px;text-align:right;font:800 16px Inter,sans-serif;font-variant-numeric:tabular-nums}',
'.rz-pad{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:10px 0;direction:ltr}.rz-taste{font:800 18px Inter,sans-serif;padding:10px 0;border-radius:10px;border:1.5px solid #E5E0D8;background:#fff;color:#23272E}',
'.rz-wkarte{display:block;width:100%;text-align:start;border:2px solid #E5E0D8;border-radius:14px;padding:12px 14px;background:#fff;color:#23272E;margin-bottom:10px;cursor:pointer}.rz-wkarte b{display:block;font-size:14px;margin-bottom:3px}.rz-wkarte span{font-size:12px;color:#4B5563}',
'.rz-anzeige{position:absolute;z-index:40;transform:translate(-50%,-50%);background:#11241F;color:#9BE7C8;border-radius:10px;padding:5px 10px;font-variant-numeric:tabular-nums;text-align:center;box-shadow:0 4px 12px rgba(0,0,0,.22);font-family:Inter,sans-serif}',
'.rz-wert{font-size:15px;font-weight:800;letter-spacing:.03em}.rz-anzeige small{display:block;font-size:10px;opacity:.75}.rz-stabil{display:inline-block;width:9px;height:9px;border-radius:50%;background:#6B7280;margin-inline-end:6px;vertical-align:middle}.rz-stabil.an{background:#36D399}',
'.rz-wknopf{position:absolute;z-index:42;transform:translate(-50%,-50%);font:700 12px/1 Inter,sans-serif;color:#fff;background:#16B8A6;border:0;border-radius:999px;padding:10px 14px;cursor:pointer;white-space:nowrap}.rz-wknopf.hell{background:#4B5563}.rz-wknopf.ok{background:#23272E}',
'.rz-tuer{position:absolute;z-index:35;transform:translate(-50%,-50%);border:2px dashed rgba(22,184,166,.45);border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.08);cursor:pointer}.rz-tuer span{background:#16B8A6;color:#fff;border-radius:999px;padding:7px 13px;font:700 12px Inter,sans-serif;white-space:nowrap}',
'.rz-tipp{position:absolute;z-index:44;left:3%;right:3%;top:1.5%;background:rgba(17,36,31,.86);color:#D9F2E7;border-radius:10px;padding:7px 10px;font:600 12px/1.35 Inter,sans-serif;text-align:center;pointer-events:none}',
'.rz-leiste{position:absolute;z-index:48;left:3%;right:3%;bottom:2%;display:flex;justify-content:space-between;gap:6px}.rz-leiste .rz-btn{margin:0;padding:9px 12px;font-size:13px}',
'.rz-tropfen{position:absolute;z-index:41;width:1.2%;height:.9%;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:rgba(255,236,170,.95);transform:translate(-50%,-50%);animation:rzTropf .35s ease-in forwards}',
'@keyframes rzTropf{to{transform:translate(-50%,900%);opacity:.3}}',
'.rz-kartenbild{position:relative;width:100%;aspect-ratio:864/645;overflow:hidden;border-radius:12px;margin:0 0 10px;container-type:inline-size}',
'.rz-kb-in{position:absolute;left:0;top:-8%;width:100%;aspect-ratio:864/1536}.rz-kb-in img{position:absolute;inset:0;width:100%;height:100%;display:block}',
'.rz-blase{background:#fff;border:2px solid #23272E;border-radius:14px;padding:8px 12px;margin:8px 0;font-style:italic}',
'.rz-etik{position:absolute;z-index:21;display:flex;align-items:center;justify-content:center;pointer-events:none;overflow:hidden}',
'.rz-etik-in{width:100%;text-align:center;color:#23272E;font:700 clamp(6px,2.4cqw,13px)/1.15 Inter,sans-serif;padding:0 3%;word-break:break-word}',
'.rz-etik-mini .rz-etik-in{font:600 clamp(3px,.75cqw,6px)/1.2 Inter,sans-serif;text-align:left}',
'.rz-etik-mini{background:none;overflow:visible;filter:drop-shadow(0 .3px .4px rgba(0,0,0,.12))}',
'.rz-etik-teil .rz-etik-in{font-size:clamp(5px,1.8cqw,10px)}.rz-etik-schmal .rz-etik-in{font-size:clamp(4px,1.4cqw,8px)}.rz-etik.kopf .rz-etik-in{transform:rotate(180deg)}',
'.rz-lupe{position:absolute;z-index:52;left:33%;top:60%;width:63%;max-height:38%;overflow:hidden;background:#fff;border-radius:12px;box-shadow:0 10px 30px rgba(35,39,46,.25);padding:6px}',
'.rz-linie{position:absolute;inset:0;width:100%;height:100%;z-index:51;pointer-events:none}',
'.rz-etikett-blatt{border:1.5px solid #23272E;border-radius:8px;background:#fff;padding:8px 10px;min-height:70px;font:600 12.5px/1.45 Inter,sans-serif;color:#23272E;display:flex;flex-direction:column;gap:3px;margin-bottom:10px}',
'.rz-etikett-blatt.klein{font-size:11.5px}.rz-lupe .rz-etikett-blatt{margin:0;font-size:10.5px;line-height:1.35;gap:1px;min-height:0}.rz-etikett-leer{color:#9CA3AF}',
'.rz-pool{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}',
'.rz-chip{font:600 12.5px/1.3 Inter,sans-serif;border:1.5px solid #2DDDC4;background:#F2FDFB;color:#23272E;border-radius:10px;padding:7px 9px;text-align:left;cursor:grab;touch-action:none}.rz-chip small{display:block;font-size:10px;color:#6B7280}',
'.rz-chip.gesetzt{border:0;background:transparent;padding:1px 0;cursor:pointer}',
'.rz-geist{position:fixed;z-index:9999;pointer-events:none;transform:translate(-50%,-60%);box-shadow:0 8px 20px rgba(0,0,0,.2)}',
'.rz-doc-titel{margin:0 0 8px;font:800 16px Montserrat,Inter,sans-serif}.rz-doc-zeile{display:flex;justify-content:space-between;gap:8px;font-size:12.5px;margin:6px 0}',
'.rz-tab{width:100%;border-collapse:collapse;font-size:11.5px;margin:6px 0}.rz-tab th,.rz-tab td{border-bottom:1px solid #E5E0D8;padding:5px 3px;text-align:left;vertical-align:top}',
'.rz-abw{background:#FFF1D6}',
'.rz-fehlerliste{margin:6px 0;padding-inline-start:18px;font-size:13px}.rz-fehlerliste li{margin-bottom:6px}.rz-fehlerliste b{display:block}',
'.rz-fehler-wo{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}.rz-fehler-wo span{font-size:11.5px;background:#F1EEE8;border-radius:6px;padding:2px 6px}',
'.rz-dos{position:absolute;z-index:48;transform:translate(-50%,-50%);width:15%;aspect-ratio:1;border-radius:50%;border:3px solid #fff;background:#16B8A6;color:#fff;font:800 30px/1 Inter,sans-serif;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.3);touch-action:none;cursor:pointer;-webkit-user-select:none;user-select:none}.rz-dos-minus{background:#23272E}.rz-dos:active{transform:translate(-50%,-50%) scale(.92)}',
'.rz-karte.rz-auto{bottom:auto;max-height:95%}.rz-karte.rz-oben.rz-oben-lang{max-height:52%}.rz-karte.rz-knopfkarte{padding-top:10px;padding-bottom:10px}.rz-knopfkarte .rz-reihe{margin:0}',
/* Protokoll: Tabelle passt immer in die Breite, nichts zum Wischen */
'.rz-protokoll{overflow-x:hidden}.rz-protokoll .rz-tab{table-layout:fixed;font-size:10.5px}.rz-protokoll .rz-tab th,.rz-protokoll .rz-tab td{padding:4px 2px;overflow-wrap:anywhere;-webkit-hyphens:manual;hyphens:manual}',
'.rz-protokoll .rz-tab col.c1{width:27%}.rz-protokoll .rz-tab col.c2{width:13%}.rz-protokoll .rz-tab col.c3{width:11%}.rz-protokoll .rz-tab col.c4{width:13%}.rz-protokoll .rz-tab col.c5{width:15%}.rz-protokoll .rz-tab col.c6{width:21%}',
'.rz-sterne{font-size:28px;color:#E8192B;letter-spacing:4px;margin-bottom:6px}.rz-fallkarte{position:static!important;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:12px;margin-bottom:10px}.rz-lehre{border-inline-start:3px solid #2DDDC4;padding-inline-start:8px}',
'.rz-schild{position:absolute;z-index:23;transform:translate(-50%,0);background:#fff;border-radius:999px;padding:3px 9px;font:700 11px Inter,sans-serif;box-shadow:0 2px 6px rgba(0,0,0,.12)}',
'.rz-mitte{left:50%;top:45%;width:30%}',
'.rz-fschale{position:absolute;z-index:15;overflow:hidden;-webkit-mask-image:radial-gradient(ellipse 50% 50% at 50% 50%,#000 78%,transparent 100%);mask-image:radial-gradient(ellipse 50% 50% at 50% 50%,#000 78%,transparent 100%)}',
'.rz-buehne .rz-fschale-bild{position:absolute;height:auto;max-width:none;transition:opacity .35s}',
'.rz-plopp{z-index:24;animation:rzPlopp .4s ease-in forwards}@keyframes rzPlopp{from{transform:translate(-50%,-50%) scale(1)}to{transform:translate(-50%,40%) scale(.5);opacity:0}}',
'.rz-soll{position:absolute;z-index:40;transform:translate(-50%,0);background:#fff;color:#23272E;border:1.5px solid #16B8A6;border-radius:10px;padding:4px 9px;font:700 11.5px/1.25 Inter,sans-serif;text-align:center;white-space:nowrap;box-shadow:0 3px 10px rgba(0,0,0,.12)}',
'.rz-soll b{display:block;font-size:14px;font-variant-numeric:tabular-nums}',
'.rz-debug{position:fixed;z-index:9998;right:4px;top:48px;max-width:58vw;max-height:40vh;overflow:auto;margin:0;background:rgba(0,0,0,.72);color:#9BE7C8;font:10px/1.35 ui-monospace,monospace;padding:6px;border-radius:6px;pointer-events:none;white-space:pre-wrap}',
/* REZ_02 · Ruehrsystem */
'.rz-buehne img.rz-r{transform:translate(-50%,-50%);z-index:20;transition:opacity .25s}.rz-buehne img.rz-r.zieht{filter:drop-shadow(0 8px 10px rgba(0,0,0,.25));z-index:60}.rz-buehne img.weg{opacity:0!important;pointer-events:none!important}',
'/* REZ_03 · Kapseln (07.12.2026) */',
'.rz-skalakarte{text-align:center}.rz-skala{display:block;width:150px;height:auto;margin:4px auto 8px}',
'.rz-volreihe{display:flex;align-items:center;justify-content:center;gap:12px;margin:4px 0 8px}.rz-volreihe .rz-taste{min-width:52px}',
'.rz-volwert{min-width:96px;text-align:center;font:800 20px Inter,sans-serif}',
'.rz-dichtezeile{font:700 15px Inter,sans-serif;margin:4px 0 8px;text-align:center}.rz-dichtefeld{width:100%;box-sizing:border-box;margin-bottom:8px}',
'.rz-kapzahl{position:absolute;z-index:22;transform:translate(-50%,-50%);width:20%;display:flex;flex-wrap:wrap;justify-content:center;gap:0;pointer-events:none}.rz-kapzahl img{width:19%;height:auto}',
'.rz-boot{position:absolute;z-index:30;width:24%;transform:translate(-50%,-50%);touch-action:none}.rz-boot.zieht{z-index:60;filter:drop-shadow(0 8px 10px rgba(0,0,0,.25))}',
'.rz-buehne .rz-boot img.rz-boot-s{position:static;display:block;width:100%;height:auto;transform:none;pointer-events:none}.rz-buehne .rz-boot img.rz-boot-h{position:absolute;left:50%;top:38%;width:70%;height:auto;transform:translate(-50%,-50%);pointer-events:none}',
'.rz-buehne .rz-kapbeutel img,.rz-buehne .rz-kapzahl img{position:static;transform:none}',
'.rz-boot-et{text-align:center;font:700 10.5px/1.15 Inter,sans-serif;color:#23272E;margin-top:2px;pointer-events:none}',
'.rz-kapbeutel{position:absolute;z-index:30;width:20%;transform:translate(-50%,-50%);display:flex;flex-wrap:wrap;justify-content:center;gap:2px;padding:6px;border-radius:10px;background:rgba(255,255,255,.55);border:1px solid rgba(0,0,0,.1);touch-action:none}.rz-kapbeutel img{width:28%;height:auto;pointer-events:none}.rz-kapbeutel .rz-boot-et{width:100%}',
'.rz-abstreifer{position:absolute;z-index:50;width:30%;height:2.6%;transform:translate(-50%,-50%);border-radius:6px;background:linear-gradient(#C3C8CE,#8F969E);box-shadow:0 3px 6px rgba(0,0,0,.25);cursor:grab;touch-action:none}',
'.rz-zaehler.ok{background:#16B8A6;color:#fff}',
'.rz-klopf{animation:rzKlopf .22s ease-out}',
/* 08.12.2026 · sichtbares Fuellen und Abstreifen, Rezept-Fenster */
'.rz-zylpulver{position:absolute;z-index:6;background:linear-gradient(90deg,#ECEBE6,#FBFBF8 45%,#E7E5DE);border-radius:0 0 6px 6px;pointer-events:none;transition:top .18s,height .18s;opacity:.97}',
'.rz-zylstrahl{position:absolute;z-index:7;width:1.6%;transform:translateX(-50%);background:linear-gradient(#fff0,#F7F6F1 30%,#F7F6F1);border-radius:3px;opacity:0;transition:opacity .12s;pointer-events:none}.rz-zylstrahl.an{opacity:.95}',
'.rz-zyldose{position:absolute;z-index:8;transform:translate(-50%,-50%);background:#fff;border:1.5px solid #23272E;border-radius:8px;padding:2px 8px;font:800 11px Inter,sans-serif;pointer-events:none;white-space:nowrap}',
'.rz-aufdecken{position:absolute;z-index:4;pointer-events:none}',
'.rz-kachel{position:absolute;overflow:hidden;opacity:0;transition:opacity .25s}.rz-kachel.an{opacity:1}.rz-kachel img{position:absolute;max-width:none}',
'.rz-pulverwelle{position:absolute;left:4%;right:4%;bottom:100%;height:170%;border-radius:50% 50% 0 0;background:radial-gradient(ellipse at 50% 100%,#FBFAF6 0,#F1EFE8 55%,#fff0 75%);opacity:0;transition:opacity .15s}.rz-abstreifer.auf .rz-pulverwelle{opacity:1}',
'.rz-kippt{transform:translate(-50%,-50%) rotate(-38deg)!important;transition:transform .35s}',
'.rz-einblenden{animation:rzEin .9s ease-in forwards;opacity:0}@keyframes rzEin{to{opacity:1}}',
'.rz-zaehler.dreht{animation:rzDreh .3s linear}@keyframes rzDreh{to{transform:translate(-50%,-50%) rotate(360deg)}}',
'.rz-merkk{white-space:nowrap}',
'.rz-merk{background:#FFF6D6;border:1px dashed #D4A574;border-radius:10px;padding:6px 10px;margin:0 0 10px;font:500 12.5px/1.45 Inter,sans-serif;color:#23272E}.rz-merk p{margin:2px 0}',
'.rz-merk-mon{background:#1B3A32;border-color:#3E7564;color:#D9F2E7}',
'.rz-merkfenster{position:fixed;inset:0;z-index:200;background:rgba(20,20,20,.6);display:flex;align-items:center;justify-content:center;padding:16px}.rz-merkfenster .rz-karte{width:min(100%,460px)}',
'.rz-dmasse{text-align:center;font:700 14px Inter,sans-serif;margin:0 0 4px}',
'.rz-dichtezahlen{direction:ltr}',
'.rz-volwert.leer{color:#E30613}',
'@keyframes rzKlopf{0%{transform:translateY(0)}30%{transform:translateY(-1.2%)}60%{transform:translateY(.6%)}100%{transform:translateY(0)}}',
'.rz-prueftab{font:600 12px/1.35 Inter,sans-serif;margin:6px 0}.rz-pz{margin:6px 0}',
'.rz-pgitter{display:grid;grid-template-columns:repeat(5,1fr);gap:3px}.rz-pgitter div{background:#fff;border:1px solid #E4DED3;border-radius:6px;padding:2px 4px;display:flex;justify-content:space-between;align-items:baseline}.rz-pgitter small{color:#8A9098;font-size:9.5px}.rz-pgitter span{font-weight:700}',
'.rz-folge{background:#FDECEC;border-radius:8px;padding:8px 10px}',
'.rz-tab4{table-layout:auto}.rz-tab4 td,.rz-tab4 th{word-break:normal;overflow-wrap:normal;hyphens:manual}',
'.rz-hzone{position:absolute;z-index:44;border:2px dashed rgba(14,124,107,.45);background:rgba(255,255,255,.04);border-radius:14px;cursor:pointer;padding:0}.rz-hzone.an{border:3px solid #16B8A6;background:rgba(22,184,166,.20);box-shadow:0 0 0 3px rgba(22,184,166,.25)}',
'.rz-fbk.rz-neutral{background:#F2F0EB;border:1.5px solid #CFC8BC}',
'.rz-zone{position:absolute;z-index:44;border:2px dashed rgba(14,124,107,.55);background:rgba(14,124,107,.07);border-radius:999px;pointer-events:none;animation:rzPuls 1.6s ease-in-out infinite}.rz-zone.eckig{border-radius:10px}.rz-zone.ok{border-color:#16B8A6;background:rgba(22,184,166,.22);animation:none}',
'@keyframes rzPuls{50%{opacity:.35}}',
'.rz-feld{position:absolute;z-index:45}',
'.rz-rlabel{position:absolute;z-index:21;transform:translate(-50%,0);width:22%;text-align:center;font:700 10.5px/1.15 Inter,sans-serif;color:#23272E;pointer-events:none}',
'.rz-tablett{position:absolute;left:3%;right:3%;bottom:2%;height:21%;z-index:10;border-radius:16px;background:rgba(255,255,255,.55);border:1.5px solid rgba(0,0,0,.06)}',
'.rz-buehne img.rz-tkruke{transform:translate(-50%,-80%)}',
'.rz-rhinweis{position:absolute;z-index:44;left:3%;right:3%;bottom:9%;background:rgba(255,255,255,.93);color:#23272E;border-radius:10px;padding:6px 10px;font:600 12px/1.35 Inter,sans-serif;text-align:center;pointer-events:none}',
'.rz-displaykarte{position:absolute;left:5%;width:90%;top:14%;z-index:70;background:#2B3542;color:#E8EEF5;border-radius:16px;padding:14px 12px 12px;box-shadow:0 12px 30px rgba(0,0,0,.35);font:600 14px Inter,sans-serif}',
'.rz-displaykarte h4{margin:0 0 8px;font:800 15px Inter,sans-serif;color:#fff}.rz-phase{border-top:1px solid #45515F;padding:9px 0 4px}.rz-phase b{display:block;margin-bottom:6px;color:#9FD8F0}',
'.rz-pzeile{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:5px 0}.rz-plbl{flex:1 1 auto;font-size:12.5px;color:#B9C4D0}',
'.rz-pwert{min-width:4.2em;text-align:center;font:800 18px ui-monospace,Menlo,monospace;color:#fff}',
'.rz-pm{width:44px;height:44px;border-radius:10px;border:1.5px solid #5C6B7C;background:#36424F;color:#fff;font:800 22px Inter,sans-serif;cursor:pointer;touch-action:manipulation}',
'.rz-displaykarte .rz-pstart{width:100%;margin:10px 0 0;height:48px;font-size:16px;background:#16B8A6;border-color:#16B8A6}',
'.rz-geraetanzeige{position:absolute;left:38.1%;top:15.5%;width:23.8%;height:18%;z-index:30;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#CFE9F7;font:700 11px/1.25 ui-monospace,Menlo,monospace;padding:2%;pointer-events:none}',
'.rz-geraetanzeige .gross{font-size:19px;color:#fff}.rz-geraetanzeige .meldung{font:800 12px/1.25 Inter,sans-serif;color:#fff}',
'.rz-wackel{position:absolute;left:27.9%;top:59%;width:44.3%;height:21.4%;z-index:5;background-size:225.7% 467.3%;background-position:50.07% 75.08%;pointer-events:none}',
'@keyframes rzWackel{0%{transform:translate(0,0)}25%{transform:translate(1px,0)}50%{transform:translate(0,1px)}75%{transform:translate(-1px,0)}}',
'@media (prefers-reduced-motion: reduce){.rz-wackel{animation:none!important}}',
'.rz-fortschritt{position:absolute;left:20%;right:20%;bottom:12%;height:6px;border-radius:9px;background:rgba(0,0,0,.12);z-index:40;overflow:hidden}.rz-fortschritt i{display:block;height:100%;width:0;background:#0E7C6B}',
'.rz-rtitel{position:absolute;left:0;right:0;top:9%;z-index:40;text-align:center;font:800 18px Montserrat,Inter,sans-serif;color:#23272E}'
].join('\n');
function stil(){ if(document.getElementById('rzStil')) return; var s=document.createElement('style'); s.id='rzStil'; s.textContent=STIL+'\n'+F6STIL; document.head.appendChild(s); }

/* ---------- Eintritt ---------- */
function start(id){
  stopSchleife(); var nr=++OFFEN;
  var fall=META.faelle.filter(function(f){ return f.id===id; })[0] || META.faelle[0];
  return Promise.all([skript(fall.src), skript('js/m16.js')]).then(function(){
    if(nr!==OFFEN) return;
    F=window.REZ_FAELLE[fall.id];
    R={ fall:fall, falsch:false, fehler:[], uebersprungen:{}, fertig:{}, p1:0, p2:0, p8:0, werte:{}, ticks:[] };
    if(window.pcTrack) pcTrack('case-start-rez_'+fall.id);
    B=null;
    geruest(); startSchleife(); s0();
    bilderVorladen([F.szenen.freigabe,F.szenen.kuehl,META.bilder.bank].filter(Boolean));
  });
}
function open(id){
  stil(); geruest();
  el('p','rz-laden',buehne,w('laden')).style.cssText='position:absolute;inset:0;display:grid;place-items:center;font:600 14px Inter,sans-serif';
  var nr=++OFFEN;
  return skript('data/rez_meta.js').then(function(){ META=window.REZ_META; if(nr!==OFFEN) return; var p=start(id||'01'); nr=OFFEN; return p; })
  .catch(function(e){
    if(nr!==OFFEN) return; try{ console.warn(e); }catch(x){}
    buehne.replaceChildren();
    var k=el('div','rz-karte rz-unten',buehne); el('p','rz-text',k,w('ladeFehler')); knopf(pcLadeText('nochmal'),function(){ open(id); },k,'rz-btn rz-haupt'); knopf(w('zurueck'),raus,k,'rz-btn');
  });
}

window.PCRez={ open:open,
  /* Nur zur Pruefung von aussen (jsdom, ?debug=1), nicht fuer das Spiel. */
  _t:{ R:function(){ return R; }, B:function(){ return B; }, F:function(){ return F; },
       punkte:stationsPunkte, s1:s1,s2:s2,s3:s3,s4:s4,s6:s6, blatt:blatt, zutatWaehlen:zutatWaehlen, waageWaehlen:waageWaehlen,
       ablegen:function(n,p){ WV.pos[n].x=p.x; WV.pos[n].y=p.y; ablegen(n); }, aufPfanne:function(n){ var c=cfg(); WV.pos[n].x=c.pfanne.x; WV.pos[n].y=c.pfanne.y; ablegen(n); },
       pos:function(){ return WV.pos; }, cfg:cfg, tara:tara, tuer:tuer, uebernehmen:uebernehmen, dosieren:dosieren, abnehmen:abnehmen, tropfen:tropfen,
       sitzungEnde:sitzungEnde, schaleAnsicht:schaleAnsicht, schiffLeeren:schiffLeeren, drehen:drehen,
       bankFertig:bankFertig, inhaltZustand:inhaltZustand, nachDreh:function(d){ R.nachDreh(d); },
       fuellen:function(g){ var S=FUELL.schale; for(var i=0;i<F.pruefen.ladungen;i++){ spatelAblegen({x:S.x0+S.w/2,y:S.y0+S.h*0.52}); spatelAblegen({x:FV.pos[g].x,y:FV.pos[g].y-60}); } zumachen(g); },
       ueberspringen:ueberspringen, entscheiden:entscheiden,
       /* REZ_03 */ sDichte:sDichte, sMischen:sMischen, sFuellen:sFuellen, sPruefenK:sPruefenK, mischen3:function(){ return MV.t; }, fuellen3:function(){ return KV.t; },
       pruefDaten:function(){ return R.pruefDaten; },
       /* REZ_05 */ s5:{ W:function(){ return W5; }, waage:function(id){ waage5(id); }, blatt:function(){ blatt5(); }, aufPfanne:function(){ W5.aufPfanne=true; zeichnen5(); }, tara:tara5, tuer:tuer5,
         flascheUeber:function(){ W5.flascheUeber=true; zeichnen5(); }, tropfen:tropfen5, zugabe:zugabe5, spatelVoll:function(){ W5.spatel=F.wiegen.spatel; W5.spatelUeber=true; zeichnen5(); }, dosieren:dosieren5,
         uebernehmen:uebernehmen5, ende:sitzungEnde5, zumRuehren:function(){ stopSchleifeTicks(); sRuehren5(); } }, kapselLegen:kapselLegen, wiegenEndeK:wiegenEndeK, s7Protokoll:s7Protokoll, s5R:s5R, s6R:s6R, herstellenEnde:herstellenEnde, salbeFertig:function(){ sitzungEnde(); }, s7Etikett:s7Etikett, s7Freigabe:s7Freigabe, auswertung:auswertung, start:start,
         /* REZ_06 */ f6:{ suchenWertung:f6SuchenWertung, streichen:function(){ R.f6Streichen&&R.f6Streichen(); }, frage:function(id){ R.f6Q&&R.f6Q.waehlen(id); }, maengel:function(ids){ R.maengelWaehlen(ids); } } }
};
})();
