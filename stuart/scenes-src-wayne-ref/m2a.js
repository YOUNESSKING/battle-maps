// M2A (m2-1), Wayne #24, MOVE 2 THE CHARGE: Cornwallis's trap at the James crossing (Green Spring, July 1781). Style W borrow look (LOCK v2 = r22),
// content only (no gunfire in this scene: no BW.gl). Build (from wayne/): python3 kit/build_scene.py m2a green m2-1 m2-1 --borrow
// Map `green` (z14). Map px: Williamsburg 2075,170 (baked name box 1909-2065 x 147-171); Green Spring 880,364; the causeway = baked road "cause"
//   (880,364 -> 1122,795); the Jamestown road = baked "james" (Williamsburg -> the mainland landing 1050,866); Jamestown (island) 1161,1064; the
//   woods by the crossing ~1190-1350 x 830-910.
// FACTS (FACT_NOTES move 2): early July 1781 Cornwallis marched from Williamsburg to cross the James at Jamestown; Lafayette's smaller army followed;
//   the baggage went over first, most of the army waited hidden near the crossing; men sent over as "deserters" said only a rear guard was left.
//   The 1781 neck to the island is drowned in the modern DEM: the wagons' crossing is drawn live (landing -> the island), PLACES_NOTES.
// Beats (spoken words):
//   frame 0: title card MOVE 2 / THE CHARGE alone; plaque 1781 -> JULY 1781 on "July seventeen eighty-one". "Lord Cornwallis": his banner on the
//   lead red box at the Williamsburg end of the Jamestown road; "marching his British army": the red column (6 boxes + 2 wagons + a small rear guard)
//   marches down the road; "James River": carved river name; "at Jamestown": label; "Lafayette": the blue army comes down the north road to Green
//   Spring, his banner; "So he set a trap": the camera pushes onto the crossing; "baggage across": the two wagons cross from the landing to the
//   island (ink ferry line); "hidden in the woods": most red boxes turn off into the woods east of the road and fade to ~35 %, the small rear guard
//   stays bright on the shore; "let a few men go over": two tiny red figures leave the shore; "pretending to be deserters": they walk up the causeway
//   to the blue lines; "only a rear guard": the rear guard pulses + tag REAR GUARD; "In other words": the focus light on the crossing; "the last few men
//   on the shore": the rear guard pulses; "walk straight into": a thin blue arrow down the causeway; "whole army": the hidden boxes pulse.
{
const P = "m2-1";
const T_JULY = at(P, "July seventeen"), T_CORN = at(P, "Lord Cornwallis"), T_MARCH = at(P, "marching his British"), T_COAST = at(P, "Virginia coast"),
  T_JR = at(P, "James River"), T_JT = at(P, "at Jamestown"), T_LAF = at(P, "Lafayette"), T_FOL = at(P, "following him"), T_TRAP = at(P, "So he set a trap"),
  T_BAG = at(P, "baggage across"), T_HID = at(P, "hidden in the woods"), T_LET = at(P, "let a few men"), T_DES = at(P, "pretending to be deserters"),
  T_RG = at(P, "only a rear guard"), T_OW = at(P, "In other words"), T_SHORE = at(P, "last few men on the shore"), T_WALK = at(P, "walk straight"),
  T_WHOLE = at(P, "whole army");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
camera([[0, 1560, 640, 1.0], [T_MARCH, 1560, 640, 1.0], [T_JR + 0.2, 1380, 700, 1.05, "sine.inOut"], [T_LAF - 0.3, 1290, 620, 1.08, "sine.inOut"],
  [T_FOL + 0.3, 1240, 660, 1.1], [T_TRAP + 1.6, 1150, 865, 1.55, "power2.inOut"], [T_LET, 1140, 865, 1.55], [T_DES + 0.9, 1010, 620, 1.3, "power2.inOut"],
  [T_OW, 1015, 630, 1.3], [T_OW + 1.8, 1110, 860, 1.6, "power2.inOut"], [T_WALK - 0.6, 1060, 690, 1.35, "sine.inOut"], [END, 1060, 690, 1.35]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const LEN = (pts) => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
const PT = (pts, d) => { for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  if (d <= l) { const u = d / (l || 1); return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u]; } d -= l; } return pts[pts.length - 1].slice(); };
const SLICE = (pts, d0, d1, n = 16) => [...Array(n + 1)].map((_, k) => PT(pts, d0 + (d1 - d0) * k / n));
const JR = GD.bake.roads.find((r) => r.id === "james").paths[0], JL = LEN(JR);
const CW = GD.bake.roads.find((r) => r.id === "cause").paths[0];   // (1122,795) -> Green Spring
// ---------------------------------------------------------------------------------------------------------------------------------
// title card (alone on the opening words), plaque
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">MOVE 2</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE CHARGE</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.15, { from: 1.6, shake: 4, until: T_CORN - 0.15 });
BW.dateNow("1781");
BW.date("JULY 1781", T_JULY + 0.1); SFX("tick", T_JULY + 0.2);
const ARMIES = [{ name: "Americans", sub: "Lafayette's army", color: "#2c57b7" }, { name: "British", sub: "Cornwallis's army", color: "#bc2528" }];
BW.legend(T_FOL + 0.4, END + 1, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// the red column on the Jamestown road (order: wagons, the rear guard, six regiments); every box moves the same road distance
const ORDER = ["w1", "w2", "rg", "r1", "r2", "r3", "r4", "r5", "r6"], SP = 72, D_LEAD = JL - 14, D0 = 150 + SP * (ORDER.length - 1);
const MOVE = D_LEAD - D0, T_M0 = T_MARCH + 0.1, T_M1 = T_TRAP + 0.2;
ORDER.forEach((id, i) => { const d0 = D0 - i * SP, type = id[0] === "w" ? "supply" : "infantry";
  UNIT(id, "british", PT(JR, d0), type, { ech: id[0] === "r" ? "II" : "", t: id === "r1" ? T_CORN - 0.2 : T_MARCH - 0.25 + i * 0.05 });
  march(id, SLICE(JR, d0, d0 + MOVE, 40), T_M0, T_M1 - T_M0, { trail: false, dustSize: 16, dustOp: 0.35, n: 60 }); });
const COR = BANNER("cornwallis", "Lord Cornwallis", "gb", "r1", T_CORN + 0.05, { side: "se" });
const END_D = (id) => D0 - ORDER.indexOf(id) * SP + MOVE;
RIVER("james", "James", T_JR + 0.05, { near: [1000, 980], side: "above" });
PLACE_LABEL("Jamestown", [1161, 1064], T_JT + 0.05, { dx: 30, dy: 26, size: 26 });
// "baggage across": the two wagons cross from the landing to the island (live ferry line: the 1781 neck is drowned in the DEM), then fade
const FERRY = [[1052, 862], [1074, 912], [1094, 962], [1120, 1004], [1152, 1036]];
inkTrace(FERRY, T_BAG - 0.1, T_BAG + 3.4, 2.4).setAttribute("stroke", "#efe3c8");
march("w1", [PT(JR, END_D("w1")), ...FERRY], T_BAG + 0.05, 2.6, { trail: false, dust: false });
march("w2", [PT(JR, END_D("w2")), ...FERRY.slice(0, 4)], T_BAG + 0.45, 2.4, { trail: false, dust: false });
tl.to([B.units.w1.el, B.units.w2.el], { autoAlpha: 0, duration: 0.6 }, T_HID + 1.6);
// "hidden in the woods by the crossing": the six regiments turn off into the woods east of the road and fade to ~35 %; the rear guard stays bright
const WOODS = { r1: [1206, 905], r2: [1262, 902], r3: [1226, 856], r4: [1286, 850], r5: [1344, 842], r6: [1306, 800] };
Object.entries(WOODS).forEach(([id, p], i) => { const a = PT(JR, END_D(id));
  march(id, [a, [(a[0] + p[0]) / 2 + 10, (a[1] + p[1]) / 2], p], T_BAG + 0.6 + i * 0.25, 2.4, { trail: false, dustSize: 14, dustOp: 0.3 });
  tl.to(B.units[id].el, { opacity: 0.35, duration: 0.9 }, T_HID + 0.15 + i * 0.08); });
tl.to(COR, { opacity: 0.55, duration: 0.9 }, T_HID + 0.2);
const RG = [1082, 842];
march("rg", [PT(JR, END_D("rg")), [1100, 820], RG], T_BAG + 0.3, 1.6, { trail: false, dustSize: 12, dustOp: 0.3 });
PULSE(BLK("rg"), T_HID + 0.9, 1.25);
// ---------------------------------------------------------------------------------------------------------------------------------
// "Lafayette's smaller American army was following him": three blue boxes come down the north road to Green Spring, his banner
const NR = GD.bake.roads.find((r) => r.id === "north").paths[0].slice().reverse();   // top edge -> Green Spring
const LF = { l3: [872, 430], l1: [935, 455], l2: [996, 488] };
const LS = { l3: PT(NR, LEN(NR) - 225), l1: PT(NR, LEN(NR) - 150), l2: PT(NR, LEN(NR) - 78) };   // r1: all three drop in fully inside the frame
Object.keys(LF).forEach((id, i) => { UNIT(id, "allies", LS[id], "infantry", { ech: "II", t: T_LAF - 0.3 + i * 0.1 });
  march(id, [LS[id], LF[id]], T_LAF + 0.4 + i * 0.15, 2.6, { trail: false, dustSize: 14, dustOp: 0.3 }); });
BANNER("lafayette", "Lafayette", "us", "l3", T_LAF + 0.05, { side: "west", until: T_OW + 0.3 });
// "let a few men go over to the Americans, pretending to be deserters": two tiny red figures walk from the shore up the causeway to the blue lines
const FIG = (x, y) => pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-10px;top:-10px;width:20px;height:20px;border-radius:50%;background:#bc2528;border:2px solid #f3eee2;box-shadow:0 0 4px rgba(0,0,0,.85)"></div></div>`, x, y, { t: T_LET + 0.3 }));
const DP = [RG, [1110, 800], ...CW.filter((q, i) => i % 12 === 0 && q[1] > 520), [985, 520]];
[0, 1].forEach((k) => { const f = FIG(RG[0] + k * 14, RG[1] + k * 8), path = DP.map((q) => [q[0] + k * 16, q[1] + k * 6]);
  pinAlong(f, path, T_DES - 0.6 + k * 0.25, T_RG - T_DES + 0.6, 30); tl.to(f, { autoAlpha: 0, duration: 0.5 }, T_OW + 0.8); });
// "saying that only a rear guard was left": the rear guard pulses + its tag
{ const tg = GG.pin(`<div style="position:relative;width:0;height:0"><div class="ytpl" style="position:absolute;left:0;top:26px;transform:translate(-50%,0);font-size:22px">REAR GUARD</div></div>`, RG[0], RG[1], {});
  pinS(tg); tl.fromTo(tg, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_RG + 0.1); tl.to(tg, { autoAlpha: 0, duration: 0.4 }, T_RG + 3.4); }
PULSE(BLK("rg"), T_RG + 0.15, 1.3);
// "In other words": the light on the crossing; "the last few men on the shore": the rear guard; "walk straight into his whole army"
focus([1180, 860], 150, T_OW + 0.4, T_OW + 3.9);
PULSE(BLK("rg"), T_SHORE + 0.1, 1.3);
// r1: a thicker arrow all the way down the causeway past the rear guard, its head pointing into the hidden army; on "whole army" the hidden
//   boxes + Cornwallis's banner flash to full strength with a big pulse and stay bright to the cut (m2b sinks them back to ~35 % in its
//   first second). "whole army" are the paragraph's last words: the text estimate runs late, so the flash is capped at the paragraph end - 0.65
arw({ pts: [[1000, 520], [1030, 590], [1060, 660], [1080, 730], [1112, 790], [1150, 828]], side: "carth", t: T_WALK + 0.05, dur: 1.1, width: AW(2.6, 13) });
const T_WH = Math.min(T_WHOLE, B.end(P) - 0.65);
Object.keys(WOODS).forEach((id, i) => { const el = B.units[id].el, t0 = T_WH - 0.05 + i * 0.04;
  tl.to(el, { opacity: 1, duration: 0.15 }, t0); PULSE(BLK(id), t0, 1.4); });
tl.to(COR, { opacity: 1, duration: 0.15 }, T_WH - 0.05); PULSE(COR.firstElementChild, T_WH + 0.05, 1.15);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26, 30, 34, 38], { show: true });
}
