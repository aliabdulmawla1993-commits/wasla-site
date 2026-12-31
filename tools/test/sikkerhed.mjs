// prøver /sikkerhedstjek/ på dansk, engelsk og arabisk. Opslag og Googles besøg får svar, der er lavet her; intet sendes ud.
// node sikkerhed.mjs [bredde] [billeder=1]
import { chromium, CHROME, UD } from './faelles.mjs';
const B = 'http://127.0.0.1:8126', bredde = +(process.argv[2] || 390), vis = process.argv[3] === '1';
const T = (name, ...d) => d.map(x => ({ name, type: 16, data: x }));
// domæne: [SOA-status, AD, TXT, DMARC, MX, Google, browseren kan åbne]
export const NET = {
  'udenmail.dk': [0, true, [], [], ['0 .'], { url: 'https://udenmail.dk/' }, true],
  'udenregler.dk': [0, false, ['google-site-verification=x'], [], [], { url: 'https://udenregler.dk/' }, true],
  'parkeret.com': [0, false, ['v=spf1 -all'], ['v=DMARC1; p=reject'], [], { url: 'https://parkeret.com/' }, true],
  'cafesol.dk': [0, true, ['v=spf1 include:_spf.one.com ~all'], ['v=DMARC1; p=none; rua=mailto:x@cafesol.dk'], ['10 mx1.one.com.'], { url: 'http://cafesol.dk/', stak: 'wordpress' }, true],
  'laast.dk': [0, true, ['v=spf1 include:_spf.google.com -all'], ['v=DMARC1; p=quarantine; pct=100'], ['1 aspmx.l.google.com.'], { url: 'https://www.laast.dk/' }, true],
  'kunspf.dk': [0, true, ['"v=spf1 include:a.dk" " -all"'], [], ['10 mx.kunspf.dk.'], { url: 'https://kunspf.dk/' }, true],
  'svagspf.dk': [0, true, ['v=spf1 include:a.dk ?all'], [], ['10 mx.svagspf.dk.'], { url: 'https://svagspf.dk/' }, true],
  'dobbeltspf.dk': [0, true, ['v=spf1 a -all', 'v=spf1 mx -all'], [], ['10 mx.dobbeltspf.dk.'], { url: 'https://dobbeltspf.dk/' }, true],
  'videre.dk': [0, true, ['v=spf1 redirect=_spf.laast.dk'], [], ['10 mx.videre.dk.'], { url: 'https://videre.dk/' }, true],
  '_spf.laast.dk': [0, true, ['v=spf1 ip4:192.0.2.1 -all'], [], [], {}, false],
  'pct.dk': [0, true, ['v=spf1 mx -all'], ['v=DMARC1;p=reject;pct=20'], ['10 mx.pct.dk.'], { url: 'https://pct.dk/' }, true],
  'kunreject.dk': [0, true, [], ['v=DMARC1; p=reject;'], ['10 mx.kunreject.dk.'], { url: 'https://kunreject.dk/' }, true],
  'udloebet.dk': [0, false, [], [], ['10 mx.udloebet.dk.'], { fejl: 'Lighthouse returned error: INSECURE_DOCUMENT_REQUEST. The URL you have provided does not have a valid security certificate. net::ERR_CERT_DATE_INVALID' }, false],
  'ingenlaas.dk': [0, false, [], [], ['10 mx.ingenlaas.dk.'], { url: 'http://ingenlaas.dk/' }, false],
  'lukket.dk': [0, true, ['v=spf1 mx -all'], ['v=DMARC1; p=reject'], ['10 mx.lukket.dk.'], { fejl: 'Lighthouse returned error: ERRORED_DOCUMENT_REQUEST. (Status code: 403)' }, false],
  'travl.dk': [0, true, ['v=spf1 mx -all'], ['v=DMARC1; p=reject'], ['10 mx.travl.dk.'], { status: 429, fejl: 'Quota exceeded' }, true],
  'xn--caflisbeth-d7a.dk': [0, true, ['v=spf1 mx -all'], ['v=DMARC1; p=reject'], ['10 mx.x.dk.'], { url: 'https://xn--caflisbeth-d7a.dk/' }, true]
};
export async function net(ctx, o = {}) {
  const kald = [];
  await ctx.route('**/*', async r => {
    const u = new URL(r.request().url()); if (u.origin === B || u.protocol === 'data:' || u.protocol === 'blob:') return r.continue();
    kald.push(u.host + u.pathname); const J = (s, j) => r.fulfill({ status: s, headers: { 'access-control-allow-origin': '*', 'content-type': 'application/json' }, body: JSON.stringify(j) });
    if (u.host === 'dns.google') { if (o.dnsNede) return r.abort(); const n = u.searchParams.get('name'), t = u.searchParams.get('type'), dm = n.startsWith('_dmarc.'), d = NET[dm ? n.slice(7) : n];
      if (!d) return J(200, { Status: 3, AD: true }); let a = []; if (dm) a = T(n, ...d[3]); else if (t === 'TXT') a = T(n, ...d[2]); else if (t === 'MX') a = d[4].map(x => ({ name: n, type: 15, data: x })); else a = [{ name: n, type: 6, data: 'ns. h. 1' }];
      return J(200, { Status: dm && !a.length ? 3 : d[0], AD: d[1], ...(a.length ? { Answer: a } : {}) }); }
    if (u.host === 'www.googleapis.com') { const h = new URL(u.searchParams.get('url')), g = NET[h.hostname]?.[5] || {}; if (h.protocol !== 'http:') return J(400, { error: { message: 'prøven vil have http' } });
      if (o.felter400 && u.searchParams.get('fields')) return J(400, { error: { message: 'Invalid field selection' } }); await new Promise(x => setTimeout(x, o.langsom ?? 300)); if (o.googleTavs) return; if (g.fejl) return J(g.status || 400, { error: { message: g.fejl } });
      return J(200, { lighthouseResult: { finalDisplayedUrl: g.url, stackPacks: g.stak ? [{ id: g.stak }] : [] } }); }
    const d = NET[u.hostname.replace(/^www\./, '')]; if (d) return d[6] ? r.fulfill({ status: 200, body: '<!doctype html>' }) : r.abort();
    if (/script\.google/.test(u.host)) { const p = JSON.parse(r.request().postData()); (o.leads || []).push(p); return J(200, { ok: true }); }
    return r.abort(); });
  return kald;
}
const br = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] }); let ok = 0, fejl = 0;
const er = (navn, a, b) => { const x = JSON.stringify(a), y = JSON.stringify(b); if (x === y) ok++; else { fejl++; console.log('FEJL', navn, '\n  fik    ', x, '\n  ventede', y); } };
async function ny(l, o = {}) { const ctx = await br.newContext({ viewport: { width: bredde, height: bredde < 700 ? 844 : 860 }, deviceScaleFactor: vis ? 2 : 1, hasTouch: bredde < 700, isMobile: bredde < 700, reducedMotion: o.bevaeg ? 'no-preference' : 'reduce', permissions: ['clipboard-read', 'clipboard-write'], locale: 'da-DK' });
  await ctx.addInitScript(() => { try { localStorage.setItem('wasla-consent', 'no'); } catch (e) {} }); const kald = await net(ctx, o), p = await ctx.newPage(), kode = []; p.on('pageerror', e => kode.push(String(e))); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR/.test(m.text())) kode.push(m.text()); });
  await p.goto(B + '/sikkerhedstjek/' + (l === 'da' ? '' : '?l=' + l) + (o.side ? (l === 'da' ? '?' : '&') + 'side=' + o.side : '')); await p.waitForTimeout(150); return { p, ctx, kald, kode }; }
