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
// Voice (OLD timing, before the fix r3 re-voice; the current onsets are in W_ below; "Few men died on either side" is gone): "In January," 0.02-0.74 | "Colonel Nelson Miles
//   took his infantry up the Tongue River, with two cannon." 0.97-4.93 ("Tongue River" ~3.6, "two cannon" ~4.4) | pause | "On the eighth, in a
//   blizzard," 5.62-7.01 ("in a blizzard" ~6.4) | pause | "Crazy Horse's warriors attacked them at Wolf Mountain." 7.36-10.30 ("Wolf Mountain"
//   ~9.6) | pause | "The guns opened up," 10.99-12.04 | pause 12.04-12.46 (CANNON 1) | "and after a few hours of fighting in the snow, the
//   warriors drew off." 12.46-16.01 ("fighting in the snow" ~13.9, "the warriors drew off" ~15.2) | pause 16.01-16.76 (CANNON 2) | "Few men died
//   on either side." 16.76-18.38 | pause | "But Crazy Horse's people were cold," 19.07-21.13 | "short of ammunition," 21.41-22.48 | "and running
//   out of places to go." 22.68-24.27 | silence to 25.07.
// Beats (fix r2: critics A 5-8, B 4/5/7/12): frame 0 = the Tongue close (Fort Keogh at the top), Miles's hill (ink hachure mark) on the east bank
//   above the river bend; plaque 25 NOVEMBER 1876 (= ch5-4's) -> JANUARY 1877 on "In January"; "Colonel Nelson Miles": his banner on the lead
//   infantry box; the column (3 infantry boxes + the kit gun box) marches up the Tongue; "Tongue River": the carved river name; "two cannon": the gun
//   box pulses; "On the eighth": plaque 8 JANUARY 1877; "in a blizzard": the blizzard (sourced): the kit snow at full strength + two wind-driven streak
//   layers + a cold grey snow light on the ground (under units/labels/cards); the column takes the hilltop (gun on the top, infantry round it);
//   "Crazy Horse's warriors": five red boxes come off the ridges (W across the river, SW, S, SE, E), CRAZY HORSE tag; they halt outside the hill
//   (>= ~45 screen px edge to edge, never inside the position); "Wolf Mountain": the label on the hill; CANNON 1 (12.1, right after "The guns opened
//   up," in the pause 12.07-12.46; gun report only, no impact boom cue under the next words) -> r1, r2 shaken; "fighting in the snow": a short
//   push and fall back, still outside; "the warriors drew off": they withdraw south-west into the snow; CANNON 2 (16.23, the pause 16.21-16.75, at open
//   ground behind them; fix r3: in the pause after "drew off."); the snow thins; "But Crazy Horse's people were cold": the camera pulls back to their
//   lodges in the snow up the valley; "short of ammunition": the red boxes shrink and dim; "running out of places to go": the light narrows on the
//   people in the snow (no loose arrows, no lone box). THE ARMIES subs neutral ("the column" / "the warriors": no name before its word).
{
const P = "ch5-5";
const _p = [at(P, "In January"), at(P, "Colonel Nelson Miles"), at(P, "Tongue River"), at(P, "two cannon"), at(P, "On the eighth"), at(P, "in a blizzard"),
  at(P, "Crazy Horse's warriors"), at(P, "Wolf Mountain"), at(P, "The guns opened up"), at(P, "fighting in the snow"), at(P, "the warriors drew off"),
  at(P, "But Crazy Horse's people were cold"), at(P, "short of ammunition"), at(P, "running out of places to go")];   // (the phrases, checked to exist)
// fix r3 (ch5-5 RE-VOICED, fixed slot: "Few men died on either side." removed, a 1.2 s pause after "The guns opened up,"): onsets measured on the new
//   audio/voice_kokoro.wav (voice A = the same timing): pauses 0.86-1.11, 4.29-4.60, 5.42-6.14, 7.59-7.85, 10.99-11.60, 12.78-14.00 (CANNON 1),
//   16.40-16.72, 18.02-18.58 (CANNON 2), 20.77-21.13, 22.28-22.58, 24.30-end
const W_ = { jan: 0.02, miles: 1.11, tongue: 3.49, cannon: 4.77, eighth: 6.14, bliz: 6.92, ch: 7.85, wolf: 9.86, guns: 11.6, fight: 15.3, drew: 16.72,
  cold: 18.58, ammo: 21.13, run: 22.58 };
const G1 = 12.82, G2 = 18.05;   // CANNON 1 right after "The guns opened up," (the new pause 12.78-14.00); CANNON 2 after "drew off." (18.02-18.58)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08 });
const C0 = [1242, 768, 3.0], CB = [1230, 864, 3.3], CF = [1225, 880, 3.15], CP = [1195, 866, 2.0];
camera([[0, ...C0], [W_.eighth, 1228, 812, 3.1, "sine.inOut"], [W_.ch, ...CB, "sine.inOut"], [G1 - 0.15, 1230, 864, 3.34, "sine.inOut"], [G1 + 0.03, 1230, 864, 3.34, "none"],
  [W_.drew, ...CF, "sine.inOut"], [G2 - 0.15, 1225, 880, 3.14, "sine.inOut"], [G2 + 0.03, 1225, 880, 3.14, "none"], [W_.cold + 1.4, ...CP, "power2.inOut"], [END, 1198, 864, 1.95, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const BLK = (id) => B.units[id].el.querySelector(".blk");
const PULSE = (el, t, k = 1.25) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
// plaque: = ch5-4's last date, then the month, then the day
BW.dateNow("25 November 1876");
BW.date("January 1877", W_.jan + 0.1); SFX("tick", W_.jan + 0.2);
BW.date("8 JANUARY 1877", W_.eighth + 0.05); SFX("tick", W_.eighth + 0.15);
// THE ARMIES (from frame 0; out for the card, back after it)
const ARMIES = [{ name: "US Army", sub: "the column", color: "#2c57b7" }, { name: "Lakota · Northern Cheyenne", sub: "the warriors", color: "#bc2528" }];   // fix r2 (critic B 5/7): no names before their words
BW.legend(0, END + 1, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());   // fix r3: no card any more: the key stays
// ---------------------------------------------------------------------------------------------------------------------------------
// the column up the Tongue (river path from Fort Keogh to the bend), then its ground at the bend: gun on the knoll, the infantry round it
const RIV = [[1277, 737], [1271, 745], [1263, 752], [1255, 759], [1246, 769], [1238, 778], [1236, 785], [1234, 789], [1233, 797], [1232, 803], [1233, 809],
  [1232, 818], [1228, 823], [1223, 829], [1217, 834], [1212, 842], [1208, 849]];
const HILL = [1236, 853];
// the hill (ink hachure mark, old-map style): Miles's hilltop above the Tongue, on the map from frame 0 (ground, not a label): a soft shadowed
//   knoll, short hachures falling away from its rim (longer and darker on the south-east, shadow side), a pale top where the guns stand
{ const rx = 50, ry = 35, N = 120; let h = "";
  for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2, j = Math.sin(i * 12.9898 + 3.1) * 43758.5453, q = j - Math.floor(j), c = Math.cos(a), sn = Math.sin(a);
    const sh = Math.max(0, Math.cos(a - 0.7)), r0 = 0.66 + 0.06 * q, L = 0.16 + 0.10 * q + 0.14 * sh, w = (0.55 + 0.45 * sh).toFixed(2);
    h += `<line x1="${(c * rx * r0).toFixed(1)}" y1="${(sn * ry * r0).toFixed(1)}" x2="${(c * rx * (r0 + L)).toFixed(1)}" y2="${(sn * ry * (r0 + L)).toFixed(1)}" stroke-width="${w}" opacity="${(0.45 + 0.4 * sh).toFixed(2)}"/>`; }
  const HM = GG.pin(`<svg width="120" height="86" viewBox="-60 -43 120 86" style="display:block;overflow:visible"><defs><radialGradient id="hmG" cx="42%" cy="38%" r="62%">
      <stop offset="0" stop-color="#f1ead8" stop-opacity=".34"/><stop offset=".55" stop-color="#cfc6b0" stop-opacity=".16"/><stop offset="1" stop-color="#2b2218" stop-opacity=".26"/></radialGradient></defs>
    <ellipse cx="4" cy="4" rx="${rx * 0.98}" ry="${ry * 0.98}" fill="#2b2218" opacity=".16"/><ellipse rx="${rx * 0.86}" ry="${ry * 0.86}" fill="url(#hmG)"/>
    <g stroke="#3e3226" stroke-linecap="round">${h}</g></svg>`, HILL[0], HILL[1], {}); gsap.set(HM, { autoAlpha: 1 }); }
const OFFR = (p) => [p[0] + 9, p[1] + 2];   // the column rides the east bank (off the carved river line)
// fix r2 (critic A 6): Miles's position = a hilltop on the east bank above the Tongue (ink hill mark HILL below): the gun on the top, the infantry
//   round it facing west / south (gaps ~19-21 map px = ~62-70 screen px at 3.3x)
const COLS = { i1: [9, [1219, 852]], i2: [6, [1253, 852]], i3: [3, [1236, 865]], gun: [0, [1236, 843]] };   // [start index on RIV (gaps ~27 px = ~80 screen px), final spot]
Object.entries(COLS).forEach(([id, [k, q]]) => UNIT(id, "allies", OFFR(RIV[k]), id === "gun" ? "artillery" : "infantry", { ech: "" }));
const MB = BANNER("miles", "Nelson A. Miles", "us", "i1", W_.miles + 0.05, { side: [290, -115] });   // fix r3: higher, clear of the east warriors   // stake well east of the lead box: off the column, the gun, the labels and the attack
SFX("hit", W_.miles + 0.1);
const TM0 = W_.miles + 0.3, TM1 = W_.ch - 0.1;   // the march ends before the warriors come
const LEN = (pts) => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
const CPATH = {}; Object.entries(COLS).forEach(([id, [k, q]]) => { const path = RIV.slice(k).map(OFFR), cut = path.findIndex((p) => p[1] > q[1] - 28);
  CPATH[id] = [...path.slice(0, Math.max(2, cut < 0 ? path.length : cut)), q]; });
const SPD = Math.max(...Object.values(CPATH).map(LEN)) / (TM1 - TM0);   // one speed for the whole column: the gaps stay, nobody catches up
Object.entries(CPATH).forEach(([id, pp]) => march(id, pp, TM0, LEN(pp) / SPD, { trail: false, dustSize: 3.2, dustOp: 0.35 }));
RIVER("tongue_p", "Tongue River", W_.tongue + 0.02, { near: [1255, 760], side: "below", s: 3.05 });
PULSE(BLK("gun"), W_.cannon + 0.1, 1.3); SFX("tick", W_.cannon + 0.15);
// "in a blizzard": snow (sourced: the blizzard at Wolf Mountain), from its word to the end: a dense wind-driven fall during the fight, thinning after
//   the warriors draw off; a cold grey snow light on the ground layer (under the units, labels and cards: desaturate + whiten toward snow)
WXI(); W.snow({ t0: W_.bliz, t1: W_.drew + 1.6, intensity: 1.0, ground: false, fadeIn: 1.2, fadeOut: 1.8, wind: 62 });
W.snow({ t0: W_.bliz, t1: END + 2, intensity: 0.55, ground: false, fadeIn: 1.2, wind: 40 });
{ const WO = document.getElementById("world"), OV = document.getElementById("overlay");
  const lay = (css, op) => { const el = document.createElement("div"); el.style.cssText = `position:absolute;left:0;top:0;width:2880px;height:1620px;pointer-events:none;${css}`;
    if (OV && OV.parentNode === WO) WO.insertBefore(el, OV); else WO.appendChild(el); gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: op, duration: 1.6, ease: "sine.inOut" }, W_.bliz); return el; };
  lay("background:rgb(128,128,128);mix-blend-mode:saturation", 0.62);      // cold: most of the summer green goes
  lay("background:rgb(156,164,178);mix-blend-mode:screen", 0.55);          // snow-whitened ground, blue-grey light
  lay("background:rgb(196,202,212);mix-blend-mode:multiply", 0.35); }      // overcast: no bright highlights
// the blizzard's driven snow: two tiled streak layers (far = fine, slow; near = longer streaks, fast) blowing west-south-west over the screen,
//   dense in the fight, thinning once the warriors draw off (deterministic: timeline transforms only, no clocks)
{ const TILE = 512, FX = document.getElementById("fx");
  const tile = (n, len, wd, op, seed) => { let g = ""; for (let i = 0; i < n; i++) { const r = (k) => { const v = Math.sin((i * 7.13 + k * 3.7 + seed) * 12.9898) * 43758.5453; return v - Math.floor(v); };
      const x = r(1) * TILE, y = r(2) * TILE, l = len * (0.6 + 0.8 * r(3)), o = op * (0.5 + 0.5 * r(4));
      [[0, 0], [-TILE, 0], [0, -TILE], [-TILE, -TILE]].forEach(([dx, dy]) => { g += `<line x1="${(x + dx).toFixed(1)}" y1="${(y + dy).toFixed(1)}" x2="${(x + dx + l * 0.894).toFixed(1)}" y2="${(y + dy - l * 0.447).toFixed(1)}" stroke-opacity="${o.toFixed(2)}"/>`; }); }
    return `url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${TILE}' height='${TILE}'><g stroke='#f6f8fb' stroke-width='${wd}' stroke-linecap='round'>${g}</g></svg>`)}")`; };
  const layer = (n, len, wd, op, seed, per, opIn, opOut) => { const el = document.createElement("div");
    el.style.cssText = `position:absolute;left:0;top:0;width:${1920 + 2 * TILE}px;height:${1080 + TILE}px;pointer-events:none;background-image:${tile(n, len, wd, op, seed)};background-size:${TILE}px ${TILE}px`;
    if (FX && FX.parentNode) FX.parentNode.insertBefore(el, FX); else SCN.appendChild(el);
    gsap.set(el, { autoAlpha: 0, x: 0, y: -TILE });
    const reps = Math.ceil((END - W_.bliz + 1) / per);
    tl.fromTo(el, { x: 0, y: -TILE }, { x: -2 * TILE, y: 0, duration: per, ease: "none", repeat: reps, immediateRender: false }, W_.bliz - 0.2);
    tl.to(el, { autoAlpha: opIn, duration: 1.4, ease: "sine.inOut" }, W_.bliz); tl.to(el, { autoAlpha: opOut, duration: 1.8, ease: "sine.inOut" }, W_.drew + 0.4); return el; };
  layer(90, 7, 1.3, 0.75, 11, 3.2, 0.85, 0.35);     // far: fine flakes
  layer(38, 16, 2.0, 0.7, 29, 1.7, 0.8, 0.25); }    // near: driven streaks
