# START HERE: Battle 22, James Longstreet (owner 2026-12-01)

You are the session **"Battle 22 Longstreet"**. Read this whole file first, then the files in section 1, in that order, before you write anything.
Where this file conflicts with older rules, THIS FILE WINS.

## 0. The owner's decisions (binding)
- **Pre-approval.** The owner pre-approves EVERYTHING ("give it my approval for everything"): script, look, renders, packaging.
  - Do not wait for answers. Make sensible decisions and log each one in `longstreet/OWNER_DECISIONS.md`.
  - Keep going until the film is finished, packaged, uploaded to Gofile and merged to main.
- **Deadline: the owner wants a DONE video by tomorrow.** Deliver within about 24 h of your start.
  - Plan a ~12-14 min film. No exploratory rounds.
  - At most 3 critic rounds on the full film.
  - If time runs short, ship the best critic-passed version and list the open issues. Do not miss the deadline.
- **Topic:** James Longstreet, in the "[General]'s Top 3 Legendary Tactical Moves" format.
- **Why Longstreet:**
  - He was #3 in `research/study/10_next_commander_2026-11-23.md`; #1 Jackson and #2 Washington are done.
  - The Civil War is our proven era (Thomas 140k views).
  - "james longstreet" gets about 4.4k searches/mo; Gettysburg gets about 45k/mo and is hot right now (a Nov 2026 Gettysburg video reached 266k on a 3k-sub channel).
