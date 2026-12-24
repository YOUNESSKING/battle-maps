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
| The spring on the north-west slope and its rill | NPS Historic Resource Study ("A spring on the northwest slope of the ridge"); NPS inventory ("springs located near the base of the mountain"). Placed at the head of the gully the 3DEP surface shows there; the rill follows that gully. | Place: about 40 m |
| The old road past the north-east foot | NPS inventory and Historic Resource Study: Battleground (Colonial) Road, "a dirt trace" in 1780, "passing through Hambright's Gap at the north end of Battleground Ridge"; surviving dirt segments "following the original road course". Its bed is read off the 3DEP surface from map px (1338,530) to (1690,772); beyond those two points it is carried on in the same line. | Bed: about 15 m where read; the two ends are inferred |
| Tents and wagons on the broad north-east end; seventeen wagons | Film FACT_NOTES part 1 row 99; NPS inventory ("his baggage train of seventeen wagons") | Place: 80 m; the number is sourced; the layout is not |
| Where the film's wood masses are | The film's own woods mask (`kit/data/masks_kmridge/woods_w.png`): denser there, open woods between | The film's choice, not a source |

**Not on the map, on purpose:** farms, fields, fences, houses, brush filling space (the sources say there was little undergrowth), block formations, modern roads and trails, monuments. The film's own data has no road at the ridge and no spring; both are added here from the NPS texts and the elevation surface, and are for the owner and the critics to accept or strike.
