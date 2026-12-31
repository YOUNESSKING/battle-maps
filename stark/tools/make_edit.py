#!/usr/bin/env python3
"""Writes build/edit.json and build/furniture.json of the John Stark film from the word times (run it again after every change of the voice).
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
OPEN_CUT = 30.1      # = (dive2.end_f - 4) / 30 of build/v9_spec.json (907 frames)
P = []
def desk(i, a, b, **o): P.append(dict(id=i, kind="desk", paras=[a, b], src=[f"desk/renders_p/{o.get('scene', i)}.mp4", dict(path=f"desk/renders/{o.get('scene', i)}.mp4", fallback=True)], **o))
def battle(i, a, b, **o): P.append(dict(id=i, kind="stylew", paras=[a, b], src=[f"renders_v5/{o.get('scene', i)}.mp4"], **{"dissolve": 0, **o}))
def dive(i, cut, clip): P.append(dict(id=i, kind="dive", src=[clip], src_in=r((182 - clip.get("first", 0)) / 30), speed=1, dissolve=0, matte="cloud", **{"from": r(cut - 1.2)}, _="the real fall into the map: page frames 182 to 218; the cut to the battle lies under full cloud"))
P.append({"id": "open", "kind": "clip", "with": "v9_opening", "from": 0, "src": [{"path": "build/v9/opening.mp4", "start": 0}], "_": "the V9 opening (tools/assemble_v9_km.sh); film frames 0-906; the last 4 lie under the cloud pass dive1b"})
desk("v9_home", "k-1", "k-1", pre=1.0, without="v9_opening", **{"from": 0})
battle("s1", "k-2", "k-2", **{"if": {"v9_opening": {"from": OPEN_CUT, "dissolve": 4}}})
battle("s1b", "k-2", "k-2", **{"from": r(W("k-2", "Two months") - .15)})
desk("d1", "k-3", "k-4", dissolve=0)
F_ = lambda n: dict(path=f"build/dive/{n}/f%04d.jpg", first=176, min_frames=47)
DOWN = []; UP = [("rise_s1", "k-3"), ("rise_k5", "k-6")]
def fall(i, k, film): c = S(k); dive(i, c, F_(film)); DOWN.append((i, c, 0))
tK2, tK3 = r(W("k-5", "He closed") - .15), r(W("k-5", "And he helped") - .15)
fall("dive_k", "k-5", "b"); battle("k5a", "k-5", "k-5"); battle("k5b", "k-5", "k-5", **{"from": tK2}); battle("k5c", "k-5", "k-5", **{"from": tK3})
desk("d2", "k-6", "a-1", dissolve=0); desk("d2b", "a-2", "a-3", dissolve=0, swing=14)
fall("dive_b", "a-4", "b"); battle("b1", "a-4", "a-6"); battle("b2", "a-7", "a-9", dissolve=4); battle("b3", "a-10", "a-11", dissolve=4)
desk("d3", "a-12", "b-3", dissolve=0); UP.append(("rise_b", "a-12"))
desk("d4", "b-4", "b-5", dissolve=0, swing=14); desk("d5", "b-6", "b-8", dissolve=0, swing=14)
fall("dive_w", "b-9", "clean"); battle("w1", "b-9", "b-10"); battle("w2", "b-11", "b-12", dissolve=4); battle("w3", "b-13", "b-14", dissolve=4); battle("w4", "b-15", "b-18", swing=14)
desk("d6", "b-19", "b-19", dissolve=0); UP.append(("rise_w", "b-19"))
desk("d7", "c-1", "c-2", dissolve=0, swing=14); desk("d8", "c-3", "c-4", dissolve=0, swing=14)
fall("dive_s", "c-5", "s"); battle("g1", "c-5", "c-7"); battle("g2", "c-8", "c-10", dissolve=4)
desk("d9", "e-1", "e-2", dissolve=0); UP.append(("rise_s", "e-1"))
passes = [{"id": "dive1b", "with": "v9_opening", "dir": "down", "cut": OPEN_CUT, "slow": 1.7}, {"id": "dive1", "without": "v9_opening", "dir": "down", "cut": "k-2"}] + [dict(id=i, dir="up", cut=c, **({"early": 24} if i == "rise_s" else {})) for i, c in UP] + [dict(id=i, dir="down", cut=c, slow=1.7) for i, c, _ in DOWN]
clips = [dict(id="rise_d6", at="b-19", **{"in": 0}, dur=3.6, src=["kit_shots/out/rise_d6.mp4"], dissolve=0, dissolve_out=4, sounds=True, _="the real 3D rise off the field (tools/v9_rise_km.py); the clouds of rise_w open over it"),
         dict(id="pullback", at="end", **{"in": 0}, dur=7.0, src=["kit_shots/out/pullback.mp4"], dissolve=6, _="the lamp-lit desk; the tail holds on its last frame")]
# air: the wind of a dive, a rise, a swing. Only WHERE it may sound is said here; how loud and bright it is at each frame is the camera's own speed, measured on the picture (tools/air_curves_km.py)
sec = lambda c: S(c) if isinstance(c, str) else c
air = [dict(a=r(sec(c) - 3.2), b=r(sec(c) + 1.6), db=-23, what="the fall into the map: " + i) for i, c, _ in DOWN] + [dict(a=r(sec(c) - .4), b=r(sec(c) + (4.5 if c == "b-19" else 3.0)), db=-27, what="up from the battle: " + i) for i, c in UP]
air += [dict(a=r(S(k) - 1), b=r(S(k) + 1), db=-30, what="the camera swings to the next map") for k in ("a-2", "b-4", "b-6", "b-15", "c-1", "c-3")] + [dict(a=r(T["duration"] - .2), b=r(T["duration"] + 6.5), db=-31, what="the last pull-back")]
fx = []
# music: one free track per part of the story (sources and licences: sound/FREE_SOURCES.md); it changes where the picture changes
bed = lambda t, a, b, i=0, **o: {"track": t, "from": a, "to": b, "in": i, **o}
beds = [bed("Lost Frontier", 0, OPEN_CUT, fade_in=1.5), bed("The Descent", OPEN_CUT, "k-3", xf=1.5), bed("Dissappointment", "k-3", "k-5"), bed("The Escalation", "k-5", "k-6"), bed("Relent", "k-6", "a-2"), bed("Oppressive Gloom", "a-2", "a-4"),
        bed("Grim League", "a-4", "a-7"), bed("Dark Times", "a-7", "a-10"), bed("Plaint", "a-10", "a-12"), bed("On the Passing of Time", "a-12", "b-4"), bed("Lost Time", "b-4", "b-6"), bed("Decline", "b-6", "b-9"),
        bed("The Escalation", "b-9", "b-11", 60), bed("The Descent", "b-11", "b-15", 60), bed("Dark Times", "b-15", "b-18", 70), bed("Heavy Heart", "b-18", "c-1"), bed("Oppressive Gloom", "c-1", "c-3", 60), bed("Lost Frontier", "c-3", "c-5", 40),
        bed("Grim League", "c-5", "c-8", 60), bed("Death of Kings", "c-8", "e-1"), bed("Blue Feather", "e-1", "end", "align_end")]
# the fourth chapter opens over the battle (the other three are D.chapter in d2, d3 and d6)
cards = [{"kicker": "1809", "title": "THE OTHER<br>HALF", "from": "c-10.end +0.05", "kicker_at": "c-10.end +0.3", "title_at": "c-10.end +0.5", "until": "e-1 -1.1", "lift": 0.333}]
E = {"_": "THE EDIT of the film, WRITTEN BY tools/make_edit.py (edit that). Format: tools/README_km.md. Times are film seconds, or a paragraph id with an offset. A piece runs from its 'from' to the next piece's 'from'.",
     "tail": 16, "tail_live": 1, "tail_zoom": .04, "end_fade": 1.5, "key_rows": [["blue", "AMERICANS"], ["red", "BRITISH AND GERMANS"]], "pieces": P, "switches": {"v9_opening": "build/v9/opening.mp4"}, "patches": [], "passes": passes, "clips": clips, "furniture_patch": {},
     "overlays": [], "cards": cards, "date_track": [[S("k-3"), None], [S("k-6"), None]], "fx": fx, "air": air, "sound_dir": "sound/free", "beds": beds}
json.dump(E, open("build/edit.json", "w"), indent=1, ensure_ascii=False)
def fu(s, first, dates, time=(), key=(), hide=()): t0 = S(first); q = lambda x: x if x is None or isinstance(x, str) else r(x - t0); return dict(scene=s, date=[[max(0, r(a - t0)), b] for a, b in dates], time=[[r(a - t0), b] for a, b in time], key=[[r(k[0] - t0), r(k[1] - t0), *k[2:]] for k in key], hide=[[r(a - t0), r(b - t0)] for a, b in hide])
A, B, C = "17 JUNE 1775", "16 AUGUST 1777", "12 OCTOBER 1777"; K = lambda k, a=2, b=11: [(S(k) + a, S(k) + b)]
F = [fu("s1", "k-2", [(0, B)], key=K("k-2")), fu("s1b", "k-2", [(0, "OCTOBER 1777")]), fu("k5a", "k-5", [(0, A)]), fu("k5b", "k-5", [(0, B)]), fu("k5c", "k-5", [(0, "OCTOBER 1777")]),
     fu("b1", "a-4", [(0, A)], key=[(*K("a-4")[0], [["blue", "AMERICANS"], ["red", "BRITISH"]])]), fu("b2", "a-7", [(0, A)]), fu("b3", "a-10", [(0, A), (W("a-11", "Nine months"), "MARCH 1776")]),
     fu("w1", "b-9", [(0, B)], key=K("b-9")), fu("w2", "b-11", [(0, B)], [(W("b-11", "three in"), "ABOUT 3 IN THE AFTERNOON"), (S("b-12"), None)]), fu("w3", "b-13", [(0, B)]), fu("w4", "b-15", [(0, B)], [(W("b-17", "At dark"), "DARK"), (S("b-18"), None)]),
     fu("g1", "c-5", [(0, C), (W("c-7", "By the next"), "13 OCTOBER 1777")], [(W("c-5", "ten o'clock"), "10 IN THE EVENING"), (W("c-5", "But Riedesel"), None)], key=K("c-5")), fu("g2", "c-8", [(0, "13 OCTOBER 1777"), (W("c-9", "On the seventeenth"), "17 OCTOBER 1777"), (W("c-10", "Four months"), "FEBRUARY 1778"), (WT["c-10"]["end"], None)])]
json.dump(F, open("build/furniture.json", "w"), indent=1); print(f"edit.json: {len(P)} pieces, film {T['duration'] / 60:.1f} min; furniture.json: {len(F)} scenes")
