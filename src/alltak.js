/* ===== Alltak · interações próprias deste deck ===== */
(function(){
  'use strict';
  var html=document.documentElement, pdf=html.classList.contains('pdf');
  function quandoAtiva(sec, liga, desliga){
    var on=false;
    function chk(){var a=sec.classList.contains('ativa'); if(a&&!on){on=true;liga();} else if(!a&&on){on=false;desliga&&desliga();}}
    new MutationObserver(chk).observe(sec,{attributes:true,attributeFilter:['class']}); chk();
  }

  /* 04 planta: pino e item da lista acendem juntos; os pinos acendem um a um quando a tela entra */
  document.querySelectorAll('.pla').forEach(function(sec){
    var pins=sec.querySelectorAll('.pin'), lis=sec.querySelectorAll('.pla-l li'), tm=0, k=0, parado=false;
    function acende(n){pins.forEach(function(p){p.classList.toggle('on',p.dataset.n===n);});lis.forEach(function(l){l.classList.toggle('on',l.dataset.n===n);});}
    function para(){parado=true;clearInterval(tm);}
    [].concat([].slice.call(pins),[].slice.call(lis)).forEach(function(el){
      el.addEventListener('mouseenter',function(){para();acende(el.dataset.n);});
      el.addEventListener('click',function(e){e.stopPropagation();para();acende(el.dataset.n);});
    });
    if(pdf)return;
    quandoAtiva(sec,function(){if(parado)return;k=0;tm=setInterval(function(){acende(String(k%pins.length+1));k++;},1700);},function(){clearInterval(tm);acende('');});
  });


  /* vídeo do estande: toca do começo quando a tela entra, para quando sai */
  document.querySelectorAll('.filme').forEach(function(sec){
    var v=sec.querySelector('video'); if(!v||pdf)return;
    quandoAtiva(sec,function(){try{v.currentTime=0;}catch(e){} var p=v.play(); if(p&&p.catch)p.catch(function(){});},function(){v.pause();});
  });

  /* mais vistas: troca sozinha a cada 5 s; clicar na lista escolhe e para */
  document.querySelectorAll('.vistas').forEach(function(sec){
    var fs=sec.querySelectorAll('.gl-palco figure'), lis=sec.querySelectorAll('.gl-mini li'), tm=0, k=0, parado=false;
    function mostra(n){fs.forEach(function(f,i){f.classList.toggle('on',i===n);});lis.forEach(function(l,i){l.classList.toggle('on',i===n);});}
    lis.forEach(function(l,i){l.addEventListener('click',function(e){e.stopPropagation();parado=true;clearInterval(tm);mostra(i);});});
    mostra(0); if(pdf)return;
    quandoAtiva(sec,function(){if(parado)return;k=0;mostra(0);tm=setInterval(function(){k=(k+1)%fs.length;mostra(k);},5000);},function(){clearInterval(tm);});
  });

  /* 05 materiais: amostra e item da legenda acendem juntos, em ciclo até a pessoa passar o mouse */
  document.querySelectorAll('.mat').forEach(function(sec){
    var ts=sec.querySelectorAll('.mt-t'), lis=sec.querySelectorAll('.mt-leg li'), tm=0, k=0, parado=false;
    function acende(n){ts.forEach(function(t){t.classList.toggle('on',t.dataset.m===n);});lis.forEach(function(l){l.classList.toggle('on',l.dataset.m===n);});}
    function para(){parado=true;clearInterval(tm);}
    [].concat([].slice.call(ts),[].slice.call(lis)).forEach(function(el){
      el.addEventListener('mouseenter',function(){para();acende(el.dataset.m);});
      el.addEventListener('click',function(e){e.stopPropagation();para();acende(el.dataset.m);});
    });
    if(pdf)return;
    quandoAtiva(sec,function(){if(parado)return;k=0;tm=setTimeout(function(){tm=setInterval(function(){acende(String(k%lis.length+1));k++;},1500);},2200);},function(){clearTimeout(tm);clearInterval(tm);acende('');});
  });

  /* 09 cantos: linhas da planta até cada praticável, com um ponto correndo */
  document.querySelectorAll('.cantos').forEach(function(sec){
    var svg=sec.querySelector('.ct-ligas'), m=sec.querySelector('.ct-m'), ns='http://www.w3.org/2000/svg';
    var P={parede:[.116,.177],movel:[.116,.5],pia:[.116,.823],geladeira:[.884,.823]};
    function desenha(){
      svg.innerHTML='';
      sec.querySelectorAll('.ct').forEach(function(f,i){
        var k=f.dataset.no, p=P[k]; if(!p)return;
        var x0=m.offsetLeft+m.offsetWidth*p[0], y0=m.offsetTop+m.offsetHeight*p[1];
        var img=f.querySelector('img'), dir=k==='geladeira';
        var x1=f.offsetLeft+(dir?20:f.offsetWidth-20), y1=f.offsetTop+img.offsetHeight*.62;
        var cx=(x0+x1)/2, d='M'+x1+' '+y1+' C'+cx+' '+y1+' '+cx+' '+y0+' '+x0+' '+y0;
        var pa=document.createElementNS(ns,'path'); pa.setAttribute('d',d); svg.appendChild(pa);
        var L=Math.ceil(pa.getTotalLength()); pa.style.setProperty('--len',L); pa.style.setProperty('--d',i);
        var c=document.createElementNS(ns,'circle'); c.setAttribute('class','no'); c.setAttribute('cx',x0); c.setAttribute('cy',y0); c.setAttribute('r',8); svg.appendChild(c);
        var r=document.createElementNS(ns,'circle'); r.setAttribute('class','corre'); r.setAttribute('r',5);
        var am=document.createElementNS(ns,'animateMotion'); am.setAttribute('dur','3.2s'); am.setAttribute('begin',(2.4+i*.4)+'s'); am.setAttribute('repeatCount','indefinite'); am.setAttribute('path',d);
        r.appendChild(am); svg.appendChild(r);
      });
    }
    desenha();
  });

  /* 11 bar: miniaturas trocam a imagem principal */
  document.querySelectorAll('.p1-th').forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();
    var box=b.closest('.tela'), main=box.querySelector('.p1-main');
    box.querySelectorAll('.p1-th').forEach(function(x){x.classList.toggle('on',x===b);}); main.style.opacity=0;
    setTimeout(function(){main.src=b.dataset.src;main.dataset.amplia=b.dataset.src;main.style.opacity=1;},200);});});

  /* 13 luz: comparador arrastável; ao entrar, a barra passeia sozinha até o primeiro toque */
  document.querySelectorAll('[data-cmp]').forEach(function(c){
    var sec=c.closest('.tela'), raf=0, mexeu=false;
    function poe(p){c.style.setProperty('--x',Math.max(0,Math.min(100,p))+'%');}
    function pos(e){var r=c.getBoundingClientRect();return (e.clientX-r.left)/r.width*100;}
    var arr=false;
    c.addEventListener('pointerdown',function(e){e.stopPropagation();arr=true;mexeu=true;cancelAnimationFrame(raf);c.setPointerCapture(e.pointerId);poe(pos(e));});
    c.addEventListener('pointermove',function(e){if(arr)poe(pos(e));});
    c.addEventListener('pointerup',function(){arr=false;});
    c.addEventListener('click',function(e){e.stopPropagation();});
    if(pdf){poe(50);return;}
    quandoAtiva(sec,function(){if(mexeu)return;var t0=performance.now();
      (function p(t){var k=(t-t0)/1000; if(k<1.2){poe(50);} else {poe(50+34*Math.sin((k-1.2)*0.9));} raf=requestAnimationFrame(p);})(t0);},
      function(){cancelAnimationFrame(raf);});
  });

  /* 15 carga: bolhas grandes mostram o texto dentro; tamanho vai para --r */
  document.querySelectorAll('.bl').forEach(function(b){var r=b.offsetWidth/2;b.style.setProperty('--r',r+'px');if(r>120)b.classList.add('grande');});
})();
