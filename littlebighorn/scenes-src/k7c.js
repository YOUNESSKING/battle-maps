// K7C (ch7-6), Battle 27 "After the Little Bighorn", CHAPTER 7 THE MEDICINE LINE: Sitting Bull killed at his cabin (15 Dec 1890); Wounded Knee
// (29 Dec 1890), two sentences only, restrained; then the turn to the battle over memory. Style W borrow look (LOCK v2 = r22), content only.
// NO shots, NO gunfire, no smoke preset (BW.gl not called). Fix full r2 (critic A 13): the police marks in the blue side colour (THE ARMIES). Fix full r1 (critic A 3): units at both places, the camera keeps moving.
// Build (from littlebighorn/): python3 kit/build_scene.py k7c plains ch7-6 ch7-6 --borrow
// Map `plains` (z7). Map px (kit/PLACES.md): Standing Rock 1747,747; Sitting Bull's cabin on the Grand River (45.68N 100.85W, LYT, LOW);
//   Wounded Knee 1590,1124; the Little Bighorn 1129,815. Painted towns (Bismarck 1733,652) kept clear of the marks and labels.
// FACTS (FACT_NOTES part2 + FACTCHECK_A ch7-6): 15 Dec 1890 Indian police (Lakota agency police) came at dawn to arrest him at his cabin on the
//   Grand River; he was shot and killed in the struggle. 29 Dec 1890 Wounded Knee Creek: soldiers of the 7th Cavalry killed at least 250 Lakota
//   (the script's figure), about half women and children. The ledger shows ONLY what is spoken (no day on the plaque for Wounded Knee).
//   The police = small blue-grey marks (agency police, not Army boxes), no shots shown; Wounded Knee = Big Foot's camp (red lodge marks) and a ring
//   of 7th Cavalry boxes arriving round it (kept ~45 px clear of the lodges), no gunfire: the lodges fade on "killed".
// Voice (faster-whisper small.en on voice_owner.wav, scene s): "Standing Rock" 0.74 | "farmed" 1.76 | "fifteenth of December" 3.14 | "Indian police"
//   5.6 | "his cabin" 6.74 | "at dawn" 7.16 | "arrest him" 8.02 | "in the struggle" 9.2 | "shot and killed" 10.16 | "Two weeks later" 11.86 |
//   "Wounded Knee Creek" 13.02 | "soldiers of the Seventh Cavalry" 14.66 | "Custer's old regiment" 16.84 | "killed at least" 18.3 | "two hundred and
//   fifty" 18.98 | "about half" 21.22 | "a story of its own" 23.66 | "But while the Lakota" 25.86 | "back east" 28.0 | "never fought with guns" 31.42 |
//   "how Custer would be remembered" 34.22 (ends 35.8).
// Beats: frame 0 over Standing Rock, plaque 1885; "Standing Rock": label + slow ring; "farmed": the cabin mark + small field plots by the Grand
//   River; "fifteenth of December": plaque 15 DEC. 1890, a pre-dawn dusk; "Indian police": five blue-grey marks ride from the agency; "his cabin":
//   tag SITTING BULL on his mark; "at dawn": the morning light; "in the struggle": the police close in (restrained); "shot and killed": his mark
//   and the cabin fade (no flash, no shake); "Two weeks later": plaque DEC. 1890, the camera glides south; "Wounded Knee Creek": label + Big
//   Foot's camp (red lodges); "soldiers of the Seventh Cavalry": blue boxes arrive round it + caption; "killed at least two hundred and fifty":
//   the lodges fade, the ledger, row 2 on "about half"; "a story of its own": the ledger leaves, the light closes; "But while": the boxes go;
//   "back east": the camera moves gently east and wide (toward the map's east edge, the way to the States), a gold line runs east from the
//   Little Bighorn; "never fought with guns": caption; "how Custer would be remembered": a pale gold ring on the Little Bighorn.
{
const P = "ch7-6";
const _p = [at(P, "Standing Rock"), at(P, "and farmed"), at(P, "fifteenth of December"), at(P, "Indian police"), at(P, "his cabin"), at(P, "at dawn"),
  at(P, "in the struggle"), at(P, "shot and killed"), at(P, "Two weeks later"), at(P, "Wounded Knee Creek"), at(P, "Seventh Cavalry"), at(P, "two hundred and fifty"),
  at(P, "about half of them"), at(P, "a story of its own"), at(P, "But while the Lakota"), at(P, "back east"), at(P, "never fought with guns"), at(P, "how Custer would be remembered")];
const T_SR = 0.74, T_FARM = 1.76, T_15 = 3.14, T_POL = 5.6, T_CAB = 6.74, T_DAWN = 7.16, T_STR = 9.2, T_KILL = 10.16, T_2W = 11.86, T_WK = 13.02,
  T_7C = 14.66, T_REG = 16.84, T_KLD = 18.3, T_250 = 18.98, T_HALF = 21.22, T_OWN = 23.66, T_BUT = 25.86, T_EAST = 28.0, T_GUNS = 31.42, T_REM = 34.22;
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "day" });
const SR = [1747, 747], CAB = LYT(45.68, -100.85), WK = [1590, 1124], LBH = [1129, 815];
camera([[0, 1745, 790, 2.0], [T_FARM, 1738, 798, 2.15, "sine.inOut"], [T_POL, 1728, 790, 2.3, "sine.inOut"], [T_DAWN + 0.4, CAB[0] + 8, CAB[1] - 6, 2.9, "power2.inOut"],
  [T_KILL + 0.8, CAB[0] + 4, CAB[1] - 2, 3.05, "sine.inOut"], [T_WK + 0.4, 1598, 1104, 2.6, "power2.inOut"], [T_KLD, 1594, 1110, 2.75, "sine.inOut"],
  [T_OWN + 0.4, 1592, 1112, 2.85, "sine.inOut"], [T_EAST + 0.2, 1640, 1060, 2.2, "sine.inOut"], [T_GUNS + 0.6, 1880, 900, 1.12, "power1.inOut"],
  [END, 1920, 880, 1.06, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const RING = (p, r, t, until, col = "#e9c46a") => { const el = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;border:3px solid ${col};box-shadow:0 0 10px ${col}"></div></div>`, p[0], p[1], {});
  pinS(el); gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0, scale: 1.5 }, { autoAlpha: 0.9, scale: 1, duration: 0.6, ease: "power2.out", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.8 }, until); return el; };
// small marks (screen size constant) moved by transform from their own point
const MK = (col, p, t, sz = 13, round = true) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:${-sz / 2}px;top:${-sz / 2}px;width:${sz}px;height:${sz}px;border-radius:${round ? "50%" : "2px"};background:${col};border:2px solid #f3e6c8;box-shadow:0 1px 3px rgba(0,0,0,.6)"></div></div>`, p[0], p[1], {}));
  el.__p = p; gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 1, duration: 0.4 }, t); return el; };
