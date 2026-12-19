// M2C (m2-3), Hancock #26, MOVE 2 THE FIVE MINUTES: evening 1 July 1863, Hancock reads the ground: the fish-hook from Culp's Hill round
// Cemetery Hill and down Cemetery Ridge to the Round Tops; "fall back, or fight here"; he wrote that the position could not easily be taken from the front (v1.3); Meade arrives after
// midnight and keeps the ground; by the next day most of the army is on it. Style W borrow look (LOCK v2 = r22), content only. No fire (no
// smoke preset; BW.gl not called). Build (from hancock/): python3 kit/build_scene.py m2c gburg m2-3 m2-3 --borrow
// Map `gburg` (z15, 272 px/km). Map px (PLACES): Cemetery Hill 1638,424; East Cemetery Hill 1676,424; Culp's Hill 1833,483; Spangler's Spring
//   1923,643; Ziegler's Grove 1535,623; the copse 1489,707; the 1st Minnesota monument 1469,916; G. Weikert 1510,1027; Little Round Top
//   1493,1354; Big Round Top 1407,1486; Meade's HQ 1578,644; Seminary Ridge 1224,431 .. 1152,653 .. 1037,872; the town 1597,150 (baked name
//   ~1540-1660 x 250-272: keep off); the Taneytown road runs south from the hill at x ~1610-1620.
// FACTS (FACT_NOTES move 2): 5:25 pm dispatch: the position "cannot well be taken ... if not, we can fight here" (OR27 p.366); Meade's order let
//   Hancock judge whether to fight there; Meade arrived after midnight and kept the ground; by 2 July most of the army was up. No night LIGHT
//   (brief: evening light only for m2-3); "the next day" = morning light.
// Voice (voice.wav pauses, scene s): 1.06-1.59, 7.28-7.77, 9.30-9.60, 11.15-11.73, 15.40-15.71, 16.90-17.52, 21.50-22.09, 24.43-25.14 (end).
// Beats: frame 0 the gburg close on Cemetery Hill (a cut from m2b's gettys): the hill's boxes, Culp's Hill (its label carried from m2b ~1.6 s),
//   Hancock's banner; "he could see the whole position": his banner pulses, evening light; "A fish-hook of hills": the camera runs south along the ridge and
//   the ink trace draws from Spangler's Spring round Culp's and Cemetery Hill; "Cemetery Ridge": label; "the Round Tops": label; "Meade had left
//   the choice": the camera pulls back over the whole hook, Meade's banner (small, at the south edge where his road comes in); "fall back": a
//   thin blue arrow away south-east; "or fight here": the hill boxes pulse; "taken from the front": red boxes on Seminary Ridge and a red arrow
//   that stops short of the hill; "could not easily be taken from the front": parchment note COULD NOT EASILY / BE TAKEN; "Meade arrived after midnight": Meade's rider up
//   the Taneytown road to his HQ; "kept the ground Hancock had chosen": the hook trace again + both banners pulse; "By the next day": morning
//   light, the blue corps stream in from the south and south-east and fill the hook. Last frame (1520,880 x1.1) = m2d frame 0.
{
const P = "m2-3";
const T_LOOK = at(P, "he could see the whole position"), T_HOOK = at(P, "A fish-hook"), T_RIDGE = at(P, "Cemetery Ridge"), T_RT = at(P, "Round Tops"), T_MEADE = at(P, "Meade had left"),
  T_FALL = at(P, "fall back"), T_FIGHT = at(P, "or fight here"), T_WROTE = at(P, "Hancock wrote"), T_FRONT = at(P, "taken from the front"), T_COULD = at(P, "could not easily be taken from the front"), T_BETAKEN = at(P, "be taken from the front"),
  T_ARR = at(P, "Meade arrived after midnight"), T_KEPT = at(P, "kept the ground"), T_NEXT = at(P, "By the next day"), T_MOST = at(P, "most of his army");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
LIGHT("dusk", 0.05, 2.0, 0.25);
LIGHT("morning", T_NEXT + 0.05, 2.2, 0.3);
const CEND = [1520, 880, 1.1];
camera([[0, 1690, 480, 2.0], [T_HOOK, 1680, 495, 2.0], [T_RIDGE + 0.4, 1540, 760, 1.7, "sine.inOut"], [T_RT + 0.6, 1490, 1250, 1.7, "sine.inOut"],
  [T_MEADE + 1.4, 1600, 900, 0.91, "power2.inOut"], [T_ARR + 0.2, 1600, 900, 0.91], [T_NEXT, 1590, 900, 0.95, "sine.inOut"], [END, ...CEND, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
// a thin ink line drawn along the ground as the camera runs along it (held, constant on-screen width)
const TRACE = (pts, t0, t1, o = {}) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L")); p.__w = o.w || 3.4;
  Object.entries({ fill: "none", stroke: o.col || "#463a1e", "stroke-width": (o.w || 3.4) / 1.5, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: o.op ?? 0.8 }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); const L = p.getTotalLength();
  gsap.set(p, { attr: { "stroke-dasharray": L + 1, "stroke-dashoffset": L } }); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: t1 - t0, ease: "sine.inOut" }, t0);
  if (o.until != null) tl.to(p, { opacity: 0, duration: 0.8 }, o.until); return p; };
// plaque (1 JULY 1863, m2b's Late afternoon -> Evening on the evening light), THE ARMIES
BW.dateNow("1 JULY 1863");
const ARMIES = [{ name: "Union", sub: "Meade's army", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }];
BW.legend(0, END + 1, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0: the hill's boxes (the I / XI Corps rallied), a gun, Culp's Hill held, Hancock's rider + banner
const BL = { xi1: [1590, 425], xi2: [1700, 425], i1: [1530, 470], i2: [1545, 600], c1: [1833, 483] };
Object.entries(BL).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
UNIT("g1", "allies", [1652, 482], "artillery", { ech: "" });
UNIT("hq", "allies", [1600, 532], "cavalry", { ech: "" });
const HAN = BANNER("hancock", "Winfield Scott Hancock", "us", "hq", 0, { side: "se" });
NOW0(PLACE_LABEL("Culp's Hill", [1833, 483], 0, { dx: 0, dy: 28, size: 26, until: 1.7 }));
// "From the hill he could see the whole position": his banner pulses
PULSE(HAN.firstElementChild, T_LOOK + 0.3, 1.12);
// "A fish-hook of hills ran from there, down Cemetery Ridge, to two rocky hills called the Round Tops": the trace runs with the camera
const HOOK = [[1923, 643], [1890, 570], [1846, 500], [1800, 455], [1740, 432], [1676, 424], [1638, 424], [1604, 470], [1570, 560], [1535, 623], [1505, 680],
  [1489, 707], [1472, 760], [1463, 818], [1466, 880], [1469, 916], [1487, 993], [1508, 1040], [1505, 1120], [1498, 1220], [1494, 1300], [1493, 1354], [1455, 1420], [1407, 1486]];
// (chained ink traces, each drawn in 0.8 s as the camera reaches it; the kit caps each at 3.5 s)
const HK1 = HOOK.slice(0, 9), HKR = HOOK.slice(8, 20), HKT = HOOK.slice(19);
[[HK1, T_HOOK + 0.1, T_RT + 0.4], [HKR, T_RIDGE - 0.1, T_MEADE + 1.0], [HKT, T_RT - 0.1, T_FIGHT]].forEach(([pts, a, b]) => inkTrace(pts, a, b, 5.0).setAttribute("stroke", "#e8c25a"));
PLACE_LABEL("Cemetery Ridge", [1466, 860], T_RIDGE + 0.05, { dx: -150, dy: -14, size: 28 });
PLACE_LABEL("Round Tops", [1450, 1420], T_RT + 0.05, { dx: -150, dy: -16, size: 28 });
// "Meade had left the choice to him": Meade's banner small at the south edge (Taneytown: off the map, his road comes in there)
// the whole fish-hook held in gold as the camera pulls back over it (a real curve: Culp's Hill, round Cemetery Hill, down the ridge to the Round Tops)
TRACE(HOOK, T_MEADE + 0.2, T_MEADE + 1.5, { col: "#e8c25a", w: 5.0, op: 0.85, until: T_COULD - 0.4 });
const MDB = BANNER("meade", "George G. Meade", "us", [1662, 1466], T_MEADE + 0.3, { side: "up", until: T_COULD - 0.2 });
// "fall back": a thin blue arrow away to the south-east; "or fight here": the hill's boxes pulse
arw({ pts: [[1700, 560], [1820, 760], [1960, 960], [2080, 1120]], side: "carth", t: T_FALL + 0.05, dur: 1.0, width: AW(0.95, 9) });
["xi1", "xi2", "i1", "i2", "c1", "g1"].forEach((id, i) => PULSE(BLK(id), T_FIGHT + 0.15 + i * 0.07, 1.18));
// "the position could not easily be taken from the front": the red boxes on Seminary Ridge and east of the town, a red arrow stops short
const RD = { r1: [1270, 330], r2: [1222, 440], r3: [1182, 552], r4: [1150, 662], r5: [1962, 318] };
Object.entries(RD).forEach(([id, p], i) => UNIT(id, "british", p, "infantry", { ech: "XX", t: T_WROTE + 0.6 + i * 0.12 }));
arw({ pts: [[1260, 480], [1360, 486], [1450, 478]], side: "rome", t: T_FRONT + 0.1, dur: 1.0, width: AW(0.95, 9) });
// r1 re-voice (m2-3 v1.3): "the position could not easily be taken from the front": the parchment note (his 5:25 pm dispatch: "cannot well be
//   taken"), COULD NOT EASILY on "could not easily", BE TAKEN on "be taken" (the old "could fight here" note is gone: the hook carries it)
const NOTE = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">HANCOCK TO MEADE &middot; 1 JULY 1863</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:46px;color:#2a2014;margin-top:8px;letter-spacing:.01em">COULD NOT EASILY <span class="bt">BE TAKEN</span></div></div>`,
  "left:0;right:0;top:600px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, T_COULD + 0.05);
tl.to(NOTE, { autoAlpha: 0, duration: 0.4 }, T_ARR + 0.35); SFX("tick", T_COULD + 0.1);
{ const bt = NOTE.querySelector(".bt"); gsap.set(bt, { opacity: 0 }); tl.to(bt, { opacity: 1, duration: 0.25 }, T_BETAKEN + 0.03); }
// "Meade arrived after midnight": his rider up the Taneytown road to his headquarters behind the ridge, his banner
UNIT("md", "allies", [1622, 1460], "cavalry", { ech: "", t: T_ARR + 0.5 });
// fix r1 (critic A): his rider stops SE of Hancock, clear of Hancock's banner (banner stakes: Hancock "se" = +120,+135 screen px, Meade "east" = +92,+18;
//   his rider ~200,140 screen px SE of Hancock at x0.91 keeps the two banners ~170 px apart)
march("md", [[1622, 1460], [1618, 1200], [1612, 960], [1700, 820], [1820, 686]], T_ARR + 0.7, 2.6, { trail: false, dustSize: 14, dustOp: 0.4 });
const MD2 = BANNER("meade", "George G. Meade", "us", "md", T_ARR + 0.8, { side: "east" });
// "and kept the ground Hancock had chosen": the hook drawn again, both banners pulse
inkTrace(HOOK, T_KEPT + 0.1, T_NEXT + 1.2, 5.0).setAttribute("stroke", "#2c57b7");
PULSE(HAN.firstElementChild, T_KEPT + 0.6, 1.12); PULSE(MD2.firstElementChild, T_KEPT + 0.9, 1.12);
// "By the next day, most of his army was on it": the corps stream in from the south and south-east and fill the hook
const IN = {   // id: [start, ...via, end]  (each column on its own lane: no crossings)
  ii1: [[1640, 1500], [1630, 1100], [1600, 800], [1528, 612]],
  ii2: [[1600, 1500], [1590, 1100], [1540, 850], [1492, 728]],
  ii3: [[1560, 1500], [1552, 1100], [1466, 830]],
  iii1: [[1520, 1500], [1510, 1200], [1478, 960]],
  iii2: [[1470, 1500], [1500, 1090]],
  iii3: [[1430, 1500], [1492, 1220]],
  v1: [[2300, 1300], [2000, 1120], [1720, 960]],
  c2: [[2380, 640], [2100, 540], [1915, 466]] };   // fix r1: north of Meade's banner
Object.entries(IN).forEach(([id, pts], i) => { UNIT(id, "allies", pts[0], "infantry", { ech: id.startsWith("v") || id.startsWith("c") ? "XXX" : "XX", t: T_NEXT + 0.1 + i * 0.08 });
  march(id, pts, T_NEXT + 0.35 + i * 0.08, END - 0.35 - (T_NEXT + 0.35 + i * 0.08), { trail: false, dustSize: 16, dustOp: 0.45 }); });
march("i2", [BL.i2, [1640, 548], [1770, 506]], T_NEXT + 0.3, 2.4, { trail: false, dustSize: 14, dustOp: 0.4 });   // the I Corps box over to the saddle by Culp's Hill
march("hq", [[1600, 532], [1572, 610], [1550, 700], [1556, 772]],   // fix r1: west of Meade's banner
   T_MOST, END - T_MOST - 0.2, { trail: false, dustSize: 12, dustOp: 0.35 });   // Hancock to his own corps, mid-ridge
if (GD.var.audit) LABEL_AUDIT([1, 4, 7, 10, 14, 18, 22, 24.8], { show: true });
}
