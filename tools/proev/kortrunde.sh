#!/bin/bash
# den korte runde efter små ændringer i tekster og sprog. Servere 8102-8104 = samlet
cd /home/claude/proev; rm -f /tmp/res/KORT; M=/home/claude/samlet
k(){ n=$1;shift; s=$(date +%s); timeout 900 xvfb-run -a -s "-screen 0 1400x1000x24" "$@" > /tmp/res/k_$n.txt 2>&1; echo "$n rc=$? $(( $(date +%s)-s ))s | $(tail -1 /tmp/res/k_$n.txt | cut -c1-400)" >> /tmp/res/KORT; }
k resten node resten.mjs
k skift node skift.mjs 8104
k adresse node adresse.mjs 8104
k tilbageda node tilbage.mjs 8104 da
k tilbagear node tilbage.mjs 8104 ar
k straks node straks.mjs 8104 da
k surafold node surafold.mjs 8104
k offline4 node offline4.mjs
k del node del.mjs 8104
k delside node delside.mjs 8104
k delfejl node delfejl.mjs 8104
k axe node axe.mjs 8104 da,ar
k sider node sider.mjs
k stjerner node stjerner.mjs 8104
k knapper node knapper.mjs
k smaa node smaa.mjs 8104
k dua node dua.mjs 8104
k fb node fb.mjs
k fokus node fokus.mjs 8104
k tryk node tryk.mjs $M samlet
k graense node graense.mjs $M samlet
k nyspil node nyspil.mjs 8104
k tekster node tekster.mjs 8104 ar
echo FAERDIG >> /tmp/res/KORT
