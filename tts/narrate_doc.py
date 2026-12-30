"""THE DOCUMENTARY VOICE (default narration, owner 2026-12-25; STYLE_LOCK 6). Chatterbox text-to-speech (MIT) in the
voice A timbre, voiced phrase by phrase: each phrase has its own emotion level and its own acted stop.

  python3 tts/narrate_doc.py plan FILM                    script.md -> FILM/audio/voice_lines.txt (the direction sheet)
  (edit the sheet by hand: the director's pass, rules in tts/DOCUMENTARY_VOICE.md)
  /home/user/cb-venv/bin/python tts/narrate_doc.py voice FILM      voices, checks, re-voices, joins
        -> FILM/audio/voice.wav (= voice_A.wav), timing.json, voice_report.txt

Other modes: `check FILM` (run by `voice` in the doc_kit venv), `join FILM` (after a hand fix of one part).
The sheet: a `@P section || tag` line opens each script paragraph, then one line per phrase:
  exaggeration|cfg|stop after, seconds|text
The stop of a paragraph's last phrase is not used (GAP_PARA, GAP_SECTION). Parts are cached by their text and
settings in FILM/audio/voice_doc.parts/, so a changed line re-voices that line only and a killed run resumes.
Needs: `bash tts/setup_clone.sh` (cb-venv) and the doc_kit venv (tools/doc_kit/README.md section 0)."""
import hashlib, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REF = f"{ROOT}/tts/voices/test_A_chatterbox.mp3"
DOCKIT = os.path.expanduser("~/.venvs/doc_kit/bin/python")
SR = 24000
LEAD, GAP_PARA, GAP_SECTION = 1.0, 1.1, 3.4   # lead-in and chapter gap as in the film's narrate.py; 1.1 s between paragraphs
LOWER = 0.97                                   # the approved read is 3 % lower and slower
TRIES = 5                                      # takes per phrase before it goes to the report as doubtful
EX, CFG, EX_HEAVY, CFG_HEAVY = 0.40, 0.30, 0.50, 0.28
STOP = {".": 0.8, "?": 1.2, "!": 1.2, ":": 0.45, ",": 0.35, ";": 0.45}
LONG, SHORT = 18, 7                            # words: longer sentences are split, shorter ones are read as heavy lines


def film_dir(a):
    return a if os.path.isabs(a) else os.path.join(os.getcwd(), a)


# ---------------------------------------------------------------- plan
def split_long(s):
    w = s.split()
    if len(w) <= LONG:
        return [s]
    cuts = [i + 1 for i, x in enumerate(w[:-1]) if x[-1] in ",:;" and 4 <= i + 1 <= len(w) - 4]
    if not cuts:
        return [s]
    c = min(cuts, key=lambda i: abs(i - len(w) / 2))
    return split_long(" ".join(w[:c])) + split_long(" ".join(w[c:]))


def plan(film):
    text = open(f"{film}/script.md").read()
    out = ["# THE DIRECTION SHEET: exaggeration|cfg|stop after (s)|text. Rules: tts/DOCUMENTARY_VOICE.md",
           "# Made by `narrate_doc.py plan`; the director's pass edits the numbers, never the words."]
    n = 0
    for sec in text.split("\n## ")[1:]:
        name = sec.split("\n")[0].strip()
        for p in sec.split("\n\n"):
            if not p.startswith("["):
                continue
            tag = re.match(r"^\[([^\]]*)\]", p).group(1)
            spoken = " ".join(re.sub(r"^\[[^\]]*\]\s*", "", p).split())
            out.append(f"@P {name} || {tag}")
            for s in [x for x in re.split(r"(?<=[.!?])\s+", spoken) if x.strip()]:
                heavy = len(s.split()) <= SHORT
                for ph in split_long(s):
                    last = ph[-1] if ph[-1] in STOP else "."
                    stop = STOP[last] + (0.4 if heavy and last in ".?!" else 0)
                    out.append(f"{EX_HEAVY if heavy else EX:.2f}|{CFG_HEAVY if heavy else CFG:.2f}|{stop:.2f}|{ph}")
                    n += 1
    os.makedirs(f"{film}/audio", exist_ok=True)
    f = f"{film}/audio/voice_lines.txt"
    if os.path.exists(f) and "--force" not in sys.argv:
        sys.exit(f"{f} exists (it may hold the director's pass); add --force to overwrite")
    open(f, "w").write("\n".join(out) + "\n")
    print(f"wrote {f}: {n} phrases. Now the director's pass, then `voice`.")


