#!/bin/bash
# true-peak limiter on the audio (video stream-copied), as Buford #28 queue_r5.sh; then the 720p preview from the limited master
set -e; cd /home/user/battle-maps/geronimo
mv build/geronimo.mp4 build/geronimo_prelim.mp4
ffmpeg -v error -y -i build/geronimo_prelim.mp4 -map 0:v -map 0:a -c:v copy -af "aresample=192000,alimiter=limit=0.72:attack=1:release=80:level=false,aresample=48000" -c:a aac -b:a 256k -movflags +faststart build/geronimo.mp4
ffmpeg -v error -y -i build/geronimo.mp4 -vf scale=1280:720 -c:v libx264 -preset medium -crf 23 -c:a copy -movflags +faststart build/geronimo-720p.mp4
rm -f build/geronimo_prelim.mp4
ffmpeg -i build/geronimo.mp4 -af ebur128=peak=true -vn -f null - 2>&1 | grep -E " I:|Peak:" | tail -2
