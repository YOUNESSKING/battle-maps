#!/usr/bin/env python3
"""THE OPENING OF ANY FILM FROM ONE CONFIG (STYLE_LOCK 2i; owner 24 Dec: "the whole process like the globe, the dive, everything ... I want it to be a pipeline").

The config is the film's opening spec, FILM/build/v9_spec.json (the same file opening_v9.py and the gate read). Its "kit" block carries everything the 3D shots
need; nothing of a film (a word, a date, a frame number) is inside a tool:

 "kit": {"work": "/home/user/kits/first-light/work_FILM",            the film's own copy of the kit (outside git)
         "orbit": {"year": "1780", "place": "THE CAROLINAS", "third": "THE AMERICAN SOUTH",     the title words (their times: spec "title.words")
                   "lon_lat": [-81.377, 35.141], "res": "1920x1080", "samples": 8},           where the globe looks; the clip's length comes from dive1.orbit_frames
         "atlas": {"year": "1780", "place": "KINGS MOUNTAIN", "date_card": "7 OCTOBER",        the desk shot's raised name, the date card
                   "sheet": "carolinas", "pin_place": "kings_mountain", "print_names": [],    which desk sheet is the print and which place lies under the pin
                   "dur": 6.5, "land": 5.30, "res": "1920x1080", "samples": 8,
                   "name_color": "0.93,0.87,0.70", "hide": "Typeset,Wax underline,Draughtsman pencil", "loupe": "2.3,-1.3"}}

 opening_kit.py plan     SPEC            every time and frame number of the opening from the film's own word times: fills title.words, dive1, move, dive2,
                                         desk_shot, opening_cues and the effects cue times (the lock's shape; asks only for the spoken phrases: "opening_plan")
 opening_kit.py work     SPEC [--no-atlas] make or refresh the kit work folder: kit copy, our drivers, the globe baked over the film's place, the projects' words,
                                         the cards, the atlas print, the scenes built (about 3 minutes, no render)
 opening_kit.py render   SPEC orbit|atlas [--proof WxH] [--samples N] [any render_hero.sh option, e.g. --frames 30,68 or --list]
 opening_kit.py uv       SPEC            the desk shot's sheet mesh for the gate and the join (seconds)
 opening_kit.py finish   SPEC [--proof]  the desk shot graded to its sheet and encoded (finish_desk_shot.py); --proof = encode the frames as they are
 opening_kit.py assemble SPEC [--dry]    orbit + dive 1 + home view + camera move + desk shot + dive 2 -> the spec's opening clip, then the plan gate
 opening_kit.py numbers  SPEC            print every frame number the assembly uses (they all come from the spec)
 opening_kit.py args     SPEC            print the two render commands without running them

Kings Mountain's own spec (kingsmountain/build/v9_spec.json) gives exactly the numbers its hand-written script had: 165, 216:310, 10:195, 558.
Kit files, renders and clips never go into git."""
import glob, json, os, re, shutil, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
HERE = os.path.dirname(os.path.abspath(__file__))
def die(m): print(m); sys.exit(1)
def run(cmd, **kw): print("+", cmd if isinstance(cmd, str) else " ".join(map(str, cmd))); return subprocess.run(cmd, check=True, shell=isinstance(cmd, str), **kw)
cmd, sp_path = (sys.argv[1:3] + [None, None])[:2]
if cmd not in ("plan", "work", "render", "uv", "finish", "assemble", "numbers", "args") or not sp_path: die(__doc__)
sp_path = os.path.abspath(sp_path); S = json.load(open(sp_path)); FILM = os.path.normpath(os.path.join(os.path.dirname(sp_path), S.get("root", ".")))
K = S.get("kit") or die(f'{sp_path} has no "kit" block (see the top of tools/first_light/opening_v9/opening_kit.py)')
W = os.environ.get("KIT_WORK") or K.get("work") or S.get("kit_work") or die('kit.work is not set'); FL = f"{W}/First Light"
BL = os.environ.get("BLENDER") or K.get("blender") or next((p for p in ("/opt/blender/blender-4.4.1-linux-x64/blender", "/home/user/kits/blender-4.4.1-linux-x64/blender") if os.path.exists(p)), None) or die("Blender 4.4.1 is not installed: bash tools/first_light/get_kit.sh")
KIT0 = next((p for p in ("/home/user/kits/first-light/kit/First Light", "/home/user/kits/first-light/kit") if os.path.exists(p + "/film.py")), None)
ENV = dict(os.environ, BLENDER=BL, FIRST_LIGHT_WORK=W, KIT_WORK=W, PLATES_DIR=f"{W}/plates")
def todo(*vals):
    bad = [str(v) for v in vals if v is None or "TODO" in str(v)]
    if bad: die(f"the opening config is not filled in: {', '.join(bad) or 'a value is missing'} (FILM/build/v9_spec.json, blocks \"kit\" and \"title\")")
