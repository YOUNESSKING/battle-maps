"""build/edit.json -> the resolved timeline (whole frames). Shared by assemble_km.py, mix_a_km.py, mix_b_km.py. Format: tools/README_km.md.
usage: python3 tools/edit_km.py     # prints the resolved timeline, what is missing, and checks it (no gap, no overlap)"""
import glob, json, os, re, subprocess, sys
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); FPS = 30
fr = lambda t: int(t * FPS + 0.5 + 1e-6)                     # film frame n = round(30 * film seconds)
P_ = lambda p: p if os.path.isabs(p) else f"{K}/{p}"
T = json.load(open(f"{K}/audio/timing.json")); PARA = T["paragraphs"]
key = lambda p: p.get("key") or re.match(r"[A-Z ]*:?\s*([\w-]+)", p["tag"])[1]
START = {key(p): p["start"] for p in PARA}; END = {key(p): p["end"] for p in PARA}; KEYS = [key(p) for p in PARA]
def nextstart(k): i = KEYS.index(k); return PARA[i + 1]["start"] if i + 1 < len(PARA) else T["duration"]
def tm(v):
    """a film time: a number, or "q-1" (paragraph start), "h-5.end", either with +s / -s ("k-5-0.21" is not allowed: write "k-5 -0.21")"""
    if v is None or isinstance(v, (int, float)): return v
    if v == "end": return fr(T["duration"]) / FPS                        # the end of the narration = the start of the tail
    m = re.fullmatch(r"\s*([\w-]+?)(\.end)?\s*(?:\s([+-]\s*[\d.]+))?\s*", v)
    if not m or m[1] not in START: raise SystemExit(f"edit.json: cannot read the film time {v!r}")
    return (END if m[2] else START)[m[1]] + (float(m[3].replace(" ", "")) if m[3] else 0)
def probe(f):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-count_packets", "-show_entries", "stream=nb_read_packets,width,height,r_frame_rate,color_space", "-of", "json", f], capture_output=True, text=True)
    s = (json.loads(r.stdout or "{}").get("streams") or [None])[0]
    if not s: print(f"WARNING {f} is not a readable video (still being written?): skipped", file=sys.stderr); return None
    return dict(n=int(s["nb_read_packets"]), w=s["width"], h=s["height"], rate=s["r_frame_rate"], cs=s.get("color_space", "unknown"))
def sources(p):
    """the first alternative of p["src"] that exists -> {path, seq, start (film time of its frame 0), matrix, n, sig} or None"""
    alt = list(p.get("src") or [])
    if p.get("kind") == "desk":                                              # partial renders of tools/desk_rq_km.sh: SCENE_A-B.mp4 = scene seconds A..B
        for f in sorted(glob.glob(f"{K}/desk/renders/{p.get('scene', p['id'])}_*-*.mp4")):
            m = re.search(r"_([\d.]+)-([\d.]+)\.mp4$", f)
            if m and p["at0"] + float(m[1]) <= p["f0"] / FPS + .02 < p["at0"] + float(m[2]): alt.append(dict(path=f, start=p["at0"] + float(m[1])))
    for a in alt:
        a = dict(path=a) if isinstance(a, str) else dict(a); f = P_(a["path"])
        if "%" in f:
            fs = sorted(glob.glob(re.sub(r"%0?\d*d", "*", f)));
            if not fs or not os.path.exists(f % a.get("first", 0)): continue
            n = 0
            while os.path.exists(f % (a.get("first", 0) + n)): n += 1
            if n < a.get("min_frames", 1): continue
            st = os.stat(f % (a.get("first", 0) + n - 1)); a.update(seq=True, n=n, sig=f"{n}|{st.st_size}|{int(st.st_mtime)}")
        else:
            if not os.path.exists(f): continue
            q = probe(f); st = os.stat(f)
            if q is None: continue
            if q["rate"] not in ("30/1", "30000/1000"): raise SystemExit(f"{f}: {q['rate']} fps, wants 30")
            a.update(seq=False, n=q["n"], cs=q["cs"], sig=f"{st.st_size}|{int(st.st_mtime)}")
        a["path"] = f; a["start"] = tm(a.get("start", p.get("src_start", p.get("at0")))); return a
    return None
