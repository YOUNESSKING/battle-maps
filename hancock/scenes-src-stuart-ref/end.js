// END (end), Jeb Stuart #25: the recap and the final question. Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset).
// 1864 scene: python3 tools/flag_dates.py e2 end after the build (US 35-star).
// Build (from stuart/): python3 kit/build_scene.py end ride end end --borrow ; python3 tools/flag_dates.py e2 end
// Map `ride` (z12), dusk. The ride loop = RIDE COMMON's route (the same one m1b..m1f drew); the 1862 Union army = RED0 (as move 1).
// FACTS: the three moves (FACT_NOTES); the recap cards name only what the narration says (Chancellorsville / Hazel Grove guns; Brandy Station /
//   Fleetwood Hill); the method THE STUART METHOD: KEEP GOING · MASS THE GUNS · HOLD THE HILL.
// Beats (pauses 3.70-4.02, 8.50-8.83, 11.64-11.95, 15.55-16.03, 16.69-17.13, 18.25-18.60, 19.32-19.70, 21.58-22.03, 23.79-24.00, 28.49-28.73,
//   32.56-32.83, end 35.28):
//   frame 0 = e2's end (Yellow Tavern, plaque 12 MAY 1864); "the battle he came late to": the 1864 boxes + the plaque fade, the 1862 army in; "But around McClellan": the camera
//   pulls out to the whole map, the 1862 Union army drops in, THE ARMIES; "he kept going": the whole ride as a gold loop; "expected him to turn
//   back": a gold ring at Old Church. "At Chancellorsville, he gave the guns their hill": recap card CHANCELLORSVILLE; "And at Brandy Station": recap
//   card BRANDY STATION (the loop dims). "Keep going." / "Mass the guns." / "Hold the hill.": the method card rows 1-2-3 on their words (the plaque fades out).
//   "So which was": BW.O.engage.final (THE RIDE 1862 / THE GUNS 1863 / THE HILL 1863 on "One" / "Two" / "Or three"; 1, 2 OR 3? on "Tell us"; the
//   next-commander line; subscribe on "Subscribe"); the cards leave at Tell + 1.2 s: a clean map for the end screen.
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
const P = "end";
const T_MOST = at(P, "Most people remember"), T_LATE = at(P, "the battle he came late to"), T_AROUND = at(P, "But around McClellan"), T_KEPT = at(P, "he kept going when"),
  T_TURN = at(P, "expected him to turn back"), T_CHANC = at(P, "At Chancellorsville"), T_GUNS = at(P, "he gave the guns their hill"), T_BRANDY = at(P, "And at Brandy Station"),
  T_BACK = at(P, "he got back to the hill"), T_KEEP = at(P, "Keep going."), T_MASS = at(P, "Mass the guns."), T_HOLD = at(P, "Hold the hill."),
  T_SO = at(P, "So which was"), T_ONE = at(P, "One, the ride"), T_TWO = at(P, "Two, the guns"), T_THREE = at(P, "Or three"), T_TELL = at(P, "Tell us in the comments"),
  T_WHICH = at(P, "which commander we should cover next"), T_SUB = at(P, "Subscribe, so you");
