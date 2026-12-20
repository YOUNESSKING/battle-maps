// M1B (m1-2, m1-3), John Buford #28, MOVE 1 THE WARNING: the retreat from Thoroughfare Gap (28 Aug), the count at Gainesville (29 Aug morning).
// Style W borrow look (lock v2 = r22), content only. Build (from buford/): python3 kit/build_scene.py m1b manassas m1-2 m1-3 --borrow
// Map `manassas` (z13; Longstreet #22's close map). Union BLUE ("allies", "us"), Confederates RED ("british", "gb").
// FACTS (FACTS_A 10-11): 28 Aug Longstreet's lead forced Thoroughfare Gap, Ricketts fell back to Gainesville, Buford "helped cover the retreat"
//   (HEDGE-SOLID); 29 Aug morning near Gainesville Buford watched Longstreet's column pass, counted ("counting flags and making estimates"), and
//   wrote: "Seventeen regiments, one battery, five hundred cavalry passed through Gainesville three quarters of an hour ago" (time differs between
//   sources: no clock time shown); the note went to Ricketts (m1c).
// manassas px: Thoroughfare Gap 679,686; Gainesville 1280,899 (baked town, NO baked label -> live label on its word); tgap road (baked)
//   900,716 .. 1276,894; turnpike east 1278,900 -> 1448,841 -> 1546,810; Manassas-Gainesville road east 1304,892 -> 1447,875 -> 1566,868.
// Voice (voice.wav silences; scene s): m1-2 "Buford's cavalry was out on that flank." 0.06-2.25 | "The evening before," 2.96-4.04 | "his troopers had
//   helped cover the retreat from Thoroughfare Gap," 4.21-7.37 | "where Longstreet's men had forced their way through." 7.77-10.32 | "On the morning
//   of the twenty-ninth of August," 11.13-13.18 | "near a crossroads called Gainesville," 13.52-15.71 | "Buford watched a long column of infantry
//   march past," 16.12-19.77 | "toward the battlefield." 20.14-21.22 || m1-3 (from 22.08) "Buford did not guess." 22.13-23.55 | "He counted."
//   23.91-24.55 | "Seventeen regiments, one battery, five hundred cavalry." 25.03-28.64 ("one battery" ~26.4, "five hundred cavalry" ~27.3) | "And he
//   wrote it down, and sent it off:" 28.99-30.92 ("sent it off" ~30.2) | "they had passed through Gainesville three quarters of an hour ago."
//   31.37-34.40 ("three quarters" ~32.9) | to 35.14.
// Beats: frame 0 (28 Aug, wide on the gap): Buford's two cavalry boxes + Ricketts's two infantry boxes at the gap's east mouth, red boxes pushing in
//   from the west; "Buford's cavalry": his banner; "The evening before": dusk; "helped cover the retreat": Ricketts's boxes fall back east down the
//   road, Buford's troopers hold, then follow; "forced their way through": the red boxes push through the gap; "the twenty-ninth of August": morning,
//   plaque 29 AUGUST 1862; "Gainesville": label; "a long column": six red boxes march east along the road through the crossroads onto the turnpike
//   (dust), the blue boxes step back off the road and watch; m1-3: "He counted": gold tick marks pop above the passing boxes one by one; card
//   17 REGIMENTS on "Seventeen regiments", + 1 BATTERY, + 500 CAVALRY on their words (one card); "wrote it down": a courier mark at Buford; "sent it
//   off": it rides east down the Manassas-Gainesville road (dust); parchment note PASSED THROUGH GAINESVILLE / THREE QUARTERS OF AN HOUR AGO on its
//   words. No gunfire (no smoke preset).
{
const P2 = "m1-2", P3 = "m1-3";
const T_BC = at(P2, "Buford's cavalry"), T_EVE = at(P2, "The evening before"), T_COVER = at(P2, "helped cover the retreat"), T_FORCED = at(P2, "forced their way through"),
  T_MORN = at(P2, "On the morning"), T_29 = at(P2, "twenty-ninth of August"), T_GV = at(P2, "called Gainesville", 0.5), T_WATCH = at(P2, "Buford watched"),
  T_COL = at(P2, "a long column"), T_TOW = at(P2, "toward the battlefield");
const T_GUESS = at(P3, "Buford did not guess"), T_CNT = at(P3, "He counted"), T_17 = at(P3, "Seventeen regiments"), T_BAT = at(P3, "one battery"),
  T_500 = at(P3, "five hundred cavalry"), T_WROTE = at(P3, "wrote it down"), T_SENT = at(P3, "sent it off"), T_PASSED = at(P3, "passed through Gainesville"),
  T_TQ = at(P3, "three quarters of an hour ago");
const W_ = { cnt: 23.91, k17: 25.03, bat: 26.4, k500: 27.3, wrote: 29.3, sent: 30.2, passed: 31.6, tq: 32.9 };   // measured (voice.wav)
LIVING({ clouds: 0.08 });
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: o.op ?? 1, duration: o.fade ?? 0.35 }, o.t); if (o.until != null) tl.to(el, { autoAlpha: 0, duration: 0.4 }, o.until); return id; };
const PL = (P) => { const C = [0]; for (let i = 1; i < P.length; i++) C.push(C[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const at_ = (d) => { d = Math.max(0, Math.min(C[C.length - 1], d)); let i = 1; while (i < C.length - 1 && C[i] < d) i++; const f = (d - C[i - 1]) / Math.max(1e-6, C[i] - C[i - 1]);
    return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f]; };
  return { at: at_, sub: (d0, d1, step = 10) => { const n = Math.max(2, Math.ceil(Math.abs(d1 - d0) / step)); return Array.from({ length: n + 1 }, (_, k) => at_(d0 + (d1 - d0) * k / n)); }, len: C[C.length - 1] }; };
const DUST = { dustSize: 14, dustOp: 0.4, trail: false };
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
// the gap road + the turnpike (manassas_bake "tgap" + "pike") and the Manassas-Gainesville road (the courier)
const ROAD = PL([[690, 700], [740, 708], [800, 712], [860, 715], [900, 716], [934, 716], [967, 717], [997, 720], [1028, 723], [1053, 727], [1081, 742], [1110, 758], [1139, 778], [1167, 794], [1193, 809], [1217, 824], [1239, 844], [1259, 868], [1276, 894], [1278, 900], [1303, 892], [1333, 882], [1361, 873], [1390, 863], [1418, 853], [1448, 841], [1482, 831], [1516, 821], [1546, 810]]);
const MGR = [[1302, 942], [1350, 930], [1400, 916], [1450, 902], [1478, 890]];   // across the fields S of the column (never across it)
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: wide on the gap (28 Aug) -> east to Gainesville (29 Aug) -> close on the crossroads (m1-3)
// ---------------------------------------------------------------------------------------------------------------------------------
const C0 = [830, 730, 2.4], CG = [1170, 845, 2.3], CC = [1300, 868, 2.9];
camera([[0, ...C0], [T_COVER + 0.3, 845, 735, 2.4, "sine.inOut"], [T_FORCED + 0.4, 975, 775, 2.15, "sine.inOut"], [T_MORN + 0.6, 1060, 805, 2.2, "sine.inOut"], [T_GV + 0.3, ...CG, "power2.inOut"],
  [T_TOW, 1215, 850, 2.4, "sine.inOut"], [T_CNT, ...CC, "power2.inOut"], [T_SENT, 1320, 868, 2.95, "sine.inOut"], [END, 1360, 872, 2.9, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
// light (start values), plaque, THE ARMIES
// ---------------------------------------------------------------------------------------------------------------------------------
gsap.set(["pins", "overlay"].map((i) => document.getElementById(i)), { filter: "brightness(1) saturate(1)" });
LIGHT("dusk", T_EVE + 0.05, 1.6, 0.4);
LIGHT("morning", T_MORN - 0.1, 1.4, 0.3); LIGHT("day", T_29 + 1.5, 2.0);
{ const PQ = BW.date("August 1862", 0, null, false); NOW0(PQ); }
B.date("29 AUGUST 1862", T_29 + 0.05); SFX("tick", T_29 + 0.15);
BW.legend(0.8, W_.k17 - 0.3, [{ name: "Union", sub: "Buford's cavalry", color: "#2c57b7" }, { name: "Confederates", sub: "Longstreet's wing", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// 28 Aug: the gap. Buford's troopers + Ricketts's infantry at the east mouth, Longstreet's lead pushing in from the west
// ---------------------------------------------------------------------------------------------------------------------------------
const BB0 = { bb0: [758, 676], bb1: [792, 690] }, RK0 = { ri0: [760, 726], ri1: [800, 740] };
Object.entries(BB0).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "X" }));
Object.entries(RK0).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
const RG = { g0: [[610, 690], [652, 694], [716, 698]], g1: [[600, 722], [640, 718], [700, 726]] };
Object.entries(RG).forEach(([id, r]) => UNIT(id, "british", r[0], "infantry", { ech: "XX" }));
Object.entries(RG).forEach(([id, r], i) => march(id, [r[0], r[1]], 0.2 + 0.2 * i, 2.4, DUST));   // pushing at the gap from frame 0
BANNER("buford", "John Buford", "us", "bb0", T_BC + 0.1, { side: "sw" }); SFX("hit", T_BC + 0.15);
// "helped cover the retreat": Ricketts falls back east down the road; Buford's troopers hold, then follow
Object.keys(RK0).forEach((id, i) => { const d0 = 80 + 40 * i; march(id, [RK0[id], ...ROAD.sub(d0 + 30, 620 - 40 * i, 14)], T_COVER + 0.1 + 0.3 * i, T_MORN - T_COVER - 0.6, DUST);
  tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, T_MORN - 0.2); });
["bb0", "bb1"].forEach((id, i) => BW.shake(id, T_COVER + 0.6 + 0.2 * i, 2));
// "forced their way through": the red boxes push through the gap
Object.entries(RG).forEach(([id, r], i) => march(id, [r[1], r[2]], T_FORCED + 0.1 + 0.15 * i, 1.8, DUST));
// the troopers follow the infantry east to Gainesville (night of the 28th -> the morning), to their watch posts SOUTH of the crossroads
const BW1 = { bb0: [1262, 934], bb1: [1300, 926] }, BW2 = { bb0: [1258, 958], bb1: [1302, 950] };
Object.keys(BB0).forEach((id, i) => { const t0 = T_COVER + 1.8 + 1.1 * i; march(id, [BB0[id], ...ROAD.sub(110, 560, 14), [1240, 900], BW1[id]], t0, T_GV + 0.6 - t0 - 1.1 * (1 - i), DUST); });   // the rearguard follows, ~1 s apart
Object.values(RG).forEach((r, i) => tl.to(B.units["g" + i].el, { autoAlpha: 0, duration: 0.6 }, T_MORN - 0.2));
PLACE_LABEL("Gainesville", PLACE("gainesville"), T_GV + 0.05, { dx: 70, dy: -42, size: 26 });
// ---------------------------------------------------------------------------------------------------------------------------------
// 29 Aug: "a long column": six red boxes along the road through the crossroads onto the turnpike; the blue boxes step back and watch
// ---------------------------------------------------------------------------------------------------------------------------------
const COL = ["c0", "c1", "c2", "c3", "c4", "c5"], GAP = 46, DA = 470, DB = 790;
COL.forEach((id, i) => { UNITF(id, "british", ROAD.at(DA - GAP * i), "infantry", { ech: "X", t: T_COL - 0.1 + 0.08 * i, fade: 0.3 });
  march(id, ROAD.sub(DA - GAP * i, DB - GAP * i, 10), T_COL + 0.1, END - T_COL - 0.1, { ...DUST, dustSize: 12 }); });
Object.keys(BW1).forEach((id, i) => march(id, [BW1[id], BW2[id]], T_COL + 0.3 + 0.15 * i, 1.0, { dust: false, trail: false }));
// "He counted": gold tick marks pop above the passing boxes one by one
const TICK = (id, t) => { const el = B.units[id].el, d = document.createElement("div");
  d.style.cssText = "position:absolute;left:50%;top:-34px;width:6px;height:22px;margin-left:-3px;background:#f3cf5a;border-radius:2px;box-shadow:0 0 8px rgba(255,212,90,.9),0 0 0 1.5px rgba(40,28,8,.8);opacity:0;pointer-events:none";
  (el.querySelector(".blk") || el).parentElement.appendChild(d);
  tl.fromTo(d, { opacity: 0, scaleY: 0.2 }, { opacity: 1, scaleY: 1, duration: 0.15, ease: "back.out(2)", immediateRender: false }, t); tl.to(d, { opacity: 0, duration: 0.4 }, W_.wrote); SFX("tick", t + 0.02); };
COL.forEach((id, i) => TICK(id, W_.cnt + 0.15 + 0.35 * i));
// the count: one card, three lines on their words
{ const el = scr(`<div style="box-sizing:border-box;width:420px;padding:16px 22px 14px;background:linear-gradient(170deg,#E6DEC5,#D2C6A3);border:1.5px solid #4E4532;border-radius:3px;box-shadow:inset 0 0 0 4px #DED5BA,inset 0 0 0 5px #7D7158,0 10px 24px rgba(0,0,0,.45);font-family:'GM Cinzel',serif;font-weight:700;color:#1E180E;text-align:center">
    <div class="a" style="font-size:44px;line-height:1.1;letter-spacing:.04em">17 REGIMENTS</div><div class="b" style="font-size:30px;line-height:1.25;letter-spacing:.06em;color:#8e2a2a">1 BATTERY</div><div class="c" style="font-size:30px;line-height:1.25;letter-spacing:.06em;color:#8e2a2a">500 CAVALRY</div></div>`,
    "right:58px;top:63px;display:flex;justify-content:center;transform-origin:50% 30%;", W_.k17, null, { autoAlpha: 0 });
  slam(el, W_.k17, { from: 1.35, shake: false, until: W_.wrote - 0.1 });
  [[".b", W_.bat], [".c", W_.k500]].forEach(([s, t]) => { const q = el.querySelector(s); gsap.set(q, { autoAlpha: 0 }); tl.fromTo(q, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.3, immediateRender: false }, t); }); }
// "wrote it down, and sent it off": a courier mark at Buford rides east down the Manassas-Gainesville road
UNITF("cr", "allies", MGR[0], "cavalry", { ech: "", t: W_.wrote, fade: 0.25 }); gsap.set(B.units.cr.el.querySelector(".blk"), { scale: 0.6, transformOrigin: "50% 50%" });
march("cr", MGR, W_.sent, END - W_.sent - 0.1, { dustSize: 8, dustOp: 0.45, trail: false });
SFX("hit", W_.wrote + 0.05);
// the note: PASSED THROUGH GAINESVILLE / THREE QUARTERS OF AN HOUR AGO, each line on its words
{ const el = scr(`<div style="box-sizing:border-box;min-width:760px;padding:18px 40px 16px;background:linear-gradient(170deg,#E9E1C8,#D2C6A3);border:1.5px solid #4E4532;border-radius:3px;box-shadow:inset 0 0 0 4px #DED5BA,inset 0 0 0 5px #7D7158,0 12px 28px rgba(0,0,0,.5);text-align:center;color:#1E180E;transform:rotate(-1deg)">
    <div class="a" style="font-family:'GM Cinzel',serif;font-weight:700;font-size:40px;letter-spacing:.06em;line-height:1.2">PASSED THROUGH GAINESVILLE</div>
    <div class="b" style="font-family:'GM Cinzel',serif;font-weight:700;font-size:40px;letter-spacing:.06em;line-height:1.2">THREE QUARTERS OF AN HOUR AGO</div></div>`,
    "left:0;right:0;bottom:120px;display:flex;justify-content:center;transform-origin:50% 50%;", W_.passed, null, { autoAlpha: 0 });
  slam(el, W_.passed, { from: 1.3, shake: false, until: END - 0.2 }); const q = el.querySelector(".b"); gsap.set(q, { autoAlpha: 0 });
  tl.fromTo(q, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.3, immediateRender: false }, W_.tq); }
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32], { show: true });
}
