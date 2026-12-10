# START HERE: Battle 23, George Armstrong Custer (owner 2026-12-05)

You are the session **"Battle 23 Custer"**. Read this whole file first, then every file in section 1 in the order listed, before you write anything.
Where this file conflicts with older rules, THIS FILE WINS.

## 0. The owner's decisions (binding)
- **Pre-approval.** The owner pre-approves EVERYTHING: script, look, renders and packaging.
  - Do not wait for answers. Decide sensibly and log each decision in `custer/OWNER_DECISIONS.md`.
  - Keep going until the film is finished, packaged, on Gofile and merged to main.
- **Deadline:** a finished video within about 24 h of your start.
  - Plan a 12-14 min film. Longstreet came in short at 10:52 of narration, so write about 1,900-2,000 words.
  - No exploratory rounds. At most 3 critic rounds on the full film.
  - If time runs short, ship the best critic-passed version and list the open issues.
- **Topic:** George Armstrong Custer, in the "[General]'s Top 3 Legendary Tactical Moves" format.
- **Why Custer:**
  - He is one of the most famous names in American history, with about 7.5k searches/mo for "george armstrong custer".
  - Everyone knows him for LOSING at Little Bighorn; almost nobody covers the Civil War battles he WON. That is our contradiction (PACKAGING_GUIDE 0c).
  - He fought for the Union in the Civil War, our proven era.
  - No rival "Top 3" video on him has traction (checked 2026-12-05).
- **Moves** (verify each with research; adjust if the sources demand it):
  1. **Gettysburg, East Cavalry Field, 3 Jul 1863.** His Michigan Brigade's charges ("Come on, you Wolverines!") stop Jeb Stuart's cavalry from reaching the Union rear while Pickett's Charge goes in.
  2. **Cedar Creek, 19 Oct 1864** (or Third Winchester, 19 Sep 1864, if the sources make it the cleaner move). His division's counterattack turns the rout into a victory. Keep Sheridan's ride to a supporting beat; Custer is the hero.
  3. **Appomattox Station, 8 Apr 1865.** He captures Lee's supply trains and blocks the road west, so the surrender follows the next day. He received the surrender table / flag of truce (verify).
  - **Ending:** the Little Bighorn, 25 Jun 1876, as the closing twist, short and factual (about 30-45 s). Tell it as the opposite of his three moves: he split his force and attacked without scouting.
    - Be respectful to the Lakota, Cheyenne and Arapaho: they WON; no "massacre" framing and no glorification.
    - No Washita detour. It may get one factual line at most if the story needs it.
- **Sides and colours:**
  - Custer and the Union are BLUE; Confederates are RED.
  - At the Little Bighorn, the 7th Cavalry is BLUE and the Lakota/Cheyenne are RED.
  - Label the sides in THE ARMIES key.
  - Flags of the period by date: the US 34/35-star flag; the Confederate battle flag.
- **Do not copy rival angles:** no "Custer's Last Stand" as the hook or title. The hook is the STAKES of the first move, written fresh (STYLE_LOCK 1a).
- **Weather and time only where the sources confirm it,** e.g. the fog at Cedar Creek at dawn on 19 Oct 1864.

## 1. Read these, in order
1. `CLAUDE.md`: all of it, especially the STYLE W BORROW LOOK LOCK v2 line.
2. **`research/look_lock_stylew/LOCK.md` (THE LOOK).** Watch `research/style_tests/stylew_borrow/stylew_borrow_test_r22_share.mp4`.
   - The look: the copied v6 dive opening, engine gun smoke, auto-aim, the pocket-watch plaque and THE ARMIES key (these replace the black plate and the side key), the wax seals, the ledger, the gold title and the r22 mix.
3. **`longstreet/` (Battle 22) is the pipeline to copy.** It is the first full film in the locked look, delivered 2026-12-02.
   - Read `longstreet/README.md` first: the pipeline commands AND its 7 lessons.
   - Then read `longstreet/OWNER_DECISIONS.md`, `longstreet/critics/full_r*_critic*.md` (do not repeat those defects), `longstreet/script.md` and `longstreet/tools/`.
   - Copy its structure into `custer/`.
