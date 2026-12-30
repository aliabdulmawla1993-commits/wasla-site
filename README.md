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
Hver gang der skubbes, bygger `.github/workflows/nour-app.yml` begge apps og prøver dem på simulatorer (`proev/`). Resultat, billeder og testappen ligger på grenen `nour-app-proeve`, som bliver overskrevet hver gang (`cat MitNour-test.apk.del* > MitNour-test.apk`).

## Før den kan udgives
1. Konti hos Apple og Google (kun Ali kan oprette og betale dem).
2. `udgiver` og `mail` i `butik/oplysninger.json`. Uden dem stopper `UDGIV=1 node byg.mjs`.
3. Oplæsningen på siden skal være lavet med en stemme, vi må bruge i en app (se noten om Alis stemme). Den følger selv med, når den er skiftet på siden.
4. Prøve på en rigtig iPhone og Android. Se især på pause fra iPhones låseskærm: i simulatoren (30.12.2026) sover siden, når telefonen har været låst i ca. 40 sekunder. Fortællingen kører videre, men pausen når først siden, når telefonen åbnes. De to kontrollanter skal have sagt ja.
5. Nøglen til Android laves uden for projektet og gives med `NOUR_NOEGLE` og `NOUR_KODE`.
