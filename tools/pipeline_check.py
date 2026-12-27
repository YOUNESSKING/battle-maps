#!/usr/bin/env python3
"""Every gate of a film, in order, and one last line: PIPELINE OK, or PIPELINE BROKEN with the reasons (exit 1). What each gate means: PIPELINE.md.
usage (repo root):  python3 tools/pipeline_check.py FILM [--film FILE.mp4] [--only gate,gate]        17 minutes on a 23-minute master, 1.4 GB
  --film   the finished film (default: the newest FILM/build/*_master_A_1080p.mp4)
  --only   run these gates only; the others are NOT RUN, so the last line cannot be OK
A gate that cannot run (no film file, no manifest, a tool missing) is NOT RUN, and that breaks the pipeline: it is never counted as passed. Nothing is rendered or changed;
full outputs: FILM/logs/pipeline_check/. FILM/pipeline.json lists findings a person has looked at and accepted, each with a reason; they are printed, never hidden."""
import argparse, glob, hashlib, json, os, re, subprocess, sys, time
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); PY = sys.executable
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument("folder", metavar="FILM"); a.add_argument("--film"); a.add_argument("--only", default=""); a = a.parse_args()
F = os.path.abspath(os.path.join(R, a.folder)); NAME = os.path.basename(F.rstrip("/"))
if not os.path.isdir(F): sys.exit(f"no such film folder: {F}")
LOG = f"{F}/logs/pipeline_check"; os.makedirs(LOG, exist_ok=True); RES = []; ONLY = [x for x in a.only.split(",") if x]
CF = json.load(open(f"{F}/pipeline.json")) if os.path.exists(f"{F}/pipeline.json") else {}
masters = sorted(glob.glob(f"{F}/build/*_master_A_1080p.mp4"), key=os.path.getmtime); film = os.path.abspath(a.film) if a.film else masters[-1] if masters else None
class NotRun(Exception): pass
class Bad(Exception): pass
def need(p, what):
    if not p or not os.path.exists(p): raise NotRun(what)
def run(name, *c, cwd=F):
    r = subprocess.run([str(x) for x in c], cwd=cwd, capture_output=True, text=True); s = r.stdout + r.stderr; open(f"{LOG}/{name}.log", "a").write(f"$ {' '.join(map(str, c))}\n{s}\n"); return r.returncode, s
def last(s): return (s.strip().splitlines() or ["(no output)"])[-1][:300]
rel = lambda p: os.path.relpath(p, F)

def g_public():
    """nothing in the committed files of the film points to a file host or holds a token"""
    c, s = run("public", "git", "grep", "-nIE", r"gofile\.io/d/|Bearer [A-Za-z0-9]{16,}|\"(guestToken|token)\": *\"[A-Za-z0-9]{16,}\"", "--", NAME, cwd=R)
    if s.strip(): raise Bad("a link or a token in a committed file: " + "; ".join(sorted({x.split(":")[0] for x in s.strip().splitlines()}))[:200])
    c, s = run("public", "git", "ls-files", "--", f"{NAME}/*.mp4", f"{NAME}/*.wav", f"{NAME}/*.blend", f"{NAME}/sound/es", cwd=R)
    if s.strip(): raise Bad("media in git: " + s.split()[0])
    return "no link, token, video, voice or kit file is committed"
def g_maps():
    need(f"{R}/tools/check_map_lock.py", "tools/check_map_lock.py is not in this checkout"); c, s = run("maps", PY, "tools/check_map_lock.py", NAME, cwd=R)
    if c or "MAP LOCK OK" not in s: raise Bad(" | ".join(s.strip().splitlines()[:3])[:300])
    return last(s)
def g_home():
    """the home map on the desk is made by the 2j recipe (research/style_tests/home_map_rules/RULES.md)"""
    if CF.get("home_accept"): return "accepted in pipeline.json: " + str(CF["home_accept"])[:200]
    need(f"{R}/tools/check_home_map.py", "tools/check_home_map.py is not in this checkout"); c, s = run("home", PY, "tools/check_home_map.py", NAME, CF.get("home_sheet", "home"), cwd=R)
    if c or "HOME MAP OK" not in s: raise Bad(" | ".join(s.strip().splitlines()[:4])[:400])
    return last(s)
