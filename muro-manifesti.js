/* muro-manifesti.js  (v4, 17/12/2026) - v4: la grana del cemento si disegna senza rileggere i pixel (LibreWolf/Brave bloccavano la lettura).
   v3: Croccantini e Sticker Spam Society grandi da soli sopra la fila; il muro non passa piu' sopra al menu.
   v2: v2: schede dei manifesti in fila, si scorrono col dito (telefono) o con le frecce (computer).
   v1 - animazione di ingresso della sezione Manifesti: "il muro dell'attacchino".
   Sotto il titolo della sezione compare un muro di cemento; quando entra nello schermo i manifesti si attaccano uno
   dopo l'altro (prima piano, poi sempre piu' veloci), con la pennellata di colla; per ultimo Croccantini al centro,
   poi le scritte sticker spam society verde e viola come adesivi. Toccando un manifesto si va alla sua scheda.
   Immagini: le stesse delle schede (img/prodotti/<id>.jpg) + img/fx/scritta-verde.png e scritta-viola.png.
   Prova approvata dall'utente il 29/11. Si aggancia alla sezione creata da app.js (section#manifesti). */
(function () {
  'use strict';
  var C = window.CATALOG; if (!C) return;
  var ids = C.products.filter(function (p) { return p.cat === 'manifesti'; }).map(function (p) { return p.id; });
  if (!ids.length) return;
  var big = ids.filter(function (id) { return C.products.some(function (p) { return p.id === id && p.canile; }); })[0];
  if (big) { ids = ids.filter(function (id) { return id !== big; }); ids.push(big); }   // il canile per ultimo, grande al centro
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = '.muro{position:relative;isolation:isolate;z-index:0;margin:6px 0 18px;height:var(--h,560px);overflow:hidden;background:#6d6c68;border-top:3px solid var(--ink,#0b0b0b);border-bottom:3px solid var(--ink,#0b0b0b)}' +
    '.muro canvas{position:absolute;inset:0;width:100%;height:100%}' +
    '.muro .ombra{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 40%,rgba(0,0,0,.45) 100%);z-index:90}' +
    '.muro.botta{animation:mbotta .16s ease-out}@keyframes mbotta{0%{transform:none}30%{transform:translate(1px,2px)}60%{transform:translate(-1px,-1px)}100%{transform:none}}' +
    '.muro .mf{position:absolute;width:var(--w);transform-origin:50% 0;opacity:0;cursor:pointer}' +
    '.muro .mf img{display:block;width:100%;height:auto;box-shadow:0 2px 0 rgba(0,0,0,.25),0 10px 18px rgba(0,0,0,.35)}' +
    '.muro .mf::before{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;mix-blend-mode:multiply;opacity:.55;background:linear-gradient(97deg,transparent 18%,rgba(0,0,0,.10) 19%,transparent 21%),linear-gradient(84deg,transparent 61%,rgba(0,0,0,.09) 62%,transparent 64%),linear-gradient(179deg,transparent 33%,rgba(0,0,0,.08) 34%,transparent 36%),linear-gradient(2deg,transparent 72%,rgba(0,0,0,.07) 73%,transparent 75%)}' +
    '.muro .mf::after{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;opacity:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,0) 38%,rgba(255,255,255,.55) 46%,rgba(255,255,255,.18) 52%,transparent 62%);background-size:260% 100%;background-position:120% 0}' +
    '.muro .mf.su{animation:mattacca var(--d,.42s) cubic-bezier(.2,1.5,.4,1) forwards}.muro .mf.su::after{animation:mcolla .9s ease-out var(--cd,.25s) forwards}' +
    '.muro .mf.fermo,.muro .ad.fermo{opacity:1;transform:rotate(var(--r))}' +
    '@keyframes mattacca{0%{opacity:0;transform:translate(var(--fx),var(--fy)) rotate(calc(var(--r) * 4)) scale(1.9);filter:blur(5px)}55%{opacity:1;filter:blur(0)}100%{opacity:1;transform:rotate(var(--r)) scale(1);filter:none}}' +
    '@keyframes mcolla{0%{opacity:0;background-position:120% 0}15%{opacity:1}100%{opacity:0;background-position:-40% 0}}' +
    '.muro .mf.big{z-index:80!important}.muro .ad{position:absolute;opacity:0;z-index:85;pointer-events:none}' +
    '.muro .ad.su{animation:madesivo .5s cubic-bezier(.2,1.6,.4,1) forwards}@keyframes madesivo{0%{opacity:0;transform:scale(2.4) rotate(calc(var(--r) * 3))}60%{opacity:1}100%{opacity:1;transform:scale(1) rotate(var(--r))}}' +
    '#manifesti .grid.mf-row{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:18px;padding:4px 2px 14px;overscroll-behavior-x:contain;scrollbar-width:thin}' +
    '#manifesti .grid.mf-row{gap:10px}#manifesti .grid.mf-row>article.card{flex:0 0 calc((100% - 10px)/2.15);scroll-snap-align:start;opacity:1;transform:none}' +
    '@media(min-width:700px){#manifesti .grid.mf-row>article.card{flex-basis:calc((100% - 30px)/4.2)}}@media(min-width:1100px){#manifesti .grid.mf-row>article.card{flex-basis:calc((100% - 50px)/6.2)}}' +
    '#manifesti .mf-row .card .body{padding:8px}#manifesti .mf-row .card h3{font-size:.85rem;margin:0 0 6px}#manifesti .mf-row .card select{font-size:.75rem;padding:5px}' +
    '#manifesti .mf-row .card .mf-n{font-size:.7rem;line-height:1.3}#manifesti .mf-row .card .buy{flex-wrap:wrap;gap:6px}' +
    '#manifesti .mf-row .card .price{font-size:.85rem}#manifesti .mf-row .card .add{font-size:.7rem;padding:6px 8px}' +
    '#manifesti .mf-top{margin-bottom:18px}.mf-wrap{position:relative}' +
    
    '.mf-fr{position:absolute;top:38%;z-index:5;width:48px;height:48px;border:2px solid var(--ink,#0b0b0b);background:var(--acid,#b6ff00);color:#000;font:700 24px/1 sans-serif;cursor:pointer;display:none}' +
    '.mf-fr.sx{left:-6px}.mf-fr.dx{right:-6px}.mf-fr[disabled]{opacity:.25;cursor:default}' +
    '@media (pointer:fine){.mf-fr{display:block}}' +
    'article.card.muro-qui{outline:4px solid var(--acid,#b6ff00);outline-offset:3px;transition:outline-color 1.2s}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var muro = null, els = [], ads = [], timers = [], played = false, io = null, seed = [];
  function rnd(i) { if (seed[i] == null) seed[i] = Math.random(); return seed[i]; }   // stesse posizioni a ogni ricostruzione

  function wall(cv, W, H) {
    var x = cv.getContext('2d'); cv.width = W; cv.height = H;
    var id = x.createImageData(W, H), p = id.data;                       // v4: grana creata qui, senza leggere il canvas
    for (var i = 0; i < p.length; i += 4) { var n = (Math.random() - .5) * 34; p[i] = 0x74 + n; p[i + 1] = 0x72 + n; p[i + 2] = 0x6d + n; p[i + 3] = 255; }
    x.putImageData(id, 0, 0);
    for (var k = 0; k < 40; k++) { x.fillStyle = 'rgba(' + (Math.random() < .5 ? '0,0,0' : '255,255,255') + ',' + (Math.random() * .06) + ')'; x.beginPath(); x.arc(Math.random() * W, Math.random() * H, 20 + Math.random() * 120, 0, 7); x.fill(); }
    for (k = 0; k < 9; k++) {                                            // brandelli di carta vecchia
      x.save(); x.translate(Math.random() * W, Math.random() * H); x.rotate((Math.random() - .5) * .5);
      x.fillStyle = ['#e9e4d6', '#d8d2c0', '#f2efe6', '#c9c2b0'][k % 4]; x.globalAlpha = .55 + Math.random() * .3; x.beginPath();
      var w = 30 + Math.random() * 90, h = 20 + Math.random() * 70, s; x.moveTo(0, 0);
      for (s = 0; s <= 8; s++) x.lineTo(w * s / 8, Math.random() * 8);
      for (s = 8; s >= 0; s--) x.lineTo(w * s / 8, h - Math.random() * 10);
      x.closePath(); x.fill(); x.restore();
    }
  }
  function goCard(id) {
    var c = document.querySelector('article.card[data-id="' + id + '"]'); if (!c) return;
    c.scrollIntoView({ block: 'center', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
    c.classList.add('muro-qui'); setTimeout(function () { c.classList.remove('muro-qui'); }, 1600);
  }
  function build() {
    timers.forEach(clearTimeout); timers = [];
    muro.innerHTML = '<canvas></canvas><div class="ombra"></div>'; els = []; ads = [];
    var W = muro.clientWidth || 360; muro._w = muro.clientWidth; var cols = W < 560 ? 3 : W < 900 ? 4 : 5, pw = Math.round(W / cols * 1.08), ph = Math.round(pw * 1.427);
    var n = ids.length - 1, rows = Math.ceil(n / cols), step = Math.round(ph * .58);
    var H = Math.max(step * (rows - 1) + ph - Math.round(ph * .18), 360);
    muro.style.setProperty('--h', H + 'px'); muro.style.setProperty('--w', pw + 'px');
    wall(muro.querySelector('canvas'), W, H);
    ids.forEach(function (id, i) {
      var d = document.createElement('div'); d.className = 'mf';
      var im = document.createElement('img'); im.alt = ''; im.decoding = 'async'; im.src = 'img/prodotti/' + id + '.jpg'; d.appendChild(im);
      var r = (rnd(i * 4) - .5) * 7, x, y, z;
      if (i < n || !big) { var c = i % cols, row = Math.floor(i / cols); x = Math.round(c * (W - pw) / (cols - 1) + (rnd(i * 4 + 1) - .5) * 14); y = Math.round(row * step - ph * .12 + (rnd(i * 4 + 2) - .5) * 16); z = 10 + i; }
      else { d.classList.add('big'); var bw = Math.min(pw * 1.35, W * .62); d.style.width = bw + 'px'; x = Math.round((W - bw) / 2); y = Math.round((H - bw * 1.427) / 2 + 10); r = -2.5; z = 80; }
      d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.zIndex = z; d.style.setProperty('--r', r.toFixed(2) + 'deg');
      var a = rnd(i * 4 + 3) * 6.28; d.style.setProperty('--fx', Math.round(Math.cos(a) * 60) + 'px'); d.style.setProperty('--fy', Math.round(Math.sin(a) * 60 - 40) + 'px');
      d.addEventListener('click', function () { goCard(id); });
      muro.appendChild(d); els.push(d);
    });
    [['scritta-verde', .06, .70, -12], ['scritta-viola', .62, .08, 10]].forEach(function (s) {
      var a = document.createElement('img'); a.className = 'ad'; a.alt = ''; a.src = 'img/fx/' + s[0] + '.png';
      a.style.width = Math.min(W * .30, 230) + 'px'; a.style.left = (W * s[1]) + 'px'; a.style.top = (H * s[2]) + 'px'; a.style.setProperty('--r', s[3] + 'deg');
      muro.appendChild(a); ads.push(a);
    });
    if (played || reduce) els.concat(ads).forEach(function (e) { e.classList.add('fermo'); });   // gia' visto: muro finito, niente animazione
  }
  function play() {
    if (played) return; played = true;
    if (reduce) return;
    var t = 150, n = els.length;
    els.forEach(function (e, i) {
      var last = i === n - 1 && big, gap = last ? 520 : Math.max(95, 520 * Math.pow(.78, i));   // bam... bam.. bam.bam.bam
      t += gap; e.style.setProperty('--d', last ? '.6s' : '.42s'); e.style.setProperty('--cd', last ? '.35s' : '.2s');
      timers.push(setTimeout(function () {
        e.classList.add('su');
        setTimeout(function () { muro.classList.remove('botta'); void muro.offsetWidth; muro.classList.add('botta'); }, last ? 330 : 230);
      }, t));
    });
    t += 900; ads.forEach(function (a, k) { timers.push(setTimeout(function () { a.classList.add('su'); }, t + k * 260)); });
  }
  var TOP = ['manifesto-croccantini-canile', 'manifesto-slap-hits'];   // i due importanti: grandi, da soli, sopra la fila
  function arrows(sec) {                                                  // frecce sul computer (sul telefono si scorre col dito)
    var host = sec.querySelector('.body-manifesti'), g = host && host.querySelector('.grid:not(.mf-top)');
    if (!g || host.querySelector('.mf-fr')) return;
    var top = document.createElement('div'); top.className = 'grid mf-top';
    TOP.forEach(function (id) { var c = g.querySelector('article.card[data-id="' + id + '"]'); if (c) top.appendChild(c); });
    if (top.children.length) host.insertBefore(top, g);
    g.classList.add('mf-row');
    var wrap = document.createElement('div'); wrap.className = 'mf-wrap'; host.insertBefore(wrap, g); wrap.appendChild(g); host = wrap;
    function step() { return Math.max(200, g.clientWidth * .8); }
    var sx = document.createElement('button'), dx = document.createElement('button');
    sx.type = dx.type = 'button'; sx.className = 'mf-fr sx'; dx.className = 'mf-fr dx'; sx.textContent = '‹'; dx.textContent = '›';
    sx.setAttribute('aria-label', '<'); dx.setAttribute('aria-label', '>');
    sx.addEventListener('click', function () { g.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }); });
    dx.addEventListener('click', function () { g.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }); });
    function upd() { sx.disabled = g.scrollLeft < 5; dx.disabled = g.scrollLeft + g.clientWidth > g.scrollWidth - 5; }
    g.addEventListener('scroll', upd, { passive: true }); host.appendChild(sx); host.appendChild(dx); upd(); setTimeout(upd, 300);
  }
  function attach() {
    var sec = document.getElementById('manifesti'); if (!sec) return;
    arrows(sec);
    var head = sec.querySelector('.cat-head'); if (!head) return;
    if (muro && muro.parentNode === sec && head.nextSibling === muro) return;   // gia' al suo posto
    if (!muro) { muro = document.createElement('div'); muro.className = 'muro'; muro.setAttribute('aria-hidden', 'true'); }
    head.parentNode.insertBefore(muro, head.nextSibling);   // app.js ricostruisce la sezione (lingua, stato): il muro torna al suo posto
    if (!muro.firstChild || muro._w !== muro.clientWidth) build();
    else if (played) { timers.forEach(clearTimeout); els.concat(ads).forEach(function (e) { e.classList.remove('su'); e.classList.add('fermo'); }); }
    if (!played) {
      if (io) io.disconnect();
      if ('IntersectionObserver' in window) { io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); play(); } }); }, { threshold: .3 }); io.observe(muro); }
      else play();
    }
  }
  var shop = document.getElementById('manifesti') ? document.getElementById('manifesti').parentNode : document.body;
  new MutationObserver(function () { attach(); }).observe(shop, { childList: true, subtree: true });
  attach();
  var rw = 0; window.addEventListener('resize', function () { if (muro && Math.abs(muro.clientWidth - rw) > 40) { rw = muro.clientWidth; if (played) { timers.forEach(clearTimeout); } build(); } });
})();
