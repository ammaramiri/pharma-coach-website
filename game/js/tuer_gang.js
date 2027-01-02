/* =====================================================================
   Pharma-Coach · tuer_gang.js · Raumwechsel durch die Tuer (Ammar 02.01.2027)
   Ablauf: er geht zur Tuer, sie oeffnet sich, er tritt in den Flur, das Bild
   faehrt ihm nach, der Flur fuellt die Buehne, dann tritt er im neuen Raum
   aus der Tuer und sie schliesst sich. Ein Tipp ueberspringt alles.
   Alles wird auf EINE Zeichenflaeche ueber der Buehne gemalt (Karte,
   Tuerbild, Figur, Flur). Darunter bleibt der Raum unveraendert.
   Fehlt ein Bild oder ist Bewegung reduziert, wechselt der Raum wie bisher.
   Bilder: assets/maps/tuer_<raum>_<1_zu|2_halb|3_offen>_v001.webp, tuer_flur_v001.webp
===================================================================== */
(function(){
var KW=941, KH=1672, TW=176, TH=264;             /* Karte und Tuerausschnitt in Kartenpixeln */
/* x,y: linke obere Ecke des Ausschnitts. o: Oeffnung, f: ferne Flurtuer
   (Rahmen), beide als Anteil des Ausschnitts, gemessen am Bild 3_offen. */
function R(x,y,o,f){ var q=function(a){ return [x+a[0]/320*TW, y+a[1]/480*TH, x+a[2]/320*TW, y+a[3]/480*TH]; }; return {x:x,y:y,o:q(o),f:q(f)}; }
var T={
  offizin: R(433,30,[85,89,228,369],[131,143,192,251]),
  buero:   R(402,6,[61,52,255,381],[125,116,205,244]),
  kueche:  R(412,14,[68,62,244,389],[125,126,198,253]),
  rezeptur:R(408,8,[73,58,244,369],[129,119,201,240])
};
var FW=1024, FH=1536, FT=[323,299,697,866], HOR=560;   /* Flurbild: ferne Tuer, Horizont */
/* Lage des Flurbilds in der Karte, so dass die ferne Tuer deckungsgleich liegt */
Object.keys(T).forEach(function(k){ var t=T[k], sx=(t.f[2]-t.f[0])/(FT[2]-FT[0]), sy=(t.f[3]-t.f[1])/(FT[3]-FT[1]);
  t.r=[t.f[0]-FT[0]*sx, t.f[1]-FT[1]*sy, FW*sx, FH*sy]; });
var B={}, geladen=false, lauf=null;
function bild(src){ if(!B[src]){ var im=new Image(); im.decoding='async'; im.src=src; if(im.decode) im.decode().catch(function(){}); B[src]=im; } return B[src]; }
function tb(raum,s){ return bild('assets/maps/tuer_'+raum+'_'+s+'_v001.webp'); }
function da(im){ return im && im.complete && im.naturalWidth>0; }
function laden(){ if(geladen) return; geladen=true;
  if(navigator.connection && navigator.connection.saveData) return;
  bild('assets/maps/tuer_flur_v001.webp');
  Object.keys(T).forEach(function(r){ ['1_zu','2_halb','3_offen'].forEach(function(s){ tb(r,s); }); bild(ROOMS[r].img); }); }
function bereit(a,b){ return [a,b].every(function(r){ return T[r] && da(bild(ROOMS[r].img)) && ['1_zu','2_halb','3_offen'].every(function(s){ return da(tb(r,s)); }); }) && da(bild('assets/maps/tuer_flur_v001.webp')); }
function ruhig(){ return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }
var kl=function(v){ return v<0?0:v>1?1:v; }, io=function(x){ x=kl(x); return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2; }, sm=function(x){ x=kl(x); return x*x*(3-2*x); }, mi=function(a,b,k){ return a+(b-a)*k; };
function zeit(t,a,b){ return kl((t-a)/(b-a)); }

/* Leises Tuergeraeusch: Klinke, dann Zufallen */
var ac=null;
function klack(tief){ if(typeof state!=='undefined' && state.muted) return;
  try{ ac=ac||new (window.AudioContext||window.webkitAudioContext)(); var n=ac.sampleRate*.09|0, b=ac.createBuffer(1,n,ac.sampleRate), d=b.getChannelData(0);
    for(var i=0;i<n;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/n,5);
    var s=ac.createBufferSource(), f=ac.createBiquadFilter(), g=ac.createGain(); s.buffer=b; f.type='lowpass'; f.frequency.value=tief?420:1500; g.gain.value=tief?.34:.13;
    s.connect(f); f.connect(g); g.connect(ac.destination); s.start(); }catch(e){} }

/* Was im Raum vor der Karte steht (Kunden, Stuhl, Tasse), einmal abgemalt */
function abmalen(dpr){ var st=document.getElementById('wStage'), s=st.getBoundingClientRect(), c=document.createElement('canvas');
  c.width=Math.round(s.width*dpr); c.height=Math.round(s.height*dpr); var g=c.getContext('2d'); g.scale(dpr,dpr);
  [].slice.call(st.querySelectorAll('img,canvas')).forEach(function(e){
    if(e.id==='wMap'||e.id==='wChar'||e.id==='pcTuerFx'||!e.getClientRects().length) return;
    if(e.tagName==='IMG' && !da(e)) return; if(e.tagName==='CANVAS' && !e.width) return;
    var r=e.getBoundingClientRect(); if(!r.width) return;
    var m=e.parentNode && e.parentNode.style && /scaleX\(-1\)/.test(e.parentNode.style.transform||'');
    try{ g.save(); g.translate(r.left-s.left,r.top-s.top); if(m){ g.translate(r.width,0); g.scale(-1,1); } g.drawImage(e,0,0,r.width,r.height); g.restore(); }catch(x){ g.restore(); }
  });
  return c; }

/* Figur mit den Fuessen auf (x,y), Hoehe h, in Bildschirmpunkten */
function figur(g,x,y,h,dir,ph,a){ var at=PHAR_ATLAS[dir]; if(!at||!at.ready||a<=0) return;
  var f=at.frames[ph<0?0:1+(Math.floor(ph)%8)], k=h/f[3];
  g.save(); g.globalAlpha*=a; g.fillStyle='rgba(0,0,0,.22)'; g.beginPath(); g.ellipse(x,y-h*.008,h*.15,h*.035,0,0,7); g.fill();
  g.drawImage(at.image,f[0],f[1],f[2],f[3],x-(f[4]-f[0])*k,y-h,f[2]*k,h); g.restore(); }

/* Kamera: gerade Fahrt auf die Oeffnung zu. z 0 = ganzer Raum, 1 = Flur fuellt die Buehne */
function kamera(t,z,L){ var dx=L.dw/KW, dy=L.dh/KH, r=t.r, ziel=L.sh/(r[3]*dy), s=Math.exp(Math.log(ziel)*z);
  var cx=L.ox+(r[0]+r[2]/2)*dx, cy=L.oy+(r[1]+r[3]/2)*dy, w=(1-1/s)/(1-1/ziel), px=mi(cx,L.sw/2,w), py=mi(cy,L.sh/2,w);
  var oben=py+(L.oy-cy)*s; if(oben>L.oy) py-=oben-L.oy;      /* nie ueber den oberen Kartenrand hinausfahren */
  return {X:function(x){ return px+(L.ox+x*dx-cx)*s; }, Y:function(y){ return py+(L.oy+y*dy-cy)*s; }, sx:s*dx, sy:s*dy, s:s}; }

function raumMalen(g,raum,z,tuer,extra,ta,L){ var t=T[raum], K=kamera(t,z,L);
  g.drawImage(bild(ROOMS[raum].img),K.X(0),K.Y(0),KW*K.sx,KH*K.sy);
  /* Tuer: 0 zu, 1 halb, 2 offen, dazwischen kurz ueberblendet */
  var S=['1_zu','2_halb','3_offen'], i=Math.min(1,Math.floor(tuer)), q=tuer-i, mal=function(n,a){ if(a<=0) return; g.globalAlpha=a*ta; g.drawImage(tb(raum,S[n]),K.X(t.x),K.Y(t.y),TW*K.sx,TH*K.sy); g.globalAlpha=1; };
  mal(i,1); mal(i+1,sm(q));
  if(extra) g.drawImage(extra,K.X(0)-L.ox*K.s,K.Y(0)-L.oy*K.s,L.sw*K.s,L.sh*K.s);
  return K; }

/* Rechteck des Flurbilds: in der Tuer oder buehnenfuellend (b 0..1) */
function flurRect(t,K,b,L,schub){ var r=t.r, a=[K.X(r[0]),K.Y(r[1]),r[2]*K.sx,r[3]*K.sy], k=Math.max(L.sw/FW,L.sh/FH)*schub, v=[L.sw/2-FW*k/2, L.sh/2-FH*k/2-(schub-1)*L.sh*.06, FW*k, FH*k];
  return a.map(function(x,i){ return mi(x,v[i],b); }); }
function flurMalen(g,t,K,a,b,L,schub){ var r=flurRect(t,K,b,L,schub), o=t.o; if(a>0){
  g.save(); g.beginPath(); var x0=mi(K.X(o[0]),0,b), y0=mi(K.Y(o[1]),0,b), x1=mi(K.X(o[2]),L.sw,b), y1=mi(K.Y(o[3]),L.sh,b); g.rect(x0,y0,x1-x0,y1-y0); g.clip();
  g.globalAlpha=a; g.drawImage(bild('assets/maps/tuer_flur_v001.webp'),r[0],r[1],r[2],r[3]); g.restore(); }
  return r; }

/* Koerpergroesse im Raum (Kartenpixel), wie placeChar */
function hoehe(y){ return KW/48*9.68*(0.85+0.45*(y/48)); }

function gang(ziel){
  var von=W.room, tA=T[von], tB=T[ziel], rB=ROOMS[ziel], tuerB=rB.spots.filter(function(s){ return /^door_/.test(s.id); })[0];
  var st=document.getElementById('wStage'), dpr=Math.min(window.devicePixelRatio||1,2), c=document.createElement('canvas');
  var L={sw:st.clientWidth,sh:st.clientHeight,dw:W.dw,dh:W.dh,ox:W.ox,oy:W.oy};
  c.id='pcTuerFx'; c.width=Math.round(L.sw*dpr); c.height=Math.round(L.sh*dpr);
  c.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:90;touch-action:manipulation;cursor:pointer';
  var g=c.getContext('2d'); g.imageSmoothingEnabled=true; g.imageSmoothingQuality='high';
  W.locked=true; W.path=[]; W.moving=false;
  var extraA=abmalen(dpr), extraB=null, start=null, raf=0, drin=false, fertig=false, t1=false, t2=false, t3=false, letzte=0;
  st.appendChild(c);
  var A0={x:(W.pos.x+.5)/48*KW, y:(W.pos.y+.9)/48*KH}, hA=hoehe(W.pos.y);
  var B0={x:(tuerB.approach[0]+.5)/48*KW, y:(tuerB.approach[1]+.9)/48*KH}, hB=hoehe(tuerB.approach[1]);
  /* Koerpergroesse im Flur haengt am Abstand zum Horizont: passt an der Schwelle zur Groesse im Raum */
  function flurH(t,u,h0){ var u0=(t.o[3]-t.r[1])/t.r[3]*FH; return h0/t.r[3]*FH*(u-HOR)/(u0-HOR); }
  function schwelle(t){ return (t.o[3]-t.r[1])/t.r[3]*FH; }
  function mitte(t){ return ((t.o[0]+t.o[2])/2-t.r[0])/t.r[2]*FW; }
  function wechsel(){ if(drin) return; drin=true; enterRoom(ziel,tuerB.approach); W.locked=true; W.dir='down'; W.zielDir='down';
    var b=document.getElementById('wStage'); b.classList.remove('raum');
    L={sw:st.clientWidth,sh:st.clientHeight,dw:W.dw,dh:W.dh,ox:W.ox,oy:W.oy}; }
  function ende(){ if(fertig) return; fertig=true; lauf=null; cancelAnimationFrame(raf); wechsel(); W.locked=false; placeChar();
    window.removeEventListener('resize',ende); document.removeEventListener('visibilitychange',versteckt);
    c.style.pointerEvents='none'; c.style.transition='opacity .16s linear'; c.style.opacity='0'; setTimeout(function(){ c.remove(); },190);
    pcZurMitte(ziel,60); }
  function versteckt(){ if(document.hidden) ende(); }
  function malen(t){
    g.setTransform(dpr,0,0,dpr,0,0); g.fillStyle='#e9e2d3'; g.fillRect(0,0,L.sw,L.sh);
    var ph=t/1000*9.5*8/9.6, K, r, u, h, x;
    if(t<1480){ /* hinaus */
      var z=io(zeit(t,300,1120)), auf=zeit(t,40,210)+zeit(t,230,400), b=sm(zeit(t,780,1120)), fa=sm(zeit(t,560,860)), schub=1+.05*zeit(t,1000,1480);
      K=raumMalen(g,von,z,auf,extraA,sm(zeit(t,0,110)),L); r=flurMalen(g,tA,K,fa,b,L,schub);
      var w1=zeit(t,260,560), w2=zeit(t,560,1480), s0=schwelle(tA);
      if(w2<=0){ x=mi(A0.x,(tA.o[0]+tA.o[2])/2,sm(w1)); var y=mi(A0.y,tA.o[3],w1); h=mi(hA,hA*.97,w1);
        figur(g,K.X(x),K.Y(y),h*K.sy,'up',w1>0?ph:-1,1); }
      else { u=mi(s0,960,1-Math.pow(1-w2,1.6)); h=flurH(tA,u,hA*.97)*mi(1,.84,sm(w2*1.6)); x=mi(mitte(tA),510,sm(w2));
        figur(g,r[0]+x/FW*r[2],r[1]+u/FH*r[3],h/FH*r[3],'up',ph,1-zeit(t,1310,1410)); }
    }
    if(t>=1330){ /* herein */
      if(!extraB){ wechsel(); }
      if(!extraB && t>1400) extraB=abmalen(dpr); if(!t3 && t>1750){ t3=true; extraB=abmalen(dpr); }   /* zweimal: der Stuhl kann spaeter geladen sein */
      var q=t-1330, z2=.46*(1-io(zeit(q,90,820))), zu=2-zeit(q,520,660)-zeit(q,680,820);
      g.save(); g.globalAlpha=1; var a=sm(zeit(q,0,200));
      if(a<1){ var o=ende.k||(ende.k=document.createElement('canvas')); o.width=c.width; o.height=c.height; var gg=o.getContext('2d'); gg.scale(dpr,dpr); gg.fillStyle='#e9e2d3'; gg.fillRect(0,0,L.sw,L.sh); gg.imageSmoothingQuality='high'; neu(gg,q,z2,zu,ph); g.globalAlpha=a; g.drawImage(o,0,0,L.sw,L.sh); }
      else neu(g,q,z2,zu,ph);
      g.restore();
    }
  }
  function neu(g,q,z2,zu,ph){ var K=raumMalen(g,ziel,z2,zu,extraB,1,L), t=tB, s0=schwelle(t), v1=zeit(q,0,430), v2=zeit(q,430,760), h, x, y, u;
    if(v2<=0){ u=mi(1180,s0,v1); h=flurH(t,u,hB*.97)/FH*t.r[3]; x=(t.o[0]+t.o[2])/2; y=t.r[1]+u/FH*t.r[3]; }
    else { x=mi((t.o[0]+t.o[2])/2,B0.x,sm(v2)); y=mi(t.o[3],B0.y,v2); h=mi(hB*.97,hB,v2); }
    figur(g,K.X(x),K.Y(y),h*K.sy,'down',v2<1?ph:-1,zeit(q,70,190)); }
  function schritt(now){ if(fertig) return; if(start===null){ start=now; letzte=now; }
    /* Ruckelt das Geraet, laeuft die Zeit hoechstens 50 ms je Bild weiter: kein Sprung */
    if(now-letzte>50) start+=now-letzte-50; letzte=now;
    var t=now-start; if(!t1&&t>40){ t1=true; klack(0); } if(!t2&&t>2130){ t2=true; klack(1); }
    if(t>=2190){ malen(2189); ende(); return; }
    try{ malen(t); }catch(e){ ende(); return; }
    raf=requestAnimationFrame(schritt); }
  c.addEventListener('click',function(e){ e.stopPropagation(); ende(); });
  window.addEventListener('resize',ende); document.addEventListener('visibilitychange',versteckt);
  lauf={ende:ende, malen:function(t){ cancelAnimationFrame(raf); malen(t); }};
  raf=requestAnimationFrame(schritt);
}

/* Nach der Ankunft von selbst zur Raummitte (Ammar 22.12.2026) */
window.pcZurMitte=function(id,warte){ var r=ROOMS[id];
  setTimeout(function(){ if(W.room!==id || W.locked || W.moving || (W.path&&W.path.length)) return;
    if(goTo(r.start[0], r.start[1])){ W.nachAnkunft=function(){
      if(Math.hypot(W.pos.x-r.start[0], W.pos.y-r.start[1])>1.5){ var sp=nearestSpot(); if(sp) openSpot(sp); } }; }
  },warte); };

/* true: der Gang durch die Tuer laeuft. false: bitte sofort wechseln */
window.pcTuerGang=function(ziel){
  if(lauf){ lauf.ende(); return false; }
  var von=W.room; if(von===ziel || !T[von] || !T[ziel] || ruhig() || !pcWorldVisible() || !PHAR_ATLAS.up.ready || !PHAR_ATLAS.down.ready || !bereit(von,ziel)) return false;
  var sp=ROOMS[von].spots.filter(function(s){ return /^door_/.test(s.id); })[0].approach, t0=performance.now();
  var da2=function(){ return Math.hypot(W.pos.x-sp[0],W.pos.y-sp[1])<1.2; };
  (function hin(){
    if(W.room!==von || lauf) return;
    /* vom Schreibtisch oder Tisch erst aufstehen */
    if(W.sitzt || W.locked){ if(performance.now()-t0>4000){ pcRaumSofort(ziel); return; } setTimeout(hin,80); return; }
    if(da2()){ gang(ziel); return; }
    if(!goTo(sp[0],sp[1])){ pcRaumSofort(ziel); return; }
    W.eile=Math.max(1,Math.min(1.8,W.path.reduce(function(a,p,i,l){ var q=i?l[i-1]:W.pos; return a+Math.hypot(p.x-q.x,p.y-q.y); },0)/13));
    W.nachAnkunft=function(){ if(da2()) gang(ziel); else { var n=nearestSpot(); if(n) openSpot(n); } };
  })();
  return true;
};
window.pcTuerLaden=laden;
window.pcTuerLauf=function(){ return lauf; };
})();
