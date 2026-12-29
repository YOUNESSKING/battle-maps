"""What each map of this film shows (read by kit/make_w.py, make_m.py, water.py, swamp.py, relief_km.py). The windows are in ../../maps.json.
Every coordinate comes from research/GEO.json (each point: ll, src, acc_m, note). Full worked example: kingsmountain/kit/data/places.py."""
import json as _json, os as _os
_D = _os.path.dirname(_os.path.abspath(__file__))
_G = _json.load(open(_os.path.join(_D, "..", "..", "research", "GEO.json")))
G = lambda k: tuple(_G["points"][k]["ll"])
GL = lambda k: [tuple(p) for p in _G["lines"][k]["ll"]]
W2 = lambda f, p: dict(forest=f, patches=p)            # f = share of woods (kmridge .72, km14 .74, kmwide .46, carolinas .54, east .52), p = open patches
CREST = []                                             # the battle height's crest line [(lat, lon), ...], or []
BORDERS = {}                                           # {map: [line, ...]} for the faint dashed line (maps.json "border": true)
_A = (-90, 90, -180, 180)                              # keep box: lat0, lat1, lon0, lon1
# one entry per map; the numbers below are the Kings Mountain ones for that scale, keep them
_Z16 = dict(s=2.2, ferry_scale=2.2, label_k=1.0, relief_ex=4.0, tie=200, water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True))
_Z14 = dict(s=1.6, ferry_scale=2.2, label_k=1.0, relief_ex=4.0, tie=200, water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True))
_Z11 = dict(s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=3.0, tie=60, water=dict(blur=3.0, pier=2, chan=3, island=1500, lake=20000, nosea=True))
_Z9 = dict(s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=6.0, tie=24, water=dict(blur=2.0, pier=1, chan=2, island=600, lake=30000))
_Z7 = dict(s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=20.0, tie=16, water=dict(blur=1.6, pier=1, chan=1, island=400, lake=30000))
_NONE = dict(creeks=0, swamp=None, towns={}, roads=[], rails=[], ferries=[], relief=[], mounds=[])
_R = lambda s: [(n, float(w), _A) for n, w in (x.rsplit(" ", 1) for x in s.split("; "))]
_HOME = _R("Susquehanna River 4.6; Potomac River 4.6; Delaware River 4.4; Ohio River 4.4; Shenandoah River 3.4; South Fork Shenandoah River 2.8; North Fork Shenandoah River 2.6; West Branch Susquehanna River 3.6; Juniata River 3.2; Raystown Branch Juniata River 2.4; Frankstown Branch Juniata River 2.0; Little Juniata River 1.8; "
    "Monongahela River 3.6; Allegheny River 3.8; Youghiogheny River 2.8; Casselman River 1.9; Cheat River 2.6; Tygart Valley River 2.6; West Fork River 2.2; Buckhannon River 1.7; Conemaugh River 2.4; Kiskiminetas River 2.4; Loyalhanna Creek 1.7; "
    "North Branch Potomac River 3.0; South Branch Potomac River 2.8; Cacapon River 2.2; Savage River 1.6; Monocacy River 2.6; Antietam Creek 2.0; Conococheague Creek 2.2; Opequon Creek 2.0; Back Creek 1.7; Catoctin Creek 1.7; Goose Creek 1.9; Occoquan River 2.0; Bull Run 1.6; "
    "Rappahannock River 3.4; Rapidan River 2.6; Mattaponi River 2.4; North Anna River 2.0; South Anna River 1.9; Pamunkey River 2.6; South River 1.8; North River 1.8; Rivanna River 2.0; James River 3.6; Patuxent River 2.8; Little Patuxent River 1.7; Anacostia River 1.8; Patapsco River 2.6; "
    "South Branch Patapsco River 1.6; North Branch Patapsco River 1.6; Gunpowder Falls 2.0; Little Gunpowder Falls 1.6; Deer Creek 1.6; Conowingo Creek 1.5; Octoraro Creek 1.7; Conestoga River 2.0; Swatara Creek 2.0; Conodoguinet Creek 2.0; Yellow Breeches Creek 1.7; Sherman Creek 1.7; "
    "Conewago Creek 1.8; Codorus Creek 1.7; Penns Creek 1.7; Schuylkill River 3.2; Lehigh River 2.4; Brandywine Creek 2.0; Tulpehocken Creek 1.6; Elk River 2.2; Sassafras River 2.2; Chester River 2.6; Choptank River 2.6; Nanticoke River 2.6; Wicomico River 2.2; Marshyhope Creek 1.7; "
    "Raritan River 2.0; Rancocas Creek 1.8; Maurice River 2.0; Mullica River 2.0; Great Egg Harbor River 2.0")
