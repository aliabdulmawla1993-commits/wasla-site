#!/bin/bash
cd /home/claude/proev; M=$1; rm -f /tmp/res/KORT
k(){ n=$1;shift; s=$(date +%s); timeout 900 xvfb-run -a -s "-screen 0 1400x1000x24" node "$@" > /tmp/res/k_$n.txt 2>&1; echo "$n rc=$? $(( $(date +%s)-s ))s | $(tail -1 /tmp/res/k_$n.txt | cut -c1-300)" >> /tmp/res/KORT; }
k offline4 offline4.mjs
k smaa smaa.mjs 8104
k dua dua.mjs 8104
k sider sider.mjs
k dansk dansk.mjs
k knapper knapper.mjs
k tryk tryk.mjs $M slut
k spil spil13.mjs 8104 ar
echo FAERDIG >> /tmp/res/KORT
