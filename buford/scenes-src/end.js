// END (end), John Buford #28: the recap (THE BUFORD METHOD rows return) and the final question. Style W borrow look (LOCK v2 = r22), content only.
// No gunfire (no smoke preset). Build (from buford/): python3 kit/build_scene.py end gettys end end --borrow
// Model: Stuart #25 end.js (method card rows on their words, BW.O.engage.final, a clean map at the very end for the end screen). Map `gettys` (z14),
//   evening. Map px (kit/PLACES.md): McPherson Ridge (817,355) -> (826,446) -> (831,524) -> (841,598) -> (852,674); Herr Ridge (701,325) -> (713,443)
//   -> (695,553); baked "Gettysburg" name ~915-1055 x 615-635 (units and banners kept off it); the town square 1077,616.
// FACTS: the three moves (FACT_NOTES); the method THE BUFORD METHOD: COUNT, DON'T GUESS · HIT THEM IN CAMP · TRADE GROUND FOR TIME (rows 1-3 of the
//   m1e / m2d / m3f method cards); the final cards name only what the narration says (THE WARNING / SECOND MANASSAS, 1862; THE FORD / BRANDY STATION,
//   1863; THE RIDGES / GETTYSBURG, 1863 = the hook-b snap-cut names).
// Beats (voice pauses 0.92-1.36, 4.71-5.40, 8.44-9.03, 12.81-13.39, 15.41-15.96, 18.25-18.77, 21.22-21.74, 24.62-25.11, 28.78-29.32, end 31.52-):
//   frame 0: evening on McPherson's Ridge: Buford's blue cavalry line (dressing the line: not idle) + his banner, Heth's red line on Herr Ridge;
//   the plaque fades (the recap spans 1862-63); THE ARMIES only on the clean map after the cards. "Three moves": the method card THE BUFORD METHOD; rows 1-2-3 light on "counted" / "crossed" /
//   "traded" (Buford's banner pulses on each; on "traded ground" the blue line steps back a little east). "Buford's greatest move?": the method card
//   leaves, BW.O.engage.final: the numbered cards on "One" / "Two" / "Or three", "1, 2 OR 3?" on "Tell us", the next-commander line on its words;
//   the cards leave before "Subscribe"; the corner subscribe on "Subscribe" (cleared within ~2 s): a clean map for the end screen.
{
const P = "end";
const T_THREE0 = at(P, "Three moves"), T_COUNT = at(P, "he counted the enemy"), T_CROSS = at(P, "he crossed the river"), T_TRADE = at(P, "he traded ground"),
  T_SO = at(P, "So which was"), T_ONE = at(P, "One, the warning"), T_TWO = at(P, "Two, the dawn"), T_THREE = at(P, "Or three"), T_TELL = at(P, "Tell us in the comments"),
  T_WHICH = at(P, "which commander we should cover next"), T_SUB = at(P, "Subscribe, so you");
const T_Q = at(P, "Buford's greatest") + 0.35;   // the question card on "Buford's greatest move?", after all three method rows stood together >= 2 s
const T_CLEAN = T_SUB - 0.25;
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "dusk", lightK: 0.35 });
camera([[0, 900, 430, 1.3], [T_SO, 915, 440, 1.27, "sine.inOut"], [END, 925, 450, 1.24, "sine.inOut"]]);   // the line in the lower half, clear of the method card
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
BW.dateNow("1 JULY 1863");
tl.to(BW.O.root.querySelector(".pdate"), { autoAlpha: 0, duration: 0.6 }, T_THREE0 + 0.3);   // the recap spans 1862-63: no single date over it
// the blue cavalry line on McPherson's Ridge (dismounted troopers + the horse artillery), Buford's banner; Heth's red line on Herr Ridge
const UL = { m1: [818, 392, "cavalry"], m2: [826, 462, "cavalry"], ga: [830, 530, "artillery"], m3: [838, 598, "cavalry"], m4: [850, 668, "cavalry"] };
Object.entries(UL).forEach(([id, [x, y, ty]]) => UNIT(id, "allies", [x, y], ty, { ech: ty === "artillery" ? "" : "X" }));
Object.entries(UL).forEach(([id, p], i) => B.move(id, 0.2 + 0.08 * i, 2.2, p[0] - 5, p[1]));   // they dress the line (not idle)
const BUF = BANNER("buford", "John Buford", "us", "m3", 0, { side: "east" });
const RL = { r1: [704, 352], r2: [712, 440], r3: [702, 530], r4: [682, 612] };
Object.entries(RL).forEach(([id, p], i) => { UNIT(id, "british", [p[0] - 20, p[1]], "infantry", { ech: "X" }); B.move(id, 0.3 + 0.1 * i, 3.0, p[0], p[1]); });
// full r1 (critic B nice): the key must be gone for the end screen (CLAUDE.md side-key rule: hidden on the end screen): out 0.6 s before the cut
// full r2 (critic B nice): the r2 film still showed the key (half faded) on the end-screen tail: out 2 s before the cut, gone by END - 1.5
if (END - 2.0 - (T_CLEAN + 0.3) > 1.5) BW.legend(T_CLEAN + 0.3, END - 2.0, [{ name: "Union", sub: "Buford's division", color: "#2c57b7" }, { name: "Confederates", sub: "Heth's division", color: "#bc2528" }]);
// "Three moves": the method card; rows on "counted" / "crossed" / "traded" (unlit numbered slots until each row's words)
GG.METHOD = ["COUNT, DON'T GUESS", "HIT THEM IN CAMP", "TRADE GROUND FOR TIME"]; GG.METHOD_TITLE = "THE BUFORD METHOD";
{ const MC = GG.method(3, T_THREE0 + 0.1, T_Q - 0.1, [T_COUNT - 0.05, T_CROSS - 0.05, T_TRADE - 0.05]); const IN = MC.querySelector(".inner"); IN.style.background = "rgba(18,16,12,0.97)"; IN.style.position = "relative"; MC.style.top = "210px";
  [T_COUNT, T_CROSS, T_TRADE].forEach((tw, k) => { const R = MC.querySelectorAll(".row.lit")[k], PH = document.createElement("div"); PH.className = "row off";
    PH.innerHTML = `<div class="n">${k + 1}</div><div class="bar"></div>`; PH.style.cssText = `position:absolute;left:${R.offsetLeft}px;top:${R.offsetTop}px;width:${R.offsetWidth}px;overflow:hidden`;
    R.parentNode.insertBefore(PH, R); tl.to(PH, { autoAlpha: 0, duration: 0.3 }, tw - 0.05); }); }
