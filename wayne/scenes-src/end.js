// END (end-1, end-2), Wayne #24: Presque Isle, December 1796; the three moves; the method; the final question. Style W borrow look (LOCK v2 = r22),
// content only. Calm: no hatching, no slam, no gunfire (no BW.gl). Build (from wayne/): python3 kit/build_scene.py end east end-1 end-2 --borrow
// Map `east` (z8). Map px: Presque Isle (Erie) 1209,282; Detroit 668,235 (name box 461-653 x 218-256; flag pin 545,305); the Maumee / Fort Miamis pin
//   555,440; Stony Point 2320,501 (New York name box 2002-2277 x 570-621); Green Spring ~ Williamsburg 1804,1438; Fallen Timbers 550,425.
// FACTS (FACT_NOTES ending): Wayne died 15 Dec 1796 at Presque Isle (Erie, PA) on Lake Erie, returning from the posts the British handed over under
//   Jay's Treaty (Detroit, the Maumee), aged 51; "Mad Anthony".
// Beats (spoken words): frame 0: the lakes, calm light, the two British flag pins (still British). "December seventeen ninety-six": plaque DEC.
//   1796; "Presque Isle": label + Wayne's banner there; "Lake Erie": label on the lake; "on his way home from the forts the British had finally handed
//   over": a thin blue ink trace from Detroit along the lake to Presque Isle, the two British flags fade; "fifty-one": a small AGE 51 note; "Mad
//   Anthony": a lower caption; the camera pulls out over the whole map; "at Stony Point" / "At Green Spring" / "at Fallen Timbers": a light + label on
//   each place on its word. end-2: the plaque fades; "Plan every step. Attack the trap. Train first.": the method card lights 1-2-3 on the words;
//   BW.O.engage.final (three numbered cards on "One", "Two", "three"; "1, 2 OR 3?" on "Tell us in the comments"; the next-commander line on its words);
//   the cards leave ~1.2 s after "Tell us" (clean map for the end screen; the corner subscribe on "Subscribe", gone within ~2 s).
{
const P1 = "end-1", P2 = "end-2";
const T_DEC = at(P1, "December seventeen"), T_PI = at(P1, "Presque Isle"), T_LE = at(P1, "Lake Erie"), T_HOME = at(P1, "on his way home"),
  T_FORTS = at(P1, "the forts the British"), T_51 = at(P1, "fifty-one"), T_MAD = at(P1, "Mad Anthony"), T_SP = at(P1, "at Stony Point"),
  T_GS = at(P1, "At Green Spring"), T_FT = at(P1, "at Fallen Timbers"), T_HOUR = at(P1, "one hour");
const T_PLAN = at(P2, "Plan every step"), T_ATT = at(P2, "Attack the trap"), T_TRAIN = at(P2, "Train first"), T_SO = at(P2, "So which was"),
  T_ONE = at(P2, "One, the night"), T_TWO = at(P2, "Two, the charge"), T_THREE = at(P2, "Or three"), T_TELL = at(P2, "Tell us in the comments"),
  T_WHICH = at(P2, "which commander"), T_SUB = at(P2, "Subscribe");
const T_CLEAN = T_TELL + 1.2;
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "afternoon", lightK: 0.15 });
camera([[0, 990, 500, 1.1], [T_PI, 1000, 495, 1.12], [T_51 + 0.4, 1010, 500, 1.15], [T_SP - 0.3, 1440, 810, 0.667, "power2.inOut"], [END, 1440, 810, 0.667]]);
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
BW.dateNow("AUG. 1795");
BW.date("DEC. 1796", T_DEC + 0.1); SFX("tick", T_DEC + 0.2);
tl.to(BW.O.root.querySelector(".pdate"), { autoAlpha: 0, duration: 0.6 }, T_PLAN - 0.1);
// frame 0: the two British posts still flagged
const DET = [545, 305], MAU = [555, 440];
const F1 = SIDEFLAG("gb", DET, 0, T_FORTS + 0.3), F2 = SIDEFLAG("gb", MAU, 0, T_FORTS + 0.5);
// "Presque Isle on Lake Erie": label + Wayne's banner; the lake label
const PI = [1209, 282];
PLACE_LABEL("Presque Isle", PI, T_PI + 0.05, { dx: 0, dy: 22, size: 26 });
const WY = BANNER("wayne", "Anthony Wayne", "us", PI, T_PI + 0.15, { side: "east" });
PLACE_LABEL("Lake Erie", [930, 270], T_LE + 0.05, { dx: 0, dy: 0, size: 28 });
// "on his way home from the forts the British had finally handed over": a thin blue trace Detroit -> along the lake -> Presque Isle; the flags fade
inkTrace([[600, 300], [700, 330], [820, 340], [950, 315], [1080, 300], [1190, 290]], T_HOME + 0.05, T_HOME + 3.4, 2.6).setAttribute("stroke", "#2c57b7");
PULSE(F1, T_FORTS + 0.05, 1.2); PULSE(F2, T_FORTS + 0.15, 1.2);
// "He was fifty-one": a small note; "Mad Anthony": a lower caption
PLACE_LABEL("AGE 51", PI, T_51 + 0.05, { dx: 0, dy: 52, size: 22, hold: 2.0 });
B.caption("&ldquo;MAD ANTHONY&rdquo;", T_MAD + 0.05, T_SP - 0.4);
PULSE(WY.firstElementChild, T_MAD + 0.2, 1.12);
// "at Stony Point" / "At Green Spring" / "at Fallen Timbers": a light + a label on each place, on its word
[[T_SP, [2320, 501], "Stony Point", -60], [T_GS, [1804, 1438], "Green Spring", -60], [T_FT, [550, 425], "Fallen Timbers", 40]].forEach(([t, p, n, dy]) => {
  focus(p, 60, t + 0.05, t + 3.0); PLACE_LABEL(`<span style="color:#fff3c4;text-shadow:0 0 3px #120e08,0 0 8px rgba(18,14,8,.95),0 2px 4px rgba(0,0,0,.9),0 0 18px rgba(18,14,8,.7)">${n}</span>`, p, t + 0.05, { dx: 0, dy, size: 40, hold: 3.5 }); });
