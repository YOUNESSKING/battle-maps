#!/bin/bash
# Rebuild the working copy this test runs in: kingsmountain/ = littlebighorn/'s pipeline (kit, tools, dive block, vendor, assets) with the
# paths repointed, plus OUR committed files (script, facts, specs, scenes-src, kit data, v3/). Run from the repo root on a clean checkout.
set -e; cd /home/user/battle-maps; T=$(mktemp -d)
cp -a kingsmountain/. $T/ours; cp -a littlebighorn/. kingsmountain/
(cd kingsmountain && rm -rf build critics youtube research scenes renders* scenes-src scenes-src-hancock-ref dive/frames* dive/seam logs audio README.md OWNER_DECISIONS.md script.md archive.json archive_inserts.json MAP_BRIEF.md assets/media/arch_* \
  && grep -rlI "littlebighorn" . -s | grep -v "^./assets/" | xargs sed -i 's/littlebighorn/kingsmountain/g' && mv dive/films/littlebighorn.json dive/films/lb_ref.json)
cp -a $T/ours/. kingsmountain/; rm -rf $T; mkdir -p kingsmountain/{scenes-src,audio,build,logs,research,critics}
echo "then: the maps (MAP_BRIEF.md, tools/bake_km.sh), bash tts/setup_clone.sh, the doc_kit venv (tools/doc_kit/README.md section 0)"
