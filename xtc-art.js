/* xtc-art.js v1 (7/12/2026): sezione XTC Art
   - in testa alla sezione: loop animato muto (video/xtc-loop.mp4) + pulsante GIOCA / PLAY -> gioco-xtc.html
   - nella scheda del kit adesive le due foto (fronte / retro) si alternano da sole */
(function () {
  var css =
    '.xtc-top{max-width:960px;margin:0 auto 18px;text-align:center}' +
    '.xtc-top .xtc-v{position:relative;width:100%;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#000}' +
    '.xtc-top video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}' +
    '.xtc-top .xtc-play{display:inline-block;margin-top:14px;padding:14px 46px;font-size:1.35rem;letter-spacing:.08em;font-weight:800;' +
      'background:#ff3cae;color:#000;border-radius:999px;text-decoration:none;box-shadow:0 0 0 3px #000,0 0 0 6px #ff3cae;animation:xtcPulse 1.6s ease-in-out infinite}' +
    '.xtc-top .xtc-play:hover{background:#ffd23c;box-shadow:0 0 0 3px #000,0 0 0 6px #ffd23c}' +
    '@keyframes xtcPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}' +
    '@media (prefers-reduced-motion:reduce){.xtc-top .xtc-play{animation:none}}' +
    '.card[data-id="xtc-art-adesiva"] .ph{position:relative}' +
    '.card[data-id="xtc-art-adesiva"] .ph img.xtc-retro{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .9s ease;pointer-events:none}' +
    '.card[data-id="xtc-art-adesiva"] .ph img.xtc-retro.on{opacity:1}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function lang() {
    var l = document.documentElement.lang;
    if (l !== 'it' && l !== 'en') { try { l = localStorage.getItem('ssc_lang'); } catch (e) {} }
    return l === 'en' ? 'en' : 'it';
  }

  var box = document.createElement('div'); box.className = 'xtc-top';
  box.innerHTML = '<div class="xtc-v"><video muted loop playsinline autoplay preload="metadata" poster="video/xtc-loop.jpg" aria-hidden="true"></video></div>' +
    '<a class="xtc-play" href="gioco-xtc.html"></a>';
  var v = box.querySelector('video'), a = box.querySelector('.xtc-play');
  v.muted = true; v.defaultMuted = true; v.setAttribute('muted', ''); v.src = 'video/xtc-loop.mp4';
  v.addEventListener('error', function () { box.querySelector('.xtc-v').style.display = 'none'; });
  function label() { a.textContent = lang() === 'en' ? 'PLAY' : 'GIOCA'; }
  label();
  new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); });
    }, { threshold: 0.2 }).observe(v);
  }

  // foto retro che si alterna con il fronte
  var showRetro = false;
  function retro() {
    var ph = document.querySelector('.card[data-id="xtc-art-adesiva"] .ph');
    if (!ph || ph.querySelector('img.xtc-retro')) return;
    var r = document.createElement('img'); r.className = 'xtc-retro'; r.alt = ''; r.loading = 'lazy';
    r.src = 'img/prodotti/xtc-art-adesiva-retro.jpg';
    r.onerror = function () { r.remove(); };
    ph.appendChild(r);
  }
  setInterval(function () {
    var r = document.querySelector('.card[data-id="xtc-art-adesiva"] .ph img.xtc-retro');
    if (!r) return; showRetro = !showRetro; r.classList.toggle('on', showRetro);
  }, 3000);

  function place() {                       // subito dopo il titolo della sezione, prima dei prodotti
    var s = document.getElementById('xtc'); if (!s) return;
    var b = s.querySelector('.body-xtc');
    if (b && (box.parentNode !== s || box.nextSibling !== b)) s.insertBefore(box, b);
    retro();
  }
  function start() {
    var shop = document.getElementById('shop'); if (!shop) return;
    place();
    new MutationObserver(place).observe(shop, { childList: true, subtree: true });   // app.js ricostruisce le sezioni
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
