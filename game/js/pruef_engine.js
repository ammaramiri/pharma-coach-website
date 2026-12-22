/* =====================================================================
   pruef_engine.js · Rezeptprüfung · Mechaniken der Stufe pruef_faelschung_01
   Technik, 25.11.2026. Geladen nur bei Bedarf: TOPICS[...].engine,
   levelDaten() laedt diese Datei vor den Falldaten.

   Vier Mechaniken, alle allgemein gehalten (Daten tragen den Inhalt):
     pruefkette    drei Quellen offen zugleich (Papier, Kunde, Praxis),
                   der Spieler entscheidet selbst, wann es reicht.
                   Leiste unten zaehlt nur objektive Hinweise.
                   Jeder Befund: hinweis · sauber · neutral · verhalten.
                   Verhalten zaehlt nie in die Leiste.
     entscheidung  Abgeben oder verweigern, mit dem Gesammelten vor Augen.
                   Punkte nach Entscheidung und Zahl der Hinweise.
     persona       Kundentyp (PLAN Abschnitt 3): Satz lesen, Typ waehlen,
                   Antwort waehlen. Eine Option kann an einen Hinweis
                   gebunden sein (opt.brauchtHinweis).
     bilanz        beide Entscheidungen nebeneinander, Text nach Kombination,
                   fester Schluss.

   Ab 07.12.2026 auch: nachpruefung · korrektur (unten, Stufe
   pruef_abgaberang_01) und Erweiterungen von rezept, euro, bilanz.

   Gemeinsamer Zustand der Runde: run.pf[rezeptKey]
     {befunde:{id:klasse}, hinweise:n, papier:{feld:true}, praxis:bool,
      anklage:bool, fragen:n, entscheid:'verweigert'|'abgegeben'|null,
      hinweiseBeiEntscheid:n}
   Das Rezept ist das rote Muster 16 aus js/m16.js, ganzes Blatt, ohne
   Wischen (Regel 18.11.2026). m16.js bleibt unveraendert.
===================================================================== */
(function(){
'use strict';

var UI={
  de:{papier:'Das Papier', kunde:'Der Kunde', praxis:'Die Praxis',
      offen:'offen', geprueft:'geprüft', anrufen:'In der Praxis anrufen',
      genug:'Ich habe genug gesehen', fragenRest:'Noch {n} von 3 Fragen',
      fragenAus:'Keine Fragen mehr', nichts:'Hier gibt es nichts zu prüfen.',
      kl:{hinweis:'Objektiver Hinweis', sauber:'Unauffällig', neutral:'Neutral', verhalten:'Verhalten', anklage:'Anklage · −10'},
      fertigH:'Prüfung beendet', gesammelt:'Was ich gesammelt habe', keine:'Ich habe nichts geprüft.',
      abgeben:'Abgeben', verweigern:'Verweigern',
      typFrage:'Welcher Kundentyp steht vor mir?', antwortFrage:'Was sage ich?',
      typOk:'Typ erkannt', typNo:'Typ verfehlt',
      verweigert:'verweigert', abgegeben:'abgegeben', fehlt:'—', ja:'ja', nein:'nein',
      bilanzOk:'Beide Entscheidungen richtig', bilanzNo:'Nicht beide richtig'},
  en:{papier:'The paper', kunde:'The customer', praxis:'The practice',
      offen:'open', geprueft:'checked', anrufen:'Call the practice',
      genug:'I have seen enough', fragenRest:'{n} of 3 questions left',
      fragenAus:'No questions left', nichts:'Nothing to check here.',
      kl:{hinweis:'Objective finding', sauber:'Unremarkable', neutral:'Neutral', verhalten:'Behaviour', anklage:'Accusation · −10'},
      fertigH:'Check finished', gesammelt:'What I collected', keine:'I checked nothing.',
      abgeben:'Dispense', verweigern:'Refuse',
      typFrage:'Which customer type is in front of me?', antwortFrage:'What do I say?',
      typOk:'Type recognised', typNo:'Type missed',
      verweigert:'refused', abgegeben:'dispensed', fehlt:'—', ja:'yes', nein:'no',
      bilanzOk:'Both decisions correct', bilanzNo:'Not both correct'},
  ar:{papier:'الوصفة', kunde:'الزبون', praxis:'العيادة',
      offen:'لم أفحصه', geprueft:'فحصتُه', anrufen:'اتصل بالعيادة',
      genug:'هذا يكفيني', fragenRest:'بقي لك {n} من 3 أسئلة',
      fragenAus:'انتهت أسئلتك', nichts:'لا يوجد هنا ما يُفحص.',
      kl:{hinweis:'دليل ثابت', sauber:'سليم', neutral:'لا يفيد', verhalten:'تصرف شخصي', anklage:'سؤال فيه اتهام · −10'},
      fertigH:'انتهى الفحص', gesammelt:'ما وجدتُه', keine:'لم أفحص شيئاً.',
      abgeben:'أصرف الدواء', verweigern:'أرفض الصرف',
      typFrage:'أي نوع من الزبائن يقف أمامي؟', antwortFrage:'ماذا أقول له؟',
      typOk:'عرفتُ نوعه', typNo:'لم أعرف نوعه',
      verweigert:'رفضتُ', abgegeben:'صرفتُ', fehlt:'—', ja:'نعم', nein:'لا',
      bilanzOk:'القراران صحيحان', bilanzNo:'أحد القرارين خاطئ'}
};
function U(k){ var L=UI[state.lang]||UI.de; return L[k]!=null?L[k]:UI.de[k]; }
function KL(k){ return (U('kl')||{})[k]||k; }

var CSS=[
'.pf-quellen{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:4px 0 12px}',
'@media (min-width:700px){.pf-quellen{max-width:560px}}',
/* Ganzes Blatt auch am Rechner: Breite so, dass die Hoehe in den Bildschirm passt */
'.pf-m16 .m16r-rahmen{max-width:min(100%,calc((100vh - 200px) * 1.41));margin:0 auto}',
'.pf-q{border:2px solid var(--line);border-radius:12px;background:#fff;padding:0;overflow:hidden;cursor:pointer;font:inherit;color:var(--ink);text-align:center}',
'.pf-q img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover}',
'.pf-q b{display:block;font-size:13px;padding:6px 4px 0}',
'.pf-q span{display:block;font-size:11px;color:var(--soft);padding:0 4px 7px}',
'.pf-q.an{border-color:var(--ink)}',
'.pf-q.fertig span{color:var(--teal-dark);font-weight:700}',
'.pf-panel{margin-bottom:12px}',
'.pf-intro{font-size:13px;color:var(--soft);margin:0 0 8px;line-height:1.45}',
'.pf-log{display:flex;flex-direction:column;gap:8px;margin:10px 0 0}',
'.pf-e{background:#fff;border:1px solid var(--line);border-radius:10px;padding:9px 11px;font-size:13px;line-height:1.45}',
'.pf-e .pf-f{font-weight:700;margin-right:4px}',
'body.rtl .pf-e .pf-f{margin-right:0;margin-left:4px}',
'.pf-chip{display:inline-block;font-size:10.5px;font-weight:700;letter-spacing:.04em;border-radius:20px;padding:2px 8px;margin:0 6px 3px 0;vertical-align:middle}',
'body.rtl .pf-chip{margin:0 0 3px 6px}',
'.pf-chip.hinweis{background:#fde2e4;color:#b3121f}',
'.pf-chip.sauber{background:#dff3ef;color:#1f6b5c}',
'.pf-chip.neutral{background:#eceae6;color:#555}',
'.pf-chip.verhalten{background:#fff1d6;color:#8a5a00}',
'.pf-chip.anklage{background:#3a1d1d;color:#fff}',
'.pf-fr{display:flex;flex-direction:column;gap:7px}',
'.pf-fr button{background:var(--bg);border:2px solid var(--line);border-radius:12px;padding:10px 12px;font:inherit;font-size:13px;line-height:1.4;text-align:start;cursor:pointer;color:var(--ink)}',
'.pf-fr button:disabled{opacity:.45;cursor:default}',
'.pf-fr button.gefragt{opacity:1;border-color:var(--ink);background:#fff}',
'.pf-rest{font-size:12px;color:var(--soft);margin:8px 0 0}',
'.pf-bild{border-radius:12px;overflow:hidden;border:2px solid var(--ink);margin:8px 0}',
'.pf-bild img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover}',
'.pf-call{width:100%;padding:12px;border-radius:12px;border:0;background:var(--ink);color:#fff;font:inherit;font-weight:700;cursor:pointer}',
'.pf-leiste{position:fixed;left:0;right:0;bottom:0;z-index:60;background:#1A1A1A;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));box-shadow:0 -4px 16px rgba(0,0,0,.25)}',
'.pf-leiste .pf-zahl{font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}',
'.pf-leiste .pf-zahl i{font-style:normal;display:inline-block;min-width:1.4em;text-align:center;background:#E63946;border-radius:6px;padding:1px 5px;margin:0 3px}',
'.pf-leiste button{border:0;border-radius:10px;padding:10px 16px;font:inherit;font-weight:700;background:#fff;color:#1A1A1A;cursor:pointer;white-space:nowrap}',
'.pf-leiste button:disabled{opacity:.4}',
'.pf-platz{height:76px}',
'.m16r-rahmen .m16r .pf-ok{outline:.3cqw solid #2C7A78;background:rgba(78,205,196,.18)}',
'.m16r-rahmen .m16r .pf-hw{outline:.3cqw solid #E63946;background:rgba(230,57,70,.16)}',
'.m16r-rahmen .m16r .pf-nt{outline:.3cqw solid #888;background:rgba(0,0,0,.06)}',
'.m16r .pf-hand{font-style:italic;font-family:"Segoe Script","Bradley Hand","Snell Roundhand","Comic Sans MS","Chalkboard SE",cursive;color:#1d3b8f;font-weight:400!important;letter-spacing:.01em}',
'.m16r .pf-sig{font-family:"Segoe Script","Bradley Hand","Snell Roundhand","Comic Sans MS",cursive;color:#1d3b8f;font-size:2.4cqw;line-height:1;transform:rotate(-4deg);padding:0 1cqw}',
'.m16r .sig{cursor:pointer}',
'.pf-sum{background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:0 0 12px}',
'.pf-sum h4{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--soft);margin:0 0 6px}',
'.pf-sum .pf-zl{font-weight:700;margin:6px 0 0;font-size:13px}',
'.pf-wahl{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:6px 0 12px}',
'.pf-wahl button{padding:14px;border-radius:12px;font:inherit;font-weight:700;font-size:15px;cursor:pointer;border:2px solid var(--ink);background:#fff;color:var(--ink)}',
'.pf-wahl button.v{background:var(--ink);color:#fff}',
'.pf-wahl button:disabled{opacity:.5;cursor:default}',
'.pf-zitat{background:#fff;border:1px solid var(--line);border-left:4px solid var(--red);border-radius:10px;padding:11px 13px;font-size:14px;line-height:1.5;margin:0 0 12px}',
'body.rtl .pf-zitat{border-left:1px solid var(--line);border-right:4px solid var(--red)}',
'.pf-frage{font-weight:700;font-size:14px;margin:4px 0 8px}',
'.pf-typen{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}',
'.pf-typen button{padding:11px 8px;border-radius:12px;border:2px solid var(--line);background:var(--bg);font:inherit;font-weight:700;font-size:13px;cursor:pointer;color:var(--ink)}',
'.pf-typen button.correct,.pf-fr button.correct{border-color:#2C7A78;background:#dff3ef}',
'.pf-typen button.wrong,.pf-fr button.wrong{border-color:#E63946;background:#fde2e4}',
'.pf-tab{width:100%;border-collapse:collapse;font-size:13px;margin:0 0 12px}',
'.pf-tab td{border-top:1px solid var(--line);padding:9px 6px;vertical-align:top}',
'.pf-tab td:first-child{font-weight:700}',
'.pf-tab .gut{color:#1f6b5c;font-weight:700}',
'.pf-tab .schlecht{color:#b3121f;font-weight:700}',
'.pf-text{font-size:14px;line-height:1.55;margin:0 0 12px}'
].join('\n');
function stil(){
  if(document.getElementById('pfStil')) return;
  var s=document.createElement('style'); s.id='pfStil'; s.textContent=CSS; document.head.appendChild(s);
}
function pfZustand(key){
  run.pf=run.pf||{};
  if(!run.pf[key]) run.pf[key]={befunde:{}, hinweise:0, papier:{}, praxis:false, anklage:false,
                                 fragen:0, entscheid:null, hinweiseBeiEntscheid:0};
  return run.pf[key];
}
function bild(src){ return src ? '<div class="pf-bild"><img src="'+src+'" alt=""></div>' : ''; }
function chip(kl){ return '<span class="pf-chip '+kl+'">'+KL(kl)+'</span>'; }
function eintrag(feld, text, kl){
  return '<div class="pf-e">'+chip(kl)+(feld?'<span class="pf-f"><bdi>'+feld+'</bdi></span> · ':'')+'<span dir="auto">'+text+'</span>'+'</div>';
}

/* Leiste unten: haengt am body, damit sie ueber jeder Verwandlung der
   Buehne fest bleibt. Verschwindet von selbst, sobald die Stufe weg ist. */
function leisteBauen(stage, d, onGenug){
  var alt=document.getElementById('pfLeiste'); if(alt) alt.remove();
  var l=document.createElement('div'); l.className='pf-leiste'; l.id='pfLeiste';
  l.innerHTML='<div class="pf-zahl" id="pfZahl"></div><button type="button" id="pfGenug">'+U('genug')+'</button>';
  document.body.appendChild(l);
  l.querySelector('#pfGenug').addEventListener('click', onGenug);
  var w=setInterval(function(){
    if(!document.body.contains(stage) || !stage.querySelector('.pf-quellen')){ clearInterval(w); l.remove(); }
  }, 400);
  return l;
}
function leisteText(d, n){
  var vor=d.leiste||'Objektive Hinweise: {n} von {m}';
  return vor.replace('{n}','<i>'+n+'</i>').replace('{m}','<i>'+(d.hinweiseMax||0)+'</i>');
}

/* ---------------------------------------------------------------------
   pruefkette
   d = {kicker,title,key,p, leiste, hinweiseMax,
        punkte:{art:'hinweise'|'felder', felder:[...]} ,
        quellen:{papier:{img,intro,rezept:{set,checks,hand:[..],sig}, felder:{id:{name,text,kl}}, map:{...}, alleText},
                 kunde:{img,intro,fragen:[{q,a,kl}]},
                 praxis:{img,anruf:{img,img2,text,kl,name}}},
        expl}
--------------------------------------------------------------------- */
Mech.pruefkette=function(host, d, done){
  stil();
  var Z=pfZustand(d.key), fertig=false, offen=null;
  var Q=d.quellen;
  host.innerHTML='<div class="stage"><div class="stage-head"><div class="kicker">'+d.kicker+'</div>'+
    '<div class="stage-title">'+d.title+'</div></div><div class="stage-body">'+
    '<div class="pf-quellen">'+
      ['papier','kunde','praxis'].map(function(k){
        return '<button type="button" class="pf-q" data-q="'+k+'"><img src="'+Q[k].img+'" alt="">'+
          '<b>'+U(k)+'</b><span data-st>'+U('offen')+'</span></button>'; }).join('')+
    '</div>'+
    '<div class="pf-panel" data-p="papier" hidden><p class="pf-intro">'+Q.papier.intro+'</p><div class="pf-m16"></div><div class="pf-log" data-log></div></div>'+
    '<div class="pf-panel" data-p="kunde" hidden><p class="pf-intro">'+Q.kunde.intro+'</p><div class="pf-fr"></div><p class="pf-rest"></p><div class="pf-log" data-log></div></div>'+
    '<div class="pf-panel" data-p="praxis" hidden><button type="button" class="pf-call">'+U('anrufen')+'</button><div class="pf-log" data-log></div></div>'+
    '<div id="fbz"></div><div class="pf-platz"></div></div></div>';
  var stage=host.querySelector('.stage');
  var leiste=leisteBauen(stage, d, beenden);
  function zahl(){ var z=document.getElementById('pfZahl'); if(z) z.innerHTML=leisteText(d, Z.hinweise); }
  zahl();

  function befund(id, kl){
    if(Z.befunde[id]) return false;
    Z.befunde[id]=kl;
    if(kl==='hinweis') Z.hinweise++;
    zahl();
    if(kl==='hinweis') try{ SND.good(); }catch(e){}
    return true;
  }
  function status(k, txt, fertigKl){
    var b=stage.querySelector('.pf-q[data-q="'+k+'"]');
    b.querySelector('[data-st]').textContent=txt; if(fertigKl) b.classList.add('fertig');
  }
  function zeigen(k){
    offen=k;
    stage.querySelectorAll('.pf-q').forEach(function(b){ b.classList.toggle('an', b.dataset.q===k); });
    stage.querySelectorAll('.pf-panel').forEach(function(p){ p.hidden=(p.dataset.p!==k); });
    if(k==='papier') papierLaden();
    try{ stage.querySelector('.pf-panel[data-p="'+k+'"]').scrollIntoView({behavior:'smooth',block:'start'}); }catch(e){}
  }
  stage.querySelectorAll('.pf-q').forEach(function(b){
    b.addEventListener('click', function(){ if(!fertig) zeigen(b.dataset.q); });
  });

  /* Papier: rotes Muster 16, ganzes Blatt */
  var papierDa=false;
  function papierLaden(){
    if(papierDa) return; papierDa=true;
    var P=Q.papier, wrap=stage.querySelector('.pf-m16'), log=stage.querySelector('.pf-panel[data-p="papier"] [data-log]');
    pcM16Laden(function(fehler){
      if(fehler || !(window.M16 && M16.rot) || !document.body.contains(wrap)) return;
      var I=M16.rot.create(wrap);
      /* Blatt ganz ins Bild holen: Einleitung oben, Blatt darunter */
      setTimeout(function(){ try{ var y=wrap.parentNode.getBoundingClientRect().top+window.pageYOffset-12; window.scrollTo({top:y,behavior:'smooth'}); }catch(e){} }, 60);
      I.clear(); I.set(P.rezept.set||{});
      (P.rezept.checks||[]).forEach(function(c){ I.check(c,true); });
      var r=I.el;
      (P.rezept.hand||[]).forEach(function(k){ var e=r.querySelector('[data-val="'+k+'"]'); if(e) e.classList.add('pf-hand'); });
      var sig=r.querySelector('.sig');
      if(sig && P.rezept.sig){
        var s=document.createElement('span'); s.className='pf-sig'; s.textContent=P.rezept.sig;
        sig.insertBefore(s, sig.lastElementChild);
      }
      var anzahl=Object.keys(P.felder).length, gezaehlt={};
      /* Eigener Zuhoerer in der Fangphase: m16 markiert sonst jeden Griff
         als Fehlgriff. Hier gibt es keinen Fehlgriff, nur Befunde. */
      I.rahmen.addEventListener('click', function(e){
        e.stopPropagation(); e.preventDefault();
        if(fertig) return;
        var ziel=e.target, id=null, el=null;
        if(ziel.closest('.sig')){ id=P.map.sig; el=ziel.closest('.sig'); }
        else if(ziel.closest('[data-val="barcode"]')){ id=P.map.barcode; el=ziel.closest('[data-val="barcode"]').parentNode; }
        else {
          var f=ziel.closest('[data-field]'); if(!f) return;
          var k=f.dataset.field;
          if(k==='stempel'){
            var v=ziel.closest('[data-val]'), oben;
            if(v) oben=(P.map.stempelOben||[]).indexOf(v.dataset.val)>=0;
            else { var bx=f.getBoundingClientRect(); oben=(e.clientY-bx.top) < bx.height*0.4; }
            id=oben ? P.map.stempel_oben : P.map.stempel_unten;
          } else id=P.map[k];
          el=f;
        }
        if(!id || !P.felder[id]){ try{ fbNote(host, U('nichts')); }catch(x){} return; }
        var F=P.felder[id];
        if(el){ el.classList.remove('pf-ok','pf-hw','pf-nt');
          el.classList.add(F.kl==='hinweis'?'pf-hw':(F.kl==='sauber'?'pf-ok':'pf-nt')); }
        if(gezaehlt[id]) return;
        gezaehlt[id]=true; Z.papier[id]=true;
        befund('papier:'+id, F.kl);
        log.insertAdjacentHTML('afterbegin', eintrag(F.name, F.text, F.kl));
        var n=Object.keys(gezaehlt).length;
        status('papier', n+' / '+anzahl, n===anzahl);
        if(n===anzahl && P.alleText) log.insertAdjacentHTML('afterbegin', '<div class="pf-e"><b>'+P.alleText+'</b></div>');
      }, true);
    });
  }

  /* Kunde: drei Fragen aus sechs, die anklagende Frage beendet das Gespraech */
  (function(){
    var K=Q.kunde, box=stage.querySelector('.pf-panel[data-p="kunde"] .pf-fr'),
        rest=stage.querySelector('.pf-panel[data-p="kunde"] .pf-rest'),
        log=stage.querySelector('.pf-panel[data-p="kunde"] [data-log]');
    function restText(){
      var n=3-Z.fragen;
      rest.textContent=(Z.anklage||n<=0) ? U('fragenAus') : U('fragenRest').replace('{n}', n);
    }
    K.fragen.forEach(function(f, i){
      var b=document.createElement('button'); b.type='button'; b.innerHTML=f.q;
      b.addEventListener('click', function(){
        if(fertig || Z.anklage || Z.fragen>=3 || b.classList.contains('gefragt')) return;
        Z.fragen++; b.classList.add('gefragt'); b.disabled=true;
        befund('kunde:'+i, f.kl);
        if(f.kl==='anklage'){ Z.anklage=true; try{ SND.bad(); }catch(e){} }
        log.insertAdjacentHTML('afterbegin', eintrag('', '<b>'+f.q+'</b><br>'+f.a, f.kl));
        if(Z.anklage || Z.fragen>=3){
          box.querySelectorAll('button').forEach(function(x){ x.disabled=true; });
          status('kunde', Z.anklage ? KL('anklage') : U('geprueft'), true);
        } else status('kunde', Z.fragen+' / 3');
        restText();
      });
      box.appendChild(b);
    });
    restText();
  })();

  /* Praxis: Anruf, kostenlos */
  (function(){
    var A=Q.praxis.anruf, btn=stage.querySelector('.pf-call'),
        log=stage.querySelector('.pf-panel[data-p="praxis"] [data-log]');
    btn.addEventListener('click', function(){
      if(fertig || Z.praxis) return;
      Z.praxis=true; btn.disabled=true; btn.style.display='none';
      befund('praxis', A.kl);
      log.innerHTML=bild(A.img)+eintrag(A.name||'', A.text, A.kl)+bild(A.img2);
      status('praxis', U('geprueft'), true);
    });
  })();

  function punkte(){
    var P=d.punkte||{}, p=0, max=d.p||30;
    if(P.art==='felder'){
      var fs=P.felder||[], n=fs.filter(function(f){ return Z.papier[f]; }).length;
      p=fs.length ? Math.round(max*n/fs.length) : 0;
    } else {
      p=d.hinweiseMax ? Math.round(max*Z.hinweise/d.hinweiseMax) : 0;
    }
    if(Z.anklage) p-=10;
    return p;
  }
  function beenden(){
    if(fertig) return; fertig=true;
    var g=document.getElementById('pfGenug'); if(g) g.disabled=true;
    stage.querySelectorAll('.pf-q,.pf-fr button,.pf-call').forEach(function(b){ b.disabled=true; });
    var p=punkte();
    var z=document.getElementById('pfZahl');
    var zeile=z ? z.textContent : '';
    fbBlock(stage.querySelector('#fbz'), p>=(d.p||30), U('fertigH')+' · '+(p>0?'+':'')+p,
      zeile+(d.schlussText?'<br><br>'+d.schlussText:''), function(){
        var l=document.getElementById('pfLeiste'); if(l) l.remove();
        done(p, 0);
      });
    try{ stage.querySelector('#fbz').scrollIntoView({behavior:'smooth',block:'center'}); }catch(e){}
  }
};

/* ---------------------------------------------------------------------
   entscheidung
   d = {kicker,title,key,img,p, hinweiseMax,
        stufen:{verweigert:[{ab:2,p:50,text,h}], abgegeben:[{geprueft:true,p,text,h}]},
        bilder:{verweigert:[...], abgegeben:[...]}, expl}
   verweigert: erste Stufe mit hinweise>=ab · abgegeben: geprueft = mindestens
   ein Feld des Papiers angetippt.
--------------------------------------------------------------------- */
function befundListe(Z, d){
  var zeilen=[], txt=d.befundTexte||{};
  var RANG={hinweis:0,anklage:1,verhalten:2,neutral:3,sauber:4};
  Object.keys(Z.befunde).sort(function(a,b){ return (RANG[Z.befunde[a]]||9)-(RANG[Z.befunde[b]]||9); }).forEach(function(id){
    var kl=Z.befunde[id], name=txt[id];
    if(name) zeilen.push('<div class="pf-e">'+chip(kl)+name+'</div>');
  });
  return '<div class="pf-sum"><h4>'+U('gesammelt')+'</h4>'+
    (zeilen.length ? '<div class="pf-log">'+zeilen.join('')+'</div>' : '<div>'+U('keine')+'</div>')+
    '<div class="pf-zl">'+leisteText(d, Z.hinweise).replace(/<\/?i>/g,'')+'</div></div>';
}
Mech.entscheidung=function(host, d, done){
  stil();
  var Z=pfZustand(d.key), fin=false;
  host.innerHTML='<div class="stage"><div class="stage-head"><div class="kicker">'+d.kicker+'</div>'+
    '<div class="stage-title">'+d.title+'</div></div><div class="stage-body">'+
    bild(d.img)+befundListe(Z, d)+
    '<div class="pf-wahl"><button type="button" data-w="abgegeben">'+U('abgeben')+'</button>'+
    '<button type="button" class="v" data-w="verweigert">'+U('verweigern')+'</button></div>'+
    '<div id="pfFolge"></div><div id="fbz"></div></div></div>';
  host.querySelectorAll('.pf-wahl button').forEach(function(b){
    b.addEventListener('click', function(){
      if(fin) return; fin=true;
      host.querySelectorAll('.pf-wahl button').forEach(function(x){ x.disabled=true; });
      var w=b.dataset.w; Z.entscheid=w; Z.hinweiseBeiEntscheid=Z.hinweise;
      var geprueft=Object.keys(Z.papier).length>0;
      var stufe=(d.stufen[w]||[]).filter(function(s){
        if(s.praxis && !Z.praxis) return false; /* R03 R3-313: Stufe nur nach Praxisanruf */
        if(s.ab!=null) return Z.hinweise>=s.ab;
        if(s.geprueft!=null) return s.geprueft===geprueft;
        return true;
      })[0] || {p:0,text:'',h:''};
      Z.punkteEntscheid=stufe.p||0;
      host.querySelector('#pfFolge').innerHTML=(d.bilder[w]||[]).map(bild).join('');
      fbBlock(host.querySelector('#fbz'), (stufe.p||0)>=(d.p||40), (stufe.h||'')+' · +'+(stufe.p||0),
        stufe.text, function(){ done(stufe.p||0, 0); });
      try{ host.querySelector('#pfFolge').scrollIntoView({behavior:'smooth',block:'start'}); }catch(e){}
    });
  });
};

/* ---------------------------------------------------------------------
   persona · Kundentyp (PLAN Abschnitt 3)
   d = {kicker,title,img,imgNach,zitat,typen:[..],typOk,pTyp,pAntwort,
        antworten:[{l:'A',t,ok,brauchtHinweis}], key, expl}
--------------------------------------------------------------------- */
Mech.persona=function(host, d, done){
  stil();
  var Z=pfZustand(d.key), pTyp=0;
  var mitHinweis=(Z.hinweiseBeiEntscheid||0)>0;
  host.innerHTML='<div class="stage"><div class="stage-head"><div class="kicker">'+d.kicker+'</div>'+
    '<div class="stage-title">'+d.title+'</div></div><div class="stage-body">'+
    bild(d.img)+'<div class="pf-zitat">'+d.zitat+'</div>'+
    '<div class="pf-frage">'+U('typFrage')+'</div><div class="pf-typen"></div>'+
    '<div id="pfAntw" hidden><div class="pf-frage">'+U('antwortFrage')+'</div><div class="pf-fr"></div></div>'+
    '<div id="pfNach"></div><div id="fbz"></div></div></div>';
  var tb=host.querySelector('.pf-typen');
  d.typen.forEach(function(ty){
    var b=document.createElement('button'); b.type='button'; b.textContent=ty;
    b.addEventListener('click', function(){
      if(tb.dataset.fertig) return; tb.dataset.fertig='1';
      var ok=(ty===d.typOk); pTyp=ok?(d.pTyp||10):0;
      tb.querySelectorAll('button').forEach(function(x){ x.disabled=true;
        if(x.textContent===d.typOk) x.classList.add('correct'); });
      if(!ok) b.classList.add('wrong');
      try{ (ok?SND.good:SND.bad)(); }catch(e){}
      fbNote(host, (ok?U('typOk'):U('typNo'))+' · +'+pTyp);
      antwortenZeigen();
    });
    tb.appendChild(b);
  });
  function antwortenZeigen(){
    var box=host.querySelector('#pfAntw'); box.hidden=false;
    var fr=box.querySelector('.pf-fr'), fin=false;
    d.antworten.filter(function(a){ return (!a.brauchtHinweis || mitHinweis) && (!a.brauchtAnruf || Z.praxis) && (!a.ohneAnruf || !Z.praxis); }).forEach(function(a){ /* R03 R3-314: Aussage zur Praxis nur nach dem Anruf */
      var b=document.createElement('button'); b.type='button';
      b.innerHTML='<b>'+a.l+'</b> · '+a.t;
      b.addEventListener('click', function(){
        if(fin) return; fin=true;
        fr.querySelectorAll('button').forEach(function(x){ x.disabled=true; });
        b.classList.add(a.ok?'correct':'wrong');
        var pA=a.ok?(d.pAntwort||15):0, ges=pTyp+pA;
        host.querySelector('#pfNach').innerHTML=bild(d.imgNach);
        fbBlock(host.querySelector('#fbz'), ges>=(d.p||25), (a.ok?d.okH:d.badH)+' · +'+ges, d.expl,
          function(){ done(ges, 0); });
      });
      fr.appendChild(b);
    });
    try{ box.scrollIntoView({behavior:'smooth',block:'start'}); }catch(e){}
  }
};

/* ---------------------------------------------------------------------
   bilanz
   d = {kicker,title,img,imgSchluss,p, zeilen:[{key,label,soll,art:'hinweise'|'geprueft',feld}],
        texte:{'verweigert+abgegeben':..., ...}, schluss, richtig:{r1:'verweigert',r2:'abgegeben'}}
--------------------------------------------------------------------- */
Mech.bilanz=function(host, d, done){
  stil();
  run.pf=run.pf||{};
  var zeilen=d.zeilen.map(function(z){
    var Z=run.pf[z.key]||{}, e=Z.entscheid;
    var ent=e ? U(e) : U('fehlt');
    var gut=(e===d.richtig[z.key]);
    var wert = z.art==='hinweise'
      ? (Z.hinweiseBeiEntscheid!=null && e ? Z.hinweiseBeiEntscheid : (Z.hinweise||0))+' / '+z.max
      : (Z.papier && Object.keys(Z.papier).length ? U('ja') : U('nein'));
    return '<tr><td>'+z.label+'</td><td>'+z.soll+'</td><td class="'+(gut?'gut':'schlecht')+'">'+
      z.entLabel+' '+ent+'</td><td>'+z.feld+' '+wert+'</td></tr>';
  }).join('');
  var e1=(run.pf.r1||{}).entscheid, e2=(run.pf.r2||{}).entscheid;
  var kombi=d.texte[(e1||'-')+'+'+(e2||'-')]||'';
  var beide=(e1===d.richtig.r1 && e2===d.richtig.r2), p=beide?(d.p||15):0;
  host.innerHTML='<div class="stage"><div class="stage-head"><div class="kicker">'+d.kicker+'</div>'+
    '<div class="stage-title">'+d.title+'</div></div><div class="stage-body">'+
    bild(d.img)+'<table class="pf-tab">'+zeilen+'</table>'+
    (kombi?'<p class="pf-text">'+kombi+'</p>':'')+bild(d.imgSchluss)+
    '<div id="fbz"></div></div></div>';
  fbBlock(host.querySelector('#fbz'), beide, (beide?U('bilanzOk'):U('bilanzNo'))+' · +'+p, d.schluss,
    function(){ done(p, 0); });
};


/* =====================================================================
   Stufe pruef_abgaberang_01 · «111 oder 128?» · Technik 07.12.2026
   Neue Mechaniken: nachpruefung · korrektur. Erweiterungen, die nur
   greifen, wenn die Daten es verlangen (andere Stufen unveraendert):
     rezept   d.doc.type==='m16r4'  rotes Muster 16 mit vier Taxzeilen,
                                    -5 je falschem Feld, Boden 0
     euro     d.ledgerVon(run)       Abrechnung aus dem Zustand der Runde
     bilanz   d.art==='abgaberang'   eigene Zahlen, dann die Korrektur
   Gemeinsamer Zustand: run.pa = {z:{1:'1',2:'2',3:'8'}, korr:'A'}
   Gespeichert wird die ERSTE Wahl (das Urteil des Spielers). Weitere
   Versuche bis zum Richtigen kosten je 5 Punkte, Boden 0 je Schritt.
   Belege (Patientenakte, Ordner Nichtverfuegbarkeit, Software) sind
   Textebenen ueber leeren Bildern, ausgeschnitten mit lupe().
===================================================================== */
var UI2={
  de:{beleg:'Beleg öffnen', zu:'Schließen', faktor:'Faktor', gedruckt:'gedruckt', ich:'meine Zahl', richtig:'richtig',
      bleibt:'bleibt', aendern:'ändern auf', abzug:'<bdi dir="ltr">−5</bdi>', zeile:'Zeile', fehlt:'—', korr:'Korrektur'},
  en:{beleg:'Open record', zu:'Close', faktor:'Factor', gedruckt:'printed', ich:'my number', richtig:'correct',
      bleibt:'stays', aendern:'change to', abzug:'<bdi dir="ltr">−5</bdi>', zeile:'Line', fehlt:'—', korr:'Correction'},
  ar:{beleg:'افتح المستند', zu:'إغلاق', faktor:'العامل', gedruckt:'المطبوع', ich:'رقمي', richtig:'الصحيح',
      bleibt:'يبقى', aendern:'أغيّره إلى', abzug:'<bdi dir="ltr">−5</bdi>', zeile:'السطر', fehlt:'—', korr:'التصحيح'}
};
function U2(k){ var L=UI2[state.lang]||UI2.de; return L[k]!=null?L[k]:UI2.de[k]; }
var CSS2=[
'.pa-lupe{position:relative;overflow:hidden;border-radius:12px;border:2px solid var(--ink);margin:8px 0;container-type:inline-size;background:#c99a63}',
'.pa-lupe>img{position:absolute;max-width:none;display:block}',
'.pa-l{position:absolute;color:#23272E;font-family:Inter,Arial,sans-serif;line-height:1.32;white-space:nowrap;overflow:hidden}',
'.pa-l b{font-weight:800}',
'.pa-l .gr{color:#1f7a3a;font-weight:800}',
'.pa-l .rt{color:#b3121f;font-weight:800}',
'.pa-bilder{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
'.pa-bilder .pf-bild{margin:8px 0 0}',
'.pa-fakt{direction:ltr;text-align:left;background:#fff;border:1px solid var(--line);border-left:4px solid #23272E;border-radius:10px;padding:9px 12px;margin:8px 0;font-size:13px;line-height:1.5;font-family:"Courier New",Courier,monospace}',
'.pa-fakt b{font-family:Inter,Arial,sans-serif}',
'.pa-key{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0;direction:ltr}',
'.pa-key small{font-size:11px;color:var(--soft);font-family:"Courier New",Courier,monospace}',
'.pa-key .pa-d{width:34px;height:40px;border:2px solid #e3000f;background:#fff;display:flex;align-items:center;justify-content:center;font:700 22px "Courier New",Courier,monospace;color:#111;border-radius:4px}',
'.pa-key .pa-d.an{outline:3px solid #F29E1F;outline-offset:2px}',
'.pa-key .pa-d.neu{color:#1d3b8f}',
'.pa-belege{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0}',
'.pa-belege button{flex:1 1 140px;border:2px solid var(--ink);background:#fff;border-radius:12px;padding:9px 10px;font:inherit;font-size:13px;font-weight:700;cursor:pointer;color:var(--ink)}',
'.pa-belege button.gesehen{background:#eef6f4}',
'.pa-modal{position:fixed;inset:0;z-index:80;background:rgba(20,20,20,.72);display:flex;align-items:center;justify-content:center;padding:14px}',
'.pa-modal .pa-mi{width:min(100%,720px);background:var(--bg,#fff);border-radius:14px;padding:12px}',
'.pa-modal .pa-mi h4{margin:0 0 4px;font-size:14px}',
'.pa-modal .pa-zu{width:100%;margin-top:8px;padding:11px;border:0;border-radius:10px;background:var(--ink);color:#fff;font:inherit;font-weight:700;cursor:pointer}',
'.pa-ziff{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:8px 0;direction:ltr}',
'.pa-ziff button{padding:10px 4px;border-radius:12px;border:2px solid var(--line);background:#fff;font:inherit;cursor:pointer;color:var(--ink)}',
'.pa-ziff button b{display:block;font:700 24px "Courier New",Courier,monospace}',
'.pa-ziff button span{display:block;font-size:11px;color:var(--soft)}',
'.pa-ziff button.correct{border-color:#2C7A78;background:#dff3ef}',
'.pa-ziff button.wrong{border-color:#E63946;background:#fde2e4}',
'.pa-ziff button:disabled{cursor:default}',
'.pa-tab td{text-align:center}',
'.pa-tab td:first-child{text-align:start}',
'.pa-tab th{font-size:11px;color:var(--soft);font-weight:700;padding:4px;text-align:center}',
'.pa-tab th:first-child{text-align:start}',
'.pa-code{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;direction:ltr;font:700 22px "Courier New",Courier,monospace;margin:4px 0 12px}',
'.pa-code s{color:#999}',
'.pa-code .gut{color:#1f6b5c}.pa-code .schlecht{color:#b3121f}',
'.pa-folge{font-weight:700;font-size:14px;margin:12px 0 6px}',
'.eu-line.verlust b{color:#b3121f}'
].join('\n');
function stil2(){
  stil();
  if(document.getElementById('paStil')) return;
  var s=document.createElement('style'); s.id='paStil'; s.textContent=CSS2; document.head.appendChild(s);
}
function paZustand(){ run.pa=run.pa||{z:{}, korr:null}; return run.pa; }
function mischen(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)), t=a[i]; a[i]=a[j]; a[j]=t; } return a; }

