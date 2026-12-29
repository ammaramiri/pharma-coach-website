/* =====================================================================
   Pharma-Coach · fuss_engine.js · Mechanik `anziehen` (hv_45)
   Logik und Werte aus hv_45_fuss_prototyp_v1.html (HV-Tisch, 27.12.2026)
   übernommen, nicht neu geschrieben. Entfernt: Sprachknöpfe, Prototyp-Zeile,
   window.__t, Schlussseite, Überspringen pro Teil (das Spiel hat skipAnbieten).
   Texte, Dinge je Teil, Lage auf dem Tablett und Bildnamen kommen aus den
   Daten (PCG45_GEO, PCG45_BILDER). Die Bilder werden noch nicht gezeichnet:
   der Motor zeichnet den vorläufigen Prototyp, bis die Bilder da sind.
   Wird nur geladen, wenn eine Stufe anziehen braucht (Lader in index.html).
===================================================================== */
(function(){
function css(){
  if(document.getElementById('fzCss')) return;
  var st=document.createElement('style'); st.id='fzCss';
  st.textContent=
  '.fz{display:flex;flex-direction:column;gap:7px}'+
  '.fz-dots{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:5px;font-size:11px;text-align:center;line-height:1.2;color:#5b6470}'+
  '.fz-dots span{border-top:5px solid #E2DCD2;border-radius:3px;padding-top:4px;overflow-wrap:anywhere}'+
  '.fz-dots .on{border-color:#E8192B;color:#23272E;font-weight:700}.fz-dots .ok{border-color:#16B8A6;color:#0F7F72}'+
  '.fz-say{font-size:15px;font-weight:700;line-height:1.35;margin:0;min-height:2.7em;display:flex;align-items:center}'+
  '.fz-box{position:relative;width:min(100%,calc(100dvh - 400px),520px);min-width:min(100%,220px);aspect-ratio:1;margin:0 auto;border-radius:20px;overflow:hidden;box-shadow:0 6px 0 #0c5e5822}'+
  '.fz-box canvas{width:100%;height:100%;display:block;touch-action:none;cursor:pointer}'+
  '.fz-box .fz-intro,.stage-body .fz-intro{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;pointer-events:none;transition:opacity .3s}'+
  '.fz-talk{min-height:58px;display:flex;flex-direction:column;justify-content:center;gap:4px;background:#F4F1EC;border:1px solid #E2DCD2;border-radius:14px;padding:8px 12px;font-size:14px;line-height:1.45}'+
  '.fz-talk.bad{background:#ffe1e2;border-color:#f3b6ba}'+
  '.fz-bub{align-self:flex-start;background:#fff;border:1px solid #E2DCD2;border-radius:14px 14px 14px 4px;padding:5px 10px;font-style:italic}'+
  '[dir=rtl] .fz-bub{border-radius:14px 14px 4px 14px}.fz-tip{color:#5b6470}'+
  '.fz-show{background:#ffd34d;color:#23272E;border:0;border-radius:12px;min-height:44px;font:inherit;font-weight:700;cursor:pointer;width:100%}'+
  '.fz-li{margin:6px 0 0;padding-inline-start:18px}.fz-li li{margin-bottom:6px}';
  document.head.appendChild(st);
}
function kern(host, D, done){
  css();
  var GEO=D.geo;
  host.innerHTML='<div class="stage"><div class="stage-head"><div class="kicker">'+D.kicker+'</div>'+
    '<div class="stage-title">'+D.title+'</div></div><div class="stage-body">'+
    '<div class="fz"><div class="fz-dots"></div><p class="fz-say" aria-live="polite"></p>'+
    '<div class="fz-box"><canvas width="1000" height="1000" role="img"></canvas></div>'+
    '<div class="fz-talk"></div><button type="button" class="fz-show"></button></div><div class="fz-fb"></div></div></div>';
  var Q=function(s){ return host.querySelector(s); };
  var cv=Q('canvas'), g=cv.getContext('2d'), box=Q('.fz-box');
  var mk=function(){ var k=document.createElement('canvas'); k.width=k.height=1000; return k; };
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches, ende=false, raf=0, IMG={};
  var intro=null;
  /* Modellbilder (28.12.2026): fehlt ein Bild, zeichnet der Motor wie bisher selbst */
  var BI=D.bilder||{}; Object.keys(BI).forEach(function(k){ var im=new Image(); im.onload=function(){ IMG[k]=im; }; im.src=BI[k]; });
  if(D.intro){ intro=new Image(); intro.className='fz-intro'; intro.alt=''; intro.onerror=function(){ if(intro&&intro.parentNode) intro.remove(); intro=null; }; intro.src=D.intro; box.appendChild(intro); }
  function introWeg(){ if(intro){ intro.style.opacity=0; var ii=intro; setTimeout(function(){ if(ii.parentNode) ii.remove(); },300); intro=null; } }
  cv.addEventListener('pointerdown',introWeg,true);
const TEIL=D.teile.map(t=>t.id), TB={}; D.teile.forEach(t=>TB[t.id]=t);
const TAB=GEO.tab,OK={}; D.teile.forEach(t=>OK[t.id]=t.richtig);
const IX=GEO.ix,IY=GEO.iy;
let si=0,sub=0;

const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)},P=s=>new Path2D(s);
const FOOT=P('M300 0 L296 470 C290 550 244 610 238 680 C234 742 270 766 330 766 L770 766 C832 764 850 716 818 676 C772 630 652 600 566 540 C522 506 506 450 506 380 L510 0 Z');
const BOOT=P('M258 455 L540 455 C548 520 592 560 660 588 C770 630 866 668 872 742 L872 786 L214 786 C204 704 256 640 260 560 Z'),GUM=P('M236 210 L566 210 L560 440 C566 520 610 556 676 584 C784 630 876 668 880 742 L880 788 L206 788 C196 700 238 640 242 560 Z');
/* ---------- Zustand ---------- */
let worn=null,sockOn=null,shoeOn=null,dry=0,sprayed=0,m=.9,mT=.9,sim=0,fertig=0,fin=0,drag=null,demo=1,t0=0,idle=0,last=0,B={x:0,y:0,on:0,mv:0},q=0,qT=0,sun=0,mid=0,spark=[],mist=0,fresh=0;
const DT=()=>TB[TEIL[si]];
const talk=(o,b)=>{ if(typeof o==='string') o={i:o}; o=o||{}; var el=Q('.fz-talk'); el.innerHTML=(o.k?'<div class="fz-bub">'+o.k+'</div>':'')+(o.i?'<div class="fz-tip">'+o.i+'</div>':''); el.className='fz-talk'+(b?' bad':''); };
const shown=()=>TEIL[si]!=='tag'||(mid===1);
const items=()=>shown()&&!fertig?TAB[TEIL[si]].filter(i=>!(TEIL[si]==='abend'&&sub===1&&i==='tuch')):[];
const pos=i=>IX[TAB[TEIL[si]].indexOf(i)];
function load(i){si=i;sub=0;worn=null;sim=fertig=fin=idle=t0=0;demo=1;drag=null;spark=[];B.on=0;const ty=TEIL[i];
 dry=ty==='abend'?0:1;sprayed=0;sockOn=ty==='schuh'||ty==='tag'?'funktion':null;shoeOn=ty==='tag'?'trocken':null;q=qT=sun=mid=fresh=0;m=mT=ty==='abend'?.92:.12;ui();talk(DT().hello)}
function ui(){
 Q('.fz-dots').innerHTML=TEIL.map((k,i)=>`<span class="${i<si?'ok':i===si?'on':''}">${TB[k].name}</span>`).join('');Q('.fz-show').textContent=D.zeig;
 Q('.fz-say').textContent=(TEIL[si]==='abend'&&sub===1)||(TEIL[si]==='tag'&&mid===1)?DT().say2:DT().say;cv.setAttribute('aria-label',Q('.fz-say').textContent)}
const next=()=>{if(si<3)load(si+1);else schluss()};
function schluss(){ stop(); Q('.fz').style.display='none'; var p=D.p||30; fbBlock(Q('.fz-fb'),true,D.okH+' · +'+p,D.expl,function(){ done(p,0); }); }
const star=(x,y,n=8)=>{for(let i=0;i<n;i++)spark.push({x:x+(Math.random()-.5)*300,y:y+(Math.random()-.5)*220,t:-i*60})};
const finish=()=>{fertig=1;fin=0;mT=.1;talk(DT().ok)};
function use(i){const ty=TEIL[si],ok=OK[ty][ty==='tag'?0:sub];
 if(i===ok){worn=null;sim=0;star(540,560);
  if(ty==='abend'){if(sub===0){dry=1;sub=1;mT=.3;ui();talk(DT().zw)}else{sprayed=1;mist=1;finish()}}
  if(ty==='socke'){sockOn=i;finish()}if(ty==='schuh'){shoeOn=i;finish()}
  if(ty==='tag'){mid=2;fresh=1;mT=.15;ui();talk(DT().zw)}return}
 worn=i;sim=2300;mT=1;if(i==='spray'||i==='duft')mist=1;if(i==='brot')mT=m;talk(D.dinge[i].x,true)}
/* ---------- Zeichnen ---------- */
function drop(x,y,r,a=1){g.save();g.globalAlpha=a;g.fillStyle='#4fb9ec';g.strokeStyle='#1c86bd';g.lineWidth=3;g.beginPath();g.moveTo(x,y-r*1.7);g.quadraticCurveTo(x+r*1.15,y-r*.2,x+r*.9,y+r*.3);g.arc(x,y+r*.25,r*.9,0,Math.PI);g.quadraticCurveTo(x-r*1.15,y-r*.2,x,y-r*1.7);g.fill();g.stroke();g.fillStyle='#ffffffcc';g.beginPath();g.arc(x-r*.3,y+r*.1,r*.22,0,7);g.fill();g.restore()}
function foot(){let k=g.createLinearGradient(240,0,560,0);k.addColorStop(0,'#e2a070');k.addColorStop(.35,'#ffd2a6');k.addColorStop(1,'#f0b382');g.fillStyle=k;g.fill(FOOT);g.strokeStyle='#b97244';g.lineWidth=6;g.stroke(FOOT);g.strokeStyle='#b9724466';g.lineWidth=5;g.beginPath();g.arc(388,560,30,.4,3.6);g.stroke();
 g.strokeStyle='#b97244';g.lineWidth=5;for(const a of[[694,628,690,690],[738,648,734,704],[780,672,776,716]]){g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo(a[2]-14,a[1]+30,a[2],a[3]);g.stroke()}
 g.fillStyle='#fff0ea';g.strokeStyle='#cf8d78';g.lineWidth=4;g.beginPath();g.ellipse(812,694,22,14,.75,0,7);g.fill();g.stroke()}
const SC={nylon:['#8d7bb8','#5f4f8a'],baumwolle:['#f4f1e8','#b9b2a0'],funktion:['#2e9e8f','#14695e'],frisch:['#2e9e8f','#14695e']};
function sock(id){const c=SC[id];g.save();g.beginPath();g.rect(0,230,1000,600);g.clip();g.lineJoin='round';g.strokeStyle=c[1];g.lineWidth=36;g.stroke(FOOT);g.strokeStyle=c[0];g.lineWidth=26;g.stroke(FOOT);g.fillStyle=c[0];g.fill(FOOT);g.save();g.clip(FOOT);
 if(id==='nylon'){const k=g.createLinearGradient(290,0,520,0);k.addColorStop(.2,'#fff0');k.addColorStop(.4,'#ffffffaa');k.addColorStop(.6,'#fff0');g.fillStyle=k;g.fillRect(0,230,1000,600)}
 else if(id==='baumwolle'){g.strokeStyle='#d8d2c0';g.lineWidth=6;for(let x=290;x<540;x+=26){g.beginPath();g.moveTo(x,300);g.lineTo(x,520);g.stroke()}}
 else{g.fillStyle='#ffd54f';g.fillRect(0,320,1000,24);g.fillRect(0,362,1000,12);g.fillStyle='#14695e';g.beginPath();g.ellipse(262,730,80,76,0,0,7);g.fill();g.beginPath();g.ellipse(828,720,76,90,0,0,7);g.fill();g.fillStyle='#ffffff55';for(let i=0;i<30;i++){g.beginPath();g.arc(400+(i*53)%330,590+(i*31)%150,5,0,7);g.fill()}}g.restore();
 g.fillStyle=c[1];rr(280,226,246,42,16);g.fill();g.restore()}
function shoe(id){g.lineJoin='round';if(id==='gummi'){g.fillStyle='#f2c230';g.strokeStyle='#a87d0c';g.lineWidth=7;g.fill(GUM);g.stroke(GUM);g.fillStyle='#ffffff66';rr(290,250,34,250,17);g.fill();g.fillStyle='#d9a81a';rr(228,204,346,40,18);g.fill();g.fillStyle='#6d5208';rr(200,776,690,46,16);g.fill();return}
 const w=id==='nass';g.fillStyle=w?'#5d5048':'#a5673a';g.strokeStyle=w?'#332a24':'#6b3f1f';g.lineWidth=7;g.fill(BOOT);g.stroke(BOOT);g.save();g.clip(BOOT);g.fillStyle=w?'#463b34':'#7d4a26';g.beginPath();g.ellipse(850,770,170,120,0,0,7);g.fill();if(w){g.fillStyle='#4fb9ec55';g.fillRect(200,690,700,100)}g.restore();
 g.fillStyle='#2f3437';rr(206,776,676,46,14);g.fill();g.fillStyle='#4c5458';for(let x=226;x<860;x+=52){rr(x,806,30,22,5);g.fill()}g.strokeStyle='#ffd54f';g.lineWidth=11;g.lineCap='round';for(const a of[[420,500,540,488],[440,548,580,528],[486,594,640,566]]){g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(a[2],a[3]);g.stroke()}g.fillStyle=w?'#463b34':'#7d4a26';rr(248,440,304,40,18);g.fill();
 if(w)for(const a of[[330,420,0],[430,400,1],[520,425,2]])dampf(a[0],a[1],a[2])}
function dampf(x,y,i){g.save();g.strokeStyle='#8bc34acc';g.lineWidth=9;g.lineCap='round';const s=Math.sin(t0/300+i)*10;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x-22+s,y-34,x+22+s,y-60,x+s,y-96);g.stroke();g.restore()}
function hose(){g.fillStyle='#546e7a';g.strokeStyle='#33464f';g.lineWidth=6;g.beginPath();g.moveTo(268,-30);g.lineTo(544,-30);g.lineTo(556,196);g.lineTo(256,196);g.closePath();g.fill();g.stroke();g.fillStyle='#455a64';g.fillRect(256,166,300,30)}
function flasche(c,d){g.fillStyle='#0002';rr(-40,-52,96,130,18);g.fill();g.fillStyle=c;g.strokeStyle='#37474f';g.lineWidth=5;rr(-46,-56,92,128,18);g.fill();g.stroke();g.fillStyle='#eceff1';rr(-24,-92,48,40,8);g.fill();g.stroke();g.fillStyle='#fff';rr(-32,-24,64,62,12);g.fill();if(d){g.fillStyle='#fdd835';g.beginPath();g.ellipse(0,8,22,16,-.4,0,7);g.fill();g.strokeStyle='#c49000';g.lineWidth=3;g.stroke()}else{g.fillStyle='#303f7a';g.beginPath();g.arc(0,7,22,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(9,1,18,0,7);g.fill()}}
function ding(i,x,y,s=1){const bm={spray:'spray',tuch:'tuch',duft:'duft',nylon:'nylon',baumwolle:'baumwolle',funktion:'wollmix',gummi:'gummi',nass:'schuhnass',trocken:'schuhtrocken',brot:'brot',frisch:'frisch'}[i];
 if(bm&&IMG[bm]){const im=IMG[bm],c=Math.min(170/im.width,150/im.height)*s;g.drawImage(im,x-im.width*c/2,y-im.height*c/2,im.width*c,im.height*c);return}g.save();g.translate(x,y);g.scale(s,s);if(SC[i]){g.scale(.215,.215);g.translate(-530,-520);if(i==='frisch'){g.save();g.translate(110,-60);sock(i);g.restore()}sock(i)}else if(i==='gummi'||i==='nass'||i==='trocken'){g.scale(.215,.215);g.translate(-540,i==='gummi'?-520:-640);shoe(i)}
 else if(i==='tuch'){g.fillStyle='#ff8a65';g.strokeStyle='#d9643f';g.lineWidth=5;rr(-78,-52,156,108,16);g.fill();g.stroke();g.fillStyle='#ffe0d5';g.fillRect(-76,14,152,12);g.fillRect(-76,-30,152,8)}
 else if(i==='brot'){g.fillStyle='#c98b4b';g.strokeStyle='#8a5a2b';g.lineWidth=5;rr(-80,-46,160,40,22);g.fill();g.stroke();g.fillStyle='#7cb342';rr(-84,-12,168,16,8);g.fill();g.fillStyle='#ef9a9a';rr(-82,2,164,18,8);g.fill();g.fillStyle='#c98b4b';rr(-80,18,160,34,16);g.fill();g.stroke()}
 else flasche(i==='duft'?'#fff176':'#90caf9',i==='duft');g.restore()}
function hand(x,y){g.save();g.translate(x,y);g.fillStyle='#23272E44';g.beginPath();g.arc(0,0,46+7*Math.sin(t0/180),0,7);g.fill();g.fillStyle='#fff';g.strokeStyle='#23272E';g.lineWidth=4;g.beginPath();g.arc(0,0,25,0,7);g.fill();g.stroke();g.restore()}
function meter(){g.save();g.translate(905,150);g.fillStyle='#ffffffee';rr(-62,-122,124,470,40);g.fill();drop(0,-66,26);g.fillStyle='#dfe7ea';rr(-22,-14,44,336,22);g.fill();const h=Math.max(30,336*m);g.fillStyle=m<.4?'#16B8A6':m<.7?'#ffb300':'#E8192B';rr(-22,322-h,44,h,22);g.fill();g.restore()}
function bgBild(ty){const im=IMG[ty==='abend'?'bgAbend':'bgMorgen'];if(!im)return false;g.drawImage(im,0,0,1000,1000);return true}
function beinBild(ty,sk,sh){const k=sh?{gummi:'anGummi',nass:'anSchuhnass',trocken:'anSchuhtrocken'}[sh]:sk?{nylon:'anNylon',baumwolle:'anBaumwolle',funktion:'anWollmix',frisch:'anWollmix'}[sk]:(ty==='abend'&&!dry?'fussNass':'fussTrocken');return IMG[k]||null}
function bg(ty){let k=g.createLinearGradient(0,0,0,830);
 if(ty==='abend'){k.addColorStop(0,'#3a4784');k.addColorStop(1,'#7d86c0');g.fillStyle=k;g.fillRect(0,0,1000,1000);g.fillStyle='#1d2752';rr(40,70,190,240,14);g.fill();g.fillStyle='#ffe082';g.beginPath();g.arc(140,170,46,0,7);g.fill();g.fillStyle='#1d2752';g.beginPath();g.arc(160,156,42,0,7);g.fill();g.fillStyle='#fff';for(const a of[[70,110],[200,110],[80,260],[190,250]]){g.beginPath();g.arc(a[0],a[1],5,0,7);g.fill()}g.strokeStyle='#e8d6bd';g.lineWidth=14;rr(40,70,190,240,14);g.stroke();g.fillStyle='#5c9ddb';g.beginPath();g.ellipse(520,752,430,30,0,0,7);g.fill()}
 else{k.addColorStop(0,'#ffe9bd');k.addColorStop(1,'#f7d49b');g.fillStyle=k;g.fillRect(0,0,1000,1000);g.fillStyle='#c98f58';rr(40,60,170,560,10);g.fill();g.fillStyle='#ad7440';rr(64,90,122,200,8);g.fill();rr(64,320,122,260,8);g.fill();g.fillStyle='#ffd54f';g.beginPath();g.arc(186,360,12,0,7);g.fill();g.fillStyle='#b7834f';g.fillRect(0,735,1000,300);g.fillStyle='#8f9ea5';g.beginPath();g.ellipse(520,760,430,24,0,0,7);g.fill()}}
function strasse(){const e=Math.max(0,(q-.75)/.25);
 if(IMG.bgStrasse){const o=(q*900)%1000;g.drawImage(IMG.bgStrasse,-o,0,1000,1000);g.drawImage(IMG.bgStrasse,1000-o,0,1000,1000);if(e>0){g.fillStyle=`rgba(255,160,80,${(.32*e).toFixed(3)})`;g.fillRect(0,0,1000,1000)}return}let k=g.createLinearGradient(0,0,0,700);k.addColorStop(0,e>0?`rgb(${127+90*e},${200-70*e},${240-110*e})`:'#7fc8f0');k.addColorStop(1,e>0?'#ffdca8':'#dff3fb');g.fillStyle=k;g.fillRect(0,0,1000,1000);const s=(q*900)%500;for(let i=-1;i<4;i++){const x=i*500-s;for(const h of[[20,330,190,'#e6a78f'],[230,270,210,'#f3d38f']]){g.fillStyle=h[3];g.fillRect(x+h[0],760-h[1],h[2],h[1]);g.fillStyle='#ffffffaa';for(let a=0;a<2;a++)for(let b=0;b<3;b++)g.fillRect(x+h[0]+34+a*80,760-h[1]+34+b*74,44,46)}}g.fillStyle='#90a0a6';g.fillRect(0,756,1000,250);g.fillStyle='#ffffffcc';for(let i=-1;i<6;i++)g.fillRect(i*220-(q*2600)%220,802,110,12)}
const sunP=()=>[90+700*q,300-215*Math.sin(Math.PI*q)];
function bein(x,ph){const w=q!==qT&&!calm?Math.sin(t0/130+ph):0;g.save();g.translate(x,262-Math.max(0,w)*46);g.scale(.62,.62);g.translate(400,300);g.rotate(w*.13);g.translate(-400,-300);if(IMG.bein){const k=.963;g.drawImage(IMG.bein,206-149*k,-30-32*k,1000*k,1000*k)}else{foot();sock('funktion');shoe('trocken');hose()}g.restore()}
function tray(){g.fillStyle='#ffffffee';rr(12,776,976,216,34);g.fill();g.textAlign='center';g.direction=document.documentElement.dir==='rtl'?'rtl':'ltr';for(const i of items()){if(drag!==i&&worn!==i)ding(i,pos(i),IY-20,.92);
 const s=D.dinge[i].n;let z=[s],f=38;const F=()=>g.font=`700 ${f}px Montserrat,Tajawal,sans-serif`;F();if(g.measureText(s).width>300&&s.includes(' ')){const w=s.split(' '),h=Math.ceil(w.length/2);z=[w.slice(0,h).join(' '),w.slice(h).join(' ')];f=33}F();while(Math.max(...z.map(a=>g.measureText(a).width))>306&&f>22){f--;F()}g.fillStyle='#23272E';z.forEach((a,k)=>g.fillText(a,pos(i),z.length>1?942+k*36:964))}}
/* ---------- Eingabe ---------- */
const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*1000,(e.clientY-r.top)/r.height*1000]};
function down(e){try{cv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();if(fertig)return;const[x,y]=pt(e);demo=0;idle=0;B={x,y,on:1,mv:0};if(TEIL[si]==='tag'&&mid!==1){const s=sunP();if(Math.hypot(x-s[0],y-s[1])<170)sun=1;return}if(sim>0){sim=0;worn=null}if(y>770)drag=items().find(i=>Math.abs(x-pos(i))<150)||null}
function move(e){if(!B.on||fertig)return;const[x,y]=pt(e);B.mv+=Math.hypot(x-B.x,y-B.y);B.x=x;B.y=y;idle=0;if(sun)qT=Math.max(qT,Math.min(mid?1:.5,(x-90)/700))}
const up=()=>{if(!B.on)return;B.on=0;sun=0;const i=drag;drag=null;if(i&&!fertig&&(B.y<770||B.mv<30))use(i)};
const cancel=()=>{B.on=0;sun=0;drag=null};
cv.addEventListener('pointerdown',down);cv.addEventListener('pointermove',move);cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',cancel);
/* ---------- Schleife ---------- */
function tick(now){if(ende)return;if(!cv.isConnected){stop();return}const dt=Math.min(50,now-last||16);last=now;{t0+=dt;if(!B.on){idle+=dt;if(idle>6000&&!fertig&&sim<=0)demo=1}const ty=TEIL[si],k=calm?.4:(t0%2200)/2200;m+=(mT-m)*Math.min(1,dt/320);
 if(sim>0&&(sim-=dt)<=0){worn=null;mT=ty==='abend'?(dry?.3:.92):ty==='tag'?.68:.12}
 if(ty==='tag'){if(q<qT)q=Math.min(qT,q+dt*.00028);if(sim<=0&&!fertig)mT=mid<2?.15+1.06*q:.15+.35*(q-.5);if(q>=.5&&mid===0){mid=1;qT=q=.5;sun=0;demo=1;t0=0;ui();talk(DT().say2)}if(q>=1&&!fertig)finish();
  strasse();const s=sunP();g.fillStyle='#ffca28';g.strokeStyle='#ff9800';g.lineWidth=10;g.save();g.translate(s[0],s[1]);g.rotate(t0/2500);if(IMG.sonne){g.drawImage(IMG.sonne,-110,-110,220,220)}else{for(let i=0;i<10;i++){g.rotate(.628);g.beginPath();g.moveTo(78,0);g.lineTo(104,0);g.stroke()}g.beginPath();g.arc(0,0,62,0,7);g.fill()}g.restore();
  if(IMG.bein){bein(280,3.14);bein(20,0)}else{bein(270,3.14);bein(110,0)}if(worn==='duft'||worn==='brot'){for(let i=0;i<5;i++)drop(330+i*80,560+((t0/5+i*50)%180),15,worn==='duft'?1:0)}
  if(demo&&mid!==1&&!fertig){const z=(mid?.5:0)+.5*k,a=[90+700*z,300-215*Math.sin(Math.PI*z)];hand(a[0],a[1])}}
 else{if(!bgBild(ty))bg(ty);const sk=worn&&SC[worn]?worn:sockOn,sh=['gummi','nass','trocken'].includes(worn)?worn:shoeOn,lb=beinBild(ty,sk,sh);g.save();if(lb){g.drawImage(lb,95,0,870,870);g.translate(28,0);g.scale(.925,.925)}else{g.translate(28,0);g.scale(.925,.925);foot();if(sk)sock(sk);if(sh)shoe(sh);hose()}
  if(ty==='abend'&&!dry&&!lb)for(let i=0;i<14;i++){const x=[300,360,420,470,330,270,300,400,480,560,630,700,770,520][i],y=[260,330,270,380,450,620,710,640,590,650,690,720,720,720][i];drop(x,y+(calm?0:(t0/40+i*13)%26),12+i%3*4,.95)}
  if(sim>0&&worn&&ty!=='abend')for(let i=0;i<12;i++)drop(ty==='schuh'?290+(i*97)%260:270+i*44+(i%2)*14,ty==='schuh'?(300+((t0/4+i*113)%190)):(480+((t0/5+i*47)%300)),13+i%3*4,.95);
  if(sprayed){g.fillStyle='#ffffffaa';for(let i=0;i<40;i++){g.beginPath();g.arc(270+i*14,744-(i%3)*9,4,0,7);g.fill()}}g.restore()}
 if(mist>0){mist-=dt/900;g.fillStyle=worn==='duft'?'#fff59d':'#e3f2fd';for(let i=0;i<26;i++){g.globalAlpha=Math.max(0,mist)*.7;g.beginPath();g.arc(420+((i*97)%440)+(1-mist)*40,640+((i*53)%150),10+i%4*7,0,7);g.fill()}g.globalAlpha=1}
 meter();if(items().length){tray();if(drag)ding(drag,B.x,B.y-40,1.1);if(demo&&sim<=0){const i=items()[Math.floor(t0/2200)%items().length],x=pos(i);hand(x+(520-x)*k,IY-300*k)}}
 spark=spark.filter(s=>(s.t+=dt)<650);spark.forEach(s=>{if(s.t<0)return;const r=30*Math.sin(s.t/650*3.14);g.save();g.translate(s.x,s.y);g.fillStyle='#fff';g.strokeStyle='#ffd34d';g.lineWidth=3;g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,z=i%2?r*.28:r;g.lineTo(Math.cos(a)*z,Math.sin(a)*z)}g.closePath();g.fill();g.stroke();g.restore()});
 if(fertig&&(fin+=dt)>3300){next();if(ende)return}}
 raf=requestAnimationFrame(tick)}
function stop(){ if(ende) return; ende=true; cancelAnimationFrame(raf);
  cv.removeEventListener('pointerdown',down); cv.removeEventListener('pointermove',move); cv.removeEventListener('pointerup',up); cv.removeEventListener('pointercancel',cancel);
  cv.removeEventListener('pointerdown',introWeg,true);
  if(window.__pcMechStop===stop) window.__pcMechStop=null; }
window.__pcMechStop=stop;
Q('.fz-show').addEventListener('click',function(){ demo=1; t0=0; idle=0; });
load(0); raf=requestAnimationFrame(tick);
}
Mech.anziehen=function(host,d,done){ kern(host,d,done); };
})();
