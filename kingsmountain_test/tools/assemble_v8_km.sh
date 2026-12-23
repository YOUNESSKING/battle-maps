#!/bin/bash
# V8 = V7 + the First Light kit's 3D shots (rendered in this container, OUTSIDE the repo: /home/user/kits/first-light/work_kingsmountain/out).
#   0.00- 6.80 s  kit ORBIT title (shot1_orbit.mp4, rendered --dur 7.0): 1780 at 1.02 s, THE CAROLINAS 2.28 s, THE AMERICAN SOUTH 5.24 s
#   6.50-10.50 s  the 3D desk PLATE (its own push-in on Ferguson 9.5-10.5 s, last frame held 6 frames under the dissolve) (whole sheet, our map) with the unit boxes, names and the card AMERICANS WHO WOULD FIGHT FOR THE KING glued on
#                 (renders_v5/v5_0-10.5.mp4 built with V8=1: v5/build_v5.py plate mode; same film times). Not graded: the plate is already lamp-lit.
#  10.50-17.00 s  kit ATLAS = the real 3D desk with OUR sheet (shot2_atlas.mp4, 6.5 s): date card from its first frame, pin + thread touch at
#                 15.80 s ("Kings Mountain"), raised name down 16.10 s
#  JOINS (owner: seamless): orbit -> desk = a push toward the marker ring and a bloom to white (fadewhite, 6.5-7.0 s);
#                 desk shot -> dive = its own last frame pushed in on the pin (17.0-17.85 s) dissolving into the clouds;
#  17.50-19.30 s  the cloud dive: V1's frames 10.0-11.8 s (frames 300-353), its "1780" plate blurred out; the pin's point is the ridge it lands on
#  19.30-77.30 s  the battle (renders_v5/s1 from its frame 549 = film frame 579, then s2, s3, s4 on their V1 film frames), new look's slips over it
#  77.30 s on     the rise and the desk parts exactly as V7 (assemble_v5_km.sh)
# The push-ins compute the crop from t (crop does not see the per-frame size of an eval=frame scale: it stayed top-left).
# Every join is a 6-frame dissolve; each clip keeps its own film time, so the landings stay on their words.
# usage: bash tools/assemble_v8_km.sh -> build/KingsMountain_V8_kit.mp4 (+ qa_gates). PRIVATE kit renders: never commit the result.
set -e; cd /home/user/battle-maps/kingsmountain_test
KW=${KW:-/home/user/kits/first-light/work_kingsmountain/out}; A=renders_v5/v5_0-10.5.mp4; C=renders_v5/v5_77-121.5.mp4; V=build/KingsMountain_V1_ours.mp4; R=renders_v5
N="fps=30,format=yuv420p,settb=AVTB,setsar=1"
ffmpeg -v error -y -i $V -i $R/s1.mp4 -i $R/s2.mp4 -i $R/s3.mp4 -i $R/s4.mp4 -filter_complex "
[0:v]trim=start_frame=300:end_frame=354,setpts=PTS-STARTPTS,delogo=x=50:y=55:w=330:h=112,$N[d];
[1:v]trim=start_frame=549:end_frame=599,setpts=PTS-STARTPTS,$N[s1];
[2:v]trim=end_frame=737,setpts=PTS-STARTPTS,$N[s2];
[3:v]trim=end_frame=445,setpts=PTS-STARTPTS,$N[s3];
[4:v]trim=end_frame=517,setpts=PTS-STARTPTS,$N[s4];
[d][s1][s2][s3][s4]concat=n=5:v=1:a=0[b]" -map "[b]" -c:v libx264 -preset medium -crf 13 -pix_fmt yuv420p -r 30 -an build/v8_battle.mp4
echo "battle frames (want 1803): $(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 build/v8_battle.mp4)"
L="-loop 1 -framerate 30 -t 121.5"; G=build/v8furn
# ONE light: our 2D parts are graded toward the lamp-lit 3D desk (warmer, a little lifted); checked on stills side by side
GR="colorbalance=rs=0.05:gs=0.02:bs=-0.06:rm=0.06:gm=0.02:bm=-0.07:rh=0.03:bh=-0.05,eq=brightness=0.035:contrast=0.97:saturation=1.06"
ffmpeg -v error -y -i $KW/shot1_orbit.mp4 -i $A -i $KW/shot2_atlas.mp4 -i build/v8_battle.mp4 -i $C -i $V $L -i $G/d7oct.png $L -i $G/time3.png $L -i $G/key2.png $L -i $G/key2.png -filter_complex "
[0:v]trim=0:7.0,setpts=PTS-STARTPTS,scale=w='2*trunc(960*(1+0.9*pow(max(0\,t-6.1)/0.9\,2)))':h=-2:eval=frame,crop=1920:1080:x='1920*0.9*pow(max(0\,t-6.1)/0.9\,2)*0.49':y='1080*0.9*pow(max(0\,t-6.1)/0.9\,2)*0.80',$N[o];
[1:v]trim=6.5:10.5,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=0.25,$N[a];
[2:v]trim=0:6.5,setpts=PTS-STARTPTS,$N[t0];
[2:v]trim=start_frame=194:end_frame=195,loop=loop=26:size=1:start=0,setpts=N/30/TB,scale=w='2*trunc(960*(1+2.4*pow(t/0.85\,2)))':h=-2:eval=frame,crop=1920:1080:x='1920*2.4*pow(t/0.85\,2)*0.505':y='1080*2.4*pow(t/0.85\,2)*0.39',$N[z];
[t0][z]concat=n=2:v=1:a=0[t];
[3:v]trim=0:60.0,setpts=PTS-STARTPTS,$GR,$N[v];
[5:v]trim=9.7:11.7,setpts=PTS-STARTPTS,reverse,setpts=PTS/3,scale=2400:1350:flags=lanczos,crop=1920:1080:480:270,$GR,$N[r];
[4:v]trim=start=0.63333,setpts=PTS-STARTPTS,$N[c];
[o][a]xfade=transition=fadewhite:duration=0.5:offset=6.5[x0];
[x0][t]xfade=transition=fade:duration=0.2:offset=10.5[x1];
[x1][v]xfade=transition=fade:duration=0.35:offset=17.5[x2];
[x2][r]xfade=transition=fade:duration=0.2:offset=77.3[x3];
[x3][c]xfade=transition=fade:duration=0.33333:offset=77.63333[x4];
[6:v]format=rgba,fade=in:st=19.25:d=0.15:alpha=1,fade=out:st=77.3:d=0.12:alpha=1[o2];
[7:v]format=rgba,fade=in:st=29.2:d=0.15:alpha=1,fade=out:st=60.0:d=0.3:alpha=1[o3];
[8:v]format=rgba,fade=in:st=23.78:d=0.15:alpha=1,fade=out:st=45.3:d=0.2:alpha=1[o4];
[9:v]format=rgba,fade=in:st=60.3:d=0.2:alpha=1,fade=out:st=74.7:d=0.2:alpha=1[o5];
[x4][o2]overlay[y2];[y2][o3]overlay[y3];[y3][o4]overlay[y4];[y4][o5]overlay=shortest=1,format=yuv420p[x5]" -map "[x5]" -c:v libx264 -preset medium -crf 15 -pix_fmt yuv420p -r 30 -an build/v8_video.mp4
python3 tools/mix_v8_km.py
ffmpeg -v error -y -i build/v8_video.mp4 -i build/v8_audio.wav -c:v copy -c:a aac -b:a 256k -movflags +faststart build/KingsMountain_V8_kit.mp4
ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames,duration -of csv=p=0 build/KingsMountain_V8_kit.mp4
python3 ../tools/doc_kit/qa_gates.py build/KingsMountain_V8_kit.mp4 | tail -4
