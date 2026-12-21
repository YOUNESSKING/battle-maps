// M3D (m3-7), John Buford #28, MOVE 3 THE RIDGES: the dismount on Herr Ridge, 1 July 1863 morning. Heth's men expected the cavalry to charge or
// run; instead the troopers got off their horses, one in four held the horses, three of four went into line with breech-loading carbines; the
// volume of fire made Heth stop his column and deploy it into lines of battle. Style W borrow look (LOCK v2 = r22), content only, ONE smoke preset
// "musket.day" (the carbine volleys).
// Build (from buford/): python3 kit/build_scene.py m3d gettys m3-7 m3-7 --borrow
// Map `gettys` (z14): the BAKED pike + the live Herr Ridge ink (see m3c.js header). Herr Ridge crosses the baked pike at ~699,528.
// FACTS (FACT_NOTES / FACTS_B 11, 14): dismounted, 1 of 4 horse-holders, breech-loading carbines; Heth stopped and deployed. NB the coordinator's
//   archive_inserts.json still holds a Hancock "m3-7" entry (its from/to words are not in this paragraph: no insert lands here).
// Voice pauses (scene s): 3.27-3.92, 5.61-6.16, 6.69-7.05, 8.41-8.96, 10.99-11.35 (V1), 15.55-15.89 (V2), 16.71-17.48 (V3), 20.54-20.91 (V4);
//   end 25.24 (voice ends ~24.6).
// Beats: frame 0 = m3c's last frame (540,470 x2.1): Heth's column W of Marsh Creek, the pickets at the creek, the Herr Ridge line, the main line.
//   "expected the cavalry to charge them, or to run": the column crosses the creek and comes east along the pike, the pickets ride back to Herr
//   Ridge, the skirmish boxes edge forward as if to charge; "did neither": they stop and pulse; "got off their horses": one small horse-holder
//   mark per box steps ~30 px back (east) behind the ridge, the boxes go flat and wide into a firing line; "One man in four held the horses": the
//   holders pulse; "the other three": card 3 OF EVERY 4 / ON THE LINE; carbine volleys along the whole blue front in the pauses (V1..V4), the red
//   lead box is hit (V1) and the column shaken (V3/V4); "volume of fire": the red boxes pulse; "deploy it into lines of battle": the column turns
//   into a N-S red line one box at a time (~40 map px short of the blue line). Last frame (690,520 x1.75) = m3g frame 0.
{
const P = "m3-7";
const T_EXP = at(P, "Heth's men expected"), T_RUN = at(P, "or to run"), T_NEI = at(P, "did neither"), T_OFF = at(P, "got off their horses"), T_ONE = at(P, "One man in four"),
  T_OTHER = at(P, "the other three"), T_CARB = at(P, "breech-loading carbines"), T_QUICK = at(P, "quick to reload"), T_VOL = at(P, "a volume of fire"),
  T_STOP = at(P, "stop his column"), T_DEP = at(P, "deploy it into lines of battle");
const FR = (t) => Math.round(t * 30) / 30;
// full r1 (critic B #2): V1 (11.02 = film 585.70) and V4 (20.58 = film 595.26) sat in 0.36 / 0.38 s TTS gaps and ran under "and the other three" /
//   "and Heth had": V1 dropped (the carbines now open on their words, V2 "with breech-loading carbines"), V4 moved to the 0.80 s pause after "lines of
//   battle." (film 599.16-599.96)
// full r2 (critic B #1): V2 (15.58 = film 590.27) sat in a 0.35 s TTS gap and ran under "quick to reload": dropped (flash + shots); its hit on the
//   red lead merges into V3 (the 0.8 s pause after "reload."). V2 kept only as the card's exit time.
const V2 = FR(15.58), V3 = FR(16.78), V4 = FR(24.50);
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const _VT = [];
const _camH = (keys) => { let K = keys.map((k) => k.slice());
  const pos = (t) => { if (t <= K[0][0]) return K[0].slice(1, 4);
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const a = K[i - 1], b = K[i], p = gsap.parseEase(b[4] || "sine.inOut")((t - a[0]) / Math.max(b[0] - a[0], 0.01));
      return [1, 2, 3].map((j) => a[j] + (b[j] - a[j]) * p); }
    return K[K.length - 1].slice(1, 4); };
  [...new Set(_VT)].sort((a, b) => a - b).forEach((tv) => { const h0 = tv - 0.13, h1 = tv + 0.03, p = pos(h0);
    K = K.filter((k) => k[0] < h0 - 0.02 || k[0] > h1 + 0.02); const i = K.findIndex((k) => k[0] > h1);
    const ins = [[h0, ...p, "sine.inOut"], [h1, ...p, "none"]]; if (i < 0) K.push(...ins); else K.splice(i, 0, ...ins); });
  return K.filter((k, i) => i === 0 || k[0] > 0); };
{ const _mv = BW.musketVolley; BW.musketVolley = (pts, t0, span, n, o = {}) => { const f0 = Math.round(t0 * 30) / 30 + 0.001; _VT.push(f0);
    BW.musketShot(pts[0], f0, o.aim ? { aim: o.aim(pts[0][0], pts[0][1]) } : {}); return _mv(pts, f0 + 2 / 30, span, Math.max(1, n - 1), o); }; }
