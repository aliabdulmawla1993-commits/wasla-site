#!/bin/bash
# sidste runde på den færdige udgave: servere 8102-8104 = samlet, 8106 = ny
cd /home/claude/proev; rm -f /tmp/res/FULD; M=/home/claude/samlet
k(){ n=$1;shift; s=$(date +%s); timeout 900 xvfb-run -a -s "-screen 0 1400x1000x24" "$@" > /tmp/res/f_$n.txt 2>&1; echo "$n rc=$? $(( $(date +%s)-s ))s | $(tail -1 /tmp/res/f_$n.txt | cut -c1-500)" >> /tmp/res/FULD; }
k senlisteda node senliste.mjs 8104 da
k senlistear node senliste.mjs 8104 ar
k straksda node straks.mjs 8104 da
k straksku node straks.mjs 8104 ku
k tilbageda node tilbage.mjs 8104 da
k tilbagear node tilbage.mjs 8104 ar
k oversaeten node oversaet.mjs 8104 en
k oversaetar node oversaet.mjs 8104 ar
k oversaettr node oversaet.mjs 8104 tr
k laase node laase.mjs 8104
k tryk node tryk.mjs $M samlet
k graense node graense.mjs $M samlet
k surafold node surafold.mjs 8104
k langsomt node langsomt.mjs 8104 da
k offline4 node offline4.mjs
k faelde node faelde.mjs 8104
k del node del.mjs 8104
k delside node delside.mjs 8104
k delfejl node delfejl.mjs 8104
k pile node pile.mjs 8104
k skift node skift.mjs 8104
k adresse node adresse.mjs 8104
k tast5da node tast5.mjs 8104 da
k tast5ar node tast5.mjs 8104 ar
k tast5ku node tast5.mjs 8104 ku
k nyspil node nyspil.mjs 8104
k fokus node fokus.mjs 8104
k axe node axe.mjs 8104 da,ar
k sider node sider.mjs
k spil13da node spil13.mjs 8104 da
k spil13ar node spil13.mjs 8104 ar
k spil13ku node spil13.mjs 8104 ku
k knapper node knapper.mjs
k resten node resten.mjs
k vagt node vagt.mjs $M samlet
k uden3d node uden3d.mjs $M samlet
k gammel_iphone node gammel_iphone.mjs
k stjerner node stjerner.mjs 8104
k fb node fb.mjs
k dua node dua.mjs 8104
k smaa node smaa.mjs 8104
k udenphp node udenphp.mjs
k sura node sura.mjs $M samlet
k tekster node tekster.mjs 8104 ar
echo FAERDIG >> /tmp/res/FULD
