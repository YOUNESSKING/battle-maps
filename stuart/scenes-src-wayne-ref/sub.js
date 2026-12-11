// SUB (sub), Wayne #24, the subscribe bridge between MOVE 1 and MOVE 2. Style W borrow look (lock v2 = r22). Calm: no smoke preset, no gunfire.
// Build (from wayne/): python3 kit/build_scene.py sub east sub sub --borrow
// FACTS (FACT_NOTES, Bridge): Congress struck a gold medal for Wayne after Stony Point (one of few in the war) [V]. Nothing about Cornwallis or
//   Green Spring is said here: the boxes in Virginia are unnamed, and the only Virginia text is the NEXT label on "Here's how Wayne did it".
// east map px (kit/PLACES.md): stony_point 2320,501; green_spring 1804,1438; baked names New York 2002-2277 x 570-621, Philadelphia 1940-2272 x 849-913.
// sub (wide s 1.25 -> Virginia 1.6): frame 0 = the overview, Wayne's blue box + banner at Stony Point (calm, the plaque 1779);
//   "a gold medal": a gold ring glows round Wayne's box (no card: the medal comes in the archive); "Stony Point was only the beginning": live label
//   Stony Point; "So what does a general do": the camera travels south down the coast to Virginia; "walks into a trap": a small blue force marches
//   in; "the whole enemy army is already in front of him": red boxes rise in front of it (unnamed); "That's the kind of question": the light on
//   them; "subscribing is how you catch the next one": the subscribe button; "Here's how Wayne did it": label NEXT: GREEN SPRING.
// Voice pauses (scene s): 1.71-2.08, 4.22-4.80, 6.92-7.50, 10.45-10.69, 13.51-14.17, 16.06-16.31, 18.80-19.32, 20.59-.
{
const P = "sub";
const T_MEDAL = at(P, "a gold medal"), T_SP = at(P, "Stony Point was only"), T_SO = at(P, "So what does a general do"), T_TRAP = at(P, "walks into a trap"),
  T_ARMY = at(P, "the whole enemy army"), T_KIND = at(P, "That's the kind of question"), T_SUBS = at(P, "subscribing is how"), T_HOW = at(P, "Here's how Wayne did it");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08 });
camera([[0, 2120, 600, 1.25], [T_SO - 0.2, 2110, 610, 1.26], [T_TRAP + 1.2, 1840, 1280, 1.55, "power2.inOut"], [T_KIND, 1834, 1284, 1.58],
  [END, 1828, 1290, 1.62, "sine.inOut"]]);
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
BW.dateNow("1779");
BW.legend(0.6, T_SO + 0.4, [{ name: "Americans", sub: "Wayne's light infantry", color: "#2c57b7" }, { name: "British", sub: "Clinton's army", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0: Wayne's box at Stony Point + his banner (calm)
const SP = PLACE("stony_point");
UNIT("w", "allies", [SP[0] - 26, SP[1] + 6], "infantry", { ech: "" });
const WAY = BANNER("wayne", "Anthony Wayne", "us", "w", 0, { side: "ne" });   // NE: clear of the baked "New York"
// "a gold medal": a gold ring glows round his box (no card)
{ const blk = B.units.w.el.querySelector(".blk"), d = document.createElement("div");
  d.style.cssText = `position:absolute;left:${blk.offsetLeft - 9}px;top:${blk.offsetTop - 9}px;width:${blk.offsetWidth + 18}px;height:${blk.offsetHeight + 18}px;box-sizing:border-box;border:6px solid #f3cf5a;border-radius:4px;box-shadow:0 0 22px 9px rgba(255,212,90,.85),inset 0 0 8px rgba(255,220,120,.6);pointer-events:none;opacity:0`;
  blk.parentElement.appendChild(d); tl.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "sine.out", immediateRender: false }, T_MEDAL + 0.1); tl.to(d, { opacity: 0, duration: 0.5, ease: "sine.in" }, T_MEDAL + 2.4); }
PULSE(WAY.firstElementChild, T_MEDAL + 0.3, 1.12);
// "Stony Point was only the beginning": live label
PLACE_LABEL("Stony Point", SP, T_SP + 0.05, { dx: 96, dy: -30, size: 26 });
// "walks into a trap": a small blue force marches in (Virginia, unnamed); "the whole enemy army": red boxes rise in front of it
UNIT("b1", "allies", [1890, 1330], "infantry", { ech: "", t: T_TRAP - 0.3 });
march("b1", [[1890, 1330], [1862, 1372], [1842, 1400]], T_TRAP, 2.2, { dustSize: 16, dustOp: 0.3, trail: false });
[[1790, 1420], [1772, 1470], [1818, 1490], [1740, 1424]].forEach((p, i) => UNIT("r" + i, "british", p, "infantry", { ech: "XX", t: T_ARMY + 0.1 + i * 0.18 }));
// "That's the kind of question": the light on the trap
focus([1808, 1440], 80, T_KIND + 0.1, T_SUBS - 0.2);
// subscribe bridge: the button on the subscribing clause (locked overlay; kit ticks for click + bell)
{ const t = T_SUBS - 0.35; BW.O.engage.subscribe(t, END - 0.1); [1.28, 1.6, 1.85].forEach((d) => SFX("tick", t + d)); }
// "Here's how Wayne did it": NEXT: GREEN SPRING
PLACE_LABEL("NEXT: GREEN SPRING", PLACE("green_spring"), T_HOW + 0.05, { dx: -20, dy: -170, size: 30 });
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 21], { show: true });
}
