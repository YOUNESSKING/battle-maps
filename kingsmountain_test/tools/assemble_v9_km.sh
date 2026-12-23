#!/bin/bash
# V9 = V8 with two changes (owner on V8: "it lacks sound effect at the beginning and the transition from the globe to the maps should be a dive").
#   0.00- 5.50 s  kit ORBIT title as V8 (1780 at 1.02 s, THE CAROLINAS 2.28 s, THE AMERICAN SOUTH 5.24 s)
#   5.50- 7.20 s  THE DIVE (build/v9_dive1.mp4, tools/make_open_v9_km.py): drop toward the ring on the Carolinas, through our cloud, out on our map
#   7.20- 9.47 s  our composition on the 3D desk plate (frames 216-283 of renders_v5/v5_0-10.5.mp4, V8=1 build)
#   9.47-10.50 s  ONE camera move to the kit desk shot's first frame (build/v9_move2.mp4), no dissolve between two framings
#  10.50-17.00 s  kit desk shot as V8
#  17.00-18.47 s  push-in on the pin + our cloud (build/v9_dive2a.mp4), dissolving 18.33-18.47 s into V1's dive from its frame 325:
#                 V1's 18 near-white frames inside the cloud are skipped (owner: no white flash)
#  18.33 s on     V1 dive frames 325-353, the battle from 19.30 s, rise, desk parts: as V8 (see assemble_v8_km.sh)
#  77.30-77.97 s  the rise: V1's dive reversed at 1.95x WITHOUT its white inside (its frames 351-325, then 305-294), dissolving into the desk
# The first four pieces are cut together frame to frame (they are continuous pictures), 315 frames = 10.5 s, so every later time is V8's.
# Sound: tools/mix_v9_km.py (V8's mix + Epidemic Sound effects on the opening).
# usage: python3 tools/make_open_v9_km.py && bash tools/assemble_v9_km.sh -> build/KingsMountain_V9_kit.mp4 (+ qa_gates). PRIVATE: never commit the result.
set -e; cd /home/user/battle-maps/kingsmountain_test
KW=${KW:-/home/user/kits/first-light/work_kingsmountain/out}; A=renders_v5/v5_0-10.5.mp4; C=renders_v5/v5_77-121.5.mp4; V=build/KingsMountain_V1_ours.mp4; R=renders_v5
N="fps=30,format=yuv420p,settb=AVTB,setsar=1"
ffmpeg -v error -y -i $V -i $R/s1.mp4 -i $R/s2.mp4 -i $R/s3.mp4 -i $R/s4.mp4 -filter_complex "
[0:v]trim=start_frame=325:end_frame=354,setpts=PTS-STARTPTS,delogo=x=50:y=55:w=330:h=112,$N[d];
[1:v]trim=start_frame=549:end_frame=599,setpts=PTS-STARTPTS,$N[s1];
[2:v]trim=end_frame=737,setpts=PTS-STARTPTS,$N[s2];
[3:v]trim=end_frame=445,setpts=PTS-STARTPTS,$N[s3];
[4:v]trim=end_frame=517,setpts=PTS-STARTPTS,$N[s4];
[d][s1][s2][s3][s4]concat=n=5:v=1:a=0[b]" -map "[b]" -c:v libx264 -preset medium -crf 13 -pix_fmt yuv420p -r 30 -an build/v9_battle.mp4
echo "battle frames (want 1778, film frames 550-2327): $(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 build/v9_battle.mp4)"
L="-loop 1 -framerate 30 -t 121.5"; G=build/v8furn
# ONE light: our 2D parts are graded toward the lamp-lit 3D desk (warmer, a little lifted); checked on stills side by side
GR="colorbalance=rs=0.05:gs=0.02:bs=-0.06:rm=0.06:gm=0.02:bm=-0.07:rh=0.03:bh=-0.05,eq=brightness=0.035:contrast=0.97:saturation=1.06"
ffmpeg -v error -y -i $KW/shot1_orbit.mp4 -i $A -i $KW/shot2_atlas.mp4 -i build/v9_battle.mp4 -i $C -i $V $L -i $G/d7oct.png $L -i $G/time3.png $L -i $G/key2.png $L -i $G/key2.png -i build/v9_dive1.mp4 -i build/v9_move2.mp4 -i build/v9_dive2a.mp4 -filter_complex "
[0:v]trim=end_frame=165,setpts=PTS-STARTPTS,$N[o];[10:v]setpts=PTS-STARTPTS,$N[d1];[11:v]setpts=PTS-STARTPTS,$N[m2];
[1:v]trim=start_frame=216:end_frame=284,setpts=PTS-STARTPTS,$N[a];
[2:v]trim=0:6.5,setpts=PTS-STARTPTS,$N[t0];
[12:v]setpts=PTS-STARTPTS,$N[z];
[o][d1][a][m2][t0][z]concat=n=6:v=1:a=0[x1];
[3:v]trim=0:59.16667,setpts=PTS-STARTPTS,$GR,$N[v];
[5:v]trim=start_frame=325:end_frame=352,setpts=PTS-STARTPTS,reverse[ra];[5:v]trim=start_frame=294:end_frame=306,setpts=PTS-STARTPTS,reverse[rb];
[ra][rb]concat=n=2:v=1:a=0,setpts=PTS/1.95,scale=2400:1350:flags=lanczos,crop=1920:1080:480:270,$GR,$N[r];
[4:v]trim=start=0.63333,setpts=PTS-STARTPTS,$N[c];
[x1][v]xfade=transition=fade:duration=0.13333:offset=18.33333[x2];
[x2][r]xfade=transition=fade:duration=0.2:offset=77.3[x3];
[x3][c]xfade=transition=fade:duration=0.33333:offset=77.63333[x4];
[6:v]format=rgba,fade=in:st=19.25:d=0.15:alpha=1,fade=out:st=77.3:d=0.12:alpha=1[o2];
[7:v]format=rgba,fade=in:st=29.2:d=0.15:alpha=1,fade=out:st=60.0:d=0.3:alpha=1[o3];
[8:v]format=rgba,fade=in:st=23.78:d=0.15:alpha=1,fade=out:st=45.3:d=0.2:alpha=1[o4];
[9:v]format=rgba,fade=in:st=60.3:d=0.2:alpha=1,fade=out:st=74.7:d=0.2:alpha=1[o5];
[x4][o2]overlay[y2];[y2][o3]overlay[y3];[y3][o4]overlay[y4];[y4][o5]overlay=shortest=1,format=yuv420p[x5]" -map "[x5]" -c:v libx264 -preset medium -crf 15 -pix_fmt yuv420p -r 30 -an build/v9_video.mp4
python3 tools/mix_v9_km.py
ffmpeg -v error -y -i build/v9_video.mp4 -i build/v9_audio.wav -c:v copy -c:a aac -b:a 256k -movflags +faststart build/KingsMountain_V9_kit.mp4
ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames,duration -of csv=p=0 build/KingsMountain_V9_kit.mp4
python3 ../tools/doc_kit/qa_gates.py build/KingsMountain_V9_kit.mp4 | tail -4
