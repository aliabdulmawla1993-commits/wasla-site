#!/usr/bin/env python3
"""Bygger kortene til cases ét sted fra: tools/cases/kort.json

- /cases/, /en/cases/ og /ar/cases/: alle cases i grupper. Top, kontakt og sidefod hentes fra forsiden på samme sprog.
- Forsiderne: kortene fra "forside" i kort.json. Kun teksten mellem de to cases-mærker bliver skiftet.
- /cases/<kunde>/ på de tre sprog: siderne om rigtige forretninger, fra tools/cases/kunder.json.

Kør: python3 tools/cases/byg.py            (bagefter: git diff)
     python3 tools/cases/byg.py --tjek     (skriver intet, fejler hvis noget er forældet eller et link mangler)
"""
import html, json, os, re, sys
ROD = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
D = json.load(open(os.path.join(ROD, 'tools/cases/kort.json'), encoding='utf8'))
KUNDER = json.load(open(os.path.join(ROD, 'tools/cases/kunder.json'), encoding='utf8'))
START, SLUT = '<!-- cases: bygges af tools/cases/byg.py -->', '<!-- /cases -->'
CSS = 1  # cases.css
KCSS = 1  # kunde.css
T = {
 'da': dict(rod='/', titel='Cases: booking, webshops, læring og 3D | Wasla', h1='Prøv det, vi har bygget', besk='Prøv bookingsystem, QR-menu, webshops i 3D, boliger og læringsspil direkte i browseren. Bygget af Wasla.',
   lead='SikkerTrafikant er Alis egen køreskole, og Frisør Number 1 er en salon i Kokkedal. De andre er demoer og egne projekter. Klik, og se dem på mobilen eller computeren.',
   alle='Se alle cases', hop='Hop til', loc='da_DK'),
 'en': dict(rod='/en/', titel='Cases: booking, online shops, learning and 3D | Wasla', h1='Try what we have built', besk='Try a booking system, a QR menu, 3D shops, homes and a learning game right in your browser. Built by Wasla.',
   lead='SikkerTrafikant is Ali’s own driving school, and Frisør Number 1 is a hair salon in Kokkedal. The others are demos and projects of our own. Click and see them on your phone or computer.',
   alle='See all cases', hop='Jump to', loc='en_GB'),
 'ar': dict(rod='/ar/', titel='أعمالنا: الحجز والمتاجر والتعلّم والعروض ثلاثية الأبعاد | وصلة', h1='جرّب ما بنيناه', besk='جرّب نظام الحجز وقائمة QR والمتاجر ثلاثية الأبعاد والعقارات ولعبة تعليمية مباشرة في المتصفح. من وصلة.',
   lead='SikkerTrafikant هي مدرسة القيادة الخاصة بعلي، و Frisør Number 1 صالون حلاقة في كوكيدال. الباقي نماذج ومشاريع خاصة بنا. اضغط وشاهدها على الهاتف أو الحاسوب.',
   alle='شاهد كل الأعمال', hop='انتقل إلى', loc='ar_AR'),
}
e = lambda s: html.escape(s, quote=False)
a = lambda s: html.escape(s, quote=True)
ude = lambda link: ' target="_blank" rel="noopener"' if link.startswith('http') else ''


def billede(k, sizes, lille=False):
    udsnit = f' style="object-position:{k["udsnit"]}"' if lille and k.get('udsnit') else ''  # hvad der skal ses, når kortet på /cases/ beskærer billedet
    if lille and k.get('lille'): k = {'billede': k['lille']}  # et andet billede til kortene på /cases/
    ss = f' srcset="{k["srcset"]}" sizes="{sizes}"' if k.get('srcset') else ''
    return f'<img{ss} src="{k["billede"]}" alt="" loading="lazy" width="800" height="600"{udsnit}>'


def forsidekort(i, n, l):
    k = D['kort'][n]; t = k[l]
    return (f'<a class="cc fade" href="{a(t["link"])}"{ude(t["link"])}><div class="cci zoom">{billede(k, "(max-width: 700px) 85vw, " + ("50vw" if i == 0 else "300px"))}</div>'
            f'<div class="cct"><span class="ctag">{e(t["tag"])}</span><b>{e(t["titel"])}</b><span>{e(t["tekst"])}</span></div><span class="ca">↗</span></a>')


