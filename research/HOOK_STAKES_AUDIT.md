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
| Custer #23 (Style W borrow) | "In July eighteen sixty-three, while Pickett's Charge hit the Union front at Gettysburg, Lee's cavalry rode around to strike its back, three miles east of the town." | **FAIL**: date + event. Nothing says what could be lost. | "In July eighteen sixty-three, the Union army could be broken at Gettysburg: Pickett's Charge hit its front, Lee's cavalry rode for its back, three miles east of the town." | 11.71 s raw -> 11.05 s at atempo 1.06 (old slot 0-11.03; hook-2 starts 11.63): fits | ABT Pickett's Charge (Lee's all-out assault on the centre = his best chance to win); WP East Cavalry Field (Stuart to the Union rear / Baltimore Pike, to exploit the confusion of the assault); NPS "threaten Meade's rear". [H] coordination debated, so "could", not "would". `custer/research/FACT_NOTES.md` "Hook stakes line" |
| Longstreet #22 (Style W borrow) | "In August eighteen sixty-two, Robert E. Lee split his army in two, right in front of a bigger Union army, and sent half of it around the enemy, to Manassas." | **FAIL**: date + event. The danger is implied ("a bigger Union army") but there is no stake and no deadline. | "In August eighteen sixty-two, Robert E. Lee had to destroy one Union army before another joined it. So he split his army, and sent half of it around the enemy, to Manassas." | 11.88 s raw -> 11.21 s at 1.06 (old slot 0-10.90; hook-2 starts 11.50): fits with the gap cut from 0.60 to 0.29 s. Safer alternative "had to beat" (11.63 -> 10.97 s). | WP Northern Virginia campaign: "Lee saw an opportunity to destroy Pope before returning his attention to McClellan"; "defeat Pope before McClellan's army could arrive to reinforce it". FACTCHECK_A: waiting meant about 2:1 odds. `longstreet/research/FACT_NOTES.md` "Hook stakes line" |
| Washington (3D pipeline) | "In December seventeen seventy-six, the American Revolution was running out of time. On New Year's Eve, most of its beaten army could go home. What was left of it waited behind the Delaware." | **PASS**: the main clause is the stake (the cause running out of time), then a concrete deadline (the enlistments end on New Year's Eve, so the army itself goes), ending on the Delaware. Swap test: the New Year's Eve enlistment deadline belongs only to this story. | none | - | already in `washington/research/FACT_NOTES.md` |
| Andrew Jackson (3D pipeline) | "In the winter of eighteen fourteen, British troops who had burned Washington sailed to take New Orleans, and with it the mouth of the Mississippi, a prize to bargain with at the peace table." | **BORDERLINE**: the stake is in the first sentence (New Orleans, the mouth of the Mississippi, a bargaining prize), so it passes the new STAKES TEST. But the main clause is an event ("troops ... sailed"), and the line ends on "the peace table", not the place, so the number line does not land on New Orleans. Note: FACTCHECK_SCRIPT row 1 had flagged "winter" (the fleet sailed in late November); still in the script. | Optional: "In the winter of eighteen fourteen, British troops who had burned Washington came to take the mouth of the Mississippi, a prize for the peace table, and the city that held it: New Orleans." | about 11.95 s raw (the old line measures 11.84; slot 0.40-12.24, next 12.79): fits at atempo 1.01 | `ajackson/research/FACT_NOTES_neworleans.md` item 7 (NPS HH29 d, WP-BNO): seize the mouth of the Mississippi / New Orleans for bargaining strength |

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
| "destroy one Union army" | - | ~2.6 | NEW: Pope's red boxes (p0-p3) pulse |
| "before another joined it" | - | ~4.8 | NEW: a second red column (McClellan, from Aquia / Alexandria) slides toward Pope. The only new element |
| "split his army" | 2.30 ("split ... in two") | ~6.4 | dive stamp SPLIT IN TWO (3.39-5.36) -> text SPLIT (the words no longer say "in two") at ~6.4, ending before the fall; dive trace JR (3.29-5.46) and `march l0` -> ~6.2; `T_SPLIT` phrase renamed |
| "right in front of" | 5.34 | gone | `T_FRONT` (whoosh at -0.45) re-anchored on "So he split" |
| "sent half of it around" | 7.76 | ~8.0 | `T_SENT`: about the same |
| "the enemy" / "to Manassas" | ~9.4 / 10.07 | ~9.7 / ~10.2 | Union boxes + MANASSAS carved label: about the same |
| THE ARMIES sub "the bigger army" | - | - | the words no longer say "bigger"; change the sub to "Pope's army" (or keep it as the legend label; owner's call) |

So both dive films need a re-render (JSON times only, same map, camera, landing and grade), plus hook-a, plus a new opening seam and splice.
Exact onsets are re-measured on the voice-A audio before the build.

## Phase 2 cost and effort estimate

- Custer and Longstreet: re-voice hook-1 only (Kokoro am_michael -> `tts/convert_voice.py` voice A, fitted into the slot); rebuild hook-a with
  `--borrow`; re-time the dive JSON; render the dive (9.2 s) and hook-a (~24 s) per film on one pod, WORKERS=1, A5000-class community
  ($0.16-0.27/h). Then the opening seam + splice, re-assembly (audio-only where possible), gate `--mp4`, sound lock, v2 + 720p, Gofile.
  Estimate: about 1.5-2.5 pod-hours in all = **about $0.30-0.60** (cap $0.80). About 3-4 h of agent time.
- Andrew Jackson (only if the owner wants the optional line; not in this task): re-voice S01 paragraph 1 in the owner clone
  (`narrate.py am_michael 1.0 S01`, convert, `splice_section.py S01`), re-time the S01 word cues (WASHINGTON BURNED, the Mississippi glow,
  the NEW ORLEANS label, now at the end), and re-render S01 (~60 s, 3D Vicksburg engine) on RunPod. About **$0.15-0.25** and 2-3 h.
- Washington: no change.