# ---------------------------------------------------------------- the sheet
def read_sheet(film):
    paras = []
    for l in open(f"{film}/audio/voice_lines.txt"):
        l = l.rstrip("\n")
        if not l.strip() or l.startswith("#"):
            continue
        if l.startswith("@P "):
            sec, tag = l[3:].split(" || ", 1)
            paras.append({"section": sec, "tag": tag, "phrases": []})
            continue
        ex, cfg, stop, txt = l.split("|", 3)
        if not paras:
            paras.append({"section": "", "tag": "", "phrases": []})
        paras[-1]["phrases"].append({"ex": float(ex), "cfg": float(cfg), "stop": float(stop), "text": txt.strip()})
    for p in paras:
        for ph in p["phrases"]:
            ph["key"] = hashlib.sha1(f'{ph["ex"]:.2f}|{ph["cfg"]:.2f}|{ph["text"]}'.encode()).hexdigest()[:12]
    return paras


def phrases(paras):
    return [ph for p in paras for ph in p["phrases"]]


# ---------------------------------------------------------------- check (doc_kit venv: faster-whisper)
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = dict(zip("twenty thirty forty fifty sixty seventy eighty ninety".split(), range(20, 100, 10)))
SAME = {"piece": "peace", "core": "corps", "dr": "doctor", "jr": "junior", "towards": "toward", "matthew": "mathew", "flower": "flour", "rained": "reigned", "write": "right", "taylor": "tailor", "lt": "lieutenant", "patroles": "patrols"}   # one sound, two spellings: the transcriber may write either
NAMES = {}      # per film, FILM/audio/voice_names.json: {"as the transcriber spells it": "as the script spells it"}, proper names only
ORD = {"first": "one", "second": "two", "third": "three", "fifth": "five", "eighth": "eight", "ninth": "nine", "twelfth": "twelve"}


def norm(s):
    """Words for comparing: lower case, digits and number words both turned into plain numbers."""
    s = re.sub(r"(?<=\d),(?=\d)", "", s.lower()).replace("-", " ").replace("'", "")
    s = re.sub(r"\$(\d+)", r"\1 dollars", s); s = re.sub(r"\b(%s) oh (%s)\b" % ("|".join(w for w in ONES if w.endswith("teen")), "|".join(ONES[1:10])), lambda m: str(ONES.index(m[1]) * 100 + ONES.index(m[2])), s)      # "$3,000", "eighteen oh nine"
    s = re.sub(r"\b(thousand|hundred),(?= (?:and )?(?:%s)\b)" % "|".join(ONES + list(TENS)), r"\1", s)   # "twenty-two thousand, seven hundred" is one number
    if re.search(r"[,.;:!?]", s.strip(" ,.;:!?")):          # numbers never join across punctuation
        return [w for c in re.split(r"[,.;:!?]+", s) for w in norm(c)]
    s = re.sub(r"[^a-z0-9 ]", "", s)
    out, run = [], []

    def flush():
        if not run:
            return
        if len(run) == 2 and 10 <= run[0] < 100 and run[1] < 100:   # a year: seventeen eighty
            out.append(str(run[0] * 100 + run[1]))
        else:
            total, cur = 0, 0
            for v in run:
                if v == 100:
                    cur = max(cur, 1) * 100
                elif v == 1000:
                    total += max(cur, 1) * 1000; cur = 0
                else:
                    cur += v
            out.append(str(total + cur))
        run.clear()

    ws = s.split()
    isnum = lambda x: x in ONES or x in TENS or x in ("hundred", "thousand") or x in ORD or (x.endswith("ieth") and x[:-4] + "y" in TENS) or (x.endswith("th") and x[:-2] in ONES)
    for i, w in enumerate(ws):
        nxt = ws[i + 1] if i + 1 < len(ws) else ""
        w = re.sub(r"^(\d+)(st|nd|rd|th)$", r"\1", w)
        if w.endswith("ieth"):
            w = w[:-4] + "y"
        elif w in ORD:
            w = ORD[w]
        elif w.endswith("th") and isnum(w[:-2]):
            w = w[:-2]
        if w.isdigit():
            flush(); out.append(str(int(w)))
        elif w in ONES:
            v = ONES.index(w)
            if run and run[-1] in TENS.values() and 0 < v < 10:
                run[-1] += v
            else:
                run.append(v)
        elif w in TENS:
            run.append(TENS[w])
        elif w in ("hundred", "thousand"):
            if not run:
                run.append(1)
            run.append(100 if w == "hundred" else 1000)
        elif w == "a" and nxt in ("hundred", "thousand"):
            flush()
        elif w == "and" and run and isnum(nxt):
            continue
        else:
            flush(); out.append(NAMES.get(w, SAME.get(w, w)))
    flush()
    return out


