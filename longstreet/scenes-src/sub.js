// SUB (sub), Longstreet #22, the subscribe bridge between the bridge section and MOVE 2. Style W borrow look (lock v2 = r22).
// Build (from longstreet/): python3 kit/build_scene.py sub nva sub sub --borrow
// nva map px: Orange 901,1443; Gordonsville 845,1544 (the O&A ends there; the line runs on south-west off the map edge); Culpeper 986,1232.
// sub (calm, wide, late summer 1863; no spoken date: the plaque shows the year only): frame 0 = Lee's army in blue boxes along the Rapidan
//   south of Culpeper, the Union army in red boxes north of it (quiet: the boxes shift a little). "Longstreet was on a train": a blue train box
//   (wheel) drops at Orange with Longstreet's banner; "heading for the other end of the Confederacy": it runs down the railroad to Gordonsville to the
//   end of the scene (R1 B8: no static tail) and turns east onto the Virginia Central; a thin blue arrow points on toward Richmond (the first leg,
//   then the Carolinas; m2a starts the journey map at Orange on 9 Sep) off the map edge; "a field you have never seen": the light ahead of it;
//   the subscribe button (BW.O.engage.subscribe, GM overlay) on the subscribing clause.
{
const P = "sub";
const T_LS = at(P, "Longstreet was on a train"), T_TRAIN = at(P, "on a train"), T_HEAD = at(P, "heading for the other end"), T_CONF = at(P, "of the Confederacy"),
  T_NEVER = at(P, "a field you have never seen"), T_MORN = at(P, "the morning after you arrive"), T_SUBS = at(P, "subscribing is how");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08 });
camera([[0, 1080, 1180, 0.92], [T_TRAIN, 1040, 1200, 0.98], [T_CONF + 1.5, 930, 1300, 1.22, "power2.inOut"], [END, 920, 1300, 1.25]]);
BW.dateNow("1863");
BW.legend(0.6, END + 1, [{ name: "Confederates", sub: "Lee's army", color: "#2c57b7" }, { name: "Union", sub: "the Army of the Potomac", color: "#bc2528" }]);
// frame 0: the two armies facing each other across the Rapidan, quiet
[["c1", [990, 1384]], ["c2", [1056, 1364]], ["c3", [1122, 1344]]].forEach(([id, p], i) => { UNIT(id, "allies", p, "infantry", { ech: "XXX" }); B.move(id, 0.3 + i * 0.4, 6, p[0] + 6, p[1] + 3); });
[["u1", [1050, 1215]], ["u2", [1118, 1192]], ["u3", [1186, 1170]]].forEach(([id, p], i) => { UNIT(id, "british", p, "infantry", { ech: "XXX" }); B.move(id, 0.5 + i * 0.4, 6, p[0] - 5, p[1] - 3); });
// "Longstreet was on a train": the train box at Orange + his banner; "heading for the other end of the Confederacy": south-west down the line
const OR = PLACE("orange"), GO = PLACE("gordonsville"), VC1 = [GO[0] + 34, GO[1] + 14], VC2 = [GO[0] + 76, GO[1] + 38], OFF = [GO[0] + 150, GO[1] + 86];
UNIT("tr", "allies", [OR[0] + 26, OR[1] - 30], "supply", { ech: "", t: T_LS + 0.1 });
BANNER("longstreet", "James Longstreet", "sc", "tr", T_LS + 0.15, { side: "west" });
// R1 B8: one even-speed run from Orange down to Gordonsville that lasts to the end of the scene (no static tail); in the last ~1.5 s it turns
//   east-south-east onto the Virginia Central toward Richmond (the map's bottom edge clamps the camera, so the rest of the leg is the arrow)
march("tr", [[OR[0] + 26, OR[1] - 30], OR, [(OR[0] + GO[0]) / 2, (OR[1] + GO[1]) / 2], [GO[0] + 4, GO[1] - 6], [GO[0] + 4 + 14, GO[1] - 6 + 6]], T_TRAIN + 0.3, END - T_TRAIN - 0.3, { dustSize: 20, dustOp: 0.3, n: 40 });
arw({ pts: [[GO[0] + 12, GO[1] + 2], VC1, VC2, OFF], side: "carth", t: T_CONF + 0.2, dur: 1.0, width: AW(1.22, 9) });
focus([GO[0] + 30, GO[1] + 10], 120, T_NEVER + 0.1, T_MORN + 1.2);
// subscribe bridge (1b): the button on the subscribing clause
{ const t = T_SUBS - 0.35; BW.O.engage.subscribe(t, END - 0.1);   // the locked overlay's GM-styled button (silent): the old card's kit ticks (click + bell)
  [1.28, 1.6, 1.85].forEach((d) => SFX("tick", t + d)); }
// BW.tilt([[0, 6, 1.05], [END, 6.3, 1.052]]);   // OFF (owner 2026-12-02: the 3D tilt blurs every frame; sharp without it)
}
