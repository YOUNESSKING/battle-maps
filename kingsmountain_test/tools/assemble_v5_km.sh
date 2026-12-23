#!/bin/bash
# V5 "the mix": our painted overview with the V3 staging (renders_v5, v5/src/index.tpl.html) + V1's Style W film for the dive and the battle.
#   0.00- 9.50 s  overview composition (renders_v5/v5_0-10.5.mp4)          15-frame dissolve into the dive while the camera pushes in
#   9.50-77.30 s  V1 film, frames untouched (cloud dive from 9.5 s, landing 11.8 s, the battle scenes s1-s4)
#  77.30-77.97 s  the rise: V1's dive frames 11.7 -> 9.7 s backwards at 3x (enlarged 1.25x from the bottom right, so the dive's own plate is off screen)
#  77.63-121.5 s  overview composition (renders_v5/v5_77-121.5.mp4), 10-frame dissolve out of the clouds
# usage: bash tools/assemble_v5_km.sh   -> build/KingsMountain_V5_mix.mp4 (+ qa_gates)
set -e; cd /home/user/battle-maps/kingsmountain_test
A=renders_v5/v5_0-10.5.mp4; C=renders_v5/v5_77-121.5.mp4; V=build/KingsMountain_V1_ours.mp4; N="fps=30,format=yuv420p,settb=AVTB,setsar=1"
ffmpeg -v error -y -i $A -i $V -i $C -filter_complex "
[0:v]trim=0:10.0,setpts=PTS-STARTPTS,$N[a];
[1:v]trim=9.5:77.5,setpts=PTS-STARTPTS,$N[v];
[1:v]trim=9.7:11.7,setpts=PTS-STARTPTS,reverse,setpts=PTS/3,scale=2400:1350:flags=lanczos,crop=1920:1080:480:270,$N[r];
[2:v]trim=start=0.63333,setpts=PTS-STARTPTS,$N[c];
[a][v]xfade=transition=fade:duration=0.5:offset=9.5[x1];
[x1][r]xfade=transition=fade:duration=0.2:offset=77.3[x2];
[x2][c]xfade=transition=fade:duration=0.33333:offset=77.63333[x3]" -map "[x3]" -c:v libx264 -preset medium -crf 15 -pix_fmt yuv420p -r 30 -an build/v5_video.mp4
python3 tools/mix_v5_km.py
ffmpeg -v error -y -i build/v5_video.mp4 -i build/v5_audio.wav -c:v copy -c:a aac -b:a 256k -movflags +faststart build/KingsMountain_V5_mix.mp4
ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames,duration -of csv=p=0 build/KingsMountain_V5_mix.mp4
python3 ../tools/doc_kit/qa_gates.py build/KingsMountain_V5_mix.mp4 | tail -4
