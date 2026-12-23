#!/bin/bash
# Local SwiftShader render queue (round fixes when the RunPod budget is spent). usage: bash tools/render_local.sh OUTDIR scene ...
cd /home/user/battle-maps/geronimo; OUT=$(realpath -m "$1"); mkdir -p "$OUT"; shift
for s in "$@"; do t0=$(date +%s); (cd scenes/$s && PRODUCER_PAGE_UNRESPONSIVE_TIMEOUT_MS=240000 hyperframes render . -o "$OUT/$s.mp4" --workers 2 --quality looks > "/home/user/battle-maps/geronimo/logs/local_$s.log" 2>&1); echo "done $s rc=$? $(( $(date +%s) - t0 )) s"; done
for s in "$@"; do python3 tools/dark_scan.py "$OUT/$s.mp4"; done
