/* ragliatelle.js  (v5, 4/12/2026) - v5: tolto il velo grigio staccato dalle schede verticali (il riflesso ora sta sopra la scheda).
   (v4, 4/12/2026) - v4: sul computer il riquadro si rimpicciolisce per stare tutto nello schermo
   (tagliere, logo e pulsanti visibili insieme); sul telefono non cambia niente. Spostato a INIZIO sezione Schede e santini (prima stava in fondo).
   (v3, 29/11/2026) - v3: tagliere grande che riempie il riquadro, uova/olio/ravioli/mattarello/logo appoggiati
   sul tagliere; tolta l'ombra chiara dietro la scheda; col dito la scheda sta un po' sopra il dito (cosi' si vede).
   v2: - v2: le 7 schede in PVC portano al prodotto "Schede in PVC" con il disegno gia' scelto.
   v1 - "Le Ragliatelle di nonna Pina" in fondo alla sezione Schede e santini.
   E' la v26 approvata dall'utente (farina, movimento, logo, mattarello grande) SENZA MUSICA (decisione 29/11).
   11 schede: si sceglie dalla miniatura, il tasto "Gira" usa l'altra faccia. Se la scheda e' in vendita, sotto c'e'
   il nome che porta alla sua scheda prodotto. Sul telefono il tagliere si attiva con un tocco (cosi' la pagina
   si puo' scorrere col dito anche passando sopra); si spegne da solo quando esce dallo schermo.
   Immagini: img/ragliatelle/*.webp e img/ragliatelle/schede/<nome>-a.webp / -b.webp.
   Si carica solo quando la sezione Schede si avvicina allo schermo. */
