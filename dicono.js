/* dicono.js (v1, 11/12/2026) - sezione "Dicono di noi": SOLO i feedback dei clienti che hai approvato nel retrobottega
   (scheda Feedback > Pubblica). Li legge dal worker (GET /feedback). Se non ce n'e' nessuno la sezione non compare.
   Per toglierla: togliere la riga <script src="dicono.js..."> da index.html. */
(function () {
  'use strict';
  var EP = ((window.SITE_CONFIG || {}).checkoutEndpoint || '').replace(/\/+$/, ''); if (!EP) return;
  var T = { it: { h: 'Dicono di noi', anon: 'Cliente' }, en: { h: 'What people say', anon: 'Customer' } };
  function L() { return T[(document.documentElement.lang || 'it').slice(0, 2) === 'en' ? 'en' : 'it']; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var css = '#dicono .fbrow{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(240px,320px);gap:14px;overflow-x:auto;padding:4px 2px 14px;scroll-snap-type:x mandatory}' +
    '#dicono .fbq{border:2px solid var(--ink,#000);background:var(--bg,#fff);padding:14px;scroll-snap-align:start;display:flex;flex-direction:column;gap:8px}' +
    '#dicono .fbs{color:var(--ink,#000);letter-spacing:.12em;font-size:1.05rem}#dicono .fbs b{background:var(--acid,#b6ff00);padding:0 4px;font-weight:inherit}' +
    '#dicono .fbq p{margin:0;font-weight:400;color:#2b2b28;max-width:none}#dicono .fbn{margin-top:auto!important;font-weight:700!important;color:var(--mute,#66665f)!important;font-size:.85rem}#dicono .fbn::before{content:"— "}';
  var list = [];
  function render() {
    var sec = document.getElementById('dicono');
    if (!list.length) { if (sec) sec.remove(); return; }
    if (!sec) {
      var ref = document.getElementById('spedizioni'); if (!ref) return;
      sec = document.createElement('section'); sec.className = 'info'; sec.id = 'dicono';
      ref.parentNode.insertBefore(sec, ref);
      var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    }
    sec.innerHTML = '<h2>' + esc(L().h) + '</h2><div class="fbrow">' + list.map(function (f) {
      var n = Math.max(1, Math.min(5, f.s | 0));
      return '<div class="fbq"><div class="fbs" aria-label="' + n + '/5"><b>' + '★★★★★'.slice(0, n) + '</b>' + '☆☆☆☆☆'.slice(0, 5 - n) + '</div>' +
        (f.x ? '<p>' + esc(f.x).replace(/\n/g, '<br>') + '</p>' : '') + '<p class="fbn">' + esc(f.n || L().anon) + '</p></div>';
    }).join('') + '</div>';
  }
  fetch(EP + '/feedback').then(function (r) { return r.json(); }).then(function (j) { list = Array.isArray(j.list) ? j.list : []; render(); }).catch(function () {});
  new MutationObserver(function () { if (list.length) render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
