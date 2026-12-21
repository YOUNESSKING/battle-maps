#!/bin/bash
# Buford pilot: the whole hook (opening dive + hook-c volleys + hook-d + hook-b) 0-84.76 s, then m3g (the cannon, 599.92-620.87 s),
# frame-exact cuts, the locked film mix per window (make_film_audio.py WIN), concat -> build/pilot.mp4. usage: bash tools/make_pilot_bf.sh
set -e; cd /home/user/battle-maps/buford; R=renders_full
declare -A S=( [hook-a_open]="0 9.47" [hook-c]="9.47 37.17" [hook-d]="37.17 58.06" [hook-b]="58.06 84.76" [m3g]="599.92 620.87" )
: > build/pilot_list.txt
for s in hook-a_open hook-c hook-d hook-b m3g; do set -- ${S[$s]}; n=$(python3 -c "print(round($2*30)-round($1*30))")
  ffmpeg -v error -y -i $R/$s.mp4 -frames:v $n -an -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -r 30 build/pilot_$s.mp4; echo "file 'pilot_$s.mp4'" >> build/pilot_list.txt; done
ffmpeg -v error -y -f concat -safe 0 -i build/pilot_list.txt -c copy build/pilot_video.mp4
WIN=0-84.76 python3 tools/make_film_audio.py build/pilot_audio1.wav > build/pilot_audio.log 2>&1
WIN=599.92-620.87 python3 tools/make_film_audio.py build/pilot_audio2.wav >> build/pilot_audio.log 2>&1
ffmpeg -v error -y -i build/pilot_audio1.wav -i build/pilot_audio2.wav -filter_complex "[0][1]concat=n=2:v=0:a=1" build/pilot_audio.wav
ffmpeg -v error -y -i build/pilot_video.mp4 -i build/pilot_audio.wav -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart build/pilot.mp4
ls -la build/pilot.mp4
