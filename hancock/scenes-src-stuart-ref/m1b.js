// M1B (m1-2), Jeb Stuart #25, MOVE 1 THE RIDE: Lee's orders (11 June 1862), Stuart's column rides north out of Richmond (12 June).
// Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset; BW.gl not called).
// Build (from stuart/): python3 kit/build_scene.py m1b ride m1-2 m1-2 --borrow
// Map `ride` (z12, 30.3 m / map px). Map px: Richmond 789,907 (baked name N 698-880 x 827-861); Ashland 652,96 (carved name); Hanover CH 974,70;
//   Mechanicsville 970,668; Old Church 1408,518. The ride = ONE route along the baked roads (RIDE COMMON): brook (Richmond -> Ashland), ashland_hanover,
//   hanover_studley, studley (-> Old Church), old_church_tunstall, new_kent (-> Talleysville), courthouse (-> Forge Bridge), river (-> Richmond).
// FACTS (FACT_NOTES move 1): Lee's order 11 Jun 1862: gain intelligence on the enemy's rear, "not to hazard unnecessarily your command" (OR; the
//   narration paraphrases it: the note card shows the SPOKEN words, no quote marks); ~1,200 picked troopers + two guns of horse artillery [V];
//   12 Jun north, the feint toward Jackson / the Valley [V].
// Beats (voice pauses 1.26-1.50, 3.11-3.54, 5.48-5.68, 7.46-7.67, 10.39-10.98, 15.21-15.80, 18.26-18.65, 19.77-20.04, end 24.03):
//   frame 0: Richmond, Lee's thin line, the Union army (m1a's situation), plaque JUNE 1862. "eleventh of June": 11 JUNE 1862. "Lee gave Stuart":
//   Lee's banner; "Stuart his orders": Stuart's HQ box + banner north of the city; "ride behind the enemy's right flank": a thin blue arrow round
//   behind Porter; "find out how far": the light on Porter's corps; "do not unnecessarily risk": the parchment note (alone). "Stuart picked": the
//   column forms (4 cavalry boxes + the gun box on "two guns"), caption ABOUT 1,200 TROOPERS · 2 GUNS. "twelfth of June": 12 JUNE 1862; "rode
//   north": the column up the Brook road (dust, the route trace); "away from the enemy": the red corps pulse; "Stonewall Jackson": a thin blue arrow
//   off the west edge; "Shenandoah Valley": label at its tip. Last frame = m1c frame 0 (camera 860,470 x1.15; lead at route 790).
// ---- RIDE COMMON (same block in m1b..m1f, e2, end): the ride loop as ONE route along the baked roads; the column = boxes at arc lengths on it ----
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const RD = (id) => GD.bake.roads.find((r) => r.id === id).paths[0];
const ROUTE = [].concat(...["brook", "ashland_hanover", "hanover_studley", "studley", "old_church_tunstall", "new_kent", "courthouse", "river"].map(RD));
const CUM = [0]; for (let i = 1; i < ROUTE.length; i++) CUM.push(CUM[i - 1] + Math.hypot(ROUTE[i][0] - ROUTE[i - 1][0], ROUTE[i][1] - ROUTE[i - 1][1]));
const RLEN = CUM[CUM.length - 1];
const RAT = (d) => { d = Math.max(0, Math.min(RLEN, d)); let i = 1; while (i < CUM.length - 1 && CUM[i] < d) i++; const f = (d - CUM[i - 1]) / Math.max(1e-6, CUM[i] - CUM[i - 1]);
  return [ROUTE[i - 1][0] + (ROUTE[i][0] - ROUTE[i - 1][0]) * f, Math.min(1580, ROUTE[i - 1][1] + (ROUTE[i][1] - ROUTE[i - 1][1]) * f)]; };   // y <= 1580: the River Road dips off the map's bottom edge
