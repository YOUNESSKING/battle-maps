#!/bin/bash
# Render the locked dive block's frames (dive_v6copy/tools/frames18.mjs, SwiftShader exactly as r22's local dive renders) ON A RUNNING POD,
# split into NP parallel ranges. usage: POD=<id> CTL_TOKEN_FILE=<f> bash longstreet/tools/pod_dive.sh OUTDIR N0 N1 [NP=4] [PLQ=plate_track.json]
# The dive folder longstreet/dive (copy of research/style_tests/stylew_borrow/dive_v6copy + films/longstreet.json + make_assets output) is uploaded.
set -u
R=/home/user/battle-maps/research/runpod; D=/home/user/battle-maps/longstreet/dive; OUT=$1; N0=$2; N1=$3; NP=${4:-4}; PLQ=${5:-}
ctl() { (cd $R && ./ctl.sh "$@"); }
mkdir -p "$OUT"; W=/tmp/claude-0/pod_dive_$$; mkdir -p $W
tar czf $W/dive.tgz -C $D --exclude='./frames*' . ; ctl $POD put $W/dive.tgz /work/in/dive.tgz
ctl $POD run divesetup "ln -sfn /opt/node-v22.12.0-linux-x64 /opt/node22; rm -rf /work/dive; mkdir -p /work/dive /work/diveout; tar xzf /work/in/dive.tgz -C /work/dive; ls /root/.cache/hyperframes/chrome/chrome-headless-shell > /work/logs/dive_setup.log 2>&1; echo DSET >> /work/logs/dive_setup.log"
sleep 8; ctl $POD tail /work/logs/dive_setup.log 5
STEP=$(( (N1 - N0 + NP) / NP ))
for k in $(seq 0 $((NP - 1))); do a=$((N0 + k * STEP)); b=$((a + STEP)); [ $b -gt $N1 ] && b=$N1; [ $a -ge $N1 ] && continue
  P=""; [ -n "$PLQ" ] && P="PLQ=$PLQ"
  ctl $POD run dive$k "cd /work/dive && VW=1280 VH=720 N0=$a N1=$b $P node tools/frames18.mjs . /work/diveout > /work/logs/dive$k.log 2>&1; echo DIVEEND >> /work/logs/dive$k.log"; done
t0=$(date +%s)
for k in $(seq 0 $((NP - 1))); do until ctl $POD tail /work/logs/dive$k.log 2 2>/dev/null | grep -q DIVEEND; do sleep 15; [ $(( $(date +%s) - t0 )) -gt 5400 ] && { echo timeout; break; }; done; done
ctl $POD run divetar "cd /work/diveout && tar cf /work/out/diveframes.tar . && echo TAROK > /work/logs/divetar.log"; sleep 10
until ctl $POD tail /work/logs/divetar.log 1 2>/dev/null | grep -q TAROK; do sleep 5; done
ctl $POD get /work/out/diveframes.tar $W/diveframes.tar && tar xf $W/diveframes.tar -C "$OUT" && rm -f $W/diveframes.tar; ls "$OUT" | wc -l
