/* =====================================================================
   Pharma-Coach · verband_engine.js · Mechanik `verband` (hv_43)
   Logik und Werte aus hv_43_verband_prototyp_v1.html (HV-Tisch, 27.12.2026)
   übernommen, nicht neu geschrieben. Entfernt: Sprachknöpfe, Prototyp-Zeile,
   window.__t, Schlussseite, eigener Überspringen-Knopf (das Spiel hat skipAnbieten).
   Texte, Wunde, Arm, Sand- und Wasserpunkte, Pflastergrößen und Bildnamen
   kommen aus den Daten (PCG43_GEO, PCG43_BILDER). Fehlen die Bilder, zeichnet
   der Motor den vorläufigen Prototyp.
   Wird nur geladen, wenn eine Stufe verband braucht (Lader in index.html).
===================================================================== */
(function(){
function css(){
  if(document.getElementById('vbCss')) return;
  var st=document.createElement('style'); st.id='vbCss';
  st.textContent=
  '.vb{display:flex;flex-direction:column;gap:7px}'+
  '.vb-dots{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:5px;font-size:11px;text-align:center;line-height:1.2;color:#5b6470}'+
  '.vb-dots span{border-top:5px solid #E2DCD2;border-radius:3px;padding-top:4px;overflow-wrap:anywhere}'+
  '.vb-dots .on{border-color:#E8192B;color:#23272E;font-weight:700}.vb-dots .ok{border-color:#16B8A6;color:#0F7F72}'+
  '.vb-say{font-size:15px;font-weight:700;line-height:1.35;margin:0;min-height:2.7em;display:flex;align-items:center}'+
  '.vb-box{position:relative;width:min(100%,calc(100dvh - 400px),520px);min-width:min(100%,220px);aspect-ratio:1;margin:0 auto;border-radius:20px;overflow:hidden;box-shadow:0 6px 0 #0c5e5822}'+
  '.vb-box canvas{width:100%;height:100%;display:block;touch-action:none;cursor:pointer}'+
  '.vb-box .vb-intro,.stage-body .vb-intro{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;pointer-events:none;transition:opacity .3s}'+
  '.vb-talk{min-height:58px;display:flex;flex-direction:column;justify-content:center;gap:4px;background:#F4F1EC;border:1px solid #E2DCD2;border-radius:14px;padding:8px 12px;font-size:14px;line-height:1.45}'+
  '.vb-talk.bad{background:#ffe1e2;border-color:#f3b6ba}'+
  '.vb-bub{align-self:flex-start;background:#fff;border:1px solid #E2DCD2;border-radius:14px 14px 14px 4px;padding:5px 10px;font-style:italic}'+
  '[dir=rtl] .vb-bub{border-radius:14px 14px 4px 14px}.vb-tip{color:#5b6470}'+
  '.vb-show{background:#ffd34d;color:#23272E;border:0;border-radius:12px;min-height:44px;font:inherit;font-weight:700;cursor:pointer;width:100%}'+
  '.vb-li{margin:6px 0 0;padding-inline-start:18px}.vb-li li{margin-bottom:6px}';
  document.head.appendChild(st);
}
function kern(host, D, done){
  css();
  var GEO=D.geo;
  host.innerHTML='<div class="stage"><div class="stage-head"><div class="kicker">'+D.kicker+'</div>'+
    '<div class="stage-title">'+D.title+'</div></div><div class="stage-body">'+
    '<div class="vb"><div class="vb-dots"></div><p class="vb-say" aria-live="polite"></p>'+
    '<div class="vb-box"><canvas width="1000" height="1000" role="img"></canvas></div>'+
    '<div class="vb-talk"></div><button type="button" class="vb-show"></button></div><div class="vb-fb"></div></div></div>';
  var Q=function(s){ return host.querySelector(s); };
  var cv=Q('canvas'), g=cv.getContext('2d'), box=Q('.vb-box');
  var mk=function(){ var k=document.createElement('canvas'); k.width=k.height=1000; return k; };
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches, ende=false, raf=0, IMG={};
  var intro=null;
  if(D.intro){ intro=new Image(); intro.className='vb-intro'; intro.alt=''; intro.onerror=function(){ if(intro&&intro.parentNode) intro.remove(); intro=null; }; intro.src=D.intro; box.appendChild(intro); }
  function introWeg(){ if(intro){ intro.style.opacity=0; var ii=intro; setTimeout(function(){ if(ii.parentNode) ii.remove(); },300); intro=null; } }
  cv.addEventListener('pointerdown',introWeg,true);
const W=GEO.w, AT=GEO.armTop, AB=GEO.armBot;           /* Wunde, Arm oben/unten (aus den Daten) */
let seed=9;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
/* ---------- Bilder (vorläufig gezeichnet) ---------- */
function wpath(c,k=1){c.beginPath();for(let i=0;i<=48;i++){const t=i/48*6.283,m=k*(1+.05*Math.sin(5*t)+.035*Math.sin(9*t+1));c.lineTo(W.x+W.a*m*Math.cos(t),W.y+W.b*m*Math.sin(t))}c.closePath()}
function arm(c){let q=c.createLinearGradient(0,0,0,1000);q.addColorStop(0,'#c5ebe4');q.addColorStop(1,'#93d5cc');c.fillStyle=q;c.fillRect(0,0,1000,1000);
 c.fillStyle='#ffffff';rr(c,-40,120,1080,560,40);c.fill();c.fillStyle='#dff3f0';for(let i=0;i<12;i++)c.fillRect(20+i*86,120,34,560);
 c.fillStyle='#0c5e5822';rr(c,-60,AT+38,850,AB-AT,170);c.fill();
 q=c.createLinearGradient(0,AT,0,AB);q.addColorStop(0,'#ffd9b0');q.addColorStop(.45,'#f9c08c');q.addColorStop(1,'#dd9560');c.fillStyle=q;c.strokeStyle='#b97244';c.lineWidth=4;
 c.beginPath();c.moveTo(-20,AT-10);c.bezierCurveTo(200,AT-26,470,AT+6,700,AT+52);c.bezierCurveTo(760,AT+30,850,AT+30,900,AT+66);c.bezierCurveTo(960,AT+90,1010,AT+90,1030,AT+100);c.lineTo(1030,AB-78);c.bezierCurveTo(960,AB-60,900,AB-40,860,AB-46);c.bezierCurveTo(800,AB-40,740,AB-62,700,AB-50);c.bezierCurveTo(470,AB+4,200,AB+30,-20,AB+16);c.closePath();c.fill();c.stroke();
 c.beginPath();c.moveTo(760,AT+44);c.bezierCurveTo(800,AT-20,880,AT-60,940,AT-40);c.bezierCurveTo(985,AT-10,940,AT+30,890,AT+62);c.fill();c.stroke();
 c.strokeStyle='#b9724488';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(712,AT+92);c.quadraticCurveTo(726,AT+150,714,AT+220);c.moveTo(905,AT+170);c.lineTo(1000,AT+176);c.moveTo(905,AT+236);c.lineTo(1000,AT+238);c.stroke();
 c.fillStyle='#ffffff55';c.beginPath();c.ellipse(330,AT+40,280,14,.03,0,7);c.fill();
 c.fillStyle='#e9785e44';wpath(c,1.22);c.fill();
 q=c.createRadialGradient(W.x,W.y,20,W.x,W.y,W.a);q.addColorStop(0,'#e2615a');q.addColorStop(1,'#cf4a48');c.fillStyle=q;wpath(c);c.fill();c.lineWidth=5;c.strokeStyle='#b23b3b';c.stroke();
 c.save();wpath(c);c.clip();c.strokeStyle='#f08a80';c.lineWidth=7;for(let i=0;i<9;i++){c.beginPath();c.moveTo(W.x-190,W.y-100+i*26);c.lineTo(W.x+190,W.y-124+i*26);c.stroke()}c.fillStyle='#ffffff40';c.beginPath();c.ellipse(W.x-50,W.y-46,70,18,-.1,0,7);c.fill();c.restore();
 c.fillStyle='#E9C08C';c.fillRect(0,690,1000,310);c.fillStyle='#d6a669';c.fillRect(0,690,1000,14)}
function sand(c,x,y){c.save();c.translate(x,y);for(let i=0;i<13;i++){const r=5+rnd()*9;c.fillStyle=['#6d5a43','#8d7657','#54483a','#a88f6b'][i%4];c.beginPath();c.ellipse((rnd()-.5)*78,(rnd()-.5)*58,r,r*.75,rnd()*3,0,7);c.fill()}c.fillStyle='#5b4a3655';c.beginPath();c.ellipse(0,0,48,34,0,0,7);c.fill();c.restore()}
function drop(c,x,y){for(let i=0;i<6;i++){const dx=(rnd()-.5)*84,dy=(rnd()-.5)*60,r=8+rnd()*11;c.fillStyle='#7fd0f2cc';c.beginPath();c.arc(x+dx,y+dy,r,0,7);c.fill();c.fillStyle='#ffffffdd';c.beginPath();c.arc(x+dx-r*.3,y+dy-r*.35,r*.28,0,7);c.fill()}}
function plaster(c,x,y,w,h,s=1,paper=0,wrinkle=null){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#0003';rr(c,-w/2+6,-h/2+12,w,h,46);c.fill();
 const pim=IMG[['plasterS','plasterM','plasterL'][SZ.reduce((b,z,i)=>Math.abs(z.w-w)<Math.abs(SZ[b].w-w)?i:b,0)]];
 if(pim){c.drawImage(pim,-w/2,-h/2,w,h)}else{c.fillStyle='#f3cfa6';c.strokeStyle='#c79a69';c.lineWidth=4;rr(c,-w/2,-h/2,w,h,46);c.fill();c.stroke();const m=Math.min(w,h)*.17;c.fillStyle='#fbe7cf';rr(c,-w/2+m,-h/2+m,w-2*m,h-2*m,34);c.fill();c.strokeStyle='#e0b98c';c.lineWidth=3;c.stroke();c.fillStyle='#ffffff70';rr(c,-w/2+m+16,-h/2+m+12,w*.4,10,5);c.fill();}
 if(wrinkle)wrinkle.forEach(p=>{if(p.v)return;c.strokeStyle='#a97a49';c.lineWidth=6;c.lineCap='round';c.beginPath();const a=Math.atan2(p.y-y,p.x-x),px=p.x-x,py=p.y-y;for(const o of[-13,0,13]){c.moveTo(px-Math.sin(a)*o-Math.cos(a)*22,py+Math.cos(a)*o-Math.sin(a)*22);c.lineTo(px-Math.sin(a)*o+Math.cos(a)*10,py+Math.cos(a)*o+Math.sin(a)*10)}c.stroke()});
 if(paper>0&&IMG.paper){const x0=-w/2+w*(1-paper);c.save();c.beginPath();c.rect(x0,-h/2-6,w,h+12);c.clip();c.drawImage(IMG.paper,-w/2,-h/2,w,h);c.restore()}
 else if(paper>0){const x0=-w/2+w*(1-paper);c.save();c.beginPath();c.rect(x0,-h/2-6,w,h+12);c.clip();c.fillStyle='#fdfefe';c.strokeStyle='#9fc9c4';c.lineWidth=4;rr(c,-w/2,-h/2,w,h,46);c.fill();c.stroke();c.strokeStyle='#d5ebe8';for(let i=-6;i<8;i++){c.beginPath();c.moveTo(i*70,-h/2);c.lineTo(i*70+80,h/2);c.stroke()}c.restore();
  c.fillStyle='#d9efec';c.strokeStyle='#9fc9c4';c.beginPath();c.moveTo(x0,-h/2+16);c.quadraticCurveTo(x0+70,0,x0,h/2-16);c.quadraticCurveTo(x0+34,0,x0,-h/2+16);c.fill();c.stroke()}
 c.restore()}
/* Werkzeugbilder (02.01.2027): sind die Bilder da, ersetzen sie die Zeichnung in derselben Box; Seitenverhaeltnis bleibt. */
function fit(c,im,x,y,w,h){const r=Math.min(w/im.naturalWidth,h/im.naturalHeight),iw=im.naturalWidth*r,ih=im.naturalHeight*r;c.drawImage(im,x+(w-iw)/2,y+(h-ih)/2,iw,ih)}
function bottle(x,y){if(IMG.bottle){g.save();g.translate(x,y);fit(g,IMG.bottle,-70,-26,140,326);g.restore();return}g.save();g.translate(x,y);g.fillStyle='#ffffffcc';g.beginPath();g.moveTo(-9,18);g.lineTo(0,-22);g.lineTo(9,18);g.fill();g.fillStyle='#16B8A6';rr(g,-20,30,40,40,10);g.fill();g.fillStyle='#e9fbff';g.strokeStyle='#7fb9cc';g.lineWidth=5;rr(g,-58,66,116,230,30);g.fill();g.stroke();g.fillStyle='#7fd0f288';rr(g,-50,130,100,158,24);g.fill();g.fillStyle='#fff';rr(g,-40,82,14,150,7);g.fill();g.restore()}
function gauze(x,y){if(IMG.gauze){g.save();g.translate(x,y);g.rotate(-.12);fit(g,IMG.gauze,-80,-64,162,132);g.restore();return}g.save();g.translate(x,y);g.rotate(-.12);g.fillStyle='#0002';rr(g,-66,-46,150,120,20);g.fill();g.fillStyle='#fff';g.strokeStyle='#c9d7d5';g.lineWidth=4;rr(g,-74,-58,150,120,20);g.fill();g.stroke();g.strokeStyle='#e3eceb';g.lineWidth=3;for(let i=1;i<6;i++){g.beginPath();g.moveTo(-74+i*25,-52);g.lineTo(-74+i*25,56);g.moveTo(-68,-58+i*20);g.lineTo(70,-58+i*20);g.stroke()}g.restore()}
function hand(x,y){g.save();g.translate(x,y);g.fillStyle='#23272E44';g.beginPath();g.arc(0,0,46+7*Math.sin(dt0/180),0,7);g.fill();g.fillStyle='#fff';g.strokeStyle='#23272E';g.lineWidth=4;g.beginPath();g.arc(0,0,25,0,7);g.fill();g.stroke();g.restore()}
/* ---------- Zustand ---------- */
const SZ=GEO.sz,TS=GEO.ts,TY=GEO.ty;
let si=0,base=mk(),layer=mk(),lc,items=[],B={x:500,y:640,on:0},demo=1,dt0=0,idle=0,fertig=0,fin=0,lock=0,hurt=0,spark=[],drag=null,fly=null,paper=1,phase=0,edge=[],spray=0,last=0,land=1;
function grund(){ base=mk(); var b=base.getContext('2d'); if(IMG.armClean) b.drawImage(IMG.armClean,0,0,1000,1000); else arm(b); }
const near=(p,x,y,r)=>Math.hypot(p.x-x,p.y-y)<r;
function talk(o,bad){ if(typeof o==='string') o={i:o}; o=o||{}; var el=Q('.vb-talk'); el.innerHTML=(o.k?'<div class="vb-bub">'+o.k+'</div>':'')+(o.i?'<div class="vb-tip">'+o.i+'</div>':''); el.className='vb-talk'+(bad?' bad':''); }
function load(i){si=i;seed=9+i;items=[];layer=mk();lc=layer.getContext('2d');demo=1;dt0=idle=fertig=fin=lock=hurt=spray=0;spark=[];drag=fly=null;paper=1;phase=0;edge=[];B.on=0;
 if(i===0){GEO.sand.forEach(q=>{const o={x:W.x+q[0],y:W.y+q[1],l:1};items.push(o);if(!IMG.armSand)sand(lc,o.x,o.y)});if(IMG.armSand)lc.drawImage(IMG.armSand,0,0,1000,1000)}
 if(i===1){for(let k=0;k<10;k++){const t=k/10*6.283+.2,o={x:W.x+(W.a+GEO.wasser[0])*Math.cos(t),y:W.y+(W.b+GEO.wasser[1])*Math.sin(t),l:1};items.push(o);if(!IMG.armWet)drop(lc,o.x,o.y)}if(IMG.armWet)lc.drawImage(IMG.armWet,0,0,1000,1000)}
 if(i===3){const s=SZ[1];for(let k=0;k<12;k++){const t=k/12*6.283,c=Math.cos(t),n=Math.sin(t),m=Math.min((s.w/2-20)/Math.abs(c||1e-6),(s.h/2-20)/Math.abs(n||1e-6));edge.push({x:W.x+c*m*.97,y:W.y+n*m*.97,v:0})}}
 ui();talk(D.teile[i].hello)}
function ui(){ var x=D.teile;
 Q('.vb-dots').innerHTML=x.map(function(t,i){return '<span class="'+(i<si?'ok':i===si?'on':'')+'">'+t.name+'</span>'}).join('');
 Q('.vb-say').textContent=(x[si]||{}).say||''; Q('.vb-show').textContent=D.zeig; cv.setAttribute('aria-label',(x[si]||{}).say||'');}
function next(){if(si<3)load(si+1);else schluss()}
function schluss(){ stop(); Q('.vb').style.display='none'; var p=D.p||30; fbBlock(Q('.vb-fb'),true,D.okH+' · +'+p,D.expl,function(){ done(p,0); }); }
function star(x,y,n=5){for(let i=0;i<n;i++)spark.push({x:x+(Math.random()-.5)*110,y:y+(Math.random()-.5)*80,t:-i*70})}
function finish(s){if(fertig)return;fertig=1;if(si<2&&IMG.armClean)lc.clearRect(0,0,1000,1000);fin=0;talk(s)}
function erase(x,y,r,a){lc.save();lc.globalCompositeOperation='destination-out';const q=lc.createRadialGradient(x,y,r*.3,x,y,r);q.addColorStop(0,`rgba(0,0,0,${a})`);q.addColorStop(1,'rgba(0,0,0,0)');lc.fillStyle=q;lc.fillRect(x-r,y-r,2*r,2*r);lc.restore()}
/* Wischen: Spülen und Tupfen */
function rub(x,y,d){if(fertig)return;const R=si?92:88,inW=si===1&&Math.hypot((x-W.x)/(W.a*.72),(y-W.y)/(W.b*.62))<1;
 if(inW){hurt=1;if(lock<=0){talk(D.aua,true);lock=1900}return}
 let hit=0;items.forEach(o=>{if(o.l<=0||!near(o,x,y,R))return;hit=1;o.l-=d/(si?130:170);if(o.l<=.25){o.l=0;erase(o.x,o.y,96,1);erase(o.x,o.y,96,1);star(o.x,o.y,3)}});
 if(hit)erase(x,y,R,Math.min(.35,d/120));
 if(items.every(o=>o.l<=0)){if(si===0){spray=1;finish(D.sauber)}else finish(D.trocken)}}
function choose(k){fly=null;if(k===1){star(W.x,W.y,9);finish(D.passt)}else{talk(k?D.gross:D.klein,true);lock=2500}}
const P=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*1000,(e.clientY-r.top)/r.height*1000]};
function down(e){try{cv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();if(fertig)return;const[x,y]=P(e);demo=0;idle=0;B={x,y,on:1,mv:0};
 if(si===2&&!fly){let k=-1;SZ.forEach((s,i)=>{if(Math.abs(x-s.x)<Math.max(70,s.w*TS/2+14)&&Math.abs(y-TY)<Math.max(60,s.h*TS/2+14))k=i});if(k>=0){drag={k,x,y};talk(D.teile[2].hello)}}}
function move(e){if(!B.on||fertig)return;const[x,y]=P(e),d=Math.hypot(x-B.x,y-B.y);idle=0;B.mv+=d;
 if(si<2){const n=Math.max(1,Math.ceil(d/24)),o=si?0:-150;for(let i=1;i<=n;i++)rub(B.x+(x-B.x)*i/n,B.y+(y-B.y)*i/n+o,d/n)}
 if(si===2&&drag){drag.x=x;drag.y=y}
 if(si===3)glue(x,y,Math.abs(x-B.x));
 B.x=x;B.y=y}
function glue(x,y,dx){if(phase===0){if(Math.abs(y-842)<230){paper=Math.max(0,paper-dx/520);if(paper<.12){paper=0;phase=1;land=0;demo=0;idle=0;B.on=0;star(W.x,W.y,5);talk(D.papier)}}return}
 edge.forEach(p=>{if(!p.v&&near(p,x,y,82)){p.v=1;spark.push({x:p.x,y:p.y,t:0})}});if(edge.every(p=>p.v))finish(D.fest)}
const up=()=>{if(si===2&&drag&&!fertig){const d=drag;drag=null;const tap=B.mv<16;if(tap)fly={k:d.k,t:0,x:SZ[d.k].x,y:TY};else if(near({x:W.x,y:W.y},d.x,d.y,230))fly={k:d.k,t:.75,x:d.x,y:d.y};}B.on=0};
cv.addEventListener('pointerdown',down);cv.addEventListener('pointermove',move);cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
/* ---------- Schleife ---------- */
function tick(now){if(ende)return;if(!cv.isConnected){stop();return}const dt=Math.min(50,now-last||16);last=now;{dt0+=dt;lock-=dt;hurt=Math.max(0,hurt-dt/700);if(!B.on){idle+=dt;if(idle>6000&&!fertig)demo=1}
 g.drawImage(base,0,0);g.drawImage(layer,0,0);
 const k=calm?.35:(dt0%2200)/2200;
 if(hurt>0){g.fillStyle=`rgba(232,25,43,${.35*hurt})`;wpath(g,1.1);g.fill()}
 if(si===0){let x=B.x,y=B.y-150;if(demo&&!fertig){const o=items.find(q=>q.l>0);if(o){x=o.x+50*Math.sin(k*12.56);y=o.y+16*Math.cos(k*12.56)}}
  if(!fertig&&(B.on||demo)){g.strokeStyle='#8fdcf8aa';g.lineWidth=20;g.lineCap='round';for(let i=0;i<4;i++){const q=((dt0/420+i/4)%1);g.globalAlpha=1-q;g.beginPath();g.ellipse(x,y+10,18+q*66,10+q*40,0,0,7);g.lineWidth=7;g.stroke()}g.globalAlpha=1;for(let i=0;i<5;i++){const q=((dt0/900+i/5)%1);g.fillStyle='#7fd0f2';g.globalAlpha=1-q;g.beginPath();g.arc(x+(i-2)*26,y+40+q*190,11,0,7);g.fill()}g.globalAlpha=1}
  if(!fertig){bottle(x,y);if(demo)hand(x+6,y+182)}else if(spray){const q=Math.min(1,fin/900);g.fillStyle='#fff';for(let i=0;i<40;i++){g.globalAlpha=.6*(1-q);g.beginPath();g.arc(W.x+Math.sin(i*7.3)*W.a*q*1.1,W.y+Math.cos(i*4.1)*W.b*q*1.1,9,0,7);g.fill()}g.globalAlpha=1}}
 if(si===1&&!fertig){let x=B.x,y=B.y;if(demo){const o=items.find(q=>q.l>0);if(o){x=o.x+26*Math.sin(k*12.56);y=o.y+22*Math.cos(k*12.56)}}gauze(x,y);if(demo)hand(x,y)}
 if(si===2){g.fillStyle='#fff8';rr(g,24,722,952,250,34);g.fill();SZ.forEach((s,i)=>{const act=drag&&drag.k===i||fly&&fly.k===i||fertig&&i===1;if(!act)plaster(g,s.x,TY,s.w,s.h,TS)});
  if(drag){const s=SZ[drag.k];plaster(g,drag.x,drag.y-(1-TS)*0,s.w,s.h,drag.y<700?1:TS+.15)}
  if(fly){const s=SZ[fly.k];fly.t+=dt/(fly.t<1?420:1500);const q=Math.min(1,fly.t),e=q*(2-q);plaster(g,fly.x+(W.x-fly.x)*e,fly.y+(W.y-fly.y)*e,s.w,s.h,TS+(1-TS)*Math.max(e,fly.y<700?1:0));if(fly.t>=1&&fly.k===0){g.strokeStyle='#E8192B';g.lineWidth=9;wpath(g,1.02);g.stroke()}
   if(fly.t>=1&&!fly.said){fly.said=1;if(fly.k===1){choose(1)}else{talk(fly.k?D.gross:D.klein,true);lock=2500}}if(fly&&fly.t>=2)fly=null}
  if(fertig){plaster(g,W.x,W.y,SZ[1].w,SZ[1].h)}
  if(demo&&!drag&&!fly&&!fertig){const i=Math.floor(dt0/2200)%3,q=Math.min(1,k*1.25),e=q*q*(3-2*q);hand(SZ[i].x+(W.x-SZ[i].x)*e,TY+(W.y-TY)*e)}}
 if(si===3){const s=SZ[1];land=Math.min(1,land+dt/450);const e=land*(2-land);plaster(g,W.x,phase?842+(W.y-842)*e:842,s.w,s.h,1,paper,phase&&land>=1?edge:null);
  if(demo&&!fertig){if(!phase){hand(W.x-s.w/2+20+s.w*.9*k,842)}else{const o=edge.find(p=>!p.v);if(o){const i=edge.indexOf(o),n=edge[(i+1)%edge.length];hand(o.x+(n.x-o.x)*k,o.y+(n.y-o.y)*k)}}}}
 spark=spark.filter(s=>(s.t+=dt)<650);spark.forEach(s=>{if(s.t<0)return;const m=Math.sin(s.t/650*3.14),r=30*m;g.save();g.translate(s.x,s.y);g.fillStyle='#fff';g.strokeStyle='#ffd34d';g.lineWidth=3;g.beginPath();for(let i=0;i<8;i++){const q=i*Math.PI/4,z=i%2?r*.28:r;g.lineTo(Math.cos(q)*z,Math.sin(q)*z)}g.closePath();g.fill();g.stroke();g.restore()});
 if(fertig&&(fin+=dt)>(si===3?2600:2100)){next();if(ende)return}}
 raf=requestAnimationFrame(tick)}
function stop(){ if(ende) return; ende=true; cancelAnimationFrame(raf);
  cv.removeEventListener('pointerdown',down); cv.removeEventListener('pointermove',move); cv.removeEventListener('pointerup',up); cv.removeEventListener('pointercancel',up);
  cv.removeEventListener('pointerdown',introWeg,true);
  if(window.__pcMechStop===stop) window.__pcMechStop=null; }
window.__pcMechStop=stop;
Q('.vb-show').addEventListener('click',function(){ demo=1; dt0=0; idle=0; });
/* Start erst, wenn die Bilder da sind oder fehlen (höchstens 2,5 s) */
var started=false, start=function(){ if(ende||started) return; started=true; grund(); load(0); raf=requestAnimationFrame(tick); };
var B0=D.bilder||{}, keys=['armClean','armSand','armWet','armDone','bottle','gauze','plasterS','plasterM','plasterL','paper'].filter(function(k){ return B0[k]; }), offen=keys.length;
if(!offen) start(); else { keys.forEach(function(k){ var im=new Image(); im.onload=function(){ IMG[k]=im; if(--offen<=0) start(); }; im.onerror=function(){ if(--offen<=0) start(); }; im.src=B0[k]; }); setTimeout(start,2500); }
ui();
}
Mech.verband=function(host,d,done){ kern(host,d,done); };
})();
