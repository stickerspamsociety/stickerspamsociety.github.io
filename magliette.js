/* magliette.js  (v3, 18/12/2026) - collegata al worker v5.22: magliette, taglie, foto e prezzo arrivano da GET /maglie
   (il worker li legge da Printful); il pagamento parte da POST /maglie/checkout (Stripe separato). Se il worker non risponde
   o non ci sono magliette, la sezione NON compare.
   Prima versione (v2 ANTEPRIMA, 18/12/2026) - sezione MAGLIETTE in cima al negozio, senza schede/linguette (decisione utente:
   "niente doppia scheda", "la sezione sopra"). Sta subito sotto la striscia che scorre, prima del menu delle sezioni degli sticker.
   Ha il SUO carrello e il SUO pagamento (separato: le magliette le stampa e le spedisce Printful, in un pacco a parte).
   Indirizzo diretto: stickerspamsociety.github.io/#magliette (per il link da Instagram).
   Niente dati in localStorage oltre al carrello magliette (chiave ssc_tee_v1). Nessun file esterno: la maglietta e' disegnata in SVG
   e sopra c'e' la grafica (PNG bianco su trasparente) in img/maglie/.
   Testi approvati dall'utente il 18/12/2026. */
(function () {
  'use strict';
  var API = ((window.SITE_CONFIG || {}).checkoutEndpoint || '').replace(/\/+$/, '');
  var CART_KEY = 'ssc_tee_v1';
  var TAGLIE = ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL']; // di riserva: ogni maglietta ha le sue taglie, come su Printful
  var MAGLIE = [];                         // arrivano dal worker: { id, it, en, img, sizes }
  var PREZZO = 22;
  // Prezzo deciso dall'utente il 18/12/2026: 22 euro a maglietta, spedizione inclusa (a pari con Printful + IVA + Stripe); lo manda il worker

  var T = {
    it: {
      tab_a: 'Stickers & co.', tab_b: 'Magliette',
      titolo: 'Magliette',
      sotto: 'Stampate una per una quando le ordini. Maglietta Gildan.',
      stampa: 'Nessuna plasticona attaccata! Stampa amica DTG super resistente.',
      nota: 'Le magliette hanno un carrello a parte: arrivano in un pacco separato dagli stickers, con il loro tracking. Alle magliette non si possono aggiungere omaggi.',
      taglia: 'Taglia', aggiungi: 'Aggiungi', aggiunta: 'Aggiunta!', scegli: 'Scegli la taglia',
      carr: 'Carrello magliette', vuoto: 'Ancora nessuna maglietta.',
      sped: 'Spedizione inclusa', tot: 'Totale', paga: 'Paga le magliette',
      tempi: 'I tempi di spedizione li comunichiamo man mano che sono pronte le stampe. Di solito ci mettiamo più di una settimana: un po\' di pazienza per un prodotto che merita.',
      resi: 'Stampate su ordinazione: niente cambi di taglia. Controlla la taglia prima di ordinare.',
      tab_t: 'Tabella taglie', errore: 'Pagamento non partito: riprova tra poco.', attendi: 'Un attimo…',
      togli: 'Togli'
    },
    en: {
      tab_a: 'Stickers & co.', tab_b: 'T-shirts',
      titolo: 'T-shirts',
      sotto: 'Printed one by one when you order. Gildan t-shirt.',
      stampa: 'No big plastic patch stuck on! Friendly DTG print, super tough.',
      nota: 'T-shirts have their own cart: they arrive in a separate parcel from the stickers, with their own tracking. Freebies can\'t be added to t-shirts.',
      taglia: 'Size', aggiungi: 'Add', aggiunta: 'Added!', scegli: 'Pick a size',
      carr: 'T-shirt cart', vuoto: 'No t-shirts yet.',
      sped: 'Shipping included', tot: 'Total', paga: 'Pay for t-shirts',
      tempi: 'We let you know the shipping times as the prints get ready. It usually takes us more than a week: a little patience for a product worth it.',
      resi: 'Printed to order: no size exchanges. Check your size before ordering.',
      tab_t: 'Size chart', errore: 'Payment did not start: try again shortly.', attendi: 'One moment…',
      togli: 'Remove'
    }
  };
  // Gildan 5000, misure del capo in cm (larghezza petto / lunghezza): DA VERIFICARE sulla scheda Printful prima della pubblicazione
  var MISURE = null;

  function lang() { var b = document.querySelector('.lang button[aria-pressed="true"]'); return (b && b.getAttribute('data-lang')) === 'en' ? 'en' : 'it'; }
  function t(k) { return T[lang()][k]; }
  function eur(n) { return n.toFixed(2).replace('.', ',') + ' €'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]') || []; } catch (e) { cart = []; }
  function salva() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }

  // ---- stile (una volta sola) ----
  var css = '' +
    '#magliette{padding:26px 20px 34px;max-width:1180px;margin:0 auto;scroll-margin-top:70px}' +
    '#magliette h2{font-size:2.2rem;text-transform:uppercase;line-height:1;margin-bottom:6px}' +
    '#magliette .mg-sub{color:var(--mute);margin-bottom:6px}' +
    '#magliette .mg-st{font-size:1rem;margin-bottom:4px}' +
    '#magliette .mg-nota{display:inline-block;background:var(--acid);color:#000;padding:6px 10px;font-size:.85rem;margin:6px 0 22px}' +
    '.mg-lay{display:grid;grid-template-columns:1fr 330px;gap:26px;align-items:start}' +
    '.mg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:20px}' +
    '.mg-card{border:3px solid var(--ink);background:#fff;display:flex;flex-direction:column}' +
    '.mg-ph{background:#ecece6;aspect-ratio:1/1;position:relative;overflow:hidden;filter:contrast(1.08)}' +
    '.mg-ph img{width:100%;height:100%;object-fit:contain;display:block}' +
    '.mg-ph:after{content:"";position:absolute;inset:0;pointer-events:none;opacity:.18;mix-blend-mode:multiply;background:repeating-linear-gradient(0deg,#000 0 1px,transparent 1px 3px)}' +
    '.mg-b{padding:12px 14px 14px;display:flex;flex-direction:column;gap:10px;flex:1}' +
    '.mg-n{font-size:1.05rem;text-transform:uppercase;line-height:1.15}' +
    '.mg-p{font-size:1.15rem}' +
    '.mg-sz{display:flex;flex-wrap:wrap;gap:6px}' +
    '.mg-sz button{min-width:44px;cursor:pointer;background:transparent;border:2px solid var(--line);padding:5px 8px;font-size:.8rem}' +
    '.mg-sz button[aria-pressed="true"]{border-color:var(--ink);background:var(--ink);color:var(--acid)}' +
    '.mg-add{margin-top:auto}' +
    '.mg-add.no{opacity:.55}' +
    '#cartTab{transition:opacity .2s}' +
    '.mg-cart{border:3px solid var(--ink);background:#fff;position:sticky;top:76px}' +
    '.mg-cart h3{background:var(--ink);color:var(--acid);text-transform:uppercase;padding:9px 12px;font-size:.95rem;letter-spacing:.05em}' +
    '.mg-cl{padding:10px 12px;display:flex;flex-direction:column;gap:8px;font-size:.85rem}' +
    '.mg-r{display:flex;justify-content:space-between;gap:8px;align-items:center}' +
    '.mg-r .q{display:flex;align-items:center;gap:4px}' +
    '.mg-r .q button{width:24px;height:24px;border:2px solid var(--ink);background:none;cursor:pointer;line-height:1}' +
    '.mg-r small{color:var(--mute)}' +
    '.mg-tot{border-top:2px solid var(--ink);padding-top:8px;font-size:1rem}' +
    '.mg-fine{padding:0 12px 12px;font-size:.72rem;color:var(--mute);display:flex;flex-direction:column;gap:5px}' +
    '.mg-pay{width:100%;text-align:center}' +
    '.mg-tt{margin-top:22px;font-size:.85rem}' +
    '@media (max-width:820px){body.mg-avista #cartTab{opacity:0;pointer-events:none}.mg-lay{grid-template-columns:1fr}.mg-cart{position:static}#magliette h2{font-size:1.7rem}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ---- foto della maglietta: il mockup di Printful, servito dal worker ----
  function foto(m) { return '<img src="' + esc(API + m.img) + '" alt="' + esc(m[lang()]) + '" loading="lazy" decoding="async">'; }

  // ---- costruzione ----
  var dopo = document.querySelector('.marquee') || document.querySelector('.hero');
  if (!dopo) return;
  var sec = document.createElement('section'); sec.id = 'magliette'; sec.setAttribute('aria-label', 'Magliette'); sec.hidden = true;
  var catbar = document.getElementById('catbar');
  if (catbar) catbar.parentNode.insertBefore(sec, catbar); else dopo.parentNode.insertBefore(sec, dopo.nextSibling);

  var scelta = {}; // id -> taglia
  function disegna() {
    var na = document.querySelector('.nav a[data-mg]'); if (na) na.textContent = t('tab_b');
    var L = lang();
    sec.innerHTML =
      '<h2>' + esc(t('titolo')) + '</h2>' +
      '<p class="mg-sub">' + esc(t('sotto')) + '</p>' +
      '<p class="mg-st">' + esc(t('stampa')) + '</p>' +
      '<p class="mg-nota">' + esc(t('nota')) + '</p>' +
      '<div class="mg-lay"><div class="mg-grid">' + MAGLIE.map(function (m) {
        var sz = scelta[m.id];
        return '<article class="mg-card" data-id="' + m.id + '">' +
          '<div class="mg-ph">' + foto(m) + '</div>' +
          '<div class="mg-b"><div class="mg-n">' + esc(m[L]) + '</div><div class="mg-p">' + eur(PREZZO) + ' <small>· ' + esc(t('sped')) + '</small></div>' +
          '<div><small>' + esc(t('taglia')) + '</small><div class="mg-sz">' + (m.sizes || TAGLIE).map(function (s) {
            return '<button type="button" data-sz="' + s + '" aria-pressed="' + (sz === s) + '">' + s + '</button>'; }).join('') + '</div></div>' +
          '<button type="button" class="btn mg-add' + (sz ? '' : ' no') + '">' + esc(sz ? t('aggiungi') + ' · ' + sz : t('scegli')) + '</button>' +
          '</div></article>';
      }).join('') + '</div>' +
      '<aside class="mg-cart"><h3>' + esc(t('carr')) + '</h3><div class="mg-cl">' + righe() + '</div>' +
      '<div class="mg-fine"><span>' + esc(t('tempi')) + '</span><span>' + esc(t('resi')) + '</span></div></aside></div>';
  }
  function trova(id) { for (var i = 0; i < MAGLIE.length; i++) if (MAGLIE[i].id === id) return MAGLIE[i]; }
  function righe() {
    if (!cart.length) return '<span>' + esc(t('vuoto')) + '</span>';
    var L = lang(), n = 0, sub = 0;
    var h = cart.map(function (r, i) {
      var m = trova(r.id); if (!m) return ''; n += r.q; sub += r.q * PREZZO;
      return '<div class="mg-r"><span>' + esc(m[L]) + ' <small>· ' + r.s + '</small></span><span class="q">' +
        '<button type="button" data-i="' + i + '" data-d="-1" aria-label="-">−</button>' + r.q +
        '<button type="button" data-i="' + i + '" data-d="1" aria-label="+">+</button></span></div>';
    }).join('');
    return h + '<div class="mg-r"><span>' + esc(t('sped')) + '</span><span>0,00 €</span></div>' +
      '<div class="mg-r mg-tot"><span>' + esc(t('tot')) + '</span><span>' + eur(sub) + '</span></div>' +
      '<button type="button" class="btn mg-pay">' + esc(t('paga')) + '</button>';
  }
  function avviso(msg) { var el = document.getElementById('toast'); if (!el) return; el.textContent = msg; el.classList.add('show'); setTimeout(function () { el.classList.remove('show'); }, 2600); }

  sec.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var card = b.closest('.mg-card');
    if (b.hasAttribute('data-sz') && card) { scelta[card.getAttribute('data-id')] = b.getAttribute('data-sz'); disegna(); return; }
    if (b.classList.contains('mg-add') && card) {
      var id = card.getAttribute('data-id'), s = scelta[id];
      if (!s) { avviso(t('scegli')); return; }
      var r = cart.filter(function (x) { return x.id === id && x.s === s; })[0];
      if (r) r.q++; else cart.push({ id: id, s: s, q: 1 });
      salva(); disegna(); avviso(t('aggiunta')); return;
    }
    if (b.hasAttribute('data-d')) {
      var i = +b.getAttribute('data-i'); cart[i].q += +b.getAttribute('data-d');
      if (cart[i].q <= 0) cart.splice(i, 1);
      salva(); disegna(); return;
    }
    if (b.classList.contains('mg-pay')) {
      if (b.disabled) return;
      b.disabled = true; b.textContent = t('attendi');
      fetch(API + '/maglie/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: cart.map(function (r) { return { id: r.id, s: r.s, q: r.q }; }), lang: lang() }) })
        .then(function (r) { return r.json().catch(function () { return {}; }); })
        .then(function (j) { if (j && j.url) { location.href = j.url; return; } throw new Error((j && j.error) || t('errore')); })
        .catch(function (e) { b.disabled = false; b.textContent = t('paga'); avviso(e && e.message ? e.message : t('errore')); });
    }
  });
  // cambio lingua: ridisegna
  document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { setTimeout(disegna, 0); }); });
  // voce "Magliette" nel menu in alto: porta alla sezione (compare solo se ci sono magliette)
  var nav = document.querySelector('.nav'), na = null;
  function avvia(j) {
    MAGLIE = (j && Array.isArray(j.list)) ? j.list : [];
    if (j && Number(j.price) > 0) PREZZO = Number(j.price);
    if (!MAGLIE.length) return;                                       // niente magliette: la sezione resta nascosta
    cart = cart.filter(function (r) { var m = trova(r.id); return m && (m.sizes || []).indexOf(r.s) >= 0; }); salva();
    sec.hidden = false;
    if (nav && !na) { na = document.createElement('a'); na.href = '#magliette'; na.setAttribute('data-mg', '1'); nav.insertBefore(na, nav.children[1] || null); }
    disegna();
    try { new IntersectionObserver(function (es) { document.body.classList.toggle('mg-avista', es[0].isIntersecting); }, { threshold: 0.15 }).observe(sec); } catch (e) {}
    if (location.hash === '#magliette') setTimeout(function () { sec.scrollIntoView({ block: 'start' }); }, 300);
  }
  if (API) fetch(API + '/maglie').then(function (r) { return r.json(); }).then(avvia).catch(function () {});
})();
