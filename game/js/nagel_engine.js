/* =====================================================================
   Pharma-Coach · nagel_engine.js · Mechaniken `nagel` und `versteck` (hv_44)
   Logik und Werte aus hv_44_nagel_prototyp_v2.html (HV-Tisch, 27.12.2026)
   übernommen, nicht neu geschrieben. Entfernt: Sprachknöpfe, Prototyp-Zeile,
   window.__t, Schlussseite «90 von 90», Überspringen pro Teil.
   Texte, Geometrie (Nagelform, gelbe Grenze, Ziele, Stellen im Bad) und
   Bildnamen kommen aus den Daten. Fehlen die Bilder, zeichnet der Motor
   den vorläufigen Prototyp.
   Wird nur geladen, wenn eine Stufe nagel oder versteck braucht
   (PC_NAGEL_LADER in index.html). Ersetzt dann Mech.nagel und Mech.versteck.
===================================================================== */
(function(){
function css(){
  if(document.getElementById('ngCss')) return;
  var st=document.createElement('style'); st.id='ngCss';
  st.textContent=
  '.ng{display:flex;flex-direction:column;gap:7px}'+
  '.ng-weg{margin:0;font-size:13px;font-weight:700;color:#0F7F72;line-height:1.3}'+
  '.ng-dots{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:5px;font-size:11px;text-align:center;line-height:1.2;color:#5b6470}'+
  '.ng-dots span{border-top:5px solid #E2DCD2;border-radius:3px;padding-top:4px;overflow-wrap:anywhere}'+
  '.ng-dots .on{border-color:#E8192B;color:#23272E;font-weight:700}.ng-dots .ok{border-color:#16B8A6;color:#0F7F72}'+
  '.ng-say{font-size:15px;font-weight:700;line-height:1.35;margin:0;min-height:2.7em;display:flex;align-items:center}'+
  '.ng-box{position:relative;width:min(100%,calc(100dvh - 400px),520px);min-width:min(100%,220px);aspect-ratio:1;margin:0 auto;border-radius:20px;overflow:hidden;box-shadow:0 6px 0 #0c5e5822}'+
  '.ng-n .ng-box{width:min(100%,calc(100dvh - 430px),520px)}'+
  '.ng-box canvas{width:100%;height:100%;display:block;touch-action:none;cursor:pointer}'+
  '.ng-box .ng-intro,.stage-body .ng-intro{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;pointer-events:none;transition:opacity .3s}'+
  '.ng-talk{min-height:58px;display:flex;flex-direction:column;justify-content:center;gap:4px;background:#F4F1EC;border:1px solid #E2DCD2;border-radius:14px;padding:8px 12px;font-size:14px;line-height:1.45}'+
  '.ng-talk.bad{background:#ffe1e2;border-color:#f3b6ba}'+
  '.ng-bub{align-self:flex-start;background:#fff;border:1px solid #E2DCD2;border-radius:14px 14px 14px 4px;padding:5px 10px;font-style:italic}'+
  '[dir=rtl] .ng-bub{border-radius:14px 14px 4px 14px}'+
  '.ng-tip{color:#5b6470}.ng-tip b{color:#23272E}'+
  '.ng-show{background:#ffd34d;color:#23272E;border:0;border-radius:12px;min-height:44px;font:inherit;font-weight:700;cursor:pointer;width:100%}'+
  '.ng-li{margin:6px 0 0;padding-inline-start:18px}.ng-li li{margin-bottom:6px}';
  document.head.appendChild(st);
}
/* «Kunde: „…“ Rest» liegt in den Daten schon als {k, i} vor. */
function kern(host, D, done, MODE){
  css();
  var GEO=D.geo||{};
  host.innerHTML='<div class="stage"><div class="stage-head"><div class="kicker">'+D.kicker+'</div>'+
    '<div class="stage-title">'+D.title+'</div></div><div class="stage-body">'+
    '<div class="ng'+(MODE==='nagel'?' ng-n':'')+'"><p class="ng-weg"></p><div class="ng-dots"></div><p class="ng-say" aria-live="polite"></p>'+
    '<div class="ng-box"><canvas width="1000" height="1000" role="img"></canvas></div>'+
    '<div class="ng-talk"></div><button type="button" class="ng-show"></button></div><div class="ng-fb"></div></div></div>';
  var Q=function(s){ return host.querySelector(s); };
  var cv=Q('canvas'), g=cv.getContext('2d'), box=Q('.ng-box');
  var mk=function(){ var k=document.createElement('canvas'); k.width=k.height=1000; return k; };
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var seed=5; var rnd=function(){ return (seed=(seed*16807)%2147483647)/2147483647; }, rr=function(c,x,y,w,h,r){ c.beginPath(); c.roundRect(x,y,w,h,r); };
  var t0=0;
  /* Bild vor der ersten Berührung (G_MODELL bzw. 02_FOTO) */
  var intro=null;
  if(D.intro){ intro=new Image(); intro.className='ng-intro'; intro.alt=''; intro.onerror=function(){ if(intro&&intro.parentNode) intro.remove(); intro=null; }; intro.src=D.intro; box.appendChild(intro); }
  /* Bilder: nur verwenden, wenn sie wirklich geladen sind */
  var IMG={};
  function lade(name,url){ if(!url) return; var im=new Image(); im.onload=function(){ IMG[name]=im; }; im.src=url; }
/* ---------- Nagel-Modell ---------- */
const nail=new Path2D(GEO.nail);
const YB=GEO.yb; /* gelber Teil: oben bis YB */
const inNail=(x,y)=>g.isPointInPath(nail,x,y);
function scene(c,rein){let q=c.createLinearGradient(0,0,0,1000);q.addColorStop(0,'#c5ebe4');q.addColorStop(1,'#93d5cc');c.fillStyle=q;c.fillRect(0,0,1000,1000);c.fillStyle='#E9C08C';c.fillRect(0,850,1000,150);c.fillStyle='#d6a669';c.fillRect(0,850,1000,12);
 c.fillStyle='#0c5e5833';c.beginPath();c.ellipse(500,934,370,40,0,0,7);c.fill();c.fillStyle='#16B8A6';rr(c,180,872,640,66,30);c.fill();c.fillStyle='#ffffff33';rr(c,210,882,580,12,6);c.fill();
 q=c.createLinearGradient(170,0,830,0);q.addColorStop(0,'#e59f6d');q.addColorStop(.25,'#ffd2a6');q.addColorStop(.6,'#fcc592');q.addColorStop(1,'#d98f5b');c.fillStyle=q;c.strokeStyle='#b97244';c.lineWidth=5;
 c.beginPath();c.moveTo(196,884);c.bezierCurveTo(150,620,140,300,236,170);c.bezierCurveTo(310,60,690,60,764,170);c.bezierCurveTo(860,300,850,620,804,884);c.closePath();c.fill();c.stroke();
 c.fillStyle='#b9724433';c.save();c.translate(0,8);c.scale(1,1);c.lineWidth=30;c.strokeStyle='#c97f4f55';c.stroke(nail);c.restore();
 q=c.createLinearGradient(290,0,710,0);q.addColorStop(0,'#eea99a');q.addColorStop(.35,'#ffd9cf');q.addColorStop(1,'#e79d8d');c.fillStyle=q;c.fill(nail);
 c.save();c.clip(nail);c.fillStyle='#fff3ec';c.beginPath();c.ellipse(500,716,150,84,0,0,7);c.fill();if(!rein){c.fillStyle='#fbe8b8';c.beginPath();c.moveTo(270,170);c.lineTo(730,170);c.lineTo(730,YB-40);c.quadraticCurveTo(600,YB+36,500,YB);c.quadraticCurveTo(390,YB-40,270,YB+10);c.fill()}c.fillStyle='#ffffff66';rr(c,350,430,34,200,17);c.fill();c.restore();
 c.lineWidth=5;c.strokeStyle='#b8705d';c.stroke(nail);
 c.fillStyle='#f7b987';c.strokeStyle='#b97244';c.lineWidth=4;c.beginPath();c.moveTo(292,640);c.quadraticCurveTo(330,690,500,694);c.quadraticCurveTo(670,690,708,640);c.quadraticCurveTo(716,744,500,752);c.quadraticCurveTo(284,744,292,640);c.fill()}
function crust(c){c.save();c.clip(nail);c.beginPath();c.moveTo(270,170);c.lineTo(730,170);c.lineTo(730,YB-40);c.quadraticCurveTo(600,YB+36,500,YB);c.quadraticCurveTo(390,YB-40,270,YB+10);c.closePath();const q=c.createLinearGradient(0,170,0,YB);q.addColorStop(0,'#c79a35');q.addColorStop(1,'#e3bd55');c.fillStyle=q;c.fill();c.clip();for(let i=0;i<70;i++){c.fillStyle=['#a87c22','#f0d27c','#8f6a24','#d6ab44'][i%4];c.globalAlpha=.5;c.beginPath();c.ellipse(290+rnd()*420,180+rnd()*250,8+rnd()*26,4+rnd()*10,rnd()*.6,0,7);c.fill()}c.globalAlpha=1;c.strokeStyle='#8f6a24aa';c.lineWidth=4;for(let i=0;i<6;i++){c.beginPath();c.moveTo(330+i*66,186);c.quadraticCurveTo(320+i*70+rnd()*20,290,334+i*64,YB-60+rnd()*50);c.stroke()}c.restore()}
function soft(c){c.save();c.clip(nail);c.beginPath();c.moveTo(270,170);c.lineTo(730,170);c.lineTo(730,YB-40);c.quadraticCurveTo(600,YB+36,500,YB);c.quadraticCurveTo(390,YB-40,270,YB+10);c.closePath();c.fillStyle='#f3e3b4';c.fill();c.clip();for(let i=0;i<60;i++){c.fillStyle=['#fff6d8','#e2c883','#fffdf2'][i%3];c.globalAlpha=.75;c.beginPath();c.ellipse(290+rnd()*420,180+rnd()*250,14+rnd()*26,9+rnd()*14,rnd()*3,0,7);c.fill()}c.restore()}
function drops(c){for(let i=0;i<90;i++){const x=190+rnd()*620,y=130+rnd()*620,r=7+rnd()*13;c.fillStyle='#7fd0f2cc';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='#ffffffdd';c.beginPath();c.arc(x-r*.3,y-r*.35,r*.28,0,7);c.fill()}}
function salbe(c){c.save();c.clip(nail);c.fillStyle='#fffdf4ee';c.fillRect(260,160,480,580);c.strokeStyle='#e9e2cc';c.lineWidth=7;for(let i=0;i<14;i++){c.beginPath();c.moveTo(270,190+i*40);c.bezierCurveTo(400,170+i*40,560,222+i*40,730,186+i*40);c.stroke()}c.restore()}
function film(c){c.save();c.lineJoin='round';c.strokeStyle='#ffffff4d';c.lineWidth=120;c.stroke(nail);c.fillStyle='#ffffff30';c.fill(nail);c.strokeStyle='#ffffffb0';c.lineWidth=7;c.setLineDash([60,46]);const p=new Path2D();p.addPath(nail,new DOMMatrix().translate(500,450).scale(1.24,1.19).translate(-500,-450));c.stroke(p);c.setLineDash([]);c.restore();gloss(c,1)}
function pflaster(c,x,y,s){if(wz('PFLASTER',x,y,s,c))return;c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#0003';rr(c,-276,-214,560,450,120);c.fill();c.fillStyle='#f3cfa6';c.strokeStyle='#c79a69';c.lineWidth=5;rr(c,-284,-226,560,450,120);c.fill();c.stroke();c.fillStyle='#fbe7cf';rr(c,-190,-140,372,280,60);c.fill();c.fillStyle='#d9ae7d';for(let i=0;i<5;i++)for(const a of[-236,226]){c.beginPath();c.arc(a,-90+i*45,8,0,7);c.fill()}c.restore()}
function tube(x,y){if(wz('TUBE',x,y))return;g.save();g.translate(x,y);g.rotate(-.35);g.fillStyle='#e0e0e0';rr(g,-13,0,26,34,6);g.fill();g.fillStyle='#fff';g.strokeStyle='#9fb3b9';g.lineWidth=5;g.beginPath();g.moveTo(-34,34);g.lineTo(34,34);g.lineTo(54,230);g.lineTo(-54,230);g.closePath();g.fill();g.stroke();g.fillStyle='#16B8A6';g.fillRect(-46,120,92,40);g.restore()}
function spatel(x,y){if(wz('SPATEL',x,y))return;g.save();g.translate(x,y);g.rotate(-.45);g.fillStyle='#0002';rr(g,-22,0,60,300,24);g.fill();g.fillStyle='#4fc3f7';g.strokeStyle='#0b7fb5';g.lineWidth=4;g.beginPath();g.moveTo(-44,0);g.lineTo(44,0);g.lineTo(24,74);g.lineTo(18,290);g.lineTo(-18,290);g.lineTo(-24,74);g.closePath();g.fill();g.stroke();g.restore()}
function flasche(x,y,s=1){if(wz('FLASCHE',x,y,s))return;g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.strokeStyle='#9fb3b9';g.lineWidth=6;rr(g,-56,-10,112,130,24);g.fill();g.stroke();g.fillStyle='#16B8A6';g.fillRect(-50,36,100,34);g.fillStyle='#37474f';rr(g,-30,-110,60,104,12);g.fill();g.restore()}
function uhr(q,h){g.save();g.translate(820,150);g.fillStyle='#ffffffee';g.beginPath();g.arc(0,0,92,0,7);g.fill();g.strokeStyle='#16B8A6';g.lineWidth=14;g.beginPath();g.arc(0,0,78,-1.571,-1.571+6.283*q);g.stroke();g.fillStyle='#23272E';g.font='800 40px Montserrat,sans-serif';g.textAlign='center';g.direction='ltr';g.fillText(h,0,14);g.restore()}
function dust(c){c.save();c.clip(nail);for(let i=0;i<220;i++){c.fillStyle=i%3?'#fff8e3':'#e6d2a0';c.globalAlpha=.85;c.beginPath();c.arc(290+rnd()*420,180+rnd()*500,3+rnd()*8,0,7);c.fill()}c.restore()}
/* Werkzeuge */
function file(x,y,s=1,r=-.5){if(wz('FEILE',x,y,s))return;g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);g.fillStyle='#0002';rr(g,-108,-18,440,56,28);g.fill();g.fillStyle='#e86a92';rr(g,-120,-28,440,56,28);g.fill();g.fillStyle='#f7f0e4';rr(g,-112,-20,250,40,20);g.fill();g.fillStyle='#cbbf9f';for(let i=0;i<60;i++)g.fillRect(-104+(i*37)%236,-15+(i*13)%30,3,3);g.restore()}
function swab(x,y){if(wz('TUPFER',x,y))return;g.save();g.translate(x,y);g.rotate(-.15);g.fillStyle='#0002';rr(g,-64,-48,150,124,18);g.fill();g.fillStyle='#fff';g.strokeStyle='#bcd3ea';g.lineWidth=4;rr(g,-74,-60,150,124,18);g.fill();g.stroke();g.fillStyle='#d9ebfa';rr(g,-54,-40,110,84,10);g.fill();g.restore()}
function brush(x,y){if(wz('PINSEL',x,y))return;g.save();g.translate(x,y);g.rotate(-.35);g.fillStyle='#3b4a55';g.beginPath();g.moveTo(-15,0);g.quadraticCurveTo(0,-34,15,0);g.lineTo(13,44);g.lineTo(-13,44);g.fill();g.fillStyle='#cfd8dc';rr(g,-12,42,24,70,6);g.fill();g.fillStyle='#fff';g.strokeStyle='#9fb3b9';g.lineWidth=4;rr(g,-36,108,72,170,20);g.fill();g.stroke();g.restore()}
function hand(x,y){g.save();g.translate(x,y);g.fillStyle='#23272E44';g.beginPath();g.arc(0,0,46+7*Math.sin(t0/180),0,7);g.fill();g.fillStyle='#fff';g.strokeStyle='#23272E';g.lineWidth=4;g.beginPath();g.arc(0,0,25,0,7);g.fill();g.stroke();g.restore()}
/* Seitenansicht: Dicke des Nagels */
function side(p){g.save();g.translate(28,28);g.fillStyle='#ffffffee';rr(g,0,0,226,124,24);g.fill();g.fillStyle='#ffd2a6';rr(g,20,76,186,32,16);g.fill();g.fillStyle='#f3b1a2';rr(g,40,64,150,14,7);g.fill();const h=8+36*(1-p);g.fillStyle=p<.9?'#d6ab44':'#fbe8b8';rr(g,130,72-h,62,h,8);g.fill();g.strokeStyle='#8f6a24';g.lineWidth=3;g.stroke();g.restore()}
/* ---------- Bad ---------- */
const S={},Z={};(D.spots||[]).forEach(s=>S[s.id]=[s.x,s.y,s.rx,s.ry]);(D.no||[]).forEach(s=>Z[s.id]=[s.x,s.y,s.rx,s.ry]);
function bad(c){let q=c.createLinearGradient(0,0,0,760);q.addColorStop(0,'#d5f0ee');q.addColorStop(1,'#a9dbd8');c.fillStyle=q;c.fillRect(0,0,1000,760);c.strokeStyle='#ffffff99';c.lineWidth=4;for(let i=0;i<=10;i++){c.beginPath();c.moveTo(i*100,0);c.lineTo(i*100,760);c.stroke()}for(let i=0;i<8;i++){c.beginPath();c.moveTo(0,i*100);c.lineTo(1000,i*100);c.stroke()}
 c.fillStyle='#e8d6bd';c.fillRect(0,760,1000,240);c.fillStyle='#d3bd9e';c.fillRect(0,760,1000,10);
 const R=(x,y,w,h,r,f,s)=>{rr(c,x,y,w,h,r);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=5;c.stroke()}},E=(x,y,a,b,f,rot=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,rot,0,7);c.fill()};
 /* Handtuch */R(50,226,206,18,9,'#90a4ae');R(80,240,146,260,10,'#ff8a65','#d9643f');R(80,440,146,20,0,'#ffe0d5');R(80,280,146,14,0,'#ffe0d5');
 /* Wanne */c.fillStyle='#fff';c.strokeStyle='#a9c0c4';c.lineWidth=6;c.beginPath();c.moveTo(270,660);c.lineTo(740,660);c.quadraticCurveTo(730,800,660,806);c.lineTo(350,806);c.quadraticCurveTo(280,800,270,660);c.fill();c.stroke();R(256,640,500,32,16,'#fff','#a9c0c4');E(500,646,216,12,'#8fd8f0');
 /* Ente */E(400,620,46,32,'#ffd54f');E(436,580,28,27,'#ffd54f');c.fillStyle='#ff8f00';c.beginPath();c.moveTo(460,578);c.lineTo(490,588);c.lineTo(460,596);c.fill();E(444,574,5,6,'#263238');
 /* Regal, Radio, Föhn */R(480,300,250,20,8,'#c8975b','#9c6f39');R(508,206,164,94,18,'#e57373','#b84a4a');E(552,254,30,30,'#fff3e0');E(552,254,16,16,'#b84a4a');R(598,232,56,18,6,'#fff3e0');R(598,262,56,10,5,'#b84a4a');c.strokeStyle='#78909c';c.lineWidth=5;c.beginPath();c.moveTo(640,206);c.lineTo(690,146);c.stroke();
 R(560,452,14,30,4,'#78909c');c.save();c.translate(610,500);c.rotate(.1);R(-58,-34,104,54,27,'#7e57c2','#53339a');R(42,-24,22,34,6,'#cfd8dc');R(-34,14,32,66,12,'#7e57c2','#53339a');c.restore();
 /* Pflanze */R(826,226,80,64,12,'#a1887f','#7b6359');for(const a of[-.9,-.45,0,.45,.9]){c.save();c.translate(866,230);c.rotate(a);E(0,-56,17,56,a%.9?'#66bb6a':'#43a047');c.restore()}R(800,288,140,16,8,'#c8975b','#9c6f39');
 /* Schlappen am Haken */c.strokeStyle='#546e7a';c.lineWidth=6;c.beginPath();c.moveTo(842,350);c.lineTo(842,378);c.stroke();for(const x of[806,878]){R(x-30,380,60,118,30,'#29b6f6','#0b7fb5');R(x-30,408,60,24,8,'#ffee58','#c9b200')}c.save();c.translate(912,470);c.rotate(.25);R(-6,-4,54,34,6,'#fff','#b0bec5');c.fillStyle='#e53935';c.font='800 24px Montserrat,sans-serif';c.fillText('€',14,22);c.restore();
 /* Matte */c.save();c.translate(470,860);c.scale(1,.34);E(0,0,196,170,'#5c9ddb');E(0,0,160,136,'#8cc0ee');E(0,0,110,92,'#5c9ddb');c.restore();c.fillStyle='#2f6ea888';for(const p of[[420,850],[520,872]]){E(p[0],p[1],15,24,'#2f6ea877',.4);for(let i=0;i<4;i++)E(p[0]-12+i*9,p[1]-28+i*3,4,5,'#2f6ea877')}
 /* Schuhe */for(const x of[96,196]){c.fillStyle='#ef5350';c.strokeStyle='#a93230';c.lineWidth=5;c.beginPath();c.moveTo(x-50,906);c.lineTo(x-46,850);c.quadraticCurveTo(x-14,846,x-6,868);c.quadraticCurveTo(x+44,880,x+52,908);c.closePath();c.fill();c.stroke();R(x-54,904,110,18,9,'#fff','#b0bec5');c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();c.moveTo(x-10,872);c.lineTo(x+4,862);c.moveTo(x+6,878);c.lineTo(x+20,868);c.stroke()}c.strokeStyle='#8bc34a99';c.lineWidth=6;for(const x of[70,166]){c.beginPath();c.moveTo(x,836);c.bezierCurveTo(x-16,816,x+18,806,x,784);c.stroke()}
 /* Socken */for(const p of[[760,884,-.4],[830,866,.3],[812,902,1.3]]){c.save();c.translate(p[0],p[1]);c.rotate(p[2]);R(-44,-18,88,36,18,'#cfd8dc','#90a4ae');R(24,-18,12,36,0,'#f06292');R(-44,-18,24,36,16,'#f06292');c.restore()}}

/* ---------- Zustand ---------- */
var PL=[]; if(MODE==='nagel') D.wege.forEach(function(w,a){ w.teile.forEach(function(t,b){ PL.push({w:a,b:b,t:t.typ}); }); });
var BADI=MODE==='nagel'?PL.length:0;
var si=0, ty='file', base=mk(), lay=mk(), lc, pts=[], B={x:500,y:300,on:0,mv:0}, demo=1, idle=0, fertig=0, fin=0, lock=0, spark=[], drag=null, fly=null, found={}, last=0, wob=null, edgeSaid=0, ende=false, raf=0;
var geschafft=[]; /* je Nagel: true = gespielt, false = übersprungen */
var BIN=GEO.bin||[250,800], BAG=GEO.bag||[750,800];
var TX=function(){ var p=PL[si]; return D.wege[p.w].teile[p.b]; };
function talk(o,bad){ if(typeof o==='string') o={i:o}; o=o||{};
  var el=Q('.ng-talk');
  el.innerHTML=(o.k?'<div class="ng-bub">'+o.k+'</div>':'')+(o.i||o.n?'<div class="ng-tip">'+(o.n?'<b>'+o.n+':</b> ':'')+(o.i||'')+'</div>':'');
  el.className='ng-talk'+(bad?' bad':''); }
/* Bilder des Nagels je Teil: [Grund, Schicht, danach ganz] */
var ZEH=D.zehTeil||{};
function zimg(n){ return n && IMG[n]; }
/* Werkzeugbild statt Zeichnung (28.12.2026). false = Bild fehlt, dann zeichnet der Motor selbst */
var WZ=D.werkzeug||{};
function wz(k,x,y,s,c){ var o=WZ[k], im=IMG['W_'+k]; if(!o||!im) return false; c=c||g; s=s||1;
  var w=o.w*s, h=w*im.height/im.width; c.drawImage(im,x-o.a[0]*w,y-o.a[1]*h,w,h); return true; }
function load(i){si=i;seed=5;lay=mk();lc=lay.getContext('2d');demo=1;t0=idle=fertig=fin=lock=edgeSaid=0;spark=[];drag=fly=wob=null;pts=[];B.on=0;base=mk();var b=base.getContext('2d');full=null;fullT='';
 ty=MODE==='nagel'?PL[i].t:'bad';
 var zt=ZEH[ty]||[], zb=zimg(zt[0]), zl=zimg(zt[1]);
 if(ty==='bad'){ if(IMG.BAD) b.drawImage(IMG.BAD,0,0,1000,1000); else bad(b); }
 else if(zb) b.drawImage(zb,0,0,1000,1000);
 else scene(b,ty==='scrape');
 var grid=function(x0,x1,dx,y0,y1,dy,f){for(var y=y0;y<=y1;y+=dy)for(var x=x0;x<=x1;x+=dx)if(!f||f(x,y))pts.push({x:x,y:y,l:1})};
 if(ty==='file'){ if(zl) lc.drawImage(zl,0,0,1000,1000); else crust(lc); grid(335,665,66,215,385,57)}
 if(ty==='swab'){ if(zl) lc.drawImage(zl,0,0,1000,1000); else dust(lc); grid(350,650,100,240,640,100)}
 if(ty==='paint'){grid(325,675,70,215,640,85,inNail);pts.forEach(function(p){p.e=p.x<340||p.x>660||p.y<220})}
 if(ty==='tidy'&&!zb)gloss(b,1);
 if(!zb&&['dry','skin','time','salve','plaster','bath'].indexOf(ty)>=0){seed=5;crust(b)}
 if(ty==='dry'){ if(zl) lc.drawImage(zl,0,0,1000,1000); else drops(lc); grid(230,770,108,170,710,108)}
 if(ty==='skin'){grid(240,760,87,140,660,87);pts.forEach(function(p){p.e=!inNail(p.x,p.y)})}
 if(ty==='time'&&!zb)film(b);
 if(ty==='salve'){grid(325,675,70,215,640,85,inNail);pts.forEach(function(p){p.e=p.x<340||p.x>660||p.y<220})}
 if((ty==='plaster'||ty==='bath')&&!zb)salbe(b);
 if(ty==='scrape'){ if(zl) lc.drawImage(zl,0,0,1000,1000); else soft(lc); grid(335,665,66,215,385,57)}
 ui(); talk(MODE==='nagel'?TX().hello:D.hello)}
function gloss(c,a){c.save();c.globalAlpha=a;c.clip(nail);c.fillStyle='#ffffff40';c.fillRect(270,170,460,560);var q=c.createLinearGradient(300,0,700,0);q.addColorStop(.12,'#fff0');q.addColorStop(.24,'#ffffffd0');q.addColorStop(.34,'#fff0');q.addColorStop(.7,'#fff0');q.addColorStop(.76,'#ffffff88');q.addColorStop(.82,'#fff0');c.fillStyle=q;c.fillRect(270,170,460,560);c.restore()}
function ui(){
 if(MODE==='nagel'){ var pl=PL[si], w=D.wege[pl.w];
  Q('.ng-weg').innerHTML=D.nagel.replace('{a}',pl.w+1).replace('{b}',D.wege.length)+' · '+w.name+': <bdi lang="de" dir="ltr">'+w.mittel+'</bdi>';
  Q('.ng-dots').innerHTML=w.teile.map(function(q,i){return '<span class="'+(i<pl.b?'ok':i===pl.b?'on':'')+'">'+q.name+'</span>'}).join('');
  Q('.ng-say').textContent=TX().say; Q('.ng-show').textContent=D.zeig;
 } else {
  Q('.ng-weg').style.display='none'; Q('.ng-dots').style.display='none';
  Q('.ng-say').textContent=D.say; Q('.ng-show').textContent=Object.keys(found).length+' '+D.cnt;
 }
 cv.setAttribute('aria-label',Q('.ng-say').textContent)}
/* Ein Nagel ist fertig oder übersprungen: nächster Nagel oder Abschluss */
function nagelEnde(ok){ var w=PL[si].w; geschafft[w]=ok;
  var n=-1; for(var i=si;i<PL.length;i++){ if(PL[i].w>w){ n=i; break; } }
  if(n>=0) load(n); else schluss(); }
function next(){ if(MODE==='versteck') return schluss();
  if(si+1<PL.length && PL[si+1].w===PL[si].w) load(si+1); else nagelEnde(true); }
function schluss(){ stop(); Q('.ng').style.display='none';
  var p, head;
  if(MODE==='nagel'){ var k=0; D.wege.forEach(function(w,i){ if(geschafft[i]) k+=(w.p||20); });
    p=k; head=k>0? D.okH+' · +'+k : (typeof t==='function'?t('skipDoneH'):D.okH); }
  else { p=D.p||30; head=D.okH+' · +'+p; }
  fbBlock(Q('.ng-fb'), p>0, head, D.expl, function(){ done(p,0); }); }
var star=function(x,y,n){n=n||4;for(var i=0;i<n;i++)spark.push({x:x+(Math.random()-.5)*90,y:y+(Math.random()-.5)*70,t:-i*70})};
var finish=function(s){if(!fertig){fertig=1;fin=0;talk(s)}};
var prog=function(){return pts.length?1-pts.reduce(function(a,p){return a+p.l},0)/pts.length:0};
function erase(x,y,r,a){lc.save();lc.globalCompositeOperation='destination-out';var q=lc.createRadialGradient(x,y,r*.3,x,y,r);q.addColorStop(0,'rgba(0,0,0,'+a+')');q.addColorStop(1,'rgba(0,0,0,0)');lc.fillStyle=q;lc.fillRect(x-r,y-r,2*r,2*r);lc.restore()}
var full=null,fullT='';
function paint(x,y,r){if(fullT!==ty){fullT=ty;full=mk();var zl=zimg((ZEH[ty]||[])[1]);if(zl)full.getContext('2d').drawImage(zl,0,0,1000,1000);else ({paint:function(c){gloss(c,1)},skin:film,salve:salbe})[ty](full.getContext('2d'))}lc.save();lc.beginPath();lc.arc(x,y,r,0,7);lc.clip();lc.clearRect(x-r,y-r,2*r,2*r);lc.drawImage(full,0,0);lc.restore()}
var RAD={file:74,swab:96,paint:66,dry:104,skin:78,salve:70,scrape:74},DUR={file:230,swab:130,paint:60,dry:110,skin:60,salve:70,scrape:190},ER=['file','swab','dry','scrape'];
function work(x,y,d){if(fertig||!RAD[ty])return;var t=TX();
 if(ty==='file'&&!inNail(x,y)&&(x<270||x>730)&&y>200){if(lock<=0){talk(t.x,true);lock=1900}return}
 var R=RAD[ty],er=ER.indexOf(ty)>=0,hit=0;
 pts.forEach(function(p){if(p.l<=0||Math.hypot(p.x-x,p.y-y)>R)return;hit=1;p.l-=d/DUR[ty];if(p.l<=.2){p.l=0;if(er){erase(p.x,p.y,ty==='swab'||ty==='dry'?92:62,1);if(Math.random()<.4)star(p.x,p.y,1)}}});
 if(er&&hit)erase(x,y,R,Math.min(.25,d/150));if(!er)paint(x,y,R);
 var left=pts.filter(function(p){return p.l>0});
 if(!er&&!edgeSaid&&left.length&&left.length<(ty==='skin'?14:9)&&left.every(function(p){return p.e})){edgeSaid=1;talk(t.x)}
 if(!left.length){if(er)lc.clearRect(0,0,1000,1000);else lc.drawImage(full,0,0);star(500,360,8);finish(t.ok)}}
var P=function(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*1000,(e.clientY-r.top)/r.height*1000]};
var OFF={file:-70,swab:0,paint:-90,dry:0,skin:-90,salve:-90,scrape:-80},DR={tidy:[[430,470],BIN,BAG],time:[[500,470],GEO.abend||[750,800],GEO.morgen||[250,800]],plaster:[[500,850],[500,440]],bath:[[500,440]]};
function down(e){try{cv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();if(intro){intro.style.opacity=0;var ii=intro;setTimeout(function(){if(ii.parentNode)ii.remove()},300);intro=null}if(fertig)return;var p=P(e),x=p[0],y=p[1];demo=0;idle=0;B={x:x,y:y,on:1,mv:0};var q=DR[ty];if(q&&Math.hypot(x-q[0][0],y-q[0][1])<(ty==='plaster'?230:300))drag={x:x,y:y}}
function move(e){if(!B.on||fertig)return;var p=P(e),x=p[0],y=p[1],d=Math.hypot(x-B.x,y-B.y);idle=0;B.mv+=d;if(RAD[ty]){var n=Math.max(1,Math.ceil(d/22)),o=OFF[ty];for(var i=1;i<=n;i++)work(B.x+(x-B.x)*i/n,B.y+(y-B.y)*i/n+o,d/n)}if(drag){drag.x=x;drag.y=y}B.x=x;B.y=y}
function up(){if(!B.on)return;B.on=0;if(fertig)return;
 var q=DR[ty];if(q){var t=TX(),hit=function(a){return Math.hypot(B.x-a[0],B.y-a[1])<190&&B.y>600};
  if(ty==='plaster'){if(drag&&Math.hypot(B.x-500,B.y-440)<240){star(500,440,8);finish(t.ok)}}
  else if(ty==='bath'){if(drag&&Math.hypot(B.x-500,B.y-440)>230){star(500,440,6);finish(t.ok)}}
  else if(hit(q[1])){fly=q[1];star(q[1][0],q[1][1],8);finish(t.ok)}else if(hit(q[2])){talk(t.x,true);wob=1}drag=null}
 if(ty==='bad'&&B.mv<40){var near=function(o){var b=null,m=1e9;for(var k in o){var s=o[k],d=Math.hypot((B.x-s[0])/(s[2]+22),(B.y-s[1])/(s[3]+22));if(d<1&&d<m){m=d;b=k}}return b},k=near(S),z=near(Z);
  if(k){var a=(D.spots.filter(function(s){return s.id===k})[0]);talk({n:a.n,i:a.t});if(!found[k]){found[k]=1;star(S[k][0],S[k][1],6);ui();if(Object.keys(found).length===D.spots.length){fertig=1;fin=-2600}}}
  else if(z){var zz=D.no.filter(function(s){return s.id===z})[0];talk(zz.t)}}}
cv.addEventListener('pointerdown',down);cv.addEventListener('pointermove',move);cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
/* ---------- Schleife ---------- */
function tick(now){if(ende)return;if(!cv.isConnected){stop();return}const dt=Math.min(50,now-last||16);last=now;{t0+=dt;lock-=dt;if(!B.on){idle+=dt;if(idle>6000&&!fertig)demo=1}
 g.drawImage(base,0,0);g.drawImage(lay,0,0);const k=calm?.35:(t0%2200)/2200;
 if(RAD[ty]){const o=pts.find(p=>p.l>0),pt=!ER.includes(ty);let x=B.x,y=B.y+OFF[ty];if(demo&&o){x=o.x+(pt?60:ty==='file'?90:60)*Math.sin(k*12.56);y=o.y+(pt?70*k:14*Math.cos(k*12.56))}
  if(ty==='file'||ty==='scrape')side(prog());if(!fertig){({file,swab,dry:swab,paint:brush,skin:brush,salve:tube,scrape:spatel})[ty](x,y);if(demo)hand(x+(ty==='file'?40:pt?30:0),y-OFF[ty])}}
 if(ty==='plaster'){const q=fertig?Math.min(1,fin/300):0;if(fertig){pflaster(g,500,440,.98);uhr(Math.min(1,Math.max(0,fin-200)/1600),'24 h')}else if(drag)pflaster(g,drag.x,drag.y,.8);else pflaster(g,500,850,.5);if(demo&&!fertig)hand(500,850-400*k)}
 if(ty==='bath'){if(fertig){const q=Math.min(1,fin/500);g.fillStyle='#7fd0f2aa';g.fillRect(0,1000-760*q,1000,760*q);g.strokeStyle='#ffffffcc';g.lineWidth=8;g.beginPath();for(let x=0;x<=1000;x+=20)g.lineTo(x,1000-760*q+10*Math.sin(x/60+t0/200));g.stroke();for(let i=0;i<12;i++){const p=(t0/1500+i/12)%1;g.strokeStyle='#ffffffaa';g.lineWidth=4;g.beginPath();g.arc(120+i*70,960-640*p*q,10+i%4*5,0,7);g.stroke()}uhr(Math.min(1,Math.max(0,fin-300)/1500),'10 min')}else{pflaster(g,drag?drag.x:500,drag?drag.y:440,.98);if(demo)hand(560+190*k,440+230*k)}}
 if(ty==='time'){const w=wob?Math.sin(t0/40)*8*Math.max(0,wob):0;if(wob&&(wob-=dt/600)<=0)wob=null;g.fillStyle='#ffffffb0';rr(g,40,640,920,336,40);g.fill();
  if(!wz('ZEIT_BECKEN',(GEO.morgen||[250])[0]+w,780)){g.save();g.translate((GEO.morgen||[250])[0]+w,785);g.fillStyle='#29b6f6';rr(g,-170,-100,340,190,30);g.fill();g.fillStyle='#ffd54f';g.beginPath();g.arc(96,-48,32,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=9;for(let j=0;j<3;j++){g.beginPath();for(let x=-150;x<=150;x+=10)g.lineTo(x,6+j*28+7*Math.sin(x/22+t0/300));g.stroke()}g.restore();}
  if(!wz('ZEIT_BETT',(GEO.abend||[750])[0],780)){g.save();g.translate((GEO.abend||[750])[0],785);g.fillStyle='#303f7a';rr(g,-170,-100,340,190,30);g.fill();g.fillStyle='#ffe082';g.beginPath();g.arc(-96,-44,36,0,7);g.fill();g.fillStyle='#303f7a';g.beginPath();g.arc(-80,-54,32,0,7);g.fill();g.fillStyle='#fff';for(const p of[[20,-60],[70,-34],[120,-70]]){g.beginPath();g.arc(p[0],p[1],5,0,7);g.fill()}g.fillStyle='#8d6e63';rr(g,-140,34,290,26,8);g.fill();g.fillStyle='#fff';rr(g,-130,6,74,34,14);g.fill();g.fillStyle='#ef9a9a';rr(g,-60,4,200,40,16);g.fill();g.restore();}
  g.fillStyle='#23272E';g.font='700 30px Montserrat,Tajawal,sans-serif';g.textAlign='center';g.fillText(D.morgen,(GEO.morgen||[250])[0],926);g.fillText(D.abend,(GEO.abend||[750])[0],926);
  if(fly){const q=Math.min(1,fin/420);flasche(B.x+(fly[0]-B.x)*q,B.y+(fly[1]-B.y)*q,1-.45*q)}else if(drag)flasche(drag.x,drag.y);else flasche(500,470);if(demo&&!fertig)hand(500,480+150*k)}
 if(ty==='tidy'){const w=wob?Math.sin(t0/40)*8*Math.max(0,wob):0;if(wob&&(wob-=dt/600)<=0)wob=null;
  g.fillStyle='#ffffffb0';rr(g,60,668,880,300,40);g.fill();
  if(!wz('EIMER',BIN[0],BIN[1])){g.save();g.translate(BIN[0],BIN[1]);g.fillStyle='#78909c';g.strokeStyle='#455a64';g.lineWidth=5;g.beginPath();g.moveTo(-84,-60);g.lineTo(84,-60);g.lineTo(64,110);g.lineTo(-64,110);g.closePath();g.fill();g.stroke();g.strokeStyle='#ffffff66';for(const a of[-32,0,32]){g.beginPath();g.moveTo(a*1.1,-36);g.lineTo(a*.85,90);g.stroke()}g.fillStyle='#90a4ae';g.strokeStyle='#455a64';rr(g,-98,-88,196,30,12);g.fill();g.stroke();g.restore();}
  if(!wz('TASCHE',BAG[0]+w,BAG[1])){g.save();g.translate(BAG[0]+w,BAG[1]);g.fillStyle='#f48fb1';g.strokeStyle='#c2185b';g.lineWidth=5;rr(g,-110,-50,220,160,40);g.fill();g.stroke();g.strokeStyle='#fff';g.lineWidth=7;g.setLineDash([14,10]);g.beginPath();g.moveTo(-92,-14);g.lineTo(92,-14);g.stroke();g.setLineDash([]);g.fillStyle='#fff';g.beginPath();g.moveTo(0,78);g.bezierCurveTo(-62,40,-34,4,0,30);g.bezierCurveTo(34,4,62,40,0,78);g.fill();g.restore();}
  if(fly){const q=Math.min(1,fin/420);if(q<1)file(B.x+(fly[0]-B.x)*q,B.y+(fly[1]-B.y)*q,1-.7*q)}else if(drag)file(drag.x,drag.y);else file(430,470);
  if(demo&&!fertig){hand(480,440+190*k)}}
 if(ty==='bad'){for(const q in found){const s=S[q];g.strokeStyle='#16B8A6';g.lineWidth=9;g.beginPath();g.ellipse(s[0],s[1],s[2]+8,s[3]+8,0,0,7);g.stroke();g.fillStyle='#16B8A6';g.beginPath();g.arc(s[0]+s[2]*.7,s[1]-s[3]*.8,26,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=8;g.beginPath();g.moveTo(s[0]+s[2]*.7-12,s[1]-s[3]*.8);g.lineTo(s[0]+s[2]*.7-2,s[1]-s[3]*.8+10);g.lineTo(s[0]+s[2]*.7+14,s[1]-s[3]*.8-11);g.stroke()}
  if(demo&&!fertig){const q=Object.keys(S).find(a=>!found[a]);if(q&&t0>3500)hand(S[q][0],S[q][1])}}
 spark=spark.filter(s=>(s.t+=dt)<650);spark.forEach(s=>{if(s.t<0)return;const m=Math.sin(s.t/650*3.14),r=30*m;g.save();g.translate(s.x,s.y);g.fillStyle='#fff';g.strokeStyle='#ffd34d';g.lineWidth=3;g.beginPath();for(let i=0;i<8;i++){const q=i*Math.PI/4,z=i%2?r*.28:r;g.lineTo(Math.cos(q)*z,Math.sin(q)*z)}g.closePath();g.fill();g.stroke();g.restore()});
 if(fertig&&(fin+=dt)>(ty==='scrape'?3600:2300)){next();if(ende)return}}
 raf=requestAnimationFrame(tick)}
function stop(){ if(ende) return; ende=true; cancelAnimationFrame(raf);
  cv.removeEventListener('pointerdown',down); cv.removeEventListener('pointermove',move); cv.removeEventListener('pointerup',up); cv.removeEventListener('pointercancel',up);
  if(window.__pcMechStop===stop) window.__pcMechStop=null; if(window.__pcSkipHook===hook) window.__pcSkipHook=null; }
window.__pcMechStop=stop;
/* Überspringen in nagel gilt für den aktuellen Nagel (Auftrag hv_44, Teil B) */
var hook=null;
if(MODE==='nagel'){ hook={ p:function(){ return D.wege[PL[si].w].p||20; }, run:function(){ if(!ende) nagelEnde(false); } }; window.__pcSkipHook=hook; }
Q('.ng-show').addEventListener('click',function(){ demo=1; t0=ty==='bad'?4000:0; idle=0; });
/* Start erst, wenn die Bilder da sind oder fehlen (höchstens 2,5 s) */
var start=function(){ if(ende||si>0||started) return; started=true; load(0); raf=requestAnimationFrame(tick); }, started=false;
var urls=[]; if(MODE==='nagel'&&D.zeh) for(var k in D.zeh) urls.push([k,D.zeh[k]]); if(MODE==='nagel') for(var kw in WZ) urls.push(['W_'+kw,WZ[kw].src]); if(MODE==='versteck'&&D.img) urls.push(['BAD',D.img]);
var offen=urls.length; if(!offen) start(); else { urls.forEach(function(u){ var im=new Image(); im.onload=function(){ IMG[u[0]]=im; if(--offen<=0) start(); }; im.onerror=function(){ if(--offen<=0) start(); }; im.src=u[1]; }); setTimeout(start,2500); }
ui();
}
Mech.nagel=function(host,d,done){ kern(host,d,done,'nagel'); };
Mech.versteck=function(host,d,done){ kern(host,d,done,'versteck'); };
})();
