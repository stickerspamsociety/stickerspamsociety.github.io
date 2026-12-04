/* griglia-telefono.js  (v1, 4/12/2026) - Solo su telefono (schermo fino a 640px):
   i prodotti stanno 4 per riga (foto, nome e prezzo). Un tocco su un prodotto lo apre ingrandito in primo piano,
   con tutto quello che c'e' oggi (varianti, opzioni, Aggiungi, animazione dei tubini, bollini).
   Si chiude con la X, toccando fuori, col tasto Indietro del telefono o con Esc.
   Sul computer non cambia niente. Non tocca carrello, pagamenti e magazzino: sposta solo la scheda che esiste gia'.
   Per tornare a com'era: togliere la riga <script src="griglia-telefono.js..."> da index.html. */
(function () {
  'use strict';
  var COLS = 4;                       // prodotti per riga sul telefono
  var MQ = window.matchMedia('(max-width: 640px)');
  var G = '#shop .grid > article.card';
  var css =
    '@media (max-width: 640px) {' +
    '#shop .grid { grid-template-columns: repeat(' + COLS + ', minmax(0, 1fr)); gap: 6px; }' +
    G + ':not(.gt-big) { border-width: 1px; cursor: zoom-in; }' +
    G + ':hover { transform: none; box-shadow: none; border-color: var(--line); }' +
    G + ':hover .ph img { transform: none; }' +
    G + ':not(.gt-big) .body { padding: 5px 4px 6px; gap: 2px; }' +
    G + ':not(.gt-big) .body > :not(h3):not(.buy) { display: none; }' +
    G + ':not(.gt-big) .add { display: none; }' +
    G + ':not(.gt-big) h3 { font-size: .58rem; line-height: 1.12; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; overflow-wrap: anywhere; }' +
    G + ':not(.gt-big) .buy { justify-content: flex-start; }' +
    G + ':not(.gt-big) .price { font-size: .68rem; }' +
    G + ':not(.gt-big) .badge { font-size: .45rem; padding: 1px 3px; top: 3px; left: 3px; }' +
    G + ':not(.gt-big) .ph > button { display: none; }' +
    G + ':not(.gt-big) .ph .fallback { font-size: .5rem; padding: 4px; }' +
    G + '.soldout:not(.gt-big) .ph::after { font-size: .45rem; letter-spacing: .03em; bottom: 4px; padding: 2px 0; }' +
    '}' +
    '#shop .grid > article.card.gt-big { position: fixed; z-index: 86; left: 0; right: 0; top: 5vh; margin: 0 auto; width: min(92vw, 420px); max-height: 90vh; max-height: 90dvh; overflow-y: auto; transform: none !important; opacity: 1 !important; border: 3px solid var(--ink); box-shadow: 8px 8px 0 var(--acid); background: var(--bg); cursor: auto; }' +
    '.gt-veil { position: fixed; inset: 0; z-index: 85; background: rgba(0,0,0,.6); }' +
    '.gt-x { position: fixed; top: 10px; right: 10px; z-index: 87; width: 44px; height: 44px; border-radius: 50%; border: 2px solid #f4f1e8; background: #0b0b0b; color: #f4f1e8; font-size: 20px; line-height: 1; cursor: pointer; }';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var open = null, hole = null, veil = null, x = null, pushed = false, prevOverflow = '';
  var en = function () { return (document.documentElement.lang || 'it').slice(0, 2) === 'en'; };

  function openCard(card) {
    open = card;
    hole = document.createElement('div'); hole.className = 'gt-hole'; hole.style.height = card.offsetHeight + 'px';
    card.parentNode.insertBefore(hole, card);
    card.classList.add('gt-big'); card.scrollTop = 0;
    veil = document.createElement('div'); veil.className = 'gt-veil';
    veil.addEventListener('click', function () { closeCard(false); });
    x = document.createElement('button'); x.type = 'button'; x.className = 'gt-x'; x.textContent = '✕';
    x.setAttribute('aria-label', en() ? 'Close' : 'Chiudi');
    x.addEventListener('click', function () { closeCard(false); });
    document.body.appendChild(veil); document.body.appendChild(x);
    prevOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden';
    try { history.pushState({ gtZoom: 1 }, ''); pushed = true; } catch (e) { pushed = false; }
    var id = card.getAttribute('data-id') || '', img = card.querySelector('.ph img'), ph = card.querySelector('.ph');
    if (id.indexOf('tubin') === 0 && window.tubinoFx && img && ph) setTimeout(function () { window.tubinoFx(img, ph); }, 80);
  }
  function closeCard(fromBack) {
    if (!open) return;
    var card = open; open = null;
    card.classList.remove('gt-big');
    if (hole) hole.remove(); if (veil) veil.remove(); if (x) x.remove();
    hole = veil = x = null;
    document.body.style.overflow = prevOverflow;
    if (pushed && !fromBack) { pushed = false; try { history.back(); } catch (e) {} }
    pushed = false;
  }

  document.addEventListener('click', function (e) {
    if (!MQ.matches || open) return;
    var card = e.target.closest ? e.target.closest(G) : null;
    if (!card || e.target.closest('button, a, select, input, label')) return;
    e.preventDefault();
    openCard(card);
  });
  window.addEventListener('popstate', function () { if (open) closeCard(true); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) closeCard(false); });
  var onMq = function () { if (!MQ.matches && open) closeCard(false); };
  if (MQ.addEventListener) MQ.addEventListener('change', onMq); else if (MQ.addListener) MQ.addListener(onMq);
})();
