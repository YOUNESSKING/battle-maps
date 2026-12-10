// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later (pattern kept; this scene
// fires single pistol shots only, each on its own frame).
{ const _mv = BW.musketVolley; BW.musketVolley = (pts, t0, span, n, o = {}) => { const f0 = Math.round(t0 * 30) / 30 + 0.001;
    BW.musketShot(pts[0], f0, o.aim ? { aim: o.aim(pts[0][0], pts[0][1]) } : {}); return _mv(pts, f0 + 2 / 30, span, Math.max(1, n - 1), o); }; }
// M1C (m1-4), Custer #23, MOVE 1 THE COUNTERCHARGE: Custer leads the 7th Michigan into the 1st Virginia; the fight at the fence. Style W borrow
// look (lock v2 = r22). Build (from custer/): python3 kit/build_scene.py m1c gettys m1-4 m1-4 --borrow
// FACTS (FACT_NOTES): the 1st Virginia charge; Custer led the 7th Michigan himself, "Come on, you Wolverines!" [V]; stopped at a fence, sabres
//   and pistols across the rails, both sides fell back [S].
// m1-4 (close, s 3.0; continues m1b's last frame): the red 1st Virginia box coming on south of the barn, the pulled-back blue line, the barn boxes.
//   "Custer rode to the front of the 7th Michigan": the blue 7th Michigan box drops in south of the line + Custer's banner; "drew his sword": the
//   banner pulses; "Come on, you Wolverines!": the quote card on the words, the 7th charges north (dust); "crashed into the Virginians at a fence
//   line": both boxes hit + the fence (ink trace); "sabres and pistols": single pistol flashes along the contact (in the voice pauses only);
//   "Both sides were driven back": both recoil; "empty again": the light on the empty field between them.
// Voice pauses (scene s): 3.03-3.46, 5.80-6.23 (before "Come on"), 7.29-7.91, 10.79-11.23 (after "fence line,"), 14.43-15.07 (after "pistols."), 16.72-17.06, 19.26-.
{
const P = "m1-4";
const T_CUS = at(P, "Custer rode to the front"), T_7TH = at(P, "7th Michigan"), T_SWORD = at(P, "drew his sword"), T_COME = at(P, "Come on, you Wolverines"),
  T_CRASH = at(P, "The regiment crashed"), T_FENCE = at(P, "at a fence line"), T_SAB = at(P, "sabres and pistols"), T_BOTH = at(P, "Both sides were driven back"),
  T_EMPTY = at(P, "empty again");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.2 });
