/* negozio-plus.js (v1, 18/12/2026, aggiornamento 110) - migliorie del negozio, in un file a parte (app.js non si tocca per queste):
   - ricerca per nome sopra le schede (26): nasconde le schede che non c'entrano, le sezioni vuote spariscono;
   - nella barra delle sezioni si evidenzia la sezione dove sei mentre scorri (27);
   - pulsante "torna su" (28), compare dopo aver scorso un po';
   - le schede "Terminato" vanno in fondo alla loro sezione (31);
   - stili per "Svuota carrello" e per il prezzo vecchio barrato (sconti, 48).
   Per toglierlo: togliere la riga <script src="negozio-plus.js..."> da index.html. */
(function () {
  'use strict';
  var T = { it: { cerca: 'Cerca nel negozio…', nessuno: 'Niente con questo nome.', su: 'Torna su' },
            en: { cerca: 'Search the shop…', nessuno: 'Nothing with this name.', su: 'Back to top' } };
  function L() { var b = document.querySelector('.lang button[aria-pressed="true"]'); return b && b.getAttribute('data-lang') === 'en' ? 'en' : 'it'; }
  var css = '' +
    '.np-search{max-width:1180px;margin:14px auto 0;padding:0 20px;display:flex;gap:8px;align-items:center}' +
    '.np-search input{flex:1;max-width:420px;border:2px solid var(--ink);background:#fff;padding:8px 12px;font-size:.9rem}' +
    '.np-search .np-no{color:var(--mute);font-size:.85rem}' +
    '.np-hide{display:none!important}' +
    '#catbar .chip.np-on{background:var(--ink);color:var(--acid);border-color:var(--ink)}' +
    '.np-top{position:fixed;left:14px;bottom:16px;z-index:59;border:2px solid var(--ink);background:var(--acid);color:#000;width:44px;height:44px;font-size:1.3rem;line-height:1;cursor:pointer;box-shadow:3px 3px 0 #000;opacity:0;pointer-events:none;transition:opacity .2s}' +
    '.np-top.on{opacity:1;pointer-events:auto}' +
    '.cart-empty{margin-left:auto;margin-right:10px;background:none;border:1px solid currentColor;padding:3px 8px;font-size:.7rem;text-transform:uppercase;letter-spacing:.05em;cursor:pointer;opacity:.8}' +
    's.was{opacity:.55;font-size:.85em}.buy s.was:not([hidden]) + .price{margin-right:auto}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var shop = document.getElementById('shop'), catbar = document.getElementById('catbar');
  if (!shop) return;

  // ---- 26: ricerca ----
  var box = document.createElement('div'); box.className = 'np-search';
  box.innerHTML = '<input type="search" autocomplete="off" aria-label=""><span class="np-no" hidden></span>';
  shop.parentNode.insertBefore(box, shop);
  var inp = box.querySelector('input'), no = box.querySelector('.np-no');
  function norm(x) { return String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function filtra() {                                                   // cerca in nome, descrizione e varianti (non in pulsanti e prezzi)
    var q = norm(inp.value).trim(), cards = shop.querySelectorAll('.card'), vis = 0;
    Array.prototype.forEach.call(cards, function (c) { var txt = Array.prototype.map.call(c.querySelectorAll('h3, .d, option'), function (x) { return x.textContent; }).join(' '), ok = !q || norm(txt).indexOf(q) >= 0; c.classList.toggle('np-hide', !ok); if (ok) vis++; });
    Array.prototype.forEach.call(shop.children, function (sec) {                // sezioni senza schede visibili: via (solo durante la ricerca)
      if (!sec.querySelector || !sec.querySelector('.card')) { sec.classList.toggle('np-hide', !!q); return; }
      sec.classList.toggle('np-hide', !!q && !sec.querySelector('.card:not(.np-hide)'));
    });
    no.hidden = !(q && !vis); no.textContent = T[L()].nessuno;
  }
  inp.addEventListener('input', filtra);
  function testi() { inp.placeholder = T[L()].cerca; inp.setAttribute('aria-label', T[L()].cerca); top.setAttribute('aria-label', T[L()].su); top.title = T[L()].su; }

  // ---- 28: torna su ----
  var top = document.createElement('button'); top.type = 'button'; top.className = 'np-top'; top.textContent = '↑';
  document.body.appendChild(top);
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  var tick = false;
  window.addEventListener('scroll', function () { if (tick) return; tick = true; requestAnimationFrame(function () { tick = false; top.classList.toggle('on', window.scrollY > 1400); }); }, { passive: true });

  // ---- 31: "Terminato" in fondo alla sezione ----
  function terminatiInFondo() {
    Array.prototype.forEach.call(shop.querySelectorAll('.card.soldout'), function (c) {
      var p = c.parentNode; if (!p) return;
      var after = Array.prototype.slice.call(p.children).filter(function (x) { return x.classList.contains('card') && !x.classList.contains('soldout'); }).pop();
      if (after && (c.compareDocumentPosition(after) & Node.DOCUMENT_POSITION_FOLLOWING)) after.parentNode.insertBefore(c, after.nextSibling);
    });
  }

  // ---- 27: sezione attuale evidenziata nella barra ----
  var obs = null;
  function seguiSezioni() {
    if (!catbar || !window.IntersectionObserver) return;
    if (obs) obs.disconnect();
    var chips = catbar.querySelectorAll('a.chip[href^="#"]'), map = {};
    Array.prototype.forEach.call(chips, function (a) { var id = a.getAttribute('href').slice(1), el = id && document.getElementById(id); if (el) map[id] = a; });
    var vis = {};
    obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) vis[e.target.id] = 1; else delete vis[e.target.id]; });
      var id = Object.keys(vis)[0], on = id ? map[id] : null;           // nessuna sezione al centro (es. in cima alla pagina): niente evidenziato
      Array.prototype.forEach.call(chips, function (a) { a.classList.toggle('np-on', a === on); });
      if (on && catbar.scrollWidth > catbar.clientWidth) catbar.scrollTo({ left: on.offsetLeft - 20, behavior: 'smooth' });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { obs.observe(document.getElementById(id)); });
  }

  // il negozio si ridisegna (lingua, stato, prodotti nuovi): rifaccio i ritocchi
  var t0 = 0;
  function dopo() { clearTimeout(t0); t0 = setTimeout(function () { testi(); terminatiInFondo(); if (inp.value) filtra(); seguiSezioni(); }, 60); }
  if (window.MutationObserver) { new MutationObserver(dopo).observe(shop, { childList: true }); if (catbar) new MutationObserver(dopo).observe(catbar, { childList: true }); }
  document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { setTimeout(dopo, 0); }); });
  dopo();
})();
