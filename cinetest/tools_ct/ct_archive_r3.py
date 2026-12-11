"""Round 3 (two-minute version) archive clips for the Gettysburg ending, with the same helpers as ct_archive.py (locked archive_shots.py
photo_shot: depth, parallax cut-out, projector frame; typed caption; warm side light):
  gettys.mp4 : T. H. O'Sullivan, "View of Gettysburg from Cemetery Hill", July 1863 (LoC 2014646001, no known restrictions; meade/assets/media)
  buford.mp4 : Brig. Gen. John Buford, Brady studio glass negative (LoC cwpb 06372, 2018666398, no known restrictions)
  gregg.mp4  : Brig. Gen. David McM. Gregg, Brady studio glass negative (LoC cwpb 05643, 2018666429, no known restrictions)
usage (from cinetest/): python3 tools_ct/ct_archive_r3.py   -> build/arch/{gettys,buford,gregg}.mp4"""
import os
SRC = open(os.path.join(os.path.dirname(__file__), "ct_archive.py")).read()
exec(SRC[:SRC.index("# ---------------------------------------------------------------- U3 portrait")])   # the helpers only
WIN_R3 = {"gettys": 4.2, "buford": 5.2, "gregg": 6.8}
M = "/home/user/battle-maps/meade/assets/media"
ONLY = os.environ.get("ONLY", "gettys,buford,gregg").split(",")
SHOTS = {
  "gettys": ({"photo": f"{M}/archive_gettysburg_town_cemhill.jpg", "move": "left", "focus": [0.5, 0.5], "trim": 0.03, "depth": True, "frame": True},
             ["GETTYSBURG", "JULY 1863"], False),
  "buford": ({"photo": f"{R}/assets_ct/arch_buford.jpg", "move": "in", "focus": [0.42, 0.33], "trim": [0.05, 0.08, 0.05, 0.05], "parallax": True, "depth": True, "frame": True},
             ["BRIG. GEN. JOHN BUFORD", "GETTYSBURG · 1 JULY 1863"], True),
  "gregg": ({"photo": f"{R}/assets_ct/arch_dgregg_tight.jpg", "move": "in", "focus": [0.55, 0.42], "trim": 0.0, "parallax": True, "depth": True, "frame": True},
            ["BRIG. GEN. DAVID McM. GREGG", "EAST CAVALRY FIELD · 3 JULY 1863"], True)}
for nm, (sh, cap, light) in SHOTS.items():
    if nm not in ONLY: continue
    raw = f"{OUT}/{nm}_raw.mp4"; A.photo_shot(sh, WIN_R3[nm], raw, W, H, ENC)
    post(raw, f"{OUT}/{nm}.mp4", lambda fr, t, cap=cap, light=light: caption_layer(side_light(fr) if light else fr, t, cap, [44, 28], 250, 820))
print("ok r3", [f for f in os.listdir(OUT) if f.split(".")[0] in WIN_R3])
