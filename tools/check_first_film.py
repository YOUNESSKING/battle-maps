#!/usr/bin/env python3
"""Is the new film built like the first film (Kings Mountain #30)? Counts what the viewer gets and compares it with the reference: battles, real dives, commanders, armies moving on the desk, camera moves.
usage (repo root):  python3 tools/check_first_film.py FILM            last line: FIRST FILM OK, or FIRST FILM BROKEN with the shortfalls (exit 1)
                    python3 tools/check_first_film.py --write-reference   reads kingsmountain/ again and writes research/first_film/reference.json (only when the owner names another reference film)
Needs no render: script timing, word times, build/edit.json and the scene sources are enough. RUN IT AS SOON AS THE SCENES ARE WRITTEN, before anything is rendered; tools/pipeline_check.py runs it again at the end.
Why it exists (owner, 26 Dec 2026, on Antietam cut 2, which had passed every other gate): research/first_film/MUST_HAVE.md.
How it counts: every scene script is really run with stub kit calls (tools/first_film_count.cjs), so loops and helper functions count as often as they run, and the desk scenes are played four looks a second to see when an army really travels; only what falls inside the scene's own piece of the edit counts.
A shortfall passes only with the OWNER's own words: FILM/pipeline.json  "first_film_accept": {"<measure>": {"owner_said": "<exact words>", "date": "..."}}, and the same words must stand in FILM/OWNER_DECISIONS.md.
A session's own reason (cost, time, "the story needs it") is not an approval: put the question to the owner.
Not seen here: whether it LOOKS as good (the critics compare the two films side by side), what is inside the opening clip. Wagons, grave markers and rivers drawn as threads are not armies and are not counted."""
import json, os, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); REF = f"{R}/research/first_film/reference.json"; REFNAME = "kingsmountain"; SLACK = .9      # a rate may be 10 % under the reference (films differ in length); a count or a rule may not
squash = lambda s: re.sub(r"\W+", " ", s.lower()).strip()

def owner_words(F, said):
    """True when these words of the owner (3 words or more) stand in the film's OWNER_DECISIONS.md"""
    q = squash(str(said)); p = f"{F}/OWNER_DECISIONS.md"; return len(q.split()) >= 3 and os.path.exists(p) and q in squash(open(p).read())