def kort(n, l, antal):
    k = D['kort'][n]; t = k[l]
    return (f'<a class="k" href="{a(t["link"])}"{ude(t["link"])}><span class="kb">{billede(k, "(max-width: 600px) 120px, " + ("600px" if antal == 2 else "400px"), True)}</span>'
            f'<span class="kt"><small>{e(t["tag"])}</small><b>{e(t["titel"])}</b><span>{e(t["tekst"])}</span></span></a>')


def fil(l): return os.path.join(ROD, '' if l == 'da' else l, 'index.html')


def forside(l, s):
    if s.count(START) != 1 or s.count(SLUT) != 1: sys.exit(f'STOP: cases-mærkerne mangler i {fil(l)}')
    i, j = s.index(START), s.index(SLUT)
    midt = f'\n<div class="wrap cgrid">{"".join(forsidekort(x, n, l) for x, n in enumerate(D["forside"]))}</div>\n<div class="wrap" style="margin-top:28px"><a class="btn" href="{"" if l == "da" else "/" + l}/cases/">{T[l]["alle"]}</a></div>\n'
    return s[:i + len(START)] + midt + s[j:]


def ramme(l, s, sti=''):
    """Top, kontakt, sidefod, skrifttyper og scripts fra forsiden på samme sprog. sti er mappen under /cases/."""
    rod = T[l]['rod']
    def stk(m, navn):
        x = re.search(m, s, re.S)
        if not x: sys.exit(f'STOP: fandt ikke {navn} på forsiden ({l})')
        return x.group(0)
    top = stk(r'<header class="top">.*?</header>', 'toppen'); kon = stk(r'<section class="sec dark" id="kontakt">.*?</section>', 'kontakt'); fod = stk(r'<footer class="foot dark">.*?</footer>', 'sidefoden')
    kon = re.sub(r'<div class="tlook".*?</div>\n?', '', kon, flags=re.S)
    def om(x):
        x = re.sub(r'class="([^"]*?) fade"', r'class="\1"', x).replace(' class="fade"', '').replace('class="fade"', '')
        x = x.replace('href="#cases"', ('' if sti else 'aria-current="page" ') + f'href="{rod}cases/"').replace('href="#"', f'href="{rod}"')
        x = re.sub(r'href="#(?!kontakt")([^"]+)"', rf'href="{rod}#\1"', x)
        return re.sub(r'href="(?!/|#|https?:|tel:|mailto:)([^"]+)"', r'href="/\1"', x)
    top, kon, fod = om(top), om(kon), om(fod)
    for x in T: fod = fod.replace(f'<a href="{T[x]["rod"]}" hreflang="{x}"', f'<a href="{T[x]["rod"]}cases/{sti}" hreflang="{x}"')
    skrift = '\n'.join(re.findall(r'<link href="/fonts/css/[^>]+>(?:<noscript>.*?</noscript>)?', s[:s.index('</head>')]))
    js = '\n'.join(f'<script src="/{x}" defer></script>' for x in re.findall(r'<script src="/?((?:wchat|leads|site)\.js\?v=\d+)" defer></script>', s))
    alt = ''.join(f'<link rel="alternate" hreflang="{x}" href="https://wasla.dk{T[x]["rod"]}cases/{sti}">' for x in T) + f'<link rel="alternate" hreflang="x-default" href="https://wasla.dk/cases/{sti}">'
    v = lambda m: re.search(m, s).group(1)
    return dict(top=top, kon=kon, fod=fod, skrift=skrift, js=js, alt=alt, w=v(r'w[.]css[?]v=(\d+)'), config=v(r'/config[.]js[?]v=(\d+)'))


