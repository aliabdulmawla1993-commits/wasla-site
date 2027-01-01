/* /qr-menu/: sprog, Kurt på bordet, ejerens prøve og skiltet. Intet, der skrives her, sendes nogen steder hen. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); }, rod = document.documentElement, L = window.QRT[rod.lang] ? rod.lang : 'da', T = window.QRT[L], M = window.MENU, I = { da: 0, en: 1, ar: 2 }, body = document.body;
  var alle = function (s, e) { return [].slice.call((e || document).querySelectorAll(s)); };

  /* ---------- sprog ---------- */
  if (L !== 'da') { alle('[data-t]').forEach(function (e) { if (T[e.dataset.t] != null) e.innerHTML = T[e.dataset.t]; }); document.title = T.titel; $('b').value = T.emne + '\n'; $('print').textContent = T.print;
    alle('header.top .menu[data-l], footer[data-l]').forEach(function (n) { n.hidden = n.dataset.l !== L; }); document.querySelector('header.top .logo').href = '/' + L + '/'; }
  alle('[data-sp]').forEach(function (a) { if (a.dataset.sp === L) a.setAttribute('aria-current', 'true'); });
  rod.classList.remove('skift');
  /* vælger man en pris, skriver leads.js den ind i beskeden. Vores egen linje fjernes først, så emnet ikke står dobbelt */
  var emne = $('b').value;
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.plan a[href="#kontakt"]') && $('b').value === emne) $('b').value = ''; }, true);

  /* ---------- Kurt på bordet: laget lægges i samme perspektiv som kortet i billedet ---------- */
  var HJ = /*HJ*/[[281.8, 233.1], [814.2, 240.1], [796.4, 973.2], [278.3, 950.1]]/*HJ*/, KW = 640, KH = 880;
  function matrix(p) { /* fra (0,0),(KW,0),(KW,KH),(0,KH) til fire punkter */
    var A = [], b = [], K = [[0, 0], [KW, 0], [KW, KH], [0, KH]], i, j, k;
    for (i = 0; i < 4; i++) { var x = K[i][0], y = K[i][1], X = p[i][0], Y = p[i][1]; A.push([x, y, 1, 0, 0, 0, -x * X, -y * X]); b.push(X); A.push([0, 0, 0, x, y, 1, -x * Y, -y * Y]); b.push(Y); }
    for (i = 0; i < 8; i++) { var m = i; for (j = i + 1; j < 8; j++) if (Math.abs(A[j][i]) > Math.abs(A[m][i])) m = j; var t = A[i]; A[i] = A[m]; A[m] = t; t = b[i]; b[i] = b[m]; b[m] = t;
      for (j = 0; j < 8; j++) if (j !== i) { var f = A[j][i] / A[i][i]; for (k = i; k < 8; k++) A[j][k] -= f * A[i][k]; b[j] -= f * b[i]; } }
    var h = b.map(function (v, i) { return v / A[i][i]; }); return 'matrix3d(' + [h[0], h[3], 0, h[6], h[1], h[4], 0, h[7], 0, 0, 1, 0, h[2], h[5], 0, 1].join(',') + ')';
  }
  $('kurt').innerHTML = QR.svg('https://wasla.dk/menu/', { bund: 'ingen', kant: 0, farve: '#1a1f4d', navn: 'QR-kode til menuen' });
  document.querySelector('.kortind').style.transform = matrix(HJ);
  function maal() { $('kortlag').style.transform = 'scale(' + $('scene').clientWidth / 1080 + ')'; }
  maal(); if (window.ResizeObserver) new ResizeObserver(maal).observe($('scene')); else addEventListener('resize', maal);
  QR.liv($('kurt'));
  if (L !== 'da') { var s = T.forslag.menu[0].split('. '); document.querySelector('.kb').textContent = T.bord + ' 7'; document.querySelector('.ks').textContent = s[0] + '.'; document.querySelector('.kp').textContent = s.slice(1).join('. '); if (L === 'ar') document.querySelector('.kortind').dir = 'rtl'; $('scene').href = '/menu/#l=' + L; document.querySelector('.qhero .btn').href = '/menu/#l=' + L; }

  /* ---------- ejerens prøve ---------- */
  var VIS = { sahten: ['hummus', 'falafel', 'tawook', 'mixed', 'baklava'], forno: ['margherita', 'diavola', 'funghi', 'tiramisu', 'hvidloeg'], kaffe: ['cappuccino', 'flatwhite', 'snegl', 'avocado', 'kakao'] };
  var P = { t: 'sahten', n: '', l: L, om: {} }, ramme = $('ramme'), klar = false;
  function ret(id) { var r = null; M.steder[P.t].grupper.forEach(function (g) { g.retter.forEach(function (x) { if (x[0] === id) r = x; }); }); return r; }
  function hash() { return '#t=' + P.t + '&l=' + P.l + (P.n ? '&n=' + encodeURIComponent(P.n) : ''); }
  function sig(x) { if (klar) ramme.contentWindow.postMessage(Object.assign({ wasla: 'menu' }, x), location.origin); }
  function rk() {
    $('priser').innerHTML = VIS[P.t].map(function (id) { var r = ret(id), o = P.om[id] || {}, n = r[5][L][0]; return '<div class="pr' + (o.ud ? ' slut' : '') + '" data-r="' + id + '"><b>' + n + '</b><div class="trin"><button type="button" data-d="-5" aria-label="' + T.ned + n + '">−</button><output>' + (o.p || r[1]) + ' kr.</output><button type="button" data-d="5" aria-label="' + T.op + n + '">+</button></div><button type="button" class="ud" aria-pressed="' + !!o.ud + '">' + T.udsolgt + '</button></div>'; }).join('');
    $('fuld').href = '/menu/' + hash();
  }
  function tryk(boks, felt, val) { alle('button', boks).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset[felt] === val); }); }
  $('priser').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var id = b.closest('.pr').dataset.r, o = P.om[id] = P.om[id] || {}, rad = b.closest('.pr');
    if (b.dataset.d) { o.p = Math.max(5, Math.min(995, (o.p || ret(id)[1]) + +b.dataset.d)); rad.querySelector('output').textContent = o.p + ' kr.'; } else { o.ud = !o.ud; b.setAttribute('aria-pressed', o.ud); rad.classList.toggle('slut', o.ud); }
    sig({ om: P.om, rul: id });
  });
  $('typer').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; P.t = b.dataset.type; P.om = {}; tryk(this, 'type', P.t); rk(); sig({ t: P.t, om: P.om }); if (!S.valgtStil) { S.stil = { sahten: 'fliser', forno: 'tern', kaffe: 'markise' }[P.t]; stile(); tegn(); } });
  $('gsprog').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; P.l = b.dataset.gl; tryk(this, 'gl', P.l); $('fuld').href = '/menu/' + hash(); sig({ l: P.l }); });
  $('pnavn').addEventListener('input', function () { P.n = this.value.trim(); $('fuld').href = '/menu/' + hash(); sig({ n: P.n }); if (!S.egetNavn) { $('snavn').value = this.value; tegn(); } });
  window.addEventListener('message', function (e) { if (e.origin === location.origin && e.data && e.data.wasla === 'klar' && e.source === ramme.contentWindow) { klar = true; sig({ t: P.t, n: P.n, l: P.l, om: P.om }); } });
  function hent() { if (ramme.dataset.on) return; ramme.dataset.on = 1; ramme.src = '/menu/?vis=ind' + hash(); }
  if (window.IntersectionObserver) { var io = new IntersectionObserver(function (e) { if (e.some(function (x) { return x.isIntersecting; })) { io.disconnect(); hent(); } }, { rootMargin: '700px' }); io.observe(ramme); } else hent();

  /* ---------- skiltet ---------- */
  var MAAL = ['menu', 'wifi', 'anm', 'book', 'andet'], S = { maal: 'menu', stil: 'kurt', egenTekst: false, egetNavn: false, valgtStil: false };
  function maalKnapper() { $('maal').innerHTML = MAAL.map(function (m, i) { return '<button type="button" data-m="' + m + '" aria-pressed="' + (S.maal === m) + '">' + T.typer[i] + '</button>'; }).join(''); }
  function stile() { var N = L === 'da' ? ['Kurt', 'Enkel', 'Fliser', 'Tern', 'Markise'] : T.st; $('stile').innerHTML = Skilt.stile.map(function (s, i) { return '<button type="button" data-s="' + s + '" aria-pressed="' + (S.stil === s) + '">' + N[i] + '</button>'; }).join(''); }
  function felter() {
    var w = S.maal === 'wifi'; $('f-link').hidden = w; $('f-wifi').hidden = !w; if (!w) { $('linkn').textContent = T.link[S.maal]; $('link').placeholder = { menu: 'cafesol.dk/menu', anm: 'g.page/r/…/review', book: 'cafesol.dk/bord', andet: 'instagram.com/cafesol' }[S.maal]; } $('hjaelp').textContent = T.hjaelp[S.maal];
    $('forslag').innerHTML = T.forslag[S.maal].map(function (x) { return '<button type="button">' + x + '</button>'; }).join('');
    if (!S.egenTekst) $('stekst').value = T.forslag[S.maal][0];
  }
  function esc(s) { return s.replace(/([\\;,:"])/g, '\\$1'); }
  function url(s) { s = s.trim(); if (!s) return ''; if (!/^[a-z][a-z0-9+.-]*:/i.test(s)) s = 'https://' + s; try { var u = new URL(s); return /^https?:$/.test(u.protocol) && /^[^.\s]+(\.[^.\s]+)+$/.test(u.hostname) ? u.href : null; } catch (e) { return null; } }
  /* { kode } eller { fejl }. proeve = koden åbner vores opdigtede menu */
  function indhold(bord) {
    if (S.maal === 'wifi') { var n = $('wifinavn').value.trim(), k = $('nkode').value; return n ? { kode: 'WIFI:T:' + (k ? 'WPA' : 'nopass') + ';S:' + esc(n) + ';' + (k ? 'P:' + esc(k) + ';' : '') + ';', under: T.net + n } : { fejl: T.fejl.net, felt: 'wifinavn' }; }
    var u = url($('link').value);
    if (u === null) return { fejl: T.fejl.link, felt: 'link' };
    if (!u && S.maal !== 'menu') return { fejl: T.fejl.tom, felt: 'link' };
    if (!u) { var navn = $('snavn').value.trim(), t = { fliser: 'sahten', tern: 'forno', markise: 'kaffe' }[S.stil] || P.t; return { kode: 'https://wasla.dk/menu/#t=' + t + (navn ? '&n=' + encodeURIComponent(navn) : '') + (bord ? '&b=' + bord : ''), proeve: true }; }
    return { kode: u };
  }
  function valg(bord) { var i = indhold(bord); return { stil: S.stil, navn: $('snavn').value.trim(), tekst: $('stekst').value.trim() || T.forslag[S.maal][0], under: i.under || '', kode: i.kode || 'https://wasla.dk/menu/', bord: bord || '', bordord: T.bord, i: i }; }
  function antal() { return Math.max(0, Math.min(60, parseInt($('borde').value, 10) || 0)); }
  function besked(tekst, fejl) { var b = $('besked'); b.textContent = tekst; b.classList.toggle('fejl', !!fejl); }
  var roert = false;
  function tegn() {
    var o = valg(antal() ? 1 : 0), i = o.i; ['link', 'wifinavn'].forEach(function (f) { $(f).removeAttribute('aria-invalid'); });
    try { Skilt.tegn($('cv'), 840, o); $('cv').style.opacity = i.fejl ? .35 : 1; } catch (e) { i = { fejl: T.fejl.lang, felt: 'link' }; $('cv').style.opacity = .35; }
    if (i.fejl) { besked(i.fejl, roert); if (roert) $(i.felt).setAttribute('aria-invalid', 'true'); } else besked((i.proeve ? T.proeve : T.klar) + (antal() ? ' ' + T.ark(antal()) + '.' : ''));
    return !i.fejl;
  }
  function klarTil() { roert = true; if (tegn()) return true; var i = indhold(0); $(i.felt || 'link').focus(); return false; }
  $('maal').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; S.maal = b.dataset.m; S.egenTekst = false; roert = false; tryk(this, 'm', S.maal); felter(); tegn(); });
  $('stile').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; S.stil = b.dataset.s; S.valgtStil = true; tryk(this, 's', S.stil); tegn(); });
  $('forslag').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; $('stekst').value = b.textContent; S.egenTekst = true; tegn(); });
  $('stekst').addEventListener('input', function () { S.egenTekst = true; tegn(); });
  $('snavn').addEventListener('input', function () { S.egetNavn = true; tegn(); });
  ['link', 'wifinavn', 'nkode', 'borde'].forEach(function (f) { $(f).addEventListener('input', tegn); });
  ['link', 'wifinavn'].forEach(function (f) { $(f).addEventListener('change', function () { roert = !!this.value.trim(); tegn(); }); });
  function filnavn() { return T.fil + '-' + ($('snavn').value.trim().toLowerCase().replace(/æ/g, 'ae').replace(/ø/g, 'oe').replace(/å/g, 'aa').normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || S.maal) + '.png'; }
  /* Åbnet inde i Instagram, Facebook og lignende kan siden hverken printe eller hente filer. Så vises skiltet som et billede, man kan holde fingeren på og gemme */
  var iApp = /FBA[NV]|FB_IAB|Instagram|Messenger|TikTok|musical_ly|BytedanceWebview|Snapchat|LinkedInApp|\bLine\//i.test(navigator.userAgent);
  function visBillede() {
    var c = document.createElement('canvas'), d = $('gemvis');
    if (!d) { d = document.createElement('dialog'); d.id = 'gemvis'; d.className = 'gemvis'; d.setAttribute('aria-label', T.skilt); body.appendChild(d); d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('.gluk')) d.close(); }); }
    Skilt.tegn(c, 1240, valg(antal() ? 1 : 0)); d.innerHTML = '<div><button type="button" class="gluk" aria-label="' + T.luk + '">&times;</button><p>' + T.hold + '</p><img alt="' + T.skilt + '" src="' + c.toDataURL('image/png') + '"></div>';
    if (!d.open) d.showModal();
  }
  $('png').addEventListener('click', function () {
    if (!klarTil()) return; if (iApp) return visBillede(); var c = document.createElement('canvas'); Skilt.tegn(c, { a6: 1240, a5: 1748, a4: 2480 }[$('str').value], valg(antal() ? 1 : 0));
    c.toBlob(function (b) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = filnavn(); body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); }, 'image/png');
  });
  $('sform').addEventListener('submit', function (e) {
    e.preventDefault(); if (!klarTil()) return; if (iApp) return visBillede(); var k = $('print'), str = $('str').value, n = antal(), F = { a6: [4, 95, 1122, 105, 148.5, 2, 'portrait', 210, 297], a5: [2, 138, 1630, 148.5, 210, 2, 'landscape', 297, 210], a4: [1, 196, 2315, 210, 297, 1, 'portrait', 210, 297] }[str];
    k.disabled = true; k.textContent = T.printer;
    setTimeout(function () {
      /* ens skilte fylder et helt ark, nummererede får hver sit bord */
      var c = document.createElement('canvas'), L2 = [], i, ark = $('ark'); if (n) for (i = 1; i <= n; i++) { Skilt.tegn(c, F[2], valg(i)); L2.push(c.toDataURL('image/png')); } else { Skilt.tegn(c, F[2], valg(0)); var d = c.toDataURL('image/png'); for (i = 0; i < F[0]; i++) L2.push(d); }
      var h = ''; for (i = 0; i < L2.length; i += F[0]) { h += '<section class="' + str + '" style="width:' + F[7] + 'mm;height:' + (F[8] - .3) + 'mm;grid-template-columns:repeat(' + F[5] + ',' + F[3] + 'mm);grid-auto-rows:' + (F[4] - .15) + 'mm">' + L2.slice(i, i + F[0]).map(function (x) { return '<div class="celle"><img alt="" src="' + x + '" style="width:' + F[1] + 'mm;height:' + (F[1] * Skilt.F).toFixed(2) + 'mm"></div>'; }).join('') + '</section>'; }
      ark.innerHTML = '<style>@page{size:A4 ' + F[6] + ';margin:0}</style>' + h; body.classList.add('printer');
      Promise.all(alle('img', ark).map(function (x) { return x.decode ? x.decode().catch(function () {}) : 0; })).then(function () { window.print(); var ryd = function () { body.classList.remove('printer'); ark.innerHTML = ''; k.disabled = false; k.textContent = T.print; }; if ('onafterprint' in window && !/iP(hone|ad|od)/.test(navigator.userAgent)) { addEventListener('afterprint', ryd, { once: true }); setTimeout(function () { if (body.classList.contains('printer') && document.hasFocus()) ryd(); }, 1500); } else setTimeout(ryd, 4000); });
    }, 30);
  });
  $('gsprog') && tryk($('gsprog'), 'gl', P.l);
  $('snavn').value = 'Café Sol'; $('snavn').addEventListener('focus', function () { if (!S.egetNavn) this.select(); });
  rk(); maalKnapper(); stile(); felter(); tegn(); Skilt.skrifter().then(tegn);
})();