4. `research/START_BATTLE_22_LONGSTREET.md`: the previous brief. Every rule in it carries over except the topic.
5. `STYLE_LOCK.md` sections 1a (hook), 1c (on-screen text), 1d (script devices), 2d/2e/2f (Style W living painted map), 2g (the lock).
6. `research/PACKAGING_GUIDE.md` sections 0b and 0c, `research/DATA_RULES.md`, `channel-hit-analysis-brief.md`.
7. `research/runpod/README.md`.

## 2. Style: the locked r22 look, no drift
- **Never tune the look.**
  - Build every scene with `marion/kit/build_scene.py ... --borrow`. `check_look_lock.py` must print LOOK LOCK OK and the lint must pass.
  - Never use `--look-test`, `--paint`, `--cloud3d`, `--smoke-r15` or `--var smoke3d*`. Never use the r13g dive.
- **Opening:** the dive block (`dive_v6copy/films/custer.json`) plus the r22 seam tools. Check the seam frame by frame.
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
  - Unit boxes carry type symbols: cavalry boxes for Custer's brigades, and the kit gun box for artillery.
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
- **Research:** write `custer/research/FACT_NOTES.md` plus geo, then run fact-check agents.
  - Verify every number: Michigan Brigade strength and losses at East Cavalry Field, the Cedar Creek counterattack, the trains captured at Appomattox Station, and the Little Bighorn figures (about 268 US dead is commonly cited; verify).
- **Agents:** max 3 at once. Haiku for file jobs, Sonnet for search/checks/packaging drafts, Opus for scenes and critics.
- **Critics:** two critics on everything, A (look/drift vs r22 + realism) and B (story/sync/sound/readability). Target 8.5 or higher from both.
  - **Critic B quotes the first spoken sentence and passes or fails it on the STAKES TEST** (STYLE_LOCK 1a, owner 2026-12-06: it must name what is
    about to be lost or won; a date, an event or a number alone fails). A failing stakes line blocks a YES.
- **RunPod:**
  - Check the balance first, and never print the key.
  - The balance is about $3.9. **Budget: $2.5 or less for this film.** If the balance would drop below about $1, stop and render locally instead, and say so in the report.
  - Re-render only the changed scenes.
  - ALWAYS terminate pods and verify the list is empty.
- **Disk is tight:** clean up frames and pod outputs as you go.
- **Git:**
  - Work on branch `claude/battle-23-custer` from main. Commit and push as you go.
  - Merge to main at milestones and at the end with a PR via `gh api` REST; gh porcelain doesn't work.
  - Never `pkill -f` a pattern matching your own shell. Ask before deleting the owner's files. Never put the owner's email in external requests.

## 5. Packaging (PACKAGING_GUIDE 0c)
- **Titles:** three of them.
  - A in the locked format: "George Armstrong Custer's Top 3 Legendary Tactical Moves | <subtitle>". The subtitle states a famous result and must NOT give away the thumbnail word.
  - Plus B and C, with vidIQ scores. Check every title for missing spaces.
- **Thumbnail word:** one contradiction word, true and surprising (Custer is known for losing). Do not reuse HE RAN. / HE SNUCK OUT. / HE WON. / HE WAITED.
- **Thumbnails:** A (Back Door) and B (Grand Maneuver), each cleared by 2 harsh critics.
- **Also:** a description with no links, tags, chapters and the PDF guide. Disclose the AI narration and the AI-made images.

## 6. Final report to the owner (plain language)
- A Gofile link with the 1080p master, the 720p preview, the PDF guide and thumbnails A/B.
- The 3 titles with their vidIQ scores, and the thumbnail word.
- The critic scores per round and the drift sheet.
- The RunPod spend and the remaining balance.
- A recommended publish date (space it from Longstreet; never right after a flop).
