#!/bin/bash
cd /home/claude/proev; rm -f /tmp/res/TJEK
k(){ n=$1;shift; s=$(date +%s); timeout 900 xvfb-run -a -s "-screen 0 1400x1000x24" node "$@" > /tmp/res/t_$n.txt 2>&1; echo "$n rc=$? $(( $(date +%s)-s ))s | $(tail -1 /tmp/res/t_$n.txt | cut -c1-300)" >> /tmp/res/TJEK; }
k gammel_iphone gammel_iphone.mjs
k vejled vejled.mjs
k attr attr.mjs 8104
k lys dhikr8.mjs 8104 da 6
k offline4 offline4.mjs
k sider sider.mjs
k axe axe.mjs 8104 da,ar
k knapper knapper.mjs
k resten resten.mjs
k fokus fokus.mjs 8104
k dua dua.mjs 8104
echo FAERDIG >> /tmp/res/TJEK
