#!/bin/bash
# doc_kit/render_queue.sh: a RESUMABLE local render queue (shared version of the films' tools/render_local.sh).
#
# usage:  bash tools/doc_kit/render_queue.sh OUTDIR SCENE [SCENE ...]
#         bash tools/doc_kit/render_queue.sh OUTDIR --list scenes.txt        (one SCENE per line, '#' comments allowed)
#   SCENE = a BUILT scene folder (it holds index.html), e.g. buford/scenes/m1c  -> OUTDIR/m1c.mp4
#           or FOLDER:START-END (seconds) to render a part                      -> OUTDIR/m1c_START-END.mp4
#           or a bare name when SCENES_ROOT is set (SCENES_ROOT=/home/user/battle-maps/buford/scenes ... m1c m1d)
#
# What is different from render_local.sh:
#   1. SKIP: a scene whose finished mp4 is already in OUTDIR is skipped when (a) ffprobe reads it and its duration equals the scene's
#      data-duration within ONE frame, (b) its last second decodes without an error (a file cut short keeps its header, so the duration
#      alone is not enough) and its size is the size recorded at render time, and (c) the scene has not changed since that render (a key
#      over index.html, timing.js and the size + mtime of every other scene file, kept next to the mp4 as NAME.mp4.ok.json). An mp4
#      without a key (made by the old script) is skipped only if it is newer than index.html. FORCE=1 renders everything again.
#      STRICT_VERSION=1 also re-renders a scene that was rendered by another hyperframes version (default: skip it and print a warning).
#   2. ATOMIC: hyperframes writes OUTDIR/.NAME.part.mp4; it is renamed to NAME.mp4 only after exit code 0, "Render complete" in the log and
#      the same duration + last-second check. A killed render never leaves a half file under the final name.
#   3. LOG: one line per scene in OUTDIR/render_queue.log (and on stdout): time, scene, status, durations, frames, seconds, exit code.
#   4. One queue per OUTDIR (lock file); kill it with:  kill -TERM $(cat OUTDIR/.render_queue.pid)   (it stops its own render and leaves).
#
# env:  FORCE=1          re-render even if finished          WORKERS=2        hyperframes --workers
#       QUALITY=looks    hyperframes --quality               FPS=30           frame rate of the check; --fps is passed only if FPS is set
#       DETACH=1         start in the background (setsid + nohup), return at once; log = OUTDIR/render_queue.out
#       HF_EXTRA="..."   extra words for `hyperframes render`  LOGDIR=OUTDIR/logs  per-scene hyperframes logs (LOGDIR/NAME.log)
#       SKIP_SETUP_WAIT=1  do not wait for /tmp/battle-maps-setup.done
#       KEEP_HF_TELEMETRY=1  leave hyperframes' usage ping as the CLI is configured (default here: off for the queue's renders only,
#                            through HYPERFRAMES_NO_TELEMETRY=1; the CLI's own setting is not touched)
# The film's own long-scene setting still applies, pass it through the environment: PRODUCER_PAGE_UNRESPONSIVE_TIMEOUT_MS=240000 bash ...
# Exit code: 0 = every scene finished or skipped, 1 = at least one failed, 2 = usage / lock / setup problem, 143 = stopped by a signal.
set -u
KIT="$(cd "$(dirname "$0")" && pwd)"; REPO="$(cd "$KIT/../.." && pwd)"
[ $# -ge 2 ] || { sed -n 2,31p "$0"; exit 2; }
OUT="$(realpath -m "$1")"; shift; mkdir -p "$OUT"

if [ -n "${DETACH:-}" ] && [ -z "${RQ_DETACHED:-}" ]; then
  RQ_DETACHED=1 setsid nohup bash "$0" "$OUT" "$@" > "$OUT/render_queue.out" 2>&1 < /dev/null &
  echo "render_queue started in the background (pid $!). Log: $OUT/render_queue.log  Output: $OUT/render_queue.out"; exit 0
fi

FPS_ARGS=(); [ -n "${FPS:-}" ] && FPS_ARGS=(--fps "$FPS")   # --fps is passed only when asked for: the default command is render_local.sh's own
WORKERS="${WORKERS:-2}"; QUALITY="${QUALITY:-looks}"; FPS="${FPS:-30}"; LOGDIR="${LOGDIR:-$OUT/logs}"; QLOG="$OUT/render_queue.log"
[ "${KEEP_HF_TELEMETRY:-}" = 1 ] || export HYPERFRAMES_NO_TELEMETRY=1
mkdir -p "$LOGDIR"
say(){ echo "$(date -u +%Y-%m-%dT%H:%M:%SZ) $*" | tee -a "$QLOG"; }

exec 9> "$OUT/.render_queue.lock"
flock -n 9 || { echo "another render_queue is running on $OUT (pid $(cat "$OUT/.render_queue.pid" 2>/dev/null))"; exit 2; }
echo $$ > "$OUT/.render_queue.pid"

# ---- scene list
SCENES=()
if [ "$1" = "--list" ]; then
  [ -f "${2:-}" ] || { echo "no list file: ${2:-}"; exit 2; }
  while IFS= read -r l; do l="${l%%#*}"; l="$(echo "$l" | xargs)"; [ -n "$l" ] && SCENES+=("$l"); done < "$2"
else SCENES=("$@"); fi

# ---- setup marker (CLAUDE.md: wait for it before any render; after ~10 min run setup.sh in the foreground)
MARK="${SETUP_MARKER:-/tmp/battle-maps-setup.done}"; SETUP_SH="${SETUP_SH:-$REPO/setup.sh}"   # (the three SETUP_* variables exist for the test of this wait)
if [ -z "${SKIP_SETUP_WAIT:-}" ] && [ ! -f "$MARK" ]; then
  say "queue waiting for $MARK (up to ${SETUP_WAIT_S:-600} s)"
  for _ in $(seq $(( ${SETUP_WAIT_S:-600} / 2 ))); do [ -f "$MARK" ] && break; sleep 2; done
  if [ ! -f "$MARK" ]; then say "queue setup marker still missing: running $(basename "$SETUP_SH") in the foreground"; bash "$SETUP_SH" || { say "queue setup.sh failed"; exit 2; }; fi
fi
command -v hyperframes >/dev/null && command -v ffprobe >/dev/null || { say "queue hyperframes or ffprobe missing"; exit 2; }

# ---- helpers (python3 stdlib only)
expected_dur(){ python3 - "$1" <<'PY'
import re, sys
t = open(sys.argv[1] + "/index.html", encoding="utf-8", errors="replace").read()
m = re.search(r"<[^>]*data-composition-id=[^>]*>", t)
d = re.search(r'data-duration="([0-9.]+)"', m.group(0)) if m else None
print(d.group(1) if d else "")
PY
}
scene_key(){ python3 - "$1" "$2" <<'PY'
import hashlib, os, sys
root, extra = sys.argv[1], sys.argv[2]
h = hashlib.sha256(extra.encode())
for dp, dn, fn in os.walk(root):
    dn[:] = sorted(d for d in dn if d not in ("renders", "snapshots", "logs", ".debug", "node_modules", ".hyperframes"))
    for f in sorted(fn):
        p = os.path.join(dp, f); rel = os.path.relpath(p, root)
        if f.endswith((".mp4", ".log")) or f.startswith(".scene_check"): continue
        try: st = os.stat(p)
        except OSError: continue
        if rel in ("index.html", "timing.js"): h.update(rel.encode() + hashlib.sha256(open(p, "rb").read()).digest())   # content
        else: h.update(f"{rel}|{st.st_size}|{st.st_mtime_ns}".encode())                                                    # size + mtime (hard-linked map art keeps its mtime)
print(h.hexdigest())
PY
}
probe(){ ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames:format=duration -of default=nw=1 "$1" 2>/dev/null | tr '\n' ' '; }   # "nb_frames=90 duration=3.000000"
tail_ok(){ local e n; e="$(ffmpeg -v error -nostdin -sseof -1 -i "$1" -map 0:v:0 -f null - -progress "$OUT/.rq_progress" 2>&1)"; n="$(grep -E '^frame=' "$OUT/.rq_progress" 2>/dev/null | tail -1 | cut -d= -f2)"; rm -f "$OUT/.rq_progress"; [ -z "$e" ] && [ "${n:-0}" -ge 1 ]; }   # the last second decodes cleanly
fsize(){ stat -c %s "$1" 2>/dev/null || echo 0; }
dur_ok(){ python3 -c "import sys; a, e, f = float(sys.argv[1] or -1), float(sys.argv[2]), float(sys.argv[3]); sys.exit(0 if abs(a - e) <= 1.0 / f + 0.002 else 1)" "$1" "$2" "$FPS"; }

CHILD=""
stop(){   # TERM first (hyperframes then removes its own work folder), KILL only if it is still there after 5 s
  say "queue STOPPED by signal (current render killed; rerun the same command to resume)"
  if [ -n "$CHILD" ]; then kill -TERM -- "-$CHILD" 2>/dev/null; for _ in 1 2 3 4 5 6 7 8 9 10; do kill -0 "$CHILD" 2>/dev/null || break; sleep 0.5; done; kill -KILL -- "-$CHILD" 2>/dev/null; fi
  rm -f "$OUT/.render_queue.pid"; exit 143; }
trap stop TERM INT HUP

HFV="$(hyperframes --version 2>/dev/null | head -1)"
CHROMEV="$( ("${CHROME_PATH:-google-chrome}" --version 2>/dev/null || true) | head -1 | sed 's/[^0-9.]//g')"   # recorded next to each render: the look depends on both
# leftovers of a queue that was killed hard (SIGKILL / container restart): our own temp names only; we hold the lock, so nothing else is using them
for junk in "$OUT"/.*.part.mp4 "$OUT"/..*.part.hf-transaction-*; do [ -e "$junk" ] && { rm -rf -- "$junk"; say "queue removed leftover $(basename "$junk")"; }; done
# hyperframes keeps its frames in OUTDIR/work-<uuid>-xxxxxx while it renders; a render killed with SIGKILL leaves that folder behind (it can be GBs).
workdirs(){ find "$OUT" -maxdepth 1 -type d -regextype posix-extended -regex '.*/work-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}-[A-Za-z0-9_-]+' | sort; }
while IFS= read -r w; do   # at start: only folders nothing has written to for 10 minutes (a render outside this queue could own a fresh one)
  [ -n "$w" ] && [ -z "$(find "$w" -mmin -10 -print -quit)" ] && { rm -rf -- "$w"; say "queue removed stale $(basename "$w")"; }
done <<< "$(workdirs)"
say "queue start: ${#SCENES[@]} scene(s) -> $OUT (hyperframes $HFV, chrome ${CHROMEV:-?}, workers $WORKERS, quality $QUALITY, fps $FPS${FORCE:+, FORCE})"
FAILED=0; NREN=0; NSKIP=0
for spec in "${SCENES[@]}"; do
  range=""; dir="$spec"
  if [[ "$spec" =~ ^(.*):([0-9.]+)-([0-9.]+)$ ]]; then dir="${BASH_REMATCH[1]}"; rs="${BASH_REMATCH[2]}"; re="${BASH_REMATCH[3]}"; range="$rs-$re"; fi
  [ -d "$dir" ] || { [ -n "${SCENES_ROOT:-}" ] && dir="$SCENES_ROOT/$dir"; }
  name="$(basename "$dir")${range:+_$range}"
  if [ ! -f "$dir/index.html" ]; then say "$name status=FAILED reason=no-index.html dir=$dir"; FAILED=1; continue; fi
  dir="$(realpath "$dir")"; final="$OUT/$name.mp4"; part="$OUT/.$name.part.mp4"; okf="$final.ok.json"
  full="$(expected_dur "$dir")"
  if [ -z "$full" ]; then say "$name status=FAILED reason=no-data-duration"; FAILED=1; continue; fi
  if [ -n "$range" ]; then exp="$(python3 -c "print(round($re - $rs, 3))")"; RANGE_ARGS=(--start "$rs" --end "$re"); else exp="$full"; RANGE_ARGS=(); fi
  key="$(scene_key "$dir" "range=$range|fps=$FPS|quality=$QUALITY|extra=${HF_EXTRA:-}")"

  # ---- skip test
  if [ -z "${FORCE:-}" ] && [ -s "$final" ]; then
    read -r pf pd <<< "$(probe "$final")"; got="${pd#duration=}"; frames="${pf#nb_frames=}"; why=""; warn=""
    if ! dur_ok "$got" "$exp"; then why="bad-duration(got=${got:-unreadable})"
    elif ! tail_ok "$final"; then why="damaged-file(last-second-does-not-decode)"
    elif [ -f "$okf" ]; then
      if ! grep -q "\"key\": \"$key\"" "$okf"; then why="scene-changed"
      elif ! grep -q "\"bytes\": $(fsize "$final")[,}]" "$okf"; then why="size-differs-from-render"
      elif ! grep -q "\"hyperframes\": \"$HFV\"" "$okf"; then
        old="$(sed -n 's/.*"hyperframes": "\([^"]*\)".*/\1/p' "$okf")"
        if [ -n "${STRICT_VERSION:-}" ]; then why="hyperframes-version($old->$HFV)"; else warn=" WARN=rendered-with-hyperframes-$old(now-$HFV)"; fi
      fi
      reason="finished"
    elif [ "$final" -nt "$dir/index.html" ]; then reason="finished-no-key(newer-than-index.html)"
    else why="older-than-index.html"; fi
    if [ -z "$why" ]; then say "$name status=skipped reason=$reason dur=$got exp=$exp frames=$frames$warn"; NSKIP=$((NSKIP+1)); continue; fi
    say "$name status=redo reason=$why"
  fi

  # ---- render to a temp name, rename on success
  rm -f "$part"; t0=$(date +%s); before="$(workdirs)"
  # shellcheck disable=SC2086
  ( cd "$dir" && exec setsid hyperframes render . -o "$part" --workers "$WORKERS" --quality "$QUALITY" "${FPS_ARGS[@]}" "${RANGE_ARGS[@]}" ${HF_EXTRA:-} ) > "$LOGDIR/$name.log" 2>&1 &
  CHILD=$!; wait $CHILD; rc=$?; CHILD=""; secs=$(( $(date +%s) - t0 ))
  read -r pf pd <<< "$(probe "$part")"; got="${pd#duration=}"; frames="${pf#nb_frames=}"
  if [ $rc -eq 0 ] && grep -q "Render complete" "$LOGDIR/$name.log" && dur_ok "$got" "$exp" && tail_ok "$part"; then
    mv -f "$part" "$final"
    printf '{"key": "%s", "scene": "%s", "expected": %s, "duration": %s, "frames": %s, "bytes": %s, "fps": %s, "quality": "%s", "hyperframes": "%s", "chrome": "%s", "rendered_utc": "%s", "seconds": %s}\n' \
      "$key" "$dir" "$exp" "$got" "${frames:-0}" "$(fsize "$final")" "$FPS" "$QUALITY" "$HFV" "$CHROMEV" "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$secs" > "$okf"
    say "$name status=rendered dur=$got exp=$exp frames=$frames secs=$secs rc=$rc"; NREN=$((NREN+1))
  else
    rm -rf -- "$part" "$OUT/..$name.part.hf-transaction-"*; FAILED=1
    while IFS= read -r w; do [ -n "$w" ] && ! grep -qxF "$w" <<< "$before" && rm -rf -- "$w"; done <<< "$(workdirs)"   # the work folder this failed render made
    say "$name status=FAILED dur=${got:-none} exp=$exp secs=$secs rc=$rc log=$LOGDIR/$name.log"
  fi
done
say "queue end: rendered=$NREN skipped=$NSKIP failed=$FAILED"
rm -f "$OUT/.render_queue.pid"
exit $FAILED
