# START HERE: Battle 26, Winfield Scott Hancock (owner 2026-12-18)

You are the session **"Battle 26 Hancock"**. Read this whole file first, then every file in section 1 in the order listed, before you write anything.
Where this file conflicts with older rules, THIS FILE WINS.

## 0. The owner's decisions (binding)
- **Pre-approval.** The owner pre-approves EVERYTHING ("start creating, control the quality, and give it all the approval. I want a ready video."): script, look, renders and packaging.
  - Do not wait for answers. Decide sensibly and log each decision in `hancock/OWNER_DECISIONS.md`.
  - Keep going until the film is finished, packaged, on Gofile and merged to main.
- **Deadline:** a finished video within about 24-30 h of your start (renders are local this time, see section 4).
  - Plan a 12-14 min film, about 1,900-2,000 words.
  - No exploratory rounds. At most 3 critic rounds on the full film.
  - If time runs short, ship the best critic-passed version and list the open issues.
- **Topic:** Winfield Scott Hancock ("Hancock the Superb"), in the "[General]'s Top 3 Legendary Tactical Moves" format.
- **Why Hancock (checked 2026-12-18):**
  - YouTube Studio itself suggested "Hancock (Gettysburg)" as our next topic (`research/CHANNEL_LOG.md`).
  - Gettysburg and Pickett's Charge are hot right now: "Pickett's Charge ... attack Hancock at Cemetery Ridge" 611k views (Oct 2026, 101k-sub channel); Armistead/Hancock shorts 306k (Dec 2026) and 89k; a Dose of History Armistead film 233k. "battle of gettysburg" about 46k searches/mo.
  - His own name search is small (vidIQ under 750/mo), so the title must sell GETTYSBURG / PICKETT'S CHARGE, not only the name.
  - No "Top 3 Tactical Moves" video on him exists. Union side, our proven Civil War era.
  - Done already: Jackson, Washington, Longstreet, Custer, Wayne, Stuart. The owner rejected Lee.
