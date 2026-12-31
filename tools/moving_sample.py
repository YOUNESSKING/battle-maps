#!/usr/bin/env python3
"""The moving sample: 60 to 90 seconds of the real film for the owner BEFORE anything long is rendered (PIPELINE.md, stage 7b).
One unbroken stretch around the main battle: the armies on their way over the desk, the real dive, the battle with its commanders.
usage (repo root):  python3 tools/moving_sample.py FILM              picks the stretch, says what is missing in it, prints the commands that render only that stretch
                    python3 tools/moving_sample.py FILM --approved   exit 0 only when the owner has said yes to the sample; the full cut and the master ask this first
The owner's yes goes into FILM/pipeline.json  "sample": {"file": "build/FILM_sample.mp4", "owner_said": "<exact words>", "date": "..."}, and the same words into FILM/OWNER_DECISIONS.md.
Silence is not a yes. A critic's score is not a yes."""
import json, os, re, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, f"{R}/tools"); import check_first_film as C
SHORTEST, LONGEST, DESK, BATTLE = 60, 90, 35, 30
def approved(F):
    s = (json.load(open(f"{F}/pipeline.json")) if os.path.exists(f"{F}/pipeline.json") else {}).get("sample")
    if not isinstance(s, dict) or not s.get("owner_said"): return False, "the owner has not said yes to a moving sample yet (pipeline.json \"sample\")"
    if not C.owner_words(F, s["owner_said"]): return False, "pipeline.json names an approval of the sample, but those words are not in OWNER_DECISIONS.md"
    return True, f"the owner on the sample: \"{s['owner_said']}\" ({s.get('date', 'no date')})"
def plan(F):
    """-> (from, to, scenes in it, what is wrong with it)"""
    _, X = C.measure(F); S = X["scenes"]; bad = []
    if not X["battles"]: raise SystemExit("no battle in the edit")
    B = max(X["battles"], key=lambda b: b["end"] - b["at"]); cut = B["at"]; com = [d["commander_from"] for d in S if d["id"] in B["scenes"] and d["commander_from"] is not None]
    before = [m for d in S if d["kind"] == "desk" and d["at"] < cut for m in d["marches"] if cut - 55 <= m < cut]
    a = min([cut - DESK] + ([min(before) - 1] if before and not any(m >= cut - DESK for m in before) else [])); b = max(cut + BATTLE, min(com) + 12 if com else 0); a = max(a, cut - 55, 0); b = min(b, B["end"], a + LONGEST); b = max(b, min(a + SHORTEST, B["end"])); a, b = round(a, 1), round(b, 1)
    if not SHORTEST - .1 <= b - a <= LONGEST + .1: bad.append(f"it is {b - a:.0f} s long, not {SHORTEST} to {LONGEST}")
    if sum(m >= a for m in before) < 12: bad.append("no army is on the move over the desk for 3 s in it")
    if B["into"] != "real dive": bad.append(f"the battle is entered by {B['into']}, not by the real dive")
    if not com or min(com) > b - 5: bad.append("no commander on screen in its battle part")
    return a, b, [d for d in S if d["at"] < b and d["at"] + d["sec"] > a], bad
def main():
    if len(sys.argv) not in (2, 3) or sys.argv[1].startswith("-") or sys.argv[2:] not in ([], ["--approved"]): print(__doc__); return 2
    F = os.path.abspath(os.path.join(R, sys.argv[1])); n = os.path.basename(F)
    if not os.path.isdir(F): print(f"no such film folder: {F}"); return 1
    if sys.argv[2:]: ok, m = approved(F); print(("SAMPLE APPROVED: " if ok else "SAMPLE NOT APPROVED: ") + m); return int(not ok)
    a, b, S, bad = plan(F); print(f"MOVING SAMPLE of {n}: film {a} to {b} s ({b - a:.0f} s)")
    for d in S: print(f"  {d['id']:8s}{'desk' if d['kind'] == 'desk' else 'battle':8s}{max(a, d['at']):8.1f} to {min(b, d['at'] + d['sec']):7.1f}   commanders: {', '.join(d['commanders']) or '-'}")
    desk = [f"{d['scene']}:{max(0, int(max(a, d['at']) - d['t0'])):d}-{int(min(b, d['at'] + d['sec']) - d['t0'] + 1):d}" for d in S if d["kind"] == "desk"]; fight = [d["scene"] for d in S if d["kind"] == "stylew"]
    print(f"""Render only this (in {n}/; nothing else is rendered before the owner's yes):
  PLATES=1 bash tools/desk_rq_km.sh {' '.join(desk)}
  flock /tmp/render.lock env PRODUCER_PAGE_UNRESPONSIVE_TIMEOUT_MS=240000 bash ../tools/doc_kit/render_queue.sh renders_v5 {' '.join('scenes_v5/' + x for x in fight)}      # hyperframes 0.10.4 first on PATH (stage 7)
  the clean dive clip (stage 8), if it is not there yet
  python3 tools/assemble_km.py --from {a} --to {b} --height 720 --out build/sample_v.mp4 && python3 tools/mix_a_km.py --from {a} --to {b} --out build/sample_a.wav
  ffmpeg -y -i build/sample_v.mp4 -i build/sample_a.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart build/{n}_sample.mp4
  python3 ../tools/compare_first_film.py {n} build/{n}_sample.mp4 --start {a}      # both critics look at these sheets, then the owner gets the sample AND the sheets""")
    for x in bad: print("NOT READY: " + x)
    print("SAMPLE PLAN OK" if not bad else f"SAMPLE PLAN BROKEN ({len(bad)})"); return int(bool(bad))
if __name__ == "__main__": sys.exit(main())