def g_first():
    """as many battles, dives, commanders and marches as the first film (research/first_film/MUST_HAVE.md)"""
    need(f"{F}/build/edit.json", "no build/edit.json"); c, s = run("first", PY, "tools/check_first_film.py", NAME, cwd=R)
    if c or not last(s).startswith("FIRST FILM OK"): raise Bad(last(s))
    return "; ".join([last(s)] + [x for x in s.splitlines() if x.startswith("agreed by the owner")])
def g_words():
    """every spoken phrase starts in the word times where the voice starts it (tools/check_word_times.py)"""
    c, s = run("words", PY, "tools/check_word_times.py", NAME, cwd=R)
    if "NOT CHECKED" in s and CF.get("before_first_film_rule"): return last(s)
    if c: raise Bad(last(s))
    return last(s)
def g_sample():
    """the owner said yes to the moving sample before the long renders"""
    if CF.get("before_first_film_rule"): return "not asked of this film: " + CF["before_first_film_rule"]
    c, s = run("sample", PY, "tools/moving_sample.py", NAME, "--approved", cwd=R)
    if c: raise Bad(last(s))
    return last(s)
def g_critics():
    """two critics compared the film with the first film before they scored"""
    if CF.get("before_first_film_rule"): return "not asked of this film: " + CF["before_first_film_rule"]
    P = [p for p in glob.glob(f"{F}/critics/*.md") if "BRIEF" not in p and "thumb" not in p]; good = []
    for p in P:
        x = open(p).read(); i = x.find("## Against the first film"); j = re.search(r"\d(?:\.\d+)? */ *10\b", x)
        if i >= 0 and j and j.start() > i: good.append(os.path.basename(p))
    if len(good) < 2: raise Bad(f"{len(good)} of {len(P)} critic reports open with \"## Against the first film\" before their scores, 2 wanted (critics/BRIEF_CRITICS.md)")
    return f"{len(good)} reports compare with the first film before they score"
def g_sound():
    need(f"{F}/tools/check_sound_lock.py", "no tools/check_sound_lock.py in the film"); c, s = run("sound", PY, "tools/check_sound_lock.py")
    if c or "SOUND LOCK OK" not in s: raise Bad(" ".join(x.strip() for x in s.splitlines() if x.strip().startswith("- "))[:300] or last(s))
    return "SOUND LOCK OK"
def g_rec():
    need(f"{R}/tools/check_recordings.py", "tools/check_recordings.py is not in this checkout"); c, s = run("rec", PY, "tools/check_recordings.py", NAME, cwd=R)
    if c or "RECORDINGS OK" not in s: raise Bad(last(s) + f"; the step for each file: {rel(LOG)}/rec.log")
    return last(s)
def timeline():
    need(f"{F}/build/edit.json", "no build/edit.json"); need(f"{F}/audio/timing.json", "no audio/timing.json"); sys.path.insert(0, f"{F}/tools"); import edit_km as E
    try: L = E.load()
    except Exception as e: raise Bad(f"build/edit.json does not resolve: {e}")
    if not L["R"]: raise NotRun("build/edit.json has no pieces yet")
    return E, L
def g_edit():
    """the edit resolves, no render is missing, too short, a drawn stand-in, or older than its scene"""
    timeline(); c, s = run("edit", PY, "tools/edit_km.py"); bad, held = [], 0
    for x in s.splitlines():
        q = re.match(r" *\d+ +\d+ +[\d.]+- *[\d.]+ +(\S+) ", x)
        if q and x.endswith("MISSING"): bad.append(q[1] + " missing")
        if q and "<-- SHORT" in x:
            u, v, n = map(int, re.search(r"\[(-?\d+)\.\.(-?\d+)\] of (\d+)", x).groups()); over = max(0, max(u, v) - n + 1, -min(u, v))
            if over > 1: bad.append(f"{q[1]} {over} frames too short")
            else: held += 1                                       # one frame: the assembly shows the last picture 1/30 s longer
    m = re.search(r"drawn desk used instead of a plate render: (.*)", s); bad += [f"drawn desk instead of the 3D desk: {m[1]}"] if m and m[1] != "none" else []; m = re.search(r"STALE[^:]*: *(.*)", s); bad += [f"stale renders: {m[1]}"] if m and "none" not in m[1] else []
    if c or bad: raise Bad("; ".join(bad)[:300] or last(s))
    return f"{s.splitlines()[0]}; no render missing, short or stale" + (f" ({held} pieces hold their last picture for one frame)" if held else "")
