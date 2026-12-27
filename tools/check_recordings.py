#!/usr/bin/env python3
"""The sound recordings of a film: a LIST with a CHECK. Licensed audio never goes into git, so a new session has to know
which files are missing and how to get each one. The list is FILM/sound/recordings.json; this tool reads it, looks for
every file, and cross-checks the list against what the film's tools will open.

usage:  python3 tools/check_recordings.py FILM_DIR [--spec build/v9_spec.json] [--edit build/edit.json] [--list FILE]
  --spec  the opening spec (default FILM_DIR/build/v9_spec.json when it is there): every sfx cue file must be in the list
  --edit  the edit (default FILM_DIR/build/edit.json when it is there): every mix A bed and effect must be in the list
  --list  a list kept somewhere else (default FILM_DIR/sound/recordings.json)
One line per missing file with the plain step to get it. Last line: RECORDINGS OK (n files), or RECORDINGS MISSING: k of n
(exit 1). Nothing is downloaded, copied or changed.

The list: {"recordings": [entry, ...]}; an entry is
  "file":    path from the film folder, e.g. "sound/es/ES_... .wav"       (the tool opens exactly this name)
  or "match": a pattern from the film folder, e.g. "sound/es/ES_Title*.wav" (the tool opens whatever matches; "count" = how
             many files must match, default 1, no more and no fewer; "save_as" = a name that fits, when one is known)
  "name":    the title in the catalogue           "source": epidemic-sound-sfx | epidemic-sound-music | goosegreen-kit | own
  "id":      the Epidemic Sound id, or null when it was never written down (then the step is a search by the exact title)
  "stems":   for music saved as stems, e.g. ["MELODY", "BASS"] (one file each; the mix sums every file that matches)
  "from":    goosegreen-kit: the path in this repository (default goosegreen/assets/media/sfx/<file name>)
  "how":     own: the command or step that makes the file
  "used_by": which tool or cue opens it           "sha256", "seconds": optional, of the file as it was used
A file name with TODO in it is an entry not filled in yet: it counts as missing."""
import argparse, fnmatch, glob, hashlib, json, os, sys

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCES = ("epidemic-sound-sfx", "epidemic-sound-music", "goosegreen-kit", "own")


def sha(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""): h.update(b)
    return h.hexdigest()


