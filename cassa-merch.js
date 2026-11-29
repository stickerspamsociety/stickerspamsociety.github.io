/* cassa-merch.js  (v2, 29/11/2026) - v2: sulla foto della T-shirt un bollino "Tocca per vedere il retro"; si gira col tocco/clic.
   v1 - animazione di ingresso della T-shirt Eurospeed nella sezione Merch: "Eurospeed in cassa".
   Sul fondo il sound system (la cassa) che pompa; un carrello verde acido sfreccia con la maglia, frena, impenna e spara
   una fiammata dalla marmitta; la maglia si gira (retro) e torna; cartellino giallo con il prezzo e 12 stelline intorno.
   Toccando la scena si va alla scheda. Sulla scheda: foto fronte, toccandola (o col mouse sopra) si vede il retro.
   Immagini: img/fx/cassa.webp, tee-fronte.webp, tee-retro.webp; img/prodotti/tshirt-eurospeed(-retro).jpg.
   Si aggancia alla sezione creata da app.js (section#merch). */
(function () {
  'use strict';
  var C = window.CATALOG; if (!C) return;
  var ID = 'tshirt-eurospeed', P = C.products.filter(function (p) { return p.id === ID; })[0]; if (!P) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var prezzo = P.options[0].price.toFixed(2).replace('.', ',') + ' €';
  var css =
    '.cassa{position:relative;isolation:isolate;z-index:0;margin:6px 0 18px;height:min(78vw,440px);overflow:hidden;background:radial-gradient(ellipse at 50% 100%,#1d1d22 0%,#060607 70%);border-top:3px solid var(--ink,#0b0b0b);border-bottom:3px solid var(--ink,#0b0b0b);cursor:pointer}' +
    '.cassa .ss{position:absolute;left:50%;bottom:-2%;height:104%;transform:translateX(-50%);transform-origin:50% 100%;filter:brightness(.95) contrast(1.08)}' +
    '.cassa.go .ss{animation:cbum .43s cubic-bezier(.2,.9,.3,1) 14}' +
    '@keyframes cbum{0%{transform:translateX(-50%) scale(1.018)}35%{transform:translateX(-50%) scale(1)}100%{transform:translateX(-50%) scale(1)}}' +
    '.cassa .strobo{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;mix-blend-mode:overlay}.cassa.go .strobo{animation:cstrobo .86s steps(1) 4}' +
    '@keyframes cstrobo{0%{opacity:.55}8%{opacity:0}50%{opacity:.35}56%{opacity:0}}' +
    '.cassa .luce{position:absolute;inset:0;pointer-events:none}.cassa.go .luce{animation:cluce .43s ease-out 14}' +
    '@keyframes cluce{0%{background:radial-gradient(circle at 50% 75%,rgba(182,255,0,.2) 0%,rgba(182,255,0,0) 55%)}100%{background:radial-gradient(circle at 50% 75%,rgba(182,255,0,0) 0%,rgba(182,255,0,0) 55%)}}' +
    '.cassa .carro{position:absolute;left:50%;bottom:4%;width:min(62%,330px);transform:translateX(-260%);z-index:5}' +
    '.cassa .imp{position:relative;transform-origin:22% 92%}' +
    '.cassa .carro svg{display:block;width:100%;height:auto;position:relative;z-index:2}' +
    '.cassa .tee{position:absolute;left:16%;bottom:44%;width:64%;z-index:1;perspective:700px}' +
    '.cassa .giro{position:relative;transform-style:preserve-3d}' +
    '.cassa .tee img{display:block;width:100%;height:auto;backface-visibility:hidden;filter:drop-shadow(0 6px 10px rgba(0,0,0,.6))}' +
    '.cassa .tee img.r{position:absolute;inset:0;transform:rotateY(180deg)}' +
    '.cassa.go .carro{animation:carriva 1.15s cubic-bezier(.15,.85,.25,1.08) .25s forwards}' +
    '@keyframes carriva{0%{transform:translateX(-260%) rotate(0)}70%{transform:translateX(-46%) rotate(-4deg)}85%{transform:translateX(-52%) rotate(2deg)}100%{transform:translateX(-50%) rotate(0)}}' +
    '.cassa.go .imp{animation:cimpenna 1.1s cubic-bezier(.3,1.4,.5,1) 1.55s}' +
    '@keyframes cimpenna{0%{transform:rotate(0)}30%{transform:rotate(-16deg)}65%{transform:rotate(-12deg)}100%{transform:rotate(0)}}' +
    '.cassa .fiamma{position:absolute;left:-12%;bottom:22%;width:26%;height:16%;z-index:3;opacity:0;transform-origin:100% 50%;pointer-events:none;' +
      'background:radial-gradient(ellipse at 100% 50%,#fff 0%,#ffe14a 18%,#ff8a00 42%,rgba(255,40,0,.85) 62%,rgba(255,40,0,0) 75%);filter:blur(.5px);border-radius:50% 0 0 50%}' +
    '.cassa.go .fiamma{animation:cfiamma .75s steps(8) 1.6s}' +
    '@keyframes cfiamma{0%{opacity:0;transform:scaleX(.2)}12%{opacity:1;transform:scaleX(1.2) scaleY(1.1)}25%{transform:scaleX(.8) scaleY(.85)}37%{transform:scaleX(1.35) scaleY(1.2)}50%{transform:scaleX(.9)}62%{transform:scaleX(1.25) scaleY(.9)}80%{opacity:1;transform:scaleX(.7)}100%{opacity:0;transform:scaleX(.2)}}' +
    '.cassa .scia{position:absolute;left:0;bottom:12%;width:100%;height:30%;z-index:4;pointer-events:none;opacity:0}' +
    '.cassa .scia i{position:absolute;height:3px;background:linear-gradient(90deg,rgba(182,255,0,0),#b6ff00);border-radius:2px}' +
    '.cassa.go .scia{animation:cscia 1.1s ease-out .25s forwards}@keyframes cscia{0%{opacity:0;transform:translateX(-40%)}15%{opacity:1}70%{opacity:.9;transform:translateX(0)}100%{opacity:0;transform:translateX(10%)}}' +
    '.cassa .fumo{position:absolute;bottom:5%;left:30%;width:70px;height:70px;border-radius:50%;background:radial-gradient(circle,rgba(220,220,220,.55),rgba(220,220,220,0) 70%);opacity:0;z-index:6;pointer-events:none}' +
    '.cassa.go .fumo{animation:cfumo 1s ease-out 1s forwards}.cassa.go .fumo.b{left:36%;animation-delay:1.08s}.cassa.go .fumo.c{left:22%;bottom:12%;animation-delay:2.1s}' +
    '@keyframes cfumo{0%{opacity:0;transform:scale(.3)}25%{opacity:1}100%{opacity:0;transform:scale(2.2) translate(-20px,-20px)}}' +
    '.cassa .stelle{position:absolute;left:-22%;right:-22%;top:-30%;bottom:-30%;z-index:3;pointer-events:none;opacity:0}.cassa .anello{position:absolute;inset:0}' +
    '.cassa .stelle i{position:absolute;width:20px;height:20px;margin:-10px;background:#f5c518;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)}' +
    '.cassa.go .stelle{animation:cstelle 1s ease-out 3.6s forwards}.cassa.go .anello{animation:cruota 12s linear 3.6s infinite}' +
    '@keyframes cstelle{0%{opacity:0;transform:scale(.4)}100%{opacity:1;transform:scale(1)}}@keyframes cruota{to{transform:rotate(360deg)}}' +
    '.cassa .prezzo{position:absolute;left:calc(50% + min(16vw,150px));top:10%;z-index:8;background:#ffe600;color:#d40000;border:3px solid #0b0b0b;padding:6px 12px 8px;font-size:clamp(1.6rem,7vw,2.6rem);font-style:normal;letter-spacing:-.02em;white-space:nowrap;transform:rotate(8deg) scale(0);box-shadow:4px 4px 0 #0b0b0b;clip-path:polygon(12% 0,100% 0,100% 100%,12% 100%,0 50%)}' +
    '@media(max-width:700px){.cassa .prezzo{left:auto;right:4%;top:6%;font-size:clamp(1.3rem,6vw,2rem)}}' +
    '.cassa .prezzo::before{content:"";position:absolute;left:6%;top:50%;width:9px;height:9px;margin-top:-4px;border-radius:50%;background:#0b0b0b}.cassa .prezzo span{padding-left:14px}' +
    '.cassa.go .prezzo{animation:cprezzo .45s cubic-bezier(.2,1.7,.4,1) 3.4s forwards}@keyframes cprezzo{0%{transform:rotate(30deg) scale(2.6);opacity:0}60%{opacity:1}100%{transform:rotate(8deg) scale(1);opacity:1}}' +
    '.cassa.go .giro{animation:cgira 1.4s ease-in-out 2.5s forwards}@keyframes cgira{0%{transform:rotateY(0)}35%{transform:rotateY(180deg)}65%{transform:rotateY(180deg)}100%{transform:rotateY(360deg)}}' +
    '.cassa.fermo .carro{transform:translateX(-50%)}.cassa.fermo .prezzo{transform:rotate(8deg)}.cassa.fermo .stelle{opacity:1}' +
    '.ph .giratee{position:absolute;left:8px;bottom:8px;z-index:3;background:#b6ff00;color:#0b0b0b;border:2px solid #0b0b0b;padding:5px 10px;font-size:.75rem;font-weight:800;font-style:italic;text-transform:uppercase;box-shadow:3px 3px 0 #0b0b0b;transform:rotate(-3deg);pointer-events:none}' +
    '.ph[data-flip]{cursor:pointer;position:relative}' +
    'article.card.cassa-qui{outline:4px solid var(--acid,#b6ff00);outline-offset:3px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var CART = '<svg viewBox="0 0 300 190" aria-hidden="true">' +
    '<path d="M18 150 H-6" stroke="#555" stroke-width="9" stroke-linecap="round"/>' +                                   // marmitta
    '<g fill="none" stroke="#b6ff00" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">' +
    '<path d="M8 18 H48 L78 128 H252 L282 52 H62"/><path d="M70 86 H266"/><path d="M110 52 L118 128 M160 52 L163 128 M210 52 L206 128 M255 52 L240 128"/>' +
    '<path d="M78 128 L70 152 H262"/><path d="M30 18 H8" stroke="#0b0b0b" stroke-width="11"/></g>' +
    '<g fill="#0b0b0b" stroke="#b6ff00" stroke-width="6"><circle cx="96" cy="170" r="14"/><circle cx="236" cy="170" r="14"/></g>' +
    '<g fill="#b6ff00"><circle cx="96" cy="170" r="4"/><circle cx="236" cy="170" r="4"/></g></svg>';

  var box = null, played = false, io = null;
  function build() {
    box.innerHTML = '<img class="ss" alt="" src="img/fx/cassa.webp"><div class="luce"></div><div class="strobo"></div><div class="scia"></div>' +
      '<div class="carro"><div class="imp"><div class="fiamma"></div><div class="tee"><div class="stelle"><div class="anello"></div></div><div class="giro">' +
      '<img class="f" alt="" src="img/fx/tee-fronte.webp"><img class="r" alt="" src="img/fx/tee-retro.webp"></div></div>' + CART + '</div></div>' +
      '<div class="fumo"></div><div class="fumo b"></div><div class="fumo c"></div><div class="prezzo"><span></span></div>';
    box.querySelector('.prezzo span').textContent = prezzo;
    var an = box.querySelector('.anello'), sc = box.querySelector('.scia');
    for (var i = 0; i < 12; i++) { var s = document.createElement('i'), a = i / 12 * Math.PI * 2; s.style.left = (50 + 46 * Math.cos(a)) + '%'; s.style.top = (50 + 46 * Math.sin(a)) + '%'; an.appendChild(s); }
    for (var k = 0; k < 9; k++) { var l = document.createElement('i'); l.style.top = (8 + Math.random() * 80) + '%'; l.style.left = (Math.random() * 30) + '%'; l.style.width = (20 + Math.random() * 35) + '%'; sc.appendChild(l); }
    if (played || reduce) box.classList.add('fermo');
  }
  function play() { if (played) return; played = true; if (reduce) return; box.classList.add('go'); }
  function goCard() {
    var c = document.querySelector('article.card[data-id="' + ID + '"]'); if (!c) return;
    c.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
    c.classList.add('cassa-qui'); setTimeout(function () { c.classList.remove('cassa-qui'); }, 1600);
  }
  function flip() {                                                       // scheda: fronte, toccando o col mouse il retro
    var c = document.querySelector('article.card[data-id="' + ID + '"]'), ph = c && c.querySelector('.ph'), im = ph && ph.querySelector('img');
    if (!im || ph.getAttribute('data-flip')) return;
    ph.setAttribute('data-flip', '1');
    var R = 'img/prodotti/' + ID + '-retro.jpg', pre = new Image(); pre.src = R;
    var front = null, onBack = false;
    function show(b) { if (b === onBack) return; if (!front) front = im.src; onBack = b; im.src = b ? R : front; }
    ph.addEventListener('click', function () { show(!onBack); bollino(); });   // un tocco (o clic) gira la maglia
    var b = document.createElement('span'); b.className = 'giratee'; ph.appendChild(b);
    function bollino() { var en = (document.documentElement.lang || 'it').slice(0, 2) === 'en'; b.textContent = en ? (onBack ? '↻ Tap for the front' : '↻ Tap for the other side') : (onBack ? '↻ Tocca per il fronte' : '↻ Tocca per vedere il retro'); }
    bollino();
    var sv = c.querySelector('.sel-v'); if (sv) sv.addEventListener('change', function () { front = null; onBack = false; });
  }
  function attach() {
    flip();
    var sec = document.getElementById('merch'); if (!sec) return;
    var head = sec.querySelector('.cat-head'); if (!head) return;
    if (box && box.parentNode === sec && head.nextSibling === box) return;
    var fresh = !box;
    if (!box) { box = document.createElement('div'); box.className = 'cassa'; box.setAttribute('aria-hidden', 'true'); box.addEventListener('click', goCard); }
    head.parentNode.insertBefore(box, head.nextSibling);   // app.js ricostruisce la sezione: la scena torna al suo posto
    if (fresh) build(); else if (played) { box.classList.remove('go'); box.classList.add('fermo'); }
    if (!played) {
      if (io) io.disconnect();
      if ('IntersectionObserver' in window) { io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); play(); } }); }, { threshold: .4 }); io.observe(box); }
      else play();
    }
  }
  var shop = document.getElementById('merch') ? document.getElementById('merch').parentNode : document.body;
  new MutationObserver(attach).observe(shop, { childList: true, subtree: true });
  attach();
})();
