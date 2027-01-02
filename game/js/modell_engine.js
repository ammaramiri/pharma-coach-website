/* Pharma-Coach · js/modell_engine.js · gebaut 02.01.2027 aus modell_engine.js + M01..M07.
   Wird nur geladen, wenn eine Stufe einen Modell-Schritt hat (Mech.modell, Team: karte/monat). */
/* =====================================================================
   Pharma-Coach · Modell-Motor (Mech.modell)
   Gemeinsamer Rahmen für alle Modell-Schritte der HV-Fälle:
   Teile-Leiste, Anweisung, Zeichenfläche 1000×1000, Sprechzeile,
   Vorführhand, Überspringen, Abschluss mit fbBlock.
   Jedes Modell meldet sich in PC_MODELLE[name] mit:
     init(m)            Startzustand
     draw(m,dt)         zeichnet ein Bild
     down(m,p,e) move(m,p,dx,dy,dt) up(m,p,e)   Eingabe (p = [x,y] in 0..1000)
     tick(m,dt)         optional, Logik pro Bild
     demo(m,k)          optional, Position der Vorführhand [x,y], k = 0..1
     meter              optional, Index des Teils, das die Leiste zeigt
   Kein Scheitern, keine Abzüge: Fehler halten an, man wiederholt.
   Punkte: d.p (voll), Überspringen 0.
===================================================================== */
var PC_MODELLE = window.PC_MODELLE || {};
window.PC_MODELLE = PC_MODELLE;

function pcModellCss(){
  if(document.getElementById('mdCss')) return;
  var st=document.createElement('style'); st.id='mdCss';
  st.textContent=
  '.md{display:flex;flex-direction:column;gap:8px}'+
  '.md-dots{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:5px;font-size:11px;text-align:center;line-height:1.2;color:#5b6470}'+
  '.md-dots span{border-top:5px solid #E2DCD2;border-radius:3px;padding-top:4px;overflow-wrap:anywhere}'+
  '.md-dots .on{border-color:#E8192B;color:#23272E;font-weight:700}.md-dots .ok{border-color:#16B8A6;color:#0F7F72}'+
  '.md-say{font-size:15px;font-weight:700;line-height:1.35;margin:0;min-height:2.7em;display:flex;align-items:center}'+
  '.md-box{position:relative;width:min(100%,calc(100dvh - 385px),520px);min-width:min(100%,230px);aspect-ratio:1;margin:0 auto;border-radius:20px;overflow:hidden;box-shadow:0 6px 0 #0c5e5822}'+
  '.md-box canvas{width:100%;height:100%;display:block;touch-action:none;cursor:pointer}'+
  '.md-meter{position:absolute;left:8px;right:8px;bottom:8px;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px;align-items:center;font-size:12px;font-weight:700;background:#ffffffd9;border-radius:10px;padding:5px 9px;pointer-events:none;visibility:hidden}'+
  '.md-meter div{height:14px;border-radius:7px;background:linear-gradient(90deg,#E2DCD2 0 55%,#2DDDC4 70% 100%);position:relative}'+
  '[dir=rtl] .md-meter div{background:linear-gradient(270deg,#E2DCD2 0 55%,#2DDDC4 70% 100%)}'+
  '.md-meter i{position:absolute;top:-4px;inset-inline-start:0;width:10px;height:22px;border-radius:5px;background:#fff;border:3px solid #23272E}'+
  '.md-talk{min-height:58px;display:flex;flex-direction:column;justify-content:center;gap:2px;background:#F4F1EC;border:1px solid #E2DCD2;border-radius:14px;padding:8px 12px;font-size:14px;line-height:1.45}'+
  '.md-talk.bad{background:#ffe1e2;border-color:#f3b6ba}.md-tip{color:#5b6470}'+
  '.md-show{background:#ffd34d;color:#23272E;border:0;border-radius:12px;min-height:44px;font:inherit;font-weight:700;cursor:pointer;width:100%}'+
  '.md-li{margin:6px 0 0;padding-inline-start:18px}.md-li li{margin-bottom:6px}';
  document.head.appendChild(st);
}

function pcModell(host, d, done){
  var def=PC_MODELLE[d.modell]; if(!def){ host.textContent='Modell fehlt: '+d.modell; return; }
  pcModellCss();
  host.innerHTML='<div class="stage"><div class="stage-head"><div class="kicker">'+d.kicker+'</div><div class="stage-title">'+d.title+'</div></div>'+
   '<div class="stage-body"><div class="skip-zeile"><button type="button" class="md-skip">'+d.skip+'</button></div>'+
   '<div class="md"><div class="md-dots"></div><p class="md-say" aria-live="polite"></p>'+
   '<div class="md-box"><canvas width="1000" height="1000" role="img"></canvas><div class="md-meter"><span class="m1"></span><div><i></i></div><span class="m2"></span></div></div>'+
   '<div class="md-talk"></div><button type="button" class="md-show"></button></div><div class="md-fb"></div></div></div>';
  var cv=host.querySelector('canvas'), talkEl=host.querySelector('.md-talk'), meter=host.querySelector('.md-meter');
  host.querySelector('.m1').textContent=d.lang||''; host.querySelector('.m2').textContent=d.schnell||''; host.querySelector('.md-show').textContent=d.zeig;
  cv.setAttribute('aria-label', d.title);

  var m={ d:d, g:cv.getContext('2d'), cv:cv, si:0, fertig:false, finT:0, demo:1, demoT:0, idle:0, ende:false,
          calm:matchMedia('(prefers-reduced-motion:reduce)').matches,
          B:{on:false,x:0,y:0,t:0,sx:0,sy:0,st:0,ziel:null},
          pin:host.querySelector('.md-meter i') };
  /* Bilder aus d.bilder; fehlt eines, zeichnet das Modell weiter seine Vektorfassung */
  m.IM={}; Object.keys(d.bilder||{}).forEach(function(k){ var i=new Image(); i.onload=function(){ i.ok=1; }; i.src=d.bilder[k]; m.IM[k]=i; });
  m.hat=function(k){ var i=m.IM[k]; return !!(i&&i.ok); };
  m.bild=function(k,x,y,w,rot,al,ax,ay){ var i=m.IM[k]; if(!i||!i.ok) return false; var g=m.g, h=w*i.naturalHeight/i.naturalWidth;
    g.save(); g.translate(x,y); if(rot) g.rotate(rot); if(al!=null) g.globalAlpha=Math.max(0,Math.min(1,al));
    g.drawImage(i,-w*(ax==null?.5:ax),-h*(ay==null?.5:ay),w,h); g.restore(); return true; };
  m.voll=function(k,al){ var i=m.IM[k]; if(!i||!i.ok) return false; var g=m.g; g.save(); if(al!=null) g.globalAlpha=Math.max(0,Math.min(1,al)); g.drawImage(i,0,0,1000,1000); g.restore(); return true; };
  m.nahe=function(p,q,r){ return Math.hypot(p[0]-q.x,p[1]-q.y)<r; };
  m.talk=function(o,bad){ if(typeof o==='string') o={i:o};
    talkEl.innerHTML=(o.k?'<div class="a3-a-a"><b>'+d.wer+':</b> '+o.k+'</div>':'')+(o.i?'<div class="md-tip">'+o.i+'</div>':'');
    talkEl.className='md-talk'+(bad?' bad':''); };
  m.gut=function(t){ m.fertig=true; m.finT=0; m.talk(t); };
  m.rr=function(x,y,w,h,r){ m.g.beginPath(); m.g.roundRect(x,y,w,h,r); };
  function ui(){
    host.querySelector('.md-dots').innerHTML=d.teile.map(function(x,i){return '<span class="'+(i<m.si?'ok':i===m.si?'on':'')+'">'+x.name+'</span>'}).join('');
    host.querySelector('.md-say').textContent=(d.teile[m.si]||{}).say||'';
    meter.style.visibility=(def.meter===m.si)?'visible':'hidden';
  }
  m.teil=function(i){ m.si=i; m.demo=1; m.demoT=0; m.idle=0; m.fertig=false; ui(); m.talk(d.teile[i].hello); };
  function weiter(){ if(m.si<d.teile.length-1) m.teil(m.si+1); else schluss(); }
  function schluss(){ stop(); host.querySelector('.md').style.display='none'; var sk=host.querySelector('.skip-zeile'); if(sk) sk.remove();
    fbBlock(host.querySelector('.md-fb'),true,d.okH+' · +'+d.p,d.expl,function(){ done(d.p,0); }); }

  function pos(e){ var r=cv.getBoundingClientRect(); return [(e.clientX-r.left)/r.width*1000,(e.clientY-r.top)/r.height*1000]; }
  function down(e){ try{cv.setPointerCapture(e.pointerId)}catch(_){} e.preventDefault(); m.demo=0; m.idle=0; var p=pos(e), B=m.B;
    B.on=true; B.x=B.sx=p[0]; B.y=B.sy=p[1]; B.t=B.st=e.timeStamp; B.ziel=null; if(!m.fertig) def.down(m,p,e); }
  function move(e){ var B=m.B; if(!B.on) return; var p=pos(e), dt=Math.max(4,e.timeStamp-B.t); m.idle=0;
    if(!m.fertig && def.move) def.move(m,p,p[0]-B.x,p[1]-B.y,dt); B.x=p[0]; B.y=p[1]; B.t=e.timeStamp; }
  function up(e){ var B=m.B; if(!B.on) return; B.on=false; if(!m.fertig && def.up) def.up(m,pos(e),e); B.ziel=null; }
  cv.addEventListener('pointerdown',down); cv.addEventListener('pointermove',move); cv.addEventListener('pointerup',up); cv.addEventListener('pointercancel',up);

  function hand(x,y){ var g=m.g; g.save(); g.fillStyle='#23272E44'; g.beginPath(); g.arc(x,y,40+6*Math.sin(m.demoT/180),0,7); g.fill();
    g.fillStyle='#fff'; g.beginPath(); g.arc(x,y,24,0,7); g.fill(); g.restore(); }
  var raf=0, last=0;
  function tick(now){
    if(m.ende) return; if(!cv.isConnected){ stop(); return; }
    var dt=Math.min(50,now-last||16); last=now;
    if(!m.B.on){ m.idle+=dt; if(m.idle>7000&&!m.fertig) m.demo=1; }
    if(def.tick) def.tick(m,dt);
    def.draw(m,dt);
    if(m.demo&&!m.fertig&&def.demo){ m.demoT+=dt; var h=def.demo(m, m.calm?.5:(m.demoT%2200)/2200); if(h) hand(h[0],h[1]); }
    if(m.fertig && (m.finT+=dt)>1500){ weiter(); if(m.ende) return; }
    raf=requestAnimationFrame(tick);
  }
  function stop(){ if(m.ende) return; m.ende=true; cancelAnimationFrame(raf);
    cv.removeEventListener('pointerdown',down); cv.removeEventListener('pointermove',move); cv.removeEventListener('pointerup',up); cv.removeEventListener('pointercancel',up); }
  window.__pcMechStop=stop;
  host.querySelector('.md-show').addEventListener('click',function(){ m.demo=1; m.demoT=0; m.idle=0; });
  host.querySelector('.md-skip').addEventListener('click',function(){
    stop(); if(typeof skipAusfuehren==='function' && window.__pcStep){ skipAusfuehren(window.__pcStep); return; }
    var b=host.querySelector('.stage-body'); b.innerHTML='<div class="md-fb"></div>';
    fbBlock(b.querySelector('.md-fb'),false,d.skipH,d.expl,function(){ done(0,0); }); });
  def.init(m); m.teil(0); raf=requestAnimationFrame(tick);
}
if(typeof Mech!=='undefined') Mech.modell=pcModell;

/* M01 · hv_30 · Pulverinhalator (Schritt 6). Abgenommen 27.12.2026 (v2, vereinfacht).
   Zeichnung vorläufig; Bilder kommen mit dem gemeinsamen Bildauftrag.
   Bildregel: Das Mundstück liegt an den Lippen, nie im Mund. */