/* Ausschnitt eines Bildes mit Textebenen. c = Ausschnitt in Prozent des
   Bildes {x0,y0,x1,y1}; L = [{x,y,w,fs,h}] ebenfalls in Bildprozent, fs in cqw. */
function lupe(src, c, L, bildW, bildH){
  bildW=bildW||16; bildH=bildH||9;
  var bw=c.x1-c.x0, bh=c.y1-c.y0;
  var html='<div class="pa-lupe" style="aspect-ratio:'+(bw*bildW).toFixed(1)+'/'+(bh*bildH).toFixed(1)+'">'+
    '<img src="'+src+'" alt="" style="width:'+(10000/bw).toFixed(3)+'%;height:'+(10000/bh).toFixed(3)+'%;left:'+(-c.x0*100/bw).toFixed(3)+'%;top:'+(-c.y0*100/bh).toFixed(3)+'%">';
  (L||[]).forEach(function(l){
    html+='<div class="pa-l" dir="ltr" style="left:'+((l.x-c.x0)*100/bw).toFixed(2)+'%;top:'+((l.y-c.y0)*100/bh).toFixed(2)+'%;width:'+(l.w*100/bw).toFixed(2)+'%;font-size:'+(l.fs||3.2)+'cqw">'+l.h+'</div>';
  });
  return html+'</div>';
}
function fakten(z){ return z&&z.length ? '<div class="pa-fakt">'+z.join('<br>')+'</div>' : ''; }
function schluessel(pa, pos){
  var d=[1,2,3].map(function(k){
    var v=pa.z[k]!=null ? pa.z[k] : '1';
    return '<span class="pa-d'+(k===pos?' an':'')+(pa.z[k]!=null&&pa.z[k]!=='1'?' neu':'')+'">'+v+'</span>';
  }).join('');
  return '<div class="pa-key"><small>02567024</small><small>'+U2('faktor')+'</small>'+d+'<small>0,00</small></div>';
}
/* Belege als Fenster: ueber der Buehne, schliessbar, beliebig oft */
function belegeLeiste(host, belege){
  if(!belege || !belege.length) return '';
  setTimeout(function(){
    host.querySelectorAll('.pa-belege button').forEach(function(b){
      b.addEventListener('click', function(){
        var B=belege[+b.dataset.i]; b.classList.add('gesehen');
        var m=document.createElement('div'); m.className='pa-modal'; m.id='paModal';
        m.innerHTML='<div class="pa-mi"><h4>'+B.name+'</h4>'+lupe(B.img, B.c, B.layer)+
          '<button type="button" class="pa-zu">'+U2('zu')+'</button></div>';
        document.body.appendChild(m);
        function zu(){ m.remove(); }
        m.querySelector('.pa-zu').addEventListener('click', zu);
        m.addEventListener('click', function(e){ if(e.target===m) zu(); });
        var w=setInterval(function(){ if(!document.body.contains(b)){ clearInterval(w); zu(); } }, 400);
      });
    });
  },0);
  return '<div class="pa-belege">'+belege.map(function(B,i){
    return '<button type="button" data-i="'+i+'">'+B.name+'</button>'; }).join('')+'</div>';
}
function kopf(d, inhalt){
  return '<div class="stage"><div class="stage-head"><div class="kicker">'+d.kicker+'</div>'+
    '<div class="stage-title">'+d.title+'</div></div><div class="stage-body">'+inhalt+'<div id="fbz"></div></div></div>';
}

