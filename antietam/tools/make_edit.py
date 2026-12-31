#!/usr/bin/env python3
"""Writes build/edit.json and build/furniture.json of the reworked Antietam from the word times (run it again after every change of the voice).
usage (film folder): python3 tools/make_edit.py
Every cut stands on a spoken word (W below). A battle is entered by a real dive clip of its own (build/dive/<name>/, page frames 182..218) and left by a cloud pass up; the way back from the last one is the real 3D rise.
Music and effects are only listed here (beds, fx): they are mixed on their own stems, so they can be changed without a new picture."""
import json, re
bare = lambda k: k.split(": ")[-1]; n_ = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
T = json.load(open("audio/timing.json")); WT = {bare(p["key"]): p for p in json.load(open("audio/word_times.json"))["paragraphs"]}
def W(k, ph, n=1):      # film second at which these words of a paragraph start
    ws = WT[k]["words"]; L = [(y, x["start"]) for x in ws for y in map(n_, re.split(r"[\s-]+", x["w"])) if y]; q = [n_(x) for x in re.split(r"[\s-]+", ph)]
    for i in range(len(L)):
        if [a for a, _ in L[i:i + len(q)]] == q:
            n -= 1
            if not n: return round(L[i][1], 3)
    raise SystemExit(f"{k}: the words {ph!r} are not there")
S = lambda k: WT[k]["start"]; r = lambda x: round(x, 3)
P = []
def desk(i, a, b, **o): P.append(dict(id=i, kind="desk", paras=[a, b], src=[f"desk/renders_p/{o.get('scene', i)}.mp4", dict(path=f"desk/renders/{o.get('scene', i)}.mp4", fallback=True)], **o))
def battle(i, a, b, **o): P.append(dict(id=i, kind="stylew", paras=[a, b], src=[f"renders_v5/{o.get('scene', i)}.mp4"], **{"dissolve": 0, **o}))
def dive(i, cut, clip): P.append(dict(id=i, kind="dive", src=[clip], src_in=r((182 - clip.get("first", 0)) / 30), speed=1, dissolve=0, matte="cloud", **{"from": r(cut - 1.2)}, _="the real fall into the map: page frames 182 to 218; the cut to the battle lies under full cloud"))
P.append({"id": "open", "kind": "clip", "with": "v9_opening", "from": 0, "src": [{"path": "build/v9/opening.mp4", "start": 0}], "_": "the V9 opening (tools/assemble_v9_km.sh); film frames 0-848"})
desk("v9_home", "k-1", "k-1", pre=1.0, without="v9_opening", **{"from": 0})
battle("s1", "k-2", "k-3", **{"if": {"v9_opening": {"from": 28.3, "dissolve": 4}}}); battle("s1b", "k-2", "k-3", scene="s1", **{"from": "k-3"})
desk("d1", "k-4", "k-5", dissolve=0); desk("d2", "a-1", "h-1", dissolve=12); desk("d3", "h-1", "h-1", dissolve=12, **{"from": r(W("h-1", "Lee gathered") - .2)})
dive("dive2", S("h-2"), dict(path="build/dive_clean.mp4")); battle("s2a", "h-2", "h-2"); battle("s2", "h-3", "h-4", dissolve=8); battle("s2b", "h-3", "h-4", scene="s2", **{"from": "h-4"})
UP = [("rise1", "k-4")]; DOWN = [("dive2", S("h-2"), 0)]
def fall(j, s, k, last, word, film, **o):      # the desk scene before a battle, its dive, the battle from .9 s before its first word
    a = r(S(k) - 1.4); cut = r(W(last, word) - .9); desk(j, k, k, pre=2.0, dissolve=0, **{"from": a}); UP.append((f"rise_{j}", a)); dive(f"dive_{j}", cut, dict(path=f"build/dive/{film}/f%04d.jpg", first=176, min_frames=47)); DOWN.append((f"dive_{j}", cut, 0)); battle(s, k, k, **{"from": cut})
fall("j5", "s3", "h-5", "h-5", "At first", "lane"); battle("s3b", "h-5", "h-5", scene="s3", **{"from": r(W("h-5", "When the line") - .2)})
fall("j6", "s4", "h-6", "h-6", "A few", "bridge"); battle("s4b", "h-6", "h-6", scene="s4", **{"from": r(W("h-6", "Then the whole") - .2)})
fall("j7", "s5a", "h-7", "h-7", "It struck", "hill"); t12 = r(W("h-7", "After twelve") - .6); battle("s5", "h-7", "h-8", **{"from": t12}); UP.append(("rise_s5", t12)); battle("s5b", "h-7", "h-8", scene="s5", **{"from": "h-8"})
desk("n1", "n-1", "n-4", dissolve=0); UP.append(("rise2", "n-1"))
desk("w1", "w-1", "w-3"); desk("w2", "w-4", "w-6", dissolve=0, swing=14); desk("b1", "b-1", "b-5"); desk("p1", "p-1", "p-1"); desk("p2", "p-2", "p-4", dissolve=12); desk("t1", "t-1", "t-5"); desk("e1", "e-1", "e-4"); desk("e2", "e-5", "e-5", dissolve=12)
desk("e3", "e-6", "e-6", dissolve=0, swing=14); desk("c1", "c-1", "c-2"); desk("c2", "c-3", "c-3", dissolve=12); desk("c3", "c-4", "c-4", dissolve=12); desk("m1", "m-1", "m-5")
passes = [{"id": "dive1b", "with": "v9_opening", "dir": "down", "cut": 28.3, "slow": 1.7}, {"id": "dive1", "without": "v9_opening", "dir": "down", "cut": "k-2"}] + [dict(id=i, dir="up", cut=c) for i, c in UP] + [dict(id=i, dir="down", cut=c, slow=1.7) for i, c, _ in DOWN]
clips = [dict(id="rise_n1", at="n-1", **{"in": 0}, dur=3.6, src=["kit_shots/out/rise_n1.mp4"], dissolve=0, dissolve_out=4, sounds=True, _="the real 3D rise off the field (tools/v9_rise_km.py); the clouds of rise2 open over it"),
         dict(id="pullback", at="end", **{"in": 0}, dur=7.0, src=["kit_shots/out/pullback.mp4"], dissolve=6, _="the lamp-lit desk; the tail holds on its last frame")]