PC_MODELLE.inhalator = (function(){
  var MUND={x:330,y:420}, PARK={x:700,y:470}, GLAS={x:820,y:780}, KREIS={x:640,y:200,r:70}, LIPPE={x:545,y:450};
  function amMund(m){ return Math.hypot(m.gx-MUND.x,m.gy-MUND.y)<300; }
  function anMund(m){ m.gx=LIPPE.x; m.gy=LIPPE.y; m.rot=-Math.PI/2; m.B.on=false; m.gut(m.d.lippenOk); }
  return {
    meter:3,
    init:function(m){ m.gx=MUND.x+230; m.gy=MUND.y+40; m.rot=0; m.geladen=false; m.drehen=0; m.drehAnim=0; m.aus=0; m.halt=0; m.lungen=0;
      m.flow=0; m.autoAus=false; m.autoHalt=false; m.kappe=false; m.wolke=[]; m.puder=[]; },
    down:function(m,p){ var d=m.d;
      if(m.autoAus||m.autoHalt) return;
      if(m.si===0 && m.nahe(p,{x:m.gx,y:m.gy+40},260)){ m.drehAnim=1; m.geladen=true; m.gut(d.klick); return; }
      if(m.si===1){ if(m.nahe(p,{x:m.gx,y:m.gy},230)) m.B.ziel='zieh'; else if(m.nahe(p,{x:230,y:420},220)&&amMund(m)) m.talk(d.reingepustet,true); return; }
      if(m.si===2 && m.nahe(p,{x:m.gx,y:m.gy},230)){ m.B.ziel='zieh'; return; }
      if(m.si===3){ m.B.ziel='ein'; return; }
      if(m.si===4 && m.nahe(p,KREIS,KREIS.r+90)){ m.autoHalt=true; return; }
      if(m.si===5 && (m.nahe(p,GLAS,190)||m.nahe(p,{x:m.gx,y:m.gy},200))){ m.kappe=true; m.gut(d.spuelOk); }
    },
    move:function(m,p,dx,dy,dt){
      if(m.B.ziel==='zieh'){ m.gx=Math.max(120,Math.min(900,m.gx+dx)); m.gy=Math.max(160,Math.min(820,m.gy+dy));
        if(m.si===2 && Math.hypot(m.gx-LIPPE.x,m.gy-LIPPE.y)<230) anMund(m); }
      if(m.B.ziel==='ein'){ var v=-dy/dt; m.flow+=(Math.max(0,v)-m.flow)*Math.min(1,dt/80); }
    },
    up:function(m,p,e){ var B=m.B, bew=Math.hypot(B.x-B.sx,B.y-B.sy);
      if(B.ziel==='zieh' && m.si===1 && !amMund(m)) m.autoAus=true;
      if(B.ziel==='zieh' && m.si===2 && bew<25) anMund(m);
      if(B.ziel==='ein'){ var weg=B.sy-B.y, v=weg/Math.max(1,e.timeStamp-B.st);
        if(weg>140 && v>0.45){ m.lungen=1; for(var i=0;i<14;i++) m.puder.push({x:m.gx-200,y:m.gy-10+Math.random()*20,t:0,vx:-4-Math.random()*4,vy:(Math.random()-.5)*2}); m.geladen=false; m.gut(m.d.einOk); }
        else if(weg>40) m.talk(m.d.zuSanft,true);
        m.flow=0; }
    },
    tick:function(m,dt){
      if(m.si===1 && m.autoAus && !m.fertig){ m.aus=Math.min(1,m.aus+dt/1300); m.lungen=1-m.aus;
        if(Math.random()<.5) m.wolke.push({x:MUND.x+20,y:MUND.y,t:0,vx:-2-Math.random()*2,vy:-1.5-Math.random()});
        if(m.aus>=1){ m.autoAus=false; m.gut(m.d.ausOk); } }
      if(m.si===4 && m.autoHalt && !m.fertig){ m.halt=Math.min(1,m.halt+dt/5000);
        if(m.halt>=1){ m.autoHalt=false; m.gut(m.d.haltOk); m.gx=PARK.x; m.gy=PARK.y; m.rot=0; } }
      if(m.si===3) m.pin.style.insetInlineStart='calc('+Math.min(96,m.flow/1.6*76)+'% - 4px)';
      if(m.drehAnim>0){ m.drehen+=0.08; m.drehAnim-=0.03; }
    },
    draw:function(m,dt){ var g=m.g;
      if(m.hat('szene')){ /* Bildfassung */
        if(!m.lay){ LIPPE.x=505; m.lay=1; }
        var ein=(m.si===3&&m.B.on)||(m.si===3&&m.fertig), aus=m.si===1&&(m.autoAus||(m.fertig&&m.aus>=1));
        m.voll('szene'); if(aus) m.voll('aus',Math.min(1,m.aus*3)); if(ein) m.voll('ein');
        m.wolke=m.wolke.filter(function(w){return (w.t+=dt)<900});
        m.wolke.forEach(function(w){ w.x+=w.vx; w.y+=w.vy; g.fillStyle='rgba(255,255,255,'+(.6*(1-w.t/900))+')'; g.beginPath(); g.arc(w.x-w.t*.05,w.y,18+w.t*.03,0,7); g.fill(); });
        m.puder=m.puder.filter(function(q){return (q.t+=dt)<700});
        m.puder.forEach(function(q){ q.x+=q.vx; q.y+=q.vy; g.fillStyle='rgba(255,211,77,'+(1-q.t/700)+')'; g.beginPath(); g.arc(q.x,q.y,7,0,7); g.fill(); });
        if(m.si===5) m.bild('glas',GLAS.x,GLAS.y-10,150);
        if(m.si===4){ g.strokeStyle='#E2DCD2'; g.lineWidth=16; g.beginPath(); g.arc(KREIS.x,KREIS.y,KREIS.r,0,7); g.stroke();
          g.strokeStyle='#16B8A6'; g.beginPath(); g.arc(KREIS.x,KREIS.y,KREIS.r,-Math.PI/2,-Math.PI/2+m.halt*6.283); g.stroke();
          g.fillStyle='#23272E'; g.font='bold 44px system-ui'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(Math.floor(m.halt*5)+' s',KREIS.x,KREIS.y); }
        var wob=m.drehAnim>0?Math.sin(m.drehen*9)*0.06:0;
        if(!m.bild(m.kappe?'kappe':'geraet',m.gx,m.gy,150,m.rot+wob)) m.bild('geraet',m.gx,m.gy,150,m.rot);
        if(m.geladen&&m.si<3){ g.fillStyle='#ffd34d'; g.beginPath(); g.arc(m.gx+Math.sin(m.rot)*60,m.gy-Math.cos(m.rot)*60,12,0,7); g.fill(); }
        return; }
      g.fillStyle='#bfe8e1'; g.fillRect(0,0,1000,1000); g.fillStyle='#E9C08C'; g.fillRect(0,860,1000,140);
      g.fillStyle='#2f6fb3'; m.rr(40,560,420,420,90); g.fill();
      g.fillStyle='#ffffff33'; g.beginPath(); g.ellipse(220,700,110+m.lungen*40,90+m.lungen*30,0,0,7); g.fill();
      g.fillStyle='#f2c7a5'; g.beginPath(); g.ellipse(230,380,140,165,0,0,7); g.fill();
      g.beginPath(); g.moveTo(350,330); g.quadraticCurveTo(395,370,360,400); g.lineTo(350,400); g.fill();
      g.fillStyle='#5b3b2a'; g.beginPath(); g.ellipse(200,262,150,72,-.15,Math.PI,0); g.fill();
      g.fillStyle='#23272E'; g.beginPath(); g.arc(300,340,9,0,7); g.fill();
      g.strokeStyle='#a2473f'; g.lineWidth=10; g.lineCap='round'; g.beginPath();
      g.ellipse(MUND.x,MUND.y,18,(m.autoAus||(m.B.on&&m.si===3))?14:4,0,0,7); g.stroke();
      m.wolke=m.wolke.filter(function(w){return (w.t+=dt)<900});
      m.wolke.forEach(function(w){ w.x+=w.vx; w.y+=w.vy; g.fillStyle='rgba(255,255,255,'+(.6*(1-w.t/900))+')'; g.beginPath(); g.arc(w.x-w.t*.05,w.y,18+w.t*.03,0,7); g.fill(); });
      m.puder=m.puder.filter(function(q){return (q.t+=dt)<700});
      m.puder.forEach(function(q){ q.x+=q.vx; q.y+=q.vy; g.fillStyle='rgba(255,211,77,'+(1-q.t/700)+')'; g.beginPath(); g.arc(q.x,q.y,7,0,7); g.fill(); });
      if(m.si===5){ g.fillStyle='#ffffffaa'; m.rr(GLAS.x-55,GLAS.y-80,110,150,18); g.fill(); g.fillStyle='#7cc9f0aa'; m.rr(GLAS.x-50,GLAS.y-20,100,86,14); g.fill(); g.strokeStyle='#5b6470'; g.lineWidth=4; m.rr(GLAS.x-55,GLAS.y-80,110,150,18); g.stroke(); }
      if(m.si===4){ g.strokeStyle='#E2DCD2'; g.lineWidth=16; g.beginPath(); g.arc(KREIS.x,KREIS.y,KREIS.r,0,7); g.stroke();
        g.strokeStyle='#16B8A6'; g.beginPath(); g.arc(KREIS.x,KREIS.y,KREIS.r,-Math.PI/2,-Math.PI/2+m.halt*6.283); g.stroke();
        g.fillStyle='#23272E'; g.font='bold 44px system-ui'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(Math.floor(m.halt*5)+' s',KREIS.x,KREIS.y); }
      /* Gerät */
      g.save(); g.translate(m.gx,m.gy); g.rotate(m.rot);
      g.fillStyle='#0c5e5833'; m.rr(-58,-150,128,320,40); g.fill();
      g.fillStyle='#e9eef2'; m.rr(-60,-160,120,300,40); g.fill();
      g.fillStyle='#16B8A6'; m.rr(-66,90,132,90,24); g.fill();
      g.strokeStyle='#0c5e58'; g.lineWidth=4; for(var i=0;i<5;i++){ var xx=-50+i*25+((m.drehen*60)%25); g.beginPath(); g.moveTo(xx,100); g.lineTo(xx,170); g.stroke(); }
      g.fillStyle='#ffffff'; m.rr(-30,-210,60,70,18); g.fill();
      if(m.geladen){ g.fillStyle='#ffd34d'; g.beginPath(); g.arc(0,-30,14,0,7); g.fill(); }
      g.restore();
      if(m.kappe){ g.fillStyle='#E8192B'; m.rr(m.gx-66,m.gy-230,132,110,30); g.fill(); }
    },
    demo:function(m,k){
      if(m.si===0) return [m.gx,m.gy+60];
      if(m.si===1) return [m.gx+k*200,m.gy-k*150];
      if(m.si===2) return [m.gx+(LIPPE.x-m.gx)*k,m.gy+(LIPPE.y-m.gy)*k];
      if(m.si===3) return [600,820-k*500];
      if(m.si===4) return [KREIS.x,KREIS.y];
      return [GLAS.x,GLAS.y];
    }
  };
})();

/* M02 · hv_34 · Zecke entfernen (Schritt 4). Der Kunde hält die Pinzette, der Spieler führt seine Hand.
   Seitenansicht der Wade: Hautlinie bei y=620, Zecke steckt mit dem Kopf in der Haut.
   Zeichnung vorläufig; Bilder kommen mit dem gemeinsamen Bildauftrag. */
