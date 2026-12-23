#!/bin/bash
# Battle 29 pilot: c1 (spliced opening) + c2 + c3 = 0-71.08 s, frame-exact, the locked film mix over that window.
set -e; cd /home/user/battle-maps/geronimo; R=renders_full
declare -A S=( [c1_open]="0 18.46" [c2]="18.46 50.79" [c3]="50.79 71.08" )
: > build/pilot_list.txt
for s in c1_open c2 c3; do set -- ${S[$s]}; n=$(python3 -c "print(round($2*30)-round($1*30))")
  ffmpeg -v error -y -i $R/$s.mp4 -frames:v $n -an -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p build/pilot_$s.mp4; echo "file 'pilot_$s.mp4'" >> build/pilot_list.txt; done
ffmpeg -v error -y -f concat -safe 0 -i build/pilot_list.txt -c copy build/pilot_video.mp4
WIN=0-71.08 python3 tools/make_film_audio.py build/pilot_audio.wav > build/pilot_audio.log 2>&1
ffmpeg -v error -y -i build/pilot_video.mp4 -i build/pilot_audio.wav -c:v copy -c:a aac -b:a 256k -shortest build/pilot.mp4
ls -la build/pilot.mp4