const PULSE = (el, t, k = 1.2, b = 1) => tl.fromTo(el, { scale: b }, { scale: b * k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.6).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const CAM_K = [[0, 540, 470, 2.1], [T_RUN + 0.2, 610, 495, 2.0, "sine.inOut"], [T_OFF + 0.4, 640, 505, 2.12, "sine.inOut"], [T_VOL, 640, 505, 2.1, "sine.inOut"],
  [T_DEP + 0.4, 655, 510, 1.95, "sine.inOut"], [END, 690, 520, 1.75, "sine.inOut"]];
const VFRONT = (boxes, foe, t0, o = {}) => { const s = 2.05, m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(10, Math.min(28, Math.round(28 * L * s / 300))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, { ...oo, aim: (x, y) => [x + d[0] * 60, y + d[1] * 60] }); };
const INKL = (pts, col, w = 3.0, op = 0.9) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L")); p.__w = w;
  Object.entries({ fill: "none", stroke: col, "stroke-width": w / 1.5, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: op }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); return p; };
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque + watch (as m3c ends), THE ARMIES
BW.dateNow("1 JULY 1863");
{ BW.time(0, { hands: "07:30", header: "1 JULY 1863" }); const pc = [...BW.O.root.querySelectorAll(".pclock")].pop(); let w = [...BW.O.root.querySelectorAll(".hh")].pop();
  while (w && pc && w.parentElement !== pc.parentElement) w = w.parentElement; [pc, w].filter(Boolean).forEach(NOW0); }
