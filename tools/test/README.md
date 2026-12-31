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
| `node sikkerhed.mjs 390` | sikkerhedstjekket: 16 domæner med hver sin fejl, det folk skriver i feltet, tre sprog, kopi, formular og uden net |
| `node cookie.mjs` | intet hentes udefra før et ja, og valget kan ændres |
| `node billeder.mjs 1280 1` | finder billeder, der er for små til deres plads |

Datoer: `DATO=2027-01-02T10:00 node kunde.mjs 390` prøver siden, som den ser ud en anden dag. Safari: se `tools/safari`.