/* ---------------------------------------------------------------------
   rezept · m16r4 · Apothekendruck mit vier Taxzeilen
   d = {p, doc:{type:'m16r4', set, checks, taxe:{zeilen,brutto,abgabe}, sig},
        text, answer:'fak1', wrong:{feld:text}, okH, expl}
--------------------------------------------------------------------- */
var rezeptAlt=Mech.rezept;
Mech.rezept=function(host, d, done){
  if(!(d.doc && d.doc.type==='m16r4')) return rezeptAlt(host, d, done);
  stil2();
  host.innerHTML=kopf(d, (d.text?'<p class="pf-text">'+d.text+'</p>':'')+'<div class="pf-m16"></div>');
  var p=d.p||25, falsch={}, fin=false;
  pcM16Laden(function(fehler){
    var wrap=host.querySelector('.pf-m16'); if(!wrap || !document.body.contains(wrap)) return;
    if(fehler || !(window.M16 && M16.rot)) return fbBlock(host.querySelector('#fbz'), false, '—', '', function(){ done(0,0); });
    var I=M16.rot.create(wrap);
    I.clear(); I.set(d.doc.set||{});
    (d.doc.checks||[]).forEach(function(c){ I.check(c,true); });
    I.taxe(d.doc.taxe);
    if(d.doc.sig){ var sig=I.el.querySelector('.sig');
      if(sig){ var s=document.createElement('span'); s.className='pf-sig'; s.textContent=d.doc.sig; sig.insertBefore(s, sig.lastElementChild); } }
    I.target(d.answer);
    I.onTap(function(f, ok){
      if(fin) return;
      if(!ok){
        var n=f.replace(/\d$/,'');
        var note=(d.wrong && (d.wrong[f] || d.wrong[n])) || '';
        if(!falsch[f]){ falsch[f]=true; p=Math.max(0, p-5); try{ SND.bad(); }catch(e){} note=(note?note+' ':'')+'<b>'+U2('abzug')+'</b>'; }
        if(note) fbNote(host, note);
        return;
      }
      fin=true; if(I.lehre) I.lehre(true);
      fbBlock(host.querySelector('#fbz'), p>=(d.p||25), d.okH+' · +'+p, d.expl, function(){ done(p, 0); });
      try{ host.querySelector('#fbz').scrollIntoView({behavior:'smooth',block:'center'}); }catch(e){}
    });
  });
};

