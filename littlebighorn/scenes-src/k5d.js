// K5D (ch5-5), Battle 27 "After the Little Bighorn", CHAPTER 5 THE WINTER WAR: Wolf Mountain, 8 January 1877. Style W borrow look (LOCK v2 = r22),
// content only, ONE smoke preset ("cannon").
// Build (from littlebighorn/): python3 kit/build_scene.py k5d plains ch5-5 ch5-5 --borrow
// Map `plains` (z7, 1.17 px/km; HD-lifted art, the camera zooms ~3x here). Map px: Fort Keogh 1272,709 (the Tongue's mouth); Wolf Mountain battle
//   1206,852 on the Tongue (GD.rivers tongue_p runs 1277,737 -> 1206,850 -> 1173,899); the Little Bighorn 1129,815; the Rosebud 1170,860.
// FACTS (FACT_NOTES part1 E: Wolf Mountain): Col. Nelson Miles, ~300-400 infantry + artillery (the script: "two cannon"), up the Tongue in January
//   1877; 8 Jan, in a blizzard (weather: SNOW only because sourced), Crazy Horse's warriors attacked; the guns opened up; a few hours; the warriors
//   drew off; few dead (Miles 2 killed, 9 wounded; ~3 Native dead); Crazy Horse's people cold, short of ammunition. Miles = banner with portrait
//   (assets/media/miles_head*.png, made here from the Brady-Handy LOC photograph cwpbh 01143 = arch_miles_portrait.jpg; the old arch_miles.jpg
//   is an 1898 stereo card with a tiny full figure). Crazy Horse = a name TAG on a red box only (no portrait, no banner).
// Voice (voice_kokoro.wav silences + the builder's sentence anchors, scene s = film s - 914.71): "In January," 0.02-0.74 | "Colonel Nelson Miles
//   took his infantry up the Tongue River, with two cannon." 0.97-4.93 ("Tongue River" ~3.6, "two cannon" ~4.4) | pause | "On the eighth, in a
//   blizzard," 5.62-7.01 ("in a blizzard" ~6.4) | pause | "Crazy Horse's warriors attacked them at Wolf Mountain." 7.36-10.30 ("Wolf Mountain"
//   ~9.6) | pause | "The guns opened up," 10.99-12.04 | pause 12.04-12.46 (CANNON 1) | "and after a few hours of fighting in the snow, the
//   warriors drew off." 12.46-16.01 ("fighting in the snow" ~13.9, "the warriors drew off" ~15.2) | pause 16.01-16.76 (CANNON 2) | "Few men died
//   on either side." 16.76-18.38 | pause | "But Crazy Horse's people were cold," 19.07-21.13 | "short of ammunition," 21.41-22.48 | "and running
//   out of places to go." 22.68-24.27 | silence to 25.07.
// Beats: frame 0 = the Tongue close (Fort Keogh at the top); plaque 25 NOVEMBER 1876 (= ch5-4's) -> JANUARY 1877 on "In January"; "Colonel Nelson
//   Miles": his banner on the lead infantry box; the column (3 infantry boxes + the kit gun box) marches up the Tongue; "Tongue River": the carved
//   river name; "two cannon": the gun box pulses; "On the eighth": plaque 8 JANUARY 1877; "in a blizzard": snow falls (cold light); the column takes
//   its ground at the bend (gun on the knoll); "Crazy Horse's warriors": five red boxes come off the ridges (W, S, SE), CRAZY HORSE tag; they halt
//   ~40 px short; "Wolf Mountain": the place label; CANNON 1 (12.06, auto-aimed at the nearest red box) -> the red boxes hit; "fighting in the snow":
//   the warriors lunge and fall back; "the warriors drew off": they withdraw south-west into the snow; CANNON 2 (16.05, at open ground behind them);
//   "Few men died on either side": card; "But Crazy Horse's people were cold": the camera pulls back to their lodges in the snow up the valley;
//   "short of ammunition": the red boxes shrink and dim; "running out of places to go": a blue box at Fort Keogh and thin blue arrows close in
//   from the north and the south-east.
{
const P = "ch5-5";
const _p = [at(P, "In January"), at(P, "Colonel Nelson Miles"), at(P, "Tongue River"), at(P, "two cannon"), at(P, "On the eighth"), at(P, "in a blizzard"),
  at(P, "Crazy Horse's warriors"), at(P, "Wolf Mountain"), at(P, "The guns opened up"), at(P, "fighting in the snow"), at(P, "the warriors drew off"),
  at(P, "Few men died on either side"), at(P, "But Crazy Horse's people were cold"), at(P, "short of ammunition"), at(P, "running out of places to go")];   // (the phrases, checked to exist)
const W_ = { jan: 0.02, miles: 0.97, tongue: 3.6, cannon: 4.4, eighth: 5.62, bliz: 6.4, ch: 7.36, wolf: 9.6, guns: 10.99, fight: 13.9, drew: 15.2,
  few: 16.76, cold: 19.07, ammo: 21.41, run: 22.68 };
const G1 = 12.07, G2 = 16.07;   // the voice pauses 12.04-12.46 and 16.01-16.76
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08 });
const C0 = [1242, 768, 3.0], CB = [1212, 858, 3.3], CF = [1205, 870, 3.15], CP = [1185, 860, 2.0];
camera([[0, ...C0], [W_.eighth, 1228, 812, 3.1, "sine.inOut"], [W_.ch, ...CB, "sine.inOut"], [G1 - 0.15, 1212, 858, 3.34, "sine.inOut"], [G1 + 0.03, 1212, 858, 3.34, "none"],
  [W_.drew, ...CF, "sine.inOut"], [G2 - 0.15, 1205, 870, 3.14, "sine.inOut"], [G2 + 0.03, 1205, 870, 3.14, "none"], [W_.cold + 1.4, ...CP, "power2.inOut"], [END, 1188, 858, 1.95, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const BLK = (id) => B.units[id].el.querySelector(".blk");
const PULSE = (el, t, k = 1.25) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
// plaque: = ch5-4's last date, then the month, then the day
BW.dateNow("25 November 1876");
BW.date("January 1877", W_.jan + 0.1); SFX("tick", W_.jan + 0.2);
BW.date("8 JANUARY 1877", W_.eighth + 0.05); SFX("tick", W_.eighth + 0.15);
// THE ARMIES (from frame 0; out for the card, back after it)
const ARMIES = [{ name: "US Army", sub: "Miles's infantry", color: "#2c57b7" }, { name: "Lakota · Northern Cheyenne", sub: "Crazy Horse's warriors", color: "#bc2528" }];
BW.legend(0, W_.few - 0.2, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
BW.legend(W_.cold + 0.3, END + 1, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// the column up the Tongue (river path from Fort Keogh to the bend), then its ground at the bend: gun on the knoll, the infantry round it
const RIV = [[1277, 737], [1271, 745], [1263, 752], [1255, 759], [1246, 769], [1238, 778], [1236, 785], [1234, 789], [1233, 797], [1232, 803], [1233, 809],
  [1232, 818], [1228, 823], [1223, 829], [1217, 834], [1212, 842], [1208, 849]];
const OFFR = (p) => [p[0] + 9, p[1] + 2];   // the column rides the east bank (off the carved river line)
const COLS = { i1: [9, [1196, 846]], i2: [6, [1228, 856]], i3: [3, [1206, 868]], gun: [0, [1222, 832]] };   // [start index on RIV (gaps ~27 px = ~80 screen px), final spot]
Object.entries(COLS).forEach(([id, [k, q]]) => UNIT(id, "allies", OFFR(RIV[k]), id === "gun" ? "artillery" : "infantry", { ech: "" }));
const MB = BANNER("miles", "Nelson A. Miles", "us", "i1", W_.miles + 0.05, { side: [270, -40] });   // stake well east of the lead box: off the column, the gun, the labels and the attack
SFX("hit", W_.miles + 0.1);
const TM0 = W_.miles + 0.3, TM1 = W_.ch - 0.1;   // the march ends before the warriors come
const LEN = (pts) => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
const CPATH = {}; Object.entries(COLS).forEach(([id, [k, q]]) => { const path = RIV.slice(k).map(OFFR), cut = path.findIndex((p) => p[1] > q[1] - 28);
  CPATH[id] = [...path.slice(0, Math.max(2, cut < 0 ? path.length : cut)), q]; });
const SPD = Math.max(...Object.values(CPATH).map(LEN)) / (TM1 - TM0);   // one speed for the whole column: the gaps stay, nobody catches up
Object.entries(CPATH).forEach(([id, pp]) => march(id, pp, TM0, LEN(pp) / SPD, { trail: false, dustSize: 3.2, dustOp: 0.35 }));
RIVER("tongue_p", "Tongue River", W_.tongue + 0.02, { near: [1255, 760], side: "below", s: 3.05 });
PULSE(BLK("gun"), W_.cannon + 0.1, 1.3); SFX("tick", W_.cannon + 0.15);
// "in a blizzard": snow (sourced: the blizzard at Wolf Mountain), from its word to the end
WXI(); W.snow({ t0: W_.bliz, t1: END + 2, intensity: 0.62, ground: false, fadeIn: 1.4 });
// "Crazy Horse's warriors": five red boxes off the ridges (W, S, SE); they halt ~40 screen px short of the blue
const RED = { r1: [[1112, 826], [1170, 838]], r2: [[1110, 884], [1176, 866]], r3: [[1158, 946], [1190, 890]], r4: [[1240, 952], [1228, 888]], r5: [[1302, 912], [1252, 876]] };
Object.entries(RED).forEach(([id, r], i) => { UNIT(id, "british", r[0], "cavalry", { ech: "", t: W_.ch + 0.05 + 0.06 * i, ...(id === "r3" ? { name: "CRAZY HORSE", nameAt: W_.ch + 0.1 } : {}) });
  march(id, [r[0], [(r[0][0] * 2 + r[1][0]) / 3, (r[0][1] * 2 + r[1][1]) / 3], r[1]], W_.ch + 0.3 + 0.08 * i, W_.wolf + 0.4 - W_.ch - 0.08 * i, { trail: false, dustSize: 3.4, dustOp: 0.4 }); });
PLACE_LABEL("Wolf Mountain", [1140, 800], W_.wolf + 0.02, { size: 30, dy: 0 });
// CANNON 1 in the pause after "The guns opened up" (impact dust on open ground beside the target); the red boxes reel
const SHOT = (from, tw, tgt, off, unit) => { const t = Math.ceil(tw * 30 - 1e-6) / 30, l = Math.hypot(tgt[0] - from[0], tgt[1] - from[1]), m = [from[0] + (tgt[0] - from[0]) / l * 3, from[1] + (tgt[1] - from[1]) / l * 3];
  SFX("fire", t); SFX("impact", t + 0.5); BW.cannon(m, t, tgt, { unit, impact: 0.5, target: tgt, impactOff: off }); return t; };
const TS1 = SHOT(COLS.gun[1], G1, RED.r1[1], [-8, 5], "gun");
["r1", "r2"].forEach((id, i) => BW.hit(id, TS1 + 0.5 + 0.06 * i, { from: COLS.gun[1], at: RED[id][1], loss: 0.06, marks: 0, shaken: true, until: END + 1 }));
// "fighting in the snow": the warriors lunge and fall back
const LUNGE = { r3: [1196, 882], r4: [1226, 880], r5: [1245, 870] };
Object.entries(LUNGE).forEach(([id, p], i) => { march(id, [RED[id][1], p], W_.fight - 0.3 + 0.12 * i, 0.6, { trail: false, dustSize: 3, dustOp: 0.35 });
  march(id, [p, RED[id][1]], W_.fight + 0.5 + 0.12 * i, 0.7, { trail: false, dustSize: 3, dustOp: 0.35 }); });
// "the warriors drew off": south-west into the snow (each keeps its side: no paths cross)
const AWAY = { r1: [1110, 870], r2: [1118, 900], r3: [1146, 930], r4: [1180, 948], r5: [1214, 948] };
Object.entries(AWAY).forEach(([id, p], i) => march(id, [RED[id][1], p], W_.drew + 0.1 + 0.08 * i, G2 - 0.35 - W_.drew - 0.1 - 0.08 * i, { trail: false, dustSize: 3.4, dustOp: 0.35 }));
// CANNON 2 at the open ground behind them (no hit)
SHOT(COLS.gun[1], G2, [1176, 912], [-6, 8], "gun");
// "Few men died on either side": the card (alone: THE ARMIES out)
{ const GC = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:64px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">FEW MEN DIED ON EITHER SIDE</div>`, "", 860, W_.few + 0.05, W_.cold - 0.2);
  GC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; }
tl.to(MB, { autoAlpha: 0, duration: 0.5 }, W_.cold + 0.2);   // the banner leaves with the pull-back (one per side, the focus moves to Crazy Horse's people)
// "But Crazy Horse's people were cold": their lodges in the snow up the valley (west), the warriors ride back to them
const LODGES = [[1040, 905], [1056, 898], [1050, 918], [1066, 914], [1034, 924], [1072, 902], [1060, 930], [1044, 936]];
const LODGE_EL = LODGES.map(([x, y]) => { const el = GG.pin(`<svg width="7" height="8" viewBox="-5 -9 10 11" style="display:block;overflow:visible"><path d="M0 -8 L4.6 1.6 L-4.6 1.6 Z" fill="#e9dfc6" stroke="#6b2a1e" stroke-width="0.9"/>
  <path d="M0 -8 L1.6 1.6 L-1.6 1.6 Z" fill="#bc2528" opacity=".85"/></svg>`, x, y, {}); gsap.set(el, { autoAlpha: 0 }); return el; });
tl.to(LODGE_EL, { autoAlpha: 1, duration: 0.5, stagger: 0.03 }, W_.cold + 0.2);
const HOME = { r1: [1065, 862], r2: [1105, 900], r3: [1100, 955], r4: [1160, 975], r5: [1212, 992] };   // round the lodges (W) and hanging back (SE); each moves a short way west/south: no crossings
Object.entries(HOME).forEach(([id, p], i) => march(id, [AWAY[id], p], W_.cold + 0.4 + 0.1 * i, 1.8, { trail: false, dustSize: 3, dustOp: 0.3 }));
hideU(["i2", "i3"], W_.cold + 0.3);
// "short of ammunition": the red boxes shrink and dim
Object.keys(HOME).forEach((id, i) => tl.to(BLK(id), { scale: 0.78, opacity: 0.72, duration: 0.6 }, W_.ammo + 0.05 + 0.05 * i));
// "running out of places to go": Fort Keogh (blue box) and thin blue arrows closing in from the north and the south-east
UNIT("keogh", "allies", [1272, 712], "infantry", { ech: "", t: W_.run + 0.0 });
arw({ pts: [[1262, 728], [1220, 800], [1150, 870]], side: "carth", t: W_.run + 0.1, dur: 1.3, width: AW(2.0, 9) });
arw({ pts: [[1330, 1010], [1240, 975], [1160, 950]], side: "carth", t: W_.run + 0.3, dur: 1.3, width: AW(2.0, 9) });
// gun smoke: ONE preset (cannon); K = 1 / the camera scale at the shots; the cloud drifts east, away from the targets
BW.gl({ mpu: 16, volley: BW.smoke("cannon", { K: 1 / 3.3, cwind: [14, -5], capBoxes: [BW.capBox("target", [1160, 828, 1186, 876], TS1 + 0.4, END + 1)] }) });
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20, 23], { show: true });
}
