// M2A (m2-1), Longstreet #22, MOVE 2 THE GAP: the rail journey west, 9-19 Sep 1863. Style W borrow look (LOCK v2 = r22), content only.
// Build (from longstreet/): python3 kit/build_scene.py m2a southeast m2-1 m2-1 --borrow
// Map `southeast` (z8). Map px: Orange 2075,208; Richmond 2198,371 (baked carved name); Knoxville 1018,730; Wilmington 2106,1116; Augusta 1365,1281;
//   Atlanta 933,1221; Ringgold 801,963; Chattanooga 765,935 (painted town, no name). Rails baked: GD.bake.rails "journey" (Orange -> ... -> Ringgold),
//   "knox" (Lynchburg -> Bristol -> Knoxville -> Chattanooga).
// FACTCHECK_B 2: left the Orange C.H. area ~9 Sep; the Knoxville line lost (Burnside, 3 Sep); route Richmond - Petersburg - Weldon - Wilmington -
//   Florence - Kingsville - Augusta - Atlanta - Ringgold; ~900-1,000 miles ("nearly a thousand"); only part arrived in time; Longstreet off the
//   train at Catoosa Platform near Ringgold ~2 PM 19 Sep; no guide; found Bragg ~11 PM; given the left wing. (Not used: "nearly captured".)
// Beats (spoken words):
//   frame 0: title card MOVE 2 · THE GAP (masks the cut), two blue train boxes (supply wheel) at Orange, Virginia.
//   "ninth of September": plaque 9 SEPTEMBER 1863. "began leaving Virginia by rail": the trains start south along the journey rail, ink trail behind.
//   "The short line": ink trace on the Knoxville line; "Knoxville": label KNOXVILLE; "in Union hands": a red Union box on it + a small ink cross.
//   "the long way round": the trains speed south; "the Carolinas" / "Augusta" / "Atlanta": labels on their words.
//   "Nearly a thousand miles": card NEARLY 1,000 MILES, "a dozen or so railroads": its second line. "Only part of them": the rear train stalls (dims).
//   "Longstreet himself": his banner on the lead train; "Ringgold": label; "nineteenth": 19 SEPTEMBER; "Nobody sent a guide": a wandering ink trace;
//   "Braxton Bragg": a blue HQ box with the tag BRAGG; "around eleven that night": night + watch 11:00; "half the army": pulse; "a field he had never
//   seen": focus light on the field (m2b opens there).
{
const P1 = "m2-1";
const T_9 = at(P1, "ninth of September"), T_MEN = at(P1, "Longstreet's men"), T_LEAVE = at(P1, "began leaving Virginia"), T_SHORT = at(P1, "The short line"),
  T_KNOX = at(P1, "Knoxville"), T_UNION = at(P1, "in Union hands"), T_LONG = at(P1, "the long way round"), T_CAR = at(P1, "the Carolinas"),
  T_AUG = at(P1, "Augusta"), T_ATL = at(P1, "Atlanta"), T_1000 = at(P1, "Nearly a thousand miles"), T_DOZEN = at(P1, "a dozen or so railroads"),
  T_ONLY = at(P1, "Only part of them"), T_TIME = at(P1, "arrived in time"), T_HIM = at(P1, "Longstreet himself"), T_RING = at(P1, "Ringgold"),
  T_AFT = at(P1, "afternoon"), T_19 = at(P1, "nineteenth"), T_GUIDE = at(P1, "Nobody sent a guide"), T_FOUND = at(P1, "He found the headquarters"),
  T_BRAGG = at(P1, "Braxton Bragg"), T_11 = at(P1, "around eleven that night"), T_HALF = at(P1, "half the army"), T_FIELD = at(P1, "a field he had never seen");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1 });