const tilstand = p => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('.dor')].map(b => [b.dataset.id, b.dataset.s])));
async function svar(p, s) { for (const x of s) { const q = await p.textContent('#sq'); await p.click(`#svar button[data-s="${x}"]`); await p.waitForFunction(q => document.querySelector('#spm').hidden || document.querySelector('#sq').textContent !== q, q); } }
async function tag(p, d, s) { await p.fill('#adr', d); await p.click('#go'); await p.waitForSelector('#spm:not([hidden])', { timeout: 5000 }); await svar(p, s); await p.waitForSelector('#slut:not([hidden])', { timeout: 15000 }); }
const JA = ['laast', 'laast', 'laast', 'laast', 'laast', 'laast'], NEJ = JA.map(() => 'aaben');
export { br, ny, svar, tag, tilstand, JA, NEJ, er };

if (process.argv[1].endsWith('sikkerhed.mjs')) {
  // 1) dommen om hvert domæne
  const VENT = { 'udenmail.dk': ['aaben', 'laast', 'laast'], 'udenregler.dk': ['aaben', 'laast', 'klem'], 'parkeret.com': ['laast', 'laast', 'klem'], 'cafesol.dk': ['klem', 'klem', 'laast'], 'laast.dk': ['laast', 'laast', 'laast'], 'kunspf.dk': ['klem', 'laast', 'laast'], 'svagspf.dk': ['aaben', 'laast', 'laast'], 'dobbeltspf.dk': ['aaben', 'laast', 'laast'], 'videre.dk': ['klem', 'laast', 'laast'], 'pct.dk': ['klem', 'laast', 'laast'], 'kunreject.dk': ['laast', 'laast', 'laast'], 'udloebet.dk': ['aaben', 'aaben', 'klem'], 'ingenlaas.dk': ['aaben', 'aaben', 'klem'], 'lukket.dk': ['laast', 'uset', 'laast'], 'travl.dk': ['laast', 'laast', 'laast'], 'cafélisbeth.dk': ['laast', 'laast', 'laast'] };
  for (const [d, v] of Object.entries(VENT)) { const { p, ctx, kode } = await ny('da'); await tag(p, d, JA); const t = await tilstand(p); er(d, [t.mail, t.side, t.adresse], v); er(d + ' kodefejl', kode, []);
    const laast = v.filter(x => x === 'laast').length + 6, af = 9 - v.filter(x => x === 'uset').length; er(d + ' tal', (await p.textContent('#tal')), `${laast} af ${af} døre er låst`); const tx = await p.textContent('#listei'); er(d + ' ingen huller i teksten', /\{[a-z]\}|undefined|null/.test(tx), false);
    if (d === 'pct.dk') er('pct i teksten', /20 %/.test(tx), true); if (d === 'udenmail.dk') er('uden mail: andre trin', /v=spf1 -all/.test(tx), true); if (d === 'cafélisbeth.dk') er('æøå vises', await p.textContent('#slutd'), 'cafélisbeth.dk'); await ctx.close(); }
  // 2) det, folk skriver i feltet
  const SKRIV = { '': 'Skriv jeres adresse først.', 'hej med dig': 'ligner ikke', 'cafesol': 'ligner ikke', 'http://localhost': 'ligner ikke', '192.168.1.1': 'ligner ikke', 'findesikke.dk': 'findesikke.dk findes ikke', 'ali@gmail.com': 'gmail.com tilhører en anden', 'facebook.com/cafesol': 'facebook.com tilhører en anden', 'cafesol.myshopify.com': 'tilhører en anden', '<img src=x onerror=alert(1)>': 'ligner ikke' };
  { const { p, ctx, kald } = await ny('da'); for (const [s, v] of Object.entries(SKRIV)) { await p.fill('#adr', s); await p.click('#go'); await p.waitForFunction(() => document.querySelector('#nfejl').textContent, null, { timeout: 4000 }); er('skriv "' + s + '"', (await p.textContent('#nfejl')).includes(v), true); er('stadig på start', await p.isVisible('#start'), true); } er('kun ét opslag', kald.filter(k => /dns/.test(k)).length, 1); await ctx.close(); }
  for (const s of ['https://www.cafesol.dk/menu?x=1', 'info@cafesol.dk', 'WWW.CafeSol.DK ', 'shop.cafesol.dk', 'http://cafesol.dk:8080/a', 'cafesol.dk.']) { const { p, ctx } = await ny('da'); await tag(p, s, JA); er('læs ' + s, await p.textContent('#slutd'), 'cafesol.dk'); await ctx.close(); }
  // 3) hele vejen på tre sprog, uden hjemmeside og med fejl
  for (const l of ['da', 'en', 'ar']) { const leads = [], { p, ctx, kode, kald } = await ny(l, { leads }); er(l + ' intet ud før tryk', kald, []); await tag(p, 'cafesol.dk', ['aaben', 'laast', 'klem', 'aaben', 'laast', 'klem']);
    er(l + ' tilstand', await tilstand(p), { mail: 'klem', side: 'klem', adresse: 'laast', totrin: 'aaben', opdat: 'laast', backup: 'klem', noegler: 'aaben', regning: 'laast', plan: 'klem' }); er(l + ' kort', await p.$$eval('.kort', a => a.map(x => x.id)), ['k-totrin', 'k-noegler', 'k-mail', 'k-backup', 'k-side', 'k-plan']);
    const b = await p.inputValue('#b'); er(l + ' brevet har domænet', b.includes('cafesol.dk'), true); await p.click('#kopi'); await p.waitForFunction(() => document.querySelector('#kopist').textContent); const k = await p.evaluate(() => navigator.clipboard.readText()); er(l + ' kopi', [k.includes('cafesol.dk'), /\{[a-z]\}|undefined/.test(k), k.split('\n').length > 15], [true, false, true]); if (vis && l === 'da') console.log(k + '\n---\n' + b);
    await p.click('.spris .stor .btn'); await p.waitForTimeout(200); const b2 = await p.inputValue('#b'); er(l + ' pakken står øverst, resultatet bliver', [/1[.,]995/.test(b2.split('\n')[0]), b2.includes('cafesol.dk')], [true, true]);
    await p.fill('#n', 'Test Slet'); await p.fill('#t', '12345678'); await p.click('#cf button[type=submit]'); await p.waitForSelector('#ok.on'); er(l + ' lead', [leads.length, leads[0]?.sprog, leads[0]?.besked.includes('cafesol.dk')], [1, l, true]); er(l + ' kodefejl', kode, []);
    er(l + ' kun google', [...new Set(kald.map(x => x.split('/')[0]))].filter(h => !/google|cafesol/.test(h)), []); er(l + ' vandret rul', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true); await ctx.close(); }
  { const { p, ctx, kald } = await ny('da'); await p.click('#uden'); await svar(p, ['laast', 'laast', 'aaben', 'laast', 'klem', 'laast']); await p.waitForSelector('#slut:not([hidden])'); er('uden side', await p.textContent('#tal'), '4 af 6 døre er låst'); er('uden side: intet sendt', kald, []); er('uden side: ingen "kunne ikke ses"', (await p.textContent('#listei')).includes('kunne vi ikke'), false); await ctx.close(); }
  { const { p, ctx } = await ny('da', { dnsNede: true }); await p.fill('#adr', 'cafesol.dk'); await p.click('#go'); await p.waitForFunction(() => document.querySelector('#nfejl').textContent, null, { timeout: 20000 }); er('uden net', (await p.textContent('#nfejl')).includes('slå adressen op'), true); er('knappen virker igen', await p.isEnabled('#go'), true); await ctx.close(); }
  { const { p, ctx } = await ny('da', { felter400: true }); await tag(p, 'laast.dk', JA); er('Google uden felter', (await tilstand(p)).side, 'laast'); await ctx.close(); }
  { const { p, ctx } = await ny('da', { googleTavs: true }); await p.fill('#adr', 'laast.dk'); await p.click('#go'); await p.waitForSelector('#spm:not([hidden])'); await svar(p, JA); await p.waitForSelector('#vent:not([hidden])'); await p.click('#spring'); er('spring ventetiden over', [(await tilstand(p)).side, await p.textContent('#tal')], ['laast', '9 af 9 døre er låst']); er('alt låst: ingen "få dem lukket"', await p.isVisible('#luk'), false); await ctx.close(); }
  { const { p, ctx } = await ny('da', { langsom: 10 }); await p.fill('#adr', 'cafesol.dk'); await p.click('#go'); await p.waitForSelector('#spm:not([hidden])'); await p.waitForTimeout(300); await svar(p, ['laast']); er('WordPress nævnes', (await p.textContent('#sh')).includes('WordPress'), true); await p.click('#til'); er('forrige husker svaret', await p.getAttribute('#svar button[data-s=laast]', 'aria-pressed'), 'true'); await svar(p, ['aaben', 'laast', 'laast', 'laast', 'laast', 'laast']); await p.waitForSelector('#slut:not([hidden])'); er('ændret svar', (await tilstand(p)).totrin, 'aaben'); await p.click('.dor[data-id=totrin]'); er('døren åbner sit kort', await p.$eval('#k-totrin details', d => d.open), true); await p.click('#igen'); er('forfra', [await p.isVisible('#start'), await p.isVisible('#liste'), new Set(Object.values(await tilstand(p))).size], [true, false, 1]); await tag(p, 'laast.dk', JA); er('anden runde', await p.textContent('#tal'), '9 af 9 døre er låst'); er('beskeden er skiftet ud', (await p.inputValue('#b')).includes('cafesol'), false); await ctx.close(); }
  // 4) priserne og spørgsmålene siger det samme på alle tre sprog
  for (const l of ['da', 'en', 'ar']) { const { p, ctx } = await ny(l); await tag(p, 'cafesol.dk', NEJ);
    er(l + ' alle tekster er oversat', await p.evaluate(l => l === 'da' ? [] : [...document.querySelectorAll('[data-t]')].map(e => e.dataset.t).filter(k => !window.SKT[l][k]), l), []);
    er(l + ' månedspris kun til WordPress og webshop', await p.$eval('.spris .plan:nth-child(2)', e => [/395/.test(e.querySelector('.pr').textContent), /WordPress/.test(e.querySelector('.mut').textContent), /495/.test(e.querySelector('.mut').textContent)]), [true, true, true]);
    er(l + ' otte spørgsmål', await p.$$eval('.faq details', a => a.map(d => !!d.querySelector('p').textContent.trim())), Array(8).fill(true)); await p.click('.spris .plan:nth-child(2) .btn'); await p.waitForTimeout(200); er(l + ' månedspakken står øverst', /395/.test((await p.inputValue('#b')).split('\n')[0]), true); await ctx.close(); }
  { const { p, ctx } = await ny('da', { side: 'cafesol.dk' }); er('?side= fylder feltet', await p.inputValue('#adr'), 'cafesol.dk'); er('?side= starter ikke selv', await p.isVisible('#start'), true); await ctx.close(); }
  console.log(`bredde ${bredde}: ${ok} ok, ${fejl} fejl`); await br.close(); process.exit(fejl ? 1 : 0);
}