def load(edit=None, clips=True):
    E = json.load(open(edit or f"{K}/build/edit.json")); tail = E.get("tail", 16); n_voice = fr(T["duration"]); total = fr(T["duration"] + tail); R = []
    on = {k for k, f in E.get("switches", {}).items() if clips and os.path.exists(P_(f))}                          # e.g. "v9_opening": in the film as soon as its picture is there
    use = lambda x: isinstance(x, str) or x.get("with", None) in on | {None} and x.get("without", "") not in on
    for k in ("pieces", "passes", "overlays", "fx", "clips", "later_joins"): E[k] = [({**x, **{q: v for s in on for q, v in x.get("if", {}).get(s, {}).items()}} if isinstance(x, dict) else x) for x in E.get(k, []) if use(x)]
    off = sorted(set(E.get("switches", {})) - on)
    for p in E["pieces"]:
        p = dict(p); a, b = p.get("paras", [None, None]); p["at0"] = START[a] - p.get("pre", 0) if a else None
        p["scene_start"] = tm(p.get("scene_start", p["at0"])); p["f0"] = fr(tm(p.get("from", p["at0"]))); p["S"] = sources(p); p["miss"] = p["S"] is None; R.append(p)
        if a and b: p["nat_end"] = nextstart(b)
    for q, p in zip(R[1:] + [None], R):
        p["f1"] = q["f0"] if q else n_voice
        if p["f1"] <= p["f0"]: raise SystemExit(f"edit.json: piece {p['id']} is empty or out of order ({p['f0']}..{p['f1']})")
        if "to" in p and fr(tm(p["to"])) != p["f1"]: raise SystemExit(f"edit.json: {p['id']} ends at frame {fr(tm(p['to']))} but the next piece starts at {p['f1']}")
    if R[0]["f0"] != 0: raise SystemExit("edit.json: the first piece must start at 0")
    miss = []; R0 = [dict(p) for p in R]; CL = []; zl = total - n_voice
    if tail: R.append(dict(id="tail", kind="tail", f0=n_voice, f1=total, dissolve=0, zoom=E.get("tail_zoom", 0.04), live=E.get("tail_live", 0), miss=False, S=None))
    if clips:
        for c in E.get("clips", []):
            c = dict(c); c["at0"] = tm(c["at"]); c["S"] = sources(c)
            if c["S"] is None: miss.append(c["id"]); continue
            n = c["S"]["n"] - fr(c.get("in", 0)); n = min(n, fr(c["dur"])) if c.get("dur") else n; a = fr(c["at0"]); b = min(a + n, total)
            c.update(kind="clip", f0=a, f1=b, miss=False, scene_start=None); c["S"]["start"] = c["at0"] - c.get("in", 0); c.setdefault("dissolve", 0 if a == 0 else 10); out = []; put = False
            for p in R:
                if p["f1"] <= a or p["f0"] >= b: out.append(p); continue
                if p["f0"] < a: out.append(dict(p, f1=a))
                if not put: out.append(c); put = True
                if p["f1"] > b:
                    q = dict(p, f0=b, dissolve=c.get("dissolve_out", 10), dissolve_from="held", after_clip=True)
                    if p["kind"] == "tail": q.update(dissolve=0, zoom=p["zoom"] * (p["f1"] - b) / zl)
                    if "src_in" in p: q["src_in"] = p["src_in"] + (b - p["f0"]) / FPS * p.get("speed", 1)
                    out.append(q)
            R = out; CL.append(c)
    for i, p in enumerate(R):
        if i and p["f0"] != R[i - 1]["f1"]: raise SystemExit(f"timeline hole before {p['id']}")
        p.setdefault("dissolve", 0 if i == 0 else 10); p.setdefault("dissolve_from", "held"); p.setdefault("speed", 1); p["i"] = i
    return dict(E=E, R=R, R0=R0, clips=CL, n=total, n_voice=n_voice, missing_clips=off + miss, on=on)
def srcframe(p, f):
    """film frame f of piece p -> frame number in its source (before clamping)"""
    if "src_in" in p: return int(round(p["src_in"] * FPS + (f - p["f0"]) * p["speed"]))      # src_in = source seconds at the piece's first frame
    return f - fr(p["S"]["start"])
