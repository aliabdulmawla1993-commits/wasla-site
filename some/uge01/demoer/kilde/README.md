# To korte film af demoerne

`Wasla-reel-ferievilla.mp4` (19,6 sek.) og `Wasla-reel-toejbutik.mp4` (19,9 sek.), begge 1080x1920, 30 billeder i sekundet.

Filmene er optaget på demosiderne selv, billede for billede. Brochuren, kuglepennen, glasdøren, skiltet LUKKET og bonerne er grafik, der kun findes i filmene. Øen og butikken er opfundet.

| Fil | Hvad den gør |
| --- | --- |
| `*/spor.mjs` | Tidslinjen: kamera, tekster, finger og lys for hvert billede |
| `*/side.mjs` | Åbner siden og giver filmen adgang til kamera og fuld opløsning |
| `*/film.mjs` | `stills 0,40,80 mappe` tager prøvebilleder, `klip 0 118 a.mp4` optager et stykke |
| `*/koer.sh` | Optager hele filmen i fire stykker |
| `*/musik.py` | Egen musik og lyde, regnet ud fra bunden |
| `reel_master.sh`, `saml.sh` | Gør lyden klar (-14 LUFS) og lægger stykkerne sammen |

Stierne i filerne peger på den mappe, filmene blev lavet i, så ret dem først. Siderne skal ligge på en lokal server på port 8126.

- Villaen: 128,6 slag i minuttet, 14 billeder pr. slag. Steelpan, blød bossa og bølger. Skrift: Covered By Your Grace og Marcellus.
- Butikken: 138,5 slag i minuttet, 13 billeder pr. slag. 2-step garage, der lyder dæmpet, til døren går op. Skrift: VT323 og Archivo.
- 3D-tøjet i butikken er CC BY 4.0. Navnene står på siden under "Om butikken" og nævnes i filmens sidste billede.
