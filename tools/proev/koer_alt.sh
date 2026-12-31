#!/bin/bash
# hele prøven i rækkefølge på én mappe; serverne 8102-8104 kører i forvejen
cd /home/claude/proev; M=$1
k(){ n=$1;shift; s=$(date +%s); timeout 900 xvfb-run -a -s "-screen 0 1400x1000x24" node "$@" > /tmp/res/$n.txt 2>&1; echo "$n rc=$? $(( $(date +%s)-s ))s | $(tail -1 /tmp/res/$n.txt | cut -c1-400)" >> /tmp/res/SAMLET; }
k offline4 offline4.mjs
k stjerner stjerner.mjs 8104
k knapper knapper.mjs
k resten resten.mjs
k vagt vagt.mjs $M samlet
k tryk tryk.mjs $M samlet
k graense graense.mjs $M samlet
k uden3d uden3d.mjs $M samlet
k fb fb.mjs
k gammel_iphone gammel_iphone.mjs
k vejled vejled.mjs
k dansk dansk.mjs
k ny ny.mjs
k sider sider.mjs
k udenphp udenphp.mjs
k spor spor.mjs
k sura sura.mjs $M samlet
k dua dua.mjs 8104
k smaa smaa.mjs 8104
k sprogdansk dansk.mjs
echo FAERDIG >> /tmp/res/SAMLET