def scene_dir(p): return next((d for d in (f"{K}/scenes_v5/{p.get('scene', p['id'])}", f"{K}/scenes/{p.get('scene', p['id'])}") if os.path.isdir(d)), None) if p["kind"] == "stylew" else None
def fallbacks(L): return sorted({p.get("scene", p["id"]) for p in L["R"] if p.get("S") and p["S"].get("fallback")})
def stale(L):
    """renders older than their built scene: the picture and the shot log / land.json (sounds) no longer belong together"""
    o = []
    for p in L["R"]:
        d = scene_dir(p) or (desk_dir(p) if p["kind"] == "desk" else None)
        if d and p.get("S") and os.path.exists(d + "/index.html") and os.path.getmtime(d + "/index.html") > os.path.getmtime(p["S"]["path"]) + 1: o.append(p["id"])
    return o
def overlays(E):
    """readings laid over a battle: [{id, scene, start (film time of the scene's frame 0), f0, f1}]; a scene that is not built is left out"""
    o = []
    for v in E.get("overlays", []):
        v = dict(v); v["scene"] = v.get("scene", v["id"]); d = f"{K}/desk/scenes/{v['scene']}"
        if not os.path.exists(d + "/scene.json"): print(f"overlay {v['id']}: scene not built", file=sys.stderr); continue
        q = json.load(open(d + "/scene.json")); v["start"] = tm(v["at"]) if "at" in v else q["t0"]; v["f0"] = fr(v["start"]); v["f1"] = v["f0"] + q["frames"]; v["land"] = json.load(open(d + "/land.json")); o.append(v)
    return o
def desk_dir(p):
    """the built scene behind a desk render: desk/scenes_p for a plate render, desk/scenes for a drawn one"""
    s = p.get("scene", p["id"]); q = f"{K}/desk/scenes_p/{s}"; return q if p.get("S") and "/renders_p/" in p["S"]["path"] and os.path.exists(q + "/land.json") else f"{K}/desk/scenes/{s}"
def logged(p, d, read):
    """a scene's log (land.json, shot log) AS IT WAS WHEN ITS RENDER WAS MADE: kept in build/audio/logs/ per render, so a later rebuild of the scene cannot move the sounds of an old picture"""
    S = p.get("S")
    if not S: return read()
    c = f"{K}/build/audio/logs/{p.get('scene', p['id'])}_{int(os.path.getmtime(S['path']))}.json"; fresh = os.path.getmtime(d + "/index.html") <= os.path.getmtime(S["path"]) + 1
    if not fresh and os.path.exists(c): return json.load(open(c))
    v = read()
    if fresh and not os.path.exists(c): os.makedirs(os.path.dirname(c), exist_ok=True); json.dump(v, open(c, "w"))
    return v
def land(p):
    d = desk_dir(p); return logged(p, d, lambda: json.load(open(d + "/land.json"))) if p["kind"] == "desk" and os.path.exists(d + "/land.json") else None
