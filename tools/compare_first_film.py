#!/usr/bin/env python3
"""The new film beside the first film (Kings Mountain #30), moment against moment: what the critics MUST look at before they score.
usage (repo root):  python3 tools/compare_first_film.py FILM MOVIE.mp4 [--start S]     -> FILM/critics/first_film/<moment>.jpg, upper half = the first film, lower half = this film
                      --start S   the film second of the movie's first frame (a moving sample or a part); moments outside the movie are named and left out
                    python3 tools/compare_first_film.py --reference KINGSMOUNTAIN.mp4   makes the first film's halves again (research/first_film/*.jpg, stills, in git, so nobody needs the film itself)
Moments (found by tools/check_first_film.py from the edit): 1_armies = the desk scene where the armies march most before the main battle; 2_dive = 3 s before to 3 s after the dive into it;
3_battle = its scene with the commanders longest on screen; 4_rise = the way back to the desk; 5_end = the last picture. 12 frames each, evenly spaced, the film second under each."""
import argparse, json, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, f"{R}/tools"); import check_first_film as C
W, H, CAP, COLS = 480, 270, 26, 4; FONT = ImageFont.load_default(20)
def moments(X):
    B = max(X["battles"], key=lambda b: b["end"] - b["at"]); by = {d["id"]: d for d in X["scenes"]}; prev = max([b["end"] for b in X["battles"] if b["end"] <= B["at"]], default=0)
    desk = [d for d in X["scenes"] if d["kind"] == "desk" and prev - .01 <= d["at"] < B["at"]]; M = {}
    if desk: d = max(desk, key=lambda d: d["march"]); M["1_armies"] = (d["at"] + .5, d["at"] + d["sec"] - .5)
    M["2_dive"] = (B["at"] - 3, B["at"] + 3); d = max((by[i] for i in B["scenes"]), key=lambda d: (d["commander_sec"], d["sec"])); M["3_battle"] = (d["at"] + .3, d["at"] + d["sec"] - .3)
    if "out" in B: M["4_rise"] = (B["end"] - 1.5, B["end"] + 4.5)
    M["5_end"] = (X["seconds"] - 4, X["seconds"] + 7); return M
def strip(movie, a, b, start, label):
    n = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", movie], capture_output=True, text=True).stdout or 0); T = [a + (b - a) * i / 11 for i in range(12)]
    if T[0] < start - .01 or T[-1] > start + n + .5: return None
    im = Image.new("RGB", (W * COLS, 34 + 3 * (H + CAP)), "#15130f"); d = ImageDraw.Draw(im); d.text((10, 6), label, fill="#e9d9ae", font=FONT)
    for i, t in enumerate(T):
        r = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{min(max(t - start, 0), n - .1):.3f}", "-i", movie, "-frames:v", "1", "-vf", f"scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
        if len(r) != W * H * 3: raise SystemExit(f"no frame at {t:.2f} s in {movie}")
        x, y = i % COLS * W, 34 + i // COLS * (H + CAP); im.paste(Image.frombytes("RGB", (W, H), r), (x, y)); d.text((x + 6, y + H + 2), f"{int(t // 60)}:{t % 60:04.1f}", fill="#c9bfa8", font=FONT)
    return im
def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument("film", nargs="?"); a.add_argument("movie", nargs="?"); a.add_argument("--start", type=float, default=0); a.add_argument("--reference"); a = a.parse_args()
    D = f"{R}/research/first_film"
    if a.reference:
        for k, (x, y) in moments(json.load(open(C.REF))["detail"]).items(): strip(a.reference, x, y, 0, f"THE FIRST FILM (Kings Mountain): {k[2:]}").save(f"{D}/{k}.jpg", quality=88); print(f"research/first_film/{k}.jpg")
        return
    if not a.film or not a.movie: sys.exit(__doc__)
    F = os.path.abspath(os.path.join(R, a.film)); O = f"{F}/critics/first_film"; os.makedirs(O, exist_ok=True); _, X = C.measure(F); M = moments(X); made = 0
    for f in sorted(x for x in os.listdir(D) if x.endswith(".jpg")):
        k = f[:-4]; s = strip(a.movie, *M[k], a.start, f"THIS FILM ({os.path.basename(F)}): {k[2:]}") if k in M else None
        if s is None: print(f"{k}: {'not in this movie' if k in M else 'THIS FILM HAS NO SUCH MOMENT'}"); continue
        r = Image.open(f"{D}/{f}"); im = Image.new("RGB", (r.width, r.height + s.height + 8), "#e9d9ae"); im.paste(r, (0, 0)); im.paste(s, (0, r.height + 8)); im.save(f"{O}/{f}", quality=88); made += 1; print(os.path.relpath(f"{O}/{f}", R))
    if not made: sys.exit("nothing to compare: no moment lies inside this movie (--start?)")
if __name__ == "__main__": main()
