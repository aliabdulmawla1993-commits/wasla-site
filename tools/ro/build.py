#!/usr/bin/env python3
"""Bygger Waslas skabeloner i den rolige stil fra data.py. Kør fra repo-roden: python3 tools/ro/build.py"""
import json, html, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from data import T
from style import S, fontlink
import deep
AMB = {'pizza': 'embers', 'burger': 'embers', 'taco': 'embers', 'restaurant': 'embers', 'sauna': 'steam', 'kaffe': 'steam', 'julelatte': 'steam', 'jul': 'snow', 'konditori': 'flour', 'dyk': 'bubbles', 'sodavand': 'fizz', 'vaskeri': 'soap', 'smykker': 'sparkle', 'ur': 'sparkle', 'skonhed': 'bokeh', 'parfume': 'bokeh', 'mobler': 'bokeh', 'sneaker': 'speed', 'cykel': 'speed', 'fodbold': 'speed', 'bil': 'speed', 'koreskole': 'road', 'kursus': 'road', 'nybyggeri': 'blueprint', 'husmodel': 'blueprint', 'studie': 'eq', 'hifi': 'eq', 'gourmet': 'petals', 'skraedder': 'thread', 'mode': 'thread', 'bureau': 'grid', 'frisor': 'strands'}

E = html.escape
def img(i, w=1400):
    return f'https://images.pexels.com/photos/{i}/pexels-photo-{i}.jpeg?auto=compress&cs=tinysrgb&w={w}'
def kr(n):
    return f'{n:,}'.replace(',', '.') + ' kr.'
FONT = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;700&display=swap" rel="stylesheet">'

