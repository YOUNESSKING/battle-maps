// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later. The locked engine draws a
// priming-pan spark 2 frames before each shot; with a dense ripple the 2nd shot's pan lit the frame before the 1st flash (flash-sync gate).
{ const _mv = BW.musketVolley; BW.musketVolley = (pts, t0, span, n, o = {}) => { const f0 = Math.round(t0 * 30) / 30 + 0.001;
    BW.musketShot(pts[0], f0, o.aim ? { aim: o.aim(pts[0][0], pts[0][1]) } : {}); return _mv(pts, f0 + 2 / 30, span, Math.max(1, n - 1), o); }; }
// M1A (m1-1, m1-2), Longstreet #22, MOVE 1 THE WAIT. Style W borrow look (lock v2 = r22). Build (from longstreet/):
//   python3 kit/build_scene.py m1a manassas m1-1 m1-2 --borrow
// Sides: Confederates BLUE ("allies", banner nation "sc"), Union RED ("british", nation "gb").
// manassas map px: the unfinished railroad = GD.bake.rails "unfinished" (Sudley 1700,575 -> Deep Cut ~1627,679 -> Brawner 1528,746 -> SW);
//   Buck Hill / Pope's HQ 29 Aug 1763,681; Stone House 1784,729; Thoroughfare Gap 679,686; Gainesville 1280,899; Stuart's Hill (Lee) 1517,877;
//   Dawkins Branch 1683,996 (Porter, 29 Aug, on the Manassas-Gainesville road).
// m1-1 (close on Jackson's line, s 2.5): frame 0 = blue boxes behind the grade, the first red wave marching at them (title card MOVE 1 · THE WAIT
//   alone on the opening words); "John Pope": his banner at Buck Hill; "found Jackson": Jackson's banner on his line; "twenty-ninth of August":
//   plaque 29 AUGUST 1862; "threw division after division": volleys from the grade (auto-aim), wave 1 hit and routed, wave 2 drops in and comes on;
//   "the unfinished railroad": ink trace along the grade; "In other words": focus light on Jackson's line; wave 2 hit, stalls, falls back.
// m1-2 (pull back wide, then in on Longstreet's line, s 1.9): "about noon": the watch at 12:00; "Longstreet's wing": the blue column at the gap
//   + Longstreet's banner; "twenty-five thousand": card 25,000 MEN; "Thoroughfare Gap": label; the column marches down to Gainesville and east
//   along the pike, "formed on Jackson's right": the boxes fan out into a line south across the pike; "hidden in the woods": they dim;
//   "Pope had no idea": focus on Pope; "Lee wanted": Lee's banner at Stuart's Hill; "not yet": caption NOT YET; "Union troops were on his
//   flank": two red boxes drop at Dawkins Branch (focus); "Lee asked more than once" / "asked to wait": the two banners pulse in turn.
{
const P1 = "m1-1", P2 = "m1-2";
const T_POPE = at(P1, "John Pope"), T_FOUND = at(P1, "found Jackson"), T_29 = at(P1, "twenty-ninth of August"), T_THREW = at(P1, "he threw division"),
  T_AFTER = at(P1, "after division"), T_JL = at(P1, "Jackson's line"), T_UNF = at(P1, "the unfinished railroad"), T_OW = at(P1, "In other words"),
  T_HALF = at(P1, "half of Lee's army"), T_WIN = at(P1, "and winning");
const T_BUT = at(P2, "But by about noon"), T_NOON = at(P2, "noon"), T_LW = at(P2, "Longstreet's wing"), T_25 = at(P2, "formed on Jackson's right"),
  T_TG = at(P2, "Thoroughfare Gap"), T_FORMED = at(P2, "formed on Jackson's right"), T_PIKE = at(P2, "across the turnpike"), T_HID = at(P2, "hidden in the woods"),
  T_NOIDEA = at(P2, "Pope had no idea"), T_LEE = at(P2, "Lee wanted"), T_NY = at(P2, "not yet"), T_UT = at(P2, "Union troops were on his flank"),
  T_FLANK = at(P2, "on his flank"), T_WHOLE = at(P2, "the whole field"), T_ASKED = at(P2, "Lee asked more than once"), T_WAIT = at(P2, "asked to wait");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08 });
