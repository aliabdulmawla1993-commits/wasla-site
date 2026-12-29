#!/bin/bash
# klar.sh ind.mp4 ud.mp4: mindre fil til Facebook og Instagram, lyden røres ikke
ffmpeg -y -loglevel error -i "$1" -map 0:v -map 0:a -c:v libx264 -crf 20 -preset slow -maxrate 12M -bufsize 24M -profile:v high -level 4.2 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -g 60 -c:a copy -movflags +faststart "${2%.mp4}.del.mp4" && mv "${2%.mp4}.del.mp4" "$2"; ls -la "$2" | awk '{print $5,$9}'
