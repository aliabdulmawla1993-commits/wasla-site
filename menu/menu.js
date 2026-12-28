/* Gæstens menu. Åbnes af QR-koden: /menu/#n=Navn&t=sahten|forno|kaffe&b=7&l=da|en|ar
   n er stedets eget navn, t typen, b bordet, l sproget. Intet sendes nogen steder hen: listen bliver på gæstens telefon. */
(function () {
  'use strict';
  var M = window.MENU, I = { da: 0, en: 1, ar: 2 }, $ = function (id) { return document.getElementById(id); }, rod = document.documentElement;
  var T = {
    da: { titel: 'Menu', ex: 'Eksempel fra Wasla', ex2: 'Få jeres egen', morgen: 'Godmorgen', dag: 'Goddag', aften: 'God aften', bord: function (b) { return 'I sidder ved bord\u00a0' + b + '.'; }, filter: 'Er der noget, du ikke spiser? Tryk på det.',
      vegetar: 'Vegetarisk', vegansk: 'Vegansk', indeh: 'Indeholder ', og: ' og ', ikveg: 'Ikke vegetarisk', ikvgn: 'Ikke vegansk', loebe: 'Parmesan laves med osteløbe', ud: 'Udsolgt i dag', laeg: 'Læg på listen', saml: 'Ret listen', fjern: 'Fjern fra listen', tilf: 'Læg på listen: ', se: 'Læs om ',
      ret: function (n) { return n === 1 ? '1 ret' : n + ' retter'; }, vis: 'Vis til tjeneren', ingen: 'Ingen af de 14 almindelige allergener.', indhold: 'Indeholder:', luk: 'Luk', faerre: 'Færre', flere: 'Flere', lysnat: 'Dæmp lyset', lysdag: 'Tænd lyset',
      t: 'Til tjeneren', tb: 'Bord ', ta: 'Gæsten spiser ikke', tkun: { vegetar: 'Gæsten spiser vegetarisk', vegansk: 'Gæsten spiser vegansk' }, tl: function (l) { return { en: 'Gæsten læser menuen på engelsk', ar: 'Gæsten læser menuen på arabisk' }[l] || ''; }, sum: 'I alt', vend: 'Vend skærmen', tilbage: 'Tilbage til menuen', ryd: 'Ryd listen', sprog: 'Vis på dansk', note: 'Intet er bestilt, før tjeneren har set listen.',
      fod: ['Har du allergi, så sig det altid til tjeneren. Menuen hjælper dig med at vælge, men køkkenet ved bedst.', 'Priserne er inkl. moms.', 'Et eksempel lavet af Wasla. Retter og priser er opdigtede, og billederne er fra Pexels.', 'Sådan får I jeres egen QR-menu'] },
    en: { titel: 'Menu', ex: 'Example by Wasla', ex2: 'Get your own', morgen: 'Good morning', dag: 'Good afternoon', aften: 'Good evening', bord: function (b) { return 'You are at table\u00a0' + b + '.'; }, filter: 'Is there anything you don’t eat? Tap it.',
      vegetar: 'Vegetarian', vegansk: 'Vegan', indeh: 'Contains ', og: ' and ', ikveg: 'Not vegetarian', ikvgn: 'Not vegan', loebe: 'Parmesan is made with rennet', ud: 'Sold out today', laeg: 'Add to my list', saml: 'Update my list', fjern: 'Remove from my list', tilf: 'Add to my list: ', se: 'Read about ',
      ret: function (n) { return n === 1 ? '1 dish' : n + ' dishes'; }, vis: 'Show the waiter', ingen: 'None of the 14 common allergens.', indhold: 'Contains:', luk: 'Close', faerre: 'Fewer', flere: 'More', lysnat: 'Dim the lights', lysdag: 'Lights on',
      t: 'For the waiter', tb: 'Table ', ta: 'The guest does not eat', tkun: { vegetar: 'The guest eats vegetarian food', vegansk: 'The guest eats vegan food' }, sum: 'Total', vend: 'Turn the screen', tilbage: 'Back to the menu', ryd: 'Clear the list', sprog: 'Show in English', note: 'Nothing is ordered until the waiter has seen the list.',
      fod: ['If you have an allergy, always tell the waiter. The menu helps you choose, but the kitchen knows best.', 'Prices include VAT.', 'An example by Wasla. Dishes and prices are made up, and the photos are from Pexels.', 'Get your own QR menu'] },
    ar: { titel: 'القائمة', ex: 'نموذج من Wasla', ex2: 'اطلب قائمتك', morgen: 'صباح الخير', dag: 'نهاركم سعيد', aften: 'مساء الخير', bord: function (b) { return 'أنتم على الطاولة رقم\u00a0' + b + '.'; }, filter: 'هل هناك شيء لا تأكله؟ اضغط عليه.',
      vegetar: 'نباتي', vegansk: 'نباتي صرف', indeh: 'يحتوي على ', og: ' و', ikveg: 'ليس نباتياً', ikvgn: 'ليس نباتياً صرفاً', loebe: 'يُصنع البارميزان بمنفحة حيوانية', ud: 'نفد اليوم', laeg: 'أضف إلى قائمتي', saml: 'عدّل قائمتي', fjern: 'احذف من قائمتي', tilf: 'أضف إلى قائمتي: ', se: 'اقرأ عن ',
      ret: function (n) { return n === 1 ? 'طبق واحد' : n === 2 ? 'طبقان' : n < 11 ? n + ' أطباق' : n + ' طبقاً'; }, vis: 'اعرضها على النادل', ingen: 'لا يحتوي على أيّ من مسبّبات الحساسية الأربعة عشر الشائعة.', indhold: 'يحتوي على:', luk: 'إغلاق', faerre: 'أقلّ', flere: 'أكثر', lysnat: 'خفّف الإضاءة', lysdag: 'أضئ الشاشة',
      t: 'إلى النادل', tb: 'الطاولة ', ta: 'الضيف لا يأكل', tkun: { vegetar: 'الضيف يأكل طعاماً نباتياً', vegansk: 'الضيف يأكل طعاماً نباتياً صرفاً' }, sum: 'المجموع', vend: 'اقلب الشاشة', tilbage: 'العودة إلى القائمة', ryd: 'امسح القائمة', sprog: 'اعرض بالعربية', note: 'لا يُطلب شيء قبل أن يرى النادل القائمة.',
      fod: ['إذا كانت لديك حساسية، فأخبر النادل دائماً. القائمة تساعدك على الاختيار، لكن المطبخ أدرى.', 'الأسعار تشمل ضريبة القيمة المضافة.', 'نموذج من Wasla. الأطباق والأسعار غير حقيقية، والصور من Pexels.', 'احصلوا على قائمتكم الخاصة'] }
  };
  var PLUS = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M10 3v14M3 10h14"/></svg>', KRYDS = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16"/></svg>';
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function kr(n) { return '<bdi class="kr" dir="ltr">' + n.toLocaleString('da-DK') + ' kr.</bdi>'; }

  /* ---------- tilstand ---------- */
  var h = new URLSearchParams(location.hash.slice(1)), q = new URLSearchParams(location.search), indlejret = q.get('vis') === 'ind';
  function egen(o, k) { return k != null && Object.prototype.hasOwnProperty.call(o, k); }
  function rent(s, m) { return (s || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, m); }
  var S = { t: 'sahten', n: '', b: '7', l: '', uden: {}, kost: '', liste: {}, nat: false, om: {} };
  function hentHash() {
    S.t = egen(M.steder, h.get('t')) ? h.get('t') : 'sahten'; S.n = rent(h.get('n'), 40); S.b = rent(h.get('b'), 4).replace(/[^\p{L}\p{N}]/gu, '') || '7';
    if (egen(I, h.get('l'))) S.l = h.get('l');
  }
  hentHash();
  var NOEGLE = 'wasla-menu-' + S.t;
  function gem() { if (indlejret) return; try { sessionStorage.setItem(NOEGLE, JSON.stringify({ liste: S.liste, uden: S.uden, kost: S.kost, l: S.l, hl: h.get('l'), nat: S.nat })); } catch (e) {} }
  if (!indlejret) try { var g = JSON.parse(sessionStorage.getItem(NOEGLE) || 'null'); if (g) { S.liste = g.liste || {}; S.uden = g.uden || {}; S.kost = g.kost || ''; S.nat = !!g.nat; if (egen(I, g.l) && (!h.get('l') || g.hl === h.get('l'))) S.l = g.l; } } catch (e) {}
  if (!S.l) S.l = (navigator.languages || [navigator.language || 'en']).map(function (x) { x = x.toLowerCase().slice(0, 2); return { da: 'da', nb: 'da', nn: 'da', no: 'da', sv: 'da', ar: 'ar', en: 'en' }[x]; }).filter(Boolean)[0] || 'en';

  function sted() { return M.steder[S.t]; }
  function alle() { return sted().grupper.reduce(function (a, g) { return a.concat(g.retter); }, []); }
  function ret(id) { return alle().filter(function (r) { return r[0] === id; })[0]; }
  function pris(r) { var o = S.om[r[0]]; return o && o.p != null ? o.p : r[1]; }
  function udsolgt(r) { var o = S.om[r[0]]; return !!(o && o.ud); }
  function ord(kode, l) { return M.INDHOLD[kode][I[l]]; }
  function lille(s, l) { return l === 'ar' ? s : s.charAt(0).toLowerCase() + s.slice(1); }
  function saml(a, l) { var og = T[l].og; return a.length < 2 ? a.join('') : l === 'ar' ? a.join(og) : a.slice(0, -1).join(', ') + og + a[a.length - 1]; }
  /* hvorfor passer retten ikke? tom tekst = den passer */
  function grund(r, l) {
    l = l || S.l; var t = T[l], x = r[2].filter(function (k) { return S.uden[k]; });
    if (x.length) return t.indeh + saml(x.map(function (k) { return lille(ord(k, l), l); }), l);
    if (S.kost && r[3] === 'loebe') return t.loebe;
    if (S.kost === 'vegetar' && !r[3]) return t.ikveg;
    if (S.kost === 'vegansk' && r[3] !== 'vegansk') return t.ikvgn;
    return '';
  }

  /* ---------- tegn ---------- */
  function hoved() {
    var t = T[S.l], s = sted(), navn = S.n || s.navn[S.l], k = new Date().getHours();
    rod.lang = S.l; rod.dir = S.l === 'ar' ? 'rtl' : 'ltr'; rod.dataset.t = S.t; rod.dataset.lys = S.nat ? 'nat' : 'dag';
    document.title = t.titel + ' · ' + navn + ' · ' + t.ex;
    $('ex1').textContent = t.ex; $('ex2').textContent = t.ex2; $('navn').textContent = navn; $('navn').classList.toggle('lang', navn.length > 13);
    $('slags').textContent = S.n ? t.titel : s.slags[S.l];
    $('hej').innerHTML = '<span>' + (k >= 5 && k < 11 ? t.morgen : k >= 11 && k < 17 ? t.dag : t.aften) + '.</span> <span>' + esc(t.bord(S.b)) + '</span>';
    [].forEach.call(document.querySelectorAll('.sprog button'), function (b) { b.setAttribute('aria-pressed', b.dataset.l === S.l); });
    $('lys').setAttribute('aria-pressed', S.nat); $('lys').setAttribute('aria-label', S.nat ? t.lysdag : t.lysnat); $('lys').title = S.nat ? t.lysdag : t.lysnat;
    $('fod').innerHTML = '<p><b>' + t.fod[0] + '</b></p><p>' + t.fod[1] + '</p><p>' + t.fod[2] + '</p><p><a href="/qr-menu/">' + t.fod[3] + '</a></p>';
  }
  function chips() {
    var t = T[S.l], har = {}; alle().forEach(function (r) { r[2].forEach(function (k) { har[k] = (har[k] || 0) + 1; }); });
    var k = Object.keys(har).sort(function (a, b) { return (b === 'svin') - (a === 'svin') || har[b] - har[a]; });
    $('ft').textContent = t.filter;
    $('chips').innerHTML = k.map(function (x) { return '<button type="button" class="chip" data-uden="' + x + '" aria-pressed="' + !!S.uden[x] + '">' + ord(x, S.l) + '</button>'; }).join('') +
      ['vegetar', 'vegansk'].map(function (x, i) { return '<button type="button" class="chip' + (i ? '' : ' sep') + '" data-kost="' + x + '" aria-pressed="' + (S.kost === x) + '">' + t[x] + '</button>'; }).join('');
  }
  function kort(r, tal) {
    var t = T[S.l], d = r[5][S.l], bil = r[4] ? '<img src="/media/menu/' + r[0] + '.webp" width="180" height="180" alt="" loading="lazy" decoding="async">' : '';
    var aabn = '<button type="button" class="aab" data-se="' + r[0] + '" aria-label="' + esc(t.se + d[0]) + '">';
    var p = '<button type="button" class="plus" data-plus="' + r[0] + '"></button>';
    if (tal) return '<article class="tal" data-id="' + r[0] + '">' + aabn + '<span class="fad">' + bil + '</span><h3>' + d[0] + '</h3><p class="kort">' + d[1] + '</p><span class="pris"></span><span class="maerke"></span></button>' + p + '</article>';
    return '<article class="raek" data-id="' + r[0] + '">' + aabn + '<span class="top"><h3>' + d[0] + '</h3><span class="prik"></span><span class="pris"></span></span><p class="kort">' + d[1] + '</p><span class="maerke"></span></button>' + p + '</article>';
  }
  function menu() {
    var g = sted().grupper;
    $('kat').innerHTML = g.map(function (x, i) { return '<a href="#g-' + x.id + '" data-g="' + x.id + '"' + (i ? '' : ' aria-current="true"') + '>' + x.navn[S.l] + '</a>'; }).join('');
    $('menu').innerHTML = g.map(function (x) { var tal = x.form === 'tallerken'; return '<section class="gr" id="g-' + x.id + '"><h2>' + x.navn[S.l] + '</h2><div class="' + (tal ? 'borde' : 'raekker') + '">' + x.retter.map(function (r) { return kort(r, tal); }).join('') + '</div></section>'; }).join('');
    spion();
  }
  function status() {
    var t = T[S.l], antal = 0, sum = 0;
    alle().forEach(function (r) {
      var el = document.querySelector('[data-id="' + r[0] + '"]'), n = S.liste[r[0]] || 0, u = udsolgt(r), g = u ? '' : grund(r); if (!el) return;
      if (u && n) { delete S.liste[r[0]]; n = 0; }
      antal += n; sum += n * pris(r);
      el.classList.toggle('valgt', n > 0); el.classList.toggle('nej', !!g); el.classList.toggle('ud', u);
      el.querySelector('.pris').innerHTML = kr(pris(r)); el.querySelector('.maerke').textContent = u ? t.ud : g;
      var p = el.querySelector('.plus'); p.innerHTML = n ? '<span>' + n + '</span>' : PLUS; p.setAttribute('aria-label', t.tilf + r[5][S.l][0] + (n ? ' (' + n + ')' : '')); p.disabled = u;
    });
    $('bar').classList.toggle('op', antal > 0); $('bart').innerHTML = esc(t.ret(antal)) + ' · ' + kr(sum); $('barv').textContent = t.vis;
  }
  function tegn() { hoved(); chips(); menu(); status(); }

  /* ---------- hvilken del af menuen er fremme? ---------- */
  var io = null;
  function spion() {
    if (io) io.disconnect(); if (!window.IntersectionObserver) return; var set = {};
    io = new IntersectionObserver(function (e) {
      e.forEach(function (x) { set[x.target.id.slice(2)] = x.isIntersecting; });
      var nu = sted().grupper.map(function (g) { return g.id; }).filter(function (i) { return set[i]; })[0]; if (!nu) return;
      [].forEach.call($('kat').children, function (a) { if (a.dataset.g === nu) { if (a.getAttribute('aria-current') !== 'true') { a.setAttribute('aria-current', 'true'); var k = $('kat'); k.scrollTo({ left: a.offsetLeft - k.offsetLeft - k.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' }); } } else a.removeAttribute('aria-current'); });
    }, { rootMargin: '-80px 0px -55% 0px' });
    [].forEach.call(document.querySelectorAll('.gr'), function (s) { io.observe(s); });
  }

  /* ---------- én ret ---------- */
  function visRet(id) {
    var r = ret(id), t = T[S.l], d = r[5][S.l], n = Math.max(1, S.liste[id] || 1), har = S.liste[id] || 0, u = udsolgt(r), g = grund(r), a = $('ark');
    function ind() {
      a.innerHTML = '<button type="button" class="luk" aria-label="' + t.luk + '">' + KRYDS + '</button>' + (r[4] ? '<img class="stort" src="/media/menu/' + id + '.webp" width="190" height="190" alt="">' : '') +
        '<h2 id="arkh">' + d[0] + '</h2><p class="lang">' + (d[2] || d[1]) + '</p><p class="indh">' + (r[2].length ? '<b>' + t.indhold + '</b> ' + saml(r[2].map(function (k) { return lille(ord(k, S.l), S.l); }), S.l) + '.' : t.ingen) + (r[3] === 'vegansk' || r[3] === 'vegetar' ? ' ' + t[r[3]] + '.' : r[3] === 'loebe' ? ' ' + t.loebe + '.' : '') + '</p>' +
        (g ? '<p class="advar" style="margin:0 0 14px;font-size:16px">' + g + '</p>' : '') +
        '<div class="koeb">' + (u ? '' : '<div class="antal"><button type="button" data-a="-1" aria-label="' + t.faerre + '">−</button><output aria-live="polite">' + n + '</output><button type="button" data-a="1" aria-label="' + t.flere + '">+</button></div>') + '<button type="button" class="laeg"' + (u ? ' disabled' : '') + '></button></div>';
      knap();
    }
    function knap() { a.querySelector('.laeg').innerHTML = u ? t.ud : n === 0 ? t.fjern : (har ? t.saml : t.laeg) + ' · ' + kr(n * pris(r)); }
    ind(); a.onclick = function (e) {
      var b = e.target.closest('button');
      if (e.target === a || (b && b.className === 'luk')) return a.close();
      if (!b) return;
      if (b.dataset.a) { n = Math.max(har ? 0 : 1, Math.min(20, n + +b.dataset.a)); a.querySelector('output').textContent = n; knap(); }
      else if (b.className === 'laeg') { if (n) S.liste[id] = n; else delete S.liste[id]; a.close(); status(); plop(id); gem(); }
    };
    a.showModal(); a.scrollTop = 0;
  }
  function plop(id) { var f = document.querySelector('[data-id="' + id + '"] .fad, [data-id="' + id + '"] .plus'); if (!f) return; f.classList.remove('plop'); void f.offsetWidth; f.classList.add('plop'); }

  /* ---------- listen til tjeneren: altid på dansk først ---------- */
  var tl = 'da', vendt = false, laas = null;
  function seddel() {
    var t = T[tl], gaest = S.l, d = $('tjener'), sum = 0;
    var rk = alle().filter(function (r) { return S.liste[r[0]]; }).map(function (r) { var n = S.liste[r[0]], under = tl === 'da' && gaest !== 'da' ? r[5][gaest][0] : tl !== 'da' ? r[5].da[0] : ''; sum += n * pris(r);
      if (under === r[5][tl][0]) under = '';
      var g = grund(r, tl);
      return '<li><b>' + n + ' ×</b><span>' + r[5][tl][0] + (g ? '<em>' + g + '</em>' : '') + (under ? '<small><bdi>' + under + '</bdi></small>' : '') + '</span><span class="p">' + kr(n * pris(r)) + '</span></li>'; }).join('');
    var ik = Object.keys(S.uden).filter(function (k) { return S.uden[k]; }).map(function (k) { return ord(k, tl); });
    d.lang = tl; d.dir = tl === 'ar' ? 'rtl' : 'ltr';
    d.innerHTML = '<div class="seddel' + (vendt ? ' vendt' : '') + '"><header><b>' + t.tb + esc(S.b) + '</b><span>' + t.t + '</span></header>' +
      (ik.length ? '<div class="advar"><span>' + t.ta + '</span>' + ik.join(', ') + '</div>' : '') + (S.kost ? '<div class="advar" style="background:#1d6b3a">' + t.tkun[S.kost] + '</div>' : '') +
      '<ul>' + rk + '</ul><div class="sum"><span>' + t.sum + '</span>' + kr(sum) + '</div><p class="note">' + (tl === 'da' && gaest !== 'da' ? t.tl(gaest) + '. ' : '') + t.note + '</p>' +
      '<div class="knapper"><button type="button" data-k="vend">' + t.vend + '</button><button type="button" data-k="' + (gaest === 'da' ? 'ryd' : 'sprog') + '">' + (gaest === 'da' ? t.ryd : T[tl === 'da' ? gaest : 'da'].sprog) + '</button><button type="button" class="m" data-k="luk">' + T[gaest].tilbage + '</button></div></div>';
  }
  function visTjener() { tl = 'da'; vendt = false; seddel(); $('tjener').showModal(); try { navigator.wakeLock && navigator.wakeLock.request('screen').then(function (x) { laas = x; }, function () {}); } catch (e) {} }
  $('tjener').addEventListener('close', function () { if (laas) { laas.release(); laas = null; } });
  $('tjener').onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return; var k = b.dataset.k;
    if (k === 'vend') { vendt = !vendt; this.querySelector('.seddel').classList.toggle('vendt', vendt); }
    else if (k === 'sprog') { tl = tl === 'da' ? S.l : 'da'; seddel(); }
    else if (k === 'ryd') { S.liste = {}; this.close(); status(); gem(); }
    else this.close();
  };

  /* ---------- tryk ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button,a'); if (!b) return; var d = b.dataset;
    if (d.l) { S.l = d.l; var y = scrollY; tegn(); scrollTo(0, y); gem(); }
    else if (d.uden) { S.uden[d.uden] = !S.uden[d.uden]; b.setAttribute('aria-pressed', S.uden[d.uden]); status(); gem(); }
    else if (d.kost) { S.kost = S.kost === d.kost ? '' : d.kost; [].forEach.call(document.querySelectorAll('[data-kost]'), function (x) { x.setAttribute('aria-pressed', x.dataset.kost === S.kost); }); status(); gem(); }
    else if (d.plus) { var r = ret(d.plus); if (udsolgt(r)) return; S.liste[d.plus] = Math.min(20, (S.liste[d.plus] || 0) + 1); status(); plop(d.plus); gem(); }
    else if (d.se) visRet(d.se);
    else if (b.id === 'lys') { S.nat = !S.nat; hoved(); gem(); }
    else if (b.id === 'vis') visTjener();
    else if (d.g) { e.preventDefault(); $('g-' + d.g).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  });

  /* ---------- ejerens side taler med menuen her (kun fra wasla.dk selv) ---------- */
  window.addEventListener('message', function (e) {
    if (e.origin !== location.origin || !e.data || e.data.wasla !== 'menu') return; var d = e.data, nyt = false;
    if (egen(M.steder, d.t) && d.t !== S.t) { S.t = d.t; S.liste = {}; S.uden = {}; S.kost = ''; nyt = true; }
    if (d.n != null && rent(d.n, 40) !== S.n) { S.n = rent(d.n, 40); hoved(); }
    if (egen(I, d.l) && d.l !== S.l) { S.l = d.l; nyt = true; }
    if (d.om) S.om = d.om;
    if (nyt) { tegn(); scrollTo(0, 0); } else status();
    if (d.rul) { var el = document.querySelector('[data-id="' + d.rul + '"]'); if (el) scrollTo({ top: el.getBoundingClientRect().top + scrollY - 150, behavior: 'smooth' }); }
  });
  document.body.classList.toggle('indlejret', indlejret);
  tegn();
  if (indlejret && parent !== window) parent.postMessage({ wasla: 'klar' }, location.origin);
})();
