/* v79 (18/12/2026, aggiornamento 110): prodotti spenti tolti da soli dal carrello (con avviso); carrello fermo da piu' di 30 giorni = vuoto;
   "Svuota carrello" nel carrello; ritorno da Stripe senza pagare (?annullato=1) = avviso "pagamento annullato"; prezzo scontato dal
   retrobottega = prezzo vecchio barrato accanto al nuovo. Ricerca, sezione evidenziata, torna su, terminati in fondo: negozio-plus.js. */
/* v74 (7/12/2026): i video del Box 400 e dei Tubini si scaricano solo quando arrivi vicino alla sezione (prima: 13 MB all'apertura della pagina).
   v73 (4/12/2026): misura degli stickers sotto il nome (campo size in products.js) */
/* v72 (4/12/2026): testi spedizioni/assicurazione/lettera e canali ufficiali */
/* Sticker Spam Society - negozio (carrello, IT/EN, filtri, animazioni) */
(function () {
  'use strict';
  var C = window.CATALOG, CFG = window.SITE_CONFIG || {};
  var LANG_KEY = 'ssc_lang', CART_KEY = 'ssc_cart_v1', SHIP_KEY = 'ssc_ship';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // ---------- testi ----------
  var T = {
    it: {
      announce: 'Spedizione gratis da 50€ · Ordine minimo 5€',
      nav_shop: 'Shop', nav_ship: 'Spedizioni', nav_custom: 'Su misura', nav_about: 'Chi siamo', nav_contact: 'Contatti',
      cart: 'Carrello', hero_sub: 'Non solo stickers.', cta_box: 'Prendi il box da 400', cta_shop: 'Vai agli stickers',
      ship_title: 'Spedizioni',
      ship_1: 'Italia: pacchi con InPost al locker (5,50€) o a domicilio con BRT o SDA (7,50€). All’estero per ora solo lettera.',
      ship_2: 'Lettera: 3€ in Italia, 7€ all’estero (Europa compresa). Senza tracking, senza rispedizione e senza rimborso. Se ci contatti su Instagram o ci lasci un modo per contattarti, ti mandiamo il video di quando la imbuchiamo alle poste.',
      ship_3: 'Spedizione gratis sui pacchi da 50€.', ship_4: 'Ordine minimo 5€.',
      ship_5: 'Prepariamo l’ordine in 1-2 giorni e lo consegniamo al corriere entro 1 giorno.',
      ship_6: 'Corrieri: Poste per le lettere, InPost, BRT e SDA per i pacchi. Con BRT, se la consegna a domicilio non va a buon fine, facciamo arrivare il pacco al punto di ritiro BRT pi\u00f9 vicino.',
      ship_7: 'Cosa sta in una lettera (busta a bolle 20x13): fino a 50 stickers + 2 tubini + 10 schede (2 santini contano come 1 scheda); oppure 2 pianali tascabili + 2 tubini; oppure 1 portaclipper + 1 tubino.',
      ship_8: 'Ritiro a mano: alle feste tekno.',  // v72: testi approvati 4/12/2026
      ship_care: "Ogni pacco lo preparo io, a mano, uno per uno. E quando parte non finisce lì: se qualcosa va storto nella consegna, ci sono e faccio tutto il possibile perché arrivi. Ti chiedo solo una mano: segui il tuo pacco con il codice di tracciamento su <a href=\"https://telegram.me/TrackBot\" target=\"_blank\" rel=\"noopener\"><u>TrackBot</u></a>, <a href=\"https://services.brt.it/it/tracking\" target=\"_blank\" rel=\"noopener\"><u>BRT</u></a>, <a href=\"https://www.sda.it/filiale_virtuale/frmFV_mo.htm\" target=\"_blank\" rel=\"noopener\"><u>SDA</u></a> o <a href=\"https://www.17track.net/en/carriers/sda\" target=\"_blank\" rel=\"noopener\"><u>17track</u></a>.",
      ship_ins: "<b>Assicurazione:</b> se vuoi stare più tranquillo, su richiesta posso assicurare la spedizione. Costa da 1 a 9 €, in base al valore dell'ordine.",
      ship_letter: "<b>La lettera:</b> spedire una lettera, per me, non è una cosa da poco. La preparo con la stessa cura di un pacco, la chiudo bene e la porto io alla cassetta rossa. Se mi lasci il tuo Instagram, ti mando anche il video mentre la imbuco, così sai che è partita. La lettera però non ha tracciamento: da quel momento il viaggio è nelle mani delle Poste, e se si perde non posso garantirne l'arrivo né rimborsarla. Se per te conta avere la certezza, scegli la spedizione tracciata.",
      contact_official: "Canali ufficiali: questo sito e il profilo Instagram <b>@stickerspams</b>. Vendiamo anche in DM, ma solo da @stickerspams: se ti scrive un altro profilo a nome nostro, non è noi.",
      custom_title: 'Ordini personalizzati', custom_h: 'Hai un logo?',
      custom_p: 'Facciamo ordini personalizzati con i loghi dei clienti. Scrivici e ne parliamo.', custom_cta: 'Scrivici',
      whole_h: 'Bancarelle e rivenditori', whole_p: 'Hai una bancarella o vuoi rivendere i nostri prodotti? Contattaci.', whole_cta: 'Contattaci',
      about_title: 'Chi siamo', about_1: 'Sticker Spam Society dal 2016 in giro per le vostre strade.',
      about_2: 'Una parte degli incassi la teniamo da parte per donare cibo e medicinali ai volontari ENPA.',
      contact_title: 'Contatti', contact_online: 'Solo online. Ci trovi alle feste tekno.', terms: 'Termini',
      search: 'Cerca uno sticker…', all: 'Tutti', add: 'Aggiungi', added: 'Aggiunto al carrello', of: 'su',
      empty: 'Il carrello è vuoto.', nothing: 'Nessun risultato.', remove: 'rimuovi',
      subtotal: 'Subtotale', shipping: 'Spedizione', total: 'Totale', free: 'Gratis',
      ship_h: 'Come vuoi riceverlo?',
      m_inpost: 'InPost locker', m_inpost_s: 'Solo Italia, ritiro al locker.',
      m_brt: 'BRT / SDA', m_brt_s: 'Solo Italia, a domicilio.',
      m_letter: 'Lettera Italia', m_letter_s: 'Solo Italia. No tracking, no reship, no refund.',
      m_letter_off: 'Non disponibile per questo carrello: in lettera stanno 50 stickers + 2 tubini + 10 schede, oppure 2 pianali tascabili + 2 tubini, oppure 1 portaclipper + 1 tubino.',
      m_world: 'Lettera estero', m_world_s: 'Tutto il mondo tranne l’Italia. Senza tracking, può andare persa: se ci scrivi su Instagram ti mandiamo il video di quando la imbuchiamo.',
      m_world_off: 'Non disponibile per questo carrello: in lettera stanno 50 stickers + 2 tubini + 10 schede, oppure 2 pianali tascabili + 2 tubini, oppure 1 portaclipper + 1 tubino.',
      left: 'Ti mancano {x} per la spedizione gratis sui pacchi.', gotfree: 'Spedizione gratis sui pacchi!',
      min: 'Ordine minimo {x}.',
      agree: 'Ho letto i <a href="termini.html" target="_blank">termini</a> e accetto le condizioni di spedizione (la lettera non è tracciata, può andare persa e non si rimborsa).',
      pay: 'Vai al pagamento', wait: 'Un attimo…',
      e_terms: 'Devi accettare i termini.', e_unset: 'Il pagamento non è ancora collegato. Torna presto!', e_fail: 'Qualcosa è andato storto. Riprova o scrivici.',
      tag_uv: 'UV', tag_nuovo: 'Nuovo', tag_acab: 'ACAB'
    },
    en: {
      announce: 'Free shipping from €50 · Minimum order €5',
      nav_shop: 'Shop', nav_ship: 'Shipping', nav_custom: 'Custom', nav_about: 'About', nav_contact: 'Contact',
      cart: 'Cart', hero_sub: 'Not just stickers.', cta_box: 'Get the 400 box', cta_shop: 'Go to stickers',
      ship_title: 'Shipping',
      ship_1: 'Italy: parcels with InPost to a locker (€5.50) or home delivery with BRT or SDA (€7.50). Abroad: letter only for now.',
      ship_2: 'Letter: €3 in Italy, €7 abroad (Europe included). No tracking, no reship and no refund. If you contact us on Instagram or leave us a way to reach you, we’ll send you a video of us dropping the letter in the mailbox.',
      ship_3: 'Free shipping on parcels from €50.', ship_4: 'Minimum order €5.',
      ship_5: 'We prepare your order in 1-2 days and hand it to the courier within 1 day.',
      ship_6: 'Couriers: Poste for letters, InPost, BRT and SDA for parcels. With BRT, if home delivery fails, we have the parcel sent to the nearest BRT pickup point.',
      ship_7: 'What fits in a letter (20x13 bubble mailer): up to 50 stickers + 2 tubes + 10 cards (2 holy cards count as 1 card); or 2 pocket trays + 2 tubes; or 1 lighter holder + 1 tube.',
      ship_8: 'Hand pickup: at tekno parties.',
      ship_care: "I pack every order myself, by hand, one by one. And once it ships, I don't just walk away: if something goes wrong with the delivery, I'm here and I'll do everything I can to get it to you. I only ask for a little help: follow your parcel with the tracking code on <a href=\"https://telegram.me/TrackBot\" target=\"_blank\" rel=\"noopener\"><u>TrackBot</u></a>, <a href=\"https://services.brt.it/it/tracking\" target=\"_blank\" rel=\"noopener\"><u>BRT</u></a>, <a href=\"https://www.sda.it/filiale_virtuale/frmFV_mo.htm\" target=\"_blank\" rel=\"noopener\"><u>SDA</u></a> or <a href=\"https://www.17track.net/en/carriers/sda\" target=\"_blank\" rel=\"noopener\"><u>17track</u></a>.",
      ship_ins: "<b>Insurance:</b> if you want extra peace of mind, I can insure your shipment on request. It costs €1 to €9, depending on the order value.",
      ship_letter: "<b>The letter:</b> sending a letter isn't a small thing to me. I pack it with the same care as a parcel, seal it well and take it to the red postbox myself. If you leave me your Instagram, I'll also send you a video of me posting it, so you know it's on its way. A letter has no tracking, though: from that moment the journey is in the postal service's hands, and if it gets lost I can't guarantee it will arrive or refund it. If certainty matters to you, choose tracked shipping.",
      contact_official: "Official channels: this website and the Instagram profile <b>@stickerspams</b>. We also sell via DM, but only from @stickerspams: if any other profile contacts you on our behalf, it isn't us.",
      custom_title: 'Custom orders', custom_h: 'Got a logo?',
      custom_p: 'We make custom orders with your logo. Write to us and let’s talk.', custom_cta: 'Write to us',
      whole_h: 'Stalls and resellers', whole_p: 'Run a stall or want to resell our stuff? Get in touch.', whole_cta: 'Get in touch',
      about_title: 'About', about_1: 'Sticker Spam Society, on your streets since 2016.',
      about_2: 'We always set aside part of our earnings to donate food and medicine to ENPA volunteers.',
      contact_title: 'Contact', contact_online: 'Online only. Find us at tekno parties.', terms: 'Terms',
      search: 'Search a sticker…', all: 'All', add: 'Add', added: 'Added to cart', of: 'of',
      empty: 'Your cart is empty.', nothing: 'No results.', remove: 'remove',
      subtotal: 'Subtotal', shipping: 'Shipping', total: 'Total', free: 'Free',
      ship_h: 'How do you want it?',
      m_inpost: 'InPost locker', m_inpost_s: 'Italy only, pick up at the locker.',
      m_brt: 'BRT / SDA', m_brt_s: 'Italy only, home delivery.',
      m_letter: 'Letter Italy', m_letter_s: 'Italy only. No tracking, no reship, no refund.',
      m_letter_off: 'Not available for this cart: a letter holds 50 stickers + 2 tubes + 10 cards, or 2 pocket trays + 2 tubes, or 1 lighter holder + 1 tube.',
      m_world: 'Letter abroad', m_world_s: 'Worldwide except Italy. No tracking, it can get lost: if you message us on Instagram we send you a video of us dropping it in the mailbox.',
      m_world_off: 'Not available for this cart: a letter holds 50 stickers + 2 tubes + 10 cards, or 2 pocket trays + 2 tubes, or 1 lighter holder + 1 tube.',
      left: 'Add {x} more for free parcel shipping.', gotfree: 'Free parcel shipping!',
      min: 'Minimum order {x}.',
      agree: 'I read the <a href="termini.html" target="_blank">terms</a> and accept the shipping conditions (letters are untracked, can get lost and are non-refundable).',
      pay: 'Go to checkout', wait: 'One sec…',
      e_terms: 'You must accept the terms.', e_unset: 'Payment is not connected yet. Come back soon!', e_fail: 'Something went wrong. Try again or write to us.',
      tag_uv: 'UV', tag_nuovo: 'New', tag_acab: 'ACAB'
    }
  };

  // ---------- stato ----------
  var lang = 'it', cart = [], shipMethod = 'inpost', agreed = false, agreed2 = false;
  var TERMS_V = '2026-11-24b';
  var TC = {
    it: {
      read: 'Ho letto i <a href="termini.html" target="_blank">termini</a> di vendita.',
      und_letter: 'Ho capito che la lettera non \u00e8 tracciata, non viene rispedita se si perde e non \u00e8 rimborsabile.',
      und: 'Ho capito le condizioni di spedizione e di pagamento indicate nei termini e le accetto.',
      e1: 'Devi confermare di aver letto i termini.',
      e2: 'Devi confermare di aver capito le condizioni.'
    },
    en: {
      read: 'I have read the <a href="termini.html" target="_blank">terms</a> of sale.',
      und_letter: 'I understand that the letter is untracked, will not be reshipped if lost and is non-refundable.',
      und: 'I understand the shipping and payment conditions in the terms and I accept them.',
      e1: 'You must confirm that you have read the terms.',
      e2: 'You must confirm that you have understood the conditions.'
    }
  };
  function tc(k) { return TC[lang === 'en' ? 'en' : 'it'][k]; }
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); if (k === CART_KEY) localStorage.setItem('ssc_cart_t', String(Date.now())); } catch (e) {} }
  try { var l0 = localStorage.getItem(LANG_KEY); if (l0 === 'en' || l0 === 'it') lang = l0; else if ((navigator.language || '').slice(0, 2) !== 'it') lang = 'en'; } catch (e) {}
  cart = load(CART_KEY, []); shipMethod = load(SHIP_KEY, 'inpost');
  if (cart.length && Date.now() - (Number(load('ssc_cart_t', 0)) || Date.now()) > 30 * 86400000) { cart = []; save(CART_KEY, cart); }   // v79: carrello dimenticato da piu' di 30 giorni = vuoto
  if (['inpost', 'brt', 'letter', 'letterworld'].indexOf(shipMethod) < 0) shipMethod = 'inpost';
  if (/[?&]annullato=1/.test(location.search)) {                              // v79: tornato da Stripe senza pagare
    setTimeout(function () { toast(tx('pay_cancel')); }, 900);
    try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {}
  }

  var BASE_N = C.products.length, EXTRA_KEY = 'sss_extra';
  function applyExtra(list) { C.products.length = BASE_N; (list || []).forEach(function (p) { if (p && p.id && p.options && !C.products.some(function (b) { return b.id === p.id; })) C.products.push(p); }); }
  applyExtra(load(EXTRA_KEY, []));
  var byId = {}; C.products.forEach(function (p) { byId[p.id] = p; });
  function reindex() { Object.keys(byId).forEach(function (k) { delete byId[k]; }); C.products.forEach(function (p) { byId[p.id] = p; }); }
  cart = cart.filter(function (l) { var p = byId[l.id]; return p && p.options[l.o] && (l.v < 0 || (p.variants && p.variants[l.v])); });

  function t(k, vars) { var s = (T[lang] && T[lang][k]) || T.it[k] || k; if (vars) for (var x in vars) s = s.replace('{' + x + '}', vars[x]); return s; }
  function money(n) { try { return new Intl.NumberFormat(lang === 'en' ? 'en-IE' : 'it-IT', { style: 'currency', currency: C.config.currency }).format(n); } catch (e) { return n.toFixed(2) + ' €'; } }
  function slug(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pname(p) { return p.name; }
  function vlabel(p, i) { return i >= 0 && p.variants ? p.variants[i][lang] || p.variants[i].it : ''; }
  function olabel(p, i) { return p.options[i].l[lang === 'en' ? 1 : 0]; }
  function pdesc(p) { return p.desc ? p.desc[lang === 'en' ? 1 : 0] : ''; }
  function cname(c) { return c[lang][0]; }

  // ---------- retrobottega: prodotti esauriti e vacanza ----------
  var SHOPST_KEY = 'sss_shopst';
  var shopSt = load(SHOPST_KEY, null) || { closed: false, mode: 'closed', msg: '', back: '', off: [] };
  function applyPrices(pr) {                                              // v101: prezzi cambiati dal retrobottega (worker v5.17)
    pr = pr || {};
    C.products.forEach(function (p) { (p.options || []).forEach(function (o, i) { if (o.p0 == null) o.p0 = o.price; var a = pr[p.id]; o.price = a && a[i] > 0 ? a[i] : o.p0; }); });
  }
  applyPrices(shopSt.pr);
  var TX = {
    it: { cart_gone: 'Tolto dal carrello perché terminato: {x}', cart_empty: 'Svuota carrello', cart_empty_q: 'Svuotare il carrello?', pay_cancel: 'Pagamento annullato: il carrello è ancora qui.', soldout: 'Terminato', soldout_s: 'terminato', cart_off: 'Alcuni prodotti nel carrello sono terminati: rimuovili per continuare.', closed_cart: 'Il negozio \u00e8 in vacanza: gli ordini sono chiusi.', vac_default: 'Siamo in vacanza! Torniamo presto.', vac_open: 'Siamo in vacanza: puoi ordinare, spediamo dal {x}.', only: 'Disponibili solo {n}', pre: 'Preordine', pre_s: 'Spedizione dal {x}' },
    en: { cart_gone: 'Removed from cart (out of stock): {x}', cart_empty: 'Empty cart', cart_empty_q: 'Empty the cart?', pay_cancel: 'Payment cancelled: your cart is still here.', soldout: 'Out of stock', soldout_s: 'out of stock', cart_off: 'Some items in your cart are out of stock: remove them to continue.', closed_cart: 'The shop is on holiday: orders are closed.', vac_default: 'We are on holiday! Back soon.', vac_open: 'We are on holiday: you can order, we ship from {x}.', only: 'Only {n} available', pre: 'Pre-order', pre_s: 'Ships from {x}' }
  };
  function tx(k, vars) { var s = (TX[lang === 'en' ? 'en' : 'it'] || TX.it)[k] || k; if (vars) for (var x in vars) s = s.replace('{' + x + '}', vars[x]); return s; }
  function vkey(p, vi) { return vi >= 0 && p.variants && p.variants[vi] ? p.id + '|' + p.variants[vi].it : p.id; }
  // nascosto dal retrobottega: il prodotto (o la variante) non si vede e non si compra
  function isHidden(p, vi) { var h = shopSt.hide || []; return h.indexOf(p.id) > -1 || (vi >= 0 && h.indexOf(vkey(p, vi)) > -1); }
  // preordine dal retrobottega: testo della data ("15 dicembre"), si puo' ordinare anche se terminato
  function preOf(p, vi) { var pr = shopSt.pre || {}; return pr[vkey(p, vi)] || pr[p.id] || ''; }
  function isOff(p, vi) { if (isHidden(p, vi)) return true; if (preOf(p, vi)) return false; return isOffRaw(p, vi); }
  function isOffRaw(p, vi) { var o = shopSt.off || []; return o.indexOf('cat:' + p.cat) > -1 || o.indexOf(p.id) > -1 || (vi >= 0 && p.variants && p.variants[vi] && o.indexOf(p.id + '|' + p.variants[vi].it) > -1); }
  function shopClosed() { return shopSt.closed && shopSt.mode === 'closed'; }
  function banner() {
    var el = $('.announce'); if (!el) return;
    if (shopSt.closed) { el.textContent = shopSt.msg || (shopSt.mode === 'open' ? tx('vac_open', { x: shopSt.back || '...' }) : tx('vac_default')); el.classList.add('vac'); }
    else if (el.classList.contains('vac')) { el.classList.remove('vac'); applyLang(); }
  }
  function loadStatus() {
    var ep = ((window.SITE_CONFIG || {}).checkoutEndpoint || '').replace(/\/+$/, ''); if (!ep) return;
    fetch(ep + '/status').then(function (r) { return r.json(); }).then(function (j) {
      var n = { closed: !!j.closed, mode: j.mode === 'open' ? 'open' : 'closed', msg: j.msg || '', back: j.back || '', off: Array.isArray(j.off) ? j.off : [], hide: Array.isArray(j.hide) ? j.hide : [], pre: (j.pre && typeof j.pre === 'object') ? j.pre : {}, canile: Math.max(0, Math.floor(+j.canile) || 0), ph: (j.photos && typeof j.photos === 'object') ? j.photos : {}, pr: (j.price && typeof j.price === 'object') ? j.price : {} };
      var ex = Array.isArray(j.extra) ? j.extra : [];
      var exChanged = JSON.stringify(ex) !== JSON.stringify(load(EXTRA_KEY, []));
      if (exChanged) { save(EXTRA_KEY, ex); applyExtra(ex); reindex(); cart = cart.filter(function (l) { var p = byId[l.id]; return p && p.options[l.o] && (l.v < 0 || (p.variants && p.variants[l.v])); }); save(CART_KEY, cart); }
      applyPrices(n.pr);
      var changed = exChanged || JSON.stringify(n) !== JSON.stringify(shopSt);
      shopSt = n; save(SHOPST_KEY, n);
      var gone = cart.filter(function (l) { return byId[l.id] && isOff(byId[l.id], l.v); });   // v79: nel carrello non restano prodotti spenti
      if (gone.length) { cart = cart.filter(function (l) { return gone.indexOf(l) < 0; }); save(CART_KEY, cart); changed = true; setTimeout(function () { toast(tx('cart_gone', { x: gone.map(function (l) { return pname(byId[l.id]); }).join(', ') })); }, 600); }
      if (changed) { banner(); renderShop(); renderCart(); }
    }).catch(function () {});   // se non risponde: il sito resta normale
  }
  setTimeout(banner, 0); setTimeout(loadStatus, 50);
  (function () {                                                         // v68: sul telefono il carrello scorre tutto insieme
    var st = document.createElement('style');
    st.textContent = '@media (max-width:640px){.drawer{overflow-y:auto;-webkit-overflow-scrolling:touch}.drawer .dr-body{flex:none;overflow:visible;min-height:0}.drawer .dr-foot{flex:none;max-height:none;overflow:visible}}';
    document.head.appendChild(st);
  })();

  // ---------- immagini con fallback ----------
  function sources(p, vi) {
    var s = [], base = 'img/prodotti/', ph = shopSt.ph || {}, ep = ((window.SITE_CONFIG || {}).checkoutEndpoint || '').replace(/\/+$/, '');
    function up(k) { var x = ph[k]; if (x && ep) s.push(ep + '/foto/' + k + '.' + x.e + '?v=' + x.v); }   // v97: foto caricate dal retrobottega
    if (vi >= 0 && p.variants) { var vs = slug(p.variants[vi].it); up(p.id + '-' + vs); s.push(base + p.id + '-' + vs + '.png', base + p.id + '-' + vs + '.jpg'); }
    up(p.id); s.push(base + p.id + '.png', base + p.id + '.jpg');
    return s;
  }
  function setImg(img, ph, list) {
    var i = 0;
    ph.classList.remove('nofoto');
    img.onerror = function () { i++; if (i < list.length) img.src = list[i]; else ph.classList.add('nofoto'); };
    img.src = list[0];
  }
  function setThumb(img, list) {
    var i = 0;
    img.onerror = function () { i++; if (i < list.length) img.src = list[i]; else img.style.display = 'none'; };
    img.src = list[0];
  }

  // ---------- i18n statico ----------
  function applyLang() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });   // v72: testi con link (scritti da noi, non dagli utenti)
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false'); });
    var title = $('#heroTitle');
    var txt = lang === 'en' ? 'The sticker shop you were looking for' : 'Il negozio di stickers che cercavi';
    title.setAttribute('data-text', txt);
    title.innerHTML = lang === 'en' ? 'The <em>sticker</em> shop you were looking for' : 'Il negozio di <em>stickers</em> che cercavi';
    var names = C.categories.map(cname).join(' · ') + ' · ';
    $('#marquee').textContent = names + names + names + names;
    var m = $('#mailCustom'); if (m) m.setAttribute('href', 'mailto:stickerspamsociety@gmail.com?subject=' + encodeURIComponent(lang === 'en' ? 'Custom order' : 'Ordine personalizzato'));
  }

  // ---------- shop ----------
  var shop = $('#shop'), catbar = $('#catbar');
  var filters = {};  // per categoria: {q, tag, sub}

  function badgeFor(p) {
    if (p.tags.indexOf('uv') > -1) return '<span class="badge uv">UV</span>';
    if (p.tags.indexOf('nuovo') > -1) return '<span class="badge">' + esc(t('tag_nuovo')) + '</span>';
    return '';
  }

  function makeCard(p) {
    var card = document.createElement('article');
    card.className = 'card rv'; card.setAttribute('data-id', p.id);
    var vi = -1, oi = 0;
    if (p.variants) { vi = 0; for (var vv = 0; vv < p.variants.length; vv++) if (!isHidden(p, vv)) { vi = vv; break; } }   // prima variante non nascosta
    var opts = '';
    var qmin = '';
    if (p.options.length > 1) {                                           // v99: quantita' come pulsanti sempre in vista, con il prezzo "l'uno"
      var each = !p.poster && p.options.every(function (o) { return o.stk > 0; }) && p.options.some(function (o) { return o.stk > 1; });
      opts = '<div class="qo" role="group" aria-label="' + (lang === 'en' ? 'Quantity' : 'Quantit\u00e0') + '">' + p.options.map(function (o, i) {
        return '<button type="button" class="qb' + (i === 0 ? ' on' : '') + '" data-o="' + i + '" aria-pressed="' + (i === 0) + '"><b>' + esc(olabel(p, i)) + '</b>' + (p.poster ? '' : '<span class="qp">' + money(o.price) + '</span>') +
          (each ? '<small>' + money(o.price / o.stk) + (lang === 'en' ? ' each' : ' l\'uno') + '</small>' : '') + '</button>';
      }).join('') + '</div>';
      if (each) qmin = '<span class="qmin">' + p.options.slice(1).map(function (o) { return '<span>' + o.stk + (lang === 'en' ? ' pcs ' : ' pezzi ') + money(o.price) + '</span>'; }).join('') + '</span>';
    }
    var vars = '';
    if (p.variants) vars = '<select class="sel-v" aria-label="Variante">' + p.variants.map(function (v, i) { return isHidden(p, i) ? '' : '<option value="' + i + '">' + esc(v[lang] || v.it) + (isOff(p, i) ? ' - ' + esc(tx('soldout_s')) : '') + '</option>'; }).join('') + '</select>';
    card.innerHTML =
      '<div class="ph">' + badgeFor(p) + '<img alt="" loading="lazy"><div class="fallback">' + esc(pname(p)) + '</div></div>' +
      '<div class="body"><h3>' + esc(pname(p)) + '</h3>' + (p.size ? '<p class="d sz">' + esc(p.size[lang === 'en' ? 1 : 0] || p.size[0]) + '</p>' : '') +   // v73: misura dello sticker
       (pdesc(p) ? '<p class="d">' + esc(pdesc(p)) + '</p>' : '') + '<p class="d pre-l" hidden></p>' + (p.canile && shopSt.canile ? '<p class="d mf-c">' + esc(mf('count', { n: shopSt.canile })) + '</p>' : '') + vars + opts +
      (p.poster ? '<p class="d mf-n" style="margin:8px 0 0">' + esc(mf('pn', { x: money(p.options[0].price) })) + '</p>' : '') +
      '<div class="buy"><span class="price"></span>' + qmin + '<button type="button" class="add">' + esc(t('add')) + '</button></div></div>';
    var img = $('img', card), ph = $('.ph', card), price = $('.price', card);
    var was = null;   // v79: sconto = prezzo vecchio barrato, in un elemento A PARTE prima di .price (cosi' chi legge .price, es. condividi.js, trova solo il prezzo vero)
    function upd() {
      var o = p.options[oi];
      price.textContent = p.poster ? mf('pp', { x: money(o.price * 2 + MF_FEE) }) : money(o.price);   // manifesti: si vendono a coppie
      var sc = !p.poster && o.p0 > o.price;
      if (sc && !was) { was = document.createElement('s'); was.className = 'was'; price.parentNode.insertBefore(was, price); }
      if (was) { was.hidden = !sc; if (sc) was.textContent = money(o.p0); }
    }
    upd(); setImg(img, ph, sources(p, vi));
    var sv = $('.sel-v', card), so = $('.sel-o', card);
    if (sv) sv.addEventListener('change', function () { vi = +sv.value; sync(); setImg(img, ph, sources(p, vi)); if (p.cat === 'tubini' && window.tubinoFx) setTimeout(function () { window.tubinoFx(img, ph); }, 60); });
    if (so) so.addEventListener('change', function () { oi = +so.value; upd(); });
    var qo = $('.qo', card);                                              // v99: tocco su un pulsante della quantita'
    if (qo) qo.addEventListener('click', function (e) { var b = e.target.closest('.qb'); if (!b) return; oi = +b.getAttribute('data-o');
      Array.prototype.forEach.call(qo.children, function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); }); upd(); });
    var btn = $('.add', card);
    ph.setAttribute('data-sold', tx('soldout'));
    var preL = $('.pre-l', card);
    function sync() {
      var off = isOff(p, vi); card.classList.toggle('soldout', off); btn.disabled = off; btn.textContent = off ? tx('soldout') : t('add');
      var pr = preOf(p, vi); card.classList.toggle('preorder', !!pr);
      if (preL) { preL.hidden = !pr; preL.textContent = pr ? tx('pre') + ' · ' + tx('pre_s', { x: pr }) : ''; }
    }
    sync();
    btn.addEventListener('click', function () {
      addToCart(p.id, vi, oi, 1);
      btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop');
    });
    return card;
  }

  function matches(p, f) {
    if (f.sub && p.sub !== f.sub) return false;
    if (f.tag && p.tags.indexOf(f.tag) < 0) return false;
    if (f.q && norm(p.name + ' ' + (p.variants ? p.variants.map(function (v) { return v.it; }).join(' ') : '')).indexOf(norm(f.q)) < 0) return false;
    return true;
  }

  // video di categoria (muto, in loop, con bottone audio)
  // v74: il video si scarica solo quando la sezione e' a ~400px dallo schermo
  function lazySrc(v, src) {
    if (!('IntersectionObserver' in window)) { v.src = src; return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting && !v.getAttribute('src')) { v.preload = 'auto'; v.src = src; io.disconnect(); } });
    }, { rootMargin: '400px 0px' });
    io.observe(v);
  }
  function makeVideo(src) {
    var w = document.createElement('div'); w.className = 'catvideo rv';
    var v = document.createElement('video');
    lazySrc(v, src); v.muted = true; v.defaultMuted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
    v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.preload = 'none';
    var b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = 'AUDIO OFF';
    var on = false;
    b.addEventListener('click', function () { on = !on; v.muted = !on; b.textContent = on ? 'AUDIO ON' : 'AUDIO OFF'; if (v.paused) v.play(); });
    v.addEventListener('error', function () { w.remove(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } else v.pause(); }); }, { threshold: 0.25 }).observe(v);
    var up = false, _pl = v.play.bind(v);
    v.play = function () { return up ? Promise.resolve() : _pl(); };
    var pb = document.createElement('button'); pb.type = 'button'; pb.className = 'btn'; pb.textContent = 'PAUSA'; pb.style.cssText = 'left:10px;right:auto';
    pb.addEventListener('click', function () { up = !up; if (up) { v.pause(); } else { _pl(); } pb.textContent = up ? 'PLAY' : 'PAUSA'; });
    w.appendChild(v); w.appendChild(b); w.appendChild(pb);
    return w;
  }

  function renderCategory(c) {
    var f = filters[c.id] = filters[c.id] || {};
    var sec = $('#' + c.id, shop);
    if (!sec) {
      sec = document.createElement('section'); sec.className = 'cat'; sec.id = c.id; shop.appendChild(sec);
    }
    var all = C.products.filter(function (p) { return p.cat === c.id && !isHidden(p, -1); });
    var tagsHere = []; all.forEach(function (p) { p.tags.forEach(function (x) { if (tagsHere.indexOf(x) < 0) tagsHere.push(x); }); });
    var chips = '';
    if (c.subs) chips = '<button type="button" class="chip" data-sub="" aria-pressed="' + (!f.sub) + '">' + esc(t('all')) + '</button>' + c.subs.map(function (s) { return '<button type="button" class="chip" data-sub="' + s.id + '" aria-pressed="' + (f.sub === s.id) + '">' + esc(s[lang]) + '</button>'; }).join('');
    if (c.id === 'stickers') chips = '<button type="button" class="chip" data-tag="" aria-pressed="' + (!f.tag) + '">' + esc(t('all')) + '</button>' + tagsHere.map(function (x) { return '<button type="button" class="chip" data-tag="' + x + '" aria-pressed="' + (f.tag === x) + '">' + esc(t('tag_' + x)) + '</button>'; }).join('');
    if (c.id === 'stickers') chips = ''; var tools = '';
    if (c.id === 'stickers') tools = '<input class="search" type="search" placeholder="' + esc(t('search')) + '" value="' + esc(f.q || '') + '" aria-label="' + esc(t('search')) + '">';
    var list = all.filter(function (p) { return matches(p, f); });
    sec.innerHTML = '<div class="cat-head rv rv-out" style="--bg-img:url(img/sfondi/' + c.id + '.jpg)"><h2>' + esc(cname(c)) + '</h2><p>' + esc(c[lang][1]) + '</p></div>' +
      ((chips || tools) ? '<div class="tools-row">' + tools + chips + (c.id === 'stickers' ? '<span class="count">' + (f.q ? list.length + ' ' + esc(t('of')) + ' ' + all.length : all.length + ' stickers') + '</span>' : '') + '</div>' : '') +
      '<div class="body-' + c.id + '"></div>';
    var host = $('.body-' + c.id, sec);
    if (c.id === 'offerte') {
      list.forEach(function (p) {
        var vi = -1, oi = 0;
        var d = document.createElement('div'); d.className = 'feat rv';
        d.innerHTML = '<div class="ph"><img alt="" loading="lazy"><div class="fallback">' + esc(pname(p)) + '</div></div><div><h3>' + esc(pname(p)) + '</h3><p class="d" style="font-weight:400;color:var(--mute)">' + esc(pdesc(p)) + '</p><span class="price">' + money(p.options[0].price) + '</span><button type="button" class="btn add">' + esc(t('add')) + '</button></div>';
        setImg($('img', d), $('.ph', d), sources(p, vi));
        (function (ph) {
          var v = document.createElement('video');
          lazySrc(v, 'img/box-400.mp4'); v.muted = true; v.defaultMuted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
          v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.preload = 'none';
          v.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1';
          ph.style.position = 'relative';
          var b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = 'AUDIO OFF';
          b.style.cssText = 'position:absolute;right:10px;bottom:10px;z-index:2;padding:7px 12px;font-size:.75rem';
          var on = false;
          b.addEventListener('click', function () { on = !on; v.muted = !on; b.textContent = on ? 'AUDIO ON' : 'AUDIO OFF'; if (v.paused) v.play(); });
          v.addEventListener('error', function () { v.remove(); b.remove(); });
          v.addEventListener('loadeddata', function () { ph.appendChild(b); });
          if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } else v.pause(); }); }, { threshold: 0.25 }).observe(v);
          ph.appendChild(v);
        })($('.ph', d));
        $('.add', d).addEventListener('click', function () { addToCart(p.id, vi, oi, 1); });
        if (isOff(p, -1)) { $('.add', d).disabled = true; $('.add', d).textContent = tx('soldout'); d.classList.add('soldout'); }
        host.appendChild(d);
      });
    } else {
      var g = document.createElement('div'); g.className = 'grid'; host.appendChild(g);
      if (c.id === 'tubini') host.insertBefore(makeVideo('img/tubini.mp4'), g);
      if (!list.length) host.innerHTML = '<p class="empty">' + esc(t('nothing')) + '</p>';
      list.forEach(function (p) { g.appendChild(makeCard(p)); });
    }
    // eventi filtri
    $$('.chip', sec).forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.hasAttribute('data-sub')) f.sub = b.getAttribute('data-sub');
        if (b.hasAttribute('data-tag')) f.tag = b.getAttribute('data-tag');
        renderCategory(c); observe(sec);
      });
    });
    var s = $('.search', sec);
    if (s) s.addEventListener('input', function () {
      f.q = s.value; var pos = s.selectionStart;
      renderCategory(c); var ns = $('.search', sec); ns.focus(); try { ns.setSelectionRange(pos, pos); } catch (e) {} observe(sec);
    });
  }

  function renderShop() {
    C.categories.forEach(renderCategory);
    catbar.innerHTML = C.categories.filter(function (c) { return c.id !== 'offerte'; }).map(function (c) { return '<a class="chip" href="#' + c.id + '">' + esc(cname(c)) + '</a>'; }).join('');
    observe(document);
  }

  // ---------- carrello ----------
  function lineKey(l) { return l.id + '|' + l.v + '|' + l.o; }
  // magazzino privato: prima di aggiungere chiede al Worker se i pezzi bastano (il sito non conosce i numeri).
  // Se il Worker non risponde entro 2,5 secondi si aggiunge lo stesso: al pagamento il Worker ricontrolla.
  function cartCopy() { return cart.map(function (l) { return { id: l.id, v: l.v, o: l.o, q: l.q }; }); }
  // v68: se nel carrello c'e' gia' un prodotto oltre il magazzino (es. resto di una prova), lo riduce ai pezzi rimasti:
  // cosi' non blocca piu' l'aggiunta di altri prodotti. Restituisce il nome del prodotto sistemato (o '').
  function fixCart(j) {
    var p = j && byId[j.id]; if (!p) return '';
    var vi = j.v >= 0 ? j.v : -1, left = Math.max(0, Math.floor(+j.avail) || 0), touched = false;
    cart = cart.filter(function (l) {
      if (l.id !== j.id || l.v !== vi) return true;
      var stk = p.options[l.o].stk || 1, mq = Math.floor(left / stk), nq = Math.min(l.q, mq);
      if (nq !== l.q) touched = true;
      left -= nq * stk; l.q = nq; return nq > 0;
    });
    if (!touched) return '';
    save(CART_KEY, cart); renderCart();
    return pname(p) + (vi >= 0 && p.variants ? ' ' + vlabel(p, vi) : '');
  }
  function checkCartNow() {                                              // all'apertura: il carrello salvato viene rimesso in regola col magazzino
    var ep = (CFG.checkoutEndpoint || '').replace(/\/+$/, ''); if (!ep || !cart.length) return;
    var giri = 0;
    (function giro() {
      if (++giri > 6 || !cart.length) return;
      fetch(ep + '/check', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: cartCopy() }) })
        .then(function (r) { return r.json(); })
        .then(function (j) { if (j && j.ok === false) { var fx = fixCart(j); if (fx) { toast(fx + ': ' + (j.avail > 0 ? tx('only', { n: j.avail }) : tx('soldout'))); giro(); } } })
        .catch(function () {});
    })();
  }
  setTimeout(checkCartNow, 900);
  function checkStock(next, ok) {
    var ep = (CFG.checkoutEndpoint || '').replace(/\/+$/, ''); if (!ep) { ok(); return; }
    var done = false, tm = setTimeout(function () { if (!done) { done = true; ok(); } }, 2500);
    function end() { if (done) return false; done = true; clearTimeout(tm); return true; }
    fetch(ep + '/check', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: next }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!end()) return; if (j && j.ok === false) { var fx = fixCart(j); toast((fx ? fx + ': ' : '') + (j.avail > 0 ? tx('only', { n: j.avail }) : tx('soldout'))); if (!(j.avail > 0)) loadStatus(); } else ok(); })   // terminato: rilegge subito lo stato, cosi' la scheda diventa grigia e resta grigia
      .catch(function () { if (end()) ok(); });
  }
  function addToCart(id, v, o, q) {
    if (isOff(byId[id], v)) { toast(tx('soldout')); return; }
    var next = cartCopy(), f = next.filter(function (l) { return l.id === id && l.v === v && l.o === o; })[0];
    if (f) f.q = Math.min(99, f.q + q); else next.push({ id: id, v: v, o: o, q: q });
    checkStock(next, function () {
      var found = cart.filter(function (l) { return l.id === id && l.v === v && l.o === o; })[0];
      if (found) found.q = Math.min(99, found.q + q); else cart.push({ id: id, v: v, o: o, q: q });
      save(CART_KEY, cart); renderCart(); toast(t('added'));
      if (byId[id] && byId[id].canile) leopardo();
      if (byId[id] && byId[id].poster && posterN() === 1) setTimeout(function () { toast(mf('primo')); }, 1400);   // primo manifesto: ricorda il secondo
      var tab = $('#cartTab'); tab.classList.remove('bump'); void tab.offsetWidth; tab.classList.add('bump');
    });
  }
  // ---------- stickers uguali (v65) ----------
  // Lo stesso sticker (anche aggiunto uno alla volta) si paga al prezzo dei pacchi: prima da 10, poi da 5, il resto singoli.
  // Il Worker fa lo stesso calcolo (v5.10). Testi: suggerimento approvato; riga dello sconto DA APPROVARE.
  var PK = { it: { more: 'Altri {x} uguali per spendere di meno', disc: 'Sconto stickers uguali' }, en: { more: '{x} more of the same to spend less', disc: 'Same-sticker discount' } };
  function pkt(k, vars) { var s = (PK[lang === 'en' ? 'en' : 'it'] || PK.it)[k] || k; if (vars) for (var x in vars) s = s.replace('{' + x + '}', vars[x]); return s; }
  function packable(p) { return p && p.cat === 'stickers' && p.options.some(function (o) { return o.stk === 1; }); }
  function packCents(p, u) {
    return p.options.filter(function (o) { return o.stk; }).slice().sort(function (a, b) { return b.stk - a.stk; })
      .reduce(function (c, o) { var n = Math.floor(u / o.stk); u -= n * o.stk; return c + n * Math.round(o.price * 100); }, 0);
  }
  function packGroups() {                                                // { 'id|v': { p, u (stickers), list (centesimi) } }
    var g = {};
    cart.forEach(function (l) {
      var p = byId[l.id]; if (!packable(p)) return;
      var o = p.options[l.o], k = l.id + '|' + l.v, x = g[k] = g[k] || { p: p, u: 0, list: 0 };
      x.u += (o.stk || 1) * l.q; x.list += Math.round(o.price * 100) * l.q;
    });
    return g;
  }
  function packDisc() { var g = packGroups(), d = 0; for (var k in g) d += Math.max(0, g[k].list - packCents(g[k].p, g[k].u)); return d / 100; }
  function packMore(gr) {                                                // quanti stickers uguali in piu' fanno spendere di meno (0 = nessuno)
    var now = Math.min(gr.list, packCents(gr.p, gr.u));
    for (var x = 1; x <= 9; x++) if (packCents(gr.p, gr.u + x) < now) return x;
    return 0;
  }
  function subtotal() { return cart.reduce(function (s, l) { return s + byId[l.id].options[l.o].price * l.q; }, 0) - packDisc(); }
  function count() { return cart.reduce(function (s, l) { return s + l.q; }, 0); }

  // ---------- manifesti 70x100 (v64) ----------
  // Partono dalla tipografia in un tubo, pacco a parte: minimo 2, tubo e spedizione 5 euro (2 = 20 euro, ogni altro 7,50).
  // Non contano per la lettera ne' per la spedizione gratis. Il manifesto del canile (canile:true) fa scattare la donazione a ENPA.
  // TESTI: approvati dall'utente il 29/11 (manca solo il sottotitolo della sezione in products.js).
  var MF_FEE = 5, MF = {
    it: { fee: 'Manifesti: tubo e spedizione', only: 'I manifesti partono dalla tipografia con GLS, in un tubo di cartone professionale anti urto.', min: 'Manifesti: minimo 2. Aggiungi un altro manifesto a scelta oppure rimuovi questo per continuare.', due: '2° manifesto a scelta (da aggiungere)', primo: 'Aggiunto! Scegli il 2° manifesto: è già compreso nei 20,00 €.', enpa: 'Di questo ordine doniamo {x} a ENPA.', noworld: 'Non disponibile con i manifesti nel carrello (i manifesti si spediscono solo in Italia).', count: 'Manifesti del canile venduti finora: {n}', pp: '2 a scelta {x}', pn: 'Minimo 2 manifesti a scelta, anche diversi. Ogni manifesto in più {x}.', minp: 'Ordine minimo {x} esclusi i manifesti: i manifesti sono a parte perché hanno bisogno di cura e serietà per arrivare integri, spediti direttamente dalla produzione ancora caldi di inchiostro.' },
    en: { fee: 'Posters: tube and shipping', only: 'Posters ship from the print shop with GLS, in a professional shock-proof cardboard tube.', min: 'Posters: minimum 2. Add another poster of your choice or remove this one to continue.', due: '2nd poster of your choice (to add)', primo: 'Added! Pick your 2nd poster: it is already included in the 20,00 €.', enpa: 'From this order we donate {x} to ENPA.', noworld: 'Not available with posters in the cart (posters ship to Italy only).', count: 'Shelter posters sold so far: {n}', pp: 'Any 2 for {x}', pn: 'Minimum 2 posters of your choice, even different ones. Each extra poster {x}.', minp: 'Minimum order {x} excluding posters: posters are separate because they need care and seriousness to arrive intact, shipped straight from production with the ink still warm.' }
  };
  function mf(k, vars) { var s = (MF[lang === 'en' ? 'en' : 'it'] || MF.it)[k] || k; if (vars) for (var x in vars) s = s.replace('{' + x + '}', vars[x]); return s; }
  function isPoster(l) { var p = byId[l.id]; return !!(p && p.poster); }
  function posterN() { return cart.reduce(function (s, l) { return s + (isPoster(l) ? l.q : 0); }, 0); }
  function canileN() { return cart.reduce(function (s, l) { var p = byId[l.id]; return s + (p && p.poster && p.canile ? l.q : 0); }, 0); }
  function onlyPosters() { return cart.length > 0 && cart.every(isPoster); }
  function goodsSub() { return cart.reduce(function (s, l) { return s + (isPoster(l) ? 0 : byId[l.id].options[l.o].price * l.q); }, 0) - packDisc(); }
  function posterFee() { return posterN() ? MF_FEE : 0; }
  function enpaEur() { var c = canileN(), n = posterN(); return c && n >= 2 ? 7 + 7.5 * Math.min(c - 1, n - 2) : 0; }
  function shipSend() { return onlyPosters() ? 'manifesti' : shipMethod; }
  // leopardo: quando si mette nel carrello il manifesto del canile (prova approvata il 29/11)
  var leoT = null;
  function leopardo() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var fx = $('#leo-fx');
    if (!fx) {
      var st = document.createElement('style');
      st.textContent = '#leo-fx{position:fixed;right:18px;bottom:0;width:260px;height:300px;pointer-events:none;z-index:9999}' +
        '#leo-fx img{position:absolute;opacity:0}#leo-fx .leo{width:130px;left:65px;bottom:0;transform:translateY(120%)}' +
        '#leo-fx .lg{width:150px;left:-10px;bottom:205px}#leo-fx .lv{width:140px;right:-6px;bottom:150px}' +
        '#leo-fx.go .leo{animation:salta 2.6s cubic-bezier(.3,1.4,.5,1) forwards}#leo-fx.go .lg{animation:attacca-sx 2.6s ease-out .25s forwards}#leo-fx.go .lv{animation:attacca-dx 2.6s ease-out .4s forwards}' +
        '@keyframes salta{0%{opacity:1;transform:translateY(120%)}18%{transform:translateY(-6%)}24%{transform:translateY(0) rotate(0)}34%{transform:rotate(-7deg)}44%{transform:rotate(6deg)}54%{transform:rotate(-4deg)}62%{transform:rotate(0)}85%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(120%)}}' +
        '@keyframes attacca-sx{0%{opacity:0;transform:scale(1.8) rotate(-30deg)}12%{opacity:1;transform:scale(.95) rotate(-12deg)}18%{transform:scale(1) rotate(-10deg)}80%{opacity:1;transform:scale(1) rotate(-10deg)}100%{opacity:0;transform:scale(.6) rotate(-10deg) translateX(-40px)}}' +
        '@keyframes attacca-dx{0%{opacity:0;transform:scale(1.8) rotate(30deg)}12%{opacity:1;transform:scale(.95) rotate(12deg)}18%{transform:scale(1) rotate(10deg)}80%{opacity:1;transform:scale(1) rotate(10deg)}100%{opacity:0;transform:scale(.6) rotate(10deg) translateX(40px)}}';
      document.head.appendChild(st);
      fx = document.createElement('div'); fx.id = 'leo-fx'; fx.setAttribute('aria-hidden', 'true');
      fx.innerHTML = '<img class="lg" alt="" src="img/fx/scritta-verde.png"><img class="lv" alt="" src="img/fx/scritta-viola.png"><img class="leo" alt="" src="img/fx/leopardo.png">';
      document.body.appendChild(fx);
    }
    fx.classList.remove('go'); void fx.offsetWidth; fx.classList.add('go');
    clearTimeout(leoT); leoT = setTimeout(function () { fx.classList.remove('go'); }, 3200);
  }

  // spedizioni: lettera Italia (3 euro) e lettera estero (7 euro) hanno limiti propri
  function letterCfg(kind) {
    var S = C.config.shipping;
    if (kind === 'letterworld') return S.letterWorld || { price: 7, maxStickers: 100, maxObjects: 2 };
    return S.letter;
  }
  // v71: carico massimo di una lettera (decisione 29/11, uguale in Italia e all'estero; lo ricontrolla anche il worker v5.14)
  //   A) 50 stickers + 2 tubini + 10 schede (2 santini = 1 scheda)  B) 2 pianali tascabili + 2 tubini  C) 1 portaclipper + 1 tubino
  function isPocket(p) { return p.cat === 'pianali' && p.sub === 'grafiche'; }
  function isHolder(p) { return p.cat === 'clipper' && /portaclipper/.test(p.id); }
  function letterPieces(p, o) {
    var l = String((o.l && o.l[0]) || ''), m = /(\d+)/.exec(l), n = m ? +m[1] : (/coppia|pair/i.test(l) ? 2 : 1);
    return /santin/i.test(p.id + ' ' + p.name) ? n / 2 : n;
  }
  function cartLoad() {
    var L = { st: 0, tu: 0, sc: 0, pi: 0, pc: 0, no: 0 };
    cart.forEach(function (l) {
      var p = byId[l.id], o = p.options[l.o], q = l.q;
      if (p.poster) return;                                              // i manifesti viaggiano a parte
      if (!(p.letter || isPocket(p))) L.no = 1;
      if (p.cat === 'tubini') L.tu += q;
      else if (p.cat === 'schede') L.sc += letterPieces(p, o) * q;
      else if (isPocket(p)) L.pi += q;
      else if (isHolder(p)) L.pc += q;
      else if (o.stk) L.st += o.stk * q;
      else L.tu += q;
    });
    return L;
  }
  function letterFits(L) {
    if (!L || L.no || !(L.st || L.tu || L.sc || L.pi || L.pc)) return false;
    if (!L.pi && !L.pc && L.st <= 50 && L.tu <= 2 && L.sc <= 10) return true;
    if (!L.st && !L.sc && !L.pc && L.pi <= 2 && L.tu <= 2) return true;
    return !L.st && !L.sc && !L.pi && L.pc <= 1 && L.tu <= 1;
  }
  function sumLoad(a, b) { var L = {}; ['st', 'tu', 'sc', 'pi', 'pc', 'no'].forEach(function (k) { L[k] = (+(a && a[k]) || 0) + (+(b && b[k]) || 0); }); return L; }
  function letterOk(kind) {
    if (!cart.length) return false;
    if (kind === 'letterworld' && posterN()) return false;              // manifesti: solo Italia
    return letterFits(cartLoad());
  }
  function isLetter(m) { return m === 'letter' || m === 'letterworld'; }
  function shipCost(sub) {
    var S = C.config.shipping;
    if (onlyPosters() || addon) return 0;                              // v71: aggiunta alla stessa spedizione = spedizione gratis
    if (isLetter(shipMethod)) return letterCfg(shipMethod).price;
    if (sub >= C.config.freeShippingFrom) return 0;
    return S[shipMethod].price;
  }

  // ---------- punto di ritiro InPost (FACOLTATIVO) ----------
  // Il cliente puo' cercare e scegliere un locker o un negozio InPost, ma non e' obbligatorio.
  // Se non sceglie, spediamo al locker piu' vicino all'indirizzo che scrive su Stripe.
  var PK_T = {
    it: {
      h: 'Scegli il punto di ritiro InPost',
      ph: 'CAP o citt\u00e0', go: 'Cerca', busy: 'Cerco i punti InPost\u2026',
      none: 'Nessun punto trovato. Prova con un altro CAP o con la citt\u00e0.',
      err: 'Il servizio InPost adesso non risponde. Riprova tra poco oppure scegli BRT / SDA.',
      found: '{n} punti trovati', many: 'ce ne sono altri: scrivi il CAP per vedere i pi\u00f9 vicini',
      pick: 'Scegli', chosen: 'Ritiro scelto', change: 'Cambia', keep: 'Tieni questo', clear: 'Togli',
      locker: 'Locker', shop: 'Negozio', h24: 'Aperto 24 ore su 24', info: 'Informazioni',
      i1: 'Scrivi il CAP o la citt\u00e0 e scegli dalla lista il locker o il negozio InPost dove vuoi ritirare il pacco.',
      i2b: 'Se c\u2019\u00e8 un problema',
      i2: 'Se un errore grave ci impedisce di spedire, ti mandiamo una email. Se entro 48 ore non rispondi, annulliamo l\u2019ordine e ti rimborsiamo.',
      e_pick: 'Scegli dalla lista il punto InPost dove ritirare il pacco.',
      filter: 'Filtra per via',
      loc: '\ud83d\udccd Usa la mia posizione', locbusy: 'Cerco dove sei\u2026', mine: 'Vicino a te',
      locno: 'Posizione non disponibile (permesso negato o GPS spento). Scrivi il CAP o la citt\u00e0.'
    },
    en: {
      h: 'Choose your InPost pickup point',
      ph: 'Postcode or city', go: 'Search', busy: 'Looking for InPost points\u2026',
      none: 'No points found. Try another postcode or the city.',
      err: 'The InPost service is not answering right now. Try again in a moment or choose BRT / SDA.',
      found: '{n} points found', many: 'there are more: type the postcode to see the closest ones',
      pick: 'Choose', chosen: 'Pickup chosen', change: 'Change', keep: 'Keep this one', clear: 'Remove',
      locker: 'Locker', shop: 'Shop', h24: 'Open 24/7', info: 'Info',
      i1: 'Type the postcode or the city and choose from the list the InPost locker or shop where you want to pick up your parcel.',
      i2b: 'If there is a problem',
      i2: 'If a serious error stops us from shipping, we send you an email. If you don\u2019t answer within 48 hours, we cancel the order and refund you.',
      e_pick: 'Choose from the list the InPost point where you want to pick up your parcel.',
      filter: 'Filter by street',
      loc: '\ud83d\udccd Use my location', locbusy: 'Finding where you are\u2026', mine: 'Near you',
      locno: 'Location not available (permission denied or GPS off). Type the postcode or the city.'
    }
  };
  function pk(k, vars) { var s = (PK_T[lang === 'en' ? 'en' : 'it'] || PK_T.it)[k] || k; if (vars) for (var x in vars) s = s.replace('{' + x + '}', vars[x]); return s; }
  var PICK_KEY = 'ssc_pickup', PTS_API = 'https://api-it-local-points.easypack24.net/v1/points';
  var pickup = load(PICK_KEY, null);
  if (!pickup || typeof pickup.code !== 'string' || !pickup.code) pickup = null;
  var pickQ = '', pickRes = null, pickCut = false, pickState = 'idle', pickOpen = false, pickReq = 0, pkI1 = false, pkI2 = false;

  function pkNorm(x) {
    var a = x.address_details || {}, ty = x.type || [];
    return {
      code: String(x.name || ''),
      kind: ty.indexOf('parcel_locker') > -1 ? 'locker' : 'shop',
      where: String(x.location_description || '').replace(/^at\s+/i, ''),
      street: [a.street, a.building_number].filter(Boolean).join(' '),
      zip: String(a.post_code || ''), city: String(a.city || ''), prov: String(a.province || ''),
      hours: x.location_247 ? 'h24' : String(x.opening_hours || ''), dist: +x.distance || 0
    };
  }
  function pkFetch(params) {
    return fetch(PTS_API + '?' + params + '&per_page=100&limit=100').then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    }).then(function (j) { return { items: Array.isArray(j.items) ? j.items : [], count: +j.count || 0 }; });
  }
  function pkKm(m) { return m < 1000 ? Math.max(10, Math.round(m / 10) * 10) + ' m' : (m / 1000).toFixed(1).replace('.', lang === 'en' ? '.' : ',') + ' km'; }
  function pkCity(q) { return q.toLowerCase().replace(/(^|[\s'\-])([a-z\u00e0-\u00fc])/g, function (a, b, c) { return b + c.toUpperCase(); }).replace(/ (Di|Del|Della|Dei|Delle|De|In|Nel|Nell|Nella|Sul|Sull|Sulla|Al|Alla|Allo|E|Ed|A|Da|Dal|Sopra|Sotto)(?=[ ']|$)/g, function (a) { return a.toLowerCase(); }); }
  // elenco dei comuni italiani (data/comuni.json, Garda Informatica, licenza MIT): caricato solo quando serve
  var PK_COM = null, pkComBusy = false, pkComCb = null, pickSug = [], pickF = '', pickNear = false;
  function pkKey(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
  function pkLoadComuni(cb) {
    if (PK_COM) { if (cb) cb(); return; }
    if (cb) pkComCb = cb;
    if (pkComBusy) return; pkComBusy = true;
    fetch('data/comuni.json').then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); }).then(function (a) {
      PK_COM = a.map(function (s) { var f = s.split('|'); return { n: f[0], p: f[1], lat: +f[2], lon: +f[3], k: pkKey(f[0]), k2: pkKey(f[0].split('/')[0]) }; });
      pkComBusy = false; var f = pkComCb; pkComCb = null; if (f) f();
    }).catch(function () { pkComBusy = false; });
  }
  function pkSplit(q) { var m = /^(.*?)\s*\(([A-Za-z]{2})\)\s*$/.exec(q); return m ? { k: pkKey(m[1]), p: m[2].toUpperCase() } : { k: pkKey(q), p: '' }; }
  function pkSuggest(q) {
    var s = pkSplit(q), k = s.k;
    if (!PK_COM || k.length < 2 || /^\d+$/.test(k)) return [];
    var a = [], b = [];
    for (var i = 0; i < PK_COM.length && a.length < 8; i++) {
      var c = PK_COM[i];
      if (s.p && c.p !== s.p) continue;
      if (c.k.indexOf(k) === 0) a.push(c); else if (b.length < 8 && c.k.indexOf(' ' + k) > -1) b.push(c);
    }
    return a.concat(b).slice(0, 8);
  }
  function pkExact(q) {
    if (!PK_COM) return null; var s = pkSplit(q);
    for (var i = 0; i < PK_COM.length; i++) if ((PK_COM[i].k === s.k || PK_COM[i].k2 === s.k) && (!s.p || PK_COM[i].p === s.p)) return PK_COM[i];
    return null;
  }
  function pkSugHtml() {
    if (!pickSug.length) return '';
    return pickSug.map(function (c, i) { return '<li><button type="button" class="pk-sug-b" data-pk="sug" data-i="' + i + '">' + esc(c.n) + ' <span>(' + esc(c.p) + ')</span></button></li>'; }).join('');
  }
  function pkShowSug() { var u = $('#pksug'); if (u) u.innerHTML = pkSugHtml(); }
  function pkSearch(target) {
    var q = pickQ.replace(/\s+/g, ' ').trim();
    if (!q && !target) return;
    var zip = /^\d{5}$/.test(q), id = ++pickReq, c = target || (!zip ? (pkExact(q) || pickSug[0]) : null) || null, near = zip || !!c, base;
    if (c && !target) pickQ = c.n + ' (' + c.p + ')';
    pickSug = []; pkShowSug();
    if (zip) base = 'relative_post_code=' + q + '&max_distance=8000';
    else if (c) base = 'relative_point=' + c.lat + ',' + c.lon + '&max_distance=8000';
    else base = 'city=' + encodeURIComponent(pkCity(q.replace(/\s*\([A-Za-z]{2}\)\s*$/, '')));
    pickState = 'busy'; pickRes = null; renderPick();
    Promise.all([pkFetch(base + '&type=parcel_locker'), pkFetch(base + '&type=pop')]).then(function (r) {
      if (id !== pickReq) return;
      var seen = {}, list = [];
      r[0].items.concat(r[1].items).forEach(function (x) {
        var p = pkNorm(x);
        if (x.status !== 'Operating' || !p.code || seen[p.code]) return;
        seen[p.code] = 1; list.push(p);
      });
      if (near) list.sort(function (a, b) { return a.dist - b.dist; });
      else list.sort(function (a, b) { return a.zip < b.zip ? -1 : a.zip > b.zip ? 1 : a.street.localeCompare(b.street, 'it'); });
      pickCut = !near && (r[0].count > 100 || r[1].count > 100);
      pickRes = list; pickNear = near; pickF = ''; pickState = 'done'; renderPick();
    }).catch(function () { if (id !== pickReq) return; pickState = 'error'; renderPick(); });
  }
  function pkListHtml() {
    var f = pkKey(pickF), all = pickRes.map(function (p, i) { return { p: p, i: i }; });
    if (f) all = all.filter(function (o) { return pkKey([o.p.street, o.p.where, o.p.city, o.p.zip].join(' ')).indexOf(f) > -1; });
    else if (pickNear) all = all.slice(0, 50);
    return '<div class="pk-msg" role="status">' + esc(pk('found', { n: all.length })) + (pickCut && !f ? ' \u00b7 ' + esc(pk('many')) : '') + '</div>' +
      (all.length ? '<ul class="pk-list">' + all.map(function (o) { return pkItem(o.p, o.i); }).join('') + '</ul>' : '');
  }
  function pkZipCity(p) { return [p.zip, p.city].filter(Boolean).join(' ') + (p.prov ? ' (' + p.prov + ')' : ''); }
  function pkTag(p) { return '<span class="pk-tag">' + esc(p.kind === 'locker' ? pk('locker') : pk('shop')) + '</span>'; }
  function pkItem(p, i) {
    var hrs = p.hours === 'h24' ? pk('h24') : p.hours;
    return '<li><div class="pk-info"><div class="pk-street">' + esc(p.street || '\u2014') + '</div>' +
      '<div class="pk-meta">' + esc(pkZipCity(p)) + (p.dist ? ' \u00b7 ' + pkKm(p.dist) : '') + '</div>' +
      '<div class="pk-meta">' + pkTag(p) + esc(p.where) + '</div>' +
      (hrs ? '<div class="pk-meta">' + esc(hrs) + '</div>' : '') + '</div>' +
      '<button type="button" class="pk-pick" data-pk="pick" data-i="' + i + '">' + esc(pk('pick')) + '</button></li>';
  }
  function renderPick() {
    var el = $('#pick'); if (!el) return;
    var head = '<div class="pk-h"><span>' + esc(pk('h')) + '</span><button type="button" class="pk-i" data-pk="i1" aria-expanded="' + pkI1 + '" aria-label="' + esc(pk('info')) + '">i</button></div>' +
      (pkI1 ? '<p class="pk-note">' + esc(pk('i1')) + '</p>' : '');
    var tail = '<button type="button" class="pk-more" data-pk="i2" aria-expanded="' + pkI2 + '"><span class="pk-i">i</span>' + esc(pk('i2b')) + '</button>' +
      (pkI2 ? '<p class="pk-note">' + esc(pk('i2')) + '</p>' : '');
    if (pickup && !pickOpen) {
      el.innerHTML = head + '<div class="pk-sel"><div class="pk-info"><div class="pk-lbl">' + esc(pk('chosen')) + '</div>' +
        '<div class="pk-street">' + esc(pickup.street || '\u2014') + '</div><div class="pk-meta">' + esc(pkZipCity(pickup)) + '</div>' +
        '<div class="pk-meta">' + pkTag(pickup) + esc(pickup.where) + '</div></div>' +
        '<div class="pk-btns"><button type="button" class="pk-pick" data-pk="change">' + esc(pk('change')) + '</button>' +
        '<button type="button" class="rm" data-pk="clear">' + esc(pk('clear')) + '</button></div></div>' + tail;
      return;
    }
    var h = head +
      '<div class="pk-form"><input id="pkq" class="pk-in" type="text" inputmode="search" autocomplete="postal-code" placeholder="' + esc(pk('ph')) + '" aria-label="' + esc(pk('ph')) + '" value="' + esc(pickQ) + '">' +
      '<button type="button" class="pk-go" data-pk="go">' + esc(pk('go')) + '</button></div>' +
      (navigator.geolocation ? '<button type="button" class="pk-loc" data-pk="loc">' + esc(pk('loc')) + '</button>' : '') +   // v107: punti InPost vicino a dove sei
      '<ul class="pk-sug" id="pksug">' + pkSugHtml() + '</ul>';
    if (pickup) h += '<button type="button" class="rm" data-pk="keep">' + esc(pk('keep')) + '</button>';
    if (pickState === 'busy') h += '<div class="pk-msg" role="status">' + esc(pk('busy')) + '</div>';
    else if (pickState === 'locbusy') h += '<div class="pk-msg" role="status">' + esc(pk('locbusy')) + '</div>';
    else if (pickState === 'locno') h += '<div class="pk-msg bad" role="alert">' + esc(pk('locno')) + '</div>';
    else if (pickState === 'error') h += '<div class="pk-msg bad" role="alert">' + esc(pk('err')) + '</div>';
    else if (pickState === 'done') {
      if (!pickRes.length) h += '<div class="pk-msg" role="status">' + esc(pk('none')) + '</div>';
      else h += '<input id="pkf" class="pk-in pk-f" type="text" inputmode="search" autocomplete="off" placeholder="' + esc(pk('filter')) + '" aria-label="' + esc(pk('filter')) + '" value="' + esc(pickF) + '"><div id="pkwrap">' + pkListHtml() + '</div>';
    }
    el.innerHTML = h + tail;
  }
  function pkSmack() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var old = document.querySelectorAll('.pk-smack, .pk-flash'); for (var i = 0; i < old.length; i++) old[i].remove();
    var fl = document.createElement('div'); fl.className = 'pk-flash';
    var im = document.createElement('img'); im.className = 'pk-smack'; im.alt = ''; im.src = 'img/errore-faccia.jpg';
    document.body.appendChild(fl); document.body.appendChild(im);
    setTimeout(function () { fl.remove(); im.remove(); }, 1300);
  }
  function pickPayload() {
    if (shipMethod !== 'inpost' || !pickup) return undefined;
    function c(s) { return String(s || '').slice(0, 120); }
    return { code: c(pickup.code), kind: pickup.kind, name: c(pickup.where), street: c(pickup.street), zip: c(pickup.zip), city: c(pickup.city), prov: c(pickup.prov) };
  }
  $('#cartFoot').addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-pk]') : null; if (!b) return;
    var a = b.getAttribute('data-pk');
    if (a === 'go') { var inp = $('#pkq'); if (inp) pickQ = inp.value; pkSearch(); }
    else if (a === 'pick') {
      var p = pickRes && pickRes[+b.getAttribute('data-i')]; if (!p) return;
      pickup = { code: p.code, kind: p.kind, where: p.where, street: p.street, zip: p.zip, city: p.city, prov: p.prov, hours: p.hours };
      save(PICK_KEY, pickup); pickOpen = false; renderPick();
    }
    else if (a === 'change') { pickOpen = true; renderPick(); }
    else if (a === 'keep') { pickOpen = false; renderPick(); }
    else if (a === 'clear') { pickup = null; save(PICK_KEY, null); pickOpen = false; renderPick(); }
    else if (a === 'sug') { var s = pickSug[+b.getAttribute('data-i')]; if (!s) return; pickQ = s.n + ' (' + s.p + ')'; pkSearch(s); }
    else if (a === 'loc') {                          // v107: posizione del telefono/PC, arrotondata (~100 m) prima di mandarla a InPost
      if (!navigator.geolocation) return;
      var lid = ++pickReq; pickSug = []; pickState = 'locbusy'; pickRes = null; renderPick();
      navigator.geolocation.getCurrentPosition(function (pos) {
        if (lid !== pickReq) return;
        var la = Math.round(pos.coords.latitude * 1000) / 1000, lo = Math.round(pos.coords.longitude * 1000) / 1000;
        pickQ = ''; pkSearch({ lat: la, lon: lo, n: pk('mine'), p: '' });
      }, function () { if (lid !== pickReq) return; pickState = 'locno'; renderPick(); }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 300000 });
    }
    else if (a === 'i1') { pkI1 = !pkI1; renderPick(); }
    else if (a === 'i2') { pkI2 = !pkI2; renderPick(); }
  });
  $('#cartFoot').addEventListener('input', function (e) {
    if (e.target.id === 'pkf') { pickF = e.target.value; var w = $('#pkwrap'); if (w) w.innerHTML = pkListHtml(); return; }
    if (e.target.id !== 'pkq') return;
    pickQ = e.target.value;
    var v = pickQ.trim();
    if (/^\d{5}$/.test(v)) { pkSearch(); return; }
    pkLoadComuni(function () { pickSug = pkSuggest(pickQ); pkShowSug(); });
  });
  $('#cartFoot').addEventListener('focusin', function (e) { if (e.target.id === 'pkq') pkLoadComuni(); });
  $('#cartFoot').addEventListener('keydown', function (e) { if (e.target.id === 'pkq' && e.key === 'Enter') { e.preventDefault(); pickQ = e.target.value; pkSearch(); } });

  // ---------- dati del cliente (v59): presi qui, su Stripe resta solo la carta ----------
  var CUST_KEY = 'ssc_cust', cust = load(CUST_KEY, {}) || {};
  var ABROAD = ['AT','BE','BG','CY','CZ','DE','DK','EE','ES','FI','FR','GR','HR','HU','IE','LT','LU','LV','MT','NL','PL','PT','RO','SE','SI','SK','AD','AE','AL','AM','AR','AU','AZ','BA','BH','BR','CA','CH','CL','CN','CO','CR','DO','DZ','EC','EG','GB','GE','HK','ID','IL','IN','IS','JM','JO','JP','KE','KR','KW','LI','LK','MA','MC','MD','ME','MK','MX','MY','NG','NO','NZ','PA','PE','PH','QA','RS','SA','SG','SM','TH','TN','TR','TW','UA','US','UY','VN','ZA'];
  var CU_T = {
    it: { h: 'I tuoi dati per la spedizione', note: 'Restano salvati su questo dispositivo per il prossimo ordine.',
      name: 'Nome e cognome', email: 'Email', phone: 'Telefono', l1: 'Via e numero civico', l2: 'Scala, interno, c/o (facoltativo)',
      zip: 'CAP', city: 'Citt\u00e0', prov: 'Provincia (sigla, es. PU)', cc: 'Paese', ccPick: 'Scegli il paese', bell: 'Nome sul campanello', ig: 'Instagram (facoltativo)',
      e_name: 'Scrivi nome e cognome.', e_email: 'Email non valida.', e_phone: 'Telefono non valido.', e_l1: 'Scrivi via E numero civico.',
      e_zip: 'CAP non valido (5 cifre).', e_zipw: 'CAP non valido.', e_city: 'Scrivi la citt\u00e0.', e_prov: 'Provincia: 2 lettere (es. PU).', e_cc: 'Scegli il paese.', e_bell: 'Scrivi il nome sul campanello.', e_phonep: 'Scrivi il telefono con il prefisso (es. +39).' },
    en: { h: 'Your shipping details', note: 'Saved on this device for your next order.',
      name: 'Name and surname', email: 'Email', phone: 'Phone', l1: 'Street and house number', l2: 'Flat, floor, c/o (optional)',
      zip: 'Postcode', city: 'City', prov: 'Province (2 letters, e.g. PU)', cc: 'Country', ccPick: 'Choose the country', bell: 'Name on the doorbell', ig: 'Instagram (optional)',
      e_name: 'Write name and surname.', e_email: 'Email not valid.', e_phone: 'Phone not valid.', e_l1: 'Write street AND house number.',
      e_zip: 'Postcode not valid (5 digits).', e_zipw: 'Postcode not valid.', e_city: 'Write the city.', e_prov: 'Province: 2 letters (e.g. PU).', e_cc: 'Choose the country.', e_bell: 'Write the name on the doorbell.', e_phonep: 'Write the phone with the country code (e.g. +39).' }
  };
  function cu(k) { return CU_T[lang === 'en' ? 'en' : 'it'][k]; }
  (function () {                                                         // stile del modulo: sta qui per non toccare style.css
    var st = document.createElement('style');
    st.textContent = '.cust{border:2px solid var(--ink);padding:10px;margin:12px 0}.cust h4{margin:0 0 2px;font-size:.85rem}.cust .cnote{font-size:.7rem;font-weight:400;margin:0 0 8px;opacity:.75}' +
      '.cust label{display:block;font-size:.72rem;font-weight:400;margin:6px 0 0}.cust input,.cust select{display:block;width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:8px;border:2px solid var(--ink);background:var(--bg);color:var(--ink);border-radius:0;margin-top:2px}' +
      '.cust .two{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cust .bad{border-color:#c62828;outline:2px solid #c62828}.cust .ferr{display:block;color:#c62828;font-size:.75rem;font-weight:400;margin-top:2px}.cust .ferr:empty{display:none}';
    document.head.appendChild(st);
  })();
  function custCountry() { return shipMethod === 'letterworld' ? (cust.cc && cust.cc !== 'IT' ? cust.cc : '') : 'IT'; }
  function custHtml() {
    var w = shipMethod === 'letterworld', dn = null;
    try { dn = new Intl.DisplayNames([lang === 'en' ? 'en' : 'it'], { type: 'region' }); } catch (e) {}
    function f(id, ac, type, extra) { return '<label for="cu_' + id + '">' + esc(cu(id)) + '<input id="cu_' + id + '" name="' + ac.split(' ').pop() + '" autocomplete="' + ac + '" type="' + type + '" value="' + esc(cust[id] || '') + '"' + (extra || '') + '><small class="ferr" id="fe_' + id + '"></small></label>'; }
    var opts = '<option value="">' + esc(cu('ccPick')) + '</option>' + ABROAD.map(function (c) { return { c: c, n: dn ? dn.of(c) : c }; })
      .sort(function (a, b) { return a.n.localeCompare(b.n); })
      .map(function (o) { return '<option value="' + o.c + '"' + (custCountry() === o.c ? ' selected' : '') + '>' + esc(o.n) + '</option>'; }).join('');
    return '<form class="cust" id="custF" autocomplete="on" novalidate onsubmit="return false"><h4>' + esc(cu('h')) + '</h4><p class="cnote">' + esc(cu('note')) + '</p>' +
      f('name', 'shipping name', 'text') + f('email', 'email', 'email', ' inputmode="email"') + f('phone', 'shipping tel', 'tel', ' inputmode="tel" placeholder="' + (w ? '+44 7700 900123' : '+39 333 1234567') + '"') +
      (w ? '<label for="cu_cc">' + esc(cu('cc')) + '<select id="cu_cc" name="country" autocomplete="shipping country">' + opts + '</select><small class="ferr" id="fe_cc"></small></label>' : '') +
      f('l1', 'shipping address-line1', 'text') + f('l2', 'shipping address-line2', 'text') +
      '<div class="two">' + f('zip', 'shipping postal-code', 'text', w ? '' : ' inputmode="numeric" maxlength="5"') + f('city', 'shipping address-level2', 'text') + '</div>' +
      (w ? '' : '<ul class="pk-sug" id="cusug"></ul>') +
      (w ? '' : f('prov', 'shipping address-level1', 'text', ' style="text-transform:uppercase"')) +
      (isLetter(shipMethod) ? f('bell', 'off', 'text') : '') + f('ig', 'off', 'text') + '</form>';
  }
  function custRead() {
    var o = {}; ['name', 'email', 'phone', 'l1', 'l2', 'zip', 'city', 'prov', 'bell', 'ig', 'cc'].forEach(function (k) { var el = $('#cu_' + k); if (el) o[k] = el.value; });
    for (var k in o) cust[k] = o[k];
    save(CUST_KEY, cust);
  }
  // provincia: il telefono a volte scrive il nome intero ("Pesaro e Urbino"); qui diventa la sigla giusta (PU)
  var PROV = {"TO": "Torino", "VC": "Vercelli", "NO": "Novara", "CN": "Cuneo", "AT": "Asti", "AL": "Alessandria", "AO": "Valle d'Aosta/Vallée d'Aoste", "IM": "Imperia", "SV": "Savona", "GE": "Genova", "SP": "La Spezia", "VA": "Varese", "CO": "Como", "SO": "Sondrio", "MI": "Milano", "BG": "Bergamo", "BS": "Brescia", "PV": "Pavia", "CR": "Cremona", "MN": "Mantova", "BZ": "Bolzano/Bozen", "TN": "Trento", "VR": "Verona", "VI": "Vicenza", "BL": "Belluno", "TV": "Treviso", "VE": "Venezia", "PD": "Padova", "RO": "Rovigo", "UD": "Udine", "GO": "Gorizia", "TS": "Trieste", "PC": "Piacenza", "PR": "Parma", "RE": "Reggio nell'Emilia", "MO": "Modena", "BO": "Bologna", "FE": "Ferrara", "RA": "Ravenna", "FC": "Forlì-Cesena", "PU": "Pesaro e Urbino", "AN": "Ancona", "MC": "Macerata", "AP": "Ascoli Piceno", "MS": "Massa-Carrara", "LU": "Lucca", "PT": "Pistoia", "FI": "Firenze", "LI": "Livorno", "PI": "Pisa", "AR": "Arezzo", "SI": "Siena", "GR": "Grosseto", "PG": "Perugia", "TR": "Terni", "VT": "Viterbo", "RI": "Rieti", "RM": "Roma", "LT": "Latina", "FR": "Frosinone", "CE": "Caserta", "BN": "Benevento", "NA": "Napoli", "AV": "Avellino", "SA": "Salerno", "AQ": "L'Aquila", "TE": "Teramo", "PE": "Pescara", "CH": "Chieti", "CB": "Campobasso", "FG": "Foggia", "BA": "Bari", "TA": "Taranto", "BR": "Brindisi", "LE": "Lecce", "PZ": "Potenza", "MT": "Matera", "CS": "Cosenza", "CZ": "Catanzaro", "RC": "Reggio Calabria", "TP": "Trapani", "PA": "Palermo", "ME": "Messina", "AG": "Agrigento", "CL": "Caltanissetta", "EN": "Enna", "CT": "Catania", "RG": "Ragusa", "SR": "Siracusa", "SS": "Sassari", "NU": "Nuoro", "CA": "Cagliari", "PN": "Pordenone", "IS": "Isernia", "OR": "Oristano", "BI": "Biella", "LC": "Lecco", "LO": "Lodi", "RN": "Rimini", "PO": "Prato", "KR": "Crotone", "VV": "Vibo Valentia", "VB": "Verbano-Cusio-Ossola", "MB": "Monza e della Brianza", "FM": "Fermo", "BT": "Barletta-Andria-Trani", "SU": "Sud Sardegna"};
  var PROV_STOP = { e: 1, di: 1, del: 1, della: 1, dell: 1, nell: 1, nella: 1, l: 1, d: 1, la: 1, provincia: 1, prov: 1, citta: 1, metropolitana: 1, libero: 1, consorzio: 1, comunale: 1, capitale: 1 };
  function provTok(x) { return pkKey(x).split(' ').filter(function (t) { return t && !PROV_STOP[t]; }); }
  function provSigla(v) {                                                // ritorna la sigla, oppure '' se non si capisce
    v = String(v || '').trim(); if (!v) return '';
    if (/^[A-Za-z]{2}$/.test(v)) return PROV[v.toUpperCase()] ? v.toUpperCase() : '';
    var t = provTok(v); if (!t.length) return '';
    var same = [], part = [];
    for (var k in PROV) {
      var n = provTok(PROV[k]);
      var inN = t.every(function (x) { return n.indexOf(x) > -1; }), inT = n.every(function (x) { return t.indexOf(x) > -1; });
      if (inN && inT) same.push(k); else if (inN || inT) part.push(k);
    }
    return same.length === 1 ? same[0] : (!same.length && part.length === 1 ? part[0] : '');
  }
  function provFix() {                                                   // corregge la provincia: nome intero -> sigla; se non torna con il comune, vale il comune
    if (shipMethod === 'letterworld') return;
    var el = $('#cu_prov'), sg = provSigla(cust.prov);
    if (CAPS && cust.city) {
      var k = pkKey(cust.city), hits = CAPS.filter(function (c) { return c.k === k; });
      if (hits.length && !hits.some(function (c) { return c.p === sg; }) && hits.length === 1) sg = hits[0].p;
    }
    if (sg && sg !== cust.prov) { cust.prov = sg; if (el) { el.value = sg; el.classList.remove('bad'); } save(CUST_KEY, cust); }
  }
  function phoneNorm() {                                                // 00.. -> +..; numero italiano senza prefisso -> +39
    var el = $('#cu_phone'), v = String(cust.phone || '').trim(); if (!v) return;
    var n = v;
    if (/^00\d/.test(n)) n = '+' + n.slice(2);
    else if (n.charAt(0) !== '+' && shipMethod !== 'letterworld' && /^[03]/.test(n.replace(/[^\d]/g, ''))) n = '+39 ' + n;
    if (n !== v) { cust.phone = n; if (el) el.value = n; save(CUST_KEY, cust); }
  }
  function fieldErr(k) {                                                 // chiave del messaggio d'errore del campo, oppure ''
    var c = function (x) { return String(cust[x] || '').trim(); }, w = shipMethod === 'letterworld';
    if (k === 'name') return c('name').split(/\s+/).length < 2 ? 'e_name' : '';
    if (k === 'email') return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c('email')) ? '' : 'e_email';
    if (k === 'phone') return c('phone').replace(/\D/g, '').length < 6 ? 'e_phone' : (/^\+\d/.test(c('phone')) ? '' : 'e_phonep');
    if (k === 'cc') return w && !custCountry() ? 'e_cc' : '';
    if (k === 'l1') return /\d/.test(c('l1')) ? '' : 'e_l1';
    if (k === 'zip') return (w ? c('zip').length < 3 : !/^\d{5}$/.test(c('zip'))) ? (w ? 'e_zipw' : 'e_zip') : '';
    if (k === 'city') return c('city') ? '' : 'e_city';
    if (k === 'prov') return w || PROV[c('prov').toUpperCase()] ? '' : 'e_prov';
    if (k === 'bell') return isLetter(shipMethod) && !c('bell') ? 'e_bell' : '';
    return '';
  }
  function fieldShow(k, key) { var el = $('#cu_' + k), m = $('#fe_' + k); if (el) el.classList[key ? 'add' : 'remove']('bad'); if (m) m.textContent = key ? cu(key) : ''; }
  function custCheck() {                                                 // ritorna [campo, messaggio] del primo errore, oppure null
    var order = ['name', 'email', 'phone', 'cc', 'l1', 'zip', 'city', 'prov', 'bell'];
    for (var i = 0; i < order.length; i++) { var e = fieldErr(order[i]); if (e) return [order[i], e]; }
    return null;
  }
  $('#cartFoot').addEventListener('focusout', function (e) {             // appena esci dal campo: errore sotto il campo (se hai scritto qualcosa)
    var id = e.target.id || ''; if (id.indexOf('cu_') !== 0) return;
    var k = id.slice(3); custRead(); if (k === 'phone') phoneNorm();
    setTimeout(function () {                                             // aspetta: se hai toccato un suggerimento, il campo viene compilato prima del controllo
      var a = document.activeElement, sg = $('#cusug');
      if (sg && a && sg.contains(a)) return;
      if (String(cust[k] || '').trim()) fieldShow(k, fieldErr(k)); else fieldShow(k, '');
    }, 300);
  });
  function custPayload() {
    var c = function (k) { return String(cust[k] || '').trim(); };
    return { name: c('name'), email: c('email'), phone: c('phone'), l1: c('l1'), l2: c('l2'), zip: c('zip'), city: c('city'), prov: shipMethod === 'letterworld' ? '' : c('prov').toUpperCase(), cc: custCountry(), bell: isLetter(shipMethod) ? c('bell') : '', ig: c('ig') };
  }
  // suggerimenti di citta', provincia e CAP dalla lista dei comuni (data/cap.json, ISTAT 2026): funzionano anche senza dati salvati nel telefono
  var CAPS = null, capBusy = false, capCbs = [], cuSug = [], cuMode = '';
  function capLoad(cb) {
    if (CAPS) { if (cb) cb(); return; }
    if (cb) capCbs.push(cb);
    if (capBusy) return; capBusy = true;
    fetch('data/cap.json').then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); }).then(function (a) {
      CAPS = a.map(function (s) { var f = s.split('|'); return { n: f[0], p: f[1], z: f[2].split(','), k: pkKey(f[0]) }; });
      capBusy = false; var l = capCbs; capCbs = []; l.forEach(function (f) { f(); });
    }).catch(function () { capBusy = false; });
  }
  function capCity() {                                                   // il comune gia' scelto (nome + provincia), se c'e'
    if (!CAPS) return null; var k = pkKey(cust.city || ''), pv = String(cust.prov || '').toUpperCase();
    for (var i = 0; i < CAPS.length; i++) if (CAPS[i].k === k && (!pv || CAPS[i].p === pv)) return CAPS[i];
    return null;
  }
  function cuSugCity(q) {
    var k = pkKey(q); if (!CAPS || k.length < 2) return [];
    var a = [], b = [];
    for (var i = 0; i < CAPS.length && a.length < 8; i++) { var c = CAPS[i]; if (c.k.indexOf(k) === 0) a.push(c); else if (b.length < 8 && c.k.indexOf(' ' + k) > -1) b.push(c); }
    return a.concat(b).slice(0, 8).map(function (c) { return { c: c, z: c.z.length === 1 ? c.z[0] : '' }; });
  }
  function cuSugZip(q) {
    q = String(q || '').replace(/\D/g, ''); if (!CAPS) return [];
    var cc = capCity(), out = [];
    if (cc && cc.z.length > 1) {                                         // citta' gia' scelta con piu' CAP: mostra i suoi
      cc.z.forEach(function (z) { if (out.length < 8 && z.indexOf(q) === 0) out.push({ c: cc, z: z }); });
      if (out.length) return out;
    }
    if (q.length < 3) return [];
    CAPS.forEach(function (c) { c.z.forEach(function (z) { if (z.indexOf(q) === 0) out.push({ c: c, z: z }); }); });
    return out.sort(function (x, y) { return x.z < y.z ? -1 : x.z > y.z ? 1 : x.c.n.localeCompare(y.c.n, 'it'); }).slice(0, 8);
  }
  function cuShow(list, mode) {
    cuSug = list; cuMode = mode; var u = $('#cusug'); if (!u) return;
    u.innerHTML = list.map(function (s, i) {
      var c = s.c, more = c.z.length > 3 ? c.z.slice(0, 3).join(', ') + '…' : c.z.join(', ');
      return '<li><button type="button" class="pk-sug-b" data-cus="' + i + '">' + (mode === 'zip' ? esc(s.z) + ' <span>· ' + esc(c.n) + ' (' + esc(c.p) + ')</span>' : esc(c.n) + ' <span>(' + esc(c.p) + ') ' + esc(more) + '</span>') + '</button></li>';
    }).join('');
  }
  function cuSet(id, v) { var el = $('#cu_' + id), m = $('#fe_' + id); if (el) { el.value = v; el.classList.remove('bad'); } if (m) m.textContent = ''; cust[id] = v; }
  function cuPick(s) {
    cuSet('city', s.c.n); cuSet('prov', s.c.p);
    if (s.z) { cuSet('zip', s.z); cuShow([], ''); }
    else { if (s.c.z.indexOf(String(cust.zip || '')) < 0) cuSet('zip', ''); save(CUST_KEY, cust); cuShow(cuSugZip(''), 'zip'); var z = $('#cu_zip'); if (z) z.focus(); return; }
    save(CUST_KEY, cust);
  }
  function cuZipTyped() {
    var q = String(cust.zip || '').replace(/\D/g, '');
    if (q.length === 5) {                                                // CAP completo: se e' di un solo comune lo compila da solo
      var hit = CAPS.filter(function (c) { return c.z.indexOf(q) > -1; });
      if (hit.length === 1) { cuSet('city', hit[0].n); cuSet('prov', hit[0].p); save(CUST_KEY, cust); cuShow([], ''); return; }
      if (hit.length > 1) { var cc = capCity(); if (cc && cc.z.indexOf(q) > -1) { cuShow([], ''); return; } cuShow(hit.slice(0, 8).map(function (c) { return { c: c, z: q }; }), 'zip'); return; }
      cuShow([], ''); return;
    }
    cuShow(cuSugZip(q), 'zip');
  }
  $('#cartFoot').addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-cus]') : null; if (!b) return;
    var s = cuSug[+b.getAttribute('data-cus')]; if (s) cuPick(s);
  });
  $('#cartFoot').addEventListener('focusin', function (e) {
    var id = e.target.id || ''; if (id.indexOf('cu_') !== 0 || shipMethod === 'letterworld') return;
    capLoad();
    if (id !== 'cu_city' && id !== 'cu_zip') cuShow([], '');
  });
  $('#cartFoot').addEventListener('input', function (e) {
    if (!e.target.id || e.target.id.indexOf('cu_') !== 0) return;
    e.target.classList.remove('bad'); var fm = $('#fe_' + e.target.id.slice(3)); if (fm) fm.textContent = ''; custRead();
    if (shipMethod === 'letterworld') return;
    if (e.target.id === 'cu_city') capLoad(function () { cuShow(cuSugCity(cust.city), 'city'); });
    else if (e.target.id === 'cu_zip') capLoad(cuZipTyped);
    else if (e.target.id === 'cu_prov' && String(cust.prov || '').trim().length > 2) capLoad(provFix);   // nome intero dal telefono
  });
  $('#cartFoot').addEventListener('change', function (e) { if (e.target.id && e.target.id.indexOf('cu_') === 0) { e.target.classList.remove('bad'); custRead(); if (e.target.id === 'cu_prov' || e.target.id === 'cu_city') capLoad(provFix); } });


  // ---------- v71: aggiunta alla stessa spedizione (testi approvati dall'utente il 29/11) ----------
  // Codice ordine + email del primo ordine: spedizione gratis, stesso indirizzo, niente ordine minimo, 48 ore.
  var ADD_KEY = 'ssc_add', ADD_MS = 48 * 3600000, addOpen = false;
  var AD_T = {
    it: { q: 'Hai già ordinato? Aggiungi alla stessa spedizione', code: 'Codice ordine (es. BS-ETNA-GIGANTE-383)', email: 'Email usata nell’ordine', go: 'Collega', ok: 'Aggiunta a {c}: spedizione gratis, stesso indirizzo.', rm: 'Togli il collegamento',
      nf: 'Ordine non trovato, oppure l’email non è quella dell’ordine.', late: 'Questo ordine non si può più allungare: è già spedito o sono passate più di 48 ore.', room: 'Nella lettera non c’è più posto: togli qualcosa oppure fai un ordine nuovo.', poster: 'I manifesti non si possono aggiungere: fai un ordine a parte.' },
    en: { q: 'Already ordered? Add to the same shipment', code: 'Order code', email: 'Email used for the order', go: 'Link', ok: 'Added to {c}: free shipping, same address.', rm: 'Remove link',
      nf: 'Order not found, or the email doesn’t match the order.', late: 'This order can’t be extended anymore: it has shipped or more than 48 hours have passed.', room: 'There’s no more room in the letter: remove something or place a new order.', poster: 'Posters can’t be added: please place a separate order.' }
  };
  function ad(k, v) { var x = (AD_T[lang === 'en' ? 'en' : 'it'] || AD_T.it)[k] || k; if (v) for (var y in v) x = x.replace('{' + y + '}', v[y]); return x; }
  var addon = load(ADD_KEY, null);
  if (!addon || !addon.code || !(Date.now() - (addon.at || 0) < ADD_MS)) { addon = null; try { localStorage.removeItem(ADD_KEY); } catch (e) {} }
  function addProblem() {                                                // ritorna la chiave del testo d'errore, oppure ''
    if (!addon) return '';
    if (posterN()) return 'poster';
    if (isLetter(addon.m) && !letterFits(sumLoad(addon.load, cartLoad()))) return 'room';
    return '';
  }
  (function () {
    var st = document.createElement('style');
    st.textContent = '.addon{border:2px solid var(--ink);padding:10px;margin:0 0 12px}.addon summary{cursor:pointer;font-weight:700;font-size:.85rem}' +
      '.addon label{display:block;font-size:.72rem;font-weight:400;margin:8px 0 0}.addon input{display:block;width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:8px;border:2px solid var(--ink);background:var(--bg);color:var(--ink);border-radius:0;margin-top:2px}' +
      '.addon .btn{margin-top:10px}.addon .aerr{color:#c62828;font-size:.8rem;margin-top:6px}.addon .aerr:empty{display:none}.addon.on{background:var(--acid,#c6ff00);color:#000}.addon .arm{background:none;border:0;padding:0;margin-top:6px;font:inherit;font-size:.75rem;text-decoration:underline;cursor:pointer;color:inherit}';
    document.head.appendChild(st);
  })();
  function addHtml() {
    if (addon) {
      var pb = addProblem();
      return '<div class="addon on"><div style="font-weight:700;font-size:.85rem">' + esc(ad('ok', { c: addon.code })) + '</div>' +
        (pb ? '<div class="aerr" style="color:#c62828;font-weight:700">' + esc(ad(pb)) + '</div>' : '') +
        '<button type="button" class="arm" id="addRm">' + esc(ad('rm')) + '</button></div>';
    }
    return '<details class="addon" id="addBox"' + (addOpen ? ' open' : '') + '><summary>' + esc(ad('q')) + '</summary>' +
      '<label for="ad_code">' + esc(ad('code')) + '<input id="ad_code" autocomplete="off" autocapitalize="characters" spellcheck="false" value="' + esc(addOpen && $('#ad_code') ? $('#ad_code').value : '') + '"></label>' +
      '<label for="ad_email">' + esc(ad('email')) + '<input id="ad_email" type="email" autocomplete="email" value="' + esc(cust.email || '') + '"></label>' +
      '<button type="button" class="btn" id="addGo">' + esc(ad('go')) + '</button><div class="aerr" id="addErr" role="alert"></div></details>';
  }
  function addLink() {
    var c = ($('#ad_code').value || '').trim(), e = ($('#ad_email').value || '').trim(), b = $('#addGo'), er = $('#addErr');
    er.textContent = '';
    if (!c || !e) { er.textContent = ad('nf'); return; }
    if (!CFG.checkoutEndpoint) { er.textContent = t('e_unset'); return; }
    b.disabled = true; b.textContent = t('wait');
    fetch(CFG.checkoutEndpoint.replace(/\/+$/, '') + '/addon', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: c, email: e, lang: lang }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || !j.ok) { er.textContent = ad(j && j.ak && AD_T.it[j.ak] ? j.ak : 'nf'); b.disabled = false; b.textContent = ad('go'); return; }
        addon = { code: j.code, email: e, m: j.m, load: j.load || null, at: Date.now() }; save(ADD_KEY, addon); addOpen = false; renderCart();
      })
      .catch(function () { er.textContent = t('e_fail'); b.disabled = false; b.textContent = ad('go'); });
  }
  function addRefresh() {                                              // all'apertura del sito ricontrolla il collegamento (posto rimasto, 48 ore, spedito)
    if (!addon || !CFG.checkoutEndpoint) return;
    fetch(CFG.checkoutEndpoint.replace(/\/+$/, '') + '/addon', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: addon.code, email: addon.email, lang: lang }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j && j.ok) { addon.load = j.load || null; addon.m = j.m; save(ADD_KEY, addon); renderCart(); }
        else if (j && (j.ak === 'nf' || j.ak === 'late')) addUnlink();
      }).catch(function () {});
  }
  setTimeout(addRefresh, 0);
  function addUnlink() { addon = null; try { localStorage.removeItem(ADD_KEY); } catch (e) {} shipMethod = load(SHIP_KEY, 'inpost'); agreed2 = false; renderCart(); }

  function renderCart() {
    var n = count(), sub = subtotal();
    if (addon) shipMethod = addon.m === 'manifesti' ? 'inpost' : addon.m;   // aggiunta: la spedizione e' quella del primo ordine (non salvata)
    $('#cartCount').textContent = n; $('#tabCount').textContent = n; $('#tabTotal').textContent = money(sub + posterFee() + (posterN() === 1 ? 7.5 : 0));   // con i manifesti: 2 = 20 euro anche nella linguetta
    if (!addon && isLetter(shipMethod) && !letterOk(shipMethod) && !(onlyPosters() && shipMethod === 'letter')) { shipMethod = 'inpost'; agreed2 = false; save(SHIP_KEY, shipMethod); }
    if (onlyPosters() && isLetter(shipMethod)) shipMethod = 'inpost';   // solo manifesti: nessun metodo da scegliere (non salvato: torna quello di prima se aggiungi stickers)
    var lines = $('#cartLines'), foot = $('#cartFoot');
    var ce = $('#cartEmpty');                                                   // v79: "Svuota carrello" in alto nel carrello
    if (!ce) { ce = document.createElement('button'); ce.type = 'button'; ce.id = 'cartEmpty'; ce.className = 'cart-empty'; var hd = $('#drawer .dr-head'); if (hd) hd.insertBefore(ce, $('#closeCart')); ce.addEventListener('click', function () { if (!cart.length || !confirm(tx('cart_empty_q'))) return; cart = []; save(CART_KEY, cart); renderCart(); }); }
    ce.textContent = tx('cart_empty'); ce.hidden = !cart.length;
    if (!cart.length) { lines.innerHTML = '<p class="empty">' + esc(t('empty')) + '</p>'; foot.innerHTML = ''; return; }
    var pg = packGroups(), lastOf = {};
    cart.forEach(function (l, i) { if (pg[l.id + '|' + l.v]) lastOf[l.id + '|' + l.v] = i; });
    function prezzoRiga(l, i, o, gk) {                                   // stickers uguali scontati: prezzo barrato e prezzo giusto (v67)
      var g = pg[gk], pc = g ? packCents(g.p, g.u) : 0;
      if (!g || pc >= g.list) return money(o.price * l.q);
      if (lastOf[gk] !== i) return '<s style="opacity:.55">' + money(o.price * l.q) + '</s>';
      return '<s style="opacity:.55">' + money(g.list / 100) + '</s><br>' + money(pc / 100);
    }
    lines.innerHTML = cart.map(function (l, i) {
      var p = byId[l.id], o = p.options[l.o], gk = l.id + '|' + l.v, more = lastOf[gk] === i ? packMore(pg[gk]) : 0;
      var sub2 = [vlabel(p, l.v), p.options.length > 1 ? olabel(p, l.o) : '', preOf(p, l.v) ? tx('pre') + ' · ' + tx('pre_s', { x: preOf(p, l.v) }) : ''].filter(Boolean).join(' · ');
      return '<div class="line' + (isOff(p, l.v) ? ' soldout-line' : '') + '" data-i="' + i + '"><div class="th"><img alt=""></div>' +
        '<div><div class="nm">' + esc(pname(p)) + '</div>' + (sub2 ? '<div class="vr">' + esc(sub2) + '</div>' : '') +
        '<div class="qty"><button type="button" data-d="-1" aria-label="-">−</button><span>' + l.q + '</span><button type="button" data-d="1" aria-label="+">+</button></div>' +
        (more ? '<div class="vr" style="color:var(--acid-ink)">' + esc(pkt('more', { x: more })) + '</div>' : '') + '</div>' +
        '<div class="pr">' + prezzoRiga(l, i, o, gk) + '<button type="button" class="rm" data-rm="1">' + esc(t('remove')) + '</button></div></div>';
    }).join('');
    $$('.line', lines).forEach(function (row) {
      var i = +row.getAttribute('data-i');
      setThumb($('.th img', row), sources(byId[cart[i].id], cart[i].v));
      $$('[data-d]', row).forEach(function (b) { b.addEventListener('click', function () {
        var d = +b.getAttribute('data-d'), line = cart[i];
        function go() { var k = cart.indexOf(line); if (k < 0) return; cart[k].q += d; if (cart[k].q <= 0) cart.splice(k, 1); else if (cart[k].q > 99) cart[k].q = 99; save(CART_KEY, cart); renderCart(); }
        if (d > 0) { var nx = cartCopy(); nx[i].q += d; checkStock(nx, go); } else go();   // il + chiede al magazzino, il - no
      }); });
      $('[data-rm]', row).addEventListener('click', function () { cart.splice(i, 1); save(CART_KEY, cart); renderCart(); });
    });
    var S = C.config.shipping, lokIT = letterOk('letter'), lokW = letterOk('letterworld'), free = C.config.freeShippingFrom, min = C.config.minOrder;
    var pdisc = packDisc(), gsub = goodsSub(), oP = onlyPosters(), pN = posterN(), fee = posterFee(), enpa = enpaEur();
    var due = pN === 1 ? byId[cart.filter(isPoster)[0].id].options[0].price : 0;   // 1 solo manifesto: il 2° e' gia' nel prezzo (2 = 20 euro)
    var cost = shipCost(gsub), tot = sub + cost + fee + due;
    function m(id, name, price, small, off) {
      return '<label class="' + (off ? 'off' : '') + '"><input type="radio" name="ship" value="' + id + '"' + (shipMethod === id ? ' checked' : '') + (off ? ' disabled' : '') + '><span>' + esc(name) + ' – ' + money(price) + (small ? '<small>' + esc(small) + '</small>' : '') + '</span></label>';
    }
    var inpostP = gsub >= free ? 0 : S.inpost.price, brtP = gsub >= free ? 0 : S.brt.price;
    var bar = !oP && !isLetter(shipMethod) ? '<div class="bar"><i style="width:' + Math.min(100, gsub / free * 100) + '%"></i></div><div class="hint">' + (gsub >= free ? esc(t('gotfree')) : esc(t('left', { x: money(free - gsub) }))) + '</div>' : '';
    var aPb = addProblem(), lowMin = !addon && gsub > 0 && gsub < min, blocked = lowMin || (!addon && pN === 1) || !!aPb;   // ordine minimo: solo stickers e oggetti, non i manifesti
    foot.innerHTML = addHtml() +
      (addon ? '' : oP ? '<div class="hint" style="color:var(--ink)">' + esc(mf('only')) + '</div>' :
      '<div class="hint" style="color:var(--ink)">' + esc(t('ship_h')) + '</div><div class="ship">' +
        m('inpost', t('m_inpost'), inpostP, t('m_inpost_s')) +
        m('brt', t('m_brt'), brtP, t('m_brt_s')) +
        m('letter', t('m_letter'), S.letter.price, lokIT ? t('m_letter_s') : t('m_letter_off'), !lokIT) +
        m('letterworld', t('m_world'), letterCfg('letterworld').price, lokW ? t('m_world_s') : (pN ? mf('noworld') : t('m_world_off')), !lokW) +
      '</div>' + (shipMethod === 'inpost' ? '<div class="pick" id="pick"></div>' : '') + bar) +
      (pdisc > 0 ? '<div class="sum"><span>' + esc(pkt('disc')) + '</span><span>−' + money(pdisc) + '</span></div>' : '') +
      '<div class="sum"><span>' + esc(t('subtotal')) + '</span><span>' + money(sub) + '</span></div>' +
      (oP && !addon ? '' : '<div class="sum"><span>' + esc(t('shipping')) + '</span><span>' + (cost === 0 ? esc(t('free')) : money(cost)) + '</span></div>') +
      (due ? '<div class="sum"><span>' + esc(mf('due')) + '</span><span>' + money(due) + '</span></div>' : '') +
      (fee ? '<div class="sum"><span>' + esc(mf('fee')) + '</span><span>' + money(fee) + '</span></div>' : '') +
      '<div class="sum tot"><span>' + esc(t('total')) + '</span><span>' + money(tot) + '</span></div>' +
      (pN === 1 && !addon ? '<div class="hint" style="color:#d40000;font-weight:700">' + esc(mf('min')) + '</div>' : '') +
      (enpa > 0 ? '<div class="hint">' + esc(mf('enpa', { x: money(enpa) })) + '</div>' : '') +
      (lowMin ? '<div class="hint">' + esc(pN ? mf('minp', { x: money(min) }) : t('min', { x: money(min) })) + '</div>' : '') +
      (addon ? '' : custHtml()) +
      '<label class="terms"><input type="checkbox" id="agree"' + (agreed ? ' checked' : '') + '><span>' + tc('read') + '</span></label>' +
      '<label class="terms"><input type="checkbox" id="agree2"' + (agreed2 ? ' checked' : '') + '><span>' + tc(isLetter(shipMethod) ? 'und_letter' : 'und') + '</span></label>' +
      '<button type="button" class="btn" id="payBtn"' + (blocked ? ' disabled' : '') + '>' + esc(t('pay')) + '</button><div class="err" id="err" role="alert"></div>';
    $$('input[name=ship]', foot).forEach(function (r) { r.addEventListener('change', function () { shipMethod = r.value; agreed2 = false; save(SHIP_KEY, shipMethod); renderCart(); }); });
    $('#agree').addEventListener('change', function (e) { agreed = e.target.checked; });
    $('#agree2').addEventListener('change', function (e) { agreed2 = e.target.checked; });
    $('#payBtn').addEventListener('click', function () { var fm = $('#custF'); if (fm && fm.requestSubmit) fm.requestSubmit(); else checkout(); });
    var cf = $('#custF'); if (cf) cf.addEventListener('submit', function (e) { e.preventDefault(); checkout(); }); if (!addon && !oP && shipMethod === 'inpost') renderPick();
    var ab = $('#addBox'); if (ab) ab.addEventListener('toggle', function () { addOpen = ab.open; });
    var ag = $('#addGo'); if (ag) ag.addEventListener('click', addLink);
    $$('#ad_code,#ad_email', foot).forEach(function (x) { x.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); addLink(); } }); });
    var ar = $('#addRm'); if (ar) ar.addEventListener('click', addUnlink);
  }

  function checkout() {
    if (shopClosed()) { toast(tx('closed_cart')); return; }
    if (cart.some(function (l) { return isOff(byId[l.id], l.v); })) { toast(tx('cart_off')); return; }
    var err = $('#err'), btn = $('#payBtn'); err.textContent = '';
    var aPb = addProblem(); if (aPb) { err.textContent = ad(aPb); pkSmack(); return; }
    if (!addon && posterN() === 1) { err.textContent = mf('min'); pkSmack(); return; }
    if (!addon && !onlyPosters() && shipMethod === 'inpost' && !pickup) { err.textContent = pk('e_pick'); pickOpen = true; renderPick(); pkSmack(); var pkb = $('#pick'); if (pkb && pkb.scrollIntoView) pkb.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
    if (!addon) { custRead(); provFix(); phoneNorm(); }
    var ce = addon ? null : custCheck();
    if (ce) { err.textContent = cu(ce[1]); fieldShow(ce[0], ce[1]); pkSmack(); var bf = $('#cu_' + ce[0]); if (bf) { bf.classList.add('bad'); if (bf.scrollIntoView) bf.scrollIntoView({ block: 'center', behavior: 'smooth' }); try { bf.focus({ preventScroll: true }); } catch (x) {} } return; }
    if (!$('#agree').checked) { err.textContent = tc('e1'); pkSmack(); return; }
    if (!$('#agree2').checked) { err.textContent = tc('e2'); pkSmack(); return; }
    if (!CFG.checkoutEndpoint) { err.textContent = t('e_unset'); return; }
    if (!checkout.pronto) {                                              // v70: prima di pagare rimette il carrello in regola col magazzino
      btn.disabled = true;
      var ep0 = CFG.checkoutEndpoint.replace(/\/+$/, ''), via = function () { checkout.pronto = true; try { checkout(); } finally { checkout.pronto = false; } };
      fetch(ep0 + '/check', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: cartCopy() }) })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (j && j.ok === false) {
            var fx = fixCart(j), m = (fx ? fx + ': ' : '') + (j.avail > 0 ? tx('only', { n: j.avail }) : tx('soldout'));
            var b2 = $('#payBtn'), e2 = $('#err'); if (b2) b2.disabled = false; if (e2) e2.textContent = m; toast(m);
            return;
          }
          via();
        })
        .catch(via);
      return;
    }
    btn.disabled = true; btn.textContent = t('wait');
    fetch(CFG.checkoutEndpoint, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(addon ? { items: cart.map(function (l) { return { id: l.id, v: l.v, o: l.o, q: l.q }; }), shipping: addon.m, lang: lang, consent: { read: true, understood: true, v: TERMS_V }, addto: { code: addon.code, email: addon.email } }
        : { items: cart.map(function (l) { return { id: l.id, v: l.v, o: l.o, q: l.q }; }), shipping: shipSend(), lang: lang, consent: { read: true, understood: true, v: TERMS_V }, pickup: onlyPosters() ? null : pickPayload(), cust: custPayload() })
    }).then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.url) { var x = new Error(j.error || 'err'); if (j && j.ak && AD_T.it[j.ak]) x.ak = j.ak; throw x; } return j; }); })
      .then(function (j) { window.location.href = j.url; })
      .catch(function (e) {
        if (e && e.ak) { if (e.ak === 'nf' || e.ak === 'late') addUnlink(); else renderCart(); var e3 = $('#err'); if (e3) e3.textContent = ad(e.ak); return; }   // v71: errori dell'aggiunta, testi approvati
        err.textContent = t('e_fail') + (e && e.message && e.message !== 'err' ? ' (' + e.message + ')' : ''); btn.disabled = false; btn.textContent = t('pay'); loadStatus(); });   // dopo un errore rilegge lo stato (terminati, vacanza)
  }

  // ---------- drawer / toast ----------
  function openCart() { $('#drawer').classList.add('open'); $('#veil').classList.add('open'); $('#drawer').setAttribute('aria-hidden', 'false'); }
  function closeCart() { $('#drawer').classList.remove('open'); $('#veil').classList.remove('open'); $('#drawer').setAttribute('aria-hidden', 'true'); }
  var toastT; function toast(msg) { var el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('show'); }, 1400); }
  $('#cartTab').addEventListener('click', openCart); $('#cartBtn').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart); $('#veil').addEventListener('click', closeCart);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeCart(); });
  $$('.lang button').forEach(function (b) { b.addEventListener('click', function () { lang = b.getAttribute('data-lang'); try { localStorage.setItem(LANG_KEY, lang); } catch (e) {} applyLang(); banner(); renderShop(); renderCart(); }); });
  // carrello sempre uguale a quello salvato: dopo il pagamento grazie.html lo svuota, ma Firefox/Safari
  // tornando indietro (o in un'altra scheda) mostrano la pagina vecchia con il carrello in memoria
  function syncCart() { var c = load(CART_KEY, []); if (JSON.stringify(c) !== JSON.stringify(cart)) { cart = c; renderCart(); } }
  window.addEventListener('pageshow', function (e) { if (e.persisted) { cart = load(CART_KEY, []); renderCart(); } });   // pagina ripresa dalla memoria: rilegge e rimette a posto il pulsante Paga
  window.addEventListener('storage', function (e) { if (e.key === CART_KEY) syncCart(); });                                 // carrello cambiato in un'altra scheda
  document.addEventListener('visibilitychange', function () { if (!document.hidden) syncCart(); });

  // ---------- comparsa / scomparsa allo scroll ----------
  var io = null;
  function observe(root) {
    var els = $$('.rv', root === document ? document : root);
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    if (!io) io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var el = en.target;
        if (en.isIntersecting) { el.classList.add('in'); el.classList.remove('in-out'); }
        else if (el.classList.contains('rv-out')) el.classList.remove('in');   // titoli: svaniscono quando escono
      });
    }, { threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
  }

  // ---------- scia del cursore ----------
  function trail() {
    var cv = $('#trail');
    if (!window.matchMedia || !matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) { cv.style.display = 'none'; return; }
    var ctx = cv.getContext('2d'), pts = [], W, H;
    function size() { W = cv.width = window.innerWidth; H = cv.height = window.innerHeight; }
    size(); window.addEventListener('resize', size);
    var last = 0;
    window.addEventListener('pointermove', function (e) { var n = performance.now(); if (n - last < 16) return; last = n; pts.push({ x: e.clientX, y: e.clientY, a: 1 }); if (pts.length > 40) pts.shift(); });
    (function loop() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i]; p.a -= 0.035;
        if (p.a > 0) { var s = 4 + p.a * 8; ctx.fillStyle = 'rgba(182,255,0,' + (p.a * 0.55).toFixed(3) + ')'; ctx.fillRect(Math.round(p.x - s / 2), Math.round(p.y - s / 2), s, s); }
      }
      pts = pts.filter(function (p) { return p.a > 0; });
      requestAnimationFrame(loop);
    })();
  }

  // ---------- logo / foto opzionali ----------
  function optionalImages() {
    var im = new Image();
    im.onload = function () { $('#logoText').innerHTML = ''; var i = document.createElement('img'); i.src = 'img/logo.png'; i.alt = 'Sticker Spam Society'; $('#logoText').appendChild(i); };
    im.src = 'img/logo.png';
    var ab = $('#aboutImg'), a2 = new Image();
    a2.onload = function () { ab.hidden = false; }; a2.src = 'img/chi-siamo.jpg';
  }

  // ---------- avvio ----------
  applyLang(); renderShop(); renderCart(); trail(); optionalImages(); observe(document);
})();
/* Logo animato hero: inserisce il disegno e il filtro liquido */
(function () {
  function init() {
    var h = document.querySelector('.hero');
    if (!h || document.querySelector('.hero-art')) return;
    var d = document.createElement('div');
    d.className = 'hero-art'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = '<i></i>';
    h.insertBefore(d, h.firstChild);
    var s = document.createElement('div');
    s.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    s.innerHTML = '<svg width="0" height="0" aria-hidden="true"><filter id="ssc-liquid" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.010 0.014" numOctaves="2" seed="4" result="n"><animate attributeName="baseFrequency" dur="12s" values="0.010 0.014;0.018 0.009;0.010 0.014" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="40" xChannelSelector="R" yChannelSelector="G"/></filter></svg>';
    document.body.appendChild(s);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
/* Tubi 3D ordinati: vista isometrica fissa, zone libere attorno a testo e raptor */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function init() {
    var hero = document.querySelector('.hero');
    if (!hero || hero.querySelector('.hero-pipes')) return;
    var cv = document.createElement('canvas');
    cv.className = 'hero-pipes'; cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:.8';
    hero.insertBefore(cv, hero.firstChild);
    var mk = document.createElement('canvas'), mx = mk.getContext('2d');
    var ctx = cv.getContext('2d'), W = 0, H = 0, S = 36, running = false, visible = true;
    var AY = 0.785, AX = 0.5, CAM = 70, STEPF = 3, TICK = 1000 / 60, BND = [8, 6, 8], pipes = [], last = 0, acc = 0, frames = 0;
    var cy = Math.cos(AY), sy = Math.sin(AY), cx = Math.cos(AX), sx = Math.sin(AX);
    var DIRS = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
    var PAL = [['#2f6a00','#b6ff00','#f2ffc2'],['#2f6a00','#b6ff00','#f2ffc2'],['#3f7a00','#7acc00','#e6ff8a'],['#244d00','#5aa000','#c8f060']];
    function rnd(n) { return Math.floor(Math.random() * n); }
    function same(a, b) { return a[0] === b[0] && a[1] === b[1] && a[2] === b[2]; }
    function proj(p) {
      var x1 = p[0] * cy + p[2] * sy, z1 = -p[0] * sy + p[2] * cy;
      var y2 = p[1] * cx - z1 * sx, z2 = p[1] * sx + z1 * cx, s = CAM / (CAM + z2);
      return [W * 0.5 + x1 * S * s, H * 0.5 - y2 * S * s, z2, s];
    }
    /* zone vietate: righe di testo, bottoni e raptor, con sfumatura */
    function buildMask() {
      var hr = hero.getBoundingClientRect(), pad = 26, off = W + 400, rects = [];
      function add(r) { if (r.width > 2 && r.height > 2) rects.push([r.left - hr.left - pad, r.top - hr.top - pad, r.width + pad * 2, r.height + pad * 2]); }
      var els = hero.querySelectorAll('.hero-in h1, .hero-in p, .hero-in blockquote, .hero-in .btn, .hero-in a, .hero-in button');
      for (var i = 0; i < els.length; i++) {
        var e = els[i];
        if (e.tagName === 'A' || e.tagName === 'BUTTON' || (e.className + '').indexOf('btn') > -1) { add(e.getBoundingClientRect()); continue; }
        var rg = document.createRange(); rg.selectNodeContents(e);
        var rs = rg.getClientRects(); for (var k = 0; k < rs.length; k++) add(rs[k]);
      }
      var art = hero.querySelector('.hero-art'); if (art) { var ar = art.getBoundingClientRect(); rects.push([ar.left - hr.left - 40, ar.top - hr.top - 40, ar.width + 80, ar.height + 80]); }
      zones = rects;                                                    // v107: zone tenute anche in memoria
      mx.clearRect(0, 0, W, H);
      mx.save(); mx.shadowColor = '#000'; mx.shadowBlur = 44; mx.shadowOffsetX = off; mx.fillStyle = '#000';
      for (var j = 0; j < rects.length; j++) { var q = rects[j]; mx.fillRect(q[0] - off, q[1], q[2], q[3]); mx.fillRect(q[0] - off, q[1], q[2], q[3]); }
      mx.restore();
    }
    function resize() {
      var r = hero.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mk.width = W; mk.height = H;
      S = Math.max(22, Math.min(40, W / 34));
      BND = [Math.min(18, Math.ceil(W / (2.83 * S))), Math.min(10, Math.ceil(H / (1.8 * S))), Math.min(18, Math.ceil(W / (2.83 * S)))];
      buildMask();
    }
    // v107: quanto e' libero un punto, calcolato dalle zone (distanza dalla zona piu' vicina, sfumata su 44 px come l'ombra)
    // e non piu' rileggendo i pixel del canvas: LibreWolf/Brave/Tor falsano la lettura e i tubi finivano sopra le scritte
    var zones = [];
    function freeness(pt) {
      var q = proj(pt); if (q[0] < 0 || q[0] > W || q[1] < 0 || q[1] > H) return -1;
      var dmin = 1e9;
      for (var i = 0; i < zones.length; i++) {
        var z = zones[i], ddx = Math.max(z[0] - q[0], 0, q[0] - (z[0] + z[2])), ddy = Math.max(z[1] - q[1], 0, q[1] - (z[1] + z[3]));
        var d = Math.sqrt(ddx * ddx + ddy * ddy); if (d < dmin) dmin = d;
      }
      return Math.round(255 * Math.min(1, dmin / 44));
    }
    function newPipe(delay) {
      var best = null, bf = -2;
      for (var i = 0; i < 24; i++) {
        var p = [rnd(2*BND[0]+1)-BND[0], rnd(2*BND[1]+1)-BND[1], rnd(2*BND[2]+1)-BND[2]], f = freeness(p);
        if (f > bf) { bf = f; best = p; }
      }
      return { p: best, d: null, t: 0, n: 0, max: 14 + rnd(14), pal: PAL[rnd(PAL.length)], w: 0.24,
               segs: [], balls: [best.slice()], phase: 'wait', timer: delay || 1, alpha: 1 };
    }
    function pickDir(pp) {
      var ok = [];
      for (var i = 0; i < 6; i++) {
        var d = DIRS[i];
        if (pp.d && d[0] === -pp.d[0] && d[1] === -pp.d[1] && d[2] === -pp.d[2]) continue;
        if (Math.abs(pp.p[0]+d[0]) > BND[0] || Math.abs(pp.p[1]+d[1]) > BND[1] || Math.abs(pp.p[2]+d[2]) > BND[2]) continue;
        ok.push(d);
      }
      if (!ok.length) return null;
      if (pp.d && Math.random() > 0.18) for (var j = 0; j < ok.length; j++) if (same(ok[j], pp.d)) return ok[j];
      return ok[rnd(ok.length)];
    }
    function update(pp, i) {
      if (pp.phase === 'wait') { if (--pp.timer <= 0) pp.phase = 'grow'; return; }
      if (pp.phase === 'hold') { if (--pp.timer <= 0) pp.phase = 'fade'; return; }
      if (pp.phase === 'fade') { pp.alpha -= 0.04; if (pp.alpha <= 0) pipes[i] = newPipe(10 + rnd(40)); return; }
      if (!pp.d) { pp.d = pickDir(pp); pp.t = 0; if (!pp.d) { pp.phase = 'hold'; pp.timer = 20; return; } }
      pp.t++;
      if (pp.t >= STEPF) {
        var a = pp.p, b = [a[0]+pp.d[0], a[1]+pp.d[1], a[2]+pp.d[2]];
        pp.segs.push([a, b]); pp.p = b; pp.n++;
        var nd = pickDir(pp);
        if (pp.n >= pp.max || !nd) { pp.balls.push(b.slice()); pp.phase = 'hold'; pp.timer = 40 + rnd(40); pp.d = null; return; }
        if (!same(nd, pp.d)) pp.balls.push(b.slice());
        pp.d = nd; pp.t = 0;
      }
    }
    function strokeSeg(A, Bp, pp, pass) {
      var w = pp.w * S * (A[3] + Bp[3]) * 0.5, o = w * 0.22, dx = pass === 2 ? -o : 0;
      ctx.strokeStyle = pp.pal[pass]; ctx.lineWidth = w * [1.8, 1.25, 0.4][pass];
      ctx.beginPath(); ctx.moveTo(A[0] + dx, A[1] + dx); ctx.lineTo(Bp[0] + dx, Bp[1] + dx); ctx.stroke();
    }
    function drawBall(pt, pp) {
      var c = pt, r = pp.w * S * c[3] * 1.15;
      var g = ctx.createRadialGradient(c[0]-r*0.35, c[1]-r*0.35, r*0.08, c[0], c[1], r);
      g.addColorStop(0, pp.pal[2]); g.addColorStop(0.45, pp.pal[1]); g.addColorStop(1, pp.pal[0]);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, 6.2832); ctx.fill();
    }
    function loop(ts) {
      if (!running) return;
      if (!last) last = ts;
      acc += Math.min(ts - last, 100); last = ts;
      while (acc >= TICK) { for (var i = 0; i < pipes.length; i++) update(pipes[i], i); acc -= TICK; if (++frames % 90 === 0) buildMask(); }
      ctx.clearRect(0, 0, W, H);
      var list = [];
      for (var i2 = 0; i2 < pipes.length; i2++) {
        var pp = pipes[i2];
        if (pp.phase === 'wait') continue;
        var sg = [], zs = 0;
        for (var k = 0; k < pp.segs.length; k++) { var A = proj(pp.segs[k][0]), Bp = proj(pp.segs[k][1]); sg.push([A, Bp]); zs += A[2]; }
        if (pp.d && pp.phase === 'grow') {
          var f = pp.t / STEPF; sg.push([proj(pp.p), proj([pp.p[0]+pp.d[0]*f, pp.p[1]+pp.d[1]*f, pp.p[2]+pp.d[2]*f])]);
        }
        var bl = []; for (var j = 0; j < pp.balls.length; j++) bl.push(proj(pp.balls[j]));
        list.push({ pp: pp, sg: sg, bl: bl, z: sg.length ? zs / Math.max(1, pp.segs.length) : 0 });
      }
      list.sort(function (a, b) { return b.z - a.z; });
      ctx.lineCap = 'round';
      for (var m = 0; m < list.length; m++) {
        var L = list[m]; ctx.globalAlpha = Math.max(0, L.pp.alpha);
        for (var pass = 0; pass < 3; pass++) for (var n = 0; n < L.sg.length; n++) strokeSeg(L.sg[n][0], L.sg[n][1], L.pp, pass);
        for (var q = 0; q < L.bl.length; q++) drawBall(L.bl[q], L.pp);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'destination-out'; ctx.drawImage(mk, 0, 0, W, H); ctx.globalCompositeOperation = 'source-over';
      requestAnimationFrame(loop);
    }
    function start() { if (!running && visible && !document.hidden) { running = true; last = 0; requestAnimationFrame(loop); } }
    function stop() { running = false; }
    function setup() {
      resize(); pipes = [];
      var count = W < 700 ? 2 : 4;
      for (var i = 0; i < count; i++) pipes.push(newPipe(1 + i * 25));
    }
    setup();
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(setup, 200); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildMask);
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; visible ? start() : stop(); }).observe(hero);
    start();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
