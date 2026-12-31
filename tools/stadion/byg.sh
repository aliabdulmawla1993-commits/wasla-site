#!/bin/bash
# Bygger stadion (cases/stadion.html) fra bunden og lægger filerne i media/stadion.
#   ./byg.sh        fuld kvalitet (ca. 4 min på 2 kerner)
# Kræver: python3 med numpy, opencv-python-headless og scikit-image, g++, node med meshoptimizer,
# samt libembree4 og libtbb (ligger i embreex-pakken) og libOpenImageDenoise 1.4 i mappen lib/. Se ../taarn/byg.sh.
set -e; cd "$(dirname "$0")"; D=../../media/stadion; mkdir -p ud $D
[ -f bag_st ] || g++ -O3 -march=native -ffast-math -fopenmp -std=c++17 bag_st.cpp -o bag_st -Llib -lembree4 -l:$(cd lib; ls libtbb-*.so.* | head -1) -Wl,-rpath,'$ORIGIN/lib'
python3 skaal.py 150 1024            # skålens og banens lys i tre lag: himmel, sol, projektører
python3 trae.py                      # træerne på pladsen
python3 mennesker.py fans net spiller # tilskuere (billeder og 3D) og spilleren med knogler
node pak_folk.mjs                    # alle figurer i én fil
cp ud/skaal-l?.webp ud/bane-l?.webp ud/jord-l?.webp ud/skaal.json ud/fan-a.webp ud/fan-b.webp ud/trae.webp ud/folk.bin $D/
python3 side/saml.py                 # siden samles af side/krop.html, side/css.txt og side/js.txt
echo "Husk at hæve V i cases/stadion-3d.js, hvis filerne i media/stadion er ændret."