def page(d):
    # Eksempler: ingen rigtige numre eller adresser
    d = dict(d)
    d['addr'] = 'Eksempelvej 1, ' + d['addr'].split(', ')[-1]
    d['phone'] = '12 34 56 78'
    m = d['mode']
    ph = d['photos']
    pid = d['id']
    url = f'https://wasla.dk/skabeloner/{pid}.html'
    title = f"{d['name']} – {d['kind'].lower()} i {d['town']} · Skabelon fra Wasla"
    desc = d['lead']
    sec_title = {'order': 'Menu', 'shop': 'Udvalg', 'book': 'Priser', 'contact': 'Priser'}[m]
    if pid in ('husmodel',): sec_title = 'Boligen'
    if pid == 'bil': sec_title = 'Biler på lager'
    if pid == 'nybyggeri': sec_title = 'Grunde og huse'
    act_id = {'order': 'bestil', 'shop': 'bestil', 'book': 'book', 'contact': 'kontakt'}[m]
    tel = d['phone'].replace(' ', '')
    # price list
    rows = []
    for g, items in d['groups']:
        rows.append(f'<div class="grp">{E(g)}</div>')
        for n, desc_, p in items:
            price = '' if p == 0 else (kr(p))
            add = '<button class="add" type="button">Tilføj</button>' if m in ('order', 'shop') else ''
            rows.append(f'<div class="row" data-n="{E(n)}" data-p="{p}" data-g="{E(g)}"><b>{E(n)}</b><span class="p">{price}</span><span class="d">{E(desc_)}</span>{add}</div>')
    # action
    if m in ('order', 'shop'):
        pick = '<label for="otime">Hvornår?</label><select id="otime"></select>' if m == 'order' else '<label for="oaddr">Leveringsadresse</label><input id="oaddr" required autocomplete="street-address">'
        fee = d.get('fee')
        feeline = (f'Levering {kr(fee)}' + (f', gratis over {kr(d["freeFrom"])}' if d.get('freeFrom') else '') + '.') if fee else ('Fri fragt.' if m == 'shop' else 'Hent selv i butikken.')
        intro = 'Læg det i kurven, vælg tidspunkt, og betal, når du henter.' if m == 'order' else 'Læg varerne i kurven, og skriv, hvor de skal sendes hen.'
        action = f'''<div><h2 data-n="03">{'Bestil' if m=='order' else 'Din kurv'}</h2><p class="mut mt">{intro} {feeline}</p><p class="mut">Spørgsmål? Ring på <span title="Eksempelnummer">{E(d['phone'])}</span>.</p></div>
<div class="card"><ul class="basket" id="basket"></ul><div class="total" id="total"></div>
<form id="orderform"><label for="oname">Navn</label><input id="oname" required autocomplete="name"><label for="ophone">Telefon</label><input id="ophone" type="tel" required autocomplete="tel">{pick}<button class="btn mt" type="submit" style="width:100%">{'Send bestilling' if m=='order' else 'Gå til betaling'}</button></form><div class="done" id="odone" role="status"></div></div>'''
    elif m == 'book':
        opts = ''.join(f'<option>{E(s)}</option>' for s in d.get('services', []))
        action = f'''<div><h2 data-n="03">{E(d['cta'])}</h2><p class="mut mt">Vælg dag og tid. Du får en sms med bekræftelsen, og du kan altid flytte tiden.</p><p class="mut">Hellere ringe? <span title="Eksempelnummer">{E(d['phone'])}</span></p></div>
<div class="card"><form id="bookform"><label for="bserv">Hvad vil du booke?</label><select id="bserv">{opts}</select><label>Dag</label><div class="chips" id="bdays"></div><label>Tid</label><div class="chips" id="btimes"></div><label for="bname">Navn</label><input id="bname" required autocomplete="name"><label for="bphone">Telefon</label><input id="bphone" type="tel" required autocomplete="tel"><button class="btn mt" type="submit" style="width:100%">{E(d['cta'])}</button></form><div class="done" id="bdone" role="status"></div></div>'''
    else:
        action = f'''<div><h2 data-n="03">{E(d['cta'])}</h2><p class="mut mt">Skriv et par linjer, så ringer vi dig op inden for én hverdag.</p><p class="mut">Eller ring direkte på <span title="Eksempelnummer">{E(d['phone'])}</span>.</p></div>
<div class="card"><form id="contactform"><label for="cname">Navn</label><input id="cname" required autocomplete="name"><label for="cphone">Telefon</label><input id="cphone" type="tel" required autocomplete="tel"><label for="cmsg">{E(d.get('ctype','Hvad drejer det sig om?'))}</label><textarea id="cmsg" rows="4"></textarea><button class="btn mt" type="submit" style="width:100%">Send</button></form><div class="done" id="cdone" role="status"></div></div>'''
    X = deep.build(d, ph, act_id)
    if X['action']: action = X['action']
    listhtml = X['priser'] or f'<div class="list fade">{"".join(rows)}</div>'
    facts = ''.join(f'<div><b>{E(a)}</b><span>{E(b)}</span></div>' for a, b in d['facts'])
    hours = ''.join(f'<dt>{E(a)}</dt><dd>{E(b)}</dd>' for a, b in d['hours'])
    p2 = ph[2] if ph[2] not in (ph[0], ph[1]) else None
    pair = f'<div class="photo"><img src="{img(ph[1],1400)}" alt="" loading="lazy" width="1400" height="933"></div>' + (f'<div class="photo"><img src="{img(p2,900)}" alt="" loading="lazy" width="900" height="1125"></div>' if p2 else '')
    pairstyle = '' if p2 else ' style="grid-template-columns:1fr"'
    data = {k: d[k] for k in ('open',) if k in d}
    for k in ('closed', 'step', 'fee', 'freeFrom'):
        if k in d: data[k] = d[k]
    st = S[pid]; ex = st[8]; th = st[0]
    dark = sum(int(st[3][i:i+2],16) for i in (1,3,5)) < 300
    card = f"color-mix(in srgb,#fff 7%,{st[3]})" if dark else f"color-mix(in srgb,#fff 60%,{st[3]})"
    vars_ = (f":root{{--bg:{st[3]};--tx:{st[4]};--ac:{st[5]};--ac-tx:{st[6]};--ac2:{st[7]};--hf:'{st[1]}';--bf:'{st[2]}';"
             f"--mut:color-mix(in srgb,{st[4]} 76%,{st[3]});--line:color-mix(in srgb,{st[4]} 18%,{st[3]});--card:{card};--field:{card}" + (f";--h1k:{ex['h1k']}" if ex.get("h1k") else "") + "}")
    n1, n2 = ('I', 'II') if th == 'editorial' else ('01', '02')
    alt = f"{E(d['kind'])} hos {E(d['name'])}"
    btns = f'<div class="act"><a class="btn" href="#{act_id}">{E(d["cta"])}</a><a class="link" href="#priser">Se {sec_title.lower()}</a></div>'
    kick = f'<div class="kick">{E(d["kind"])} · {E(d["town"])}</div>'
    h1 = E(d['h1'])
    if th in ('warm', 'editorial') and ' ' in d['h1']:
        w = d['h1'].rstrip('.').rsplit(' ', 2)
        h1 = E(w[0]) + ' <em>' + E(' '.join(w[1:])) + '</em>' + ('.' if d['h1'].endswith('.') else '')
    lead = f'<p class="lead">{E(d["lead"])}</p>'
    I0 = f'<img src="{img(ph[0],1400)}" alt="{alt}" width="1400" height="1400" fetchpriority="high">'
    stk = f'<div class="sticker" aria-hidden="true">{E(ex["sticker"])}</div>' if ex.get('sticker') else ''
    if th == 'poster':
        tk = ''.join(f'<span>{E(a)}</span><span>★</span>' for a, b in d['facts']) * 3
        hero = f'<section class="hero hx-poster"><div class="wrap"><div>{kick}<h1>{h1}</h1>{lead}{btns}</div><div class="pf">{stk}<div class="photo">{I0}</div></div></div></section><div class="ticker" aria-hidden="true"><div>{tk}{tk}</div></div>'
    elif th == 'editorial':
        ef = ''.join(f'<div><b>{E(a)}</b><span>{E(b)}</span></div>' for i, (a, b) in enumerate(d['facts']))
        hero = f'<section class="hero hx-full"><div class="photo bgp">{I0}</div><div class="wrap">{kick}<h1>{h1}</h1>{lead}{btns}</div></section><div class="edfacts wrap" style="padding:0">{ef}</div>'
    elif th == 'warm':
        sc = f'<span class="script">{E(ex["script"])}</span>' if ex.get('script') else ''
        hero = f'<section class="hero hx-warm"><div class="wrap">{sc}<h1>{h1}</h1>{lead}{btns}<div class="arches"><div class="photo"><img src="{img(ph[1],700)}" alt="" width="700" height="900"></div><div class="photo">{I0}</div><div class="photo"><img src="{img(ph[2],700)}" alt="" width="700" height="900"></div></div><div class="facts">{facts}</div></div></section>'
    elif th == 'dark':
        hero = f'<section class="hero hx-dark"><div class="glow"></div><div class="wrap"><div class="txt">{kick}<h1>{h1}</h1>{lead}{btns}</div><div class="photo">{I0}</div></div></section><div class="wrap"><div class="facts" style="margin-top:0">{facts}</div></div>'
    elif th == 'playful':
        hero = f'<section class="hero hx-play"><div class="wrap"><div>{kick}<h1 style="margin-top:18px">{h1}</h1>{lead}{btns}</div><div class="pf">{stk}<div class="photo">{I0}</div></div></div><div class="wrap"><div class="facts">{facts}</div></div></section>'
    elif th == 'luxe':
        hero = f'<section class="hero hx-luxe"><div class="wrap">{kick}<h1>{h1}</h1>{lead}{btns}<div class="photo">{I0}</div><div class="facts">{facts}</div></div></section>'
    else:
        cf = ''.join(f'<div class="c c-f"><b>{E(a)}</b><span>{E(b)}</span></div>' for a, b in d['facts'])
        hero = f'<section class="hero hx-grid"><div class="wrap"><div class="c c-h">{kick}<h1>{h1}</h1></div><div class="c c-p"><div class="photo">{I0}</div></div><div class="c c-l">{lead[:-4]}</p>{btns}</div>{cf}<div class="c c-f c-tel"><b>{E(d["phone"])}</b><span>Ring direkte</span></div></div></section>'
    mini = f'<div class="minibar" id="minibar"><a class="btn" href="#{act_id}">Kurv · <span id="minicount"></span></a></div>' if m in ('order', 'shop') else ''
    ld = {"@context": "https://schema.org", "@type": "WebPage", "name": title, "description": desc, "url": url, "image": img(ph[0], 1200), "publisher": {"@type": "Organization", "name": "Wasla", "url": "https://wasla.dk/"}}
    return f'''<!doctype html>
<html lang="da">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:title" content="{E(d['name'])} – {E(d['h1'])}"><meta property="og:description" content="{E(desc)}"><meta property="og:image" content="{img(ph[0],1200)}"><meta property="og:url" content="{url}">
<meta name="theme-color" content="{st[3]}">
{fontlink([st[1],st[2]]+(['Caveat'] if 'script' in ex else []))}
<link rel="stylesheet" href="../ro.css?v=4">
<link rel="stylesheet" href="../th.css?v=4">
<link rel="stylesheet" href="../fx.css?v=5">
<link rel="stylesheet" href="../deep.css?v=5">
<style>{vars_}</style>
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>
<body class="t-{st[0]}{' up' if ex.get('upper') else ''}">
<div class="exbar" role="note"><span><b>Eksempel fra Wasla.</b> Din side bygges med dine egne data.</span><a href="https://wasla.dk/#kontakt">Få din egen side →</a></div>
<div class="prog" aria-hidden="true"></div><header class="top"><div class="wrap"><a class="brand" href="#">{E(d['name'])}</a><nav class="menu" aria-label="Menu"><a href="#priser">{sec_title}</a><a href="#om">Om os</a><a href="#{act_id}">{E(d['cta'])}</a></nav><span class="tel" title="Eksempelnummer">{E(d['phone'])}</span></div></header>
<main>
{hero}

<section class="sec" id="priser"><div class="wrap">
<div class="head fade"><h2 data-n="{n1}">{sec_title}</h2><p>{'Priserne er inkl. moms.' if pid not in ('husmodel',) else 'Plantegning og salgsopstilling sendes på mail efter fremvisningen.'}</p></div>
{listhtml}
</div></section>

<section class="sec bsec" style="padding-top:0;border:0"><div class="wrap"><div class="bento">
<div class="bt bt-a photo zoom"><img src="{img(ph[1],1400)}" alt="" loading="lazy" width="1400" height="933"></div>
<div class="bt bt-q"><span class="qm">“</span><p>{E(d['cap'])}</p><b>– {E(d['owner'])}</b></div>
<div class="bt bt-s"><b class="cnt">{E(d['facts'][0][0])}</b><span>{E(d['facts'][0][1])}</span></div>
<div class="bt bt-c photo zoom"><img src="{img(p2 or ph[0],900)}" alt="" loading="lazy" width="900" height="1125"></div>
<div class="bt bt-t"><span>{E(d['facts'][-1][0])} · {E(d['facts'][-1][1])}</span><a class="btn" href="#{act_id}">{E(d['cta'])} →</a></div>
</div></div></section>
{X['mid']}
<section class="sec" id="om"><div class="wrap about fade">
<div><h2 style="margin-bottom:22px" data-n="{n2}">Om os</h2><p class="note">{E(d['note'])}</p><p class="sig">– {E(d['owner'])}</p></div>
<div class="info"><h3 style="margin-bottom:14px">Åbningstider</h3><dl>{hours}</dl><h3 style="margin:28px 0 10px">Find os</h3><p class="mut">{E(d['addr'])}<br><span title="Eksempelnummer">{E(d['phone'])}</span></p></div>
</div></section>

<section class="sec" id="{act_id}"><div class="wrap action fade">{action}</div></section>
{X['tail']}
</main>
<footer class="foot"><div class="wrap"><div><b>{E(d['name'])}</b><span class="mut">{E(d['kind'])}<br>{E(d['addr'])}</span></div><div><b>Kontakt</b><span title="Eksempelnummer">{E(d['phone'])}</span></div><div><b>Åbent</b><span class="mut">{E(d['hours'][0][0])} {E(d['hours'][0][1])}</span></div>
<div class="mega" aria-hidden="true">{E(d['name'])}</div><p class="fine">{E(d['name'])} er en fiktiv virksomhed og en skabelon lavet af Wasla. Navne, priser og tider er eksempler. Fotos fra Pexels. <a href="https://wasla.dk/skabeloner.html">Se alle skabeloner</a></p></div></footer>
{X['mini'] or mini}
<a class="wtag" href="https://wasla.dk/#kontakt"><b>Eksempel fra Wasla</b> <span>· få din egen side →</span></a>
<script>window.D={json.dumps(data)};window.W={json.dumps(X["W"], ensure_ascii=False)}</script>
<script src="../ro.js" defer></script>
<script src="../deep.js?v=3" defer></script>
<script src="../fx.js?v=3" defer></script>
<script src="../fx3.js?v=1" defer></script>
<script src="../fxamb.js?v=1" data-amb="{AMB.get(pid,'')}" defer></script>
<script src="../fxpx.js?v=1" data-px="main img:not([fetchpriority])" data-dust=".btn, .dways a" defer></script>
</body>
</html>
'''

