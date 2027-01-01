/* Mit Nour som app. Filen findes kun i appen og læses før alt andet på siden.
   Siden er den samme som på mitnour.com. Her får den det, en browser ikke kan: skærm, låseskærm, omtrentlig placering, påmindelser om bøn og forældrelås. */
(function () {
'use strict';
var C = window.Capacitor;
if (!C || !C.nativePromise) return;
var N = navigator, IOS = C.getPlatform() === 'ios', D = document;
var kald = function (m, o) { return C.nativePromise('Nour', m, o || {}) };
var saet = function (o, k, v) { try { Object.defineProperty(o, k, { value: v, configurable: true, writable: true }) } catch (e) {} };
var gem = { get: function (k) { try { return JSON.parse(localStorage.getItem(k)) } catch (e) { return null } }, set: function (k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} } };
window.NOUR_APP = IOS ? 'ios' : 'android';
D.documentElement.classList.add('i-appen');

/* ---------- sprog: appen følger telefonen første gang, og når telefonens sprog bliver skiftet. Ellers gælder det, man selv har valgt.
   Er telefonens sprog ikke et af de syv, bliver det engelsk; norsk, svensk og færøsk får dansk ---------- */
try {
  var t = (N.language || '').toLowerCase();
  if (localStorage.getItem('nour_tlf') !== t) {
    localStorage.setItem('nour_tlf', t);
    localStorage.setItem('nour_lang', /^(ku|ckb|kmr)/.test(t) ? 'ku' : /^(da|nb|nn|no|sv|fo)/.test(t) ? 'da' : /^(ar|ur|fa|tr)/.test(t) ? t.slice(0, 2) : 'en');
  }
} catch (e) {}

/* ---------- alt indhold ligger i appen: ingen serviceworker, og siden skal ikke tro, at den er åbnet inde i Facebook ---------- */
try { delete Navigator.prototype.serviceWorker } catch (e) {}
saet(N, 'userAgent', N.userAgent.replace('; wv)', ')'));
var F = window.fetch.bind(window);
window.fetch = function (u, o) {
  var s = (typeof u === 'string' ? u : u.url || String(u)).replace(location.origin, '');
  /* historiens filer ligger her allerede, så de skal ikke pakkes af serveren */
  if (s.indexOf('/nour/pakke.php') === 0) return Promise.resolve(new Response('', { status: 404 }));
  /* ris og ros sendes til mitnour.com. Telefonen sender kun det, man selv har skrevet */
  if (s === '/nour/svar.php') return C.nativePromise('CapacitorHttp', 'request', { url: 'https://mitnour.com/nour/svar.php', method: 'POST', headers: { 'Content-Type': 'application/json' }, data: JSON.parse(o.body), connectTimeout: 12000, readTimeout: 12000 })
    .then(function (r) { return new Response(typeof r.data === 'string' ? r.data : JSON.stringify(r.data), { status: r.status, headers: { 'Content-Type': 'application/json' } }) });
  /* iPhone giver appens egne lydfiler uden en svarkode. Siden vil se 200 */
  return F(u, o).then(function (r) { return r.status ? r : r.arrayBuffer().then(function (b) { return new Response(b, { status: 200 }) }) });
};

/* ---------- skærmen holdes tændt, når siden beder om det ---------- */
var laase = 0;
saet(N, 'wakeLock', { request: function () {
  return kald('skaerm', { taendt: true }).then(function () {
    laase++;
    var l = new EventTarget(); l.type = 'screen'; l.released = false;
    l.release = function () {
      if (l.released) return Promise.resolve();
      l.released = true; laase--;
      var p = laase > 0 ? Promise.resolve() : kald('skaerm', { taendt: false });
      l.dispatchEvent(new Event('release'));
      return p;
    };
    return l;
  });
} });

/* ---------- Android: fortællingen går videre med slukket skærm, og låseskærmen får titel, billede og knapper ---------- */
var lyd = function () { try { return AUD } catch (e) { return null } }; // sidens ene afspiller
if (!IOS) {
  window.MediaMetadata = window.MediaMetadata || function (o) { Object.assign(this, o) };
  var H = {}, M = null, ur = 0, sidst = '';
  var meld = function () {
    clearTimeout(ur);
    ur = setTimeout(function () {
      var A = lyd(), b = M && M.artwork && M.artwork[0] && M.artwork[0].src;
      if (!M || !A) { if (sidst) kald('lydSlut').catch(function () {}); sidst = ''; return }
      var o = { titel: M.title || 'Mit Nour', under: M.artist || 'Mit Nour', billede: b ? new URL(b, location.href).pathname : '', spiller: !A.paused && !A.ended, tid: A.currentTime || 0, laengde: isFinite(A.duration) ? A.duration : 0, fart: A.playbackRate || 1, knapper: Object.keys(H).join() };
      sidst = o.titel; kald('lyd', o).catch(function () {});
    }, 80);
  };
  saet(N, 'mediaSession', { get metadata() { return M }, set metadata(m) { M = m; meld() }, playbackState: 'none', setActionHandler: function (a, h) { if (h) H[a] = h; else delete H[a]; meld() }, setPositionState: function () {} });
  /* kommer fra NourPlugin.tilSiden. Ikke C.addListener: den liste kan telefonen nå at tømme, lige når appen åbner */
  window.addEventListener('nour-knap', function (e) {
    var A = lyd(), k = e.knap;
    if (H[k]) H[k]({ action: k }); else if (A && k === 'play') A.play();
    if (k === 'pause' && A && !A.paused) A.pause(); // pause skal altid virke
  });
  D.addEventListener('DOMContentLoaded', function () { var A = lyd(); if (A) ['playing', 'pause', 'ended', 'seeked', 'durationchange', 'ratechange'].forEach(function (h) { A.addEventListener(h, meld) }) });
}

/* ---------- Android: telefonens egen stemme siger de arabiske bogstaver, ord og tal, til de er indtalt. iPhone giver selv siden den stemme, Android gør ikke.
   Kun stemmer, der ligger på telefonen, så intet bliver sendt ---------- */
if (!('speechSynthesis' in window)) {
  var STEMMER = [], KOE = [], taler = null, talNr = 0;
  var naesteTale = function () {
    var u = taler = KOE.shift() || null; T.speaking = !!u; T.pending = KOE.length > 0; if (!u) return;
    u.nr = ++talNr;
    kald('sig', { nr: u.nr, tekst: u.text, stemme: u.voice ? u.voice.voiceURI : '', fart: u.rate }).catch(function () { sagt({ nr: u.nr, hvad: 'error' }) });
  };
  var sagt = function (e) {
    var u = taler; if (!u || u.nr !== e.nr) return;
    if (e.hvad !== 'start') naesteTale();
    if (u['on' + e.hvad]) u['on' + e.hvad](new Event(e.hvad));
  };
  var T = {
    speaking: false, pending: false, paused: false, onvoiceschanged: null,
    getVoices: function () { return STEMMER.slice() },
    speak: function (u) { KOE.push(u); if (taler) T.pending = true; else naesteTale() },
    cancel: function () { var i = !!taler; KOE = []; taler = null; T.speaking = T.pending = false; if (i) kald('sigStop').catch(function () {}) },
    pause: function () {}, resume: function () {}
  };
  window.SpeechSynthesisUtterance = function (t) { this.text = t; this.rate = 1; this.voice = null; this.lang = '' };
  saet(window, 'speechSynthesis', T);
  window.addEventListener('nour-sagt', sagt);
  var hentStemmer = function () {
    kald('stemmer').then(function (r) {
      STEMMER = (r.stemmer || []).map(function (v) { return { name: v.navn, voiceURI: v.navn, lang: v.sprog, localService: true, default: false } });
      if (T.onvoiceschanged) T.onvoiceschanged(new Event('voiceschanged'));
    }).catch(function () {});
  };
  D.addEventListener('DOMContentLoaded', hentStemmer);
  /* man kan have hentet en stemme i telefonens indstillinger imens */
  D.addEventListener('visibilitychange', function () { if (!D.hidden && !STEMMER.length) hentStemmer() });
}

/* ---------- omtrentlig placering, kun når man selv trykker. Den bliver på telefonen ---------- */
saet(N, 'geolocation', {
  getCurrentPosition: function (ok, nej) {
    kald('sted').then(function (p) { ok({ coords: { latitude: p.la, longitude: p.lo, accuracy: p.n || 3000 }, timestamp: Date.now() }) },
      function (e) { if (nej) nej({ code: e && e.code === 'NEJ' ? 1 : 2, message: '' }) });
  }, watchPosition: function () { return 0 }, clearWatch: function () {}
});
var spoerg = N.permissions && N.permissions.query ? N.permissions.query.bind(N.permissions) : function () { return Promise.reject(new TypeError()) };
saet(N, 'permissions', { query: function (d) { return d && d.name === 'geolocation' ? kald('stedLov').then(function (r) { return { state: r.lov } }) : spoerg(d) } });

/* ---------- ordene, der kun findes i appen ---------- */
var ORD = {
da: { sent: 'Beskeden kan komme meget for sent, især om natten.', tiden: 'Få den til tiden', bud: 'Påmindelser om bøn', budT: 'Få en besked på telefonen, når det er tid til bøn. Vælg de bønner, I vil mindes om.', ja: 'Påmindelserne er slået til. Åbn Mit Nour mindst én gang om ugen, så bliver de ved.', nej: 'Telefonen giver ikke lov til beskeder. Slå dem til i telefonens indstillinger.', ind: 'Åbn indstillinger', tid: 'Det er tid til {b}', voks: 'For voksne', voksT: 'Regn stykket for at gå videre:', videre: 'Videre', luk: 'Luk', galt: 'Ikke rigtigt. Prøv igen.', priv: 'Læs hele privatlivspolitikken', net: 'Recitationen kræver internet.', tavs: 'Telefonen mangler en arabisk stemme. Hent den i telefonens indstillinger under Tekst til tale, og åbn så appen igen.', hentT: 'Telefonen mangler en arabisk stemme. Den er gratis: Tryk på knappen, og hent Arabisk.', hent: 'Hent stemmen' },
en: { sent: 'The message can arrive very late, especially at night.', tiden: 'Get it on time', bud: 'Prayer reminders', budT: 'Get a message on your phone when it is time to pray. Choose the prayers you want to be reminded of.', ja: 'Reminders are on. Open Mit Nour at least once a week to keep them going.', nej: 'Your phone does not allow notifications. Turn them on in the phone’s settings.', ind: 'Open settings', tid: 'It is time for {b}', voks: 'For grown-ups', voksT: 'Solve this to continue:', videre: 'Continue', luk: 'Close', galt: 'Not quite. Try again.', priv: 'Read the full privacy policy', net: 'Recitation needs an internet connection.', tavs: 'Your phone has no Arabic voice. Download one in the phone’s settings under Text-to-speech, then open the app again.', hentT: 'Your phone has no Arabic voice. It is free: tap the button and download Arabic.', hent: 'Get the voice' },
ar: { sent: 'قد تصل الرسالة متأخرة كثيرًا، خاصة في الليل.', tiden: 'لتصل في وقتها', bud: 'التذكير بالصلاة', budT: 'تصلكم رسالة على الهاتف عند دخول وقت الصلاة. اختاروا الصلوات التي تريدون التذكير بها.', ja: 'التذكير مفعّل. افتحوا نور مرة في الأسبوع على الأقل ليستمر.', nej: 'الهاتف لا يسمح بالإشعارات. فعّلوها من إعدادات الهاتف.', ind: 'فتح الإعدادات', tid: 'حان وقت صلاة {b}', voks: 'للكبار', voksT: 'حلّ المسألة للمتابعة:', videre: 'متابعة', luk: 'إغلاق', galt: 'ليس صحيحًا. حاول مرة أخرى.', priv: 'سياسة الخصوصية كاملة', net: 'تحتاج التلاوة إلى الإنترنت.', tavs: 'لا يوجد صوت عربي في الهاتف. نزّلوه من إعدادات الهاتف ضمن تحويل النص إلى كلام، ثم افتحوا التطبيق من جديد.', hentT: 'لا يوجد صوت عربي في الهاتف. وهو مجاني: اضغطوا الزر ونزّلوا العربية.', hent: 'نزّلوا الصوت' },
ur: { sent: 'پیغام بہت دیر سے آ سکتا ہے، خاص طور پر رات کو۔', tiden: 'وقت پر پائیں', bud: 'نماز کی یاد دہانی', budT: 'نماز کا وقت ہونے پر فون پر پیغام پائیں۔ وہ نمازیں چنیں جن کی یاد دہانی چاہیے۔', ja: 'یاد دہانی چالو ہے۔ اسے جاری رکھنے کے لیے ہفتے میں کم از کم ایک بار نور کھولیں۔', nej: 'فون اطلاعات کی اجازت نہیں دیتا۔ انہیں فون کی ترتیبات میں چالو کریں۔', ind: 'ترتیبات کھولیں', tid: '{b} کی نماز کا وقت ہو گیا', voks: 'بڑوں کے لیے', voksT: 'آگے بڑھنے کے لیے یہ سوال حل کریں:', videre: 'آگے بڑھیں', luk: 'بند کریں', galt: 'درست نہیں۔ دوبارہ کوشش کریں۔', priv: 'رازداری کی مکمل پالیسی', net: 'تلاوت کے لیے انٹرنیٹ چاہیے۔', tavs: 'فون میں عربی آواز نہیں ہے۔ اسے فون کی ترتیبات میں ٹیکسٹ ٹو اسپیچ سے ڈاؤن لوڈ کریں، پھر ایپ دوبارہ کھولیں۔', hentT: 'فون میں عربی آواز نہیں ہے۔ یہ مفت ہے: بٹن دبائیں اور عربی ڈاؤن لوڈ کریں۔', hent: 'آواز ڈاؤن لوڈ کریں' },
fa: { sent: 'ممکن است پیام خیلی دیر برسد، به‌ویژه شب‌ها.', tiden: 'سر وقت دریافت کنید', bud: 'یادآوری نماز', budT: 'وقتی زمان نماز می‌رسد، روی گوشی پیام بگیرید. نمازهایی را که می‌خواهید یادآوری شود انتخاب کنید.', ja: 'یادآوری روشن است. برای ادامه، دست‌کم هفته‌ای یک بار نور را باز کنید.', nej: 'گوشی اجازهٔ اعلان نمی‌دهد. آن را در تنظیمات گوشی روشن کنید.', ind: 'باز کردن تنظیمات', tid: 'وقت نماز {b} است', voks: 'برای بزرگ‌ترها', voksT: 'برای ادامه این را حل کنید:', videre: 'ادامه', luk: 'بستن', galt: 'درست نیست. دوباره امتحان کنید.', priv: 'سیاست کامل حریم خصوصی', net: 'تلاوت به اینترنت نیاز دارد.', tavs: 'گوشی صدای عربی ندارد. آن را در تنظیمات گوشی، بخش تبدیل متن به گفتار، دانلود کنید و برنامه را دوباره باز کنید.', hentT: 'گوشی صدای عربی ندارد. رایگان است: دکمه را بزنید و عربی را دانلود کنید.', hent: 'دانلود صدا' },
ku: { sent: 'Dibe ku peyam pir dereng bê, nemaze bi şev.', tiden: 'Bila di wextê xwe de bê', bud: 'Bîranîna nimêjê', budT: 'Dema wextê nimêjê tê, li ser telefonê peyamekê bistînin. Nimêjên ku hûn dixwazin bên bîranîn hilbijêrin.', ja: 'Bîranîn vekirî ne. Ji bo ku bidomin, herî kêm hefteyê carekê Nour vekin.', nej: 'Telefon destûrê nade agahdariyan. Wan di mîhengên telefonê de vekin.', ind: 'Mîhengan veke', tid: 'Wextê nimêja {b} ye', voks: 'Ji bo mezinan', voksT: 'Ji bo berdewamiyê vê çareser bike:', videre: 'Berdewam', luk: 'Bigire', galt: 'Ne rast e. Dîsa biceribîne.', priv: 'Siyaseta nepeniyê bi temamî', net: 'Ji bo xwendina Quranê înternet lazim e.', tavs: 'Di telefonê de dengê erebî tune ye. Wî di mîhengên telefonê de, di beşa Text-to-speech de dakişînin û sepanê dîsa vekin.', hentT: 'Di telefonê de dengê erebî tune ye. Ew belaş e: Bişkokê bitikînin û Erebî daxin.', hent: 'Dengî daxin' },
tr: { sent: 'Bildirim çok geç gelebilir, özellikle geceleri.', tiden: 'Zamanında gelsin', bud: 'Namaz hatırlatıcıları', budT: 'Namaz vakti gelince telefonunuza bildirim gelsin. Hatırlatılmasını istediğiniz namazları seçin.', ja: 'Hatırlatıcılar açık. Devam etmesi için haftada en az bir kez Mit Nour’u açın.', nej: 'Telefon bildirimlere izin vermiyor. Telefon ayarlarından açın.', ind: 'Ayarları aç', tid: '{b} vakti geldi', voks: 'Büyükler için', voksT: 'Devam etmek için işlemi yapın:', videre: 'Devam', luk: 'Kapat', galt: 'Doğru değil. Tekrar deneyin.', priv: 'Gizlilik politikasının tamamı', net: 'Kur’an tilaveti için internet gerekir.', tavs: 'Telefonda Arapça ses yok. Telefon ayarlarındaki Metin okuma bölümünden indirin ve uygulamayı yeniden açın.', hentT: 'Telefonda Arapça ses yok. Ücretsizdir: Düğmeye dokunun ve Arapçayı indirin.', hent: 'Sesi indir' }
};
var O = function () { return ORD[window.NOUR_LANG] || ORD.en };
var lav = function (tag, kl, tekst) { var e = D.createElement(tag); if (kl) e.className = kl; if (tekst != null) e.textContent = tekst; return e };

/* ---------- forældrelås: links ud af appen, deling og ris og ros er for voksne ---------- */
function voksen(ja, nej) {
  if (D.getElementById('voksen')) return;
  var o = O(), a = 6 + Math.floor(Math.random() * 4), b = 3 + Math.floor(Math.random() * 6), foer = D.activeElement;
  var d = lav('div', 'voks'); d.id = 'voksen'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', o.voks); d.setAttribute('data-nt', '');
  var f = lav('form', 'voksb'), i = lav('input'), m = lav('p', 'voksm'), r = lav('div', 'voksr'), x = lav('button', 'btn b2', o.luk), v = lav('button', 'btn b1', o.videre), s = lav('label', 'vokss', a + ' × ' + b + ' =');
  s.dir = 'ltr'; i.type = 'text'; i.inputMode = 'numeric'; i.pattern = '[0-9]*'; i.maxLength = 3; i.autocomplete = 'off'; i.id = 'voksi'; s.htmlFor = 'voksi'; m.setAttribute('role', 'status'); x.type = 'button'; f.noValidate = true;
  r.append(x, v); s.append(i); f.append(lav('h3', '', o.voks), lav('p', '', o.voksT), s, m, r); d.append(f);
  var luk = function (ok) { d.remove(); if (foer && foer.isConnected) foer.focus({ preventScroll: true }); if (ok) ja(); else if (nej) nej() };
  x.onclick = function () { luk(false) }; d.onclick = function (e) { if (e.target === d) luk(false) };
  d.onkeydown = function (e) { if (e.key === 'Escape') luk(false) };
  f.onsubmit = function (e) {
    e.preventDefault();
    /* tal fra arabiske og persiske tastaturer tæller også */
    var svar = i.value.replace(/[٠-٩]/g, function (c) { return c.charCodeAt(0) - 1632 }).replace(/[۰-۹]/g, function (c) { return c.charCodeAt(0) - 1776 });
    if (+svar === a * b) luk(true); else { m.textContent = o.galt; i.value = ''; i.focus() }
  };
  D.body.append(d); setTimeout(function () { i.focus() }, 60);
}
D.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
  var u; try { u = new URL(a.href, location.href) } catch (x) { return }
  if (u.protocol === location.protocol && u.host === location.host) return;
  e.preventDefault(); e.stopPropagation();
  voksen(function () { kald('aabn', { url: u.href }).catch(function () {}) });
}, true);
var maaSende = false;
D.addEventListener('submit', function (e) {
  if (e.target.id !== 'mnf' || maaSende) { maaSende = false; return }
  e.preventDefault(); e.stopImmediatePropagation();
  var f = e.target; voksen(function () { maaSende = true; f.requestSubmit() });
}, true);
saet(N, 'share', function (d) {
  return new Promise(function (ok, nej) { voksen(function () { kald('del', { titel: d.title || '', url: d.url || '' }).then(ok, nej) }, function () { nej(new DOMException('', 'AbortError')) }) });
});

