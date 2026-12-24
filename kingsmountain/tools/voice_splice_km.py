"""Put a corrected clip into the narration without moving anything (word fixes after the voice conversion, 2026-12-24).
usage: voice_splice_km.py a  CLIP.wav CLIP_T0 T0 T1     voice A: write CLIP (whose first sample sits at CLIP_T0 s of the film
                                                        narration) over T0..T1 s in the cached chunk(s) of audio/voice_A.wav.parts
       voice_splice_km.py k  CLIP.wav CLIP_T0 T0 T1     the same for the Kokoro source: audio/voice_kokoro.wav and audio/voice.wav
T0 and T1 must lie in silence (checked in the old and the new audio); 5 ms crossfades there; every file keeps its exact length.
Originals are kept once in audio/voiceA_old/pre_wordfix/. Afterwards run convert_voice.py again: with every chunk cached it
only joins them into audio/voice_A.wav.

WHAT WAS FIXED WITH IT (2026-12-24). The conversion turned three words into others; a different cut of the same source did not
help, a slightly different Kokoro source did. Each paragraph was spoken again in Kokoro with ONE phoneme change (same length
within 0.1 s), the sentence was cut out at its pauses, set on the old start of speech, converted alone and spliced in:
  h-4  "Then he rode for the line."   ɹˈoʊd -> ɹˈəʊd          window 425.38-427.20 s  (was heard as "rolled")
  s-2  "It was a little army, ..."    ˈɑːɹmi, -> ˈɑːɹmiː,     window 1288.35-1291.48 s (was heard as "arming")
  p-4  "... slipped out of Bethabara" ˌaʊɾəv -> ˈaʊt ʌv       window 866.73-872.30 s   ("of" was lost); the new sentence is
       0.12 s longer, so the part after "Four nights later," sits 60 ms earlier (words -60 ms before "out of", +60 ms after)
Rules learned: (1) in the Kokoro clip keep the ORIGINAL low-level silence around the sentence, never digital zeros, or the
quietest-window chunk cuts of convert_voice.py move and whole chunks are converted again; (2) match the level of the converted
sentence to the old one (the short clips came out 0.8-1.7 dB quieter); (3) after the change refresh word_times for those
paragraphs, but keep the old heard words outside the changed window (a second hearing of untouched audio can differ by 0.3 s)."""
import glob, os, shutil, sys
import numpy as np, soundfile as sf
K = "/home/user/battle-maps/kingsmountain/audio"; SR = 24000; XF = 120; QUIET = 0.012
mode, clip, c0, t0, t1 = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4]), float(sys.argv[5])
new, sr = sf.read(clip, dtype="int16"); assert sr == SR and new.ndim == 1, "clip must be 24 kHz mono"
i0, i1, n0 = round(t0 * SR), round(t1 * SR), round(c0 * SR)
assert n0 <= i0 - XF and i1 + XF <= n0 + len(new), "the clip does not cover the span"
rms = lambda v: float(np.sqrt((v.astype(np.float64) ** 2).mean())) / 32768


def patch(path, start):
    """Replace film samples i0..i1 (clipped to this file) in the file that begins at film sample `start`."""
    old, s = sf.read(path, dtype="int16"); assert s == SR
    a, b = max(i0, start), min(i1, start + len(old))
    if a >= b: return False
    out = old.astype(np.float64); seg = new[a - n0:b - n0].astype(np.float64)
    for cut, at_file_edge in ((a, a == start and a != i0), (b, b == start + len(old) and b != i1)):
        if at_file_edge: continue   # a chunk border inside the span: both sides are replaced, no fade needed
        for name, v, off in (("old", old, start), ("new", new, n0)):
            lv = rms(v[max(0, cut - off - 240):cut - off + 240]); assert lv < QUIET, f"{path}: cut at {cut / SR:.3f} s is not in silence ({name} {lv:.4f})"
    out[a - start:b - start] = seg
    for cut in (a, b):   # 5 ms crossfade centred on each real cut
        if cut in (i0, i1):
            lo, hi = cut - XF // 2, cut + XF // 2
            if lo < start or hi > start + len(old): continue
            w = np.linspace(0, 1, XF); o = old[lo - start:hi - start].astype(np.float64); nw = new[lo - n0:hi - n0].astype(np.float64)
            out[lo - start:hi - start] = o * (1 - w) + nw * w if cut == i0 else nw * (1 - w) + o * w
    bak = f"{K}/voiceA_old/pre_wordfix/{os.path.basename(path)}"; os.makedirs(os.path.dirname(bak), exist_ok=True)
    if not os.path.exists(bak): shutil.copy2(path, bak)
    res = np.clip(np.round(out), -32768, 32767).astype(np.int16); assert len(res) == len(old)
    sf.write(path + ".tmp.wav", res, SR, subtype="PCM_16"); os.replace(path + ".tmp.wav", path)
    print("patched", path, f"{a / SR:.3f}-{b / SR:.3f} s", "changed samples", int((res != old).sum())); return True


if mode == "a":
    hit = 0
    for p in sorted(glob.glob(f"{K}/voice_A.wav.parts/*.wav")):
        s, e = (int(v) for v in os.path.basename(p)[:-4].split("_")[1:3])
        if s < i1 and e > i0: hit += patch(p, s)
    assert hit, "no chunk covers the span"
else:
    for p in (f"{K}/voice_kokoro.wav", f"{K}/voice.wav"): patch(p, 0)
