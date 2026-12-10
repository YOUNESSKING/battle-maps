// M3C (m3-4, m3-5), Jeb Stuart #25, MOVE 3 THE HILL: Gregg reaches Brandy Station behind Stuart; Fleetwood Hill almost empty; the single gun;
// McClellan's riders; Stuart turns his brigades back to the hill. Style W borrow look (LOCK v2 = r22), smoke preset "cannon" (the film's one
// Fleetwood gun; no musket fire in this scene).
// Build (from stuart/): python3 kit/build_scene.py m3c brandy m3-4 m3-5 --borrow
// Map `brandy` (z13). Map px: Brandy Station 1303,797 (painted, art ~1290-1320 x 780-810); Fleetwood (house) 1365,729; the Kelly's Ford road
//   Kelly's -> 1788,884 -> 1728,796 -> 1640,744 -> 1552,711 -> 1469,737 -> the station; a creek crosses it at ~1382,767 (units kept off it);
//   St. James Church 1465,649.
// FACTS (FACT_NOTES move 3): Gregg's lead at Brandy Station ~10:30-11 AM [H] -> "late in the morning" (plaque: Late morning, no clock hands);
//   Fleetwood Hill = Stuart's HQ; Maj. Henry B. McClellan + one gun (Lt. Carter, Chew's battery), nearly out of ammunition; it fired; Gregg's men
//   paused to deploy and bring up guns; McClellan sent couriers; Stuart turned Jones's and Hampton's brigades back to the hill.
// Beats (spoken words, scene s):
//   frame 0 = m3b's last frame (the St. James line pushing north, Stuart's banner west of the church). "Then came the real danger": the camera
//   swings south-east onto Gregg's column on the Kelly's Ford road (dust); "Late in the morning": plaque Late morning; "Gregg's wing": his banner;
//   "reached Brandy Station, behind Stuart": the column halts below the hill. "Fleetwood Hill": label + gold ring (camera in); "Stuart's
//   headquarters": the ring pulses; "the key to the whole field": the light on the hill; "see and sweep the ground in every direction": eight gold
//   sight lines from the crest; "almost empty": the ring pulses; "Major Henry McClellan": a blue box with the tag H. B. McCLELLAN on the crest;
//   "a single gun": ONE blue kit gun box + card A SINGLE GUN (lower third). The gun fires (BW.cannon) in the pauses after "gun." (23.2) and after
//   "fired what it had." (27.8). "Gregg's men paused to form up": the column fans into a line below the hill; "bring up their own guns": two red
//   kit gun boxes (they do not fire). "McClellan's riders": two small blue courier marks gallop to Stuart; "And Stuart did not stay": his banner
//   pulses; "Instead, he turned his brigades around": Jones's and Hampton's boxes wheel and gallop back to the hill (dust), Stuart's HQ with them.
// Voice pauses (scene s): 1.70-2.24, 5.90-6.56, 8.55-8.78, 9.97-10.22, 11.48-12.16, 15.25-15.81, 17.90-18.51, 23.12-23.86 | m3-5: 27.76-28.48,
//   31.66-32.12, 33.52-34.05, 35.84-36.40, 39.86-40.36, 40.93-41.25, 44.92-.
{
const P4 = "m3-4", P5 = "m3-5";
const T_REAL = at(P4, "the real danger"), T_LATE = at(P4, "Late in the morning"), T_GW = at(P4, "Gregg's wing"), T_BS = at(P4, "reached Brandy Station"),
  T_BEH = at(P4, "behind Stuart"), T_ABOVE = at(P4, "Above the station"), T_FW = at(P4, "Fleetwood Hill"), T_HQ = at(P4, "Stuart's headquarters"),
  T_KEY = at(P4, "the key to the whole"), T_SEE = at(P4, "could see and sweep"), T_EVERY = at(P4, "in every direction"), T_LEFT = at(P4, "And Stuart had left"),
  T_EMPTY = at(P4, "almost empty"), T_ADJ = at(P4, "his adjutant"), T_MCC = at(P4, "Major Henry McClellan"), T_SINGLE = at(P4, "a single gun");
const T_AMMO = at(P5, "almost no ammunition"), T_FIRED = at(P5, "fired what it had"), T_PAUSED = at(P5, "Gregg's men paused"), T_FORM = at(P5, "to form up"),
  T_GUNS = at(P5, "their own guns"), T_FEW = at(P5, "Those few minutes"), T_RIDERS = at(P5, "McClellan's riders"), T_REACH = at(P5, "reached Stuart"),
  T_NOT = at(P5, "And Stuart did not"), T_CHURCH = at(P5, "winning at the church"), T_INSTEAD = at(P5, "Instead, he turned"), T_AROUND = at(P5, "brigades around"),
  T_GALLOP = at(P5, "galloping back");
const S1 = Math.ceil(23.2 * 30 - 1e-6) / 30, S2 = Math.ceil(27.8 * 30 - 1e-6) / 30;   // the gun: pauses 23.12-23.86 and 27.76-28.48
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.03 });   // F2 r1: cloud shadows halved (critic A 3)
// F2 r1 (critic A 2): Fleetwood Hill as a painted relief ridge (tools/make_fleetwood_ridge.py: the 2e painted-relief manner, NW-lit crest,
//   soft SE shade, no hachures; spine from the GEO line GNIS summit 1314,611 -> Fleetwood Heights Rd 1385,740, set on the crest the units hold)
const MAPLAYER = (src, x, y, w, h, t = 0, until) => { const d = document.createElement("img"); d.src = src;
  d.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;pointer-events:none`;
  const r2 = document.getElementById("relief2"); WORLD.insertBefore(d, r2 ? r2.nextSibling : OVL);
  if (t > 0.05) { gsap.set(d, { autoAlpha: 0 }); tl.to(d, { autoAlpha: 1, duration: 1.4, ease: "sine.inOut" }, t); }
  if (until != null) tl.to(d, { autoAlpha: 0, duration: 0.8 }, until); return d; };
const RIDGE = (t = 0, until) => MAPLAYER("assets/media/fleetwood_ridge.png", 1230, 520, 240, 280, t, until);
RIDGE(0);

const C0 = [1440, 590, 1.9];   // = m3b's last framing
camera([[0, ...C0], [0.4, 1442, 594, 1.9], [2.8, 1600, 770, 1.7, "power2.inOut"], [T_BEH + 0.2, 1450, 740, 1.9, "power2.inOut"], [T_FW + 0.2, 1388, 722, 2.3, "power2.inOut"],
  [T_EMPTY, 1390, 720, 2.32], [T_MCC, 1385, 714, 2.45, "power2.inOut"], [S1 - 0.6, 1385, 714, 2.45], [S2 + 0.4, 1386, 716, 2.45], [T_FORM + 0.6, 1400, 732, 2.2, "power2.inOut"],
  [T_RIDERS - 0.3, 1405, 700, 2.0, "power2.inOut"], [T_INSTEAD, 1405, 690, 1.95], [END, 1402, 688, 1.95]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque (m3b's watch 4:30 on screen at frame 0), THE ARMIES
BW.time(0, { hands: "04:30", header: "9 JUNE 1863", label: "Dawn" });
{ const pc = BW.O.root.querySelector(".pclock"); if (pc) { let w = BW.O.root.querySelector(".hh"); while (w && w.parentElement !== pc.parentElement) w = w.parentElement;
  [pc, w].filter(Boolean).forEach((el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }); } }
BW.time(T_LATE + 0.1, { header: "9 JUNE 1863", label: "Late morning" }); SFX("tick", T_LATE + 0.2);
const ARMIES = [{ name: "Confederates", sub: "Stuart's cavalry", color: "#2c57b7" }, { name: "Union", sub: "Pleasonton's cavalry", color: "#bc2528" }];
BW.legend(0, END + 1, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m3b's end: the St. James line, the horse artillery, Stuart's HQ + banner west of the church; Buford's wing (BUFORD, Pleasonton)
const J = { cL: [1402, 568], cH: [1447, 558], cJ: [1492, 546] };
Object.entries(J).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "X", name: id === "cJ" ? "JONES" : undefined, nameAt: 1e4 }));
UNIT("a1", "allies", [1348, 578], "artillery", { ech: "" }); UNIT("a2", "allies", [1546, 562], "artillery", { ech: "" });
UNIT("hq", "allies", [1365, 640], "cavalry", { ech: "" });
const STU = BANNER("stuart", "Jeb Stuart", "sc", "hq", 0, { side: "up" });
const RB = { bi: [1438, 508, "infantry"], b1: [1490, 494, "cavalry"], b2: [1542, 484, "cavalry"] };
Object.entries(RB).forEach(([id, [x, y, ty]]) => UNIT(id, "british", [x, y], ty, { ech: "X", name: id === "b1" ? "BUFORD" : undefined, nameAt: 0 }));
const PLB = BANNER("pleasonton", "Alfred Pleasonton", "gb", "b2", 0, { side: "se" });
// ---------------------------------------------------------------------------------------------------------------------------------
// "Gregg's wing reached Brandy Station, behind Stuart": the column up the Kelly's Ford road (from off frame), halting below the hill
const KR = GD.bake.roads.find((r) => r.id === "kelly").paths[0].slice().reverse();   // Kelly's -> Brandy Station
const CUM = KR.reduce((a, p, i) => (a.push(i ? a[i - 1] + Math.hypot(p[0] - KR[i - 1][0], p[1] - KR[i - 1][1]) : 0), a), []);
const PT = (d) => { for (let i = 1; i < KR.length; i++) if (CUM[i] >= d) { const k = (d - CUM[i - 1]) / Math.max(1e-6, CUM[i] - CUM[i - 1]);
  return [KR[i - 1][0] + (KR[i][0] - KR[i - 1][0]) * k, KR[i - 1][1] + (KR[i][1] - KR[i - 1][1]) * k]; } return KR[KR.length - 1].slice(); };
const DOF = (p) => { let b = 0, bd = 1e9; KR.forEach((q, i) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < bd) { bd = d; b = i; } }); return CUM[b]; };
const SUB = (d0, d1) => [PT(d0), ...KR.filter((p, i) => CUM[i] > d0 && CUM[i] < d1), PT(d1)];
const DH = DOF([1423, 752]), D0 = DOF([1830, 920]), GAP = 46;
const COL = { g1: 0, g2: 1, gi: 2 };
Object.entries(COL).forEach(([id, k]) => { UNIT(id, "british", PT(D0 - k * GAP), id === "gi" ? "infantry" : "cavalry", { ech: "X" });
  march(id, SUB(D0 - k * GAP, DH - k * GAP), 0.2 + k * 0.1, T_BEH - 0.2, { trail: false, dustSize: 20, dustOp: 0.45, n: 40 }); });
const GRB = BANNER("gregg", "David Gregg", "gb", "g1", T_GW + 0.05, { side: "sw", until: T_ABOVE + 0.2 });
const BSL = PLACE_LABEL("Brandy Station", [1303, 797], T_BS + 0.3, { dx: -30, dy: 30, size: 24 });
// "Above the station stood Fleetwood Hill": the label + a gold ring (camera in); "Stuart's headquarters": the ring pulses
const GRING = (p, t, until, r = 46) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><svg width="${2 * r + 12}" height="${2 * r + 12}" viewBox="${-r - 6} ${-r - 6} ${2 * r + 12} ${2 * r + 12}" style="position:absolute;left:${-r - 6}px;top:${-r - 6}px;display:block;overflow:visible">
  <circle r="${r}" fill="none" stroke="#1a1410" stroke-width="7" opacity=".55"/><circle r="${r}" fill="none" stroke="#e8c15a" stroke-width="3.6"/></svg></div>`, p[0], p[1], {}));
  tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: "power2.out", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.5 }, until); return el; };
