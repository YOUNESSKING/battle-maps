// K8B (ch8-4b), Battle 27 "After the Little Bighorn", CHAPTER 8 THE LAST STAND: who killed Custer is legend; the August 1983 grass fire and the
// archaeology (thousands of bullets and cases mapped; at least 47 kinds of firearms; repeating rifles). Style W borrow look (LOCK v2 = r22), content
// only. No gunfire, no smoke preset (the fire smoke = BW.soot columns + painted haze, as k2b's grass fire). No unit boxes (no THE ARMIES).
// Build (from littlebighorn/): python3 kit/build_scene.py k8b lbh ch8-4b ch8-4b --borrow
// Map `lbh` (z14, 6.69 m / map px, no roads, no baked names). Map px (kit/PLACES.md): Last Stand Hill 1182,224; Keogh ridge 1249,279; Calhoun Hill
//   1295,329; Greasy Grass ridge 1225,409; Deep Ravine 1142,309; Wooden Leg Hill 1165,181; Nye-Cartwright ridge 1536,457; Ford B 1306,603;
//   Henryville (the warrior position SE of Calhoun Hill, LOW) ~1335,380; Calhoun coulee ~1262,385.
// FACTS (FACT_NOTES part2 battlefield archaeology + the script): Custer had two wounds (left chest, left temple); who fired them is unknown;
//   August 1983 grass fire burned the battlefield (sourced: weather/fire allowed here); 1984-85 surveys with metal detectors mapped thousands of
//   bullets and cartridge cases in place; the warriors used at least 47 kinds of firearms (incl. Henry / Winchester repeaters). The dots are
//   schematic clusters at the real positions (army line on Battle Ridge / Calhoun Hill; warrior positions Henryville, Greasy Grass ridge, the
//   coulees), not the survey's points. Plaque: 1876 -> AUG. 1983 (spoken "August nineteen eighty-three").
// Voice (scene s; pauses 2.08-2.62, 4.65-4.99, 6.06-6.53, 8.01-8.32, 10.24-10.80, 15.17-15.86, 17.57-17.87, 20.51-21.02, 23.76-24.16, 27.95-28.70,
//   30.17-30.59, 33.89-34.29, 39.28-39.91, 42.85-).
// Beats: frame 0 the empty ridge close (Last Stand Hill .. Calhoun Hill), plaque 1876; "who killed Custer": a pale gold ring breathes on Last Stand
//   Hill; "nobody knows": caption; "two bullet wounds": caption TWO WOUNDS · CHEST AND HEAD; "a century later": the camera eases back; "August
//   nineteen eighty-three": plaque AUG. 1983; "a grass fire": a fire front crosses the ridge from the river side (glow + soot + haze), the
//   ground darkens behind it, warm light; "metal detectors": thin gold survey lines sweep the burnt ground; "thousands of bullets and cartridge
//   cases": tiny gold dots appear across the ridge and the coulees, cluster by cluster; "forty-seven": card AT LEAST 47 KINDS OF FIREARMS;
//   "repeating rifles": the warrior-position clusters glow red, caption; "bow-and-arrow warriors": the camera pulls back over the whole field.
{
const P = "ch8-4b";
const T_WHO = at(P, "who killed Custer"), T_MANY = at(P, "Many warriors"), T_NOB = at(P, "nobody knows"), T_TWO = at(P, "two bullet wounds"),
  T_BEST = at(P, "The best evidence"), T_CENT = at(P, "a century later"), T_AUG = at(P, "August nineteen eighty-three"), T_FIRE = at(P, "a grass fire"),
  T_BARE = at(P, "burned the battlefield bare"), T_ARCH = at(P, "Archaeologists"), T_MD = at(P, "metal detectors"), T_THOU = at(P, "thousands of bullets"),
  T_FELL = at(P, "where they had fallen"), T_WAR = at(P, "The warriors, they found"), T_47 = at(P, "forty-seven"), T_REP = at(P, "repeating rifles"),
  T_CLOSE = at(P, "at close range"), T_BOW = at(P, "bow-and-arrow");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "day" });
