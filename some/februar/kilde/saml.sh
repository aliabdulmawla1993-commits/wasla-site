#!/bin/bash
# saml.sh <navn> <ud.mp4> [ny]: billede + lyd. ny = komprimér billedet igen (til film med korn)
cd /home/claude/w/feb; V="-c:v copy"; [ "$3" = ny ] && V="-c:v libx264 -preset slow -crf 21 -maxrate 11M -bufsize 18M -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709"
/usr/bin/ffmpeg -v error -y -i pr/$1_raa.mp4 -i $1/lyd.wav -map 0:v -map 1:a $V -c:a aac -b:a 320k -cutoff 18000 -ar 48000 -movflags +faststart "$2"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,duration -of csv=p=0 "$2"; ffmpeg -v info -nostats -i "$2" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2; ls -la "$2" | awk '{print $5}'
