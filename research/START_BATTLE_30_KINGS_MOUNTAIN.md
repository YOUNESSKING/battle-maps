# START HERE: Battle 30, "Kings Mountain: what happened to both armies after" (In The Margins format, the MIX look) (owner 2026-12-23)

You are the session **"Battle 30 Kings Mountain"**. Read this whole file first, then every file in section 1 in the order listed, before you write anything.
Where this file conflicts with older rules (the Top 3 format rules in STYLE_LOCK 1a/1d, PACKAGING_GUIDE 0b/0c, and the furniture rules of STYLE_LOCK 2d-2g), THIS SECTION 0 WINS.

## 0. The owner's decisions (binding)
- **Pre-approval.** The owner pre-approves EVERYTHING: script, look, renders, packaging. Do not wait for answers.
  - Decide sensibly and log each decision in `kingsmountain/OWNER_DECISIONS.md`.
  - Keep going until the film is finished, packaged, on Gofile and merged to main.
- **Why this topic:** `research/study/13_long_form_event_topics_2026-12-22.md` (the Kings Mountain entry and the decision log at the end; judges `13_judge_A.md`, `13_judge_B.md`). Two independent judges put it first (92/120). Key facts:
  - The BATTLE has repeatable demand: four battle films of 73k-122k on tiny channels, an 841k film in December that stops at the surrender, "battle of kings mountain" about 12.5k searches a month.
  - A 2-subscriber clone took the prisoner title ("What Happened to the 700 Loyalists...") with no traction. So we do NOT lead with the prisoners alone.
  - **Our edge: tell BOTH armies and lead with the winners.** The men who won in an hour hanged nine prisoners a week later, and two of them became the first governors of two new states.