const RSUB = (d0, d1, step = 16) => { const n = Math.max(2, Math.ceil(Math.abs(d1 - d0) / step)); return Array.from({ length: n + 1 }, (_, k) => RAT(d0 + (d1 - d0) * k / n)); };
const COL = ["c1", "st", "c2", "c3", "gn", "c4"], GAP = 56;   // lead box c1, Stuart's HQ box st (his banner), the two guns gn, the rear guard c4
const CTYPE = (id) => (id === "gn" ? "artillery" : "cavalry");
const CPOS = (lead, id) => RAT(lead - COL.indexOf(id) * GAP);
const CMARCH = (ids, a, b, t, dur, o = {}) => ids.forEach((id) => { const k = COL.indexOf(id);
  march(id, RSUB(a - k * GAP, b - k * GAP), t + (o.stag || 0) * k, dur, { trail: false, dustSize: o.dustSize ?? 22, dustOp: o.dustOp ?? 0.45, n: o.n || 40 }); });
// the route trace: a thin solid blue line along the ridden road, drawn as the column rides it, kept (constant on-screen width)
const TRACE = (d0, d1, t0, t1, o = {}) => { const pts = RSUB(d0, d1, 10), p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L")); p.__w = o.w || 3.0;
  Object.entries({ fill: "none", stroke: o.col || "#2c57b7", "stroke-width": (o.w || 3.0) / 1.2, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: o.op ?? 0.7 }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); const L = p.getTotalLength();
  if (t1 <= 0.01) gsap.set(p, { attr: { "stroke-dasharray": L + 1, "stroke-dashoffset": 0 } });
  else { gsap.set(p, { attr: { "stroke-dasharray": L + 1, "stroke-dashoffset": L } }); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: t1 - t0, ease: "none" }, t0); }
  if (o.until != null) tl.to(p, { opacity: 0, duration: 0.8 }, o.until); return p; };
// the Union army in front of Richmond (as m1a): four corps south of the Chickahominy, Porter's corps north of it near Mechanicsville, the base at White House
const RED0 = { por: [1040, 668], s1: [1075, 905], s2: [1168, 952], s3: [1268, 985], s4: [1372, 1012] };
const REDARMY = (o = {}) => { Object.entries(RED0).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XXX", name: id === "por" && o.porter ? "PORTER" : undefined, nameAt: o.porterAt ?? 0 }));
  UNIT("wh", "british", [1935, 712], "supply", { ech: "" }); };