// "Crazy Horse's warriors": five red boxes off the ridges (W, S, SE); they halt ~40 screen px short of the blue
// fix r2 (critic A 6): from the west (across the river), south-west, south, south-east and east; they halt outside the hill, >= ~25 map px (~85 screen
//   px centre to centre, ~45 px edge to edge) off the nearest blue box; never inside Miles's position
// fix r3 (critic A 4 / 6): every red halt OFF the hill mark (ellipse ~50 x 35 map px round 1236,853) and >= ~40 map px (~130 screen px centre,
//   ~75 px edge to edge) from the nearest blue box
const RED = { r1: [[1110, 832], [1176, 850]], r2: [[1132, 925], [1190, 897]], r3: [[1225, 968], [1236, 908]], r4: [[1330, 945], [1286, 897]], r5: [[1360, 860], [1300, 852]] };
Object.entries(RED).forEach(([id, r], i) => { UNIT(id, "british", r[0], "cavalry", { ech: "", t: W_.ch + 0.05 + 0.06 * i, ...(id === "r3" ? { name: "CRAZY HORSE", nameAt: W_.ch + 0.1 } : {}) });
  march(id, [r[0], [(r[0][0] * 2 + r[1][0]) / 3, (r[0][1] * 2 + r[1][1]) / 3], r[1]], W_.ch + 0.3 + 0.08 * i, W_.wolf + 0.4 - W_.ch - 0.08 * i, { trail: false, dustSize: 3.4, dustOp: 0.4 }); });
