"""Which stills of the 3D desk does the film need? Reads every built scene's camera track (desk/scenes_p/*/), tests imagined plates against each
moment and picks the fewest plates that keep every frame sharp and inside a picture.
usage: python3 desk/plates_plan.py [SCENE ...] [--write] | --scenes      (default scenes: all desk scenes; --write puts the plates into desk/plates.json)
Classes by camera scale s: whole < .46, half .46-.80, low .80-1.72 (close and low), top > 1.72 (nearly straight down, before a dive), desk = the
camera is off the sheet (the printed pages beside it); corner = the low view across the desk, only by D.view or desk/plate_views.json. Prints per sheet the plates, per scene the share of its time each class takes and what stays uncovered."""
import glob, json, math, os, subprocess, sys
import numpy as np
K = os.path.dirname(os.path.abspath(__file__)); A = sys.argv[1:]; SC = [a for a in A if not a.startswith("-")] or [l.split()[0] for l in open(f"{K}/scenes.txt") if l.strip() and l.strip()[0] != "#"]
CLS = {"whole": dict(lo=0, hi=.46), "half": dict(lo=.46, hi=.80, tilt=30, az=6, lens=60, cover=.86, res="3840x2160"), "low": dict(lo=.80, hi=1.72, tilt=37, az=7, lens=60, cover=.54, res="3840x2160"), "top": dict(lo=1.72, hi=9, tilt=10, az=0, lens=60, cover=.30, res="2880x1620")}
ORDER = [l.split()[0] for l in open(f"{K}/scenes.txt") if l.strip() and l.strip()[0] != "#"]          # film order = render order
PW = 15 * 5076 / 5400; PH = PW * 9 / 16; SW, SH = 5760, 3240
def hom(aim, cover, tilt, az, lens, W, H, sensor=30.0):
    """sheet px -> plate px for a camera like km_plate_aim.py --aim --cover (flat sheet)"""
    ty = sensor / 2 / lens; d = cover * PW / (2 * ty * W / H); t, a = math.radians(tilt), math.radians(az); c = np.array([(aim[0] - .5) * PW, (.5 - aim[1]) * PH, 0.]); pos = c + d * np.array([math.sin(t) * math.sin(a), -math.sin(t) * math.cos(a), math.cos(t)])
    z = (pos - c) / np.linalg.norm(pos - c); x = np.cross([0, 1, 0], z); x /= np.linalg.norm(x); y = np.cross(z, x); Rm = np.stack([x, y, z]); f = H / 2 / ty
    KM = np.array([[f, 0, -W / 2], [0, -f, -H / 2], [0, 0, -1.]]); P = KM @ np.column_stack([Rm[:, 0], Rm[:, 1], -Rm @ pos]); return P @ np.array([[PW / SW, 0, -PW / 2], [0, -PH / SH, PH / 2], [0, 0, 1.]])
def fits(M, W, H, S):
    """S = n x 3 camera states (sheet px, scale) -> True where the frame lies in the picture and is enlarged at most 1.6x"""
    x, y, s = S.T; w = M[2, 0] * x + M[2, 1] * y + M[2, 2]; u, v = (M[0, 0] * x + M[0, 1] * y + M[0, 2]) / w, (M[1, 0] * x + M[1, 1] * y + M[1, 2]) / w
    g = np.hypot((M[0, 0] - M[2, 0] * u) / w, (M[1, 0] - M[2, 0] * v) / w); z = s / g; m = 50 / z; hx, hy = 960 / z - m, 540 / z - m
    return (z <= 1.6) & (z >= 1920 / W * .97) & (u >= hx) & (u <= W - hx) & (v >= hy) & (v <= H - hy)
JS = """const r=require('child_process').execSync('npm root -g').toString().trim();const {chromium}=require(r+'/playwright');(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']}),o={};for(const d of process.argv.slice(1)){const p=await b.newPage();await p.goto('file://'+d+'/index.html');o[d.split('/').pop()]=await p.evaluate(()=>{const R=[];for(let t=0;t<D.DUR;t+=.2){const c=D.camAt(t);R.push([c.x,c.y,c.s]);}return R;});await p.close();}console.log(JSON.stringify(o));await b.close();})();"""
def scenes():
    """--scenes: which plates each built scene really uses (from desk/scenes_p/*/land.json) -> desk/plates_plan.json; a scene then only waits for its own plates"""
    out = {}
    for s in ORDER:
        f = f"{K}/scenes_p/{s}/land.json"
        if not os.path.exists(f): continue
        L = json.load(open(f)); sh = json.load(open(f"{K}/scenes_p/{s}/scene.json"))["sheet"]
        if not L.get("plates"): print("no plates in", s, "(drawn desk): build it with plates first"); continue
        out[s] = {"sheet": sh, "plates": sorted({f"{sh}/{r['plate']}" for r in L["plates"]} | {f"{sh}/whole", f"{sh}/whole_nokey"})}; print(f"{s:4s}", ", ".join(x.split("/")[1] for x in out[s]["plates"]))
    json.dump({"_": "Written by plates_plan.py --scenes. build_desk.py --plates waits only for these plates.", "scenes": out}, open(f"{K}/plates_plan.json", "w"), indent=1)