_WIDE = _R("Potomac River 4.2; North Branch Potomac River 3.0; South Branch Potomac River 2.8; Shenandoah River 3.4; Monocacy River 2.8; Antietam Creek 2.2; Conococheague Creek 2.4; Opequon Creek 2.2; Catoctin Creek 2.0; Back Creek 1.9; Little Antietam Creek 1.6; East Branch Antietam Creek 1.6; West Branch Antietam Creek 1.6; Cacapon River 2.2; Sleepy Creek 1.7; "
    "Goose Creek 2.0; Seneca Creek 1.7; Patuxent River 2.0; Patapsco River 2.0; South Branch Patapsco River 1.7; Licking Creek 1.8; Tonoloway Creek 1.6; Marsh Creek 1.7; Rock Creek 1.6; Double Pipe Creek 1.7; Big Pipe Creek 1.7; Little Pipe Creek 1.7; Toms Creek 1.6; Owens Creek 1.5; "
    "Fishing Creek 1.5; Linganore Creek 1.7; Bennett Creek 1.5; Beaver Creek 1.4; Little Catoctin Creek 1.4; Israel Creek 1.4; Conewago Creek 1.8; Bull Run 1.6; Conodoguinet Creek 1.8; Evitts Run 1.4; Bullskin Run 1.4")
_BF = _R("Potomac River 14; Antietam Creek 3.8; Little Antietam Creek 2.2; Beaver Creek 2.0; Rockymarsh Run 1.9; Town Run 1.8; Marsh Run 1.8; Israel Creek 1.8; Little Catoctin Creek 1.8; Rattlesnake Run 1.7; Elk Branch 1.7; Sharmans Branch 1.7; Dog Creek 1.7")
_Z16R = _R("Potomac River 55; Antietam Creek 8; Little Antietam Creek 4; Marsh Run 3; Sharmans Branch 3")
_N = lambda r: [x[0] for x in r]
WOODS = [[tuple(p) for p in v["ll"]] for k, v in _G["lines"].items() if k.startswith("woods/")]                    # the woodlots of 1862 (1904 atlas)
WOODS += [[tuple(p) for p in w] for w in _json.load(open(_os.path.join(_D, "..", "..", "research", "WOODS_outside_atlas.json")))["polys"]]   # outside the atlas sheet: today's woods
ROADS = [(k.split("/")[1], GL(k)) for k in _G["lines"] if k.startswith("road/")]
_SH = lambda r: {"sharpsburg": ("Sharpsburg", *G("ant/sharpsburg"), r, False, "", 1763)}
_F = dict(creeks=0, swamp=None, rails=[], ferries=[], relief=[], mounds=[], keep=[], woods=WOODS, roads=ROADS)
_HK = ("ant/sharpsburg", "home/harpers_ferry", "home/frederick", "home/hagerstown", "home/washington", "home/baltimore", "home/harrisburg", "home/york", "home/chambersburg", "home/carlisle")
BORDERS = {"home": [GL("home/mason_dixon")]}
MAPS = {
    "home": dict(**_Z9, **_NONE, nhd=_N(_HOME), rivers=_HOME, keep=[(*G(k), 6500) for k in _HK], w_args=W2(0.54, 5)),
    "field": dict(**_Z14, **_F, towns=_SH(62), nhd=_N(_BF), rivers=_BF, w_args=W2(0.74, 6)),
    "wide": dict(**_Z11, **_NONE, nhd=_N(_WIDE), rivers=_WIDE, keep=[(*G(k), 1500) for k in ("ant/sharpsburg", "home/harpers_ferry", "home/frederick", "home/hagerstown")], w_args=W2(0.46, 5)),
    "close": dict(**_Z14, **_F, towns=_SH(62), nhd=_N(_BF), rivers=_BF, w_args=W2(0.74, 6)),
    "north": dict(**_Z16, **_F, towns={}, nhd=_N(_Z16R), rivers=_Z16R, w_args=W2(0.72, 5)),
    "lane": dict(**_Z16, **_F, towns={}, nhd=_N(_Z16R), rivers=_Z16R, w_args=W2(0.72, 5)),
    "bridge": dict(**_Z16, **_F, towns=_SH(90), nhd=_N(_Z16R), rivers=_Z16R, w_args=W2(0.72, 5)),
    # the second desk sheet: no baked road or town (desk/sheet2j.py prints them)
    "valley": dict(**_Z14, **{**_F, "roads": []}, towns={}, nhd=_N(_BF), rivers=_BF, w_args=W2(0.74, 6)),
}
PLACES = {k.split("/")[-1]: tuple(v["ll"]) for k, v in _G["points"].items()}
_rl = _os.path.join(_D, "river_lines.json")
RIVER_LINES = {k: [tuple(p) for p in v] for k, v in _json.load(open(_rl)).items()} if _os.path.exists(_rl) else {}
