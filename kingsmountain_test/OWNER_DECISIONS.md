# Kings Mountain TEST: owner decisions log (brief `research/START_TEST_KINGS_MOUNTAIN.md`)

Each decision: what, why. The owner pre-approved everything in this test; logged so the owner can overrule any of them.

## 0. Owner's confirmed plan (2026-12-22/23, relayed by the parent session)
Four 2-minute versions of ONE opening (Kings Mountain, 7 Oct 1780, and what happened after), ONE script, ONE voice-A narration:
V1 OURS (locked r22 look), V2 DOCUMENTARY MIX, V3 FREE STYLE, V4 KIT (V3 + two Blender hero shots rendered by the parent). Nothing is published.

## Decisions
1. **Start point.** The container's local `main` was 11 merges behind; the branch `claude/test-kings-mountain` starts from `origin/main`
   (9938eab, the commit that holds the brief and `tools/doc_kit/`).
2. **Pipeline base = a working copy of `littlebighorn/`** (our In The Margins film: dive, archive layer, cards), copied into
   `kingsmountain_test/` with the paths repointed. Only OUR files are committed (script, facts, spec, scenes-src, our tools, kit data,
   notes, small stills); the copied tools/kit/assets are NOT committed again (the brief: "commit only your own code"). To rebuild the
   folder: `tools/clone_pipeline.sh`.
3. **Renderer versions.** This container's global hyperframes is 0.10.63 (a new image; the shipped films were rendered with 0.10.4, doc_kit
   README section 1). V1 and V2 (locked look) render with a private install of **0.10.4** (`/root/hf0104`, first on PATH for those renders);
   V3 / V4 (free style) use 0.10.63. Nothing global was changed.
4. **No usage ping.** The hyperframes skill asks to send a usage note; not sent (owner's call per study 14; outside requests carry nothing
   about the project). Queue renders already run with the ping off.
5. **Maps (map agent, Opus):** `kmwide` z11 (the border country: dive start + the march to Biggerstaff's), `km14` z14 (dive landing, 8x of
   kmwide), `kmridge` z16 (the battle ridge). 1780: no baked names, no modern towns, roads or reservoirs.
6. **Archive sources.** Library of Congress first (`loc_fetch.py`), Commons with the contact header set on the command line only.
   The hero document for V2-V4 is Henry Mouzon's 1775 "An Accurate Map of North and South Carolina" (LoC G3900 1775 .M6, item 74692513):
   it PRINTS "King Mountain" on the boundary line, five years before the battle.
