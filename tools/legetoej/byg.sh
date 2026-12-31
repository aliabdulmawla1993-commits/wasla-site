#!/bin/bash
# Bygger Klodsen (cases/legetoej-3d.html) fra bunden og lægger filerne i media/legetoej.
#   ./byg.sh          fuld kvalitet (ca. 15 min på 2 kerner)
#   ./byg.sh 12 40    hurtig prøve (ca. 2 min)
# Kræver det samme som tools/taarn/byg.sh (lysprogrammet bag, lib/, ud/tex/ med materialer) samt playwright til trykket og en skrift i bagel.ttf (Bagel Fat One, OFL).
set -e; cd "$(dirname "$0")"; A=${1:-220}; B=${2:-256}; D=../../media/legetoej; mkdir -p ud $D/t; export SKRIFT=${SKRIFT:-$PWD/bagel.ttf}
U=${U:-http://127.0.0.1:8126}                                                                 # siden skal ligge på en lokal server imens (skriften og three.js hentes derfra)
python3 legetoej.py ting.json; node foto.mjs ting.json foto 640                               # hvert stykke legetøj fotograferes
node aesker.mjs foto aesker.png $U; node skilte.mjs foto skilte.png $U; python3 gade_dag.py dag.webp      # tryk på æsker, skilte og gaden udenfor
python3 -c "from PIL import Image as I;[I.open(n+'.png').convert('RGB').save(n+'.webp',quality=q,method=6) for n,q in(('aesker',84),('skilte',86))]"
AW=2048 AH=2048 python3 saml_l.py rum $A $B; node ../taarn/pak.mjs ud/rum ud/rum.bin 0.0012   # hele butikken med udregnet lys
python3 pak_ting.py ud/ting.bin alle; python3 pak_ting.py ud/tog.bin lok,vogn,vogn2,vogn3,bil,bil2,and
cp ud/rum.bin ud/rum-l?.webp ud/rum-t.webp ud/varer.json ud/ting.bin ud/tog.bin $D/; cp aesker.webp skilte.webp dag.webp $D/t/
echo "Husk at hæve V i cases/legetoej-3d.html, så browserne henter de nye filer."
