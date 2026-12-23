"""All gates on a finished cut. usage: python3 tools/gates_km.py FILM.mp4 [--from S] [--sound-lock] [--no-battle]
  frame count and length · LUFS / true peak (<= -1.5 dBTP) · doc_kit/qa_gates.py (the end tail and the dive clouds ignored) · on the Style W parts only:
  check_look_lock.py --mp4 --film (dark frames, flash sync), on a battle-only cut with the scenes' own shot logs · --sound-lock: check_sound_lock.py"""
import argparse, json, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import sound_km as S
a = argparse.ArgumentParser(); a.add_argument("film"); a.add_argument("--from", dest="a", type=float, default=0); a.add_argument("--sound-lock", action="store_true"); a.add_argument("--no-battle", action="store_true"); a = a.parse_args()
ED = S.ED; L = ED.load(); f0 = ED.fr(a.a); q = ED.probe(a.film); f1 = f0 + q["n"]; I, P = S.lufs(a.film); R = os.path.dirname(S.K); bad = 0
want = "full film OK" if q["n"] == L["n"] else f"part (the full film is {L['n']})"; print(f"FRAMES {q['n']} = {q['n'] / 30:.3f} s, {want}"); ok = abs(I + 14) <= .5 and P <= -1.5; bad += not ok; print(f"SOUND  {I:.1f} LUFS, true peak {P:.1f} dBTP  {'OK' if ok else 'CHECK'}")
ig = [(L["n_voice"] / 30, L["n"] / 30)]; ig = ",".join(f"{max(0, x - a.a):.2f}-{y - a.a:.2f}" for x, y in ig if y > a.a and x < f1 / 30)
print(subprocess.run([sys.executable, f"{R}/tools/doc_kit/qa_gates.py", a.film] + (["--ignore", ig] if ig else []), capture_output=True, text=True).stdout.strip()[-3000:])
P_ = [p for p in L["R"] if p["kind"] == "stylew" and not p["miss"] and p["f0"] < f1 and p["f1"] > f0]
if P_ and not a.no_battle:
    sel, sh, n = [], [], 0
    for p in P_:
        x, y = max(p["f0"], f0), min(p["f1"], f1); sel.append(f"between(n,{x - f0},{y - f0 - 1})"); s = S.shots(p)
        if s: sh += [[n + ED.fr(t + p["scene_start"]) - x, X, Y, f"{p['id']} musket"] for t, X, Y in s[2] if x <= ED.fr(t + p["scene_start"]) < y]
        n += y - x
    b, j = f"{S.K}/build/battle_only.mp4", f"{S.K}/build/battle_shots.json"; json.dump(sorted(sh), open(j, "w"))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.film, "-an", "-vf", f"select='{'+'.join(sel)}',setpts=N/30/TB,scale=1920:1080", "-r", "30", "-c:v", "libx264", "-preset", "veryfast", "-crf", "14", "-pix_fmt", "yuv420p", b], check=True)
    print(f"battle-only cut: {ED.probe(b)['n']} frames (want {n}), {len(sh)} logged shots"); r = subprocess.run([sys.executable, "research/look_lock_stylew/tools/check_look_lock.py", "--mp4", b, "--film", "--shots", j], capture_output=True, text=True, cwd=R); print("\n".join((r.stdout + r.stderr).strip().splitlines()[-8:]))
elif not P_: print("no Style W render in this cut: look-lock gate not run")
if a.sound_lock: print(subprocess.run([sys.executable, "tools/check_sound_lock.py"], capture_output=True, text=True, cwd=S.K).stdout.strip().splitlines()[-1])
sys.exit(bad)
