#!/bin/bash
# full r3 fix (critic A #1): m1c gold road re-render, then the final rebuild + limiter + 720p
cd /home/user/battle-maps/buford
bash tools/render_local.sh renders_full m1c
bash tools/finalize_bf.sh && echo "FINALIZE OK"
mv build/buford.mp4 build/buford_prelim.mp4 && ffmpeg -v error -y -i build/buford_prelim.mp4 -map 0:v -map 0:a -c:v copy -af "aresample=192000,alimiter=limit=0.72:attack=1:release=80:level=false,aresample=48000" -c:a aac -b:a 256k -movflags +faststart build/buford.mp4 && \
ffmpeg -v error -y -i build/buford.mp4 -vf scale=1280:720 -c:v libx264 -preset medium -crf 23 -c:a copy -movflags +faststart build/buford-720p.mp4 && echo "LIMITER+720 OK"
echo "QUEUE R5 DONE"