/* ---------------------------------------------------------------------
   nachpruefung · eine gedruckte Ziffer pruefen und berichtigen
   d = {kicker,title,p, pos:1..3, bilder:[..], lupe:{img,c,layer}, fakten:[..],
        belege:[{name,img,c,layer}], ziffern:[{z,ok,fb}],
        folge:{frage, antworten:[{t,ok,fb}]}, okH, expl, imgNach}
--------------------------------------------------------------------- */
Mech.nachpruefung=function(host, d, done){
  stil2();
  var pa=paZustand(), p=d.p||25, fin=false;
  var bilder=(d.bilder||[]).length>1 ? '<div class="pa-bilder">'+d.bilder.map(bild).join('')+'</div>' : (d.bilder||[]).map(bild).join('');
  host.innerHTML=kopf(d,
    bilder+(d.lupe?lupe(d.lupe.img, d.lupe.c, d.lupe.layer):'')+fakten(d.fakten)+
    belegeLeiste(host, d.belege)+'<div id="paKey">'+schluessel(pa, d.pos)+'</div>'+
    '<div class="pa-ziff"></div><div id="paFolge"></div><div id="paNach"></div>');
  var box=host.querySelector('.pa-ziff');
  function abzug(note){ p=Math.max(0, p-5); try{ SND.bad(); }catch(e){} fbNote(host, (note||'')+' <b>'+U2('abzug')+'</b>'); }
  d.ziffern.forEach(function(o){
    var b=document.createElement('button'); b.type='button';
    b.innerHTML='<b>'+o.z+'</b><span>'+(o.z===d.gedruckt?U2('bleibt'):U2('aendern'))+'</span>';
    b.addEventListener('click', function(){
      if(fin || b.disabled) return;
      if(pa.z[d.pos]==null){ pa.z[d.pos]=o.z; }
      if(!o.ok){ b.classList.add('wrong'); b.disabled=true; return abzug(o.fb); }
      box.querySelectorAll('button').forEach(function(x){ x.disabled=true; });
      b.classList.add('correct'); try{ SND.good(); }catch(e){}
      var k=host.querySelector('#paKey .pa-d:nth-of-type('+d.pos+')');
      if(k){ k.textContent=o.z; if(o.z!=='1') k.classList.add('neu'); k.classList.remove('an'); }
      if(d.folge) folge(); else ende();
    });
    box.appendChild(b);
  });
  function folge(){
    var F=d.folge, z=host.querySelector('#paFolge');
    z.innerHTML='<div class="pa-folge">'+F.frage+'</div><div class="pf-fr"></div>';
    var fr=z.querySelector('.pf-fr');
    mischen(F.antworten).forEach(function(a){
      var b=document.createElement('button'); b.type='button'; b.innerHTML=a.t;
      b.addEventListener('click', function(){
        if(fin || b.disabled) return;
        if(!a.ok){ b.classList.add('wrong'); b.disabled=true; return abzug(a.fb); }
        fr.querySelectorAll('button').forEach(function(x){ x.disabled=true; });
        b.classList.add('correct'); try{ SND.good(); }catch(e){}
        ende();
      });
      fr.appendChild(b);
    });
    try{ z.scrollIntoView({behavior:'smooth',block:'start'}); }catch(e){}
  }
  function ende(){
    fin=true;
    if(d.imgNach) host.querySelector('#paNach').innerHTML=bild(d.imgNach);
    fbBlock(host.querySelector('#fbz'), p>=(d.p||25), d.okH+' · +'+p, d.expl, function(){ done(p, 0); });
    try{ host.querySelector('#fbz').scrollIntoView({behavior:'smooth',block:'center'}); }catch(e){}
  }
};

