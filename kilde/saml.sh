#!/bin/bash
# saml.sh <ud.mp4>: billede og lyd. Billedet komprimeres, for filten har fine haar
cd "$(dirname "$0")"; ffmpeg -v error -y -i pr/hund_raa.mp4 -i lyd.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 21 -maxrate 12M -bufsize 20M -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 320k -ar 48000 -movflags +faststart -t 18 "$1"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,duration -of csv=p=0 "$1"; ffmpeg -v info -nostats -i "$1" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2; ls -la "$1" | awk '{print $5}'
