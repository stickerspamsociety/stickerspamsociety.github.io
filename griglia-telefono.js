/* griglia-telefono.js  (v4, 7/12/2026) - v4: 2 per riga anche nella sezione XTC Art (i pianali); il kit adesive resta grande.
   (v3, 4/12/2026) - v3: nella griglia si vede anche la misura dello sticker.
   (v2, 4/12/2026) - v2: SOLO la sezione Stickers e 2 per riga (la v1 toccava tutte le sezioni,
   4 per riga era troppo piccolo e nascondeva tubini, schede e santini). Tutte le altre sezioni restano come prima.
   (v1) Solo su telefono (schermo fino a 640px):
   gli stickers stanno 2 per riga (foto, nome e prezzo). Un tocco su un prodotto lo apre ingrandito in primo piano,
   con tutto quello che c'e' oggi (varianti, opzioni, Aggiungi, animazione dei tubini, bollini).
   Si chiude con la X, toccando fuori, col tasto Indietro del telefono o con Esc.
   Sul computer non cambia niente. Non tocca carrello, pagamenti e magazzino: sposta solo la scheda che esiste gia'.
   Per tornare a com'era: togliere la riga <script src="griglia-telefono.js..."> da index.html. */
(function () {
  'use strict';
  var COLS = 2;                       // stickers per riga sul telefono
  var MQ = window.matchMedia('(max-width: 640px)');
  var BASES = ['#stickers .grid > article.card', '#xtc .grid > article.card:not([data-id="xtc-art-adesiva"])'];
  var G = BASES.join(', ');
  function R(suffix, body) { return BASES.map(function (b) { return b + suffix; }).join(', ') + ' { ' + body + ' }'; }
  var css =
    '@media (max-width: 640px) {' +
    '#stickers .grid, #xtc .grid { grid-template-columns: repeat(' + COLS + ', minmax(0, 1fr)); gap: 10px; }' +
    '#xtc .grid > article.card[data-id="xtc-art-adesiva"] { grid-column: 1 / -1; }' +
    R(':not(.gt-big)', 'border-width: 1px; cursor: zoom-in;') +
    R(':hover', 'transform: none; box-shadow: none; border-color: var(--line);') +
    R(':hover .ph img', 'transform: none;') +
    R(':not(.gt-big) .body', 'padding: 8px 8px 10px; gap: 4px;') +
    R(':not(.gt-big) .body > :not(h3):not(.buy):not(.sz)', 'display: none;') +
    R(':not(.gt-big) .sz', 'font-size: .7rem; margin: 0;') +
    R(':not(.gt-big) .add', 'display: none;') +
    R(':not(.gt-big) h3', 'font-size: .82rem; line-height: 1.15; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; overflow-wrap: anywhere;') +
    R(':not(.gt-big) .buy', 'justify-content: flex-start;') +
    R(':not(.gt-big) .price', 'font-size: .95rem;') +
    R(':not(.gt-big) .badge', 'font-size: .6rem; padding: 2px 5px; top: 5px; left: 5px;') +
    R(':not(.gt-big) .ph > button', 'display: none;') +
    R(':not(.gt-big) .ph .fallback', 'font-size: .75rem; padding: 8px;') +
    R('.soldout:not(.gt-big) .ph::after', 'font-size: .65rem; letter-spacing: .06em; bottom: 8px; padding: 3px 0;') +
    '}' +
    '#stickers .grid > article.card.gt-big, #xtc .grid > article.card.gt-big { position: fixed; z-index: 86; left: 0; right: 0; top: 5vh; margin: 0 auto; width: min(92vw, 420px); max-height: 90vh; max-height: 90dvh; overflow-y: auto; transform: none !important; opacity: 1 !important; border: 3px solid var(--ink); box-shadow: 8px 8px 0 var(--acid); background: var(--bg); cursor: auto; }' +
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
