#!/bin/bash
# THE V9 OPENING of Battle 30 (STYLE_LOCK 2i; recipe research/look_lock_v9/LOCK.md): film frames 0-557 -> build/v9/opening.mp4 (video, bt709).
#   0-164    kit ORBIT title            165-215  dive 1 through our cloud (opening_v9.py)     216-309  home view: desk scene v9_home (carolinas plate)
#   310-324  one camera swing           325-509  kit desk shot from ITS frame 10 (graded, 2j) 510-557  dive 2 into closed cloud (opening_v9.py)
# From frame 554 the film's own assembly takes over: the last 4 frames dissolve into the cloud pass "dive1b" (tools/cloudpass_km.py): the clouds part over
# the battle scene s1. The card ABOUT 1,000 (12.25 s) is the overlay ovl_v9. build/edit.json switches to this opening by itself once opening.mp4 exists.
# usage: bash tools/assemble_v9_km.sh            then: NAME=KingsMountain_cutN H=720 MIXB=0 flock /tmp/render.lock bash tools/finalize_km2.sh
#        STANDIN=1 bash tools/assemble_v9_km.sh  = the same with the kit frames rendered so far and other recordings of ours in the places of the missing ones,
#                                                  into build/v9_standin/ (geometry, timing and joins can be checked; never goes into the film)
set -e; cd /home/user/battle-maps/kingsmountain; KW=${KIT_WORK:-/home/user/kits/first-light/work_kingsmountain}; B=../tools/first_light/opening_v9/opening_v9.py; SP=build/v9_spec.json; O=build/v9
if [ -n "$STANDIN" ]; then O=build/v9_standin; mkdir -p $O; python3 tools/v9_standin_km.py; SP=$O/spec.json; fi
mkdir -p $O; get(){ python3 -c "import json,sys;s=json.load(open('$SP'));v=s['clips']['$1'].replace('\$KIT','$KW');print(v)"; }
if [ -z "$STANDIN" ]; then KO=$KW/out/shot1_orbit.mp4; [ -f $KO ] && { [ $O/orbit.mp4 -nt $KO ] || python3 tools/v9_orbit_km.py $KO $O/orbit.mp4; }; fi     # bt709 tag, dot screen out
OR=$(get orbit); DS=$(get desk_shot); HV=$(get comp); miss=0
for f in "$OR" "$DS" "$HV" "$(get desk_uv)" "$(get plate)"; do [ -f "$f" ] || { echo "WAITING for $f"; miss=1; }; done; [ $miss = 0 ] || exit 2
python3 tools/v9_cloudsrc_km.py; python3 $B manifest $SP; python3 $B sfx $SP; python3 tools/v9_stemduck_km.py $SP; nice -n 10 python3 $B pictures $SP; rm -f $O/rise_unused.mp4
n(){ ffprobe -v error -select_streams v -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$1" | tr -d ,; }
[ "$(n "$OR")" -ge 165 ] && [ "$(n "$DS")" = 195 ] && [ "$(n "$HV")" -ge 310 ] || { echo "a clip is too short"; exit 1; }
# ONE colour matrix: a kit clip without a bt709 tag holds bt601 data
cv(){ c=$(ffprobe -v error -select_streams v -show_entries stream=color_space -of csv=p=0 "$1" | tr -d ,); [ "$c" = bt709 ] && echo "scale=1920:1080:flags=lanczos+accurate_rnd+full_chroma_int+full_chroma_inp:in_color_matrix=bt709:out_color_matrix=bt709" || echo "scale=1920:1080:flags=lanczos+accurate_rnd+full_chroma_int+full_chroma_inp:in_color_matrix=bt601:out_color_matrix=bt709"; }
N="fps=30,format=yuv420p,settb=AVTB,setsar=1"
nice -n 10 ffmpeg -v error -y -i "$OR" -i $O/dive1.mp4 -i "$HV" -i $O/move.mp4 -i "$DS" -i $O/dive2.mp4 -filter_complex "
[0:v]trim=end_frame=165,setpts=PTS-STARTPTS,$(cv "$OR"),$N[a];[1:v]setpts=PTS-STARTPTS,$N[b];[2:v]trim=start_frame=216:end_frame=310,setpts=PTS-STARTPTS,$(cv "$HV"),$N[c];[3:v]setpts=PTS-STARTPTS,$N[d];
[4:v]trim=start_frame=10:end_frame=195,setpts=PTS-STARTPTS,$(cv "$DS"),$N[e];[5:v]setpts=PTS-STARTPTS,$N[f];[a][b][c][d][e][f]concat=n=6:v=1:a=0[v]" -map "[v]" -c:v libx264 -preset medium -crf 12 -threads 2 -pix_fmt yuv420p \
 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -r 30 -an $O/opening.part.mp4
[ "$(n $O/opening.part.mp4)" = 558 ] || { echo "opening: $(n $O/opening.part.mp4) frames, wanted 558"; exit 1; }; mv $O/opening.part.mp4 $O/opening.mp4; echo "wrote $O/opening.mp4 (558 frames)"
python3 ../tools/check_v9_lock.py $([ -n "$STANDIN" ] && echo v9_standin_manifest.json || echo v9_lock_manifest.json) --plan