const HILL = [1380, 704];
PLACE_LABEL("Fleetwood Hill", [1335, 668], T_FW + 0.05, { dx: -150, dy: -30, size: 28, hold: END - T_FW + 1 });   // full r2 A3: on the ridge's W flank, clear of the red boxes below   // F2 r1: the name stays while the fight is about the hill
const RG = GRING(HILL, T_FW + 0.15, T_SINGLE - 0.3, 92); SFX("hit", T_FW + 0.3);
PULSE(RG.firstElementChild.firstElementChild, T_HQ + 0.2, 1.12);
inkTrace([[1398, 738], [1392, 712], [1383, 684], [1364, 654], [1340, 628], [1320, 608]], T_ABOVE + 0.05, T_FW + 1.5, 3.2);
// "the key to the whole field": the light on the hill; "see and sweep the ground in every direction": eight gold sight lines from the crest
focus(HILL, 90, T_KEY, T_EVERY + 1.2);
{ const R = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)]);
  R.forEach(([dx, dy], i) => { const ln = inkTrace([[HILL[0] + dx * 30, HILL[1] + dy * 30], [HILL[0] + dx * 190, HILL[1] + dy * 150]], T_SEE + 0.1 + i * 0.07, T_LEFT + 0.2, 2.6);
    ln.setAttribute("stroke", "#e8c15a"); }); }