- **Moves** (verify each with research; adjust if the sources demand it):
  1. **Williamsburg, 5 May 1862.** He takes the abandoned redoubts on the Confederate flank, pulls back to draw the attack, then counter-charges with the bayonet; McClellan's "Hancock was superb".
  2. **Gettysburg, 1-2 Jul 1863.** Sent ahead by Meade to take command, he judges Cemetery Hill/Ridge the ground to hold; on 2 Jul he plugs the broken line, sending the 1st Minnesota in to buy minutes.
  3. **Gettysburg, 3 Jul 1863, Pickett's Charge** (default) or **Spotsylvania, the Mule Shoe, 12 May 1864** (dawn assault, a Confederate division captured) if the sources make it the cleaner third move. Give the other one a line in the ending.
  - **Wounded on 3 Jul** (a nail from his saddle in the thigh; he stayed on the field). **Armistead**, his old friend, falls at the Angle: one short human beat from the sources (Bingham's account). No film lines ("May God strike me dead" is the novel's, not history's).
  - **Ending:** a short, factual close (the 1880 presidential run, lost narrowly; died 1886). No politics detour.
- **Do not contradict our other Gettysburg films:** Longstreet #22 (`longstreet/`), Custer #23 (`custer/`, East Cavalry Field, 3 Jul), Stuart #25 (`stuart/`). Reuse their Gettysburg geo, facts and figures.
- **Sides and colours:** Hancock and the Union are BLUE; the Confederates are RED. THE ARMIES key names both. Flags of the period by date: the 34/35-star US flag; the Confederate battle flag.
- **Do not copy rival angles:** never "Friend Against Friend" / "He Charged His Best Friend's Line" as the title or hook.
- **The hook is the STAKES of the story, written fresh (STYLE_LOCK 1a STAKES TEST):** the first spoken sentence names what is about to be lost or won (e.g. the Union army about to lose the high ground, and with it Gettysburg). A date, an event or a number alone FAILS. Critic B must quote it and pass or fail it.
- **Weather and time only where the sources confirm them.**

## 1. Read these, in order
1. `CLAUDE.md`: all of it, especially the STYLE W BORROW LOOK LOCK v2 line.
2. **`research/look_lock_stylew/LOCK.md` (THE LOOK).** Watch `research/style_tests/stylew_borrow/stylew_borrow_test_r22_share.mp4`.
   - The look: the copied v6 dive opening, engine gun smoke, auto-aim, the pocket-watch plaque and THE ARMIES key (these replace the black plate and the side key), the wax seals, the ledger, the gold title and the r22 mix.
3. **`longstreet/` (Battle 22) is the pipeline to copy; `stuart/` (Battle 25) is the newest film with it (read `stuart/README.md` and its OWNER_DECISIONS: local SwiftShader renders and the latest lessons), and `custer/` + `longstreet/` have the Gettysburg geo and flags.**
   - Longstreet is the first full film in the locked look, delivered 2026-12-02.
   - Read `longstreet/README.md` first: the pipeline commands AND its 7 lessons.
   - Then read `longstreet/OWNER_DECISIONS.md`, `longstreet/critics/full_r*_critic*.md` (do not repeat those defects), `longstreet/script.md` and `longstreet/tools/`.
   - Copy its structure into `hancock/`.
4. `research/START_BATTLE_25_STUART.md` and `research/HOOK_STAKES_AUDIT.md`: the previous brief and the stakes audit. Every rule in it carries over except the topic.
5. `STYLE_LOCK.md` sections 1a (hook), 1c (on-screen text), 1d (script devices), 2d/2e/2f (Style W living painted map), 2g (the lock).
6. `research/PACKAGING_GUIDE.md` sections 0b and 0c, `research/DATA_RULES.md`, `channel-hit-analysis-brief.md`.
7. `research/runpod/README.md`.

## 2. Style: the locked r22 look, no drift
- **Never tune the look.**
  - Build every scene with `marion/kit/build_scene.py ... --borrow`. `check_look_lock.py` must print LOOK LOCK OK and the lint must pass.
  - Never use `--look-test`, `--paint`, `--cloud3d`, `--smoke-r15` or `--var smoke3d*`. Never use the r13g dive.
- **Opening:** the dive block (`dive_v6copy/films/hancock.json`) plus the r22 seam tools. Check the seam frame by frame.
- **Gun smoke:**
  - Use `BW.musketVolley` / `BW.musketShot` / `BW.cannon` with targets (auto-aim).
  - Spread each volley's shots along the whole front of the firing boxes, about 28 shots per 300 screen px, as in r22 m3f. This was Longstreet's pilot-1 smoke bug.
  - Pickett's Charge: a long red front crossing open ground under the guns; red volleys only in voice pauses, spread along the whole front.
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
  - Unit boxes carry type symbols: infantry boxes for Hancock's II Corps, and the kit gun box for the artillery (the guns on Cemetery Ridge are central on 3 Jul), and the kit gun box for artillery.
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
- **Research:** write `hancock/research/FACT_NOTES.md` plus geo, then run fact-check agents.
  - Verify every number: Williamsburg strength and losses, the 1st Minnesota (262 engaged, about 82% losses, commonly cited; verify), II Corps strength at Gettysburg, Pickett's Charge (about 12,500 attackers, commonly cited; verify) and losses, and Spotsylvania prisoners (about 3,000) if used.
- **Agents:** max 3 at once. Haiku for file jobs, Sonnet for search/checks/packaging drafts, Opus for scenes and critics.
- **Critics:** two critics on everything, A (look/drift vs r22 + realism) and B (story/sync/sound/readability). Target 8.5 or higher from both.
  - **Critic B quotes the first spoken sentence and passes or fails it on the STAKES TEST** (STYLE_LOCK 1a, owner 2026-12-06: it must name what is
    about to be lost or won; a date, an event or a number alone fails). A failing stakes line blocks a YES.
- **RunPod:**
  - Check the balance first, and never print the key.
  - **The balance is only $0.50. Render LOCALLY by default** (SwiftShader, `hyperframes render --workers 2`, about 11x real time, as Stuart did; the local look matched the pod render). Use RunPod only for one small job that saves many hours, and never let the balance drop below $0.30. If the owner tops up, you may use up to $1.0. Say in the report what ran where.
  - A container restart can stop a local render: resume from the last finished scene.
  - Re-render only the changed scenes.
  - ALWAYS terminate pods and verify the list is empty.
- **Disk is tight:** clean up frames and pod outputs as you go.
- **Git:**
  - Work on branch `claude/battle-26-hancock` from main. Commit and push as you go.
  - Merge to main at milestones and at the end with a PR via `gh api` REST; gh porcelain doesn't work.
  - Never `pkill -f` a pattern matching your own shell. Ask before deleting the owner's files. Never put the owner's email in external requests.

## 5. Packaging (PACKAGING_GUIDE 0c)
- **Titles:** three of them.
  - A in the locked format: "Winfield Scott Hancock's Top 3 Legendary Tactical Moves | <subtitle>". The subtitle states a famous result and must NOT give away the thumbnail word.
  - Plus B and C, with vidIQ scores. Check every title for missing spaces.
- **Thumbnail word:** one contradiction word, true and surprising (Pickett's Charge is remembered as Lee's and Pickett's story; few know the man who stopped it). Do not reuse HE RAN. / HE SNUCK OUT. / HE WON. / HE WAITED. / HE CORNERED LEE. / HE PLANNED. / ONE MAN LOST.
- **Thumbnails:** A (Back Door) and B (Grand Maneuver), each cleared by 2 harsh critics.
- **Also:** a description with no links, tags, chapters and the PDF guide. Disclose the AI narration and the AI-made images.

## 6. Final report to the owner (plain language)
- A Gofile link with the 1080p master, the 720p preview, the PDF guide and thumbnails A/B.
- The 3 titles with their vidIQ scores, and the thumbnail word.
- The critic scores per round and the drift sheet.
- The RunPod spend and the remaining balance.
- A recommended publish date (space it from the other Gettysburg films (Longstreet, Custer, Stuart); never right after a flop).
