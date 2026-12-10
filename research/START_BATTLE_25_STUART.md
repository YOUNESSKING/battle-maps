# START HERE: Battle 25, J.E.B. Stuart (owner 2026-12-10)

You are the session **"Battle 25 Stuart"**. Read this whole file first, then every file in section 1 in the order listed, before you write anything.
Where this file conflicts with older rules, THIS FILE WINS.

## 0. The owner's decisions (binding)
- **Pre-approval.** The owner pre-approves EVERYTHING ("I'm very busy and I want it approved. I want it ready."): script, look, renders and packaging.
  - Do not wait for answers. Decide sensibly and log each decision in `stuart/OWNER_DECISIONS.md`.
  - Keep going until the film is finished, packaged, on Gofile and merged to main.
- **Deadline:** a finished video within about 24 h of your start.
  - Plan a 12-14 min film, about 1,900-2,000 words.
  - No exploratory rounds. At most 3 critic rounds on the full film.
  - If time runs short, ship the best critic-passed version and list the open issues.
- **Topic:** James Ewell Brown "Jeb" Stuart, in the "[General]'s Top 3 Legendary Tactical Moves" format.
- **Why Stuart (checked 2026-12-10):**
  - vidIQ: "jeb stuart" about 12.7k searches/mo, a stronger name than Wayne or Longstreet.
  - Live demand: a Gettysburg short about Confederate intelligence got 310k views (Sep 2026, 2.5k-sub channel); "He Rode Around An Entire Army | Jeb Stuart" got 19k as a short.
  - No "Top 3 Tactical Moves" video on him exists. The Civil War is our proven era.
  - Everyone knows him for being ABSENT at Gettysburg; few know the moves that made him famous. That is our contradiction (PACKAGING_GUIDE 0c).
- **Moves** (verify each with research; adjust if the sources demand it):
  1. **The Ride Around McClellan, 12-15 Jun 1862.** About 1,200 troopers scout McClellan's right flank, then keep going all the way around his army; the intelligence sets up Lee's Seven Days.
  2. **Catlett's Station, 22-23 Aug 1862** (Pope's headquarters raided in a night storm, his dispatch book and coat taken, revealing Pope's plans before Second Manassas) OR **Chancellorsville, 3 May 1863** (Stuart takes over Jackson's wounded corps overnight, seizes Hazel Grove for the guns and reunites Lee's army). Pick the cleaner tactical move from the sources; Chancellorsville is the stronger default.
  3. **Brandy Station, 9 Jun 1863** (surprised at dawn by the largest cavalry attack of the war, he holds Fleetwood Hill) or another move the sources make cleaner.
  - **Ending:** Gettysburg (his late arrival, short and balanced; historians still argue) and Yellow Tavern, 11 May 1864, where he was mortally wounded. About 30-45 s, factual.
  - **Do not contradict our Custer #23 film** (`custer/`, East Cavalry Field 3 Jul 1863): reuse its facts if Gettysburg appears.
