// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later. The locked engine draws a
// priming-pan spark 2 frames before each shot; with a dense ripple the 2nd shot's pan lit the frame before the 1st flash (flash-sync gate).
{ const _mv = BW.musketVolley; BW.musketVolley = (pts, t0, span, n, o = {}) => { const f0 = Math.round(t0 * 30) / 30 + 0.001;
    BW.musketShot(pts[0], f0, o.aim ? { aim: o.aim(pts[0][0], pts[0][1]) } : {}); return _mv(pts, f0 + 2 / 30, span, Math.max(1, n - 1), o); }; }
// M1E (m1-6), Custer #23, MOVE 1 THE COUNTERCHARGE: the result. Stuart never reached the rear, Pickett's Charge failed, the ledger, the quote,
// method card 1. Style W borrow look (lock v2 = r22). Build (from custer/): python3 kit/build_scene.py m1e gettys m1-6 m1-6 --borrow
// FACTS (FACT_NOTES): losses 254 Union (219 Custer's brigade) / 181 Confederate [V WP-EC]; Custer had two horses shot from under him [V];
//   quote "I challenge the annals of warfare to produce a more brilliant or successful charge of cavalry" [V] (the card shows the verbatim end).
// m1-6: frame 0 = m1d's end on East Cavalry Field (the red column back on Cress Ridge, the Michigan boxes on the field). "Stuart never reached the
//   Union rear": the camera pans west to Cemetery Ridge, where the red mass is at the Union line; one Union volley (pause after "afternoon,");
//   "Pickett's Charge failed": the front boxes rout, the rest fall back to Seminary Ridge; the camera pulls out wide over both fields; the ledger
//   EAST CAVALRY FIELD, each number on its words (THE ARMIES steps out); "two horses shot from under him": Custer's banner pulses twice;
//   "challenged the annals of warfare": the quote card (kicker CUSTER'S REPORT; the archive insert runs "He wrote that ... the annals of
//   warfare" (full r1 B2), so the card reads ~5 s after it, up to the method card); method card 1. STRIKE TOGETHER on "Strike together"; "from the sides": light on the field.
// Voice pauses (scene s): 2.09-2.50, 3.95-4.19, 5.61-6.20, 9.86-10.31, 12.93-13.55, 15.91-16.35, 19.25-19.87, 26.05-26.72, 28.38-28.90,
//   29.72-30.30, 31.69-31.90, 33.81-.
{
const P = "m1-6";
const T_NEVER = at(P, "Stuart never reached"), T_SAME = at(P, "that same afternoon"), T_FAIL = at(P, "Pickett's Charge failed"), T_UL = at(P, "The Union lost"),
  T_254 = at(P, "two hundred fifty-four"), T_219 = at(P, "two hundred nineteen"), T_CL = at(P, "The Confederates lost"), T_181 = at(P, "one hundred eighty-one"),
  T_HORSE = at(P, "two horses shot"), T_WROTE = at(P, "He wrote"), T_ANN = at(P, "challenged the annals"), T_FIRST = at(P, "That was the first part"),
  T_STRIKE = at(P, "Strike together"), T_MEET = at(P, "Meet the attack head on"), T_SIDES = at(P, "hit it from the sides");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.25 });
// full r1 (critic A7): the pull-out to the wide shot was a 1.8 s whip (read as a framing jump at 4:03-4:04): now 3.4 s, eased
camera([[0, 1822, 606, 2.55], [0.5, 1822, 606, 2.5], [3.5, 1040, 880, 2.05, "power2.inOut"], [T_FAIL + 1.3, 1030, 878, 2.1],
  [T_UL + 3.2, 1390, 612, 1.38, "sine.inOut"], [T_FIRST, 1410, 612, 1.42], [T_STRIKE + 0.4, 1640, 560, 1.7, "power2.inOut"], [END, 1650, 556, 1.72]]);
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * (o.fwd ?? 22) / s, p[1] + d[1] * (o.fwd ?? 22) / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, fwd: _fw, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
BW.dateNow("JULY 1863");
BW.time(0, { hands: "15:00", header: "JULY 1863" });
{ const pc = BW.O.root.querySelector(".pclock"); let w = BW.O.root.querySelector(".hh"); while (w.parentElement !== pc.parentElement) w = w.parentElement;
  [pc, w].forEach((el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }); }   // cut continuity (audit): the watch is up at frame 0
