// SUB (sub), Winfield Scott Hancock #26, the subscribe bridge between MOVE 1 and MOVE 2. Style W borrow look (LOCK v2 = r22), content only.
// Calm: no gunfire, no smoke preset. Build (from hancock/): python3 kit/build_scene.py sub east sub sub --borrow
// Model: scenes-src-stuart-ref/sub.js. Map `east` (z8, 477 m / map px). Map px: Fredericksburg 1430,915; Culpeper 1332,875; Winchester 1301,709;
//   Chambersburg 1393,531; Gettysburg 1471,557; Frederick 1439,655; Taneytown 1482,598; Washington 1507,777 (baked name 1187-1483 x 737-787).
// Voice (voice.wav silences, scene s = film s - 304.15): "So what do you do when you ride onto a battlefield where your army is already beaten,"
//   0.00-4.70 ("ride onto a battlefield" ~1.5, "already beaten" ~3.9) | "and you are not even the senior general there?" 5.15-7.37 ("the senior
//   general" ~6.3) | "That's the kind of question we answer here," 8.03-10.01 | "and subscribing is how you catch the next one." 10.36-12.90
//   ("subscribing" ~10.6) | "Here's what Hancock did." 13.53-14.99 | silence to 16.49.
// FACTS: June 1863 Lee's army north through the Shenandoah into Pennsylvania, the Union army north on the east side to cover Washington [S]; the
//   question previews move 2 (Hancock sent to Cemetery Hill over Howard, FACT_NOTES) without naming Gettysburg or Howard (not spoken here).
// Beats: frame 0: plaque 1863; Lee's army (red) marches north up the Valley into Pennsylvania, the Union army (blue) north on the east side
//   (both moving: not idle); "ride onto a battlefield": a blue rider + Hancock's banner rides north to the field; "already beaten": the two blue boxes
//   on the field are hit and fall back; "the senior general there": a gold ring on one of them; "That's the kind of question": the camera eases
//   in; "subscribing": the subscribe button; "Here's what Hancock did": his banner pulses, the focus light on the field.
{
const P = "sub";
const _p = [at(P, "ride onto a battlefield"), at(P, "already beaten"), at(P, "the senior general there"), at(P, "That's the kind of question"),
  at(P, "subscribing is how"), at(P, "Here's what Hancock did")];
const W_ = { ride: 1.5, beaten: 3.9, senior: 6.3, kind: 8.03, subs: 10.6, how: 13.53 };
LIVING({ clouds: 0.08 });
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const DUST = { trail: false, dustSize: 12, dustOp: 0.35 };
camera([[0, 1420, 720, 1.5], [W_.ride + 0.5, 1430, 690, 1.6, "sine.inOut"], [W_.kind, 1450, 640, 2.1, "sine.inOut"], [W_.subs + 0.4, 1455, 625, 2.25, "sine.inOut"],
  [END, 1462, 600, 2.5, "sine.inOut"]]);
BW.dateNow("1863");
BW.legend(0.3, W_.subs - 0.5, [{ name: "Union", sub: "Hancock", color: "#2c57b7" }, { name: "Confederates", sub: "the enemy", color: "#bc2528" }]);
// frame 0: Lee's army north up the Valley (Winchester -> Chambersburg -> toward the field), the Union army north on the east side (Frederick)
const RA = { r0: [[1305, 760], [1318, 690], [1365, 600], [1428, 548]], r1: [[1290, 700], [1330, 640], [1390, 560], [1440, 520]] };
Object.entries(RA).forEach(([id, r], i) => { UNIT(id, "british", r[0], "infantry", { ech: "XXX" }); march(id, r, 0.1 + 0.2 * i, 5.5, DUST); });
const UA = { u0: [[1520, 810], [1505, 715], [1470, 640], [1458, 612]], u1: [[1545, 790], [1530, 700], [1505, 640], [1498, 615]] };
Object.entries(UA).forEach(([id, r], i) => { UNIT(id, "allies", r[0], "infantry", { ech: "XXX" }); march(id, r, 0.2 + 0.2 * i, 6.5, DUST); });
// the two beaten corps on the field (north of the town's place, not named): on screen from frame 0, hit on "already beaten", fall back south
UNIT("g0", "allies", [1462, 545], "infantry", { ech: "XX" }); UNIT("g1", "allies", [1488, 552], "infantry", { ech: "XX" });
BW.hit("g0", W_.beaten + 0.1, { from: [1440, 525], at: [1462, 545], loss: 0.06, marks: 1 }); BW.hit("g1", W_.beaten + 0.2, { from: [1450, 520], at: [1488, 552], loss: 0.06, marks: 1 });
march("g0", [[1462, 545], [1468, 568]], W_.beaten + 0.5, 1.6, DUST); march("g1", [[1488, 552], [1484, 575]], W_.beaten + 0.6, 1.6, DUST);
// "ride onto a battlefield": a blue rider + Hancock's banner rides north to the field
UNIT("hk", "allies", [1490, 650], "cavalry", { ech: "", t: W_.ride - 0.05 });
march("hk", [[1490, 650], [1484, 620], [1476, 592]], W_.ride + 0.3, 4.2, DUST);
const HB = BANNER("hancock", "Winfield Scott Hancock", "us", "hk", W_.ride + 0.1, { side: "east" });
// "the senior general there": a gold ring on one of the beaten corps (its general outranked Hancock)
{ const blk = BLK("g0"), d = document.createElement("div");
  d.style.cssText = `position:absolute;left:${blk.offsetLeft - 9}px;top:${blk.offsetTop - 9}px;width:${blk.offsetWidth + 18}px;height:${blk.offsetHeight + 18}px;box-sizing:border-box;border:6px solid #f3cf5a;border-radius:4px;box-shadow:0 0 22px 9px rgba(255,212,90,.85);pointer-events:none;opacity:0`;
  blk.parentElement.appendChild(d); tl.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.25, immediateRender: false }, W_.senior); tl.to(d, { opacity: 0, duration: 0.4 }, W_.senior + 1.4); }
// "That's the kind of question we answer here": the red army pulses (the enemy he will face)
Object.keys(RA).forEach((id, i) => PULSE(BLK(id), W_.kind + 0.4 + i * 0.12, 1.15));
// subscribe (locked overlay; the kit ticks for click + bell)
{ const t = W_.subs - 0.35; BW.O.engage.subscribe(t, END - 0.1); [1.28, 1.6, 1.85].forEach((d) => SFX("tick", t + d)); }
// "Here's what Hancock did": his banner pulses, the focus light on the field
PULSE(HB.firstElementChild, W_.how + 0.1, 1.15);
focus([1470, 570], 30, W_.how + 0.2, END + 1);
}
