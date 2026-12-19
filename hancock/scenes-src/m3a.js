// M3A (m3-1), Hancock #26, MOVE 3 THE WALL: 3 July 1863. Lee's attacks on both Union flanks have failed; his plan: hit the centre at the clump
// of trees on Cemetery Ridge with ~12,500 men under Pickett, Pettigrew and Trimble; first the artillery, then the infantry across a mile of open
// ground; Lee's last big chance. Style W borrow look (LOCK v2 = r22), content only. No fire (no smoke preset; BW.gl not called).
// Build (from hancock/): python3 kit/build_scene.py m3a gburg m3-1 m3-1 --borrow
// Map `gburg` (z15, 272 px/km). Map px (PLACES): the copse 1489,707; the Angle 1471,683; Ziegler's Grove 1535,623; Cemetery Hill 1638,424; Culp's
//   Hill 1833,483; Little Round Top 1493,1354; Seminary Ridge 1224,431 .. 1152,653 .. 1139,724 (Spangler's Woods) .. 1037,872.
// THE 3 JULY LAYOUT (shared by m3a-m3f): the wall [[1496,580],[1494,654],[1466,670],[1468,720],[1464,772],[1456,830],[1458,890]]; blue boxes behind it
//   h1 1534,590 · h2 1516,640 · cg (gun box, the Angle) 1484,676 · g1 1502,724 · g2 1494,774 · vt (Vermont) 1478,826 · s1 1486,890 · s2 1498,960;
//   Union guns ug1 1590,668 · ug2 1585,800 · ug3 1575,930; Hancock hq 1592,720. Red start (Seminary Ridge): Pettigrew
//   p3 1194,558 · p4 1176,622 (p1 1230,430 · p2 1212,494); Trimble t1 1140,520 · t2 1122,590; Pickett garnett 1180,740 · armistead 1112,760 ·
//   kemper 1168,830; red guns a1 1300,440 · a2 1284,520 · a3 1268,600 · a4 1256,680 · a5 1256,760 · a6 1246,840.
// FACTS (FACT_NOTES move 3): Lee's attacks on both flanks failed (2 July; Culp's Hill morning 3 July); ~12,500 men (Pickett, Pettigrew, Trimble);
//   "about one mile of open ground" (ABT). Brigade names are not spoken: only Pickett (banner), Pettigrew + Trimble (name tags).
// Voice (voice.wav pauses, scene s): 1.16-1.44, 3.68-4.35, 6.15-6.57, 9.23-9.61, 12.58-12.97, 15.12-15.81, 16.20-16.57, 19.01-19.52, 23.19-23.87,
//   27.49-28.27 (end).
// Beats: frame 0 = m2f's last frame (1330,700 x1.3): the title card MOVE 3 / THE WALL slams in; plaque 3 JULY 1863 (set at the end of m2f);
//   "Lee's attacks": the camera pulls back over the whole fish-hook; "both Union flanks": red boxes press on Culp's Hill and below Little Round
//   Top, the blue flank boxes pulse; "had failed": the red boxes are hit and fall back; meanwhile the 2 July boxes shift to the 3 July layout.
//   "hit the centre": the camera pushes onto the centre, focus on the copse; "clump of trees": label COPSE OF TREES (script note); the centre boxes
//   pulse; "twelve and a half thousand men": the red line on Seminary Ridge fills (9 boxes, new ones drop in); "George Pickett": his banner;
//   "Johnston Pettigrew" / "Isaac Trimble": name tags; "First, his artillery": a row of red gun boxes along Seminary Ridge; "the Union guns": the
//   blue guns pulse; "Then the infantry": a red arrow across the fields to the copse; "a mile of open ground": card A MILE OF OPEN GROUND;
//   "Lee's last big chance": Lee's banner pulses, the red line pulses. Last frame (1360,690 x1.32) = m3b frame 0.
{
const P = "m3-1";
const T_LEES = at(P, "Lee's attacks"), T_FLANKS = at(P, "both Union flanks"), T_FAILED = at(P, "had failed"), T_PLAN = at(P, "So his plan"),
  T_CENTRE = at(P, "hit the centre"), T_CLUMP = at(P, "clump of trees"), T_RIDGE = at(P, "on Cemetery Ridge"), T_125 = at(P, "twelve and a half thousand"),
  T_PICK = at(P, "George Pickett"), T_PETT = at(P, "Johnston Pettigrew"), T_TRIM = at(P, "Isaac Trimble"), T_ART = at(P, "First, his artillery"),
  T_UG = at(P, "the Union guns"), T_INF = at(P, "Then the infantry"), T_MILE = at(P, "a mile of open ground"), T_BREAK = at(P, "break the line"),
  T_OW = at(P, "In other words"), T_LAST = at(P, "Lee's last big chance");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const C0 = [1330, 700, 1.3], CEND = [1360, 690, 1.32];
camera([[0, ...C0], [T_LEES - 0.2, 1335, 705, 1.28], [T_FLANKS + 0.9, 1600, 900, 0.98, "power2.inOut"], [T_PLAN, 1595, 895, 1.0],
  [T_CENTRE + 1.6, 1420, 690, 1.55, "power2.inOut"], [T_RIDGE + 0.8, 1440, 690, 1.6, "sine.inOut"], [T_125 + 0.2, 1350, 660, 1.32, "power2.inOut"],
  [T_ART - 0.2, 1345, 670, 1.34], [T_UG + 0.4, 1380, 680, 1.36, "sine.inOut"], [T_OW, 1365, 690, 1.33, "sine.inOut"], [END, ...CEND, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2, b = 1) => tl.fromTo(el, { scale: b }, { scale: b * k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const CARD = (txt, t0, t1) => { const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:68px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">${txt}</div>`, "", 820, t0, t1);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; return C; };
// plaque 3 JULY 1863 (m2f rolled it on "On the third day"), THE ARMIES (m2f's)
BW.dateNow("3 JULY 1863");
BW.legend(0, END + 1, [{ name: "Union", sub: "Hancock's corps", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }]);
NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// title card (alone on the opening words)
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">MOVE 3</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE WALL</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.15, { from: 1.6, shake: 4, until: T_FLANKS - 0.1 });
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m2f's end (2 July evening positions; ids as m2f)
const BL0 = { ii2: [1492, 728], ii3: [1372, 1186], iii3: [1462, 1262], b1: [1446, 1082], v1: [1660, 1220], n1: [1452, 832], n2: [1522, 992] };
Object.entries(BL0).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: ["b1", "n1", "n2"].includes(id) ? "X" : id === "v1" ? "XXX" : "XX" }));
UNIT("mn", "allies", [1440, 930], "infantry", { ech: "II" }); gsap.set(BLK("mn"), { scale: 0.85 });
BW.hit("mn", 0, { from: [1386, 942], at: [1440, 930], loss: 0.28, marks: 3, until: END + 1 });
UNIT("hq", "allies", [1552, 762], "cavalry", { ech: "" });
const HAN = BANNER("hancock", "Winfield Scott Hancock", "us", "hq", 0, { side: "east" });
const RD0 = { l1: [1198, 1150], l2: [1250, 1070], l3: [1292, 1190], w1: [1180, 790], w2: [1110, 860], w3: [1150, 950], r2: [1222, 440], r3: [1182, 552], r4: [1150, 662] };
Object.entries(RD0).forEach(([id, p]) => { UNIT(id, "british", p, "infantry", { ech: id.startsWith("w") ? "" : "XX" }); if (id.startsWith("w")) gsap.set(BLK(id), { scale: 1.18 }); });
UNIT("rg1", "british", [1098, 1082], "artillery", { ech: "" });
const LEE = BANNER("lee", "Robert E. Lee", "gb", "r4", 0, { side: "west" });
focus([1489, 707], 80, 0, T_LEES + 0.4);
// the flanks (off frame at frame 0): Cemetery Hill, Culp's Hill, the Round Tops
const FL = { xi1: [1590, 425], xi2: [1700, 425], c1: [1833, 483], c2: [1886, 590], lr1: [1508, 1340], lr2: [1432, 1268] };
Object.entries(FL).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
// "Lee's attacks on both Union flanks had failed": red boxes press on Culp's Hill and below Little Round Top, are hit and fall back
const RF0 = { e1: [2000, 470], e2: [2010, 560] }, RF1 = { e1: [1906, 480], e2: [1946, 560] }, RF2 = { e1: [2040, 440], e2: [2060, 560] };
Object.entries(RF0).forEach(([id, p], i) => UNIT(id, "british", p, "infantry", { ech: "XX", t: T_FLANKS - 0.1 + i * 0.1 }));
Object.entries(RF1).forEach(([id, p], i) => march(id, [RF0[id], p], T_FLANKS + 0.1 + i * 0.08, 1.2, { trail: false, dustSize: 16, dustOp: 0.45 }));   // r2 (critic A r2): no lingering trail
march("l3", [RD0.l3, [1360, 1250]], T_FLANKS + 0.1, 1.2, { trail: false, dustSize: 16, dustOp: 0.45 });
march("l1", [RD0.l1, [1280, 1300]], T_FLANKS + 0.2, 1.2, { trail: false, dustSize: 16, dustOp: 0.45 });
["c1", "c2", "lr1", "lr2"].forEach((id, i) => PULSE(BLK(id), T_FLANKS + 0.6 + i * 0.07, 1.18));
["e1", "e2", "l3", "l1"].forEach((id, i) => BW.hit(id, T_FAILED + 0.05 + i * 0.07, { loss: 0.06, marks: 1, shaken: true, until: END + 1 }));
Object.entries(RF2).forEach(([id, p], i) => march(id, [RF1[id], p], T_FAILED + 0.6 + i * 0.1, 1.6, { trail: false, dustSize: 14, dustOp: 0.4 }));
march("l3", [[1360, 1250], [1250, 1250]], T_FAILED + 0.6, 1.6, { trail: false, dustSize: 14, dustOp: 0.4 });
march("l1", [[1280, 1300], [1170, 1280]], T_FAILED + 0.7, 1.6, { trail: false, dustSize: 14, dustOp: 0.4 });
// the 2 July boxes shift to the 3 July layout (during the pull-back; no two paths cross)
const MV = (id, pts, t, d) => march(id, pts, t, d, { trail: false, dustSize: 12, dustOp: 0.35 });
MV("ii2", [BL0.ii2, [1502, 724]], 0.8, 1.6);                         // -> g1 (Gibbon, at the copse)
MV("n1", [BL0.n1, [1478, 826]], 0.9, 1.6);                           // -> vt (Stannard's Vermonters)
MV("mn", [[1440, 930], [1486, 890]], 1.0, 1.8);                           // -> s1
MV("n2", [BL0.n2, [1498, 960]], 1.1, 1.8);                           // -> s2
MV("b1", [BL0.b1, [1500, 1050]], 1.2, 1.8);
MV("ii3", [BL0.ii3, [1440, 1150], [1470, 1170]], 1.3, 2.2);
MV("iii3", [BL0.iii3, [1440, 1210]], 1.4, 1.8);
MV("v1", [BL0.v1, [1590, 1290]], 1.5, 2.0);
MV("hq", [[1552, 762], [1592, 720]], 1.0, 1.6);
MV("r2", [RD0.r2, [1230, 430]], 1.0, 1.0);                           // -> p1 (Pettigrew)
MV("r3", [RD0.r3, [1194, 558]], 1.1, 1.0);                           // -> p3
MV("r4", [RD0.r4, [1176, 622]], 1.2, 1.4);                           // -> p4
MV("w1", [RD0.w1, [1180, 740]], 1.0, 2.0);                           // -> garnett (Pickett)
MV("w2", [RD0.w2, [1112, 760]], 1.2, 2.2);                           // -> armistead (Pickett, second line)
MV("w3", [RD0.w3, [1168, 830]], 1.4, 2.2);                           // -> kemper (Pickett)
["w1", "w2", "w3"].forEach((id, i) => tl.to(BLK(id), { scale: 1, duration: 0.6 }, 1.6 + i * 0.1));
MV("l2", [RD0.l2, [1200, 1120]], 1.6, 1.8);
// ---------------------------------------------------------------------------------------------------------------------------------
// "So his plan was to hit the centre, at a small clump of trees on Cemetery Ridge": focus, label, the centre's boxes (the rest of the line drops in)
focus([1489, 707], 70, T_CENTRE + 0.3, T_125);
{ const RING = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-34px;top:-34px;width:68px;height:68px;border-radius:50%;border:4px solid #e8c25a;box-shadow:0 0 14px 3px rgba(232,194,90,.55)"></div></div>`, 1489, 707, {});
  gsap.set(RING, { autoAlpha: 0 }); tl.fromTo(RING, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_CLUMP + 0.05);
  tl.fromTo(RING.firstElementChild, { scale: 0.5 }, { scale: 1, duration: 0.5, ease: "back.out(2)", immediateRender: false }, T_CLUMP + 0.05);
  tl.fromTo(RING.firstElementChild, { scale: 1 }, { scale: 1.18, duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, T_CLUMP + 0.7);
  tl.to(RING, { autoAlpha: 0, duration: 0.5 }, T_CLUMP + 3.2); }   // "a small clump of trees": a gold ring pulses on the copse (no unspoken label)
const BN = { h1: [1534, 590], h2: [1516, 640], g2: [1494, 774] };
Object.entries(BN).forEach(([id, p], i) => UNIT(id, "allies", p, "infantry", { ech: "X", t: T_RIDGE + 0.05 + i * 0.1 }));
UNIT("cg", "allies", [1484, 676], "artillery", { ech: "", t: T_RIDGE + 0.35 });
["ii2", "g2", "n1"].forEach((id, i) => PULSE(BLK(id), T_RIDGE + 0.6 + i * 0.08, 1.18));
// "with about twelve and a half thousand men under George Pickett, Johnston Pettigrew and Isaac Trimble": the red line fills
const RN = { p2: [1212, 494], t1: [1140, 520], t2: [1122, 590] };
Object.entries(RN).forEach(([id, p], i) => UNIT(id, "british", p, "infantry", { ech: "X", t: T_125 + 0.1 + i * 0.1,
  name: id === "p2" ? "PETTIGREW" : id === "t2" ? "TRIMBLE" : undefined, nameAt: id === "p2" ? T_PETT + 0.05 : id === "t2" ? T_TRIM + 0.05 : undefined }));
["r2", "p2", "r3", "r4", "t1", "t2", "w1", "w2", "w3"].forEach((id, i) => PULSE(BLK(id), T_125 + 0.6 + i * 0.06, 1.18));
const BIGTAG = (id, k = 1.4) => { const tg = B.units[id].el.querySelector(".tag"); if (!tg) return; const f = parseFloat(tg.style.fontSize) || 19, pd = parseFloat((tg.style.padding || "0 4px").split(" ")[1]) || 4;
  tg.style.fontSize = (f * k).toFixed(1) + "px"; tg.style.padding = `${(f * k * 0.08).toFixed(1)}px ${(pd * k).toFixed(1)}px`; };   // r1: phone-readable tags, = m3b (no jump at the cut)
BIGTAG("p2"); BIGTAG("t2"); gsap.set(B.units.p2.el.querySelector(".tag"), { x: -16 }); gsap.set(B.units.t2.el.querySelector(".tag"), { x: -34 }); ["p2", "t2"].forEach((id) => { B.units[id].el.style.zIndex = 60; });   // r3 (critic B r3): same tag offsets as m3b/m3c
const PIK = BANNER("pickett", "George Pickett", "gb", [1100, 830], T_PICK + 0.05, { side: "sw" });
tl.to(LEE, { autoAlpha: 0, duration: 0.5 }, T_125 - 0.3);
// "First, his artillery would smash the Union guns": the row of red guns along Seminary Ridge; the blue guns pulse
const RG = { a1: [1300, 440], a2: [1284, 520], a3: [1268, 600], a4: [1256, 680], a5: [1256, 760], a6: [1246, 840] };
Object.entries(RG).forEach(([id, p], i) => UNIT(id, "british", p, "artillery", { ech: "", t: T_ART + 0.15 + i * 0.09 }));
const UG = { ug1: [1590, 668], ug2: [1585, 800], ug3: [1575, 930] };
Object.entries(UG).forEach(([id, p], i) => UNIT(id, "allies", p, "artillery", { ech: "", t: T_UG - 0.35 + i * 0.08 }));
["cg", "ug1", "ug2", "ug3"].forEach((id, i) => PULSE(BLK(id), T_UG + 0.3 + i * 0.08, 1.22));
// "Then the infantry would cross a mile of open ground and break the line": a red arrow across the fields; card
arw({ pts: [[1292, 720], [1362, 712], [1440, 706]], side: "rome", t: T_INF + 0.1, dur: 1.4, width: AW(1.36, 10) });
CARD("A MILE OF OPEN GROUND", T_MILE + 0.05, T_OW - 0.15);
// "In other words, this was Lee's last big chance to win at Gettysburg": Lee's banner back on the ridge, the red line pulses
const LEE2 = BANNER("lee", "Robert E. Lee", "gb", [1060, 560], T_LAST + 0.05, { side: "west" });
["r2", "p2", "r3", "r4", "w1", "w3"].forEach((id, i) => PULSE(BLK(id), T_LAST + 0.5 + i * 0.06, 1.15));
if (GD.var.audit) LABEL_AUDIT([1, 3, 6, 9, 12, 15, 18, 21, 24, 27], { show: true });
}
