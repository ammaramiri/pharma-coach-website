/* =====================================================================
   Pharma-Coach · rezeptcheck_engine.js · Mechaniken `rezeptcheck` und `quittung` (hv_46)
   Logik und Werte aus hv_46_strumpf_prototyp_v2.html (HV-Tisch, 27.12.2026,
   Auftrag Teil د, Rezeptteil) übernommen. Entfernt: Sprachknöpfe,
   Prototyp-Zeile, window.__t, Schlussseite, Überspringen pro Teil.
   Das Rezept ist Muster 16 aus js/m16.js, unverändert, geladen über pcM16Laden
   (index.html), in voller Breite (M16.rot.create, Standard „gross“).
   rezeptcheck: sechs Prüfpunkte nacheinander, je ein Ziel über target().
     Erster Fehlgriff: Satz. Ab dem zweiten leuchtet das richtige Feld.
     5 Punkte je Prüfpunkt, 2, wenn das Feld leuchten musste.
     Nach rx2 trägt der Arzt nach 1,4 s die Klasse ein (d.rx2neu).
   quittung: Rezept umdrehen, Datum wählen, Stift auf die Linie. 15 Punkte.
   Wird nur geladen, wenn eine Stufe rezeptcheck oder quittung braucht.
===================================================================== */
(function(){
function css(){
  if(document.getElementById('rcCss')) return;
  var st=document.createElement('style'); st.id='rcCss';
  st.textContent=
  '.rc{display:flex;flex-direction:column;gap:7px}'+
  '.rc-dots{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:5px;font-size:11px;text-align:center;line-height:1.2;color:#5b6470}'+
  '.rc-dots span{border-top:5px solid #E2DCD2;border-radius:3px;padding-top:4px;overflow-wrap:break-word;hyphens:auto;-webkit-hyphens:auto}'+
  '.rc-dots .on{border-color:#E8192B;color:#23272E;font-weight:700}.rc-dots .ok{border-color:#16B8A6;color:#0F7F72}'+
  '.rc-say{font-size:15px;font-weight:700;line-height:1.35;margin:0;min-height:2.7em;display:flex;align-items:center}'+
  '.rc-talk{min-height:58px;display:flex;flex-direction:column;justify-content:center;gap:4px;background:#F4F1EC;border:1px solid #E2DCD2;border-radius:14px;padding:8px 12px;font-size:14px;line-height:1.45}'+
  '.rc-talk.bad{background:#ffe1e2;border-color:#f3b6ba}'+
  '.rc-bub{align-self:flex-start;background:#fff;border:1px solid #E2DCD2;border-radius:14px 14px 14px 4px;padding:5px 10px;font-style:italic}'+
  '[dir=rtl] .rc-bub{border-radius:14px 14px 4px 14px}.rc-tip{color:#5b6470}'+
  '.rc-intro{display:flex;flex-direction:column;gap:8px}.rc-intro img{width:100%;border-radius:14px;display:block}'+
  '.rc-weiter{background:#16B8A6;color:#05302c;border:0;border-radius:12px;min-height:44px;font:inherit;font-weight:700;cursor:pointer;width:100%}'+
  '.rc-blatt{width:100%}'+
  '.rc-blatt .sieben{color:#111!important;font-weight:900;font-size:3.6cqw!important;background:#fff!important;border-width:.3cqw!important}'+
  '.rc-blatt .m16r .hit{outline:.5cqw solid #16B8A6;background:#bff3ea}'+
  '.rc-blatt .sieben.hit{background:#bff3ea!important}'+
  '.rc-blatt .glueh{animation:rcGl .8s ease-in-out infinite alternate}@keyframes rcGl{to{background:#ffe27a;outline:.7cqw solid #E8192B}}'+
  '.rc-rueck{perspective:1100px}'+
  '.rc-karte{position:relative;transform-style:preserve-3d;transition:transform .9s;cursor:pointer}.rc-karte.um{transform:rotateY(180deg);cursor:default}'+
  '.rc-vorn,.rc-hinten{backface-visibility:hidden;-webkit-backface-visibility:hidden}.rc-vorn *{pointer-events:none}'+
  '.rc-hinten{position:absolute;inset:0;transform:rotateY(180deg);background:#fbdce0;color:#23272E;border-radius:6px;padding:4% 6%;display:flex;flex-direction:column;gap:5%;font-size:clamp(13px,4vw,20px)}'+
  '.rc-hinten b{color:#b8000d;font-size:1.15em}.rc-hinten p{margin:0;font-weight:700;line-height:1.35}'+
  '.rc-zeile{position:relative;border-bottom:2px solid #b8000d;width:42%;min-height:1.7em;margin-top:auto;font-weight:700}.rc-zeile.breit{width:78%;margin-top:0;min-height:2.6em}.rc-zeile i{position:absolute;inset-inline-end:0;top:0;font:600 12px Montserrat,sans-serif;color:#b8000d}'+
  '.rc-zeile svg{position:absolute;left:0;bottom:-6px;width:80%;height:120%}.rc-qs{fill:none;stroke:#1d3b8f;stroke-width:4;stroke-linecap:round;stroke-dasharray:900;stroke-dashoffset:900}.rc-qs.da{transition:stroke-dashoffset 1.8s;stroke-dashoffset:0}'+
  '.rc-wahl{display:flex;gap:10px;justify-content:center;min-height:62px;margin-top:6px}.rc-wahl button{background:#fff;color:#23272E;border:1px solid #E2DCD2;border-radius:12px;flex:1;font:inherit;font-weight:700;font-size:18px;min-height:54px;cursor:pointer}'+
  '.rc-stift{width:170px;height:54px;cursor:grab;touch-action:none;animation:rcWk 1.4s ease-in-out infinite}.rc-stift svg{width:100%;height:100%}@keyframes rcWk{50%{transform:translateY(-8px)}}'+
  '@media(prefers-reduced-motion:reduce){.rc-karte,.rc-qs.da{transition:none}.rc-stift,.rc-blatt .glueh{animation:none!important}.rc-blatt .glueh{background:#ffe27a!important}}'+
  '.fz-li{margin:6px 0 0;padding-inline-start:18px}.fz-li li{margin-bottom:6px}';
  document.head.appendChild(st);
}
function rahmen(host, D){
  css();
  host.innerHTML='<div class="stage"><div class="stage-head"><div class="kicker">'+D.kicker+'</div>'+
    '<div class="stage-title">'+D.title+'</div></div><div class="stage-body">'+
    '<div class="rc"><div class="rc-dots"></div><p class="rc-say" aria-live="polite"></p>'+
    '<div class="rc-blatt"></div><div class="rc-talk"></div></div><div class="rc-fb"></div></div></div>';
}
function werkzeug(host){
  var Q=function(s){ return host.querySelector(s); };
  return {
    Q:Q,
    talk:function(o,b){ if(typeof o==='string') o={i:o}; o=o||{}; var el=Q('.rc-talk'); el.innerHTML=(o.k?'<div class="rc-bub">'+o.k+'</div>':'')+(o.i?'<div class="rc-tip">'+o.i+'</div>':''); el.className='rc-talk'+(b?' bad':''); },
    dots:function(liste, i){ Q('.rc-dots').innerHTML=liste.map(function(n,k){ return '<span class="'+(k<i?'ok':k===i?'on':'')+'">'+n+'</span>'; }).join(''); }
  };
}
function formular(el, D, rx2){
  var F=M16.rot.create(el); F.clear();
  var o={}; for(var k in D.set) o[k]=D.set[k]; if(rx2) o.rx2=rx2; F.set(o);
  (D.checks||[]).forEach(function(c){ F.check(c,true); });
  var s=F.el.querySelector('[data-field="'+(D.sieben||'hilfsmittel')+'"]'); if(s) s.classList.add('sieben');
  return F;
}
function fehlerText(host, mech, d){ var w=host.querySelector('.rc-blatt'); if(w) w.textContent=t('skipText').replace('{p}', schrittMax({mech:mech,data:d})); }

/* ---------- rezeptcheck ---------- */
Mech.rezeptcheck=function(host, D, done){
  rahmen(host, D);
  var W=werkzeug(host), Q=W.Q, bl=Q('.rc-blatt'), ende=false, timer=[], F=null, bi=0, bm=0, bend=0, punkte=0, hell=false;
  var KEYS=D.felder.map(function(f){ return f.id; });
  function later(fn, ms){ var id=setTimeout(function(){ if(!ende) fn(); }, ms); timer.push(id); return id; }
  function stop(){ if(ende) return; ende=true; timer.forEach(clearTimeout); timer=[]; if(window.__pcMechStop===stop) window.__pcMechStop=null; }
  window.__pcMechStop=stop;
  function ui(){ W.dots(D.felder.map(function(f){ return f.name; }), bi); Q('.rc-say').textContent=D.felder[Math.min(bi,KEYS.length-1)].say; if(F) F.target(KEYS[bi]); }
  function tipp(f, ok){
    if(ende || bend) return; var k=KEYS[bi];
    bl.querySelectorAll('.glueh').forEach(function(e){ e.classList.remove('glueh'); });
    if(!ok){ bm++; W.talk(bm>1?D.hilf:D.miss, true); if(bm>1){ hell=true; var z=bl.querySelector('[data-field="'+k+'"]'); if(z) z.classList.add('glueh'); } return; }
    bl.querySelectorAll('.miss').forEach(function(e){ e.classList.remove('miss'); });
    punkte+= hell?2:5;
    W.talk(D.felder[bi].ok);
    if(k==='rx2' && D.rx2neu) later(function(){ F.set({rx2:D.rx2neu}); }, 1400);
    bend=1;
    later(function(){
      bend=0;
      if(bi<KEYS.length-1){ bi++; bm=0; hell=false; ui(); Q('.rc-talk').className='rc-talk'; }
      else schluss();
    }, bi===KEYS.length-1?6500:3600);
  }
  function schluss(){ stop(); Q('.rc').style.display='none'; fbBlock(Q('.rc-fb'),true,D.okH+' · +'+punkte,D.expl,function(){ done(punkte,0); }); }
  function start(){
    if(ende) return;
    pcM16Laden(function(fehler){
      if(ende || !bl.isConnected) return;
      if(fehler || !window.M16 || !M16.rot){ return fehlerText(host,'rezeptcheck',D); }
      bl.innerHTML=''; F=formular(bl, D); F.onTap(tipp);
      ui(); W.talk(D.hello);
    });
  }
  /* F_MORGEN erst allein mit „Weiter“, dann nimmt das Rezept seinen Platz ein */
  Q('.rc-dots').style.visibility='hidden';
  if(D.intro){
    var box=document.createElement('div'); box.className='rc-intro';
    var im=new Image(); im.alt=''; im.src=D.intro;
    var b=document.createElement('button'); b.type='button'; b.className='rc-weiter'; b.textContent=D.weiter||'→';
    box.appendChild(im); box.appendChild(b); bl.appendChild(box);
    var los=function(){ if(!box.parentNode) return; box.remove(); Q('.rc-dots').style.visibility=''; start(); };
    im.onerror=los; b.addEventListener('click', los);
  } else { Q('.rc-dots').style.visibility=''; start(); }
};

/* ---------- quittung ---------- */
Mech.quittung=function(host, D, done){
  rahmen(host, D);
  var W=werkzeug(host), Q=W.Q, bl=Q('.rc-blatt'), ende=false, timer=[], bi=0, bend=0, K=null, stift=null, ab=[];
  var TL=D.teile, KEYS=TL.map(function(t){ return t.id; });
  function later(fn, ms){ var id=setTimeout(function(){ if(!ende) fn(); }, ms); timer.push(id); return id; }
  function on(el, ev, fn, opt){ el.addEventListener(ev, fn, opt); ab.push(function(){ el.removeEventListener(ev, fn, opt); }); }
  function stop(){ if(ende) return; ende=true; timer.forEach(clearTimeout); timer=[]; ab.forEach(function(f){ f(); }); ab=[]; if(window.__pcMechStop===stop) window.__pcMechStop=null; }
  window.__pcMechStop=stop;
  function ui(){ W.dots(TL.map(function(t){ return t.name; }), bi); Q('.rc-say').textContent=TL[bi].say; W.talk(TL[bi].hello); tage(); }
  function weiterIn(ms){ bend=1; later(function(){ bend=0; if(bi<KEYS.length-1){ bi++; ui(); } else schluss(); }, ms); }
  function schluss(){ var p=D.p||15; stop(); Q('.rc').style.display='none'; fbBlock(Q('.rc-fb'),true,D.okH+' · +'+p,D.expl,function(){ done(p,0); }); }
  function wenden(){ if(ende||bi!==0||bend) return; K.classList.add('um'); W.talk(TL[0].ok); weiterIn(2600); }
  function tage(){
    var w=Q('.rc-wahl'); if(!w) return; w.innerHTML='';
    if(KEYS[bi]==='datum') D.tage.forEach(function(p){
      var b=document.createElement('button'); b.type='button'; b.textContent=p[0]; b.dir='ltr';
      b.onclick=function(){ if(bend||ende) return; if(p[1]) return W.talk(p[1], true); Q('.rc-qd').textContent=D.rueck.wert; W.talk(TL[bi].ok); weiterIn(2800); };
      w.appendChild(b);
    });
    if(KEYS[bi]==='stift'){
      stift=document.createElement('div'); stift.className='rc-stift';
      stift.innerHTML='<svg viewBox="0 0 160 40"><path d="M4 20 L30 8 H140 a10 10 0 0 1 10 10 v4 a10 10 0 0 1 -10 10 H30 Z" fill="#23272E"/><path d="M4 20 L30 8 V32 Z" fill="#ffcc80"/><path d="M4 20 L13 16 V24 Z" fill="#111"/><rect x="112" y="8" width="8" height="24" fill="#2DDDC4"/></svg>';
      w.appendChild(stift); var a=null, s=stift;
      s.onpointerdown=function(e){ if(bend||ende) return; try{ s.setPointerCapture(e.pointerId); }catch(_){} a=[e.clientX,e.clientY]; s.style.animation='none'; };
      s.onpointermove=function(e){ if(a) s.style.transform='translate('+(e.clientX-a[0])+'px,'+(e.clientY-a[1])+'px)'; };
      s.onpointerup=function(e){ if(!a) return; var r=Q('.rc-linie').getBoundingClientRect(),
          z=Math.hypot(e.clientX-a[0],e.clientY-a[1])<10||(e.clientY>r.top-60&&e.clientY<r.bottom+20&&e.clientX>r.left-50&&e.clientX<r.right+30);
        a=null; s.style.transform='';
        if(z){ s.hidden=true; Q('.rc-qs').classList.add('da'); W.talk(TL[bi].ok); weiterIn(3400); } else s.style.animation=''; };
      s.onpointercancel=function(){ a=null; s.style.transform=''; };
    }
  }
  pcM16Laden(function(fehler){
    if(ende || !bl.isConnected) return;
    if(fehler || !window.M16 || !M16.rot){ return fehlerText(host,'quittung',D); }
    var R=D.rueck;
    bl.className='rc-blatt rc-rueck';
    bl.innerHTML='<div class="rc-karte"><div class="rc-vorn"></div><div class="rc-hinten" dir="ltr" lang="de"><b>'+R.kopf+'</b><p>'+R.text+'</p>'+
      '<div class="rc-zeile"><span class="rc-qd"></span><i>'+R.datum+'</i></div>'+
      '<div class="rc-zeile breit rc-linie"><svg viewBox="0 0 300 70"><path class="rc-qs" d="M8 50 C20 8 40 6 34 30 S12 60 30 54 S58 26 64 34 S60 56 74 50 S92 28 98 38 S98 58 112 48 S124 8 132 12 S122 56 138 50 S160 30 164 40 S164 56 178 48 S196 30 202 40 S206 56 224 46 S262 30 292 40"/></svg><i>'+R.unt+'</i></div></div></div><div class="rc-wahl"></div>';
    var v=formular(bl.querySelector('.rc-vorn'), D, D.rx2neu); v.target([]);
    K=bl.querySelector('.rc-karte');
    on(K,'pointerdown',function(e){ K._x=e.clientX; });
    on(K,'click',function(e){ e.stopPropagation(); wenden(); }, true);
    on(K,'pointerup',function(e){ if(Math.abs(e.clientX-(K._x==null?e.clientX:K._x))>30) wenden(); });
    ui();
  });
};
})();
