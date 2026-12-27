#!/usr/bin/env python3
"""Do the word times follow the voice? Compares the first word of every spoken phrase in FILM/audio/word_times.json with the phrase's exact start in
FILM/audio/timing.json (written by the narration tool from the audio itself). Whisper can skip half a paragraph and spread the remaining words over it;
the word-time report then still looks fine, but everything on screen lands late (Antietam b-2, 27 Dec 2026: up to 24 s).
usage (repo root): python3 tools/check_word_times.py FILM [--max 0.45]      -> WORD TIMES OK, or the phrases that are off (exit 1)
Repair: hear the paragraph phrase by phrase, or run tools/doc_kit/word_times.py make ... --only KEY, into another file; then take over that paragraph only."""
import argparse, json, sys

def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("film"); a.add_argument("--max", type=float, default=0.45); a = a.parse_args()
    words = json.load(open(f"{a.film}/audio/word_times.json"))["paragraphs"]; spoken = json.load(open(f"{a.film}/audio/timing.json"))["paragraphs"]
    if len(words) != len(spoken): sys.exit(f"WORD TIMES BROKEN: {len(words)} paragraphs with word times, {len(spoken)} spoken")
    if not all(q.get("phrases") for q in spoken): sys.exit("WORD TIMES NOT CHECKED: timing.json has no phrase times (made by an older voice tool)")
    n, bad = 0, []
    for p, q in zip(words, spoken):
        i = 0
        for ph in q["phrases"]:
            if i >= len(p["words"]): bad.append(f"{p['key']}: no word left for \"{ph['text'][:50]}\""); break
            d = p["words"][i]["start"] - ph["start"]; n += 1; i += len(ph["text"].split())
            if abs(d) > a.max: bad.append(f"{p['key']}: \"{ph['text'][:50]}\" is {d:+.2f} s off")
    for b in bad: print(b)
    print(f"WORD TIMES BROKEN: {len(bad)} of {n} phrases" if bad else f"WORD TIMES OK: {n} phrases within {a.max} s of the voice"); return bool(bad)

if __name__ == "__main__": sys.exit(main())
