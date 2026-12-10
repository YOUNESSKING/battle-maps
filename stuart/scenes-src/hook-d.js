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
UNIT("k0", "british", [1962, 1118], "cavalry", { ech: "X", name: "COOKE", nameAt: W_.cooke + 0.05 });
UNIT("k1", "british", [1968, 1082], "cavalry", { ech: "X" });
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
march("k0", [[1962, 1118], [1960, 1132]], 0.2, 1.4, DUST);
march("k1", [[1968, 1082], [1964, 1098]], 0.25, 1.4, DUST);
{ const s = [1984, 960], p = [1972, 1062]; UNIT("k2", "british", s, "cavalry", { ech: "X", t: 0 }); gsap.set(B.units.k2.el, { autoAlpha: 0 });
  tl.to(B.units.k2.el, { autoAlpha: 1, duration: 0.3 }, 0.6); march("k2", [s, p], 0.65, 1.8, DUST); }
// "father-in-law": a thin ink line from Cooke's box down the road to the head of the column
inkTrace([[1972, 1134], [1990, 1165], [1990, 1215], [1968, 1252], [1946, 1268]], W_.fil + 0.05, END - 0.5, 3.2);   // gone by the cut (hook-b frame 0 has no line)
// "the man leading the ride": the "?" banner at the head of the riders (revealed in hook-b's name slam)
BANNER("stuart", "Jeb Stuart", "sc", "h0", W_.man + 0.05, { myst: END + 60, mystName: "?", side: "west", pop: 1.3, bright: 1.12 });
SFX("hit", W_.man + 0.1);
// camera: hook-c's last framing, a slow push down the road from Cooke onto the head of the column and its banner
camera([[0, 1925, 1205, 2.3], [W_.cooke - 0.2, 1930, 1180, 2.4, "sine.inOut"], [W_.man - 0.3, 1928, 1225, 2.55, "sine.inOut"], [END, 1926, 1232, 2.62, "sine.inOut"]]);
{ const PQ = BW.date("June 1862", 0, null, false); tl.getTweensOf(PQ).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ, { autoAlpha: 1, y: 0 }); }
BW.time(0, { header: "June 1862", label: "Day 3" });
BW.legend(0, END + 1, [{ name: "Confederates", sub: "Lee's cavalry", color: "#2c57b7" }, { name: "Union", sub: "cavalry", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
SIDEFLAG("gb", [2010, 1060], 0);
}