- **Moves** (verify each with research):
  1. Second Manassas, 29-30 Aug 1862. He waits a day, then the counterattack of about 25,000 men smashes Pope's flank.
  2. Chickamauga, 20 Sep 1863. His column hits the gap opened by a misread order. This is the same moment as our Thomas video, from the other side; do not contradict that film's facts.
  3. The Wilderness, 6 May 1864. The flank attack along the unfinished railroad cut rolls up Hancock, then Longstreet is shot by his own men. That is the cliffhanger.
  - Fredericksburg (Marye's Heights, Dec 1862) is allowed as the set-up for his "defence first" idea.
  - Gettysburg is NOT a move. Use it as one short beat at most: his warning to Lee, never the hook.
- **Do NOT copy the copycat angle.**
  - Footprints in History, "He Warned Lee at Gettysburg. The South Blamed Him Anyway | Longstreet's Top 3 Tactical Moves" (17 Nov 2026, ~1.2k views) used Second Manassas, Chickamauga and the Wilderness, with the Gettysburg-blame hook.
  - Never use "warned Lee", "blamed him" or "Lee's Old War Horse" as the title or hook.
  - Our difference: the hook is the STAKES of THIS story, written fresh (STYLE_LOCK 1a), plus the locked Style W borrow look.
- **Sides:**
  - Confederates (Longstreet's side) are BLUE in our maps (the hero is always blue).
  - The Union is RED.
  - Flags of the period:
    - Confederate: the Second Manassas-era battle flag / First National as appropriate to each date.
    - Union: the 34/35-star US flag by date.
  - Put the side names in THE ARMIES key, so the colour swap is clear.
- **Politics:** keep to the military story. No Lost Cause framing and no politics detour. One human line is fine (e.g. after the war he was shunned by former comrades). Nothing that glorifies the Confederacy's cause.
- **Weather and time** only where the sources confirm them, e.g. the Wilderness smoke and woods fires on 6 May.

## 1. Read these, in order (all of them, before writing)
1. `CLAUDE.md`: all of it, especially the STYLE W BORROW LOOK LOCK v2 line.
2. **`research/look_lock_stylew/LOCK.md` (THE LOOK).** It is the locked look for this film: the copied v6 dive opening, the engine gun smoke, auto-aim, the pocket-watch plaque, THE ARMIES key, the wax-seal timeline, the ledger, the gold title, and the r22 sound mix.
   - Watch `research/style_tests/stylew_borrow/stylew_borrow_test_r22_share.mp4`. Your film must look like it.
   - The pocket-watch plaque and THE ARMIES key REPLACE the black date plate and the top-right side key in this film (owner's choice).
3. `STYLE_LOCK.md` sections 1a (hook), 1c (on-screen text), 1d (script devices), 2d/2e/2f (Style W living painted map), 2g (the borrow lock).
4. **The pipeline to copy is Francis Marion #18** (`marion/`): a full Style W film. Copy its project structure, tools, kit, script format, narration, assembly, archive and packaging steps into `longstreet/`, and build every scene with `marion/kit/build_scene.py ... --borrow`.
   - Read `marion/PLAN.md`, `marion/MAP_BRIEF.md`, `marion/script.md` and `marion/tools/`.
5. `research/style_tests/stylew_borrow/NOTES.md`: sections r20-r22 (how the borrow scenes are built; the dive block and the seam tools; the dark-frame lesson).
6. `research/PACKAGING_GUIDE.md` sections 0b and 0c, `research/DATA_RULES.md`, `channel-hit-analysis-brief.md`.
7. `research/runpod/README.md` (the GPU render recipe) and `vicksburg/tools/render_pod_bw.sh`.
8. `HANDOVER.md` section 0a (git) and the lessons.

## 2. STYLE: the locked r22 look, no drift (the owner's main worry)
- **Never tune the look.** Scenes pass content only: maps, places, units, times, targets.
  - Every build runs `check_look_lock.py` through `build_scene.py --borrow`. It must print LOOK LOCK OK, and the lint must pass.
  - Never use `--look-test`, `--paint`, `--cloud3d`, `--smoke-r15` or `--var smoke3d*`. Never use the r13g dive.
- **The opening is the dive block.** Write `dive_v6copy/films/longstreet.json` (maps, target, times, plaque, pins) and use the r22 seam tools.
  - LOCK.md lists the block's limits: the swap should sit near 7 s, and `landKey` / `gradeMatch` are measured inputs.
  - This is the block's first real film: check the seam frame by frame.
- **Gun smoke and aim:** use `BW.musketVolley` / `BW.musketShot` / `BW.cannon` with targets. Auto-aim is the default, so each unit fires at its enemy.
- **Render gate:** run `check_look_lock.py --mp4 <render>` on EVERY render (dark frames, flash sync, golden compare).
  - Dark render-fault frames happened on some pods. Render with WORKERS=2 on an A5000/A4000.
  - Exclude the RTX A4500, RTX 3090 and RTX 4000 Ada.
- **Pilot first (LOCK.md):** before the full render, render a ~60 s pilot with the dive, one volley and one cannon. Run the gate and both critics against r22. Only then render the full film.
- **Drift check after every round:** put 6 stills of your film next to the matching r22 stills on one sheet. Critic A must confirm they match. Any difference is a defect.
- **Content rules that still apply:**
  - Nothing appears on screen before it is said.
  - The hook states the stakes first.
  - Something new every 2-4 s.
  - Move 1 by about 1:30.
  - Generals appear as banners on poles.
  - Unit boxes with type symbols; no idle units in action shots; no blocks crossing each other.
  - Territory hatching only when ground changes hands.
  - Every move ends on a result card plus a method card.
  - The Netflix archive block at each move end.

## 3. Sound and voice
- **Voice:** voice A (Kokoro am_michael converted with `tts/convert_voice.py`), exactly as Marion and Washington.
- **Mix:** the r22/r14j mix from the lock.
  - The 3D-film gun (cand1_hit), the boom (cand2_hit) and the fire. The Jackson flintlock set, one shot per visible flash, about 8 dB under the cannon, tails ducked under the voice.
  - The distant-warfare bed only in battle windows. -14 LUFS, true peak ≤ -1.5 dBTP.
  - `make_test_audio.py` is wired to the test windows. Generalize it for the film with EXACTLY these values, then run the gate's audio check.
- Run `tools/check_sound_lock.py` on every build.
- Backlog note (do not apply): if a narrated word lands on a cannon shot, the limiter dips the voice. Avoid placing words on cannon shots.

## 4. Production (lean)
- **Research:** `longstreet/research/FACT_NOTES.md`, plus geo data, plus fact-check agents.
  - Verify every number: the troops at Second Manassas, the gap at Chickamauga, the Wilderness flank and his wounding, and the casualties.
- **Agents:** max 3 at once. Haiku for file jobs, Sonnet for search/checks/packaging drafts, Opus for scenes and critics.
- **Two critics on everything:**
  - Critic A: look and drift vs r22, plus realism and cool.
  - Critic B: story, sync, sound and readability, including the phone view.
  - Target ≥ 8.5 from both, with at most 3 full-film rounds.
- **RunPod:**
  - Check the balance FIRST with the GraphQL `myself { clientBalance pods { id } }` query, using `$RUNPOD_API_KEY`. Never print the key.
  - The balance is about $6.1. **Budget ≤ $3 for this film.**
  - Re-render only the changed scenes.
  - ALWAYS terminate pods and verify the pod list is empty.
  - Keep a watcher alive while pods run.
- **Disk is tight** (about 1 GB). Clean up frames and pod outputs as you go.
- **Git:**
  - Branch `claude/battle-22-longstreet` from main. Commit and push as you go.
  - At milestones and at the end, open a PR into main and merge it using `gh api` REST (gh porcelain does not work).
  - Never commit Grand Maneuver frames, and never bypass YouTube's bot check.
  - Never `pkill -f` a pattern that matches your own shell.
  - Ask before deleting the owner's files.
  - Never put the owner's email in external requests.

## 5. Packaging (PACKAGING_GUIDE 0c)
- 3 titles: A in the locked format "James Longstreet's Top 3 Legendary Tactical Moves | <subtitle>", plus B and C. Get vidIQ scores, and check every title for missing spaces.
- One contradiction word, true and surprising, that does not reuse HE RAN. / HE SNUCK OUT. / HE WON.
- Thumbnails A (Back Door) and B (Grand Maneuver), cleared by 2 harsh critics.
- Description (no links), tags, chapters, and a PDF publishing guide.
- Disclose the AI narration and AI-made thumbnails, as before.

## 6. Deliverables (plain-language final report to the owner)
- A Gofile link with the 1080p master, the 720p preview, the PDF guide and thumbnails A and B.
- The 3 titles with their vidIQ scores, and the thumbnail word.
- The critics' final scores and the drift sheet vs r22.
- The RunPod spend and the remaining balance.
- A recommended publish date (Civil War, after the Washington/Jackson releases; never right after a flop).
