# Reel af tårnet Vesterlys (28.12.2026)

Filmet direkte på wasla.dk/cases/bolig-3d.html, billede for billede. 20,5 sek., 1080x1920, 30 billeder i sekundet, egen musik (96 slag i minuttet, lounge med elklaver og guitar).

- `spor.mjs`: tekster, finger, kamera og tidslinje. En takt er 75 billeder.
- `film.mjs`: åbner siden på http://127.0.0.1:8123 og filmer. `node film.mjs stills 10,80,330 mappe` giver prøvebilleder, `node film.mjs klip 0 615 fil.mp4` hele filmen. Sæt `SIDEN` til mappen med siden (grenen main).
- `musik.py` + `master.sh`: musik og lyde, løftet til -14 LUFS.
- `billeder.jpg`: 12 billeder fra filmen på ét ark, til gennemgang.
