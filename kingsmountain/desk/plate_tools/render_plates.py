"""Render the desk plates of desk/plates.json with Blender (outside the repo), one at a time; finished ones are skipped; safe to re-run.
usage: python3 desk/plate_tools/render_plates.py [name ...] [--list] [--samples 16] [--res 2560x1440: a quick set, use another PLATES_DIR] [--regrade]
env: FIRST_LIGHT_WORK (default /home/user/kits/first-light/work_kingsmountain), BLENDER, PLATES_DIR (default WORK/plates)
A plate = <name>.png (Blender) -> <name>.jpg (graded: light evened from west to east, see grade()) + <name>.corners.json."""
import fcntl, hashlib, json, os, subprocess, sys, time
import numpy as np
from PIL import Image, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import plate_colour as pc
Image.MAX_IMAGE_PIXELS = None
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); W = os.environ.get("FIRST_LIGHT_WORK", "/home/user/kits/first-light/work_kingsmountain"); PD = os.environ.get("PLATES_DIR", f"{W}/plates")
B = os.environ.get("BLENDER") or next((p for p in ('/opt/blender/blender-4.4.1-linux-x64/blender', '/home/user/kits/blender-4.4.1-linux-x64/blender') if os.path.exists(p)), '/opt/blender/blender-4.4.1-linux-x64/blender')
def sheet(name, p): return f"{K}/sheets/{name.split('/')[0]}/sheet{'_nokey' if p.get('print') == 'nokey' else ''}.jpg"
def args(p): return [f"{K}/{x}" if x == "desk_pages.json" else x for x in p["args"].split()]
def key(name, p, samples):
    sh = sheet(name, p); h = hashlib.sha256(open(sh, "rb").read()); h.update(json.dumps([p["res"], p["args"], samples]).encode()); h.update(open(f"{K}/desk_pages.json", "rb").read() if "--pages" in p["args"] else b""); return h.hexdigest()[:16]
