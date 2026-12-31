# Bygger wasla.dk forsiden (index.html)
import os, sys, html
sys.path.insert(0, os.path.dirname(__file__))
from data import T
from style import S, fontlink
import json
from schema import ORG, all_services
LD = '<script type="application/ld+json">' + json.dumps([ORG] + all_services(), ensure_ascii=False) + '</script>'
E = html.escape
ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
def img(i, w=700): return f'https://images.pexels.com/photos/{i}/pexels-photo-{i}.jpeg?auto=compress&cs=tinysrgb&w={w}'
by = {d['id']: d for d in T}
MODE = {'order': 'Bestilling', 'shop': 'Webshop', 'book': 'Booking', 'contact': 'Kontakt'}


def _lum(h):
    h = h.lstrip('#'); h = ''.join(c*2 for c in h) if len(h) == 3 else h
    r = [int(h[k:k+2], 16) / 255 for k in (0, 2, 4)]
    r = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in r]
    return 0.2126 * r[0] + 0.7152 * r[1] + 0.0722 * r[2]
def _cr(a, b):
    x, y = sorted([_lum(a), _lum(b)], reverse=True); return (x + .05) / (y + .05)
def _txt(bg, fg):
    """Behold mærkets tekstfarve, men skift til mørk/lys, hvis kontrasten er under 4,5."""
    if _cr(bg, fg) >= 4.5: return fg
    return max(['#111111', '#ffffff', fg], key=lambda c: _cr(bg, c))

cards = ''.join(
    f'<a class="tc" href="skabeloner/{i}.html" style="--cb:{S[i][3]};--ct:{S[i][4]};--ca:{S[i][5]};--cat:{_txt(S[i][5], S[i][6])}">'
    f'<div class="tci"><img src="{img(by[i]["photos"][0],600)}" alt="{E(by[i]["kind"])}" loading="lazy" width="600" height="750"></div>'
    f'<i>{MODE[by[i]["mode"]]}</i><b style="font-family:\'{S[i][1]}\'">{E(by[i]["name"])}</b><span>{E(by[i]["kind"])}</span></a>'
    for i in ['pizza','sauna','julelatte','restaurant','frisor','konditori','bil','skonhed','taco','sneaker','dyk','mode','koreskole','smykker','studie','burger','husmodel','vaskeri','hifi','gourmet','bureau','cykel','fodbold','jul','kaffe','kursus','mobler','nybyggeri','parfume','skraedder','sodavand','ur'])
inds = ['Pizzeria','Frisør','Sauna','Bageri','Bilforhandler','Skønhedsklinik','Køreskole','Restaurant','Urmager','Dykkerskole','Ejendomsmægler','Kafferisteri','Tøjbutik','Cykelværksted','Lydstudie','Guldsmed']
marq = ''.join(f'<span>{x}</span><em>✦</em>' for x in inds)
_cardfonts = fontlink(sorted({S[i][1] for i in S} - {'Instrument Serif', 'Schibsted Grotesk'}))
import re as _re
CARDFONT_URL = _re.search(r'href="(https://fonts.googleapis.com/css2[^"]+)"', _cardfonts).group(1)
fonts = '<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" media="print" onload="this.media=\'all\'">'

