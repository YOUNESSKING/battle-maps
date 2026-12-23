#!/bin/bash
# V1 from built scenes to the finished cut, then V2 on top of it (local): the queue renders what changed, the dive chain, finalize, the gates.
set -e; cd /home/user/battle-maps/kingsmountain_test; export PATH=/root/hf0104/node_modules/.bin:$PATH; K=/home/user/battle-maps/kingsmountain_test
rm -rf dive/frames_v2 dive/seam; (bash tools/opening_chain_km.sh frames > logs/chain_frames.log 2>&1 &)
PRODUCER_PAGE_UNRESPONSIVE_TIMEOUT_MS=240000 bash ../tools/doc_kit/render_queue.sh renders_full scenes/s1 scenes/s2 scenes/s3 scenes/s4 scenes/s5 scenes/s6 scenes/s7
until grep -q "DIVE FRAMES DONE" logs/chain_frames.log; do sleep 10; done
ffmpeg -v error -y -i renders_full/s1.mp4 -vf "tpad=start_mode=clone:start_duration=1" -c:v libx264 -preset medium -crf 14 -pix_fmt yuv420p -r 30 renders_full/s1_pad.mp4
bash tools/opening_chain_km.sh rest > logs/chain_rest.log 2>&1
bash tools/finalize_km.sh
python3 ../tools/doc_kit/qa_gates.py build/KingsMountain_V1_ours.mp4 | tail -3
python3 tools/check_sound_lock.py | tail -1
(cd .. && python3 research/look_lock_stylew/tools/make_shots.py $K/build/shots_v1.json $K/scenes/s1:30:0 $K/scenes/s2:629:0 $K/scenes/s3:1366:0 $K/scenes/s4:1811:0 | tail -1 && python3 research/look_lock_stylew/tools/check_look_lock.py --mp4 $K/build/KingsMountain_V1_ours.mp4 --film --shots $K/build/shots_v1.json 2>&1 | tail -5) || true
python3 tools/assemble_v2.py build/video_only_1080p.mp4 build/v2_video.mp4 | tail -1
cp audio/timing.json audio/timing_film.json.bak; python3 -c "
import json; T=json.load(open('audio/timing.json')); T['paragraphs'][0]['start']=0.0; json.dump(T,open('audio/timing.json','w'),indent=1)"
V2_AUDIO=1 python3 tools/make_film_audio.py build/v2_audio.wav > build/v2_audio.log 2>&1 || true; cp audio/timing_film.json.bak audio/timing.json
ffmpeg -v error -y -i build/v2_video.mp4 -i build/v2_audio.wav -c:v copy -c:a aac -b:a 256k -movflags +faststart build/KingsMountain_V2_documentary.mp4
python3 ../tools/doc_kit/qa_gates.py build/KingsMountain_V2_documentary.mp4 | tail -3; echo RUN V1 V2 DONE
