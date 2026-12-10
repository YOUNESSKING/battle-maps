// SUB (sub), Custer #23, the subscribe bridge between MOVE 1 and MOVE 2. Style W borrow look (lock v2 = r22). Calm: no smoke preset, no gunfire.
// Build (from custer/): python3 kit/build_scene.py sub east sub sub --borrow ; then python3 tools/flag_dates.py sub (US 35-star for 1864)
// FACTS (FACT_NOTES, Bridge): the Michigan Brigade at Third Winchester (Opequon), 19 Sep 1864, in the great cavalry charge that smashed Early's
//   left [V]; Custer given the 3rd Cavalry Division, late Sep 1864, under Sheridan in the Shenandoah Valley [V].
// east map px (kit/proj.py): Gettysburg 1684,208; Frederick 1618,405; Harpers Ferry 1499,447; Winchester 1344,513 (painted town, no baked name);
//   Middletown 1302,587; Strasburg 1272,605; New Market 1160,765; baked "valley" road Harpers Ferry -> Winchester -> Strasburg -> Staunton.
// sub (calm, wide -> Winchester -> the valley): "After Gettysburg": label; the Michigan box rides south from Gettysburg toward the Potomac
//   ("fought on for almost two more years"); "September eighteen sixty-four": plaque SEPTEMBER 1864; "at Winchester": label, camera in, Early's
//   line east of the town (red), Sheridan's infantry facing it (blue); "the great cavalry charge": two blue cavalry boxes charge down onto the
//   north end; "smashed the left flank": it is hit and routs, the rest of the red line falls back south; "Jubal Early's army": his banner;
//   "Custer was given a whole division": a blue cavalry XX box + Custer's banner; "Philip Sheridan": his banner; "in the Shenandoah Valley":
//   label, the camera pulls back down the valley, the blue army moves up it toward Middletown; "a lost morning into a won day": the light
//   on Middletown / Cedar Creek (move 2's field, not named yet); the subscribe button on the subscribing clause.
// Voice pauses (scene s): 1.15-1.45, 4.56-5.14, 7.14-7.51, 8.40-8.91, 14.20-14.65, 15.38-15.60, 19.31-19.49, 20.87-21.48, 24.16-24.80, 26.68, 29.57, 31.40.
{
const P = "sub";
const T_AFTER = at(P, "After Gettysburg"), T_FOUGHT = at(P, "fought on"), T_SEPT = at(P, "September eighteen sixty-four"), T_WIN = at(P, "at Winchester"),
  T_GREAT = at(P, "the great cavalry charge"), T_SMASH = at(P, "smashed the left flank"), T_EARLY = at(P, "Jubal Early's army"), T_SOON = at(P, "Soon after"),
  T_CUS = at(P, "Custer was given"), T_SHER = at(P, "Philip Sheridan"), T_VALLEY = at(P, "in the Shenandoah Valley"), T_LOST = at(P, "a lost morning"),
  T_SUBS = at(P, "subscribing is how");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08 });