def g_look():
    need(f"{R}/research/look_lock_stylew/tools/check_look_lock.py", "the look lock's tool is missing"); LL = f"{R}/research/look_lock_stylew/tools/check_look_lock.py"; _, L = timeline()
    src = [f"scenes-src/{p.get('scene', p['id'])}.js" for p in L["R"] if p["kind"] == "stylew"]; src = list(dict.fromkeys(src)); gone = [x for x in src if not os.path.exists(f"{F}/{x}")]
    if gone: raise Bad("no source for a battle scene: " + ", ".join(gone))
    if not src: raise NotRun("no battle scene in the edit")
    c, s = run("look", PY, LL, "--lint", *src); d = [rel(x) for x in glob.glob(f"{F}/dive/films/{NAME}*.json") if "_test" not in x]; c2, s2 = run("look", PY, LL, "--lint-dive", *d) if d else (0, "")
    ok = sum(1 for x in s.splitlines() if x.startswith("lint ") and x.endswith(": ok"))
    if c or c2 or "LOOK LOCK OK" not in s or ok != len(src): raise Bad("; ".join(x for x in (s + s2).splitlines() if "BROKEN" in x or (x.startswith("lint") and not x.endswith(": ok")))[:300] or last(s))
    return f"LOOK LOCK OK, {ok} battle scenes and {len(d)} dive files pass the lint"
def g_land():
    """the desk scenes and overlays: every text, pin and slip on its spoken word. A chapter card and its title land in the pause after the last word on purpose"""
    _, L = timeline(); need(f"{F}/desk/land_check.py", "no desk/land_check.py"); S = list(dict.fromkeys((p.get("scene", p["id"]), "/renders_p/" in (p["S"] or {"path": ""})["path"]) for p in L["R"] if p["kind"] == "desk"))
    if os.path.exists(f"{F}/desk/scenes_p/v9_home"): S.append(("v9_home", True))
    S += [(v.get("scene", v["id"]), False) for v in L["E"].get("overlays", [])]; bad, acc, n = [], [], 0; AC = CF.get("land_accept", {})
    if not S: raise NotRun("no desk scene in the edit")
    for sc, pl in S:
        c, s = run("land", PY, "desk/land_check.py", sc, "--no-sheet", *(["--plates"] if pl else [])); m = re.search(r"^(\d+) landings, (\d+) to look at", s, re.M)
        if c or not m: bad.append(f"{sc}: could not be checked ({last(s)[:80]})"); continue
        n += int(m[1]); ch = None
        for x in s.splitlines():
            q = re.match(r"! +([\d.]+) f\d+ +(\S+) .*?\"  *[+-]?\d+f +(.*)", x)
            if not q or "expected" in q[3] and ";" not in q[3]: continue
            t, i, why = float(q[1]), q[2], q[3]; only_off = re.fullmatch(r"OFFWORD [+-]\d+ frames", why)
            if only_off and i.startswith("chapter-"): ch = t; continue
            if only_off and ch is not None and 0 <= t - ch <= .6: continue
            (acc if i in AC.get(sc, {}) else bad).append(f"{sc}/{i} {why}")
    unused = [f"{k}/{i}" for k, v in AC.items() for i in v if not any(x.startswith(f"{k}/{i} ") for x in acc)]
    if bad: raise Bad(f"{len(bad)} of {n} landings: " + "; ".join(bad)[:400])
    return f"{n} landings in {len(S)} scenes on their words" + (f"; accepted in pipeline.json: {', '.join(x.split()[0] for x in acc)}" if acc else "") + (f"; no longer needed there: {unused}" if unused else "") + ". Battle scenes: by eye only (tools/land_check.py makes the sheet)"
def g_plan():
    need(f"{F}/v9_lock_manifest.json", "no v9_lock_manifest.json (tools/assemble_v9_km.sh writes it)"); c, s = run("v9_plan", PY, f"{R}/tools/check_v9_lock.py", "v9_lock_manifest.json", "--plan")
    if c or last(s) != "V9 LOCK OK": raise Bad("; ".join(x.strip()[6:] for x in s.splitlines() if x.strip().startswith("FAIL"))[:400] or last(s))
    return "V9 LOCK OK (plan)"