[T_COUNT, T_CROSS, T_TRADE].forEach((t) => { PULSE(BUF.firstElementChild, t + 0.2, 1.1); SFX("tick", t + 0.05); });
// "he traded ground for time": the blue line steps back a little east (ground for time)
Object.entries(UL).forEach(([id, p], i) => B.move(id, T_TRADE + 0.3 + i * 0.06, 1.6, p[0] + 16, p[1]));
Object.entries(RL).forEach(([id, p], i) => B.move(id, T_TRADE + 0.6 + i * 0.06, 1.8, p[0] + 18, p[1]));
// the final question (locked overlay): numbered cards on the spoken numbers, "1, 2 OR 3?" on "Tell us", the next-commander line on its words;
// the cards + dim leave before "Subscribe"; the corner subscribe on "Subscribe", cleared within ~2 s (clean map for the end screen)
BW.O.engage.final({ moves: [["THE WARNING", "SECOND MANASSAS, 1862"], ["THE FORD", "BRANDY STATION, 1863"], ["THE RIDGES", "GETTYSBURG, 1863"]], tShow: T_Q,
  tNums: [T_ONE, T_TWO, T_THREE], q: "WHICH WAS HIS GREATEST MOVE?", ask: "1, 2 OR 3?", tAsk: T_TELL - 0.1, extra: "TELL US WHICH COMMANDER WE SHOULD COVER NEXT",
  tExtra: T_WHICH - 0.2, tSub: T_SUB - 0.3, subUntil: T_SUB + 2.2, until: T_CLEAN });
{ const EF = [...BW.O.root.querySelectorAll(".eng-fin")].pop(), hd = EF && EF.querySelector(".sb");
  if (hd) { gsap.set(hd, { autoAlpha: 0 }); tl.fromTo(hd, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_TELL); } }
[T_ONE, T_TWO, T_THREE].forEach((t) => SFX("hit", t)); SFX("hit", T_TELL - 0.1);
// full r1 (critic A #5): "1, 2 OR 3?" + the small line were drawn straight over the boxes and the banner: the units + banner dim to ~22 % while the
//   question cards are up (as the decision card does at 8:42), back for the clean end map
{ const DIM = [...Object.keys(UL), ...Object.keys(RL)].map((id) => B.units[id].el).concat([BUF]);
  tl.to(DIM, { opacity: 0.22, duration: 0.4 }, T_Q); tl.to(DIM, { opacity: 1, duration: 0.5 }, T_CLEAN); }
[1.28, 1.6, 1.85].forEach((d) => SFX("tick", T_SUB - 0.3 + d));
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26, 30], { show: true });
}