- **FORMAT: In The Margins (CLAUDE.md FORMAT DIVERSITY), our third film in this format.** Copy the format rules from `research/START_BATTLE_27_LITTLEBIGHORN.md` section 0 and the practice from `littlebighorn/` (#27) and `geronimo/` (#29, final critics 8.5/8.6 and 9.1/8.8/9.1):
  - a documentary narrator; a cold open with paradox numbers and ONE open loop paid off in the last minute;
  - about 8 named chapters, each with a title card and an end teaser; primary-source quotes and exact numbers; subscribe asks at about 4 min and near two thirds;
  - **20-24 min, sized to the material, never padded** (the judges measured 18-22 min of real aftermath);
  - no "Top 3", no "moves", no method cards.
- **THE LOOK = "THE MIX" (owner 2026-12-23, after the 2-minute tests V3 and V5).** The owner's words:
  - on V3: "I like the movement, like you move throughout the map to show the people. I like when you read from a report. I like everything about it. The only thing that would not draw the viewers is the map. I like our current maps. So if we mix those, like just swap the maps... an overview of our current maps to see each time and then dive, like we have that cool dive to see the actual battle, then returning... going back to the overview map and mentioning the other place."
  - "and keep the elements of the new look."
  - on V5: "I do like it, but you have to put a symbol on the map for the towns to represent the towns, not just that empty space in the map. On the first frame, when you show the whole map, there is an empty space in the corners, maybe filled with something relevant."
  - The reference build is `kingsmountain_test/` (V5, then V6 with the towns and corners). Read its `NOTES.md` (V3, V5 and V6 sections), `OWNER_DECISIONS.md` 21 onward, `SPEC_V3.md`, `v5/`, `tools/apply_units_km.py`, `units.json`, the proof sheets in `build/sheets/` and its critics. **Start from that code; do not rebuild the look from scratch.**
  - What the mix is:
    1. **HOME = our painted overview map lying on a desk as the sheet** (V3's desk staging: paper margin, lamp light, shadows). The film returns to it every time. Kept from the new look: the camera travelling across the sheet to the people and places, pins and red thread, the date slip, name cards and paper slips, raised place lettering on the spoken names, counters, and the readings from real reports and diaries (the marked line read as it is spoken).
    2. **The map artwork is OURS** (Style W + living painted map, STYLE_LOCK 2d/2e/2f): painted **town symbols with carved names** on the sheet for the real places of 1780, a smaller symbol for places that were not towns (plantation, mill, ford, courthouse), never bare ground.
    3. **The first wide frame has no empty corners:** map furniture on the sheet (title cartouche, compass rose, scale bar) and desk objects that belong to this story, drawn by us or real sourced documents.
    4. **Battles: the v6 cloud dive from the sheet down onto our battle map**, the fight shown with the Style W scenes (unit boxes, engine gun smoke with auto-aim), then **a rise back to the desk** and on to the next place.
    5. **Furniture inside the battle = the new look's** (the owner's "keep the elements of the new look"; V5 option B): the date slip, time slip and side key replace the pocket-watch plaque and THE ARMIES key, so the film reads as one. One kind of unit symbol everywhere.
    6. **Unit boxes: STYLE_LOCK 2h** (owner 2026-12-23, "Lets go with b then"): 1.5x size, vermilion #d4472f, navy #1e3f94, cream edge #f6eeda, cream cross, soft shadow; one setting for boxes, keys, trails and columns.
  - **A wider overview map is needed** (the test's `kmwide` does not reach Hillsborough): one Carolinas sheet that holds Sycamore Shoals, the march over the mountains, Kings Mountain, Gilbert Town and Biggerstaff's, Bethabara, Hillsborough, Charlotte and Cowpens, baked in the locked painted look (Opus map agent, `templates/MAP_AGENT_BRIEF.md`). Yorktown and the later lives (Tennessee, Kentucky) may use a second, wider sheet.
  - **Known flaws of the test to fix in the film:** general name tags and small boxes in close-ups must read on a phone; carved place names must be large enough; no old-size boxes inside the dive; no seconds of bare map; diary text sized for a phone; every text lands on its word (land check, 0 to +2 frames).
- **Look lock:** the Style W battle scenes are still built with `marion/kit/build_scene.py ... --borrow` and must pass `check_look_lock.py` before the mix changes are applied on top (as the test does). Port the unit setting into the kit if that is cleaner (STYLE_LOCK 2h item 6). Lines the check flags only because of the owner's 2h boxes or the new furniture are expected: report them, never edit the lock files to make them pass.
- **Story spine (verify everything; adjust if the sources demand it).** The 2-minute cold open already exists and passed the stakes test: reuse `kingsmountain_test/script.md` (k-1 to k-7) as the film's cold open, re-voiced only if a fix needs it.
  - **Stakes line (PASS):** "In seventeen eighty, in the Carolinas, Britain was close to winning back the American South, and the plan rested on Americans who would fight for the King."
  - **Open loop:** in 1930 an American president came to this ridge, and Americans paid for a stone to the British officer who died on it. Payoff in the last minute: Ferguson's cairn and the 1930 marker.
  - **Chapters (indicative, from study 13):** 1. Fire and sword (Ferguson's threat, Sycamore Shoals, the march). 2. One hour (the ring around the ridge: the dive chapter). 3. Quarter (the killing after the white flags, the night on the hill). 4. Red Chimneys (the prisoners on the road, the order against "slaughtering" them, the court at Biggerstaff's, nine hanged). 5. Thirty-two miles of rain (the prisoners who walked away, the Moravian town, "enlist and go free"). 6. Cornwallis turns back (Charlotte abandoned, the King's friends stop turning out, Cowpens and Yorktown follow). 7. The men who went home (Sevier and the State of Franklin, then Tennessee; Shelby and Kentucky; Campbell dead within a year). 8. A stone for the enemy (the payoff).
  - **Numbers:** the script says "more than six hundred" prisoners and "only about a hundred and thirty" two months later (Greene to Washington, 7 Dec 1780; `kingsmountain_test/FACT_NOTES.md`). Do not say "700 surrendered" as a flat fact.
- **Respect and accuracy:** every man on the field but Ferguson was an American, on both sides. Neither side is a villain. The killing after the surrender and the hangings are told plainly, with sources; "Tarleton's quarter" and Virginia Sal are told as tradition where that is all they are. No invented photographs, faces or documents: 1780 has no photographs, so the archive is paintings, engravings, printed diaries and letters, and park photographs, each with its source in the rights ledger.
- **Sides and colours:** the Patriot militia BLUE, the Loyalist militia RED (2h shades); later chapters keep the hero side blue. The side key names both.
- **Sound:** as in V5, which the owner approved: voice A, a quiet music bed, a few effects on visible actions, flintlock shots on each drawn muzzle flash, -14 LUFS. **The V5 bed and paper effects are from Epidemic Sound and the licence for publishing is not confirmed.** Deliver the master with that mix AND a second master with the locked r22 music and only our locked sound kit (an audio-only assembly), so the owner can publish either.
- **Packaging (In The Margins style, as on #27 and #29):**
  - 3 titles in the "Famous fact — So What Happened?" shape, vidIQ-scored, under 100 characters. Lead candidates from study 13: "900 Riflemen Won Kings Mountain in One Hour — So What Happened to Both Armies After?" (84) and "The Overmountain Men Won Kings Mountain in One Hour — So What Happened to Them?" (79). Every title claim must be literally true (Geronimo's title A was not: do not repeat that).
  - MAIN thumbnail = the In The Margins merge (study 11 section 6) with a painted portrait (Sevier by Peale or Shelby by Jouett; Ferguson's miniature for the other side) and a 2+1-line caption, e.g. "900 WON IN ONE HOUR / A WEEK LATER: THE HANGINGS" · KINGS MOUNTAIN · 1780. A second variant for Test & Compare. Both cleared by 2 harsh critics (target 8.5).
  - The description with chapters and no links, the AI disclosure (never "(No AI)"), tags and the PDF guide.
- **Deadline:** about 48 h, rendered locally. At most 3 critic rounds on the full film; target 8.5 or higher from both. If time runs short, ship the best critic-passed version and list the open issues.
- **Publishing note for the final report:** the Revolution is our proven era, so this film can go out early in the queue, never right after a flop.

## 1. Read these, in order
1. `CLAUDE.md`: all of it, especially FORMAT DIVERSITY, the look lock line and UNIT BOXES.
2. `kingsmountain_test/` as listed in section 0 (the reference build of the mix), and `research/START_TEST_KINGS_MOUNTAIN.md`.
3. `research/study/13_long_form_event_topics_2026-12-22.md` (Kings Mountain) and `research/study/11_competitors_next_commander_2026-12-19.md` (sections 0 and 6: the format and the thumbnail recipe).
4. `geronimo/README.md`, `geronimo/OWNER_DECISIONS.md` and `geronimo/critics/` (the newest In The Margins film: its lessons and open issues), then `littlebighorn/README.md`.
5. `research/look_lock_stylew/LOCK.md` and `STYLE_LOCK.md` sections 1a (hook, STAKES TEST), 1c (on-screen text), 2d/2e/2f (Style W living painted map), 2g (the lock), 2h (unit boxes).
6. `tools/doc_kit/README.md` (render queue, word timings, the archive fetchers with the rights ledger, the QA gates) and `research/study/14_repos_and_skills_scout_2026-12-22.md`.
7. `research/PACKAGING_GUIDE.md` sections 0b and 0c, `research/DATA_RULES.md`.

## 2. Style and build
- **Land on the word:** every key action finishes on its spoken word. Keep a per-scene SPEC (phrase, cue word, what lands, frame, check frames) as the test did, and check it with the land check and `tools/doc_kit/word_times.py`.
- **Stills first:** a proof sheet for every chapter before its render (the overview with its towns, a move to people, the dive, the battle, the rise back, a reading). Critics look at the sheets first, then at the render.
- **Pilot:** about 90 s holding a desk move with a reading, the dive, a volley and the rise back. Gates, then both critics, then the full render.
- **Gates on every render:** `check_look_lock.py --mp4` on the Style W parts (dark frames, flash sync, golden compare), `tools/doc_kit/qa_gates.py` on the whole film, `tools/check_sound_lock.py` on the second (locked-music) master.
- **Content rules:** nothing on screen before it is said; the hook states the stakes first; something new every 2-4 s; the film's promise spoken by 10-15 s; chapter 1 by about 2:00 (the cold open is the test's 2 minutes); units on screen in the first second; no idle units in action shots; generals as banners or name cards that read on a phone.
- **Gun smoke:** `BW.musketVolley` / `BW.musketShot` with targets (auto-aim), shots spread along the whole front, red volleys in the voice pauses. Kings Mountain had no cannon.
- **Render lessons (Longstreet to Geronimo):** frame-exact assembly, crf 17, rebuild every scene after a re-voice, re-render only what changed, and resume the queue after a container restart (`tools/doc_kit/render_queue.sh`).

## 3. Production
- **Research:** `kingsmountain/research/FACT_NOTES.md` plus geo, then fact-check agents. Claims to verify (study 13): strengths and losses (modern count 157 killed, 163 wounded, 698 captured; older counts differ), nine hanged and thirty or more condemned and the date (14 or 15 October), how many prisoners escaped and how many were ever exchanged, the crowd and the president in 1930, the Ferguson markers of 1909 and 1930, Sevier's and Shelby's offices and dates, Jefferson's "turn of the tide" (a letter of 1822).
- **Agents:** max 3 at once (the usage limit is shared with other sessions). Sonnet for search, checks and packaging drafts; Opus for the main maps, scenes and critics.
- **Critics:** A (look: the mix against the V6 proof sheets, the battle parts against r22, realism) and B (story, sync, sound, readability, the In The Margins format). Critic B quotes the first spoken sentence and passes or fails it on the STAKES TEST. Report scores per round honestly, before and after fixes.
- **RunPod:** the balance is about $0.50. Render LOCALLY. Never print the key; if a pod is ever used, terminate it and verify the list is empty.
- **Outside requests:** a generic User-Agent, with no project, channel or personal detail. Library of Congress through `tools/doc_kit/loc_fetch.py` (slow spacing, rights ledger). Wikimedia Commons needs a contact header this session does not have: list any Commons image you need for the orchestrator instead.
- **Git:** branch `claude/battle-30-kingsmountain` from main; commit and push as you go; merge to main at milestones and at the end with a PR through `gh api` REST. **The repo is PUBLIC: commit code, notes and still sheets only. No videos, no Gofile links, no tokens or state files in any committed file, README included.** Run `git status --short` before every commit. Never `pkill -f` a pattern matching your own shell. Ask before deleting the owner's files.
- **Delivery:** Gofile through the regional upload host (`GOFILE_UPLOAD=https://upload-eu-par.gofile.io/uploadfile python3 vicksburg/tools/gofile_upload.py STATE FILES`, state file outside the repo), md5-checked. Send the link to the orchestrator by message only.

## 4. Final report to the orchestrator (plain language)
- The Gofile link with both 1080p masters (V5-style sound, and the locked-music version), the 720p preview, the PDF guide and the thumbnails.
- The 3 titles with their vidIQ scores, and the thumbnail captions.
- The critic scores per round, what was fixed, and what is still not perfect.
- What ran where, and the recommended place in the publishing queue.