PLACE_LABEL("Wolf Mountain", [1236, 818], W_.wolf + 0.02, { size: 30, dy: 0 });   // on the hill (above the gun)
// CANNON 1 in the pause after "The guns opened up" (impact dust on open ground beside the target); the red boxes reel
const SHOT = (from, tw, tgt, off, unit) => { const t = Math.ceil(tw * 30 - 1e-6) / 30, l = Math.hypot(tgt[0] - from[0], tgt[1] - from[1]), m = [from[0] + (tgt[0] - from[0]) / l * 3, from[1] + (tgt[1] - from[1]) / l * 3];
  SFX("fire", t); BW.cannon(m, t, tgt, { unit, impact: 0.5, target: tgt, impactOff: off }); return t; };   // fix r2 (critic B 5b): no "impact" boom cue (its tail ran under "and after a few hours"); the gun report sits in the pause
const TS1 = SHOT(COLS.gun[1], G1, RED.r1[1], [-8, 5], "gun");
["r1", "r2"].forEach((id, i) => BW.hit(id, TS1 + 0.5 + 0.06 * i, { from: COLS.gun[1], at: RED[id][1], loss: 0.06, marks: 0, shaken: true, until: END + 1 }));
// "fighting in the snow": the warriors lunge and fall back
const LUNGE = { r3: [1236, 900], r4: [1279, 890], r5: [1292, 852] };   // a short push, still outside the hill (>= ~30 map px = ~100 screen px off the blue)
Object.entries(LUNGE).forEach(([id, p], i) => { march(id, [RED[id][1], p], W_.fight - 0.3 + 0.12 * i, 0.6, { trail: false, dustSize: 3, dustOp: 0.35 });
  march(id, [p, RED[id][1]], W_.fight + 0.35 + 0.12 * i, 0.55, { trail: false, dustSize: 3, dustOp: 0.35 }); });
