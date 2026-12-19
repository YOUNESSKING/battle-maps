#!/bin/bash
# Pilot (hook-a opening + hook-c + hook-d + hook-b): frame-exact concat (each scene cut to round(end*30)-round(start*30) frames), the locked film
# mix over WIN 0-82.05 (make_film_audio.py), mux -> build/pilot.mp4. usage: bash tools/make_pilot.sh
set -e; cd /home/user/battle-maps/littlebighorn; R=renders_pilot
declare -A S=( [hook-a_open]="0 13.81" [hook-c]="13.81 31.32" [hook-d]="31.32 57.33" [hook-b]="57.33 82.05" )
: > build/pilot_list.txt
for s in hook-a_open hook-c hook-d hook-b; do set -- ${S[$s]}; n=$(python3 -c "print(round($2*30)-round($1*30))")
  ffmpeg -v error -y -i $R/$s.mp4 -frames:v $n -an -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p build/pilot_$s.mp4; echo "file 'pilot_$s.mp4'" >> build/pilot_list.txt; done
ffmpeg -v error -y -f concat -safe 0 -i build/pilot_list.txt -c copy build/pilot_video.mp4
WIN=0-82.05 python3 tools/make_film_audio.py build/pilot_audio.wav > build/pilot_audio.log 2>&1
ffmpeg -v error -y -i build/pilot_video.mp4 -i build/pilot_audio.wav -c:v copy -c:a aac -b:a 256k -shortest build/pilot.mp4
ls -la build/pilot.mp4