BW.legend(0, END + 1, [{ name: "Union", sub: "Buford's division", color: "#2c57b7" }, { name: "Confederates", sub: "Heth's division", color: "#bc2528" }]);
NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m3c's end: the ridge lines, the fence rail, the pickets, the skirmish line, the main line, Heth's column
const HERR = [[701, 325], [707, 385], [713, 443], [706, 490], [699, 528], [695, 553], [680, 605], [660, 659]];
const MCP = [[860, 360], [866, 410], [872, 466], [878, 520], [882, 570], [884, 600], [892, 670]];   // r3: the McPherson crest = hook-c's line (the creek in front), was PLACES x (~43 px W)
INKL(HERR, "#4a3b22", 5.0, 0.75); INKL(MCP, "#4a3b22", 5.0, 0.75);
const RAIL = [INKL([[344, 452], [376, 455]], "#5a4126", 2.6, 0.95), INKL([[346, 446], [346, 460]], "#5a4126", 2.0, 0.95), INKL([[374, 449], [374, 463]], "#5a4126", 2.0, 0.95)];
const PK = { p1: [362, 441], p2: [380, 382], p3: [352, 502] };
Object.entries(PK).forEach(([id, p]) => { UNIT(id, "allies", p, "cavalry", { ech: "" }); gsap.set(BLK(id), { scale: 0.68 }); });
const HR = { h1: [724, 440], h2: [714, 515], h3: [704, 592] };
Object.entries(HR).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "" }));
const ML = { c1: [886, 622], c2: [872, 455], g1: [900, 540] };   // r3: on the crest (= m3c end / m3g frame 0)
UNIT("c1", "allies", ML.c1, "cavalry", { ech: "X" }); UNIT("c2", "allies", ML.c2, "cavalry", { ech: "X" }); UNIT("g1", "allies", ML.g1, "artillery", { ech: "" });
const RC0 = { rc1: [326, 430], rc2: [281, 418], rc3: [241, 406], rc4: [202, 394], rc5: [161, 384] };
Object.entries(RC0).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "X" }));
// ---------------------------------------------------------------------------------------------------------------------------------
// "Heth's men expected the cavalry to charge them, or to run": the column crosses the creek and comes east on the baked pike; the pickets ride
//   back to Herr Ridge and join the skirmish line; the skirmish boxes edge forward as if to charge
const CHP = [[161, 384], [202, 394], [241, 406], [281, 418], [326, 430], [355, 438], [396, 450], [435, 460], [476, 469], [516, 478], [556, 489], [596, 498], [636, 507], [658, 513]];
// full r1 (critic A #3): the whole red line ~30 map px (~1 box) further west, so the sides stand at carbine range, not in melee (= m3e)
const RC1 = { rc1: [628, 505], rc2: [588, 495], rc3: [548, 486], rc4: [508, 476], rc5: [468, 467] };
const TARR = FR(11.02) - 0.5;   // (the column arrives where V1 used to fire)
Object.keys(RC1).forEach((id, i) => {
  march(id, [RC0[id], ...CHP.filter((q) => q[0] > RC0[id][0] + 4 && q[0] < RC1[id][0] - 4), RC1[id]], T_EXP + 0.2 + i * 0.1, TARR - T_EXP - 0.2 - i * 0.1, { trail: false, dustSize: 9, dustOp: 0.4 }); });
Object.entries(PK).forEach(([id, p], i) => { march(id, [p, [p[0] + 90, p[1] + 18], [HR["h" + (i + 1)][0] + 30, HR["h" + (i + 1)][1] + 6]], T_EXP + 0.1 + i * 0.1, 2.6, { trail: false, dustSize: 8, dustOp: 0.35 });
  tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.4 }, T_EXP + 2.6 + i * 0.1); });
RAIL.forEach((p) => tl.to(p, { opacity: 0, duration: 0.6 }, T_EXP + 1.0));
const HF = {}; Object.entries(HR).forEach(([id, p]) => { HF[id] = [p[0] - 8, p[1] + 1]; march(id, [p, HF[id]], T_RUN - 0.4, 1.2, { trail: false, dustSize: 8, dustOp: 0.35 }); });
// "But Buford's troopers did neither": they stop and pulse
Object.keys(HR).forEach((id, i) => PULSE(BLK(id), T_NEI + 0.15 + i * 0.08, 1.2));
// "Instead, they got off their horses": one small horse-holder mark per box steps ~30 px back (east) behind the ridge; the boxes go flat + wide
Object.keys(HR).forEach((id, i) => { const p = HF[id], hid = "hh" + (i + 1);
  UNIT(hid, "allies", [p[0] + 4, p[1] + 2], "cavalry", { ech: "", t: T_OFF + 0.2 + i * 0.1 }); gsap.set(BLK(hid), { scale: 0.5 });
  march(hid, [[p[0] + 4, p[1] + 2], [p[0] + 34, p[1] + 6]], T_OFF + 0.5 + i * 0.1, 0.9, { trail: false, dust: false });
  tl.to(BLK(id), { scaleX: 1.3, scaleY: 0.72, duration: 0.45, ease: "power2.out" }, T_OFF + 0.6 + i * 0.1); });
