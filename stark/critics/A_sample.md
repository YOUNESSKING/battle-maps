# Critic A: moving sample (build/stark_sample.mp4, film 10:04.6 to 11:09.6)

Checked: a frame every second, every frame of the dive's join, 6 to 8 frames a second on the other joins, and the frame-to-frame motion of the dive measured. Nobody here can hear.

## Against the first film
Sheet `2_dive.jpg`, and the first film at 3:50 to 6:50 (its preview).

- **Dive, WEAKER.** First film 5:48.7 to 5:49.5: the title fades, and the desk keeps growing under the camera until the clouds close. Stark 10:37.6 to 10:39.7: the push speeds up, then stops dead at 10:38.6 at its fastest point (mean pixel change per frame falls from 7.2 to 0.09 in one frame). The desk is a still for about 0.85 s, then clouds pass over it. It reads as a cloud wipe on a photo.
- **Dive, WEAKER.** First film: no reading is up in the dive. Stark 10:38.6 to 10:39.7: the quote card stays up, lines of the map show through its paper like cracks, and grey cloud patches eat the words.
- **Night desk, WEAKER.** First film night (about 5:26 to 5:32): dark, but no face in it. Stark 10:26 to 10:37.5: Stark's portrait breaks into white paper with black specks for 11 s.
- **Encirclement, WEAKER.** First film 6:12 to 6:50: the whole ring and its commanders stay in frame. Stark 10:47 to 11:09: Nichols is cut by the top edge as "north side" is spoken, Herrick by the left edge; the two arms are never seen whole and "meet behind it" is not shown.
- **Place, WEAKER.** First film: KINGS MOUNTAIN carved along the ridge, plus a scale. Stark: no name on the hill or the river in 30 s of battle.
- **Better here.** The pull-back from Baum to Breymann's column (10:10 to 10:12.5) is one continuous move; the rain and the slow column suit the words; the men circling (10:56 to 11:09) is movement where the first film would hold.
- **Equal.** Unit boxes, date slip, side key, battle paint, commanders present.

`check_first_film.py stark`: FIRST FILM OK (it cannot see the points above).

## Scores
- **LOOK 7.5.** One film with the first, but the dive stops and a portrait breaks.
- **REALISM 8.** Sides, dates, numbers and routes agree with FACT_NOTES. Marked down for a reworded quotation and an unexplained red post.

**Verdict: YES-with-fixes.** Fix the MUSTs before the owner sees the sample.

## Fix list
1. **MUST 10:38.6 to 10:39.5, the dive freezes.** Carry the desk camera on, still accelerating, until the clouds cover the frame (render about 1 s more of the desk move under the clouds; do not hold the last frame).
2. **MUST 10:38.0 to 10:39.7, the quote card in the dive.** Take it off by 10:38.4 ("enough" starts at 10:37.9), before the first cloud. The card must not be in the desk plate the dive uses.
3. **MUST 10:26 to 10:37.5, Stark's portrait broken at night.** Dim the finished banner evenly (multiply), instead of putting the portrait through the night contrast; or light his banner with the lamp.
4. **MUST 10:46 to 11:09, the ring never seen.** Widen the camera by about 25 % from "through the woods" and hold both arms and both banners in frame; on "meet behind it" (10:54.9 to 10:55.9) bring the two arms close behind Baum. They must not touch or fire yet: that is the next scene.
5. **MUST 11:03.6, Mellen's card.** The source is "We were marched round and round a circular hill till we were tired". The card puts "We marched till we were tired" in quotation marks. Print "...round and round a circular hill till we were tired". The voice may stay as a paraphrase.
6. **MUST 10:19.4 to 10:22, "EVERY GUN, UP EVERY HILL" covers the name BREYMANN.** The banner moves under it. Put the slip about 150 px (1920 frame) further right, or lower right.
7. **MUST 10:50.3 to 10:52, HERRICK's banner lands on the river, touching Baum's gun box,** away from his men. Start it beside his three boxes, east of the river.
8. **MUST 10:40 to 11:09, no place name.** Carve WALLOOMSAC RIVER along the river, as the first film names its ridge (a text overlay, no new paint).
9. **NICE 10:51.6 to 10:54.6, two red boxes at the bottom edge,** with Herrick's men passing beside them, unexplained. It is the Loyalist post: name it in the wider view, or keep it out until its scene.
10. **NICE 11:01 to 11:09, no "little hill".** The four boxes circle on flat grass and brush Stark's banner. Circle a fixed point clear of the banner, with a thin ring or a small slip.
11. **NICE 10:41, "the sun came out" over the darkest picture of the minute.** One soft sweep of light on the word; paint unchanged.
12. **NICE 11:03.6, the Mellen card hides one of Herrick's boxes.** Move it to the lower right.
13. **NICE 10:14 to 10:25, Breymann's banner is plain cloth; Baum, Nichols and Herrick have crossed swords.** Use one kind of empty banner.
14. **NICE 10:32.6, Stark's line is also reworded from the source** (Memoir p. 58 in FACT_NOTES has "if I do not give you fighting enough"). "As the story goes" covers it; dropping the quotation marks would be cleaner.

**For a person to listen to:** "Walloomsac", "Breymann", "scarce half a mile in an hour", "fighting enough", and whether the dive's sound still fits once the freeze is gone.
