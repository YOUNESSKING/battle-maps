#!/usr/bin/env python3
"""doc_kit/word_times.py: word-accurate narration timing (faster-whisper word timestamps aligned to OUR script text).

Whisper only LISTENS; the words in the output are always the script's own words. For every script word the tool gives start/end seconds:
  src "asr"    = whisper heard this word (exact match after normalising numbers / punctuation),
  src "fuzzy"  = whisper heard something close (a mis-heard name, a number read another way); its time is used,
  src "interp" = whisper missed it; the time is interpolated between its neighbours (by letter count).
Then PAUSE ANCHORS: whisper's own word edges are only good to about +-0.2 s, but every pause is exact in the audio, so each pause is matched to
one word boundary (punctuation preferred) and the word after it starts on the first voiced 10 ms ("snap": 1 in the output). Measured: a word
that follows a pause (sentence, clause after a comma) is right to ~10 ms; a word in the middle of a breath group keeps whisper's +-0.2 s.

MAKE (needs the doc_kit venv: faster-whisper 1.2.1, CPU int8; models in ~/.cache/doc_kit/whisper):
  ~/.venvs/doc_kit/bin/python tools/doc_kit/word_times.py make FILM/audio/voice.wav --timing FILM/audio/timing.json -o FILM/audio/word_times.json
  ~/.venvs/doc_kit/bin/python tools/doc_kit/word_times.py make voice.wav --text script.txt -o word_times.json        (no timing.json: one block)
      --model small.en|base.en (default small.en: slower, but it places every pause right in our tests)   --only KEY[,KEY]   paragraphs to (re)do   --no-cache
      What was heard is cached per paragraph next to the output (OUT.cache.json): after a re-voice only the changed paragraphs are heard
      again (--only forces the named ones); the alignment and the pause anchors are recomputed on every run (they take a second).
READ (python3 stdlib only, any interpreter):
  python3 tools/doc_kit/word_times.py phrase  FILM/audio/word_times.json KEY "spoken phrase" ["phrase 2" ...]   -> film seconds of each phrase
                                              ... --rel FIRST_KEY   -> seconds inside the scene that starts with paragraph FIRST_KEY
  python3 tools/doc_kit/word_times.py anchors FILM/audio/word_times.json FIRST_KEY LAST_KEY                      -> [estimated, measured] pairs
  python3 tools/doc_kit/word_times.py report  FILM/audio/word_times.json                                         -> how many asr / fuzzy / interp
  from word_times import load, phrase_time;  W = load(path);  t = phrase_time(W, "Sitting Bull, the Hunkpapa", para="ch1-3")
"""
import hashlib, json, os, re, sys, time

MODEL_DIR = os.path.expanduser(os.environ.get("DOC_KIT_WHISPER_DIR", "~/.cache/doc_kit/whisper"))
SR = 16000

# ------------------------------------------------------------------------------------------------------------ text normalisation
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "zero ten twenty thirty forty fifty sixty seventy eighty ninety".split()
ORD = {"one": "first", "two": "second", "three": "third", "five": "fifth", "eight": "eighth", "nine": "ninth", "twelve": "twelfth"}