const C0 = [1668, 642, 2.5], CW = [1185, 775, 1.12], CL = [1600, 850, 1.8];
camera([[0, ...C0], [T_BUT - 0.2, 1665, 646, 2.52], [T_LW - 0.1, ...CW, "power2.inOut"], [T_HID, 1200, 780, 1.14], [T_LEE - 0.3, ...CL, "power2.inOut"],
  [T_WHOLE - 0.2, 1605, 855, 1.84], [T_ASKED + 0.6, 1610, 850, 1.66, "power2.inOut"], [END, 1610, 848, 1.64]]);
// ---------------------------------------------------------------------------------------------------------------------------------
// helpers: screen card, point along a polyline (fraction by length) with a normal offset (+ = left of the path direction)
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const onLine = (path, d, off = 0) => { let acc = 0; for (let i = 1; i < path.length; i++) { const a = path[i - 1], b = path[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (acc + L >= d || i === path.length - 1) { const q = Math.min(1, (d - acc) / L), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L; return [a[0] + ux * L * q - uy * off, a[1] + uy * L * q + ux * off]; } acc += L; } };
const PULSE = (el, t, k = 1.18) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const GRADE = ((p) => (p[0][0] < p[p.length - 1][0] ? p.slice().reverse() : p))(GD.bake.rails.find((r) => r.id === "unfinished").path);   // Sudley (NE) end first   // Sudley (NE) -> Brawner (SW): + offset = north-west, behind Jackson's line
// ---------------------------------------------------------------------------------------------------------------------------------
// title card (alone on the opening words), plaque, THE ARMIES
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">MOVE 1</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE WAIT</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.15, { from: 1.6, shake: 4, until: T_FOUND - 0.25 });
BW.dateNow("1862");
B.date("29 AUGUST 1862", T_29 + 0.05); SFX("tick", T_29 + 0.15);
BW.time(T_NOON + 0.05, { hands: "12:00", header: "29 AUGUST 1862" }); SFX("tick", T_NOON + 0.15);
const ARMIES = [{ name: "Confederates", sub: "Jackson and Longstreet", color: "#2c57b7" }, { name: "Union", sub: "Pope's army", color: "#bc2528" }];
BW.legend(T_29 + 0.8, T_25 - 0.3, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// Jackson's line: four blue boxes just behind the grade (Sudley end -> Brawner end); his banner on "found Jackson"
const JD = [30, 100, 170, 240, 310], JIDS = ["j1", "j2", "j3", "j4", "j5"];
JD.forEach((d, i) => UNIT(JIDS[i], "allies", onLine(GRADE, d, 13), "infantry", { ech: "XX" }));
BANNER("jackson", "Stonewall Jackson", "sc", "j2", T_FOUND + 0.1, { side: "nw", until: T_LEE - 0.6 });
// Pope's banner at Buck Hill (his HQ on 29 Aug), east by the Stone House
BANNER("pope", "John Pope", "gb", [1846, 708], T_POPE + 0.1, { side: "ne", until: T_LEE - 0.6 });
// wave 1: three red boxes march at the grade from frame 0 (units on screen in the first second)
const AW1 = [[95, "r1"], [165, "r2"], [235, "r3"]], AW2 = [[65, "s1"], [135, "s2"], [205, "s3"]];
const W1END = {}, W2END = {};
AW1.forEach(([d, id], i) => { const p0 = onLine(GRADE, d, -128), p1 = onLine(GRADE, d, -42); W1END[id] = p1; UNIT(id, "british", p0, "infantry", { ech: "X" });
  march(id, [p0, p1], 0.2 + i * 0.15, T_THREW + 0.4 - 0.2 - i * 0.15, { dustSize: 22, dustOp: 0.35, trail: false }); });
// wave 2 drops in behind on "after division" and comes on
AW2.forEach(([d, id], i) => { const p0 = onLine(GRADE, d, -150), p1 = onLine(GRADE, d, -50); W2END[id] = p1; UNIT(id, "british", p0, "infantry", { ech: "X", t: T_AFTER + 0.1 + i * 0.15 });
  march(id, [p0, p1], T_AFTER + 0.8 + i * 0.12, T_OW - T_AFTER - 0.5, { dustSize: 22, dustOp: 0.35, trail: false }); });
// the volleys: from the front of the grade (auto-aim at the nearest red box), the red waves answer
// VOLLEY FRONT (critic A on the pilot: our smoke read 4-5x r22's size): every volley runs along the WHOLE front of the boxes that fire it,
//   from where they stand at the shot time: the line joins their muzzle edges (the side facing `foe`, ~22 screen px ahead of the box
//   centres) and runs out to the outer box edges (26 screen px); r22 density = 28 shots per ~320 screen px (critic A6 r1: cut to 18, our smoke read 1.5-2x r22) (8 min for one box); the span keeps
//   ~50 shots/s so the flashes stay <= 2 frames apart (flash-sync gate). Content only (positions, times, counts).
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? (n >= 26 ? 0.38 : Math.max(0.2, n / 70)); const { span: _sp, ...oo } = o;   // flash-sync gate: each of the 4 locked clumps fires in fewer frames
  BW.musketVolley(pts, t0, span, n, oo); };
const JB = (ids) => ids.map((id) => onLine(GRADE, JD[JIDS.indexOf(id)], 13));   // Jackson's firing boxes (centres; VFRONT puts the line on their muzzle edges along the grade)
const V1 = T_THREW + 0.5, V2 = T_AFTER + 0.45, V3 = T_OW + 0.4, V4 = T_HALF + 0.2;
VFRONT(JB(["j2", "j3", "j4"]), onLine(GRADE, 165, -42), V1, { seed: 121, shake: ["r1", "r2", "r3"] });
VFRONT(AW1.map(([, id]) => W1END[id]), onLine(GRADE, 165, 13), V1 + 0.9, { seed: 212 });   // wave 1 answers from where it halted
VFRONT(JB(["j2", "j3", "j4"]), onLine(GRADE, 165, -42), V2, { seed: 23, shake: ["r1", "r2", "r3"] });
AW1.forEach(([d, id], i) => { const from = onLine(GRADE, d, 13);
  BW.hit(id, V1 + 0.35 + i * 0.08, { from, at: W1END[id], loss: 0.12, marks: 2, until: T_BUT });
  BW.hit(id, V2 + 0.35 + i * 0.08, { from, at: W1END[id], loss: 0.14, marks: 2, shaken: true, until: T_BUT });
  BW.rout(id, T_JL + 0.3 + i * 0.15, { dir: [0.72, 0.69], n: 4, seed: 20 + i }); });
// "the unfinished railroad": a pale ink trace along Jackson's part of the grade
{ const pts = []; for (let d = 0; d <= 330; d += 12) pts.push(onLine(GRADE, d, 0)); inkTrace(pts, T_UNF + 0.1, T_UNF + 3.2, 2.6).setAttribute("stroke", "#efe3c8"); }
// "In other words": the focus light on Jackson's line; wave 2 is shot up and stalls ("Pope believed ... winning": it keeps trying, then falls back)
focus(onLine(GRADE, 160, 0), 130, T_OW + 0.05, T_WIN + 0.6);
VFRONT(JB(["j1", "j2", "j3", "j4"]), onLine(GRADE, 135, -50), V3, { seed: 816, shake: ["s1", "s2", "s3"] });
VFRONT(AW2.map(([, id]) => W2END[id]), onLine(GRADE, 135, 13), V3 + 1.1, { seed: 26, span: 0.3 });   // wave 2 answers from where it halted
VFRONT(JB(["j1", "j2", "j3", "j4"]), onLine(GRADE, 135, -50), V4, { seed: 816, shake: ["s1", "s2", "s3"] });
AW2.forEach(([d, id], i) => { const from = onLine(GRADE, d, 13);
  BW.hit(id, V3 + 0.35 + i * 0.08, { from, at: W2END[id], loss: 0.12, marks: 2, until: T_LEE });
  BW.hit(id, V4 + 0.35 + i * 0.08, { from, at: W2END[id], loss: 0.14, marks: 2, shaken: true, until: T_LEE });
  const back = onLine(GRADE, d, -96); march(id, [W2END[id], back], T_WIN + 0.5 + i * 0.1, 2.4, { dust: false, trail: false }); });
// ---------------------------------------------------------------------------------------------------------------------------------
// m1-2: Longstreet's column through Thoroughfare Gap, down to Gainesville, east along the turnpike, then into line on Jackson's right
const TG = PLACE("thoroughfare_gap"), GAINES = PLACE("gainesville");
const RTG = GD.bake.roads.find((r) => r.id === "tgap").paths, RPK = GD.bake.roads.find((r) => r.id === "pike").paths[0];
const ROUTE = [TG, ...RTG.flat().filter((q) => q[0] > TG[0] + 8 && q[0] < GAINES[0] - 4).filter((q, i) => i % 3 === 0), GAINES, ...RPK.filter((q) => q[0] > GAINES[0] + 4 && q[0] <= 1500).filter((q, i) => i % 3 === 0)];
const SLOTS = [["l1", [1597, 806]], ["l2", [1590, 856]], ["l3", [1596, 905]], ["l4", [1604, 952]], ["l5", [1545, 822]]];
const T_MOVE = T_LW + 0.15, T_ARR = T_PIKE + 0.2;
SLOTS.forEach(([id, slot], i) => { const t0 = T_MOVE + i * 0.75; UNIT(id, "allies", TG, "infantry", { ech: "XX", t: t0 });
  march(id, [...ROUTE, slot], t0 + 0.3, T_ARR - T_MOVE - 0.3 + i * 0.25, { dustSize: 34, dustOp: 0.4, trail: false }); });
const LONG = BANNER("longstreet", "James Longstreet", "sc", "l2", T_LW + 0.2, { side: "east" });
PLACE_LABEL("Thoroughfare Gap", TG, T_TG + 0.05, { dy: 34, size: 26 });
// the twenty-five thousand: a dark card on its words (THE ARMIES steps out for it)
const C25 = scr0(`<div style="padding:14px 46px 18px;background:rgb(18,16,12);border-top:6px solid #c9b48a;font-family:Oswald;font-weight:700;color:#f7f3ea;text-align:center;box-shadow:0 20px 44px rgba(0,0,0,.6)">
  <div style="font-size:24px;letter-spacing:.34em;color:#d8c9a3">LONGSTREET'S WING</div><div style="font-size:84px;letter-spacing:.04em;line-height:1.05;color:#9fc0ea">25,000 <span style="font-size:44px;color:#f7f3ea">MEN</span></div></div>`,
  "left:0;right:0;top:120px;display:flex;justify-content:center;transform-origin:50% 30%;");
gsap.set(C25, { display: "none" });   // coordinator (critic B): the 25,000 figure is spoken only in the hook (no repeated statistic)
BW.legend(T_25 + 3.6, END + 1, ARMIES);
// "hidden in the woods": the line dims (only the blue edges read)
const HIDE = "brightness(.62) saturate(.55) opacity(.6)";
SLOTS.forEach(([id], i) => tl.to(B.units[id].el.querySelector(".blk"), { filter: HIDE, duration: 0.6 }, T_HID + 0.1 + i * 0.08));
// "Pope had no idea they were there": the light on Pope at Buck Hill
focus([1846, 708], 80, T_NOIDEA + 0.05, T_LEE - 0.3);
// "Lee wanted to attack at once": Lee's banner at Stuart's Hill (his HQ behind the line)
const LEE = BANNER("lee", "Robert E. Lee", "sc", NUDGE([1512, 880], { s: CL[2] }), T_LEE + 0.05, { side: "west" });
// "not yet": a small caption on the spoken words
B.caption("NOT YET", T_NY + 0.05, T_NY + 2.9);
// "Union troops were on his flank": two red boxes at Dawkins Branch on the Manassas-Gainesville road (Porter, not yet named), light on them
UNIT("p1", "british", [1676, 984], "infantry", { ech: "XX", t: T_UT + 0.1 });
UNIT("p2", "british", [1724, 1004], "infantry", { ech: "XX", t: T_UT + 0.25 });
focus([1700, 994], 85, T_FLANK + 0.1, T_WHOLE + 0.4);
// "the whole field": camera pulls back a little; "Lee asked more than once" / "Longstreet asked to wait": the banners pulse in turn
PULSE(LEE.firstElementChild, T_ASKED + 0.2); PULSE(LEE.firstElementChild, T_ASKED + 1.1);
PULSE(LONG.firstElementChild, T_WAIT + 0.1);
// the red boxes at Dawkins Branch shuffle (watching, not idle)
B.move("p1", T_WHOLE, 2.0, 1668, 978); B.move("p2", T_WHOLE + 0.3, 2.0, 1716, 996);
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32, 38, 44], { show: true });
// ---------------------------------------------------------------------------------------------------------------------------------
// BW.tilt([[0, 6, 1.05], [END, 6.5, 1.055]]);   // OFF (owner 2026-12-02: the 3D tilt blurs every frame; sharp without it)
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.5, wind: [30, -30] }) });
}
