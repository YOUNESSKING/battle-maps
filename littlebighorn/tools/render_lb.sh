#!/bin/bash
# Stuart: render built scenes on ONE RunPod pod (WORKERS=1, Longstreet lesson 1), with explicit scene:0-DUR ranges (Wayne lesson 2) and a deploy
# retry (Wayne lesson 1: supply shortages). usage: bash tools/render_st.sh OUTDIR scene [scene ...]   (env KEEP=1 keeps the pod; POD= reuses one)
cd /home/user/battle-maps/littlebighorn; OUT=$(realpath -m "$1"); mkdir -p "$OUT"; shift; ARGS=()
for s in "$@"; do D=$(python3 -c "import json,re;t=open('scenes/$s/index.html').read();m=re.search(r'data-duration=\"([0-9.]+)\"',t);print(m.group(1))"); ARGS+=("$s:0-$D"); done
echo "render ${ARGS[*]}"
for try in 1 2 3 4 5 6 7 8 9 10; do
  SCENES_DIR=/home/user/battle-maps/littlebighorn/scenes WORKERS=1 bash ../research/style_tests/stylew_borrow/tools/render_pod_bw.sh "$OUT" "${ARGS[@]}" && grep -q . <(ls "$OUT"/*.mp4 2>/dev/null) && break
  echo "deploy/render attempt $try failed; retry in 180 s"; sleep 180
done
python3 tools/dark_scan.py "$OUT"/*.mp4 2>&1 | tail -20
