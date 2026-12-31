#!/bin/bash
# film + lyd -> media/bio/film
cd /home/claude/w/trailer; D=/home/claude/demoer/media/bio/film
for n in "$@"; do ffmpeg -y -loglevel error -i klip/$n.mp4 -i lyd/$n.wav -map 0:v -map 1:a -vf "hqdn3d=1.2:1.2:3:3" -c:v libx264 -profile:v high -level 3.1 -crf ${CRF:-27} -preset veryslow -tune film -g 48 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 96k -ar 48000 -shortest -movflags +faststart $D/$n.mp4 && ls -la $D/$n.mp4 | awk '{print $5,$9}'; done
