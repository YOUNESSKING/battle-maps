# The V9 gate fails cleanly (2026-12-25)

`tools/check_v9_lock.py` crashed with a Python traceback in two cases. It now reports each as a normal failed check and ends
`V9 LOCK BROKEN (n)`, exit code 1. No rule, threshold or message of any existing check was changed, and the help text is the same.

## What was changed (4 places: 25 lines added, 4 removed)

1. After `def note`: a new `class Short(Exception)`.
2. `luma_frames`: when ffmpeg returns no frame at all it raises `Short` (the time asked for) instead of running into numpy's reshape
   error. This is exactly the old crash condition (zero frames), nothing wider.
3. Two new functions before `main`: `unfilled(m)` (check M2) and `short_film(m, film, t)` (check M3).
4. `main`: the three lines that call the checks are wrapped in a local `checks(film)`; it runs only if the manifest is filled in (M2),
   and if the film turns out to be short the failures so far are dropped, M3 is recorded and the checks run again without the film
   (the same path as M1 "no such film"), so each failure is listed once.

M2 fires only when `title_landings` is empty or absent (the one thing rules A2, A3 and B cannot be asked without; that was the
IndexError). The other empty lists are named in the same line. M3 fires only when a picture read returns zero frames.

## Case 1: unfilled skeleton, `--plan`

Manifest written by `opening_v9.py manifest` from a copy of `zz_opening_proof/build/v9_spec.json` (copy in the scratch folder with
`root` and `manifest` pointed so that nothing in `zz_opening_proof/` is written).

Before (last line of the traceback, raised in `check_sound`, line 76, `m["title_landings"][-1]`):

    IndexError: list index out of range

After:

```
V9 LOCK CHECK  film: (plan only)  manifest: v9_lock_manifest.json  [plan]
  FAIL  M2  THE SPEC IS NOT FILLED IN: title_landings is empty (the title words and the times they land: "title": {"words": [...]} in the film's v9_spec.json); also empty: opening_cues, flags.drawn, desk_shot.printed_names. Fill in the spec, write the manifest again (tools/first_light/opening_v9/opening_v9.py manifest SPEC.json), then run this again
V9 LOCK BROKEN (1)
exit 1
```

## Case 2: a film shorter than its manifest

The first 12 s and the first 25 s of `kingsmountain_test/build/KingsMountain_V9_kit.mp4` (stream copy, scratch folder), run with
`--manifest kingsmountain_test/v9_lock_manifest.json` (joins at 17.0 s and 77.3 s).

Before (both; last line of the traceback, raised in `luma_frames`, line 59; the 12 s cut from `check_words`, the 25 s cut from `check_clean_joins`):

    ValueError: cannot reshape array of size 0 into shape (0,newaxis)

After, 12 s cut:

```
V9 LOCK CHECK  film: <scratch>/short12.mp4  manifest: v9_lock_manifest.json
  ok    sound: 10 cues in the first 20 s (bed x1, hit x3, rise x1, wind x2, landing x2); stem has energy at every cue
  ok    on the word: 5 opening cues, each inside its spoken words
  ok    desk shot: 2 printed names, none cut by the frame edge on its first or last frame
  ok    effects stay at least 6 dB under the voice on every word of the opening (speech band)
  ok    flags: 8 drawn flag files, each an allowed picture for its side in 1780
  FAIL  M3  THE FILM IS SHORTER THAN ITS MANIFEST: short12.mp4 is 12.07 s long and has no picture at 15.60 s; past its end the manifest names join 'desk to battle' 17.00-19.30 s; join 'battle back to the desk' 77.30-78.17 s; cue 'pin-kings-mountain' 15.80 s; label "KINGS MOUNTAIN" 16.90 s; label "BIGGERSTAFF'S" 98.50 s; label "KINGS MOUNTAIN" 113.00 s (is this the whole film, and is this its manifest? Only the manifest and the stem were checked)
V9 LOCK BROKEN (1)
exit 1
```