/* ---------------------------------------------------------------------
   korrektur · eine von vier, mit Folgen verschiedener Schwere
   d = {kicker,title,p, bilder, text, antworten:[{id,t,ok,fb,bild}], okH, expl, imgNach}
   run.pa.korr = id der ersten Wahl. B/C (folge:'zerstoert') machen die
   Zeile abrechnungsunfaehig; das zeigen euro und bilanz.
--------------------------------------------------------------------- */
Mech.korrektur=function(host, d, done){
  stil2();
  var pa=paZustand(), p=d.p||30, fin=false;
  host.innerHTML=kopf(d, (d.bilder||[]).map(bild).join('')+(d.text?'<p class="pf-text">'+d.text+'</p>':'')+
    '<div class="pf-fr"></div><div id="paNach"></div>');
  var fr=host.querySelector('.pf-fr'), nach=host.querySelector('#paNach');
  mischen(d.antworten).forEach(function(a){
    var b=document.createElement('button'); b.type='button'; b.innerHTML=a.t;
    b.addEventListener('click', function(){
      if(fin || b.disabled) return;
      if(pa.korr==null) pa.korr=a.id;
      if(a.bild) nach.innerHTML=bild(a.bild);
      if(!a.ok){ b.classList.add('wrong'); b.disabled=true; p=Math.max(0,p-5); try{ SND.bad(); }catch(e){}
        return fbNote(host, a.fb+' <b>'+U2('abzug')+'</b>'); }
      fin=true; fr.querySelectorAll('button').forEach(function(x){ x.disabled=true; });
      b.classList.add('correct'); try{ SND.good(); }catch(e){}
      nach.innerHTML=bild(d.imgNach);
      var zus=(d.folgeText && d.folgeText[pa.korr]) ? '<p class="pf-text"><b>'+d.folgeText[pa.korr]+'</b></p>' : '';
      fbBlock(host.querySelector('#fbz'), p>=(d.p||30), d.okH+' · +'+p, zus+d.expl, function(){ done(p, 0); });
      try{ host.querySelector('#fbz').scrollIntoView({behavior:'smooth',block:'center'}); }catch(e){}
    });
    fr.appendChild(b);
  });
};

/* euro mit Abrechnung aus dem Zustand: d.ledgerVon(run) -> {ledger, vorText} */
var euroAlt=Mech.euro;
Mech.euro=function(host, d, done){
  if(typeof d.ledgerVon!=='function') return euroAlt(host, d, done);
  stil2();
  var r=d.ledgerVon(run)||{}, c={}, k;
  for(k in d) c[k]=d[k];
  c.ledger=r.ledger; c.expl=(r.vorText?'<p class="pf-text"><b>'+r.vorText+'</b></p>':'')+d.expl;
  euroAlt(host, c, done);
  if(d.bilder){ var b=host.querySelector('.stage-body'); if(b) b.insertAdjacentHTML('afterbegin', '<div class="pa-bilder">'+d.bilder.map(bild).join('')+'</div>'); }
};

/* bilanz · art 'abgaberang': drei eigene Ziffern, dann die Korrektur */
var bilanzAlt=Mech.bilanz;
Mech.bilanz=function(host, d, done){
  if(d.art!=='abgaberang') return bilanzAlt(host, d, done);
  stil2();
  var pa=paZustand(), alleRichtig=true, zeilen='';
  d.zeilen.forEach(function(z, i){
    var k=i+1, ich=pa.z[k], ok=(ich===z.soll); if(!ok) alleRichtig=false;
    zeilen+='<tr><td>'+z.label+'</td><td>1</td><td class="'+(ok?'gut':'schlecht')+'">'+(ich==null?U2('fehlt'):ich)+'</td><td>'+z.soll+'</td></tr>';
  });
  var mein=[1,2,3].map(function(k){ return pa.z[k]==null?'?':pa.z[k]; }).join('');
  var soll=d.zeilen.map(function(z){ return z.soll; }).join('');
  var korr=pa.korr, korrOk=(korr==='A');
  var fall = !alleRichtig ? 'falsch' : (korr==='B'||korr==='C') ? 'zerstoert' : korr==='A' ? 'ok' : 'falsch';
  var pt=(alleRichtig && korrOk) ? (d.p||20) : 0;
  var raus = korr==='A' ? mein : (korr==='D' || korr==null) ? '111' : mein;
  var layer=[0,1,2].map(function(i){
    var z=d.zeilen[i], ich=pa.z[i+1], ok=(ich===z.soll);
    return {x:29, y:[36.3,50.5,64.7][i], w:43, fs:4.6,
      h:'<b>'+(i+1)+'</b> · '+z.kurz+' &nbsp; 1 → <span class="'+(ok?'gr':'rt')+'">'+(ich==null?'?':ich)+'</span>'};
  });
  host.innerHTML=kopf(d,
    lupe(d.img, {x0:18,y0:28,x1:82,y1:82}, layer)+
    '<table class="pf-tab pa-tab"><tr><th>'+U2('zeile')+'</th><th>'+U2('gedruckt')+'</th><th>'+U2('ich')+'</th><th>'+U2('richtig')+'</th></tr>'+zeilen+'</table>'+
    '<div class="pa-code"><s>111</s><span>→</span><span class="'+(mein===soll?'gut':'schlecht')+'">'+mein+'</span>'+
      (mein!==soll?'<span>→</span><span class="gut">'+soll+'</span>':'')+'</div>'+
    '<div class="pf-sum"><h4>'+U2('korr')+'</h4><div>'+(d.korrLabel[korr]||U2('fehlt'))+'</div>'+
      '<div class="pf-zl">'+d.rausLabel.replace('{c}', raus)+'</div></div>'+
    '<p class="pf-text">'+d.texte[fall]+'</p>'+bild(d.imgSchluss));
  fbBlock(host.querySelector('#fbz'), pt>0, (pt>0?d.okH:d.badH)+' · +'+pt, d.schluss, function(){ done(pt, 0); });
};


/* =====================================================================
   Stufe pruef_ausnahmen_01 · «Derselbe Fehler, sechs Ergebnisse»
   Technik 12.12.2026. Neue Mechanik: sortierung. Erweiterungen, die nur
   greifen, wenn die Daten es verlangen (andere Stufen unveraendert):
     comic        d.extra = {bilder:[..], lupe:{img,c,layer}} unter dem Panel
     rezept       d.doc.type==='m16btm'  Muster 16 (m16.js) gelb gefaerbt,
                  erst das Feld, dann der Fristrechner (Datumsstreifen)
     nachpruefung d.antworten ohne d.ziffern: eine Frage, vier Antworten
     truefalse    d.bilder (Bilderreihe oben), d.karten (Datenkarten)
     euro         d.karten / d.tabelle oben, Begruendung der gewaehlten Option
     bilanz       d.art==='text': Bild und Text, keine Punkte
   Datenkarten (Info-Recall-Regel): jede Karte zeigt Rezeptart,
   Arzneimittel, Ausstellung, letzten Tag, Abgabe, Ueberschreitung.
===================================================================== */
var UI3={
  de:{art:'Rezeptart', am:'Arzneimittel', aus:'Ausstellung', letzt:'Letzter Tag', abg:'Abgabe', ueb:'Überschreitung',
      tag:'Tag', tage:'Tage', ausstellung:'Ausstellung', ok:'Bestätigen', karte:'Karte', von:'von', ablage:'Ablage wählen'},
  en:{art:'Prescription type', am:'Medicine', aus:'Issued', letzt:'Last day', abg:'Dispensed', ueb:'Overrun',
      tag:'day', tage:'days', ausstellung:'Issue', ok:'Confirm', karte:'Card', von:'of', ablage:'Choose a tray'},
  ar:{art:'نوع الوصفة', am:'الدواء', aus:'تاريخ التحرير (Ausstellungsdatum)', letzt:'آخر يوم', abg:'تاريخ الصرف (Abgabedatum)', ueb:'مقدار تجاوز المهلة (Frist)',
      tag:'يوم', tage:'أيام', ausstellung:'تاريخ التحرير', ok:'تأكيد', karte:'البطاقة', von:'من', ablage:'اختر الصندوق'}
};
function U3(k){ var L=UI3[state.lang]||UI3.de; return L[k]!=null?L[k]:UI3.de[k]; }
var CSS3=[
'.au-karte{background:#fff;border:2px solid var(--ink);border-radius:12px;padding:10px 12px;margin:8px 0;font-size:13px;line-height:1.45}',
'.au-karte .au-kopf{font-weight:800;font-size:14px;margin-bottom:4px}',
'.au-karte .au-z{display:flex;justify-content:space-between;gap:10px;border-top:1px solid var(--line);padding:3px 0}',
'.au-karte .au-z span{color:var(--soft)}.au-karte .au-z b{text-align:end}',
'.au-karte .au-z.warn b{color:#b3121f}',
'.au-zahl{font-size:12px;color:var(--soft);margin:6px 0 0}',
'.au-koerbe{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:8px 0}',
'.au-korb{border:2px solid var(--line);border-radius:12px;background:#fff;padding:0;overflow:hidden;cursor:pointer;font:inherit;color:var(--ink);text-align:center}',
'.au-korb img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover}',
'.au-korb b{display:block;padding:7px 4px 2px;font-size:14px}',
'.au-korb .au-in{display:flex;flex-direction:column;gap:3px;padding:0 6px 8px;font-size:11.5px}',
'.au-korb .au-in i{font-style:normal;background:#dff3ef;border-radius:6px;padding:2px 4px}',
'.au-korb .au-in i.spaet{background:#fde2e4}',
'.au-korb:disabled{cursor:default}',
'.au-karte.springt{animation:auSpr .4s ease}',
'@keyframes auSpr{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}',
'.au-grund{background:#fde2e4;border-radius:10px;padding:8px 10px;margin:6px 0;font-size:13px;font-weight:700;color:#8b0f1a}',
'.au-streifen{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin:8px 0;direction:ltr}',
'.au-extra{display:flex;flex-direction:column}.au-extra .pf-bild,.au-extra .pa-lupe{margin:8px 0}',
'.panel-next.au-weiter{position:static;align-self:flex-end;margin:6px 0 0}.panel-next.au-weiter.hidden{display:none}',
'.au-tag{border:2px solid var(--line);border-radius:9px;background:#fff;padding:6px 2px;font:inherit;cursor:pointer;color:var(--ink);text-align:center;line-height:1.15}',
'.au-tag{min-width:0;padding:6px 0}.au-tag b{display:block;font-size:12px;letter-spacing:-.02em}.au-tag small{display:block;font-size:10px;color:var(--soft)}',
'.au-tag.start{background:#f3efe6}.au-tag.an{border-color:#F29E1F;background:#fff4dc}',
'.au-tag.correct{border-color:#2C7A78;background:#dff3ef}.au-tag.wrong{border-color:#E63946;background:#fde2e4}',
'.au-zaehler{text-align:center;font:800 18px Montserrat,Inter,sans-serif;margin:6px 0;direction:ltr}',
'.au-btn{width:100%;padding:12px;border-radius:12px;border:0;background:var(--ink);color:#fff;font:inherit;font-weight:700;cursor:pointer;margin:4px 0 8px}',
'.au-btn:disabled{opacity:.4;cursor:default}',
'.au-tab{width:100%;border-collapse:collapse;font-size:12.5px;margin:6px 0 10px}',
'.au-tab td,.au-tab th{border-top:1px solid var(--line);padding:6px 4px;text-align:start;vertical-align:top}',
'.au-tab th{font-size:11px;color:var(--soft)}',
'.au-bilanz p{font-size:14px;line-height:1.6;margin:0 0 10px}'
].join('\n');
function stil3(){
  stil2();
  if(document.getElementById('auStil')) return;
  var s=document.createElement('style'); s.id='auStil'; s.textContent=CSS3; document.head.appendChild(s);
}
function tageText(n){
  if(state.lang==='ar') return n===1?'يوم واحد':(n===2?'يومان':'<bdi dir="ltr">'+n+'</bdi> أيام');
  return '<bdi dir="ltr">'+n+'</bdi> '+(n===1?U3('tag'):U3('tage'));
}
/* Datenkarte. k = {art, am, aus, letzt, abg, ueb, kopf} (Daten deutsch wie auf dem Papier) */
function datenKarte(k, cls){
  function z(lab, wert, warn){ return '<div class="au-z'+(warn?' warn':'')+'"><span>'+lab+'</span><b><bdi>'+wert+'</bdi></b></div>'; }
  return '<div class="au-karte'+(cls?' '+cls:'')+'">'+(k.kopf?'<div class="au-kopf"><bdi>'+k.kopf+'</bdi></div>':'')+
    z(U3('art'), k.art)+z(U3('am'), k.am)+z(U3('aus'), k.aus)+z(U3('letzt'), k.letzt)+z(U3('abg'), k.abg)+
    '<div class="au-z warn"><span>'+U3('ueb')+'</span><b>'+tageText(k.ueb)+'</b></div></div>';
}
function datenTabelle(karten){
  return '<table class="au-tab"><tr><th>'+U3('art')+'</th><th>'+U3('am')+'</th><th>'+U3('ueb')+'</th></tr>'+
    karten.map(function(k){ return '<tr><td><bdi>'+k.art+'</bdi></td><td><bdi>'+k.am+'</bdi></td><td>'+tageText(k.ueb)+'</td></tr>'; }).join('')+'</table>';
}
function bilderReihe(b){ return !b||!b.length ? '' : (b.length>1 ? '<div class="pa-bilder">'+b.map(bild).join('')+'</div>' : bild(b[0])); }

