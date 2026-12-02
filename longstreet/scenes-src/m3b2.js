// M3B2 (m3-2b), Longstreet #22, MOVE 3 THE HIDDEN ROAD: the "What would you do?" beat (STYLE_LOCK 1b item 2), 6 May 1864 after six.
// Style W borrow look (LOCK v2 = r22), content only. Build (from longstreet/): python3 kit/build_scene.py m3b2 wilderness m3-2b m3-2b --borrow
// Map `wilderness` (z14). Sits between m3b (ends on "Then they stopped Hancock in the woods") and m3c ("But stopping Hancock was not enough").
// Frame 0 = m3b's last frame: camera 1644,810 x2.74; the red line r1-r4 at LP(1684, -45/-15/15/45) on the Plank Road with Hancock's banner
//   (r2), the blue line f1 LP(1640,-22) (TEXANS tag), f2/k1/k2 LP(1630, -62/22/62), Longstreet's box [1574,930] + banner, Lee's HQ box
//   [1556,800] (his banner already gone), the gun box [1550,846], the Confederate side flag [1640,712]; watch 6:00, 6 MAY 1864; THE ARMIES
//   (Hill's and Longstreet's corps / Hancock's II Corps).
// Last frame = m3c frame 0: same camera, the same two lines + both banners; Lee's box, the gun box, the side flag and the TEXANS tag have left
//   under the card; THE ARMIES is out (m3c fades it back in with "Longstreet's corps").
// No reveal here (the reveal is m3c's railroad move); no gunfire.
// Beats (spoken words):
//   "Now stop for a moment": the camera starts a slow push onto the road; THE ARMIES steps out.
//   "put yourself in Longstreet's place": the decision card (sub THE WILDERNESS · 6 MAY 1864) on the dimmed woods; Longstreet's banner pulses.
//   "Your men have stopped Hancock": the blue line pulses under the card. "his corps still holds the road": a focus light on the red line on
//   the road (the red boxes pulse). "nobody can see more than a few yards": the push ends tight on the woods.
//   "keep attacking straight up the road": option A. "look for another way around": option B.
//   "Tell us in the comments": the 3 ticks; the camera eases back to m3c's opening framing; the card fades out over the last ~0.4 s.
{
const P = "m3-2b";
const T_STOP = at(P, "Now stop for a moment"), T_PUT = at(P, "put yourself in Longstreet's place"), T_MEN = at(P, "Your men have stopped Hancock"),
  T_ROAD = at(P, "his corps still holds the road"), T_WOODS = at(P, "in these woods"), T_YARDS = at(P, "nobody can see more than a few yards"),
  T_A = at(P, "keep attacking straight up the road"), T_B = at(P, "look for another way around"), T_TELL = at(P, "Tell us in the comments");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "morning", lightK: 0.22 });
camera([[0, 1644, 810, 2.74], [T_STOP + 0.3, 1644, 810, 2.74], [T_YARDS + 0.8, 1676, 790, 2.92, "sine.inOut"], [T_B, 1678, 788, 2.94],
  [END - 0.5, 1644, 810, 2.74, "power2.inOut"], [END, 1644, 810, 2.74]]);
