#!/bin/bash
# koer.sh: optager villaen i fire stykker, det ene efter det andet
cd /home/claude/w/reelv; mkdir -p dele
for q in "0 118 a" "118 282 b" "282 440 c" "440 588 d"; do set -- $q; [ -s dele/$3.mp4 ] && continue; SK=2 node film.mjs klip $1 $2 dele/$3.mp4 >dele/$3.log 2>&1; done; echo slut >dele/slut
