#!/bin/bash
# saml.sh mappe ud.mp4: delene a-d lægges sammen uden ny omkodning, og lyden lægges på
cd "$1" || exit 1; for f in a b c d; do echo "file 'dele/$f.mp4'"; done > liste.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i liste.txt -i lyd.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart ud.del.mp4 && mv ud.del.mp4 "$2"
ls -la "$2" | awk '{print $5,$9}'; ffprobe -v error -count_packets -show_entries stream=codec_name,profile,width,height,r_frame_rate,nb_read_packets,duration,pix_fmt,sample_rate -of csv=p=0 "$2"
