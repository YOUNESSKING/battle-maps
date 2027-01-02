#!/bin/bash
# THE 1080p MASTER (mix A) of the film in build/edit.json, with all gates. Resumable and repeatable: after a fix run the same command, only changed chunks are made again.
#   setsid nohup flock /tmp/render.lock bash tools/master_km.sh > logs/master.log 2>&1 &
# Three parts of the picture are made side by side into the chunk cache, then joined. Sound: -14 LUFS; the limiter goes down in steps until the ENCODED file peaks at -2.0 dBTP or lower.
# -> build/Stark_master_A_1080p.mp4 (+ .md5), build/v9_gate_film_master.txt      TP=-2.0 the true peak wanted
set -e; cd /home/user/battle-maps/stark; mkdir -p logs; N=Stark_master; V=build/${N}_video_1080p.mp4; O=build/${N}_A_1080p.mp4; TP=${TP:--2.0}; date -u +%H:%M:%S
python3 ../tools/moving_sample.py stark --approved || exit 1      # the owner's yes to the moving sample comes before the full film (PIPELINE.md, stage 7b)
[ "$(python3 tools/edit_km.py | grep -c 'STALE.*none')" = 1 ] || echo "WARNING: a scene is newer than its render"
mapfile -t RS < <(python3 -c "import sys; sys.path.insert(0, 'tools'); import edit_km as E; L = E.load(); s = [p['f0'] for p in L['R']]; a, b = [min(s, key=lambda x: abs(x - L['n'] * k / 3)) / 30 for k in (1, 2)]; print(f'0 {a:.5f}'); print(f'{a:.5f} {b:.5f}'); print(f'{b:.5f}')")      # the piece starts nearest to one and two thirds
P=(); for r in "${RS[@]}"; do set -- $r; nice -n 5 python3 tools/assemble_km.py --final --height 1080 --from $1 ${2:+--to $2} --out build/${N}_part_${1%.*}.mp4 > logs/master_part_${1%.*}.log 2>&1 & P+=($!); done
for p in "${P[@]}"; do wait $p || { echo "a part failed: see logs/master_part_*.log"; exit 1; }; done; rm -f build/${N}_part_*.mp4; date -u +%H:%M:%S
nice -n 5 python3 tools/assemble_km.py --final --height 1080 --out $V | tail -3
[ "$(ffprobe -v error -select_streams v -show_entries stream=color_space -of csv=p=0 $V | tr -d ,)" = bt709 ]
if python3 -c "import json,sys; sys.exit('air' not in json.load(open('build/edit.json')))"; then python3 tools/air_curves_km.py $V | tail -3; fi      # only a film with an "air" block; this one has the first film's own dive sounds      # the dive wind follows the camera of THIS picture: measured before the mix
for L in -3.0 -3.4 -3.8 -4.2; do
  TP_LIMIT=$L python3 tools/mix_a_km.py --out build/${N}_mix.wav > logs/master_mix.log 2>&1; grep "MIX A" logs/master_mix.log
  ffmpeg -v error -y -i $V -i build/${N}_mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart $O.part.mp4
  R=$(python3 -c "import sys;sys.path.insert(0,'tools');import sound_km as S;i,p=S.lufs('$O.part.mp4');print(f'{i:.1f} {p:.1f}',int(p<=$TP and abs(i+14)<=.3))"); echo "limiter $L dB -> the encoded file: $R (LUFS, dBTP, ok)"; [ "${R##* }" = 1 ] && break
done
[ "${R##* }" = 1 ] || { echo "true peak not reached"; exit 1; }
mv $O.part.mp4 $O; rm -f build/${N}_mix.wav $V; (cd build && md5sum $(basename $O) | tee $(basename $O).md5); date -u +%H:%M:%S
[ -n "$NO_PREVIEW" ] || nice ffmpeg -v error -y -i $O -vf scale=1280:720:flags=lanczos -c:v libx264 -preset medium -crf 22 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a copy -movflags +faststart build/Stark_preview_720p.mp4
[ -n "$NO_GATES" ] && { echo MASTER DONE; exit 0; }      # tools/pipeline_check.py runs the same gates
echo "--- gates"; python3 tools/gates_km.py $O || echo "GATES: CHECK"; rm -f build/battle_only.mp4
python3 ../tools/check_v9_lock.py $O --manifest v9_lock_manifest.json > build/v9_gate_film_master.txt 2>&1 || true; cat build/v9_gate_film_master.txt; date -u +%H:%M:%S; echo MASTER DONE