// fix r1 (critic A 12): the Winchester beat is framed north-west of the town so the baked "Washington" name (map 1385-1714 x 615-661) sits
// below the frame's bottom edge (cy + 540 / s <= 613); the valley + its label come in on "in the Shenandoah Valley"
camera([[0, 1540, 420, 1.02], [T_SEPT - 0.4, 1470, 450, 1.1], [T_WIN + 0.6, 1350, 374, 2.3, "power2.inOut"], [T_SOON, 1352, 375, 2.3],
  [T_SHER - 0.2, 1354, 376, 2.28], [T_VALLEY + 1.4, 1270, 620, 1.3, "power2.inOut"], [T_LOST + 0.6, 1290, 600, 1.42, "power2.inOut"], [END, 1294, 596, 1.45]]);
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
BW.dateNow("JULY 1863");
B.date("SEPT. 1864", T_SEPT + 0.05);   // "SEPTEMBER 1864" overflows the year-only plaque field
SFX("tick", T_SEPT + 0.15);   // audit: the tick was commented out by the line above
BW.legend(T_SHER + 1.0, END + 1, [{ name: "Union", sub: "Sheridan + Custer", color: "#2c57b7" }, { name: "Confederates", sub: "Early's army", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// "After Gettysburg": label; the Michigan box rides south (frame 0: on screen at Gettysburg)
PLACE_LABEL("Gettysburg", [1684, 208], T_AFTER + 0.05, { dx: 0, dy: -40, size: 24 });
UNIT("c1", "allies", [1684, 226], "cavalry", { ech: "X", name: "MICHIGAN", nameAt: T_FOUGHT });
march("c1", [[1684, 226], [1650, 320], [1618, 405], [1540, 434], [1499, 447], [1452, 432], [1408, 418]], 0.4, T_WIN - 0.6, { dustSize: 18, dustOp: 0.3 });
// "at Winchester": label; Early's line east of the town (red), Sheridan's infantry facing it (blue), both drop in on the word
PLACE_LABEL("Winchester", [1344, 513], T_WIN + 0.05, { dx: -78, dy: -6, size: 32 });
const RL = [["r1", [1392, 474]], ["r2", [1396, 514]], ["r3", [1394, 554]]];
RL.forEach(([id, p], i) => UNIT(id, "british", p, "infantry", { ech: "XX", t: T_WIN + 0.2 + i * 0.12 }));
UNIT("u1", "allies", [1458, 506], "infantry", { ech: "XX", t: T_WIN + 0.5 }); UNIT("u2", "allies", [1460, 556], "infantry", { ech: "XX", t: T_WIN + 0.62 });
UNIT("c2", "allies", [1462, 426], "cavalry", { ech: "X", t: T_GREAT + 0.1 });
// "the great cavalry charge that smashed the left flank": the two cavalry boxes charge down onto the north end; it is hit and routs
{ const tg = B.units.c1.el.querySelector(".tag"); if (tg) tl.to(tg, { autoAlpha: 0, duration: 0.3 }, T_GREAT + 0.2); }   // fix r1: the tag would sit on r1 after the charge
march("c1", [[1408, 418], [1398, 450]], T_GREAT + 0.3, T_SMASH - T_GREAT + 0.1, { dustSize: 24, dustOp: 0.5, trail: false });
march("c2", [[1462, 426], [1436, 440]], T_GREAT + 0.4, T_SMASH - T_GREAT + 0.1, { dustSize: 24, dustOp: 0.5, trail: false });
BW.hit("r1", T_SMASH + 0.5, { from: [1398, 450], at: [1392, 474], loss: 0.15, marks: 2, shaken: true, until: END });
BW.rout("r1", T_SMASH + 1.3, { dir: [-0.6, 0.8], n: 4, seed: 71 });
// "Jubal Early's army": his banner; the rest of his line falls back south (toward Strasburg)
BANNER("early", "Jubal Early", "gb", "r2", T_EARLY + 0.05, { side: "west" });
march("r2", [[1396, 514], [1368, 560], [1310, 620], [1236, 640]], T_EARLY + 0.9, 7.0, { dustSize: 18, dustOp: 0.3, trail: false });
march("r3", [[1394, 554], [1356, 604], [1290, 650], [1226, 684]], T_EARLY + 1.1, 7.0, { dustSize: 18, dustOp: 0.3, trail: false });
// "Custer was given a whole division of his own": a cavalry XX box + Custer's banner; "Philip Sheridan": his banner on the infantry
UNIT("cd", "allies", [1438, 470], "cavalry", { ech: "XX", t: T_CUS + 0.1 });
hideU(["c1", "c2"], T_CUS + 0.3);
BANNER("custer", "George A. Custer", "us", "cd", T_CUS + 0.2, { side: "nw" });
BANNER("sheridan", "Philip Sheridan", "us", "u2", T_SHER + 0.05, { side: "ne" });
// "in the Shenandoah Valley": label; the blue army moves up the valley behind Early (toward Middletown / Cedar Creek)
PLACE_LABEL("Shenandoah Valley", [1122, 788], T_VALLEY + 0.4, { dx: 0, dy: 0, size: 30, rot: -38 });
march("cd", [[1438, 470], [1400, 474], [1350, 536], [1316, 562]], T_VALLEY + 0.2, 4.6, { dustSize: 18, dustOp: 0.3 });
march("u1", [[1458, 506], [1410, 540], [1330, 572], [1290, 596]], T_VALLEY + 0.35, 4.6, { dustSize: 18, dustOp: 0.3 });
march("u2", [[1460, 556], [1400, 576], [1352, 600], [1334, 616]], T_VALLEY + 0.5, 4.6, { dustSize: 18, dustOp: 0.3 });
// "a lost morning into a won day": the light on Middletown / Cedar Creek
focus([1300, 600], 85, T_LOST + 0.1, T_SUBS - 0.2);
// subscribe bridge (1b): the button on the subscribing clause (locked overlay; kit ticks for click + bell)
{ const t = T_SUBS - 0.35; BW.O.engage.subscribe(t, END - 0.1); [1.28, 1.6, 1.85].forEach((d) => SFX("tick", t + d)); }
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32], { show: true });
}
