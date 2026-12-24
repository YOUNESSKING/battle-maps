"""Step 3 (system python): cut each converted phrase to its speech, fade its last 15 ms, set its level, join with the silences of beats.json.
usage: join_pauses.py WORKDIR
Level: every phrase gets the same voice-A-to-Kokoro level ratio as the current version (short clips come out of the converter
0.8-1.7 dB quieter, film lesson), then ONE gain sets the whole file to the current version's integrated loudness (ffmpeg ebur128).
Writes voice_current.wav, voice_A_pauses.wav, voice_A_pauses.json."""
import json, re, subprocess, sys
import numpy as np, soundfile as sf
HERE = "/home/user/battle-maps/kingsmountain_test/battle_desk/voice"; W = sys.argv[1]; SR = 24000
PAD, KEEP, FADE_OUT, FADE_IN, TH = 0.3, 0.02, 0.015, 0.005, 0.008


def edges(x):
    """first/last sample of speech (10 ms RMS over TH), from the Kokoro source: its silences are clean."""
    w = SR // 100; e = np.sqrt((x[: len(x) // w * w].reshape(-1, w) ** 2).mean(1)); on = np.where(e > TH)[0]
    return on[0] * w, (on[-1] + 1) * w


def act_rms(x):
    w = SR // 100; e = np.sqrt((x[: len(x) // w * w].reshape(-1, w) ** 2).mean(1)); return float(np.sqrt((e[e > TH] ** 2).mean()))


def lufs(path):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    s = r[r.rindex("Summary:"):]
    return float(re.search(r"I:\s+(-?[\d.]+) LUFS", s).group(1)), float(re.search(r"LRA:\s+(-?[\d.]+) LU", s).group(1)), float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", s).group(1))


curK, _ = sf.read(f"{W}/cur_kokoro.wav"); curA, sr = sf.read(f"{W}/cur_A.wav"); assert sr == SR and len(curA) == len(curK)
ratio = act_rms(curA) / act_rms(curK)
sf.write(f"{HERE}/voice_current.wav", curA, SR, subtype="PCM_16")
B = json.load(open(f"{HERE}/beats.json")); out, rows, t, n, gains = [], [], 0.0, 0, []
for P in B["paragraphs"]:
    for text, pause, kind, weight in P["phrases"]:
        n += 1
        kx, _ = sf.read(f"{W}/ph_{n:02d}_kokoro.wav"); ax, sr = sf.read(f"{W}/ph_{n:02d}_A.wav"); assert sr == SR and len(ax) == len(kx)
        a, b = edges(kx); a, b = max(0, a - int(KEEP * SR)), min(len(ax), b + int(KEEP * SR + FADE_OUT * SR))
        g = ratio * act_rms(kx[a:b]) / act_rms(ax[a:b]); g = float(np.clip(g, 10 ** (-5 / 20), 10 ** (5 / 20))); gains.append(20 * np.log10(g))
        y = ax[a:b] * g
        fi, fo = int(FADE_IN * SR), int(FADE_OUT * SR)
        y[:fi] *= np.linspace(0, 1, fi); y[-fo:] *= np.linspace(1, 0, fo)
        rows.append({"n": n, "para": P["key"], "text": text, "start": round(t, 3), "end": round(t + len(y) / SR, 3), "pause_after": pause, "kind": kind})
        out += [y, np.zeros(int(round(pause * SR)))]; t += len(y) / SR + int(round(pause * SR)) / SR
y = np.concatenate(out)
dst = f"{HERE}/voice_A_pauses.wav"; I0 = lufs(f"{HERE}/voice_current.wav"); G = 1.0
for _ in range(3):
    sf.write(dst, y * G, SR, subtype="PCM_16"); I1 = lufs(dst); G *= 10 ** ((I0[0] - I1[0]) / 20)
assert np.abs(y * G).max() < 1
json.dump({"wav": "voice_A_pauses.wav", "duration": round(len(y) / SR, 3), "film_start_of_passage": 369.76,
           "note": "start/end = seconds inside voice_A_pauses.wav; the first word of each phrase starts within 20 ms of 'start'. Add a lead of your own for a film test.",
           "phrases": rows}, open(f"{HERE}/voice_A_pauses.json", "w"), indent=1, ensure_ascii=False)
print("per-phrase gain dB: min %.2f max %.2f mean %.2f" % (min(gains), max(gains), sum(gains) / len(gains)), " final gain dB %.2f" % (20 * np.log10(G)))
print("current  %.2f s  I %.1f LUFS  LRA %.1f  peak %.1f dBFS" % (len(curA) / SR, *I0))
print("pauses   %.2f s  I %.1f LUFS  LRA %.1f  peak %.1f dBFS" % (len(y) / SR, *lufs(dst)))