// "And Stuart had left it almost empty": the ring pulses on the empty crest
PULSE(RG.firstElementChild.firstElementChild, T_EMPTY + 0.1, 1.15);
// "his adjutant, Major Henry McClellan": one small blue box with the tag MCCLELLAN; "a single gun": ONE blue kit gun box + card (lower third)
UNIT("mc", "allies", [1345, 688], "cavalry", { ech: "", t: T_MCC - 0.1, name: "H. B. McCLELLAN", nameAt: T_MCC + 0.3 });
const GUN = [1405, 712];
UNIT("gn", "allies", GUN, "artillery", { ech: "", t: T_SINGLE - 0.1 });
const CARD = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:12px 48px 16px;background:rgb(14,12,10);border-top:6px solid #c9b48a;box-shadow:0 20px 44px rgba(0,0,0,.6)">
  <div style="font-size:64px;letter-spacing:0.1em;color:#f7f3ea">A SINGLE GUN</div></div>`, "left:0;right:0;top:860px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(CARD, T_SINGLE + 0.1, { from: 1.4, shake: false, sfx: false, until: T_AMMO + 0.4 });
// the gun fires in the pauses (aimed at the head of the halted column); the locked kit sound on the flash frame + the impact
const TG1 = PT(DH - GAP), TG2 = PT(DH);
SFX("fire", S1); SFX("impact", S1 + 0.5);
BW.cannon([GUN[0] + 4, GUN[1] + 6], S1, TG1, { unit: "gn", impact: 0.5, target: TG1, impactOff: [12, 26] });
BW.hit("g2", S1 + 0.55, { from: GUN, at: TG1, loss: 0.06, marks: 1, until: END });
SFX("fire", S2); SFX("impact", S2 + 0.5);
BW.cannon([GUN[0] + 4, GUN[1] + 6], S2, TG2, { unit: "gn", impact: 0.5, target: TG2, impactOff: [10, 28] });
BW.hit("g1", S2 + 0.55, { from: GUN, at: TG2, loss: 0.06, marks: 1, until: END });
// "Gregg's men paused to form up and bring up their own guns": the column fans into a line below the hill; two red kit gun boxes
const LINE = { g1: [1345, 795], g2: [1405, 775], gi: [1472, 762] };   // F2 r1: formed at the foot (on the railroad), so m3d's climb reads
Object.entries(LINE).forEach(([id, p], i) => march(id, [PT(DH - COL[id] * GAP), p], T_FORM + i * 0.15, 1.6, { trail: false, dustSize: 18, dustOp: 0.35 }));
UNIT("rg1", "british", [1290, 745], "artillery", { ech: "", t: T_GUNS - 0.2 });
UNIT("rg2", "british", [1515, 705], "artillery", { ech: "", t: T_GUNS });
// "Those few minutes were enough": the light on the gun; "McClellan's riders reached Stuart": two small blue couriers gallop to his HQ
focus(GUN, 60, T_FEW, T_RIDERS + 0.2);
const COUR = (dy, t) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-8px;top:-8px;width:16px;height:16px;border-radius:50%;background:#2c57b7;border:2.5px solid #f3eee2;box-shadow:0 0 4px rgba(0,0,0,.85)"></div></div>`, 1345, 676 + dy, { t }));
  pinAlong(el, [[1345, 676 + dy], [1338, 662 + dy], [1340, 650], [1352, 644]], t + 0.1, T_REACH - t + 0.2); tl.to(el, { autoAlpha: 0, duration: 0.4 }, T_REACH + 0.5); return el; };
