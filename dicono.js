/* dicono.js (v2, 12/12/2026, aggiornamento 102): stelle stile ricercato (come la pagina feedback), tag IG o nome, mese.
   dicono.js (v1, 11/12/2026) - sezione "Dicono di noi": SOLO i feedback dei clienti che hai approvato nel retrobottega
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
    '#dicono .fbs{display:flex;gap:2px}#dicono .fbs svg{width:22px;height:22px;overflow:visible}#dicono .fbs path{fill:#e4e4de;stroke:#b9b9b2;stroke-width:1.6;stroke-linejoin:round}' +
    '#dicono .fbs .on path{fill:#fff;stroke:#000;stroke-width:2.6}#dicono .fbs .on{filter:drop-shadow(1.5px 1.5px 0 #000)}' +
    '#dicono .fbq p{margin:0;font-weight:400;color:#2b2b28;max-width:none}#dicono .fbn{margin-top:auto!important;font-weight:700!important;color:var(--mute,#66665f)!important;font-size:.85rem}#dicono .fbn::before{content:"— "}#dicono .fbm{font-weight:400;margin-left:6px}';
  var STAR = '<path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z"/>';
  function month(t) { if (!t) return ''; try { return new Date(t).toLocaleDateString(L() === T.en ? 'en-GB' : 'it-IT', { month: 'long', year: 'numeric' }); } catch (e) { return ''; } }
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
      var st = ''; for (var i = 1; i <= 5; i++) st += '<svg viewBox="0 0 24 24"' + (i <= n ? ' class="on"' : '') + ' aria-hidden="true">' + STAR + '</svg>';
      var m = month(f.t);
      return '<div class="fbq"><div class="fbs" role="img" aria-label="' + n + '/5">' + st + '</div>' +
        (f.x ? '<p>' + esc(f.x).replace(/\n/g, '<br>') + '</p>' : '') + '<p class="fbn">' + esc(f.n || L().anon) + (m ? '<span class="fbm">· ' + esc(m) + '</span>' : '') + '</p></div>';
    }).join('') + '</div>';
  }
  fetch(EP + '/feedback').then(function (r) { return r.json(); }).then(function (j) { list = Array.isArray(j.list) ? j.list : []; render(); }).catch(function () {});
  new MutationObserver(function () { if (list.length) render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