camera([[0, 1796, 640, 2.95], [T_COME, 1836, 700, 3.0, "power2.inOut"], [T_CRASH + 0.6, 1842, 690, 3.25, "power2.inOut"], [T_BOTH, 1842, 688, 3.25], [END, 1838, 680, 3.0, "power2.inOut"]]);
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAG0 = (id) => { const tg = B.units[id].el.querySelector(".tag"); if (!tg) return; tl.getTweensOf(tg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(tg, { autoAlpha: 1 }); };   // cut continuity: a tag the previous scene ends with is up at frame 0 (no 0.3 s blink)
BW.dateNow("JULY 1863");
BW.time(0, { hands: "13:00", header: "JULY 1863" });
{ const pc = BW.O.root.querySelector(".pclock"); let w = BW.O.root.querySelector(".hh"); while (w.parentElement !== pc.parentElement) w = w.parentElement;
  [pc, w].forEach((el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }); }   // cut continuity (audit): the watch is up at frame 0
const ARMIES = [{ name: "Union", sub: "Gregg + Custer", color: "#2c57b7" }, { name: "Confederates", sub: "Stuart's cavalry", color: "#bc2528" }];
BW.legend(0, T_COME - 0.3, ARMIES);
{ const lg = BW.O.root.querySelector(".legend"); tl.getTweensOf(lg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(lg, { autoAlpha: 1, y: 0 }); }   // cut continuity (audit): THE ARMIES up at frame 0
 BW.legend(T_CRASH + 2.3, END + 1, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (m1b's end): the barn boxes, the 1st Virginia coming on, the pulled-back blue line, the batteries
[["r1", [1744, 608]], ["r2", [1788, 620]], ["r3", [1832, 610]]].forEach(([id, p], i) => { UNIT(id, "british", p, "cavalry", { ech: "II" }); B.move(id, 0.5 + i * 0.4, 4, p[0] + 3, p[1] - 4); });
[["b1", [1756, 718]], ["b2", [1804, 726]], ["b3", [1852, 736]]].forEach(([id, p], i) => { UNIT(id, "allies", p, "cavalry", { ech: "II", ...(id === "b2" ? { name: "5TH MICHIGAN", nameAt: 0 } : {}) }); B.move(id, 0.4 + i * 0.3, 4, p[0] - 2, p[1] + 3); });
TAG0("b2"); tl.to(B.units.b2.el.querySelector(".tag"), { autoAlpha: 0, duration: 0.4 }, 0.6);   // m1b ends with the 5TH MICHIGAN tag up (cut continuity)
UNIT("gb", "allies", [1912, 768], "artillery", { ech: "" });
// m1b ends with Custer's banner on b3 (cut continuity): it stays until he rides to the 7th Michigan
const CUS0 = BANNER("custer", "George A. Custer", "us", "b3", 0, { side: "se", until: T_CUS + 0.1 });
UNIT("gr", "british", [1846, 530], "artillery", { ech: "" });
const VA0 = [1840, 662], VAF = [1866, 670], M70 = [1842, 806], M7F = [1862, 702];   // audit: the clash east of the blue line (banner + tags no longer pile up on b2 / the Virginians)
UNIT("va", "british", VA0, "cavalry", { ech: "II", name: "1ST VIRGINIA", nameAt: 0 }); TAG0("va");   // full r1: camera frame 0 = m1b's last frame (was 1830,690)
march("va", [VA0, VAF], 0.1, T_CRASH - 0.1, { dustSize: 22, dustOp: 0.4, trail: false });
// "Custer rode to the front of the 7th Michigan": the box drops in south of the line, his banner on it; "drew his sword": it pulses
UNIT("m7", "allies", M70, "cavalry", { ech: "II", t: T_CUS + 0.1, name: "7TH MICHIGAN", nameAt: T_7TH + 0.05 });
const CUS = BANNER("custer", "George A. Custer", "us", "m7", T_CUS + 0.15, { side: "nw" });   // audit: "sw" put the banner over the 5th line box (b2) during the charge
PULSE(CUS.firstElementChild, T_SWORD + 0.15, 1.22);
// "Come on, you Wolverines!": the quote card on the words (THE ARMIES steps out), the 7th charges north with dust
quote("&ldquo;COME ON, YOU WOLVERINES!&rdquo;", "CUSTER, AT THE HEAD OF THE 7TH MICHIGAN", T_COME + 0.25, T_CRASH + 1.9, { col: "#1f4fc4", size: 52, top: 800, mw: 1200 });
march("m7", [M70, [1832, 770], [1828, 736], M7F], T_COME + 0.2, T_CRASH - T_COME + 0.1, { dustSize: 26, dustOp: 0.5, trail: false });
// "crashed into the Virginians at a fence line": both boxes hit; the fence line between them (ink)
const TC = T_CRASH + 0.35;   // the boxes meet as "crashed" is spoken
BW.hit("va", TC, { from: M7F, at: VAF, loss: 0.1, marks: 2, until: END });
BW.hit("m7", TC + 0.08, { from: VAF, at: M7F, loss: 0.08, marks: 1, until: END });
K.shake(TC, 3, 0.25);
{ const pts = []; for (let x = 1826; x <= 1910; x += 8) pts.push([x, 684 + (x - 1826) * 0.05]); inkTrace(pts, T_FENCE + 0.1, T_FENCE + 3.3, 2.4).setAttribute("stroke", "#efe3c8"); }
// "sabres and pistols": single pistol flashes along the contact, in the voice pauses only (each on its own frame, >= 3 frames apart)
// full r1 gate fix (film frames 5830 / 5945): the shots under Custer's banner failed (its gold bar lights up on the frame before a shot within
// 90 px); every shot now sits > 90 screen px east of the banner and > 90 px from the shot before it, each on a frame start, >= 6 frames apart
const PS = [[1888, 694, 10.83], [1918, 680, 11.03], [1900, 686, 14.47], [1926, 706, 14.67], [1890, 690, 14.87]];
PS.forEach(([x, y, t], i) => BW.musketShot([x, y], Math.round(t * 30) / 30 + 0.001, { aim: i % 2 ? [x - 6, y + 18] : [x + 4, y - 18] }));
// "Both sides were driven back": the 7th recoils south, the Virginians north toward the barn
march("m7", [M7F, [1834, 722], [1826, 742], [1830, 778]], T_BOTH + 0.2, 2.4, { dustSize: 22, dustOp: 0.4, trail: false });
march("va", [VAF, [1872, 640], [1874, 606]], T_BOTH + 0.35, 2.4, { dustSize: 22, dustOp: 0.4, trail: false });
// "empty again": the light on the empty field between them
focus([1866, 686], 80, T_EMPTY + 0.05, END + 0.5);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18], { show: true });
// ---------------------------------------------------------------------------------------------------------------------------------
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 3.2, wind: [30, -30] }) });
}