/* comic + Zusatz unter dem Panel (Umschlag, Bescheid mit Textebene) */
var comicAlt=Mech.comic;
Mech.comic=function(host, d, done){
  comicAlt(host, d, done);
  if(!d.extra) return;
  stil3();
  /* Unter dem Panel; der Weiter-Knopf wandert darunter: erst sehen, dann weiter */
  var panel=host.querySelector('#cpanel'), nx=host.querySelector('#pnext'); if(!panel||!nx) return;
  panel.insertAdjacentHTML('afterend', '<div class="au-extra">'+bilderReihe(d.extra.bilder||[])+(d.extra.lupe?lupe(d.extra.lupe.img, d.extra.lupe.c, d.extra.lupe.layer):'')+'</div>');
  var ex=host.querySelector('.au-extra'); nx.classList.add('au-weiter'); ex.appendChild(nx);
};

/* ---------------------------------------------------------------------
   rezept · m16btm · gelbes Muster 16, dann Fristrechner
   d = {p, bilder:[..], text, doc:{type:'m16btm', set, checks, papier},
        answer:'datum', wrong:{feld:text}, rechner:{bild, von:[t,m,j], tage, loesung, frage},
        okH, expl}
   Punkte: p, je falschem Feld oder falschem Tag −5, Boden 0.
--------------------------------------------------------------------- */
var rezeptAlt2=Mech.rezept;
Mech.rezept=function(host, d, done){
  if(!(d.doc && d.doc.type==='m16btm')) return rezeptAlt2(host, d, done);
  stil3();
  host.innerHTML=kopf(d, bilderReihe(d.bilder)+(d.text?'<p class="pf-text">'+d.text+'</p>':'')+'<div class="pf-m16"></div><div id="auRech"></div>');
  var p=d.p||25, falsch={}, fin=false;
  function abzug(){ p=Math.max(0,p-5); try{ SND.bad(); }catch(e){} }
  pcM16Laden(function(fehler){
    var wrap=host.querySelector('.pf-m16'); if(!wrap || !document.body.contains(wrap)) return;
    if(fehler || !(window.M16 && M16.rot)) return fbBlock(host.querySelector('#fbz'), false, '—', '', function(){ done(0,0); });
    var I=M16.rot.create(wrap);
    I.clear(); I.set(d.doc.set||{});
    (d.doc.checks||[]).forEach(function(c){ I.check(c,true); });
    var blatt=wrap.querySelector('.m16r'); if(blatt && d.doc.papier) blatt.style.setProperty('--paper', d.doc.papier);
    I.target(d.answer);
    I.onTap(function(f, ok){
      if(fin) return;
      if(!ok){
        var n=f.replace(/\d$/,''), note=(d.wrong && (d.wrong[f]||d.wrong[n]))||'';
        if(!falsch[f]){ falsch[f]=true; abzug(); note=(note?note+' ':'')+'<b>'+U2('abzug')+'</b>'; }
        if(note) fbNote(host, note);
        return;
      }
      if(I.lehre) I.lehre(true);
      var z=host.querySelector('#fbz'); if(z) z.innerHTML='';
      rechner();
    });
  });
  function rechner(){
    var R=d.rechner, box=host.querySelector('#auRech');
    var v=R.von, start=new Date(Date.UTC(v[2],v[1]-1,v[0]));
    var loc=state.lang==='ar'?'ar':(state.lang==='en'?'en-GB':'de-DE');
    var tage='';
    for(var i=0;i<R.tage;i++){
      var dt=new Date(start.getTime()+i*86400000);
      var wd=dt.toLocaleDateString(loc,{weekday:'short',timeZone:'UTC'});
      var tt=('0'+dt.getUTCDate()).slice(-2)+'.'+('0'+(dt.getUTCMonth()+1)).slice(-2)+'.';
      tage+='<button type="button" class="au-tag'+(i===0?' start':'')+'" data-i="'+i+'"><b>'+tt+'</b><small>'+wd+'</small></button>';
    }
    box.innerHTML=bild(R.bild)+(R.frage?'<p class="pa-folge">'+R.frage+'</p>':'')+
      '<div class="au-zaehler" id="auZ">'+U3('ausstellung')+' + 0</div><div class="au-streifen">'+tage+'</div>'+
      '<button type="button" class="au-btn" id="auOk" disabled>'+U3('ok')+'</button>';
    var wahl=null, zz=box.querySelector('#auZ'), ok=box.querySelector('#auOk');
    function setze(i){
      wahl=i; box.querySelectorAll('.au-tag').forEach(function(b){ b.classList.toggle('an', +b.dataset.i===i); });
      zz.textContent=U3('ausstellung')+' + '+i; ok.disabled=(i===0);
    }
    var streifen=box.querySelector('.au-streifen');
    streifen.addEventListener('click', function(e){ var b=e.target.closest('.au-tag'); if(b && !fin && !b.disabled) setze(+b.dataset.i); });
    /* Ziehen ueber den Streifen bewegt den Marker mit */
    streifen.addEventListener('pointermove', function(e){
      if(fin || !(e.buttons&1) && e.pointerType==='mouse') return;
      var el=document.elementFromPoint(e.clientX,e.clientY), b=el&&el.closest&&el.closest('.au-tag');
      if(b && !b.disabled && +b.dataset.i!==wahl) setze(+b.dataset.i);
    });
    ok.addEventListener('click', function(){
      if(fin || wahl==null) return;
      var b=box.querySelector('.au-tag[data-i="'+wahl+'"]');
      if(wahl!==R.loesung){ b.classList.add('wrong'); b.disabled=true; abzug(); fbNote(host, '<b>'+U2('abzug')+'</b>'); setze(0); return; }
      fin=true; b.classList.add('correct'); ok.disabled=true; try{ SND.good(); }catch(e){}
      box.querySelectorAll('.au-tag').forEach(function(x){ x.disabled=true; });
      fbBlock(host.querySelector('#fbz'), p>=(d.p||25), d.okH+' · +'+p, d.expl, function(){ done(p,0); });
      try{ host.querySelector('#fbz').scrollIntoView({behavior:'smooth',block:'center'}); }catch(e){}
    });
    try{ box.scrollIntoView({behavior:'smooth',block:'start'}); }catch(e){}
    host._au={setze:setze, ok:function(){ ok.click(); }};
  }
};

/* ---------------------------------------------------------------------
   sortierung · Karten in zwei Ablagen, Korrektur sofort
   d = {kicker,title,p, bilder:[..], text, koerbe:[{id,label,img}],
        karten:[{id, korb, grund, daten:{kopf,art,am,aus,letzt,abg,ueb}, nichtErst}],
        punkteJe, okH, expl}
   Richtig beim ersten Ablegen: punkteJe. Falsch: Karte springt zurueck,
   Begruendung, neuer Versuch ohne Punkte, ohne Abzug.
--------------------------------------------------------------------- */
Mech.sortierung=function(host, d, done){
  stil3();
  var je=d.punkteJe||10, p=0, idx=0, versucht={}, fin=false;
  var karten=mischen(d.karten);
  if(karten[0] && karten[0].nichtErst){ var i2=karten.findIndex(function(k){ return !k.nichtErst; }); if(i2>0){ var t=karten[0]; karten[0]=karten[i2]; karten[i2]=t; } }
  host.innerHTML=kopf(d, bilderReihe(d.bilder)+(d.text?'<p class="pf-text">'+d.text+'</p>':'')+
    '<div class="au-zahl" id="auN"></div><div id="auK"></div><div id="auG"></div>'+
    '<div class="au-koerbe">'+d.koerbe.map(function(k){
      return '<button type="button" class="au-korb" data-k="'+k.id+'"><img src="'+k.img+'" alt=""><b>'+k.label+'</b><div class="au-in"></div></button>'; }).join('')+'</div>');
  var kEl=host.querySelector('#auK'), gEl=host.querySelector('#auG'), nEl=host.querySelector('#auN');
  function zeigen(){
    var k=karten[idx];
    nEl.textContent=U3('karte')+' '+(idx+1)+' '+U3('von')+' '+karten.length+' · '+U3('ablage');
    kEl.innerHTML=datenKarte(k.daten);
  }
  function ablegen(kid){
    if(fin) return;
    var k=karten[idx], ok=(kid===k.korb);
    if(!ok){
      versucht[k.id]=true; try{ SND.bad(); }catch(e){}
      var c=kEl.querySelector('.au-karte'); if(c){ c.classList.remove('springt'); void c.offsetWidth; c.classList.add('springt'); }
      gEl.innerHTML='<div class="au-grund">'+k.grund+'</div>';
      return;
    }
    if(!versucht[k.id]) p+=je;
    try{ SND.good(); }catch(e){}
    gEl.innerHTML='';
    var korb=host.querySelector('.au-korb[data-k="'+kid+'"] .au-in');
    korb.insertAdjacentHTML('beforeend','<i class="'+(versucht[k.id]?'spaet':'')+'"><bdi>'+k.daten.am+'</bdi></i>');
    idx++;
    if(idx<karten.length) return zeigen();
    fin=true; kEl.innerHTML=''; nEl.textContent='';
    host.querySelectorAll('.au-korb').forEach(function(b){ b.disabled=true; });
    var n=p/je;
    fbBlock(host.querySelector('#fbz'), n>=karten.length-1, d.okH.replace('{n}','<bdi dir="ltr">'+n+' / '+karten.length+'</bdi>')+' · +'+p, d.expl, function(){ done(p,0); });
    try{ host.querySelector('#fbz').scrollIntoView({behavior:'smooth',block:'center'}); }catch(e){}
  }
  host.querySelectorAll('.au-korb').forEach(function(b){ b.addEventListener('click', function(){ ablegen(b.dataset.k); }); });
  zeigen();
  host._au={aktuell:function(){ return karten[idx]; }, ablegen:ablegen};
};

