#!/usr/bin/env python3
"""Bygger Waslas egne undersider, menuen med faner og sidefoden.

- Undersiderne på dansk, engelsk og arabisk: teksterne står i da.py, en.py og ar.py, og afsnit, der er flyttet fra forsiden, ligger i dele/.
- Menu og sidefod på alle Waslas egne sider: punkterne står i menu.py.
- Forsidernes korte afsnit mellem mærkerne <!-- faner:... -->.

Kør: python3 tools/faner/byg.py            (bagefter: git diff)
     python3 tools/faner/byg.py --tjek     (skriver intet, fejler hvis noget er forældet, et link mangler eller en titel er for lang)
"""
import html, importlib, json, os, re, subprocess, sys
HER = os.path.dirname(os.path.abspath(__file__)); ROD = os.path.abspath(os.path.join(HER, '..', '..'))
sys.path.insert(0, HER)
import menu as M
from menu import SPROG, S, N, FANER, X, u, e, a

V = dict(w=106, wjs=18, faner=1, side=3, site=12, leads=7, wchat=12, mikro=1, config=4, flade=2)  # hæves, når filen ændres
EKS = json.load(open(os.path.join(HER, 'eksempler.json'), encoding='utf8'))
PAK = json.load(open(os.path.join(HER, 'pakker.json'), encoding='utf8'))
TXT = {l: importlib.import_module(l) for l in SPROG if os.path.exists(os.path.join(HER, l + '.py'))}
LOC = {'da': 'da_DK', 'en': 'en_GB', 'ar': 'ar_AR'}
ORD = {
    'da': dict(faq=('Spørgsmål', 'Det bliver vi', 'tit spurgt om.'), ogsaa='Læs også', laes='Læs mere', pil='→', proev='Prøv eksemplet', alle='Se alle', vilkaar='Betaling, opsigelse, og hvad I beholder, står i <a href="{vilkaar}">handelsbetingelserne</a>.', pakker='Pakkerne', ring='Ring 60 48 44 70'),
    'en': dict(faq=('Questions', 'What people', 'usually ask.'), ogsaa='Read more', laes='Read more', pil='→', proev='Try the example', alle='See all', vilkaar='Payment, notice and what you keep are in our <a href="{vilkaar}">terms of sale</a> (in Danish).', pakker='The packages', ring='Call +45 60 48 44 70'),
    'ar': dict(faq=('أسئلة', 'أكثر ما', 'نُسأل عنه.'), ogsaa='اقرأ أيضًا', laes='اقرأ المزيد', pil='←', proev='جرّب المثال', alle='شاهد الكل', vilkaar='الدفع والإلغاء وما تحتفظ به موضحة في <a href="{vilkaar}">شروط البيع</a> (بالدنماركية).', pakker='الباقات', ring='اتصل <bdi dir="ltr">+45 60 48 44 70</bdi>'),
}
QRFINE = {'da': f'© {M.AAR} Wasla · wasla.dk · Stederne i eksemplerne er opdigtede. Fotos fra Pexels.', 'en': f'© {M.AAR} Wasla · wasla.dk · The places in the examples are made up. Photos from Pexels.', 'ar': f'© {M.AAR} وصلة · wasla.dk · الأماكن في الأمثلة غير حقيقية. الصور من Pexels.'}
stop = lambda t: sys.exit('STOP: ' + t)


def laes(p): return open(os.path.join(ROD, p), encoding='utf8').read()


def fil(url): p = url.split('#')[0].split('?')[0]; return (p + 'index.html' if p.endswith('/') else p).lstrip('/')