# air: the wind of a dive, a rise, a swing. Only WHERE it may sound is said here; how loud and bright it is at each frame is the camera's own speed, measured on the picture (tools/air_curves_km.py)
sec = lambda c: S(c) if isinstance(c, str) else c
air = [dict(a=r(c - 3.2), b=r(c + 1.6), db=-23, what="the fall into the map: " + i) for i, c, _ in DOWN] + [dict(a=r(sec(c) - .4), b=r(sec(c) + (4.5 if c == "n-1" else 3.0)), db=-27, what="up from the battle: " + i) for i, c in UP]
air += [dict(a=r(S(k) - 1), b=r(S(k) + 1), db=-30, what="the camera swings to the next map") for k in ("w-4", "e-6")] + [dict(a=r(T["duration"] - .2), b=r(T["duration"] + 6.5), db=-31, what="the last pull-back")]
fx = []
# music: one free track per part of the story (sources and licences: sound/FREE_SOURCES.md); it changes where the picture changes
bed = lambda t, a, b, i=0, **o: {"track": t, "from": a, "to": b, "in": i, **o}
night6 = dict(UP)["rise_j6"]
beds = [bed("Lost Frontier", 0, 28.3, fade_in=1.5), bed("Oppressive Gloom", 28.3, "k-4", xf=1.5), bed("Dissappointment", "k-4", "a-1"), bed("The Escalation", "a-1", "h-2"), bed("The Descent", "h-2", night6, xf=1.5), bed("Grim League", night6, "h-8", 60),
        bed("Dark Times", "h-8", "w-1"), bed("Plaint", "w-1", "b-1"), bed("Lost Time", "b-1", "p-1"), bed("On the Passing of Time", "p-1", "t-1"), bed("Relent", "t-1", "e-1"), bed("Death of Kings", "e-1", "e-5"), bed("Blue Feather", "e-5", "c-1", 140),
        bed("Decline", "c-1", "m-1"), bed("Heavy Heart", "m-1", "end", "align_end")]
E = {"_": "THE EDIT of the film, WRITTEN BY tools/make_edit.py (edit that). Format: tools/README_km.md. Times are film seconds, or a paragraph id with an offset. A piece runs from its 'from' to the next piece's 'from'.",
     "tail": 16, "tail_live": 1, "tail_zoom": .04, "end_fade": 1.5, "key_rows": [["blue", "UNION"], ["red", "CONFEDERATE"]], "pieces": P, "switches": {"v9_opening": "build/v9/opening.mp4"}, "patches": [], "passes": passes, "clips": clips, "furniture_patch": {},
     "overlays": [dict(id=i, kind="overlay", paras=[k, k]) for i, k in (("ovl_h2", "h-2"), ("ovl_h8", "h-8"))],
     "cards": [{"kicker": "CHAPTER 2", "title": "THE LONGEST NIGHT", "from": "h-8.end +0.05", "kicker_at": "h-8.end +0.8", "title_at": "h-8.end +1.4", "until": "n-1 -1.1", "lift": .333}], "fx": fx, "air": air, "sound_dir": "sound/free", "beds": beds}
json.dump(E, open("build/edit.json", "w"), indent=1, ensure_ascii=False)
D0 = "17 SEPTEMBER 1862"
def fu(s, first, time=(), key=(), hide=()): t0 = S(first); q = lambda x: x if x is None or isinstance(x, str) else r(x - t0); return dict(scene=s, date=[[0, D0]], time=[[r(a - t0), b] for a, b in time], key=[[r(a - t0), r(b - t0)] for a, b in key], hide=[[r(a - t0), r(b - t0)] for a, b in hide])
F = [fu("s1", "k-2", [], [(S("k-2") + 2.17, W("k-2", "nightfall") - .4)]),
     dict(scene="s2a", date=[[0, D0]], time=[[.19, "DAWN"], [9.5, None]], key=[[1.98, 9.5]], hide=[[18.6, 28.6], [28.8, 39.4]]),
     fu("s2", "h-3", [(W("h-3", "By half"), "9:30 IN THE MORNING"), (W("h-4", "Lafayette"), None)], [(W("h-3", "By half") - 6, W("h-3", "eight thousand") - .5)]),
     fu("s3", "h-5", [(W("h-5", "For more"), "MORE THAN 3 HOURS"), (W("h-5", "When the line"), None)], [(W("h-5", "For more"), W("h-5", "When the line"))]),
     fu("s4", "h-6", [(W("h-6", "Around one"), "1 IN THE AFTERNOON"), (W("h-6", "Then the whole"), None)], [(W("h-6", "Around one") + .8, W("h-6", "Behind"))]),
     fu("s5a", "h-7", [(W("h-7", "It struck") - .6, "LATE AFTERNOON"), (W("h-7", "At dusk"), "DUSK")], [(W("h-7", "It struck"), W("h-7", "At dusk"))]),
     fu("s5", "h-7", [(W("h-7", "After twelve") - .5, "DUSK"), (W("h-7", "Six generals"), None)], [])]
json.dump(F, open("build/furniture.json", "w"), indent=1); print(f"edit.json: {len(P)} pieces, film {T['duration'] / 60:.1f} min; furniture.json: {len(F)} scenes")
