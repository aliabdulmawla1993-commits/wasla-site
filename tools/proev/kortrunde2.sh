#!/bin/bash
# en kortere runde på en udgave med få ændringer: kortrunde2.sh <port> <fil>
cd /home/claude/proev; P=$1; R=$2; rm -f $R
k(){ n=$1;shift; s=$(date +%s); timeout 900 xvfb-run -a -s "-screen 0 1400x1000x24" "$@" > /tmp/res/k_$n.txt 2>&1; echo "$n rc=$? $(( $(date +%s)-s ))s | $(tail -1 /tmp/res/k_$n.txt | cut -c1-300)" >> $R; }
k oversaeten node oversaet.mjs $P en & k straksda node straks.mjs $P da; wait
k oversaetar node oversaet.mjs $P ar; k oversaettr node oversaet.mjs $P tr
k tilbageda node tilbage.mjs $P da; k tilbagear node tilbage.mjs $P ar
k senliste node senliste.mjs $P da; k delfejl node delfejl.mjs $P; k delside node delside.mjs $P
k nyspil node nyspil.mjs $P; k laase node laase.mjs $P; k langsomt node langsomt.mjs $P da
k spil13da node spil13.mjs $P da; k spil13ar node spil13.mjs $P ar; k spil13ku node spil13.mjs $P ku
k fokus node fokus.mjs $P; k axe node axe.mjs $P da,ar
echo FAERDIG >> $R
