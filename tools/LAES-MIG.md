# Prøver og billeder til Mit Nour
Grenen er kun til prøver og må ikke flettes ind i `mitnour`.

- `skaermtest.py`: iPhones, Androids og Firefox' motor (GitHub, starter når filen ændres)
- `iphone/`: Apples simulator (GitHub, starter når `iphone/resultat.py` ændres)
- `proev/slutrunde.sh`: hele prøverækken i Chrome. Kræver servere på port 8102-8104 (`node server.mjs <mappe> <port>`)
- `proev/delesider.mjs <mappe>`: laver `historie/<id>/` og billederne til delte links igen. Kør den, når en histories titel eller første sætning er ændret. Kræver siden på port 8106 og en mappe med `billeder/del.html` og en genvej til `nour/` på port 8111
- `proev/fem.mjs <mappe>`: tegner forsiderne uden figurer (`nour/ill/<id>-f.webp`) og deres delebilleder. Samme krav som `delesider.mjs`
- `proev/delfejl.mjs <port>`: delemenu, der fejler, telefoner, der ikke vil kopiere, og hvem der bliver på mellemsiden
- `ark/`: billedark til gennemgang: `historier.jpg` (delebilleder), `forsider.jpg` og `spil.jpg`. Lav dem igen med `proev/billedark.mjs <mappe>`, hver gang et billede er ændret (`billeder/ark.html` på port 8111)
- `proev/straks.mjs <port> <sprog>`: skærmen slukkes lige efter trykket, og lyden er længe om at komme
- `proev/passer2.mjs <port> <sprog> <b>x<h>,… [spil] [foto]` og `proev/passer3.mjs <port> <sprog> <b>x<h>`: kan hele spillet ses på skærmen, og kan man se "Næste"
- `proev/surafold.mjs <port>`: suraens vindue, det første vers og valgene bag tandhjulet
- `proev/vinduer.mjs` og `proev/sidefoto.mjs <port> <sprog> <b>x<h>`: billeder af vinduer og hele sider
- `proev/kortrunde.sh`: den korte række efter små ændringer i tekster
- `proev/tilbage.mjs <port> <sprog>`: telefonens tilbage-knap i film, historie, sura, spil og delt link
- `proev/tekster.mjs <port> [ar]`: rundtur på hele siden; finder tekst, der stadig er dansk. `proev/kodetekst.mjs` finder tekster i koden uden oversættelse (kræver acorn og acorn-walk)
- `proev/senliste.mjs <port> <sprog>`: delt link på langsomt net, hvor listen over stemmer kommer for sent. `proev/langsomt.mjs <port> <sprog>`: hver side på langsomt net; der må ikke komme fejlbeskeder undervejs
- `proev/fuldrunde.sh`: hele rækken før en udgivelse
- `proev/laesehent.mjs <port> <fil>` og derefter `proev/laesesider.mjs <mappe> <fil> <dato>`: laver siderne `historie/<id>/[<sprog>/]` og `sitemap.xml` igen. Kør dem, hver gang en historie, et svar eller en kilde er ændret. `proev/laesetest.mjs <port> <fil>` efterprøver dem ord for ord
- `proev/fuldrunde_c.sh`: hele rækken før udgivelsen af historiernes sider. `proev/kortrunde2.sh`: den korte række til en lille rettelse
- `proev/stedsprog.mjs <port>`: hvilket sprog en ny besøgende får (telefonens sprog, land og Googles robot). Danmark, Færøerne, Grønland og Norden får dansk, andre får engelsk
- `proev/arabisk.mjs <port>`: finder arabiske tekster, som browserens oversætter må røre ved. Der må ikke være nogen hele
- `proev/stillespor.mjs <port>`: det stille spor stopper, når Læs højt ender med telefonens egen stemme
- `proev/ramtest.mjs`, `ramforside.mjs`, `ramsprogtest.mjs`, `ramaxe.mjs` (`<port>`): ramadankalenderen, kortet på forsiden, de syv sprog og tilgængelighed. `ramsprog.py` lagde de faste tekster ind i sproglisterne, `ramark2.mjs` tegner billedarket
- `proev/laesehent.mjs` tager nu også versenes noter med (QuranEnc.com), og `laesesider.mjs` viser dem under verset
- `/gennemlaes/` (grenen `claude/nour-gennemlaes`): `proev/gennemlaes.html` er siden, `proev/gennemhent.mjs <port> <data fra laesehent> <mappe> [mappe med ramadankalenderen]` laver `<sprog>.json` med alle tekster, og `proev/glsprog.py <mappe>` lægger linket på siden. Kør `gennemhent.mjs` igen, hver gang en tekst på siden er ændret. `proev/gennemtest.mjs` prøver det hele (kræver PHP på port 8171)
- `proev/ramtekster.py <mappe>`: de fire nye historier til ramadan på seks sprog (udkast). Ændres den danske tekst, så ret oversættelsen her, og kør den igen
- `indexnow.py`: fortæller Bing m.fl. om siderne i sidekortet. Nøglefilen ligger i roden af siden. Når siderne er live: skriv datoen i `tools/indexnow-nu.txt`, og skub, så kører den på GitHub
- `gennemtest.py`: siden /gennemlaes/ i motorerne fra iPhone, Android og Firefox (GitHub, starter når filen ændres)
