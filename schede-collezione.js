/* schede-collezione.js  (v1, 30/11/2026) - "Collezione schede in PVC": sulla foto della scheda un bollino
   "▶ Guarda la collezione" / "▶ Watch the collection". Toccandolo si apre a tutto schermo schede-collezione.html
   (le 7 schede una alla volta, fronte e retro, poi il ventaglio con "Edizione limitata · 7 schede · prezzo").
   Il video sta in un iframe: niente stili o codice in comune con il resto del sito, non tocca carrello e pagamenti.
   Immagini: img/ragliatelle/schede/<nome>-a/-b.webp (gia' online) e img/logo.png. Si aggancia alle schede create da app.js. */
(function () {
  'use strict';
  var C = window.CATALOG; if (!C) return;
  var ID = 'schede-pvc-collezione', P = C.products.filter(function (p) { return p.id === ID; })[0]; if (!P) return;
  var css =
    '.ph .sc7b{position:absolute;left:8px;bottom:8px;z-index:3;background:#b6ff00;color:#0b0b0b;border:2px solid #0b0b0b;padding:5px 10px;font:inherit;font-size:.75rem;font-weight:800;font-style:italic;text-transform:uppercase;box-shadow:3px 3px 0 #0b0b0b;transform:rotate(-3deg);cursor:pointer}' +
    '.sc7o{position:fixed;inset:0;z-index:2147483000;background:rgba(5,5,5,.94);display:flex;align-items:center;justify-content:center}' +
    '.sc7o iframe{border:0;width:100%;height:100%;background:transparent}' +
    '.sc7o .sc7x{position:absolute;top:10px;right:10px;z-index:2;width:44px;height:44px;border-radius:50%;border:2px solid #f4f1e8;background:#0b0b0b;color:#f4f1e8;font-size:20px;line-height:1;cursor:pointer}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var en = function () { return (document.documentElement.lang || 'it').slice(0, 2) === 'en'; };
  var prezzo = function () { var v = P.options[0].price; return (v % 1 ? v.toFixed(2).replace('.', ',') : String(v)) + ' €'; };
  var ov = null, prevOverflow = '';
  function open() {
    if (ov) return;
    ov = document.createElement('div'); ov.className = 'sc7o'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', P.name);
    var f = document.createElement('iframe'); f.title = P.name; f.setAttribute('allow', 'autoplay');
    f.src = 'schede-collezione.html?v=1&lang=' + (en() ? 'en' : 'it') + '&n=' + encodeURIComponent(P.name) + '&p=' + encodeURIComponent(prezzo());
    var x = document.createElement('button'); x.type = 'button'; x.className = 'sc7x'; x.textContent = '✕'; x.setAttribute('aria-label', en() ? 'Close' : 'Chiudi');
    x.addEventListener('click', close);
    ov.appendChild(f); ov.appendChild(x); document.body.appendChild(ov);
    prevOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', esc); x.focus();
  }
  function close() { if (!ov) return; ov.remove(); ov = null; document.body.style.overflow = prevOverflow; document.removeEventListener('keydown', esc); }
  function esc(e) { if (e.key === 'Escape') close(); }
  function attach() {
    var list = document.querySelectorAll('article.card[data-id="' + ID + '"] .ph');
    for (var i = 0; i < list.length; i++) {
      var ph = list[i]; if (ph.querySelector('.sc7b')) continue;
      if (getComputedStyle(ph).position === 'static') ph.style.position = 'relative';
      var b = document.createElement('button'); b.type = 'button'; b.className = 'sc7b';
      b.textContent = en() ? '▶ Watch the collection' : '▶ Guarda la collezione';
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); open(); });
      ph.appendChild(b);
    }
  }
  new MutationObserver(attach).observe(document.body, { childList: true, subtree: true });
  attach();
})();
