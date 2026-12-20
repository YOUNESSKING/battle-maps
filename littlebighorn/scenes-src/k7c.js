// K7C (ch7-6), Battle 27 "After the Little Bighorn", CHAPTER 7 THE MEDICINE LINE: Sitting Bull killed at his cabin (15 Dec 1890); Wounded Knee
// (29 Dec 1890), two sentences only, restrained; then the turn to the battle over memory. Style W borrow look (LOCK v2 = r22), content only.
// NO units, NO shots, no smoke preset (BW.gl not called).
// Build (from littlebighorn/): python3 kit/build_scene.py k7c plains ch7-6 ch7-6 --borrow
// Map `plains` (z7). Map px (kit/PLACES.md): Standing Rock 1747,747; Sitting Bull's cabin on the Grand River (45.68N 100.85W, LYT, LOW);
//   Wounded Knee 1590,1124; the Little Bighorn 1129,815. Painted towns (Bismarck 1733,652) kept clear of the labels.
// FACTS (FACT_NOTES part2 + FACTCHECK_A ch7-6): 15 Dec 1890 Indian police (Lakota agency police) came at dawn to arrest him at his cabin on the
//   Grand River; he was shot and killed in the struggle. 29 Dec 1890 Wounded Knee Creek: soldiers of the 7th Cavalry killed at least 250 Lakota
//   (the script's figure), about half women and children. The ledger shows ONLY what is spoken (no "25 soldiers": not said in the narration; no
//   day on the plaque for Wounded Knee: "two weeks later").
// Voice (scene s; pauses 2.33-2.92, 5.14-5.52, 8.63-9.12, 11.26-11.94, 14.09-14.46, 16.43-16.72, 18.00-18.44, 20.80-21.22, 23.23-23.72, 25.27-25.93,
//   28.95-29.31, 32.99-33.50, 35.84-).
// Beats: frame 0 the camera over Standing Rock, plaque 1885 (as ch7-5); "Standing Rock": label + a slow pulse ring; "and farmed": a single dark
//   cabin mark on the Grand River; "fifteenth of December": plaque 15 DEC. 1890; "at dawn": the morning light; "his cabin": the focus narrows on the
//   mark; "shot and killed": the mark fades (no flash, no shake); "Two weeks later, at Wounded Knee Creek": the camera glides south, label; "two
//   hundred and fifty": the ledger WOUNDED KNEE / DEC. 1890 (row at least 250 Lakota killed), "about half of them women and children": row 2;
//   "That is a story of its own": the ledger leaves, the light closes; "back east": the camera pulls back and drifts east; "how Custer would be
//   remembered": a pale gold ring on the Little Bighorn.
{
const P = "ch7-6";
const T_SR = at(P, "Standing Rock"), T_FARM = at(P, "and farmed"), T_15 = at(P, "fifteenth of December"), T_POL = at(P, "Indian police"),
  T_CAB = at(P, "his cabin"), T_DAWN = at(P, "at dawn"), T_STR = at(P, "in the struggle"), T_KILL = at(P, "shot and killed"), T_2W = at(P, "Two weeks later"),
  T_WK = at(P, "Wounded Knee Creek"), T_7C = at(P, "Seventh Cavalry"), T_250 = at(P, "two hundred and fifty"), T_HALF = at(P, "about half of them"),
  T_OWN = at(P, "a story of its own"), T_BUT = at(P, "But while the Lakota"), T_EAST = at(P, "back east"), T_GUNS = at(P, "never fought with guns"),
  T_REM = at(P, "how Custer would be remembered");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "day" });