PC_MODELLE.zecke = (function(){
  var HAUT=620, KOPF={x:470,y:612}, KOERPER={x:530,y:570}, LAMPE={x:150,y:150}, SPRAY={x:840,y:760}, KAL={x:830,y:170}, TUCH0={x:820,y:430}, PINZ0={x:760,y:330};
  function pinzette(g,x,y,zu,a){
    g.save(); g.translate(x,y); g.rotate(a||0);
    g.strokeStyle='#9aa4ad'; g.lineWidth=16; g.lineCap='round';
    g.beginPath(); g.moveTo(0,0); g.lineTo(150+(zu?0:20),-170); g.stroke();
    g.beginPath(); g.moveTo(zu?6:26,0); g.lineTo(170+(zu?0:20),-160); g.stroke();
    g.fillStyle='#f2c7a5'; g.beginPath(); g.ellipse(190,-190,70,52,-.7,0,7); g.fill();      /* Hand des Kunden */
    g.fillStyle='#e3b08e'; g.beginPath(); g.ellipse(150,-150,26,18,-.7,0,7); g.fill();       /* Daumen */
    g.restore();
  }
  return {
    init:function(m){ m.licht=0; m.oel=1; m.tuch={x:TUCH0.x,y:TUCH0.y}; m.pz={x:PINZ0.x,y:PINZ0.y}; m.gefasst=false; m.raus=0; m.weg=false;
      m.punkt=false; m.desi=0; m.kal=false; m.dicke=0; m.spr=[]; m.ruck=0; },
    down:function(m,p){ var d=m.d;
      if(m.si===0 && m.nahe(p,LAMPE,190)){ m.licht=0.01; m.gut(d.lichtOk); return; }
      if(m.si===1 && m.nahe(p,m.tuch,170)){ m.B.ziel='tuch'; return; }
      if(m.si===2 && m.nahe(p,m.pz,200)){ m.B.ziel='pinz'; return; }
      if(m.si===3 && m.gefasst){ m.B.ziel='zieh'; m.zx=p[0]; m.zy0=p[1]; return; }
      if(m.si===4 && m.nahe(p,SPRAY,170)){ m.desi=0.01; for(var i=0;i<26;i++) m.spr.push({x:SPRAY.x-60,y:SPRAY.y-110,t:-i*25,vx:-(9+Math.random()*4),vy:-(4.6+Math.random()*2)}); m.gut(d.desiOk); return; }
      if(m.si===5 && m.nahe(p,KAL,180)){ m.kal=true; m.gut(d.kalOk); }
    },
    move:function(m,p,dx,dy){
      if(m.B.ziel==='tuch'){ m.tuch.x+=dx; m.tuch.y+=dy;
        if(Math.abs(m.tuch.x-KOERPER.x)<220 && Math.abs(m.tuch.y-(HAUT-40))<170){ m.oel=Math.max(0,m.oel-Math.hypot(dx,dy)/900); if(m.oel<=0){ m.B.on=false; m.tuch={x:TUCH0.x,y:TUCH0.y}; m.gut(m.d.oelOk); } } }
      if(m.B.ziel==='pinz'){ m.pz.x=Math.max(80,Math.min(920,m.pz.x+dx)); m.pz.y=Math.max(120,Math.min(900,m.pz.y+dy)); }
      if(m.B.ziel==='zieh'){ var seit=Math.abs(p[0]-m.zx);
        if(seit>90){ m.B.on=false; m.raus=0; m.pz={x:KOPF.x,y:KOPF.y}; m.talk(m.d.schief,true); return; }
        m.raus=Math.max(0,Math.min(1,(m.zy0-p[1])/260)); m.pz.y=KOPF.y-m.raus*260; m.pz.x=KOPF.x;
        if(m.raus>=1){ m.B.on=false; m.weg=true; m.punkt=true; m.gut(m.d.ziehOk); } }
    },
    up:function(m,p){
      if(m.B.ziel==='pinz'){
        var dk=Math.hypot(m.pz.x-KOPF.x,m.pz.y-KOPF.y), db=Math.hypot(m.pz.x-KOERPER.x,m.pz.y-KOERPER.y);
        if(dk<110 && dk<=db){ m.pz={x:KOPF.x,y:KOPF.y}; m.gefasst=true; m.gut(m.d.fassOk); }
        else if(db<110){ m.dicke=1; m.pz={x:PINZ0.x,y:PINZ0.y}; m.talk(m.d.gequetscht,true); }
        else if(Math.hypot(m.pz.x-PINZ0.x,m.pz.y-PINZ0.y)<30){ /* nur getippt: nichts */ }
      }
      if(m.B.ziel==='zieh' && !m.weg){ m.raus=0; m.pz={x:KOPF.x,y:KOPF.y}; }
    },
    tick:function(m,dt){ if(m.licht>0) m.licht=Math.min(1,m.licht+dt/500); if(m.dicke>0) m.dicke=Math.max(0,m.dicke-dt/1600); if(m.desi>0) m.desi=Math.min(1,m.desi+dt/900); },
    draw:function(m,dt){ var g=m.g, L=m.licht;
      if(m.hat('szene') && !m.lay){ /* Hautlinie im Bild liegt bei y=400 statt 620 */
        var sh=-220; HAUT+=sh; KOPF.y+=sh; KOERPER.y+=sh; LAMPE.x=140; LAMPE.y=120; PINZ0.y+=-120; TUCH0.y+=-120; m.lay=1;
        if(!m.gefasst){ m.pz={x:PINZ0.x,y:PINZ0.y}; } m.tuch={x:TUCH0.x,y:TUCH0.y}; }
      if(m.lay){ /* Bildfassung */
        m.voll('szene'); if(L>0) m.voll('licht',L);
        if(m.oel>0) m.bild('oel',KOERPER.x-10,HAUT-12,380,0,m.oel);
        if(m.desi>0){ g.fillStyle='rgba(120,200,255,'+(0.35*m.desi)+')'; g.beginPath(); g.ellipse(KOPF.x,HAUT-2,90,26,0,0,7); g.fill(); }
        if(m.punkt) m.bild('stich',KOPF.x,KOPF.y+4,56);
        var s2=1+m.dicke*0.25;
        if(!m.weg){ m.bild('zecke',KOERPER.x,KOERPER.y-m.raus*260,140*s2,-2.3);
          if(m.si===2&&!m.gefasst){ g.strokeStyle='#ffd34d'; g.lineWidth=6; g.setLineDash([12,10]); g.beginPath(); g.arc(KOPF.x,KOPF.y,58,0,7); g.stroke(); g.setLineDash([]); } }
        else if(m.si===3) m.bild('zecke',m.pz.x+60,m.pz.y-50,140,-2.3);
        if(m.si===1) m.bild('tuch',m.tuch.x,m.tuch.y,190);
        if(m.si>=2&&m.si<=3){ m.bild('pinzette',m.pz.x-6,m.pz.y+8,230,0,1,0,1);
          g.fillStyle='#f2c7a5'; g.beginPath(); g.ellipse(m.pz.x+175,m.pz.y-150,64,48,-.7,0,7); g.fill(); g.fillStyle='#e3b08e'; g.beginPath(); g.ellipse(m.pz.x+138,m.pz.y-118,24,17,-.7,0,7); g.fill(); }
        if(m.si===4){ m.bild('spray',SPRAY.x,SPRAY.y-20,125);
          m.spr=m.spr.filter(function(q){return (q.t+=dt)<700}); m.spr.forEach(function(q){ if(q.t<0) return; var k=q.t/16; g.fillStyle='rgba(120,200,255,'+(1-q.t/700)+')'; g.beginPath(); g.arc(q.x+q.vx*k,q.y+q.vy*k+0.06*k*k,8,0,7); g.fill(); }); }
        if(m.si===5){ m.bild('kalender',KAL.x,KAL.y,210); g.fillStyle='#23272E'; g.font='bold 64px system-ui'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(m.kal?'✓':'?',KAL.x,KAL.y+30); }
        return; }
      g.fillStyle='rgb('+(150+L*60)+','+(180+L*50)+','+(190+L*40)+')'; g.fillRect(0,0,1000,1000);
      /* Lampe */
      g.fillStyle='#23272E'; g.fillRect(LAMPE.x-8,0,16,LAMPE.y-40);
      g.fillStyle=L>0?'#ffd34d':'#5b6470'; g.beginPath(); g.moveTo(LAMPE.x-80,LAMPE.y+30); g.lineTo(LAMPE.x+80,LAMPE.y+30); g.lineTo(LAMPE.x+40,LAMPE.y-40); g.lineTo(LAMPE.x-40,LAMPE.y-40); g.closePath(); g.fill();
      if(L>0){ g.fillStyle='rgba(255,236,150,'+(0.28*L)+')'; g.beginPath(); g.moveTo(LAMPE.x-80,LAMPE.y+30); g.lineTo(LAMPE.x+80,LAMPE.y+30); g.lineTo(700,HAUT+40); g.lineTo(300,HAUT+40); g.closePath(); g.fill(); }
      /* Wade (Seitenansicht) */
      g.fillStyle='#f2c7a5'; g.beginPath(); g.moveTo(0,HAUT+40); g.quadraticCurveTo(450,HAUT-30,1000,HAUT+60); g.lineTo(1000,1000); g.lineTo(0,1000); g.closePath(); g.fill();
      g.strokeStyle='#d9a988'; g.lineWidth=6; g.beginPath(); g.moveTo(0,HAUT+40); g.quadraticCurveTo(450,HAUT-30,1000,HAUT+60); g.stroke();
      /* Öl */
      if(m.oel>0){ g.fillStyle='rgba(255,226,120,'+(0.55*m.oel)+')'; g.beginPath(); g.ellipse(KOERPER.x-10,HAUT-10,190,60,0,0,7); g.fill();
        g.fillStyle='rgba(255,255,255,'+(0.7*m.oel)+')'; g.beginPath(); g.ellipse(KOERPER.x+40,HAUT-34,40,10,-.2,0,7); g.fill(); }
      /* Desinfektion */
      if(m.desi>0){ g.fillStyle='rgba(120,200,255,'+(0.35*m.desi)+')'; g.beginPath(); g.ellipse(KOPF.x,HAUT-2,90,26,0,0,7); g.fill(); }
      if(m.punkt){ g.fillStyle='#23272E'; g.beginPath(); g.arc(KOPF.x,KOPF.y+2,6,0,7); g.fill(); }
      /* Zecke */
      if(!m.weg){ var zy=m.raus*260;
        g.save(); g.translate(0,-zy);
        var s=1+m.dicke*0.25;
        g.fillStyle='#3b2416'; g.beginPath(); g.ellipse(KOERPER.x,KOERPER.y,62*s,44*s,-.5,0,7); g.fill();
        g.fillStyle='#7a4a2a'; g.beginPath(); g.ellipse(KOERPER.x-8,KOERPER.y-6,34*s,22*s,-.5,0,7); g.fill();
        g.strokeStyle='#3b2416'; g.lineWidth=6; for(var i=0;i<4;i++){ g.beginPath(); g.moveTo(KOERPER.x-30+i*14,KOERPER.y+18); g.lineTo(KOERPER.x-46+i*22,HAUT-2); g.stroke(); }
        g.fillStyle='#23272E'; g.beginPath(); g.ellipse(KOPF.x+6,KOPF.y-8,15,11,-.5,0,7); g.fill();
        g.restore();
        if(m.si===2&&!m.gefasst){ g.strokeStyle='#ffd34d'; g.lineWidth=6; g.setLineDash([12,10]); g.beginPath(); g.arc(KOPF.x,KOPF.y,58,0,7); g.stroke(); g.setLineDash([]); }
      } else if(m.si===3){ g.save(); g.translate(m.pz.x+4,m.pz.y-8); g.fillStyle='#3b2416'; g.beginPath(); g.ellipse(60,-42,62,44,-.5,0,7); g.fill(); g.restore(); }
      /* Werkzeuge */
      if(m.si===1){ g.fillStyle='#ffffff'; m.rr(m.tuch.x-80,m.tuch.y-55,160,110,16); g.fill(); g.strokeStyle='#cfd6dc'; g.lineWidth=4; g.stroke(); }
      if(m.si>=2 && m.si<=3) pinzette(g,m.pz.x,m.pz.y,m.gefasst);
      if(m.si===4){ g.fillStyle='#ffffff'; m.rr(SPRAY.x-45,SPRAY.y-90,90,170,20); g.fill(); g.fillStyle='#16B8A6'; m.rr(SPRAY.x-45,SPRAY.y-20,90,50,6); g.fill(); g.fillStyle='#9aa4ad'; m.rr(SPRAY.x-25,SPRAY.y-130,50,44,8); g.fill();
        m.spr=m.spr.filter(function(q){return (q.t+=dt)<700}); m.spr.forEach(function(q){ if(q.t<0) return; var k=q.t/16; g.fillStyle='rgba(120,200,255,'+(1-q.t/700)+')'; g.beginPath(); g.arc(q.x+q.vx*k,q.y+q.vy*k+0.06*k*k,8,0,7); g.fill(); }); }
      if(m.si===5){ g.fillStyle='#ffffff'; m.rr(KAL.x-95,KAL.y-85,190,190,16); g.fill(); g.fillStyle='#E8192B'; m.rr(KAL.x-95,KAL.y-85,190,46,16); g.fill();
        g.fillStyle='#23272E'; g.font='bold 64px system-ui'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(m.kal?'✓':'?',KAL.x,KAL.y+30); }
    },
    demo:function(m,k){
      if(m.si===0) return [LAMPE.x,LAMPE.y];
      if(m.si===1) return [KOERPER.x-120+Math.sin(k*12.56)*130,HAUT-40];
      if(m.si===2) return [PINZ0.x+(KOPF.x-PINZ0.x)*k,PINZ0.y+(KOPF.y-PINZ0.y)*k];
      if(m.si===3) return [KOPF.x,KOPF.y-k*260];
      if(m.si===4) return [SPRAY.x,SPRAY.y];
      return [KAL.x,KAL.y];
    }
  };
})();

