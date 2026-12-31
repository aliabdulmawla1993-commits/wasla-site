#!/bin/bash
# Bygger rummet i tøjbutikken (cases/butik-3d.html) og lægger det i media/butik. Kræver det samme som tools/taarn/byg.sh og mappen lib/ derfra.
# Er varer eller møbler flyttet, så kør først: node dump.mjs (siden skal køre lokalt), så skyggerne passer.
#   ./byg.sh          fuld kvalitet (ca. 15 min på 2 kerner)
#   ./byg.sh 10 40    hurtig prøve (ca. 1 min)
set -e; cd "$(dirname "$0")"; A=${1:-220}; B=${2:-500}; D=../../media/butik; mkdir -p ud/tex $D/t; [ -e lib ] || ln -s ../taarn/lib lib
[ -f bag ] || g++ -O3 -march=native -ffast-math -fopenmp -std=c++17 bag.cpp -o bag -Llib -lembree4 -l:$(cd lib; ls libtbb-*.so.* | head -1) -Wl,-rpath,'$ORIGIN/lib'
cp ../../media/taarn/t/*.webp ud/tex/; python3 tekstur_b.py
AW=2048 AH=1024 python3 saml_b.py rum $A $B; node ../taarn/pak.mjs ud/rum ud/rum.bin 0.0010
TOMT=1 AW=2048 AH=1024 python3 saml_b.py rum $((A/2)) $((B/2))     # samme rum uden varer: vises, til alt er hængt op
cp ud/rum.bin ud/rum-l?.webp ud/rum0-l?.webp ud/rum-t.webp $D/; cp ud/tex/mursten.webp ud/tex/beton*.webp ud/gade.webp $D/t/
python3 -c "import sys; from PIL import Image; Image.open('ud/tex/mursten-n.webp').convert('RGB').save(sys.argv[1]+'/mursten-n.webp',quality=74,method=6)" $D/t
