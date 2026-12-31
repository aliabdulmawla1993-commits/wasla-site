#!/bin/bash
# kort runde på en udgave, hvor kun få linjer er ændret siden den fulde runde: kortrunde3.sh <port> <resultatfil> ; to spor ad gangen
cd /home/claude/proev; P=$1; R=$2; rm -f $R
k(){ n=$1;shift; s=$(date +%s); timeout 900 xvfb-run -a -s "-screen 0 1400x1000x24" "$@" > /tmp/res/k_$n.txt 2>&1; echo "$n rc=$? $(( $(date +%s)-s ))s | $(tail -1 /tmp/res/k_$n.txt | cut -c1-300)" >> $R; }
a(){ k straksda node straks.mjs $P da; k oversaeten node oversaet.mjs $P en; k oversaetar node oversaet.mjs $P ar; k oversaettr node oversaet.mjs $P tr; k tilbageda node tilbage.mjs $P da; k tilbagear node tilbage.mjs $P ar; k adresse node adresse.mjs $P; }
b(){ k straksku node straks.mjs $P ku; k del node del.mjs $P; k axe node axe.mjs $P da,ar; k laase node laase.mjs $P; k skift node skift.mjs $P; k tekster node tekster.mjs $P ar; k langsomt node langsomt.mjs $P da; k faelde node faelde.mjs $P; k pile node pile.mjs $P; }
a & b & wait; echo FAERDIG >> $R
