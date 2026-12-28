/* Tegner QR-skiltet på et lærred. Samme tegning bruges til visning, billede og print.
   Skilt.tegn(canvas, bredde, { stil, navn, tekst, under, kode, bord }) - højden følger A-formatet. */
(function (W) {
  'use strict';
  var F = 148 / 105, AR = /[\u0600-\u06ff]/;
  var STIL = {
    kurt: { bund: '#f8f1e4', blaek: '#131b4a', sk: '800 {} "Schibsted Grotesk","Readex Pro",sans-serif', br: '500 {} "Schibsted Grotesk","Readex Pro",sans-serif' },
    enkel: { bund: '#ffffff', blaek: '#141414', sk: '600 {} "Playfair Display",Amiri,serif', br: '500 {} "Work Sans","Readex Pro",sans-serif' },
    fliser: { bund: '#f3ebe0', blaek: '#6d2710', sk: '600 {} "Playfair Display",Amiri,serif', br: '500 {} "Work Sans","Readex Pro",sans-serif' },
    tern: { bund: '#fdf7ec', blaek: '#8f1c0f', sk: '400 {} Anton,"Readex Pro",sans-serif', br: '600 {} "Work Sans","Readex Pro",sans-serif', stor: true },
    markise: { bund: '#fff6ea', blaek: '#6f1611', sk: '700 {} "Bricolage Grotesque","Readex Pro",sans-serif', br: '500 {} "Bricolage Grotesque","Readex Pro",sans-serif' }
  };
  function stjerne(c, x, y, R, r) { c.beginPath(); for (var i = 0; i < 16; i++) { var a = Math.PI * i / 8 - Math.PI / 2, q = i % 2 ? r : R; c[i ? 'lineTo' : 'moveTo'](x + q * Math.cos(a), y + q * Math.sin(a)); } c.closePath(); c.fill(); }
  function fliser(c, y0, h) {
    var T = 105, x, y; c.save(); c.beginPath(); c.rect(0, y0, 1050, h); c.clip(); c.fillStyle = '#9c3d1c'; c.fillRect(0, y0, 1050, h);
    for (y = y0 + T / 2; y < y0 + h + T; y += T) for (x = T / 2; x < 1050; x += T) { c.fillStyle = '#f3ebe0'; stjerne(c, x, y, 41, 31); c.fillStyle = '#2f5d5c'; stjerne(c, x, y, 20, 11.5); }
    c.fillStyle = '#d9a441'; for (y = y0; y <= y0 + h + T; y += T) for (x = 0; x <= 1050; x += T) { c.beginPath(); c.moveTo(x, y - 15); c.lineTo(x + 15, y); c.lineTo(x, y + 15); c.lineTo(x - 15, y); c.closePath(); c.fill(); }
    c.restore(); c.fillStyle = '#d9a441'; c.fillRect(0, y0 ? y0 - 9 : h, 1050, 9);
  }
  function tern(c, y0, h) { var T = 37.5, x, y; c.save(); c.beginPath(); c.rect(0, y0, 1050, h); c.clip(); c.fillStyle = 'rgba(196,42,25,.6)'; for (x = 0; x < 1050; x += 2 * T) c.fillRect(x, y0, T, h); for (y = y0; y < y0 + h; y += 2 * T) c.fillRect(0, y, 1050, T); c.restore(); c.fillStyle = '#c42a19'; c.fillRect(0, y0 ? y0 - 6 : h, 1050, 6); }
  function markise(c) { var B = 105, i; for (i = 0; i < 10; i++) { c.fillStyle = i % 2 ? '#fff' : '#b3261e'; c.beginPath(); c.rect(i * B, 0, B, 190); c.arc(i * B + B / 2, 190, B / 2, 0, Math.PI); c.fill(); if (i % 2) { c.strokeStyle = '#ecd9c6'; c.lineWidth = 2; c.beginPath(); c.arc(i * B + B / 2, 190, B / 2, 0, Math.PI); c.stroke(); } } }
  /* bryd teksten i linjer, og gør den mindre, til den passer */
  function passer(c, tekst, skrift, max, min, bredde, linjer) {
    var ord = String(tekst).trim().split(/\s+/), s, L, i, l, ok;
    for (s = max; s >= min; s -= 2) {
      c.font = skrift.replace('{}', s + 'px'); L = []; l = ''; ok = true;
      for (i = 0; i < ord.length; i++) { var n = l ? l + ' ' + ord[i] : ord[i]; if (c.measureText(n).width <= bredde) l = n; else { if (l) L.push(l); l = ord[i]; if (c.measureText(l).width > bredde) ok = false; } }
      if (l) L.push(l); if (ok && L.length <= linjer) break;
    }
    /* to saetninger får hver sin linje, hvis skriften ikke skal gøres meget mindre af det */
    var saet = String(tekst).trim().match(/^(.+?[.?!؟])\s+(.+)$/);
    if (L.length > 1 && linjer > 1 && saet) for (var z = s; z >= Math.max(min, s * .74); z -= 2) { c.font = skrift.replace('{}', z + 'px'); if (Math.max(c.measureText(saet[1]).width, c.measureText(saet[2]).width) <= bredde) return { s: z, L: [saet[1], saet[2]] }; }
    c.font = skrift.replace('{}', s + 'px');
    if (L.length === 2) { /* to lige lange linjer ser roligere ud */
      var bedst = L, dif = 1e9; for (i = 1; i < ord.length; i++) { var a = ord.slice(0, i).join(' '), b = ord.slice(i).join(' '), wa = c.measureText(a).width, wb = c.measureText(b).width; var pk = /[.?!]$/.test(a) ? .15 : 1; if (Math.max(wa, wb) <= bredde && Math.abs(wa - wb) * pk < dif) { dif = Math.abs(wa - wb) * pk; bedst = [a, b]; } } L = bedst;
    }
    return { s: s, L: L };
  }
  function skriv(c, p, x, y, lh) { p.L.forEach(function (l, i) { c.direction = AR.test(l) ? 'rtl' : 'ltr'; c.fillText(l, x, y + i * p.s * lh); }); return y + (p.L.length - 1) * p.s * lh; }
  function kode(c, tekst, x, y, str, farve) {
    var d = QR.dele(tekst), k = str / d.n; c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = farve; c.fill(new Path2D(d.krop));
    d.oejne.forEach(function (o) { c.save(); c.translate(o[0], o[1]); c.fill(new Path2D(d.ring), 'evenodd'); c.fill(new Path2D(d.pupil)); c.restore(); }); c.restore();
  }
  function tegn(cv, bredde, o) {
    var st = STIL[o.stil] || STIL.kurt, id = STIL[o.stil] ? o.stil : 'kurt', c = cv.getContext('2d'), p, y, H = 1050 * F; cv.width = Math.round(bredde); cv.height = Math.round(bredde * F);
    c.setTransform(bredde / 1050, 0, 0, bredde / 1050, 0, 0); c.fillStyle = st.bund; c.fillRect(0, 0, 1050, H); c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    var stor = function (s) { return st.stor ? String(s).toLocaleUpperCase('da') : s; }, bord = o.bord ? o.bordord + ' ' + o.bord : '';
    if (id === 'kurt') {
      /* Kurt taler selv */
      p = passer(c, o.tekst, st.sk, 92, 40, 790, 3); var bh = p.L.length * p.s * 1.08 + 92;
      c.fillStyle = '#ffb07c'; c.beginPath(); c.roundRect(85, 80, 880, bh, 56); c.fill(); c.beginPath(); c.moveTo(262, 80 + bh - 6); c.lineTo(362, 80 + bh - 6); c.lineTo(262, 80 + bh + 58); c.closePath(); c.fill();
      c.fillStyle = st.blaek; skriv(c, p, 525, 80 + 46 + p.s * .84, 1.08);
      var q = Math.min(690, H - 80 - bh - 90 - 330); kode(c, o.kode, 525 - q / 2, 80 + bh + 88, q, st.blaek); y = 80 + bh + 88 + q;
      if (o.navn) { p = passer(c, o.navn, st.sk, 82, 36, 900, 1); c.fillStyle = st.blaek; skriv(c, p, 525, y + 118, 1); y += 118; }
      p = passer(c, [bord, o.under].filter(Boolean).join(' · '), st.br, 44, 24, 900, 1); if (p.L.length) { c.fillStyle = st.blaek; skriv(c, p, 525, y + 70, 1); }
    } else {
      if (id === 'enkel') { c.strokeStyle = '#141414'; c.lineWidth = 3; c.strokeRect(46, 46, 958, H - 92); c.lineWidth = 1.5; c.strokeRect(60, 60, 930, H - 120); y = 90; }
      if (id === 'fliser') { fliser(c, 0, 158); fliser(c, H - 53, 53); y = 185; }
      if (id === 'tern') { tern(c, 0, 150); tern(c, H - 38, 38); y = 175; }
      if (id === 'markise') { markise(c); y = 262; }
      var slut = id === 'enkel' ? H - 60 : id === 'fliser' ? H - 62 : id === 'tern' ? H - 44 : H; c.fillStyle = st.blaek;
      if (o.navn) { p = passer(c, stor(o.navn), st.sk, id === 'tern' ? 128 : 112, 44, 860, 2); y = skriv(c, p, 525, y + p.s * (id === 'tern' ? 1.12 : 1.02), 1.06) + 30; }
      if (bord) { c.font = st.br.replace('{}', '42px'); var bw = c.measureText(bord).width + 64; c.beginPath(); c.roundRect(525 - bw / 2, y + 8, bw, 70, 35); c.fill(); c.fillStyle = st.bund; c.direction = AR.test(bord) ? 'rtl' : 'ltr'; c.fillText(bord, 525, y + 58); c.fillStyle = st.blaek; y += 92; }
      var t = passer(c, o.tekst, st.sk, 72, 34, 830, 2), th = t.L.length * t.s * 1.1 + (o.under ? 56 : 0) + 86, q2 = Math.min(660, slut - y - th - 70), my = y + 34 + Math.max(0, (slut - y - th - 70 - q2) / 2);
      kode(c, o.kode, 525 - q2 / 2, my, q2, st.blaek); y = my + q2; passer(c, o.tekst, st.sk, 72, 34, 830, 2); y = skriv(c, t, 525, y + 40 + t.s * .92, 1.1);
      if (o.under) { p = passer(c, o.under, st.br, 38, 22, 860, 1); skriv(c, p, 525, y + 56, 1); }
    }
    c.font = '600 27px "Schibsted Grotesk",sans-serif'; c.direction = 'ltr'; c.globalAlpha = .72; c.fillStyle = id === 'enkel' ? '#141414' : st.blaek; c.fillText('wasla.dk', 525, id === 'fliser' ? H - 82 : id === 'tern' ? H - 62 : id === 'enkel' ? H - 82 : H - 38); c.globalAlpha = 1;
    return cv;
  }
  function skrifter() { if (!document.fonts || !document.fonts.load) return Promise.resolve(); return Promise.all(['800 40px "Schibsted Grotesk"', '600 40px "Playfair Display"', '500 40px "Work Sans"', '400 40px Anton', '700 40px "Bricolage Grotesque"'].map(function (f) { return document.fonts.load(f, 'Aø'); }).concat(['700 40px "Readex Pro"', '700 40px Amiri'].map(function (f) { return document.fonts.load(f, 'ع'); }))).catch(function () {}); }
  W.Skilt = { tegn: tegn, skrifter: skrifter, stile: Object.keys(STIL), F: F };
})(window);