CASES = [
 ('https://sikkertrafikant.dk', 'SikkerTrafikant', 'Alis egen køreskole i Lyngby. 5,0 på Google med 107 anmeldelser.', 'Egen køreskole', img(9518018, 800)),
 ('cases/bio.html', 'Biograf i 3D', 'Vælg sæde og se lærredet fra netop den plads, før du køber.', '3D-demo', img(7991126, 800)),
 ('cases/stadion.html', 'Stadion', 'Drej arenaen og se banen fra jeres plads.', '3D-demo', img('fodbold-hold', 800)),
 ('cases/bolig-3d.html', 'Et helt tårn i 3D', 'Løft en etage ud, gå rundt i lejligheden, og se solen gå ned.', '3D-demo', '/media/case/vesterlys-etage-600.webp'),
 ('cases/indret-3d.html', 'Kan sofaen være der?', 'Et foto af stuen bliver til 3D med mål. Prøv med jeres eget.', '3D-demo', '/media/case/indret-delt-600.webp'),
 ('cases/butik-3d.html', 'Tøjbutik i 3D', 'Gå rundt i butikken, se ægte 3D-tøj fra alle sider og læg det i kurven.', '3D-demo', img(5490970, 700)),
 ('cases/maegler.html', 'Boliger på 5 måder', 'Tårn i 3D, boligfilm, indretning og mæglerens egen side.', 'Demo til mæglere', '/media/villa/ude-1200.webp'),
 ('cases/flykrav.html', 'FlyKrav', 'Tjek på et minut, om du har krav på erstatning for et forsinket fly.', 'Eget projekt', img(12940608, 800)),
 ('https://parkai.dk', 'ParkAI', 'Tag et billede af p-skiltet, og få at vide, om du må holde der.', 'Eget projekt', img(31538377, 800)),
 ('nour/', 'Nour', 'Godnathistorier og duaer for børn med lyd.', 'Eget projekt', img(7494466, 800)),
 ('cases/nordic-glow.html', 'Nordic Glow', 'Selvlysende vejmarkering til cykelstier og skovstier.', 'Eget projekt', img(30630599, 800)),
]
caserows = ''.join(f'<a class="cc{" wide" if i in (1,2) else ""} fade" href="{u}"{" target=\"_blank\" rel=\"noopener\"" if u.startswith("http") else ""}><div class="cci zoom"><img src="{im}" alt="" loading="lazy" width="800" height="600"></div><div class="cct"><span class="ctag">{E(t)}</span><b>{E(n)}</b><span>{E(d)}</span></div><span class="ca">↗</span></a>' for i, (u, n, d, t, im) in enumerate(CASES))