(function () {
  'use strict';
  var DIR = 'img/ragliatelle/', DS = DIR + 'schede/';
  var SCHEDE = [                                                        // [file, prodotto in vendita, variante]
    ['porche', 'scheda-porche-madonne'], ['belcolpo', 'schede-coppia-bel-colpo'], ['raglioni', 'schede-coppia-migliori-raglioni'],
    ['elettorale', 'tessera-non-elettorale'], ['chilata', 'schede-pvc', 'Chilata'], ['laindovino', 'schede-pvc', 'La indovino con una'],
    ['marche', 'schede-pvc', 'Raglione Marche'], ['settebello', 'schede-pvc', 'Settebello'], ['tavola', 'schede-pvc', 'Ogni luogo ha le sue posate'],
    ['trittico', 'schede-pvc', 'Trittico'], ['zaria', 'schede-pvc', 'Zarilandia']
  ];
  var TX = { it: { gira: 'Gira', farina: 'Rimetti la farina', tocca: 'Fai le Ragliatelle come da tradizione' },
             en: { gira: 'Flip', farina: 'Put the flour back', tocca: 'Make Ragliatelle the traditional way' } };
  function lang() { return (document.documentElement.lang || 'it').slice(0, 2) === 'en' ? 'en' : 'it'; }
  function tx(k) { return TX[lang()][k]; }
  function pname(id) { var C = window.CATALOG, p = C && C.products.filter(function (x) { return x.id === id; })[0]; return p ? p.name : ''; }

  var css =
    '.rag{margin:26px 0 10px;border:3px solid var(--ink,#0b0b0b);background:#1c1a18;color:#eee;position:relative}' +
    '.rag canvas{width:100%;display:block;touch-action:pan-y;cursor:grab}.rag.on canvas{touch-action:none}' +
    '.rag .rg-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;padding:8px}' +
    '.rag .rg-th{display:flex;gap:6px;overflow-x:auto;max-width:100%;padding:2px 2px 6px;scrollbar-width:thin}' +
    '.rag .rg-th img{height:54px;flex:0 0 auto;border:3px solid transparent;border-radius:7px;cursor:pointer}.rag .rg-th img.sel{border-color:#f0c040}' +
    '.rag button{padding:8px 16px;font:inherit;font-size:.8rem;cursor:pointer;background:#2a2622;color:#eee;border:1px solid #4a443d;border-radius:20px}' +
    '.rag .rg-link{color:#f0c040;font-size:.85rem;text-decoration:underline;cursor:pointer;min-height:1.2em}' +
    '.rag .rg-tocca{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);background:rgba(0,0,0,.6);color:#fff;border:2px solid #f0c040;border-radius:24px;padding:10px 18px;font-size:.9rem;pointer-events:none}' +
    '.rag.on .rg-tocca{display:none}' +
    '.rag{margin-left:auto;margin-right:auto;max-width:min(100%,calc((100vh - 280px) * 1.47))}' +   // v4: sta tutto nello schermo
    '@supports (height:100dvh){.rag{max-width:min(100%,calc((100dvh - 280px) * 1.47))}}';

  function start(sec) {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var box = document.createElement('div'); box.className = 'rag';
    box.innerHTML = '<canvas></canvas><div class="rg-tocca"></div><div class="rg-bar"><div class="rg-th"></div>' +
      '<button type="button" class="rg-gira"></button><button type="button" class="rg-reset"></button></div><div class="rg-bar"><a class="rg-link"></a></div>';
    function place() {                                                    // v4: a inizio sezione, subito dopo il titolo, prima dei prodotti
      var s = document.getElementById('schede'); if (!s) return;
      var b = s.querySelector('.body-schede');
      if (!b) { if (box.parentNode !== s) s.appendChild(box); return; }
      if (box.parentNode !== s || box.nextSibling !== b) s.insertBefore(box, b);
    }
    place();
    new MutationObserver(place).observe(sec.parentNode, { childList: true, subtree: true });   // app.js ricostruisce le sezioni: torna in fondo
    function labels() { box.querySelector('.rg-gira').textContent = tx('gira'); box.querySelector('.rg-reset').textContent = tx('farina'); box.querySelector('.rg-tocca').textContent = tx('tocca'); link(); }

    var cv = box.querySelector('canvas');
    var CW = 1560, CH = 1060, BX = 12, BY = 10, BW = 1536, BH = 1040;
    var S = 4.6, W = 334, H = 226, HALF = 43, HCAP = 6.5, LW = Math.round(W * S), LH = Math.round(H * S), CUT = 1.4;
    cv.width = CW; cv.height = CH;
    var ctx = cv.getContext('2d');
    var off = document.createElement('canvas'); off.width = W; off.height = H;
    var octx = off.getContext('2d'), imgData = octx.createImageData(W, H);
    var layer = document.createElement('canvas'); layer.width = LW; layer.height = LH;
    var lctx = layer.getContext('2d'), pattern = null;
    var flour = new Float32Array(W * H), noise = new Float32Array(W * H), inside = new Uint8Array(W * H);
    var pos = { x: BX + BW * 0.42, y: BY + BH * 0.8 }, last = null, premuto = false, ang = 0, attivo = 200, entra = 0, T0 = 0;
    function carica(src) { var im = new Image(); im.src = src; return im; }
    var imgTagliere = carica(DIR + 'tagliere-legno.webp'), imgUova = carica(DIR + 'uova.webp'), imgOlio = carica(DIR + 'olio.webp');
    var imgMatt = carica(DIR + 'mattarello-farina.webp'), imgRavioli = carica(DIR + 'ravioli.webp'), imgLogo = carica(DIR + 'logo-ragliatelle.webp');
    var cardImg = null, cur = 0, faccia = 'a';

    (function () {
      var R = 22, m = 6;
      for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
        var cx = Math.max(m + R, Math.min(W - 1 - m - R, x)), cy = Math.max(m + R, Math.min(H - 1 - m - R, y));
        var d = Math.sqrt((x - cx) * (x - cx) + (y - cy) * (y - cy));
        inside[y * W + x] = (x >= m && x <= W - 1 - m && y >= m && y <= H - 1 - m && d <= R) ? 1 : 0;
        noise[y * W + x] = Math.random();
      }
    })();
    function reset() {
      for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
        var dx = (x - W / 2) / 62, dy = (y - H / 2) / 38, r = Math.sqrt(dx * dx * dx * dx + dy * dy * dy * dy);
        flour[y * W + x] = r < 1 ? 1.25 + 0.35 * (1 - r) + Math.random() * 0.08 : (r < 1.06 ? 0.45 : 0);
      }
      attivo = 200;
    }
    reset();
    function addCella(ix, iy, a) {
      var n = 0;
      while (n < 60 && (ix < 0 || iy < 0 || ix >= W || iy >= H || !inside[iy * W + ix])) {
        ix += (W / 2 > ix) ? 1 : -1; iy += (H / 2 > iy) ? 1 : -1;
        ix = Math.max(0, Math.min(W - 1, ix)); iy = Math.max(0, Math.min(H - 1, iy)); n++;
      }
      flour[iy * W + ix] += a;
    }
    function deposit(x, y, a) {
      var x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
      addCella(x0, y0, a * (1 - fx) * (1 - fy)); addCella(x0 + 1, y0, a * fx * (1 - fy));
      addCella(x0, y0 + 1, a * (1 - fx) * fy); addCella(x0 + 1, y0 + 1, a * fx * fy);
    }
    function push(x0, y0, x1, y1) {
      var dx = x1 - x0, dy = y1 - y0, dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 0.001) return;
      var c = Math.cos(ang), s = Math.sin(ang), mn = -dx * s + dy * c, me = dx * c + dy * s;
      var spinge = Math.abs(mn) >= Math.abs(me) * 0.5, verso = mn >= 0 ? 1 : -1, n = Math.ceil(dist / 0.6);
      for (var st = 1; st <= n; st++) {
        var cx = x0 + dx * st / n, cy = y0 + dy * st / n;
        for (var i = -HALF; i <= HALF; i += 0.6) for (var v = -CUT; v <= CUT; v += 0.6) {
          var bx = cx + c * i - s * v, by = cy + s * i + c * v, ix = Math.round(bx), iy = Math.round(by);
          if (ix < 0 || iy < 0 || ix >= W || iy >= H) continue;
          var k = iy * W + ix, a = flour[k];
          if (a <= 0.002) continue;
          flour[k] = 0;
          if (spinge) {
            var o = verso * (CUT + 0.9), qx = cx + c * i - s * o, qy = cy + s * i + c * o;
            if (Math.random() < 0.04) { var scia = a * 0.12, jr = CUT + 0.6 + Math.random() * 1.5, ji = i + (Math.random() - 0.5) * 2; deposit(cx + c * ji + s * verso * jr, cy + s * ji - c * verso * jr, scia); a -= scia; }
            if (Math.abs(i) > HALF - 5) { var fuori = a * 0.35, lato = i > 0 ? 1 : -1, sp = HALF + 1.5 + Math.random() * 2.5; deposit(cx + c * lato * sp - s * o * 0.6, cy + s * lato * sp + c * o * 0.6, fuori); a -= fuori; }
            deposit(qx, qy, a * 0.5); deposit(qx + c * 0.7, qy + s * 0.7, a * 0.25); deposit(qx - c * 0.7, qy - s * 0.7, a * 0.25);
          } else { var f = (me >= 0 ? 1 : -1) * 1.6; deposit(bx + c * f, by + s * f, a); }
        }
      }
      if (spinge) livella(x1, y1, -s * verso, c * verso, c, s);
      attivo = 60;
    }
    function livella(px, py, nx, ny, c, s) {
      var R = HALF + 72, x0 = Math.max(1, Math.floor(px - R)), x1 = Math.min(W - 2, Math.ceil(px + R)), y0 = Math.max(1, Math.floor(py - R)), y1 = Math.min(H - 2, Math.ceil(py + R));
      var lista = [];
      for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) {
        var k = y * W + x; if (!inside[k]) continue;
        var rx = x - px, ry = y - py, t = rx * nx + ry * ny, i = rx * c + ry * s;
        if (t < -1 || t > 70 || i < -HALF - 2 || i > HALF + 2) continue;
        lista.push([t, k]);
      }
      if (!lista.length) return;
      lista.sort(function (a, b) { return a[0] - b[0]; });
      for (var q = 0; q < lista.length; q++) {
        var k2 = lista[q][1], ex = flour[k2] - HCAP;
        if (ex <= 0) continue;
        var xx = k2 % W, yy = (k2 - xx) / W;
        flour[k2] = HCAP;
        var fx = xx + nx * 1.05, fy = yy + ny * 1.05;
        deposit(fx, fy, ex * 0.5); deposit(fx + c, fy + s, ex * 0.25); deposit(fx - c, fy - s, ex * 0.25);
      }
    }
    function render() {
      var d = imgData.data;
      for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
        var k = y * W + x, o = k * 4, h = flour[k], t = (h - 0.22) / 0.6;
        if (t < 0) t = 0; if (t > 1) t = 1; t = t * t * (3 - 2 * t);
        if (t < 0.01) { d[o + 3] = 0; continue; }
        var xl = x > 0 ? flour[k - 1] : h, xr = x < W - 1 ? flour[k + 1] : h, yu = y > 0 ? flour[k - W] : h, yd = y < H - 1 ? flour[k + W] : h;
        var g1 = Math.max(-3, Math.min(3, xr - xl)), g2 = Math.max(-3, Math.min(3, yd - yu));
        var f = 0.98 + (g1 * 0.6 + g2 * 0.7) * 0.18;
        if (f < 0.62) f = 0.62; if (f > 1.12) f = 1.12;
        f *= 0.96 + 0.08 * noise[k];
        d[o] = 255 * f; d[o + 1] = 252 * f; d[o + 2] = 246 * f; d[o + 3] = t * 255;
      }
      octx.putImageData(imgData, 0, 0);
    }
    function ok(im) { return im && im.complete && im.naturalWidth > 0; }
    function creaPattern() {
      if (pattern || !ok(imgMatt)) return;
      var t = document.createElement('canvas'); t.width = 160; t.height = 220;
      t.getContext('2d').drawImage(imgMatt, 360, 830, 80, 110, 0, 0, 160, 220);
      pattern = lctx.createPattern(t, 'repeat');
    }
    function aggiornaLayer() {
      creaPattern(); lctx.clearRect(0, 0, LW, LH); lctx.imageSmoothingEnabled = true; lctx.drawImage(off, 0, 0, LW, LH);
      if (pattern) { lctx.save(); lctx.globalCompositeOperation = 'source-atop'; lctx.globalAlpha = 0.2; lctx.fillStyle = pattern; lctx.fillRect(0, 0, LW, LH); lctx.restore(); }
    }
    function disegna(im, x, y, w, h, ombra) {
      if (!ok(im)) return;
      ctx.save();
      if (ombra) { ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = ombra; ctx.shadowOffsetX = ombra / 3; ctx.shadowOffsetY = ombra / 2; }
      ctx.drawImage(im, x, y, w, h); ctx.restore();
    }
    function ombraTerra(cx, cy, rx, ry) {
      ctx.save(); ctx.translate(cx, cy); ctx.scale(1, ry / rx);
      var g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.283); ctx.fill(); ctx.restore();
    }
    function sfondo() {
      var g = ctx.createRadialGradient(CW * 0.5, CH * 0.45, 150, CW * 0.5, CH * 0.5, CW * 0.72);
      g.addColorStop(0, '#3a332c'); g.addColorStop(1, '#1c1a18'); ctx.fillStyle = g; ctx.fillRect(0, 0, CW, CH);
      if (ok(imgTagliere)) disegna(imgTagliere, BX, BY, BW, BH, 0);
    }
    function oggetti() {
      // tutto appoggiato sul tagliere, ai bordi (al centro resta la farina)
      if (ok(imgLogo)) { var lw = imgLogo.naturalWidth, lh = imgLogo.naturalHeight, k = Math.min(330 / lw, 330 / lh); disegna(imgLogo, BX + BW - 40 - lw * k, BY + 30, lw * k, lh * k, 0); }
      if (ok(imgUova)) disegna(imgUova, BX + BW - 330, BY + BH - 285, 300, 248, 14);
      if (ok(imgOlio)) disegna(imgOlio, BX + BW - 470, BY + BH - 300, 130, 211, 12);
      if (ok(imgRavioli)) disegna(imgRavioli, BX + BW - 690, BY + BH - 175, 220, 142, 10);
      if (ok(imgMatt)) disegna(imgMatt, BX - 70, BY + BH - 470, 470, 470, 0);
    }
    function blade() {
      var e = entra; e = e * e * (3 - 2 * e);
      var len = HALF * 2 * S, c = Math.cos(ang), s = Math.sin(ang), im = ok(cardImg) ? cardImg : null;
      var iw = im ? im.naturalWidth : 344, ih = im ? im.naturalHeight : 208, faceH = len * (Math.min(iw, ih) / Math.max(iw, ih)) * 0.5;
      ctx.save(); ctx.globalAlpha = e; ctx.translate(pos.x, pos.y + (1 - e) * 260); ctx.rotate(ang);
      if (im) {
        ctx.save(); ctx.transform(1, 0, -0.18, 1, 0, 0);
        if (iw >= ih) ctx.drawImage(im, -len / 2, -faceH, len, faceH);
        else { ctx.save(); ctx.translate(-len / 2, 0); ctx.rotate(-Math.PI / 2); ctx.drawImage(im, 0, 0, faceH, len); ctx.restore(); }   // v5: la rotazione resta solo sull'immagine
        var lg = ctx.createLinearGradient(0, -faceH, 0, 0); lg.addColorStop(0, 'rgba(255,255,255,.12)'); lg.addColorStop(1, 'rgba(0,0,0,.18)');
        ctx.fillStyle = lg; ctx.fillRect(-len / 2, -faceH, len, faceH); ctx.restore();
      }
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-len / 2, 1); ctx.lineTo(len / 2, 1); ctx.stroke();
      ctx.strokeStyle = '#e9e6df'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.lineTo(len / 2, 0); ctx.stroke();
      ctx.restore();
    }
    var visibile = true, fine = window.matchMedia && matchMedia('(pointer: fine)').matches;
    function loop() {
      if (visibile) {
        if (entra < 1) { var tn = performance.now(); if (!T0) T0 = tn; entra = Math.min(1, (tn - T0) / 700); }
        if (attivo > 0) { render(); aggiornaLayer(); attivo--; }
        sfondo(); ctx.drawImage(layer, BX, BY); oggetti(); blade();
      }
      requestAnimationFrame(loop);
    }
    // si disegna solo quando si vede; fuori schermo il tagliere si spegne (sul telefono va ritoccato)
    new IntersectionObserver(function (en) { visibile = en[0].isIntersecting; if (!visibile && !fine) box.classList.remove('on'); }, { threshold: 0 }).observe(box);
    loop();

    function coord(e) {                                                  // col dito il punto di spinta sta 55 px sopra il dito, cosi' la scheda si vede
      var r = cv.getBoundingClientRect(), up = e.pointerType === 'touch' ? 55 : 0;
      return { x: (e.clientX - r.left) / r.width * CW, y: (e.clientY - up - r.top) / r.height * CH };
    }
    function toGrid(p) { return { x: (p.x - BX) / S, y: (p.y - BY) / S }; }
    function norm(a) { while (a > Math.PI) a -= 2 * Math.PI; while (a <= -Math.PI) a += 2 * Math.PI; return a; }
    var scia2 = [], girando = false;
    cv.addEventListener('pointerdown', function (e) {
      scia2 = [];
      if (!box.classList.contains('on')) { box.classList.add('on'); if (!fine) return; }   // primo tocco: via la scritta; sul telefono accende il tagliere
      if (entra < 1) return;
      premuto = true; pos = coord(e); last = pos; try { cv.setPointerCapture(e.pointerId); } catch (x) {}
    });
    cv.addEventListener('pointermove', function (e) {
      var p = coord(e);
      if (entra < 1) return;
      if (premuto && last) {
        var dx = p.x - last.x, dy = p.y - last.y, d = Math.sqrt(dx * dx + dy * dy);
        scia2.push(p); if (scia2.length > 40) scia2.shift();
        var rif = null;
        for (var qq = scia2.length - 1; qq >= 0; qq--) { var ddx = p.x - scia2[qq].x, ddy = p.y - scia2[qq].y; if (ddx * ddx + ddy * ddy >= 45 * 45) { rif = scia2[qq]; break; } }
        if (!rif && scia2.length > 1) { var f0 = scia2[0], fx = p.x - f0.x, fy = p.y - f0.y; if (fx * fx + fy * fy >= 144) rif = f0; }
        if (rif) { dx = p.x - rif.x; dy = p.y - rif.y; }
        if (d > 1.5 && rif) {
          var target = norm(Math.atan2(dy, dx) - Math.PI / 2), diff = norm(target - ang);
          if (Math.abs(diff) > 1.6) ang = target;
          else { if (Math.abs(diff) > 0.2) girando = true; if (girando) { ang = norm(ang + diff * Math.min(0.25, d / 40)); if (Math.abs(diff) < 0.03) girando = false; } }
        }
        var g0 = toGrid(last), g1 = toGrid(p); push(g0.x, g0.y, g1.x, g1.y);
        last = p;
      }
      pos = p;
    });
    ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { premuto = false; attivo = 60; }); });

    var th = box.querySelector('.rg-th'), cache = {};
    function img(nome, f) { var k = nome + '-' + f; return cache[k] || (cache[k] = carica(DS + k + '.webp')); }
    function link() {
      var a = box.querySelector('.rg-link'), id = SCHEDE[cur][1], vr = SCHEDE[cur][2], n = id && pname(id);
      a.textContent = n ? '→ ' + n + (vr ? ' · ' + vr : '') : '';
      a.onclick = n ? function () {
        var c = document.querySelector('article.card[data-id="' + id + '"]'); if (!c) return;
        var sv = vr && c.querySelector('.sel-v');                       // sceglie gia' il disegno giusto nella scheda prodotto
        if (sv) { [].forEach.call(sv.options, function (o) { if (o.textContent.indexOf(vr) === 0) sv.value = o.value; }); sv.dispatchEvent(new Event('change')); }
        c.scrollIntoView({ block: 'center', behavior: 'smooth' });
      } : null;
    }
    function scegli(i, f) {
      cur = i; faccia = f || 'a'; cardImg = img(SCHEDE[i][0], faccia);
      [].forEach.call(th.children, function (el, j) { el.className = j === i ? 'sel' : ''; });
      premuto = false; last = null; ang = 0; pos = { x: BX + BW * 0.42, y: BY + BH * 0.8 }; entra = 0; T0 = 0; link();
    }
    SCHEDE.forEach(function (s, i) { var t = document.createElement('img'); t.alt = ''; t.src = DS + s[0] + '-a.webp'; t.addEventListener('click', function () { scegli(i); }); th.appendChild(t); });
    box.querySelector('.rg-gira').addEventListener('click', function () { scegli(cur, faccia === 'a' ? 'b' : 'a'); });
    box.querySelector('.rg-reset').addEventListener('click', reset);
    labels(); scegli(0);
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.lang button')) setTimeout(labels, 0); });
  }

  // parte solo quando la sezione Schede si avvicina allo schermo (le immagini non pesano sul resto del sito)
  function wait() {
    var sec = document.getElementById('schede'); if (!sec) { setTimeout(wait, 300); return; }
    if (!('IntersectionObserver' in window)) { start(sec); return; }
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); start(sec); } }, { rootMargin: '600px 0px' });
    io.observe(sec);
  }
  wait();
})();