const T_Q = at(P, "Stuart's greatest") + 0.35;   // full r2 A2: the question card comes on "Stuart's greatest move?", so all three method rows stand together >= 2 s first
const T_CLEAN = T_TELL + 1.2;   // the final cards leave ~1 s after "1, 2 OR 3?": a clean map for the end screen
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "dusk", lightK: 0.35 });
const C0 = [790, 660, 1.2];   // = e2's last framing
camera([[0, ...C0], [T_MOST + 0.6, 800, 665, 1.18], [T_AROUND - 0.1, 1440, 810, 0.667, "power2.inOut"], [T_SO, 1440, 810, 0.667], [END, 1420, 800, 0.7, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("12 MAY 1864");
tl.to(BW.O.root.querySelector(".pdate"), { autoAlpha: 0, duration: 0.6 }, T_LATE - 0.2);   // full r1 A6: no 1864 date over the 1862-63 recap (it leaves with the 1864 boxes)
// frame 0 = e2's end (Yellow Tavern, Stuart's box near Richmond, his banner gone): they fade as the recap begins
const YT = { r1: [672, 450], r2: [730, 444], r3: [790, 450], r4: RAT(660), r5: RAT(710) }, YB = { b1: [674, 516], b2: [734, 512], b3: [794, 518] };
Object.entries(YT).forEach(([id, p]) => UNIT(id, "british", p, "cavalry", { ech: "" }));
Object.entries(YB).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "" }));
UNIT("st", "allies", [800, 760], "cavalry", { ech: "" });
Object.entries(YT).forEach(([id, p], i) => B.move(id, 0.2 + i * 0.1, 2.0, p[0] - 4, p[1] - 18));   // Sheridan rides on (not idle) as they fade
hideU([...Object.keys(YT), ...Object.keys(YB), "st"], T_LATE - 0.2);   // full r1 A6: gone before the pull-out (no stray boxes)
// "But around McClellan, he kept going when everyone expected him to turn back": the 1862 Union army (as move 1) and the whole ride as a gold loop
const ARMIES = [{ name: "Confederates", sub: "Stuart's cavalry", color: "#2c57b7" }, { name: "Union", sub: "McClellan's army, 1862", color: "#bc2528" }];
BW.legend(T_AROUND + 0.6, T_KEEP - 0.5, ARMIES);
Object.entries(RED0).forEach(([id, p], i) => { UNIT("m" + id, "british", p, "infantry", { ech: "XXX", t: T_LATE - 0.1 + i * 0.08 }); });   // full r1 B10: cross-fades with the 1864 boxes (no empty map)
const GOLD = TRACE(0, RLEN, T_KEPT - 0.2, T_TURN + 0.6, { col: "#e0b84a", w: 4.6, op: 0.95, until: T_SO - 0.2 });
const RING = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-40px;top:-40px;width:80px;height:80px;border-radius:50%;border:5px solid #e8c25a;box-shadow:0 0 16px 4px rgba(232,194,90,.5)"></div></div>`, 1408, 518, {});
gsap.set(RING, { autoAlpha: 0 });
tl.fromTo(RING, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_TURN + 0.1);
tl.fromTo(RING.firstElementChild, { scale: 0.5 }, { scale: 1, duration: 0.45, ease: "back.out(2)", immediateRender: false }, T_TURN + 0.1);
tl.to(RING, { autoAlpha: 0, duration: 0.5 }, T_CHANC + 0.2);
// "At Chancellorsville, he gave the guns their hill" / "And at Brandy Station, he got back to the hill just in time": two small recap cards in turn
const REC = (title, sub, t0, t1) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;left:0;right:0;top:170px;display:flex;justify-content:center;";
  el.innerHTML = `<div style="text-align:center;font-family:Oswald;font-weight:700;padding:14px 56px 18px;background:rgba(18,16,12,0.95);border-top:6px solid #c9b48a;box-shadow:0 20px 44px rgba(0,0,0,.55)">
    <div style="font-size:24px;letter-spacing:0.36em;color:#c9b48a">${sub}</div><div style="font-size:72px;letter-spacing:0.08em;line-height:1.08;color:#f7f3ea">${title}</div></div>`;
  SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 });
  tl.fromTo(el, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, t0); tl.to(el, { autoAlpha: 0, duration: 0.4 }, t1); SFX("tick", t0 + 0.1); return el; };
// full r1 B10: the cards name what is spoken ("At Chancellorsville" / "And at Brandy Station"; Hazel Grove / Fleetwood Hill are not said here)
REC("CHANCELLORSVILLE", "THE GUNS &middot; 3 MAY 1863", T_GUNS - 0.1, T_BRANDY - 0.2);
REC("BRANDY STATION", "THE HILL &middot; 9 JUNE 1863", T_BRANDY + 0.05, T_KEEP - 0.35);
tl.to(GOLD, { opacity: 0.4, duration: 0.6 }, T_CHANC + 0.1);   // full r1 A6: the 1862 loop steps back while the move 2 / move 3 cards stand
["mpor", "ms1", "ms2", "ms3", "ms4"].forEach((id, i) => B.move(id, T_KEPT + i * 0.2, 2.4, RED0[id.slice(1)][0] + 10, RED0[id.slice(1)][1] + 4));   // they shift (not idle)
hideU(["mpor", "ms1", "ms2", "ms3", "ms4"], T_TURN - 0.3);   // full r2 A1: the 1862 army is gone (~726 film s) before the CHANCELLORSVILLE / BRANDY STATION banners
// "Keep going. Mass the guns. Hold the hill.": the method card lights 1-2-3 on the spoken lines
GG.METHOD = ["KEEP GOING", "MASS THE GUNS", "HOLD THE HILL"]; GG.METHOD_TITLE = "THE STUART METHOD";
{ const MC = GG.method(3, T_KEEP - 0.2, T_Q - 0.1, [T_KEEP - 0.05, T_MASS - 0.05, T_HOLD - 0.05]); MC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; MC.style.top = "210px"; }
// the final question (locked overlay; silent, so the kit SFX here): numbered cards on the spoken numbers, "1, 2 OR 3?" on "Tell us", the
// next-commander line on its words; the cards + dim leave at T_CLEAN; the corner subscribe on "Subscribe", cleared within ~2 s
BW.O.engage.final({ moves: [["THE RIDE", "1862"], ["THE GUNS", "1863"], ["THE HILL", "1863"]], tShow: T_Q, tNums: [T_ONE, T_TWO, T_THREE],
  q: "WHICH WAS HIS GREATEST MOVE?", ask: "1, 2 OR 3?", tAsk: T_TELL - 0.1, extra: "TELL US WHICH COMMANDER WE SHOULD COVER NEXT", tExtra: T_WHICH - 0.2,
  tSub: T_SUB - 0.3, subUntil: T_SUB + 2.2, until: T_CLEAN });
{ const EF = [...BW.O.root.querySelectorAll(".eng-fin")].pop(), hd = EF.querySelector(".sb");
  gsap.set(hd, { autoAlpha: 0 }); tl.fromTo(hd, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_TELL); }
[T_ONE, T_TWO, T_THREE].forEach((t) => SFX("hit", t)); SFX("hit", T_TELL - 0.1);
[1.28, 1.6, 1.85].forEach((d) => SFX("tick", T_SUB - 0.3 + d));
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 28, 34], { show: true });
}
