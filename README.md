# Mit Nour til iPhone og Android

Grenen `claude/nour-butik`. **Der er ingen kopi af siden her:** appen bygges af det, der er live på mitnour.com (grenen `mitnour`). Ret altid historier, spil, tekster og lyd dér. Her ligger kun det, en browser ikke kan.

| Del | Hvor |
|---|---|
| Laget mellem siden og telefonen (samme på begge telefoner) | `app/nour-app.js`, `app/nour-app.css` |
| Privatlivspolitik (da, en, ar) | `app/privatliv.html` |
| Android: skærm, placering, forældrelås, fortælling med låst telefon | `android/.../NourPlugin.java`, `LydService.java`, `MainActivity.java` |
| iPhone: det samme | `ios/App/App/NourPlugin.swift` |
| Navn, udgiver, mail og nummer på udgaven | `butik/oplysninger.json` |
| Ikoner (tegnes af samme måne som på siden) | `butik/ikon/tegn.py` |

**Hvad appen kan ud over siden:** alt indhold ligger i den (ingen server og intet net, undtagen recitationen af Koranen), stemmen fortsætter med låst telefon og knapper på låseskærmen, påmindelser om bøn, omtrentlig placering, forældrelås ved links ud, deling og ris og ros.

**Regler:** ingen ansigter, ingen musik, ingen klokke som tegn (Muslim 2114), AS og ﷺ efter navnene, Koranen reciteres aldrig af en computerstemme. Ingen sporing, ingen reklamer, ingen konto.

## Byg og prøv
`git worktree add side origin/mitnour`, `npm ci`, `node byg.mjs side`. Byggeriet stopper, hvis siden er ændret, så laget ikke passer, eller hvis en fil mangler.
Hver gang der skubbes, bygger `.github/workflows/nour-app.yml` begge apps og prøver dem på simulatorer (`proev/`). Første linje i `proev/side.txt` vælger, hvilken gren af siden der bruges: `mitnour` (live) eller `claude/nour-app` (næste udgave). Resultat, billeder og testappen ligger på grenen `nour-app-proeve`, som bliver overskrevet hver gang (`cat MitNour-test.apk.del* > MitNour-test.apk`).

## Udgivelse
- `UDGIV=1 node byg.mjs side` bygger kun den udgave, der er live på mitnour.com, og kræver `udgiver` og `mail` i `butik/oplysninger.json`.
- `PRIVATLIV=side node byg.mjs side` lægger privatlivspolitikken i mappen med siden (mitnour.com/privatliv/).
- Nøglen til Android ligger uden for projektet og gives med `NOUR_NOEGLE` og `NOUR_KODE`.
- Tekster og svar til butikkernes skemaer ligger i `butik/`.
- Billeder til butikkerne laves af appen selv med `butik/lav-billeder/lav.py` og ligger færdige på grenen `nour-app-billeder`. Lav dem om, når siden har ændret sig.