// "the warriors drew off": south-west into the snow (each keeps its side: no paths cross)
const AWAY = { r1: [1150, 862], r2: [1162, 906], r3: [1206, 936], r4: [1252, 942], r5: [1296, 916] };
Object.entries(AWAY).forEach(([id, p], i) => march(id, [RED[id][1], p], W_.drew + 0.05 + 0.06 * i, G2 - 0.35 - W_.drew - 0.05 - 0.06 * i, { trail: false, dustSize: 3.4, dustOp: 0.35 }));
// CANNON 2 at the open ground behind them (no hit)
SHOT(COLS.gun[1], G2, [1212, 902], [-6, 8], "gun");
tl.to(MB, { autoAlpha: 0, duration: 0.5 }, W_.cold + 0.2);   // the banner leaves with the pull-back (one per side, the focus moves to Crazy Horse's people)
// "But Crazy Horse's people were cold": their lodges in the snow up the valley (west), the warriors ride back to them
const LODGES = [[1040, 905], [1056, 898], [1050, 918], [1066, 914], [1034, 924], [1072, 902], [1060, 930], [1044, 936]];
const LODGE_EL = LODGES.map(([x, y]) => { const el = GG.pin(`<svg width="7" height="8" viewBox="-5 -9 10 11" style="display:block;overflow:visible"><path d="M0 -8 L4.6 1.6 L-4.6 1.6 Z" fill="#e9dfc6" stroke="#6b2a1e" stroke-width="0.9"/>
  <path d="M0 -8 L1.6 1.6 L-1.6 1.6 Z" fill="#bc2528" opacity=".85"/></svg>`, x, y, {}); gsap.set(el, { autoAlpha: 0 }); return el; });
