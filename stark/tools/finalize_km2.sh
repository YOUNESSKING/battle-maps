#!/bin/bash
# From build/edit.json to the finished masters. Resumable: rerun the same command after a stop. Run it detached:
#   setsid nohup bash tools/finalize_km2.sh > logs/finalize.log 2>&1 &
#   PILOT=1  -> build/KM_pilot_A.mp4 / _B.mp4 (0-107.2 s, PILOT_TO)      PILOT_NAME= / NAME= -> other file names      MIXB=0 -> only mix A      FINAL=0 -> placeholders allowed      H=480 -> quick proof
set -e; cd /home/user/battle-maps/stark; mkdir -p logs build; exec 9>logs/finalize.lock; flock -n 9 || { echo "already running"; exit 1; }
[ -n "$PILOT" ] || python3 ../tools/moving_sample.py stark --approved || exit 1      # the owner's yes to the moving sample comes before the full film (PIPELINE.md, stage 7b)
H=${H:-1080}; MIXB=${MIXB:-1}; SFX=""; [ "$H" = 1080 ] || SFX="_${H}p"
if [ -n "$PILOT" ]; then N=${PILOT_NAME:-KM_pilot}; V=build/${N}_video$SFX.mp4; PA="--pilot --out $V"; WIN="--from 0 --to ${PILOT_TO:-107.2}"; else N=${NAME:-Stark}; V=build/${N}_video$SFX.mp4; PA="--out $V"; WIN=""; fi
[ "${FINAL:-1}" = 0 ] || PA="$PA --final"
ok=0; for i in 1 2 3; do if nice -n 10 python3 tools/assemble_km.py $PA --height $H; then ok=1; break; fi; sleep 45; done; [ $ok = 1 ]    # retries: a render may be replaced while it is read
if grep -q "\"air\"" build/edit.json; then python3 tools/air_curves_km.py $V; fi    # only films whose dive wind follows the camera; this film uses the first film's own dive sound
mk(){ # mix letter
  nice -n 10 python3 tools/mix_$1_km.py $WIN $MIXARGS --out build/${N}_mix_$2.wav
  ffmpeg -v error -y -i $V -i build/${N}_mix_$2.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart build/${N}_$2$SFX.part.mp4; mv build/${N}_$2$SFX.part.mp4 build/${N}_$2$SFX.mp4; }
mk a A; OUT="build/${N}_A$SFX.mp4"; [ "$MIXB" = 0 ] || { mk b B; OUT="$OUT build/${N}_B$SFX.mp4"; }
if [ "$H" = 1080 ]; then nice -n 10 ffmpeg -v error -y -i build/${N}_A.mp4 -vf scale=1280:720 -c:v libx264 -preset medium -crf 23 -threads ${THREADS:-2} -c:a copy -movflags +faststart build/${N}_A-720p.mp4; OUT="$OUT build/${N}_A-720p.mp4"; fi
(cd build && md5sum $(for f in $OUT; do basename $f; done)) | tee build/${N}$SFX.md5
echo "--- gates, mix A"; python3 tools/gates_km.py build/${N}_A$SFX.mp4 || echo "GATES A: CHECK"
[ "$MIXB" = 0 ] || { echo "--- gates, mix B"; python3 tools/gates_km.py build/${N}_B$SFX.mp4 --sound-lock --no-battle || echo "GATES B: CHECK"; }
echo FINALIZE DONE