out = f'''<!doctype html>
<html lang="da">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Wasla – hjemmeside, Google og SoMe til små virksomheder</title>
<meta name="description" content="Hjemmeside, Google-profil, sociale medier og bogføring til små virksomheder. Faste priser, siden bliver jeres, og Ali svarer selv på dansk, engelsk og arabisk.">
<link rel="canonical" href="https://wasla.dk/">
<link rel="alternate" hreflang="da" href="https://wasla.dk/"><link rel="alternate" hreflang="en" href="https://wasla.dk/en/"><link rel="alternate" hreflang="ar" href="https://wasla.dk/ar/"><link rel="alternate" hreflang="x-default" href="https://wasla.dk/">
<meta property="og:title" content="Wasla – vi forbinder jeres virksomhed med kunderne">
<meta property="og:description" content="Hjemmeside, Google, sociale medier, bogføring og CVR. Ali svarer selv, på dansk, engelsk eller arabisk.">
<meta property="og:url" content="https://wasla.dk/"><meta property="og:type" content="website"><meta property="og:image" content="https://wasla.dk/og-wasla.jpg"><meta property="og:locale" content="da_DK"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0e1311">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;700;800&display=swap" rel="stylesheet" media="print" onload="this.media='all'"><noscript><link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;700;800&display=swap" rel="stylesheet"></noscript>
{fonts}
<link rel="stylesheet" href="fx.css?v=4">
<link rel="stylesheet" href="w.css?v=10">
{LD}
</head>
<body>
<div class="pre" id="pre" aria-hidden="true"><b id="prec">0</b><span>Wasla</span></div>
<script>document.documentElement.classList.add("js");setTimeout(function(){{var p=document.getElementById("pre");if(p)p.classList.add("out")}},2600)</script>
<div class="prog" aria-hidden="true"></div>
<header class="top"><div class="wrap">
<a class="logo" href="#" aria-label="Wasla forside"><svg width="34" height="22" viewBox="0 0 34 22" aria-hidden="true"><path d="M5 16 C 11 2, 23 2, 29 16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="5" cy="16" r="4.5" fill="currentColor"/><circle cx="29" cy="16" r="4.5" fill="var(--mint)"/></svg>Wasla</a>
<nav class="menu" aria-label="Menu"><a href="#arbejde">Eksempler</a><a href="#cases">Cases</a><a href="#ydelser">Ydelser</a><a href="#priser">Priser</a><a href="#om">Om Ali</a></nav>
<a class="pill" href="#kontakt">Book en snak</a>
</div></header>
<main>

<section class="hero dark">
<div class="hbg" aria-hidden="true"><img src="https://images.pexels.com/photos/17476619/pexels-photo-17476619.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="" width="1920" height="1280" fetchpriority="high"></div>
<div class="wrap hgrid">
<div class="htxt">
<p class="eyebrow"><span class="dot"></span>Wasla er arabisk og betyder <em>forbindelse</em></p>
<h1>Vi forbinder jeres virksomhed med <em>kunderne</em>.</h1>
<p class="lead">I passer det, I er bedst til. Vi klarer hjemmeside, Google og sociale medier, så kunderne finder jer og vælger jer.</p>
<div class="act"><a class="btn" href="#kontakt">Book en gratis snak</a><a class="btn ghost" href="skabeloner.html">Se 32 eksempler</a><a class="btn ghost" href="#cases">Se cases</a></div>
<div class="proof"><b>5,0 ★</b><span>107 anmeldelser på Google for vores egen køreskole · vi taler dansk, engelsk og arabisk</span></div>
</div>
<div class="netwrap" aria-hidden="true"><canvas id="net"></canvas></div>

</div>
<div class="marq" aria-hidden="true"><div>{marq}{marq}</div></div>
</section>



<section class="scrolly" id="saadan">
<div class="wrap sgrid">
<div class="ssteps">
<h2 class="kick">Sådan bliver en søgning til en kunde</h2>
<div class="ss on" data-s="0"><span>01</span><h3>Kunden søger på Google</h3><p>“Frisør Valby”. Med en stærk Google-profil og en hurtig side ligger I øverst, når det tæller.</p></div>
<div class="ss" data-s="1"><span>02</span><h3>Finder en side, der ligner jer</h3><p>Ikke en skabelon, man har set hundrede gange. Jeres farver, jeres billeder, jeres stemme.</p></div>
<div class="ss" data-s="2"><span>03</span><h3>Ser priserne med det samme</h3><p>Ingen “ring for pris”. Kunden ved, hvad det koster, og stoler mere på jer.</p></div>
<div class="ss" data-s="3"><span>04</span><h3>Booker på 30 sekunder</h3><p>Dag, tid, navn. Færdig. Også klokken 23, når I har lukket.</p></div>
<div class="ss" data-s="4"><span>05</span><h3>Og I får beskeden</h3><p>SMS til kunden, besked til jer. Ingen telefon, der ringer midt i en klipning.</p></div>
</div>
<div class="sphone"><div class="ph big"><iframe id="sframe" src="skabeloner/frisor.html" title="Live eksempel: frisør" loading="lazy" tabindex="-1"></iframe>
</div><p class="phcap">Live side. Prøv selv: <a href="skabeloner/frisor.html">åbn frisøren</a></p></div>
</div>
</section>

<section class="sec" id="arbejde">
<div class="wrap shead fade"><p class="kick">Arbejde</p><h2>32 brancher.<br><em>32 personligheder.</em></h2><p class="mut">Ingen skabelon ligner den næste. Hver side har sin egen skrift, sine egne farver og en funktion, der passer til branchen: bestilling, booking eller webshop. De fleste har fire sider, du kan klikke rundt i.</p></div>
<div class="rail" tabindex="0" aria-label="Eksempler, rul sidelæns">{cards}<a class="tc more" href="skabeloner.html"><b>Se alle 32</b><span>→</span></a></div>
<div class="wrap railnav"><button class="rb" data-d="-1" aria-label="Forrige">←</button><button class="rb" data-d="1" aria-label="Næste">→</button></div>
</section>

<section class="sec dark" id="cases">
<div class="wrap shead fade"><p class="kick">Cases</p><h2>Vores egen køreskole,<br><em>egne projekter og demoer.</em></h2><p class="mut">SikkerTrafikant er Alis egen køreskole. De andre er projekter og demoer, vi selv har bygget. Klik og prøv dem.</p></div>
<div class="wrap cgrid">{caserows}</div>
</section>

<section class="sec" id="ydelser">
<div class="wrap shead fade"><p class="kick">Ydelser</p><h2>Alt det, der får<br><em>kunderne ind ad døren.</em></h2><p class="mut">Priserne er ekskl. moms. Engangskøb har ingen binding. Drift, sociale medier, AI-telefon og AI-assistent kan opsiges med 1 måned. Andre månedlige ydelser og månedspakkerne har 12 måneders binding.</p></div>
<div class="wrap grid8">
<div class="sv big fade"><span class="sn">Hjemmeside</span><b class="sp">fra 9.495 kr.</b><p>Op til 5 sider med booking, bestilling eller webshop. Klar på cirka 14 dage, når vi har jeres tekster, billeder og godkendelser.</p><a href="skabeloner.html">Se eksempler →</a></div>
<div class="sv fade"><span class="sn">Har I allerede en side?</span><b class="sp">drift fra 245 kr./md.</b><p>Langsom side, spam i formularen, ingen backup eller nyt domæne? Vi flytter, retter og passer jeres side. Også WordPress, Shopify og WooCommerce.</p><a href="#kontakt">Få den tjekket →</a></div>
<div class="sv fade"><span class="sn">Google-profil</span><b class="sp">1.795 kr./md.</b><p>Profil, fotos og åbningstider. Vi svarer på anmeldelser og sender en rapport hver måned.</p></div>
<div class="sv fade"><span class="sn">Sociale medier</span><b class="sp">fra 795 kr./md.</b><p>Faste opslag på Facebook, Instagram og TikTok. I godkender, før noget går ud.</p><a href="some.html">Læs mere →</a></div>
<div class="sv fade"><span class="sn">Foto og video</span><b class="sp">AI-video fra 2.395 kr.</b><p>Reels og korte film lavet af jeres egne billeder. Film hos jer fra 3.995 kr. og fotodag fra 4.695 kr.</p></div>
<div class="sv fade"><span class="sn">AI-assistent</span><b class="sp">fra 1.195 kr./md.</b><p>Svarer jeres kunder på hjemmesiden, Messenger og WhatsApp, også om aftenen.</p></div>
<div class="sv fade"><span class="sn">Bogføring og bank</span><b class="sp">fra 2.395 kr./md.</b><p>Send bilag på WhatsApp. Banken forbindes, og momsen er klar til godkendelse.</p></div>
<div class="sv fade"><span class="sn">Anmeldelser</span><b class="sp">med i pakkerne</b><p>NFC- og QR-kort ved kassen, der sender kunden direkte til jeres Google-anmeldelse.</p></div>
<div class="sv fade"><span class="sn">Start virksomhed</span><b class="sp">fra 2.395 kr.</b><p>CVR, moms og MitID Erhverv sammen med jer. Alt står i jeres navn.</p></div>
</div>
</section>

<section class="sec" id="proces">
<div class="wrap shead fade"><p class="kick">Sådan foregår det</p><h2>Fra første snak<br><em>til færdig side.</em></h2></div>
<div class="wrap steps">
<svg class="wire" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><path d="M10 20 C 250 -10, 350 50, 500 20 S 760 -10, 990 20" pathLength="1"/></svg>
<div class="st fade"><b>1</b><h3>Vi tager en snak</h3><p>Ring, skriv på WhatsApp, eller kom forbi i Lyngby. Vi kigger på jeres nuværende side og Google-profil sammen.</p></div>
<div class="st fade"><b>2</b><h3>Vi bygger</h3><p>Du får et udkast på få dage. Vi retter, til du siger, at det er dig.</p></div>
<div class="st fade"><b>3</b><h3>Siden går på nettet</h3><p>Når opsætningen er færdig, er siden på nettet, Google-profilen sat op og de første opslag planlagt.</p></div>
</div>
</section>

<section class="sec dark" id="priser">
<div class="wrap shead fade"><p class="kick">Priser</p><h2>Prisen står her.<br><em>Og den holder.</em></h2><p class="mut">Betal månedligt uden opstart, eller køb det hele én gang. Priserne er ekskl. moms. <a href="handelsbetingelser.html">Handelsbetingelser</a>.</p></div>
<div class="wrap"><div class="ptabs" role="tablist"><button role="tab" aria-selected="true" data-t="md">Månedligt · 0 kr. i opstart</button><button role="tab" aria-selected="false" data-t="en">Engangspris</button></div></div>
<div class="wrap plans pset on" data-t="md">
<div class="plan fade"><h3>Synlig</h3><span class="mut">Bliv fundet på Google</span><div class="pr">1.795 kr.</div><span class="mut sm">pr. måned</span><ul><li>Google-profil sat op og passet</li><li>Svar på dine anmeldelser</li><li>NFC-skilt til anmeldelser</li></ul><a class="btn ghost" href="#kontakt">Vælg Synlig</a></div>
<div class="plan hi fade"><span class="badge">Anbefalet</span><h3>Alt-i-én</h3><span class="mut">Ny side og Google-profil i én pakke</span><div class="pr">3.495 kr.</div><span class="mut sm">pr. måned</span><ul><li>Ny hjemmeside med booking</li><li>Fotodag hos jer</li><li>1 opslag om ugen</li><li>Alt fra Synlig</li></ul><a class="btn" href="#kontakt">Vælg Alt-i-én</a></div>
<div class="plan fade"><h3>Vækst</h3><span class="mut">Mere synlighed</span><div class="pr">6.995 kr.</div><span class="mut sm">pr. måned</span><ul><li>2 opslag om ugen</li><li>1 video om måneden</li><li>Lokale sider til Google</li></ul><a class="btn ghost" href="#kontakt">Vælg Vækst</a></div>
<div class="plan fade"><h3>Komplet</h3><span class="mut">Vi klarer det hele</span><div class="pr">11.995 kr.</div><span class="mut sm">pr. måned</span><ul><li>Alt fra Vækst</li><li>Bogføring inkluderet</li><li>Én fast kontakt: Ali</li></ul><a class="btn ghost" href="#kontakt">Vælg Komplet</a></div>
</div>
<div class="wrap plans pset" data-t="en">
<div class="plan fade"><h3>Start Basis</h3><span class="mut">Kom lovligt i gang</span><div class="pr">2.395 kr.</div><span class="mut sm">engangsbeløb</span><ul><li>CVR-registrering sammen med jer</li><li>Moms og MitID Erhverv</li><li>Registreret bogføringssystem sat op</li></ul><a class="btn ghost" href="#kontakt">Vælg</a></div>
<div class="plan hi fade"><span class="badge">Anbefalet</span><h3>Start Komplet</h3><span class="mut">Alt fra dag ét</span><div class="pr">7.995 kr.</div><span class="mut sm">engangsbeløb</span><ul><li>Alt fra Start Basis</li><li>Logo, domæne og firmamail</li><li>Google-profil og hjemmeside</li><li>Bank forbundet til bogføringen</li></ul><a class="btn" href="#kontakt">Vælg</a></div>
<div class="plan fade"><h3>Kun hjemmeside</h3><span class="mut">Engangskøb uden binding</span><div class="pr">fra 9.495 kr.</div><span class="mut sm">engang · drift fra 245 kr./md.</span><ul><li>Op til 5 sider og 2 sprog</li><li>Booking, bestilling eller webshop</li><li>Mobilvenlig, og I ejer den</li></ul><a class="btn ghost" href="#kontakt">Vælg</a></div>
<div class="plan fade"><h3>Sociale medier</h3><span class="mut">1 måneds opsigelse</span><div class="pr">fra 795 kr./md.</div><span class="mut sm">pr. måned</span><ul><li>3 opslag og 3 stories om ugen</li><li>I godkender alt</li><li>Annoncer som tilvalg</li></ul><a class="btn ghost" href="some.html">Læs mere</a></div>
</div>
<div class="wrap own fade"><div><b>Det er jeres, når det er betalt.</b><span>Hjemmeside, domæne, profiler, billeder og video. Månedspakkerne har 12 måneders binding. Efter bindingen kan I opsige med én måneds varsel. I beholder det, I har betalt for. Løbende ydelser som drift, sociale medier og AI-telefon kan opsiges med 1 måned.</span></div></div>
</section>

<section class="sec" id="tjek">
<div class="wrap tgrid">
<div class="fade"><p class="kick">Gratis tjek · 30 sekunder</p><h2>Hvor hurtig er<br><em>jeres side?</em></h2><p class="mut">Skriv jeres adresse. Vi måler hastighed, Google-venlighed og tilgængelighed med Googles eget værktøj, lige her på siden.</p>
<form id="audit" class="aform"><input id="aurl" type="text" inputmode="url" placeholder="jeresfirma.dk" required aria-label="Jeres hjemmeside"><button class="btn" type="submit">Tjek min side</button></form>
<div id="ares" class="ares" role="status" aria-live="polite"></div><div class="clinks"><a href="/sikkerhedstjek/">Er den også låst? Tag det gratis sikkerhedstjek</a></div></div>
<div class="aicall fade"><p class="kick">AI-telefon</p><h3>Mister I opkald?</h3><p>Når I står med en kunde, tager vores AI-telefon den. Den kender jeres priser og åbningstider, booker tider og siger altid, at den er en AI. I får en besked med det samme.</p><div class="aip"><b>1.795 kr./md.</b><span>inkl. 200 minutter · 1 måneds opsigelse · chat og telefon samlet 2.395 kr./md.</span></div><a class="btn ghost" href="#kontakt">Hør hvordan</a></div>
</div>
</section>

<section class="sec" id="om">
<div class="wrap about">
<div class="fade"><p class="kick">Om Ali</p><blockquote>“Jeg har selv startet virksomhed i Danmark. Jeg ved, hvor svært det er at blive fundet, når man har travlt med <em>det, man er god til</em>.”</blockquote><p class="sig">Ali · grundlægger af Wasla og kørelærer hos SikkerTrafikant i Lyngby</p></div>
<div class="nums fade">
<div><b class="cnt">32</b><span>skabeloner i hver sin stil</span></div>
<div><b class="cnt">107</b><span>Google-anmeldelser hos SikkerTrafikant. Google viser 5,0</span></div>
<div><b class="cnt">14</b><span>dage (cirka) til en færdig side, når vi har tekster, billeder og godkendelser</span></div>
<div><b class="cnt">3</b><span>sprog: dansk, engelsk og arabisk</span></div>
</div>
</div>
</section>

<section class="sec dark" id="kontakt">
<div class="wrap action">
<div class="fade"><p class="kick">Kontakt</p><h2 class="huge">Lad os tage<br><em>en snak.</em></h2><p class="mut">Skriv, hvad du gerne vil have hjælp til. Jeg svarer typisk inden for én hverdag.</p>
<div class="tlook" aria-label="Hvad leder du efter?"><p>Hvad leder du efter?</p><button type="button" data-look="Hjemmeside">Hjemmeside</button><button type="button" data-look="3D-oplevelse">3D-oplevelse</button><button type="button" data-look="Google-profil">Google-profil</button><button type="button" data-look="Sociale medier">Sociale medier</button><button type="button" data-look="Bogføring">Bogføring</button><button type="button" class="task" data-wchat="">Spørg mig om alt …</button></div>
<div class="clinks"><a href="tel:+4560484470">Ring 60 48 44 70</a><a href="https://wa.me/4560484470" target="_blank" rel="noopener">Skriv på WhatsApp</a><a href="#kontakt" data-wchat="book">Book et møde</a></div></div>
<div class="card fade"><form id="cf"><label for="n">Navn</label><input id="n" required autocomplete="name"><label for="t">Telefon</label><input id="t" type="tel" required autocomplete="tel"><label for="b">Hvad vil du have hjælp til?</label><textarea id="b" rows="4"></textarea><button class="btn" type="submit">Send</button></form>
<div class="done" id="ok" role="status"></div><p class="sm mut">Jeg bruger kun dine oplysninger til at kontakte dig. Læs <a href="privatliv.html">privatlivspolitikken</a>.</p></div>
</div>
</section>
</main>
<footer class="foot dark"><div class="wrap">
<div class="mega" aria-hidden="true">Wasla</div>
<div class="fcols"><div><b>Wasla</b><span class="mut">Wasla er arabisk og betyder forbindelse.</span></div><div><b>Kontakt</b><a href="tel:+4560484470">60 48 44 70</a><a href="https://wa.me/4560484470" target="_blank" rel="noopener">WhatsApp</a></div><div><b>Mere</b><a href="alt.html">Priser og FAQ på flere sprog</a><a href="merch.html">Tryk og merch</a><a href="handelsbetingelser.html">Handelsbetingelser</a><a href="privatliv.html">Privatlivspolitik</a><a href="webdesigner-lyngby/">Webdesigner i Lyngby</a><a href="webdesigner-gentofte/">Webdesigner i Gentofte</a><a href="webdesigner-virum/">Webdesigner i Virum</a><a href="webdesigner-holte/">Webdesigner i Holte</a><a href="hvad-koster-en-hjemmeside/">Hvad koster en hjemmeside?</a><a href="case-sikkertrafikant/">Case: SikkerTrafikant</a><a href="hjemmeside-til-frisoer/">Til frisører</a><a href="hjemmeside-til-restaurant/">Til restauranter</a><a href="hjemmeside-til-butik/">Til butikker</a><a href="hjemmeside-til-ejendomsmaegler/">Til ejendomsmæglere</a><a href="hjemmeside-til-koereskole/">Til køreskoler</a></div></div>
<p class="fine langs"><a href="/" hreflang="da" lang="da">Dansk</a> · <a href="/en/" hreflang="en" lang="en">English</a> · <a href="/ar/" hreflang="ar" lang="ar">العربية</a></p>
<p class="fine">© <span class="yr">2026</span> Wasla · wasla.dk · Fotos i eksemplerne er fra Pexels.</p>
</div></footer>
<script>(function(){{var u="{CARDFONT_URL}".replace(/&amp;/g,"&"),done=0;function go(){{if(done)return;done=1;var l=document.createElement("link");l.rel="stylesheet";l.href=u;document.head.appendChild(l)}}var t=document.getElementById("arbejde");if(!t||!("IntersectionObserver" in window))return go();new IntersectionObserver(function(e,o){{if(e[0].isIntersecting){{go();o.disconnect()}}}},{{rootMargin:"800px 0px"}}).observe(t)}})();</script>

<script src="ro.js" defer></script>
<script src="w.js?v=6" defer></script>
<script src="wchat.js" defer></script>
<script src="/fxpx.js?v=1" data-px="#cases .cci img, #arbejde .tci img" data-dust="#cases .cc, #arbejde .tc" data-glow="header .pill" defer></script>
<script src="fx.js?v=3" defer></script>
</body>
</html>
'''
open(os.path.join(ROOT, 'index.html'), 'w').write(out)
print('index.html', len(out))
