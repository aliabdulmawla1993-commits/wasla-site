#!/bin/bash
cd /home/claude/proev; rm -f /tmp/res/SLUT
k(){ n=$1;shift; s=$(date +%s); timeout 1200 xvfb-run -a -s "-screen 0 1400x1000x24" node "$@" > /tmp/res/z_$n.txt 2>&1; echo "$n rc=$? $(( $(date +%s)-s ))s | $(tail -1 /tmp/res/z_$n.txt | cut -c1-300)" >> /tmp/res/SLUT; }
k axe axe.mjs 8104 da,ar
k spil13ar spil13.mjs 8104 ar
k spil13ku spil13.mjs 8104 ku
k dhikr8 dhikr8.mjs 8104 da
k dhikr8ar dhikr8.mjs 8104 ar 1,3,5,6
k sprogdansk dansk.mjs
k sider sider.mjs
echo FAERDIG >> /tmp/res/SLUT
