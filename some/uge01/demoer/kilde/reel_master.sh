#!/bin/bash
# reel_master.sh mappe: raa.wav -> lyd.wav, -14 LUFS, spids højst -1 dB
cd "$1" || exit 1
m(){ ffmpeg -hide_banner -nostats -i "$1" -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "^ +(I|LRA|Peak):" | tr -s ' ' | tr '\n' ' '; echo; }
I=$(ffmpeg -hide_banner -nostats -i raa.wav -af ebur128=framelog=quiet -f null - 2>&1 | grep -E "^ +I:" | awk '{print $2}'); g=$(python3 -c "print(-13.6-($I))"); echo "rå $I, løft $g dB"
ffmpeg -y -loglevel error -i raa.wav -af "volume=${g}dB,aresample=192000,alimiter=limit=0.84:attack=3:release=70:level=false,aresample=48000" -c:a pcm_s24le lyd.wav; m lyd.wav