// the watch continues from m3b (6 AM), on screen at frame 0
BW.time(0, { hands: "06:00", header: "6 MAY 1864" });
{ const pc = BW.O.root.querySelector(".pclock"); let w = BW.O.root.querySelector(".hh"); while (w.parentElement !== pc.parentElement) w = w.parentElement;
  [pc, w].forEach((el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }); }
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (id, t, k = 1.18) => tl.fromTo(B.units[id].el.querySelector(".blk"), { scale: 1 }, { scale: k, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const PR = (() => { const P0 = GD.bake.roads.find((r) => r.id === "plank").paths[0], i0 = P0.findIndex((q) => q[0] > 1395 && q[1] < 1040), out = [];
  for (let i = i0; i < P0.length; i++) if (!out.length || P0[i][0] > out[out.length - 1][0] + 0.5) out.push(P0[i]); return out; })();
const R = (x) => { for (let i = 1; i < PR.length; i++) if (PR[i][0] >= x) { const a = PR[i - 1], b = PR[i], k = (x - a[0]) / (b[0] - a[0]); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; } return PR[PR.length - 1]; };
const NV = [0.678, 0.735], LP = (x, k) => { const p = R(x); return [p[0] + NV[0] * k, p[1] + NV[1] * k]; };
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (as m3b ends)
const RA = [-45, -15, 15, 45], RIDS = ["r1", "r2", "r3", "r4"];
RIDS.forEach((id, i) => { UNIT(id, "british", LP(1684, RA[i]), "infantry", { ech: "XX" }); gsap.set(B.units[id].el.querySelector(".blk"), { filter: "brightness(.92) saturate(.9)" }); });
BANNER("hancock", "Winfield Hancock", "gb", "r2", 0, { side: "ne" });
const BL = { f1: LP(1640, -22), f2: LP(1630, -62), k1: LP(1630, 22), k2: LP(1630, 62) }, BIDS = ["f1", "f2", "k1", "k2"];
Object.entries(BL).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX", name: id === "f1" ? "TEXANS" : "" }));
UNIT("ls", "allies", [1574, 930], "cavalry", { ech: "" });
BANNER("longstreet", "James Longstreet", "sc", "ls", 0, { side: "sw" });
UNIT("lee", "allies", [1556, 800], "cavalry", { ech: "" });
UNIT("gn", "allies", [1550, 846], "artillery", { ech: "" });
SIDEFLAG("sc", [1640, 712], 0, T_PUT + 0.3);
// under the card: Lee's HQ box, the gun box and the TEXANS tag leave (m3c opens without them)
tl.to(["lee", "gn"].map((id) => B.units[id].el), { autoAlpha: 0, duration: 0.8, stagger: 0.15 }, T_PUT + 0.4);
{ const tg = B.units.f1.el.querySelector(".tag"); if (tg) { tl.getTweensOf(tg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(tg, { autoAlpha: 1 });   // on screen at frame 0 (as m3b ends)
  tl.to(tg, { autoAlpha: 0, duration: 0.6 }, T_PUT + 0.6); } }
// "Your men have stopped Hancock": the blue line pulses; "his corps still holds the road": focus light on the red line on the road
BIDS.forEach((id, i) => PULSE(id, T_MEN + 0.1 + i * 0.08));
focus(R(1684), 74, T_ROAD + 0.05, T_ROAD + 3.4);
RIDS.forEach((id, i) => PULSE(id, T_ROAD + 0.3 + i * 0.08, 1.15));
// ---------------------------------------------------------------------------------------------------------------------------------
// the decision card on "put yourself in Longstreet's place"; A / B on their own words; 3 ticks on "Tell us in the comments"; NO reveal
// (that is m3c's railroad move): the default option tweens, the reveal and the kit's own fade-out (all set after END) are removed,
// and the card + its dim fade out over the last 0.4 s (m3c opens on the clear map)
const DC = E.decide({ sub: "THE WILDERNESS · 6 MAY 1864", a: "KEEP ATTACKING UP THE ROAD", b: "FIND ANOTHER WAY AROUND", real: 1, t: T_PUT - 0.1, tCount: T_TELL + 0.2, tReveal: END + 0.5, until: END + 0.5 });
{ const os = [DC.querySelector(".o0"), DC.querySelector(".o1")], back = DC.previousElementSibling;
  os.forEach((o) => tl.getTweensOf(o).filter((tw) => tw.startTime() < T_PUT + 1.5 || tw.startTime() > END - 0.01).forEach((tw) => tw.kill()));
  [DC, back].forEach((el) => tl.getTweensOf(el).filter((tw) => tw.startTime() > END - 0.01).forEach((tw) => tw.kill()));
  window.SFX_CUES = (window.SFX_CUES || []).filter((c) => c[1] < END - 0.05); document.documentElement.setAttribute("data-sfx", JSON.stringify(window.SFX_CUES));
  gsap.set(os, { autoAlpha: 0 });
  tl.fromTo(os[0], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4, immediateRender: false }, T_A + 0.1); SFX("tick", T_A + 0.15);
  tl.fromTo(os[1], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4, immediateRender: false }, T_B + 0.1); SFX("tick", T_B + 0.15);
  // nothing before its word: OR with option B, the comments line on "Tell us in the comments"
  const orx = os[0].nextElementSibling, cd = DC.querySelector(".cd"); gsap.set([orx, cd], { autoAlpha: 0 });
  tl.fromTo(orx, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_B);
  tl.fromTo(cd, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.35, immediateRender: false }, T_TELL + 0.02);
  back.style.background = "rgba(6,8,12,0.64)";   // the woods, the red line on the road and the focus light read under the card
  tl.to([DC, back], { autoAlpha: 0, duration: 0.4 }, END - 0.4); }
// "his corps still holds the road": a soft warm light on the red line across the road, above the card's dim (below the card), following the camera
{ const back = DC.previousElementSibling, Q = R(1684), F = document.createElement("div"), t0 = T_ROAD + 0.05, t1 = T_ROAD + 3.6;
  F.style.cssText = "position:absolute;left:0;top:0;width:440px;height:440px;margin:-220px 0 0 -220px;border-radius:50%;pointer-events:none;mix-blend-mode:screen;"
    + "background:radial-gradient(circle,rgba(255,236,190,.28) 0%,rgba(255,220,160,.16) 38%,rgba(255,200,130,.06) 62%,rgba(255,200,130,0) 72%)";
  SCN.insertBefore(F, DC); const SP = (t) => { const [cx, cy, cs] = CAM_AT(t); return { x: 960 + (Q[0] - cx) * cs, y: 540 + (Q[1] - cy) * cs }; };
  gsap.set(F, { autoAlpha: 0, ...SP(t0) });
  tl.fromTo(F, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.7, ease: "power2.out", immediateRender: false }, t0);
  for (let k = 1; k <= 8; k++) { const a = t0 + (t1 - t0) * (k - 1) / 8, b = t0 + (t1 - t0) * k / 8; tl.fromTo(F, SP(a), { ...SP(b), duration: b - a, ease: "none", immediateRender: false }, a); }
  tl.to(F, { autoAlpha: 0, duration: 0.8 }, t1 - 0.8); }
SCN.insertBefore(document.getElementById("bw-host"), document.getElementById("credit"));   // the watch plaque stays above the card's dim layer (as m2a lifts the date)
PULSE("ls", T_PUT + 0.3, 1.2);
// ---------------------------------------------------------------------------------------------------------------------------------
// THE ARMIES as m3b ends, on screen at frame 0; it steps out for the card (m3c fades it back in)
BW.legend(0, T_PUT - 0.3, [{ name: "Confederates", sub: "Hill's and Longstreet's corps", color: "#2c57b7" }, { name: "Union", sub: "Hancock's II Corps", color: "#bc2528" }]);
{ const lg = BW.O.root.querySelector(".legend"); tl.getTweensOf(lg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(lg, { autoAlpha: 1, y: 0 }); }
BW.tilt([[0, 7, 1.06], [END, 6, 1.05]]);   // m3b ends on 7 / 1.06, m3c opens on 6 / 1.05
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 19], { show: true });
}