def _below100(n):
    if n < 20: return [ONES[n]]
    return [TENS[n // 10]] + ([ONES[n % 10]] if n % 10 else [])

def cardinal(n):
    if n < 100: return _below100(n)
    if n < 1000: return [ONES[n // 100], "hundred"] + (_below100(n % 100) if n % 100 else [])
    out = []
    for size, name in ((10 ** 9, "billion"), (10 ** 6, "million"), (1000, "thousand")):
        if n >= size: out += cardinal(n // size) + [name]; n %= size
    return out + (cardinal(n) if n else [])

def year(n):   # 1876 -> eighteen seventy six; 1900 -> nineteen hundred; 1905 -> nineteen oh five; 2000 -> two thousand
    a, b = divmod(n, 100)
    if b == 0: return cardinal(n) if n % 1000 == 0 else _below100(a) + ["hundred"]
    return _below100(a) + (["oh", ONES[b]] if b < 10 else _below100(b))

def ordinal(n):
    w = cardinal(n); last = w[-1]
    w[-1] = ORD.get(last) or (last[:-1] + "ieth" if last.endswith("y") else last + "th")
    return w

def norm_tokens(word):
    """One written word -> the list of spoken tokens used for matching ("1876" -> eighteen seventy six; "seventy-six," -> seventy six)."""
    w = word.lower().replace("\u2019", "'").replace("\u2018", "'")
    w = w.replace("&", " and ").replace("%", " percent ")
    w = re.sub(r"(?<=\d),(?=\d{3}\b)", "", w)                      # 2,700 -> 2700
    out = []
    for part in re.split(r"[\s\-\u2013\u2014/]+", w):
        part = part.strip(".,;:!?\"()[]{}\u201c\u201d*_")
        if not part: continue
        dollars = part.startswith("$"); part = part.lstrip("$")
        m = re.fullmatch(r"(\d+)(st|nd|rd|th)", part)
        if m: out += ordinal(int(m.group(1)))
        elif re.fullmatch(r"\d{4}s", part): y = year(int(part[:4])); out += y[:-1] + [y[-1][:-1] + "ies" if y[-1].endswith("y") else y[-1] + "s"]   # 1870s
        elif re.fullmatch(r"\d{1,2}:\d{2}", part): h, mi = part.split(":"); out += cardinal(int(h)) + ([] if mi == "00" else (["oh"] if mi[0] == "0" else []) + cardinal(int(mi)))
        elif re.fullmatch(r"\d+\.\d+", part): a, b = part.split("."); out += cardinal(int(a)) + ["point"] + [ONES[int(c)] for c in b]
        elif re.fullmatch(r"\d+", part):
            n = int(part); out += year(n) if (len(part) == 4 and 1100 <= n <= 2099) else cardinal(n) if n < 10 ** 12 else [part]
        else:
            part = re.sub(r"'s$", "", part).replace("'", "").replace(".", "")
            part = re.sub(r"[^a-z0-9]+", "", part)
            if part: out.append(part)
        if dollars: out.append("dollars")
    return out

# ------------------------------------------------------------------------------------------------------------ alignment
def _sim(a, b):
    if a == b: return 2.0
    if len(a) > 2 and len(b) > 2:
        if a[:4] == b[:4] or a.rstrip("s") == b.rstrip("s"): return 1.0
        import difflib
        if difflib.SequenceMatcher(None, a, b).ratio() >= 0.7: return 1.0
    return -1.0

def align(script, heard, band=None):
    """Global alignment (Needleman-Wunsch, banded) of two token lists. Returns for every script index the heard index or None, and the kind.
    Memory: one score row + one byte per cell of the band (a whole 30-minute film in one block is a few MB)."""
    n, m = len(script), len(heard)
    if n == 0: return [], []
    if m == 0: return [None] * n, ["interp"] * n
    GAP, NEG = -1.0, -1e9
    band = band or max(40, min(400, int(0.25 * max(n, m))))
    lo0, hi0 = 0, min(m, band)
    prev = [j * GAP for j in range(lo0, hi0 + 1)]; prev_lo = lo0
    back = [bytearray([2] * (hi0 - lo0 + 1))]; los = [lo0]
    for i in range(1, n + 1):
        c = int(i * m / n); lo, hi = max(0, c - band), min(m, c + band)
        cur = [NEG] * (hi - lo + 1); bk = bytearray(hi - lo + 1); si = script[i - 1]
        for j in range(lo, hi + 1):
            best, b = NEG, 3
            pj = j - 1 - prev_lo
            if j > 0 and 0 <= pj < len(prev) and prev[pj] > NEG:
                v = prev[pj] + _sim(si, heard[j - 1])
                if v > best: best, b = v, 0
            pj = j - prev_lo
            if 0 <= pj < len(prev) and prev[pj] > NEG:
                v = prev[pj] + GAP
                if v > best: best, b = v, 1
            if j > lo and cur[j - 1 - lo] > NEG:
                v = cur[j - 1 - lo] + GAP
                if v > best: best, b = v, 2
            cur[j - lo] = best; bk[j - lo] = b
        prev, prev_lo = cur, lo; back.append(bk); los.append(lo)
    i = n; j = prev_lo + max(range(len(prev)), key=lambda q: prev[q]) if prev[m - prev_lo] <= NEG else m
    idx, kind = [None] * n, ["interp"] * n
    while i > 0:
        q = j - los[i]
        b = back[i][q] if 0 <= q < len(back[i]) else 3
        if b == 0:
            v = _sim(script[i - 1], heard[j - 1])
            if v > 0: idx[i - 1] = j - 1; kind[i - 1] = "asr" if v == 2.0 else "fuzzy"
            else: idx[i - 1] = j - 1; kind[i - 1] = "sub"      # a substitution ("won" heard as "one"): kept only next to a real match (below)
            i -= 1; j -= 1
        elif b == 1: i -= 1
        elif b == 2: j -= 1
        else: break
    for q in range(n):                                       # a substitution counts (as "fuzzy") only when a neighbour is a real, adjacent match
        if kind[q] == "sub":
            ok = any(0 <= r < n and kind[r] in ("asr", "fuzzy") and idx[r] == idx[q] + (r - q) for r in (q - 1, q + 1))
            if not ok: ok = any(0 <= r < n and kind[r] == "sub" and idx[r] == idx[q] + (r - q) and
                                any(0 <= r2 < n and kind[r2] in ("asr", "fuzzy") and idx[r2] == idx[r] + (r2 - r) for r2 in (r - 1, r + 1)) for r in (q - 1, q + 1))
            if not ok: idx[q] = None
    for q in range(n):
        if kind[q] == "sub": kind[q] = "fuzzy" if idx[q] is not None else "interp"
    return idx, kind

# ------------------------------------------------------------------------------------------------------------ make
def _transcribe(model, audio, t_off, prompt):
    """audio = float32 mono 16 kHz -> list of (token, start, end, prob), times in film seconds."""
    segs, _ = model.transcribe(audio, language="en", beam_size=5, word_timestamps=True, vad_filter=False, condition_on_previous_text=False,
                               initial_prompt=prompt or None, temperature=0.0)
    raw = []
    for s in segs:
        for w in (s.words or []):
            if raw and not w.word.startswith(" ") and raw[-1][0][-1:].isdigit() and re.match(r"[,.:]?\d", w.word):
                raw[-1] = (raw[-1][0] + w.word, raw[-1][1], w.end, min(raw[-1][3], w.probability))   # whisper splits "300,000" into "300" + ",000"
            else: raw.append((w.word, w.start, w.end, w.probability))
    heard = []
    for word, ws, we, pr in raw:
        toks = norm_tokens(word)
        if not toks: continue
        L = sum(len(t) for t in toks); a = ws
        for t in toks:                                       # a word that expands to several spoken tokens ("1876") shares its span by letters
            b = a + (we - ws) * len(t) / L
            heard.append((t, round(t_off + a, 3), round(t_off + b, 3), round(float(pr), 3))); a = b
    return heard

PUNCT = tuple(".,;:!?\u2014\u2013)\"\u201d")

def _snap(words, audio, t_off, np, min_pause=8, island=15):
    """PAUSE ANCHORS. Whisper's own word edges are only good to about +-0.2 s (measured, see the README), and worst right at a pause. The pauses
    themselves are exact in the audio, so every real pause (>= 80 ms of 10 ms frames quieter than 34 dB under the block's loudest frame) is
    matched to ONE word boundary: the nearest one in whisper's timing, punctuation preferred (the voice pauses at punctuation), in order. The
    word before the pause then ends where the pause starts and the word after it starts where the speech returns. Words inside a breath
    group keep whisper's boundaries. The paragraph's first and last word are tied to the first and last voiced frame."""
    hop = SR // 100; nfr = len(audio) // hop; n = len(words)
    if nfr < 5 or not n: return
    rms = np.sqrt((audio[: nfr * hop].reshape(nfr, hop) ** 2).mean(axis=1) + 1e-12)
    quiet = rms <= max(rms.max() * 10 ** (-34 / 20), 10 ** (-60 / 20))
    runs, k = [], 0
    while k < nfr:
        if quiet[k]:
            j = k
            while j < nfr and quiet[j]: j += 1
            runs.append((k, j)); k = j                      # [k, j): frames k..j-1 are quiet
        else: k += 1
    tt = lambda f: round(t_off + f / 100, 3)
    lead = runs[0][1] if runs and runs[0][0] == 0 else 0
    tail = runs[-1][0] if runs and runs[-1][1] == nfr else nfr
    # Two quiet runs with a short island of sound between them (<= 150 ms; up to 250 ms when the first run is a short closure and the second
    # at least twice as long) are ONE pause, and the island goes to the side whose quiet run is SHORTER: [short gap][island][long pause] = the release of a final consonant ("fiel-d", "ag-e", "on-e"): the island ends the word
    # before, the next word starts after the long pause; [long pause][island][short gap] = a short first word ("a thousand") and the stop
    # closure after it: the pause ends where the island starts and the short gap is not a pause at all.
    groups = []                                               # (first quiet frame, end, start of the anchoring quiet run, quiet frames in all)
    for a, b in runs:
        if (a == 0 and lead) or b >= nfr: continue
        if groups and a - groups[-1][1] <= island + 10:
            g = groups[-1]; prev_len = g[1] - g[2]; isl = a - g[1]
            if isl <= island and (b - a) >= prev_len: groups[-1] = (g[0], b, a, g[3] + (b - a)); continue    # release burst: the later run is the pause
            if isl > island and prev_len <= 15 and (b - a) >= 2 * prev_len:                    # a longer release ("nex-t?", 150-250 ms) after a
                groups[-1] = (g[0], b, a, g[3] + (b - a)); continue                           # short closure, then a pause at least twice as long
            if isl <= island and (b - a) < 12: continue                                       # a closure inside the next phrase: not a pause
        groups.append((a, b, a, b - a))
    groups = [g for g in groups if g[3] >= min_pause]
    pauses = [(tt(g[2]), tt(g[1])) for g in groups]           # what the two neighbouring words are tied to
    spans = [(tt(g[0]), tt(g[1])) for g in groups]            # the whole quiet stretch: used to find the boundary it belongs to
    bt = [None] + [(words[q - 1]["end"] + words[q]["start"]) / 2 for q in range(1, n)]
    punct = [False] + [words[q - 1]["w"].endswith(PUNCT) for q in range(1, n)]
    def score(a, q):
        p0, p1 = spans[a]; L = p1 - p0; d = 0.0 if p0 <= bt[q] <= p1 else min(abs(bt[q] - p0), abs(bt[q] - p1))
        if punct[q]: return (2.5 + min(L, 0.5) - 2 * d) if d <= 0.6 else None
        if d > 0.45 or (L < 0.12 and d > 0.06): return None
        return 1.0 + min(L, 0.5) - 2 * d
    # best monotonic matching pauses <-> boundaries (weighted, like a longest-common-subsequence table)
    NP, NB = len(pauses), n - 1
    best = [[0.0] * (NB + 1) for _ in range(NP + 1)]; take = [[0] * (NB + 1) for _ in range(NP + 1)]
    for a in range(1, NP + 1):
        for b in range(1, NB + 1):
            v, t = best[a - 1][b], 1
            if best[a][b - 1] > v: v, t = best[a][b - 1], 2
            sc = score(a - 1, b)
            if sc is not None and sc > 0 and best[a - 1][b - 1] + sc > v: v, t = best[a - 1][b - 1] + sc, 3
            best[a][b], take[a][b] = v, t
    a, b, match = NP, NB, {}
    while a > 0 and b > 0:
        t = take[a][b]
        if t == 3: match[b] = pauses[a - 1]; a -= 1; b -= 1
        elif t == 1: a -= 1
        else: b -= 1
    for q, (p0, p1) in match.items():
        words[q - 1]["end"] = p0; words[q]["start"] = p1; words[q]["snap"] = 1
    if lead: words[0]["start"] = tt(lead); words[0]["snap"] = 1
    if tail < nfr: words[-1]["end"] = tt(tail)
    for q in range(n):                                      # keep the order: anchored edges win, the others give way
        w = words[q]
        if q and w["start"] < words[q - 1]["start"]: w["start"] = words[q - 1]["start"]
        if q and not w.get("snap") and w["start"] < words[q - 1]["end"] - 0.25: w["start"] = round(words[q - 1]["end"], 3)
        if w["end"] < w["start"] + 0.02:
            nxt = words[q + 1]["start"] if q + 1 < n else w["start"] + 0.08
            w["end"] = round(max(w["start"] + 0.02, min(w["start"] + 0.08, nxt)), 3)
    for q in range(n - 1):                                  # a word never runs past the next anchored start
        if words[q + 1].get("snap") and words[q]["end"] > words[q + 1]["start"]: words[q]["end"] = max(words[q]["start"], words[q + 1]["start"])

def make(wav, paras, out, model_name="small.en", only=None, cache=True, pad=0.3, log=print):
    import subprocess
    import numpy as np
    from faster_whisper import WhisperModel
    t0 = time.time()
    # decoded by ffmpeg, not by faster_whisper.decode_audio: with the PyAV that pip installs today (av 19.1.0) that function fails
    # ("open() got an unexpected keyword argument 'metadata_errors'"); ffmpeg is already a pipeline requirement
    raw = subprocess.run(["ffmpeg", "-v", "error", "-nostdin", "-i", wav, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    audio = np.frombuffer(raw, dtype=np.float32)
    total = len(audio) / SR
    model = None                                                     # loaded on the first paragraph that is not in the cache
    t_load = time.time() - t0
    cpath = out + ".cache.json"
    C = json.load(open(cpath)) if cache and os.path.exists(cpath) else {}
    result, t_asr, n_cached = [], 0.0, 0
    for p in paras:
        key, text = p["key"], p["text"]
        s0 = max(0.0, p["start"] - pad); s1 = min(total, p["end"] + pad)
        clip = audio[int(s0 * SR): int(s1 * SR)]
        h = hashlib.sha256(clip.tobytes() + text.encode() + model_name.encode() + b"asr1").hexdigest()[:24]
        ta = time.time()
        if cache and C.get(key, {}).get("h") == h and not (only and key in only):
            heard = [tuple(x) for x in C[key]["heard"]]; n_cached += 1         # the slow part (listening) is cached; the rest is recomputed
        else:
            if model is None: model = WhisperModel(model_name, device="cpu", compute_type="int8", cpu_threads=os.cpu_count() or 4, download_root=MODEL_DIR)
            names = sorted({w.strip(".,;:!?\"'()") for w in re.findall(r"(?<![.!?]\s)(?<!^)\b[A-Z][a-z]{3,}\b", text)})   # proper nouns as a spelling hint
            heard = _transcribe(model, clip, s0, ", ".join(names)[:400])
            t_asr += time.time() - ta
            C[key] = {"h": h, "heard": heard}
        # script words with their character offsets (as B.at counts them)
        sw = [(m.group(0), m.start()) for m in re.finditer(r"\S+", text)]
        stoks, owner = [], []
        for wi, (w, _) in enumerate(sw):
            tk = norm_tokens(w) or ["\u00b7"]
            stoks += tk; owner += [wi] * len(tk)
        idx, kind = align(stoks, [x[0] for x in heard])
        if os.environ.get("DOC_KIT_DEBUG"): log("    heard: " + " ".join(x[0] for x in heard))
        words = []
        for wi, (w, c0) in enumerate(sw):
            ks = [k for k in range(len(stoks)) if owner[k] == wi]
            hit = [k for k in ks if idx[k] is not None]
            if hit:
                a, b = heard[idx[hit[0]]], heard[idx[hit[-1]]]
                src = "asr" if all(kind[k] == "asr" for k in ks) else "fuzzy"
                words.append({"w": w, "c0": c0, "start": a[1], "end": max(b[2], a[1] + 0.02), "src": src, "p": min(heard[idx[k]][3] for k in hit)})
            else: words.append({"w": w, "c0": c0, "start": None, "end": None, "src": "interp", "p": 0.0})
        # interpolate the misses between their neighbours (by letters); paragraph edges close the ends
        k = 0
        while k < len(words):
            if words[k]["start"] is None:
                j = k
                while j < len(words) and words[j]["start"] is None: j += 1
                ta_ = words[k - 1]["end"] if k else p["start"]
                tb_ = words[j]["start"] if j < len(words) else p["end"]
                tb_ = max(tb_, ta_)
                L = sum(len(words[q]["w"]) + 1 for q in range(k, j)); acc = 0
                for q in range(k, j):
                    words[q]["start"] = round(ta_ + (tb_ - ta_) * acc / L, 3); acc += len(words[q]["w"]) + 1
                    words[q]["end"] = round(ta_ + (tb_ - ta_) * acc / L, 3)
                k = j
            else: k += 1
        _snap(words, clip, s0, np)
        for q in range(1, len(words)):                      # never run backwards
            if words[q]["start"] < words[q - 1]["start"]: words[q]["start"] = words[q - 1]["start"]
            if words[q]["end"] < words[q]["start"]: words[q]["end"] = words[q]["start"]
        result.append(words)
        nb = sum(1 for w in words if w["src"] != "asr")
        log(f"  {key[:28]:28s} {p['start']:8.2f}-{p['end']:8.2f}  {len(words):4d} words  {nb:3d} not exact  ({time.time() - ta:.1f} s)")
    doc = {"wav": os.path.abspath(wav), "model": model_name, "tool": "doc_kit/word_times.py v1 (faster-whisper word timestamps + alignment to the script)",
           "duration": round(total, 3), "paragraphs": []}
    for p, words in zip(paras, result):
        doc["paragraphs"].append({"key": p["key"], "start": p["start"], "end": p["end"], "text": p["text"], "words": words})
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    json.dump(doc, open(out, "w"), indent=0, separators=(",", ":"))
    if cache: json.dump(C, open(cpath, "w"))
    stats = {"audio_s": round(total, 2), "load_s": round(t_load, 2), "asr_s": round(t_asr, 2), "total_s": round(time.time() - t0, 2), "cached_paragraphs": n_cached,
             "s_per_audio_min": round((time.time() - t0) / (total / 60), 2) if total else None}
    log("done " + json.dumps(stats))
    return doc, stats

def paras_from_timing(path):
    T = json.load(open(path))
    key = lambda p: re.sub(r"^(MAP|ARCHIVE):", "", p["tag"].split("|")[0].strip()).strip()   # same key as build_scene.py
    out, seen = [], {}
    for p in T["paragraphs"]:
        k = key(p); seen[k] = seen.get(k, 0) + 1
        out.append({"key": k if seen[k] == 1 else f"{k}#{seen[k]}", "start": p["start"], "end": p["end"], "text": p["text"]})
    return out

# ------------------------------------------------------------------------------------------------------------ read (stdlib only)
def load(path): return json.load(open(path))

def _para(W, para):
    for p in W["paragraphs"]:
        if p["key"] == para: return p
    raise KeyError(f"unknown paragraph {para}")

def phrase_time(W, phrase, para=None, end=False, nth=0):
    """Film seconds at which `phrase` STARTS (end=True: where it ends). Same rule as B.at: the phrase is looked up in the paragraph text
    (first match, or the nth); with para=None every paragraph is searched in order. A phrase that starts inside a word gets that word's time."""
    for p in ([_para(W, para)] if para else W["paragraphs"]):
        text, i, k = p["text"], -1, 0
        while True:
            i = text.find(phrase, i + 1)
            if i < 0 or k == nth: break
            k += 1
        if i < 0: continue
        ws = p["words"]
        if not end:
            w = [x for x in ws if x["c0"] <= i][-1] if any(x["c0"] <= i for x in ws) else ws[0]
            return w["start"]
        j = i + len(phrase.rstrip()) - 1
        return [x for x in ws if x["c0"] <= j][-1]["end"]
    raise KeyError(f'phrase "{phrase}" not found' + (f" in {para}" if para else ""))

def b_at(W, para, phrase, nth=0):
    """The OLD estimate (lib/battle.js B.at): paragraph start + paragraph length x character position. For comparisons only."""
    p = _para(W, para); i = -1
    for _ in range(nth + 1): i = p["text"].index(phrase, i + 1)
    return p["start"] + (p["end"] - p["start"]) * i / len(p["text"])

def anchor_pairs(W, first, last, every=1):
    """[estimated, measured] pairs, scene-relative, in the shape of SCENE_TIMING.anchors (kit/build_scene.py): one per word, so the kit's
    at(para, phrase) lands on the measured word instead of the character-position estimate."""
    keys = [p["key"] for p in W["paragraphs"]]; i0, i1 = keys.index(first), keys.index(last)
    t0 = W["paragraphs"][i0]["start"]; A = [[0.0, 0.0]]
    for p in W["paragraphs"][i0:i1 + 1]:
        L = len(p["text"])
        for n, w in enumerate(p["words"]):
            if n % every: continue
            est = p["start"] + (p["end"] - p["start"]) * w["c0"] / L - t0
            A.append([round(est, 3), round(w["start"] - t0, 3)])
    A.sort()
    out = [A[0]]
    for a in A[1:]:                                         # strictly increasing in both columns (the kit interpolates between pairs)
        if a[0] > out[-1][0] + 1e-6 and a[1] >= out[-1][1]: out.append(a)
    return out

def report(W):
    n = {"asr": 0, "fuzzy": 0, "interp": 0}
    for p in W["paragraphs"]:
        for w in p["words"]: n[w["src"]] += 1
    tot = sum(n.values()) or 1
    return {**n, "words": tot, "exact_pct": round(100 * n["asr"] / tot, 1), "interp_pct": round(100 * n["interp"] / tot, 1)}

def main(a):
    if not a or a[0] in ("-h", "--help"): print(__doc__); return 0
    cmd, a = a[0], a[1:]
    if cmd == "make":
        opt = {"--model": "small.en", "--timing": None, "--text": None, "-o": None, "--only": None}
        pos, i, cache = [], 0, True
        while i < len(a):
            if a[i] in opt: opt[a[i]] = a[i + 1]; i += 2
            elif a[i] == "--no-cache": cache = False; i += 1
            else: pos.append(a[i]); i += 1
        wav = pos[0]; out = opt["-o"] or os.path.splitext(wav)[0] + ".word_times.json"
        if opt["--timing"]: paras = paras_from_timing(opt["--timing"])
        elif opt["--text"]:
            import subprocess
            d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav], capture_output=True, text=True).stdout)
            paras = [{"key": "all", "start": 0.0, "end": d, "text": " ".join(open(opt["--text"]).read().split())}]
        else: sys.exit("make needs --timing timing.json or --text script.txt")
        doc, _ = make(wav, paras, out, opt["--model"], set(opt["--only"].split(",")) if opt["--only"] else None, cache)
        print(out, json.dumps(report(doc)))
    elif cmd == "phrase":
        rel = 0.0
        if "--rel" in a: i = a.index("--rel"); rel_key = a[i + 1]; del a[i:i + 2]
        else: rel_key = None
        W = load(a[0])
        if rel_key: rel = _para(W, rel_key)["start"]            # scene time = film time - the start of the scene's first paragraph (build_scene's t0)
        bad = 0
        for ph in a[2:]:
            try: print(f"{phrase_time(W, ph, a[1]) - rel:.3f}  (old estimate {b_at(W, a[1], ph) - rel:.3f})  {a[1]}  {ph}")
            except (KeyError, ValueError) as e: print(f"NOT FOUND  {a[1]}  {ph}  ({str(e).strip(chr(39))})"); bad = 1
        return bad
    elif cmd == "anchors":
        print(json.dumps(anchor_pairs(load(a[0]), a[1], a[2])))
    elif cmd == "report":
        print(json.dumps(report(load(a[0]))))
    else: print(__doc__); return 2
    return 0

if __name__ == "__main__": sys.exit(main(sys.argv[1:]))
