"""LOOK LOCK v2: the shots file for the --mp4 flash-sync check, from the BUILT scenes of a film (data-shots + data-cannon written by
BW.finish: [scene time, screen x, screen y]). Each scene window is given as SCENE_DIR:SHARE_START_FRAME:SCENE_START_SECONDS (the scene time
at that share frame; the render starts on the frame grid). Writes [[share frame, x, y, label], ...].
usage: python3 make_shots.py OUT.json marion/scenes/<scene>:<share frame>:<scene start s> ...
e.g. r22: make_shots.py shots.json marion/scenes/test-bw-hook-a:0:0 marion/scenes/test-bw-m3d:732:40.0 marion/scenes/test-bw-m3f:1162:3.2667"""
import glob, html, json, re, subprocess, sys
CH = glob.glob("/root/.cache/hyperframes/chrome/chrome-headless-shell/*/chrome-headless-shell-linux64/chrome-headless-shell")[0]
out, S = sys.argv[1], []
for arg in sys.argv[2:]:
    d, f0, t0 = arg.rsplit(":", 2); f0, t0 = int(f0), round(float(t0) * 30)
    dom = subprocess.run([CH, "--headless", "--no-sandbox", "--disable-gpu", "--allow-file-access-from-files", "--virtual-time-budget=4000", "--dump-dom", f"file://{d}/index.html"], capture_output=True, text=True, timeout=300).stdout
    g = lambda a: json.loads(html.unescape(m.group(1))) if (m := re.search(r'<html[^>]*' + a + r'="([^"]*)"', dom)) else []
    for kind, lab in (("data-shots", "musket"), ("data-cannon", "cannon")):
        S += [[f0 + round(t * 30) - t0, x, y, f"{d.rstrip('/').split('/')[-1]} {lab}"] for t, x, y in g(kind)]
json.dump(sorted(S), open(out, "w")); print(len(S), "shots ->", out)
