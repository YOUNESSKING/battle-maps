"""Voice A for a fixed-slot re-voice (tools/revoice_fixed.py): convert only the changed paragraphs (audio/changed.json) of the new
audio/voice_kokoro.wav with tts/convert_voice.py and write them into audio/voice_owner.wav at the SAME times (their slots are zeroed first).
usage (from littlebighorn/): python3 tools/splice_fixed_A.py"""
import json, subprocess, numpy as np, soundfile as sf
T = json.load(open("audio/timing.json")); P = T["paragraphs"]; ch = set(json.load(open("audio/changed.json")))
kw, sr = sf.read("audio/voice_kokoro.wav", dtype="float32"); ow, sr2 = sf.read("audio/voice_owner.wav", dtype="float32"); assert sr == sr2
key = lambda p: p["tag"].split("|")[0].strip()
for i, p in enumerate(P):
    if key(p) not in ch: continue
    i0 = int(p["start"] * sr); i1 = int((P[i + 1]["start"] if i + 1 < len(P) else T["duration"]) * sr)
    sf.write("/tmp/claude-0/_ck.wav", kw[i0:i1], sr)
    subprocess.run(["/home/user/cb-venv/bin/python", "/home/user/battle-maps/tts/convert_voice.py", "/tmp/claude-0/_ck.wav",
                    "/home/user/battle-maps/tts/voices/test_A_chatterbox.mp3", "/tmp/claude-0/_cA.wav"], check=True, cwd="/home/user/battle-maps/tts")
    a, sr3 = sf.read("/tmp/claude-0/_cA.wav", dtype="float32")
    if a.ndim > 1: a = a.mean(1)
    if sr3 != sr: a = np.interp(np.linspace(0, len(a), int(len(a) * sr / sr3), endpoint=False), np.arange(len(a)), a).astype(np.float32)
    seg = ow[i0:i1] if ow.ndim == 1 else ow[i0:i1, 0]
    ow[i0:i1] = 0; n = min(len(a), i1 - i0)
    if ow.ndim == 1: ow[i0:i0 + n] = a[:n]
    else: ow[i0:i0 + n] = a[:n, None]
    print("spliced", key(p), round(n / sr, 2), "s")
sf.write("audio/voice_owner.wav", ow, sr); print("wrote audio/voice_owner.wav")
