/* magliette.js  (v7, 18/12/2026, aggiornamento 116) - richiesta utente: aprire la maglietta era troppo macchinoso (sul telefono
   scheda ingrandita + foto grande sopra, due livelli). Ora UN solo pannello che scorre dal basso (sul computer al centro):
   foto grande in alto, si passa da Fronte a Retro scorrendo col dito o coi pulsanti, sotto nome, prezzo, taglie, Aggiungi e
   Condividi. Si chiude con la X, toccando fuori, trascinandolo in giu', col tasto Indietro o con Esc. Le foto della maglietta
   aperta si caricano subito (non a scorrimento). Carrello, prezzi, limiti e pagamento NON cambiano.
   (v6, 18/12/2026, aggiornamento 111) - richieste utente del 18/12: 1) magliette SEPARATE, in una pagina a parte come il gioco
   (magliette.html); la pagina del negozio torna com'era (XTC ART prima) e ha solo la voce MAGLIETTE, ultima della barra, che porta qui
   (la mette magliette-link.js). Questo file gira SOLO in magliette.html. 2) tolte le strisce sulle foto.
   3) sul telefono (fino a 640px) 2 magliette per riga (foto, nome, prezzo); un tocco apre la scheda grande con taglie e Aggiungi,
   si chiude con la X, toccando fuori, con Indietro o Esc (come gli stickers in griglia-telefono.js).
   (v4, 18/12/2026, aggiornamento 110) - etichetta NUOVA (14 giorni, la decide il worker v5.23), foto grande al tocco
   (con il RETRO se Printful ha la grafica del retro), taglie esaurite su Printful non compaiono, massimo 10 per taglia e 20 in tutto,
   pulsante Condividi, ?m=<id> evidenzia la maglietta. POSIZIONE CORRETTA: la barra delle sezioni resta subito sotto la striscia che scorre (come prima);
   le magliette stanno DOPO la barra, prima delle schede degli sticker; nella barra c'e' la voce MAGLIETTE.
   v3 (18/12/2026) - collegata al worker v5.22: magliette, taglie, foto e prezzo arrivano da GET /maglie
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
      togli: 'Togli', cond: 'Condividi', condm: 'Hey! Guarda cosa ho trovato nel menù di Sticker Spam', copiato: 'Link copiato',
      nuova: 'Nuova', fronte: 'Fronte', retro: 'Retro', chiudi: 'Chiudi', max10: 'Massimo 10 per taglia', max20: 'Massimo 20 magliette per ordine'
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
      togli: 'Remove', cond: 'Share', condm: 'Hey! Look what I found on the Sticker Spam menu', copiato: 'Link copied',
      nuova: 'New', fronte: 'Front', retro: 'Back', chiudi: 'Close', max10: 'Max 10 per size', max20: 'Max 20 t-shirts per order'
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
    '.mg-b{padding:12px 14px 14px;display:flex;flex-direction:column;gap:10px;flex:1}' +
    '.mg-n{font-size:1.05rem;text-transform:uppercase;line-height:1.15}' +
    '.mg-p{font-size:1.15rem}' +
    '.mg-sz{display:flex;flex-wrap:wrap;gap:6px}' +
    '.mg-sz button{min-width:44px;cursor:pointer;background:transparent;border:2px solid var(--line);padding:5px 8px;font-size:.8rem}' +
    '.mg-sz button[aria-pressed="true"]{border-color:var(--ink);background:var(--ink);color:var(--acid)}' +
    '.mg-add{margin-top:auto}' +
    '.mg-sh{align-self:flex-start;cursor:pointer;background:none;border:2px solid var(--line);padding:4px 10px;font-size:.72rem;text-transform:uppercase;letter-spacing:.05em}' +
    '.mg-card.mg-hi{outline:4px solid var(--acid);outline-offset:3px}' +
    '.mg-add.no{opacity:.55}' +
    '.mg-ph{cursor:zoom-in}.mg-new{position:absolute;top:10px;left:10px;z-index:2;background:var(--acid);color:#000;border:2px solid #000;padding:2px 8px;font-size:.72rem;text-transform:uppercase;letter-spacing:.06em}' +
    '.mg-lb{position:fixed;inset:0;z-index:300;background:rgba(0,0,0,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px}' +
    '.mg-lb img{max-width:100%;max-height:78vh;object-fit:contain;background:#ecece6}' +
    '.mg-lb .mg-lbb{display:flex;gap:8px}.mg-lb button{border:2px solid #fff;background:none;color:#fff;padding:6px 14px;cursor:pointer;text-transform:uppercase;font-size:.8rem}' +
    '.mg-lb button[aria-pressed="true"]{background:var(--acid);color:#000;border-color:var(--acid)}' +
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
    '@media (max-width:820px){body.mg-avista #cartTab{opacity:0;pointer-events:none}.mg-lay{grid-template-columns:1fr}.mg-cart{position:static}#magliette h2{font-size:1.7rem}}' +
    '@media (max-width:640px){.mg-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}' +
    '.mg-card:not(.mg-big){border-width:1px;cursor:zoom-in}.mg-card:not(.mg-big) .mg-ph{cursor:zoom-in}' +
    '.mg-card:not(.mg-big) .mg-b{padding:8px 8px 10px;gap:4px}' +
    '.mg-card:not(.mg-big) .mg-b>:not(.mg-n):not(.mg-p){display:none}' +
    '.mg-card:not(.mg-big) .mg-n{font-size:.82rem;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}' +
    '.mg-card:not(.mg-big) .mg-p{font-size:.95rem}.mg-card:not(.mg-big) .mg-p small{display:none}' +
    '.mg-card:not(.mg-big) .mg-new{font-size:.6rem;padding:2px 5px;top:5px;left:5px}}' +
    '.mg-card.mg-big{position:fixed;z-index:86;left:0;right:0;top:5vh;margin:0 auto;width:min(92vw,420px);max-height:90vh;max-height:90dvh;overflow-y:auto;border:3px solid var(--ink);box-shadow:8px 8px 0 var(--acid);background:#fff}' +
    '.mg-veil{position:fixed;inset:0;z-index:85;background:rgba(0,0,0,.6)}' +
    '.mg-x{position:fixed;top:10px;right:10px;z-index:87;width:44px;height:44px;border-radius:50%;border:2px solid #f4f1e8;background:#0b0b0b;color:#f4f1e8;font-size:20px;line-height:1;cursor:pointer}';
  css += '.mg-fbg{position:fixed;inset:0;z-index:300;background:rgba(0,0,0,.55);opacity:0;transition:opacity .22s}.mg-fbg.on{opacity:1}' +
    '.mg-fo{position:fixed;left:0;right:0;bottom:0;z-index:301;background:#fff;border-top:3px solid var(--ink);max-height:94vh;max-height:94dvh;overflow-y:auto;overscroll-behavior:contain;transform:translateY(100%);transition:transform .26s cubic-bezier(.2,.8,.2,1)}' +
    '.mg-fo.on{transform:none}.mg-fo.drag{transition:none}' +
    '.mg-fo .mg-fh{position:sticky;top:0;z-index:2;display:flex;justify-content:center;padding:7px 0 3px;background:#fff}.mg-fo .mg-fh i{width:44px;height:5px;border-radius:3px;background:#ccc}' +
    '.mg-fx{position:absolute;top:8px;right:8px;z-index:3;width:40px;height:40px;border-radius:50%;border:2px solid var(--ink);background:#fff;font-size:18px;line-height:1;cursor:pointer}' +
    '.mg-fp{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;background:#ecece6}.mg-fp::-webkit-scrollbar{display:none}' +
    '.mg-fp img{flex:0 0 100%;width:100%;aspect-ratio:1/1;object-fit:contain;scroll-snap-align:center;display:block}' +
    '.mg-ft{display:flex;gap:8px;justify-content:center;padding:10px 0 0}.mg-ft button{border:2px solid var(--ink);background:none;padding:5px 14px;cursor:pointer;text-transform:uppercase;font-size:.75rem}' +
    '.mg-ft button[aria-pressed="true"]{background:var(--ink);color:var(--acid)}' +
    '.mg-fb{padding:12px 16px calc(18px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:12px}' +
    '.mg-fb .mg-sz button{min-width:52px;padding:9px 10px;font-size:.9rem}' +
    '@media (min-width:641px){.mg-fo{left:50%;right:auto;bottom:auto;top:50%;width:min(92vw,520px);max-height:92vh;border:3px solid var(--ink);box-shadow:8px 8px 0 var(--acid);opacity:0;transform:translate(-50%,-46%);transition:transform .2s,opacity .2s}' +
    '.mg-fo.on{opacity:1;transform:translate(-50%,-50%)}.mg-fo .mg-fh{display:none}}';
  var MQ = window.matchMedia('(max-width: 640px)');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ---- foto della maglietta: il mockup di Printful, servito dal worker ----
  function foto(m, i) { return '<img src="' + esc(API + m.img) + '" alt="' + esc(m[lang()]) + '"' + (i < 4 ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">'; }   // v7: le prime 4 subito

  // ---- costruzione ----
  var casa = document.getElementById('mg-pagina');                 // solo nella pagina magliette.html
  if (!casa) return;
  var sec = document.createElement('section'); sec.id = 'magliette'; sec.setAttribute('aria-label', 'Magliette'); sec.hidden = true;
  casa.appendChild(sec);
  var catbar = null;
  // voce MAGLIETTE nella barra delle sezioni (app.js riscrive la barra al cambio lingua: la rimetto se sparisce)
  function chip() {
    if (!catbar || !MAGLIE.length) return;
    var c = catbar.querySelector('a[data-mg]');
    if (!c) { c = document.createElement('a'); c.className = 'chip'; c.href = '#magliette'; c.setAttribute('data-mg', '1'); }
    if (catbar.lastElementChild !== c) catbar.appendChild(c);
    if (c.textContent !== t('tab_b')) c.textContent = t('tab_b');
  }
  if (catbar && window.MutationObserver) new MutationObserver(chip).observe(catbar, { childList: true });

  var scelta = {}; // id -> taglia
  var aperta = null, velo = null, xb = null, spinto = false, ovPrima = '';
  function segnaAperta() { if (!aperta) return; var c = sec.querySelector('.mg-card[data-id="' + aperta + '"]'); if (c) c.classList.add('mg-big'); }
  function apri(id) {
    aperta = id; segnaAperta();
    velo = document.createElement('div'); velo.className = 'mg-veil'; velo.addEventListener('click', function () { chiudi(false); });
    xb = document.createElement('button'); xb.type = 'button'; xb.className = 'mg-x'; xb.textContent = '\u2715'; xb.setAttribute('aria-label', t('chiudi'));
    xb.addEventListener('click', function () { chiudi(false); });
    document.body.appendChild(velo); document.body.appendChild(xb);
    ovPrima = document.body.style.overflow; document.body.style.overflow = 'hidden';
    try { history.pushState({ mgZoom: 1 }, ''); spinto = true; } catch (e) { spinto = false; }
  }
  function chiudi(daIndietro) {
    if (!aperta) return;
    var c = sec.querySelector('.mg-card[data-id="' + aperta + '"]'); if (c) c.classList.remove('mg-big');
    aperta = null; if (velo) velo.remove(); if (xb) xb.remove(); velo = xb = null;
    document.body.style.overflow = ovPrima;
    if (spinto && !daIndietro) { spinto = false; try { history.back(); } catch (e) {} }
    spinto = false;
  }
  window.addEventListener('popstate', function () { if (aperta) chiudi(true); });
  function disegna() {
    var na = document.querySelector('.nav a[data-mg]'); if (na) na.textContent = t('tab_b'); chip();
    var L = lang();
    sec.innerHTML =
      '<h2>' + esc(t('titolo')) + '</h2>' +
      '<p class="mg-sub">' + esc(t('sotto')) + '</p>' +
      '<p class="mg-st">' + esc(t('stampa')) + '</p>' +
      '<p class="mg-nota">' + esc(t('nota')) + '</p>' +
      '<div class="mg-lay"><div class="mg-grid">' + MAGLIE.map(function (m, i) {
        var sz = scelta[m.id];
        return '<article class="mg-card" data-id="' + m.id + '">' +
          '<div class="mg-ph" role="button" tabindex="0" aria-label="' + esc(m[L]) + '">' + (m.nw ? '<span class="mg-new">' + esc(t('nuova')) + '</span>' : '') + foto(m, i) + '</div>' +
          '<div class="mg-b"><div class="mg-n">' + esc(m[L]) + '</div><div class="mg-p">' + eur(PREZZO) + ' <small>· ' + esc(t('sped')) + '</small></div>' +
          '<div><small>' + esc(t('taglia')) + '</small><div class="mg-sz">' + (m.sizes || TAGLIE).map(function (s) {
            return '<button type="button" data-sz="' + s + '" aria-pressed="' + (sz === s) + '">' + s + '</button>'; }).join('') + '</div></div>' +
          '<button type="button" class="btn mg-add' + (sz ? '' : ' no') + '">' + esc(sz ? t('aggiungi') + ' · ' + sz : t('scegli')) + '</button>' +
          '<button type="button" class="mg-sh">' + esc(t('cond')) + '</button>' +
          '</div></article>';
      }).join('') + '</div>' +
      '<aside class="mg-cart"><h3>' + esc(t('carr')) + '</h3><div class="mg-cl">' + righe() + '</div>' +
      '<div class="mg-fine"><span>' + esc(t('tempi')) + '</span><span>' + esc(t('resi')) + '</span></div></aside></div>';
    segnaAperta();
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

  // foto grande (fronte / retro se Printful ha la grafica del retro)
  function grande(m, lato) {
    var old = document.querySelector('.mg-lb'); if (old) old.remove();
    var d = document.createElement('div'); d.className = 'mg-lb'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', m[lang()]);
    var src = lato === 'b' && m.back ? m.back : m.img;
    d.innerHTML = '<img src="' + esc(API + src) + '" alt="' + esc(m[lang()]) + '"><div class="mg-lbb">' +
      (m.back ? '<button type="button" data-l="f" aria-pressed="' + (lato !== 'b') + '">' + esc(t('fronte')) + '</button><button type="button" data-l="b" aria-pressed="' + (lato === 'b') + '">' + esc(t('retro')) + '</button>' : '') +
      '<button type="button" data-l="x">' + esc(t('chiudi')) + '</button></div>';
    d.addEventListener('click', function (e) { var x = e.target.closest('button'); if (x && x.getAttribute('data-l') !== 'x') { grande(m, x.getAttribute('data-l')); return; } if (x || e.target === d) d.remove(); });
    document.body.appendChild(d); var cb = d.querySelector('[data-l="x"]'); if (cb) cb.focus();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (fo) { foChiudi(false); return; } var l = document.querySelector('.mg-lb'); if (l) { l.remove(); return; } if (aperta) chiudi(false); } });
  // ---- v7: pannello della maglietta (uno solo, scorre dal basso) ----
  var fo = null, foBg = null, foM = null, foPush = false, foOv = '';
  function aggiungi(id) {                                                // stessi controlli di prima (max 10 per taglia, 20 in tutto)
    var s = scelta[id];
    if (!s) { avviso(t('scegli')); return false; }
    var r = cart.filter(function (x) { return x.id === id && x.s === s; })[0];
    if (quante() >= 20) { avviso(t('max20')); return false; }
    if (r && r.q >= 10) { avviso(t('max10')); return false; }
    if (r) r.q++; else cart.push({ id: id, s: s, q: 1 });
    salva(); return true;
  }
  function condividi(m) {                                                // stessa frase approvata del resto del sito (11/12/2026)
    var url = location.origin + location.pathname + '?m=' + encodeURIComponent(m.id);
    if (navigator.share) { navigator.share({ title: m[lang()], text: t('condm'), url: url }).catch(function () {}); return; }
    var txt = t('condm') + ' ' + url;
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { avviso(t('copiato')); }, function () { prompt('', txt); });
    else prompt('', txt);
  }
  function foCorpo() {
    var m = foM, L = lang(), sz = scelta[m.id];
    fo.querySelector('.mg-fb').innerHTML =
      '<div class="mg-n">' + esc(m[L]) + '</div><div class="mg-p">' + eur(PREZZO) + ' <small>· ' + esc(t('sped')) + '</small></div>' +
      '<div><small>' + esc(t('taglia')) + '</small><div class="mg-sz">' + (m.sizes || TAGLIE).map(function (s) {
        return '<button type="button" data-sz="' + s + '" aria-pressed="' + (sz === s) + '">' + s + '</button>'; }).join('') + '</div></div>' +
      '<button type="button" class="btn mg-add' + (sz ? '' : ' no') + '">' + esc(sz ? t('aggiungi') + ' · ' + sz : t('scegli')) + '</button>' +
      '<button type="button" class="mg-sh">' + esc(t('cond')) + '</button>';
  }
  function foglio(m) {
    if (!m || fo) return;
    foM = m;
    foBg = document.createElement('div'); foBg.className = 'mg-fbg';
    fo = document.createElement('div'); fo.className = 'mg-fo'; fo.setAttribute('role', 'dialog'); fo.setAttribute('aria-label', m[lang()]);
    var due = !!m.back;
    fo.innerHTML = '<div class="mg-fh"><i></i></div><button type="button" class="mg-fx" aria-label="' + esc(t('chiudi')) + '">\u2715</button>' +
      '<div class="mg-fp"><img src="' + esc(API + m.img) + '" alt="' + esc(m[lang()]) + '" decoding="async">' +
      (due ? '<img src="' + esc(API + m.back) + '" alt="' + esc(m[lang()]) + ' - ' + esc(t('retro')) + '" decoding="async">' : '') + '</div>' +
      (due ? '<div class="mg-ft"><button type="button" data-l="0" aria-pressed="true">' + esc(t('fronte')) + '</button><button type="button" data-l="1" aria-pressed="false">' + esc(t('retro')) + '</button></div>' : '') +
      '<div class="mg-fb"></div>';
    foCorpo();
    document.body.appendChild(foBg); document.body.appendChild(fo);
    foOv = document.body.style.overflow; document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () { requestAnimationFrame(function () { foBg.classList.add('on'); fo.classList.add('on'); }); });
    try { history.pushState({ mgFo: 1 }, ''); foPush = true; } catch (e) { foPush = false; }
    foBg.addEventListener('click', function () { foChiudi(false); });
    var fp = fo.querySelector('.mg-fp');
    fp.addEventListener('scroll', function () {                          // scorrendo col dito si accende Fronte o Retro
      var i = Math.round(fp.scrollLeft / Math.max(1, fp.clientWidth));
      fo.querySelectorAll('.mg-ft button').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-l') === i)); });
    }, { passive: true });
    fo.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('mg-fx')) { foChiudi(false); return; }
      if (b.hasAttribute('data-l')) { fp.scrollTo({ left: +b.getAttribute('data-l') * fp.clientWidth, behavior: 'smooth' }); return; }
      if (b.hasAttribute('data-sz')) { scelta[foM.id] = b.getAttribute('data-sz'); foCorpo(); disegna(); return; }
      if (b.classList.contains('mg-add')) { if (aggiungi(foM.id)) { foChiudi(false); disegna(); avviso(t('aggiunta')); } return; }
      if (b.classList.contains('mg-sh')) { condividi(foM); return; }
    });
    // trascinare in giu' per chiudere (solo sul telefono, quando il pannello e' in cima)
    var y0 = null, dy = 0;
    fo.addEventListener('touchstart', function (e) { if (!MQ.matches || fo.scrollTop > 0 || e.target.closest('.mg-fp')) { y0 = null; return; } y0 = e.touches[0].clientY; dy = 0; }, { passive: true });
    fo.addEventListener('touchmove', function (e) { if (y0 === null) return; dy = Math.max(0, e.touches[0].clientY - y0); if (dy > 4) { fo.classList.add('drag'); fo.style.transform = 'translateY(' + dy + 'px)'; } }, { passive: true });
    fo.addEventListener('touchend', function () { if (y0 === null) return; y0 = null; fo.classList.remove('drag'); fo.style.transform = ''; if (dy > 90) foChiudi(false); });
  }
  function foChiudi(daIndietro) {
    if (!fo) return;
    var a = fo, b = foBg; fo = foBg = null; foM = null;
    a.classList.remove('on'); b.classList.remove('on');
    setTimeout(function () { a.remove(); b.remove(); }, 280);
    document.body.style.overflow = foOv;
    if (foPush && !daIndietro) { foPush = false; try { history.back(); } catch (e) {} }
    foPush = false;
  }
  window.addEventListener('popstate', function () { if (fo) foChiudi(true); });
  sec.addEventListener('keydown', function (e) { var ph = e.target.closest && e.target.closest('.mg-ph'); if (ph && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); foglio(trova(ph.closest('.mg-card').getAttribute('data-id')), 'f'); } });
  function quante() { return cart.reduce(function (n, r) { return n + r.q; }, 0); }
  sec.addEventListener('click', function (e) {
    var pc = e.target.closest('.mg-card');
    if (MQ.matches && pc) { foglio(trova(pc.getAttribute('data-id'))); return; }          // v7: telefono, un tocco apre il pannello
    var ph = e.target.closest('.mg-ph'); if (ph) { foglio(trova(ph.closest('.mg-card').getAttribute('data-id'))); return; }
    var b = e.target.closest('button'); if (!b) return;
    var card = b.closest('.mg-card');
    if (b.hasAttribute('data-sz') && card) { scelta[card.getAttribute('data-id')] = b.getAttribute('data-sz'); disegna(); return; }
    if (b.classList.contains('mg-add') && card) {
      if (aggiungi(card.getAttribute('data-id'))) { disegna(); avviso(t('aggiunta')); }
      return;
    }
    if (b.classList.contains('mg-sh') && card) { condividi(trova(card.getAttribute('data-id'))); return; }
    if (b.hasAttribute('data-d')) {
      var i = +b.getAttribute('data-i'), dd = +b.getAttribute('data-d');
      if (dd > 0 && quante() >= 20) { avviso(t('max20')); return; }
      if (dd > 0 && cart[i].q >= 10) { avviso(t('max10')); return; }
      cart[i].q += dd;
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
  var nav = null, na = null;
  function avvia(j) {
    MAGLIE = (j && Array.isArray(j.list)) ? j.list : [];
    if (j && Number(j.price) > 0) PREZZO = Number(j.price);
    if (!MAGLIE.length) return;                                       // niente magliette: la sezione resta nascosta
    cart = cart.filter(function (r) { var m = trova(r.id); return m && (m.sizes || []).indexOf(r.s) >= 0; }); salva();
    sec.hidden = false;
    chip();
    if (nav && !na) { na = document.createElement('a'); na.href = '#magliette'; na.setAttribute('data-mg', '1'); nav.appendChild(na); }
    disegna();
    try { new IntersectionObserver(function (es) { document.body.classList.toggle('mg-avista', es[0].isIntersecting); }, { threshold: 0.15 }).observe(sec); } catch (e) {}
    var qm = (location.search.match(/[?&]m=([^&]+)/) || [])[1];
    if (qm) setTimeout(function () { var c = sec.querySelector('.mg-card[data-id="' + decodeURIComponent(qm).replace(/"/g, '') + '"]'); if (c) { c.scrollIntoView({ block: 'center' }); c.classList.add('mg-hi'); setTimeout(function () { c.classList.remove('mg-hi'); }, 4000); } }, 400);
    else if (location.hash === '#magliette') setTimeout(function () { sec.scrollIntoView({ block: 'start' }); }, 300);
  }
  if (API) fetch(API + '/maglie').then(function (r) { return r.json(); }).then(avvia).catch(function () {});
})();