After, 25 s cut:

```
V9 LOCK CHECK  film: <scratch>/short25.mp4  manifest: v9_lock_manifest.json
  ok    sound: 10 cues in the first 20 s (bed x1, hit x3, rise x1, wind x2, landing x2); stem has energy at every cue
  ok    on the word: 5 opening cues, each inside its spoken words
  ok    desk shot: 2 printed names, none cut by the frame edge on its first or last frame
  ok    effects stay at least 6 dB under the voice on every word of the opening (speech band)
  ok    flags: 8 drawn flag files, each an allowed picture for its side in 1780
  FAIL  M3  THE FILM IS SHORTER THAN ITS MANIFEST: short25.mp4 is 25.07 s long and has no picture at 77.00 s; past its end the manifest names join 'battle back to the desk' 77.30-78.17 s; label "BIGGERSTAFF'S" 98.50 s; label "KINGS MOUNTAIN" 113.00 s (is this the whole film, and is this its manifest? Only the manifest and the stem were checked)
V9 LOCK BROKEN (1)
exit 1
```

## Proof that nothing else changed

Old gate = `git show HEAD:tools/check_v9_lock.py`, placed in a scratch folder as `tools/gate_old.py` with `research/` beside it as a link
to the repo's (the gate finds `research/look_lock_v9/allowed_flags.json` from its own location; run from a bare scratch file it reports
J0 "allowed flag list missing", which would have spoiled the comparison). Each run: stdout + stderr and the exit code into one file,
old and new compared with `cmp`. Working directory = the film folder. tesseract present (`/usr/bin/tesseract`).

| run | result | exit |
|---|---|---|
| (a) `kingsmountain_test`: `v9_lock_manifest.json --plan` | identical | 0, V9 LOCK OK |
| (a) `kingsmountain_test`: `build/KingsMountain_V9_kit.mp4` (the finished film, all checks) | identical | 0, V9 LOCK OK |
| (a) `kingsmountain_test`: `v9_lock_manifest.json` without `--plan` (film taken from the manifest) | identical | 0, V9 LOCK OK |
| (a) `kingsmountain_test`: `build/KingsMountain_V8_kit.mp4` (a film that breaks the lock, many FAIL lines) | identical | 1 |
| (b) `kingsmountain`: `v9_lock_manifest.json --plan` (clips not on this machine) | identical | 1, V9 LOCK BROKEN (4) |
| (b) `kingsmountain`: `v9_lock_manifest.json` without `--plan` | identical | 1 |
| (b) `kingsmountain`: `build/KingsMountain_master_A_1080p.mp4` (not on this machine) | identical | 1 |
| no arguments (the help text) | identical | 1 |
| a film with no manifest (M0) | identical | 1 |

All nine diffs are empty. The finished-film output (both gates):

```
V9 LOCK CHECK  film: build/KingsMountain_V9_kit.mp4  manifest: /home/user/battle-maps/kingsmountain_test/build/../v9_lock_manifest.json
  ok    sound: 10 cues in the first 20 s (bed x1, hit x3, rise x1, wind x2, landing x2); stem has energy at every cue; all found in the film's audio
  ok    joins: dive 5.50 s, move 10.33 s, dive 17.00 s, rise 77.30 s; no near-white frame in the opening or in any join
  ok    on the word: 5 opening cues, each inside its spoken words
  ok    desk shot: 2 printed names, none cut by the frame edge on its first or last frame
  ok    effects stay at least 6 dB under the voice on every word of the opening (speech band)
  ok    flags: 8 drawn flag files, each an allowed picture for its side in 1780
  ok    no one-frame pop in or just after any join
  ok    first visible frame: 1 cards checked in the picture, none before its words
  ok    labels: 3 read back from the film exactly as written
  ok    no one-frame light step outside the 1 listed cut(s)
  ok    colour: the film is tagged bt709
  ok    voice: not doubled or hollowed out anywhere (against the voice stem, 180-900 Hz and 400-700 Hz)
  ok    bed: no gap of 0.3 s or more under -45 dBFS anywhere in the film
  ok    loudness -14.0 LUFS
V9 LOCK OK
exit 0
```

