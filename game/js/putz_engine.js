/* =====================================================================
   Mechanik «putzen» · Zähneputzen am Modell (hv_42, 26.12.2026)
   Uebernommen aus hv_42_putz_prototyp_v1.html (HV-Tisch, von Ammar
   freigegeben). Logik und Werte unveraendert: vier Stationen, saubere
   Ebene unten, Belag oben (destination-out), Bürstenkopf 118 Einheiten
   über dem Finger, Messpunkte je Zahn, Tempo statt Druck, Vorführung am
   Anfang, nach 7 s ohne Berührung und per Knopf, Hinweis auf die rote
   Stelle, Wechsel zur nächsten Station nach 1,7 s.
   Geändert: Texte, Lage der Zähne und Bilder kommen aus den Falldaten
   (d.teile, d.stationen ...), Sprache aus state.lang, Überspringen über
   skipAnbieten der Engine, Ende über fbBlock, Aussehen wie .stage.
   Geladen nur bei Bedarf (Platzhalter Mech.putzen in index.html).
===================================================================== */
(function(){
'use strict';

function css(){
  if(document.getElementById('pzCss')) return;
  var st=document.createElement('style'); st.id='pzCss';
  st.textContent=
  '.pz{display:flex;flex-direction:column;gap:8px}'+
  '.pz-dots{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;font-size:12px;text-align:center;line-height:1.2;color:#5b6470}'+
  '.pz-dots span{border-top:5px solid #E2DCD2;border-radius:3px;padding-top:4px}'+
  '.pz-dots .on{border-color:#E8192B;color:#23272E;font-weight:700}.pz-dots .ok{border-color:#16B8A6;color:#0F7F72}'+
  '.pz-say{font-size:15px;font-weight:700;line-height:1.35;margin:0;min-height:2.7em;display:flex;align-items:center;color:#23272E}'+
  '.pz-box{position:relative;width:min(100%,calc(100dvh - 385px),520px);min-width:min(100%,230px);aspect-ratio:1;margin:0 auto;border-radius:20px;overflow:hidden;box-shadow:0 6px 0 #0c5e5822}'+
  '.pz-box canvas{width:100%;height:100%;display:block;touch-action:none;cursor:grab}'+
  '.pz-meter{position:absolute;left:8px;right:8px;bottom:8px;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px;align-items:center;font-size:12px;font-weight:700;color:#23272E;background:#ffffffd9;border-radius:10px;padding:5px 9px;pointer-events:none}'+
  '.pz-meter div{height:14px;border-radius:7px;background:linear-gradient(90deg,#2DDDC4 0 58%,#ffd34d 72%,#E8192B 88%);position:relative}'+
  '[dir=rtl] .pz-meter div{background:linear-gradient(270deg,#2DDDC4 0 58%,#ffd34d 72%,#E8192B 88%)}'+
  '.pz-meter i{position:absolute;top:-4px;inset-inline-start:0;width:10px;height:22px;border-radius:5px;background:#fff;border:3px solid #23272E}'+
  '.pz-talk{min-height:58px;display:flex;flex-direction:column;justify-content:center;gap:2px;background:#F4F1EC;border:1px solid #E2DCD2;border-radius:14px;padding:8px 12px;font-size:14px;line-height:1.45}'+
  '.pz-talk.bad{background:#ffe1e2;border-color:#f3b6ba}'+
  '.pz-talk .pz-tip{color:#5b6470}'+
  '.pz-show{background:#ffd34d;color:#23272E;border:0;border-radius:12px;min-height:44px;font:inherit;font-weight:700;cursor:pointer;width:100%}'+
  '.pz-li{margin:6px 0 0;padding-inline-start:18px}.pz-li li{margin-bottom:6px}';
  document.head.appendChild(st);
}

/* ---------- Zeichnen (Platzhalter, bis die Bilder da sind; aus dem Prototyp) ---------- */
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function back(c){var q=c.createLinearGradient(0,0,0,1000);q.addColorStop(0,'#bfe8e1');q.addColorStop(1,'#8fd3ca');c.fillStyle=q;c.fillRect(0,0,1000,1000);
 c.fillStyle='#E9C08C';c.fillRect(0,800,1000,200);c.fillStyle='#d6a669';c.fillRect(0,800,1000,14)}
function plate(c,x,y,w,h,r){c.fillStyle='#0c5e5833';rr(c,x+8,y+18,w,h,r);c.fill();var q=c.createLinearGradient(0,y,0,y+h);q.addColorStop(0,'#2ac9b7');q.addColorStop(1,'#0f8f82');c.fillStyle=q;rr(c,x,y,w,h,r);c.fill();c.fillStyle='#ffffff30';rr(c,x+18,y+12,w-36,14,7);c.fill()}
function toothPath(x,y,w,h,up){
 var p=new Path2D(),s=up?1:-1,y0=y,y1=y+s*h;
 p.moveTo(x+w*.1,y0);p.bezierCurveTo(x-w*.04,y0+s*h*.4,x,y0+s*h*.8,x+w*.12,y1-s*h*.06);
 p.quadraticCurveTo(x+w*.5,y1+s*h*.05,x+w*.88,y1-s*h*.06);
 p.bezierCurveTo(x+w,y0+s*h*.8,x+w*1.04,y0+s*h*.4,x+w*.9,y0);
 p.quadraticCurveTo(x+w*.5,y0-s*h*.13,x+w*.1,y0);p.closePath();return p}
function enamel(c,p,x,y,w,h){var q=c.createLinearGradient(x,0,x+w,0);q.addColorStop(0,'#e6e2d6');q.addColorStop(.3,'#fffefa');q.addColorStop(1,'#dcd6c6');c.fillStyle=q;c.fill(p);c.lineWidth=3;c.strokeStyle='#c4bca8';c.stroke(p);
 c.save();c.clip(p);c.fillStyle='#ffffffcc';c.beginPath();c.ellipse(x+w*.3,y,w*.07,h*.2,.1,0,7);c.fill();c.restore()}
var seed=7;function rnd(){return (seed=(seed*16807)%2147483647)/2147483647}
function plaque(c,p,x,y,w,h){c.save();c.clip(p);c.fillStyle='#e0b83f';for(var i=0;i<26;i++){c.globalAlpha=.35+.35*rnd();c.beginPath();c.ellipse(x+w*rnd(),y+h*rnd(),w*(.09+.13*rnd()),h*(.06+.1*rnd()),rnd()*3,0,7);c.fill()}c.restore()}
function row(c,o,dirty){
 var s=o.up?1:-1,t0=o.t[0],tl=o.t[o.t.length-1],i,t;
 var xa=t0.x-26,xb=tl.x+tl.w+26;
 o.t.forEach(function(t){enamel(c,t.p,t.x,t.y+s*t.h*.55,t.w,t.h);if(dirty)plaque(c,t.p,t.x-4,s>0?t.y-10:t.y-t.h*.62,t.w+8,t.h*.7)});
 c.beginPath();c.moveTo(xa,o.y-s*o.g);c.lineTo(xb,o.y-s*o.g);c.lineTo(xb,o.y+s*6);
 for(i=o.t.length-1;i>=0;i--){t=o.t[i];c.lineTo(t.x+t.w,t.y+s*36);c.quadraticCurveTo(t.x+t.w*.5,t.y-s*44,t.x,t.y+s*36)}
 c.lineTo(xa,o.y+s*6);c.closePath();var q=c.createLinearGradient(0,o.y-s*o.g,0,o.y+s*36);q.addColorStop(0,'#e67d86');q.addColorStop(1,'#f7a9ad');c.fillStyle=q;c.fill();c.lineWidth=3;c.strokeStyle='#cf6670';c.stroke();
 if(dirty)o.t.forEach(function(t){if(!t.spot)return;var cx=t.x+t.w/2;var r=c.createRadialGradient(cx,t.y-s*14,6,cx,t.y-s*14,96);r.addColorStop(0,'#d5121f');r.addColorStop(.55,'#d5121fbb');r.addColorStop(1,'#d5121f00');c.save();c.clip();c.fillStyle=r;c.fillRect(cx-100,t.y-110,200,220);c.restore();
  c.fillStyle='#b30d18';c.beginPath();c.ellipse(cx+16,t.y+s*22,9,14,0,0,7);c.fill()})}

/* Station aus den Daten: Zähne (Rechtecke) und Messpunkte stehen in d.stationen */
function reiheAus(r){
  return {y:r.y,up:!!r.up,g:r.g,t:r.zaehne.map(function(z){
    var t={x:z.x,y:z.y,w:z.w,h:z.h,spot:!!z.spot,p:toothPath(z.x,z.y,z.w,z.h,!!r.up)};
    if(z.pts){t.cx=z.cx;t.cy=z.cy;t.pts=z.pts.map(function(p){return [p[0],p[1],1]})}
    return t})};
}
function sweep(o,k){var dir=o.cy>o.y?1:-1;return[o.cx+22*Math.sin(k*12.56),o.y+dir*(-24+o.h*.62*(k<.75?k/.75:1-(k-.75)/.25))]}
function baue(def){
  var S={hard:def.hard,R:def.R,brush:def.brush,img:def.img||{}};
  if(def.typ==='kau'){
    var B=def.bogen, t=def.zaehne.map(function(z){
      var p=new Path2D(),q=new Path2D();q.roundRect(-z.w/2,-z.h/2,z.w,z.h,z.big?38:30);
      p.addPath(q,new DOMMatrix().translate(z.cx,z.cy).rotate(z.rot*180/Math.PI));
      return {x:z.cx-z.w/2,y:z.cy,w:z.w,h:z.h,cx:z.cx,cy:z.cy,p:p,rot:z.rot,big:!!z.big,pts:z.pts.map(function(a){return [a[0],a[1],1]})};
    });
    S.items=t;
    S.draw=function(c,d){back(c);plate(c,70,130,860,720,150);c.lineCap='round';c.lineWidth=178;c.strokeStyle='#cf6670';c.beginPath();c.ellipse(B[0],B[1],B[2],B[3],0,Math.PI*1.03,Math.PI*1.97);c.stroke();c.lineWidth=168;c.strokeStyle='#f39aa0';c.stroke();
      t.forEach(function(o){enamel(c,o.p,o.x,o.y,o.w,o.h*.4);c.save();c.translate(o.cx,o.cy);c.rotate(o.rot);c.strokeStyle='#b9ad93';c.lineWidth=5;c.beginPath();if(o.big){c.moveTo(-26,-30);c.quadraticCurveTo(0,0,-22,30);c.moveTo(26,-30);c.quadraticCurveTo(0,0,24,30);c.moveTo(-14,0);c.lineTo(14,0)}else{c.moveTo(-24,0);c.lineTo(24,0)}c.stroke();c.restore();if(d)plaque(c,o.p,o.cx-o.w/2,o.cy-o.h/2,o.w,o.h)})};
    S.path=function(o,k){return [o.cx+46*Math.sin(k*6.28)*Math.cos(o.rot),o.cy+46*Math.sin(k*6.28)*Math.sin(o.rot)]};
  } else if(def.typ==='reihe'){
    var R=def.reihen.map(reiheAus);
    S.items=[];R.forEach(function(r){S.items=S.items.concat(r.t)});
    if(def.deko==='innen') S.draw=function(c,d){back(c);plate(c,30,560,940,330,120);R.forEach(function(r){row(c,r,d)});c.fillStyle='#0c776d';c.beginPath();c.ellipse(500,900,330,96,0,0,7);c.fill();c.fillStyle='#ffffff25';c.beginPath();c.ellipse(440,866,170,18,0,0,7);c.fill()};
    else S.draw=function(c,d){back(c);plate(c,40,60,920,150,60);plate(c,40,800,920,130,60);c.fillStyle='#0f8f82';rr(c,14,180,56,640,28);c.fill();rr(c,930,180,56,640,28);c.fill();c.fillStyle='#7a2f3a';rr(c,76,300,848,440,90);c.fill();R.forEach(function(r){row(c,r,d)})};
    S.path=sweep;
  } else {
    var U=def.reihen.map(reiheAus), it=def.luecken.map(function(z){return {x:z.x,y:z.y,w:z.w,h:z.h,cx:z.cx,cy:z.cy,gap:1,pts:z.pts.map(function(a){return [a[0],a[1],1]})}});
    S.items=it;
    S.draw=function(c,d){back(c);plate(c,40,40,920,170,70);U.forEach(function(r){row(c,r,false)});it.forEach(function(o){c.fillStyle='#8d6b62';c.beginPath();c.moveTo(o.cx-7,372);c.quadraticCurveTo(o.cx-14,520,o.cx-26,722);c.lineTo(o.cx+26,722);c.quadraticCurveTo(o.cx+14,520,o.cx+7,372);c.fill();if(d){c.fillStyle='#e0b83f';for(var k=0;k<20;k++){c.globalAlpha=.55+.4*rnd();c.beginPath();c.ellipse(o.cx-20+40*rnd(),385+300*rnd(),15,11,rnd()*3,0,7);c.fill()}c.globalAlpha=1;var r=c.createRadialGradient(o.cx,352,4,o.cx,352,60);r.addColorStop(0,'#d5121fcc');r.addColorStop(1,'#d5121f00');c.fillStyle=r;c.fillRect(o.cx-60,292,120,90)}})};
    S.path=function(o,k){return [o.cx,500+110*Math.sin(k*6.28)]};
  }
  return S;
}

/* Bild laden; nach Fehler bleibt der Platzhalter */
var BILD={};
function bild(src){
  if(!src) return null;
  if(BILD[src]) return BILD[src];
  var im=new Image(); im._ok=false; im.onload=function(){im._ok=true}; im.src=src; BILD[src]=im; return im;
}
function bereit(im){ return im && im._ok && im.naturalWidth>0; }

function esc(s){return String(s==null?'':s)}

Mech.putzen = function(host, d, done){
  css();
  var wrap=host.querySelector('#putzWrap');
  if(!wrap){
    host.innerHTML='<div class="stage"><div class="stage-head"><div class="kicker">'+d.kicker+'</div>'+
      '<div class="stage-title">'+d.title+'</div></div><div class="stage-body"><div id="putzWrap"></div></div></div>';
    wrap=host.querySelector('#putzWrap');
  }
  var body=wrap.parentNode;
  var oldFbz=body.querySelector('#fbz'); if(oldFbz) oldFbz.remove();
  wrap.className='pz';
  wrap.innerHTML='<div class="pz-dots"></div><p class="pz-say" aria-live="polite"></p>'+
    '<div class="pz-box"><canvas width="1000" height="1000" role="img"></canvas>'+
    '<div class="pz-meter"><span class="pz-m1"></span><div><i></i></div><span class="pz-m2"></span></div></div>'+
    '<div class="pz-talk"></div><button type="button" class="pz-show"></button>';
  var zone=document.createElement('div'); zone.id='fbz'; body.appendChild(zone);

  var $=function(s){return wrap.querySelector(s)};
  var cv=$('canvas'), g=cv.getContext('2d'), pin=$('.pz-meter i'), talkEl=$('.pz-talk');
  var mk=function(){var k=document.createElement('canvas');k.width=k.height=1000;return k};
  var calm=window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var wer=d.wer||'', teile=d.teile||[], ST=d.stationen||[];
  var bimg={top:bild(d.brushImg), front:bild(d.brushImg), gap:bild(d.gapbrushImg)};
  ST.forEach(function(s){ if(s.img){ bild(s.img.clean); bild(s.img.dirty); bild(s.img.angry); } });

  var si=0,S,clean,dirt,dc,angryImg=null,B={x:560,y:640,on:false,t:0},sp=0,hot=0,angry=[],spark=[],demo=1,demoT=0,idle=0,fertigSt=false,talkLock=0,hardN=0,last=0,finT=0,raf=0,aus=false;

  function talk(o,bad){
    if(typeof o==='string') o={i:o};
    talkEl.innerHTML=(o.k?'<div class="a3-a-a"><b>'+esc(wer)+':</b> '+esc(o.k)+'</div>':'')+(o.i?'<div class="pz-tip">'+esc(o.i)+'</div>':'');
    talkEl.className='pz-talk'+(bad?' bad':'');
  }
  function ui(){
    $('.pz-dots').innerHTML=teile.map(function(x,i){return '<span class="'+(i<si?'ok':i===si?'on':'')+'">'+esc(x.name)+'</span>'}).join('');
    $('.pz-say').textContent=(teile[si]||{}).say||'';
    $('.pz-show').textContent=d.zeig||''; $('.pz-m1').textContent=d.sanft||''; $('.pz-m2').textContent=d.fest||'';
    cv.setAttribute('aria-label',(teile[si]||{}).say||'');
  }
  function ebene(src, zeichne){
    var k=mk(), c=k.getContext('2d'), im=bild(src);
    if(bereit(im)) c.drawImage(im,0,0,1000,1000); else { seed=7; zeichne(c); }
    return k;
  }
  function load(i){
    si=i; S=baue(ST[i]);
    clean=ebene(S.img.clean,function(c){S.draw(c,false)});
    dirt=ebene(S.img.dirty,function(c){S.draw(c,true)}); dc=dirt.getContext('2d');
    angryImg=bereit(bild(S.img.angry))?bild(S.img.angry):null;
    S.items.forEach(function(o){o.v=0});
    demo=1;demoT=0;idle=0;fertigSt=false;sp=hot=0;angry=[];spark=[];B.on=false;ui();talk((teile[i]||{}).hello||'');
  }
  function next(){
    if(si<ST.length-1){ load(si+1); return; }
    si=ST.length; ende();
  }
  function ende(){
    stop();
    wrap.style.display='none';
    fbBlock(zone, true, (d.okH||'')+' · +'+(d.p||30), d.expl||'', function(){ done(d.p||30, 0); });
  }

  /* ---------- Putzen ---------- */
  function wipe(x,y,r,a){dc.save();dc.globalCompositeOperation='destination-out';var q=dc.createRadialGradient(x,y,r*.35,x,y,r);q.addColorStop(0,'rgba(0,0,0,'+a+')');q.addColorStop(1,'rgba(0,0,0,0)');dc.fillStyle=q;dc.fillRect(x-r,y-r,2*r,2*r);dc.restore()}
  function finish(o){o.v=1;dc.save();dc.globalCompositeOperation='destination-out';dc.filter='blur(5px)';if(o.gap)dc.fillRect(o.x-34,280,o.w+68,470);else{dc.fill(o.p);dc.lineWidth=26;dc.stroke(o.p);if(o.w&&o.pts&&o.pts.length>3){dc.beginPath();dc.ellipse(o.x+o.w/2,o.y,o.w*.62,44,0,0,7);dc.fill()}/* Zahnfleischrand mit wegwischen (Bilder 28.12.: Belag sitzt am Rand) */if(o.spot){dc.beginPath();dc.ellipse(o.cx,o.y-14,112,112,0,0,7);dc.fill()}}dc.restore();
   for(var i=0;i<7;i++)spark.push({x:o.cx+(Math.random()-.5)*o.w,y:o.cy+(Math.random()-.5)*Math.min(o.h,160),t:-i*70});
   var left=S.items.filter(function(q){return !q.v});
   if(!left.length){fertigSt=true;finT=0;dc.clearRect(0,0,1000,1000);/* Station fertig: kein Restbelag im Bild */talk(o.spot?d.rotSauber:d.fertig)}
   else if(o.spot){talk(d.rotSauber);talkLock=2600}
   else if(left.length===1&&left[0].spot){talk(d.rotFehlt);talkLock=2000}
   else if(talkLock<=0)talk((d.gut||[])[Math.random()*3|0]||'')}
  function stroke(x,y,dist){if(fertigSt||hot>.99)return;var R=S.R,hit=false;
   S.items.forEach(function(o){if(o.v)return;var sum=0;o.pts.forEach(function(p){var dd=Math.hypot(p[0]-x,p[1]-y);if(dd<R&&p[2]>0){p[2]=Math.max(0,p[2]-dist/190*(1.15-dd/R));hit=true}sum+=p[2]});if(sum/o.pts.length<.22)finish(o)});
   if(hit)wipe(x,y,R*1.15,Math.min(.5,dist/85))}
  function pos(e){var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*1000,y=(e.clientY-r.top)/r.height*1000-118;
   if(S.brush==='gap'){var b=null;S.items.forEach(function(o){var dd=Math.abs(o.cx-x);if(dd<75&&(!b||dd<Math.abs(b.cx-x)))b=o});if(b&&y>300&&y<760)x=b.cx+(x-b.cx)*.12}
   return [Math.max(20,Math.min(980,x)),Math.max(20,Math.min(960,y))]}
  function pDown(e){try{cv.setPointerCapture(e.pointerId)}catch(_){}demo=0;idle=0;var q=pos(e);B.x=q[0];B.y=q[1];B.on=true;B.t=e.timeStamp;cv.style.cursor='grabbing';e.preventDefault()}
  function pMove(e){if(!B.on)return;var q=pos(e),x=q[0],y=q[1],dt=Math.max(4,e.timeStamp-B.t),dd=Math.hypot(x-B.x,y-B.y);idle=0;var n=Math.max(1,Math.ceil(dd/24));sp+=(dd/dt-sp)*Math.min(1,dt/90);
   for(var i=1;i<=n;i++)stroke(B.x+(x-B.x)*i/n,B.y+(y-B.y)*i/n,dd/n);B.x=x;B.y=y;B.t=e.timeStamp}
  function pUp(){B.on=false;cv.style.cursor='grab'}
  cv.addEventListener('pointerdown',pDown);cv.addEventListener('pointermove',pMove);cv.addEventListener('pointerup',pUp);cv.addEventListener('pointercancel',pUp);

  /* ---------- Bürsten ---------- */
  function drawBrush(x,y,a){
   var im=bimg[S.brush];
   g.save();g.globalAlpha=a;
   if(bereit(im)){ /* Bild: Bürstenkopf am Anker (d.brushAnker: [ax, ay, Breite] in Bildanteilen bzw. Einheiten) */
     var an=(S.brush==='gap'?d.gapbrushAnker:d.brushAnker)||[.12,.5,520], w=an[2], h=w*im.naturalHeight/im.naturalWidth;
     g.translate(x,y); if(S.brush!=='gap') g.rotate(S.brush==='top'?-.35:-.22);
     g.drawImage(im,-an[0]*w,-an[1]*h,w,h);
   } else if(S.brush==='gap'){g.lineCap='round';g.strokeStyle='#8a93a0';g.lineWidth=7;g.beginPath();g.moveTo(x,y-80);g.lineTo(x,y+110);g.stroke();g.strokeStyle='#23a6ff';g.lineWidth=4;for(var i=0;i<17;i++){var ww=16+i*.9,yy=y-76+i*9.5;g.beginPath();g.moveTo(x-ww,yy+5);g.lineTo(x+ww,yy-5);g.stroke()}
    g.fillStyle='#0b5f9c44';rr(g,x-24,y+116,64,210,30);g.fill();g.fillStyle='#ffb400';rr(g,x-32,y+104,64,210,30);g.fill();g.fillStyle='#ffffff88';rr(g,x-20,y+118,12,170,6);g.fill()}
   else{g.translate(x,y);g.rotate(S.brush==='top'?-.35:-.22);g.fillStyle='#0c2b2933';rr(g,-72,-26,170,72,34);g.fill();
    g.fillStyle='#ffffff';for(var j=0;j<8;j++){rr(g,-76+j*19,-46,15,40,6);g.fill()}g.fillStyle='#8fe3ff';for(var k=0;k<8;k+=2){rr(g,-76+k*19,-46,15,40,6);g.fill()}
    g.fillStyle='#E8192B';rr(g,-84,-28,166,60,30);g.fill();g.fillStyle='#ffffff66';rr(g,-66,-18,120,10,5);g.fill();
    g.rotate(.95);g.fillStyle='#E8192B';rr(g,44,-20,120,40,18);g.fill();g.fillStyle='#fff';rr(g,130,-30,330,60,30);g.fill();g.fillStyle='#E8192B';rr(g,190,-14,190,28,14);g.fill();g.fillStyle='#0000000f';rr(g,130,8,330,22,11);g.fill()}
   g.restore()}
  function hand(x,y){g.save();g.translate(x+26,y+150);g.fillStyle='#23272E44';g.beginPath();g.arc(0,0,44+6*Math.sin(demoT/180),0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(0,0,26,0,7);g.fill();g.restore()}

  /* ---------- Schleife ---------- */
  function tick(now){
   if(aus) return;
   if(!cv.isConnected){ stop(); return; }          /* Schritt verlassen, übersprungen oder Stufe beendet */
   var dt=Math.min(50,now-last||16);last=now;
   if(si<ST.length){
    talkLock-=dt;if(!B.on){sp*=Math.pow(.01,dt/400);idle+=dt;if(idle>7000&&!fertigSt){demo=1}}
    var lim=S.hard;if(B.on)sp*=Math.pow(.5,dt/700);
    if(sp>lim&&!fertigSt){hot=Math.min(1,hot+dt/420);if(hot>=1&&talkLock<=0){hardN++;talk((d.hart||[])[hardN%2?0:1]||'',true);talkLock=1900}if(hot>.6)angry.push({x:B.x,y:B.y,t:1})}else hot=Math.max(0,hot-dt/260);
    if(angry.length>26)angry.splice(0,angry.length-26);
    pin.style.insetInlineStart='calc('+Math.min(96,sp/lim*76)+'% - 4px)';
    g.drawImage(clean,0,0);
    if(angryImg&&hot>0){g.save();g.globalAlpha=Math.min(1,hot);g.drawImage(angryImg,0,0,1000,1000);g.restore()}
    g.drawImage(dirt,0,0);
    angry=angry.filter(function(a){return (a.t-=dt/1500)>0});angry.forEach(function(a){var q=g.createRadialGradient(a.x,a.y,5,a.x,a.y,70);q.addColorStop(0,'rgba(213,18,31,'+(.16*a.t)+')');q.addColorStop(1,'rgba(213,18,31,0)');g.fillStyle=q;g.fillRect(a.x-70,a.y-70,140,140)});
    spark=spark.filter(function(s){return (s.t+=dt)<650});spark.forEach(function(s){if(s.t<0)return;var k=Math.sin(s.t/650*3.14),r=30*k;g.save();g.translate(s.x,s.y);g.fillStyle='#fff';g.strokeStyle='#ffd34d';g.lineWidth=3;g.beginPath();for(var i=0;i<8;i++){var q=i*Math.PI/4,m=i%2?r*.28:r;g.lineTo(Math.cos(q)*m,Math.sin(q)*m)}g.closePath();g.fill();g.stroke();g.restore()});
    if(demo&&!fertigSt){demoT+=dt;var o=S.items.filter(function(q){return q.spot&&!q.v})[0]||S.items.filter(function(q){return !q.v})[0];if(o){var k=calm?.4:(demoT%1900)/1900,p=S.path(o,k);drawBrush(p[0],p[1],.82);hand(p[0],p[1])}}
    else if(!fertigSt)drawBrush(B.x,B.y,1);
    if(fertigSt&&(finT+=dt)>1700){ next(); if(aus) return; }
   }
   raf=requestAnimationFrame(tick)}
  function stop(){
    if(aus) return; aus=true;
    try{ cancelAnimationFrame(raf); }catch(e){}
    cv.removeEventListener('pointerdown',pDown);cv.removeEventListener('pointermove',pMove);cv.removeEventListener('pointerup',pUp);cv.removeEventListener('pointercancel',pUp);
    if(window.__pcMechStop===stop) window.__pcMechStop=null;
  }
  window.__pcMechStop=stop;     /* skipAusfuehren ruft das beim Überspringen auf */
  $('.pz-show').addEventListener('click',function(){demo=1;demoT=0;idle=0});

  /* Erst starten, wenn die Bilder der ersten Station geladen oder fehlgeschlagen sind (höchstens 2,5 s) */
  var t0=Date.now();
  (function warte(){
    if(aus) return;
    var im=ST[0]&&ST[0].img?[bild(ST[0].img.clean),bild(ST[0].img.dirty)]:[];
    if(im.every(function(x){return !x||x.complete})||Date.now()-t0>2500){ load(0); raf=requestAnimationFrame(tick); }
    else setTimeout(warte,60);
  })();
};
})();