// r1 (critic A #8): the three recap labels at place-label size (40 px on screen, ivory with a dark halo for contrast), on their words, 3.5 s each
tl.to(WY, { autoAlpha: 0, duration: 0.8 }, T_PLAN - 0.3);
// end-2: the method card lights 1-2-3 on the spoken lines
GG.METHOD = ["PLAN EVERY STEP", "ATTACK THE TRAP", "TRAIN FIRST"]; GG.METHOD_TITLE = "THE WAYNE METHOD";
{ const MC = GG.method(3, T_PLAN - 0.2, T_SO - 0.2, [T_PLAN - 0.05, T_ATT - 0.05, T_TRAIN - 0.05]); MC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; MC.style.top = "210px"; }
// the final question (locked overlay; silent, so the kit SFX are added here)
BW.O.engage.final({ moves: [["THE NIGHT ASSAULT", "1779"], ["THE CHARGE", "1781"], ["THE FALLEN TIMBERS", "1794"]], tShow: T_SO - 0.1, tNums: [T_ONE, T_TWO, T_THREE],
  q: "WHICH WAS HIS GREATEST MOVE?", ask: "1, 2 OR 3?", tAsk: T_TELL - 0.1, extra: "TELL US WHICH COMMANDER WE SHOULD COVER NEXT", tExtra: T_WHICH - 0.2,
  tSub: T_SUB - 0.3, subUntil: T_SUB + 2.2, until: T_CLEAN });
{ const EF = [...BW.O.root.querySelectorAll(".eng-fin")].pop(), hd = EF.querySelector(".sb");
  gsap.set(hd, { autoAlpha: 0 }); tl.fromTo(hd, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_TELL); }
[T_ONE, T_TWO, T_THREE].forEach((t) => SFX("hit", t)); SFX("hit", T_TELL - 0.1);
[1.28, 1.6, 1.85].forEach((d) => SFX("tick", T_SUB - 0.3 + d));
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32, 38, 44], { show: true });
}
