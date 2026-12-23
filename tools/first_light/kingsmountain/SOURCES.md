# Sources (Kings Mountain hero shots, private test)

## The map sheet on the desk (shot 2)

| Field | Value |
|---|---|
| Title | "An accurate map of North and South Carolina with their Indian frontiers, shewing in a distinct manner all the mountains, rivers, swamps, marshes, bays, creeks, harbours, sandbanks and soundings on the coasts; with the roads and Indian paths; as well as the boundary or provincial lines, the several townships and other divisions of the land in both the provinces; the whole from actual surveys by Henry Mouzon and others" (cartouche wording) |
| Maker | Henry Mouzon and others; London, printed for Robert Sayer and J. Bennett |
| Date | 1775 |
| Holder | Library of Congress, Geography and Map Division, call number G3900 1775 .M6 |
| Item URL | https://www.loc.gov/item/74692513/ |
| Image used | one IIIF crop, 5400x4050 px at the scan's own resolution, region x 2529, y 1874: `https://tile.loc.gov/image-services/iiif/service:gmd:gmd390:g3900:g3900:ar139401/2529,1874,5400,4050/full/0/default.jpg` |
| File | `sources/loc_mouzon_74692513/mouzon_1775_loc_g3900_ar139401_crop_2529_1874_5400x4050.jpg` (3,456,426 bytes, sha256 `ceffb09deae3948fdd9acd68f7b83bb1abce98ebf4918ff76944cc5bf487b04b`), fetched 2026-12-23T02:58:07Z with ONE request, User-Agent `doc-research-client/1.0` (record: `sources/loc_mouzon_74692513/fetch.json`) |
| Rights, as given to us | "public domain" (the coordinator's brief for this item; the sheet was published in London in 1775) |
| Rights, Library of Congress wording | NOT re-read on the item page in this session: `www.loc.gov` answered HTTP 429 to our client at 02:37:31Z, so the item record was not requested again. The Geography and Map Division's standing statement, as our ledger recorded it on 2026-12-23 for another item of the same division (99447381): "The content of the Library of Congress Geography and Map Division digitized collections is free to use and reuse unless a Rights Advisory statement is present that indicates otherwise. Credit Line: Library of Congress, Geography and Map Division." |
| Before any publication | open the item page once and confirm that it carries no Rights Advisory (verdict today: check-by-hand, expected public domain). |

**How it is used.** The crop is the map print of the desk set, unchanged (nothing is drawn on it, no recolouring; the set's paper
shader adds fibre and light). Copy inside the kit project: `First Light/projects/km_atlas/photos/map.jpg` (same bytes).

**Where the pin stands.** The kit's pin is fixed at 51 % across / 45 % down of the sheet = crop pixel (2754, 1827); the target given
for this crop is (2754, 1823), the road fork and hill symbol between the printed words "King" and "Mountain". Read from the map
itself: the hill group labelled "King Mountain" lies west of the "Catawbaw River" and of "Charlottesburg", north-east of the
"Broad River", at the head of "King Cr.", and it runs down to the dotted line "Boundary Line run in June 1772" (the North/South
Carolina line). **Note:** the pin is on the map's printed name, about 140 crop pixels (0.39 desk units) NORTH of that dotted line.
The battle ridge itself is at the southern end of the same hill group, just south of the line (our reading; the 1775 drawing is
schematic): on the desk that spot is under the raised lettering "KINGS MOUNTAIN". If the pin should mark the battlefield rather
than the printed name, re-crop the sheet about 170 px lower (region y 2044 instead of 1874) and rebuild; the printed words would
then lie about 0.5 desk units above the pin tip, where the pin head is seen, so the pin's lean would need changing (`--pin-rot`).

## Earth from orbit (shot 1)

The land, relief and coast plates were re-baked by our `tools/bake_orbit_plate.py` (in `/home/user/kits/first-light/tools/`) around
longitude -81.377, latitude 35.141 from the rasters shipped in the kit's `doc_machine/data/earth` (the kit's CREDITS name NASA Blue
Marble, NASA SRTM and Natural Earth via Wikimedia Commons). City lights are OFF (`LIGHTS=0`: the lights channel is zero).
The two cloud plates are the kit author's own preparation of a NASA cloud composite and are used as shipped.

## Lettering and cards

All words are our own labels, not documents: "1780", "THE CAROLINAS", "THE AMERICAN SOUTH" (orbit); "7 OCTOBER", "1780",
"KINGS MOUNTAIN" (desk). The date card and the blank ruled card are drawn by `tools/km_atlas_art.py`. Fonts: the kit's font files
(SIL Open Font License 1.1: Big Shoulders, Space Grotesk). The note strip ("CAROLINA BORDER") was left out: no cue time was given
for it, and in 16:9 any text on that card is in view from the first frame.

## The sets

The Blender sets, their source code and props are from the "First Light" kit (@brodyautomates), which carries NO licence for the
studio sets: this is a PRIVATE test. Nothing from the kit is in the git repository.
