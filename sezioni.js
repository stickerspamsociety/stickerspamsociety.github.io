/* sezioni.js  (v1, 7/12/2026) - meno spazio vuoto nelle sezioni:
   1) foto nel formato giusto: Tubini 3:2 (sono orizzontali), Schede e Pianali quadrate. Prima tutte 4:5 = mezzo schermo di bianco.
      I santini (teca illuminata) restano come prima.
   2) i prodotti TERMINATI vanno in fondo alla loro sezione, piccoli e in grigio (solo nome e "Terminato").
      Se tornano disponibili, risalgono da soli nella griglia normale.
   3) intestazioni delle sezioni piu' basse sul telefono.
   Non tocca carrello, prezzi, magazzino: sposta solo le schede che app.js ha gia' creato.
   Per tornare a com'era: togliere la riga <script src="sezioni.js..."> da index.html. */
(function () {
  'use strict';
  var css =
    '#tubini .grid > .card .ph{aspect-ratio:3/2}' +
    '#schede .grid > .card:not([data-id^="santini"]) .ph, #pianali .grid > .card .ph{aspect-ratio:1/1}' +
    '.term-box{margin-top:14px;padding-top:10px;border-top:1px dashed var(--line,#ccc)}' +
    '.term-box .term-t{font-size:.72rem;text-transform:uppercase;letter-spacing:.1em;color:var(--mute,#888);margin:0 0 8px}' +
    '.term-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}' +
    '.term-grid > .card{filter:grayscale(1);opacity:.6;border-width:1px!important;transform:none!important;box-shadow:none!important}' +
    '.term-grid > .card .ph{aspect-ratio:1/1!important}' +
    '.term-grid > .card .ph::after{font-size:.6rem!important;bottom:6px!important;padding:2px 0!important}' +
    '.term-grid > .card .body{padding:6px 8px!important;gap:2px!important}' +
    '.term-grid > .card .body > :not(h3){display:none!important}' +
    '.term-grid > .card h3{font-size:.72rem!important;line-height:1.15}' +
    '@media (max-width:640px){.cat-head{padding:16px 14px!important;margin-bottom:12px!important}.cat-head h2{font-size:1.5rem!important}.cat-head p{margin-top:3px!important;font-size:.85rem}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function en() { return (document.documentElement.lang || 'it').slice(0, 2) === 'en'; }
  function fix() {
    var grids = document.querySelectorAll('#shop section.cat .grid');
    Array.prototype.forEach.call(grids, function (g) {
      var host = g.parentNode; if (!host) return;
      var box = host.querySelector(':scope > .term-box');
      // terminati -> in fondo
      var sold = g.querySelectorAll(':scope > article.card.soldout');
      if (sold.length) {
        if (!box) {
          box = document.createElement('div'); box.className = 'term-box';
          box.innerHTML = '<p class="term-t"></p><div class="term-grid"></div>';
          host.appendChild(box);
        }
        var tg = box.querySelector('.term-grid');
        Array.prototype.forEach.call(sold, function (c) { tg.appendChild(c); });
      }
      // tornati disponibili -> di nuovo nella griglia
      if (box) {
        Array.prototype.forEach.call(box.querySelectorAll('.term-grid > article.card:not(.soldout)'), function (c) { g.appendChild(c); });
        var n = box.querySelectorAll('.term-grid > article.card').length;
        box.style.display = n ? '' : 'none';
        box.querySelector('.term-t').textContent = en() ? 'Out of stock' : 'Terminati';
      }
    });
  }
  var t = 0;
  function sched() { clearTimeout(t); t = setTimeout(fix, 120); }
  function start() {
    var shop = document.getElementById('shop'); if (!shop) return;
    fix();
    new MutationObserver(sched).observe(shop, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
