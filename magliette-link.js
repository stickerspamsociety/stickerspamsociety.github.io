/* magliette-link.js  (v2, 18/12/2026, aggiornamento 112) - richieste utente del 18/12 (dopo il 111):
   - voce MAGLIETTE anche nel menu "Questo era l'antipasto. Il resto del menù è qui sotto" (sezione XTC ART), in fondo;
   - MAGLIETTE anche nelle parole che scorrono sotto i pulsanti (dopo Clipper, a ogni giro);
   - il secondo pulsante in alto ("Vai agli stickers") diventa "Vai alle t-shirt" e porta a magliette.html
     ("Prendi il box da 400" resta com'e').
   Tutto compare solo se il worker ha magliette: se non ce ne sono, il sito resta esattamente com'era (anche il pulsante).
   (v1, 18/12/2026, aggiornamento 111) - voce MAGLIETTE ultima della barra delle sezioni -> magliette.html;
   i vecchi link (#magliette e ?m=...) portano alla pagina nuova.
   Per toglierla: togliere la riga <script src="magliette-link.js..."> da index.html. */
(function () {
  'use strict';
  if (location.hash === '#magliette' || /[?&]m=/.test(location.search)) { location.replace('magliette.html' + location.search); return; }
  var API = ((window.SITE_CONFIG || {}).checkoutEndpoint || '').replace(/\/+$/, '');
  if (!API) return;
  var attiva = false, lavoro = false;
  function en() { return (document.documentElement.lang || 'it').slice(0, 2) === 'en'; }
  function nome() { return en() ? 'T-shirts' : 'Magliette'; }

  // 1) barra delle sezioni: ultima voce
  function barra() {
    var catbar = document.getElementById('catbar'); if (!catbar) return;
    var c = catbar.querySelector('a[data-mg]');
    if (!c) { c = document.createElement('a'); c.className = 'chip'; c.href = 'magliette.html'; c.setAttribute('data-mg', '1'); }
    if (c.textContent !== nome()) c.textContent = nome();
    if (catbar.lastElementChild !== c) catbar.appendChild(c);
  }
  // 2) menu "il resto del menù" nella sezione XTC ART: ultima voce
  function antipasto() {
    var row = document.querySelector('.xtc-more .row'); if (!row) return;
    var l = row.querySelector('a[data-mg]');
    if (!l) { l = document.createElement('a'); l.href = 'magliette.html'; l.setAttribute('data-mg', '1'); }
    if (l.textContent !== nome()) l.textContent = nome();
    if (row.lastElementChild !== l) row.appendChild(l);
  }
  // 3) parole che scorrono: le stesse sezioni di app.js + Magliette, ripetute 4 volte come prima
  function scorre() {
    var m = document.getElementById('marquee'), C = window.CATALOG; if (!m || !C || !C.categories) return;
    var L = en() ? 'en' : 'it';
    var names = C.categories.map(function (c) { return (c[L] || c.it)[0]; }).join(' · ') + ' · ' + nome() + ' · ';
    var txt = names + names + names + names;
    if (m.textContent !== txt) m.textContent = txt;
  }
  // 4) secondo pulsante in alto
  function pulsante() {
    var b = document.querySelector('.cta-row a[data-i18n="cta_shop"]'); if (!b) return;
    var txt = en() ? 'Go to the T-shirts' : 'Vai alle t-shirt';
    if (b.getAttribute('href') !== 'magliette.html') b.setAttribute('href', 'magliette.html');
    if (b.textContent !== txt) b.textContent = txt;
  }
  function tutto() {
    if (!attiva || lavoro) return;
    lavoro = true;
    try { barra(); antipasto(); scorre(); pulsante(); } finally { lavoro = false; }
  }
  // app.js e xtc-art.js riscrivono barra, menu, scritta e pulsante (cambio lingua, ricostruzione): rimetto tutto subito dopo
  function osserva() {
    if (!window.MutationObserver) return;
    var mo = new MutationObserver(function () { if (!lavoro) setTimeout(tutto, 0); });
    ['catbar', 'shop', 'marquee'].forEach(function (id) { var el = document.getElementById(id); if (el) mo.observe(el, { childList: true, subtree: true, characterData: true }); });
    var cta = document.querySelector('.cta-row'); if (cta) mo.observe(cta, { childList: true, subtree: true, characterData: true, attributes: true });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  fetch(API + '/maglie').then(function (r) { return r.json(); }).then(function (j) {
    if (j && Array.isArray(j.list) && j.list.length) { attiva = true; tutto(); osserva(); }
  }).catch(function () {});
})();