- **Sides and colours:**
  - Stuart and the Confederates are BLUE (the hero is always blue, as in Longstreet #22); the Union is RED.
  - Put the side names in THE ARMIES key so the colour swap is clear.
  - Flags of the period by date: the Confederate battle flag / First National as appropriate; the 34/35-star US flag.
- **Politics:** keep to the military story. No Lost Cause framing, no glorifying the Confederacy's cause, no "cavalier" romance. One human line is fine.
- **Do not copy rival angles:** never use "He Rode Around an Entire Army" as the title, and never use the Gettysburg blame as the hook.
- **The hook is the STAKES of move 1, written fresh (STYLE_LOCK 1a STAKES TEST):** the first spoken sentence names what is about to be lost or won (e.g. McClellan's 100,000 men within sight of Richmond, and Lee not knowing where to strike). A date, an event or a number alone FAILS.
- **Weather and time only where the sources confirm them** (e.g. the night storm at Catlett's Station, moonlight at Chancellorsville).

## 1. Read these, in order
1. `CLAUDE.md`: all of it, especially the STYLE W BORROW LOOK LOCK v2 line.
2. **`research/look_lock_stylew/LOCK.md` (THE LOOK).** Watch `research/style_tests/stylew_borrow/stylew_borrow_test_r22_share.mp4`.
   - The look: the copied v6 dive opening, engine gun smoke, auto-aim, the pocket-watch plaque and THE ARMIES key (these replace the black plate and the side key), the wax seals, the ledger, the gold title and the r22 mix.
3. **`longstreet/` (Battle 22) is the pipeline to copy; `wayne/` (Battle 24) is the newest film with it, and `custer/` (Battle 23) has the Civil War cavalry, flags and Gettysburg geo.** Read `wayne/README.md` and its OWNER_DECISIONS for the latest lessons.
   - Longstreet is the first full film in the locked look, delivered 2026-12-02.
   - Read `longstreet/README.md` first: the pipeline commands AND its 7 lessons.
   - Then read `longstreet/OWNER_DECISIONS.md`, `longstreet/critics/full_r*_critic*.md` (do not repeat those defects), `longstreet/script.md` and `longstreet/tools/`.
   - Copy its structure into `stuart/`.
4. `research/START_BATTLE_24_WAYNE.md` and `research/HOOK_STAKES_AUDIT.md`: the previous brief and the stakes audit. Every rule in it carries over except the topic.
5. `STYLE_LOCK.md` sections 1a (hook), 1c (on-screen text), 1d (script devices), 2d/2e/2f (Style W living painted map), 2g (the lock).
6. `research/PACKAGING_GUIDE.md` sections 0b and 0c, `research/DATA_RULES.md`, `channel-hit-analysis-brief.md`.
7. `research/runpod/README.md`.

## 2. Style: the locked r22 look, no drift
- **Never tune the look.**
  - Build every scene with `marion/kit/build_scene.py ... --borrow`. `check_look_lock.py` must print LOOK LOCK OK and the lint must pass.
  - Never use `--look-test`, `--paint`, `--cloud3d`, `--smoke-r15` or `--var smoke3d*`. Never use the r13g dive.
- **Opening:** the dive block (`dive_v6copy/films/stuart.json`) plus the r22 seam tools. Check the seam frame by frame.
- **Gun smoke:**
  - Use `BW.musketVolley` / `BW.musketShot` / `BW.cannon` with targets (auto-aim).
  - Spread each volley's shots along the whole front of the firing boxes, about 28 shots per 300 screen px, as in r22 m3f. This was Longstreet's pilot-1 smoke bug.
  - Cavalry charges are boxes moving with dust; carbine and pistol fire uses the musket shot calls.
- **Pilot first:** a ~60 s window with the dive, one volley and one cannon. Run the gate, then both critics against r22, then the full render.
- **Gate every render with `check_look_lock.py --mp4`:** dark frames, flash sync and golden compare.
- **Drift sheet against r22 every round.**
- **Longstreet's lessons (mandatory):**
  - Render with WORKERS=1; WORKERS=2 drew black ovals on bad pod hosts. Scan every returned scene for dark frames at once.
  - Exclude the RTX A4500, 3090 and 4000 Ada.
  - Assembly must be frame-exact, with each paragraph cut at round(start*30). Encode at crf 17 so the flashes survive.
  - Rebuild every scene after any re-voice and diff `timing.js`.
  - Night LIGHT tweens need a start value.
  - A re-voiced paragraph must fit its old slot.
- **Content rules:**
  - Nothing appears on screen before it is said. The hook states the stakes first. Something new every 2-4 s. Move 1 by about 1:30.
  - Generals appear as banners on poles.
  - Unit boxes carry type symbols: cavalry boxes for Stuart's brigades, and the kit gun box for the horse artillery (Pelham), and the kit gun box for artillery.
  - No idle units in action shots; no blocks crossing each other.
  - Territory hatching only when ground changes hands.
  - Every move ends on a result card plus a method card, followed by the Netflix archive block.
- **Open Longstreet backlog items to AVOID repeating:**
  - Keep the woods style consistent between the hook and the moves (use one bake style per region).
  - Give flag pins start times, so none show from frame 0 of the dive.
  - Check that hook wording matches the move dates.

## 3. Sound and voice
- **Voice:** voice A (Kokoro am_michael converted with `tts/convert_voice.py`).
- **Mix:** the r22 mix from the lock, at -14 LUFS and true peak ≤ -1.5 dBTP.
  - Cannon: the 3D gun, boom and fire.
  - Small arms: the flintlock set (it serves for the carbine and musket shots), one per visible flash.
  - Use Longstreet's generalized film audio tool.
- Run `tools/check_sound_lock.py` on every build.
- Avoid placing narrated words on cannon shots (the limiter dips the voice).

## 4. Production
- **Research:** write `stuart/research/FACT_NOTES.md` plus geo, then run fact-check agents.
  - Verify every number: the Ride's strength, distance, prisoners and losses (one man killed, Capt. Latané), the Chancellorsville / Catlett's numbers, Brandy Station strengths and losses, and the Yellow Tavern date and wound.
- **Agents:** max 3 at once. Haiku for file jobs, Sonnet for search/checks/packaging drafts, Opus for scenes and critics.
- **Critics:** two critics on everything, A (look/drift vs r22 + realism) and B (story/sync/sound/readability). Target 8.5 or higher from both.
  - **Critic B quotes the first spoken sentence and passes or fails it on the STAKES TEST** (STYLE_LOCK 1a, owner 2026-12-06: it must name what is
    about to be lost or won; a date, an event or a number alone fails). A failing stakes line blocks a YES.
- **RunPod:**
  - Check the balance first, and never print the key.
  - The balance is about $1.38. **Budget: $1.0 or less for this film** (Wayne used $1.06). If the balance would drop below about $0.3, stop and render the rest locally instead, and say so in the report (the owner may top up).
  - Re-render only the changed scenes.
  - ALWAYS terminate pods and verify the list is empty.
- **Disk is tight:** clean up frames and pod outputs as you go.
- **Git:**
  - Work on branch `claude/battle-25-stuart` from main. Commit and push as you go.
  - Merge to main at milestones and at the end with a PR via `gh api` REST; gh porcelain doesn't work.
  - Never `pkill -f` a pattern matching your own shell. Ask before deleting the owner's files. Never put the owner's email in external requests.

## 5. Packaging (PACKAGING_GUIDE 0c)
- **Titles:** three of them.
  - A in the locked format: "Jeb Stuart's Top 3 Legendary Tactical Moves | <subtitle>". The subtitle states a famous result and must NOT give away the thumbnail word.
  - Plus B and C, with vidIQ scores. Check every title for missing spaces.
- **Thumbnail word:** one contradiction word, true and surprising (Stuart is known for being missing at Gettysburg). Do not reuse HE RAN. / HE SNUCK OUT. / HE WON. / HE WAITED. / HE CORNERED LEE. / HE PLANNED.
- **Thumbnails:** A (Back Door) and B (Grand Maneuver), each cleared by 2 harsh critics.
- **Also:** a description with no links, tags, chapters and the PDF guide. Disclose the AI narration and the AI-made images.

## 6. Final report to the owner (plain language)
- A Gofile link with the 1080p master, the 720p preview, the PDF guide and thumbnails A/B.
- The 3 titles with their vidIQ scores, and the thumbnail word.
- The critic scores per round and the drift sheet.
- The RunPod spend and the remaining balance.
- A recommended publish date (space it from Longstreet, Custer and Wayne; never right after a flop).
