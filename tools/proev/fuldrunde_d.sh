#!/bin/bash
# den fulde runde i to spor, der ikke deler server eller browser: servere 8102, 8104 og 8105 = samlet, 8103 = uden php. fuldrunde_d.sh [data til laesetest] [resultatfil]
cd /home/claude/proev; R=${2:-/tmp/res/FULD}; rm -f $R; M=/home/claude/samlet; D=${1:-/tmp/laes/data3.json}
k(){ n=$1;shift; s=$(date +%s); timeout 900 xvfb-run -a -s "-screen 0 1400x1000x24" "$@" > /tmp/res/f_$n.txt 2>&1; echo "$n rc=$? $(( $(date +%s)-s ))s | $(tail -1 /tmp/res/f_$n.txt | cut -c1-400)" >> $R; }
a(){ P=8104
k straksda node straks.mjs $P da; k tilbageda node tilbage.mjs $P da; k oversaeten node oversaet.mjs $P en; k oversaettr node oversaet.mjs $P tr; k laase node laase.mjs $P; k offline4 node offline4.mjs; k del node del.mjs $P; k adresse node adresse.mjs $P
k tast5da node tast5.mjs $P da; k nyspil node nyspil.mjs $P; k axe node axe.mjs $P da,ar; k sider node sider.mjs; k spil13da node spil13.mjs $P da; k spil13ku node spil13.mjs $P ku; k gammel_iphone node gammel_iphone.mjs; k stjerner node stjerner.mjs $P; k fb node fb.mjs; k smaa node smaa.mjs $P; k tekster node tekster.mjs $P ar; }
b(){ P=8105; export CDP_PLUS=1000
k straksku node straks.mjs $P ku; k tilbagear node tilbage.mjs $P ar; k oversaetar node oversaet.mjs $P ar; k tryk node tryk.mjs $M samlet; k graense node graense.mjs $M samlet; k surafold node surafold.mjs $P; k langsomt node langsomt.mjs $P da; k faelde node faelde.mjs $P; k pile node pile.mjs $P; k skift node skift.mjs $P
k tast5ar node tast5.mjs $P ar; k tast5ku node tast5.mjs $P ku; k fokus node fokus.mjs $P; k spil13ar node spil13.mjs $P ar; k knapper node knapper.mjs; k resten node resten.mjs; k vagt node vagt.mjs $M samlet; k uden3d node uden3d.mjs $M samlet; k dua node dua.mjs $P; k udenphp node udenphp.mjs; k sura node sura.mjs $M samlet
k laesetest node laesetest.mjs $P $D $M; k stedsprog node stedsprog.mjs $P; }
a & b & wait; echo FAERDIG >> $R
