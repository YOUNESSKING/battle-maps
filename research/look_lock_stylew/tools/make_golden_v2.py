"""LOOK LOCK v2: extract the golden frames from the approved r22 share (owner 2026-11-30) into golden/ (+ golden.json).
r22 frame map (30 fps, research/style_tests/stylew_borrow/tools/splice_r22.py + NOTES r18-r22):
  0-257     the opening dive (dive_v6copy, rendered at 1280 x 720 and lanczos'd) + the seam (opening_seam_r22.py), 252-257 = crossfade into hook-a
  258-525   test-bw-hook-a (scene time = frame / 30), 526-533 crossfade
  526-739   test-bw-hook-b windows B (from 526: scene 29.3333 + k/30) and B2 (from 608: scene 44.2333 + k/30)
  732-1169  test-bw-m3d (scene 40.0 + (frame - 732) / 30), 1162-1169 crossfade
  1162-2301 test-bw-m3f (scene 3.2667 + (frame - 1162) / 30)
local = the moment can be rendered locally from the test scene (SwiftShader); mp4 = compared only against a rendered mp4 (the dive is a
separate page rendered frame by frame; the hook scene times out in the local snapshot).
usage: python3 make_golden_v2.py R22.mp4"""
import json, os, subprocess, sys
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(os.path.dirname(HERE), "golden"); os.makedirs(OUT, exist_ok=True)
MP4 = sys.argv[1]
FULL = [0, 0, 1920, 1080]; CAN = [800, 150, 1400, 620]; MUS = [700, 250, 1300, 520]
BUILD = {"test-bw-hook-a": "lowcountry hook-1 hook-2 --inset santee", "test-bw-hook-b": "lowcountry hook-3 hook-5 --inset santee --inset blackriver",
         "test-bw-m3d": "congaree m3-7 m3-9", "test-bw-m3f": "edisto m3-11 m3-12"}
def where(n):
    if n <= 257: return "dive", None, None
    if n <= 525: return "hook-a", "test-bw-hook-a", n / 30
    if n < 608: return "B", "test-bw-hook-b", round(29.3333333 + (n - 526) / 30, 4)
    if n < 732: return "B2", "test-bw-hook-b", round(44.2333333 + (n - 608) / 30, 4)
    if n < 1162: return "D", "test-bw-m3d", round(40.0 + (n - 732) / 30, 4)
    return "C", "test-bw-m3f", round(3.2666667 + (n - 1162) / 30, 4)
