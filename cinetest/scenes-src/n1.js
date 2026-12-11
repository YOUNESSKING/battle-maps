// N1 (c-3b, round 3 two-minute version): frame 0 = c2's end (dawn, the camps, Buford in Jones's camp). Flash-back in a sepia wash: "The day
//   before" -> the camera slides south-west to the review ground by Inlet Station, Lee's banner, Stuart's cavalry column parades past it (chip
//   8 JUNE / THE DAY BEFORE). "Now eleven thousand Union soldiers": the wash lifts, wide; Buford's wing back over Beverly's Ford, Gregg's column at
//   Kelly's Ford (chip UNION FORCE / 11,000); "disperse and destroy him": two red arrows close on Stuart's banner. Ends wide with Stuart's banner
//   small in the frame: the assembly hard-cuts from here to the tight portrait (scale change).
// Build (from cinetest/): bash tools_ct/build_ct.sh n1 c-3b c-3b
{
const P = "c-3b";
const T_DAY = at(P, "The day before"), T_PAR = at(P, "paraded his cavalry"), T_LEE = at(P, "General Lee"), T_NOW = at(P, "Now eleven thousand"),
  T_HF = at(P, "horse and foot"), T_RIV = at(P, "across the river"), T_DD = at(P, "disperse and destroy");
LIVING({ clouds: 0.03, light: "morning", lightK: 0.3 });
RIDGE(0);
camera([[0, 1505, 556, 2.02], [T_DAY + 0.1, 1385, 770, 1.6, "power2.inOut"], [T_NOW - 0.1, 1372, 776, 1.66, "sine.inOut"],
  [T_NOW + 0.5, 1560, 650, 1.14, "power2.inOut"], [T_DD, 1540, 655, 1.18, "sine.inOut"], [END, 1500, 660, 1.22, "sine.inOut"]]);
BW.time(0, { hands: "04:45", header: "9 JUNE 1863", label: "Dawn" });
{ const pc = BW.O.root.querySelector(".pclock"); if (pc) { let w = BW.O.root.querySelector(".hh"); while (w && w.parentElement !== pc.parentElement) w = w.parentElement;
  [pc, w].filter(Boolean).forEach((el) => NOW0(el)); } }
BW.legend(0, END + 1, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// frame 0 = c2's end
const CAMP = { cL: [1390, 520], cJ: [1520, 548], cH: [1300, 690], hq: [1372, 700] };
Object.entries(CAMP).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: id === "hq" ? "" : "X" }));
const STU = BANNER("stuart", "Jeb Stuart", "sc", "hq", 0, { side: "up" }); NOW0(STU);
const RW = { b1: [1576, 514, "cavalry"], b2: [1712, 498, "cavalry"], bi: [1606, 484, "infantry"] };
Object.entries(RW).forEach(([id, [x, y, ty]]) => UNIT(id, "british", [x, y], ty, { ech: "X", name: id === "b1" ? "BUFORD" : undefined, nameAt: 0 }));
// round 3 (critic): one clock at a time: the plaque itself goes back to 8 June for the flash-back (the chip carries only the number later)
const CH = CHIP(0, END + 1, [[0, "DAWN", "4:45 AM"], [T_DAY + 0.1, "THE DAY BEFORE", "GRAND REVIEW"], [T_NOW + 0.2, "UNION FORCE", "11,000"]]); NOW0(CH);
BW.time(T_DAY + 0.1, { header: "8 JUNE 1863", label: "The day before" });
BW.time(T_NOW + 0.1, { hands: "04:45", header: "9 JUNE 1863", label: "Dawn" });
SFX("tick", T_DAY + 0.12); SFX("tick", T_NOW + 0.22);
// the flash-back: a sepia wash over the whole frame; Buford's wing is not over the river yet
const SEP = scr0(`<div style="width:1920px;height:1080px;background:radial-gradient(ellipse at 50% 50%,rgba(150,112,62,.30),rgba(70,48,22,.55));mix-blend-mode:multiply"></div>`,
  "left:0;top:0;width:1920px;height:1080px;");
gsap.set(SEP, { autoAlpha: 0 }); tl.to(SEP, { autoAlpha: 1, duration: 0.7, ease: "sine.inOut" }, T_DAY - 0.1); tl.to(SEP, { autoAlpha: 0, duration: 0.7, ease: "sine.inOut" }, T_NOW - 0.15);
Object.keys(RW).forEach((id) => { tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.4 }, T_DAY); tl.to(B.units[id].el, { autoAlpha: 1, duration: 0.5 }, T_RIV - 0.2); });
// the review (8 June, before Lee, by Inlet Station south-west of Brandy Station): Lee's banner, a cavalry column passing it, west -> east
const LEEB = BANNER("lee", "Robert E. Lee", "sc", [1318, 812], T_LEE - 0.05, { side: "nw", until: T_NOW + 0.1 });
const RV = ["r1", "r2", "r3", "r4", "r5"], ROW = (k) => [[1150 - k * 52, 872], [1290 - k * 52, 852], [1440 - k * 52, 846], [1560 - k * 52, 858]];
RV.forEach((id, k) => { UNIT(id, "allies", ROW(k)[0], "cavalry", { ech: "X", t: T_PAR - 0.1 + k * 0.08 });
  march(id, ROW(k), T_PAR + 0.1, T_NOW - T_PAR - 0.3, { trail: false, dustSize: 16, dustOp: 0.35 });
  tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.5 }, T_NOW - 0.1); });
// "Now eleven thousand Union soldiers, horse and foot, were across the river": Gregg's column at Kelly's Ford (Buford's wing comes back above)
const KR = GD.bake.roads.find((r) => r.id === "kelly").paths[0].slice().reverse();
const CUM = KR.reduce((a, p, i) => (a.push(i ? a[i - 1] + Math.hypot(p[0] - KR[i - 1][0], p[1] - KR[i - 1][1]) : 0), a), []);
const PT = (d) => { for (let i = 1; i < KR.length; i++) if (CUM[i] >= d) { const k = (d - CUM[i - 1]) / Math.max(1e-6, CUM[i] - CUM[i - 1]);
  return [KR[i - 1][0] + (KR[i][0] - KR[i - 1][0]) * k, KR[i - 1][1] + (KR[i][1] - KR[i - 1][1]) * k]; } return KR[KR.length - 1].slice(); };
const DOF = (p) => { let b = 0, bd = 1e9; KR.forEach((q, i) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < bd) { bd = d; b = i; } }); return CUM[b]; };
const D0 = DOF([1700, 790]), GAP = 46;
["g1", "g2", "gi"].forEach((id, k) => UNIT(id, "british", PT(D0 - k * GAP), id === "gi" ? "infantry" : "cavalry", { ech: "X", t: T_RIV - 0.1 + k * 0.1 }));
["b1", "bi", "b2"].forEach((id, k) => PULSE(BLK(id), T_HF + 0.1 + k * 0.08, 1.15));
["g1", "gi"].forEach((id, k) => PULSE(BLK(id), T_HF + 0.5 + k * 0.08, 1.15));
// "with orders to disperse and destroy him": both wings close on Stuart's banner
arw({ pts: [[1566, 528], [1500, 590], [1420, 660]], side: "rome", t: T_DD, dur: 1.1, width: AW(1.4, 9) });
arw({ pts: [PT(D0 - 20), [1560, 760], [1440, 724]], side: "rome", t: T_DD + 0.15, dur: 1.1, width: AW(1.4, 9) });
PULSE(STU.firstElementChild, T_DD + 0.6, 1.18);
}