def grade(name, p):
    """Even the set's light over the print: fit log(plate / flat sheet) with a smooth quadratic over the sheet and take back part of it (plate_colour.WARMTH), then the map's colours."""
    o = f"{PD}/{name}"; c = json.load(open(o + ".corners.json")); im = Image.open(o + ".png").convert("RGB"); w, h = im.size; q = 8
    a = np.asarray(im.resize((w // q, h // q), Image.BOX)).astype(float); s = Image.open(sheet(name, p)).convert("RGB")
    M = np.array(c["flat_mapping"]["through_print_corners_flat"]["matrix_print_unit_square_to_pixels"]); inv = np.linalg.inv(M)
    yy, xx = np.mgrid[0:a.shape[0], 0:a.shape[1]]; P = np.stack([(xx.ravel() + .5) * q, (yy.ravel() + .5) * q, np.ones(xx.size)]); U = inv @ P; u, v = U[0] / U[2], U[1] / U[2]; ok = (u > .01) & (u < .99) & (v > .01) & (v < .99) & (U[2] * np.sign(U[2].max()) > 0)
    sm = np.asarray(s.resize((720, 405), Image.BOX)).astype(float); ref = sm[np.clip((v * 405).astype(int), 0, 404), np.clip((u * 720).astype(int), 0, 719)].mean(-1); lum = a.reshape(-1, 3).mean(-1)
    F = lambda u, v: np.stack([np.ones_like(u), u, v, u * u, u * v, v * v], 1); L = np.log((lum + 4) / (ref + 4)); k, *_ = np.linalg.lstsq(F(u[ok], v[ok]), L[ok], rcond=None)
    uc, vc = np.clip(u, 0, 1), np.clip(v, 0, 1); uc = np.where(U[2] * np.sign(U[2][ok].mean()) > 0, uc, .5); fit = F(uc, vc) @ k; mean = L[ok].mean(); g = -(1 - pc.KEEP(pc.WARMTH)) * (fit - mean) + np.clip(-.10 - mean, -.1, .32)
    g = Image.fromarray(np.exp(g).reshape(a.shape[:2]).astype("float32")).filter(ImageFilter.GaussianBlur(6)) if False else Image.fromarray(np.exp(g).reshape(a.shape[:2]).astype("float32"))
    if p["cls"] == "desk":      # the set is nearly black left of the sheet: lift the desk so that the pages lying there read
        X = np.clip(1 - (xx + .5) / xx.shape[1] / .34, 0, 1); g = Image.fromarray((np.asarray(g) * (1 + .55 * X * X * (3 - 2 * X))).astype("float32"))
    G = np.asarray(g.resize((w, h), Image.BICUBIC))[..., None]; x = np.asarray(im).astype("float32") / 255 * G; x = np.where(x > .8, .8 + .2 * np.tanh((x - .8) / .2), x)
    # the map itself back to the colours of its sheet (hue and saturation of look 2j; the desk, the props and the paper keep the picture above): plate_colour.py
    base = (np.clip(x, 0, 1) * 255 + .5).astype("uint8"); raw = np.asarray(im); lat = np.array(c["print_grid"]["points"], "float32"); k2 = pc.fit(raw, lat, np.asarray(s)); uv, m = pc.uv_mask(lat, w, h)
    Image.fromarray(pc.apply(raw, uv, m, k2, pc.LEVEL, base=base)).save(o + ".tmp.jpg", quality=94, subsampling=0); os.replace(o + ".tmp.jpg", o + ".jpg")      # a new file: built scenes hold hard links to the old one
    print(f"graded {name}: gain {G.min():.2f}..{G.max():.2f}", flush=True)
def main():
    A = sys.argv[1:]; res = A[A.index("--res") + 1] if "--res" in A else None; samples = int(A[A.index("--samples") + 1]) if "--samples" in A else 16; R = json.load(open(f"{K}/plates.json"))["plates"]; names = [a for a in A if "/" in a] or list(R)
    lock = open("/tmp/blender_corners.lock" if "--corners" in A else "/tmp/blender_plates.lock", "w"); "--list" in A or fcntl.flock(lock, fcntl.LOCK_EX)
    for n in names:
        p = dict(R[n]); p["res"] = res or p["res"]; o = f"{PD}/{n}"; k = key(n, p, samples); os.makedirs(os.path.dirname(o), exist_ok=True); done = os.path.exists(o + ".jpg") and os.path.exists(o + ".key") and open(o + ".key").read() == k
        if "--list" in A: print(n, "ready" if done else "MISSING"); continue
        if "--corners" in A:      # only the registration file again (2 s)
            subprocess.run(["bash", f"{W}/render_plate_aim.sh", sheet(n, p), f"/tmp/corners_{os.getpid()}", "--sheet", "print", "--paper", "b9a985", "--flag-clear", "40", "--dof", "sharp", "--grid", "65x37", "--res", p["res"], "--no-render", *args(p)], env={**os.environ, "BLENDER": B, "DRIVER": f"{K}/plate_tools/km_plate_aim.py"}, capture_output=True, check=True); os.replace(f"/tmp/corners_{os.getpid()}.corners.json", o + ".corners.json"); print("corners", n); continue
        if done:
            if "--regrade" in A: grade(n, p)
            continue
        t = time.time(); print(time.strftime("%H:%M:%S"), "render", n, p["res"], flush=True)
        r = subprocess.run(["nice", "-n", "5", "bash", f"{W}/render_plate_aim.sh", sheet(n, p), o, "--sheet", "print", "--paper", "b9a985", "--flag-clear", "40", "--dof", "sharp", "--grid", "65x37", "--samples", str(samples), "--res", p["res"], "--threads", "4", *args(p)], env={**os.environ, "BLENDER": B, "DRIVER": f"{K}/plate_tools/km_plate_aim.py"}, capture_output=True, text=True)
        if r.returncode or not os.path.exists(o + ".png"): print("FAILED", n, (r.stdout + r.stderr)[-900:], flush=True); continue
        grade(n, p); open(o + ".key", "w").write(k); print(time.strftime("%H:%M:%S"), "done", n, f"{time.time() - t:.0f} s", flush=True)
if __name__ == "__main__": main()