`kingsmountain --plan` on this machine (both gates; the real film's recorded outputs are `kingsmountain/build/v9_gate_plan.txt` and
`v9_gate_film_master.txt`, made where its clips are):

```
V9 LOCK CHECK  film: (plan only)  manifest: v9_lock_manifest.json  [plan]
  ok    on the word: 6 opening cues, each inside its spoken words
  FAIL  A8  the effects stem of the opening is missing (build/v9/fx_stem.wav)
  FAIL  D2  cannot check the printed names: the desk shot's sheet dump is missing (/home/user/kits/first-light/work_kingsmountain/v9/v9_atlas_uv.json; km_shot.py --check --dump-uv)
  FAIL  A11  cannot compare the effects with the voice: sfx.voice_stem (the voice alone at its level in the mix) is missing
  FAIL  J1  WRONG FLAG PICTURE (film of 1780): desk/scenes_p/c1/assets/gb_flag_1606.png is missing; desk/scenes_p/c1/assets/us_flag_13star.png is missing; desk/scenes_p/c2/assets/gb_flag_1606.png is missing; desk/scenes_p/c2/assets/us_flag_13star.png is missing; desk/scenes_p/d0/assets/gb_flag_1606.png is missing; desk/scenes_p/d0/assets/us_flag_13star.png is missing; and 50 more
V9 LOCK BROKEN (4)
exit 1
```

## Seen, not changed

- The gate can still stop with a traceback on other half-built states, for example a manifest whose stems exist but whose
  `word_times` file does not (`check_voice`), or a manifest missing a key such as `fps`. Not asked for here.
- `opening_v9.py manifest` writes the key `root`; the gate reads `root_from_manifest`. Harmless while the manifest sits in the film folder.
- `check_joins` computes a list `g` it never uses.

## The diff