tl.to(LODGE_EL, { autoAlpha: 1, duration: 0.5, stagger: 0.03 }, W_.cold + 0.2);
const HOME = { r1: [1078, 866], r2: [1110, 905], r3: [1150, 950], r4: [1205, 975], r5: [1258, 990] };   // round the lodges (W) and hanging back (SE); each moves a short way west/south: no crossings
Object.entries(HOME).forEach(([id, p], i) => march(id, [AWAY[id], p], W_.cold + 0.4 + 0.1 * i, 1.8, { trail: false, dustSize: 3, dustOp: 0.3 }));
hideU(["i2", "i3"], W_.cold + 0.3);
// "short of ammunition": the red boxes shrink and dim
Object.keys(HOME).forEach((id, i) => tl.to(BLK(id), { scale: 0.78, opacity: 0.72, duration: 0.6 }, W_.ammo + 0.05 + 0.05 * i));
// "running out of places to go": the light narrows on the people in the snow (fix r2, critic A 7: the two loose blue strokes and the lone box are gone)
focus([1080, 920], 120, W_.run + 0.05, END + 1);
// gun smoke: ONE preset (cannon); K = 1 / the camera scale at the shots; the cloud drifts east, away from the targets
BW.gl({ mpu: 16, volley: BW.smoke("cannon", { K: 1 / 3.3, cwind: [14, -5], capBoxes: [BW.capBox("target", [1160, 834, 1206, 911], TS1 + 0.4, END + 1)] }) });
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20, 23], { show: true });
}