/* M03 · hv_29 · Antibiotika-Trockensaft anmischen (Schritt 9, ersetzt die Reihenfolge).
   Sechs Teile wie die abgenommene Reihenfolge. Zeichnung vorläufig; Bilder mit dem gemeinsamen Bildauftrag. */
PC_MODELLE.saft = (function(){
  var FL={x:500,top:330,neck:410,bot:830,w:260}, MARK=430, KRUG={x:800,y:300}, UHR={x:190,y:260}, STIFT={x:800,y:720}, ETI={x:500,y:690};
  var VOLL=FL.bot-MARK;                                  /* 400 Einheiten Füllhöhe */
  function lvlY(l){ return FL.bot-l*VOLL; }
  function aufFlasche(m,p){ return Math.abs(p[0]-(FL.x+m.dx))<200 && p[1]>FL.top-60 && p[1]<FL.bot+40; }
  return {
    init:function(m){ m.dx=0; m.zu=true; m.pulver=1; m.lose=0; m.lvl=0; m.ziel=0; m.schaum=0; m.weg=0; m.giess=false; m.warten=false; m.datum=false; m.tropfen=[]; },
    down:function(m,p){ var d=m.d;
      if(m.si===0||m.si===2){ if(m.si===2&&!m.zu){ if(m.nahe(p,{x:FL.x,y:FL.top-30},140)){ m.zu=true; m.talk(d.zuOk); } else m.talk(d.erstZu,true); return; }
        if(aufFlasche(m,p)) m.B.ziel='schuett'; return; }
      if(m.si===1||m.si===4){ if(m.nahe(p,KRUG,170)||aufFlasche(m,p)){ if(m.zu){ m.zu=false; } m.giess=true; } return; }
      if(m.si===3){ if(m.nahe(p,UHR,150)){ m.warten=true; } else if(m.nahe(p,KRUG,170)) m.talk(d.zuFrueh,true); return; }
      if(m.si===5){ if(m.nahe(p,STIFT,150)||m.nahe(p,ETI,150)){ m.datum=true; m.gut(d.datumOk); } }
    },
    move:function(m,p,dx){
      if(m.B.ziel==='schuett'){ m.dx=Math.max(-160,Math.min(160,m.dx+dx)); m.weg+=Math.abs(dx);
        if(m.si===0){ m.lose=Math.min(1,m.weg/2200); if(m.lose>=1){ m.B.on=false; m.dx=0; m.weg=0; m.gut(m.d.loseOk); } }
        if(m.si===2){ m.pulver=Math.max(0,1-m.weg/2600); m.schaum=Math.min(1,m.weg/2600); if(m.pulver<=0){ m.B.on=false; m.dx=0; m.weg=0; m.gut(m.d.schuettOk); } } }
    },
    up:function(m){ m.giess=false; if(m.B.ziel==='schuett') m.dx=0; },
    tick:function(m,dt){
      if(m.giess && !m.fertig && (m.si===1||m.si===4)){
        var ziel=m.si===1?2/3:1; m.lvl=Math.min(ziel,m.lvl+dt/(m.si===1?3200:1800));
        if(Math.random()<.6) m.tropfen.push({x:FL.x-10+Math.random()*20,y:FL.top-40,t:0});
        if(m.si===4) m.schaum=Math.max(m.schaum,.25);
        if(m.lvl>=ziel-1e-6){ m.giess=false; m.B.on=false; if(m.si===4) m.zu=true; m.gut(m.si===1?m.d.drittelOk:m.d.markeOk); } }
      if(m.si===3 && m.warten && !m.fertig){ m.schaum=Math.max(0,m.schaum-dt/3000); if(m.schaum<=0){ m.warten=false; m.gut(m.d.schaumOk); } }
      if(m.si===4 && m.fertig) m.schaum=Math.max(0,m.schaum-dt/1500);
      if((m.si===1||m.si===4) && m.lvl>0 && !m.fertig) m.zu=false;
    },
    draw:function(m,dt){ var g=m.g, x0=FL.x+m.dx;
      if(m.hat('szene')){ /* Bildfassung: fünf deckungsgleiche Flaschenbilder, überblendet */
        m.voll('szene');
        var A='pulver', Bk=null, t=0;
        if(m.si===1){ Bk='wasser'; t=m.lvl/(2/3); }
        else if(m.si===2){ A='wasser'; Bk='schaum'; t=1-m.pulver; }
        else if(m.si===3){ A='schaum'; Bk='ruhig'; t=1-m.schaum; }
        else if(m.si===4){ A='ruhig'; Bk='voll'; t=Math.max(0,(m.lvl-2/3)*3); }
        else if(m.si===5) A='voll';
        var W=310, wob=(m.B.ziel==='schuett'&&m.B.on)?Math.sin(m.demoT/60+m.weg/40)*0.08:0;
        m.bild(A,x0,FL.bot,W,wob,1,.5,1); if(Bk&&t>0) m.bild(Bk,x0,FL.bot,W,wob,t,.5,1);
        if(m.zu) m.bild('deckel',x0,FL.top-6,160,wob);
        if(m.datum){ g.fillStyle='#23272E'; g.font='bold 34px system-ui'; g.textAlign='center'; g.textBaseline='middle'; g.direction='ltr'; g.fillText('✍ ✓',x0,630); }
        if(m.si===1||m.si===4||m.si===3){ m.bild('krug',KRUG.x,KRUG.y,200,m.giess?-.7:0);
          m.tropfen=m.tropfen.filter(function(q){ return (q.t+=dt)<500; }); m.tropfen.forEach(function(q){ g.fillStyle='#7fc6e6'; g.beginPath(); g.arc(q.x,q.y+q.t*.5,7,0,7); g.fill(); }); }
        if(m.si===3){ var k=m.warten?1-m.schaum:0; m.bild('uhr',UHR.x,UHR.y,150);
          g.strokeStyle='#16B8A6'; g.lineWidth=10; g.beginPath(); g.arc(UHR.x,UHR.y+150,26,-Math.PI/2,-Math.PI/2+k*6.283); g.stroke(); }
        if(m.si===5) m.bild('stift',STIFT.x,STIFT.y,170);
        return; }
      g.fillStyle='#d7eef7'; g.fillRect(0,0,1000,1000); g.fillStyle='#E9C08C'; g.fillRect(0,860,1000,140);
      /* Flasche */
      g.save(); g.translate(m.dx,0);
      g.fillStyle='#ffffffcc'; g.strokeStyle='#8aa3ad'; g.lineWidth=6;
      g.beginPath(); g.moveTo(FL.x-60,FL.top); g.lineTo(FL.x+60,FL.top); g.lineTo(FL.x+60,FL.neck); g.quadraticCurveTo(FL.x+FL.w/2,FL.neck+10,FL.x+FL.w/2,FL.neck+70);
      g.lineTo(FL.x+FL.w/2,FL.bot-30); g.quadraticCurveTo(FL.x+FL.w/2,FL.bot,FL.x+FL.w/2-30,FL.bot); g.lineTo(FL.x-FL.w/2+30,FL.bot); g.quadraticCurveTo(FL.x-FL.w/2,FL.bot,FL.x-FL.w/2,FL.bot-30);
      g.lineTo(FL.x-FL.w/2,FL.neck+70); g.quadraticCurveTo(FL.x-FL.w/2,FL.neck+10,FL.x-60,FL.neck); g.closePath(); g.fill(); g.save(); g.clip();
      /* Pulver */
      if(m.si<=2){ var ph=m.si===0?120:120*m.pulver; g.fillStyle='#fff6e6'; g.fillRect(FL.x-FL.w/2,FL.bot-ph,FL.w,ph);
        g.fillStyle='#f0dcc0'; for(var i=0;i<26;i++){ g.beginPath(); g.arc(FL.x-110+(i*37)%220,FL.bot-8-(i*23)%Math.max(10,ph-10)-(m.si===0?m.lose*Math.abs(Math.sin(i+m.demoT/90))*200:0),7,0,7); g.fill(); } }
      /* Flüssigkeit */
      if(m.lvl>0){ var ly=lvlY(m.lvl); g.fillStyle=m.si>=2&&m.pulver<1?'#f7c9a8':'#bfe6f5'; if(m.si>=4) g.fillStyle='#f7c9a8'; g.fillRect(FL.x-FL.w/2,ly,FL.w,FL.bot-ly); }
      /* Schaum */
      if(m.schaum>0){ var sy=lvlY(m.lvl); g.fillStyle='rgba(255,255,255,'+(.95*m.schaum)+')'; for(var j=0;j<14;j++){ g.beginPath(); g.arc(FL.x-115+j*18,sy-6,16+6*Math.sin(j*1.7),0,7); g.fill(); } g.fillRect(FL.x-FL.w/2,sy-60*m.schaum,FL.w,60*m.schaum); }
      g.restore(); g.stroke();
      /* Markierungen */
      g.strokeStyle='#E8192B'; g.lineWidth=5; g.beginPath(); g.moveTo(FL.x-FL.w/2,MARK); g.lineTo(FL.x-FL.w/2+60,MARK); g.stroke();
      if(m.si===1){ g.setLineDash([14,10]); g.strokeStyle='#16B8A6'; g.beginPath(); g.moveTo(FL.x-FL.w/2,lvlY(2/3)); g.lineTo(FL.x+FL.w/2,lvlY(2/3)); g.stroke(); g.setLineDash([]); }
      /* Etikett */
      g.fillStyle='#fff'; m.rr(ETI.x-90,ETI.y-45,180,90,10); g.fill(); g.strokeStyle='#cfd6dc'; g.lineWidth=3; g.stroke();
      if(m.datum){ g.fillStyle='#23272E'; g.font='bold 34px system-ui'; g.textAlign='center'; g.textBaseline='middle'; g.direction='ltr'; g.fillText('✍ ✓',ETI.x,ETI.y); }
      /* Deckel */
      if(m.zu){ g.fillStyle='#16B8A6'; m.rr(FL.x-72,FL.top-60,144,70,14); g.fill(); }
      g.restore();
      /* Krug */
      if(m.si===1||m.si===4||m.si===3){ g.save(); g.translate(KRUG.x,KRUG.y); g.rotate(m.giess?-.7:0);
        g.fillStyle='#ffffffcc'; g.strokeStyle='#8aa3ad'; g.lineWidth=5; m.rr(-70,-90,140,180,20); g.fill(); g.stroke(); g.fillStyle='#bfe6f5'; m.rr(-62,-20,124,102,14); g.fill(); g.restore();
        m.tropfen=m.tropfen.filter(function(q){ return (q.t+=dt)<500; }); m.tropfen.forEach(function(q){ g.fillStyle='#7fc6e6'; g.beginPath(); g.arc(q.x,q.y+q.t*.5,7,0,7); g.fill(); }); }
      /* Sanduhr */
      if(m.si===3){ g.save(); g.translate(UHR.x,UHR.y); g.fillStyle='#fff'; m.rr(-70,-100,140,200,24); g.fill();
        g.fillStyle='#ffd34d'; var k=m.warten?1-m.schaum:0; g.beginPath(); g.moveTo(-44,-80); g.lineTo(44,-80); g.lineTo(0,-6-60*k); g.closePath(); g.fill();
        g.beginPath(); g.moveTo(-44*k,80-60*k); g.lineTo(44*k,80-60*k); g.lineTo(44,80); g.lineTo(-44,80); g.closePath(); g.fill(); g.restore(); }
      /* Stift */
      if(m.si===5){ g.save(); g.translate(STIFT.x,STIFT.y); g.rotate(-.6); g.fillStyle='#2f6fb3'; m.rr(-14,-110,28,190,10); g.fill(); g.fillStyle='#23272E'; g.beginPath(); g.moveTo(-14,80); g.lineTo(14,80); g.lineTo(0,112); g.fill(); g.restore(); }
    },
    demo:function(m,k){
      if(m.si===0||m.si===2){ if(m.si===2&&!m.zu) return [FL.x,FL.top-30]; return [FL.x+Math.sin(k*12.56)*130,600]; }
      if(m.si===1||m.si===4) return [KRUG.x,KRUG.y];
      if(m.si===3) return [UHR.x,UHR.y];
      return [STIFT.x,STIFT.y];
    }
  };
})();

