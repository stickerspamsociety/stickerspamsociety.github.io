/* condividi.js (v1, 11/12/2026) - pulsante "Condividi" su ogni prodotto del menu.
   Telefono: si apre il menu di condivisione (WhatsApp, Instagram, Telegram...). Computer: frase + link copiati.
   Frase approvata l'11/12/2026: "Hey! Guarda cosa ho trovato nel menù di Sticker Spam" (EN: "Hey! Look what I found on the Sticker Spam menu").
   Il link e' il sito con ?p=<codice prodotto>: chi lo apre arriva su quel prodotto, evidenziato per qualche secondo.
   Non tocca carrello, prezzi, magazzino. Per toglierlo: togliere la riga <script src="condividi.js..."> da index.html. */
(function () {
  'use strict';
  var TXT = { it: { b: 'Condividi', m: 'Hey! Guarda cosa ho trovato nel menù di Sticker Spam', ok: 'Link copiato' }, en: { b: 'Share', m: 'Hey! Look what I found on the Sticker Spam menu', ok: 'Link copied' } };
  function L() { return TXT[(document.documentElement.lang || 'it').slice(0, 2) === 'en' ? 'en' : 'it']; }
  var css = '.shr{position:absolute;top:8px;right:8px;z-index:3;background:var(--bg,#fff);color:var(--ink,#000);border:2px solid var(--ink,#000);font:inherit;font-size:.68rem;text-transform:uppercase;letter-spacing:.04em;padding:3px 7px;cursor:pointer;opacity:.9}' +
    '.shr:hover{background:var(--acid,#b6ff00);opacity:1}.term-grid .shr{display:none}' +
    '.card.shared-hit{outline:4px solid var(--acid,#b6ff00);outline-offset:3px;animation:shrp 1s 3}@keyframes shrp{50%{outline-color:transparent}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function toast(t) { var el = document.getElementById('toast'); if (!el) return; el.textContent = t; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('show'); }, 2200); }
  function linkOf(id) { return location.origin + location.pathname + '?p=' + encodeURIComponent(id); }
  function share(card) {
    var id = card.getAttribute('data-id'), h = card.querySelector('h3'), url = linkOf(id), msg = L().m;
    if (navigator.share) { navigator.share({ title: h ? h.textContent : 'Sticker Spam Society', text: msg, url: url }).catch(function () {}); return; }
    var all = msg + '\n' + url;
    function done() { toast(L().ok); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(all).then(done).catch(function () { window.prompt('', all); });
    else window.prompt('', all);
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