const MV = (el, pts, t, dur, ease = "sine.inOut") => pts.forEach((p, k) => tl.to(el, { x: p[0] - el.__p[0], y: p[1] - el.__p[1], duration: dur / pts.length, ease }, t + k * dur / pts.length));
BW.dateNow("1885");
BW.date("15 DEC. 1890", T_15 + 0.1); SFX("tick", T_15 + 0.2);
BW.date("DEC. 1890", T_2W + 0.1); SFX("tick", T_2W + 0.2);
// ---------------------------------------------------------------------------------------------------------------------------------
// "He went home to Standing Rock": label + a slow ring on the agency
PLACE_LABEL("Standing Rock", SR, T_SR + 0.05, { size: 28, dy: -40 });
{ const R = RING(SR, 22, T_SR + 0.05, T_15 + 0.6); tl.to(R.firstElementChild, { scale: 1.25, opacity: 0.4, duration: 0.8, yoyo: true, repeat: 1, ease: "sine.inOut" }, T_SR + 0.7); }
// "and farmed": the cabin mark on the Grand River + small field plots beside it; his mark at the door
const CM = pinS(GG.pin(`<svg width="40" height="36" viewBox="-11 -12 22 20" style="overflow:visible;filter:drop-shadow(0 2px 3px rgba(0,0,0,.6))"><path d="M-8 6 L-8 -3 L0 -10 L8 -3 L8 6 Z" fill="#2a2119" stroke="#e8dcc0" stroke-width="1.6" stroke-linejoin="round"/></svg>`, CAB[0], CAB[1], {}));
gsap.set(CM, { autoAlpha: 0 }); tl.to(CM, { autoAlpha: 1, duration: 0.5 }, T_FARM + 0.05);
const FLD = GG.pin(`<svg width="26" height="16" viewBox="-13 -8 26 16" style="display:block;overflow:visible">${[[-12, -2, 9, 6], [-2, 1, 8, 6], [5, -6, 7, 5]].map(([x, y, w, h]) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#b8a46a" opacity=".75" stroke="#5a4a2c" stroke-width=".5"/>${[1, 2, 3].map((k) => `<line x1="${x}" y1="${y + h * k / 4}" x2="${x + w}" y2="${y + h * k / 4}" stroke="#6e5c34" stroke-width=".3"/>`).join("")}`).join("")}</svg>`, CAB[0] - 4, CAB[1] + 9, {});
gsap.set(FLD, { autoAlpha: 0 }); tl.to(FLD, { autoAlpha: 1, duration: 0.6 }, T_FARM + 0.4);
const SB = MK("#bc2528", [CAB[0] + 9, CAB[1] + 1], T_FARM + 0.3, 16);
// "On the fifteenth of December": a pre-dawn dusk over the river
LIGHT("dusk", T_15 + 0.3, 1.6, 0.6);
// "Indian police came to his cabin at dawn to arrest him": five blue-grey marks ride from the agency to the cabin (no shots)
const PO = [[-26, -16], [-18, -26], [-6, -28], [6, -26], [14, -18]].map(([dx, dy], i) => { const s = [SR[0] - 4 + i * 4, SR[1] + 10 + (i % 2) * 6], e = [CAB[0] + dx * 0.55 + 4, CAB[1] + dy * 0.55 + 2];
  const el = MK("#2c57b7", s, T_POL + 0.05 + i * 0.1, 15, false); MV(el, [[(s[0] + e[0]) / 2 + 6, (s[1] + e[1]) / 2], e], T_POL + 0.2 + i * 0.1, T_DAWN + 0.9 - T_POL); el.__e = e; return el; });
BW.legend(T_POL + 0.5, T_KLD - 0.3, [{ name: "Agency police · US Army", sub: "Standing Rock · the 7th Cavalry", color: "#2c57b7" }, { name: "Lakota", sub: "Sitting Bull · Big Foot's band", color: "#bc2528" }]);
{ const TG = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:14px;top:-12px;white-space:nowrap;font-family:Oswald;font-weight:700;font-size:18px;letter-spacing:.12em;color:#f7f3ea;background:#9e1f1a;padding:2px 10px;border:1.5px solid #f3e6c8;box-shadow:0 2px 6px rgba(0,0,0,.5)">SITTING BULL</div></div>`, CAB[0] + 9, CAB[1] + 1, {}));
  gsap.set(TG, { autoAlpha: 0 }); tl.to(TG, { autoAlpha: 1, duration: 0.3 }, T_CAB + 0.1); tl.to(TG, { autoAlpha: 0, duration: 0.6 }, T_KILL + 1.2); }
