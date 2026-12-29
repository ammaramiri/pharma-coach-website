/* =====================================================================
   Pharma-Coach · strumpf_engine.js · Mechaniken `messen` und `anlegen` (hv_46)
   Logik und Werte aus hv_46_strumpf_prototyp_v2.html (HV-Tisch, 27.12.2026,
   Auftrag Teil د) übernommen, nicht neu geschrieben. Entfernt: Sprachknöpfe,
   Prototyp-Zeile, window.__t, Schlussseite, Überspringen pro Teil (das Spiel
   hat skipAnbieten), Rezeptteil (steht in rezeptcheck_engine.js).
   Im Prototyp laufen beide Teile hintereinander, im Spiel ist jeder ein
   eigener Schritt: messen = cB cC cG lG, anlegen = schutz ferse hoch glatt.
   Texte kommen aus den Daten, Bein und Messziele aus PCG46_GEO, Bildnamen aus
   PCG46_BILDER. Die Bilder werden noch nicht gezeichnet: der Motor zeichnet
   den vorläufigen Prototyp, bis die Bilder da sind.
   Wird nur geladen, wenn eine Stufe messen oder anlegen braucht (Lader in index.html).
===================================================================== */
(function(){
function css(){
  if(document.getElementById('sfCss')) return;
  var st=document.createElement('style'); st.id='sfCss';
  st.textContent=
  '.sf{display:flex;flex-direction:column;gap:7px}'+
  '.sf-dots{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:5px;font-size:11px;text-align:center;line-height:1.2;color:#5b6470}'+
  '.sf-dots span{border-top:5px solid #E2DCD2;border-radius:3px;padding-top:4px;overflow-wrap:anywhere}'+
  '.sf-dots .on{border-color:#E8192B;color:#23272E;font-weight:700}.sf-dots .ok{border-color:#16B8A6;color:#0F7F72}'+
  '.sf-say{font-size:15px;font-weight:700;line-height:1.35;margin:0;min-height:2.7em;display:flex;align-items:center}'+
  '.sf-box{position:relative;width:min(100%,calc(100dvh - 400px),520px);min-width:min(100%,220px);aspect-ratio:1;margin:0 auto;border-radius:20px;overflow:hidden;box-shadow:0 6px 0 #0c5e5822}'+
  '.sf-box canvas{width:100%;height:100%;display:block;touch-action:none;cursor:grab}'+
  '.sf-box .sf-intro,.stage-body .sf-intro{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;pointer-events:none;transition:opacity .3s}'+
  '.sf-talk{min-height:58px;display:flex;flex-direction:column;justify-content:center;gap:4px;background:#F4F1EC;border:1px solid #E2DCD2;border-radius:14px;padding:8px 12px;font-size:14px;line-height:1.45}'+
  '.sf-talk.bad{background:#ffe1e2;border-color:#f3b6ba}'+
  '.sf-bub{align-self:flex-start;background:#fff;border:1px solid #E2DCD2;border-radius:14px 14px 14px 4px;padding:5px 10px;font-style:italic}'+
  '[dir=rtl] .sf-bub{border-radius:14px 14px 4px 14px}.sf-tip{color:#5b6470}'+
  '.sf-show{background:#ffd34d;color:#23272E;border:0;border-radius:12px;min-height:44px;font:inherit;font-weight:700;cursor:pointer;width:100%}'+
  '.fz-li{margin:6px 0 0;padding-inline-start:18px}.fz-li li{margin-bottom:6px}';
  document.head.appendChild(st);
}
function kern(host, D, done, base){
  css();
  var GEO=D.geo;
  host.innerHTML='<div class="stage"><div class="stage-head"><div class="kicker">'+D.kicker+'</div>'+
    '<div class="stage-title">'+D.title+'</div></div><div class="stage-body">'+
    '<div class="sf"><div class="sf-dots"></div><p class="sf-say" aria-live="polite"></p>'+
    '<div class="sf-box"><canvas width="1000" height="1000" role="img"></canvas></div>'+
    '<div class="sf-talk"></div><button type="button" class="sf-show"></button></div><div class="sf-fb"></div></div></div>';
  var Q=function(s){ return host.querySelector(s); };
  var cv=Q('canvas'), g=cv.getContext('2d'), box=Q('.sf-box');
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches, ende=false, raf=0;
  var RTL=document.documentElement.dir==='rtl';
  var intro=null;
  /* Modellbilder (29.12.2026): fehlt ein Bild, zeichnet der Motor wie bisher selbst.
     Bein-Bilder (1024) liegen mit s=.9, dx=-95, dy=77 auf der Beinform aus PCG46_GEO. */
  var IM={}, BI=D.bilder||{}; Object.keys(BI).forEach(function(k){ var im=new Image(); im.onload=function(){ IM[k]=im; }; im.src=BI[k]; });
  var BX=-95, BY=77, BS=.9*1024;
  if(D.intro){ intro=new Image(); intro.className='sf-intro'; intro.alt=''; intro.onerror=function(){ if(intro&&intro.parentNode) intro.remove(); intro=null; }; intro.src=D.intro; box.appendChild(intro); }
  function introWeg(){ if(intro){ intro.style.opacity=0; var ii=intro; setTimeout(function(){ if(ii.parentNode) ii.remove(); },300); intro=null; } }
  cv.addEventListener('pointerdown',introWeg,true);
const TB={}; D.teile.forEach(t=>TB[t.id]=t);
const ALLE=['cB','cC','cG','lG','schutz','ferse','hoch','glatt'];
const TEIL=ALLE;
/* Bein: Mitte, halbe Breite (Einheiten) und Umfang (cm) nach Höhe */
const CX=GEO.cx,BODEN=GEO.boden,PROF=GEO.prof;
const ZIEL=GEO.ziel,RAND=GEO.rand,FERSE=GEO.ferse,LINIE=GEO.linie,ZUG=GEO.zug,RUCK=GEO.ruck;
const ip=(y,k)=>{y=Math.max(PROF[0][0],Math.min(PROF[PROF.length-1][0],y));let i=1;while(i<PROF.length-1&&y>PROF[i][0])i++;const a=PROF[i-1],b=PROF[i],h=b[0]-a[0],t=(y-a[0])/h,sl=n=>{const p=PROF[Math.max(0,n-1)],q=PROF[Math.min(PROF.length-1,n+1)],m=PROF[n];return (m[k]-p[k])*(q[k]-m[k])<=0?0:(q[k]-p[k])/(q[0]-p[0])},u=sl(i-1)*h,v=sl(i)*h,t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*a[k]+(t3-2*t2+t)*u+(-2*t3+3*t2)*b[k]+(t3-t2)*v};
const hw=y=>ip(y,1),cm=y=>ip(y,2),lang=y=>(BODEN-y)/10.3;
const FALTEN=GEO.falten;
const DING=['creme','hand','schere'],DY=GEO.dy,DX=GEO.dx;
let si=base,sub=0;
const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
let by=480,zug=0,mess={},drag=null,demo=1,t0=0,idle=0,last=0,done_=0,fin=0,B={x:0,y:0,on:0,mv:0},spark=[],au=0,worn=null,sim=0,hand=0,top_=150,umg=0,sx=800,sy=500,E=FERSE,st0=0,stE=0,falt=[],wut=0,punkte=0;
const ty=()=>TEIL[si],DT=()=>TB[ty()],M=()=>si<4;
const talk=(o,b)=>{ if(typeof o==='string') o={i:o}; o=o||{}; var el=Q('.sf-talk'); el.innerHTML=(o.k?'<div class="sf-bub">'+o.k+'</div>':'')+(o.i?'<div class="sf-tip">'+o.i+'</div>':''); el.className='sf-talk'+(b?' bad':''); };
function sayText(){return M()&&ty()!=='lG'&&sub===1?(D.zug.i||D.zug.k||''):ty()==='ferse'&&sub===1?DT().say2:DT().say}
function load(i){si=i;sub=0;done_=fin=t0=idle=au=sim=wut=0;zug=0;demo=1;drag=null;worn=null;spark=[];B.on=0;const t=TEIL[i];
 if(i===0)mess={};by=M()?GEO.start[t]:by;
 for(let k=0;k<Math.min(i,4);k++)mess[TEIL[k]]=k<3?cm(ZIEL[TEIL[k]][0]):lang(LINIE);
 hand=i>4?1:0;top_=150;umg=i>5?1:0;sx=800;sy=500;E=i>6?RAND:FERSE;falt=i>=6?FALTEN.map(y=>({y,l:2,on:i>6})):[];ui();talk(DT().hello)}
function ui(){
 Q('.sf-dots').innerHTML=TEIL.slice(base,base+4).map((k,i)=>`<span class="${i+base<si?'ok':i+base===si?'on':''}">${TB[k].name}</span>`).join('');Q('.sf-show').textContent=D.zeig;
 Q('.sf-say').textContent=sayText();cv.setAttribute('aria-label',Q('.sf-say').textContent)}
const next=()=>{if(si<base+3)load(si+1);else schluss()};
function schluss(){ stop(); Q('.sf').style.display='none'; var p=base===0?punkte:(D.p||30); fbBlock(Q('.sf-fb'),true,D.okH+' · +'+p,D.expl,function(){ done(p,0); }); }
const star=(x,y,n=8)=>{for(let i=0;i<n;i++)spark.push({x:x+(Math.random()-.5)*260,y:y+(Math.random()-.5)*160,t:-i*55})};
const finish=()=>{done_=1;fin=0;drag=null;if(M())punkte+=10;talk(DT().ok);star(CX,ty()==='lG'?300:by)};
/* ---------- Zeichnen ---------- */
function beinPfad(y0){const P=new Path2D(),a=y0||60,s=6;P.moveTo(CX-hw(a),a);for(let y=a;y<=880;y+=s)P.lineTo(CX-hw(y),y);P.bezierCurveTo(CX-86,900,CX-86,BODEN,CX-50,BODEN);P.lineTo(CX+170,BODEN);P.bezierCurveTo(CX+214,BODEN,CX+206,898,CX+168,890);P.bezierCurveTo(CX+120,880,CX+84,872,CX+hw(850),850);for(let y=850;y>=a;y-=s)P.lineTo(CX+hw(y),y);P.closePath();return P}
const BEIN=beinPfad(60);
function hinten(){if(IM.bg){g.drawImage(IM.bg,0,0,1000,1000);return}let k=g.createLinearGradient(0,0,0,1000);k.addColorStop(0,'#e3f4f1');k.addColorStop(1,'#bfe0da');g.fillStyle=k;g.fillRect(0,0,1000,1000);g.fillStyle='#fff8';rr(40,60,120,300,16);g.fill();g.fillStyle='#d9b88f';g.fillRect(0,BODEN-6,1000,80);g.fillStyle='#c49e72';g.fillRect(0,BODEN-6,1000,8)}
function adern(){g.save();g.clip(BEIN);g.lineCap='round';g.lineJoin='round';for(const[c,w]of[['#7d8fc0',15],['#5a6fb0',8]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(CX+66,200);g.bezierCurveTo(CX+20,250,CX+96,300,CX+46,350);g.bezierCurveTo(CX+4,400,CX+70,440,CX+34,490);g.stroke();g.beginPath();g.moveTo(CX+34,560);g.bezierCurveTo(CX-10,600,CX+66,640,CX+18,690);g.bezierCurveTo(CX-14,730,CX+26,760,CX+2,790);g.stroke()}g.restore()}
function bein(){if(IM.bein){const k=g.createLinearGradient(175,0,496,0);k.addColorStop(0,'#2e2830');k.addColorStop(.5,'#433c47');k.addColorStop(1,'#4e4652');g.fillStyle=k;g.fillRect(BX+.9*300,-20,.9*357,140);g.drawImage(IM.bein,BX,BY,BS,BS);return}const k=g.createLinearGradient(CX-150,0,CX+150,0);k.addColorStop(0,'#dd9d70');k.addColorStop(.35,'#ffd0a6');k.addColorStop(1,'#eaaa7c');g.fillStyle=k;g.fill(BEIN);adern();g.strokeStyle='#b26d42';g.lineWidth=6;g.stroke(BEIN);g.lineWidth=5;g.strokeStyle='#b26d4277';g.beginPath();g.arc(CX+20,505,38,.3,2.8);g.stroke();g.beginPath();g.arc(CX+6,868,18,0,7);g.stroke();
 g.fillStyle='#4a5a63';g.strokeStyle='#2f3b42';g.lineWidth=6;g.beginPath();g.moveTo(CX-170,-20);g.lineTo(CX+186,-20);g.lineTo(CX+160,104);g.lineTo(CX-160,104);g.closePath();g.fill();g.stroke();g.fillStyle='#3b4a52';g.fillRect(CX-160,82,320,20)}
function band(y,z){const w=hw(y),e=z>ZUG[1]?14:0,l=z<ZUG[0]&&sub===1?16*(1-z/ZUG[0]):0;if(e){g.fillStyle='#f0a27a';for(const d of[-26,26]){g.beginPath();g.ellipse(CX,y+d,w+16,15,0,0,7);g.fill()}}
 g.save();g.lineCap='butt';g.strokeStyle='#b78a00';g.lineWidth=38;g.beginPath();g.moveTo(CX-w-4+e,y);g.quadraticCurveTo(CX,y+26+l,CX+w+4-e,y);g.stroke();g.strokeStyle='#ffd54f';g.lineWidth=31;g.stroke();g.strokeStyle='#4a3b00';g.lineWidth=3;for(let i=0;i<=12;i++){const t=i/12,x=CX-w+2*w*t,yy=y+(26+l)*2*t*(1-t);g.beginPath();g.moveTo(x,yy-13);g.lineTo(x,yy-(i%3?3:-5));g.stroke()}g.restore()}
const kx=()=>CX+hw(by)+66+zug*190;
function knopf(x,y){g.save();g.strokeStyle='#ffd54f';g.lineWidth=20;g.beginPath();g.moveTo(CX+hw(by),by+2);g.lineTo(x,y);g.stroke();g.fillStyle='#E8192B';g.strokeStyle='#fff';g.lineWidth=7;g.beginPath();g.arc(x,y,44,0,7);g.fill();g.stroke();g.strokeStyle='#fff';g.lineWidth=7;g.lineCap='round';g.lineJoin='round';g.beginPath();if(sub===0){g.moveTo(x-12,y-9);g.lineTo(x,y-21);g.lineTo(x+12,y-9);g.moveTo(x-12,y+9);g.lineTo(x,y+21);g.lineTo(x+12,y+9)}else{g.moveTo(x-16,y);g.lineTo(x+16,y);g.moveTo(x+4,y-12);g.lineTo(x+16,y);g.lineTo(x+4,y+12)}g.stroke();g.restore()}
const F=(s,w=700)=>g.font=`${w} ${s}px Montserrat,Tajawal,sans-serif`;
function blatt(){const r=RTL;g.save();if(ty()==='cG')g.translate(0,216);g.fillStyle='#0002';rr(630,46,350,470,24);g.fill();g.fillStyle='#fff';rr(622,36,350,470,24);g.fill();g.fillStyle='#0C5E58';g.direction=r?'rtl':'ltr';g.textAlign='center';{const h=D.blatt+' · '+D.cm;let s=38;F(s,800);while(g.measureText(h).width>320&&s>22){s--;F(s,800)}g.fillText(h,797,90)}
 TEIL.slice(0,4).forEach((k,i)=>{const y=112+i*96,on=i===si;g.fillStyle=on?'#ffefb0':'#f1f6f5';rr(640,y,314,84,14);g.fill();g.fillStyle='#23272E';g.direction=r?'rtl':'ltr';g.textAlign=r?'right':'left';let s=33;F(s);const n=TB[k].name;while(g.measureText(n).width>176&&s>21){s--;F(s)}g.fillText(n,r?940:654,y+42);g.direction='ltr';F(22,600);g.fillStyle='#5b6b70';g.fillText(k,r?940:654,y+70);
  const v=mess[k]!=null?mess[k]:on?(k==='lG'?lang(by):cm(by)):null;g.textAlign=r?'left':'right';g.fillStyle=mess[k]!=null?'#0f8a7c':'#23272E';F(v==null?34:44,800);g.fillText(v==null?'–':String(Math.round(v)),r?654:940,y+58)});
 if(sub===1&&ty()!=='lG'){g.save();g.translate(640,560);g.fillStyle='#ffffffee';rr(-18,-26,350,92,24);g.fill();const c=[['#ffd34d',ZUG[0]],['#16B8A6',ZUG[1]-ZUG[0]],['#E8192B',1-ZUG[1]]];let x=0;for(const q of c){g.fillStyle=q[0];g.fillRect(x,0,314*q[1],40);x+=314*q[1]}g.fillStyle='#fff';g.strokeStyle='#23272E';g.lineWidth=5;rr(Math.min(300,314*zug)-9,-12,22,64,9);g.fill();g.stroke();g.restore()}g.restore()}
function strumpfAm(e,falten){if(IM.beinGlatt){g.save();g.beginPath();g.rect(0,e,1000,1000);g.clip();g.drawImage(IM.beinGlatt,BX,BY,BS,BS);
  if(IM.beinFalten&&falten.length){let a=0;for(const f of falten)if(f.on&&f.l>0)a+=f.l/2;a/=falten.length;if(a>0){g.globalAlpha=Math.min(1,a);g.drawImage(IM.beinFalten,BX,BY,BS,BS);g.globalAlpha=1}}g.restore();
  if(e>RAND+4){const w=hw(e)+7,h=58;g.fillStyle='#7c8fcb';g.strokeStyle='#1f2b50';g.lineWidth=6;g.beginPath();g.moveTo(CX-w,e);g.quadraticCurveTo(CX,e+20,CX+w,e);g.lineTo(CX+w+8,e+h);g.quadraticCurveTo(CX,e+h+22,CX-w-8,e+h);g.closePath();g.fill();g.stroke()}return}g.save();g.beginPath();g.rect(0,e,1000,1000);g.clip();const k=g.createLinearGradient(CX-150,0,CX+150,0);k.addColorStop(0,'#2b3a67');k.addColorStop(.4,'#5268a8');k.addColorStop(1,'#33457a');g.fillStyle=k;g.fill(BEIN);g.strokeStyle='#1f2b50';g.lineWidth=8;g.stroke(BEIN);g.save();g.clip(BEIN);g.strokeStyle='#ffffff1c';g.lineWidth=3;for(let y=e+10;y<940;y+=15){g.beginPath();g.moveTo(CX-160,y);g.quadraticCurveTo(CX,y+22,CX+220,y);g.stroke()}g.fillStyle='#22305a';g.beginPath();g.ellipse(CX-66,898,48,48,0,0,7);g.fill();g.restore();g.restore();
 for(const f of falten){if(!f.on||f.l<=0||f.y<e)continue;const w=hw(f.y),a=f.l/2;g.save();g.globalAlpha=.35+.65*a;g.lineCap='round';for(const[c,d,b]of[['#16203f',5,13],['#8fa3dc',-6,9]]){g.strokeStyle=c;g.lineWidth=b*a+2;g.beginPath();g.moveTo(CX-w-6,f.y+d);g.quadraticCurveTo(CX-20,f.y+36+d,CX+w+6,f.y-8+d);g.stroke()}g.restore()}
 const w=hw(e)+7,h=E<=RAND+4?44:58;g.fillStyle=E<=RAND+4?'#22305a':'#7c8fcb';g.strokeStyle='#1f2b50';g.lineWidth=6;g.beginPath();g.moveTo(CX-w,e);g.quadraticCurveTo(CX,e+20,CX+w,e);g.lineTo(CX+w+(h>50?8:0),e+h);g.quadraticCurveTo(CX,e+h+22,CX-w-(h>50?8:0),e+h);g.closePath();g.fill();g.stroke();if(h<50){g.fillStyle='#c9d4f5';for(let i=-4;i<5;i++){g.beginPath();g.arc(CX+i*w/5,e+28+10*(1-(i/5)**2),5,0,7);g.fill()}}}
function strumpfLos(x,y){const li=top_>380&&IM.links,im=li?IM.links:IM.los;if(im){const H=li?230:Math.max(300,262-(top_-500)),W=H*im.width/im.height;g.drawImage(im,x+20-W/2,y+262-H,W,H);return}g.save();g.translate(x,y);g.fillStyle='#4a5f9e';g.strokeStyle='#1f2b50';g.lineWidth=7;const t=top_-500;g.beginPath();g.moveTo(-60,t);g.lineTo(60,t);g.lineTo(44,150);g.bezierCurveTo(50,190,140,196,140,236);g.quadraticCurveTo(140,262,110,262);g.lineTo(-30,262);g.bezierCurveTo(-74,262,-60,200,-46,150);g.closePath();g.fill();g.stroke();g.fillStyle='#22305a';g.beginPath();g.ellipse(-24,226,34,32,0,0,7);g.fill();const u=Math.max(0,top_-150);if(u>8){g.fillStyle='#7c8fcb';g.beginPath();g.moveTo(-68,t);g.lineTo(68,t);g.lineTo(62,t+Math.min(110,u*.5));g.lineTo(-62,t+Math.min(110,u*.5));g.closePath();g.fill();g.stroke()}else{g.fillStyle='#22305a';g.fillRect(-60,t,120,40);g.fillStyle='#c9d4f5';for(let i=-2;i<3;i++){g.beginPath();g.arc(i*22,t+20,6,0,7);g.fill()}}g.restore()}
function handschuh(x,y,s=1){if(IM.handschuh){const im=IM.handschuh,H=180*s,W=H*im.width/im.height;g.drawImage(im,x-W/2,y-16-H/2,W,H);return}g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#ffca28';g.strokeStyle='#a87d0c';g.lineWidth=6;g.lineJoin='round';g.beginPath();g.moveTo(-44,70);g.lineTo(-44,0);g.lineTo(-74,-26);g.quadraticCurveTo(-82,-48,-62,-50);g.lineTo(-38,-30);g.lineTo(-36,-76);g.quadraticCurveTo(-26,-92,-15,-76);g.lineTo(-12,-88);g.quadraticCurveTo(0,-102,10,-88);g.lineTo(13,-78);g.quadraticCurveTo(24,-92,34,-76);g.lineTo(38,-60);g.quadraticCurveTo(50,-70,56,-54);g.lineTo(52,70);g.closePath();g.fill();g.stroke();g.fillStyle='#e0a800';for(let i=0;i<3;i++)for(let j=0;j<3;j++){g.beginPath();g.arc(-22+i*24,-22+j*24,5,0,7);g.fill()}g.fillStyle='#f0b400';rr(-52,56,112,30,10);g.fill();g.stroke();g.restore()}
function ding(i,x,y,s=1){const bk=i==='hand'?'handschuhe':i;if(IM[bk]){const im=IM[bk],H=(i==='hand'?190:165)*s,W=H*im.width/im.height;g.drawImage(im,x-W/2,y-H/2,W,H);return}if(i==='hand')return handschuh(x,y,s);g.save();g.translate(x,y);g.scale(s,s);g.lineWidth=6;if(i==='creme'){g.fillStyle='#f8bbd0';g.strokeStyle='#ad5677';g.beginPath();g.moveTo(-50,-70);g.lineTo(50,-70);g.lineTo(34,40);g.lineTo(-34,40);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';rr(-26,40,52,34,8);g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.ellipse(0,-22,24,16,0,0,7);g.fill()}else{g.strokeStyle='#546e7a';g.lineWidth=15;g.lineCap='round';g.beginPath();g.moveTo(-24,18);g.lineTo(36,-78);g.moveTo(24,18);g.lineTo(-36,-78);g.stroke();g.strokeStyle='#E8192B';g.lineWidth=13;g.beginPath();g.arc(-34,46,26,0,7);g.stroke();g.beginPath();g.arc(34,46,26,0,7);g.stroke()}g.restore()}
function finger(x,y){g.save();g.translate(x,y);g.fillStyle='#23272E44';g.beginPath();g.arc(0,0,46+7*Math.sin(t0/180),0,7);g.fill();g.fillStyle='#fff';g.strokeStyle='#23272E';g.lineWidth=4;g.beginPath();g.arc(0,0,25,0,7);g.fill();g.stroke();g.restore()}
/* ---------- Eingabe ---------- */
const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*1000,(e.clientY-r.top)/r.height*1000]};
let o={x:0,y:0};
function down(e){try{cv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();if(done_)return;const[x,y]=pt(e),t=ty();demo=0;idle=0;B={x,y,on:1,mv:0};
 if(M()){if(sub===0&&Math.abs(y-by)<130&&x<680){drag='band';o.y=by-y}else if(sub===0&&x<620){drag='band';o.y=0;by=Math.max(150,Math.min(t==='lG'?BODEN:890,y))}else if(sub===1){drag='zug';o.x=zug*190-x}return}
 if(t==='schutz'){if(sim>0){sim=0;worn=null}if(x>640)drag=DING.find((d,i)=>Math.abs(y-DY[i])<125)||null}
 if(t==='ferse'){if(sub===0&&Math.abs(x-800)<170&&Math.abs(y-top_)<150){drag='top';o.y=top_-y}else if(sub===1&&Math.abs(x-sx)<190&&y>450){drag='los';o.x=sx-x;o.y=sy-y}}
 if(t==='hoch'&&x<680&&y>E-150){drag='hoch';st0=y;stE=E;wut=0}
 if(t==='glatt'&&x<680)drag='glatt'}
function move(e){if(!B.on||done_)return;const[x,y]=pt(e),yv=B.y;B.mv+=Math.hypot(x-B.x,y-B.y);B.x=x;B.y=y;idle=0;
 if(drag==='band')by=Math.max(150,Math.min(ty()==='lG'?BODEN:890,y+o.y));
 if(drag==='zug'){zug=Math.max(0,Math.min(1,(x+o.x)/190));if(zug>=.93&&!au){au=900;talk(D.eng,true);drag=null}}
 if(drag==='top'){top_=Math.max(150,Math.min(620,y+o.y));if(top_>=612){umg=1;sub=1;drag=null;star(800,600);ui();talk(DT().zw)}}
 if(drag==='los'){sx=x+o.x;sy=y+o.y;if(Math.hypot(sx-CX-20,sy-680)<95){drag=null;by=860;finish()}}
 if(drag==='hoch'){const w=st0-y;if(w>RUCK){wut=1;drag=null;E=Math.min(FERSE,stE-20);talk(DT().miss,true);falt.forEach(f=>{if(f.y>E)f.on=true})}else{E=Math.max(RAND,Math.min(E,stE-Math.max(0,w)*.98));falt.forEach(f=>{if(f.y>E)f.on=true});if(E<=RAND+4){E=RAND;by=RAND;finish()}}}
 if(drag==='glatt'){for(const f of falt)if(f.l>0&&(yv-f.y)*(y-f.y)<=0&&yv!==y&&Math.abs(x-CX)<hw(f.y)+70){f.l-=y<yv?1:.5;if(f.l<=0)star(CX,f.y,4)}if(falt.every(f=>f.l<=0)){by=450;finish()}}}
function up(){if(!B.on)return;B.on=0;const d=drag;drag=null;if(done_)return;const t=ty();
 if(d==='band'){const z=ZIEL[t];if(Math.abs(by-z[0])<=z[1]){by=z[0];if(t==='lG'){mess.lG=lang(by);finish()}else{sub=1;demo=1;t0=0;star(CX,by,4);ui();talk(D.zug)}}else talk(DT().miss,true)}
 if(d==='zug'){if(zug>=ZUG[0]&&zug<=ZUG[1]){mess[t]=cm(by);finish()}else if(zug<ZUG[0])talk(D.locker,true);else{au=900;talk(D.eng,true)}}
 if(t==='schutz'&&d&&(B.x<640||B.mv<30)){if(d==='hand'){hand=1;by=500;finish()}else{worn=d;sim=2300;talk(D.dinge[d].x,true)}}
 if(d==='los'){sx=800;sy=500}
 if(d==='hoch'&&!wut&&stE-E>12)star(CX,E,2)}
function cancel(){B.on=0;drag=null}
cv.addEventListener('pointerdown',down);cv.addEventListener('pointermove',move);cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',cancel);
/* ---------- Schleife ---------- */
function tick(now){if(ende)return;if(!cv.isConnected){stop();return}const dt=Math.min(50,now-last||16);last=now;{t0+=dt;if(!B.on){idle+=dt;if(idle>6000&&!done_&&sim<=0)demo=1}const t=ty(),k=calm?.5:(t0%2200)/2200,s=k*k*(3-2*k);
 if(au>0){au-=dt;if(au<=0){au=0;zug=0;drag=null}}if(sim>0&&(sim-=dt)<=0)worn=null;
 hinten();const wk=au>0&&!calm?Math.sin(now/30)*7:0;g.save();g.translate(wk,0);bein();
 if(M()){if(t==='cG'||t==='lG'){g.save();g.strokeStyle='#0C5E58';g.lineWidth=5;g.setLineDash([14,10]);g.beginPath();g.moveTo(CX-190,LINIE);g.lineTo(CX+200,LINIE);g.stroke();g.setLineDash([]);g.fillStyle='#0C5E58';F(30,800);g.direction='ltr';g.textAlign='right';if(t==='cG'){g.beginPath();g.moveTo(CX-176,112);g.lineTo(CX-176,LINIE);g.stroke();g.fillText('5 cm',CX-190,148)}g.restore()}
  if(t==='lG'){g.fillStyle='#ffd54f';g.strokeStyle='#b78a00';g.lineWidth=5;rr(CX+206,by,34,BODEN-by+4,6);g.fill();g.stroke();g.strokeStyle='#4a3b00';g.lineWidth=3;for(let y=BODEN-20;y>by+8;y-=26){g.beginPath();g.moveTo(CX+206,y);g.lineTo(CX+222,y);g.stroke()}g.fillStyle='#E8192B';g.strokeStyle='#fff';g.lineWidth=7;g.beginPath();g.arc(CX+223,by,42,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(CX+211,by+6);g.lineTo(CX+223,by-10);g.lineTo(CX+235,by+6);g.stroke()}
  else{band(by,au>0?1:sub?zug:.5);if(!done_)knopf(kx(),by+2)}}
 else{if(si>5||(t==='ferse'&&done_))strumpfAm(E,falt)}
 g.restore();
 if(M())blatt();
 if(t==='schutz'){g.fillStyle='#ffffffe8';rr(640,60,330,830,34);g.fill();DING.forEach((d,i)=>{if(drag!==d&&worn!==d&&!(done_&&d==='hand'))ding(d,DX,DY[i]-26,1.05);const n=D.dinge[d].n;let f=34;F(f);while(g.measureText(n).width>300&&f>20){f--;F(f)}g.fillStyle='#23272E';g.textAlign='center';g.direction=RTL?'rtl':'ltr';g.fillText(n,DX,DY[i]+108)});if(worn)ding(worn,CX+40,500,1.5);if(done_){handschuh(CX-60,520,1.3);g.save();g.translate(CX+130,520);g.scale(-1,1);handschuh(0,0,1.3);g.restore()}if(drag)ding(drag,B.x,B.y-30,1.2)}
 if(t==='ferse'&&!done_)strumpfLos(sx,sy);
 if(si>5){handschuh(t==='glatt'&&B.on?B.x:CX-hw(E)-60,t==='glatt'&&B.on?B.y:E+30,.8);if(t==='hoch'){g.save();g.translate(CX+hw(E)+66,E+30);g.scale(-1,1);handschuh(0,0,.8);g.restore()}}
 if(demo&&!done_&&sim<=0&&!au){if(M()){const z=ZIEL[t][0],a=GEO.start[t];if(sub===0)finger(t==='lG'?CX+223:CX+150,a+(z-a)*s);else finger(CX+hw(by)+66+110*s,by)}
  else if(t==='schutz'){const i=Math.floor(t0/2200)%3;finger(DX+(CX-DX)*s,DY[i]+(500-DY[i])*s)}else if(t==='ferse')sub===0?finger(800,170+440*s):finger(800+(CX+20-800)*s,680+180*s);else if(t==='hoch')finger(CX,E+30-170*s);else finger(CX+10,790-540*s)}
 spark=spark.filter(p=>(p.t+=dt)<650);spark.forEach(p=>{if(p.t<0)return;const r=30*Math.sin(p.t/650*3.14);g.save();g.translate(p.x,p.y);g.fillStyle='#fff';g.strokeStyle='#ffd34d';g.lineWidth=3;g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,z=i%2?r*.28:r;g.lineTo(Math.cos(a)*z,Math.sin(a)*z)}g.closePath();g.fill();g.stroke();g.restore()});
 if(done_&&(fin+=dt)>3300){next();if(ende)return}}
 raf=requestAnimationFrame(tick)}
function stop(){ if(ende) return; ende=true; cancelAnimationFrame(raf);
  cv.removeEventListener('pointerdown',down); cv.removeEventListener('pointermove',move); cv.removeEventListener('pointerup',up); cv.removeEventListener('pointercancel',cancel);
  cv.removeEventListener('pointerdown',introWeg,true);
  if(window.__pcMechStop===stop) window.__pcMechStop=null; }
window.__pcMechStop=stop;
Q('.sf-show').addEventListener('click',function(){ demo=1; t0=0; idle=0; });
load(base); raf=requestAnimationFrame(tick);
}
Mech.messen=function(host,d,done){ kern(host,d,done,0); };
Mech.anlegen=function(host,d,done){ kern(host,d,done,4); };
})();
