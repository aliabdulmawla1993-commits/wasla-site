# Afprøv siderne i Safaris motor (og Firefox) uden en iPhone

WebKitGTK bruger samme motor som Safari på iPhone og Mac. Den kan ikke vise en rigtig telefons fart og varme, men den finder fejl i tegning, kode og bredde.

Første gang (Ubuntu): `apt-get install -y --no-install-recommends webkit2gtk-driver libgl1-mesa-dri libegl-mesa0 libgles2 xvfb` og `pip install opencv-python-headless numpy`

1. `Xvfb :77 -screen 0 1400x1100x24 &`
2. `python3 tools/safari/server.py &` viser siden på http://127.0.0.1:8125 og samler fejl fra første linje.
3. `python3 tools/safari/alle.py` åbner alle sider i telefonbredde, ruller ned og melder kodefejl, for brede sider og tekst, der ikke bliver tegnet. Tilføj dele af filnavne for kun at tage nogle: `alle.py cases/ some.html`. Kør flere på én gang med hver sin `P0=4710`.
4. Egne prøver: `from wk import WK; b=WK(447,844); b.gaa(adresse); b.js('return ...'); b.foto('x.png'); b.luk()`. Smalleste vindue er 447 px. `fx.py` er det samme for Firefox (pakkerne firefox og geckodriver fra conda-forge; sæt `FIREFOX` og `GECKO`).

Set 28.12.2026: 174 sider uden fejl (portal.html henter et bibliotek ude fra, som ikke kan hentes i skyen).

Fejlen, der startede det: en knap med slør (`backdrop-filter`), som er tom i HTML og får sin tekst fra kode, bliver ved med at være tom i Safari, til noget tegner den om. Skriv derfor altid den danske tekst direkte i HTML.

To fejl, som prøven ikke fanger, men som var der 28.12.2026: et billedfelt med `aspect-ratio` i et gitter med `align-items:stretch` blev 0 px højt eller for stort i Safari (Salon Klip, Kant Studio, Hede og Nordhavn Biler). Sæt `align-self:start` på feltet. Mål derfor også billedernes størrelse i både Safari og Chrome, når en hero laves om. Sidste punktum efter `<em>` i en h1 holdes på linjen af fx.js, og `.kw` har luft til haler på g, j og p.