def tsec(x): q = [float(v) for v in x.split(":")]; return sum(v * 60 ** k for k, v in enumerate(reversed(q)))
def g_film():
    """frames, loudness, true peak, freezes / black / silence, and the battle's dark frames and flash sync, on the finished file"""
    need(film, "no finished film (build/*_master_A_1080p.mp4)"); timeline(); need(f"{F}/tools/gates_km.py", "no tools/gates_km.py"); m5 = film + ".md5"; note = ""
    if os.path.exists(m5):
        h = hashlib.md5()
        with open(film, "rb") as f:
            for b in iter(lambda: f.read(1 << 22), b""): h.update(b)
        if h.hexdigest() != open(m5).read().split()[0]: raise Bad("the film is not the file whose md5 was written beside it")
        note = ", md5 as recorded"
    c, s = run("film", PY, "tools/gates_km.py", film); b = f"{F}/build/battle_only.mp4"; os.path.exists(b) and os.remove(b); bad = []      # the gate's own scratch cut
    fr, so = [next((x for x in s.splitlines() if x.startswith(k)), k + " (no line)") for k in ("FRAMES", "SOUND")]
    if "full film OK" not in fr: bad.append(fr)
    if not so.endswith("OK"): bad.append(so)
    q = re.search(r"summary: (\d+) freeze, (\d+) black, (\d+) silence", s) or re.search(r"nothing suspicious found", s)
    if not q: bad.append("qa_gates gave no result")
    ev = [(tsec(x[0]), x[1]) for x in re.findall(r"^ +([\d:]+\.\d+) +[\d:]+\.\d+ +[\d.]+s +\d+ +(\w+) *$", s, re.M)]; AC = CF.get("qa_accept", []); ok = [(t, k) for t, k in ev if any(abs(t - v["at"]) <= .5 and v["kind"] == k for v in AC)]
    bad += [f"{k} at {t:.1f} s" for t, k in ev if (t, k) not in ok]
    if q and q.lastindex and sum(map(int, q.groups())) != len(ev): bad.append("qa_gates' table could not be read in full")
    if "LOOK LOCK OK" not in s or "render checks: PASS" not in s: bad.append("battle part: " + "; ".join(x for x in s.splitlines() if "LOOK LOCK" in x or "render checks" in x or "look-lock gate not run" in x)[:200])
    if c or bad: raise Bad("; ".join(bad)[:400] or last(s))
    return f"{rel(film)}{note}; {fr[7:]}; {re.sub(' +', ' ', so[6:].strip())}; {'no' if not ev else len(ok)} freeze / black / silence{' (accepted: ' + ', '.join(v['why'] for v in AC) + ')' if ok else ''}; battle LOOK LOCK OK, render checks PASS"
def g_v9():
    need(film, "no finished film"); need(f"{F}/v9_lock_manifest.json", "no v9_lock_manifest.json"); c, s = run("v9_film", PY, f"{R}/tools/check_v9_lock.py", film, "--manifest", "v9_lock_manifest.json")
    if c or last(s) != "V9 LOCK OK": raise Bad("; ".join(x.strip()[6:] for x in s.splitlines() if x.strip().startswith("FAIL"))[:400] or last(s))
    return "V9 LOCK OK (film)"
