# The first film's must-have list

**Why.** Owner, 26 Dec 2026, on Antietam cut 2: "it's not true to the first film. I mean, the first film shows the disc, and then we see where all the the armies are heading to. We see our overview, like we see the disc when the map moves, and whenever there is a battle, we actually dive into that map. Now it's a kind of cheap way. ... general should be with even with a zoomed in battle. Just boxes. I mean, they should be with their commanders showing."
And: "We perfect this, then every other video that I make, it just gets sloppier and sloppier. No, I want to hold the quality and maybe even make it better over time."
That cut had passed every gate, and two critics had given it 7.3 to 8.2. No gate counted what the owner looks at. ("The first film" is read as Kings Mountain, #30; the owner has not confirmed it.)

**The list.** Every brief carries it; `python3 tools/check_first_film.py FILM` counts it.

1. **The desk is seen.** The camera regularly pulls back to the whole map lying on the desk; it does not stay in close-up.
2. **The armies are on their way.** Before a battle the viewer sees the armies march over the desk to it, with their commanders. Both sides stay on the desk until the dive. Wagons, grave markers and rivers do not count.
3. **A real dive into the main battle** (the rendered dive clip), never only a cloud laid over a cut.
4. **A real rise back to the desk,** seen by the viewer (no chapter card over it), and the 3D pull-back at the very end.
5. **Commanders in every battle scene,** as banners planted beside their own units, also when the camera is close; the unit boxes keep their full size. No likeness = a name banner without a face.
6. **The battle is told in many short scenes** that move, not in a few long ones.
7. **More movement than reading.** Text slips on the desk stay at the first film's rate.

| Counted | First film | Antietam, branch state cdcd4ad (after cut 2) |
|---|---|---|
| battle scenes | 12 | 5 |
| commanders per battle scene | 1.33 | 0.8 |
| battle time with a commander on screen | 42 % | 14 % |
| unit moves per minute of battle | 102 | 55 |
| seconds with an army on the move on the desk before the battles | 66 | 12 |
| desk time with an army on the move | 24 % | 4 % |
| desk time pulled back to the whole map | 7 % | under 1 % |
| camera moves a minute over the desk | 6.6 | 4.7 |
| text slips a minute on the desk | 7.4 | 12.9 |
| real dive into the main battle, 3D rise, 3D pull-back | all three | none |

Two critics measured the finished videos themselves on 26 Dec (cut 2 against this film, by picture detection, so read them as ratios): boxes moving on the desk 20 % against 2.6 % of the film, a commander on screen during the fighting 88 % against 19 % of the time.

Rates may fall 10 % short, because films differ. Everything else passes only with the owner's own words (how: the head of `tools/check_first_film.py`). A shortcut taken to save time or money is told to the owner BEFORE it is taken.

**Pictures of the first film,** 12 frames for each moment, are in this folder: `1_armies.jpg`, `2_dive.jpg`, `3_battle.jpg`, `4_rise.jpg`, `5_end.jpg`. `tools/compare_first_film.py` puts the new film under them.

**What the check cannot see:** whether a scene is beautiful, clear or true. That is for the two critics, who look at both films side by side, and for the owner, who sees the moving sample first.