/* M04 · hv_24 · Wochendosierer nach dem neuen Medikationsplan füllen.
   Teil 1: Packungen auf die richtige Zeile ziehen (eine Zeile = 7 Tage). Teil 2: drei Packungen gehören
   nicht in den Dosierer. Teil 3: Kontrolle mit dem Plan. Zeichnung vorläufig. */
PC_MODELLE.dosierer = (function(){
  var GX=170, GW=810, GY=96, RH=104, COLW=GW/7, ZONE={x:40,y:800,w:920,h:170};
  function rowAt(y){ var r=Math.floor((y-GY)/RH); return (r>=0&&r<4)?r:-1; }
  function lage(m){ /* Packungen des aktuellen Teils anordnen */
    var L=m.si===0?m.d.packs1:m.si===1?m.d.packs2:[], pos=[];
    if(m.si===0) pos=[[18,548],[262,548],[506,548],[750,548],[140,786],[384,786],[628,786]];
    if(m.si===1) pos=[[30,560],[370,560],[710,560]];
    m.packs=L.map(function(p,i){ return {p:p,x:pos[i][0],y:pos[i][1],w:232,h:190,fertig:false,teil:[]}; });
  }
  function treffer(m,pt){ for(var i=m.packs.length-1;i>=0;i--){ var k=m.packs[i]; if(!k.fertig && pt[0]>k.x&&pt[0]<k.x+k.w&&pt[1]>k.y&&pt[1]<k.y+k.h) return k; } return null; }
  function packung(m,k,x,y,a){ var g=m.g, p=k.p; g.save(); g.globalAlpha=a==null?1:a;
    g.fillStyle='#0c5e5822'; m.rr(x+6,y+8,k.w,k.h,16); g.fill();
    g.fillStyle='#fff'; m.rr(x,y,k.w,k.h,16); g.fill(); g.strokeStyle=p.col; g.lineWidth=6; g.stroke();
    g.fillStyle=p.col; m.rr(x,y,k.w,50,[16,16,0,0]); g.fill();
    g.direction='ltr'; g.textAlign='center'; g.textBaseline='middle';
    g.fillStyle='#fff'; g.font='bold 34px system-ui'; g.fillText(p.n,x+k.w/2,y+27,k.w-14);
    g.fillStyle='#23272E'; g.font='600 32px system-ui'; g.fillText(p.mg,x+k.w/2,y+88,k.w-14);
    g.font='bold 44px system-ui'; g.fillText(p.s,x+k.w/2,y+145,k.w-14);
    g.restore(); }
  return {
    init:function(m){ m.fill=[[],[],[],[]]; m.drag=null; m.wob=0; m.geprueft=0; m.pruef=false; m.lastSi=-1; m.zu=false; },
    tick:function(m,dt){ if(m.lastSi!==m.si){ m.lastSi=m.si; lage(m); }
      if(m.wob>0) m.wob=Math.max(0,m.wob-dt/500);
      if(m.si===2 && m.pruef && !m.fertig){ m.geprueft=Math.min(4,m.geprueft+dt/450); if(m.geprueft>=4){ m.zu=true; m.gut(m.d.kontrolleOk); } } },
    down:function(m,pt){ if(m.si<2){ var k=treffer(m,pt); if(k){ m.drag={k:k,ox:pt[0]-k.x,oy:pt[1]-k.y,x:k.x,y:k.y}; } return; }
      if(m.si===2 && m.nahe(pt,{x:500,y:800},260)) m.pruef=true; },
    move:function(m,pt){ if(m.drag){ m.drag.x=pt[0]-m.drag.ox; m.drag.y=pt[1]-m.drag.oy; } },
    up:function(m,pt){ var D=m.drag; m.drag=null; if(!D) return; var k=D.k, p=k.p, d=m.d, cy=D.y+k.h/2, cx=D.x+k.w/2;
      var r=rowAt(cy), inZone=cy>ZONE.y-40 && m.si===1;
      if(m.si===0){
        if(r<0) return;
        if(p.rows.indexOf(r)>=0 && k.teil.indexOf(r)<0){ k.teil.push(r); m.fill[r].push(p.col);
          if(k.teil.length===p.rows.length) k.fertig=true; else m.talk(d.nochZeile.replace('{n}',p.n));
          if(m.packs.every(function(q){return q.fertig;})) m.gut(d.sortOk); return; }
        m.wob=1; m.talk({i:d.falsch.replace('{n}',p.n).replace('{s}',p.s)},true); return; }
      if(m.si===1){
        if(inZone){ k.fertig=true; m.talk(p.ok); if(m.packs.every(function(q){return q.fertig;})) m.gut(d.neinOk); return; }
        if(r>=0){ m.wob=1; m.talk(p.x,true); } }
    },
    draw:function(m){ var g=m.g, d=m.d;
      var BM=m.hat('dosierer');   /* Bildmodus (02.01.2027): Holztisch, Dosierer und Plan als Bilder */
      if(!m.voll('szene')){ g.fillStyle='#eef7f5'; g.fillRect(0,0,1000,1000); }
      /* Dosierer */
      var sx=m.wob?Math.sin(m.demoT/30)*8*m.wob:0;
      g.save(); g.translate(sx,0);
      if(BM){ var SX=GW/478, SY=4*RH/298; g.drawImage(m.IM.dosierer, GX-38*SX, GY-62*SY, 520*SX, 368*SY); }
      else { g.fillStyle='#16B8A6'; m.rr(GX-14,GY-70,GW+28,4*RH+84,22); g.fill(); }
      g.direction=document.documentElement.dir==='rtl'?'rtl':'ltr'; g.textAlign='center'; g.textBaseline='middle';
      g.fillStyle='#fff'; g.font='bold 32px system-ui';
      for(var c=0;c<7;c++) g.fillText(d.tage[c],GX+COLW*c+COLW/2,BM?GY-46:GY-34,COLW-6);
      for(var r=0;r<4;r++){
        if(BM){ g.fillStyle='#ffffffe6'; m.rr(6,GY+RH*r+RH/2-24,GX-70,48,12); g.fill(); }
        g.fillStyle='#23272E'; g.font='bold 30px system-ui'; g.fillText(d.zeilen[r],BM?(GX-64)/2+6:GX/2+4,GY+RH*r+RH/2,BM?GX-84:GX-16);
        for(var c2=0;c2<7;c2++){ var x=GX+COLW*c2+5, y=GY+RH*r+5;
          if(!BM){ g.fillStyle=m.zu?'#d7f3ee':'#ffffffee'; m.rr(x,y,COLW-10,RH-10,12); g.fill(); }
          else if(m.zu){ g.fillStyle='#16B8A633'; m.rr(x,y,COLW-10,RH-10,12); g.fill(); }
          m.fill[r].forEach(function(col,i){ g.fillStyle=col; g.beginPath(); g.ellipse(x+24+(i%3)*30,y+30+Math.floor(i/3)*34,13,11,.4,0,7); g.fill(); });
          if(m.si===2 && m.geprueft>r+ (c2/7)){ g.strokeStyle='#0F7F72'; g.lineWidth=5; g.beginPath(); g.moveTo(x+COLW-46,y+RH-30); g.lineTo(x+COLW-36,y+RH-20); g.lineTo(x+COLW-20,y+RH-42); g.stroke(); } } }
      g.restore();
      /* Ziel «Nicht in den Dosierer» */
      if(m.si===1){ g.fillStyle='#fff3f3'; m.rr(ZONE.x,ZONE.y,ZONE.w,ZONE.h,22); g.fill(); g.strokeStyle='#E8192B'; g.lineWidth=5; g.setLineDash([16,12]); g.stroke(); g.setLineDash([]);
        g.fillStyle='#E8192B'; g.font='bold 44px system-ui'; g.direction=document.documentElement.dir==='rtl'?'rtl':'ltr'; g.textAlign='center'; g.fillText(d.zone,500,ZONE.y+ZONE.h/2,ZONE.w-40); }
      /* Plan zur Kontrolle */
      if(m.si===2){
        if(m.bild('plan',500,795,250)){ g.fillStyle='#0F5F59'; g.font='bold 28px system-ui'; g.textAlign='center'; g.direction=document.documentElement.dir==='rtl'?'rtl':'ltr'; g.fillText(d.plan,500,688,200); }
        else { g.fillStyle='#fff'; m.rr(330,640,340,300,18); g.fill(); g.strokeStyle='#5b6470'; g.lineWidth=4; g.stroke();
        g.fillStyle='#23272E'; g.font='bold 30px system-ui'; g.textAlign='center'; g.fillText(d.plan,500,680,300);
        g.fillStyle='#cfd6dc'; for(var i=0;i<6;i++) g.fillRect(360,720+i*34,280-(i%2)*60,14); } }
      /* Packungen */
      (m.packs||[]).forEach(function(k){ if(k.fertig || (m.drag&&m.drag.k===k)) return; packung(m,k,k.x,k.y,k.teil.length?0.75:1); });
      if(m.drag) packung(m,m.drag.k,m.drag.x,m.drag.y,0.95);
    },
    demo:function(m,k){
      if(m.si===2) return [500,790];
      var q=(m.packs||[]).filter(function(x){return !x.fertig;})[0]; if(!q) return null;
      var sx=q.x+q.w/2, sy=q.y+q.h/2, tx, ty;
      if(m.si===0){ var r=q.p.rows.filter(function(z){return q.teil.indexOf(z)<0;})[0]; tx=GX+GW/2; ty=GY+RH*r+RH/2; }
      else { tx=500; ty=ZONE.y+ZONE.h/2; }
      return [sx+(tx-sx)*k, sy+(ty-sy)*k];
    }
  };
})();

/* M05 · hv_39 · Vernebler mit Kochsalzlösung: füllen, zusammenbauen, inhalieren, reinigen.
   Vier Teile wie Ammars Entscheidung vom 27.12.2026. Einfach gehalten: tippen und ziehen.
   Zeichnung vorläufig; Bilder kommen mit dem gemeinsamen Bildauftrag aller Modelle.
   Bildregel wie M01: das Mundstück berührt die Lippen, nie im Mund. */