const LSH = [1182, 224];
camera([[0, 1230, 300, 2.3], [T_WHO, 1225, 296, 2.4, "sine.inOut"], [T_BEST, 1240, 320, 2.2, "sine.inOut"], [T_FIRE - 0.2, 1270, 380, 1.75, "power2.inOut"],
  [T_MD, 1275, 385, 1.8, "sine.inOut"], [T_47, 1280, 390, 1.85, "sine.inOut"], [T_BOW - 0.3, 1290, 400, 1.8, "sine.inOut"], [END, 1330, 480, 1.4, "power2.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const H = (k, n) => { const v = Math.sin((k * 7.13 + n) * 12.9898) * 43758.5453; return v - Math.floor(v); };
BW.dateNow("1876");
BW.date("AUG. 1983", T_AUG + 0.1); SFX("tick", T_AUG + 0.2);
// ---------------------------------------------------------------------------------------------------------------------------------
// "Even who killed Custer is legend": a pale gold ring breathes on Last Stand Hill (no label: not named here)
{ const c = document.createElementNS(NSs, "circle"); c.setAttribute("cx", LSH[0]); c.setAttribute("cy", LSH[1]); c.setAttribute("r", 12);
  Object.entries({ fill: "none", stroke: "#f3cf5a", "stroke-width": 2, opacity: 0 }).forEach(([k, v]) => c.setAttribute(k, v));
  c.style.filter = "drop-shadow(0 0 3px rgba(255,212,90,.8))"; OVL.appendChild(c);
  tl.to(c, { attr: { opacity: 0.9 }, duration: 0.4 }, T_WHO + 0.1);
  tl.fromTo(c, { attr: { r: 12 } }, { attr: { r: 24 }, duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, T_WHO + 0.1);
  tl.to(c, { attr: { opacity: 0 }, duration: 0.8 }, T_BEST); }
B.caption("NOBODY KNOWS", T_NOB + 0.02, T_TWO - 0.15);
B.caption("TWO WOUNDS &middot; CHEST AND HEAD", T_TWO + 0.05, T_BEST - 0.1);
B.caption("A CENTURY LATER", T_CENT + 0.02, T_AUG - 0.1);
// "a grass fire burned the battlefield bare": the fire front crosses from the river side (SW) to the NE; the ground darkens behind it
const T_F0 = T_FIRE + 0.1, T_F1 = T_ARCH - 0.3, DIR = [0.62, -0.78];
const CELLS = []; for (let k = 0; k < 140; k++) { const a = H(k, 1) * Math.PI * 2, r = Math.sqrt(H(k, 2)), e = 0.85 + 0.3 * H(k, 7);   // an organic burn scar round the ridge
  const u = Math.cos(a) * r * 360 * e, v = Math.sin(a) * r * 250 * e; CELLS.push([1310 + u * 0.8 + v * 0.6, 370 - u * 0.6 + v * 0.8, 0.8 + 0.6 * H(k, 5)]); }
const PR = CELLS.map((p) => p[0] * DIR[0] + p[1] * DIR[1]), P0 = Math.min(...PR), P1 = Math.max(...PR);
CELLS.forEach((p, i) => { const f = (PR[i] - P0) / (P1 - P0), t = T_F0 + f * (T_F1 - T_F0);
  const burn = GG.pin(`<div style="width:${Math.round(150 * p[2])}px;height:${Math.round(110 * p[2])}px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(52,38,24,.13) 0%,rgba(52,38,24,.08) 50%,rgba(46,32,20,0) 72%);filter:blur(6px)"></div>`, p[0], p[1], {});
  gsap.set(burn, { autoAlpha: 0 }); tl.to(burn, { autoAlpha: 1, duration: 1.2 }, t + 0.3);
  if (i % 2) return;
  const glow = GG.pin(`<div style="width:${Math.round(110 * p[2])}px;height:${Math.round(60 * p[2])}px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(255,196,90,.85) 0%,rgba(236,110,40,.55) 40%,rgba(200,70,20,0) 72%);filter:blur(4px);mix-blend-mode:screen"></div>`, p[0], p[1], {});
  gsap.set(glow, { autoAlpha: 0 }); tl.to(glow, { autoAlpha: 1, duration: 0.4 }, t); tl.to(glow, { autoAlpha: 0, duration: 1.1 }, t + 0.7); });
[[1080, 470], [1180, 360], [1290, 300], [1380, 240], [1210, 520], [1430, 380]].forEach((p, i) => { const f = (p[0] * DIR[0] + p[1] * DIR[1] - P0) / (P1 - P0);
  BW.soot(p, T_F0 + f * (T_F1 - T_F0), T_F0 + f * (T_F1 - T_F0) + 4.5, { wind: [14, -10] }); });
{ const HZ = [[1150, 420], [1260, 330], [1360, 260], [1300, 450]];
  HZ.forEach((p, i) => { const el = GG.pin(`<div style="width:260px;height:110px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(214,208,196,.5) 0%,rgba(200,194,182,.28) 45%,rgba(190,184,172,0) 72%);filter:blur(7px)"></div>`, p[0], p[1], {});
    gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 1, duration: 1.6 }, T_F0 + 0.6 + i * 0.5); tl.to(el, { left: p[0] + 60 + "px", top: p[1] - 50 + "px", duration: 8, ease: "none" }, T_F0 + 0.6);
    tl.to(el, { autoAlpha: 0, duration: 2.0 }, T_MD + 0.4 + i * 0.2); }); }
LIGHT("afternoon", T_FIRE - 0.1, 1.5); LIGHT("day", T_THOU, 2.5);
SFX("whoosh", T_FIRE + 0.2);
// "Archaeologists walked it with metal detectors": thin gold survey lines sweep the burnt ground
for (let k = 0; k < 9; k++) { const x = 1000 + k * 60, L = document.createElementNS(NSs, "path"); L.setAttribute("d", `M${x} 110 L${x + 40} 640`);
  Object.entries({ fill: "none", stroke: "#f2d98a", opacity: 0, "stroke-width": 1 }).forEach(([a, v]) => L.setAttribute(a, v)); OVL.appendChild(L);
  onCam((s) => L.setAttribute("stroke-width", (1.4 / s).toFixed(3))); const len = 533; gsap.set(L, { attr: { "stroke-dasharray": len, "stroke-dashoffset": len } });
  const t = T_MD - 0.2 + k * 0.18; tl.to(L, { opacity: 0.55, duration: 0.2 }, t); tl.to(L, { attr: { "stroke-dashoffset": 0 }, duration: 1.0, ease: "none" }, t);
  tl.to(L, { opacity: 0, duration: 0.8 }, T_THOU + 1.6); }
// "mapped thousands of bullets and cartridge cases where they had fallen": tiny gold dots, cluster by cluster
const CL = [ // [centre, spread, count, warrior position?]
  [[1182, 226], 16, 40, 0], [[1215, 252], 18, 34, 0], [[1249, 280], 16, 34, 0], [[1295, 330], 18, 40, 0], [[1270, 305], 12, 18, 0],   // the army line (Battle Ridge .. Calhoun Hill)
  [[1335, 382], 22, 48, 1], [[1225, 410], 26, 46, 1], [[1262, 385], 18, 26, 1], [[1142, 310], 18, 26, 1], [[1165, 182], 18, 22, 1],     // warrior positions
  [[1350, 470], 34, 24, 1], [[1306, 560], 30, 18, 1], [[1536, 457], 30, 26, 0], [[1420, 300], 36, 16, 1]];
const WGR = [];
CL.forEach(([c, sp, n, w], ci) => { const g = document.createElementNS(NSs, "g"); g.setAttribute("opacity", 0); OVL.appendChild(g); if (w) WGR.push(g);
  for (let k = 0; k < n; k++) { const a = H(ci * 97 + k, 3) * Math.PI * 2, r = sp * Math.sqrt(H(ci * 97 + k, 4)), d = document.createElementNS(NSs, "circle");
    d.setAttribute("cx", (c[0] + Math.cos(a) * r).toFixed(1)); d.setAttribute("cy", (c[1] + Math.sin(a) * r * 0.8).toFixed(1)); d.setAttribute("r", 1.3);
    d.setAttribute("fill", "#ffd76a"); g.appendChild(d); }
  g.style.filter = "drop-shadow(0 0 1.5px rgba(255,214,110,.95))";
  const t = T_THOU + (ci / CL.length) * (T_WAR - T_THOU - 0.3); tl.to(g, { attr: { opacity: 1 }, duration: 0.35 }, t); });
SFX("tick", T_THOU + 0.1);
// "at least forty-seven different kinds of firearms": the card
{ const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:70px;letter-spacing:0.05em;color:#f7f3ea;white-space:nowrap">AT LEAST 47 KINDS OF FIREARMS</div>`, "", 860, T_47 + 0.05, T_REP - 0.2);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; SFX("hit", T_47 + 0.1); }
// "including fast-firing repeating rifles that counted for a lot at close range": the warrior-position clusters glow red
WGR.forEach((g, i) => { tl.to(g, { attr: { opacity: 1 }, duration: 0.01 }, T_REP); const ds = [...g.children];
  tl.to(ds, { attr: { fill: "#ff6a4a" }, duration: 0.4 }, T_REP + 0.05 + i * 0.05); tl.to(ds, { attr: { r: 2.0 }, duration: 0.4, yoyo: true, repeat: 1 }, T_CLOSE + i * 0.05); });
B.caption("REPEATING RIFLES", T_REP + 0.05, T_BOW - 0.2);
SFX("tick", T_REP + 0.1);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26, 30, 34, 38, 42], { show: true });
}