def measure(F):
    """-> (numbers, details); SystemExit when the film cannot be read"""
    for p in ("build/edit.json", "audio/timing.json", "audio/word_times.json"):
        if not os.path.exists(f"{F}/{p}"): raise SystemExit(f"cannot count yet: no {p}")
    E = json.load(open(f"{F}/build/edit.json")); T = json.load(open(f"{F}/audio/timing.json")); W = json.load(open(f"{F}/audio/word_times.json")); bare = lambda k: re.sub(r"^DESK: ", "", k)
    PA = T["paragraphs"]; KEYS = [bare(p.get("key") or re.match(r"[A-Z ]*:?\s*([\w-]+)", p["tag"])[1]) for p in PA]; START = dict(zip(KEYS, (p["start"] for p in PA))); END = dict(zip(KEYS, (p["end"] for p in PA)))
    def tm(v):
        if isinstance(v, (int, float)): return v
        if v == "end": return T["duration"]
        m = re.fullmatch(r"\s*([\w-]+?)(\.end)?\s*(?:\s([+-]\s*[\d.]+))?\s*", v)
        if not m or m[1] not in START: raise SystemExit(f"edit.json: cannot read the film time {v!r}")
        return (END if m[2] else START)[m[1]] + (float(m[3].replace(" ", "")) if m[3] else 0)
    on = set(E.get("switches", {}))                                              # the finished film: every switch on (the opening is there)
    use = lambda L: [{**x, **{q: v for s in on for q, v in x.get("if", {}).get(s, {}).items()}} for x in L if isinstance(x, dict) and x.get("with", None) in on | {None} and x.get("without", "") not in on]
    P = use(E["pieces"]); passes, clips = use(E.get("passes", [])), use(E.get("clips", []))
    if not P: raise SystemExit("cannot count yet: build/edit.json has no pieces")
    for p in P: a = p.get("paras"); p["at0"] = START[bare(a[0])] - p.get("pre", 0) if a else None; p["a"] = tm(p.get("from", p["at0"]))
    for p, q in zip(P, P[1:] + [None]): p["b"] = q["a"] if q else T["duration"]
    ln = open(f"{F}/desk/scenes.txt").read() if os.path.exists(f"{F}/desk/scenes.txt") else open(f"{F}/tools/desk_plates_build_km.sh").read() if os.path.exists(f"{F}/tools/desk_plates_build_km.sh") else ""      # which sheet a desk scene lies on
    SH = {m[1]: m[2] for m in re.finditer(r'^(?:T=")?(\w+) (\w+) [\w-]+ [\w-]+', ln, re.M)}; XY = {}; sec = ""; md = f"{F}/kit/PLACES.md"
    for x in (open(md).read().splitlines() if os.path.exists(md) else []):
        if x.startswith("## "): sec = x[3:].split()[0]
        m = re.match(r"\| `([\w-]+)` .*?\| *(-?[\d.]+), *(-?[\d.]+) *\|(?! *-?[\d.]+, )", x); m and XY.setdefault(sec, {}).__setitem__(m[1], [float(m[2]), float(m[3])])
    for f in SH.values():
        pj = f"{F}/desk/places_{f}.json"
        for q in (json.load(open(pj)).get("places", []) if os.path.exists(pj) else []): "xy" in q and XY.setdefault(f, {}).__setitem__(q["key"], q["xy"])
    words = [[p["key"], w["w"], w["start"]] for p in W["paragraphs"] for w in p["words"]]; bad, D = [], []
    def play(p):
        """-> (scene name, scene source, the counter's answer or None when there is no source)"""
        s = p.get("scene", p["id"]); f = f"{F}/{'desk/' if p['kind'] == 'desk' else ''}scenes-src/{s}.js"
        if not os.path.exists(f): return s, None
        i = KEYS.index(bare(p["paras"][1])); end = PA[i + 1]["start"] if i + 1 < len(PA) else T["duration"]
        with tempfile.NamedTemporaryFile("w", suffix=".json") as t:
            json.dump(dict(xy=XY.get(SH.get(s), {}), dur=end - p["at0"], t0=p["at0"], words=[[k, w, round(x - p["at0"], 3)] for k, w, x in words]), t); t.flush()
            return s, subprocess.run(["node", f"{R}/tools/first_film_count.cjs", "desk" if p["kind"] == "desk" else "battle", f, t.name], capture_output=True, text=True)
    Q = [p for p in P if p["kind"] in ("desk", "stylew")]
    with ThreadPoolExecutor(os.cpu_count() or 2) as ex: played = list(ex.map(play, Q))
    for p, (s, r) in zip(Q, played):
        if r is None: bad.append(f"{s}: no scene source yet"); continue
        try: j = json.loads(r.stdout)
        except ValueError: bad.append(f"{s}: the counter stopped ({r.stderr.strip()[-120:]})"); continue
        if j["err"]: bad.append(f"{s}: the scene script stopped: {j['err'][:160]}"); continue
        lo, hi = p["a"] - p["at0"], p["b"] - p["at0"]; n = lambda k: sum(1 for x in j["notes"].get(k, []) if lo - .5 <= x[0] < hi)
        go = [x[0] for x in j["notes"].get("move", []) if lo <= x[0] < hi]
        d = dict(id=p["id"], kind=p["kind"], at=round(p["a"], 2), sec=round(p["b"] - p["a"], 2), moves=n("army_move"), march=round(len(go) / 4, 2), cam=n("cam"), slips=n("slip"), fire=n("volley") + n("shot"))
        c = [x for x in j["notes"].get("commander", []) if x[1] < hi]; d["commanders"] = sorted({x[0] for x in c}); sp = sorted((max(x[1], lo), min(x[2], hi)) for x in c if len(x) > 2 and x[2] > lo); cover, last = 0, lo
        for a, b in sp: cover += max(0, b - max(a, last)); last = max(last, b)
        d["commander_sec"] = round(cover, 2); d["commander_from"] = round(p["at0"] + sp[0][0], 2) if sp else None; d["marches"] = [round(p["at0"] + x, 2) for x in go]; z = [x[1] for x in j["notes"].get("zoom", []) if lo <= x[0] < hi]; d["whole"] = [sum(v < .46 for v in z), len(z)]; d["scene"], d["t0"] = s, round(p["at0"], 3); D.append(d)
    if bad: raise SystemExit("cannot count yet: " + "; ".join(bad)[:600])
    by = {d["id"]: d for d in D}; blocks, cur = [], None                          # a battle = a run of battle scenes with nothing but dives between them
    is_dive = lambda x: x["kind"] == "dive" or x.get("move") == "dive"
    for i, p in enumerate(P):
        if p["kind"] == "stylew":
            if cur is None:
                q = P[i - 1] if i else None; how = "real dive" if q and is_dive(q) or q and q["kind"] == "clip" and "v9_opening" in (q.get("with"), q["id"]) else "real dive" if any(c.get("move") == "dive" and abs(tm(c["at"]) - p["a"]) < 6 for c in clips) else "cloud pass only" if any(x["dir"] == "down" and abs(tm(x["cut"]) - p["a"]) < 1.5 for x in passes) else "a cut"
                k = i - 1; desk = 0; opening = bool(q and q["kind"] == "clip")
                while k >= 0 and P[k]["kind"] != "stylew": desk += by[P[k]["id"]]["march"] if P[k]["id"] in by else 0; k -= 1
                cur = dict(at=round(p["a"], 2), scenes=[], into=how, march_before=None if opening else round(desk, 2)); blocks.append(cur)
            cur["scenes"].append(p["id"]); cur["end"] = round(p["b"], 2)
        elif cur is not None and not is_dive(p):
            t = p["a"]; rise = lambda c: (c.get("move") == "rise" or c["id"].startswith("rise")) and abs(tm(c["at"]) - t) < 3
            cur["out"] = "real rise" if any(rise(c) for c in clips) else "cloud pass" if any(x["dir"] == "up" and abs(tm(x["cut"]) - t) < 1.5 for x in passes) else "a cut"; cur["hidden"] = any(c.get("until") is not None and tm(c["from"]) < t and abs(tm(c["until"]) - t) < 1 for c in E.get("cards", [])); cur = None
    B, K = [d for d in D if d["kind"] == "stylew"], [d for d in D if d["kind"] == "desk"]; bs, ks = sum(d["sec"] for d in B), sum(d["sec"] for d in K); tot = T["duration"]; per = lambda v, s: round(v / s * 60, 2) if s else 0
    N = dict(battles=len(blocks), battle_scenes=len(B), battle_time=round(100 * bs / tot, 1), real_rises=sum(b.get("out") == "real rise" for b in blocks), pullback=int(any(c.get("move") == "pullback" or c["id"].startswith("pullback") for c in clips)),
        commanders_per_scene=round(sum(len(d["commanders"]) for d in B) / len(B), 2) if B else 0, commander_time=round(100 * sum(d["commander_sec"] for d in B) / bs, 1) if bs else 0, battle_moves=per(sum(d["moves"] for d in B), bs),
        march_before=round(sum(b["march_before"] or 0 for b in blocks), 2), desk_armies=round(100 * sum(d["march"] for d in K) / ks, 1) if ks else 0, desk_seen=round(100 * sum(d["whole"][0] for d in K) / max(1, sum(d["whole"][1] for d in K)), 1), desk_camera=per(sum(d["cam"] for d in K), ks), desk_slips=per(sum(d["slips"] for d in K), ks))
    return N, dict(seconds=round(tot, 2), minutes=round(tot / 60, 1), battles=blocks, scenes=D)

