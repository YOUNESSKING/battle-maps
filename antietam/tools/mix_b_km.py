"""MIX B = the locked-music master: ONLY our locked sound kit, the locked r22 music bed and levels (tools/make_film_audio.py unchanged, see sound_km.py).
usage: python3 tools/mix_b_km.py [--from S --to S] [--voice auto|A|plain] [--out build/KM_mix_B.wav]"""
import argparse, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import sound_km as S, numpy as np, soundfile as sf, subprocess
a = argparse.ArgumentParser(); a.add_argument("--from", dest="a", type=float, default=0); a.add_argument("--to", dest="b", type=float); a.add_argument("--voice", default="auto"); a.add_argument("--out", default=f"{S.K}/build/KM_mix_B.wav"); a = a.parse_args()
L = S.ED.load(); f0, f1 = S.window(L, a.a, a.b); vf, vn = S.voice_file(a.voice); k = S.locked(L, f0, f1, vf); n = int(round((f1 - f0) / 30 * S.SR)); m = S.fit(S.load(k["mix"]), n)
if f1 == L["n"]: m *= np.clip((n - np.arange(n)) / S.SR / 4, 0, 1)[:, None]                      # the end tail: 4 s fade, as add_tail.py
pre = a.out + ".pre.wav"; sf.write(pre, m, S.SR, subtype="FLOAT"); I, g, i, p = S.master(pre, a.out); os.remove(pre)
print(f"MIX B ({vn}): {n / S.SR:.3f} s, {k['shots']} flintlock shots -> {i:.1f} LUFS, true peak {p:.1f} dBTP, wrote {os.path.relpath(a.out, S.K)}")
print(subprocess.run([sys.executable, f"{S.K}/tools/check_sound_lock.py"], capture_output=True, text=True, cwd=S.K).stdout.strip().splitlines()[-1])