def main():
    dirs = [f"{K}/scenes_p/{s}" for s in SC if os.path.exists(f"{K}/scenes_p/{s}/index.html")]; T = json.loads(subprocess.run(["node", "-e", JS, *dirs], capture_output=True, text=True, check=True).stdout); by = {}
    for s, v in T.items(): by.setdefault(json.load(open(f"{K}/scenes_p/{s}/scene.json"))["sheet"], []).append((s, np.array(v)))
    plan = {}; left = {}; use = {}
    for sh, L in sorted(by.items()):
        S = np.concatenate([v for _, v in L]); own = np.concatenate([[s] * len(v) for s, v in L]); off = np.maximum.reduce([-S[:, 0], S[:, 0] - SW, -S[:, 1], S[:, 1] - SH]) > 90; plan[f"{sh}/whole"] = {"cls": "whole", "res": "3840x2160", "args": "--view whole --lens 90 --frame-margin .13"}; plan[f"{sh}/whole_nokey"] = {**plan[f"{sh}/whole"], "print": "nokey"}
        if off.any(): plan[f"{sh}/desk"] = {"cls": "desk", "res": "3840x2160", "print": "nokey", "args": "--aim=-.215,.62 --cover .74 --tilt 27 --azimuth 7 --lens 60 --props pencils --pages desk_pages.json"}
        plan[f"{sh}/corner"] = {"cls": "corner", "res": "3840x2160", "print": "nokey", "args": "--view whole --tilt 48 --azimuth 14 --lens 70 --props on"}
        for c in ("half", "low", "top"):
            q = CLS[c]; W, H = map(int, q["res"].split("x")); I = np.where(~off & (S[:, 2] >= q["lo"]) & (S[:, 2] < q["hi"]))[0]; todo = np.ones(len(I), bool); k = 0
            while todo.sum() > (12 if c != "top" else 5):       # under about 2.5 s of film: a neighbour plate or the whole sheet carries it
                best = None
                for az in ((q["az"], -q["az"]) if q["az"] else (0,)):
                    for ax in np.arange(.06, .95, .04):
                        for ay in np.arange(.06, .95, .04):
                            f = fits(hom((ax, ay), q["cover"], q["tilt"], az, q["lens"], W, H), W, H, S[I]); n = (f & todo).sum() + (.5 if (az > 0) == (k % 2 == 0) else 0)
                            if best is None or n > best[0]: best = (n, ax, ay, az, f)
                if best[0] < 8: break
                n, ax, ay, az, f = best; use[f"{sh}/{c}_{chr(97 + k)}"] = sorted(set(own[I[f & todo]])); todo &= ~f; name = f"{sh}/{c}_{chr(97 + k)}"; k += 1; plan[name] = {"cls": c, "res": q["res"], "print": "nokey", "args": f"--aim {ax:.2f},{ay:.2f} --cover {q['cover']} --tilt {q['tilt']} --azimuth {az} --lens {q['lens']}"}
                print(f"{name:22s} aim {ax:.2f},{ay:.2f} az {az:+d}  carries {int(n) / 5:.0f} s  ({', '.join(sorted(set(own[I[f]])))})")
            for s in sorted(set(own[I[todo]])): left[(s, c)] = (own[I[todo]] == s).sum() / 5
    print(len(plan), "plates:", ", ".join(plan)); print("uncovered by its own class (a neighbour carries it):", {f"{s} {c}": round(v, 1) for (s, c), v in left.items()} or "nothing")
    if "--write" in A: J = json.load(open(f"{K}/plates.json")); first = lambda n: min([ORDER.index(x) for x in use.get(n, []) if x in ORDER] or [min(ORDER.index(x) for x, _ in by[n.split("/")[0]] if x in ORDER)]); J["plates"] = dict(sorted(plan.items(), key=lambda kv: (first(kv[0]), "corner" in kv[0], kv[0]))); json.dump(J, open(f"{K}/plates.json", "w"), indent=1); print("written to desk/plates.json")
scenes() if "--scenes" in A else main()