def check(film, keys):
    import numpy as np, soundfile as sf
    from faster_whisper import WhisperModel
    m = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=int(os.environ.get("CHECK_THREADS", "2")),
                     download_root=os.path.expanduser("~/.cache/doc_kit/whisper"))
    by = {ph["key"]: ph for ph in phrases(read_sheet(film))}
    if os.path.exists(f"{film}/audio/voice_names.json"):
        NAMES.update({k.lower(): v.lower() for k, v in json.load(open(f"{film}/audio/voice_names.json")).items()})
    res = {}
    for item in keys:                                   # a part name: KEY or KEY.try
        k = item.split(".")[0]
        a, sr = sf.read(f"{film}/audio/voice_doc.parts/{item}.wav", dtype="float32")
        a = np.concatenate([np.zeros(sr // 2, dtype="float32"), a, np.zeros(sr // 2, dtype="float32")])  # no pad: first words get dropped
        a16 = np.interp(np.arange(0, len(a), sr / 16000), np.arange(len(a)), a).astype("float32")
        segs = list(m.transcribe(a16, language="en", beam_size=5, word_timestamps=True)[0])
        said = " ".join(s.text for s in segs).strip()
        ws = sorted((w for s in segs for w in s.words), key=lambda w: w.probability)[:2]
        want, got = norm(by[k]["text"]), norm(said)
        import difflib
        diff = sum(max(i2 - i1, j2 - j1) for t, i1, i2, j1, j2 in difflib.SequenceMatcher(None, want, got).get_opcodes()
                   if t != "equal" and "".join(want[i1:i2]) != "".join(got[j1:j2]))   # "bigger staffs" for "biggerstaffs" is the same sound
        res[k] = {"ok": diff == 0, "diff": diff, "said": said, "low": [[w.word.strip(), round(w.probability, 2)] for w in ws]}
    print("CHECKJSON " + json.dumps(res))


# ---------------------------------------------------------------- voice (cb-venv: chatterbox)
def voice(film):
    import shutil, torch, torchaudio
    from chatterbox.tts import ChatterboxTTS
    paras = read_sheet(film); allp = phrases(paras)
    parts = f"{film}/audio/voice_doc.parts"; os.makedirs(parts, exist_ok=True)
    state_f = f"{parts}/state.json"
    state = json.load(open(state_f)) if os.path.exists(state_f) else {}
    torch.set_num_threads(os.cpu_count() or 4)
    model = None; say_f = f"{film}/audio/voice_say.json"          # {phrase key: the same words spelled as they sound}, only for a name the engine says wrong ("Baum" as "bomb")
    spoken = json.load(open(say_f)) if os.path.exists(say_f) else {}
    todo = [ph for ph in {ph["key"]: ph for ph in allp}.values() if not state.get(ph["key"], {}).get("ok")]      # a line spoken twice has one key: check it once
    print(f"{len(allp)} phrases, {len(allp) - len(todo)} already voiced and checked", flush=True)
    for attempt in range(TRIES):
        todo = [ph for ph in todo if not state.get(ph["key"], {}).get("ok")]
        if not todo:
            break
        items = []
        for ph in todo:
            k = ph["key"]; st = state.setdefault(k, {"tries": 0, "ok": False, "best": 99})
            if st["best"] == 99 and os.path.exists(f"{parts}/{k}.wav"):   # a part from a killed run or put there by hand: check it first
                items.append(k); continue
            if os.path.exists(f"{parts}/{k}.try.wav"):                    # a take a killed run or `takes` left: check it, do not voice it again
                st["tries"] += 1; items.append(k + ".try"); continue
            if model is None:
                model = ChatterboxTTS.from_pretrained(device="cpu")
            torch.manual_seed(int(k[:6], 16) % 100000 + 24 * st["tries"])
            w = model.generate(spoken.get(k, ph["text"]), audio_prompt_path=REF, exaggeration=ph["ex"], cfg_weight=ph["cfg"])
            torchaudio.save(f"{parts}/{k}.try.wav", w, model.sr)
            st["tries"] += 1; items.append(k + ".try")
            print(f"  take {st['tries']}  {w.shape[1] / model.sr:5.2f} s  {ph['text'][:60]}", flush=True)
        res = {}; n = min(3, max(1, len(items) // 12)); model = None if len(items) > 60 else model      # up to three listeners side by side
        ps = [subprocess.Popen([DOCKIT, os.path.abspath(__file__), "check", film] + items[i::n], stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True) for i in range(n)]
        for q in ps:
            o, e = q.communicate(); line = [l for l in o.split("\n") if l.startswith("CHECKJSON ")]
            if not line:
                sys.exit("the check did not run (doc_kit venv? tools/doc_kit/README.md section 0):\n" + e[-800:])
            res.update(json.loads(line[0][10:]))
        json.dump(res, open(f"{parts}/check_round{attempt + 1}.json", "w"), indent=0)
        for item in items:                                # keep a take only when it is closer to the script than the one kept
            k = item.split(".")[0]; r = res[k]; st = state[k]
            if r["diff"] < st["best"]:
                st.update(best=r["diff"], ok=r["ok"], said=r["said"], low=r["low"])
                if item.endswith(".try"):
                    shutil.move(f"{parts}/{k}.try.wav", f"{parts}/{k}.wav")
            elif item.endswith(".try"):
                os.remove(f"{parts}/{k}.try.wav")
        json.dump(state, open(state_f, "w"), indent=0)
        bad = [ph for ph in todo if not state[ph["key"]]["ok"]]
        print(f"round {attempt + 1}: {len(todo) - len(bad)} of {len(todo)} match the script", flush=True)
    join(film)


# ---------------------------------------------------------------- takes (one share of the first takes, so that two processes can work side by side)
def takes(film, i, n):
    import torch, torchaudio
    from chatterbox.tts import ChatterboxTTS
    parts = f"{film}/audio/voice_doc.parts"; os.makedirs(parts, exist_ok=True)
    state = json.load(open(f"{parts}/state.json")) if os.path.exists(f"{parts}/state.json") else {}
    torch.set_num_threads(max(1, (os.cpu_count() or 4) // n))
    model = ChatterboxTTS.from_pretrained(device="cpu")
    for ph in phrases(read_sheet(film))[i::n]:
        k = ph["key"]; f = f"{parts}/{k}.try.wav"
        if k in state or os.path.exists(f) or os.path.exists(f"{parts}/{k}.wav"):
            continue
        torch.manual_seed(int(k[:6], 16) % 100000)
        w = model.generate(ph["text"], audio_prompt_path=REF, exaggeration=ph["ex"], cfg_weight=ph["cfg"])
        torchaudio.save(f"{parts}/{k}.part{i}.wav", w, model.sr); os.replace(f"{parts}/{k}.part{i}.wav", f)
        print(f"  {w.shape[1] / model.sr:5.2f} s  {ph['text'][:60]}", flush=True)
    print("TAKES DONE", flush=True)


# ---------------------------------------------------------------- join
def join(film):
    import numpy as np, soundfile as sf
    paras = read_sheet(film); parts = f"{film}/audio/voice_doc.parts"
    state = json.load(open(f"{parts}/state.json")) if os.path.exists(f"{parts}/state.json") else {}
    t, chunks, timing, rep, last_sec = LEAD, [np.zeros(int(SR * LEAD), dtype="float32")], [], [], None

    def add(a):
        nonlocal t
        chunks.append(a); t += len(a) / SR

    def lower(a):   # 3 % lower and slower: play the samples as if recorded at SR * LOWER
        n = int(round(len(a) / LOWER))
        return np.interp(np.linspace(0, len(a) - 1, n), np.arange(len(a)), a).astype("float32")

    for pi, p in enumerate(paras):
        if last_sec is not None:
            add(np.zeros(int(SR * (GAP_SECTION if p["section"] != last_sec else GAP_PARA)), dtype="float32"))
        last_sec = p["section"]; t0 = t; ptimes = []
        for i, ph in enumerate(p["phrases"]):
            a, sr = sf.read(f"{parts}/{ph['key']}.wav", dtype="float32")
            assert sr == SR, sr
            idx = np.flatnonzero(np.abs(a) > 0.012)
            a = a[max(idx[0] - 600, 0): idx[-1] + 2400].copy()
            a[:240] *= np.linspace(0, 1, 240); a[-240:] *= np.linspace(1, 0, 240)
            a = lower(a); s0 = t; add(a)
            st = state.get(ph["key"], {})
            ptimes.append({"start": round(s0, 2), "end": round(t, 2), "text": ph["text"]})
            if st and not st.get("ok"):
                rep.append(f"WRONG WORD? {s0:7.2f} s  want: {ph['text']}\n                       said: {st.get('said')}")
            for w, pr in st.get("low", []):
                if pr < 0.6:
                    rep.append(f"listen      {s0:7.2f} s  \"{w}\" ({pr})  in: {ph['text'][:70]}")
            if i < len(p["phrases"]) - 1:
                add(np.zeros(int(SR * ph["stop"]), dtype="float32"))
        timing.append({"section": p["section"], "tag": p["tag"], "start": round(t0, 2), "end": round(t, 2),
                       "text": " ".join(ph["text"] for ph in p["phrases"]), "phrases": ptimes})
    w = np.concatenate(chunks); w = w * (0.89 / max(1e-6, float(np.abs(w).max())))
    for name in ("voice.wav", "voice_A.wav"):       # one voice now: the tools that read voice_A.wav get the same file
        sf.write(f"{film}/audio/{name}", w, SR)
    json.dump({"voice": "documentary (chatterbox tts, voice A reference)", "speed": LOWER, "duration": round(t, 2), "paragraphs": timing},
              open(f"{film}/audio/timing.json", "w"), indent=1)
    wrong = sum(r.startswith("WRONG") for r in rep)
    head = f"{len(phrases(paras))} phrases, {t:.1f} s. {wrong} phrase(s) still differ from the script, {len(rep) - wrong} word(s) to listen to.\n" \
           "No tool can hear tone: a person listens to the whole voice before anything is built on it.\n"
    open(f"{film}/audio/voice_report.txt", "w").write(head + "\n".join(rep) + "\n")
    print(head + "\n".join(rep))
    print("DOC VOICE OK" if wrong == 0 else "DOC VOICE: WRONG WORDS LEFT (edit the phrase or its numbers in the sheet and run `voice` again)")


if __name__ == "__main__":
    mode, film = sys.argv[1], film_dir(sys.argv[2])
    if mode == "plan":
        plan(film)
    elif mode == "check":
        check(film, sys.argv[3:])
    elif mode == "voice":
        voice(film)
    elif mode == "takes":                       # narrate_doc.py takes FILM 0 2 & narrate_doc.py takes FILM 1 2, then `voice`
        takes(film, int(sys.argv[3]), int(sys.argv[4]))
    elif mode == "join":
        join(film)
    else:
        sys.exit(__doc__)
