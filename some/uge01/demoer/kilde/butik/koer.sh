#!/bin/bash
# koer.sh: optager villaen i fire stykker, det ene efter det andet
cd /home/claude/w/reelb; mkdir -p dele
for q in "0 208 a" "208 338 b" "338 470 c" "470 598 d"; do set -- $q; [ -s dele/$3.mp4 ] && continue; SK=2 node film.mjs klip $1 $2 dele/$3.mp4 >dele/$3.log 2>&1; done; echo slut >dele/slut
