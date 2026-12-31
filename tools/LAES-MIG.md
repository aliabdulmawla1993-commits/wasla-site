# Prøver og billeder til Mit Nour
Grenen er kun til prøver og må ikke flettes ind i `mitnour`.

- `skaermtest.py`: iPhones, Androids og Firefox' motor (GitHub, starter når filen ændres)
- `iphone/`: Apples simulator (GitHub, starter når `iphone/resultat.py` ændres)
- `proev/slutrunde.sh`: hele prøverækken i Chrome. Kræver servere på port 8102-8104 (`node server.mjs <mappe> <port>`)
- `proev/delesider.mjs <mappe>`: laver `historie/<id>/` og billederne til delte links igen. Kør den, når en histories titel eller første sætning er ændret. Kræver siden på port 8106 og en mappe med `billeder/del.html` og en genvej til `nour/` på port 8111
- `proev/fem.mjs <mappe>`: tegner forsiderne uden figurer (`nour/ill/<id>-f.webp`) og deres delebilleder. Samme krav som `delesider.mjs`
- `proev/delfejl.mjs <port>`: delemenu, der fejler, telefoner, der ikke vil kopiere, og hvem der bliver på mellemsiden
- `ark/`: billedark til gennemgang: `historier.jpg` (delebilleder), `forsider.jpg` og `spil.jpg`. Lav dem igen med `proev/billedark.mjs <mappe>`, hver gang et billede er ændret (`billeder/ark.html` på port 8111)
