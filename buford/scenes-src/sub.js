// SUB (sub), John Buford #28, the subscribe bridge between MOVE 1 and MOVE 2. Style W borrow look (LOCK v2 = r22), content only.
// Calm: no gunfire, no smoke preset. Build (from buford/): python3 kit/build_scene.py sub east sub sub --borrow
// Model: Stuart #25 / Hancock #26 sub.js. Map `east` (z8, 477 m / map px). Map px: Manassas Junction 1427,811; Centreville 1435,790; Culpeper
//   1332,875; Brandy Station 1351,869; Rappahannock Station 1366,861 (the river runs NW-SE through it); Washington 1507,777 (baked name
//   1187-1483 x 737-787: wholly in frame, boxes and banners kept off it); Richmond's baked name 1164-1416 x 1068-1114 (kept below the frame).
// FACTS: after Second Manassas (Aug 1862) the armies faced each other in Virginia; by June 1863 Lee's army round Culpeper, Stuart's cavalry at
//   Brandy Station, the Union cavalry across the Rappahannock (move 2). The question previews move 2 without naming Stuart or Brandy Station
//   (not spoken here: no name, no label, no NEXT caption).
// Beats (voice pauses 2.22-2.83, 7.49-8.07, 9.98-10.33, 12.81-13.46, end 14.67-16.19):
//   frame 0: plaque 1862; Pope's beaten army (blue) falls back NE toward Washington, Lee's army (red) at Manassas (both moving). "only the
//   beginning": the red boxes pulse. "So how do you": plaque 1863, both armies march south to the Rappahannock. "the most famous cavalryman in the
//   South": a red cavalry box at Brandy Station with a gold ring; "in his own camp": a blue cavalry box across the river + a thin blue arrow at
//   the camp (stops short). "That's the kind of question": the camera eases in, the red boxes pulse. "subscribing": the subscribe button.
//   "Here's how Buford did it": Buford's banner on the blue cavalry box, the light on the river crossing.
{
const P = "sub";
const T_BEG = at(P, "only the beginning"), T_SO = at(P, "So how do you"), T_FAM = at(P, "the most famous cavalryman"), T_CAMP = at(P, "in his own camp"),
  T_KIND = at(P, "That's the kind of question"), T_SUBS = at(P, "subscribing is how"), T_HOW = at(P, "Here's how Buford");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08 });
camera([[0, 1420, 835, 3.0], [T_SO, 1416, 840, 3.0], [T_FAM + 0.8, 1395, 852, 3.25, "sine.inOut"], [T_KIND + 0.4, 1392, 855, 3.3],
  [T_SUBS + 1.0, 1398, 852, 3.2, "sine.inOut"], [T_HOW, 1396, 852, 3.22], [END, 1380, 862, 3.6, "power2.inOut"]]);
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const DUST = { trail: false, dustSize: 12, dustOp: 0.35 };
BW.dateNow("1862");
// full r1 (critic B nice): the plaque stays 1862 through the bridge; it rolls to 1863 on "In June eighteen sixty-three" (m2a)
BW.legend(0.3, T_SUBS - 0.5, [{ name: "Union", sub: "the Union army", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }]);
// frame 0: Pope's beaten army falls back NE (off Washington's baked name), Lee's army at Manassas
const UA = { u1: [[1468, 822], [1492, 812]], u2: [[1440, 842], [1468, 840]] };
Object.entries(UA).forEach(([id, r], i) => { UNIT(id, "allies", r[0], "infantry", { ech: "XXX" }); march(id, r, 0.1 + i * 0.15, T_SO - 0.4, DUST); });
const RA = { r1: [[1392, 830], [1405, 822]], r2: [[1360, 852], [1380, 846]] };
Object.entries(RA).forEach(([id, r], i) => { UNIT(id, "british", r[0], "infantry", { ech: "XXX" }); march(id, r, 0.2 + i * 0.15, T_SO - 0.5, DUST); });
// "Second Manassas was only the beginning": the red boxes pulse
Object.keys(RA).forEach((id, i) => PULSE(BLK(id), T_BEG + 0.1 + i * 0.1, 1.18));
// "So how do you ...": both armies march south to the Rappahannock (June 1863: Lee round Culpeper, the Union army across the river)
march("r1", [[1405, 822], [1382, 860], [1352, 900]], T_SO + 0.1, 2.6, DUST);
march("r2", [[1380, 846], [1342, 852], [1302, 862]], T_SO + 0.2, 2.6, DUST);
march("u1", [[1492, 812], [1488, 845], [1482, 872]], T_SO + 0.15, 2.6, DUST);
march("u2", [[1468, 840], [1466, 834], [1462, 826]], T_SO + 0.25, 2.6, DUST);
// "the most famous cavalryman in the South": a red cavalry box at Brandy Station, a gold ring round it (no name: not spoken)
UNIT("st", "british", [1347, 873], "cavalry", { ech: "", t: T_FAM - 0.05 });
{ const blk = BLK("st"), d = document.createElement("div");
  d.style.cssText = `position:absolute;left:${blk.offsetLeft - 9}px;top:${blk.offsetTop - 9}px;width:${blk.offsetWidth + 18}px;height:${blk.offsetHeight + 18}px;box-sizing:border-box;border:6px solid #f3cf5a;border-radius:4px;box-shadow:0 0 22px 9px rgba(255,212,90,.85);pointer-events:none;opacity:0`;
  blk.parentElement.appendChild(d); tl.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.25, immediateRender: false }, T_FAM + 0.5); tl.to(d, { opacity: 0, duration: 0.4 }, T_KIND + 0.2); }
// "in his own camp": a blue cavalry box across the river, a thin blue arrow at the camp (stops short)
UNIT("bc", "allies", [1392, 836], "cavalry", { ech: "" , t: T_CAMP - 0.1 });
arw({ pts: [[1386, 842], [1372, 856], [1360, 864]], side: "carth", t: T_CAMP + 0.2, dur: 0.9, width: AW(3.25, 9) });
// "That's the kind of question we answer here": the red boxes pulse
["r1", "r2", "st"].forEach((id, i) => PULSE(BLK(id), T_KIND + 0.4 + i * 0.1, 1.15));
// subscribe (locked overlay; the kit ticks for click + bell)
{ const t = T_SUBS - 0.35; BW.O.engage.subscribe(t, END - 0.1); [1.28, 1.6, 1.85].forEach((d) => SFX("tick", t + d)); }
// "Here's how Buford did it": his banner on the blue cavalry box, the light on the crossing
BANNER("buford", "John Buford", "us", "bc", T_HOW + 0.05, { side: "se" }); SFX("hit", T_HOW + 0.1);
focus([1368, 858], 34, T_HOW + 0.3, END + 1);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14], { show: true });
}
