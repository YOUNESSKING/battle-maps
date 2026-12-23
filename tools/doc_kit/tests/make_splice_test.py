#!/usr/bin/env python3
"""Ground-truth test audio for word_times.py: two documentary paragraphs synthesised with the repo's Kokoro path (tts/, am_michael, speed 0.95)
in SHORT FRAGMENTS cut at word boundaries (also in the middle of sentences). Every fragment is trimmed to its speech and joined with a known gap,
so the first word of every fragment has an exact, known start time (Kokoro's own timing, by construction).
  mid-sentence joins: 30 ms (too short to be a pause: tests whisper's own word boundaries)      sentence ends: 350 ms      paragraphs: 450 ms
usage (system python3, the one setup.sh installs kokoro-onnx into):
  python3 tools/doc_kit/tests/make_splice_test.py OUT_DIR                                  the built-in two paragraphs (mid-sentence cuts)
  python3 tools/doc_kit/tests/make_splice_test.py OUT_DIR --script FILM/audio/timing.json N   the first N paragraphs of a real script, cut at
        every punctuation mark (clauses and sentences keep their natural delivery; comma joins 150 ms, sentence joins 350 ms): the test of
        "does every pause land on the right word" on paragraphs as long as the real ones
  -> OUT_DIR/voice.wav (24 kHz), timing.json (same shape as FILM/audio/timing.json), truth.json (fragment text + exact start)"""
import json, os, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
TTS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "tts")
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
# '|' = fragment cut inside a sentence, '||' = sentence end. Written for the ear (numbers as words), like our scripts.
PARAS = [
 ("MAP: t-1 | test paragraph one",
  "On the ninth of April, | eighteen sixty-five, | General Robert E. Lee rode | into the village of Appomattox Court House. || "
  "His army had marched | for six days without rations. || Twenty-eight thousand men | were all that remained | of the Army of Northern Virginia. || "
  "Across the valley, | Ulysses Grant waited | with more than sixty thousand."),
 ("ARCHIVE: t-2 | test paragraph two",
  "The two generals met | in the parlor of Wilmer McLean, | a grocer who had moved here | to escape the war. || "
  "Grant wrote the terms in pencil. || Officers could keep their sidearms, | and every man who claimed a horse | could take it home | for the spring plowing. || "
  "By four o'clock | it was over, | and the firing stopped | along a front of three miles."),
]
G_MID, G_SENT, G_PARA = 0.03, 0.35, 0.45
if "--script" in sys.argv:      # real paragraphs: '|' after commas / dashes (150 ms joins), '||' after sentence ends
    import re
    i = sys.argv.index("--script"); T = json.load(open(sys.argv[i + 1]))["paragraphs"][: int(sys.argv[i + 2])]
    G_MID = 0.15; PARAS = []
    for k, p in enumerate(T):
        txt = re.sub(r"([.!?;:][\"\u201d)]?)\s+", r"\1 || ", p["text"].strip())
        txt = re.sub(r"([,\u2014][\"\u201d)]?)\s+", r"\1 | ", txt)
        PARAS.append((f"MAP: s-{k + 1} | real script paragraph {k + 1}", txt))
k = Kokoro(os.path.join(TTS, "kokoro-v1.0.onnx"), os.path.join(TTS, "voices-v1.0.bin"))
def trim(a, sr):
    hop = sr // 200; n = len(a) // hop
    rms = np.sqrt((a[: n * hop].reshape(n, hop) ** 2).mean(axis=1) + 1e-12); v = np.where(rms > rms.max() * 10 ** (-38 / 20))[0]
    return a[v[0] * hop: (v[-1] + 1) * hop]
sr, chunks, t, timing, truth = 24000, [], 0.0, [], []
for tag, text in PARAS:
    p0, spoken = t, []
    sents = [s.strip() for s in text.split("||")]
    for si, sent in enumerate(sents):
        frags = [f.strip() for f in sent.split("|")]
        for fi, frag in enumerate(frags):
            audio, sr = k.create(frag, voice="am_michael", speed=0.95, lang="en-us")
            audio = trim(np.asarray(audio, dtype=np.float32), sr)
            truth.append({"para": tag.split("|")[0].split(":")[1].strip(), "text": frag, "start": round(t, 4), "end": round(t + len(audio) / sr, 4),
                          "join": "para" if (si == 0 and fi == 0) else "sentence" if fi == 0 else ("comma" if "--script" in sys.argv else "mid")})
            chunks.append(audio); t += len(audio) / sr; spoken.append(frag)
            last_frag, last_sent = fi == len(frags) - 1, si == len(sents) - 1
            gap = G_MID if not last_frag else G_SENT if not last_sent else 0.0
            if gap: chunks.append(np.zeros(int(round(gap * sr)), dtype=np.float32)); t += int(round(gap * sr)) / sr
    timing.append({"section": "test", "tag": tag, "start": round(p0, 2), "end": round(t, 2), "text": " ".join(spoken)})
    chunks.append(np.zeros(int(round(G_PARA * sr)), dtype=np.float32)); t += int(round(G_PARA * sr)) / sr
sf.write(f"{OUT}/voice.wav", np.concatenate(chunks), sr, subtype="PCM_16")
json.dump({"voice": "am_michael", "speed": 0.95, "duration": round(t, 2), "paragraphs": timing}, open(f"{OUT}/timing.json", "w"), indent=1)
json.dump(truth, open(f"{OUT}/truth.json", "w"), indent=1)
print(f"{OUT}/voice.wav {t:.2f} s, {len(truth)} fragments ({sum(1 for x in truth if x['join'] == 'mid')} mid-sentence joins)")
