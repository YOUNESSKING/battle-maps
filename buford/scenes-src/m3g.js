// M3G (m3-8), John Buford #28, MOVE 3 THE RIDGES: the horse battery (Calef's, NOT named: no text) spreads its six guns far apart along McPherson's
// Ridge so the enemy would think he had more; one of them fires the first Union cannon shot of the battle; the troopers fall back slowly from Herr
// Ridge across a creek (Willoughby Run) to McPherson's Ridge; Heth brings up his brigades and deploys all over again. Style W borrow look (LOCK v2 =
// r22), content only, ONE smoke preset "cannon" (so no musket volleys in this scene).
// Build (from buford/): python3 kit/build_scene.py m3g gettys m3-8 m3-8 --borrow
// Map `gettys` (z14): baked pike, live ridge inks (m3c.js header). Willoughby Run = the baked creek between the ridges (carved name `willoughby_run`).
//   Baked "Gettysburg" name box 916-1057 x 612-640: the southern guns stay W of x ~900.
// FACTS (FACT_NOTES / FACTS_B 10, 12, 14, 15, 19): six guns spread to look stronger; the first Union cannon shot; fell back Herr -> McPherson;
//   Heth deployed again.
// Voice pauses (scene s): 2.83-3.16, 3.89-4.35, 6.00-6.77, 9.84-10.42 (THE GUN 9.87, impact 10.37), 13.40-13.60, 14.41-14.81, 16.12-16.54; end 20.95.
// Beats: frame 0 = m3d's last frame (690,520 x1.75): the dismounted line on Herr Ridge + holders, the red line in front of it, the main line on
//   McPherson's Ridge. "six guns": five more gun boxes join the first one on McPherson's Ridge, "spread along the ridge, far apart": they slide apart
//   to six spots ~55 map px apart behind the line; "think he had more": the guns pulse; "first Union cannon shot": the gun on the pike pulses, FIRES in
//   the pause after "of the battle." at the red line on Herr Ridge (impact dust on open ground beside it); "fell back, slowly": the holders bring
//   the horses up, the troopers mount (boxes full again) and ride back east; "from Herr Ridge": the Herr ink pulses; "across a creek": carved
//   "Willoughby Run"; "to McPherson's Ridge": they take their places in the main line, the McPherson ink pulses; "Heth": his banner; "bring up his
//   brigades": two more red boxes come east on the pike; "deploy all over again": the red boxes cross Herr Ridge and form a new line W of the creek,
//   one by one (~45 map px short of the blue line). Last frame (800,520 x1.8) = m3e frame 0.
// r2 (pilot critics 2026-12-21): A5 / B9: Calef had ONE battery of six guns: three gun boxes (sections) slide apart along the McPherson crest on
//   "spread", the firing section forward ON the Chambersburg Pike at the crest; BW.cannon aimed west at Heth's lead box (rc1, on the Pike) with the
//   impact dust on open ground beside it; B6: the gun fires at 9.80 (pause 9.78-10.42) with the impact at +0.3 = 10.10, clear of "Then" (10.42);
//   the fall-back across Willoughby Run made visible (a blue kit arrow Herr -> McPherson + the carved creek name larger); A4: the reinforcing red
//   boxes wait on the Pike until the line has left (no overlapping red boxes). r3: the McPherson ink + the line on hook-c's crest (~43 px E of PLACES); m3e frame 0 = this last frame.
{
const P = "m3-8";
const T_SIX = at(P, "six guns"), T_SPREAD = at(P, "spread along the ridge"), T_FAR = at(P, "far apart"), T_MORE = at(P, "think he had more"), T_ONE = at(P, "One of them fired"),
  T_FIRST = at(P, "first Union cannon shot"), T_FELL = at(P, "fell back"), T_HERR = at(P, "from Herr Ridge"), T_CREEK = at(P, "across a creek"), T_MCP = at(P, "to McPherson's Ridge"),
  T_HETH = at(P, "Heth had to"), T_BRING = at(P, "bring up his brigades"), T_AGAIN = at(P, "deploy all over again");
const TG = Math.ceil(9.80 * 30 - 1e-6) / 30, TI = 0.3;   // the gun, in the pause after "of the battle." (voice_owner 9.78-10.42); impact +0.3 = 10.10
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const PULSE = (el, t, k = 1.2, b = 1) => tl.fromTo(el, { scale: b }, { scale: b * k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.6).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const INKL = (pts, col, w = 3.0, op = 0.9) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L")); p.__w = w;
  Object.entries({ fill: "none", stroke: col, "stroke-width": w / 1.5, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: op }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); return p; };
// camera: m3d's end -> onto McPherson's Ridge (the guns) -> hold for the gun -> back over both ridges for the fall-back -> the new line
camera([[0, 690, 520, 1.75], [T_SPREAD + 0.6, 800, 525, 1.9, "sine.inOut"], [TG - 0.13, 790, 522, 1.88, "sine.inOut"], [TG + 0.03, 790, 522, 1.88, "none"],
  [T_FELL + 1.0, 760, 515, 1.75, "sine.inOut"], [T_MCP + 0.6, 775, 518, 1.78, "sine.inOut"], [END, 800, 520, 1.8, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("1 JULY 1863");
{ BW.time(0, { hands: "07:30", header: "1 JULY 1863" }); const pc = [...BW.O.root.querySelectorAll(".pclock")].pop(); let w = [...BW.O.root.querySelectorAll(".hh")].pop();
  while (w && pc && w.parentElement !== pc.parentElement) w = w.parentElement; [pc, w].filter(Boolean).forEach(NOW0); }
BW.legend(0, END + 1, [{ name: "Union", sub: "Buford's division", color: "#2c57b7" }, { name: "Confederates", sub: "Heth's division", color: "#bc2528" }]);
NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m3d's end
const HERR = [[701, 325], [707, 385], [713, 443], [706, 490], [699, 528], [695, 553], [680, 605], [660, 659]];
const MCP = [[860, 360], [866, 410], [872, 466], [878, 520], [882, 570], [884, 600], [892, 670]];   // r3: the McPherson crest = hook-c's line (the creek in front), was PLACES x (~43 px W)
const HI = INKL(HERR, "#4a3b22", 5.0, 0.75), MI = INKL(MCP, "#4a3b22", 5.0, 0.75);
const HF = { h1: [716, 441], h2: [706, 516], h3: [696, 593] };
Object.entries(HF).forEach(([id, p]) => { UNIT(id, "allies", p, "cavalry", { ech: "" }); gsap.set(BLK(id), { scaleX: 1.3, scaleY: 0.72 }); });
const HH = { hh1: [750, 447], hh2: [740, 522], hh3: [730, 599] };
Object.entries(HH).forEach(([id, p]) => { UNIT(id, "allies", p, "cavalry", { ech: "" }); gsap.set(BLK(id), { scale: 0.5 }); });
UNIT("c1", "allies", [886, 622], "cavalry", { ech: "X" }); UNIT("c2", "allies", [872, 455], "cavalry", { ech: "X" }); UNIT("g1", "allies", [900, 540], "artillery", { ech: "" });   // r3: = m3d ML (the crest)
const RL = { rc1: [628, 505], rc2: [638, 436], rc3: [618, 590], rc4: [650, 366], rc5: [606, 660] };   // full r1 (critic A #3): ~1 box further W (= m3d end)
Object.entries(RL).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "X" }));
const HIT0 = (id, o) => { BW.hit(id, 0, o); const blk = BLK(id), fl = blk.parentElement.lastElementChild;
  if (fl !== blk) { tl.getTweensOf(fl).forEach((tw) => tw.kill()); gsap.set(fl, { opacity: 0 }); }
  tl.getTweensOf(blk).filter((tw) => tw.startTime() < 0.6).forEach((tw) => { tw.startTime(0); tw.duration(0.001); }); };
HIT0("rc1", { loss: 0.06, until: END + 1 }); HIT0("rc2", { loss: 0.05, until: END + 1 });
// ---------------------------------------------------------------------------------------------------------------------------------
// "His battery's six guns were spread along the ridge, far apart": five more guns join, then slide apart to six spots behind the line
// three sections of two guns: N end of the crest, ON the Pike at the crest (the firing section, forward), S end
const GS = { gA: [868, 368], g1: [882, 572], gB: [902, 722] };
const GSTART = { gA: [894, 512], gB: [906, 566] };   // the battery together behind the pike gun, then spread far apart
Object.entries(GSTART).forEach(([id, p], i) => UNIT(id, "allies", p, "artillery", { ech: "", t: T_SIX + 0.05 + i * 0.12 }));
Object.entries(GS).forEach(([id, p], i) => { const p0 = id === "g1" ? [900, 540] : GSTART[id]; march(id, [p0, p], T_SPREAD + 0.15 + i * 0.12, Math.max(0.8, T_FAR + 0.3 - T_SPREAD - 0.15 - i * 0.12), { trail: false, dustSize: 9, dustOp: 0.35 }); });
// "so the enemy would think he had more": the guns pulse
Object.keys(GS).forEach((id, i) => PULSE(BLK(id), T_MORE + 0.3 + i * 0.08, 1.2));
// "One of them fired the first Union cannon shot of the battle": the gun on the pike pulses, then fires in the pause
PULSE(BLK("g1"), T_FIRST + 0.2, 1.25);
const AIM = RL.rc1;   // Heth's lead box, on the Pike in front of Herr Ridge
SFX("fire", TG);   // full r1 (critic B #3): the impact boom (TG + TI) dropped: its tail sat under "Then his troopers" (the pause is only 0.57 s); the impact stays visible
BW.cannon([GS.g1[0] - 12, GS.g1[1] - 3], TG, AIM, { unit: "g1", impact: TI, target: AIM, impactOff: [-30, 30] });
BW.hit("rc1", TG + TI, { from: GS.g1, at: RL.rc1, loss: 0.05, marks: 1, until: END + 1 });
// "Then his troopers fell back, slowly, from Herr Ridge, across a creek, to McPherson's Ridge": the holders bring the horses up, the troopers
//   mount (full boxes) and ride back east across Willoughby Run into the main line
const HM = { h1: [866, 412], h2: [876, 505], h3: [894, 672] };   // into the main line between c2 / the pike guns / c1
Object.keys(HF).forEach((id, i) => { const hh = "hh" + (i + 1);
  march(hh, [HH[hh], [HF[id][0] + 6, HF[id][1] + 2]], T_FELL + 0.05, 0.5, { trail: false, dust: false }); tl.to(B.units[hh].el, { autoAlpha: 0, duration: 0.3 }, T_FELL + 0.5);
  tl.to(BLK(id), { scaleX: 1, scaleY: 1, duration: 0.35 }, T_FELL + 0.45);
  march(id, [HF[id], [HF[id][0] + 50, HF[id][1] + 4], HM[id]], T_FELL + 0.8 + i * 0.15, T_MCP + 0.5 - (T_FELL + 0.8 + i * 0.15), { trail: false, dustSize: 11, dustOp: 0.4 }); });
tl.to(HI, { attr: { opacity: 0.35 }, duration: 0.3, yoyo: true, repeat: 1 }, T_HERR + 0.1);
arw({ pts: [[724, 520], [770, 517], [820, 512], [862, 508]], side: "carth", t: T_FELL + 0.8, dur: 1.4, width: AW(1.75, 13) });   // the fall-back, across the creek
RIVER("willoughby_run", "Willoughby Run", T_CREEK + 0.05, { s: 1.25, near: [790, 470], side: "right" });   // B8: larger on a phone
tl.to(MI, { attr: { opacity: 0.35 }, duration: 0.3, yoyo: true, repeat: 1 }, T_MCP + 0.1);
// "and Heth had to bring up his brigades and deploy all over again": his banner; two more red boxes come up the pike; the line re-forms W of the creek
const HETH = BANNER("heth", "Henry Heth", "gb", [600, 600], T_HETH + 0.05, { side: "sw" });
const CHP = [[396, 450], [435, 460], [476, 469], [516, 478], [556, 489], [596, 498], [636, 507]];
UNIT("rc6", "british", CHP[0], "infantry", { ech: "X", t: T_BRING });
UNIT("rc7", "british", [355, 438], "infantry", { ech: "X", t: T_BRING + 0.15 });
// A4: they wait on the Pike behind the line until it has moved off, then take their places (no box on top of another)
march("rc6", CHP.slice(0, 5), T_BRING + 0.2, T_AGAIN + 0.5 - T_BRING - 0.2, { trail: false, dustSize: 9, dustOp: 0.4 });
march("rc7", [[355, 438], ...CHP.slice(0, 4)], T_BRING + 0.35, T_AGAIN + 0.6 - T_BRING - 0.35, { trail: false, dustSize: 9, dustOp: 0.4 });
march("rc6", [CHP[4], [600, 420], [680, 340], [762, 334]], T_AGAIN + 1.0, END - T_AGAIN - 1.3, { trail: false, dustSize: 9, dustOp: 0.4 });   // full r1: N of rc4's path (they crossed)
// full r1: rc7 waits on the Pike (its 0.35 s dash to the S end crossed rc5 and Heth's banner); m3e opens on the archive photo, under which it takes its place
const RN = { rc4: [776, 392], rc2: [786, 455], rc1: [792, 510], rc3: [800, 572], rc5: [808, 648] };
Object.entries(RN).forEach(([id, p], i) => march(id, [RL[id], [(RL[id][0] + p[0]) / 2, (RL[id][1] + p[1]) / 2 + 6], p], T_AGAIN + 0.05 + i * 0.22, 1.8, { trail: false, dustSize: 9, dustOp: 0.4 }));
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20.5], { show: true });
BW.gl({ mpu: 16, volley: BW.smoke("cannon", { K: 1 / 1.88, cwind: [16, -5],
  capBoxes: [BW.capBox("target", [AIM[0] - 16, AIM[1] - 12, AIM[0] + 16, AIM[1] + 12], TG + 0.4, END + 1)].concat(Object.values(GS).map((g) => BW.capBox("target", [g[0] - 14, g[1] - 10, g[0] + 14, g[1] + 10], TG - 0.1, END + 1)))
    .concat(Object.values(HM).map((g) => BW.capBox("target", [g[0] - 16, g[1] - 12, g[0] + 16, g[1] + 12], TG - 0.1, END + 1))) }) });
}
