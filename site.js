/* Wasla – fælles script: mobilmenu, ring-knap, bundbjælke, samtykke og Google Analytics 4. Indstillinger i config.js. */
(function () {
  var C = window.WASLA_CONFIG || {};
  var lang = (document.documentElement.lang || 'da').slice(0, 2);
  var X = {
    da: { book: 'Book en snak', ring: 'Ring', menu: 'Menu', close: 'Luk menu', call: 'Ring til Wasla',
      cTxt: 'Må vi bruge cookies til statistik (Google Analytics)? Du kan altid ændre dit valg under Cookies nederst på siden.', yes: 'Ja tak', no: 'Nej tak', more: 'Læs mere', ck: 'Cookies', priv: '/privatliv.html' },
    en: { book: 'Book a chat', ring: 'Call', menu: 'Menu', close: 'Close menu', call: 'Call Wasla',
      cTxt: 'May we use cookies for statistics (Google Analytics)? You can change your choice any time under Cookies at the bottom of the page.', yes: 'Yes', no: 'No thanks', more: 'Privacy policy', ck: 'Cookies', priv: '/privatliv.html' },
    ar: { book: 'احجز محادثة', ring: 'اتصل', menu: 'القائمة', close: 'إغلاق القائمة', call: 'اتصل بوصلة',
      cTxt: 'هل تسمح لنا باستخدام ملفات تعريف الارتباط للإحصاءات (Google Analytics)؟ يمكنك تغيير اختيارك في أي وقت من رابط «الكوكيز» أسفل الصفحة.', yes: 'نعم', no: 'لا شكرًا', more: 'اقرأ المزيد', ck: 'الكوكيز', priv: '/privatliv.html' }
  }[lang] || null;
  if (!X) return;
  var TEL = 'tel:+4560484470';

  /* ---------- Google Analytics 4 med samtykke ---------- */
  var KEY = 'wasla-consent';
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  window.dataLayer = window.dataLayer || [];
  var gaOn = false;
  function loadGA() {
    if (gaOn || !C.GA_ID) return; gaOn = true;
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', C.GA_ID, { anonymize_ip: true });
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(C.GA_ID); document.head.appendChild(s);
  }
  /* Events sendes kun, når GA er slået til efter samtykke. */
  window.wTrack = function (name, params) { if (gaOn && window.gtag) gtag('event', name, params || {}); };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var h = a.getAttribute('href') || '';
    if (/^tel:/i.test(h)) wTrack('click_tel', { link_url: h, placement: a.dataset.place || '' });
    else if (/wa\.me\//i.test(h)) wTrack('click_whatsapp', { link_url: h.split('?')[0], placement: a.dataset.place || '' });
  }, true);

  function consentBox() {
    if (!C.GA_ID) return;
    var v = read();
    if (v === 'yes') return loadGA();
    if (window.WASLA_DEMO) return; /* 3D-demoerne viser ingen boks: uden et tidligere ja er der ingen statistik */
    if (v === 'no') return;
    askConsent();
  }
  /* Fortryd: statistikken stopper med det samme, og Googles cookies slettes */
  function stopGA() {
    gaOn = false; window['ga-disable-' + C.GA_ID] = true;
    document.cookie.split(';').forEach(function (c) { var n = c.split('=')[0].trim(); if (/^_ga/.test(n)) ['', ';domain=' + location.hostname, ';domain=.' + location.hostname.replace(/^www\./, '')].forEach(function (d) { document.cookie = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + d; }); });
  }
  function askConsent() {
    if (document.querySelector('.wcons')) return;
    var css = document.createElement('style');
    css.textContent = '.wcons{position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483600;max-width:520px;margin:0 auto;background:#1b36c8;color:#eef2fa;border:1px solid rgba(238,242,250,.18);border-radius:18px;padding:16px 18px;box-shadow:0 20px 60px rgba(0,0,0,.4);font:14px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}' +
      '.wcons p{margin:0 0 12px}.wcons a{color:#ffb07c}.wcons div{display:flex;gap:10px;flex-wrap:wrap}' +
      /* ja og nej skal være lige tydelige */
      '.wcons button{min-height:44px;min-width:104px;padding:0 18px;border-radius:99px;font:600 15px system-ui,sans-serif;cursor:pointer;border:1px solid #ffb07c;background:#ffb07c;color:#131b4a}.wcons button:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
      'html.has-bbar .wcons{bottom:calc(76px + env(safe-area-inset-bottom))}';
    document.head.appendChild(css);
    var box = document.createElement('div'); box.className = 'wcons'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Cookies');
    box.innerHTML = '<p>' + X.cTxt + ' <a href="' + X.priv + '">' + X.more + '</a></p><div><button type="button" class="y">' + X.yes + '</button><button type="button" class="n">' + X.no + '</button></div>';
    document.body.appendChild(box);
    box.querySelector('.y').onclick = function () { store('yes'); box.remove(); window['ga-disable-' + C.GA_ID] = false; loadGA(); };
    box.querySelector('.n').onclick = function () { store('no'); box.remove(); stopGA(); };
  }

  /* Link i bunden af siden, så valget altid kan ændres */
  document.addEventListener('click', function (e) { var k = e.target.closest && e.target.closest('[data-cookies]'); if (k && C.GA_ID) { e.preventDefault(); askConsent(); var j = document.querySelector('.wcons button'); if (j) j.focus(); } });
  function cookieLink() {
    if (!C.GA_ID || window.WASLA_DEMO) return;
    document.querySelectorAll('footer').forEach(function (f) { /* QR-siden har en sidefod på hvert sprog */
      var p = f.querySelectorAll('a[href*="privatliv"]'); p = p[p.length - 1];
      if (!p || f.querySelector('[data-cookies]')) return;
      var a = p.cloneNode(false); a.removeAttribute('id'); a.removeAttribute('data-t'); a.href = '/privatliv.html#cookies'; a.setAttribute('data-cookies', ''); a.textContent = X.ck;
      p.parentNode.insertBefore(a, p.nextSibling); p.parentNode.insertBefore(document.createTextNode(' '), a);
    });
  }

  /* ---------- Årstallet nederst på siden følger med ---------- */
  function aarstal() {
    var y = new Date().getFullYear(); if (y < 2026) return;
    document.querySelectorAll('footer, footer .fine, footer span').forEach(function (e) {
      if (e.className === 'yr') { e.textContent = y; return; }
      var t = e.firstChild; if (t && t.nodeType === 3 && /^\s*© 20\d\d /.test(t.data)) t.data = t.data.replace(/20\d\d/, y); });
  }

  /* ---------- Store trykflader i footeren (min. 44 px) ---------- */
  var fcss = document.createElement('style');
  fcss.textContent = '@media(max-width:900px){footer a{display:inline-flex;align-items:center;min-height:44px;padding:0 2px}footer a+a{margin-inline-start:2px}}';
  document.head.appendChild(fcss);

  /* ---------- Header: mobilmenu og ring-knap ---------- */
  var wrap = document.querySelector('header.top .wrap');
  var hasMenu = wrap && wrap.querySelector('.menu');
  var css = document.createElement('style');
  css.textContent =
    '.burger,.htel{display:none;width:44px;height:44px;border:0;background:none;color:inherit;cursor:pointer;padding:0;align-items:center;justify-content:center;flex:none;border-radius:50%}' +
    '.burger{flex-direction:column;gap:7px}.burger span{display:block;width:24px;height:2px;background:currentColor;border-radius:2px;transition:transform .3s}' +
    '.burger[aria-expanded="true"] span:first-child{transform:translateY(4.5px) rotate(45deg)}.burger[aria-expanded="true"] span:last-child{transform:translateY(-4.5px) rotate(-45deg)}' +
    '.htel{border:1.5px solid currentColor}.htel svg{width:20px;height:20px}' +
    '.mnav{position:fixed;inset:0;z-index:2147482500;background:rgba(19,27,74,.55);opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s}.mnav.open{opacity:1;visibility:visible}' +
    '.mnav .sheet{background:#1b36c8;color:#eef2fa;padding:92px 24px 28px;display:flex;flex-direction:column;transform:translateY(-16px);transition:transform .35s cubic-bezier(.2,.75,.15,1);border-radius:0 0 26px 26px;max-height:100dvh;overflow:auto}' +
    '.mnav.open .sheet{transform:none}.mnav .sheet a{font:700 28px/1.15 "Schibsted Grotesk",system-ui,sans-serif;letter-spacing:-.02em;color:inherit;text-decoration:none;padding:14px 0;border-bottom:1px solid rgba(238,242,250,.12)}' +
    '.mnav .sheet a.cta{margin-top:22px;border:0;background:#ffb07c;color:#1b36c8;border-radius:99px;text-align:center;font-size:18px;padding:16px}' +
    '.mnav .mg{border-bottom:1px solid rgba(238,242,250,.12)}.mnav .mgt{display:flex;align-items:center}.mnav .sheet .mgt a{flex:1;border:0}.mnav .mgt button{flex:none;display:grid;place-items:center;width:52px;height:52px;margin-inline-end:-10px;border:0;border-radius:50%;background:none;color:inherit;cursor:pointer}.mnav .mgt svg{width:20px;height:20px;transition:transform .25s}.mnav .mgt button[aria-expanded="true"] svg{transform:rotate(180deg)}' +
    '.mnav .mgu{display:grid;grid-template-columns:1fr 1fr;gap:4px 14px;padding:0 0 16px}.mnav .mgu[hidden]{display:none}.mnav .sheet .mgu a{display:block;border:0;padding:8px 0;font-weight:600;font-size:17px;line-height:1.25;letter-spacing:0}.mnav .mgu span{display:block;margin-top:2px;font-weight:400;font-size:14px;color:#c7d0ff}.mnav .sheet button:focus-visible{outline:2px solid #ffb07c}' +
    '.mnav .sheet a:focus-visible,.burger:focus-visible,.htel:focus-visible{outline:2px solid #ffb07c;outline-offset:3px}' +
    'header.top.navopen{z-index:2147482600!important;transform:none!important;background:#1b36c8!important;box-shadow:none!important}' +
    'header.top.navopen,header.top.navopen a,header.top.navopen .logo,header.top.navopen .brand{color:#eef2fa!important}' +
    'html.navlock,html.navlock body{overflow:hidden!important}html.navlock .bbar,html.navlock #wc-b,html.navlock .wcons{display:none!important}' +
    'html:has(#wc.on) .wcons{display:none!important}' +
    '.bbar{display:none}' +
    '@media(max-width:1020px){.burger,.htel{display:flex}.burger{margin-inline-start:4px}.htel{margin-inline-start:auto}header.top .wrap{column-gap:10px!important}header.top .wrap>.pill{display:none}header.top .wrap>.tel{display:none}' +
    'html.has-bbar .bbar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:2147482000;gap:10px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(22,42,160,.96);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-top:1px solid rgba(238,242,250,.12)}' +
    '.bbar a{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;border-radius:99px;font:700 16px "Schibsted Grotesk",system-ui,sans-serif;text-decoration:none;color:#eef2fa;border:1.5px solid rgba(238,242,250,.4)}' +
    '.bbar a.b{background:#ffb07c;color:#1b36c8;border-color:#ffb07c}.bbar svg{width:18px;height:18px}' +
    'html.has-bbar footer.foot{padding-bottom:calc(96px + env(safe-area-inset-bottom))}html.has-bbar #wc-b{display:none!important}}';
  document.head.appendChild(css);
  var PH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>';
  var home = lang === 'da' ? '/' : '/' + lang + '/';
  var kontakt = document.getElementById('kontakt') ? '#kontakt' : home + (lang === 'da' ? 'kontakt/' : 'contact/');

  if (hasMenu && !document.getElementById('mnav')) {
    var t = document.createElement('a'); t.className = 'htel'; t.href = TEL; t.setAttribute('aria-label', X.call); t.dataset.place = 'header'; t.innerHTML = PH; wrap.appendChild(t);
    var b = document.createElement('button'); b.type = 'button'; b.className = 'burger';
    b.setAttribute('aria-label', X.menu); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'mnav'); b.innerHTML = '<span></span><span></span>';
    wrap.appendChild(b);
    var ov = document.createElement('div'); ov.className = 'mnav'; ov.id = 'mnav';
    var sheet = document.createElement('nav'); sheet.className = 'sheet'; sheet.setAttribute('aria-label', X.menu);
    /* punkterne er de samme som i fanerne øverst; en fane med undersider kan foldes ud */
    var fyld = function () {
      var m = wrap.querySelector('.menu:not([hidden])'); sheet.textContent = '';
      [].slice.call(m.children).forEach(function (n, i) {
        if (n.tagName === 'A') { var x = n.cloneNode(true); x.removeAttribute('class'); sheet.appendChild(x); return; }
        var g = document.createElement('div'), t = document.createElement('div'), l = n.querySelector('a').cloneNode(true), k = n.querySelector('button').cloneNode(true), u = document.createElement('div');
        g.className = 'mg'; t.className = 'mgt'; u.className = 'mgu'; u.id = 'mgu' + i; l.removeAttribute('class');
        [].slice.call(n.querySelectorAll('.mp a')).forEach(function (a) { var c = a.cloneNode(true); u.appendChild(c); });
        var aaben = !!n.querySelector('.mp a[aria-current]'); u.hidden = !aaben; k.setAttribute('aria-controls', u.id); k.setAttribute('aria-expanded', String(aaben));
        k.addEventListener('click', function () { u.hidden = !u.hidden; k.setAttribute('aria-expanded', String(!u.hidden)); });
        t.appendChild(l); t.appendChild(k); g.appendChild(t); g.appendChild(u); sheet.appendChild(g);
      });
      var c = document.createElement('a'); c.href = kontakt; c.className = 'cta'; c.textContent = X.book; sheet.appendChild(c);
    };
    ov.appendChild(sheet); document.body.appendChild(ov);
    var header = wrap.closest('header');
    var set = function (open) {
      ov.classList.toggle('open', open); header.classList.toggle('navopen', open);
      document.documentElement.classList.toggle('navlock', open);
      if (open) fyld();
      b.setAttribute('aria-expanded', String(open)); b.setAttribute('aria-label', open ? X.close : X.menu);
      if (open) { var f = sheet.querySelector('a'); if (f) f.focus({ preventScroll: true }); }
    };
    b.addEventListener('click', function () { set(b.getAttribute('aria-expanded') !== 'true'); });
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.classList.contains('open')) { set(false); b.focus(); } });
    window.addEventListener('resize', function () { if (innerWidth > 1020 && ov.classList.contains('open')) set(false); });
  }

  /* ---------- Fanerne på computer: pilen folder ud, og Escape eller et klik udenfor lukker ---------- */
  var MI = [].slice.call(document.querySelectorAll('.menu.faner .mi'));
  function luk(undtagen) { MI.forEach(function (m) { if (m !== undtagen) { m.classList.remove('open'); m.querySelector('button').setAttribute('aria-expanded', 'false'); } }); }
  MI.forEach(function (m) {
    var k = m.querySelector('button');
    k.addEventListener('click', function () { var on = !m.classList.contains('open'); luk(); m.classList.toggle('luk', !on); m.classList.toggle('open', on); k.setAttribute('aria-expanded', String(on)); });
    m.addEventListener('mouseenter', function () { luk(m); });
    m.addEventListener('mouseleave', function () { m.classList.remove('luk'); });
    m.addEventListener('focusout', function (e) { if (!m.contains(e.relatedTarget)) luk(); });
  });
  if (MI.length) {
    document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; MI.forEach(function (m) { if (m.matches(':hover')) m.classList.add('luk'); if (m.classList.contains('open')) { m.querySelector('button').focus(); } }); luk(); });
    document.addEventListener('click', function (e) { if (!e.target.closest('.mi')) luk(); });
    /* på mobil rulles den valgte fane ind, så man kan se, hvor man er */
    var nu = document.querySelector('.menu.faner:not([hidden])>[aria-current],.menu.faner:not([hidden]) .mi>a[aria-current],.menu.faner:not([hidden]) .mi>a.her'), fm = nu && nu.closest('.menu');
    if (fm && fm.scrollWidth > fm.clientWidth) { var r = nu.getBoundingClientRect(), f = fm.getBoundingClientRect(); fm.scrollLeft += r.left + r.width / 2 - f.left - f.width / 2; }
  }

  /* ---------- Topbjælken får baggrund, når man ruller. Også uden fx.js og med "reducer bevægelse" ---------- */
  var tb = document.querySelector('header.top');
  if (tb) { var rul = function () { tb.classList.toggle('sc', window.scrollY > 20); }; window.addEventListener('scroll', rul, { passive: true }); rul(); }

  /* ---------- Chatboblen viger, når en kontaktformular er på skærmen, så den ikke dækker felterne ---------- */
  var fo = document.querySelector('#cf,#fm,#of');
  if (fo && 'IntersectionObserver' in window) {
    var fs = document.createElement('style'); fs.textContent = '#wc-b{transition:opacity .2s,visibility .2s}html.ved-form #wc-b,html.ved-form .wx-fab{opacity:0;visibility:hidden}'; document.head.appendChild(fs);
    new IntersectionObserver(function (e) { document.documentElement.classList.toggle('ved-form', e[0].isIntersecting); }).observe(fo);
  }

  /* ---------- Fast bundbjælke på forsiden og branchesiderne (mobil) ---------- */
  var p = location.pathname;
  if (/^\/(index\.html)?$|^\/(en|ar)\/(index\.html)?$|^\/(hjemmeside-til|webdesigner|case)-[^/]+\/|^\/hvad-koster-en-hjemmeside\/|^\/saelg-selv\/|^\/(some|skabeloner|sammen)(\.html)?$/.test(p) || document.documentElement.hasAttribute('data-bjaelke')) {
    document.documentElement.classList.add('has-bbar');
    var bar = document.createElement('div'); bar.className = 'bbar';
    bar.innerHTML = '<a href="' + TEL + '" data-place="bundbjaelke">' + PH + X.ring + '</a><a class="b" href="' + kontakt + '" data-wchat="book" data-place="bundbjaelke">' + X.book + '</a>';
    document.body.appendChild(bar);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { cookieLink(); aarstal(); consentBox(); }); else { cookieLink(); aarstal(); consentBox(); }
})();
