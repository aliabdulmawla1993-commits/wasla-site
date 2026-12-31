#!/bin/bash
cd /home/claude/proev; M=$1; rm -f /tmp/res/SIDST
k(){ n=$1;shift; s=$(date +%s); timeout 900 xvfb-run -a -s "-screen 0 1400x1000x24" node "$@" > /tmp/res/s_$n.txt 2>&1; echo "$n rc=$? $(( $(date +%s)-s ))s | $(tail -1 /tmp/res/s_$n.txt | cut -c1-300)" >> /tmp/res/SIDST; }
k fokus fokus.mjs 8104
k smaa smaa.mjs 8104
k offline4 offline4.mjs
k knapper knapper.mjs
k resten resten.mjs
k sider sider.mjs
echo FAERDIG >> /tmp/res/SIDST