if __name__ == '__main__':
    root = os.path.join(os.path.dirname(__file__), '..', '..')
    for d in T:
        open(os.path.join(root, 'skabeloner', d['id'] + '.html'), 'w').write(page(d))
    json.dump([{k: d[k] for k in ('id', 'name', 'kind', 'town', 'h1', 'photos', 'ac', 'mode')} for d in T], open(os.path.join(root, 'tools', 'ro', 'index.json'), 'w'), ensure_ascii=False)
    print(len(T), 'sider bygget')

CATS = [('Mad og drikke', ['restaurant','pizza','burger','taco','konditori','kaffe','julelatte','jul','gourmet','sodavand']),
        ('Booking og service', ['frisor','skonhed','sauna','vaskeri','skraedder','smykker','ur','cykel','dyk','koreskole','kursus']),
        ('Butikker', ['hifi','mobler','mode','sneaker','parfume']),
        ('Bolig, biler og andet', ['husmodel','nybyggeri','bil','fodbold','studie','bureau'])]

def overview():
    by = {d['id']: d for d in T}
    sec = []
    for c, ids in CATS:
        cards = ''.join(f'<a href="skabeloner/{i}.html" style="background:{S[i][3]};color:{S[i][4]}"><div class="photo"><img src="{img(by[i]["photos"][0],700)}" alt="" loading="lazy" width="700" height="525"></div><b style="font-family:\'{S[i][1]}\'">{E(by[i]["name"])}</b><span>{E(by[i]["kind"])}</span><i style="background:{S[i][5]};color:{S[i][6]}">{E(by[i]["cta"])}</i></a>' for i in ids)
        sec.append(f'<h2 class="cat fade">{c}</h2><div class="cards fade">{cards}</div>')
    return f'''<!doctype html>
<html lang="da">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Eksempler på hjemmesider til små virksomheder · Wasla</title>
<meta name="description" content="{len(T)} eksempler på hjemmesider til restauranter, frisører, butikker, håndværkere og mange flere. Med booking, bestilling og webshop.">
<link rel="canonical" href="https://wasla.dk/skabeloner.html">
<meta property="og:title" content="{len(T)} eksempler på hjemmesider · Wasla"><meta property="og:image" content="https://wasla.dk/og-wasla.jpg">
<meta name="theme-color" content="#f6f3ee">
{FONT}
{fontlink(sorted({v[1] for v in S.values()}))}
<link rel="stylesheet" href="ro.css">
<style>:root{{--ac:#24574a}}.cards{{display:grid;grid-template-columns:repeat(4,1fr);gap:28px 20px}}.cards a{{text-decoration:none;padding:10px 10px 16px;border-radius:6px;transition:transform .2s}}.cards a:hover{{transform:translateY(-4px)}}.cards .photo{{aspect-ratio:4/3;margin-bottom:12px}}.cards b{{font-weight:600;font-size:22px;line-height:1.1;display:block}}.cards span{{font-size:14px;opacity:.75;display:block;margin:2px 0 10px}}.cards i{{font-style:normal;font-size:13px;font-weight:600;padding:5px 11px;border-radius:3px;display:inline-block}}
@media(max-width:960px){{.cards{{grid-template-columns:repeat(3,1fr)}}}}@media(max-width:640px){{.cards{{grid-template-columns:1fr 1fr;gap:20px 12px}}}}.cat{{font-size:24px;margin:64px 0 20px}}.cat:first-of-type{{margin-top:0}}</style>
</head>
<body>
<header class="top"><div class="wrap"><a class="brand" href="index.html">Wasla</a><nav class="menu" aria-label="Menu"><a href="index.html#ydelser">Ydelser</a><a href="index.html#priser">Priser</a><a href="index.html#kontakt">Kontakt</a></nav><a class="tel" href="tel:+4560484470">60 48 44 70</a></div></header>
<main>
<section class="hero" style="padding-bottom:0"><div class="wrap" style="display:block;max-width:var(--max)">
<div class="kick">Eksempler</div><h1 style="max-width:16em">{len(T)} hjemmesider til forskellige brancher.</h1>
<p class="lead">Hver side har sin egen stil og en funktion, der passer til branchen: bordbooking, bestilling, webshop eller tidsbestilling. Vi tilpasser siden med jeres navn, billeder og priser.</p>
<div class="act"><a class="btn" href="index.html#kontakt">Få en side som denne</a><a class="link" href="index.html#priser">Se priser</a></div></div></section>
<section class="sec" style="border:0"><div class="wrap">{''.join(sec)}</div></section>
<section class="sec"><div class="wrap action fade"><div><h2>Klar på cirka 14 dage</h2><p class="mut mt">Fra vi har dine tekster og billeder. En hjemmeside som disse koster fra 9.495 kr. ekskl. moms. Den er din, når den er betalt, og der er ingen binding.</p></div><div class="card"><p style="margin:0 0 14px">Ring eller skriv til Ali, så finder vi det eksempel, der passer til jer.</p><a class="btn" href="tel:+4560484470" style="width:100%">Ring 60 48 44 70</a><p class="mt" style="margin-bottom:0"><a class="link" href="https://wa.me/4560484470" target="_blank" rel="noopener">Skriv på WhatsApp</a></p></div></div></section>
</main>
<footer class="foot"><div class="wrap"><div><b>Wasla</b><span class="mut">Hjemmeside, Google og sociale medier til små virksomheder.</span></div><div><b>Kontakt</b><a href="tel:+4560484470">60 48 44 70</a></div><div><b>Mere</b><a href="index.html">Forside</a><br><a href="/handelsbetingelser.html">Handelsbetingelser</a><br><a href="/privatliv.html">Privatlivspolitik</a></div><p class="fine">Virksomhederne i eksemplerne er fiktive. Fotos fra Pexels.</p></div></footer>
<script src="ro.js" defer></script>
</body>
</html>
'''

if __name__ == '__main__':
    open(os.path.join(os.path.dirname(__file__), '..', '..', 'skabeloner.html'), 'w').write(overview())
    print('skabeloner.html bygget')
