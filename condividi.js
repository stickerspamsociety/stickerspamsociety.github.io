/* condividi.js (v2, 11/12/2026) - pulsante "Condividi" su ogni prodotto del menu.
   v2: SOLO SUL TELEFONO il pulsante apre due scelte: "Link" (come prima) e "📸 Instagram": il telefono disegna
   un'immagine 1080x1920 (formato Storia) con foto, nome, prezzo, "Trovato nel menù di Sticker Spam" e il sito,
   e apre la condivisione del telefono (si sceglie Instagram). Niente server, niente account. Testi approvati l'11/12/2026.
   Sul computer resta tutto come nella v1 (solo link).
   Telefono: si apre il menu di condivisione (WhatsApp, Instagram, Telegram...). Computer: frase + link copiati.
   Frase approvata l'11/12/2026: "Hey! Guarda cosa ho trovato nel menù di Sticker Spam" (EN: "Hey! Look what I found on the Sticker Spam menu").
   Il link e' il sito con ?p=<codice prodotto>: chi lo apre arriva su quel prodotto, evidenziato per qualche secondo.
   Non tocca carrello, prezzi, magazzino. Per toglierlo: togliere la riga <script src="condividi.js..."> da index.html. */
(function () {
  'use strict';
  var TXT = { it: { b: 'Condividi', m: 'Hey! Guarda cosa ho trovato nel menù di Sticker Spam', ok: 'Link copiato', l: 'Link', ig: '📸 Instagram', top: 'Trovato nel menù di Sticker Spam' }, en: { b: 'Share', m: 'Hey! Look what I found on the Sticker Spam menu', ok: 'Link copied', l: 'Link', ig: '📸 Instagram', top: 'Found on the Sticker Spam menu' } };
  var SITE = 'stickerspamsociety.github.io';
  function L() { return TXT[(document.documentElement.lang || 'it').slice(0, 2) === 'en' ? 'en' : 'it']; }
  var css = '.shr{position:absolute;top:8px;right:8px;z-index:3;background:var(--bg,#fff);color:var(--ink,#000);border:2px solid var(--ink,#000);font:inherit;font-size:.68rem;text-transform:uppercase;letter-spacing:.04em;padding:3px 7px;cursor:pointer;opacity:.9}' +
    '.shr:hover{background:var(--acid,#b6ff00);opacity:1}.term-grid .shr{display:none}' +
    '.shm{position:absolute;top:40px;right:8px;z-index:4;display:flex;flex-direction:column;gap:6px;background:var(--bg,#fff);border:2px solid var(--ink,#000);padding:6px}' +
    '.shm button{font:inherit;font-size:.8rem;border:2px solid var(--ink,#000);background:var(--bg,#fff);color:var(--ink,#000);padding:8px 12px;cursor:pointer;text-align:left;white-space:nowrap}' +
    '.shm button.ig{background:var(--acid,#b6ff00)}.shm button[disabled]{opacity:.5}' +
    '.card.shared-hit{outline:4px solid var(--acid,#b6ff00);outline-offset:3px;animation:shrp 1s 3}@keyframes shrp{50%{outline-color:transparent}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function toast(t) { var el = document.getElementById('toast'); if (!el) return; el.textContent = t; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('show'); }, 2200); }
  function linkOf(id) { return location.origin + location.pathname + '?p=' + encodeURIComponent(id); }
  function shareLink(card) {
    var id = card.getAttribute('data-id'), h = card.querySelector('h3'), url = linkOf(id), msg = L().m;
    if (navigator.share) { navigator.share({ title: h ? h.textContent : 'Sticker Spam Society', text: msg, url: url }).catch(function () {}); return; }
    var all = msg + '\n' + url;
    function done() { toast(L().ok); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(all).then(done).catch(function () { window.prompt('', all); });
    else window.prompt('', all);
  }
  // ---- v2: Instagram solo da telefono ----
  function isPhone() {
    var touch = (window.matchMedia && matchMedia('(pointer:coarse)').matches) || navigator.maxTouchPoints > 1;
    return touch && Math.min(screen.width, screen.height) < 820;
  }
  function canFiles() {
    try { return !!(navigator.canShare && navigator.canShare({ files: [new File([new Blob(['x'], { type: 'image/png' })], 'x.png', { type: 'image/png' })] })); } catch (e) { return false; }
  }
  function wrap(ctx, text, maxW) {                                       // parole su piu' righe
    var w = String(text).split(/\s+/), lines = [], cur = '';
    w.forEach(function (x) { var t = cur ? cur + ' ' + x : x; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = x; } else cur = t; });
    if (cur) lines.push(cur); return lines;
  }
  function drawStory(card) {
    return new Promise(function (ok, ko) {
      var W = 1080, H = 1920, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      var c = cv.getContext('2d'), F = '"SSC Display", "Futura", "Century Gothic", sans-serif';
      var name = (card.querySelector('h3') || {}).textContent || '', pr = (card.querySelector('.price') || {}).textContent || '';
      var src = (card.querySelector('.ph img') || {}).currentSrc || (card.querySelector('.ph img') || {}).src || '';
      function paint(im) {
        c.fillStyle = '#fefefe'; c.fillRect(0, 0, W, H);
        c.fillStyle = '#0b0b0b'; c.fillRect(0, 0, W, 24); c.fillRect(0, H - 24, W, 24); c.fillRect(0, 0, 24, H); c.fillRect(W - 24, 0, 24, H);
        c.textAlign = 'center'; c.textBaseline = 'alphabetic';
        c.font = 'italic 700 58px ' + F; var tl = wrap(c, L().top, W - 160), ty = 190;
        tl.forEach(function (l) { var tw = c.measureText(l).width; c.fillStyle = '#b6ff00'; c.fillRect((W - tw) / 2 - 18, ty - 54, tw + 36, 72); c.fillStyle = '#0b0b0b'; c.fillText(l, W / 2, ty); ty += 84; });
        var box = { x: 90, y: ty + 30, w: W - 180, h: 1040 };
        c.strokeStyle = '#0b0b0b'; c.lineWidth = 10; c.strokeRect(box.x, box.y, box.w, box.h);
        if (im && im.naturalWidth) {
          var s = Math.min((box.w - 60) / im.naturalWidth, (box.h - 60) / im.naturalHeight), iw = im.naturalWidth * s, ih = im.naturalHeight * s;
          c.drawImage(im, box.x + (box.w - iw) / 2, box.y + (box.h - ih) / 2, iw, ih);
        }
        var y = box.y + box.h + 120;
        c.fillStyle = '#0b0b0b'; c.font = 'italic 700 76px ' + F;
        wrap(c, name, W - 160).slice(0, 2).forEach(function (l) { c.fillText(l, W / 2, y); y += 90; });
        if (pr) { c.font = 'italic 700 64px ' + F; var pw = c.measureText(pr).width; c.fillStyle = '#b6ff00'; c.fillRect((W - pw) / 2 - 22, y - 8, pw + 44, 86); c.fillStyle = '#0b0b0b'; c.fillText(pr, W / 2, y + 58); }
        c.font = 'italic 700 50px ' + F; c.fillStyle = '#0b0b0b'; c.fillText(SITE, W / 2, H - 110);
        cv.toBlob(function (b) { b ? ok(b) : ko(new Error('immagine non creata')); }, 'image/jpeg', 0.92);
      }
      var fontReady = (document.fonts && document.fonts.load) ? document.fonts.load('italic 700 60px "SSC Display"').catch(function () {}) : Promise.resolve();
      fontReady.then(function () {
        if (!src) return paint(null);
        var im = new Image(); im.crossOrigin = 'anonymous';
        im.onload = function () { try { paint(im); } catch (e) { paint(null); } };
        im.onerror = function () { paint(null); };
        im.src = src;
      });
    });
  }
  function closeMenu() { var m = document.querySelector('.shm'); if (m) m.remove(); }
  function openMenu(card) {
    closeMenu();
    var ph = card.querySelector('.ph'), m = document.createElement('div'); m.className = 'shm';
    m.innerHTML = '<button type="button" class="lk">' + L().l + '</button><button type="button" class="ig" disabled>' + L().ig + '</button>';
    ph.appendChild(m);
    var file = null, id = card.getAttribute('data-id');
    // l'immagine si prepara subito: cosi' il tocco su Instagram apre la condivisione senza attese (il telefono lo richiede)
    drawStory(card).then(function (b) { file = new File([b], 'sticker-spam-' + id + '.jpg', { type: 'image/jpeg' }); var ig = m.querySelector('.ig'); if (ig) ig.disabled = false; }).catch(function () {});
    m.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      var b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('lk')) { closeMenu(); return shareLink(card); }
      if (b.classList.contains('ig') && file) {
        var data = { files: [file] };
        closeMenu();
        if (navigator.canShare && !navigator.canShare(data)) return shareLink(card);
        navigator.share(data).catch(function () {});
      }
    });
  }
  document.addEventListener('click', function (e) { if (!e.target.closest || (!e.target.closest('.shm') && !e.target.closest('.shr'))) closeMenu(); });
  function share(card) {
    if (isPhone() && canFiles()) return openMenu(card);
    shareLink(card);
  }
  function addButtons() {
    var cards = document.querySelectorAll('#shop article.card[data-id] .ph');
    Array.prototype.forEach.call(cards, function (ph) {
      var b = ph.querySelector('.shr');
      if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'shr'; ph.appendChild(b); }
      if (b.textContent !== L().b) { b.textContent = L().b; b.setAttribute('aria-label', L().b); }
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.shr'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var card = b.closest('article.card'); if (card) share(card);
  }, true);
  // arrivo da un link condiviso: porta al prodotto
  function goTo(id) {                                                      // il negozio si ridisegna dopo aver letto lo stato: si aspetta che stia fermo
    var sel = '#shop article.card[data-id="' + (window.CSS && CSS.escape ? CSS.escape(id) : id) + '"]', t0 = Date.now(), last = null, quiet = 0;
    (function look() {
      var c = document.querySelector(sel);
      if (c && c === last) quiet += 300; else quiet = 0;
      last = c;
      if (c && quiet >= 900) {
        c.scrollIntoView({ behavior: 'smooth', block: 'center' }); c.classList.add('shared-hit');
        setTimeout(function () { var c2 = document.querySelector(sel); if (c2 && c2 !== c) { c2.scrollIntoView({ block: 'center' }); c = c2; c.classList.add('shared-hit'); } }, 1200);
        setTimeout(function () { var c3 = document.querySelector(sel); if (c3) c3.classList.remove('shared-hit'); }, 4500);
        return;
      }
      if (Date.now() - t0 < 12000) setTimeout(look, 300);
    })();
  }
  var t = 0;
  function start() {
    var shop = document.getElementById('shop'); if (!shop) return;
    addButtons();
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(addButtons, 150); }).observe(shop, { childList: true, subtree: true });
    new MutationObserver(function () { addButtons(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    var m = /[?&]p=([a-z0-9-]{1,80})/.exec(location.search); if (m) goTo(decodeURIComponent(m[1]));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
