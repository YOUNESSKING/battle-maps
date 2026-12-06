# Hook stakes audit (owner 2026-12-06: "the hooks of our last films have NO STAKES")

Rule: STYLE_LOCK 1a: the first 1-2 spoken sentences give the STAKES of THIS story (what was about to be lost or won), true and sourced,
written fresh (swap test), ending on the place name so the number lands there. Judged strictly. A date lead-in is allowed when the main
clause is the stake: the locked Greene example is "In the summer of seventeen eighty, the American Revolution was dying in the South."
A sentence that is only a date + an event fails.

Durations are MEASURED (plain Kokoro am_michael, speed 1.0 = the films' base before the voice-A conversion, which keeps the timing).
Fit = duration / atempo 1.06 (README lesson 6) against the old slot and the next paragraph's start.

## Audit table

| Film | Current first line(s) | Verdict | Proposed new line | Measured fit | Source (logged in FACT_NOTES) |
|---|---|---|---|---|---|
| Custer #23 (Style W borrow) | "In July eighteen sixty-three, while Pickett's Charge hit the Union front at Gettysburg, Lee's cavalry rode around to strike its back, three miles east of the town." | **FAIL**: date + event. Nothing says what could be lost. | "In July eighteen sixty-three, the Union army could be broken at Gettysburg: Pickett's Charge hit its front, Lee's cavalry rode for its back, three miles east of the town." | 11.71 s raw -> 11.05 s at atempo 1.06 (old slot 0-11.03; hook-2 starts 11.63): fits. **Deviation, on purpose:** it ends on "three miles east of the town", not on a proper place name (East Cavalry Field was not a name in 1863). Kept because hook-2 ("It never got there") and the THREE MILES EAST stamp depend on it. "...rode for its back, along the Hanover Road" (11.50 s) was measured but is NOT true: Stuart came by the York Pike to Cress Ridge; the Union cavalry held the Hanover Road. | ABT Pickett's Charge (Lee's all-out assault on the centre = his best chance to win); WP East Cavalry Field (Stuart to the Union rear / Baltimore Pike, to exploit the confusion of the assault); NPS "threaten Meade's rear". [H] coordination debated, so "could", not "would". `custer/research/FACT_NOTES.md` "Hook stakes line" |
| Longstreet #22 (Style W borrow) | "In August eighteen sixty-two, Robert E. Lee split his army in two, right in front of a bigger Union army, and sent half of it around the enemy, to Manassas." | **FAIL**: date + event. The danger is implied ("a bigger Union army") but there is no stake and no deadline. | "In August eighteen sixty-two, Robert E. Lee had to beat one Union army before another joined it. So he split his army, and sent half of it around the enemy, to Manassas." (alternative: "had to destroy", stronger but goes beyond the source, see FACT_NOTES) | "beat": 11.63 s raw -> 10.97 s at 1.06 (old slot 0-10.90; hook-2 starts 11.50): fits. "destroy": 11.88 -> 11.21 s (gap to hook-2 cut from 0.60 to 0.29 s). | WP Northern Virginia campaign: "Lee saw an opportunity to destroy Pope before returning his attention to McClellan"; "defeat Pope before McClellan's army could arrive to reinforce it". FACTCHECK_A: waiting meant about 2:1 odds. `longstreet/research/FACT_NOTES.md` "Hook stakes line" |
| Washington (3D pipeline) | "In December seventeen seventy-six, the American Revolution was running out of time. On New Year's Eve, most of its beaten army could go home. What was left of it waited behind the Delaware." | **PASS**: the main clause is the stake (the cause running out of time), then a concrete deadline (the enlistments end on New Year's Eve, so the army itself goes), ending on the Delaware. Swap test: the New Year's Eve enlistment deadline belongs only to this story. | none | - | already in `washington/research/FACT_NOTES.md` |
| Andrew Jackson (3D pipeline) | "In the winter of eighteen fourteen, British troops who had burned Washington sailed to take New Orleans, and with it the mouth of the Mississippi, a prize to bargain with at the peace table." | **BORDERLINE**: the stake is in the first sentence (New Orleans, the mouth of the Mississippi, a bargaining prize), so it passes the new STAKES TEST. But the main clause is an event ("troops ... sailed"), and the line ends on "the peace table", not the place, so the number line does not land on New Orleans. Note: FACTCHECK_SCRIPT row 1 had flagged "winter" (the fleet sailed in late November); still in the script. | Optional: "In December eighteen fourteen, British troops who had burned Washington came to take the mouth of the Mississippi, a prize for the peace table, and the city that held it: New Orleans." ("December" also clears the FACTCHECK row-1 "winter" flag: the army landed via Lake Borgne in December) | 11.75 s raw (the old line measures 11.84; slot 0.40-12.24, next 12.79): fits with no atempo | `ajackson/research/FACT_NOTES_neworleans.md` item 7 (NPS HH29 d, WP-BNO): seize the mouth of the Mississippi / New Orleans for bargaining strength |

Swap test: neither new line exists in any other film's hook (grep of every `*/script.md` hook, 2026-12-06). Custer's needs Pickett's front
+ the cavalry at the back; Longstreet's is "destroy one army before the other joins" + the split.

Kept on purpose: both new lines keep what hook-2 refers back to. Custer hook-2 opens "It never got there" (= the cavalry's goal, "its back").
Longstreet hook-2 opens "Then the other half" (= "sent half of it"). The year stays first, so the plaque still lands on a spoken year in the
first second, and the first stamp is unchanged.

## What moves in phase 2 (Custer + Longstreet)

Approximate word onsets in the new lines, after atempo 1.06 (measured on prefixes):

| Custer cue | old | new | What it drives |
|---|---|---|---|
| "eighteen sixty-three" | 0.73 | ~0.7 | plaque JULY 1863 at 1.36 (dive `plaque.t` + hook-a): unchanged |
| "the Union army could be broken" | - | ~1.9 | NEW: the blue fish-hook boxes (u0-u2, already on screen) pulse once. The only visual the new words need |
| "Gettysburg" | ~5.0 | ~4.2 | none |
| "Pickett's Charge" | 2.43 | ~4.9 | dive pin 6 drop `t0` 2.62 + stamp PICKETT'S CHARGE (2.62-4.9) -> ~4.9 / ~6.9; hook-a `pk` unit + `B.move` |
| "Lee's cavalry rode for its back" | 6.07 ("rode around") | ~6.9 | `at(H1,"Lee's cavalry rode around")` phrase renamed; dive trace RIDE (5.4-5.85) -> ~6.6-7.0 (into the fall that starts at 5.6) |
| "three miles east of the town" | 9.13 | ~9.0 | `T_EAST` (max with 9.13): unchanged; landing 8.4 still before it |

| Longstreet cue | old | new | What it drives |
|---|---|---|---|
| "eighteen sixty-two" | ~0.3 | ~0.3 | plaque 1862 at 0.33 / hit at 0.6: unchanged |
| "beat one Union army" | - | ~2.6 | NEW: Pope's red boxes (p0-p3) pulse |
| "before another joined it" | - | ~4.8 | NEW: a second red column (McClellan, from Aquia / Alexandria) slides toward Pope. The only new element |
| "split his army" | 2.30 ("split ... in two") | ~6.4 | dive stamp SPLIT IN TWO (3.39-5.36), dive trace JR (3.29-5.46) and `march l0`: the words now fall INSIDE the dive's fall (5.6-7.0, swap SW 7.0). See "The Longstreet split problem" below. `T_SPLIT` phrase renamed |
| "right in front of" | 5.34 | gone | `T_FRONT` (whoosh at -0.45) re-anchored on "So he split" |
| "sent half of it around" | 7.76 | ~8.0 | `T_SENT`: about the same |
| "the enemy" / "to Manassas" | ~9.4 / 10.07 | ~9.7 / ~10.2 | Union boxes + MANASSAS carved label: about the same |
| THE ARMIES sub "the bigger army" | - | - | the words no longer say "bigger"; change the sub to "Pope's army" (or keep it as the legend label; owner's call) |

Other scenes anchored on hook-1 phrases: none (grep of both films' scenes-src, archive_inserts and dive: only hook-a.js, plus an old
Longstreet test scene `test-ha16.js` that is not in the film).

Both dive films need a re-render: same map, camera path, landing and grade; pin / stamp / trace times change. Exact onsets are re-measured
on the voice-A audio before the build.

### The Longstreet split problem (owner decision needed)
The stake now takes the first ~6 s, so "split his army" (~6.4 s) lands mid-fall, ~0.6 s before the swap. The old 2 s SPLIT IN TWO stamp at
3.4-5.4 s cannot stay on its words. The landing cannot move much later either, because it must come before "to Manassas" (~10.2 s). Options:
- **(a) recommended:** no split stamp. The plaque stays the first-second stamp. On "before another joined it" a red second column
  (McClellan, from Aquia / Alexandria) slides toward Pope's boxes (motion, no text: no stamp for words that are not spoken). The split is
  shown as MOTION in the fall: the blue column peels away round Pope, with the JR trace drawn ~5.9-6.9 s. After the landing, Jackson's
  column marches in to the railroad as it does now.
- **(b)** keep a short SPLIT stamp (~6.4-7.0) during the fall (readable for ~0.6 s only, then the white-out), the march carried after the landing.
- **(c)** shorten the stake to fit the split back before the fall: not possible inside the slot without losing the stake or the split.

Custer is milder: "Lee's cavalry rode for its back" (~6.9 s) sits on the swap; the RIDE trace moves to ~6.6-7.0 and the red arrow after the
landing (on "three miles east of the town", unchanged) still carries the idea. The PICKETT'S CHARGE stamp moves from 2.62 to ~4.9 and must
leave by the fall (~5.6): about 0.7 s on screen, or it ends at the swap (owner's call; the pulse on the blue boxes at ~1.9 s fills the gap).

## Phase 2 cost and effort estimate

- Custer and Longstreet: re-voice hook-1 only (Kokoro am_michael -> `tts/convert_voice.py` voice A, fitted into the slot); rebuild hook-a with
  `--borrow`; re-time the dive JSON; render the dive (9.2 s) and hook-a (~24 s) per film on one pod, WORKERS=1, A5000-class community
  ($0.16-0.27/h). Then the opening seam + splice, re-assembly (audio-only where possible), gate `--mp4`, sound lock, v2 + 720p, Gofile.
  Estimate: about 1.5-2.5 pod-hours in all = **about $0.30-0.60** (cap $0.80). About 3-4 h of agent time.
- Andrew Jackson (only if the owner wants the optional line; not in this task): re-voice S01 paragraph 1 in the owner clone
  (`narrate.py am_michael 1.0 S01`, convert, `splice_section.py S01`), re-time the S01 word cues (WASHINGTON BURNED, the Mississippi glow,
  the NEW ORLEANS label, now at the end), and re-render S01 (~60 s, 3D Vicksburg engine) on RunPod. About **$0.15-0.25** and 2-3 h.
- Washington: no change.

## Phase 2 status (2026-12-06, after the coordinator's go)

Owner decisions: Longstreet "beat"; split = (a) motion in the fall, no stamp; THE ARMIES Union sub = "Pope's army"; Custer keeps "three
miles east of the town", the PICKETT'S CHARGE stamp may end at the swap; Jackson left as an optional offer.

Done (committed, UNBUILT and UNRENDERED): script.md + audio/timing.json (new hook-1 text, cue tags, ends 11.05 / 10.98 s), hook-a.js
(phrases renamed so no `at()` goes stale; Longstreet's split anchored on the pause, whoosh kept at its old time, THE ARMIES "Pope's army"),
the dive film files (Custer: Pickett pin + stamp at 5.32 s, stamp to the swap; Longstreet: SPLIT IN TWO removed, JR trace 6.10-6.8 s);
lint-dive ok. Voice: Kokoro + voice A made and checked (same length as the slot; regenerated in minutes, `*.wav` is git-ignored).

MEASURED onsets of the new voice (voice.wav pauses; worse than the estimates above):
- Custer: "In July eighteen sixty-three," 0-1.92 | "the Union army could be broken at Gettysburg:" 2.26-4.73 | "Pickett's Charge hit its
  front," 5.29-6.86 | "Lee's cavalry rode for its back," 7.18-8.98 | "three miles east of the town." 9.33-10.87. "Lee's cavalry" now
  starts AFTER the swap (7.0): the dive's red cavalry pins 14-16 + RIDE trace (5.4-6.45 s) show the ride ~1.5 s before its words.
- Longstreet: "In August eighteen sixty-two," 0-1.74 | "Robert E. Lee had to beat one Union army before another joined it." 2.13-6.06 |
  "So he split his army," 6.70-7.83 | "and sent half of it around the enemy," 7.95-9.72 | "to Manassas." 10.03-10.92. Only ~0.3 s of the
  fall is left after "So he split": the split motion was moved into the pause (6.10 s) before it.

BLOCKED (no RunPod spent):
1. The 1080p masters (Gofile Qy8Hb5Aj, RftUOY2d) could not be downloaded: the session's permission classifier denied it. Without them
   there is nothing to splice the new opening into (and no audio to patch: the films' stems are not in this container).
2. The 2D hook-a scene cannot be built: its baked inputs are git-ignored and not in this container (Custer: custer/assets gwide/gettys
   `_m*` jpgs incl. gettys_m2_close, and the `_water/_land/_swamp` masks; Longstreet: the nva + manassas masks). A re-bake from DEM / OSM
   is not guaranteed to match the shipped maps. The dive renders themselves are not blocked (make_assets reads marion/assets).
3. The Gofile upload will also need the user's explicit OK in this mode (HANDOVER).
TO DO before render: Longstreet's second red column on "before another joined it" (~4.6 s, dive pins); Custer's blue-box pulse on "the
Union army could be broken" (optional).