LIGHT("morning", T_DAWN, 1.8, 0.5);
focus(CAB, 70, T_DAWN + 0.4, T_2W + 0.3);
// "and in the struggle": the police close in (restrained: a small jostle, no flash)
PO.forEach((el, i) => { const e = el.__e; MV(el, [[e[0] + (CAB[0] + 9 - e[0]) * 0.35, e[1] + (CAB[1] + 1 - e[1]) * 0.35]], T_STR + 0.05 + i * 0.05, 0.8); });
tl.to(SB.firstElementChild, { keyframes: [0, 1, 2, 3, 4, 5].map((k) => ({ x: k % 2 ? 2 : -2, duration: 0.1 })) }, T_STR + 0.3);
// "he was shot and killed": his mark and the cabin fade (no flash, no shake)
tl.to(SB, { autoAlpha: 0, duration: 1.4, ease: "sine.inOut" }, T_KILL + 0.4);
tl.to([CM, FLD], { autoAlpha: 0.35, duration: 1.6, ease: "sine.inOut" }, T_KILL + 0.6);
PO.forEach((el, i) => tl.to(el, { autoAlpha: 0, duration: 0.8 }, T_2W + 0.2 + i * 0.05));
tl.to([CM, FLD], { autoAlpha: 0, duration: 0.8 }, T_2W + 0.6);
LIGHT("day", T_2W, 2.0);
// "Two weeks later, at Wounded Knee Creek": the camera glides south; label; Big Foot's camp (red lodge marks)
PLACE_LABEL("Wounded Knee Creek", WK, T_WK + 0.1, { size: 28, dy: 220 });
const LODGES = []; for (let k = 0; k < 13; k++) { const a = k * 2.39996, r = 3 + 3.2 * Math.sqrt(k); LODGES.push([WK[0] + Math.cos(a) * r * 1.25, WK[1] + Math.sin(a) * r * 0.9]); }
const LEL = LODGES.map(([x, y], i) => { const el = GG.pin(`<svg width="10" height="11" viewBox="-5 -9 10 11" style="display:block;overflow:visible"><path d="M0 -8 L4.6 1.6 L-4.6 1.6 Z" fill="#c23a32" stroke="#f1e6cc" stroke-width="0.9" stroke-linejoin="round"/><path d="M-1.4 -10 L0 -8 L1.4 -10" stroke="#3a2a18" stroke-width=".6" fill="none"/></svg>`, x, y, {});
  gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 1, duration: 0.4 }, T_WK + 0.2 + i * 0.05); return el; });
