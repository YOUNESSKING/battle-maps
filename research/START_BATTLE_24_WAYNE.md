# START HERE: Battle 24, Anthony Wayne (owner 2026-12-09)

You are the session **"Battle 24 Wayne"**. Read this whole file first, then every file in section 1 in the order listed, before you write anything.
Where this file conflicts with older rules, THIS FILE WINS.

## 0. The owner's decisions (binding)
- **Pre-approval.** The owner pre-approves EVERYTHING ("give it all the approval that it needs, I want to finish the video"): script, look, renders and packaging.
  - Do not wait for answers. Decide sensibly and log each decision in `wayne/OWNER_DECISIONS.md`.
  - Keep going until the film is finished, packaged, on Gofile and merged to main.
- **Deadline:** a finished video within about 24 h of your start.
  - Plan a 12-14 min film, about 1,900-2,000 words (Longstreet came in short at 10:52).
  - No exploratory rounds. At most 3 critic rounds on the full film.
  - If time runs short, ship the best critic-passed version and list the open issues.
- **Topic:** "Mad" Anthony Wayne, in the "[General]'s Top 3 Legendary Tactical Moves" format.
- **Why Wayne (checked 2026-12-09):**
  - Live demand right now: War In Motion's Stony Point short reached 398k views in a month (Nov 2026, 8.3k-sub channel). BirdsEye History's Fallen Timbers film reached 243k on a 3.7k-sub channel (Nov 2026). Ravelin's Stony Point film has 73k.
  - The Revolution is our proven era. No "Top 3" video on him exists.
  - His name search is small (vidIQ under 750/mo), so the title must sell the STORY (Stony Point, the bayonets, the fort), not only the name.
  - Ranked #5 in `research/study/10_next_commander_2026-11-23.md`. Jackson, Washington, Longstreet and Custer are done, and the owner rejected Lee.
- **Moves** (verify each with research; adjust if the sources demand it):
  1. **Stony Point, night of 15-16 Jul 1779.** A midnight bayonet assault with unloaded muskets; two columns wade around the ends of the abatis at low tide, while a centre party fires as a feint. He is grazed on the head and carried on. "The fort's our own." Set-up: the Paoli night attack on HIS camp (20-21 Sep 1777), paid off here (STYLE_LOCK 1d: one set-up paid off later).
  2. **Green Spring, 6 Jul 1781.** Cornwallis baits a trap; Wayne's ~800 men find the whole British army in front of them and CHARGE it instead of running, then get out. Use Monmouth (28 Jun 1778) instead if the sources make it the cleaner move.
  3. **Fallen Timbers, 20 Aug 1794.** After St. Clair's disaster (1791) he rebuilds the army as the Legion of the United States, then the bayonet charge through the fallen trees; Fort Miamis shuts its gate.
    - Be respectful to the Western Confederacy (Shawnee, Miami, Lenape, Wyandot, Odawa and allies). No "savages" framing, no glorification; give their leaders (Blue Jacket, Little Turtle) by name where the sources allow.
