# GEO notes (map agent, Stuart #25, 2026-12-10)

Coordinates are [lat, lon]. File: `GEO.json` (points with `ll`, `src`, `acc_m`, `note`; `lines`; `bbox`; same schema as `wayne/research/GEO.json`).
Keys "area/name": `penwide` (the Peninsula 1862), `rich` (Richmond + the Chickahominy), `ride` (the Ride around McClellan 12-15 Jun 1862 + Yellow
Tavern 1864), `chanc` (Chancellorsville 1-3 May 1863), `brandy` (Brandy Station 9 Jun 1863), `east` (overview VA-MD-PA). `kit/data/places.py` reads
it through `G("key", default)` / `GL("key", default)`.

## How it is made (re-run in this order, from `stuart/`)
1. `python3 tools/geo_lines_st.py` -> `research/geo_lines.json`: period roads + railroads = the modern road / track on the 1862-64 route, from the
   Census TIGERweb Transportation layers (layer 6 = state/US roads as a network + named county roads from layer 8; layer 9 = railroads), routed
   through hand-set via points (Dijkstra over the fetched segments, gaps < 60 m bridged) and simplified (Douglas-Peucker 15-120 m). Cache in
   `research/cache/` (deletable).
2. `python3 tools/geo_derive_st.py` -> `research/geo_derived.json`: bridges / fords = road line x NHD/TIGER river line; stations snapped onto the track.
3. `python3 tools/geo_build_st.py` -> `research/GEO.json` (points written in that script with their sources + the two files above).
Points: OSM (Nominatim + API 0.6, ids in `src`), HMdb markers, `research/FACTS_A.md` / `FACTS_B.md` (their [V]/[C]/[H] tags kept in `src`).
Overpass was not used. NHD (hydro.nationalmap.gov) answered but took ~5 min per name, so the creeks are TIGERweb linear hydrography
(`kit/fetch_rivers_tiger.py`) and NHD only fills the rivers TIGER draws as areas (`tools/nhd_merge_st.py`: Rappahannock, Rapidan, Hazel,
James, York) and the `east` map (`kit/fetch_rivers.py`, layer 4).

## Railroads (period lines = today's tracks on the same alignment)
- Richmond & York River RR = the Norfolk Southern York River line (Richmond - Fair Oaks - Savage's - Dispatch - Tunstall's - White House - West Point).
- RF&P = CSX Richmond - Ashland - Doswell (Hanover Junction). Virginia Central = the CSX (ex-C&O) line Richmond - Atlee - by Hanover Court House -
  Hanover Junction (the last ~1.5 km into Richmond hand-set). Richmond & Petersburg = CSX south. Orange & Alexandria = Norfolk Southern Culpeper -
  Brandy Station - Rappahannock Station (Remington). On `east` all railroads are hand polylines through the towns.

## Corrections to the brief / FACTS estimates
- **Wilderness Church**: FACTS_A ~38.3265,-77.7215 is ~4.5 km too far west (that is near Wilderness Tavern). The church stood where Wilderness Baptist
  Church (rebuilt on the site) is today, 9701 Plank Road: OSM 38.3117,-77.6707. The brief's -77.69 is ~1.7 km west of it.
- **Zoan Church**: OSM Zoan Baptist Church 38.2914,-77.5733 (brief "~-77.57" OK; FACTS_A -77.602 is 2.5 km west).
- **Catharine Furnace**: OSM ruins node 38.2887,-77.6482 (FACTS_A 38.2945,-77.6660 [C] is 1.7 km off).
- **Hazel Grove** OSM battlefield way 38.3036,-77.6516; **Fairview** OSM 38.3072,-77.6431 (both close to the brief).
- **Dowdall's Tavern**: no OSM / marker coordinate; set 0.7 km E of Wilderness Church on the Turnpike (LOW-MED, +-300 m).
- **United States Ford**: derived = the end of today's US Ford Road at the Rappahannock (38.3389,-77.6065) - MED. It sits at the top edge of `chanc`.
- **Fleetwood Hill**: the GNIS "Fleetwood Hill" peak (38.5268,-77.8917) is the north end of the ridge; the fighting ground / Stuart's HQ is on the ridge
  just NE of the depot by the HMdb marker (38.5095,-77.8795); used 38.5110,-77.8830 (+-500 m).
- **Beverly's Ford**: derived = the Rappahannock channel nearest the end of Beverly Ford Road (38.5430,-77.8421), ~0.8 km NE of the HMdb marker.
- **Yew Ridge** (38.540,-77.872) and **Hansbrough Ridge** (38.455,-77.880): estimates, LOW (+-1 km).
- **Tunstall's Station**: the modern Tunstall hamlet node (37.5963,-77.1025) is 2.5 km from the R&YR track; the station is the nearest track point
  (37.5768,-77.0878), LOW-MED. FACTS_A's 37.526,-77.165 [C, low] is 7 km off and not used.
- **Savage's Station**: the marker (37.5078,-77.2656) is 1.6 km S of the track; station = nearest track point 37.5219,-77.2619.
- **Fair Oaks Station** = Nine Mile Road x the R&YR (37.5303,-77.3130). **Bottom's Bridge** = US 60 x the Chickahominy (37.5147,-77.2053).
  **Mechanicsville bridge** (the turnpike over the Chickahominy) 37.5953,-77.3827.
- **Forge Bridge**: VA 155 (the Forge road, Talleysville - Providence Forge - Charles City CH) x the Chickahominy = 37.4292,-77.0385 (brief ~37.40,-77.05;
  FACTS_A ~37.465,-77.022). **Sycamore Springs** = the channel ~1.6 km upstream (37.4325,-77.0561), LOW.
- **White House Landing**: the White House hamlet node 37.5800,-77.0238 (by the R&YR bridge over the Pamunkey); FACTS_A 37.5722,-77.0417 is 1.9 km WSW.
- **Yellow Tavern**: the Stuart monument (HMdb, 37.6615,-77.4535) = where Stuart was shot; the tavern stood ~0.5 km W on the Brook Turnpike.
- **Haw's Shop** (37.670,-77.300), **Linney's Corner** (37.660,-77.270), **Garlick's Landing** (37.633,-77.124), **Kilby's Station**: FACTS_A [C], LOW.
- **Big Bethel**: estimate (37.095,-76.429), LOW.

## Water (what is baked)
- Tidal James, York, Pamunkey, Mattaponi, Chickahominy below Walkers Dam, Hampton Roads, the Bay: TIGERweb areas (maps set `water.nosea`).
- **Chickahominy Lake** (Walkers Dam, 1943) is dropped: the two TIGER "Chickahominy" polygons above the dam are filtered out in places.py `_areas`;
  the river runs as its channel line there. Other reservoirs (Hunting Run, Motts Run, Lake Anna, Swift Creek ...) are never baked (TIGER H2040
  excluded; their streams' TIGER lines that trace the reservoirs are not used on `chanc`).
- The Chickahominy bottom on `rich` / `ride` is the kit swamp (`swamp` key: HAND <= 3 m within 1.3-1.5 km of the channel).

## Map extents
- `penwide` was first baked at (37.38,-77.02) to keep Fort Monroe in frame; re-centred to (37.51,-77.22) at the coordinator's request so the `rich`
  landing box sits mid-frame (dive void above, Custer decisions 14/18). Fort Monroe and Hampton are now off the SE edge; Yorktown + Williamsburg stay in.