// "soldiers of the Seventh Cavalry, Custer's old regiment": blue cavalry boxes arrive round the camp from the north and east (no shots)
const RINGB = [[-1, -1], [1, -1.05], [1.55, 0.1], [1.0, 1.05], [-1.05, 1.0], [-1.6, 0.05]].map(([u, v]) => [WK[0] + u * 40, WK[1] + v * 36]);
RINGB.forEach((p, i) => { const s = [WK[0] + (p[0] - WK[0]) * 1.8 + 16, WK[1] + (p[1] - WK[1]) * 1.7 - 14];  /* radially outward: they close in from outside, never across the camp */ UNIT(`c${i}`, "allies", s, "cavalry", { ech: "", t: T_7C + 0.05 + i * 0.12 });
  march(`c${i}`, [s, p], T_7C + 0.2 + i * 0.12, 2.2, { trail: false, dustSize: 12, dustOp: 0.35 }); });
B.caption("THE 7TH CAVALRY &middot; CUSTER'S OLD REGIMENT", T_REG + 0.02, T_KLD - 0.15);
// "killed at least two hundred and fifty Lakota, about half of them women and children": the lodges fade (restrained), the ledger
LEL.forEach((el, i) => tl.to(el, { autoAlpha: 0.12, duration: 1.6, ease: "sine.inOut" }, T_KLD + 0.3 + i * 0.12));
BW.O.ledger.show(T_KLD + 0.05, { title: "WOUNDED KNEE", sub: "DECEMBER 1890" });
BW.rowParts("red", [["at least 250 Lakota killed", T_250 + 0.05]]);
BW.rowParts("red", [["about half women and children", T_HALF + 0.05]]);
BW.O.ledger.hide(T_BUT - 0.3);
// "That is a story of its own.": the light closes on the creek; then the boxes and the camp go
focus(WK, 70, T_OWN - 0.1, T_BUT + 1.2);
hideU(RINGB.map((_, i) => `c${i}`), T_BUT + 0.2);
LEL.forEach((el) => tl.to(el, { autoAlpha: 0, duration: 0.8 }, T_BUT + 0.6));
// "back east": the camera moves gently east and wide; a thin gold line runs east from the Little Bighorn to the map's east edge
{ const G = document.createElementNS(NSs, "path"); G.setAttribute("d", `M${LBH[0]} ${LBH[1]} C 1700 700, 2300 700, 2860 780`);
  Object.entries({ fill: "none", stroke: "#f2d98a", "stroke-linecap": "round", opacity: 0, "stroke-width": 2 }).forEach(([k, v]) => G.setAttribute(k, v));
  G.style.filter = "drop-shadow(0 0 3px rgba(255,214,120,.9))"; OVL.appendChild(G); onCam((s) => G.setAttribute("stroke-width", (3.0 / s).toFixed(3)));
  const L = G.getTotalLength(); gsap.set(G, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(G, { opacity: 0.9, duration: 0.2 }, T_EAST + 0.05); tl.to(G, { attr: { "stroke-dashoffset": 0 }, duration: 3.0, ease: "power1.inOut" }, T_EAST + 0.05);
  tl.to(G, { opacity: 0.4, duration: 1.0 }, T_GUNS + 1.0); SFX("whoosh", T_EAST + 0.05); }
B.caption("A BATTLE NEVER FOUGHT WITH GUNS", T_GUNS + 0.05, T_REM - 0.1);
// "the battle over how Custer would be remembered": a pale gold ring on the Little Bighorn
{ const R = RING(LBH, 26, T_REM + 0.1, END + 1, "#f3cf5a"); tl.to(R.firstElementChild, { scale: 1.3, opacity: 0.5, duration: 0.8, yoyo: true, repeat: 1, ease: "sine.inOut" }, T_REM + 0.7); }
SFX("tick", T_REM + 0.15);
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35], { show: true });
}