const BLUE0 = { bl1: [935, 780], bl2: [955, 990] };   // Lee's thin line in front of Richmond (the baked name is N of the town: 698-880 x 827-861)
// ---- end RIDE COMMON ----
{
const P = "m1-2";
const T_11 = at(P, "eleventh of June"), T_LEE = at(P, "Lee gave Stuart"), T_STU = at(P, "Stuart his orders"), T_RIDE = at(P, "ride behind the enemy's right flank"),
  T_FIND = at(P, "find out how far"), T_RISK = at(P, "do not unnecessarily risk"), T_PICK = at(P, "Stuart picked"), T_1200 = at(P, "twelve hundred troopers"),
  T_GUNS = at(P, "two guns of horse artillery"), T_12 = at(P, "twelfth of June"), T_NORTH = at(P, "they rode north"), T_AWAY = at(P, "away from the enemy"),
  T_JACK = at(P, "Stonewall Jackson"), T_VAL = at(P, "Shenandoah Valley");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
const CEND = [860, 470, 1.15];   // = m1c frame 0
camera([[0, 960, 760, 1.12], [T_RIDE - 0.2, 965, 750, 1.12], [T_FIND + 0.6, 990, 700, 1.15, "power2.inOut"], [T_PICK - 0.3, 985, 705, 1.15],
  [T_PICK + 1.4, 900, 700, 1.15, "power2.inOut"], [T_NORTH, 895, 690, 1.15], [T_NORTH + 4.2, CEND[0], CEND[1], CEND[2], "sine.inOut"], [END, ...CEND]]);
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque, THE ARMIES (both sides on the map from frame 0)
BW.dateNow("JUNE 1862");
BW.date("11 JUNE 1862", T_11 + 0.05); SFX("tick", T_11 + 0.15);
BW.date("12 JUNE 1862", T_12 + 0.05); SFX("tick", T_12 + 0.15);
BW.legend(0, END + 1, [{ name: "Confederates", sub: "Lee's army, Stuart's cavalry", color: "#2c57b7" }, { name: "Union", sub: "McClellan's army", color: "#bc2528" }]);
NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// frame 0: the Union army (m1a's situation on this map), Lee's thin line in front of Richmond
REDARMY();
Object.entries(BLUE0).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
// "Lee gave Stuart his orders": Lee's banner; Stuart's HQ box north of the city + his banner
const LEE = BANNER("lee", "Robert E. Lee", "sc", "bl1", T_LEE + 0.05, { side: "west" });
const L0 = 500;   // the column's lead (arc length on the route) while it forms north of the city
UNIT("st", "allies", CPOS(L0, "st"), "cavalry", { ech: "", t: T_STU + 0.05 });
const STU = BANNER("stuart", "Jeb Stuart", "sc", "st", T_STU + 0.2, { side: "sw" });
// "ride behind the enemy's right flank": a thin blue arrow north and round behind Porter (the plan; it fades)
arw({ pts: [[770, 640], [800, 470], [900, 400], [1040, 420], [1130, 520]], side: "carth", t: T_RIDE + 0.05, dur: 1.6, width: AW(1.12, 10) });
// "find out how far it reached": the light on Porter's corps (the right flank), it pulses
focus(RED0.por, 110, T_FIND + 0.05, T_RISK + 0.2);
PULSE(BLK("por"), T_FIND + 0.5, 1.22);
// "do not unnecessarily risk the command": the order as a parchment note (the spoken words)
const NOTE = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">LEE'S ORDERS &middot; 11 JUNE 1862</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:46px;color:#2a2014;margin-top:8px;letter-spacing:.01em">do not unnecessarily risk the command</div></div>`,
  "left:0;right:0;top:170px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, T_RISK + 0.05);
tl.to(NOTE, { autoAlpha: 0, duration: 0.4 }, T_PICK - 0.15); SFX("tick", T_RISK + 0.1);
// "Stuart picked about twelve hundred troopers and two guns of horse artillery": the column forms on the Brook road north of the city
["c1", "c2", "c3", "c4"].forEach((id, i) => UNIT(id, "allies", CPOS(L0, id), "cavalry", { ech: "", t: T_1200 - 0.2 + i * 0.12 }));
UNIT("gn", "allies", CPOS(L0, "gn"), "artillery", { ech: "", t: T_GUNS + 0.05 });
B.caption("ABOUT 1,200 TROOPERS &middot; 2 GUNS", T_1200 + 0.1, T_12 - 0.3);
// "they rode north, away from the enemy": the column up the Brook road (dust), the route trace behind it; the Union army pulses (left behind)
const L1 = 790;   // = m1c frame 0 (the lead clear of the carved "Ashland")
CMARCH(COL, L0, L1, T_NORTH + 0.05, END - T_NORTH - 0.35);
TRACE(L0 - 5 * GAP, L1, T_NORTH + 0.4, END - 0.2);
["s1", "s2", "s3", "s4", "por"].forEach((id, i) => PULSE(BLK(id), T_AWAY + 0.1 + i * 0.07, 1.15));
// "as if they were going to join Stonewall Jackson in the Shenandoah Valley": a thin blue arrow off the west edge (it fades), the label at its tip
arw({ pts: [[690, 330], [520, 300], [320, 270], [90, 250]], side: "carth", t: T_JACK - 0.1, dur: 1.3, width: AW(1.15, 10) });
PLACE_LABEL("&#9664; Shenandoah Valley", [250, 250], T_VAL + 0.05, { dx: 0, dy: -36, size: 26 });
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 24], { show: true });
}
