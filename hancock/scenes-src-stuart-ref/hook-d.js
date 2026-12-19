// HOOK-D (hook-3b), Jeb Stuart #25. Style W borrow look (LOCK v2 = r22). Build (from stuart/):
//   python3 kit/build_scene.py hook-d ride hook-3b hook-3b --borrow
// Models: scenes-src-custer-ref/hook-d.js (the "?" banner on "rode a general"). Map `ride` (z12), Forge Bridge on the flooded Chickahominy. 7.51 s.
// Voice (voice.wav, scene s = film s - 48.18): "The Union general chasing them," 0.03-1.79 | pause | "Philip St. George Cooke," 2.23-3.62 | pause |
//   "was the father-in-law of the man leading the ride." 4.10-6.67 ("father-in-law" ~4.57, "the man leading the ride" ~5.50) | silence to 7.51.
// Beats: frame 0 = hook-c's last frame (camera 1925,1205 x2.3: the blue column halted on the north bank at the broken bridge, the flood wash,
//   the two red cavalry boxes on the road behind it); "The Union general chasing them": the red boxes close up a little (dust) and a third
//   red box comes into the road behind them; "Philip St. George Cooke": the name tag COOKE on the lead red box (no portrait: a minor person);
//   "father-in-law": a thin ink line runs from Cooke's box down the road to the head of the blue column (the family tie); "the man leading the
//   ride": the "?" banner (blue) at the head of the riders by the river. No hero name (hook-b reveals it). No fire in this scene.
{
const H = "hook-3b";
const _p = [at(H, "The Union general chasing them"), at(H, "Philip St. George Cooke"), at(H, "father-in-law"), at(H, "the man leading the ride")];
const W_ = { chase: 0.03, cooke: 2.23, fil: 4.57, man: 5.5 };
LIVING({ clouds: 0.1 });
const DUST = { dustSize: 7, dustOp: 0.45, trail: false };
// units = hook-c's end state (ride px)
const HF = { h0: [1935, 1266], h1: [1940, 1232], h2: [1950, 1199], h3: [1957, 1166] };
Object.entries(HF).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "X" }));
// pilot A8 / B5: the pursuers sit well back up the road (= hook-c's end: k0 ~290 screen px from the column's rear); the COOKE tag on "Cooke" (~3.2)
UNIT("k0", "british", [1993, 1045], "cavalry", { ech: "X", name: "COOKE", nameAt: W_.cooke + 1.0 });
UNIT("k1", "british", [2007, 1010], "cavalry", { ech: "X" });
// the flood wash (= hook-c's, at full strength from frame 0) and the cross on the bridge
const RV = [[1707, 1195], [1714, 1217], [1737, 1227], [1759, 1244], [1774, 1268], [1801, 1266], [1824, 1270], [1849, 1272], [1873, 1283], [1879, 1304],
  [1896, 1301], [1912, 1302], [1934, 1309], [1954, 1314], [1970, 1310], [1981, 1331], [1982, 1340], [2000, 1372]];
{ const d = "M" + RV.map((q) => q.join(" ")).join(" L"), mk = (w, col, op) => { const p = document.createElementNS(NSs, "path");
    Object.entries({ d, fill: "none", stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: op }).forEach(([k, v]) => p.setAttribute(k, v));
    OVL.insertBefore(p, OVL.firstChild); return p; };
  const w0 = mk(26, "#4f7f8e", 0.42), w1 = mk(15, "#6f9fac", 0.55), sh = mk(5, "#cfe3e6", 0.2);
  w0.style.filter = "blur(3px)"; w1.style.filter = "blur(1.5px)";
  for (let k = 0; k < 6; k++) tl.to(sh, { attr: { opacity: k % 2 ? 0.2 : 0.35 }, duration: 0.6, ease: "sine.inOut" }, 0.1 + 0.6 * k); }
{ const q = [1942, 1309], a = 7, d = `M${q[0] - a} ${q[1] - a} L${q[0] + a} ${q[1] + a} M${q[0] + a} ${q[1] - a} L${q[0] - a} ${q[1] + a}`;   // the broken bridge: a big ink cross (cream casing so it reads on the water)
  [["#efe6cc", 3.0, 0.85], ["#2a2312", 1.6, 1]].forEach(([c, w, op]) => { const g = document.createElementNS(NSs, "path"); Object.entries({ d, stroke: c, "stroke-width": w, "stroke-linecap": "round", fill: "none", opacity: op }).forEach(([k, v]) => g.setAttribute(k, v)); OVL.appendChild(g);
     }); }
