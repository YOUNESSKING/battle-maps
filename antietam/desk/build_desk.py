"""Build one desk scene as a hyperframes project.
usage: python3 desk/build_desk.py SCENE SHEET FIRST_PARA LAST_PARA [--pre S] [--post S] [--audio DIR] [--no-lint]
  SCENE  -> desk/scenes-src/SCENE.js (plain JS that uses D)            SHEET -> desk/sheets/SHEET/ (make_sheet.py)
  duration = start of FIRST_PARA .. start of the paragraph after LAST_PARA (end of the audio when it is the last), from audio/timing.json;
  --pre starts S earlier (the opening: 1.0), --post runs S longer; --end-word "At first" ends the scene on these words of LAST_PARA. Word times (audio/word_times.json) become scene seconds.
Output desk/scenes/SCENE/ = index.html, data.js, scene.js, kit/, assets/ (hard links), hyperframes.json. Every "x.jpg|png|webp" named in the
scene script is looked for in desk/assets, assets/media/archive, assets/media, assets and linked; a missing file stops the build."""
import argparse, glob, json, os, re, shutil, subprocess, sys
K = os.path.dirname(os.path.abspath(__file__)); KM = os.path.dirname(K); R = os.path.dirname(KM)
a = argparse.ArgumentParser(); [a.add_argument(x) for x in ("scene", "sheet", "first", "last")]; a.add_argument("--pre", type=float, default=0); a.add_argument("--post", type=float, default=0); a.add_argument("--end-word", default=""); a.add_argument("--audio", default=f"{KM}/audio"); a.add_argument("--no-lint", action="store_true"); a.add_argument("--plates", nargs="?", const="on", default=os.environ.get("DESK_PLATES") or None, help="on = the 3D desk stills (desk/scenes_p/SCENE); partial = with whatever plates exist (proofs)"); a = a.parse_args()
def key(p): return p.get("key") or re.match(r"[A-Z ]*:?\s*([\w-]+)", p["tag"])[1]
T = json.load(open(f"{a.audio}/timing.json")); W = json.load(open(f"{a.audio}/word_times.json")); P = T["paragraphs"]; ks = [w["key"] for w in W["paragraphs"]]
if len(ks) != len(P): sys.exit(f"timing.json has {len(P)} paragraphs, word_times.json {len(ks)}: re-run word_times.py")
bad = [k for k, p, w in zip(ks, P, W["paragraphs"]) if abs(p["start"] - w["start"]) > .05]
if bad: sys.exit(f"timing.json and word_times.json disagree on {bad}: re-run word_times.py")
kx = lambda k: ks.index(k if k in ks else "DESK: " + k); i0, i1 = kx(a.first), kx(a.last); t0 = P[i0]["start"] - a.pre; t1 = (P[i1 + 1]["start"] if i1 + 1 < len(P) else T["duration"]) + a.post
if a.end_word:      # the scene ends on this word of LAST_PARA (a short desk scene before a dive)
    ws = W["paragraphs"][i1]["words"]; low = [re.sub(r"\W", "", w["w"].lower()) for w in ws]; q = [re.sub(r"\W", "", x.lower()) for x in a.end_word.replace("_", " ").split()]
    t1 = next(ws[i]["start"] for i in range(len(ws)) if low[i:i + len(q)] == q) + a.post
if t0 < -1e-6: sys.exit(f"--pre {a.pre} starts before the film")
n = round((t1 - t0) * 30); dur = n / 30
PLATES = None
if a.plates:      # stills of the real desk (outside the repo); a missing one = the drawn desk for this scene
    PD = os.environ.get("PLATES_DIR", "/home/user/kits/first-light/work_antietam/plates"); reg = {k: v for k, v in json.load(open(os.environ.get("PLATES_JSON", f"{K}/plates.json")))["plates"].items() if k.split("/")[0] == a.sheet}
    have = {k: v for k, v in reg.items() if os.path.exists(f"{PD}/{k}.jpg") and os.path.exists(f"{PD}/{k}.corners.json")}; pf = f"{K}/plates_plan.json"
    need = json.load(open(pf))["scenes"].get(a.scene, {}).get("plates") if os.path.exists(pf) else None; miss = [k for k in (need or reg) if k not in have]
    if miss: print("PLATES MISSING for", a.scene + ":", ", ".join(miss))
    if not any(v["cls"] == "whole" for v in have.values()) or (miss and a.plates != "partial"): print("-> scenes_p/ gets the drawn desk for this scene instead")
    else: PLATES = {k: v for k, v in have.items() if not need or k in need or v["cls"] == "whole"}