const ARMIES = [{ name: "Union", sub: "the army + Gregg + Custer", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army + Stuart", color: "#bc2528" }];
BW.legend(0, 1.5, [{ name: "Union", sub: "Gregg + Custer", color: "#2c57b7" }, { name: "Confederates", sub: "Stuart's cavalry", color: "#bc2528" }]);
{ const lg = BW.O.root.querySelector(".legend"); tl.getTweensOf(lg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(lg, { autoAlpha: 1, y: 0 }); }   // cut continuity (audit): THE ARMIES up at frame 0
// full r1 (critic A7): over the Cemetery Ridge shot THE ARMIES names the two armies there (as m1a)
BW.legend(2.1, T_UL - 0.4, [{ name: "Union", sub: "the army on Cemetery Ridge", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// East Cavalry Field (m1d's end): the red column back on Cress Ridge, Stuart's banner; the Michigan boxes on the field held, Custer's banner
[["k20", [1846, 524]], ["k21", [1790, 520]], ["k30", [1846, 566]], ["k31", [1790, 562]]].forEach(([id, p]) => UNIT(id, "british", p, "cavalry", { ech: "II" }));
const STU = BANNER("stuart", "Jeb Stuart", "gb", [1768, 512], 0, { side: "west" });
[["m1", [1834, 640]], ["b5", [1754, 702]], ["b7", [1804, 724]]].forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "II", ...(id === "m1" ? { name: "1ST MICHIGAN", nameAt: 0 } : {}) }));
// cut continuity (audit): m1d ends with the 1st Michigan tag and the blue hatching on the field held: both on at frame 0, they fade out
{ const tg = B.units.m1.el.querySelector(".tag"); if (tg) { tl.getTweensOf(tg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(tg, { autoAlpha: 1 }); tl.to(tg, { autoAlpha: 0, duration: 0.5 }, 0.5); }
  const hd = HATCH_LAYER([[[1748, 570], [1880, 566], [1912, 640], [1900, 702], [1760, 700], [1730, 640]]], "#2c57b7", 2, 9, 0.75);
  tl.fromTo(hd, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.8, ease: "sine.inOut" }, 0.5); }
UNIT("p1", "allies", [1916, 758], "artillery", { ech: "" });
const CUS = BANNER("custer", "George A. Custer", "us", "m1", 0, { side: "se" });
// tidy for the wide shot (boxes keep >= ~60 screen px at s 1.42): the rear red boxes close up onto the ridge, two Michigan boxes step back
B.move("k31", 1.0, 2.0, 1762, 500); B.move("k30", 1.1, 2.0, 1874, 506); // cut continuity (audit): m1d ends with its second gun and the two flank squadrons (fe / fw) on the field: on screen at frame 0, they step out with b7
UNIT("p2", "allies", [1958, 732], "artillery", { ech: "" }); UNIT("fe0", "allies", [1871, 603], "cavalry", { ech: "II" }); UNIT("fw0", "allies", [1779, 610], "cavalry", { ech: "II" });
hideU(["b7", "p2", "fe0", "fw0"], 2.4); B.move("b5", 1.0, 2.0, 1748, 712);
// Cemetery Ridge: the Union line, the red mass at the wall (Pickett's Charge going in)
const UL = [["u1", [1094, 770]], ["u2", [1052, 838]], ["u3", [1040, 902]], ["u4", [1036, 964]]];
UL.forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
const RM = [["q1", [990, 846]], ["q2", [994, 900]], ["q3", [990, 954]], ["q4", [944, 872]], ["q5", [944, 930]]];
RM.forEach(([id, p], i) => { UNIT(id, "british", p, "infantry", { ech: "XX" }); B.move(id, 0.2 + i * 0.1, 3.6, p[0] + (i < 3 ? 14 : 10), p[1]); });
const RAT = Object.fromEntries(RM.map(([id, p], i) => [id, [p[0] + (i < 3 ? 14 : 10), p[1]]]));
// one Union volley in the pause after "afternoon,", the front boxes hit, then "Pickett's Charge failed": they rout, the rest fall back west
// full r1 (critic A7): the burst read as the Union line being hit: the muzzles sit well out in front of the ridge boxes (fwd 50 screen px, the
// flashes in the gap next to the red boxes) and the wind carries the smoke west over the red side
VFRONT(UL.slice(1).map(([, p]) => p), [1004, 900], 3.97, { seed: 161, shake: ["q1", "q2", "q3"], fwd: 50 });
["q1", "q2", "q3"].forEach((id, i) => BW.hit(id, 4.35 + i * 0.07, { from: [1042, 900], at: RAT[id], loss: 0.15, marks: 2, shaken: true, until: END }));
["q1", "q2", "q3"].forEach((id, i) => BW.rout(id, T_FAIL + 0.6 + i * 0.12, { dir: [-1, 0.05], n: 4, seed: 61 + i }));
march("q4", [RAT.q4, [900, 860]], T_FAIL + 0.8, 2.4, { dustSize: 18, dustOp: 0.3, trail: false });
march("q5", [RAT.q5, [904, 930]], T_FAIL + 0.9, 2.4, { dustSize: 18, dustOp: 0.3, trail: false });
B.caption("PICKETT'S CHARGE FAILED", T_FAIL + 0.6, T_UL - 0.2);
// ---------------------------------------------------------------------------------------------------------------------------------
// the ledger (each number on its words); Custer's banner pulses on the two horses
BW.O.ledger.show(T_UL - 0.05, { title: "EAST CAVALRY FIELD", sub: "killed, wounded and missing" });
BW.rowParts("blue", [["Union: 254", T_254 + 0.05], [" (219 Michigan)", T_219 + 0.25]]);
BW.rowParts("red", [["Confederates: 181", T_181 + 0.05]]);
BW.O.ledger.hide(T_WROTE - 0.3);
// audit: the ledger (top right) sits over Stuart's banner on the wide shot: the banner steps out under it and back after
tl.to(STU, { autoAlpha: 0, duration: 0.35 }, T_UL - 0.4); tl.to(STU, { autoAlpha: 1, duration: 0.4 }, T_WROTE);
PULSE(CUS.firstElementChild, T_HORSE + 0.3); PULSE(CUS.firstElementChild, T_HORSE + 1.1);
BW.legend(T_HORSE + 0.4, T_ANN - 0.2, ARMIES);
// "challenged the annals of warfare": the quote card on its words (stays through the archive insert, gone before the method card)
quote("&ldquo;&hellip;A MORE BRILLIANT OR SUCCESSFUL CHARGE OF CAVALRY&rdquo;", "CUSTER&rsquo;S REPORT", T_ANN + 0.05, T_STRIKE - 0.35, { col: "#1f4fc4", size: 48, top: 790, mw: 1300 });
// "That was the first part of his method": the light on the field held; method card 1 on "Strike together"
focus([1836, 640], 110, T_FIRST + 0.1, T_STRIKE + 0.4);
GG.METHOD = ["STRIKE TOGETHER", "HIT THE REAR", "GET THERE FIRST"]; GG.METHOD_TITLE = "THE CUSTER METHOD";
const MC = GG.method(1, T_STRIKE - 0.15, null, [T_STRIKE + 0.05]); MC.querySelector(".inner").style.background = "rgb(18,16,12)"; MC.style.top = "150px";
BW.legend(T_STRIKE + 0.6, END + 1, ARMIES);
// "Meet the attack head on": the 1st Michigan pulses; "while your friends hit it from the sides": a blue box rides in from each side of the field
PULSE(B.units.m1.el.querySelector(".blk"), T_MEET + 0.2, 1.25);
UNIT("fe", "allies", [1940, 600], "cavalry", { ech: "II", t: T_SIDES - 0.3 }); UNIT("fw", "allies", [1690, 600], "cavalry", { ech: "II", t: T_SIDES - 0.2 });
march("fe", [[1940, 600], [1888, 616]], T_SIDES + 0.1, 1.8, { dustSize: 20, dustOp: 0.4 });
march("fw", [[1690, 600], [1772, 614]], T_SIDES + 0.2, 1.8, { dustSize: 20, dustOp: 0.4 });
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32], { show: true });
// ---------------------------------------------------------------------------------------------------------------------------------
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.05, wind: [-36, -8] }) });
}
