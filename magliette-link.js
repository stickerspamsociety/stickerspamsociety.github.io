/* magliette-link.js  (v1, 18/12/2026, aggiornamento 111) - le magliette stanno in una pagina a parte, come il gioco (decisione utente 18/12).
   Nella pagina del negozio mette SOLO la voce MAGLIETTE / T-SHIRTS come ULTIMA voce della barra delle sezioni, che porta a magliette.html.
   La voce compare solo se il worker ha magliette (come prima: niente magliette = niente voce).
   I vecchi link (stickerspamsociety.github.io/#magliette e ?m=...) portano alla pagina nuova.
   Per toglierla: togliere la riga <script src="magliette-link.js..."> da index.html. */
(function () {
  'use strict';
  if (location.hash === '#magliette' || /[?&]m=/.test(location.search)) { location.replace('magliette.html' + location.search); return; }
  var API = ((window.SITE_CONFIG || {}).checkoutEndpoint || '').replace(/\/+$/, '');
  var catbar = document.getElementById('catbar');
  if (!catbar || !API) return;
  var attiva = false;
  function voce() {
    if (!attiva) return;
    var c = catbar.querySelector('a[data-mg]');
    if (!c) { c = document.createElement('a'); c.className = 'chip'; c.href = 'magliette.html'; c.setAttribute('data-mg', '1'); }
    var txt = (document.documentElement.lang || 'it').slice(0, 2) === 'en' ? 'T-shirts' : 'Magliette';
    if (c.textContent !== txt) c.textContent = txt;
    if (catbar.lastElementChild !== c) catbar.appendChild(c);
  }
  // app.js riscrive la barra al cambio lingua: la voce si rimette in fondo
  if (window.MutationObserver) new MutationObserver(voce).observe(catbar, { childList: true });
  document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { setTimeout(voce, 0); }); });
  fetch(API + '/maglie').then(function (r) { return r.json(); }).then(function (j) {
    if (j && Array.isArray(j.list) && j.list.length) { attiva = true; voce(); }
  }).catch(function () {});
})();
