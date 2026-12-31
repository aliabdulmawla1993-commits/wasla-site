#!/bin/bash
# Bygger villaerne i Ferievillaen (cases/ferie-3d.html) og lægger dem i media/ferie. Kræver det samme som tools/taarn/byg.sh og mappen lib/ derfra.
#   ./byg.sh          fuld kvalitet (ca. 20 min på 2 kerner)
#   ./byg.sh 12 40    hurtig prøve (ca. 1 min pr. villa)
set -e; cd "$(dirname "$0")"; A=${1:-240}; B=${2:-600}; D=../../media/ferie; mkdir -p ud/tex $D/t $D/v; [ -e lib ] || ln -s ../taarn/lib lib
[ -f bag ] || g++ -O3 -march=native -ffast-math -fopenmp -std=c++17 bag.cpp -o bag -Llib -lembree4 -l:$(cd lib; ls libtbb-*.so.* | head -1) -Wl,-rpath,'$ORIGIN/lib'
cp ../../media/taarn/t/*.webp ud/tex/; python3 tekstur_v.py
for k in s l h; do python3 saml_v.py $k $A $B; node ../taarn/pak.mjs ud/$k ud/$k.bin 0.0012; cp ud/$k.bin ud/$k-l?.webp ud/$k-t.webp $D/v/; done
python3 - $D/t <<'E'
import sys; from PIL import Image
for n in 'planke terrasse panel straa flet jute'.split():                      # struktur i halv størrelse, undtagen stråtaget, som ses helt tæt på
    Image.open(f'ud/tex/{n}.webp').convert('RGB').save(f'{sys.argv[1]}/{n}.webp',quality=80,method=6); i=Image.open(f'ud/tex/{n}-n.webp').convert('RGB')
    (i if n=='straa' else i.resize((512,512),Image.LANCZOS)).save(f'{sys.argv[1]}/{n}-n.webp',quality=75 if n=='straa' else 86,method=6)
E
echo "Husk at hæve V i cases/ferie-villa.js, så browserne henter de nye filer."