def g_pack():
    Y = f"{F}/youtube"; bad = []; rd = lambda f: open(f"{Y}/{f}").read() if os.path.exists(f"{Y}/{f}") else None
    T, D, G = rd("titles.txt"), rd("description.txt"), rd("tags.txt")
    if T is None and D is None: raise NotRun("no youtube/titles.txt or description.txt yet")
    for n, x in (("titles.txt", T), ("description.txt", D), ("tags.txt", G)):
        if x is None: bad.append(f"{n} is missing")
        elif "TODO" in x: bad.append(f"TODO left in {n}")
    ls = (T or "").splitlines(); ti = [ls[i + 1].strip() for i in range(len(ls) - 1) if re.match(r"[A-Z] {2,}\S", ls[i])]; long = [f"{len(t)} characters: {t[:40]}..." for t in ti if len(t) > 100]
    if len(ti) < 3: bad.append(f"{len(ti)} titles found in titles.txt, 3 wanted")
    bad += ["title too long, " + x for x in long]
    if D:
        lk = re.findall(r"https?://\S+|www\.\S+|\b[\w-]+\.(?:com|org|net|io|gov|link|ly|co|tv)\b(?:/\S*)?", D.replace("Kevin MacLeod (incompetech.com)", ""), re.I)          # the credit his free licence asks for
        if lk: bad.append(f"link in the description: {lk[0]}")
        if len(D) > 5000: bad.append(f"description has {len(D)} characters (5000 at most)")
        if re.search(r"\(no ai\)", D, re.I) or not re.search(r"AI-generated|synthetic voice", D): bad.append("the AI disclosure is missing or says (No AI)")
        ch = [tsec(x) for x in re.findall(r"^(\d+:\d\d(?::\d\d)?) \S", D, re.M)]
        if len(ch) < 3 or ch[0] != 0 or any(y - x < 10 for x, y in zip(ch, ch[1:])): bad.append("chapters: the first must be 0:00, at least 3, each 10 s or longer")
    if G and len(G.strip()) > 500: bad.append(f"tags have {len(G.strip())} characters (500 at most)")
    from PIL import Image; th = sorted(x for x in glob.glob(f"{Y}/thumb_*.jpg") if "2560" not in x)
    if len(th) < 2: bad.append(f"{len(th)} thumbnails (thumb_A..., thumb_B...), 2 wanted")
    for t in th:
        n, z, kb = os.path.basename(t), Image.open(t).size, os.path.getsize(t)
        if z != (1280, 720): bad.append(f"{n} is {z[0]}x{z[1]}, not 1280x720")
        if kb > 2e6: bad.append(f"{n} is over 2 MB")
    if not glob.glob(f"{Y}/*.pdf"): bad.append("no publishing guide PDF")
    if th:                                          # what YouTube's length badge covers: a person looks
        q = [Image.open(t).convert("RGB").resize((1280, 720)).crop((1027, 584, 1280, 720)) for t in th]; s = Image.new("RGB", (263 * len(q), 136)); [s.paste(x, (263 * i, 0)) for i, x in enumerate(q)]; s.save(f"{LOG}/badge_corner.png")
    if bad: raise Bad("; ".join(bad)[:500])
    return f"{len(ti)} titles of {', '.join(str(len(t)) for t in ti)} characters; description {len(D)} characters, {len(ch)} chapters, no link; {len(th)} thumbnails 1280x720. By eye: the badge corner (x > 1127, y > 634), {rel(LOG)}/badge_corner.png"
G = [("public", "public repository", g_public), ("maps", "map lock (2k)", g_maps), ("home", "home map (2j)", g_home), ("first", "same as the first film", g_first), ("words", "word times follow the voice", g_words), ("sample", "moving sample, owner's yes", g_sample), ("critics", "critics against the first film", g_critics), ("sound", "sound lock", g_sound), ("rec", "sound recordings", g_rec), ("edit", "edit and renders", g_edit), ("look", "look lock (2g)", g_look), ("land", "land on the word", g_land), ("plan", "V9 lock, plan (2i)", g_plan), ("film", "film: frames, sound, QA, battle", g_film), ("v9", "V9 lock, film (2i)", g_v9), ("pack", "packaging", g_pack)]
if [x for x in ONLY if x not in [g[0] for g in G]]: sys.exit("gates: " + ", ".join(g[0] for g in G))
print(f"PIPELINE CHECK  {NAME}   film: {rel(film) if film else 'none'}", flush=True)
for k, n, f in G:
    t = time.time(); p = f"{LOG}/{'v9_plan' if k == 'plan' else 'v9_film' if k == 'v9' else k}.log"; open(p, "w").close()
    try:
        if ONLY and k not in ONLY: raise NotRun("left out by --only")
        st, msg = "ok", f()
    except NotRun as e: st, msg = "NOT RUN", str(e)
    except Bad as e: st, msg = "FAIL", str(e)
    except Exception as e: st, msg = "FAIL", f"the check itself stopped: {type(e).__name__}: {e}"
    RES.append((k, n, st, msg)); print(f"  {st:8s}{k:7s} {n}: {msg}   [{time.time() - t:.0f} s]", flush=True)
b = [f"{k} {'NOT RUN' if s == 'NOT RUN' else 'failed'}: {m[:160]}" for k, n, s, m in RES if s != "ok"]
print("PIPELINE OK" if not b else f"PIPELINE BROKEN ({len(b)} of {len(G)}): " + " || ".join(b)); sys.exit(bool(b))
