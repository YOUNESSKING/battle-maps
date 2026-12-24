#!/bin/bash
# agent A: the cold open's battle (film frames 450.. = opening + s2 + s3 + s4), the look-lock --mp4 gate and the proof sheet. usage: bash tools/proof_battle_A.sh
set -e; cd /home/user/battle-maps/kingsmountain; R=renders_v5; K=$PWD; O=build/battle_A.mp4; N="fps=30,format=yuv420p,setsar=1,setpts=PTS-STARTPTS"
ffmpeg -v error -y -i $R/s1_open.mp4 -i $R/s2.mp4 -i $R/s3.mp4 -i $R/s4.mp4 -filter_complex "[0:v]trim=start_frame=480,$N[a];[1:v]trim=end_frame=737,$N[b];[2:v]trim=end_frame=445,$N[c];[3:v]$N[d];[a][b][c][d]concat=n=4:v=1:a=0[o]" -map "[o]" -c:v libx264 -preset fast -crf 14 -pix_fmt yuv420p -r 30 $O
(cd .. && python3 research/look_lock_stylew/tools/make_shots.py $K/build/shots_A.json $K/scenes_v5/s2:149:0 $K/scenes_v5/s3:886:0 $K/scenes_v5/s4:1331:0 && python3 research/look_lock_stylew/tools/check_look_lock.py --mp4 $K/$O --film --shots $K/build/shots_A.json 2>&1 | tail -12)
python3 - <<'P'
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
cap = cv2.VideoCapture("build/battle_A.mp4"); f1 = ImageFont.truetype("tools/oswald-latin-700-normal.ttf", 20)
def fr(film):
    n = round(film * 30) - 480; cap.set(cv2.CAP_PROP_POS_FRAMES, n); ok, im = cap.read(); assert ok, film; return Image.fromarray(im[..., ::-1])
S = [(17.3, "the dive starts to fall, 2h boxes"), (18.1, "the ring closes in"), (19.3, "out of the cloud"), (20.6, "s1: the ring round an empty crest"),
 (21.1, "s2: back at the beginning, three red boxes"), (25.5, "VIRGINIA"), (28.4, "the columns ride round"), (31.95, "surrounded"), (35.1, "volley 1"), (36.4, '"charged"'), (37.05, "charge 1 at its furthest"), (38.3, "back up the slope"),
 (39.5, "charge 2, the NW slope"), (42.4, '"gave ground"'), (45.0, "volley 3"), (47.6, "Ferguson"), (50.6, '"Every other man"'), (52.9, "card on \"American\""), (55.6, "rides for the gap"), (57.0, "falls"), (58.6, "six bullets"),
 (62.0, "white flags, the firing goes on"), (70.1, "volley, a box is gone"), (72.6, "Campbell, no face"), (73.9, "ran among them (on foot)"), (75.6, "the quote")]
W, H, C = 640, 360, 4; rows = -(-len(S) // C); sh = Image.new("RGB", (W * C, (H + 26) * rows + 40 + H + 10), (20, 20, 20)); d = ImageDraw.Draw(sh)
for i, (t, s) in enumerate(S): x, y = i % C * W, i // C * (H + 26); d.text((x + 6, y), f"{t:.1f} s  {s}", font=f1, fill=(255, 225, 140)); sh.paste(fr(t).resize((W, H), Image.LANCZOS), (x, y + 26))
y = (H + 26) * rows; d.text((6, y + 6), "PHONE: 640 px wide, 1:1", font=f1, fill="white")
for i, t in enumerate((28.4, 48.6, 62.0, 75.6)): sh.paste(fr(t).resize((W - 8, (W - 8) * 9 // 16), Image.LANCZOS), (i * W + 4, y + 40))
sh.save("build/sheets/coldopen_battle_proof.jpg", quality=88); print("build/sheets/coldopen_battle_proof.jpg", sh.size)
P
