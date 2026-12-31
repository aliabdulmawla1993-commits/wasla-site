#!/bin/bash
# Bygger Klodsen (cases/legetoej-3d.html) fra bunden og lægger filerne i media/legetoej.
#   ./byg.sh          fuld kvalitet (ca. 15 min på 2 kerner)
#   ./byg.sh 12 40    hurtig prøve (ca. 2 min)
# Kræver det samme som tools/taarn/byg.sh (lysprogrammet bag, lib/, ud/tex/ med materialer) samt playwright til trykket og en skrift i bagel.ttf (Bagel Fat One, OFL).
set -e; cd "$(dirname "$0")"; A=${1:-220}; B=${2:-256}; D=../../media/legetoej; mkdir -p ud $D/t; export SKRIFT=${SKRIFT:-$PWD/bagel.ttf}
node foto.mjs; node aesker.mjs; node skilte.mjs; python3 gade_dag.py                      # billeder af legetøjet, tryk på æsker, skilte og gaden udenfor
AW=2048 AH=2048 python3 saml_l.py rum $A $B; node ../taarn/pak.mjs ud/rum ud/rum.bin 0.0012   # hele butikken med udregnet lys
python3 pak_ting.py ud/ting.bin alle; python3 pak_ting.py ud/tog.bin lok,vogn,vogn2,vogn3,bil,bil2,and
cp ud/rum.bin ud/rum-l?.webp ud/rum-t.webp ud/varer.json ud/ting.bin ud/tog.bin $D/; cp aesker.webp skilte.webp dag.webp $D/t/
echo "Husk at hæve V i cases/legetoej-3d.html, så browserne henter de nye filer."
