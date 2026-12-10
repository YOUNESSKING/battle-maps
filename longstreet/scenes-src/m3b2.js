// M3B2 (m3-2b), Longstreet #22, MOVE 3 THE HIDDEN ROAD: the "What would you do?" beat (STYLE_LOCK 1b item 2), 6 May 1864 after six.
// Style W borrow look (LOCK v2 = r22), content only. Build (from longstreet/): python3 kit/build_scene.py m3b2 wilderness m3-2b m3-2b --borrow
// Map `wilderness` (z14). Sits between m3b (ends on "Then they stopped Hancock in the woods") and m3c ("But stopping Hancock was not enough").
// Frame 0 = m3b's last frame: camera 1644,810 x2.74; the red line r1-r4 at LP(1684, -45/-15/15/45) on the Plank Road with Hancock's banner
//   (r2), the blue line f1 LP(1640,-22) (TEXANS tag), f2/k1/k2 LP(1630, -62/22/62), Longstreet's box [1574,930] + banner, Lee's HQ box
//   [1556,800] (his banner already gone), the gun box [1550,846], the Confederate side flag [1640,712]; watch 6:00, 6 MAY 1864; THE ARMIES
//   (Hill's and Longstreet's corps / Hancock's II Corps).
// Last frame = m3c frame 0: same camera, the same two lines (the red line pressed west to LP(1669)) + both banners; Lee's box, the gun box, the side flag and the TEXANS tag have left
//   under the card; THE ARMIES is out (m3c fades it back in with "Longstreet's corps").
// No reveal here (the reveal is m3c's railroad move); no gunfire.
// Beats (spoken words):
//   "Now stop for a moment": the camera starts a slow push onto the road; THE ARMIES steps out.
//   "put yourself in Longstreet's place": the decision card (sub THE WILDERNESS · 6 MAY 1864) on the dimmed woods; Longstreet's banner pulses.
//   "Your men have stopped Hancock": the blue line pulses under the card. "his corps still holds the road": a focus light on the red line on
//   the road (the red boxes pulse), the road glows red. "nobody can see more than a few yards": the push ends tight on the woods (focus).
//   Under the card the red line presses west in three short moves (1684 -> 1669); "stopped Hancock": his banner pulses.
//   "keep attacking straight up the road": option A. "look for another way around": option B.
//   "Tell us in the comments": the 3 ticks; the camera eases back to m3c's opening framing; the card fades out over the last ~0.4 s.
{
const P = "m3-2b";
const T_STOP = at(P, "Now stop for a moment"), T_PUT = at(P, "put yourself in Longstreet's place"), T_MEN = at(P, "Your men have stopped Hancock"),
  T_ROAD = at(P, "his corps still holds the road"), T_WOODS = at(P, "in these woods"), T_YARDS = at(P, "nobody can see more than a few yards"),
  T_STOPH = at(P, "stopped Hancock"), T_SHR = at(P, "still holds the road"),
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
const RSEG = (x0, x1) => [R(x0), ...PR.filter((q) => q[0] > x0 && q[0] < x1), R(x1)];
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (as m3b ends)
const RA = [-45, -15, 15, 45], RIDS = ["r1", "r2", "r3", "r4"];
RIDS.forEach((id, i) => { UNIT(id, "british", LP(1684, RA[i]), "infantry", { ech: "XX" }); gsap.set(B.units[id].el.querySelector(".blk"), { filter: "brightness(.92) saturate(.9)" }); });
const HBN = BANNER("hancock", "Winfield Hancock", "gb", "r2", 0, { side: "ne" });
// critic A3 / B8: under the card the red line keeps pressing west up the road in three short moves (m3c opens with it at LP(1669))
const RX = [1684, 1678, 1673, 1669], RT = (k) => [T_PUT + 0.7, T_ROAD + 1.3, T_YARDS + 1.1][k];
[0, 1, 2].forEach((k) => RIDS.forEach((id, i) => march(id, [LP(RX[k], RA[i]), LP(RX[k + 1], RA[i])], RT(k) + i * 0.07, 1.0, { trail: false, dustOp: 0.3 })));
// "stopped Hancock": his banner pulses
tl.fromTo(HBN.firstElementChild, { scale: 1 }, { scale: 1.18, duration: 0.3, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, T_STOPH + 0.05);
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
focus(R(1680), 74, T_ROAD + 0.05, T_YARDS);
// "still holds the road": the road the red line holds glows red (ink trace in the Union colour)
inkTrace(RSEG(1662, 1760), T_SHR + 0.05, T_YARDS + 0.4, 6.0).setAttribute("stroke", "#c4262b");
// "nobody can see more than a few yards": the woods close in (the focus moves onto the thickets round the two lines as the push ends tight)
focus(LP(1660, 30), 56, T_YARDS + 0.05, T_A - 0.2);
RIDS.forEach((id, i) => PULSE(id, T_ROAD + 0.3 + i * 0.08, 1.15));
// ---------------------------------------------------------------------------------------------------------------------------------
// the decision card (the locked overlay's GM-styled BW.O.engage.decide; silent, so the kit SFX are added here) on "put yourself in Longstreet's
// place"; A / B on their own words (OR with B); the comments line + 3 ticks on "Tell us in the comments"; NO reveal (that is m3c's railroad
// move); until: null (no kit fade-out), the card + its dim fade out over the last 0.4 s (m3c opens on the clear map). The watch (HUD layer)
// stays above the dim.
BW.O.engage.decide({ sub: "THE WILDERNESS · 6 MAY 1864", a: "KEEP ATTACKING UP THE ROAD", b: "FIND ANOTHER WAY AROUND", real: 1, t: T_PUT - 0.1,
  tA: T_A + 0.1, tB: T_B + 0.1, tNote: T_TELL + 0.02, tCount: T_TELL + 0.2, until: null, dim: 0.9 });
const DC = [...BW.O.root.querySelectorAll(".eng-dec")].pop(), DIM = [...BW.O.root.querySelectorAll(".dim")].pop();
SFX("hit", T_PUT - 0.05); SFX("tick", T_A + 0.15); SFX("tick", T_B + 0.15); [0, 1, 2].forEach((k) => SFX("tick", T_TELL + 0.2 + k * 0.8));
tl.to([DC, DIM], { autoAlpha: 0, duration: 0.4 }, END - 0.4);
// "his corps still holds the road": a soft warm light on the red line across the road, above the card's dim (below the card), following the camera
{ const Q = R(1676), F = document.createElement("div"), t0 = T_ROAD + 0.05, t1 = T_ROAD + 3.6;
  F.style.cssText = "position:absolute;left:0;top:0;width:440px;height:440px;margin:-220px 0 0 -220px;border-radius:50%;pointer-events:none;mix-blend-mode:screen;"
    + "background:radial-gradient(circle,rgba(255,236,190,.28) 0%,rgba(255,220,160,.16) 38%,rgba(255,200,130,.06) 62%,rgba(255,200,130,0) 72%)";
  DIM.after(F); const SP = (t) => { const [cx, cy, cs] = CAM_AT(t); return { x: 960 + (Q[0] - cx) * cs, y: 540 + (Q[1] - cy) * cs }; };
  gsap.set(F, { autoAlpha: 0, ...SP(t0) });
  tl.fromTo(F, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.7, ease: "power2.out", immediateRender: false }, t0);
  for (let k = 1; k <= 8; k++) { const a = t0 + (t1 - t0) * (k - 1) / 8, b = t0 + (t1 - t0) * k / 8; tl.fromTo(F, SP(a), { ...SP(b), duration: b - a, ease: "none", immediateRender: false }, a); }
  tl.to(F, { autoAlpha: 0, duration: 0.8 }, t1 - 0.8); }
PULSE("ls", T_PUT + 0.3, 1.2);
// ---------------------------------------------------------------------------------------------------------------------------------
// THE ARMIES as m3b ends, on screen at frame 0; it steps out for the card (m3c fades it back in)
BW.legend(0, T_PUT - 0.3, [{ name: "Confederates", sub: "Hill's and Longstreet's corps", color: "#2c57b7" }, { name: "Union", sub: "Hancock's II Corps", color: "#bc2528" }]);
{ const lg = BW.O.root.querySelector(".legend"); tl.getTweensOf(lg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(lg, { autoAlpha: 1, y: 0 }); }
// BW.tilt([[0, 7, 1.06], [END, 6, 1.05]]);   // m3b ends on 7 / 1.06, m3c opens on 6 / 1.05   // OFF (owner 2026-12-02: the 3D tilt blurs every frame; sharp without it)
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 19], { show: true });
}
