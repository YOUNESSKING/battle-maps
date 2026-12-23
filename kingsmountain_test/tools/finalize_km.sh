#!/bin/bash
# V1 final (copy of tools/finalize_lb.sh, no end-screen tail: this is a 2-minute test): renders -> scenes/<s>/renders/<s>.mp4 (s1 = the spliced
# opening), picture track (assemble_full VIDEO_ONLY), the locked film mix (make_film_audio.py), mux -> build/KingsMountain_V1_ours.mp4
set -e; cd /home/user/battle-maps/kingsmountain_test
for s in s2 s3 s4 s5 s6 s7; do mkdir -p scenes/$s/renders; ln -f renders_full/$s.mp4 scenes/$s/renders/$s.mp4; done
mkdir -p scenes/s1/renders; ln -f renders_full/s1_open.mp4 scenes/s1/renders/s1.mp4
VIDEO_ONLY=1 NAME=kingsmountain_test python3 tools/assemble_full.py
TAIL=0 python3 tools/make_music_bed.py > build/music_bed.log 2>&1
python3 tools/make_film_audio.py build/film_audio.wav > build/film_audio.log 2>&1
ffmpeg -v error -y -i build/video_only_1080p.mp4 -i build/film_audio.wav -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart build/KingsMountain_V1_ours.mp4
ls -la build/KingsMountain_V1_ours.mp4; tail -3 build/film_audio.log