def step(e, path):
    """the plain step that gets one recording"""
    s, i, nm = e.get("source"), e.get("id"), e.get("name") or os.path.basename(path)
    if s in ("epidemic-sound-sfx", "epidemic-sound-music"):
        fx = s.endswith("sfx"); what, dl, se = ("sound effect", "DownloadSoundEffect", "SearchSoundEffects") if fx else ("recording", "DownloadRecording", "SearchRecordings")
        st = e.get("stems"); opt = "WAV" if fx else "WAV, " + (f"one file per stem {' + '.join(st)}" if st else "the full mix")
        if i: return f"ask the Epidemic Sound connector for {what} id {i} (tool {dl}, {opt}), save as {path}"
        return f"no id is recorded: search the connector by this exact title: \"{nm}\" (tool {se}), download it (tool {dl}, {opt}), save as {path}, then write its id into the list"
    if s == "goosegreen-kit": return f"copy from {e.get('from') or 'goosegreen/assets/media/sfx/' + os.path.basename(path)} (it is in git; tools/new_film.sh copies it), to {path}"
    if s == "own": return (f"make it: {e['how']}" if e.get("how") else "our own file with no step written in the list: add \"how\"") + f" -> {path}"
    return f"the list gives no usable source for it (\"source\" must be one of {', '.join(SOURCES)})"


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("film", metavar="FILM_DIR"); a.add_argument("--spec"); a.add_argument("--edit"); a.add_argument("--list")
    a = a.parse_args()
    F = a.film if os.path.isdir(a.film) else os.path.join(R, a.film)
    if not os.path.isdir(F): print(f"no such film folder: {a.film}"); return 2
    F = os.path.abspath(F); name = os.path.basename(F); L = os.path.abspath(a.list) if a.list else f"{F}/sound/recordings.json"
    if not os.path.exists(L):
        print(f"RECORDINGS: no list at {os.path.relpath(L, R) if L.startswith(R) else L}")
        print(f"  make it: copy templates/film/recordings.json to {name}/sound/recordings.json and fill one entry for every recording the film's tools open")
        print(f"  that is not in git (the opening's cues in build/v9_spec.json, the music and effects of mix A). Format: python3 tools/check_recordings.py -h;")
        print(f"  a filled example: kingsmountain/sound/recordings.json")
        print("RECORDINGS MISSING: no list"); return 1
    try: E = json.load(open(L)); E = E["recordings"] if isinstance(E, dict) else E; assert isinstance(E, list) and all(isinstance(e, dict) for e in E)
    except Exception as x: print(f"RECORDINGS: the list {L} cannot be read ({type(x).__name__}: {x}); it must be {{\"recordings\": [ ... ]}}"); print("RECORDINGS MISSING: no list"); return 1

    out, n, k, wrong = [], 0, 0, 0
    for j, e in enumerate(E):
        who = e.get("used_by") or "used_by not written"; pat = e.get("file") or e.get("match")
        if not pat: out.append(f"LIST    entry {j + 1} ({e.get('name', 'no name')}) has neither \"file\" nor \"match\""); wrong += 1; continue
        if e.get("source") not in SOURCES: out.append(f"LIST    {pat}: \"source\" is {e.get('source')!r}, not one of {', '.join(SOURCES)}"); wrong += 1
        if e.get("save_as") and e.get("match") and not fnmatch.fnmatchcase(e["save_as"], e["match"]): out.append(f"LIST    {e['match']}: its \"save_as\" does not fit the pattern"); wrong += 1
        want = 1 if e.get("file") else int(e.get("count", 1)); n += want
        if "TODO" in pat: out.append(f"TODO    {pat}  [{who}]\n          -> not filled in: write the file name, the title, the source and the id of the recording this film uses"); k += want; continue
        have = ([f"{F}/{pat}"] if os.path.isfile(f"{F}/{pat}") else []) if e.get("file") else sorted(glob.glob(f"{F}/{pat}"))
        to = e.get("file") or e.get("save_as") or f"a name that fits {pat}" + (f" ({want} files)" if want > 1 else "")
        if len(have) < want:
            k += want - len(have); got = f"{len(have)} of {want} here, " if want > 1 else ""
            out.append(f"MISSING {pat}  [{who}]\n          -> {got}{step(e, to)}")
        elif len(have) > want:
            wrong += 1; out.append(f"TOO MANY {pat}  [{who}]\n          -> {len(have)} files fit, the list says {want}; the tool would open them all: " + ", ".join(os.path.basename(h) for h in have))
        elif e.get("sha256") and want == 1 and sha(have[0]) != e["sha256"]:
            out.append(f"NOTE    {pat}: here, but not the bytes that were used (the checksum differs; a new download can differ: compare its length" + (f", {e['seconds']} s" if e.get("seconds") else "") + ")")

    def covered(g, exact=False):
        """is the file or pattern g, which a tool will open, in the list?"""
        for e in E:
            if exact and (e.get("file") == g or e.get("match") and fnmatch.fnmatchcase(g, e["match"])): return True
            if not exact and (e.get("match") == g or any(e.get(q) and fnmatch.fnmatchcase(e[q], g) for q in ("file", "save_as"))): return True
        return False
    seen, checked = set(), []
    def unlisted(g, who, exact=False):
        nonlocal wrong
        if g in seen: return
        seen.add(g)
        if not covered(g, exact): wrong += 1; out.append(f"NOT IN THE LIST {g}  [{who}]\n          -> add an entry for it to {os.path.relpath(L, F) if L.startswith(F) else L} (title, source, id), then run this check again")
    sp = os.path.join(F, a.spec) if a.spec else f"{F}/build/v9_spec.json"
    if os.path.exists(sp):
        S = json.load(open(sp)).get("sfx") or {}; d = (S.get("dir") or "sound/es").strip("/"); cues = S.get("cues") or []
        for c in cues:
            if c.get("file"): unlisted(f"{d}/{c['file']}", f"{os.path.relpath(sp, F)} cue {c.get('kind', '?')} at {c.get('t', '?')} s", exact=True)
        checked.append(f"{os.path.relpath(sp, F)} ({len(cues)} cues)")
    elif a.spec: out.append(f"LIST    no spec at {a.spec}"); wrong += 1
    ed = os.path.join(F, a.edit) if a.edit else f"{F}/build/edit.json"
    if os.path.exists(ed):                       # mix_a_km.py: a bed opens sound/es/ES_<track>*.wav (all of them, summed), an effect sound/es/ES_*<sound>*.wav (exactly one)
        D = json.load(open(ed)); beds, fx = D.get("beds") or [], D.get("fx") or []
        sd = (D.get("sound_dir") or "sound/es").strip("/")          # "sound_dir": the film's own folder of free sounds, files named by their title alone
        for b in beds: unlisted(f"sound/es/ES_{b['track']}*.wav" if sd == "sound/es" else f"{sd}/{b['track']}.wav", f"{os.path.relpath(ed, F)} bed {b['track']}")
        for v in fx: unlisted(f"{sd}/ES_*{v['sound']}*.wav", f"{os.path.relpath(ed, F)} fx at {v.get('t')}")
        checked.append(f"{os.path.relpath(ed, F)} ({len(beds)} beds, {len(fx)} effects)")
    elif a.edit: out.append(f"LIST    no edit at {a.edit}"); wrong += 1

    print(f"RECORDINGS  {name}: {len(E)} entries, {n} files | checked against: {', '.join(checked) or 'nothing (no spec, no edit)'}")
    for o in out: print("  " + o)
    if k or wrong: print(f"RECORDINGS MISSING: {k} of {n}" + (f" (and {wrong} to put right in the list or the folder)" if wrong else "")); return 1
    print(f"RECORDINGS OK ({n} files)"); return 0


if __name__ == "__main__": sys.exit(main())