PC_MODELLE.vernebler = (function(){
  var GER={x:120,y:650,w:270,h:200}, KNOPF={x:255,y:715}, TOPF={x:560,y:640}, AMP={x:830,y:300}, GLAS={x:830,y:640},
      DECK={x:830,y:330}, MUND={x:830,y:620}, SCHL={x:450,y:800}, WASCH={x:800,y:300}, TUCH={x:800,y:700},
      KOPF={x:760,y:380}, ATEM_MIN=1400, ATEM_ZIEL=5;
  function nahe(p,q,r){ return Math.hypot(p[0]-q.x,p[1]-q.y)<r; }
  return {
    init:function(m){ m.amp=0; m.fuell=0; m.deck=false; m.mund=false; m.schlauch=false; m.an=false; m.atem=0; m.halt=0; m.zuege=0;
      m.nebel=[]; m.sauber=false; m.trocken=false; m.zieh=null; m.zp=null; m.wohin=null; },
    down:function(m,p){ var d=m.d;
      if(m.si===0){
        if(nahe(p,GLAS,120)){ m.talk(d.glasNein,true); return; }
        if(m.amp===0 && nahe(p,AMP,130)){ m.amp=1; m.talk(d.ampAuf); return; }
        if(m.amp===1 && nahe(p,AMP,130)){ m.zieh='amp'; m.zp=[p[0],p[1]]; } return; }
      if(m.si===1){
        if(!m.deck && nahe(p,DECK,120)){ m.zieh='deck'; m.zp=[p[0],p[1]]; return; }
        if(!m.mund && nahe(p,MUND,120)){ if(!m.deck){ m.talk(d.erstDeckel,true); return; } m.zieh='mund'; m.zp=[p[0],p[1]]; return; }
        if(m.deck && m.mund && !m.schlauch && nahe(p,SCHL,130)){ m.schlauch=true; m.gut(d.schlauchOk); } return; }
      if(m.si===2){
        if(!m.an){ if(nahe(p,KNOPF,110)){ m.an=true; m.talk(d.anOk); } else m.talk(d.erstAn,true); return; }
        m.halt=0; m.atem=1; return; }
      if(m.si===3){
        if(m.an){ if(nahe(p,KNOPF,110)){ m.an=false; m.talk(d.ausOk); } else m.talk(d.erstAus,true); return; }
        if(nahe(p,TOPF,170)){ m.zieh='topf'; m.zp=[p[0],p[1]]; } }
    },
    move:function(m,p){ if(m.zieh) m.zp=[p[0],p[1]]; },
    up:function(m,p){ var d=m.d, z=m.zieh; m.zieh=null;
      if(z==='amp'){ if(nahe(p,TOPF,150)){ m.amp=2; m.fuellt=true; } else m.talk(d.inDenTopf,true); }
      if(z==='deck'){ if(nahe(p,TOPF,170)){ m.deck=true; m.talk(d.deckOk); } }
      if(z==='mund'){ if(nahe(p,TOPF,170)){ m.mund=true; m.talk(d.mundOk); } }
      if(z==='topf'){
        if(nahe(p,WASCH,150)){ m.sauber=true; m.talk(d.spuelOk); }
        else if(nahe(p,TUCH,150)){ if(!m.sauber) m.talk(d.erstSpuelen,true); else { m.trocken=true; m.gut(d.trockenOk); } } }
      if(m.si===2 && m.atem===1){ m.atem=0;
        if(m.halt>=ATEM_MIN){ m.zuege++; if(m.zuege>=ATEM_ZIEL) m.gut(d.atemOk); else m.talk(d.atemGut); }
        else if(m.halt>120) m.talk(d.zuKurz,true); }
    },
    tick:function(m,dt){
      if(m.si===0 && m.fuellt && !m.fertig){ m.fuell=Math.min(1,m.fuell+dt/1400); if(m.fuell>=1){ m.fuellt=false; m.gut(m.d.fuellOk); } }
      if(m.si===2 && m.atem===1) m.halt+=dt;
      if(m.an && Math.random()<.5) m.nebel.push({t:0,s:Math.random()});
    },
    draw:function(m,dt){ var g=m.g, d=m.d, x, y;
      /* Bildmodus (02.01.2027): Raum, Geraet, Kopf, Becher, Teile, Becken und Tuch als Bilder; fehlt eines, bleibt die Zeichnung */
      function bf(k,x,y,w,flip,al){ var i=m.IM[k]; if(!i||!i.ok) return false; var h=w*i.naturalHeight/i.naturalWidth; g.save(); g.translate(x,y); if(flip) g.scale(-1,1); if(al!=null) g.globalAlpha=al; g.drawImage(i,-w/2,-h/2,w,h); g.restore(); return true; }
      if(!m.voll('szene')){ g.fillStyle='#e8f3f6'; g.fillRect(0,0,1000,1000); g.fillStyle='#E9C08C'; g.fillRect(0,860,1000,140); }
      /* Gerät (Kompressor) */
      if(!bf(m.an&&m.hat('kompAn')?'kompAn':'komp',GER.x+GER.w/2+10,GER.y+GER.h/2+10,GER.w+70)){
      g.fillStyle='#fff'; g.strokeStyle='#8aa3ad'; g.lineWidth=6; m.rr(GER.x,GER.y,GER.w,GER.h,26); g.fill(); g.stroke();
      g.fillStyle=m.an?'#16B8A6':'#E8192B'; g.beginPath(); g.arc(KNOPF.x,KNOPF.y,38,0,7); g.fill();
      g.strokeStyle='#fff'; g.lineWidth=6; g.beginPath(); g.arc(KNOPF.x,KNOPF.y,18,-1.1,4.25); g.moveTo(KNOPF.x,KNOPF.y-26); g.lineTo(KNOPF.x,KNOPF.y-6); g.stroke(); }
      var amKopf=(m.si===2);
      var tx=amKopf?KOPF.x-84-150:TOPF.x, ty=amKopf?KOPF.y+78+87:TOPF.y;   /* Mundstück-Ende genau an den Lippen */
      if(m.si===3 && m.zieh==='topf'){ tx=m.zp[0]; ty=m.zp[1]; }
      /* Schlauch */
      if(m.schlauch || m.si>1){ g.strokeStyle='#9fb6c0'; g.lineWidth=14; g.beginPath(); g.moveTo(GER.x+GER.w,GER.y+60); g.bezierCurveTo(GER.x+GER.w+120,GER.y+80,tx-80,ty+180,tx,ty+90); g.stroke(); }
      else { g.strokeStyle='#9fb6c0'; g.lineWidth=14; g.beginPath(); g.moveTo(GER.x+GER.w,GER.y+60); g.quadraticCurveTo(GER.x+GER.w+30,SCHL.y+20,SCHL.x,SCHL.y); g.stroke(); g.fillStyle='#7f98a3'; m.rr(SCHL.x-6,SCHL.y-14,30,28,8); g.fill();
        if(m.si===1 && m.deck && m.mund){ g.strokeStyle='#ffd34d'; g.lineWidth=5; g.setLineDash([10,8]); g.beginPath(); g.moveTo(SCHL.x,SCHL.y); g.lineTo(TOPF.x,TOPF.y+90); g.stroke(); g.setLineDash([]); } }
      /* Kopf im Profil (nur beim Inhalieren) */
      if(amKopf && bf(m.atem&&m.hat('kopfEin')?'kopfEin':'kopf',799,471,300)){}
      else if(amKopf){ g.fillStyle='#f2c7a0'; g.beginPath(); g.ellipse(KOPF.x+40,KOPF.y,130,160,0,0,7); g.fill();
        g.fillStyle='#e3b18a'; g.beginPath(); g.moveTo(KOPF.x-88,KOPF.y-10); g.lineTo(KOPF.x-108,KOPF.y+30); g.lineTo(KOPF.x-84,KOPF.y+34); g.fill();
        g.strokeStyle='#b8735a'; g.lineWidth=7; g.beginPath(); g.moveTo(KOPF.x-84,KOPF.y+78); g.lineTo(KOPF.x-60,KOPF.y+78); g.stroke();
        g.fillStyle='#6b4b3a'; g.beginPath(); g.ellipse(KOPF.x+60,KOPF.y-110,120,60,.2,0,7); g.fill();
        g.fillStyle='#f2c7a0'; g.fillRect(KOPF.x,KOPF.y+150,120,140); }
      /* Vernebler-Topf mit Teilen */
      g.save(); g.translate(tx,ty);
      var BB=m.hat('becher');
      if(!BB){ g.fillStyle='#ffffffdd'; g.strokeStyle='#8aa3ad'; g.lineWidth=6; g.beginPath(); g.moveTo(-70,-40); g.lineTo(70,-40); g.lineTo(50,90); g.lineTo(-50,90); g.closePath(); g.fill(); g.stroke(); }
      if(m.fuell>0){ var fh=80*m.fuell; g.fillStyle='#bfe6f5'; g.beginPath(); g.moveTo(-50+(1-m.fuell)*0,90-fh); g.lineTo(50,90-fh); g.lineTo(50,90); g.lineTo(-50,90); g.closePath(); g.fill(); }
      if(BB) bf('becher',0,22,150,false,.92);
      g.strokeStyle='#16B8A6'; g.lineWidth=4; g.setLineDash([8,6]); if(m.si===0){ g.beginPath(); g.moveTo(-62,10); g.lineTo(62,10); g.stroke(); } g.setLineDash([]);
      if(m.deck || m.si>1){ if(!bf('deckel',0,-60,170)){ g.fillStyle='#d0e7ef'; m.rr(-76,-80,152,44,14); g.fill(); g.stroke(); } }
      if(m.mund || m.si>1){ if(!bf('mund',86,-90,150,true)){ g.fillStyle='#e6eef2'; m.rr(30,-110,120,46,18); g.fill(); g.stroke(); } }  /* Mundstück nach rechts: berührt im Teil 3 die Lippen, nie im Mund */
      g.restore();
      /* Nebel */
      m.nebel=m.nebel.filter(function(q){ return (q.t+=dt)<900; });
      m.nebel.forEach(function(q){ g.fillStyle='rgba(255,255,255,'+(.8-q.t/1200)+')'; g.beginPath();
        var ein=(m.si===2&&m.atem); g.arc(tx+140+(ein?q.t*.02:-q.t*.05)+q.s*10, ty-87-(ein?0:q.t*.12), ein?10:14+q.t*.03,0,7); g.fill(); });
      /* Teil 1: Ampulle und Glas */
      if(m.si===0){
        if(m.amp<2 && bf(m.amp===0?'amp':'ampAuf', m.zieh==='amp'?m.zp[0]:AMP.x, (m.zieh==='amp'?m.zp[1]:AMP.y)-10, m.amp===0?56:68)){ var yy=(m.zieh==='amp'?m.zp[1]:AMP.y); g.fillStyle='#ffffffe6'; m.rr((m.zieh==='amp'?m.zp[0]:AMP.x)-46,yy-10,92,34,10); g.fill(); g.fillStyle='#23272E'; g.font='bold 24px system-ui'; g.textAlign='center'; g.direction='ltr'; g.fillText('NaCl 0,9 %',(m.zieh==='amp'?m.zp[0]:AMP.x),yy+15,88); }
        else if(m.amp<2){ x=m.zieh==='amp'?m.zp[0]:AMP.x; y=m.zieh==='amp'?m.zp[1]:AMP.y;
          g.fillStyle='#fff'; g.strokeStyle='#8aa3ad'; g.lineWidth=5; m.rr(x-34,y-70,68,150,18); g.fill(); g.stroke();
          if(m.amp===0){ g.fillStyle='#fff'; m.rr(x-22,y-112,44,46,10); g.fill(); g.stroke(); }
          g.fillStyle='#bfe6f5'; m.rr(x-26,y-10,52,82,12); g.fill();
          g.fillStyle='#23272E'; g.font='bold 26px system-ui'; g.textAlign='center'; g.direction='ltr'; g.fillText('0,9 %',x,y-26); }
        g.fillStyle='#ffffffaa'; g.strokeStyle='#8aa3ad'; g.lineWidth=5; g.beginPath(); g.moveTo(GLAS.x-60,GLAS.y-80); g.lineTo(GLAS.x+60,GLAS.y-80); g.lineTo(GLAS.x+46,GLAS.y+90); g.lineTo(GLAS.x-46,GLAS.y+90); g.closePath(); g.fill(); g.stroke();
        g.fillStyle='#cfeaf7'; g.fillRect(GLAS.x-50,GLAS.y,100,88); }
      /* Teil 2: lose Teile */
      if(m.si===1){
        if(!m.deck && bf('deckel', m.zieh==='deck'?m.zp[0]:DECK.x, m.zieh==='deck'?m.zp[1]:DECK.y, 170)){}
        else if(!m.deck){ x=m.zieh==='deck'?m.zp[0]:DECK.x; y=m.zieh==='deck'?m.zp[1]:DECK.y; g.fillStyle='#d0e7ef'; g.strokeStyle='#8aa3ad'; g.lineWidth=6; m.rr(x-76,y-22,152,44,14); g.fill(); g.stroke(); }
        if(!m.mund && bf('mund', m.zieh==='mund'?m.zp[0]:MUND.x, m.zieh==='mund'?m.zp[1]:MUND.y, 160, true)){}
        else if(!m.mund){ x=m.zieh==='mund'?m.zp[0]:MUND.x; y=m.zieh==='mund'?m.zp[1]:MUND.y; g.fillStyle='#e6eef2'; g.strokeStyle='#8aa3ad'; g.lineWidth=6; m.rr(x-60,y-23,120,46,18); g.fill(); g.stroke(); } }
      /* Teil 3: Atemleiste */
      if(m.si===2){ var k=Math.min(1,m.halt/ATEM_MIN); g.fillStyle='#fff'; m.rr(80,90,520,60,30); g.fill();
        g.fillStyle=k>=1?'#16B8A6':'#ffd34d'; m.rr(86,96,508*(m.atem?k:0),48,24); g.fill();
        g.fillStyle='#23272E'; g.font='bold 34px system-ui'; g.textAlign='center'; g.direction='ltr'; g.fillText(m.zuege+' / '+ATEM_ZIEL,700,135); }
      /* Teil 4: Waschbecken und Tuch */
      if(m.si===3 && m.hat('wasch')){ bf('wasch',WASCH.x,WASCH.y-40,250);
        if(m.sauber){ g.fillStyle='#7fc6e6'; for(var i2=0;i2<5;i2++){ g.beginPath(); g.arc(WASCH.x-40+i2*20,WASCH.y-20,6,0,7); g.fill(); } }
        bf('tuch',TUCH.x,TUCH.y,240); }
      else if(m.si===3){ g.fillStyle='#cfd8dc'; m.rr(WASCH.x-120,WASCH.y-50,240,110,30); g.fill(); g.fillStyle='#b0bec5'; g.fillRect(WASCH.x-12,WASCH.y-130,24,80);
        if(m.sauber){ g.fillStyle='#7fc6e6'; for(var i=0;i<5;i++){ g.beginPath(); g.arc(WASCH.x-40+i*20,WASCH.y-20,6,0,7); g.fill(); } }
        g.fillStyle='#ffd9e0'; m.rr(TUCH.x-130,TUCH.y-40,260,90,12); g.fill(); g.strokeStyle='#f3b6c3'; g.lineWidth=4; for(var j=-100;j<=100;j+=40){ g.beginPath(); g.moveTo(TUCH.x+j,TUCH.y-40); g.lineTo(TUCH.x+j,TUCH.y+50); g.stroke(); } }
    },
    demo:function(m,k){
      if(m.si===0){ if(m.amp===0) return [AMP.x,AMP.y]; if(m.amp===1) return [AMP.x+(TOPF.x-AMP.x)*k,AMP.y+(TOPF.y-AMP.y)*k]; return null; }
      if(m.si===1){ if(!m.deck) return [DECK.x+(TOPF.x-DECK.x)*k,DECK.y+(TOPF.y-60-DECK.y)*k]; if(!m.mund) return [MUND.x+(TOPF.x-MUND.x)*k,MUND.y+(TOPF.y-90-MUND.y)*k]; return [SCHL.x,SCHL.y]; }
      if(m.si===2){ if(!m.an) return [KNOPF.x,KNOPF.y]; return [500,500]; }
      if(!m.an){ if(!m.sauber) return [TOPF.x+(WASCH.x-TOPF.x)*k,TOPF.y+(WASCH.y-TOPF.y)*k]; return [TOPF.x+(TUCH.x-TOPF.x)*k,TOPF.y+(TUCH.y-TOPF.y)*k]; }
      return [KNOPF.x,KNOPF.y];
    }
  };
})();

