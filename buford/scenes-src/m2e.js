// M2E (m2-8), John Buford #28, MOVE 2 THE FORD -> MOVE 3 bridge: three weeks later Buford's division rides north ahead of the Union army toward a
// crossroads town in Pennsylvania. Style W borrow look (LOCK v2 = r22), content only. No fire (no smoke preset; BW.gl not called).
// Build (from buford/): python3 kit/build_scene.py m2e east m2-8 m2-8 --borrow
// Map `east` (z8, 477 m / map px). Map px: Winchester 1301,709; Chambersburg 1393,531; Frederick 1439,655; Gettysburg 1471,557 (NOT baked, NOT spoken
//   here: no label, a ring + the light only); Washington 1507,777 (baked name 1187-1483 x 737-787); Harrisburg's baked name ~1550-1830 x 410-460
//   (kept above the frame: top edge >= 465 at the end).
// ARCHIVE INSERT (archive_inserts.json): "Three weeks later," .. "ahead of the whole Union army," (~0-5.9 s) covers the map (Brandy Station sketch):
//   the armies march under it; the visible beat is the end, "toward a crossroads town in Pennsylvania" (~6.0-10.3 s).
// FACTS (FACT_NOTES): late June 1863 Lee's army north through the Shenandoah into Pennsylvania; the Union army north east of it; Buford's division
//   ahead of it toward Gettysburg (30 June: move 3).
// Beats (voice pauses 0.99-1.40, 3.60-4.07, 5.83-6.28, end 8.81-10.34): frame 0: plaque JUNE 1863; Lee's two corps (red) march north up the Valley,
//   the Union army (blue) north from Washington, Buford's cavalry box ahead of it (his banner on "Buford's division", under the archive). After the
//   archive: a thin red arrow north and a thin blue arrow toward the town; "a crossroads town": the camera eases in to the town, a gold ring;
//   "in Pennsylvania": the light on the town, Buford's banner pulses.
{
const P = "m2-8";
const T_BUFD = at(P, "Buford's division"), T_TOWN = at(P, "toward a crossroads town"), T_PA = at(P, "in Pennsylvania");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "day" });
camera([[0, 1420, 680, 2.8], [T_TOWN - 0.6, 1432, 650, 3.0, "sine.inOut"], [T_TOWN + 1.6, 1455, 600, 4.0, "power2.inOut"], [END, 1458, 598, 4.1, "sine.inOut"]]);
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
{ const el = BW.date("June", 0, null, false, { month: "1863", day: "June", note: "x" }); tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }   // full r1 (critic A nice 4): the two-line plaque "1863 / June" (was caps JUNE 1863)
BW.legend(0.3, END + 1, [{ name: "Union", sub: "Buford's division, the Union army", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }]);
// frame 0: Lee's two corps north up the Valley (Winchester -> Chambersburg), the Union army north from Washington, Buford ahead of it
const DUST = { trail: false, dustSize: 12, dustOp: 0.35 };
const RA = { l1: [[1300, 720], [1330, 650], [1365, 590], [1384, 548]], l2: [[1268, 760], [1300, 690], [1335, 635], [1356, 604]] };
Object.entries(RA).forEach(([id, r], i) => { UNIT(id, "british", r[0], "infantry", { ech: "XXX" }); march(id, r, 0.2 + i * 0.2, END - 0.6, DUST); });
const UA = { u1: [[1500, 822], [1470, 745], [1450, 690], [1444, 655]], u2: [[1522, 812], [1508, 750], [1496, 700], [1492, 668]] };
Object.entries(UA).forEach(([id, r], i) => { UNIT(id, "allies", r[0], "infantry", { ech: "XXX" }); march(id, r, 0.3 + i * 0.2, END - 0.8, DUST); });
UNIT("bf", "allies", [1466, 716], "cavalry", { ech: "XX" });
march("bf", [[1466, 716], [1462, 675], [1462, 640], [1464, 606]], 0.2, END - 0.6, DUST);
const BUF = BANNER("buford", "John Buford", "us", "bf", T_BUFD + 0.05, { side: "sw" });   // clear of the ring on the town
// after the archive: the thin arrows (red north up the Valley, blue ahead of Buford toward the town)
arw({ pts: [[1345, 640], [1370, 590], [1392, 540]], side: "rome", t: 6.1, dur: 1.0, width: AW(3.0, 9) });
arw({ pts: [[1464, 640], [1466, 610], [1469, 578]], side: "carth", t: 6.35, dur: 1.0, width: AW(3.4, 9) });
// "toward a crossroads town in Pennsylvania": the camera eases in to the town, a gold ring; the light on the town, his banner pulses
{ const r = 26, el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><svg width="${2 * r + 12}" height="${2 * r + 12}" viewBox="${-r - 6} ${-r - 6} ${2 * r + 12} ${2 * r + 12}" style="position:absolute;left:${-r - 6}px;top:${-r - 6}px;display:block;overflow:visible">
  <circle r="${r}" fill="none" stroke="#1a1410" stroke-width="7" opacity=".55"/><circle r="${r}" fill="none" stroke="#e8c15a" stroke-width="3.6"/></svg></div>`, 1471, 557, {}));
  tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: "power2.out", immediateRender: false }, T_TOWN + 0.4); SFX("hit", T_TOWN + 0.5); }
focus([1471, 557], 22, T_PA + 0.05, END + 1);
PULSE(BUF.firstElementChild, T_PA + 0.3, 1.12);
if (GD.var.audit) LABEL_AUDIT([1, 3, 5, 7, 9], { show: true });
}
