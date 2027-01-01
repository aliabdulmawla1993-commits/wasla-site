/* Leads ét sted: kontaktformularen og chatten sender hertil. Modtageren sættes i config.js (LEAD_ENDPOINT). */
(function () {
  var GF = 'https://docs.google.com/forms/d/e/1FAIpQLScw_bkQncbWB_L1-tOPuCHmiWe8b0I_RMz8Nk7XDziTE82Jlw/formResponse', GF_FIELD = 'entry.1793443643';
  function endpoint() { return (window.WASLA_CONFIG && WASLA_CONFIG.LEAD_ENDPOINT) || ''; }
  var lang = (document.documentElement.lang || 'da').slice(0, 2);
  var TX = {
    da: { ok: function (n) { return 'Tak' + (n ? ', ' + n : '') + '! Beskeden er modtaget, og Ali ringer dig typisk op inden for én hverdag. Vil du have svar hurtigere, så '; }, wa: 'send beskeden på WhatsApp', wai: 'sende beskeden på WhatsApp',
      unconf: 'Beskeden er sendt fra din browser, men vi kan ikke bekræfte, at den er kommet frem. Vil du være sikker, så ', err: 'Beskeden kunne ikke sendes lige nu. Du kan ', or: ' eller ringe på ', or2: ' eller ring på ', sending: 'Sender …', hi: 'Hej Ali, jeg hedder ' },
    en: { ok: function (n) { return 'Thank you' + (n ? ', ' + n : '') + '! Your message has been received, and Ali will usually call you within one working day. For a faster reply, '; }, wa: 'send the message on WhatsApp', wai: 'send the message on WhatsApp',
      unconf: 'Your message was sent from your browser, but we cannot confirm that it arrived. To be sure, ', err: 'The message could not be sent right now. You can ', or: ' or call ', or2: ' or call ', sending: 'Sending …', hi: 'Hi Ali, my name is ' },
    ar: { ok: function (n) { return 'شكرًا' + (n ? ' يا ' + n : '') + '! وصلتنا رسالتك، وسيتصل بك علي عادةً خلال يوم عمل واحد. لرد أسرع، '; }, wa: 'أرسل الرسالة على واتساب', wai: 'إرسال الرسالة على واتساب',
      unconf: 'أُرسلت الرسالة من متصفحك، لكن لا يمكننا التأكد من وصولها. للتأكد، ', err: 'تعذر إرسال الرسالة الآن. يمكنك ', or: ' أو الاتصال على ', or2: ' أو اتصل على ', sending: 'جارٍ الإرسال …', hi: 'مرحبًا علي، اسمي ' }
  }[lang] || null;

  /* Kommer der intet svar inden for 25 sekunder, siger vi ærligt, at vi ikke kan bekræfte, i stedet for at lade kunden vente */
  function medFrist(p) {
    return new Promise(function (ok, nej) {
      var t = setTimeout(function () { ok({ confirmed: false }); }, 25000);
      p.then(function (r) { clearTimeout(t); ok(r); }, function (e) { clearTimeout(t); nej(e); });
    });
  }
  /* Sender ét lead. Løser med {confirmed:true} kun når modtageren har svaret OK. Afviser ved fejl. */
  function send(lead) { return medFrist(afsend(lead)); }
  function afsend(lead) {
    var data = {
      type: lead.type || 'kontakt', navn: lead.navn || '', telefon: lead.telefon || '', besked: lead.besked || '',
      booking: lead.booking || '', virksomhed: lead.virksomhed || '', samtale: lead.samtale || '',
      side: location.href, tidspunkt: new Date().toISOString(), sprog: lang
    };
    var ep = endpoint();
    if (ep) {
      var gas = /script\.google(usercontent)?\.com/.test(ep);
      /* keepalive: beskeden kommer også frem, når siden bliver lukket imens. Browseren tager højst 64 kB på den måde, så meget lange tekster sendes som før */
      var tekst = JSON.stringify(data), bliv = tekst.length < 15000;
      return fetch(ep, gas ? { method: 'POST', keepalive: bliv, body: tekst }
                           : { method: 'POST', keepalive: bliv, headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: tekst })
        .then(function (r) {
          if (!r.ok) throw new Error('status ' + r.status);
          if (!gas) return { confirmed: true };
          return r.json().then(function (j) { if (!j || j.ok !== true) throw new Error('svar'); return { confirmed: true }; });
        });
    }
    var txt = Object.keys(data).filter(function (k) { return data[k]; }).map(function (k) { return k + ': ' + data[k]; }).join('\n');
    return fetch(GF, { method: 'POST', mode: 'no-cors', keepalive: txt.length < 15000, body: new URLSearchParams([[GF_FIELD, txt]]) }).then(function () { return { confirmed: false }; });
  }
  window.WaslaLead = { send: send };

  /* Et telefonnummer skal have mindst 8 cifre, også når de er skrevet med arabiske tal. Gælder alle formularer og chatten. */
  var TLF = { da: 'Skriv et telefonnummer med mindst 8 cifre.', ar: 'اكتب رقم هاتف من 8 أرقام على الأقل.' }[lang] || 'Enter a phone number with at least 8 digits.';
  function tlf(e) {
    var el = e.target; if (!el.matches || !el.matches('input[type="tel"]')) return;
    el.setCustomValidity(el.value.trim() && (el.value.match(/[0-9\u0660-\u0669\u06F0-\u06F9]/g) || []).length < 8 ? TLF : '');
  }
  document.addEventListener('input', tlf); document.addEventListener('change', tlf);

  var f = document.getElementById('cf'), ok = document.getElementById('ok');
  if (!f || !ok || !TX) return;
  var T = TX;
  function v(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function show(html, err) { ok.innerHTML = html; ok.classList.add('on'); ok.classList.toggle('err', !!err); }

  /* Den valgte pakke, skabelon eller case skrives øverst i beskeden, så den følger med. Det, kunden selv har skrevet, røres ikke. */
  var ta = document.getElementById('b'), auto = '';
  var VALG = { da: ['Jeg er interesseret i: ', 'Jeg vil gerne have noget i stil med: '], en: ['I am interested in: ', 'I would like something like: '], ar: ['أنا مهتم بـ: ', 'أريد شيئًا مشابهًا لـ: '] }[lang];
  function valgt(t) { if (!ta) return; var egen = ta.value.replace(auto, ''); auto = t + '\n'; ta.value = auto + egen; }
  window.WaslaLead.valgt = valgt;
  /* Kommer kunden fra en ydelsesside, står ydelsen i beskeden */
  var YD = {
    '/hjemmesider/': 'Hjemmeside', '/drift-af-hjemmeside/': 'Drift af hjemmeside', '/google-profil/': 'Google-profil', '/foto-og-video/': 'Foto og video', '/anmeldelseskort/': 'Anmeldelseskort', '/ai-telefon/': 'AI-telefon', '/ai-chat/': 'AI-chat', '/bogfoering/': 'Bogføring',
    '/en/websites/': 'Website', '/en/website-care/': 'Website care', '/en/google-profile/': 'Google profile', '/en/photo-video/': 'Photo and video', '/en/review-cards/': 'Review cards', '/en/ai-phone/': 'AI phone', '/en/ai-chat/': 'AI chat', '/en/bookkeeping/': 'Bookkeeping', '/en/social-media/': 'Social media',
    '/ar/websites/': 'موقع إلكتروني', '/ar/website-care/': 'تشغيل الموقع', '/ar/google-profile/': 'ملف جوجل التجاري', '/ar/photo-video/': 'تصوير وفيديو', '/ar/review-cards/': 'بطاقات التقييم', '/ar/ai-phone/': 'مجيب هاتفي ذكي', '/ar/ai-chat/': 'دردشة ذكية', '/ar/bookkeeping/': 'مسك الدفاتر', '/ar/social-media/': 'وسائل التواصل'
  };
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('.plan a[href="#kontakt"]') : null; if (!a) return;
    var p = a.closest('.plan'), q = function (s) { var x = p.querySelector(s); return x ? x.textContent.trim() : ''; };
    if (!q('h3')) return;
    e.preventDefault(); valgt(VALG[0] + q('h3') + ' (' + [q('.pr'), q('.pr + .mut')].filter(Boolean).join(' ') + ')');
    history.replaceState(null, '', '#kontakt'); f.scrollIntoView({ block: 'center' });
  });
  if (location.hash === '#kontakt' || /^\/(kontakt|(en|ar)\/contact)\/$/.test(location.pathname)) { try { var fra = new URL(document.referrer);
    if (fra.origin === location.origin && /^\/(skabeloner|cases)\/[^/]+\.html$/.test(fra.pathname)) { valgt(VALG[1] + fra.host + fra.pathname); window.addEventListener('load', function () { f.scrollIntoView({ block: 'center' }); }); }
    else if (fra.origin === location.origin && fra.pathname !== location.pathname && YD[fra.pathname]) valgt(VALG[0] + YD[fra.pathname]);
  } catch (x) {} }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var navn = v('n'), tlf = v('t'), besked = v('b');
    var wa = '<a href="https://wa.me/4560484470?text=' + encodeURIComponent(T.hi + navn + ' (' + tlf + '). ' + besked) + '" target="_blank" rel="noopener">', wai = wa + T.wai + '</a>'; wa += T.wa + '</a>';
    var tel = '<a href="tel:+4560484470"><bdi dir="ltr">60 48 44 70</bdi></a>';
    var btn = f.querySelector('button[type="submit"]'), bt = btn && btn.textContent, sent = false;
    if (btn) { btn.disabled = true; btn.textContent = T.sending; }
    send({ type: 'kontakt', navn: navn, telefon: tlf, besked: besked }).then(function (r) {
      if (r.confirmed) { sent = true; show(T.ok(esc(navn.split(' ')[0] || '')) + wa + '.'); f.reset(); if (window.wTrack) wTrack('generate_lead', { method: 'kontaktformular' }); }
      else show(T.unconf + wa + T.or2 + tel + '.');
    }, function () { show(T.err + wai + T.or + tel + '.', true); })
    .then(function () { if (btn) { btn.disabled = false; btn.textContent = bt; if (sent && window.mkSent) setTimeout(function () { mkSent(btn); }, 60); } });
  });
})();
