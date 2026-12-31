# Prøv siden som kunde

Prøverne bruger Chrome og Playwright og læser siderne lokalt. **Intet bliver sendt ud:** alle adresser uden for computeren er spærret, og formularer og chat får et svar, der er lavet i prøven.

Først: `python3 tools/test/server.py &` viser siden på http://127.0.0.1:8126 (også alt.html samlet af sine dele). Ligger Playwright et andet sted, så sæt `NPM_MAPPE`, og ligger Chrome et andet sted, så sæt `CHROME`. Resultater og billeder lægges i `/tmp/wasla-test` (eller `UD`).

| Prøve | Hvad den gør |
|---|---|
| `node alle-sider.mjs '' 540` og derefter `python3 resultat.py /tmp/wasla-test/crawl.json` | åbner alle sider i ni bredder: kode, billeder, links, bredde, små felter og knapper. Med `AXE=sti/til/axe.min.js` også læsbarhed |
| `node kunde.mjs 390` | køber, booker og beregner i alle eksempler (trinene står i `kunde-trin.js`) |
| `node chat.mjs` | stiller chatten 72 spørgsmål på dansk, engelsk og arabisk. Tilføj et spørgsmål, når du retter i svarene |
| `node moede.mjs` | booker et møde i chatten og viser de dage og tider, man kan vælge |
| `node formular.mjs` og `node formularer.mjs` | kontaktformularen på tre sprog med ja, fejl og uden net, og alle andre formularer |
| `node beregner.mjs` | prisberegneren på alt.html |
| `node cookie.mjs` | intet hentes udefra før et ja, og valget kan ændres |
| `node billeder.mjs 1280 1` | finder billeder, der er for små til deres plads |

Datoer: `DATO=2027-01-02T10:00 node kunde.mjs 390` prøver siden, som den ser ud en anden dag. Safari: se `tools/safari`.

## Retninger i 3D (fast regel, må ikke vendes igen)

- Går man rundt eller sidder på en plads: trækker man til højre, kigger man til højre. Trækker man op, kigger man op.
- Ser man noget udefra (hus, tårn, sal, vare): tingen følger fingeren. Piletasterne gør det samme som et træk.
- Hjul op og to fingre fra hinanden er altid tættere på eller frem. Hjul ned og to fingre sammen er længere væk eller tilbage.
- Prøv det efter enhver ændring i en 3D-side: start en server i roden på port 8102, og kør `node tools/test/retning.mjs . 8102` og `node tools/test/retning-udefra.mjs . 8102`. Et navn til sidst, fx `butik,bio`, prøver kun de sider.