def P(p): return p.replace("$KIT", W) if os.path.isabs(p.replace("$KIT", W)) else os.path.join(FILM, p)
def nframes(f): return int(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-count_packets", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", f], capture_output=True, text=True).stdout.strip().strip(",") or 0)
def numbers():
    d1, mv, d2 = S["dive1"], S["move"], S["dive2"]; n = dict(orbit_until=d1["start_f"], dive1=(d1["start_f"], d1["end_f"]), home=(d1["end_f"], mv["start_f"]), move=(mv["start_f"], mv["end_f"]),
        desk_clip=(mv["desk_frame"] + 1, d2["desk_last_frame"] + 1), desk_film=(mv["end_f"], d2["start_f"]), dive2=(d2["start_f"], d2["end_f"]), total=d2["end_f"], orbit_frames=d1["orbit_frames"])
    assert n["desk_film"][1] - n["desk_film"][0] == n["desk_clip"][1] - n["desk_clip"][0], f"the desk shot fills film frames {n['desk_film']} but its clip frames {n['desk_clip']} are a different count: move.end_f, dive2.start_f, move.desk_frame, dive2.desk_last_frame"
    return n
def words():
    w = S["title"]["words"]; todo(*[x.get("t") for x in w], *[x.get("text") for x in w])
    if len(w) not in (2, 3): die("title.words: two or three title lines (year, place, optional third line)")
    return w

def save():
    json.dump(S, open(sp_path, "w"), indent=1, ensure_ascii=False); open(sp_path, "a").write("\n")