// "The Union general chasing them": the pursuit closes up (still >= 60 screen px behind the column), a third red box comes into the road
march("k0", [[1993, 1045], [1987, 1060]], 0.2, 1.4, DUST);
march("k1", [[2007, 1010], [2001, 1025]], 0.25, 1.4, DUST);
{ const s = [2040, 900], p = [2019, 980]; UNIT("k2", "british", s, "cavalry", { ech: "X", t: 0 }); gsap.set(B.units.k2.el, { autoAlpha: 0 });
  tl.to(B.units.k2.el, { autoAlpha: 1, duration: 0.3 }, 0.6); march("k2", [s, p], 0.65, 1.8, DUST); }
// "father-in-law" (pilot B3: the twist shown): a gold arc OFF the road from Cooke's box out west and down to the "?" banner (cannot read as a road),
//   and the stamp FATHER-IN-LAW (the narrator's own word) beside it; both gone by the cut (hook-b frame 0 has neither)
{ const d = "M1978 1062 C 1930 1075, 1890 1120, 1893 1215", g = document.createElementNS(NSs, "g");
  g.innerHTML = `<path d="${d}" fill="none" stroke="rgba(30,22,8,.7)" stroke-width="2.6" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#e8c463" stroke-width="1.3" stroke-linecap="round"/>`;
  OVL.appendChild(g); const ps = g.querySelectorAll("path"); gsap.set(ps, { attr: { "stroke-dasharray": "200 220", "stroke-dashoffset": 200 } }); gsap.set(g, { opacity: 0 });
  tl.to(g, { opacity: 1, duration: 0.15 }, W_.fil + 0.03); tl.to(ps, { attr: { "stroke-dashoffset": 0 }, duration: 0.8, ease: "sine.out" }, W_.fil + 0.03);
  tl.to(g, { opacity: 0, duration: 0.35 }, END - 0.45); }
wstampL("FATHER-IN-LAW", 1858, 1135, W_.fil + 0.05, END - 0.4, null, 24);
// "the man leading the ride": the "?" banner at the head of the riders (revealed in hook-b's name slam)
BANNER("stuart", "Jeb Stuart", "sc", "h0", W_.man + 0.05, { myst: END + 60, mystName: "?", side: "west", pop: 1.3, bright: 1.12 });
SFX("hit", W_.man + 0.1);
// camera: hook-c's last framing, a slow push down the road from Cooke onto the head of the column and its banner
camera([[0, 1925, 1205, 2.3], [W_.cooke + 0.6, 1930, 1180, 2.32, "sine.inOut"], [END, 1932, 1190, 2.36, "sine.inOut"]]);   // Cooke + the column + the banner in one frame (pilot B5)
{ const PQ = BW.date("14 JUNE 1862", 0, null, false, { month: "1862", day: "14 June", note: "x" }); tl.getTweensOf(PQ).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ, { autoAlpha: 1, y: 0 }); }   // = hook-c's end (pilot A7)
BW.legend(0, END + 1, [{ name: "Confederates", sub: "Lee's cavalry", color: "#2c57b7" }, { name: "Union", sub: "cavalry", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
SIDEFLAG("gb", [2060, 990], 0);
// pilot B4: the ride's loop stays faint under the scene (= hook-c)
{ const LOOPR = [[1866, 964], [1964, 1115], [1944, 1228], [1923, 1254], [1941, 1277], [1936, 1328], [1910, 1430], [1871, 1488]];
  const pth = document.createElementNS(NSs, "path"); Object.entries({ d: "M" + LOOPR.map((q) => q.join(" ")).join(" L"), fill: "none", stroke: "#2c57b7", "stroke-width": 2.2,
    "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0.45 }).forEach(([k, v]) => pth.setAttribute(k, v)); OVL.insertBefore(pth, OVL.firstChild); }
}
