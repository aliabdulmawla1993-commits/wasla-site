#!/bin/bash
# Bygger gæsterne til media/gaester. Folk i sweater (clara og resten) er bygget med GROV=2.2, for dem ser man på tæt hold.   ./gaester.sh 1.0 anna,bella,...   (kræver det samme som figurerne: python3 med numpy og scikit-image, node med meshoptimizer og gltf-transform)
set -e; cd "$(dirname "$0")"; mkdir -p ud; L=${2:-anna,bella,maja,sofie,malik,oskar,emil,tjener,noor,clara,david,leo,ida,vera,amal,bo,jens}
for n in ${L//,/ }; do python3 gaest.py ud/$n $n ${1:-1.0} | tail -1; SAML=1 GROV=${GROV:-3.4} node pak.mjs ud/$n ud/$n.glb 2>&1 | grep "KB"; cp ud/$n.glb ../../media/gaester/$n.glb; done