def side(l, s):
    """Siden med alle cases. s er forsiden på samme sprog."""
    t, rod = T[l], T[l]['rod']; url = f'https://wasla.dk{rod}cases/'
    r = ramme(l, s); top, kon, fod, skrift, js, alt = (r[x] for x in ('top', 'kon', 'fod', 'skrift', 'js', 'alt'))
    ekstra = ''.join(re.findall(r'<style>.*?</style>', s[:s.index('</head>')], re.S))
    ld = [{"@context": "https://schema.org", "@type": "CollectionPage", "name": t['h1'], "description": t['besk'], "url": url, "inLanguage": l, "isPartOf": {"@type": "WebSite", "name": "Wasla", "url": "https://wasla.dk/"}},
          {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Wasla", "item": "https://wasla.dk" + rod}, {"@type": "ListItem", "position": 2, "name": "Cases", "item": url}]}]
    hop = ''.join(f'<a href="#{g["id"]}">{e(g[l])}</a>' for g in D['grupper'])
    gr = '\n'.join(f'<section class="gr" id="{g["id"]}"><div class="wrap"><h2>{e(g[l])}</h2><div class="rk n{len(g["kort"])}">{"".join(kort(n, l, len(g["kort"])) for n in g["kort"])}</div></div></section>' for g in D['grupper'])
    return f'''<!doctype html>
<!-- Bygges af tools/cases/byg.py. Ret i tools/cases/kort.json og ikke her. -->
<html lang="{l}"{' dir="rtl"' if l == 'ar' else ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(t['titel'])}</title>
<meta name="description" content="{a(t['besk'])}">
<link rel="canonical" href="{url}">
{alt}
<meta property="og:title" content="{a(t['h1'])}"><meta property="og:description" content="{a(t['besk'])}"><meta property="og:url" content="{url}"><meta property="og:type" content="website"><meta property="og:image" content="https://wasla.dk/og-wasla.jpg"><meta property="og:locale" content="{t['loc']}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#eef2fa">
{skrift}
<link rel="stylesheet" href="/w.css?v={r['w']}">
<link rel="stylesheet" href="/cases/cases.css?v={CSS}">
{ekstra}<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<script src="/config.js?v={r['config']}"></script>
</head>

<body>
{top}
<main>
<section class="chero"><div class="wrap"><h1>{e(t['h1'])}</h1><p class="lead">{e(t['lead'])}</p><nav class="hop" aria-label="{t['hop']}">{hop}</nav></div></section>
{gr}

{kon}
</main>
{fod}
{js}
</body>
</html>
'''


def kundeside(l, s, n):
    """Siden om én rigtig forretning (kunder.json). Er "link" tomt, er der ingen knap til kundens side, og Google får at vide, at siden ikke skal vises."""
    d = KUNDER[n]; t, rod = d[l], T[l]['rod']; sti = n + '/'; url = f'https://wasla.dk{rod}cases/{sti}'; r = ramme(l, s, sti)
    ld = [{"@context": "https://schema.org", "@type": "WebPage", "name": t['h1'], "description": t['besk'], "url": url, "inLanguage": l, "isPartOf": {"@type": "WebSite", "name": "Wasla", "url": "https://wasla.dk/"}},
          {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Wasla", "item": "https://wasla.dk" + rod}, {"@type": "ListItem", "position": 2, "name": "Cases", "item": f"https://wasla.dk{rod}cases/"}, {"@type": "ListItem", "position": 3, "name": t['h1'], "item": url}]}]
    se = f'<a class="btn ghost" href="{a(d["link"])}" target="_blank" rel="noopener">{e(t["se"])}</a>' if d['link'] else f'<a class="btn ghost" href="{rod}cases/">{e(t["alle"])}</a>'
    dele = '\n'.join(f'<article><div class="kbil"><img src="{b}" alt="{a(alt)}" loading="lazy" width="{w}" height="{h}"></div><h3>{e(h3)}</h3><p>{e(p)}</p></article>' for (b, w, h), (h3, p, alt) in zip(d['dele'], t['dele']))
    return f'''<!doctype html>
<!-- Bygges af tools/cases/byg.py. Ret i tools/cases/kunder.json og ikke her. -->
<html lang="{l}"{' dir="rtl"' if l == 'ar' else ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(t['titel'])}</title>
<meta name="description" content="{a(t['besk'])}">{'' if d['link'] else chr(10) + '<meta name="robots" content="noindex">'}
<link rel="canonical" href="{url}">
{r['alt']}
<meta property="og:title" content="{a(t['h1'])}"><meta property="og:description" content="{a(t['besk'])}"><meta property="og:url" content="{url}"><meta property="og:type" content="website"><meta property="og:image" content="https://wasla.dk{d['del']}"><meta property="og:locale" content="{T[l]['loc']}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="{d['farver']['kd']}">
{r['skrift']}
<link rel="stylesheet" href="/w.css?v={r['w']}">
<link rel="stylesheet" href="/cases/kunde.css?v={KCSS}">
<style>.kunde{{{';'.join(f'--{x}:{y}' for x, y in d['farver'].items())}}}</style>
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<script src="/config.js?v={r['config']}"></script>
</head>

<body>
{r['top']}
<main>
<div class="kunde">
<section class="khero"><div class="wrap">
<div class="kord"><h1>{e(t['h1'])}</h1><p class="klead">{e(t['lead'])}</p><div class="kbtn"><a class="btn" href="#kontakt" data-b="{a(t['skriv'])}">{e(t['knap'])}</a>{se}</div></div>
<div class="kvis"><img class="kpc" srcset="{d['pc'][0]} 900w, {d['pc'][1]} 1600w" sizes="(max-width: 700px) 1px, 860px" src="{d['pc'][0]}" alt="{a(t['pcalt'])}" width="1600" height="900"><span class="kmob"><img src="{d['mobil']}" alt="{a(t['mobilalt'])}" width="640" height="1122" fetchpriority="high"></span></div>
</div></section>
<section class="kdel"><div class="wrap"><h2>{e(t['h2'])}</h2>
<div class="kgrid">
{dele}
</div>
<p class="knote">{e(t['note'] if d['link'] else t['note'] + ' ' + t['udenlink'])}</p>
</div></section>
</div>
{r['kon']}
</main>
{r['fod']}
{r['js']}
<script>/* Knappen skriver ønsket i beskeden, hvis den er tom */
document.querySelector('[data-b]').addEventListener('click',function(){{var b=document.getElementById('b');if(b&&!b.value.trim())b.value=this.getAttribute('data-b')+'\\n'}})</script>
</body>
</html>
'''


def links(nye):
    """Peger alle kort på en side og et billede, der findes? nye er de sider, scriptet selv skriver."""
    findes = lambda sti: os.path.exists(ROD + sti) or ROD + sti in nye
    fejl = [f'{n}: billedet {b} findes ikke' for n, d in KUNDER.items() for b in d['pc'] + [d['mobil'], d['del']] + [x[0] for x in d['dele']] if not findes(b)]
    fejl += [f'{n} ({l}): {len(d[l]["dele"])} tekster til {len(d["dele"])} billeder' for n, d in KUNDER.items() for l in T if len(d[l]['dele']) != len(d['dele'])]
    for n, k in D['kort'].items():
        for b in [k['billede']] + ([k['lille']] if k.get('lille') else []) + re.findall(r'(/\S+) \d+w', k.get('srcset', '')):
            if not findes(b): fejl.append(f'{n}: billedet {b} findes ikke')
        for l in T:
            p = re.split(r'[?#]', k[l]['link'])[0]
            if p.startswith('http'): continue
            if not findes(p + ('index.html' if p.endswith('/') else '')): fejl.append(f'{n} ({l}): siden {p} findes ikke')
    brugt = [n for g in D['grupper'] for n in g['kort']]
    fejl += [f'{n} står ikke i en gruppe' for n in D['kort'] if n not in brugt] + [f'{n} står i flere grupper' for n in set(brugt) if brugt.count(n) > 1]
    return fejl


if __name__ == '__main__':
    ud = {}
    for l in T:
        f = fil(l); ud[f] = ny = forside(l, open(f, encoding='utf8').read()); mappe = os.path.join(ROD, '' if l == 'da' else l, 'cases')
        ud[os.path.join(mappe, 'index.html')] = side(l, ny)
        for n in KUNDER: ud[os.path.join(mappe, n, 'index.html')] = kundeside(l, ny, n)
    fejl = links(ud)
    if fejl: sys.exit('STOP: ' + '; '.join(fejl))
    tjek, skift = '--tjek' in sys.argv, []
    for f, tekst in ud.items():
        if os.path.exists(f) and open(f, encoding='utf8').read() == tekst: continue
        skift.append(os.path.relpath(f, ROD))
        if not tjek: os.makedirs(os.path.dirname(f), exist_ok=True); open(f, 'w', encoding='utf8').write(tekst)
    print(('Forældet: ' if tjek else 'Skrevet: ') + (', '.join(skift) or 'intet'))
    if tjek and skift: sys.exit(1)