if cmd == "plan":
    """THE LOCK'S SHAPE (Kings Mountain V9, research/look_lock_v9/LOCK.md), as offsets in frames: the drop starts 8 frames after the last title line has landed and
    takes 51; the camera move takes 15 and ends on the desk shot's frame 10; the pin touches the paper on the desk shot's frame 159 (5.30 s), on its word; the desk shot
    runs to its frame 194; dive 2 takes 48 frames and lands 69 frames after it starts."""
    OP = S.get("opening_plan") or die('the spec has no "opening_plan": {"title": [{"text": "1781", "words": "seventeen eighty-one"}, ...2 or 3 lines], "pin": {"id": "pin-the-place", "words": "the Cowpens"}}')
    todo(*[ln.get(k) for ln in OP["title"] for k in ("text", "words")], OP["pin"].get("words"))
    if not os.path.exists(os.path.join(FILM, S["word_times"])): die(f'no {S["word_times"]} yet: the voice and its word times come first (PIPELINE.md stage 3)')
    WT = [w for p_ in json.load(open(os.path.join(FILM, S["word_times"])))["paragraphs"] for w in p_["words"]]; key = [k for k in WT[0] if k not in ("start", "end")][0]; norm = lambda t: re.sub(r"[^a-z0-9' -]", "", t.lower()).split()
    def find(phrase, after=0.0):
        q = norm(phrase)
        for i in range(len(WT)):
            if WT[i]["start"] >= after and [norm(w[key])[0] if norm(w[key]) else "" for w in WT[i:i + len(q)]] == q: return WT[i]["start"], WT[i + len(q) - 1]["end"]
        die(f'the phrase "{phrase}" is not in {S["word_times"]} (after {after:.2f} s): write it as it is spoken')
    fps = S.get("fps", 30); cues = []; tw = []; t_prev = 0.0
    for ln in OP["title"]:
        a, b = find(ln["words"], t_prev); t_prev = a; tw.append({"text": ln["text"], "t": round(a, 2)})
        cues.append({"id": "title-" + re.sub(r"[^a-z0-9]+", "-", ln["text"].lower()).strip("-"), "t": round(a, 2), "frame": int(a * fps), "words": ln["words"], "word_start": round(a, 2), "word_end": round(b, 2)})
    pa, pb = find(OP["pin"]["words"], t_prev); f3 = int(tw[-1]["t"] * fps); fp = int(pa * fps); d1 = f3 + 8; Sd = fp - 149; home = (Sd - 15) - (d1 + 51)
    if home < 45: die(f'the pin\'s words ("{OP["pin"]["words"]}", {pa:.2f} s) come {(-home + 45) / fps:.1f} s too soon after the last title line ({tw[-1]["t"]:.2f} s): the drop (1.7 s), a home view of at least 1.5 s, the camera move (0.5 s) and 5 s of desk shot must fit between them. Move the name later in the script.')
    S["title"]["words"] = tw; S["title"]["shot"] = "kit Orbit title; the render command comes from this file: opening_kit.py args"
    S["dive1"].update(start_f=d1, end_f=d1 + 51, orbit_frames=d1 + 45, drop_from_f=d1 + 6, drop_frames=20, cloud_in_f=d1 + 17, swap_f=d1 + 25, fall_frames=24, own_frames_from_f=d1 + 31, clean_f=d1 + 47)
    S["move"].update(start_f=Sd - 15, end_f=Sd, desk_frame=9); d2 = Sd + 185
    S["dive2"].update(start_f=d2, end_f=d2 + 48, desk_last_frame=194, push_frames=44, cloud_in_f=d2 + 15, jump_f=d2 + 37, lands_t=round((d2 + 69) / fps, 2))
    S["desk_shot"].update({"from": round(Sd / fps, 2), "to": round(d2 / fps, 2)})
    pin = dict(OP["pin"]); cues.append({"id": pin.get("id", "pin"), "t": round(pa, 2), "frame": fp, "words": pin["words"], "word_start": round(pa, 2), "word_end": round(pb, 2)})
    S["opening_cues"] = cues + [c for c in S.get("opening_cues", []) if c.get("keep")]          # a film's own extra cues (cards on the home view) carry "keep": true
    REF = dict(d1=165 / 30, d1e=216 / 30, mv=310 / 30, d2=510 / 30); new = dict(d1=d1 / fps, d1e=(d1 + 51) / fps, mv=(Sd - 15) / fps, d2=d2 / fps); hits = iter(tw)
    for c in S["sfx"]["cues"]:                                                         # the effects keep their kinds and their offsets to the picture; only the times move
        r = c.setdefault("ref_t", c["t"])
        if c["kind"] == "bed": c["t"] = 0.0; c["to"] = round(new["d1e"], 2)
        elif c["kind"] == "hit":
            h = next(hits, None)
            if h is None: die("more title hits in sfx.cues than title lines: remove one hit")
            c["t"] = h["t"]; c["on"] = f'{h["text"]} lands'
        else: a_ = "d1" if r < REF["d1e"] else "mv" if r < REF["d2"] else "d2"; c["t"] = round(new[a_] + (r - REF[a_]), 2)
    S["sfx"]["stem_seconds"] = round((d2 + 69) / fps + 2.2, 1); save()
    print(f"planned from the word times: title {[(w['text'], w['t']) for w in tw]}; drop at frame {d1}; home view {d1 + 51}..{Sd - 16} ({home / fps:.1f} s); camera move {Sd - 15}; desk shot {Sd}..{d2 - 1}; pin on its word at {pa:.2f} s; dive 2 at {d2}, lands {S['dive2']['lands_t']} s; opening = {d2 + 48} frames")
    sys.exit()

