/* Wasla mikro: 11 små bevægelser på knapper, links, valg og formularer.
   Brug: <script src="/mikro.js" data-m="fill ring" defer></script>
   Knapper: relay (pil-stafet) · roll (bogstaver ruller) · fill (firkant fylder) · trace (linje tegnes rundt) · tilt (pil tipper) · brackets (hjørner lukker)
   Altid med: pen-understregning, plus til kryds, hop ved valg, "Sendt". Markøren bliver til en ring, så den ikke dækker teksten. ghost:<navn> giver .btn.ghost sin egen. */
(function () {
  var d = document, w = window, me = d.currentScript, cfg = ((me && me.dataset.m) || 'relay').split(/\s+/);
  var still = w.matchMedia('(prefers-reduced-motion: reduce)').matches, SP = 'cubic-bezier(.3,1.45,.45,1)', EZ = 'cubic-bezier(.65,0,.2,1)';
  var KINDS = ['relay', 'roll', 'fill', 'trace', 'tilt', 'brackets'], main = 'relay', ghost = '';
  cfg.forEach(function (c) { if (KINDS.indexOf(c) > -1) main = c; else if (/^ghost:/.test(c)) ghost = c.slice(6); });
  var L = (d.documentElement.lang || 'da').slice(0, 2);
  var ARW = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 12h15M13 6l6 6-6 6'/%3E%3C/svg%3E\")";
  var css = 'mk-l,mk-i,mk-w,mk-c,mk-f,mk-b{display:inline-block}.mk{position:relative;isolation:isolate}' +
    'mk-l{transition:color .3s}' +
    'mk-i{position:relative;flex:none;width:1.2em;height:1.2em;overflow:hidden;vertical-align:-.22em;margin-inline-start:.55em}' +
    'mk-i::before,mk-i::after{content:"";position:absolute;inset:0;background:currentColor;-webkit-mask:' + ARW + ' center/contain no-repeat;mask:' + ARW + ' center/contain no-repeat;transition:transform .42s ' + EZ + '}' +
    'mk-i::before{transform:translateX(-135%)}[dir=rtl] mk-i{scale:-1 1}' +
    '.mk-on>mk-i::after,.mk:focus-visible>mk-i::after{transform:translateX(135%)}.mk-on>mk-i::before,.mk:focus-visible>mk-i::before{transform:none;transition-delay:.07s}' +
    /* roll */
    'mk-l.r{overflow:hidden;overflow:clip;line-height:1.35;height:1.35em}mk-w{white-space:nowrap}mk-c{line-height:1.35;text-shadow:0 1.35em 0 currentColor;transition:transform .46s ' + EZ + ';transition-delay:calc(var(--i)*13ms)}' +
    '.mk-on>mk-l>mk-w>mk-c,.mk:focus-visible>mk-l>mk-w>mk-c{transform:translateY(-1.35em)}' +
    /* fill */
    'mk-f{position:absolute;inset:-1px;z-index:-1;background:var(--mk-fg);border-radius:inherit;clip-path:inset(var(--a,50%) var(--b,8px) var(--c,50%) var(--e,80%) round 5px);transition:clip-path .5s ' + EZ + '}' +
    '.mk-fill>mk-i{color:var(--mk-bg);margin-inline-start:1.25em}.mk-fill{filter:none!important}' +
    '.mk-fill.mk-on>mk-f,.mk-fill:focus-visible>mk-f{clip-path:inset(0 0 0 0 round var(--mk-r,0px))}.mk-fill.mk-on>mk-l,.mk-fill:focus-visible>mk-l{color:var(--mk-bg)}' +
    /* trace */
    '.mk>svg.mk-s{position:absolute;overflow:visible;pointer-events:none;left:-6px;top:-6px}.mk-s rect{fill:none;stroke:var(--mk-ln);stroke-width:1.6;stroke-dasharray:1 1.02;stroke-dashoffset:1.01;transition:stroke-dashoffset .75s ' + EZ + '}' +
    '.mk-on>.mk-s rect,.mk:focus-visible>.mk-s rect{stroke-dashoffset:0}' +
    /* tilt */
    '.mk-tilt{top:0;transition:top .35s ' + SP + ',transform .35s,background .2s,color .2s,box-shadow .2s}.mk-tilt.mk-on{top:-3px}' +
    '.mk-tilt>mk-i{width:2.1em;height:2.1em;border-radius:50%;background:var(--mk-fg);color:var(--mk-bg);margin-inline:.8em -.7em;vertical-align:middle}.mk-tilt>mk-i::before{display:none}.mk-tilt>mk-i::after{inset:.48em;transition:transform .45s ' + SP + '}' +
    '.mk-tilt.mk-on>mk-i::after,.mk-tilt:focus-visible>mk-i::after{transform:rotate(-45deg)}' +
    /* brackets */
    'mk-b{position:absolute;inset:-13px;pointer-events:none;opacity:0;--g:linear-gradient(var(--mk-ln),var(--mk-ln)) no-repeat;background:var(--g),var(--g),var(--g),var(--g),var(--g),var(--g),var(--g),var(--g);background-position:0 0,0 0,100% 0,100% 0,0 100%,0 100%,100% 100%,100% 100%;background-size:13px 2px,2px 13px,13px 2px,2px 13px,13px 2px,2px 13px,13px 2px,2px 13px;transition:inset .38s ' + SP + ',opacity .2s}' +
    '.mk-on>mk-b,.mk:focus-visible>mk-b{inset:-7px;opacity:1}' +
    /* pen */
    '.mk-pen.mk-pen{background:linear-gradient(currentColor,currentColor) 100% 100%/0 1.5px no-repeat;padding-bottom:3px;transition:background-size .48s ' + EZ + ',color .2s,opacity .2s}' +
    '@media(hover:hover){.mk-pen.mk-pen:hover{background-position:0 100%;background-size:100% 1.5px}}.mk-pen.mk-pen:focus-visible{background-position:0 100%;background-size:100% 1.5px}' +
    /* plus til kryds */
    'summary.mk-q{list-style:none;display:flex;justify-content:space-between;align-items:center;gap:18px}summary.mk-q::-webkit-details-marker{display:none}' +
    '.mk-q.mk-q::after{content:"";flex:none;width:18px;height:18px;margin-inline-end:2px;background:linear-gradient(currentColor,currentColor) center/100% 2px no-repeat,linear-gradient(currentColor,currentColor) center/2px 100% no-repeat;transform:none;transition:transform .5s ' + SP + '}' +
    '.mk-q[aria-expanded=true]::after,details[open]>.mk-q::after{transform:rotate(135deg)}' +
    '.mk-q[aria-expanded=true]+div,details[open]>.mk-q~*{animation:mkd .42s ' + EZ + '}@keyframes mkd{from{opacity:0;translate:0 -8px}}' +
    /* ring */
    '.mk-ring .cur{border:0 solid #fff;box-sizing:border-box;transition:width .38s ' + SP + ',height .38s ' + SP + ',border-width .2s,background .15s}.mk-ring .cur.big{width:52px;height:52px;background:transparent!important;border-width:2px}' +
    /* sendt */
    '.mk-sent{overflow:hidden;transition:width .5s ' + SP + '!important;padding-inline:0!important;white-space:nowrap;justify-content:center}.mk-sent>mk-l{animation:mks .5s ' + SP + '}.mk-sent>mk-i{display:none}@keyframes mks{from{translate:0 1.4em;opacity:0}}' +
    '@media(prefers-reduced-motion:reduce){.mk,.mk *,.mk::after,.mk-q::after,.mk-pen{transition:none!important;animation:none!important}}';
  var st = d.createElement('style'); st.textContent = css; d.head.appendChild(st);
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function el(n) { return d.createElement(n); }
  function solid(c) { var m = /rgba?\(([^)]+)\)/.exec(c); if (!m) return !!c && c !== 'transparent'; var p = m[1].split(/[ ,\/]+/); return p.length < 4 || +p[3] > .5; }
  function behind(b) { for (var e = b; e; e = e.parentElement) { var c = getComputedStyle(e).backgroundColor; if (solid(c)) return c; } return '#fff'; }
  function lum(c) { var m = c.match(/[\d.]+/g) || [0, 0, 0]; return m[0] * .3 + m[1] * .59 + m[2] * .11; }

  function measure(b) {
    var r = b.getBoundingClientRect(); if (!r.width) return;
    var rad = Math.min(parseFloat(getComputedStyle(b).borderTopLeftRadius) || 0, r.height / 2);
    if (b._k === 'fill') { var i = b.querySelector('mk-i'); if (!i || b.classList.contains('mk-on')) return; var q = i.getBoundingClientRect(), p = 8, S = b.style;
      S.setProperty('--a', Math.max(3, q.top - r.top - p) + 'px'); S.setProperty('--b', Math.max(3, r.right - q.right - p) + 'px'); S.setProperty('--c', Math.max(3, r.bottom - q.bottom - p) + 'px'); S.setProperty('--e', Math.max(3, q.left - r.left - p) + 'px'); S.setProperty('--mk-r', rad + 'px'); }
    if (b._k === 'trace') { var s = b.querySelector('.mk-s'); if (!s) return; var cs = getComputedStyle(b), bl = parseFloat(cs.borderLeftWidth) || 0, W = Math.round(b.offsetWidth + 12), Hh = Math.round(b.offsetHeight + 12), re = s.firstChild;
      s.style.left = s.style.top = -(6 + bl) + 'px'; s.setAttribute('width', W); s.setAttribute('height', Hh); re.setAttribute('width', W - 2); re.setAttribute('height', Hh - 2); re.setAttribute('rx', rad ? Math.min(rad + 5, Hh / 2 - 1) : 0); }
  }
  var ro = 'ResizeObserver' in w ? new ResizeObserver(function (es) { es.forEach(function (e) { measure(e.target); }); }) : null;

  function deco(b) {
    if (b.classList.contains('mk-sent') || b.querySelector(':scope>mk-l') || !b.textContent.trim() || b.querySelector('img')) return;
    var k = b.classList.contains('ghost') && ghost ? ghost : main, sm = b.classList.contains('sm');
    if (sm && (k === 'fill' || k === 'tilt')) k = 'relay';
    if ((/^(tel|sms):/.test(b.getAttribute('href') || '') || /^\s*[←‹📅]/.test(b.textContent)) && k !== 'trace' && k !== 'brackets') k = 'roll';
    $$(':scope>mk-i,:scope>mk-f,:scope>mk-b,:scope>.mk-s', b).forEach(function (x) { x.remove(); });
    KINDS.forEach(function (x) { b.classList.remove('mk-' + x); });
    var cs = getComputedStyle(b), fg = cs.color, own = solid(cs.backgroundColor), bg = own ? cs.backgroundColor : behind(b);
    var l = el('mk-l'); while (b.firstChild) l.appendChild(b.firstChild);
    var last = l.lastChild; if (last && last.nodeType === 3) last.nodeValue = last.nodeValue.replace(/\s*[→➔➜]\s*$/, '');
    var plain = l.childNodes.length === 1 && l.firstChild.nodeType === 3, txt = plain ? l.textContent : '';
    if (k === 'roll' && !still && plain && txt.length < 34 && /^[\u0000-\u024f\u2010-\u2027 ]+$/.test(txt)) {
      l.className = 'r'; l.textContent = ''; var n = 0;
      txt.trim().split(/\s+/).forEach(function (wd, i) { if (i) l.appendChild(d.createTextNode(' ')); var q = el('mk-w'); wd.split('').forEach(function (c) { var z = el('mk-c'); z.textContent = c; z.style.setProperty('--i', n++); q.appendChild(z); }); l.appendChild(q); });
    } else if (k === 'roll') k = main === 'roll' && !/^\s*[←‹📅]/.test(l.textContent) ? 'relay' : 'plain';
    b._k = k; b.appendChild(l); b.classList.add('mk', 'mk-' + k); if (cs.display !== 'inline-flex' && cs.display !== 'flex' && k !== 'roll') l.style.verticalAlign = 'baseline';
    b.style.setProperty('--mk-fg', fg); b.style.setProperty('--mk-bg', bg);
    var pg = b.parentElement ? behind(b.parentElement) : '#fff', ln = own ? bg : fg; if (Math.abs(lum(ln) - lum(pg)) < 45) ln = lum(pg) > 128 ? '#111' : '#fff'; if (b.closest('.hx-full,.hero.dark')) ln = '#fff'; b.style.setProperty('--mk-ln', ln);
    if (k === 'relay' || k === 'fill' || k === 'tilt') { var i = el('mk-i'); i.setAttribute('aria-hidden', 'true'); b.appendChild(i); }
    if (k === 'fill') { var f = el('mk-f'); f.setAttribute('aria-hidden', 'true'); b.appendChild(f); }
    if (k === 'brackets') { var c = el('mk-b'); c.setAttribute('aria-hidden', 'true'); b.appendChild(c); }
    if (k === 'trace') { var N = 'http://www.w3.org/2000/svg', s = d.createElementNS(N, 'svg'), r = d.createElementNS(N, 'rect'); s.setAttribute('class', 'mk-s'); s.setAttribute('aria-hidden', 'true'); r.setAttribute('x', 1); r.setAttribute('y', 1); r.setAttribute('pathLength', 1); s.appendChild(r); b.appendChild(s); }
    measure(b); if (!b._mk) { b._mk = 1; ro && ro.observe(b); if (io) io.observe(b); }
  }
  /* mobil har ingen mus: knappen viser bevægelsen én gang, når den kommer frem på skærmen */
  var touch = !w.matchMedia('(hover: hover)').matches;
  var io = touch && !still && 'IntersectionObserver' in w ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; io.unobserve(e.target); setTimeout(function () { play(e.target); }, 650); }); }, { threshold: 1, rootMargin: '0px 0px -12% 0px' }) : null;
  function play(b) { b.classList.add('mk-on'); setTimeout(function () { b.classList.remove('mk-on'); }, 1150); }
  d.addEventListener('pointerover', function (e) { if (e.pointerType !== 'mouse') return; var b = e.target.closest && e.target.closest('.mk'); if (b && !b.contains(e.relatedTarget)) b.classList.add('mk-on'); });
  d.addEventListener('pointerout', function (e) { var b = e.target.closest && e.target.closest('.mk'); if (b && e.pointerType === 'mouse' && !b.contains(e.relatedTarget)) b.classList.remove('mk-on'); });
  d.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' || still) return; var b = e.target.closest && e.target.closest('.mk'); if (b) play(b); }, { passive: true });

  function links() {
    $$('.menu a,nav.nav a,footer a,.link').forEach(function (a) { if (a._p || a.closest('.wtag') || a.classList.contains('btn')) return; a._p = 1; if (a.querySelector('img,svg') || a.classList.contains('pill')) return; if (a.classList.contains('link') && !d.querySelector('link[href*="fx.css"],link[href*="skab.css"]') && getComputedStyle(a).textDecorationLine !== 'none') return; if (a.closest('footer') && getComputedStyle(a).textDecorationLine !== 'none') return; if (solid(getComputedStyle(a).backgroundColor)) return; a.classList.add('mk-pen'); });
    $$('.dfaq>button,details>summary').forEach(function (q) { if (!q.closest('.nomk')) q.classList.add('mk-q'); });
  }
  function run() { $$('.btn').forEach(deco); links(); }

  /* valg hopper */
  var HOP = '.dchips button,.dchips label,.dship label,.chips button,.chip,[role=tab],.ptabs button,.dsvc button,.dstaff button,.row .add,.dadd,.dfavb,[data-f][aria-pressed]';
  function hop(x) { if (still || !x || !x.animate) return; var y = x.querySelector(':scope>span,:scope>b') && x.matches('label') ? x.querySelector('span') || x : x; y.animate([{ translate: '0 0', scale: '1 1' }, { translate: '0 0', scale: '1.05 .92', offset: .18 }, { translate: '0 -8px', scale: '.97 1.05', offset: .48 }, { translate: '0 0', scale: '1.03 .96', offset: .78 }, { translate: '0 0', scale: '1 1' }], { duration: 460, easing: 'ease-out' }); }
  d.addEventListener('click', function (e) {
    var x = e.target.closest && e.target.closest(HOP); if (!x || x.disabled) return; var tx = x.textContent, cl = x.className.split(' ')[0];
    requestAnimationFrame(function () { if (x.isConnected) return hop(x); var m = $$('[aria-pressed=true],.on').filter(function (y) { return y.textContent === tx; })[0]; hop(m); });
  }, true);

  /* knappen bliver til "Sendt". Kaldes kun, når noget faktisk er sendt, eller i en demo med label "demo" */
  w.mkSent = function (b, label) {
    if (!b || b.classList.contains('mk-sent')) return; var W0 = b.offsetWidth, old = $$(':scope>mk-l', b)[0], html = Array.prototype.slice.call(b.childNodes);
    var t = label || { da: 'Sendt', en: 'Sent', ar: 'تم الإرسال', ku: 'Hat şandin', tr: 'Gönderildi' }[(d.documentElement.lang || L).slice(0, 2)] || 'Sendt';
    var n = el('mk-l'); n.textContent = '✓ ' + t; b.style.width = W0 + 'px'; b.classList.add('mk-sent'); b.classList.remove('mk-on'); while (b.firstChild) b.removeChild(b.firstChild); b.appendChild(n); b.setAttribute('aria-live', 'polite');
    var full = b.parentElement && W0 > b.parentElement.clientWidth * .9 && W0 > 320; requestAnimationFrame(function () { b.style.width = Math.max(130, Math.min(W0, n.offsetWidth + 48)) + 'px'; });
    setTimeout(function () { b.style.width = W0 + 'px'; while (b.firstChild) b.removeChild(b.firstChild); html.forEach(function (x) { b.appendChild(x); }); setTimeout(function () { b.classList.remove('mk-sent'); b.style.width = b._w0 || ''; run(); }, 520); }, 2400);
  };

  d.addEventListener('submit', function (e) { var f = e.target; if (f.matches('#dcalc,#dgift,#dclub,#dagency')) setTimeout(function () { w.mkSent(f.querySelector('[type=submit]') || f.querySelector('.btn'), 'Demo: sendt'); }, 0); });

  if (!still) d.documentElement.classList.add('mk-ring');
  function start() { run(); var q = 0; new MutationObserver(function () { if (!q) q = requestAnimationFrame(function () { q = 0; run(); }); }).observe(d.body, { childList: true, subtree: true }); if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { $$('.mk').forEach(measure); }); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start); else start();
})();