/* M06 · team_01 «Streit am HV-Tisch» · Karte statt Uhr-Knöpfe (Teil 1 «explosion»).
   Ammars Entscheidung 27.12.2026: kleine Karte von oben, 10 Sekunden, man zieht Personen.
   Die drei Wege sind genau die abgenommenen Optionen a/b/c des Schritts; Texte, Punkte und
   Ergebnis bleiben unverändert und werden im Team-Motor wie bisher mit folge() gezeigt:
     a (grün, 10): mich zum zweiten Tisch ziehen.
     b (gelb, 5):  Emre oder Michael nach hinten (Tür zum Lager) ziehen.
     c (rot, 0):   auf meinen eigenen Kunden tippen (weitermachen) oder die Zeit läuft ab.
   Aufruf: pcKarte(host, cfg, fertig) · cfg = {sek, namen:{ich,emre,michael,herr,kunde}, say, ziel:{a,b,c}}
   fertig(id, zeitAus) · Rückgabe: stop(). Personen vorläufig gezeichnet, später aus den Lauf-Blättern. */
function pcKarte(host, cfg, fertig){
  if(!document.getElementById('kaCss')){ var st=document.createElement('style'); st.id='kaCss';
    st.textContent='.ka{display:flex;flex-direction:column;gap:8px}.ka-say{font-size:15px;font-weight:700;line-height:1.35;margin:0}'+
    '.ka-box{position:relative;width:min(100%,calc(100dvh - 330px),520px);min-width:min(100%,230px);aspect-ratio:1;margin:0 auto;border-radius:20px;overflow:hidden;box-shadow:0 6px 0 #0c5e5822}'+
    '.ka-box canvas{width:100%;height:100%;display:block;touch-action:none;cursor:grab}';
    document.head.appendChild(st); }
  host.innerHTML='<div class="ka"><p class="ka-say"></p><div class="ka-box"><canvas width="1000" height="1000" role="img"></canvas></div></div>';
  host.querySelector('.ka-say').textContent=cfg.say||'';
  var cv=host.querySelector('canvas'), g=cv.getContext('2d'), N=cfg.namen, RTL=document.documentElement.dir==='rtl';
  cv.setAttribute('aria-label', cfg.say||'');
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var T1={x:300,y:300}, T2={x:660,y:300}, TUER={x:110,y:110}, LAGER={x:870,y:150};
  var P={ ich:{x:300,y:300,c:'#ffffff',r:'#E8192B'}, emre:{x:660,y:300,c:'#ffffff',r:'#2f6fb3'}, michael:{x:860,y:210,c:'#ffffff',r:'#16B8A6'},
          kunde:{x:300,y:540,c:'#c9b48a'}, herr:{x:660,y:540,c:'#9aa7b0'} };
  var Q=[[470,690],[470,780],[560,860],[650,900]];          /* Schlange bis zur Tür */
  /* Bildmodus (02.01.2027): Karte und Personen-Marken aus cfg.bilder; fehlt eines, bleibt die Zeichnung */
  var IMG={}; Object.keys(cfg.bilder||{}).forEach(function(k){ var i=new Image(); i.onload=function(){ i.ok=1; }; i.src=cfg.bilder[k]; IMG[k]=i; });
  function hat(k){ return IMG[k]&&IMG[k].ok; }
  var drag=null, off=[0,0], t0=null, sek=cfg.sek||10, ende=false, gewaehlt=null, anim=0, raf=0, last=0, zeit=0;
  function nahe(a,b,r){ return Math.hypot(a.x-b.x,a.y-b.y)<r; }
  function pos(e){ var r=cv.getBoundingClientRect(); return {x:(e.clientX-r.left)/r.width*1000,y:(e.clientY-r.top)/r.height*1000}; }
  function heim(id){ return {ich:{x:300,y:300},emre:{x:660,y:300},michael:{x:860,y:210}}[id]; }
  function waehle(id, aus){ if(gewaehlt) return; gewaehlt=id; anim=0; drag=null;
    var ziel={ a:{ich:T2,emre:T1,michael:{x:480,y:300}}, b:{emre:TUER,michael:{x:TUER.x+90,y:TUER.y+40}}, c:{} }[id];
    P._ziel=ziel; setTimeout(function(){ if(!ende){ stop(); fertig(id, !!aus); } }, calm?300:1300); }
  function down(e){ if(gewaehlt||ende) return; try{cv.setPointerCapture(e.pointerId)}catch(_){} e.preventDefault(); var p=pos(e);
    if(t0===null) t0=0;
    ['ich','emre','michael'].some(function(id){ if(nahe(p,P[id],80)){ drag=id; off=[P[id].x-p.x,P[id].y-p.y]; return true; } });
    if(!drag && nahe(p,P.kunde,85)) waehle('c'); }
  function move(e){ if(!drag) return; var p=pos(e); P[drag].x=Math.max(40,Math.min(960,p.x+off[0])); P[drag].y=Math.max(40,Math.min(960,p.y+off[1])); }
  function up(){ if(!drag) return; var id=drag; drag=null;
    if(id==='ich' && nahe(P.ich,T2,110)){ waehle('a'); return; }
    if(id==='ich' && nahe(P.ich,P.kunde,110)){ var h=heim('ich'); P.ich.x=h.x; P.ich.y=h.y; waehle('c'); return; }
    if((id==='emre'||id==='michael') && nahe(P[id],TUER,130)){ waehle('b'); return; }
    var h2=heim(id); P[id].x=h2.x; P[id].y=h2.y; }
  cv.addEventListener('pointerdown',down); cv.addEventListener('pointermove',move); cv.addEventListener('pointerup',up); cv.addEventListener('pointercancel',up);

  function figur(p,name,hi,bild){ g.save(); g.translate(p.x,p.y);
    if(hi){ g.strokeStyle='#ffd34d'; g.lineWidth=10; g.beginPath(); g.arc(0,0,66,0,7); g.stroke(); }
    if(bild && hat(bild)){ g.fillStyle='#0003'; g.beginPath(); g.ellipse(5,10,58,54,0,0,7); g.fill(); g.drawImage(IMG[bild],-62,-62,124,124);
      g.font='bold 30px system-ui,Tajawal'; g.textAlign='center'; g.textBaseline='top'; g.direction=RTL?'rtl':'ltr';
      var s1=30; while(g.measureText(name).width>190&&s1>18){ s1--; g.font='bold '+s1+'px system-ui,Tajawal'; }
      var w1=g.measureText(name).width+16; g.fillStyle='#ffffffe6'; g.fillRect(-w1/2,62,w1,s1+8); g.fillStyle='#23272E'; g.fillText(name,0,66); g.restore(); return; }
    g.fillStyle='#0002'; g.beginPath(); g.ellipse(6,10,50,46,0,0,7); g.fill();
    g.fillStyle=p.c; g.strokeStyle='#8aa3ad'; g.lineWidth=5; g.beginPath(); g.ellipse(0,0,50,44,0,0,7); g.fill(); g.stroke();
    if(p.r){ g.fillStyle=p.r; g.fillRect(-6,-10,12,40); }
    g.fillStyle='#e8c09a'; g.beginPath(); g.arc(0,-6,24,0,7); g.fill();
    g.fillStyle='#23272E'; g.font='bold 30px system-ui,Tajawal'; g.textAlign='center'; g.textBaseline='top'; g.direction=RTL?'rtl':'ltr';
    var s=30; while(g.measureText(name).width>190&&s>18){ s--; g.font='bold '+s+'px system-ui,Tajawal'; }
    g.fillStyle='#ffffffd9'; var w=g.measureText(name).width+16; g.fillRect(-w/2,52,w,s+8); g.fillStyle='#23272E'; g.fillText(name,0,56); g.restore(); }
  function tick(now){ if(ende) return; if(!cv.isConnected){ stop(); return; }
    var dt=Math.min(50,now-last||16); last=now; zeit+=dt; if(t0!==null||true) t0=(t0||0)+(gewaehlt?0:dt);
    if(!gewaehlt && t0>=sek*1000) waehle(cfg.ziel&&cfg.ziel.aus||'c', true);
    /* Animation zum Ergebnis */
    if(gewaehlt && P._ziel){ anim=Math.min(1,anim+dt/900); for(var id in P._ziel){ var z=P._ziel[id]; P[id].x+=(z.x-P[id].x)*.15; P[id].y+=(z.y-P[id].y)*.15; }
      if(gewaehlt==='c'){ P.herr.y+=dt*.25; } }
    /* Boden */
    var KB=hat('karte');
    if(KB) g.drawImage(IMG.karte,0,0,1000,1000); else { g.fillStyle='#efe7dc'; g.fillRect(0,0,1000,1000);
    g.fillStyle='#d9cdbb'; g.fillRect(0,0,1000,250);                       /* hinter dem Tresen */
    g.fillStyle='#c6a77f'; for(var i=0;i<4;i++) g.fillRect(760+ (i%2)*70,90+Math.floor(i/2)*60,60,50);   /* Lieferung */
    g.fillStyle='#8d6e63'; g.fillRect(40,40,140,30); g.fillStyle='#6d4c41'; g.fillRect(TUER.x-60,TUER.y-50,120,22);  /* Tür nach hinten */
    g.fillStyle='#b98a5e'; g.fillRect(120,380,760,70); g.fillStyle='#d7b48a'; g.fillRect(120,380,760,14);   /* Tresen */
    g.fillStyle='#cfd8dc'; g.fillRect(380,960,240,40); }                    /* Eingangstür */
    if(N.tuer){ g.font='bold 26px system-ui,Tajawal'; g.textAlign='center'; g.textBaseline='top'; g.direction=RTL?'rtl':'ltr'; var tw=g.measureText(N.tuer).width+14; g.fillStyle='#ffffffd9'; g.fillRect(TUER.x-tw/2,TUER.y-24,tw,34); g.fillStyle='#5d4037'; g.fillText(N.tuer,TUER.x,TUER.y-20); }
    if(KB) [T1,T2].forEach(function(t,k){ g.fillStyle='#ffffffd9'; g.fillRect(t.x-44,455,88,34); g.fillStyle='#23272E'; g.font='bold 24px system-ui'; g.textAlign='center'; g.textBaseline='middle'; g.direction='ltr'; g.fillText('HV '+(k+1),t.x,472); });
    else [T1,T2].forEach(function(t,k){ g.fillStyle='#ffffff'; g.fillRect(t.x-55,392,110,46); g.fillStyle='#23272E'; g.font='bold 26px system-ui'; g.textAlign='center'; g.textBaseline='middle'; g.direction='ltr'; g.fillText('HV '+(k+1),t.x,415); });
    /* Ziele beim Ziehen */
    if(drag==='ich'){ g.strokeStyle='#16B8A6'; g.setLineDash([16,10]); g.lineWidth=7; g.beginPath(); g.arc(T2.x,T2.y,95,0,7); g.stroke(); g.setLineDash([]); }
    if(drag==='emre'||drag==='michael'){ g.strokeStyle='#16B8A6'; g.setLineDash([16,10]); g.lineWidth=7; g.beginPath(); g.arc(TUER.x,TUER.y+20,110,0,7); g.stroke(); g.setLineDash([]); }
    /* Schlange */
    if(hat('wartend')) Q.forEach(function(q){ g.drawImage(IMG.wartend,q[0]-42,q[1]-42,84,84); });
    else Q.forEach(function(q){ g.fillStyle='#b0bec5'; g.beginPath(); g.ellipse(q[0],q[1],34,30,0,0,7); g.fill(); g.fillStyle='#e8c09a'; g.beginPath(); g.arc(q[0],q[1]-4,16,0,7); g.fill(); });
    /* Kunden */
    figur(P.kunde,N.kunde,false,'kunde');
    if(hat('herr')) figur(P.herr,N.herr,false,'herr'); else { figur(P.herr,N.herr,false); g.strokeStyle='#5d4037'; g.lineWidth=8; g.beginPath(); g.moveTo(P.herr.x+44,P.herr.y-30); g.lineTo(P.herr.x+60,P.herr.y+40); g.stroke(); }   /* Stock */
    /* Team */
    figur(P.michael,N.michael,!gewaehlt&&!drag,'michael'); figur(P.emre,N.emre,!gewaehlt&&!drag,'emre'); figur(P.ich,N.ich,!gewaehlt&&!drag,'ich');
    /* Streit: Blitz zwischen Emre und Michael */
    if(!gewaehlt || gewaehlt==='c'){ var k=calm?1:(.5+.5*Math.sin(zeit/120)); g.save(); g.globalAlpha=.4+.6*k; g.fillStyle='#E8192B';
      var mx=(P.emre.x+P.michael.x)/2, my=(P.emre.y+P.michael.y)/2-60; g.beginPath(); g.moveTo(mx-10,my-40); g.lineTo(mx+18,my-6); g.lineTo(mx,my-4); g.lineTo(mx+12,my+34); g.lineTo(mx-18,my); g.lineTo(mx,my-2); g.closePath(); g.fill(); g.restore(); }
    /* Uhr: 10 Sekunden */
    var rest=Math.max(0,1-t0/(sek*1000)); g.fillStyle='#ffffffdd'; g.fillRect(220,465,560,34); g.fillStyle=rest<.3?'#E8192B':'#ffd34d'; g.fillRect(226,471,548*rest,22);
    raf=requestAnimationFrame(tick); }
  function stop(){ if(ende) return; ende=true; cancelAnimationFrame(raf);
    cv.removeEventListener('pointerdown',down); cv.removeEventListener('pointermove',move); cv.removeEventListener('pointerup',up); cv.removeEventListener('pointercancel',up);
    if(window.__pcMechStop===stop) window.__pcMechStop=null; }
  window.__pcMechStop=stop;
  raf=requestAnimationFrame(tick);
  return stop;
}