```diff
diff --git a/tools/check_v9_lock.py b/tools/check_v9_lock.py
index 8e0decd7..38571cf9 100644
--- a/tools/check_v9_lock.py
+++ b/tools/check_v9_lock.py
@@ -48,6 +48,7 @@ os.environ.setdefault("OMP_THREAD_LIMIT", "1")      # tesseract with many thread
 SR = 48000; FAILS = []; NOTES = []; NOTE_OF = {}
 def fail(code, msg): FAILS.append("%s  %s" % (code, msg))
 def note(msg, group): NOTES.append(msg); NOTE_OF[msg] = group      # a group's "ok" line is shown only if that group has no failure
+class Short(Exception): pass      # the film has no picture at a time the manifest names (it ends before it): reported as M3, never a traceback
 
 def audio(path, t0=0.0, dur=None):
     cmd = ["ffmpeg", "-v", "error", "-ss", str(t0)] + (["-t", str(dur)] if dur else []) + ["-i", path, "-vn", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-"]
@@ -56,7 +57,9 @@ def luma_cmd(path, t0, t1): return ["ffmpeg", "-v", "error", "-ss", "%.4f" % max
 def luma_frames(path, t0, t1, fps):
     """every frame in [t0, t1) at 320x180, with the mean and spread of its luma. Holds all of them in memory: short spans only (a few seconds)"""
     r = subprocess.run(luma_cmd(path, t0, t1), capture_output=True, check=True).stdout
-    a = np.frombuffer(r, np.uint8); n = len(a) // (320 * 180); a = a[: n * 320 * 180].reshape(n, -1).astype(np.float32)
+    a = np.frombuffer(r, np.uint8); n = len(a) // (320 * 180)
+    if not n: raise Short(max(0, t0))
+    a = a[: n * 320 * 180].reshape(n, -1).astype(np.float32)
     return a, a.mean(1), a.std(1)
 def luma_levels(path, t0, t1):
     """only the mean and spread of the luma of every frame in [t0, t1): the same numbers as luma_frames, read 64 frames at a time (any length)"""
@@ -298,6 +301,20 @@ def check_loudness(film):
     if abs(I + 14.0) > 1.0: fail("E1", "loudness %.1f LUFS (must be -14 +/- 1)" % I)
     else: note("loudness %.1f LUFS" % I, "E")
 
+def unfilled(m):
+    """M2: a manifest written from a spec nobody has filled in yet (tools/new_film.sh makes one with empty lists). Without the title landings rules A and B cannot even be asked"""
+    if m.get("title_landings"): return False
+    also = [k for k, v in (("opening_cues", m.get("opening_cues")), ("sfx.cues", (m.get("sfx") or {}).get("cues")), ("flags.drawn", (m.get("flags") or {}).get("drawn")), ("desk_shot.printed_names", (m.get("desk_shot") or {}).get("printed_names"))) if not v]
+    fail("M2", "THE SPEC IS NOT FILLED IN: title_landings is empty (the title words and the times they land: \"title\": {\"words\": [...]} in the film's v9_spec.json)%s. Fill in the spec, write the manifest again (tools/first_light/opening_v9/opening_v9.py manifest SPEC.json), then run this again" % ("; also empty: " + ", ".join(also) if also else ""))
+    return True
+
+def short_film(m, film, t):
+    """M3: the film ends before a time its manifest names (a join, a cue, a card)"""
+    try: dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", film], capture_output=True, text=True).stdout.strip().strip(","))
+    except ValueError: dur = t
+    late = ["join '%s' %.2f-%.2f s" % (j["name"], j["from"], j["to"]) for j in m.get("joins", []) if j["to"] > dur] + ["cue '%s' %.2f s" % (c["id"], c["t"]) for c in m.get("opening_cues", []) + m.get("cards", []) if c["t"] > dur] + ["label \"%s\" %.2f s" % (l["text"], l["t"]) for l in m.get("labels", []) if l["t"] > dur]
+    fail("M3", "THE FILM IS SHORTER THAN ITS MANIFEST: %s is %.2f s long and has no picture at %.2f s; past its end the manifest names %s (is this the whole film, and is this its manifest? Only the manifest and the stem were checked)" % (os.path.basename(film), dur, t, "; ".join(late) or "nothing else"))
+
 def main():
     args = [a for a in sys.argv[1:] if not a.startswith("--")]; plan = "--plan" in sys.argv
     if len(args) < 1: sys.exit(__doc__)
@@ -318,9 +335,13 @@ def main():
             film = os.path.join(base, m["film"])
             if not os.path.exists(film): fail("M1", "the film %s does not exist (use --plan to check the manifest and the stem before assembly)" % m["film"]); film = None
         if film is not None and not os.path.exists(film): fail("M1", "no such film: " + film); film = None
-        check_sound(m, base, film); check_joins(m, film); check_words(m, film); check_names(m, base)
-        check_voice(m, base); check_flags(m, base)
-        if film: check_clean_joins(m, film); check_first_visible(m, film); check_labels(m, film); check_steps(m, film); check_colour(film); check_doubled_voice(m, base, film); check_bed(film); check_loudness(film)
+        def checks(film):
+            check_sound(m, base, film); check_joins(m, film); check_words(m, film); check_names(m, base)
+            check_voice(m, base); check_flags(m, base)
+            if film: check_clean_joins(m, film); check_first_visible(m, film); check_labels(m, film); check_steps(m, film); check_colour(film); check_doubled_voice(m, base, film); check_bed(film); check_loudness(film)
+        if not unfilled(m):
+            try: checks(film)
+            except Short as e: del FAILS[:], NOTES[:]; short_film(m, film, e.args[0]); checks(None)      # start again without the film: every failure once
     bad = {f.split()[0][0] for f in FAILS}
     for n in NOTES:
         if NOTE_OF[n] not in bad: print("  ok    " + n)
```