G = [  # id, frame, block, crop, how, what
 ("dive_1s0", 30, "dive", FULL, "mp4", "the opening dive 1.0 s: v6 fair cumulus over our Lowcountry map, plaque 1780, British boxes, flags"),
 ("dive_4s0", 120, "dive", FULL, "mp4", "4.0 s: ONE ROAD stamp + the road trace, wagons on the Charleston road, clouds"),
 ("dive_5s9", 177, "dive", FULL, "mp4", "5.9 s: the push toward Nelson's Ferry"),
 ("dive_6s3", 189, "dive", FULL, "mp4", "6.3 s: falling, the deck begins"),
 ("dive_6s6", 198, "dive", FULL, "mp4", "6.6 s: inside the cumulus deck (boxes fade under cloud)"),
 ("dive_7s0", 210, "dive", FULL, "mp4", "7.0 s: the white-out at the swap SW (no red markers)"),
 ("seam_7s6", 228, "seam", FULL, "mp4", "7.6 s: emerging over the Santee, stratus tearing"),
 ("seam_8s2", 246, "seam", FULL, "mp4", "8.2 s: landed, the dive plaque tracked onto r15's plate box, Nelson's Ferry label"),
 ("seam_8s6", 258, "seam", FULL, "mp4", "8.6 s: after the crossfade into the 2D hook scene (one plate, THE ARMIES, the wagons)"),
 ("guard_flash1", 450, "musket.night", [650, 330, 1000, 600], "mp4", "guard shot 1 (15.000 s): flash on its sound frame"),
 ("guard_flash2", 457, "musket.night", [650, 330, 1000, 600], "mp4", "guard shot 2 (15.233 s): flash on its sound frame"),
 ("gold_title", 705, "gold.title", [230, 330, 1690, 700], "local", "the 3D gold title + THREE GREATEST TACTICAL MOVES"),
 ("plaque_key_day", 900, "plaque + key", [0, 0, 340, 130], "local", "pocket-watch plaque (1781 / 12 May) + THE ARMIES key (the owner's choice for borrow films)"),
 ("cannon_flash", 1039, "cannon", CAN, "local", "cannon frame 1039: r15 fireball on its sound frame"),
 ("cannon_1s", 1069, "cannon", CAN, "local", "cannon +1 s: the 5-lobe cloud at the gun, drifting away from the fort"),
 ("cannon_3s", 1129, "cannon", CAN, "local", "cannon +3 s: the lobed cloud thinning, the fort readable (white flag)"),
 ("focus_circle", 1368, "focus", FULL, "local", "the focus light circle on 'in a thick wood'"),
 ("volley_0s1", 1904, "musket.day", MUS, "local", "volley +0.1 s: tongues + white bursts on the shot frames, aimed (auto-aim) at the red boxes"),
 ("volley_0s5", 1916, "musket.day", MUS, "local", "volley +0.5 s: per-muzzle jets + white bursts"),
 ("volley_2s", 1961, "musket.day", MUS, "local", "volley +2 s: the engine haze per muzzle, in front of the line"),
 ("haze_5s", 2051, "musket.day", MUS, "local", "volley 1 +5 s: its haze gone (the buckshot ripple's haze still drifting)"),
 ("wipe_out", 2142, "wipe", [750, 250, 1300, 560], "local", "wipe-out of the second red box"),
 ("rout", 2219, "rout", [750, 300, 1300, 700], "local", "rout: pieces scatter, one straggler"),
 ("ledger", 2290, "ledger", [1240, 60, 1880, 380], "local", "parchment ledger (3 rows) + the plaque"),
]
out = []
for gid, n, block, crop, how, what in G:
    w, scene, st = where(n); f = os.path.join(OUT, gid + "_tmp.png")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{n / 30 - 0.005:.4f}", "-i", MP4, "-frames:v", "1", f], check=True)
    im = Image.open(f).convert("RGB"); os.remove(f)
    c = im.crop(crop); c = c.resize((c.size[0] // 2, c.size[1] // 2), Image.LANCZOS) if c.size[0] > 1000 else c
    c.save(os.path.join(OUT, gid + "_crop.png"), optimize=True); im.resize((960, 540), Image.LANCZOS).save(os.path.join(OUT, gid + "_full.png"), optimize=True)
    e = {"id": gid, "frame": n, "share_t": round(n / 30, 4), "window": w, "block": block, "what": what, "crop": crop, "crop_png": gid + "_crop.png", "full_png": gid + "_full.png", "compare": how}
    if scene: e.update(scene=scene, scene_t=st, build=BUILD[scene])
    if scene == "test-bw-hook-b": e["lores_clouds"] = True
    out.append(e)
json.dump({"source": "research/style_tests/stylew_borrow/stylew_borrow_test_r22_share.mp4", "lock": "v2 = r22 (owner 2026-11-30: \"Ok lets do it\")",
           "note": "frame = r22 share frame (30 fps); crop PNGs wider than 1000 px are stored at half size (compared at half size); compare 'local' = the test scene is rendered locally at scene_t and compared (tier 1 vs r22, tier 2 vs golden/local/); 'mp4' = only a rendered mp4 in the r22 layout is compared. lores_clouds: hook-b's leftover r13 cloud systems at low resolution in the local copy (SwiftShader timeout); not under test.",
           "frames": out}, open(os.path.join(OUT, "golden.json"), "w"), indent=1)
print(len(out), "golden frames")