/* M07 · team_05 «Die Quote» · Monatssimulator (Ammars Entscheidung 27.12.2026).
   Drei Regler (Verkaufsdruck, Beratungszeit, Rückhalt im Team), vier Wochen laufen,
   vier Anzeigen (Umsatz, Vertrauen der Kunden, Beschwerden, Stimmung im Team).
   Die Zahlen sind veranschaulichend und werden so beschriftet. Die Formeln stehen in cfg.modell,
   damit HV-Tisch sie festlegen kann; die hier gesetzten Werte sind ein Vorschlag von Technik.
   Kein Scheitern: man stellt neu ein und lässt den Monat noch einmal laufen. Punkte erst,
   wenn alle vier Anzeigen im grünen Bereich sind. Aufruf: pcMonat(host,cfg,fertig) · fertig(punkte). */
function pcMonat(host, cfg, fertig){
  if(!document.getElementById('moCss')){ var st=document.createElement('style'); st.id='moCss';
    st.textContent='.mo{display:flex;flex-direction:column;gap:10px}.mo-say{font-size:15px;font-weight:700;line-height:1.35;margin:0}'+
    '.mo-reg{display:grid;gap:8px;background:#F4F1EC;border:1px solid #E2DCD2;border-radius:14px;padding:10px 12px}'+
    '.mo-reg label{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 8px;font-size:14px;font-weight:700}'+
    '.mo-reg input{grid-column:1/-1;width:100%;accent-color:#E8192B;height:28px}.mo-reg small{font-weight:400;color:#5b6470;grid-column:1/-1}'+
    '.mo-los{background:#16B8A6;color:#05302c;border:0;border-radius:12px;min-height:46px;font:inherit;font-weight:700;cursor:pointer}.mo-los:disabled{opacity:.5}'+
    '.mo-woche{font-size:13px;font-weight:700;color:#5b6470;text-align:center;min-height:1.4em}'+
    '.mo-anz{display:grid;gap:8px}.mo-a{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:3px 8px;font-size:14px;font-weight:700}'+
    '.mo-a .bar{grid-column:1/-1;height:14px;border-radius:7px;background:#E2DCD2;position:relative;overflow:hidden}'+
    '.mo-a .bar i{position:absolute;inset-block:0;inset-inline-start:0;background:#ffd34d;border-radius:7px;transition:width .35s}'+
    '.mo-a.gut .bar i{background:#16B8A6}.mo-a.schlecht .bar i{background:#E8192B}.mo-a .bar b{position:absolute;inset-block:0;width:3px;background:#23272E66}'+
    '.mo-talk{min-height:54px;background:#F4F1EC;border:1px solid #E2DCD2;border-radius:14px;padding:8px 12px;font-size:14px;line-height:1.45}.mo-talk.bad{background:#ffe1e2;border-color:#f3b6ba}'+
    '.mo-hin{font-size:12px;color:#5b6470;margin:0}@media(prefers-reduced-motion:reduce){.mo-a .bar i{transition:none}}';
    document.head.appendChild(st); }
  var X=cfg.txt, M=cfg.modell, ende=false, timer=0, laeuft=false;
  host.innerHTML='<div class="mo"><p class="mo-say"></p><div class="mo-reg"></div><button type="button" class="mo-los"></button>'+
    '<div class="mo-woche" aria-live="polite"></div><div class="mo-anz"></div><div class="mo-talk"></div><p class="mo-hin"></p></div>';
  var Q=function(s){ return host.querySelector(s); };
  Q('.mo-say').textContent=X.say; Q('.mo-los').textContent=X.los; Q('.mo-hin').textContent=X.zahlenHinweis; Q('.mo-talk').textContent=X.hello;
  var R={};
  M.regler.forEach(function(r){ var l=document.createElement('label'); l.innerHTML='<span>'+X.regler[r.id][0]+'</span><output dir="ltr"></output><input type="range" min="0" max="10" step="1"><small>'+X.regler[r.id][1]+'</small>';
    var inp=l.querySelector('input'), out=l.querySelector('output'); inp.value=Math.round(r.start*10); out.textContent=inp.value+' / 10';
    inp.addEventListener('input',function(){ out.textContent=inp.value+' / 10'; }); R[r.id]=inp; Q('.mo-reg').appendChild(l); });
  var A={};
  M.anzeigen.forEach(function(a){ var d=document.createElement('div'); d.className='mo-a'; d.innerHTML='<span>'+X.anzeigen[a.id]+'</span><bdi dir="ltr" class="wert">–</bdi><div class="bar"><i style="width:0"></i><b></b></div>';
    var mark=d.querySelector('b'); mark.style.insetInlineStart=(a.grenze/a.max*100)+'%'; A[a.id]=d; Q('.mo-anz').appendChild(d); });
  function zeige(z, schluss){ M.anzeigen.forEach(function(a){ var d=A[a.id], v=z[a.id];
    d.querySelector('.wert').textContent=(a.id==='umsatz'? Math.round(v)+' %' : Math.round(v)+(a.id==='beschwerden'?'':' / 100'));
    d.querySelector('i').style.width=Math.max(0,Math.min(100,v/a.max*100))+'%';
    var gut=a.weniger? v<=a.grenze : v>=a.grenze; d.className='mo-a'+(schluss?(gut?' gut':' schlecht'):''); }); }
  function rechne(D,Z,T){ var z={umsatz:100, vertrauen:70, beschwerden:0, stimmung:70}, wochen=[];
    for(var w=0;w<4;w++){
      z.vertrauen=Math.max(0,Math.min(100,z.vertrauen+M.f.vZ*Z-M.f.vD*D+M.f.vT*T-M.f.v0));
      z.stimmung=Math.max(0,Math.min(100,z.stimmung+M.f.sT*T-M.f.sD*D+M.f.sZ*Z-M.f.s0));
      z.beschwerden+=Math.max(0,Math.round(M.f.b0+M.f.bD*D-M.f.bZ*Z));
      z.umsatz+=M.f.uD*D+M.f.uV*(z.vertrauen-60);
      wochen.push({umsatz:z.umsatz,vertrauen:z.vertrauen,beschwerden:z.beschwerden,stimmung:z.stimmung}); }
    return wochen; }
  function los(){ if(laeuft||ende) return; laeuft=true; Q('.mo-los').disabled=true; Object.keys(R).forEach(function(k){ R[k].disabled=true; });
    var wo=rechne(R.druck.value/10, R.zeit.value/10, R.team.value/10), i=0; Q('.mo-talk').className='mo-talk'; Q('.mo-talk').textContent='';
    (function schritt(){ if(ende) return; zeige(wo[i], i===3); Q('.mo-woche').textContent=X.woche.replace('{n}',i+1);
      if(i<3){ i++; timer=setTimeout(schritt, cfg.calm?150:900); return; }
      laeuft=false; Q('.mo-los').disabled=false; Q('.mo-los').textContent=X.nochmal; Object.keys(R).forEach(function(k){ R[k].disabled=false; });
      var z=wo[3], fehl=M.anzeigen.filter(function(a){ return a.weniger? z[a.id]>a.grenze : z[a.id]<a.grenze; });
      if(!fehl.length){ Q('.mo-talk').textContent=X.geschafft; timer=setTimeout(function(){ if(!ende){ stop(); fertig(cfg.p); } }, cfg.calm?300:2200); }
      else { Q('.mo-talk').className='mo-talk bad'; Q('.mo-talk').innerHTML=fehl.map(function(a){ return '<p style="margin:0 0 4px">'+X.warum[a.id]+'</p>'; }).join(''); } })(); }
  Q('.mo-los').addEventListener('click',los);
  function stop(){ if(ende) return; ende=true; clearTimeout(timer); if(window.__pcMechStop===stop) window.__pcMechStop=null; }
  window.__pcMechStop=stop;
  zeige({umsatz:100,vertrauen:70,beschwerden:0,stimmung:70}, false);
  return stop;
}

if(typeof Mech!=='undefined') Mech.modell=pcModell;
window.pcKarte=pcKarte; window.pcMonat=pcMonat;