- **Ending:** a short close on the Treaty of Greenville (1795) and his death in 1796. Keep it factual.
- **Sides and colours:**
  - Wayne and the Americans are BLUE; the British are RED.
  - At Fallen Timbers, the Legion is BLUE and the Western Confederacy is RED. Fort Miamis (British) is a marked, neutral-looking fort.
  - Label the sides in THE ARMIES key.
  - Flags of the period by date: the 13-star US flag, the British Union flag of the time (pre-1801, no St Patrick's saltire).
- **Do not copy rival angles:** never use "Empty Guns" / "Unloaded Muskets" / "Suicidal" as the title or hook (Ravelin, Behind The Battle, War In Motion). The unloaded muskets can be a beat inside move 1.
- **The hook is the STAKES of move 1, written fresh (STYLE_LOCK 1a STAKES TEST):** the first spoken sentence names what is about to be lost or won (e.g. the Hudson crossing / West Point and Washington's line). A date, an event or a number alone FAILS.
- **Weather, tide and light only where the sources confirm them** (low tide and darkness at Stony Point; the storm-felled timber at Fallen Timbers).

## 1. Read these, in order
1. `CLAUDE.md`: all of it, especially the STYLE W BORROW LOOK LOCK v2 line.
2. **`research/look_lock_stylew/LOCK.md` (THE LOOK).** Watch `research/style_tests/stylew_borrow/stylew_borrow_test_r22_share.mp4`.
   - The look: the copied v6 dive opening, engine gun smoke, auto-aim, the pocket-watch plaque and THE ARMIES key (these replace the black plate and the side key), the wax seals, the ledger, the gold title and the r22 mix.
3. **`longstreet/` (Battle 22) is the pipeline to copy; `custer/` (Battle 23) is the newest film with it.** For Revolution-era flags, uniforms and portraits, borrow from `washington/` and `marion/`.
   - Longstreet is the first full film in the locked look, delivered 2026-12-02.
   - Read `longstreet/README.md` first: the pipeline commands AND its 7 lessons.
   - Then read `longstreet/OWNER_DECISIONS.md`, `longstreet/critics/full_r*_critic*.md` (do not repeat those defects), `longstreet/script.md` and `longstreet/tools/`.
   - Copy its structure into `wayne/`.
4. `research/START_BATTLE_23_CUSTER.md` and `research/HOOK_STAKES_AUDIT.md`: the previous brief and the stakes audit. Every rule in it carries over except the topic.
5. `STYLE_LOCK.md` sections 1a (hook), 1c (on-screen text), 1d (script devices), 2d/2e/2f (Style W living painted map), 2g (the lock).
6. `research/PACKAGING_GUIDE.md` sections 0b and 0c, `research/DATA_RULES.md`, `channel-hit-analysis-brief.md`.
7. `research/runpod/README.md`.

## 2. Style: the locked r22 look, no drift
- **Never tune the look.**
  - Build every scene with `marion/kit/build_scene.py ... --borrow`. `check_look_lock.py` must print LOOK LOCK OK and the lint must pass.
  - Never use `--look-test`, `--paint`, `--cloud3d`, `--smoke-r15` or `--var smoke3d*`. Never use the r13g dive.
- **Opening:** the dive block (`dive_v6copy/films/wayne.json`) plus the r22 seam tools. Check the seam frame by frame.
- **Gun smoke:**
  - Use `BW.musketVolley` / `BW.musketShot` / `BW.cannon` with targets (auto-aim).
  - Spread each volley's shots along the whole front of the firing boxes, about 28 shots per 300 screen px, as in r22 m3f. This was Longstreet's pilot-1 smoke bug.
  - Bayonet charges are boxes moving with dust and no muzzle flash (Stony Point is bayonets only: only the centre feint and the British fire).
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
  - Unit boxes carry type symbols: infantry boxes for the light infantry, cavalry boxes for the Legion dragoons, and the kit gun box for artillery.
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
- **Research:** write `wayne/research/FACT_NOTES.md` plus geo, then run fact-check agents.
  - Verify every number: Stony Point strength and losses (sources differ: about 1,200-1,500 US vs 600-750 British; give ranges or the best source), Green Spring numbers, St. Clair 1791 losses, and the Fallen Timbers figures.
- **Agents:** max 3 at once. Haiku for file jobs, Sonnet for search/checks/packaging drafts, Opus for scenes and critics.
- **Critics:** two critics on everything, A (look/drift vs r22 + realism) and B (story/sync/sound/readability). Target 8.5 or higher from both.
  - **Critic B quotes the first spoken sentence and passes or fails it on the STAKES TEST** (STYLE_LOCK 1a, owner 2026-12-06: it must name what is
    about to be lost or won; a date, an event or a number alone fails). A failing stakes line blocks a YES.
- **RunPod:**
  - Check the balance first, and never print the key.
  - The balance is about $2.3. **Budget: $1.6 or less for this film.** If the balance would drop below about $0.6, stop and render the rest locally instead, and say so in the report (the owner may top up).
  - Re-render only the changed scenes.
  - ALWAYS terminate pods and verify the list is empty.
- **Disk is tight:** clean up frames and pod outputs as you go.
- **Git:**
  - Work on branch `claude/battle-24-wayne` from main. Commit and push as you go.
  - Merge to main at milestones and at the end with a PR via `gh api` REST; gh porcelain doesn't work.
  - Never `pkill -f` a pattern matching your own shell. Ask before deleting the owner's files. Never put the owner's email in external requests.

## 5. Packaging (PACKAGING_GUIDE 0c)
- **Titles:** three of them.
  - A in the locked format: "Anthony Wayne's Top 3 Legendary Tactical Moves | <subtitle>". The subtitle states a famous result and must NOT give away the thumbnail word.
  - Plus B and C, with vidIQ scores. Check every title for missing spaces.
- **Thumbnail word:** one contradiction word, true and surprising ("Mad" Anthony was in fact a careful planner; Paoli then Stony Point). Do not reuse HE RAN. / HE SNUCK OUT. / HE WON. / HE WAITED. / HE CORNERED LEE.
- **Thumbnails:** A (Back Door) and B (Grand Maneuver), each cleared by 2 harsh critics.
- **Also:** a description with no links, tags, chapters and the PDF guide. Disclose the AI narration and the AI-made images.

## 6. Final report to the owner (plain language)
- A Gofile link with the 1080p master, the 720p preview, the PDF guide and thumbnails A/B.
- The 3 titles with their vidIQ scores, and the thumbnail word.
- The critic scores per round and the drift sheet.
- The RunPod spend and the remaining balance.
- A recommended publish date (space it from Longstreet and Custer; never right after a flop).