COUR(0, T_RIDERS + 0.05); COUR(8, T_RIDERS + 0.3);
// "And Stuart did not stay with the fight he was winning at the church": his banner pulses, the St. James line pulses
PULSE(STU.firstElementChild, T_NOT + 0.2, 1.15);
Object.keys(J).forEach((id, i) => PULSE(BLK(id), T_CHURCH + 0.1 + i * 0.08, 1.15));
// "Instead, he turned his brigades around, and sent them galloping back to the hill": Jones + Hampton wheel and gallop south (dust), his HQ too
const BACK = { cJ: [[1492, 546], [1472, 590], [1450, 624], [1440, 640]], cH: [[1447, 558], [1420, 592], [1392, 628]], hq: [[1365, 640], [1340, 640], [1318, 640]] };
march("cJ", BACK.cJ, T_AROUND, END - T_AROUND - 0.15, { trail: true, dustSize: 22, dustOp: 0.5 });
march("cH", BACK.cH, T_AROUND + 0.15, END - T_AROUND - 0.3, { trail: true, dustSize: 22, dustOp: 0.5 });
march("hq", BACK.hq, T_GALLOP, END - T_GALLOP - 0.2, { trail: false, dustSize: 18, dustOp: 0.4 });
// F2 r1: as Stuart's brigades turn back, Gregg's line starts up the slope (m3d continues the climb from MID)
const MID = { g1: [1348, 780], g2: [1408, 762], gi: [1471, 750] };
Object.entries(MID).forEach(([id, p], i) => march(id, [LINE[id], p], T_INSTEAD + 0.3 + i * 0.12, END - T_INSTEAD - 0.6 - i * 0.12, { trail: false, dustSize: 16, dustOp: 0.35 }));
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32, 38, 44], { show: true });
// ---------------------------------------------------------------------------------------------------------------------------------
// gun smoke: ONE preset (cannon); K = 1 / the camera scale at the shots; the cloud drifts away from the target (north, up the hill)
BW.gl({ mpu: 8, volley: BW.smoke("cannon", { K: 1 / 2.45, cwind: [-6, -15.5], capBoxes: [BW.capBox("target", [TG1[0] - 20, TG1[1] - 14, TG2[0] + 20, TG2[1] + 14], S1 + 0.4, END + 1)] }) });
}