# measure -> (what it is, "count" = never fewer, "rate" = 10 % slack, "most" = not more than 10 % over)
M = dict(battles=("battles we dive into", "count"), battle_scenes=("battle scenes", "count"), battle_time=("share of the film spent in battle, %", "rate"), real_rises=("rises from a battle to the desk made as a real 3D move", "count"), pullback=("3D pull-back from the desk at the end", "count"),
    commanders_per_scene=("commanders per battle scene", "rate"), commander_time=("battle time with a commander on screen, %", "rate"), battle_moves=("unit moves per minute of battle", "rate"), march_before=("seconds with an army on the move over the desk before the battles", "rate"), desk_armies=("desk time with an army on the move or its route being drawn, %", "rate"),
    desk_seen=("desk time pulled back to the whole map lying on the desk, %", "rate"), desk_camera=("camera moves over the desk, per minute", "rate"), desk_slips=("text slips on the desk, per minute", "most"))

def main():
    if sys.argv[1:] == ["--write-reference"]:
        N, X = measure(f"{R}/{REFNAME}"); os.makedirs(os.path.dirname(REF), exist_ok=True); json.dump(dict(_="Written by tools/check_first_film.py --write-reference. The numbers every new film is held to.", film=REFNAME, numbers=N, detail=X), open(REF, "w"), indent=1); print(f"wrote {os.path.relpath(REF, R)}: {N}"); return 0
    if len(sys.argv) != 2 or sys.argv[1].startswith("-"): print(__doc__); return 2
    F = os.path.abspath(os.path.join(R, sys.argv[1])); name = os.path.basename(F.rstrip("/"))
    if not os.path.isdir(F): print(f"FIRST FILM BROKEN: no such film folder: {F}"); return 1
    ref = json.load(open(REF)); r = ref["numbers"]
    try: N, X = measure(F)
    except SystemExit as e: print(f"FIRST FILM BROKEN: {e}"); return 1
    AC = (json.load(open(f"{F}/pipeline.json")) if os.path.exists(f"{F}/pipeline.json") else {}).get("first_film_accept", {}); bad, ok_, used = [], [], set()
    def fall(k, msg):
        a = AC.get(k)
        if a is None: bad.append(msg); return "SHORT"
        used.add(k)
        if not isinstance(a, dict) or not owner_words(F, a.get("owner_said", "")): bad.append(f"{msg} (pipeline.json accepts it, but the owner's words for it are not in OWNER_DECISIONS.md)"); return "SHORT"
        ok_.append(f"{k}: \"{a['owner_said']}\" ({a.get('date', 'no date')})"); return "agreed"
    print(f"SAME AS THE FIRST FILM?  {name} ({X['minutes']} min) against {ref['film']} ({ref['detail']['minutes']} min)\n{'':8s}{'measure':22s}{'first film':>11s}{'this film':>11s}   what it is")
    for k, (what, kind) in M.items():
        v, w = N[k], r[k]
        if k == "battle_scenes": w = round(w * min(1, X["minutes"] / ref["detail"]["minutes"]))      # a shorter film needs fewer
        good = v >= w if kind == "count" else v >= w * SLACK if kind == "rate" else v <= w / SLACK
        print(f"{'ok' if good else fall(k, f'{what}: {v} against {w}'):8s}{k:22s}{w:>11}{v:>11}   {what}{' (not more)' if kind == 'most' else ''}")
    for i, b in enumerate(X["battles"], 1):
        s = "ok" if b["into"] == "real dive" else fall("dives", f"battle {i} ({b['scenes'][0]}..{b['scenes'][-1]}) is entered by {b['into']}, not by the real dive"); print(f"{s:8s}{'dives':22s} battle {i}, scenes {' '.join(b['scenes'])}: in by {b['into']}, out by {b.get('out', 'nothing (the film ends there)')}")
        if b.get("out") == "a cut": print(f"{fall('exits', f'battle {i} goes back to the desk by a cut'):8s}{'exits':22s} battle {i}")
        if b.get("hidden"): print(f"{fall('rise_seen', f'the way back to the desk after battle {i} is hidden behind a chapter card'):8s}{'rise_seen':22s} battle {i}")
        if b["march_before"] == 0: print(f"{fall('armies_before', f'no army marches on the desk before battle {i}'):8s}{'armies_before':22s} battle {i}")
    none = [d["id"] for d in X["scenes"] if d["kind"] == "stylew" and not d["commanders"]]
    if none and name == ref["film"]: print(f"{'note':8s}{'every_scene_commander':22s} the first film itself has none in {' '.join(none)}; the owner asked for this after it (26 Dec 2026)")
    elif none: print(f"{fall('every_scene_commander', 'battle scenes without a commander: ' + ' '.join(none)):8s}{'every_scene_commander':22s} without a commander: {' '.join(none)} (owner, 26 Dec 2026: even a zoomed-in battle shows its commanders)")
    else: print(f"{'ok':8s}{'every_scene_commander':22s} every battle scene shows a commander")
    for x in ok_: print("agreed by the owner: " + x)
    gone = sorted(set(AC) - used - {"_"}); gone and print("no longer needed in pipeline.json first_film_accept: " + ", ".join(gone))
    print("FIRST FILM OK" if not bad else f"FIRST FILM BROKEN ({len(bad)}): " + " || ".join(bad)); return int(bool(bad))
if __name__ == "__main__": sys.exit(main())