out = f"{K}/{'scenes_p' if a.plates else 'scenes'}/{a.scene}"; src = f"{K}/scenes-src/{a.scene}.js"; sh = f"{K}/sheets/{a.sheet}"
js = open(src).read()
if re.search(r"Math\.random|Date\.now|new Date|setTimeout|setInterval|requestAnimationFrame", js): sys.exit("scene script uses random / wall-clock calls: not deterministic")
shutil.rmtree(out, ignore_errors=True); os.makedirs(f"{out}/assets/fonts"); os.makedirs(f"{out}/kit")
def link(s, d):
    if os.path.exists(d): return
    try: os.link(os.path.realpath(s), d)
    except OSError: shutil.copy(s, d)
for f in ("cinzel-latin-600-normal.woff2", "cinzel-latin-700-normal.woff2", "eb-garamond-latin-600-normal.ttf", "eb-garamond-latin-500-italic.woff2"): link(f"{KM}/kit/fonts/{f}", f"{out}/assets/fonts/{f}")
link(f"{KM}/vendor/gsap.min.js", f"{out}/assets/gsap.min.js"); link(f"{KM}/assets/grain.png", f"{out}/assets/grain.png")
for f in ("us34_flag.png", "csa1_13_flag.png"): link(f"{R}/antietam/assets/media/{f}", f"{out}/assets/{f}")   # banner pennants (looked at: 34-star US flag, Confederate First National); never the copy of a cloned film
for f in glob.glob(f"{sh}/*"): link(f, f"{out}/assets/{os.path.basename(f)}")
ALIAS = {}      # short picture name used in the scenes -> file name in assets/media/archive
names = set(re.findall(r"""["'`]([\w\-./]+\.(?:jpe?g|png|webp))["'`]""", re.sub(r"/\*.*?\*/|(?m:^\s*//.*$)", "", js, flags=re.S))) | set(ALIAS)
for f in sorted(names):
    if os.path.exists(f"{out}/assets/{f}"): continue
    s = next((p for p in (f"{d}/{x}" for d in (f"{K}/assets", f"{KM}/assets/media/archive", f"{KM}/assets/media", f"{KM}/assets") for x in (f, ALIAS.get(f, f))) if os.path.exists(p)), None)
    if not s: sys.exit(f"image {f} not found in desk/assets, assets/media/archive, assets/media, assets")
    os.makedirs(os.path.dirname(f"{out}/assets/{f}"), exist_ok=True); link(s, f"{out}/assets/{f}")
pj = []; vf = f"{K}/plate_views.json"; VW = json.load(open(vf)).get(a.scene, []) if os.path.exists(vf) else []
KEYBOX = {"carolinas": [120, 2516, 1566, 3166], "kmwide": [120, 2516, 2048, 3167], "east": [3860, 2720, 5639, 3099], "home": [1144, 2346, 1938, 2732], "valley": [4664, 2732, 5560, 3106]}.get(a.sheet)          # sheet px of the printed key plate (sheet.jpg against sheet_nokey.jpg)
for k, v in (PLATES or {}).items():
    c = json.load(open(f"{PD}/{k}.corners.json")); fn = "plate_" + k.replace("/", "_") + ".jpg"; link(f"{PD}/{k}.jpg", f"{out}/assets/{fn}")
    pj.append(dict(key=v.get('print') != 'nokey', name=k.split("/")[1], cls=v["cls"], img=fn, w=c["width"], h=c["height"], q=c["width"] / int(v["res"].split("x")[0]), M=[x for r in c["flat_mapping"]["through_print_corners_flat"]["matrix_print_unit_square_to_pixels"] for x in r], grid=c["print_grid"]["points"]))