const ORA = PLACE("orange"), KNOX = PLACE("knoxville"), RING = PLACE("ringgold"), AUG = PLACE("augusta"), ATL = PLACE("atlanta"), WILM = PLACE("wilmington");
const BRG = [784, 997];   // Bragg's HQ for the night of 19/20 Sep: east of the Chickamauga field, south-west of Ringgold (map symbol)
camera([[0, 1640, 640, 0.95], [T_SHORT - 0.3, 1600, 660, 0.95], [T_KNOX + 0.8, 1520, 700, 0.92, "power2.inOut"], [T_LONG, 1500, 740, 0.9],
  [T_CAR + 1.4, 1420, 860, 0.86, "power2.inOut"], [T_ONLY, 1300, 880, 0.9], [T_HIM + 2.6, 900, 980, 1.6, "power2.inOut"], [T_GUIDE, 860, 970, 1.75],
  [T_FOUND + 1.6, 800, 958, 2.25, "power2.inOut"], [END, 790, 958, 2.35]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (id, t, k = 1.3) => tl.fromTo(B.units[id].el.querySelector(".blk"), { scale: 1 }, { scale: k, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
// ink trail: a sepia line that draws behind a moving box at the same arc-length speed (march = even speed along the polyline)
const TRAIL = (pts, t, dur, until) => { const p = document.createElementNS(NS, "path"); p.setAttribute("d", "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L"));
  Object.entries({ fill: "none", stroke: "#3b2f17", "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0 }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); onCam((s) => p.setAttribute("stroke-width", (3.0 / s).toFixed(3))); const L = p.getTotalLength(); gsap.set(p, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(p, { opacity: 0.8, duration: 0.15 }, t); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: dur, ease: "none" }, t); if (until != null) tl.to(p, { opacity: 0, duration: 1.0 }, until); return p; };
// ---------------------------------------------------------------------------------------------------------------------------------
// title card (frame 0, masks the cut) + plaque
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">MOVE 2</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE GAP</div></div>`,
  "left:0;right:0;top:350px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.15, { from: 1.6, shake: 4, until: T_MEN - 0.2 });
BW.date("9 SEPTEMBER 1863", T_9 + 0.05); SFX("tick", T_9 + 0.15);
// ---------------------------------------------------------------------------------------------------------------------------------
// the journey rail split at its stations (nearest baked point to each place)
const J = GD.bake.rails.find((r) => r.id === "journey").path;
const near = (p) => J.reduce((b, q, i) => (Math.hypot(q[0] - p[0], q[1] - p[1]) < Math.hypot(J[b][0] - p[0], J[b][1] - p[1]) ? i : b), 0);
const iP = near(PLACE("petersburg")), iW = near(WILM), iA = near(AUG), iT = near(ATL), iR = J.length - 1;
const LEG = (a, b) => J.slice(a, b + 1);
const LEGS = [[LEG(0, iP), T_LEAVE + 0.1, T_UNION], [LEG(iP, iW), T_UNION, T_CAR + 0.6], [LEG(iW, iA), T_CAR + 0.6, T_DOZEN],
  [LEG(iA, iT), T_DOZEN, T_ONLY + 1.2], [LEG(iT, iR), T_ONLY + 1.2, T_RING - 0.2]];
// the lead train (Longstreet's) and the rear train (the part that arrived late)
UNIT("tr1", "allies", J[0], "supply", { ech: "" });
UNIT("tr2", "allies", [J[0][0] - 74, J[0][1] + 12], "supply", { ech: "" });
SIDEFLAG("sc", "tr1");
LEGS.forEach(([pts, t0, t1], k) => { march("tr1", pts, t0, t1 - t0, { trail: false, dust: false, n: Math.max(12, Math.round(pts.length / 2)) }); TRAIL(pts, t0, t1 - t0, T_FOUND + 1.0); });
// the rear train follows ~2 legs behind and stalls near Augusta on "Only part of them arrived in time"
march("tr2", [[J[0][0] - 74, J[0][1] + 12], J[0]], T_LEAVE + 0.9, 1.0, { trail: false, dust: false });
march("tr2", LEG(0, iW), T_LEAVE + 1.9, T_1000 + 0.4 - T_LEAVE - 1.9, { trail: false, dust: false, n: 30 });
const iA2 = Math.round((iW + iA * 2) / 3);
march("tr2", LEG(iW, iA2), T_1000 + 0.4, T_ONLY + 0.6 - T_1000 - 0.4, { trail: false, dust: false, n: 20 });
PULSE("tr2", T_TIME + 0.05, 1.25);
tl.to(B.units.tr2.el.querySelector(".blk"), { filter: "brightness(.7) saturate(.6)", duration: 0.5 }, T_TIME + 0.4);
tl.to(B.units.tr2.el, { autoAlpha: 0, duration: 0.8 }, T_HIM + 1.8);   // off frame by then (camera on Ringgold)
// ---------------------------------------------------------------------------------------------------------------------------------
// "The short line through Knoxville was in Union hands": the Knoxville line glows (ink), label, a red Union box on it, a small ink cross
{ const KL = GD.bake.rails.find((r) => r.id === "knox").path;
  inkTrace(KL, T_SHORT + 0.05, T_LONG + 0.6, 3.0); }
PLACE_LABEL("Knoxville", KNOX, T_KNOX + 0.05, { dy: 30, size: 26 });
UNIT("kx", "british", [KNOX[0] + 6, KNOX[1] + 4], "infantry", { ech: "", t: T_UNION + 0.05 });
SIDEFLAG("gb", "kx", T_UNION + 0.3);
crosses([[KNOX[0] + 70, KNOX[1] - 52]], T_UNION + 0.5, T_CAR + 1.0, 24);   // on the line just north-east of the town (the cut)
SFX("hit", T_UNION + 0.6);
// "the long way round, through the Carolinas, Augusta and Atlanta": labels on their words (the trains are on the way)
PLACE_LABEL("The Carolinas", [1880, 930], T_CAR + 0.05, { dy: 0, size: 30 });
PLACE_LABEL("Augusta", AUG, T_AUG + 0.05, { dy: 34, size: 26 });
PLACE_LABEL("Atlanta", ATL, T_ATL + 0.05, { dy: 34, size: 26 });
// "Nearly a thousand miles, on a dozen or so railroads": the card (one big card), second line on its words
{ const C = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 60px 20px;background:rgb(18,16,12);border-top:6px solid #c9b48a;color:#f7f3ea;box-shadow:0 20px 44px rgba(0,0,0,.6)">
    <div style="font-size:84px;letter-spacing:.06em;line-height:1.05">NEARLY 1,000 MILES</div><div class="l2" style="font-size:30px;letter-spacing:.3em;color:#d8c9a3;margin-top:6px">A DOZEN OR SO RAILROADS</div></div>`,
    "left:0;right:0;top:170px;display:flex;justify-content:center;transform-origin:50% 30%;");
  gsap.set(C.querySelector(".l2"), { autoAlpha: 0 });
  slam(C, T_1000 + 0.05, { from: 1.4, shake: 3, until: T_ONLY - 0.1 });
  tl.to(C.querySelector(".l2"), { autoAlpha: 1, duration: 0.3 }, T_DOZEN + 0.05); SFX("tick", T_DOZEN + 0.1); }
// ---------------------------------------------------------------------------------------------------------------------------------
// "Longstreet himself stepped off his train near Ringgold on the afternoon of the nineteenth"
BANNER("longstreet", "James Longstreet", "sc", "tr1", T_HIM + 0.05, { side: "ne" });
PLACE_LABEL("Ringgold", RING, T_RING + 0.05, { dx: 40, dy: 22, size: 26 });
LIGHT("afternoon", T_AFT, 2.0, 0.4);
BW.date("19 SEPTEMBER 1863", T_19 + 0.05); SFX("tick", T_19 + 0.15);
// "Nobody sent a guide. He found the headquarters of Braxton Bragg": a wandering ink trace in the dark from the station to Bragg's HQ
inkTrace([[RING[0] - 4, RING[1] + 6], [RING[0] - 10, RING[1] - 10], [RING[0] - 22, RING[1] - 6], [RING[0] - 18, RING[1] + 10], [BRG[0] + 14, BRG[1] - 16], [BRG[0] + 8, BRG[1] - 8]],
  T_GUIDE + 0.3, T_BRAGG + 2.4, 2.6);
UNIT("bg", "allies", BRG, "infantry", { ech: "XXXX", t: T_BRAGG - 0.1, name: "BRAGG", nameAt: T_BRAGG + 0.1 });
// "around eleven that night": night + the watch at 11 PM
// R1 B1: give the night dim a real start value (without it GSAP tweened the filter from brightness(0): every box, banner and portrait snapped black)
gsap.set(["pins", "overlay"].map((i) => document.getElementById(i)), { filter: "brightness(1) saturate(1)" });
LIGHT("night", T_11 - 0.1, 1.6, 0.85);
BW.time(T_11 + 0.4, { hands: "23:00", header: "19 SEPTEMBER 1863" }); SFX("tick", T_11 + 0.5);
// "was handed half the army, on a field he had never seen"
PULSE("tr1", T_HALF + 0.05, 1.3); PULSE("bg", T_HALF + 0.2, 1.2);
focus([BRG[0] - 6, BRG[1] - 8], 46, T_FIELD - 0.1, END + 1);
// ---------------------------------------------------------------------------------------------------------------------------------
BW.legend(T_UNION + 0.4, T_1000 - 0.2, [{ name: "Confederates", sub: "Longstreet's corps", color: "#2c57b7" }, { name: "Union", sub: "holding East Tennessee", color: "#bc2528" }]);
BW.legend(T_ONLY + 0.4, END + 1, [{ name: "Confederates", sub: "Longstreet's corps", color: "#2c57b7" }, { name: "Union", sub: "holding East Tennessee", color: "#bc2528" }]);
// BW.tilt([[0, 6, 1.05], [END, 7, 1.06]]);   // OFF (owner 2026-12-02: the 3D tilt blurs every frame; sharp without it)
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32], { show: true });
}