// "One man in four held the horses": the holders pulse
["hh1", "hh2", "hh3"].forEach((id, i) => PULSE(BLK(id), T_ONE + 0.5 + i * 0.1, 1.35, 0.5));
// "and the other three went into line": the card (lower third), the firing line pulses
{ const C = scr(`<div style="box-sizing:border-box;padding:12px 34px 14px;background:linear-gradient(170deg,#E6DEC5,#D2C6A3);border:1.5px solid #4E4532;border-radius:3px;box-shadow:inset 0 0 0 4px #DED5BA,inset 0 0 0 5px #7D7158,0 10px 24px rgba(0,0,0,.45);font-family:'GM Cinzel',serif;font-weight:700;color:#1E180E;text-align:center">
  <div style="font-size:58px;line-height:1;letter-spacing:.04em">3 OF EVERY 4</div><div style="font-size:20px;letter-spacing:.2em;color:#8e2a2a;margin-top:6px">ON THE FIRING LINE</div></div>`,
  "left:0;right:0;bottom:70px;display:flex;justify-content:center;transform-origin:50% 60%;", T_OTHER + 0.05, null, { autoAlpha: 0 });
  slam(C, T_OTHER + 0.05, { from: 1.35, shake: false, until: V2 - 0.3 }); }
Object.keys(HR).forEach((id, i) => tl.fromTo(BLK(id), { scaleX: 1.3, scaleY: 0.72 }, { scaleX: 1.45, scaleY: 0.8, duration: 0.25, yoyo: true, repeat: 1, immediateRender: false }, T_CARB + 0.1 + i * 0.08));
// carbine volleys along the whole blue front in the pauses; the red lead is hit (V1), the column shaken (V3 / V4)
const HFP = Object.values(HF);
VFRONT(HFP, [612, 500], V3, { seed: 303, shake: ["rc1", "rc2", "rc3"] });
BW.hit("rc1", V3 + 0.35, { from: HF.h2, at: RC1.rc1, loss: 0.06, marks: 2, until: END + 1 });
BW.hit("rc2", V3 + 0.5, { from: HF.h2, at: RC1.rc2, loss: 0.05, marks: 1, until: END + 1 });
// "They put out a volume of fire far bigger than their numbers": the red column pulses (pinned under the fire)
Object.keys(RC1).forEach((id, i) => PULSE(BLK(id), T_VOL + 0.3 + i * 0.08, 1.15));
VFRONT(HFP, [612, 500], V4, { seed: 304, shake: ["rc1", "rc2", "rc3"] });
// "and Heth had to stop his column and deploy it into lines of battle": the column becomes a N-S red line, one box at a time (~70 map px short since full r1)
const RL = { rc1: [628, 505], rc2: [638, 436], rc3: [618, 590], rc4: [650, 366], rc5: [606, 660] };   // full r1: ~30 px W (A#3)
const VIA = { rc1: [], rc2: [[612, 470]], rc3: [[582, 550]], rc4: [[572, 430], [622, 390]], rc5: [[535, 560], [582, 630]] };
Object.keys(RL).filter((id) => id !== "rc1").forEach((id, i) => march(id, [RC1[id], ...VIA[id], RL[id]], T_DEP + 0.1 + i * 0.3, 1.6, { trail: false, dustSize: 9, dustOp: 0.4 }));   // rc1 (the head) is already in place
PULSE(BLK("rc1"), T_DEP + 0.1, 1.15);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 25], { show: true });
camera(_camH(CAM_K));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.1, wind: [42, -6] }) });
}
