#!/bin/bash
# V1 final (after tools/finalize_lb.sh, no end-screen tail: a 2-minute test): renders -> scenes/<s>/renders/<s>.mp4 (s1 = the spliced opening,
# 21 s: it carries the film's 1.0 s lead-in), picture track (assemble_full VIDEO_ONLY), the locked film mix (make_film_audio.py), mux.
# The film starts at 0 (not at the first paragraph, 1.0 s): for these steps audio/timing.json is used with k-1 starting at 0.
set -e; cd /home/user/battle-maps/kingsmountain_test
for s in s2 s3 s4 s5 s6 s7; do mkdir -p scenes/$s/renders; ln -f renders_full/$s.mp4 scenes/$s/renders/$s.mp4; done
mkdir -p scenes/s1/renders; ln -f renders_full/s1_open.mp4 scenes/s1/renders/s1.mp4
cp audio/timing.json audio/timing_film.json.bak
trap 'cp audio/timing_film.json.bak audio/timing.json' EXIT
python3 -c "
import json; T=json.load(open('audio/timing.json')); T['paragraphs'][0]['start']=0.0; json.dump(T,open('audio/timing.json','w'),indent=1)"
rm -rf build/seg; VIDEO_ONLY=1 NAME=kingsmountain_test python3 tools/assemble_full.py | tail -1
TAIL=0 python3 tools/make_music_bed.py > build/music_bed.log 2>&1
python3 tools/make_film_audio.py build/film_audio.wav > build/film_audio.log 2>&1 || { tail -5 build/film_audio.log; exit 1; }
ffmpeg -v error -y -i build/video_only_1080p.mp4 -i build/film_audio.wav -c:v copy -c:a aac -b:a 256k -movflags +faststart build/KingsMountain_V1_ours.mp4
ls -la build/KingsMountain_V1_ours.mp4; tail -3 build/film_audio.log