const SR = [1747, 747], CAB = LYT(45.68, -100.85), WK = [1590, 1124], LBH = [1129, 815];
camera([[0, 1745, 790, 2.0], [T_FARM, 1735, 800, 2.1, "sine.inOut"], [T_CAB, 1715, 812, 2.5, "sine.inOut"], [T_KILL + 0.8, 1712, 815, 2.55, "sine.inOut"],
  [T_WK + 0.6, 1600, 1090, 2.2, "power2.inOut"], [T_OWN, 1598, 1092, 2.25, "sine.inOut"], [T_EAST + 0.6, 1520, 900, 1.1, "power2.inOut"],
  [T_REM, 1560, 880, 1.05, "sine.inOut"], [END, 1600, 870, 1.02, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const RING = (p, r, t, until, col = "#e9c46a") => { const el = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;border:3px solid ${col};box-shadow:0 0 10px ${col}"></div></div>`, p[0], p[1], {});
  pinS(el); gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0, scale: 1.5 }, { autoAlpha: 0.9, scale: 1, duration: 0.6, ease: "power2.out", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.8 }, until); return el; };
BW.dateNow("1885");
BW.date("15 DEC. 1890", T_15 + 0.1); SFX("tick", T_15 + 0.2);
BW.date("DEC. 1890", T_2W + 0.1);
// ---------------------------------------------------------------------------------------------------------------------------------
// "He went home to Standing Rock": label + a slow ring
PLACE_LABEL("Standing Rock", SR, T_SR + 0.1, { size: 28, dy: -40 });
{ const R = RING(SR, 24, T_SR + 0.05, T_15); tl.to(R.firstElementChild, { scale: 1.25, opacity: 0.4, duration: 0.8, yoyo: true, repeat: 2, ease: "sine.inOut" }, T_SR + 0.7); }
// "and farmed": a single dark cabin mark on the Grand River
const CM = pinS(GG.pin(`<svg width="40" height="36" viewBox="-11 -12 22 20" style="overflow:visible;filter:drop-shadow(0 2px 3px rgba(0,0,0,.6))"><path d="M-8 6 L-8 -3 L0 -10 L8 -3 L8 6 Z" fill="#2a2119" stroke="#e8dcc0" stroke-width="1.6" stroke-linejoin="round"/></svg>`, CAB[0], CAB[1], {}));
gsap.set(CM, { autoAlpha: 0 }); tl.to(CM, { autoAlpha: 1, duration: 0.6 }, T_FARM + 0.1);
PLACE_LABEL("Grand River", [CAB[0] - 10, CAB[1]], T_FARM + 0.4, { size: 22, dy: 30 });
// "Indian police came to his cabin at dawn": the morning light, the focus narrows on the mark; "shot and killed": the mark fades (restrained)
LIGHT("morning", T_DAWN - 0.2, 1.6);
focus(CAB, 40, T_CAB, T_2W + 0.4);
tl.to(CM, { autoAlpha: 0, duration: 1.6, ease: "sine.inOut" }, T_KILL + 0.3);
LIGHT("day", T_2W, 2.0);
// "Two weeks later, at Wounded Knee Creek": the camera glides south, label
PLACE_LABEL("Wounded Knee Creek", WK, T_WK + 0.1, { size: 28, dy: -44 });
{ const R = RING(WK, 18, T_WK + 0.1, T_OWN + 0.3, "#d9d2c0"); }
B.caption("THE 7TH CAVALRY &middot; CUSTER'S OLD REGIMENT", T_7C + 0.02, T_250 - 0.15);
// "killed at least two hundred and fifty Lakota, about half of them women and children": the ledger (only the spoken numbers)
BW.O.ledger.show(T_250 - 0.05, { title: "WOUNDED KNEE", sub: "DECEMBER 1890" });
BW.rowParts("red", [["at least 250 Lakota killed", T_250 + 0.05]]);
BW.rowParts("red", [["about half women and children", T_HALF + 0.05]]);
BW.O.ledger.hide(T_BUT - 0.2);
// "That is a story of its own.": the light closes on the creek
focus(WK, 60, T_OWN - 0.1, T_EAST + 0.3);
// "But while the Lakota were losing everything, back east, somebody else was winning a battle": the camera pulls back east
B.caption("A BATTLE NEVER FOUGHT WITH GUNS", T_GUNS + 0.02, T_REM - 0.1);
// "back east": a thin gold line runs east from the Little Bighorn to the map's east edge
{ const G = document.createElementNS(NSs, "path"); G.setAttribute("d", `M${LBH[0]} ${LBH[1]} C 1700 700, 2300 700, 2860 780`);
  Object.entries({ fill: "none", stroke: "#f2d98a", "stroke-linecap": "round", opacity: 0, "stroke-width": 2 }).forEach(([k, v]) => G.setAttribute(k, v));
  G.style.filter = "drop-shadow(0 0 3px rgba(255,214,120,.9))"; OVL.appendChild(G); onCam((s) => G.setAttribute("stroke-width", (3.0 / s).toFixed(3)));
  const L = G.getTotalLength(); gsap.set(G, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(G, { opacity: 0.9, duration: 0.2 }, T_EAST - 0.1); tl.to(G, { attr: { "stroke-dashoffset": 0 }, duration: 2.4, ease: "power1.inOut" }, T_EAST - 0.1);
  tl.to(G, { opacity: 0.35, duration: 1.0 }, T_GUNS + 0.5); SFX("whoosh", T_EAST); }
// "the battle over how Custer would be remembered": a pale gold ring on the Little Bighorn
{ const R = RING(LBH, 26, T_REM + 0.1, END + 1, "#f3cf5a"); tl.to(R.firstElementChild, { scale: 1.3, opacity: 0.5, duration: 0.9, yoyo: true, repeat: 1, ease: "sine.inOut" }, T_REM + 0.8); }
SFX("tick", T_REM + 0.15);
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35], { show: true });
}