/* nachpruefung · Fragemodus (ohne ziffern): Vorspann, Datenkarte, vier Antworten */
var nachAlt=Mech.nachpruefung;
Mech.nachpruefung=function(host, d, done){
  if(d.ziffern) return nachAlt(host, d, done);
  stil3();
  var p=d.p||25, fin=false;
  host.innerHTML=kopf(d, bilderReihe(d.bilder)+(d.vorspann||[]).map(function(t){ return '<p class="pf-text">'+t+'</p>'; }).join('')+
    (d.karte?datenKarte(d.karte):'')+(d.frage?'<p class="pa-folge">'+d.frage+'</p>':'')+'<div class="pf-fr"></div>');
  var fr=host.querySelector('.pf-fr');
  mischen(d.antworten).forEach(function(a){
    var b=document.createElement('button'); b.type='button'; b.innerHTML=a.t; b._a=a;
    b.addEventListener('click', function(){
      if(fin || b.disabled) return;
      if(!a.ok){ b.classList.add('wrong'); b.disabled=true; p=Math.max(0,p-5); try{ SND.bad(); }catch(e){}
        return fbNote(host, a.fb+' <b>'+U2('abzug')+'</b>'); }
      fin=true; fr.querySelectorAll('button').forEach(function(x){ x.disabled=true; });
      b.classList.add('correct'); try{ SND.good(); }catch(e){}
      fbBlock(host.querySelector('#fbz'), p>=(d.p||25), a.t+' · +'+p, a.fb, function(){ done(p,0); });
      try{ host.querySelector('#fbz').scrollIntoView({behavior:'smooth',block:'center'}); }catch(e){}
    });
    fr.appendChild(b);
  });
};

/* truefalse mit Bilderreihe oben */
var tfAlt=Mech.truefalse;
Mech.truefalse=function(host, d, done){
  tfAlt(host, d, done);
  if(!d.bilder) return;
  stil3();
  var b=host.querySelector('.stage-body'); if(b) b.insertAdjacentHTML('afterbegin', bilderReihe(d.bilder));
};

/* euro mit Datentabelle oben und Begruendung der gewaehlten Option (o.fb) */
var euroAlt2=Mech.euro;
Mech.euro=function(host, d, done){
  if(!(d.tabelle || (d.options||[]).some(function(o){ return o.fb; }))) return euroAlt2(host, d, done);
  stil3();
  var gew=null, c={}, k;
  for(k in d) c[k]=d[k];
  Object.defineProperty(c,'expl',{get:function(){
    var ok=(d.options||[]).filter(function(o){ return o.ok; })[0];
    if(gew && !gew.ok) return gew.fb+richtig((ok?ok.t+'. ':'')+(ok?ok.fb:''));
    return ok ? ok.fb : '';
  }});
  host.addEventListener('click', function(e){
    var b=e.target.closest && e.target.closest('.euro-opt'); if(!b || gew) return;
    gew=(d.options||[]).filter(function(o){ return o.t===b.textContent; })[0]||null;
  }, true);
  euroAlt2(host, c, done);
  var body=host.querySelector('.stage-body');
  if(body){
    var oben=bilderReihe(d.bilder)+(d.vorspann?'<p class="pf-text">'+d.vorspann+'</p>':'')+(d.tabelle?datenTabelle(d.tabelle):'');
    body.insertAdjacentHTML('afterbegin', oben);
  }
};

/* bilanz · art 'text': Bild, Abschlusstext, keine Punkte */
var bilanzAlt2=Mech.bilanz;
Mech.bilanz=function(host, d, done){
  if(d.art!=='text') return bilanzAlt2(host, d, done);
  stil3();
  host.innerHTML=kopf(d, bild(d.img)+'<div class="au-bilanz">'+(d.absaetze||[]).map(function(t){ return '<p>'+t+'</p>'; }).join('')+'</div>'+
    '<button type="button" class="next-btn" id="auWeiter">'+t('weiter')+'</button>');
  host.querySelector('#auWeiter').addEventListener('click', function(){ done(0,0); });
};

/* =====================================================================
   Stufe pruef_heilung_01 · «Drei Stifte» · Technik 19.12.2026
   Neue Mechanik: rueckfrage (Anrufmarken). Erweiterung von rezept:
     rezept  d.doc.type==='m16heil'  rotes Muster 16 (m16.js), ganzes Blatt.
             ohne d.griffe: Stellen im Arztstempel antippen (d.ziele =
             data-val im Stempel), dann eine von drei Aktionen.
             mit  d.griffe: drei Griffe nacheinander (Ort, Stift, Zeichen),
             Korrektur sofort, Punkte je Griff nur beim ersten Versuch.
             Ein Griff mit verliert:true beendet den Schritt mit 0.
   Alle Bedientexte kommen aus den Daten (Stufendatei Abschnitt 9).
===================================================================== */
var CSS4=[
'.rf-marken{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:#fff;border:2px solid var(--ink);border-radius:12px;padding:8px 12px;margin:8px 0;position:sticky;top:6px;z-index:5}',
'.rf-marken b{font-size:14px}',
'.rf-marken .rf-rest{font-size:12px;color:var(--soft)}',
'.rf-m{width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f6d77a,#c99a2e 70%,#8a6418);display:inline-flex;align-items:center;justify-content:center;box-shadow:inset 0 -2px 0 rgba(0,0,0,.25)}',
'.rf-m svg{width:16px;height:16px;fill:#5a3e0c}',
'.rf-m.weg{background:#d9d6d0;box-shadow:none}.rf-m.weg svg{fill:#a8a49c}',
'.rf-hinweis{font-size:13px;font-weight:700;margin:6px 0}',
'.rf-karte{background:#fff;border:2px solid var(--line);border-radius:12px;margin:10px 0;overflow:hidden}',
'.rf-karte.ok{border-color:#2C7A78}.rf-karte.no{border-color:#E63946}',
'.rf-kopf{display:flex;gap:10px;padding:8px 10px;align-items:flex-start}',
'.rf-kopf img{width:38%;flex:none;aspect-ratio:16/9;object-fit:cover;border-radius:8px;border:1px solid var(--line)}',
'.rf-zeilen{min-width:0;font-size:13px;line-height:1.4}',
'.rf-art{font-size:11px;color:var(--soft);font-weight:700}',
'.rf-am{font-weight:800;font-size:14px}',
'.rf-mangel{color:#b3121f;font-weight:700}',
'.rf-lage{color:var(--soft)}',
'.rf-akt{display:flex;flex-direction:column;gap:6px;padding:0 10px 10px}',
'.rf-akt button{background:var(--bg);border:2px solid var(--line);border-radius:10px;padding:9px 10px;font:inherit;font-size:13px;text-align:start;cursor:pointer;color:var(--ink)}',
'.rf-akt button:disabled{cursor:default}',
'.rf-akt button.correct{border-color:#2C7A78;background:#dff3ef}',
'.rf-akt button.wrong{border-color:#E63946;background:#fde2e4}',
'.rf-akt button.leer{border-color:#888;background:#eceae6}',
'.rf-grund{margin:0 10px 10px;border-radius:9px;padding:7px 9px;font-size:12.5px;font-weight:700;background:#fde2e4;color:#8b0f1a}',
'.rf-grund.marke{background:#eceae6;color:#333}',
'.rf-pkt{margin:0 10px 10px;font-size:12px;font-weight:800;color:#1f6b5c}',
'.hk-lage{background:#fff;border:1px solid var(--line);border-left:4px solid var(--ink);border-radius:10px;padding:9px 12px;font-size:13.5px;line-height:1.5;margin:10px 0 6px}',
'body.rtl .hk-lage{border-left:1px solid var(--line);border-right:4px solid var(--ink)}',
'.hk-griff{margin:12px 0 0}',
'.hk-opt{display:flex;flex-direction:column;gap:7px}',
'.hk-opt button{display:flex;align-items:center;gap:10px;background:var(--bg);border:2px solid var(--line);border-radius:12px;padding:10px 12px;font:inherit;font-size:13.5px;text-align:start;cursor:pointer;color:var(--ink)}',
'.hk-opt button:disabled{cursor:default}',
'.hk-opt button.correct{border-color:#2C7A78;background:#dff3ef}',
'.hk-opt button.wrong{border-color:#E63946;background:#fde2e4}',
'.hk-opt button.halb{border-color:#D89A2C;background:#fff1d6}',
'.hk-sw{width:26px;height:8px;border-radius:4px;flex:none;border:1px solid rgba(0,0,0,.25)}',
'.hk-sw.roller{background:repeating-linear-gradient(90deg,#fff 0 4px,#ddd 4px 8px)}',
'.m16r-rahmen .m16r .hk-ok{outline:.35cqw solid #2C7A78;background:rgba(78,205,196,.18)}',
'.m16r-rahmen .m16r .hk-no{outline:.35cqw solid #E63946;background:rgba(230,57,70,.14)}',
'.m16r-rahmen.hk-rand{outline:3px solid #E63946;outline-offset:-3px}',
'.m16r .hk-hand{font-style:italic;font-family:"Segoe Script","Bradley Hand","Snell Roundhand","Comic Sans MS","Chalkboard SE",cursive;font-weight:400!important}',
'.hk-blatt .m16r .stempel .box{justify-content:space-evenly;gap:0}',
'.hk-blatt .m16r .stempel .box span{font-size:2.3cqw;padding:.45cqw 2cqw;border-radius:.6cqw}',
'.m16r .hk-hz{font-family:"Segoe Script","Bradley Hand","Snell Roundhand","Comic Sans MS",cursive;font-size:2cqw;display:inline-block;transform:rotate(-6deg);margin-inline-start:1cqw}'
].join('\n');
function stil4(){
  stil3();
  if(document.getElementById('hkStil')) return;
  var s=document.createElement('style'); s.id='hkStil'; s.textContent=CSS4; document.head.appendChild(s);
}
var HOERER='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>';
function nachUnten(el){ try{ el.scrollIntoView({behavior:'smooth',block:'start'}); }catch(e){} }