class Side:
    """Tegner én side. Tekster i da.py/en.py/ar.py må bruge <b>, <a> og {side} for adressen på en side på samme sprog."""
    def __init__(s, l, n, t): s.l, s.n, s.t, s.o = l, n, t, ORD[l]

    def r(s, x):  # {hjemmesider|tekst} bliver til et link og {priser} til en adresse
        x = re.sub(r'\{(\w+)\|([^}]+)\}', lambda m: f'<a href="{a(u(m.group(1), s.l))}">{m.group(2)}</a>', x)
        return re.sub(r'\{(\w+)\}', lambda m: a(u(m.group(1), s.l)), x)

    def adr(s, x): return x if x[0] in '#/' else u(x, s.l)
    def navn(s, n):
        i = SPROG.index(s.l)
        return N[n][i][0] if n in N else FANER[n][0][i] if n in FANER else dict(X[s.l]['rest'] + X[s.l]['g'])[n]
    def pris(s, n): return N[n][SPROG.index(s.l)][1]

    def hoved(s, kick, h, sub, niveau='h2'):
        return (f'<div class="wrap shead"><p class="kick">{e(kick)}</p><{niveau}>{e(h[0])}<br><em>{e(h[1])}</em></{niveau}>' + (f'<p class="mut">{s.r(sub)}</p>' if sub else '') + '</div>\n')

    # ---- afsnit ----
    def kort(s, kick, h, sub, liste):
        n = {2: ' n2', 4: ' n4'}.get(len(liste), '')
        return s.hoved(kick, h, sub) + f'<div class="wrap kk{n}">' + ''.join(f'<div><h3>{e(t)}</h3><p>{s.r(x)}</p></div>' for t, x in liste) + '</div>'

    def trin(s, kick, h, sub, liste):
        return s.hoved(kick, h, sub) + f'<ol class="wrap tt{" n4" if len(liste) == 4 else ""}">' + ''.join(f'<li><h3>{e(t)}</h3><p>{s.r(x)}</p></li>' for t, x in liste) + '</ol>'

    def lister(s, kick, h, sub, liste, note=None):
        return (s.hoved(kick, h, sub) + f'<div class="wrap ll n{len(liste)}">' + ''.join(f'<div><h3>{e(t)}</h3><ul>' + ''.join(f'<li><span>{s.r(p)}</span></li>' for p in x) + '</ul></div>' for t, x in liste) + '</div>'
                + (f'\n<div class="wrap"><p class="note">{s.r(note)}</p></div>' if note else ''))

    def huske(s, kick, h, sub, liste):
        return s.hoved(kick, h, sub) + '<div class="wrap"><ol class="hl">' + ''.join(f'<li><span>{s.r(x)}</span></li>' for x in liste) + '</ol></div>'

    def tabel(s, kick, h, sub, top, rk, note=None, nr=None, stil=''):
        r = ''.join('<tr>' + ''.join(f'<th scope="row">{s.r(c)}</th>' if i == 0 else f'<td>{s.r(c)}</td>' for i, c in enumerate(x)) + '</tr>' for x in rk)
        return (s.hoved(kick, h, sub) + f'<div class="wrap"><div class="tbx"><table class="tb stak{" " + stil if stil else ""}"><thead><tr>' + ''.join(f'<th scope="col">{e(x)}</th>' for x in top) + f'</tr></thead><tbody>{r}</tbody></table></div>'
                + (f'<p class="note">{s.r(note)}</p>' if note else '') + '</div>')

    def pakker(s, kick, h, sub):
        d = PAK[s.l]
        kl = lambda i: ' class="hi"' if i == 2 else ''
        return (s.hoved(kick, h, sub) + '<div class="wrap"><div class="tbx" tabindex="0" role="region" aria-label="' + a(kick) + '"><table class="tb pakker"><thead><tr>' + ''.join(f'<th scope="col"{kl(i)}>{e(x)}</th>' if x else '<td></td>' for i, x in enumerate(d['h'])) + '</tr></thead><tbody>'
                + ''.join(f'<tr><th scope="row">{e(x[0])}</th>' + ''.join(f'<td{kl(i)}>{e(c)}</td>' for i, c in enumerate(x) if i) + '</tr>' for x in d['r']) + '</tbody></table></div></div>')

    def prisbokse(s, kick, h, liste, note=None):
        n = {2: ' n2', 3: ' n3'}.get(len(liste), ''); ud = ''
        for x in liste:
            ind = f'<span>{e(x[0])}</span><b>{e(x[1])}</b><span>{s.r(x[2])}</span>'
            ud += f'<a href="{a(s.adr(x[3]))}">{ind}</a>' if len(x) > 3 else f'<div>{ind}</div>'
        return s.hoved(kick, h, None) + f'<div class="wrap pp{n}">{ud}</div>' + (f'\n<div class="wrap"><p class="note">{s.r(note)} {s.r(s.o["vilkaar"])}</p></div>' if note else '')

    def faq(s, liste):
        k, h1, h2 = s.o['faq']
        return s.hoved(k, (h1, h2), None) + '<div class="wrap"><div class="faq">' + ''.join(f'<details><summary>{e(q)}</summary><p>{s.r(x)}</p></details>' for q, x in liste) + '</div></div>'

    def ogsaa(s, liste):
        liste = [n for n in liste if (s.l == 'da' or n not in M.KUN_DANSK + ('guide',)) and n != s.n]
        return f'<div class="wrap"><p class="kick">{e(s.o["ogsaa"])}</p><div class="ogsaa">' + ''.join(f'<a href="{a(u(n, s.l))}">{e(s.navn(n))}</a>' for n in liste) + '</div></div>'

    def eks1(s, n, stor=False):
        k = EKS['kort'][n]; t = k[s.l]; b = k['billede']
        ss = ', '.join(f'{b}-{w}.webp {w}w' for w in (600, 700) if os.path.exists(os.path.join(ROD, f'{b}-{w}.webp'.lstrip('/'))))
        f = f" style=\"font-family:'{k['skrift']}'\"" if k['skrift'] else ''
        return (f'<a href="/skabeloner/{n}.html" style="{k["farver"]}"><span class="li"><img srcset="{ss}" sizes="(max-width:700px) 46vw, 290px" src="{b}-600.webp" alt="" loading="lazy" width="600" height="450"></span>'
                f'<b{f}>{e(k["navn"])}</b><span class="x">{e(t[0])}</span><i>{e(t[1])}</i></a>')

    def eks(s, kick, h, sub, liste): return s.hoved(kick, h, sub) + '<div class="wrap ltpl">' + ''.join(s.eks1(n) for n in liste) + '</div>'

    def galleri(s):
        return '\n'.join(f'<div class="wrap gruppe"><h2>{e(g[s.l])}</h2><div class="ltpl">' + ''.join(s.eks1(n) for n in g['kort']) + '</div></div>' for g in EKS['grupper'])

    def store(s, liste):
        ud = ''
        for maal, eksempel, t, x, lk in liste:
            b = EKS['kort'][eksempel]['billede']; w = next(w for w in (1200, 1400, 700, 600) if os.path.exists(os.path.join(ROD, f'{b}-{w}.webp'.lstrip('/'))))
            ud += f'<a href="{a(u(maal, s.l) if s.l == "da" else f"/skabeloner/{eksempel}.html")}"><img srcset="{b}-600.webp 600w, {b}-{w}.webp {w}w" sizes="(max-width:700px) 60vw, 600px" src="{b}-600.webp" alt="" {'loading="lazy"' if ud else 'fetchpriority="high"'} width="900" height="600"><h2>{e(t)}</h2><p>{e(x)}</p><span class="gaa">{e(lk)} {s.o["pil"]}</span></a>'
        return f'<div class="wrap bk">{ud}</div>'

    def alle(s, kick, h, sub):
        return (s.hoved(kick, h, sub) + '<div class="wrap br">' + ''.join(f'<div><h3>{e(g[s.l])}</h3>' + ''.join(f'<a href="/skabeloner/{n}.html"><b>{e(EKS["kort"][n].get("branche", {}).get(s.l) or EKS["kort"][n][s.l][0])}</b><span>{e(EKS["kort"][n][s.l][1])}</span></a>' for n in g['kort']) + '</div>' for g in EKS['grupper']) + '</div>')

    def hub(s, grupper):
        ud = ''
        for ov, liste in grupper:
            ud += (f'<div class="wrap gruppe"><h2>{e(ov)}</h2><div class="kk{" n4" if len(liste) == 4 else ""}">' + ''.join(
                f'<a href="{a(u(n, s.l))}"><h3>{e(t)}</h3><span class="kp">{e(s.pris(n))}</span><p>{e(x)}</p><span class="gaa">{e(s.o["laes"])} {s.o["pil"]}</span></a>' for n, t, x in liste) + '</div></div>\n')
        return ud

    def note(s, t, x): return f'<div class="wrap"><p class="note" style="margin-top:0"><b>{e(t)}.</b> {s.r(x)}</p></div>'

    def fe(s, kick, h, sub):
        t = s.t['fe']; ud = ''
        for ov, punkter in t[3:5]:
            ud += f'<div><h3>{e(ov)}</h3><div class="vk"><div class="foto" aria-hidden="true"><i></i><i></i><i></i></div><b>{e(t[1])}</b><small>{e(t[2])}</small></div><div class="vk"><ul class="vl">' + ''.join(f'<li{" class=nej" if j == "nej" else ""}><span>{e(p)}</span></li>' for j, p in punkter) + '</ul></div></div>'
        return s.hoved(kick, h, sub) + f'<div class="wrap fe">{ud}</div>\n<div class="wrap"><p class="note">{e(t[0])}.</p></div>'

    def pakkedel(s, navn):
        x = open(os.path.join(HER, 'dele', s.l, navn + '.html'), encoding='utf8').read().rstrip('\n')
        return x.replace('href="/some.html"', f'href="{u("some", s.l)}"')

    # ---- billedet i toppen ----
    def vis(s):
        v, t = s.t.get('vis'), s.t
        if not v: return ''
        if v == 'telefon': return f'<div class="vis ab"><div class="tlfr"><img src="/media/forside/tlf-pizza.webp" alt="{a(t["alt"])}" width="585" height="1205" fetchpriority="high"></div></div>'
        if v == 'liste':
            eks, ov, lille, punkter = t['vis_tekst']
            return f'<div class="vis"><span class="eks">{e(eks)}</span><div class="vk"><b>{e(ov)}</b><small>{e(lille)}</small></div><div class="vk"><ul class="vl">' + ''.join(f'<li><span>{e(p)}</span></li>' for p, _ in punkter) + '</ul></div></div>'
        if v == 'samtale':
            eks, linjer, besked = t['samtale']
            return (f'<div class="vis"><span class="eks">{e(eks)}</span><div class="sam">' + ''.join(f'<p{" class=k" if h == "k" else ""}><small>{e(n)}</small>{e(x)}</p>' for h, n, x in linjer) + f'</div><div class="vk besk"><small>{e(besked[0])}</small><b>{e(besked[1])}</b></div></div>')
        if v == 'bilag':
            eks, ov, lille, beloeb, rk = t['bilag']
            return (f'<div class="vis"><span class="eks">{e(eks)}</span><div class="vk" style="display:flex;justify-content:space-between;gap:16px;align-items:center"><span><small>{e(ov)}</small><b>{e(lille)}</b></span><b style="white-space:nowrap">{e(beloeb)}</b></div>'
                    f'<div class="vk"><ul class="vl">' + ''.join(f'<li><span>{e(x)}</span><small>{e(y)}</small></li>' for x, y in rk) + '</ul></div></div>')
        if v == 'stander':
            eks, ov, lille = t['stander']; qr = open(os.path.join(HER, 'dele', f'qr-{s.l}.svg'), encoding='utf8').read().strip()
            return f'<div class="vis ab"><span class="eks">{e(eks)}</span><div class="stand"><div class="plade"><b>{e(ov)}</b><span class="st" aria-hidden="true">★★★★★</span>{qr}<small>{e(lille)}</small></div><div class="fod" aria-hidden="true"></div></div></div>'
        if v == 'tjek':
            x = s.pakkedel('tjek'); f = re.search(r'<form id="audit".*?</form>\s*<div id="ares".*?</div>', x, re.S).group(0)
            f = f.replace(' required aria-label=', ' required autocomplete="url" aria-label=')
            return f'<div class="tjekboks"><b>{e(t["boks"][0])}</b>{f}<p>{e(t["boks"][1])}</p></div>'
        stop(f'ukendt billede {v}')

    def krumme(s):
        i = SPROG.index(s.l); led = [(M.ROD[s.l], 'Wasla')]
        if s.t.get('over'): led.append((u(s.t['over'], s.l), FANER[s.t['over']][0][i]))
        return led

    def html(s, forside):
        l, n, t = s.l, s.n, s.t; url = 'https://wasla.dk' + u(n, l); i = SPROG.index(l)
        kon = re.search(r'<section class="sec dark" id="kontakt">.*?</section>', forside, re.S).group(0)
        kon = re.sub(r'class="([^"]*?) fade"', r'class="\1"', kon).replace(' class="fade"', '')
        kon = re.sub(r'href="(?!/|#|https?:|tel:|mailto:)([^"]+)"', r'href="/\1"', kon)
        led = s.krumme(); ud, brug, stil = [], set(), 0
        if t.get('kontakt_top'):
            ud.append(re.sub(r'<h2 class="huge">(.*?)</h2>', r'<h1 class="huge">\1</h1>', kon, flags=re.S))
        elif t.get('del_top'):
            x = s.pakkedel(t['del_top']); x = re.sub(r'<h2>(.*?)</h2>', r'<h1>\1</h1>', x, count=1, flags=re.S)
            ud.append(x.replace(f'<section class="sec dark" id="{t["del_top"]}">', '<section class="lhero dark">').replace('<div class="wrap plans', f'<h2 class="vh">{e(s.o["pakker"])}</h2>\n<div class="wrap plans', 1))
        else:
            kn = ''.join(f'<a class="btn{" ghost" if j else ""}" href="{a(s.adr(h))}">{e(x)}</a>' for j, (h, x) in enumerate(t['knapper']))
            br = '<nav class="krumme">' + ''.join(f'<a href="{a(h)}">{e(x)}</a><span aria-hidden="true">/</span>' for h, x in led) + f'<span>{e(t["navn"])}</span></nav>'
            v = s.vis()
            ind = f'<div>\n{br}\n<h1>{e(t["h1"][0])} <em>{e(t["h1"][1])}</em></h1>\n<p class="lead">{s.r(t["lead"])}</p>\n' + (f'<div class="lbtns">{kn}</div>\n' if kn else '') + '</div>'
            ud.append(f'<section class="lhero"><div class="wrap{" lgrid" if v else ""}">\n{ind}\n{v}</div></section>')
        for d in t['dele']:
            k, x = d[0], d[1:]; brug.add(k)
            if k == 'del': ud.append(s.pakkedel(x[0])); continue
            krop = {'pris': s.prisbokse}.get(k) or getattr(s, k); krop = krop(*x)
            if k == 'pris': ud.append(f'<section class="sec dark" id="priser">{krop}</section>'); continue
            tone = 'lys' if stil % 2 == 0 and k not in ('ogsaa', 'hub', 'galleri', 'store', 'note') else ''
            kl = ' '.join(x for x in ('sec', tone, 'og' if k == 'ogsaa' else 'taet' if k in ('hub', 'galleri', 'store', 'note') else '') if x)
            stil += 1; nr = f' id="{x[6]}"' if k == 'tabel' and len(x) > 6 and x[6] else ''
            ud.append(f'<section class="{kl}"{nr}>{krop}</section>')
        if not t.get('kontakt_top'): ud.append(re.sub(r'<div class="tlook".*?</div>\n?', '', kon, flags=re.S))
        krop = '\n\n'.join(ud)
        # data til søgemaskinerne
        ld = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": j + 1, "name": x, "item": 'https://wasla.dk' + h} for j, (h, x) in enumerate(led + [(u(n, l), t['navn'])])]}]
        if t.get('ydelse'):
            y, p, md = t['ydelse']; ps = {"@type": "UnitPriceSpecification", "price": str(p), "priceCurrency": "DKK", "valueAddedTaxIncluded": False}
            if md: ps['unitCode'] = md
            ld.insert(0, {"@context": "https://schema.org", "@type": "Service", "name": y, "serviceType": y, "description": t['besk'], "url": url, "areaServed": "DK", "provider": {"@type": "ProfessionalService", "@id": "https://wasla.dk/#org", "name": "Wasla", "url": "https://wasla.dk/", "telephone": "+45 60 48 44 70"}, "offers": {"@type": "Offer", "priceCurrency": "DKK", "price": str(p), "priceSpecification": ps}})
        else: ld.insert(0, {"@context": "https://schema.org", "@type": {"kontakt": "ContactPage", "om": "AboutPage"}.get(n, "WebPage"), "name": t['titel'], "description": t['besk'], "url": url, "inLanguage": l, "isPartOf": {"@type": "WebSite", "name": "Wasla", "url": "https://wasla.dk/"}})
        ren = lambda x: re.sub(r'<[^>]+>', '', s.r(x))
        q = [x for d in t['dele'] if d[0] == 'faq' for x in d[1]]
        if q: ld.append({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": y, "acceptedAnswer": {"@type": "Answer", "text": ren(x)}} for y, x in q]})
        sprog = [x for x in SPROG if x in TXT and n in TXT[x].T or (n == 'some' or n == 'eksempler') and x == 'da']
        alt = ''.join(f'<link rel="alternate" hreflang="{x}" href="https://wasla.dk{u(n, x)}">' for x in sprog) + (f'<link rel="alternate" hreflang="x-default" href="https://wasla.dk{u(n, "da")}">' if 'da' in sprog else '')
        wjs = brug & {'del'} or t.get('del_top') or t.get('kontakt_top') or t.get('vis') == 'tjek'
        eksskrift = '<link href="/fonts/css/3d4caf9b.css" rel="stylesheet" media="print" onload="this.media=\'all\'">\n' if brug & {'eks', 'galleri'} else ''
        kl = ' class="kontaktside"' if t.get('kontakt_top') else ' class="moerkside"' if t.get('del_top') else ''
        return f'''<!doctype html>
<!-- Bygges af tools/faner/byg.py. Ret teksten i tools/faner/{l}.py og ikke her. -->
<html lang="{l}"{' dir="rtl"' if l == 'ar' else ''} data-bjaelke>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(t['titel'])}</title>
<meta name="description" content="{a(t['besk'])}">
<link rel="canonical" href="{url}">
{alt}
<meta property="og:title" content="{a(t['titel'].replace(' | Wasla', '').replace(' | وصلة', ''))}"><meta property="og:description" content="{a(t['besk'])}"><meta property="og:url" content="{url}"><meta property="og:type" content="website"><meta property="og:image" content="https://wasla.dk/og-wasla.jpg"><meta property="og:locale" content="{LOC[l]}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="{'#ffb07c' if t.get('kontakt_top') else '#1b36c8' if t.get('del_top') else '#eef2fa'}">
<link rel="preload" href="/fonts/schibsted-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link href="/fonts/css/c41f9d64.css" rel="stylesheet">
{eksskrift}<link rel="stylesheet" href="/w.css?v={V['w']}">
<link rel="stylesheet" href="/side.css?v={V['side']}">
<link rel="stylesheet" href="/faner.css?v={V['faner']}">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<script src="/config.js?v={V['config']}"></script>
</head>
<body{kl}>
{M.top(l, n, '#kontakt')}
<main>
{krop}
</main>
{M.fod(l, n)}
{f'<script src="/w.js?v={V["wjs"]}" defer></script>' + chr(10) if wjs else ''}<script src="/wchat.js?v={V['wchat']}" defer></script>
<script src="/leads.js?v={V['leads']}" defer></script>
<script src="/site.js?v={V['site']}" defer></script>
<script src="/mikro.js?v={V['mikro']}" data-m="tilt ghost:trace" defer></script>
</body>
</html>
'''


# ---------- menu og sidefod på de sider, der er skrevet i hånden ----------
def her(p):
    """Sidens navn i menuen ud fra filen."""
    for n, adr in S.items():
        if n not in M.TRE_I_EN + ('3d',) and p in {fil(x) for x in adr}: return n
        if n in M.TRE_I_EN and p == fil(adr[0]): return n
    if re.match(r'((en|ar)/)?cases/', p) or p.startswith('case-'): return 'cases'
    return None


def sprog(p): return p[:2] if p[:3] in ('en/', 'ar/') else 'da'


def haandskrevne():
    """Waslas egne sider med den fælles top. Skabelonerne og demoerne har deres egen."""
    ud = []
    for m, _, f in os.walk(ROD):
        r = os.path.relpath(m, ROD).replace(os.sep, '/')
        if re.match(r'(\.git|tools|skabeloner|preview|nour|_includes|node_modules|media|lib)(/|$)', r): continue
        for x in f:
            p = x if r == '.' else f'{r}/{x}'
            if not x.endswith('.html'): continue
            s = open(os.path.join(m, x), encoding='utf8').read()
            if '<!-- Bygges af tools/' in s[:400] or not re.search(r'<header class="top">', s): continue
            if re.search(r'<nav class="menu( faner)?"[^>]*>(<div class="mi">)?<a[^>]*href="(/(en/|ar/)?)?(#arbejde|hjemmesider/|websites/)"', s): ud.append(p)
    return sorted(ud)


def versioner(s):
    for n, k in (('w.css', 'w'), ('w.js', 'wjs'), ('site.js', 'site'), ('leads.js', 'leads'), ('wchat.js', 'wchat'), ('flade.css', 'flade'), ('faner.css', 'faner'), ('config.js', 'config')):
        s = re.sub(r'((?:href|src)="/?)' + re.escape(n) + r'\?v=\d+"', rf'\g<1>{n}?v={V[k]}"', s)
    return s


def ret(p, s):
    """Ny top og sidefod på en side, der er skrevet i hånden. Resten af siden bliver ikke rørt."""
    l, n = sprog(p), her(p); foer = s
    top0 = re.search(r'<header class="top">.*?</header>', s, re.S).group(0)
    pille = re.search(r'<a class="pill" href="([^"]+)"', top0).group(1)
    if not (pille.startswith('#') and pille != '#') : pille = None
    if n == 'forside': pille = '#kontakt'
    s = s.replace(top0, M.top(l, n, pille, alle=n in M.TRE_I_EN), 1)
    f0 = re.search(r'<footer (?:data-l[^>]*? )?class="foot[^"]*">.*?</footer>', s, re.S)
    if f0:
        fine = [x for x in re.findall(r'<p class="fine[^"]*"[^>]*>(.*?)</p>', f0.group(0), re.S) if 'hreflang' not in x]
        fine = re.sub(r'<span class="yr">(\d+)</span>', r'\1', fine[-1]) if fine else None
        if fine: fine = re.sub(r'© \d{4}\b', f'© {M.AAR}', fine)
        ny = M.fod(l, n, stor='class="mega"' in f0.group(0), fine=fine)
        if n in M.TRE_I_EN:  # siden skifter selv sprog: sidefoden findes på alle tre, og sidens egen kode viser den rigtige
            ny = '\n'.join(M.fod(x, n, fine=QRFINE[x] if n == 'qr' else None).replace('<footer ', f'<footer data-l="{x}" lang="{x}" dir="{"rtl" if x == "ar" else "ltr"}"{"" if x == "da" else " hidden"} ', 1) for x in SPROG)
            s = re.sub(r'<footer[ >].*</footer>', lambda _: ny, s, count=1, flags=re.S)
        else: s = s.replace(f0.group(0), ny, 1)
    if 'faner.css' not in s: s = s.replace('</head>', f'<link rel="stylesheet" href="/faner.css?v={V["faner"]}">\n</head>', 1)
    s = versioner(s)
    return s


# ---------- de korte afsnit på forsiden ----------
def forside(l, s):
    t = getattr(TXT.get(l), 'FORSIDE', None)
    if not t: return s
    x = Side(l, 'forside', t); i = SPROG.index(l); o = ORD[l]
    fliser = ''.join(f'<a href="{a(u(n, l))}"><b>{e(N[n][i][0] if n != "hjemmesider" else t["hjemmeside"]).replace("Anmeldelseskort", "Anmeldelses&shy;kort")}</b><span>{e(N[n][i][1])}</span></a>' for n in t['fliser'])
    dele = {
        'ydelser': x.hoved(*t['ydelser']) + f'<div class="wrap fl">{fliser}</div>\n<div class="wrap" style="margin-top:28px"><a class="btn" href="{u("ydelser", l)}">{e(t["alle_ydelser"])}</a></div>',
        'eksempler': x.hoved(*t['eksempler']) + '<div class="wrap ltpl">' + ''.join(x.eks1(n) for n in t['eks']) + f'</div>\n<div class="wrap" style="margin-top:28px"><a class="btn" href="{u("eksempler", l)}">{e(t["alle_eksempler"])}</a></div>',
        'priser': x.hoved(*t['priser']) + '<div class="wrap pp">' + ''.join(f'<a href="{u("priser", l)}"><span>{e(p[0])}</span><b>{e(p[1])}</b><span>{e(p[2])}</span></a>' for p in t['pakker']) + f'</div>\n<div class="wrap"><p class="note">{x.r(t["prisnote"])}</p></div>',
    }
    for navn, krop in dele.items():
        m0, m1 = f'<!-- faner:{navn} -->', f'<!-- /faner:{navn} -->'
        if s.count(m0) != 1 or s.count(m1) != 1: stop(f'mærkerne for {navn} mangler på forsiden ({l})')
        a0, a1 = s.index(m0) + len(m0), s.index(m1); s = s[:a0] + '\n' + krop + '\n' + s[a1:]
    return s


DATO = '2027-01-01'  # hæves, når siderne ændres væsentligt


def kort_over_sider(s):
    """sitemap.xml: de byggede sider står mellem to mærker."""
    ud = ''
    for l in TXT:
        for n in TXT[l].T:
            findes = [x for x in SPROG if (x in TXT and n in TXT[x].T) or (x == 'da' and n in ('some', 'eksempler'))]
            alt = ''.join(f'<xhtml:link rel="alternate" hreflang="{x}" href="https://wasla.dk{u(n, x)}"/>' for x in findes)
            ud += f'  <url><loc>https://wasla.dk{u(n, l)}</loc><lastmod>{DATO}</lastmod><priority>{"0.9" if l == "da" else "0.7"}</priority>{alt}</url>\n'
    m0, m1 = '<!-- faner -->\n', '<!-- /faner -->\n'
    if m0 in s: return s[:s.index(m0) + len(m0)] + ud + s[s.index(m1):]
    return s.replace('</urlset>', m0 + ud + m1 + '</urlset>')


def byg():
    ud = {'sitemap.xml': kort_over_sider(laes('sitemap.xml'))}
    for p in haandskrevne(): ud[p] = ret(p, laes(p))
    for l in SPROG:
        f = 'index.html' if l == 'da' else f'{l}/index.html'
        ud[f] = forside(l, ud.get(f) or laes(f))
        if l not in TXT: continue
        for n, t in TXT[l].T.items(): ud[fil(u(n, l))] = Side(l, n, t).html(ud[f])
    return ud


def main():
    tjek = '--tjek' in sys.argv; ud = byg(); fejl, nye = [], []
    findes = lambda p: p in ud or os.path.exists(os.path.join(ROD, p))
    titler = {}
    for p, s in sorted(ud.items()):
        gammel = laes(p) if os.path.exists(os.path.join(ROD, p)) else None
        if gammel != s: nye.append(p)
        if not p.endswith('.html'): continue
        bygget = '<!-- Bygges af tools/faner/byg.py' in s[:400]
        for h in set(re.findall(r'(?:href|src)="(/[^"]*)"', s)):
            f = fil(html.unescape(h))
            if f and not findes(f): fejl.append(f'{p}: {h} findes ikke')
            m = re.search(r'#([\w-]+)$', h)
            if m and f in ud and h.split('#')[0].endswith('/') and f'id="{m.group(1)}"' not in ud[f] and '#l=' not in h: fejl.append(f'{p}: {h} har ikke afsnittet')
        for h in set(re.findall(r'href="#([\w-]+)"', s)):
            if f'id="{h}"' not in s: fejl.append(f'{p}: #{h} findes ikke på siden')
        if not bygget: continue
        if '{' in re.sub(r'<script.*?</script>', '', s, flags=re.S): fejl.append(f'{p}: en {{adresse}} er ikke sat ind')
        t, b = html.unescape(re.search(r'<title>(.*?)</title>', s).group(1)), html.unescape(re.search(r'name="description" content="([^"]*)"', s).group(1))
        if len(t) > 60: fejl.append(f'{p}: titlen er {len(t)} tegn')
        if not 90 <= len(b) <= 162: fejl.append(f'{p}: beskrivelsen er {len(b)} tegn')
        if s.count('<h1') != 1: fejl.append(f'{p}: {s.count("<h1")} h1')
        if t in titler: fejl.append(f'{p}: samme titel som {titler[t]}')
        titler[t] = p
    kort = ud['sitemap.xml']
    for l in TXT:
        for n in TXT[l].T:
            if f'<loc>https://wasla.dk{u(n, l)}</loc>' not in kort: fejl.append(f'sitemap.xml mangler {u(n, l)}')
    if not tjek:
        for p in nye:
            f = os.path.join(ROD, p); os.makedirs(os.path.dirname(f), exist_ok=True); open(f, 'w', encoding='utf8').write(ud[p])
        print(f'{len(nye)} af {len(ud)} sider er skrevet')
    elif nye: fejl.append('forældet: ' + ', '.join(nye))
    c = subprocess.run([sys.executable, os.path.join(ROD, 'tools/cases/byg.py')] + (['--tjek'] if tjek else []), capture_output=True, text=True)
    if c.returncode: fejl.append('tools/cases/byg.py: ' + (c.stdout + c.stderr).strip())
    print('\n'.join(fejl) if fejl else 'ingen fejl')
    if tjek and fejl: sys.exit(1)


if __name__ == '__main__': main()