if cmd == "numbers":
    for k, v in numbers().items(): print(f"{k:13s} {v}")
    sys.exit()

if cmd == "work":
    O, A = K["orbit"], K["atlas"]; no_atlas = "--no-atlas" in sys.argv; todo(O["year"], O["place"], O.get("third", ""), *O["lon_lat"], *([] if no_atlas else [A["year"], A["place"], A["date_card"], A["sheet"], A["pin_place"]]))      # --no-atlas: the title only, while the desk sheet is not built yet
    if not KIT0: die("the kit is not installed: bash tools/first_light/get_kit.sh")
    os.makedirs(W, exist_ok=True)
    if not os.path.exists(f"{FL}/film.py"): run(["cp", "-a", KIT0, FL])
    run(f'cp -a "{FILM}/first_light/." "{W}/" && cp "{FILM}/desk/plate_tools/render_plate_aim.sh" "{W}/" && cp -a "{FILM}/first_light/projects/." "{FL}/projects/" && mkdir -p "{W}/v9" "{W}/out"')
    def sub(p, *pairs):
        t = open(p).read()
        for a, b in pairs: t, n = re.subn(a, b, t); assert n == 1, f"{p}: no single match for {a}"
        open(p, "w").write(t)
    q = lambda s: json.dumps(s, ensure_ascii=False)
    sub(f"{FL}/projects/km_orbit/spec.py", (r'"year": "[^"]*", "place": "[^"]*"', f'"year": {q(O["year"])}, "place": {q(O["place"])}'), (r'"credit": "[^"]*"', f'"credit": {q(O.get("third", ""))}'))
    sub(f"{FL}/projects/km_atlas/spec.py", (r'"year": "[^"]*", "place": "[^"]*"', f'"year": {q(A["year"])}, "place": {q(A["place"])}'))
    open(f"{W}/v9/orbit_res", "w").write(O.get("res", "1920x1080") + "\n")
    # the globe baked so that it looks at the film's place (the kit's own Earth data; our own baker)
    run(["python3", "-I", f"{R}/tools/first_light/bake_orbit_plate.py", f"{KIT0}/doc_machine/data/earth", f"{KIT0}/Blender/assets/maps/01", f"{FL}/Blender/assets/maps/01", str(O["lon_lat"][0]), str(O["lon_lat"][1])], env=dict(ENV, LIGHTS="0", LAND_SCALE="1.5e-5"))
    # the plate project's blank print and cards; the desk shot's cards (the date) and its print (the film's own sheet, the pin's place under the kit's pin)
    pp = f"{FL}/projects/km_plate/photos"; os.makedirs(pp, exist_ok=True); ap = f"{FL}/projects/km_atlas/photos"; os.makedirs(ap, exist_ok=True)
    run(["python3", "-c", "import sys; from PIL import Image; P = sys.argv[1]; Image.new('RGB', (5400, 4050), (219, 204, 161)).save(P + '/map.jpg'); [Image.new('RGBA', (1200, 800), (0, 0, 0, 0)).save(f'{P}/{n}.png') for n in ('date', 'subject')]", pp])
    if no_atlas:
        run(["python3", "-I", f"{R}/tools/first_light/fl.py", "editable", "km_orbit"], env=dict(ENV, KIT=FL)); print(f"kit work folder ready for the TITLE only: {W} (run work again without --no-atlas when the desk sheet is built)"); sys.exit()
    run(["python3", "-I", f"{W}/tools/km_atlas_art.py", "cards", ap, f"{FL}/Blender/assets/fonts", A["date_card"]])
    o = subprocess.run(["python3", f"{FILM}/desk/plate_tools/make_atlas_print.py", f"{ap}/map.jpg", ",".join(A.get("print_names", []))], env=dict(ENV, ATLAS_SHEET=A["sheet"], ATLAS_PLACE=A["pin_place"]), capture_output=True, text=True)
    print(o.stdout + o.stderr); m = re.search(r"canvas \((\d+), (\d+)\) offset \((-?\d+), (-?\d+)\)", o.stdout)
    if o.returncode or not m: die("the atlas print was not made (see above): the sheet must be built first (FILM/desk/sheets/<sheet>/sheet_nokey.jpg, places.json with the pin place in \"xy\")")
    cvs, off = [int(m[1]), int(m[2])], [int(m[3]), int(m[4])]
    if off[0] < 0 or off[1] < 0 or off[0] + cvs[0] > 5760: print(f"WARNING: the place under the pin lies too near an edge of the sheet (print window offset {off}, {cvs[0]} px wide, on a 5760 px sheet): that side of the print is bare paper and can show in the desk shot. On a real film bake the sheet so that the place lies at least {int(.51 * cvs[0])} px from its left edge, {int(.49 * cvs[0])} px from its right edge and {int(.45 * cvs[1])} px from its top.")
    if S["move"].get("print_canvas") != cvs or S["move"].get("print_offset") != off or S["desk_shot"].get("print_offset") != off:
        for b in ("move", "desk_shot"): S[b]["print_canvas"] = cvs; S[b]["print_offset"] = off
        save(); print("spec: print_canvas", cvs, "print_offset", off)
    for prj in ("km_plate", "km_orbit", "km_atlas"): run(["python3", "-I", f"{R}/tools/first_light/fl.py", "editable", prj], env=dict(ENV, KIT=FL))
    print(f"kit work folder ready: {W}\nnext: opening_kit.py render SPEC orbit --frames <title frames> (proof stills), then orbit, atlas, uv, finish")
    sys.exit()

