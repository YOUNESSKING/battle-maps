"""Voice A for a partial re-voice: unchanged paragraphs keep their converted audio from the old voice_owner.wav (matched by text);
changed paragraphs are cut from the new Kokoro voice.wav, converted together (tts/convert_voice.py, one file) and spliced in.
usage (from longstreet/): python3 tools/splice_voiceA.py OLD_TIMING.json OLD_VOICE_OWNER.wav   -> audio/voice_owner.wav"""
import json, subprocess, sys, numpy as np, soundfile as sf
ot = json.load(open(sys.argv[1])); ow, sr = sf.read(sys.argv[2], dtype="float32")
nt = json.load(open("audio/timing.json")); nw, sr2 = sf.read("audio/voice.wav", dtype="float32"); assert sr == sr2
old = {p["text"]: ow[int(p["start"] * sr):int(p["end"] * sr)] for p in ot["paragraphs"]}
ch = [p for p in nt["paragraphs"] if p["text"] not in old]
gap = np.zeros(int(sr * 0.6), "float32"); seg = []; pos = []
for p in ch:
    a = nw[int(p["start"] * sr):int(p["end"] * sr)]; pos.append((len(np.concatenate(seg)) if seg else 0, len(a))); seg += [a, gap]
sf.write("/tmp/claude-0/changed_kokoro.wav", np.concatenate(seg), sr)
subprocess.run(["/home/user/cb-venv/bin/python", "/home/user/battle-maps/tts/convert_voice.py", "/tmp/claude-0/changed_kokoro.wav",
                "/home/user/battle-maps/tts/voices/test_A_chatterbox.mp3", "/tmp/claude-0/changed_A.wav"], check=True)
cw, sr3 = sf.read("/tmp/claude-0/changed_A.wav", dtype="float32")
if sr3 != sr: raise SystemExit(f"sample rate {sr3} != {sr}")
out = np.zeros(len(nw), "float32")
for p in nt["paragraphs"]:
    i0 = int(p["start"] * sr)
    if p["text"] in old: a = old[p["text"]]
    else: k = ch.index(p); s0, n = pos[k]; a = cw[s0:s0 + n]
    n = min(len(a), len(out) - i0); out[i0:i0 + n] = a[:n]
sf.write("audio/voice_owner.wav", out, sr); print("voice_owner.wav", len(out) / sr, "s;", len(ch), "paragraphs converted")
