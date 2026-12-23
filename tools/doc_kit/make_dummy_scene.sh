#!/bin/bash
# Make a cheap test composition (for render_queue.sh / qa_gates.py tests). It writes ONLY into the folder you name.
# usage: bash tools/doc_kit/make_dummy_scene.sh OUT_DIR NAME [SECONDS=3]
#   -> OUT_DIR/NAME/{index.html, vendor/gsap.min.js, hyperframes.json, meta.json}
set -eu
KIT="$(cd "$(dirname "$0")" && pwd)"; REPO="$(cd "$KIT/../.." && pwd)"
OUT="$1"; NAME="$2"; DUR="${3:-3}"
mkdir -p "$OUT/$NAME/vendor"
cp "$REPO/littlebighorn/vendor/gsap.min.js" "$OUT/$NAME/vendor/gsap.min.js"          # the repo's own GSAP copy (not duplicated into doc_kit)
cp "$REPO/chipyongni/hyperframes.json" "$OUT/$NAME/hyperframes.json"                  # same project file build_scene.py uses
sed -e "s/{{NAME}}/$NAME/g" -e "s/{{DURATION}}/$DUR/g" "$KIT/fixtures/dummy_scene.html" > "$OUT/$NAME/index.html"
printf '{"id": "%s", "name": "%s", "createdAt": "2026-12-22T00:00:00.000Z"}\n' "$NAME" "$NAME" > "$OUT/$NAME/meta.json"
echo "$OUT/$NAME ($DUR s)"
