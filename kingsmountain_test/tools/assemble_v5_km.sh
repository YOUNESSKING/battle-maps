#!/bin/bash
# V5 "the mix": V3's desk staging with OUR painted overview map as the sheet (renders_v5/v5_*.mp4, v5/src/index.tpl.html) + the Style W
# dive and battle. The battle scenes are V1's scenes with the ONE unit setting applied (units.json, tools/apply_units_km.py -> scenes_v5/).
#   0.00- 9.50 s  desk overview (renders_v5/v5_0-10.5.mp4)                15-frame dissolve into the dive while the camera pushes in
#   9.50-11.80 s  V1's cloud dive, frames untouched (landing 11.8 s)
#  11.80-77.30 s  the battle: renders_v5/s1 (from its frame 324) + s2 + s3 + s4, on V1's film frame numbers (s1 = film - 30 frames, s2 from 629, s3 1366, s4 1811)
#  77.30-77.97 s  the rise: V1's dive frames 11.7 -> 9.7 s backwards at 3x (enlarged 1.25x from the bottom right, so the dive's own plate is off screen)
#  77.63-121.5 s  desk overview (renders_v5/v5_77-121.5.mp4), 10-frame dissolve out of the clouds
# usage: bash tools/assemble_v5_km.sh   -> build/KingsMountain_V5_mix.mp4 (+ qa_gates)
set -e; cd /home/user/battle-maps/kingsmountain_test
A=renders_v5/v5_0-10.5.mp4; C=renders_v5/v5_77-121.5.mp4; V=build/KingsMountain_V1_ours.mp4; R=renders_v5; N="fps=30,format=yuv420p,settb=AVTB,setsar=1"
ffmpeg -v error -y -i $V -i $R/s1.mp4 -i $R/s2.mp4 -i $R/s3.mp4 -i $R/s4.mp4 -filter_complex "
[0:v]trim=end_frame=354,setpts=PTS-STARTPTS,$N[d];
[1:v]trim=start_frame=324:end_frame=599,setpts=PTS-STARTPTS,$N[s1];
[2:v]trim=end_frame=737,setpts=PTS-STARTPTS,$N[s2];
[3:v]trim=end_frame=445,setpts=PTS-STARTPTS,$N[s3];
[4:v]trim=end_frame=517,setpts=PTS-STARTPTS,$N[s4];
[d][s1][s2][s3][s4]concat=n=5:v=1:a=0[b]" -map "[b]" -c:v libx264 -preset medium -crf 13 -pix_fmt yuv420p -r 30 -an build/v5_battle.mp4
echo "battle frames (want 2328): $(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 build/v5_battle.mp4)"
ffmpeg -v error -y -i $A -i build/v5_battle.mp4 -i $C -i $V -filter_complex "
[0:v]trim=0:10.0,setpts=PTS-STARTPTS,$N[a];
[1:v]trim=9.5:77.5,setpts=PTS-STARTPTS,$N[v];
[3:v]trim=9.7:11.7,setpts=PTS-STARTPTS,reverse,setpts=PTS/3,scale=2400:1350:flags=lanczos,crop=1920:1080:480:270,$N[r];
[2:v]trim=start=0.63333,setpts=PTS-STARTPTS,$N[c];
[a][v]xfade=transition=fade:duration=0.5:offset=9.5[x1];
[x1][r]xfade=transition=fade:duration=0.2:offset=77.3[x2];
[x2][c]xfade=transition=fade:duration=0.33333:offset=77.63333[x3]" -map "[x3]" -c:v libx264 -preset medium -crf 15 -pix_fmt yuv420p -r 30 -an build/v5_video.mp4
python3 tools/mix_v5_km.py
ffmpeg -v error -y -i build/v5_video.mp4 -i build/v5_audio.wav -c:v copy -c:a aac -b:a 256k -movflags +faststart build/KingsMountain_V5_mix.mp4
ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames,duration -of csv=p=0 build/KingsMountain_V5_mix.mp4
python3 ../tools/doc_kit/qa_gates.py build/KingsMountain_V5_mix.mp4 | tail -4
