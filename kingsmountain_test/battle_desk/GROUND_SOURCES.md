# What is on the battle map, and where each thing comes from

The map shows the ridge of Kings Mountain on the afternoon of 7 October 1780. Window: 871 x 490 px of the film's `kmridge` map (about 1,700 x 955 m), north up, painted at 5760 x 3240 (0.295 m per px).

| On the map | Source | How sure |
|---|---|---|
| Heights, spurs, every ravine | USGS 3DEP elevation surface, the film's own grid (`assets/src/kmridge_hd_elev.npy`). Modern cuts (park road, car park, visitor centre) are smoothed away. | Measured ground |
| The crest line | The film's traced crest (`kingsmountain/kit/PLACES.md`, `research/GEO.json` km/crest) | 40 m |
| Crest 60 yards wide at the south-west end, 120 at the north-east; about 600 yards long; 60 ft above its surroundings | NPS Historic Resource Study; film FACT_NOTES part 1 row 98 | Solid |
| Bare top: "the crest had few trees, because only a thin layer of soil covered the underlying schist outcrop" | NPS Historic Resource Study; Shelby: the summit "bare", "the sides of the mountain ... covered with trees" | Solid |
| Slopes: "numerous large trees and some boulders"; "widely spaced trees"; "little or no understory" | NPS Historic Resource Study; NPS Cultural Landscapes Inventory 2010; NPS "The Forest" | Solid; no account gives the kinds or age of the trees |
| Hardwoods with scattered stands of pine | NPS teaching text ("a mature hardwood forest with scattered stands of pine") | Fair: a modern summary, not an eyewitness |
| Some leaves down, a few trees turning | Army staff ride handbook ("some leaves were still present on the trees, but many probably had fallen") | Fair |
| Long Branch | NHD flowline (the film's `kit/data/rivers_kmridge.json`) | Measured |
| The spring on the north-west slope (drawn as a damp seep, not as today's stone-ringed opening, which is park work) and its rill | NPS Historic Resource Study ("A spring on the northwest slope of the ridge"); NPS inventory ("springs located near the base of the mountain"). Placed at the head of the gully the 3DEP surface shows there; the rill follows that gully. | Place: about 40 m |
| The old road past the north-east foot | NPS inventory and Historic Resource Study: Battleground (Colonial) Road, "a dirt trace" in 1780, "passing through Hambright's Gap at the north end of Battleground Ridge"; surviving dirt segments "following the original road course". Its bed is read off the 3DEP surface from map px (1338,530) to (1690,772); beyond those two points it is carried on in the same line. | Bed: about 15 m where read; the two ends are inferred |
| Tents and wagons on the broad north-east end; seventeen wagons, drawn as a loose line round the north-east rim | Film FACT_NOTES part 1 row 99; NPS inventory ("his baggage train of seventeen wagons"); Draper 1881: Ferguson "only placed his baggage-wagons along the north-eastern part of the mountain, in the neighborhood of his head-quarters, so as to form some slight appearance of protection" | Place: 80 m; the number and the line along the rim are sourced; the number and grouping of the tents are not (one larger tent stands for headquarters) |
| Where the film's wood masses are | The film's own woods mask (`kit/data/masks_kmridge/woods_w.png`): denser there, open woods between | The film's choice, not a source |

**Not on the map, on purpose:** farms, fields, fences, houses, brush filling space (the sources say there was little undergrowth), block formations, modern roads and trails, monuments. The film's own data has no road at the ridge and no spring; both are added here from the NPS texts and the elevation surface, and are for the owner and the critics to accept or strike.

## Names (live labels in the film, never baked into the map)

- **The branch.** The film's USGS flowline calls it "Long Branch"; the Park Service's inventory and landscape report call the stream along the north-west side "Buck Hill Branch". Neither name is attested for 1780 (Draper: "one of the sources of Clark's Fork of Bullock's creek"). The label layer uses "Long Branch"; the owner chooses.
- **The road.** In 1780 it was a trail in use, not an old road: "a trail (later called the Battleground Road) running southeast from the Ridge Road and passing through Stony Gap and Hambright's Gap at the northeast corner of Battleground Ridge" (National Register text). The label says "the road".
- **The spring**, **Ferguson's camp**: as the sources have them.

## What the critics checked (round 1, viewer and historian)
The road's course past the north-east foot and its ford beside the place where Chronicle fell agree with the National Register text and with Lossing's 1849 view as the Park Service describes it; the crest measures about 570 yards on the trace against "about 600"; no modern trace was found on the picture. Both slopes are wooded almost to the top since round 2 (Shelby: "the sides of the mountain ... covered with trees"; NPS handbook: "the tree line stood almost to its top").


## The look of the woods on the ridge: the owner's choice (24 December)

The sources say the slopes were timbered almost to the top, in open timber with little undergrowth, and the country around was forest
(National Park Service studies, the Army staff-ride handbook, Shelby). A bake that showed this as a wooded belt on the slopes (b2) and
one as forest everywhere (b3) were made. The owner looked at the wooded ridge and said: "You shouldn't put a lot of trees at the ridge.
It doesn't look right." So from bake b4 on the ridge carries only a thin open scatter (single trees and a few small groups, thinning
toward the top), the top is bare, open ground is kept round the foot of the ridge, and the country around is painted the desk sheet's
way (wood masses and stands with open ground between). This is a choice of look by the owner, the lighter reading of "open timber";
the narration's "from tree to tree" stays true to the eye. A critic should not ask for the belt or the forest back.