JOIN = (json.load(open(vf)).get("_joins", {}).get(a.scene) if os.path.exists(vf) else None) if pj else None
if JOIN and JOIN.get("guest"):      # the other sheet's plate for a join (kit/plates.js)
    k = JOIN["guest"]; c = json.load(open(f"{PD}/{k}.corners.json")); fn = "guest_" + k.replace("/", "_") + ".jpg"; link(f"{PD}/{k}.jpg", f"{out}/assets/{fn}"); XYs = [json.load(open(f"{K}/sheets/{m}/places.json"))["xy"][JOIN["at"]] for m in (a.sheet, k.split("/")[0])]
    JOIN = {**JOIN, "here": XYs[0], "there": XYs[1], "guest": dict(img=fn, w=c["width"], h=c["height"], M=[x for r in c["flat_mapping"]["through_print_corners_flat"]["matrix_print_unit_square_to_pixels"] for x in r])}
PL = json.load(open(f"{sh}/places.json")); U = json.load(open(f"{KM}/units.json"))
wt = [[p["key"], w["w"], round(w["start"] - t0, 3)] for p in W["paragraphs"] for w in p["words"]]
json.dump({"scene": a.scene, "t0": round(t0, 4), "duration": dur, "frames": n, "sheet": a.sheet, "words": wt}, open(f"{out}/scene.json", "w"))
open(f"{out}/data.js", "w").write("window.DESK_DATA=" + json.dumps(dict(SCENE=a.scene, SHEET="sheet.jpg", T0=round(t0, 4), DUR=dur, WT=wt, PLACES=PL["places"], XY=PL["xy"], U=U, PLATES=pj or None, KEY=KEYBOX, VIEWS=VW, JOIN=JOIN)) + ";\n")
for f in ("desk.js", "banner.js", "plates.js"): shutil.copy(f"{K}/kit/{f}", f"{out}/kit/{f}")
shutil.copy(src, f"{out}/scene.js"); css = open(f"{K}/kit/desk.css").read()
open(f"{out}/hyperframes.json", "w").write("{}\n")
open(f"{out}/index.html", "w").write(f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Antietam desk scene {a.scene}</title>
<script src="assets/gsap.min.js"></script>
<style>
:root{{--red:{U['red']};--blue:{U['blue']};--edge:{U['edge']}}}
{css}</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{dur:.4f}" data-width="1920" data-height="1080"></div>
<script src="data.js"></script>
<script src="kit/desk.js"></script>
<script src="kit/banner.js"></script>{chr(10) + '<script src="kit/plates.js"></script>' if pj else ""}
<script src="scene.js"></script>
<script>
window.__timelines = window.__timelines || {{}};
window.__timelines["main"] = D.finish();
</script>
</body>
</html>
""")
print(f"built {out}  film {t0:.3f}-{t0 + dur:.3f} s  duration {dur:.3f} s  {n} frames  {len(names)} images")
r = subprocess.run(["node", f"{K}/kit/probe.cjs", out] + (["--furniture"] if PLATES else []), capture_output=True, text=True); print(r.stdout.strip()); 
if PLATES and os.path.exists(f"{out}/land.json"):
    use = sorted({f"{a.sheet}/{x['plate']}" for x in json.load(open(f"{out}/land.json"))["plates"]} | {f"{a.sheet}/whole", f"{a.sheet}/whole_nokey"} & set(PLATES)); draft = [k for k in use if not os.path.exists(f"{PD}/{k}.key") or json.load(open(f"{PD}/{k}.corners.json"))["render"]["samples"] < 16 or json.load(open(f"{PD}/{k}.corners.json"))["width"] < int(PLATES[k]["res"].split("x")[0])]
    j = json.load(open(f"{out}/scene.json")); j.update(plates=use, plates_draft=draft); json.dump(j, open(f"{out}/scene.json", "w")); print("PLATES:", "all final" if not draft else "NOT FINAL: " + ", ".join(draft))
if r.returncode: sys.exit("the page does not run:\n" + r.stderr[-1500:])
if not a.no_lint:
    r = subprocess.run(["hyperframes", "lint", out], capture_output=True, text=True, env={**os.environ, "HYPERFRAMES_NO_TELEMETRY": "1"}); print((r.stdout + r.stderr).strip()[-2500:])