def furniture(L):
    """film-time furniture for every Style W / dive / rise piece: dates [[film frame, text]], times [[f, text|None]], keys [[f0, f1, rows]]"""
    F = os.environ.get("KM_FURNITURE", f"{K}/build/furniture.json"); J = json.load(open(F)) if os.path.exists(F) else []
    J = {x["scene"]: x for x in (J.get("scenes", list(J.values()) if "scenes" not in J else J["scenes"]) if isinstance(J, dict) else J)}
    for k, v in L["E"].get("furniture_patch", {}).items():                                      # corrections found on the assembled picture win over the scene agent's file
        if k in J: J[k] = {**J[k], **v}
    dates, times, keys, hide = [], [], [], []; over = lambda p: p["kind"] in ("stylew", "dive", "rise")
    for x in L["E"].get("date_track", []): dates.append([fr(tm(x[0])), x[1]])
    prev = None
    for p in L["R0"]:                                                                              # dates of the desk scenes, also under a clip (a clip with "furniture" shows them)
        if p["kind"] == "desk" and land(p):
            for c in land(p)["land"]:
                if c["what"].startswith("slip reads ") and c["id"].startswith("date-"):
                    f = fr(c["t"] + p["scene_start"])
                    if p["f0"] <= f < p["f1"]: dates.append([f, c["what"][11:]])
    for p in L["R"]:
        inside = lambda f: p["f0"] <= f < p["f1"]
        if over(p):
            if prev is None or not over(prev): times.append([p["f0"], None, "cut"])      # the time slip never carries over from a desk scene
            x = J.get(p.get("scene", p["id"]))
            if x and p["kind"] == "stylew":
                s = p["scene_start"]; g = lambda t: fr(t + s)
                dates += [[max(g(t), p["f0"]), v] for t, v in x.get("date", []) if g(t) < p["f1"]]
                if not any(t <= .1 for t, _ in x.get("time", [])): times.append([p["f0"], None])        # each scene lists its whole state: no time at its start = the time slip goes
                times += [[max(g(t), p["f0"]), v] for t, v in x.get("time", []) if g(t) < p["f1"]]
                for k in x.get("key", []): keys.append([max(g(k[0]), p["f0"]), min(g(k[1]), p["f1"]), k[2] if len(k) > 2 else x.get("rows")])
                hide += [[g(a), g(b)] for a, b in x.get("hide", [])]
        prev = p
    dates.sort(key=lambda x: x[0]); times.sort(key=lambda x: x[0]); keys.sort(key=lambda x: x[0]); D = []
    for d in dates:
        if not D or D[-1][1] != d[1]: D.append(d)
    R_ = L["R"]; hard = {q["f0"] for o, q in zip(R_, R_[1:]) if o["kind"] == "stylew" and q["kind"] == "stylew"}          # a straight cut between two battle shots: the new date comes WITH the new picture, not 3 frames before it over the old one (a flicker the owner saw)
    D = [d + ["cut"] if d[0] in hard and len(d) == 2 else d for d in D]
    q = []
    for e in times:
        if not q or q[-1][1] != e[1] or len(e) > 2: q.append(e)
    times = q
    m = []
    for k in keys:                                                                                        # a key that runs over a scene cut stays, no flicker
        if m and k[0] - m[-1][1] <= 1 and m[-1][2] == k[2]: m[-1][1] = max(m[-1][1], k[1])
        else: m.append(k)
    for a, b in sorted(hide):                                                                            # a hide window: key and time slip leave and come back with their own fades
        m = [q for k in m for q in ([k] if k[1] <= a or k[0] >= b else [[k[0], a - 7, k[2]], [b, k[1], k[2]]]) if q[1] > q[0]]; cur = [e for e in times if e[0] <= a]
        if cur and cur[-1][1]: inner = [e for e in times if a < e[0] <= b]; times = [e for e in times if not a < e[0] <= b] + [[a, None], [b, (inner or cur)[-1][1]]]; times.sort(key=lambda x: x[0])
    return dict(dates=D, times=times, keys=m, have=sorted(J))
if __name__ == "__main__":
    L = load(); print(f"{L['n']} frames = {L['n'] / FPS:.3f} s ({L['n_voice']} narration + tail)")
    for p in L["R"]:
        s = p["S"]; note = ""
        if s: a, b = srcframe(p, p["f0"]), srcframe(p, p["f1"] - 1); note = f"{os.path.relpath(s['path'], K)} [{a}..{b}] of {s['n']}" + ("  <-- SHORT" if max(a, b) >= s["n"] or min(a, b) < 0 else "")
        print(f"{p['f0']:6d} {p['f1']:6d}  {p['f0'] / 30:8.2f}-{p['f1'] / 30:8.2f}  {p['id']:6s} {p['kind']:7s} in:{p['dissolve']:2d} {p['dissolve_from']:6s} {'MISSING' if p['miss'] else note}")
    print("drawn desk used instead of a plate render:", fallbacks(L) or "none"); print("overlays:", [[v["id"], v["f0"], v["f1"]] for v in overlays(L["E"])]); print("STALE (scene rebuilt after its render, render again):", stale(L) or "none"); print("optional clips not there:", L["missing_clips"]); F = furniture(L); print("dates", F["dates"]); print("times", F["times"]); print("keys", F["keys"])
