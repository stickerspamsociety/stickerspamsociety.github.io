/* xtc-art.js v2 (7/12/2026): sezione XTC Art, versione leggera
   - loop animato in testa alla sezione: si carica SOLO quando ci arrivi scorrendo (prima si vede l'immagine ferma);
     su telefono usa la versione piccola video/xtc-loop-m.mp4
   - pulsante GIOCA / PLAY -> gioco-xtc.html
   - kit adesive: copertina statica + 3 miniature (copertina, fronte, retro); la foto grande si carica solo al tocco
   - niente osservatori su tutta la pagina: guarda solo la sezione #xtc */
(function () {
  var css =
    '.xtc-top{max-width:960px;margin:0 auto 18px;text-align:center}' +
    '.xtc-top .xtc-v{position:relative;width:100%;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#000 url(video/xtc-loop.jpg) center/cover no-repeat}' +
    '.xtc-top video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}' +
    '.xtc-top .xtc-play{display:inline-block;margin-top:14px;padding:13px 44px;font-size:1.3rem;letter-spacing:.08em;font-weight:800;' +
      'background:#ff3cae;color:#000;border-radius:999px;text-decoration:none;box-shadow:0 0 0 3px #000,0 0 0 6px #ff3cae}' +
    '.xtc-top .xtc-play:hover{background:#ffd23c;box-shadow:0 0 0 3px #000,0 0 0 6px #ffd23c}' +
    '.xtc-th{position:absolute;left:8px;bottom:8px;display:flex;gap:6px;z-index:3}' +
    '.xtc-th button{width:46px;height:46px;padding:0;border:2px solid #fff;border-radius:8px;overflow:hidden;background:#000;cursor:pointer;opacity:.75}' +
    '.xtc-th button[aria-pressed="true"]{border-color:#ff3cae;opacity:1}' +
    '.xtc-th img{width:100%;height:100%;object-fit:cover;display:block;mix-blend-mode:normal!important;transform:none!important;filter:none!important;opacity:1!important}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function lang() {
    var l = document.documentElement.lang;
    if (l !== 'it' && l !== 'en') { try { l = localStorage.getItem('ssc_lang'); } catch (e) {} }
    return l === 'en' ? 'en' : 'it';
  }

  // ---- video + pulsante (creati una volta sola, poi solo spostati se la sezione viene ricostruita)
  var box = document.createElement('div'); box.className = 'xtc-top';
  box.innerHTML = '<div class="xtc-v"></div><a class="xtc-play" href="gioco-xtc.html"></a>';
  var vbox = box.querySelector('.xtc-v'), a = box.querySelector('.xtc-play'), v = null;
  function label() { a.textContent = lang() === 'en' ? 'PLAY' : 'GIOCA'; }
  label();
  new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  function makeVideo() {
    if (v) return;
    v = document.createElement('video');
    v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
    v.preload = 'auto';
    v.src = (window.innerWidth < 700 ? 'video/xtc-loop-m.mp4' : 'video/xtc-loop.mp4');
    v.addEventListener('error', function () { v.remove(); });
    vbox.appendChild(v);
  }
  function play() { if (!v) makeVideo(); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) play(); else if (v) v.pause(); });
    }, { rootMargin: '150px 0px', threshold: 0.01 }).observe(vbox);
  }

  // ---- galleria del kit: copertina + fronte + retro
  var PICS = [
    ['img/prodotti/xtc-art-adesiva-mini.jpg', 'img/prodotti/xtc-art-adesiva.jpg'],
    ['img/prodotti/xtc-art-adesiva-fronte-mini.jpg', 'img/prodotti/xtc-art-adesiva-fronte.jpg'],
    ['img/prodotti/xtc-art-adesiva-retro-mini.jpg', 'img/prodotti/xtc-art-adesiva-retro.jpg']
  ];
  function gallery(sec) {
    var ph = sec.querySelector('.card[data-id="xtc-art-adesiva"] .ph');
    if (!ph || ph.querySelector('.xtc-th')) return;
    var img = ph.querySelector('img'); if (!img) return;
    ph.style.position = 'relative';
    var th = document.createElement('div'); th.className = 'xtc-th';
    PICS.forEach(function (pp, i) {
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      b.setAttribute('aria-label', 'foto ' + (i + 1));
      b.innerHTML = '<img alt="" loading="lazy" src="' + pp[0] + '">';
      b.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        img.src = pp[1];
        th.querySelectorAll('button').forEach(function (x, j) { x.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
      });
      th.appendChild(b);
    });
    ph.appendChild(th);
  }

  function place(sec) {
    var b = sec.querySelector('.body-xtc');
    if (b && (box.parentNode !== sec || box.nextSibling !== b)) sec.insertBefore(box, b);
    gallery(sec);
  }
  var watching = false;
  function hook() {
    var sec = document.getElementById('xtc'); if (!sec) return false;
    place(sec);
    if (!watching) {
      watching = true;
      new MutationObserver(function () { place(sec); }).observe(sec, { childList: true, subtree: true });   // solo dentro la sezione XTC Art
    }
    return true;
  }
  function start() {
    if (hook()) return;
    var shop = document.getElementById('shop'); if (!shop) return;
    var mo = new MutationObserver(function () { if (hook()) mo.disconnect(); });
    mo.observe(shop, { childList: true });                                                     // aspetta che la sezione compaia
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