def hero(shot, extra):
    O, A = K["orbit"], K["atlas"]; proof = None; ex = list(extra)
    if "--proof" in ex: i = ex.index("--proof"); proof = ex[i + 1]; del ex[i:i + 2]
    if shot == "orbit":
        w = words(); n = numbers(); a = ["orbit", "--dur", f"{n['orbit_frames'] / S.get('fps', 30):.4f}", "--land", str(w[0]["t"]), "--land-place", str(w[1]["t"])]
        if len(w) == 3: a += ["--land-third", str(w[2]["t"])]
        a += ["--res", proof or O.get("res", "1920x1080"), "--samples", str(O.get("samples", 8))]
    else:
        a = ["atlas", "--dur", str(A.get("dur", 6.5)), "--land", str(A.get("land", 5.30)), "--res", proof or A.get("res", "1920x1080"), "--samples", str(A.get("samples", 8))]
        for k in ("name_color", "hide", "loupe", "land_name", "thread_sag"):
            if A.get(k) not in (None, ""): a += ["--" + k.replace("_", "-"), str(A[k])]
    return ["bash", f"{W}/render_hero.sh"] + a + ex

if cmd == "args":                                                                    # the two render commands, as they would be run (compare with a film's old v9/orbit.sh and v9/atlas.sh)
    for sh in ("orbit", "atlas"): print(" ".join(x if " " not in x else f'"{x}"' for x in hero(sh, sys.argv[3:])[1:]))
    sys.exit()

if cmd == "render":
    shot = sys.argv[3] if len(sys.argv) > 3 else die("render SPEC orbit|atlas"); run(["nice", "-n", "15"] + hero(shot, sys.argv[4:]), env=ENV, cwd=W); sys.exit()

if cmd == "uv":
    n = numbers(); out = P(S["clips"]["desk_uv"]); os.makedirs(os.path.dirname(out), exist_ok=True)
    run(hero("atlas", ["--check", "--dump-uv", out, "--dump-frames", str(S["move"]["desk_frame"])]), env=ENV, cwd=W); print("wrote", out); sys.exit()

def atlas_frames():
    c = sorted((d for d in glob.glob(f"{W}/frames/atlas_*") if os.path.exists(d + "/shot_plan.json")), key=os.path.getmtime)
    return c[-1] if c else die(f"no rendered desk-shot frames in {W}/frames: opening_kit.py render SPEC atlas")

