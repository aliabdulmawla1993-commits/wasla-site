/* QR-koder til Wasla. Ingen tjeneste: alt regnes ud i browseren.
   QR.lav(tekst, 'M')        -> { n, m }  (m[y][x] er true, hvor feltet er moerkt)
   QR.bedst(tekst)           -> samme, med den stærkeste fejlretning i samme størrelse
   QR.dele(tekst)            -> stier til at tegne koden på et lærred
   QR.svg(tekst, valg)       -> svg-tekst. valg: { niveau, farve, bund, kant, navn }
   QR.liv(element)           -> øjnene følger finger eller mus og blinker. Koden læses, når øjnene kigger lige ud, og det gør de efter et øjeblik.
   Standard: ISO/IEC 18004, byte-tilstand, version 1-20. */
(function (W) {
  'use strict';
  var EXP = new Uint8Array(512), LOG = new Uint8Array(256), i, v = 1;
  for (i = 0; i < 255; i++) { EXP[i] = v; LOG[v] = i; v <<= 1; if (v & 256) v ^= 285; }
  for (i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  /* kontrolfelter pr. blok og antal blokke for version 1-20 */
  var PR = {
    L: [7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28],
    M: [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26],
    Q: [13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30],
    H: [17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28]
  };
  var BL = {
    L: [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8],
    M: [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16],
    Q: [1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20],
    H: [1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25]
  };
  var FMT = { L: 1, M: 0, Q: 3, H: 2 };
  function felter(ver) { // plads til data og kontrol i alt, i bit
    var r = (16 * ver + 128) * ver + 64;
    if (ver >= 2) { var a = Math.floor(ver / 7) + 2; r -= (25 * a - 10) * a - 55; if (ver >= 7) r -= 36; }
    return r;
  }
  function data(ver, niv) { return (felter(ver) >> 3) - PR[niv][ver - 1] * BL[niv][ver - 1]; }
  function midter(ver) {
    if (ver === 1) return [];
    var a = Math.floor(ver / 7) + 2, n = ver * 4 + 17, trin = Math.floor((ver * 8 + a * 3 + 5) / (a * 4 - 4)) * 2, r = [6], p;
    for (p = n - 7; r.length < a; p -= trin) r.splice(1, 0, p);
    return r;
  }
  function generator(g) {
    var r = new Uint8Array(g), rod = 1, i, j; r[g - 1] = 1;
    for (i = 0; i < g; i++) {
      for (j = 0; j < g; j++) { r[j] = r[j] ? EXP[LOG[r[j]] + LOG[rod]] : 0; if (j + 1 < g) r[j] ^= r[j + 1]; }
      rod = rod ? EXP[LOG[rod] + 1] : 0;
    }
    return r;
  }
  function kontrol(d, gen) {
    var r = new Uint8Array(gen.length), i, j, f;
    for (i = 0; i < d.length; i++) {
      f = d[i] ^ r[0]; r.copyWithin(0, 1); r[r.length - 1] = 0;
      if (f) for (j = 0; j < r.length; j++) if (gen[j]) r[j] ^= EXP[LOG[gen[j]] + LOG[f]];
    }
    return r;
  }
  function lav(tekst, niv) {
    niv = niv || 'M';
    var b = new TextEncoder().encode(String(tekst)), ver, kap, bits = [], i, j, x, y;
    for (ver = 1; ver <= 20; ver++) { kap = data(ver, niv) * 8; if (4 + (ver < 10 ? 8 : 16) + b.length * 8 <= kap) break; }
    if (ver > 20) throw new Error('Teksten er for lang til en QR-kode');
    function put(v, l) { for (var k = l - 1; k >= 0; k--) bits.push((v >>> k) & 1); }
    put(4, 4); put(b.length, ver < 10 ? 8 : 16); for (i = 0; i < b.length; i++) put(b[i], 8);
    put(0, Math.min(4, kap - bits.length)); put(0, (8 - bits.length % 8) % 8);
    for (i = 236; bits.length < kap; i ^= 236 ^ 17) put(i, 8);
    var cw = new Uint8Array(bits.length >> 3); for (i = 0; i < bits.length; i++) cw[i >> 3] |= bits[i] << (7 - (i & 7));
    /* del i blokke, regn kontrol, og flet */
    var nb = BL[niv][ver - 1], pr = PR[niv][ver - 1], alt = felter(ver) >> 3, korte = nb - alt % nb, kl = Math.floor(alt / nb), gen = generator(pr), bl = [], k = 0, ud = [];
    for (i = 0; i < nb; i++) { var d = cw.slice(k, k + kl - pr + (i < korte ? 0 : 1)); k += d.length; bl.push([d, kontrol(d, gen)]); }
    for (j = 0; j <= kl - pr; j++) for (i = 0; i < nb; i++) if (j < bl[i][0].length) ud.push(bl[i][0][j]);
    for (j = 0; j < pr; j++) for (i = 0; i < nb; i++) ud.push(bl[i][1][j]);
    /* tegn feltet */
    var n = ver * 4 + 17, m = [], fast = [];
    for (y = 0; y < n; y++) { m.push(new Array(n).fill(false)); fast.push(new Array(n).fill(false)); }
    function saet(x, y, v) { m[y][x] = !!v; fast[y][x] = true; }
    for (i = 0; i < n; i++) { saet(6, i, i % 2 === 0); saet(i, 6, i % 2 === 0); }
    [[3, 3], [n - 4, 3], [3, n - 4]].forEach(function (c) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var a = Math.max(Math.abs(dx), Math.abs(dy)), X = c[0] + dx, Y = c[1] + dy;
        if (X >= 0 && X < n && Y >= 0 && Y < n) saet(X, Y, a !== 2 && a !== 4);
      }
    });
    var mp = midter(ver), q = mp.length;
    for (i = 0; i < q; i++) for (j = 0; j < q; j++) {
      if ((i === 0 && j === 0) || (i === 0 && j === q - 1) || (i === q - 1 && j === 0)) continue;
      for (y = -2; y <= 2; y++) for (x = -2; x <= 2; x++) saet(mp[i] + x, mp[j] + y, Math.max(Math.abs(x), Math.abs(y)) !== 1);
    }
    function format(maske) {
      var d = FMT[niv] << 3 | maske, r = d, i; for (i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      var f = (d << 10 | r) ^ 0x5412, g = function (i) { return (f >>> i) & 1; };
      for (i = 0; i <= 5; i++) saet(8, i, g(i));
      saet(8, 7, g(6)); saet(8, 8, g(7)); saet(7, 8, g(8)); for (i = 9; i < 15; i++) saet(14 - i, 8, g(i));
      for (i = 0; i < 8; i++) saet(n - 1 - i, 8, g(i));
      for (i = 8; i < 15; i++) saet(8, n - 15 + i, g(i));
      saet(8, n - 8, 1);
    }
    format(0);
    if (ver >= 7) { var r = ver; for (i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25); r = ver << 12 | r; for (i = 0; i < 18; i++) { var bt = (r >>> i) & 1, a = n - 11 + i % 3, c = Math.floor(i / 3); saet(a, c, bt); saet(c, a, bt); } }
    k = 0;
    for (var hoejre = n - 1; hoejre >= 1; hoejre -= 2) { if (hoejre === 6) hoejre = 5;
      for (var l = 0; l < n; l++) for (j = 0; j < 2; j++) { x = hoejre - j; y = ((hoejre + 1) & 2) === 0 ? n - 1 - l : l; if (!fast[y][x] && k < ud.length * 8) { m[y][x] = ((ud[k >> 3] >>> (7 - (k & 7))) & 1) === 1; k++; } } }
    var MS = [function (x, y) { return (x + y) % 2; }, function (x, y) { return y % 2; }, function (x) { return x % 3; }, function (x, y) { return (x + y) % 3; },
      function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2; }, function (x, y) { return x * y % 2 + x * y % 3; }, function (x, y) { return (x * y % 2 + x * y % 3) % 2; }, function (x, y) { return ((x + y) % 2 + x * y % 3) % 2; }];
    function mask(k) { for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (!fast[y][x] && MS[k](x, y) === 0) m[y][x] = !m[y][x]; }
    function straf() {
      var s = 0, y, x, moerke = 0, ret;
      for (ret = 0; ret < 2; ret++) for (y = 0; y < n; y++) {
        var loeb = 0, foer = null, R = [0, 0, 0, 0, 0, 0, 0], hele = '';
        for (x = 0; x < n; x++) { var f = ret ? m[x][y] : m[y][x]; hele += f ? '1' : '0'; if (f === foer) { loeb++; if (loeb === 5) s += 3; else if (loeb > 5) s++; } else { foer = f; loeb = 1; } }
        hele = '0000' + hele + '0000';
        for (x = 0; x + 11 <= hele.length; x++) { var u = hele.substr(x, 11); if (u === '10111010000' || u === '00001011101') s += 40; }
      }
      for (y = 0; y < n; y++) for (x = 0; x < n; x++) { if (m[y][x]) moerke++; if (x < n - 1 && y < n - 1 && m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) s += 3; }
      return s + (Math.ceil(Math.abs(moerke * 20 - n * n * 10) / (n * n)) - 1) * 10;
    }
    var bedst = 0, min = Infinity;
    for (i = 0; i < 8; i++) { mask(i); format(i); var p = straf(); if (p < min) { min = p; bedst = i; } mask(i); }
    mask(bedst); format(bedst);
    return { n: n, m: m, ver: ver };
  }

  function r2(x) { return Math.round(x * 100) / 100; }
  function rund(x, y, w, h, r) { return 'M' + r2(x + r) + ' ' + r2(y) + 'h' + r2(w - 2 * r) + 'a' + r + ' ' + r + ' 0 0 1 ' + r + ' ' + r + 'v' + r2(h - 2 * r) + 'a' + r + ' ' + r + ' 0 0 1 ' + -r + ' ' + r + 'h' + r2(2 * r - w) + 'a' + r + ' ' + r + ' 0 0 1 ' + -r + ' ' + -r + 'v' + r2(2 * r - h) + 'a' + r + ' ' + r + ' 0 0 1 ' + r + ' ' + -r + 'z'; }
  /* Felterne smelter sammen, hvor de rører hinanden, og er runde, hvor de er alene. */
  function krop(q) {
    var n = q.n, m = q.m, d = '', K = .5;
    function on(x, y) { return x >= 0 && y >= 0 && x < n && y < n && m[y][x] && !oeje(x, y); }
    function oeje(x, y) { return (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7); }
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      if (!on(x, y)) continue;
      var o = on(x, y - 1), u = on(x, y + 1), v = on(x - 1, y), h = on(x + 1, y), a = o || v ? 0 : K, b = o || h ? 0 : K, c = u || h ? 0 : K, e = u || v ? 0 : K;
      d += 'M' + (x + a) + ' ' + y + 'H' + (x + 1 - b) + (b ? 'a.5.5 0 0 1 .5 .5' : '') + 'V' + (y + 1 - c) + (c ? 'a.5.5 0 0 1-.5 .5' : '') + 'H' + (x + e) + (e ? 'a.5.5 0 0 1-.5-.5' : '') + 'V' + (y + a) + (a ? 'a.5.5 0 0 1 .5-.5' : '') + 'z';
    }
    return d;
  }
  /* Den stærkeste fejlretning, der ikke gør koden større. Så tåler skiltet lidt fedt og en ridse. */
  function bedst(tekst) { var q = lav(tekst, 'M'); ['Q', 'H'].forEach(function (k) { try { var x = lav(tekst, k); if (x.n === q.n) q = x; } catch (e) {} }); return q; }
  /* Til lærred: krop og ringe er svg-stier i felter, pupiller er { x, y } for midten. */
  function dele(tekst) { var q = bedst(tekst), n = q.n; return { n: n, krop: krop(q), ring: rund(0, 0, 7, 7, 2) + rund(1, 1, 5, 5, 1.25), pupil: rund(2, 2, 3, 3, .95), oejne: [[0, 0], [n - 7, 0], [0, n - 7]] }; }
  function svg(tekst, o) {
    o = o || {}; var q = o.niveau ? lav(tekst, o.niveau) : bedst(tekst), n = q.n, k = o.kant == null ? 4 : o.kant, f = o.farve || '#131b4a', s = n + 2 * k;
    var oe = [[0, 0], [n - 7, 0], [0, n - 7]].map(function (p, i) {
      return '<g transform="translate(' + p[0] + ' ' + p[1] + ')"><path fill-rule="evenodd" d="' + rund(0, 0, 7, 7, 2) + rund(1, 1, 5, 5, 1.25) + '"/><g class="qr-pupil" data-i="' + i + '"><path d="' + rund(2, 2, 3, 3, .95) + '"/></g></g>'; }).join('');
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + -k + ' ' + -k + ' ' + s + ' ' + s + '" role="img" aria-label="' + (o.navn || 'QR-kode') + '" data-n="' + n + '">' +
      (o.bund === 'ingen' ? '' : '<rect x="' + -k + '" y="' + -k + '" width="' + s + '" height="' + s + '" fill="' + (o.bund || '#fff') + '"/>') + '<g fill="' + f + '"><path d="' + krop(q) + '"/>' + oe + '</g></svg>';
  }
  /* Liv i øjnene. Pupillen flytter sig højst 0,8 felt, falder på plads efter 2,6 sek. uden bevægelse, og et blink varer 0,15 sek. */
  function liv(el) {
    var ro = W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, P = [].slice.call(el.querySelectorAll('.qr-pupil'));
    if (!P.length || ro) return function () {};
    var mx = 0, my = 0, tx = 0, ty = 0, luk = [0, 0, 0], sidst = 0, id = 0, slut = false, hvil = 0;
    function ram() { var r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, Math.max(r.width, 1)]; }
    function mod(e) { var c = ram(), dx = (e.clientX - c[0]) / c[2], dy = (e.clientY - c[1]) / c[2], l = Math.hypot(dx, dy) || 1, s = Math.min(1, l * 1.4); tx = dx / l * s * .8; ty = dy / l * s * .8; hvil = performance.now() + 2600; start(); }
    function tegn() { P.forEach(function (p, i) { var k = 1 - luk[i]; p.setAttribute('transform', 'translate(' + r2(mx) + ' ' + r2(my + 3.5 * (1 - k)) + ') scale(1 ' + r2(Math.max(.08, k)) + ')'); }); }
    function trin(t) {
      id = 0; if (slut) return; if (t > hvil) { tx = 0; ty = 0; }
      mx += (tx - mx) * .18; my += (ty - my) * .18; var i, roer = Math.abs(tx - mx) + Math.abs(ty - my) > .01 || t < hvil;
      for (i = 0; i < 3; i++) { var a = (t - sidst - i * 45) / 150; luk[i] = a > 0 && a < 1 ? Math.sin(a * Math.PI) : 0; if (a < 1) roer = true; }
      tegn(); if (roer) start();
    }
    function start() { if (!id && !slut) id = requestAnimationFrame(trin); }
    function blink() { if (slut) return; if (!document.hidden) { sidst = performance.now(); start(); } ur = setTimeout(blink, 2200 + Math.random() * 3600); }
    var ur = setTimeout(blink, 900);
    W.addEventListener('pointermove', mod, { passive: true }); W.addEventListener('pointerdown', mod, { passive: true });
    return function () { slut = true; clearTimeout(ur); W.removeEventListener('pointermove', mod); W.removeEventListener('pointerdown', mod); };
  }
  W.QR = { lav: lav, bedst: bedst, dele: dele, svg: svg, liv: liv };
})(typeof window !== 'undefined' ? window : globalThis);
