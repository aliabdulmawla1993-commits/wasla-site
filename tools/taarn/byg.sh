#!/bin/bash
# Bygger Vesterlys (cases/bolig-3d.html) fra bunden og lægger filerne i media/taarn.
#   ./byg.sh          fuld kvalitet (ca. 20 min på 2 kerner)
#   ./byg.sh 12 48    hurtig prøve (ca. 4 min)
# Kræver: python3 med numpy, opencv-python-headless, shapely, mapbox_earcut og embreex, g++, node med meshoptimizer,
# samt libembree4, libtbb (ligger i embreex-pakken) og libOpenImageDenoise 1.4 i mappen lib/.
set -e; cd "$(dirname "$0")"; A=${1:-96}; B=${2:-256}; D=../../media/taarn; mkdir -p ud/tex $D/t
[ -f bag ] || g++ -O3 -march=native -ffast-math -fopenmp -std=c++17 bag.cpp -o bag -Llib -lembree4 -l:$(cd lib; ls libtbb-*.so.* | head -1) -Wl,-rpath,'$ORIGIN/lib'
python3 tekstur.py; python3 kunst.py; python3 gangtjek.py          # materialer, billeder, og at alle rum kan nås
for n in p e; do python3 saml.py $n $A $B; node pak.mjs ud/$n ud/$n.bin 0.0012; done
MAAL=8000 node pak.mjs ud/e-lod ud/e-lod.bin; MAAL=11000 node pak.mjs ud/p-lod ud/p-lod.bin
cp ud/tex/*.webp $D/t/; cp ud/?.bin ud/?-lod.bin ud/?-l?.webp ud/?-a?.webp ud/?-t.webp $D/
grep -o '"skK": \[[^]]*\]' ud/e.json ud/p.json                     # skal passe med SKE og SKP i cases/bolig-3d-verden.js
echo "Husk at hæve V i cases/bolig-3d-model.js, så browserne henter de nye filer."
