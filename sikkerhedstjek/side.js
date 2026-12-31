/* /sikkerhedstjek/: ni døre. Tre slås op udefra (offentlige DNS-oplysninger og ét besøg fra Google), seks svarer man selv på.
   Svarene bliver i browseren. Kun domænet sendes til Google (dns.google og PageSpeed), og først når man trykker. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); }, rod = document.documentElement, L = window.SKT[rod.lang] ? rod.lang : 'da', T = window.SKT[L], D = T.D;
  var alle = function (s, e) { return [].slice.call((e || document).querySelectorAll(s)); };
  var NOEGLE = (window.WASLA_CONFIG && WASLA_CONFIG.PSI_KEY) || '';
  var ID = ['mail', 'side', 'adresse', 'totrin', 'opdat', 'backup', 'noegler', 'regning', 'plan'], AUTO = ID.slice(0, 3), SPM = ID.slice(3);
  var FOERST = ['totrin', 'mail', 'backup', 'side', 'noegler', 'opdat', 'regning', 'plan', 'adresse'];

  /* ---------- sprog ---------- */
  if (L !== 'da') { alle('[data-t]').forEach(function (e) { if (T[e.dataset.t] != null) e.innerHTML = T[e.dataset.t]; }); document.title = T.titel;
    alle('header.top a[href^="/"], footer a[data-t="forside"]').forEach(function (a) { a.setAttribute('href', '/' + L + a.getAttribute('href')); }); }
  alle('[data-kort]').forEach(function (e) { e.textContent = T[e.dataset.kort]; });
  alle('[data-sp]').forEach(function (a) { if (a.dataset.sp === L) a.setAttribute('aria-current', 'true'); });
  rod.classList.remove('skift');

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function saet(s, m) { return s.replace(/\{(\w)\}/g, function (a, k) { return m && m[k] != null ? m[k] : a; }); }
  /* et domæne og en regel som "v=spf1 -all" læses altid fra venstre mod højre, også på arabisk */
  function ltr(s) { return L === 'ar' ? esc(s).replace(/&quot;(v=[^&]*)&quot;/g, '&quot;<bdi dir="ltr">$1</bdi>&quot;').replace(/33 37 00 37/g, '<bdi dir="ltr">$&</bdi>') : esc(s); }
  function dom(s) { return ltr(s).replace(/\{d\}/g, '<bdi dir="ltr">' + esc(S.vis) + '</bdi>').replace(/\{p\}/g, S.pct); }
  function ren(s) { return saet(s, { d: S.vis, p: S.pct }); }

  /* ---------- huset ---------- */
  var BODIL = '<svg viewBox="0 0 92 122" aria-hidden="true"><path class="kegle" d="M80 72 L160 40 L160 116 Z"/><g class="krop"><path d="M28 100v13M58 100v13" stroke="#0a1030" stroke-width="6" stroke-linecap="round"/><path d="M23 114h9M54 114h9" stroke="#0a1030" stroke-width="7" stroke-linecap="round"/><path class="boejle" d="M23 50V34a20 20 0 0 1 40 0v16" fill="none" stroke="#eef2fa" stroke-width="9" stroke-linecap="round"/><rect x="9" y="46" width="68" height="56" rx="17" fill="#ffb07c"/><path d="M9 82v3a17 17 0 0 0 17 17h34a17 17 0 0 0 17-17v-3a17 17 0 0 1-17 11H26A17 17 0 0 1 9 82z" fill="#e58d55"/><g class="oejne"><circle cx="31" cy="67" r="8.5" fill="#fff"/><circle cx="55" cy="67" r="8.5" fill="#fff"/><g class="pup"><circle cx="31" cy="67" r="4" fill="#131b4a"/><circle cx="55" cy="67" r="4" fill="#131b4a"/></g></g><path class="sover" d="M24 68q7 5 14 0M48 68q7 5 14 0" fill="none" stroke="#131b4a" stroke-width="3" stroke-linecap="round"/><path d="M43 79.500a4 4 0 0 1 2.300 7.300l1.200 6.200h-7l1.200-6.200A4 4 0 0 1 43 79.500z" fill="#131b4a"/><path d="M75 78q7 1 9-5" fill="none" stroke="#e58d55" stroke-width="6" stroke-linecap="round"/><rect x="78" y="64" width="13" height="9" rx="3" fill="#eef2fa" transform="rotate(-4 84 68)"/></g></svg>';
  var hus = $('hus');
  hus.innerHTML = [0, 1, 2].map(function (e) { return '<div class="etage">' + ID.slice(e * 3, e * 3 + 3).map(function (id, i) { var n = e * 3 + i + 1; return '<button type="button" class="dor" data-id="' + id + '" data-s="ukendt" data-nr="' + n + '"><span class="lampe"></span><span class="karm"><span class="lys"></span><span class="blad"><span class="rude"></span><span class="nr">' + n + '</span><span class="greb"></span></span></span><span class="dn">' + D[id].n + '</span></button>'; }).join('') + '</div>'; }).join('') + '<div class="bodil" id="bodil">' + BODIL + '</div>';
  var doere = {}; alle('.dor', hus).forEach(function (b) { doere[b.dataset.id] = b; });
  var S = { vis: '', host: '', org: '', d: {}, i: 0, run: 0, slut: false, pct: '', v: '', hurtig: null }, bodilVed = 'plan';

  function tegn(id) { var b = doere[id], s = (S.d[id] || {}).s || 'ukendt', nu = s === 'skjult' ? 'uset' : s; b.dataset.s = nu; b.setAttribute('aria-label', T.dor + ' ' + b.dataset.nr + ' ' + D[id].n + '. ' + T[nu]); }
  function saetDor(id, s, v) { S.d[id] = { s: s, v: v || '' }; tegn(id); if (!S.slut && s !== 'ukendt') meld(id); }
  function meld(id) { var s = (S.d[id] || {}).s || 'ukendt'; $('hust').textContent = T.dor + ' ' + doere[id].dataset.nr + ' · ' + D[id].n + ' · ' + T[s === 'skjult' ? 'uset' : s]; }
  function gaa(id) { bodilVed = id; staa(true); }
  function staa(gaar) {
    var b = $('bodil'), d = doere[bodilVed], k = d.querySelector('.karm').getBoundingClientRect(), h = hus.getBoundingClientRect(), br = b.offsetWidth, ho = b.offsetHeight, rtl = rod.dir === 'rtl';
    var x = k.right - h.left - br * .34, y = k.bottom - h.top - ho; if (rtl) x = k.left - h.left - br * .66; x = Math.max(-6, Math.min(h.width - br + 6, x));
    b.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)';
    if (gaar) { b.classList.remove('gaar'); void b.offsetWidth; b.classList.add('gaar'); }
  }
  ID.forEach(tegn);
  if (window.ResizeObserver) new ResizeObserver(function () { staa(); }).observe(hus); else addEventListener('resize', function () { staa(); });
  staa();
  hus.addEventListener('click', function (e) { var b = e.target.closest('.dor'); if (!b) return; var id = b.dataset.id; if (!S.slut) return meld(id); var k = $('k-' + id); if (!k) return; var de = k.querySelector('details'); if (de) de.open = true; k.scrollIntoView({ block: 'center' }); k.classList.remove('vis'); void k.offsetWidth; k.classList.add('vis'); });

  /* ---------- adressen ---------- */
  var DOBBELT = /^(co|com|org|net|gov|ac|edu)\.(uk|au|nz|tr|lb|sa|eg|jo|kw|bh|qa|om|br|mx|za|il|in|sg|my|hk|pk)$/;
  /* adresser, der tilhører en platform eller en mailudbyder, siger intet om virksomheden selv */
  var ANDRES = /(^|\.)(gmail\.com|googlemail\.com|hotmail\.\w+|outlook\.\w+|live\.\w+|msn\.com|yahoo\.\w+|icloud\.com|me\.com|mail\.dk|jubii\.dk|stofanet\.dk|facebook\.com|fb\.com|instagram\.com|tiktok\.com|linkedin\.com|google\.\w+|goo\.gl|wixsite\.com|myshopify\.com|wordpress\.com|blogspot\.\w+|squarespace\.com|webnode\.\w+|weebly\.com|simplesite\.com|business\.site|github\.io|hostingersite\.com|netlify\.app|vercel\.app|trustpilot\.com)$/;
  function laes(v) {
    v = v.trim(); if (!v) return { fejl: 'tom' };
    v = v.replace(/^mailto:/i, ''); if (/^[^\s\/]+@[^\s@]+$/.test(v)) v = v.split('@').pop();
    if (!/^https?:\/\//i.test(v)) v = 'https://' + v.replace(/^[a-z]+:\/+/i, '');
    var h; try { h = new URL(v).hostname.replace(/\.$/, '').toLowerCase(); } catch (x) { return { fejl: 'form' }; }
    if (!/^([a-z0-9_]([a-z0-9_-]{0,61}[a-z0-9])?\.)+([a-z]{2,}|xn--[a-z0-9-]+)$/.test(h)) return { fejl: 'form' };
    var m = v.match(/^https?:\/\/(?:[^\/?#@]*@)?([^\/:?#]+)/i), vis = (m ? m[1] : h).toLowerCase().replace(/^www\./, '').replace(/\.$/, ''); h = h.replace(/^www\./, '');
    var d = h.split('.'), o = d.slice(DOBBELT.test(d.slice(-2).join('.')) ? -3 : -2).join('.');
    if (d.length < 2 || DOBBELT.test(h)) return { fejl: 'form' };
    if (ANDRES.test(h)) return { fejl: 'deres', vis: vis };
    return { host: h, org: o, vis: o === h ? vis : vis.split('.').slice(-o.split('.').length).join('.') };
  }

  /* ---------- opslag ---------- */
  function hent(u, ms, o) { var c = window.AbortController ? new AbortController() : null, t; o = o || {}; if (c) o.signal = c.signal;
    return Promise.race([fetch(u, o), new Promise(function (_, nej) { t = setTimeout(function () { if (c) c.abort(); nej(new Error('tid')); }, ms); })]).then(function (r) { clearTimeout(t); return r; }, function (x) { clearTimeout(t); throw x; }); }
  function dns(navn, type) { var u = 'https://dns.google/resolve?type=' + type + '&edns_client_subnet=0.0.0.0/0&name=' + encodeURIComponent(navn);
    function en() { return hent(u, 7000).then(function (r) { if (!r.ok) throw new Error('dns ' + r.status); return r.json(); }); }
    return en().catch(en).then(function (j) { if (j.Status !== 0 && j.Status !== 3) throw new Error('dns-svar ' + j.Status); return j; }); }
  function txt(j) { return (j.Answer || []).filter(function (a) { return a.type === 16; }).map(function (a) { return String(a.data).replace(/^"|"$/g, '').replace(/"\s*"/g, '').trim(); }); }

  /* SPF: hvor hård er reglen til sidst? 'haard' (-all, ~all), 'svag' (?all, +all, ingen), 'ingen' eller 'dobbelt' */
  function spf(o, dybde) { return dns(o, 'TXT').then(function (j) {
    var r = txt(j).filter(function (x) { return /^v=spf1(\s|$)/i.test(x); }); if (!r.length) return 'ingen'; if (r.length > 1) return 'dobbelt';
    var a = r[0].match(/(?:^|\s)([-~?+]?)all(?:\s|$)/i); if (a) return a[1] === '-' || a[1] === '~' ? 'haard' : 'svag';
    var v = r[0].match(/(?:^|\s)redirect=(\S+)/i); return v && !dybde ? spf(v[1], 1).then(function (x) { return x === 'ingen' ? 'svag' : x; }) : 'svag'; }); }
  function dmarc(o) { return dns('_dmarc.' + o, 'TXT').then(function (j) {
    var r = txt(j).filter(function (x) { return /^v\s*=\s*DMARC1\s*(;|$)/i.test(x); }); if (r.length !== 1) return { p: '' };
    var f = {}; r[0].split(';').forEach(function (x) { var i = x.indexOf('='); if (i > 0) f[x.slice(0, i).trim().toLowerCase()] = x.slice(i + 1).trim().toLowerCase(); });
    var p = f.p || 'none', pct = f.pct == null || isNaN(+f.pct) ? 100 : +f.pct; if (f.t === 'y') p = p === 'reject' ? 'quarantine' : 'none'; return { p: p, pct: pct }; }); }
  function tjekMail(o) { return Promise.all([spf(o), dmarc(o), dns(o, 'MX').catch(function () { return { Answer: [{ type: 15, data: '?' }] }; })]).then(function (x) {
    var s = x[0], m = x[1], mx = (x[2].Answer || []).filter(function (a) { return a.type === 15 && !/^\d+\s+\.$/.test(String(a.data).trim()); }).length;
    S.udenMail = !mx; S.pct = m.pct;
    if (m.p === 'reject' || m.p === 'quarantine') return m.pct < 100 ? ['klem', 'k3'] : ['laast', s === 'haard' || s === 'svag' ? '' : 'l2'];
    if (m.p === 'none') return ['klem', ''];
    return s === 'haard' ? ['klem', 'k2'] : ['aaben', '']; }, function () { return ['uset', '']; }); }

  /* Kan den besøgendes egen browser åbne forsiden med lås? Et nej siger ikke noget sikkert, for nogle sider afviser den slags besøg */
  function hurtig(h) { function en(x) { return hent('https://' + x + '/', 9000, { mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' }).then(function () { return true; }, function () { return false; }); } return en(h).then(function (ok) { return ok || en('www.' + h); }); }
  /* Google besøger http://…: ender besøget på https, er der både lås og viderestilling */
  function google(h) { var u = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed?category=best-practices&strategy=mobile&url=' + encodeURIComponent('http://' + h + '/') + (NOEGLE ? '&key=' + NOEGLE : '');
    function en(felter) { return hent(u + (felter ? '&fields=' + encodeURIComponent('lighthouseResult(finalDisplayedUrl,finalUrl,runtimeError,stackPacks(id))') : ''), 55000).then(function (r) { return r.json().then(function (j) { if (r.status === 400 && felter && /field/i.test(JSON.stringify(j.error || ''))) return en(false); return { ok: r.ok, j: j }; }); }); }
    return en(true).then(function (x) {
      var l = x.j.lighthouseResult || {}, f = JSON.stringify(x.j.error || l.runtimeError || ''), url = l.finalDisplayedUrl || l.finalUrl || '';
      if (/INSECURE_DOCUMENT_REQUEST|INTERSTITIAL|ERR_CERT|ERR_SSL/.test(f)) return { s: 'aaben' };
      var v = { wordpress: 'WordPress', joomla: 'Joomla', drupal: 'Drupal', magento: 'Magento', wix: 'Wix' }, n = (l.stackPacks || []).map(function (p) { return v[p.id]; }).filter(Boolean)[0] || '';
      if (!x.ok || (l.runtimeError && l.runtimeError.code && l.runtimeError.code !== 'NO_ERROR')) return { s: '' };
      return { s: /^https:/i.test(url) ? 'laast' : /^http:/i.test(url) ? 'http' : '', v: n }; }, function () { return { s: '' }; }); }
  function sideSvar(g) { if (g.s === 'laast') return ['laast', '']; if (g.s === 'aaben') return ['aaben', '']; if (g.s === 'http') return [S.hurtig ? 'klem' : 'aaben', '']; return S.hurtig ? ['laast', 'l2'] : ['uset', '']; }

  /* ---------- runden ---------- */
  function trin(t) { $('nat').dataset.trin = t; ['start', 'spm', 'vent', 'slut'].forEach(function (x) { $(x).hidden = x !== t; }); $('liste').hidden = t !== 'slut'; staa(); }
  function fokus(e) { try { e.focus({ preventScroll: true }); } catch (x) { e.focus(); } }
  function op() { var r = $('nat').getBoundingClientRect(); if (r.top < -40 || r.top > 200) window.scrollTo(0, window.scrollY + r.top); }
  /* på små skærme kan spørgsmålet ligge over kanten, når man har trykket på et svar */
  function syn(e) { var y = e.getBoundingClientRect().top; if (y < 80 || y > window.innerHeight * .75) window.scrollTo(0, Math.max(0, window.scrollY + y - 92)); }
  function begynd(a, soa) {
    var run = ++S.run; S.vis = a ? a.vis : ''; S.host = a ? a.host : ''; S.org = a ? a.org : ''; S.d = {}; S.i = 0; S.slut = false; S.pct = ''; S.v = ''; S.udenMail = false; S.hurtig = null; ID.forEach(tegn); $('hust').textContent = '';
    if (window.wTrack) wTrack('sikkerhedstjek_start');
    function faerdig(id, x) { if (run !== S.run) return; saetDor(id, x[0], x[1]); if ($('vent').hidden === false) slutHvis(); }
    if (a) {
      AUTO.forEach(function (id) { saetDor(id, 'tjekker'); });
      faerdig('adresse', soa ? [soa.AD ? 'laast' : 'klem', ''] : ['uset', '']);
      tjekMail(a.org).then(function (x) { faerdig('mail', x); });
      var hq = hurtig(a.host).then(function (ok) { if (run === S.run) S.hurtig = ok; });
      google(a.host).then(function (g) { return hq.then(function () { return g; }); }).then(function (g) { if (run !== S.run) return; S.v = g.v || ''; if (S.v && SPM[S.i] === 'opdat' && !$('spm').hidden) $('sh').textContent = hjaelp('opdat'); faerdig('side', sideSvar(g)); });
    } else AUTO.forEach(function (id) { saetDor(id, 'skjult'); });
    trin('spm'); op(); spoerg();
  }
  function hjaelp(id) { return id === 'opdat' && S.v ? saet(D.opdat.hv, { v: S.v }) : D[id].h; }
  function spoerg() {
    var id = SPM[S.i]; gaa(id); $('stael').textContent = T.dor + ' ' + (S.i + 4) + ' ' + T.af + ' 9 · ' + D[id].n; $('sq').textContent = D[id].q; $('sh').textContent = hjaelp(id);
    var nu = (S.d[id] || {}).s; $('svar').innerHTML = [['laast', T.ja], ['aaben', T.nej], ['klem', T.ved]].map(function (x) { return '<button type="button" class="nvalg" data-s="' + x[0] + '"' + (nu === x[0] ? ' aria-pressed="true"' : '') + '>' + x[1] + '</button>'; }).join('');
    $('til').hidden = S.i === 0; fokus($('sq')); syn($('stael'));
  }
  $('svar').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.disabled) return; alle('button', this).forEach(function (x) { x.disabled = true; x.setAttribute('aria-pressed', x === b); }); saetDor(SPM[S.i], b.dataset.s);
    var run = S.run; setTimeout(function () { if (run !== S.run) return; S.i++; if (S.i < SPM.length) spoerg(); else slutHvis(); }, rolig ? 120 : 620); });
  $('til').addEventListener('click', function () { if (S.i > 0) { S.i--; spoerg(); } });
  function mangler() { return AUTO.filter(function (id) { return (S.d[id] || {}).s === 'tjekker'; }); }
  function slutHvis() { if (S.i < SPM.length) return; var m = mangler(); if (!m.length) return slut(); trin('vent'); $('ventt').textContent = T.venter; gaa(m[0]); fokus($('ventt')); syn($('ventt')); }
  $('spring').addEventListener('click', function () { mangler().forEach(function (id) { var x = id === 'side' && S.hurtig ? ['laast', 'l2'] : ['uset', '']; saetDor(id, x[0], x[1]); }); S.run++; slut(); });

  /* ---------- resultatet ---------- */
  function del() { var r = { laast: [], klem: [], aaben: [], uset: [] }; FOERST.forEach(function (id) { var s = S.d[id].s; if (r[s]) r[s].push(id); }); return r; }
  function forklar(id) { var x = S.d[id], d = D[id]; return d[x.v] || d[{ laast: 'l', klem: 'k', aaben: 'a', uset: 'u' }[x.s]]; }
  function trinene(id) { return id === 'mail' && S.udenMail ? D.mail.g0 : D[id].g; }
  function tael(r) { return { n: r.laast.length, m: r.laast.length + r.klem.length + r.aaben.length }; }
  function kort(id, aabn) { var s = S.d[id].s; return '<article class="kort ' + s + '" id="k-' + id + '"><div class="kh"><span class="kst">' + T[s] + '</span><h3>' + D[id].n + '</h3></div><p>' + dom(forklar(id)) + '</p><details' + (aabn ? ' open' : '') + '><summary>' + T.selv + '</summary><ol>' + trinene(id).map(function (g) { return '<li>' + dom(g) + '</li>'; }).join('') + '</ol>' + (id === 'mail' && !S.udenMail ? '<p class="kilde"><a href="https://samsik.dk/cyb-publikationer/vejledning-dmarc/" target="_blank" rel="noopener">' + T.kilde + '</a>' + T.dansk + '</p>' : '') + '</details></article>'; }
  var auto = '';
  function slut() {
    S.slut = true; var r = del(), t = tael(r), h = ''; trin('slut');
    $('slutd').innerHTML = S.vis ? '<bdi dir="ltr">' + esc(S.vis) + '</bdi>' : ''; $('tal').innerHTML = saet(T.tal, { n: '<b>' + t.n + '</b>', m: t.m });
    var a = t.m ? t.n / t.m : 0; $('dom').textContent = T.v[a === 1 ? 0 : a >= .6 ? 1 : a >= .3 ? 2 : 3]; $('luk').hidden = a === 1; $('hust').textContent = ''; $('kopist').textContent = '';
    if (r.aaben.length) h += '<h2 class="lh">' + T.ho + '</h2><div class="kgrid">' + r.aaben.map(function (id, i) { return kort(id, i === 0); }).join('') + '</div>';
    if (r.klem.length) h += '<h2 class="lh">' + (r.aaben.length ? T.hk : T.ho) + '</h2><div class="kgrid">' + r.klem.map(function (id, i) { return kort(id, !r.aaben.length && i === 0); }).join('') + '</div>';
    if (r.laast.length) h += '<h2 class="lh lille">' + T.hl + '</h2><ul class="llist">' + r.laast.map(function (id) { return '<li id="k-' + id + '"><b>' + D[id].n + '</b><span>' + dom(forklar(id)) + '</span></li>'; }).join('') + '</ul>';
    if (r.uset.length) h += '<h2 class="lh lille">' + T.hu + '</h2><ul class="llist grå">' + r.uset.map(function (id) { return '<li id="k-' + id + '"><b>' + D[id].n + '</b><span>' + dom(D[id].u) + '</span></li>'; }).join('') + '</ul>';
    $('listei').innerHTML = h; $('hus').dataset.alt = a === 1 ? 'ja' : ''; gaa(r.aaben[0] || r.klem[0] || 'plan');
    /* resultatet følger med i beskeden. Det, kunden selv har skrevet, røres ikke */
    var ta = $('b'), egen = auto ? ta.value.replace(auto, '') : ta.value; auto = brev(r, t) + '\n'; ta.value = auto + egen;
    if (window.wTrack) wTrack('sikkerhedstjek_slut'); fokus($('tal')); op();
  }
  function navne(a) { return a.map(function (id) { return D[id].n; }).join(L === 'ar' ? '، ' : ', '); }
  function brev(r, t) { return [saet(S.vis ? T.brev : T.brevuden, { d: S.vis + (L === 'ar' ? '\u200f' : ''), n: t.n, m: t.m }), r.aaben.length ? T.bo + navne(r.aaben) : '', r.klem.length ? T.bk + navne(r.klem) : '', r.aaben.length + r.klem.length ? T.hjaelp : ''].filter(Boolean).join('\n'); }
  function helt() { var r = del(), t = tael(r), dato = new Date().toLocaleDateString({ da: 'da-DK', en: 'en-GB', ar: 'ar-u-nu-latn' }[L], { day: 'numeric', month: 'long', year: 'numeric' });
    var u = [saet(S.vis ? T.brev : T.brevuden, { d: S.vis + (L === 'ar' ? '\u200f' : ''), n: t.n, m: t.m }), T.taget + dato + '.', ''];
    r.aaben.concat(r.klem).forEach(function (id) { u.push(T[S.d[id].s].toUpperCase() + ': ' + D[id].n, ren(forklar(id))); trinene(id).forEach(function (g, i) { u.push((i + 1) + '. ' + ren(g)); }); u.push(''); });
    if (r.laast.length) u.push(T.laast.toUpperCase() + ': ' + navne(r.laast)); if (r.uset.length) u.push(T.uset + ': ' + navne(r.uset)); return u.join('\n').trim(); }
  $('kopi').addEventListener('click', function () { var s = helt(), ud = $('kopist'); function ja() { ud.textContent = T.kopieret; } function nej() { ud.textContent = T.kopifejl; }
    function gammel() { var x = document.createElement('textarea'); x.value = s; x.setAttribute('readonly', ''); x.style.cssText = 'position:fixed;top:0;left:-999px'; document.body.appendChild(x); x.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (f) {} x.remove(); (ok ? ja : nej)(); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(ja, gammel); else gammel(); });
  $('igen').addEventListener('click', function () { S.run++; S.slut = false; S.d = {}; ID.forEach(tegn); $('hus').dataset.alt = ''; $('hust').textContent = ''; trin('start'); bodilVed = 'plan'; staa(true); $('adr').value = ''; op(); $('adr').focus({ preventScroll: true }); });

  /* ---------- start ---------- */
  var rolig = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fejl(k, a) { var e = $('nfejl'); e.innerHTML = k ? esc(T.fejl[k]).replace(/\{d\}/g, '<bdi dir="ltr">' + esc((a && a.vis) || '') + '</bdi>') : ''; $('adr').setAttribute('aria-invalid', !!k); if (k) $('adr').focus(); }
  $('tjekform').addEventListener('submit', function (e) { e.preventDefault(); var a = laes($('adr').value), go = $('go'); if (a.fejl) return fejl(a.fejl, a); fejl(''); go.disabled = true; go.classList.add('ser');
    dns(a.org, 'SOA').then(function (j) { if (j.Status === 3) fejl('findes', a); else begynd(a, j); }, function () { fejl('net'); }).then(function () { go.disabled = false; go.classList.remove('ser'); }); });
  $('adr').addEventListener('input', function () { if ($('nfejl').textContent) fejl(''); });
  $('uden').addEventListener('click', function () { fejl(''); begynd(null); });
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { rod.classList.toggle('ved-tjek', e[0].isIntersecting); }).observe($('tjekform'));
  var fra = new URLSearchParams(location.search).get('side'); if (fra) $('adr').value = fra.slice(0, 200);
})();