/* ---------- påmindelser om bøn: regnes ud på telefonen, 12-14 dage frem (iPhone tager højst 64 ad gangen) ---------- */
var BOEN = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'], NR = 5000, besked = function (m, o) { return C.nativePromise('LocalNotifications', m, o || {}) };
var navn = function (k) { var p = PN.filter(function (x) { return x[0] === k })[0]; return (window.NOUR_T && NOUR_T(p[1])) || p[1] };
var stedNavn = function () { var n = sted()[0]; return (window.NOUR_T && NOUR_T(n)) || n };
var koe = Promise.resolve();
/* Android må vente længe med en besked, når telefonen sover. Med telefonens tilladelse til præcise påmindelser kommer den til tiden. iPhone er altid præcis */
var praecis = function () { return IOS ? Promise.resolve(true) : besked('checkExactNotificationSetting').then(function (r) { return r.exact_alarm === 'granted' }, function () { return false }) };
function planlaeg() {
  /* én ad gangen, så to ændringer lige efter hinanden ikke giver dobbelte beskeder */
  return koe = koe.catch(function () {}).then(function () {
    return besked('getPending').then(function (r) {
      var gl = r.notifications.filter(function (n) { return n.id >= NR && n.id < NR + 100 }).map(function (n) { return { id: n.id } });
      return gl.length ? besked('cancel', { notifications: gl }) : 0;
    });
  }).then(praecis).then(function (til) {
    var v = gem.get('nour_bud'), s = sted(), o = O(), nu = Date.now(), ud = [];
    if (!v) return 0;
    for (var d = 0; d < 14; d++) {
      var t = prayTimes(new Date(nu + d * 864e5), s[1], s[2], s[3]);
      BOEN.forEach(function (k) {
        if (!v[k] || t[k] - nu < 3e4 || ud.length > 59) return;
        ud.push({ id: NR + ud.length, title: o.tid.replace('{b}', navn(k)), body: (ci === 'gps' ? '' : s[0] + ' · ') + fmt(t[k]), channelId: 'boen', isExactNotification: til, schedule: { at: new Date(+t[k]) /* skal være en dato: får iPhone tekst, viser den beskeden med det samme */, allowWhileIdle: true } });
      });
    }
    gem.set('nour_budt', nu);
    return (IOS ? Promise.resolve() : besked('createChannel', { id: 'boen', name: o.bud, importance: 4, visibility: 1 })).then(function () { return ud.length ? besked('schedule', { notifications: ud }) : 0 }).then(function () { return ud.length });
  });
}
function kort() {
  var pt = D.querySelector('#bon .pt'); if (!pt) return;
  var o = O(), k = lav('div', 'card budk'), r = lav('div', 'budv'), m = lav('p', 'note'), ind = lav('button', 'btn b2', o.ind), sent = lav('p', 'note', '⏳ ' + o.sent), tiden = lav('button', 'btn b2', o.tiden);
  k.id = 'budk'; k.setAttribute('data-nt', ''); m.setAttribute('role', 'status'); ind.type = tiden.type = 'button'; ind.hidden = sent.hidden = tiden.hidden = true; tiden.id = 'tiltiden';
  ind.onclick = function () { kald('indstillinger').catch(function () {}) };
  var vis = function () { var v = gem.get('nour_bud') || {}; r.querySelectorAll('input').forEach(function (i) { i.checked = !!v[i.value] }); if (ind.hidden) m.textContent = Object.keys(v).length ? stedNavn() + ': ' + o.ja : ''; praecis().then(function (til) { sent.hidden = tiden.hidden = til || !ind.hidden || !gem.get('nour_bud') }) };
  tiden.onclick = function () { besked('changeExactNotificationSetting').then(function (r) { vis(); return r.exact_alarm === 'granted' && planlaeg() }).catch(function () {}) };
  BOEN.forEach(function (b) {
    var l = lav('label', 'budb'), i = lav('input'), s = lav('span', '', navn(b)); i.type = 'checkbox'; i.value = b; l.append(i, s); r.append(l);
    i.onchange = function () {
      var til = i.checked;
      /* læs valgene igen til sidst: der kan være trykket på flere, mens telefonen spurgte om lov */
      var videre = function () { var v = gem.get('nour_bud') || {}; if (til) v[b] = 1; else delete v[b]; ind.hidden = true; gem.set('nour_bud', Object.keys(v).length ? v : null); vis(); planlaeg().catch(function () {}) };
      if (!til) return videre();
      besked('requestPermissions').then(function (p) { if (p.display === 'granted') return videre(); m.textContent = o.nej; ind.hidden = false; vis() }).catch(vis);
    };
  });
  D.addEventListener('nour-sted', vis);
  k.append(lav('h3', '', '⏰ ' + o.bud) /* ikke en klokke: se Muslim 2114 */, lav('p', '', o.budT), r, m, ind, sent, tiden); pt.after(k); vis();
  /* har man slået beskeder fra i telefonen, siger kortet det, i stedet for at love noget, der ikke kommer */
  var tjek = function () { if (gem.get('nour_bud')) besked('checkPermissions').then(function (p) { var nej = p.display === 'denied'; ind.hidden = !nej; if (nej) m.textContent = o.nej; else vis() }).catch(function () {}) };
  tjek(); D.addEventListener('visibilitychange', function () { if (!D.hidden) { tjek(); if (gem.get('nour_bud') && Date.now() - (gem.get('nour_budt') || 0) > 36e5 * 6) planlaeg().catch(function () {}) } });
}
/* lige efter at siden har hentet sit sprog */
D.addEventListener('DOMContentLoaded', function () { setTimeout(function () {
  try {
    kort();
    if (gem.get('nour_bud')) planlaeg().catch(function () {}); // nyt sprog eller nye dage
    /* ny by eller placering giver nye tider */
    var sidstSted = String(sted()), tegn = window.renderPT;
    window.renderPT = function () { tegn(); var s = String(sted()); if (s !== sidstSted) { sidstSted = s; if (gem.get('nour_bud')) { D.dispatchEvent(new Event('nour-sted')); planlaeg().catch(function () {}) } } };
  } catch (e) { console.error('påmindelser', e) }
  /* privatlivspolitikken ligger i appen */
  var p = D.getElementById('privatliv');
  if (p) { var a = lav('a', '', O().priv); a.href = '/app/privatliv.html?l=' + (window.NOUR_LANG || 'en'); a.setAttribute('data-nt', ''); p.append(D.createElement('br'), a) }
  /* telefonens stemme siger kun bogstaver, stavelser, tal og enkelte ord. Duaer, hadith, dhikr og svar med Allahs navn er kun tekst, til de er indtalt */
  var ORDID = /^(bogstav|stavelse|ord|tal)-|^laer-.+-(o|q-\d+)$/, maa = true, stemme = window.bestVoice, spil = window.play, sig = window.say;
  var har = function (id) { return typeof HUM !== 'undefined' && !!HUM[id] };
  if (stemme && spil && sig) {
    window.bestVoice = function (l) { return l === 'ar' && !maa ? null : stemme(l) };
    window.play = function (ids, dele, sprog) {
      var foer = maa; maa = !/^ar/.test(sprog || '') || [].concat(ids).every(function (x) { return ORDID.test(x) });
      try { return spil.apply(this, arguments) } finally { maa = foer }
    };
    /* har telefonen ingen arabisk stemme, så sig det i stedet for en knap, der er tavs */
    window.say = function (tekst, sprog, id) { if (/^ar/.test(sprog || '') && !har(id) && !stemme('ar')) { if (IOS) besked2(O().tavs); else besked2(O().hentT, O().hent, function () { kald('hentStemme').catch(function () {}) }) } return sig.apply(this, arguments) };
    /* og skjul de to spil, man kun kan spille med lyden */
    var medLyd = function () { D.documentElement.classList.toggle('uden-arabisk', !har('ord-0-0') && !stemme('ar')) };
    D.addEventListener('voices', medLyd);
    LYDKLAR.then(medLyd);
  }
}, 0) });
function besked2(t, knap, gaa) {
  var gl = D.querySelector('.budt'); if (gl) gl.remove();
  var b = lav('div', 'budt', t); b.setAttribute('role', 'status'); b.setAttribute('data-nt', '');
  if (knap) { var k = lav('button', 'btn b1', knap); k.type = 'button'; k.onclick = function () { b.remove(); gaa() }; b.append(k) }
  D.body.append(b); setTimeout(function () { b.remove() }, knap ? 12000 : Math.max(3500, t.length * 65));
}
})();
