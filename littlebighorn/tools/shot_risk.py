"""Pre-render check for the gate's flash-sync rule (check_look_lock.py --mp4: a shot with no other shot within 2 frames before it is
'ripple-first' and must have <= 20 new warm px within 90 px on the frame before). Flags shots that start a 'ripple' 3-5 frames after a
shot within 90 px: the earlier shot's burst can light that frame. usage: python3 tools/shot_risk.py SCENE ... (built scenes)"""
import json, subprocess, sys, os
for s in sys.argv[1:]:
    f = f"/tmp/claude-0/shots_{s}.json"
    if os.path.exists(f): os.remove(f)   # never read a stale file
    subprocess.run(["python3", "/home/user/battle-maps/research/look_lock_stylew/tools/make_shots.py", f, f"/home/user/battle-maps/littlebighorn/scenes/{s}:0:0"], capture_output=True)
    S = json.load(open(f)); fr = sorted({q[0] for q in S}); risky = []
    for q in S:
        n = q[0]
        if any(0 < n - m <= 2 for m in fr): continue
        near = [p for p in S if 3 <= n - p[0] <= 5 and abs(p[1] - q[1]) < 110 and abs(p[2] - q[2]) < 110]
        if near: risky.append((n, round(n / 30, 2), round(q[1]), round(q[2])))
        pan = [p for p in S if p[0] == n + 1 and abs(p[1] - q[1]) < 100 and abs(p[2] - q[2]) < 100]   # the engine's priming pan 2 frames early
        if pan: risky.append((n, round(n / 30, 2), round(q[1]), round(q[2]), 'pan'))
    print(s, len(S), "shots; risky ripple-starts:", sorted(set(risky))[:12])