/* ---------------------------------------------------------------------
   rueckfrage · Anrufmarken
   d = {p, punkteJe, marken, bilder, hinweis, markenText, eineText, keineText,
        aktionen:[{t}x3], karten:[{id,art,am,mangel,lage,img,richtig,grund}],
        imgNach, expl}
   Alle Karten offen vor der ersten Entscheidung, Reihenfolge gemischt,
   Aktionen immer A·B·C. B kostet eine Marke; ohne Marke wird B angenommen,
   0 Punkte, Meldung keineText. Richtig: punkteJe, kein Abzug.
--------------------------------------------------------------------- */
Mech.rueckfrage=function(host, d, done){
  stil4();
  var je=d.punkteJe||12, rest=d.marken||2, p=0, n=0, richtigN=0, fin=false;
  var karten=mischen(d.karten);
  var marken=''; for(var i=0;i<rest;i++) marken+='<span class="rf-m">'+HOERER+'</span>';
  host.innerHTML=kopf(d, bilderReihe(d.bilder)+
    '<div class="rf-hinweis">'+d.hinweis+'</div>'+
    '<div class="rf-marken"><b>'+d.markenText+'</b>'+marken+'<span class="rf-rest" id="rfRest"></span></div>'+
    karten.map(function(k){
      return '<div class="rf-karte" data-k="'+k.id+'"><div class="rf-kopf"><img src="'+k.img+'" alt="">'+
        '<div class="rf-zeilen"><div class="rf-art"><bdi>'+k.art+'</bdi></div><div class="rf-am"><bdi>'+k.am+'</bdi></div>'+
        '<div class="rf-mangel">'+k.mangel+'</div><div class="rf-lage">'+k.lage+'</div></div></div>'+
        '<div class="rf-akt">'+d.aktionen.map(function(a,j){
          return '<button type="button" data-a="'+j+'">'+a.t+'</button>'; }).join('')+'</div></div>';
    }).join('')+'<div id="rfNach"></div>');
  function restZeigen(){
    host.querySelectorAll('.rf-m').forEach(function(m,i){ m.classList.toggle('weg', i>=rest); });
    host.querySelector('#rfRest').textContent = rest===1 ? d.eineText : '';
  }
  function waehle(kid, a){
    if(fin) return;
    var k=karten.filter(function(x){ return x.id===kid; })[0], el=host.querySelector('.rf-karte[data-k="'+kid+'"]');
    if(!k || !el || el.dataset.fertig) return;
    el.dataset.fertig='1';
    var btns=el.querySelectorAll('.rf-akt button'), keine=false;
    btns.forEach(function(b){ b.disabled=true; });
    if(a===1){ if(rest>0){ rest--; restZeigen(); } else keine=true; }
    var ok=(a===k.richtig) && !keine;
    btns[k.richtig].classList.add('correct');
    if(keine) btns[a].classList.add('leer'); else if(!ok) btns[a].classList.add('wrong');
    el.classList.add(ok?'ok':'no');
    var unten='';
    if(keine) unten+='<div class="rf-grund marke">'+d.keineText+'</div>';
    if(a!==k.richtig) unten+='<div class="rf-grund">'+k.grund+'</div>';
    if(ok){ p+=je; richtigN++; unten+='<div class="rf-pkt"><bdi dir="ltr">+'+je+'</bdi></div>'; }
    el.insertAdjacentHTML('beforeend', unten);
    try{ (ok?SND.good:SND.bad)(); }catch(e){}
    n++;
    if(n>=karten.length) ende();
  }
  function ende(){
    fin=true;
    host.querySelector('#rfNach').innerHTML=bild(d.imgNach);
    fbBlock(host.querySelector('#fbz'), richtigN>=karten.length-1,
      '<bdi dir="ltr">'+richtigN+' / '+karten.length+'</bdi> · +'+p, d.expl, function(){ done(p,0); });
    try{ host.querySelector('#rfNach').scrollIntoView({behavior:'smooth',block:'start'}); }catch(e){}
  }
  host.querySelectorAll('.rf-karte').forEach(function(el){
    el.querySelectorAll('.rf-akt button').forEach(function(b){
      b.addEventListener('click', function(){ waehle(+el.dataset.k, +b.dataset.a); });
    });
  });
  restZeigen();
  host._rf={karten:karten, waehle:waehle, rest:function(){ return rest; }};
};

/* ---------------------------------------------------------------------
   rezept · m16heil
--------------------------------------------------------------------- */
var rezeptAlt3=Mech.rezept;
Mech.rezept=function(host, d, done){
  if(!(d.doc && d.doc.type==='m16heil')) return rezeptAlt3(host, d, done);
  stil4(); host._hk=null;
  if(d.griffe) return heilGriffe(host, d, done);
  host.innerHTML=kopf(d, bilderReihe(d.bilder)+'<p class="pa-folge">'+d.text+'</p><div class="pf-m16"></div><div id="hkAkt"></div>');
  var pF=d.pFelder||10, pA=0, gefunden={}, falsch={}, fin=false, I=null;
  m16Bauen(host, d, function(inst){
    if(!inst) return fbBlock(host.querySelector('#fbz'), false, '—', '', function(){ done(0,0); });
    I=inst;
    I.rahmen.addEventListener('click', function(e){
      e.stopPropagation(); e.preventDefault();
      if(fin || Object.keys(gefunden).length>=d.ziele.length) return;
      var z=ziel(e.target, e.clientY); if(!z) return;
      if(d.ziele.indexOf(z.id)>=0){
        if(gefunden[z.id]) return;
        gefunden[z.id]=true; z.el.classList.remove('hk-no'); z.el.classList.add('hk-ok'); try{ SND.good(); }catch(x){}
        if(Object.keys(gefunden).length>=d.ziele.length) aktionen();
        return;
      }
      z.el.classList.remove('hk-no'); void z.el.offsetWidth; z.el.classList.add('hk-no');
      if(!falsch[z.id]){ falsch[z.id]=true; pF=Math.max(0,pF-5); try{ SND.bad(); }catch(x){} fbNote(host, '<b>'+U2('abzug')+'</b>'); }
    }, true);
  });
  function aktionen(){
    var box=host.querySelector('#hkAkt');
    box.innerHTML='<div class="hk-lage">'+d.lage+'</div><p class="pa-folge">'+d.aufgabe2+'</p><div class="hk-opt"></div>';
    var o=box.querySelector('.hk-opt');
    d.aktionen.forEach(function(a,j){
      var b=document.createElement('button'); b.type='button'; b.innerHTML=a.t;
      b.addEventListener('click', function(){
        if(fin) return; fin=true;
        o.querySelectorAll('button').forEach(function(x,i){ x.disabled=true; if(i===d.richtig) x.classList.add('correct'); });
        var ok=(j===d.richtig); if(!ok) b.classList.add('wrong');
        pA=ok?(d.pAktion||15):0;
        var p=pF+pA;
        fbBlock(host.querySelector('#fbz'), ok && p>=(d.p||25)-5, d.aktionen[d.richtig].t+' · +'+p, d.expl, function(){ done(p,0); });
        try{ host.querySelector('#fbz').scrollIntoView({behavior:'smooth',block:'center'}); }catch(e){}
      });
      o.appendChild(b);
    });
    nachUnten(box);
  }
  host._hk={tippe:function(id){ var e=I&&I.el.querySelector(id.indexOf('st')===0?'[data-val="'+id+'"]':'[data-field="'+id+'"]'); if(!e) return; var r=e.getBoundingClientRect();
              e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:r.left+r.width/2,clientY:r.top+r.height/2})); },
            aktion:function(j){ var b=host.querySelectorAll('#hkAkt .hk-opt button')[j]; if(b) b.click(); }};
};
/* Ziel eines Griffs auf dem Blatt: Zeile im Stempel (data-val) oder Feld */
function ziel(t, y){
  var s=t.closest('.stempel');
  if(s){
    /* Stempelzeilen sind auf dem Telefon nur wenige Pixel hoch: jeder Griff
       in den Stempel zaehlt fuer die naechstgelegene Zeile */
    var best=null, ab=1e9;
    if(y!=null) s.querySelectorAll('[data-val]').forEach(function(e){
      if(!e.textContent) return;
      var r=e.getBoundingClientRect(), m=Math.abs(y-(r.top+r.height/2));
      if(m<ab){ ab=m; best=e; } });
    if(!best) best=t.closest('[data-val]');
    if(best) return {id:best.dataset.val, el:best};
    return {id:'stempel', el:s.querySelector('[data-field="stempel"]')||s};
  }
  var f=t.closest('[data-field]'); if(f) return {id:f.dataset.field, el:f};
  return null;
}
function m16Bauen(host, d, fertig){
  pcM16Laden(function(fehler){
    var wrap=host.querySelector('.pf-m16'); if(!wrap || !document.body.contains(wrap)) return;
    if(fehler || !(window.M16 && M16.rot)) return fertig(null);
    var I=M16.rot.create(wrap); I.rahmen.classList.add('hk-blatt');
    I.clear(); I.set(d.doc.set||{});
    (d.doc.checks||[]).forEach(function(c){ I.check(c,true); });
    fertig(I);
  });
}

/* Schritt 7: drei Griffe auf dem Muster 16 */
function heilGriffe(host, d, done){
  host.innerHTML=kopf(d, '<div class="pf-m16"></div><div id="hkG"></div>');
  var p=0, fin=false, I=null, gi=0, farbe=null, E=d.ergaenzung||{};
  var box=host.querySelector('#hkG'), waehle=function(){};
  m16Bauen(host, d, function(inst){
    if(!inst) return fbBlock(host.querySelector('#fbz'), false, '—', '', function(){ done(0,0); });
    I=inst;
    I.rahmen.addEventListener('click', function(e){
      e.stopPropagation(); e.preventDefault();
      var G=d.griffe[gi]; if(fin || !G || G.art!=='ort' || G._fertig) return;
      var z=ziel(e.target, e.clientY), id=null;
      if(z && (z.id==='stempel' || /^st\d$/.test(z.id))) id='stempel';
      else if(e.target.closest('.tr')) id='tax';
      if(id) waehle(id);
    }, true);
    griff();
  });
  function zone(id){
    if(!I) return null;
    if(id==='stempel') return I.el.querySelector('[data-field="stempel"]');
    if(id==='tax') return I.el.querySelector('.tr');
    return null;
  }
  function hand(){
    if(!I || !farbe) return;
    var c=' style="color:'+farbe+'"';
    var s2=I.el.querySelector('[data-val="st2"]'), s5=I.el.querySelector('[data-val="st5"]');
    if(s2) s2.innerHTML='Dr. med. <span class="hk-hand"'+c+'>'+E.vorname+'</span> Hellwig';
    if(s5) s5.innerHTML='Tel. <span class="hk-hand"'+c+'>'+E.tel+'</span>';
  }
  function griff(){
    var G=d.griffe[gi];
    var div=document.createElement('div'); div.className='hk-griff';
    div.innerHTML=(G.bild?bild(G.bild):'')+bilderReihe(G.bilder)+'<p class="pa-folge">'+G.frage+'</p><div class="hk-opt"></div>';
    box.appendChild(div);
    var o=div.querySelector('.hk-opt'), opts=mischen(G.optionen);
    opts.forEach(function(op){
      var b=document.createElement('button'); b.type='button'; b.dataset.id=op.id;
      b.innerHTML=(G.art==='stift'?'<span class="hk-sw'+(op.farbe?'':' roller')+'"'+(op.farbe?' style="background:'+op.farbe+'"':'')+'></span>':'')+'<span>'+op.t+'</span>';
      b.addEventListener('click', function(){ waehle(op.id); });
      o.appendChild(b);
    });
    waehle=function(id){
      if(fin || G._fertig) return; G._fertig=true;
      var op=G.optionen.filter(function(x){ return x.id===id; })[0]; if(!op) return;
      var best=G.optionen.reduce(function(a,b){ return (b.p>a.p)?b:a; });
      o.querySelectorAll('button').forEach(function(x){ x.disabled=true;
        var xi=x.dataset.id;
        if(xi===best.id) x.classList.add('correct');
        else if(xi===id) x.classList.add(op.p>0?'halb':'wrong'); });
      p+=op.p||0;
      try{ (op.p>=G.p?SND.good:SND.bad)(); }catch(e){}
      if(G.art==='ort'){
        var zr=zone('stempel'); if(zr) zr.classList.add('hk-ok');
        if(id==='tax'){ var zt=zone('tax'); if(zt) zt.classList.add('hk-no'); }
        if(id==='rand' && I) I.rahmen.classList.add('hk-rand');
      }
      if(G.art==='stift'){
        if(op.verliert){ p=0; return ende(false); }
        farbe=op.farbe; hand();
      }
      if(G.art==='zeichen' && I){
        var s5=I.el.querySelector('[data-val="st5"]');
        var c=farbe?' style="color:'+farbe+'"':'';
        if(s5 && id!=='nichts') s5.insertAdjacentHTML('beforeend', '<span class="hk-hz"'+c+'>'+E.hz+(id==='hzdatum'?' '+((d.doc.set||{}).datum||''):'')+'</span>');
      }
      gi++;
      if(gi<d.griffe.length) setTimeout(function(){ griff(); nachUnten(box.lastElementChild); }, 350);
      else ende(true);
    };
    host._hk={waehle:function(id){ waehle(id); }, griff:function(){ return d.griffe[gi]; }};
  }
  function ende(normal){
    fin=true;
    fbBlock(host.querySelector('#fbz'), normal && p>=(d.p||25)-5, d.okH+' · +'+p, d.expl, function(){ done(p,0); });
    try{ host.querySelector('#fbz').scrollIntoView({behavior:'smooth',block:'center'}); }catch(e){}
  }
}

window.PF_ENGINE=3;
})();