if cmd == "finish":
    F = atlas_frames(); n = json.load(open(F + "/shot_plan.json"))["frames"]; have = len(glob.glob(F + "/f_*.png"))
    if have < n: die(f"the desk shot has {have} of {n} frames in {F}: render the rest first")
    if "--proof" in sys.argv:                                                        # a proof render at a small size: encoded as it is (the 2j grade needs the final frames and its masks)
        out = f"{W}/out/shot2_atlas_proof.mp4"; run(["ffmpeg", "-v", "error", "-y", "-framerate", "30", "-i", F + "/f_%04d.png", "-vf", "scale=1920:1080:flags=lanczos,format=yuv420p", "-c:v", "libx264", "-crf", "14", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-r", "30", out]); print("wrote", out)
    else:
        blend = f"{W}/v9/atlas_directed.blend"                                       # the masks read the directed scene (Antietam, 27 Dec: it was not there and the grade stopped)
        if not os.path.exists(blend): run(hero("atlas", ["--check", "--save-blend", blend]), env=ENV, cwd=W)
        from PIL import Image
        if Image.open(F + "/f_0000.png").size != (1920, 1080):                       # frames rendered smaller: enlarged copies, because masks and grade work at 1920x1080
            U = f"{W}/v9/atlas_up1080"; os.makedirs(U, exist_ok=True); shutil.copy(F + "/shot_plan.json", U)
            run(["ffmpeg", "-v", "error", "-y", "-start_number", "0", "-i", F + "/f_%04d.png", "-vf", "scale=1920:1080:flags=lanczos", "-start_number", "0", U + "/f_%04d.png"]); F = U
        run(["python3", f"{W}/tools/finish_desk_shot.py"], env=dict(ENV, DESK_FRAMES=F))
    sys.exit()

# ---------------------------------------------------------------- assemble: every number from the spec
n = numbers(); O = os.path.dirname(P(S["out"]["dive1"])); os.makedirs(O, exist_ok=True); T = f"{FILM}/tools"; B = f"{HERE}/opening_v9.py"; dry = "--dry" in sys.argv
kit_orbit = f"{W}/out/shot1_orbit.mp4"; OR, DS, HV = P(S["clips"]["orbit"]), P(S["clips"]["desk_shot"]), P(S["clips"]["comp"])
if dry:
    print(f"orbit    {OR}  frames 0..{n['orbit_until'] - 1}\ndive 1   {P(S['out']['dive1'])}  film {n['dive1'][0]}..{n['dive1'][1] - 1}\nhome     {HV}  its frames {n['home'][0]}..{n['home'][1] - 1}\nmove     {P(S['out']['move'])}  film {n['move'][0]}..{n['move'][1] - 1}\n"
          f"desk     {DS}  its frames {n['desk_clip'][0]}..{n['desk_clip'][1] - 1} = film {n['desk_film'][0]}..{n['desk_film'][1] - 1}\ndive 2   {P(S['out']['dive2'])}  film {n['dive2'][0]}..{n['dive2'][1] - 1}\ntotal    {n['total']} frames\n"
          f"filter   trim=end_frame={n['orbit_until']} | trim=start_frame={n['home'][0]}:end_frame={n['home'][1]} | trim=start_frame={n['desk_clip'][0]}:end_frame={n['desk_clip'][1]}"); sys.exit()
def vsize(f): return subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=width,height", "-of", "csv=p=0", f], capture_output=True, text=True).stdout.strip().strip(",")
if os.path.exists(kit_orbit) and vsize(kit_orbit) != "1920,1080":                     # a PROOF render at a small size: enlarged here so that every later step sees 1920x1080 (a film renders the title at full size)
    big = f"{W}/out/shot1_orbit_1080.mp4"; print(f"PROOF SIZE: the title clip is {vsize(kit_orbit)}, enlarged to 1920x1080 for the assembly")
    if not (os.path.exists(big) and os.path.getmtime(big) > os.path.getmtime(kit_orbit)): run(["ffmpeg", "-v", "error", "-y", "-i", kit_orbit, "-vf", "scale=1920:1080:flags=lanczos,format=yuv420p", "-c:v", "libx264", "-crf", "12", "-r", "30", big])
    kit_orbit = big
if os.path.exists(kit_orbit) and OR != kit_orbit and not (os.path.exists(OR) and os.path.getmtime(OR) > os.path.getmtime(kit_orbit)):
    run(["python3", f"{T}/v9_orbit_km.py", kit_orbit, OR, str(n["orbit_frames"])])    # bt709 tag, the kit's dot screen out
miss = [f for f in (OR, DS, HV, P(S["clips"]["desk_uv"]), P(S["clips"]["plate"])) if not os.path.exists(f)]
if miss: [print("WAITING for", f) for f in miss]; sys.exit(2)
run(["python3", f"{T}/v9_cloudsrc_km.py", sp_path]); run(["python3", B, "manifest", sp_path]); run(["python3", B, "sfx", sp_path])
subprocess.run(["python3", f"{T}/v9_stemduck_km.py", sp_path])                        # needs the first mix's voice stem; says so when it is not there yet
run(["nice", "-n", "10", "python3", B, "pictures", sp_path])
if nframes(OR) < n["orbit_until"] or nframes(DS) != n["desk_clip"][1] or nframes(HV) < n["home"][1]: die(f"a clip is too short: orbit {nframes(OR)} (needs {n['orbit_until']}), desk shot {nframes(DS)} (needs exactly {n['desk_clip'][1]}), home view {nframes(HV)} (needs {n['home'][1]})")
def cv(f):                                                                            # ONE colour matrix: a kit clip without a bt709 tag holds bt601 data
    c = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=color_space", "-of", "csv=p=0", f], capture_output=True, text=True).stdout.strip().strip(",")
    return f"scale=1920:1080:flags=lanczos+accurate_rnd+full_chroma_int+full_chroma_inp:in_color_matrix={'bt709' if c == 'bt709' else 'bt601'}:out_color_matrix=bt709"
N = "fps=30,format=yuv420p,settb=AVTB,setsar=1"; part = f"{O}/opening.part.mp4"; out = f"{O}/opening.mp4"
fc = (f"[0:v]trim=end_frame={n['orbit_until']},setpts=PTS-STARTPTS,{cv(OR)},{N}[a];[1:v]setpts=PTS-STARTPTS,{N}[b];[2:v]trim=start_frame={n['home'][0]}:end_frame={n['home'][1]},setpts=PTS-STARTPTS,{cv(HV)},{N}[c];[3:v]setpts=PTS-STARTPTS,{N}[d];"
      f"[4:v]trim=start_frame={n['desk_clip'][0]}:end_frame={n['desk_clip'][1]},setpts=PTS-STARTPTS,{cv(DS)},{N}[e];[5:v]setpts=PTS-STARTPTS,{N}[f];[a][b][c][d][e][f]concat=n=6:v=1:a=0[v]")
run(["nice", "-n", "10", "ffmpeg", "-v", "error", "-y", "-i", OR, "-i", P(S["out"]["dive1"]), "-i", HV, "-i", P(S["out"]["move"]), "-i", DS, "-i", P(S["out"]["dive2"]), "-filter_complex", fc, "-map", "[v]", "-c:v", "libx264", "-preset", "medium", "-crf", "12", "-threads", "2",
     "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", "-r", "30", "-an", part])
if nframes(part) != n["total"]: die(f"opening: {nframes(part)} frames, wanted {n['total']}")
os.replace(part, out); print(f"wrote {out} ({n['total']} frames)")
sys.exit(subprocess.run(["python3", f"{R}/tools/check_v9_lock.py", os.path.join(FILM, S.get("manifest", "v9_lock_manifest.json")), "--plan"], cwd=FILM).returncode)
