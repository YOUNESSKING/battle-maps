// END (end-1, end-2), Custer #23: the Little Bighorn, 25 June 1876 (the opposite of all three), then the method and the final question.
// Style W borrow look (LOCK v2 = r22), content only. Respectful and factual: no slam, no hatching, no gunfire, no Native portraits or names.
// Build (from custer/): python3 kit/build_scene.py end lbh end-1 end-2 --borrow ; python3 tools/flag_dates.py end (US 37-star)
// Map `lbh` (z14, open plains, no roads, no baked names). Map px: Last Stand Hill 1182,224; Calhoun Hill 1295,329; Ford B (Medicine Tail) 1306,603;
//   Weir Point 1581,825; Reno Hill 1766,1050; Ford A (Reno's crossing) 1728,1366; village south 1686,1234 / centre 1462,1000 / north 1335,638 (on
//   the river line: the lodges are drawn on the WEST bank, beside it); Reno Creek comes in from the east near Ford A.
// FACTS (FACT_NOTES ending): 7th Cavalry ~600, split into three battalions (Reno, Benteen, Custer; names not spoken: no tags); a village of
//   Lakota, Cheyenne and Arapaho; warriors 1,100-2,500+ (not shown as a number: "without knowing how many"); one of the greatest Native American
//   victories; Custer's five companies, ~210 men, no survivors; Custer 36; the Black Hills taken by the Agreement of 1877 (within a year), land the
//   Fort Laramie Treaty of 1868 had guaranteed. Not said or shown: "massacre", Native leader names or portraits, any flag for the Native side.
// Beats (spoken words; voice pauses from audio/voice.wav, scene s):
//   end-1 frame 0: the quiet valley, the village lodges along the west bank (the village was there all along: no label yet), plaque 9 APRIL 1865.
//   "eighteen seventy-six": plaque 25 JUNE 1876; "Little Bighorn": the carved river name; "Custer did the opposite": the blue regiment rides in
//   from the south-east along Reno Creek, Custer's banner; "into three parts": it splits (Reno toward the ford + the village's south end, Benteen
//   south-west, Custer north along the bluffs), three thin blue arrows; "Lakota, Cheyenne and Arapaho families": the village label + THE ARMIES;
//   "without knowing how many warriors were there": the focus light over the village; "raced ahead, where no help could reach him": Custer's
//   column far north alone (camera follows); "came out to defend their village": red boxes from the village surround the northern column on the
//   ridge (Calhoun Hill / Last Stand Hill); "were killed": the blue boxes fade (wipe), Custer's banner fades; "about two hundred and ten": card
//   ~210; "Within a year": plaque 1877, the camera pulls back; "took the Black Hills": caption THE BLACK HILLS TAKEN.
//   end-2: "Strike together. Hit the rear. Get there first.": the method card lights 1-2-3 on the words; BW.O.engage.final (the three numbered
//   cards on "One", "Two", "three"; "1, 2 OR 3?" + the comments line on "Tell us in the comments"; the next-commander line on its words); the
//   cards leave ~1.2 s after "Tell us" (clean map for the end screen; the corner subscribe on "Subscribe" clears within ~2 s).
// Voice pauses (scene s): 1.07-1.25, 2.62-2.95, 4.27-4.66, 6.51-7.00, 9.00-9.75, 13.41-14.00, 16.44-16.76, 18.83-19.23, 21.37-21.83,
//   22.77-22.93, 24.14-24.83, 30.47-31.15, 34.32-34.70, 36.37-36.99, 38.18-38.68, 39.36-39.62, 42.46-42.88, 44.80-45.61, 46.40-46.68,
//   47.32-47.59, 48.44-48.84, 50.69-51.24, 53.39-53.79, 55.50-55.70, 58.02-58.51, 62.10-62.50, 64.51-.
{
const P1 = "end-1", P2 = "end-2";
const T_1876 = Math.max(at(P1, "eighteen seventy-six"), 2.95), T_LBH = at(P1, "Little Bighorn"), T_OPP = Math.max(at(P1, "Custer did the opposite"), 7.0),
  T_SPLIT = at(P1, "He split his regiment"), T_THREE = at(P1, "into three parts"), T_RODE = Math.max(at(P1, "He rode for a huge village"), 14.0),
  T_FAM = Math.max(at(P1, "Lakota, Cheyenne"), 15.4), T_KNOW = Math.max(at(P1, "without knowing"), 19.23), T_RACED = Math.max(at(P1, "And he raced ahead"), 21.83),
  T_NOHELP = Math.max(at(P1, "where no help could reach him"), 22.93), T_DEF = Math.max(at(P1, "came out to defend"), 25.6), T_WON = at(P1, "won one of the greatest"),
  T_KILLED = at(P1, "were killed"), T_210 = Math.max(at(P1, "about two hundred and ten"), 34.7), T_36 = Math.max(at(P1, "He was thirty-six"), 36.99),
  T_YEAR = Math.max(at(P1, "Within a year"), 38.68), T_BH = at(P1, "took the Black Hills"), T_TREATY = at(P1, "land a treaty");
const T_STRIKE = at(P2, "Strike together"), T_HIT = at(P2, "Hit the rear"), T_GET = at(P2, "Get there first"), T_SO = at(P2, "So which was"),
  T_ONE = at(P2, "One, the countercharge"), T_TWO = at(P2, "Two, the sweep"), T_THREE2 = at(P2, "Or three"), T_TELL = Math.max(at(P2, "Tell us in the comments"), 58.51),
  T_WHICH = Math.max(at(P2, "which commander we should cover next"), 60.0), T_SUB = Math.max(at(P2, "Subscribe"), 62.5);
const T_CLEAN = T_TELL + 1.2;   // the final cards leave ~1 s after "1, 2 OR 3?": clean map for the end screen
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "afternoon", lightK: 0.2 });
camera([[0, 1600, 900, 1.0], [T_LBH, 1610, 910, 1.02], [T_OPP + 0.4, 1700, 1050, 1.1, "power2.inOut"], [T_THREE + 1.0, 1660, 1000, 1.05],
  [T_KNOW, 1560, 900, 1.0, "power2.inOut"], [T_RACED + 0.2, 1500, 760, 1.05], [T_DEF + 0.6, 1290, 420, 1.45, "power2.inOut"], [T_KILLED, 1270, 380, 1.55],
  [T_36, 1272, 384, 1.55], [T_YEAR + 1.6, 1520, 820, 0.9, "power2.inOut"], [T_SO, 1540, 820, 0.88], [END, 1546, 822, 0.87]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const LEN = (pts) => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
// fix r1 (critic A R5): 1876 from frame 0 (the year of "Eleven years later"); the day on "twenty-fifth of June, eighteen seventy-six"
BW.dateNow("1876");
BW.date("25 JUNE 1876", T_1876 + 0.05); SFX("tick", T_1876 + 0.15);
BW.date("1877", T_YEAR + 0.05); SFX("tick", T_YEAR + 0.15);
BW.legend(T_FAM + 1.0, T_SO - 0.4, [{ name: "7th Cavalry", sub: "Custer", color: "#2c57b7" }, { name: "Lakota · Cheyenne · Arapaho", sub: "the village", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// the village: lodge marks along the WEST bank (there from frame 0; the label only on its words); they fade before the end screen
const LODGE_LINES = [[[1652, 1286], [1630, 1186], [1590, 1112], [1530, 1062], [1460, 1052], [1408, 980], [1380, 906], [1344, 870]], [[1290, 712], [1268, 660], [1250, 616]]];
const LODGES = [];
LODGE_LINES.forEach((L, li) => { const tot = LEN(L), n = Math.round(tot / 13); for (let k = 0; k <= n; k++) { let d = tot * k / n, i = 1;
  while (i < L.length - 1 && d > Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])) { d -= Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); i++; }
  const a = L[i - 1], b = L[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, q = Math.min(1, d / l), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
  [-1, 1].forEach((side, r) => { const h = Math.sin((k * 7 + r * 3 + li * 11) * 12.9898) * 43758.5453, j = h - Math.floor(h);
    LODGES.push([a[0] + (b[0] - a[0]) * q + nx * side * (10 + 8 * j) + (j - 0.5) * 6, a[1] + (b[1] - a[1]) * q + ny * side * (10 + 8 * j)]); }); } });
const LODGE_EL = LODGES.map(([x, y]) => { const el = GG.pin(`<svg width="15" height="17" viewBox="-5 -9 10 11" style="display:block;overflow:visible"><path d="M0 -8 L4.6 1.6 L-4.6 1.6 Z" fill="#e9dfc6" stroke="#6b2a1e" stroke-width="0.9"/>
  <path d="M0 -8 L1.6 1.6 L-1.6 1.6 Z" fill="#bc2528" opacity=".85"/><path d="M-1.2 -9.6 L0 -7.6 L1.2 -9.6" stroke="#3a2a18" stroke-width=".6" fill="none"/></svg>`, x, y, {}); gsap.set(el, { autoAlpha: 1 }); return el; });
tl.to(LODGE_EL, { autoAlpha: 0, duration: 1.2 }, T_STRIKE - 0.6);
// ---------------------------------------------------------------------------------------------------------------------------------
// "Custer did the opposite of all three": the regiment rides in from the south-east along Reno Creek (one column), Custer's banner
const IN = [[2190, 1360], [2080, 1330], [1980, 1314], [1890, 1300]];
const COL = ["cu1", "cu2", "cu3", "rn1", "rn2", "bt1"];
COL.forEach((id, i) => { const p0 = [IN[0][0] + i * 46, IN[0][1] + i * 6]; UNIT(id, "allies", p0, "cavalry", { ech: "", t: T_OPP - 0.3 + i * 0.08 });
  march(id, [p0, ...IN.slice(1).map((p) => [p[0] + i * 44, p[1] + i * 4])], T_OPP + 0.2, T_THREE - T_OPP - 0.4, { trail: false, dustSize: 20, dustOp: 0.4 }); });
const SPLIT = (id) => { const i = COL.indexOf(id); return [IN[3][0] + i * 44, IN[3][1] + i * 4]; };
const CUS = BANNER("custer", "George A. Custer", "us", "cu1", T_OPP + 0.15, { side: "nw" });
// "into three parts": Reno toward the ford and the village's south end; Benteen south-west; Custer north along the bluffs east of the river
march("rn1", [SPLIT("rn1"), [1960, 1350], [1830, 1372], [1756, 1366], [1712, 1330]], T_THREE + 0.1, 5.6, { trail: false, dustSize: 20, dustOp: 0.4 });
march("rn2", [SPLIT("rn2"), [2010, 1366], [1880, 1392], [1790, 1392], [1752, 1360]], T_THREE + 0.2, 5.6, { trail: false, dustSize: 20, dustOp: 0.4 });
march("bt1", [SPLIT("bt1"), [2080, 1380], [2000, 1450], [1930, 1520]], T_THREE + 0.3, 5.0, { trail: false, dustSize: 20, dustOp: 0.4 });
arw({ pts: [[1940, 1330], [1840, 1360], [1760, 1360]], side: "carth", t: T_THREE + 0.15, dur: 1.0, width: AW(1.05, 8) });
arw({ pts: [[2090, 1360], [2030, 1420], [1960, 1490]], side: "carth", t: T_THREE + 0.3, dur: 1.0, width: AW(1.05, 8) });
arw({ pts: [[1880, 1270], [1830, 1170], [1790, 1080]], side: "carth", t: T_THREE + 0.45, dur: 1.0, width: AW(1.05, 8) });
// Custer's column north along the bluffs (east of the river): to Weir Point, then "raced ahead" far north to the ridge
const BLUFF = [[1890, 1300], [1820, 1170], [1780, 1060], [1690, 940], [1590, 830], [1500, 720], [1440, 610], [1390, 500], [1340, 410], [1300, 340], [1250, 290], [1196, 236]];
const ENDS = { cu1: 0, cu2: 1, cu3: 2 };
Object.entries(ENDS).forEach(([id, k]) => { const path = [SPLIT(id), ...BLUFF.slice(1, BLUFF.length - k)];
  const mid = path.findIndex((p) => p[1] <= 830);   // Weir Point
  march(id, path.slice(0, mid + 1), T_THREE + 0.2 + k * 0.25, T_RACED - T_THREE - 0.4, { trail: false, dustSize: 20, dustOp: 0.4, n: 40 });
  march(id, path.slice(mid), T_RACED + 0.1 + k * 0.15, T_DEF - T_RACED - 0.2, { trail: false, dustSize: 22, dustOp: 0.45, n: 40 }); });
// "Little Bighorn": the carved river name
RIVER("little_bighorn", "Little Bighorn", T_LBH + 0.05, { near: [1560, 1000], side: "above" });
// "a huge village of Lakota, Cheyenne and Arapaho families": the label; "without knowing how many warriors were there": the light over it
PLACE_LABEL("Lakota &middot; Cheyenne &middot; Arapaho", [1470, 1130], T_FAM + 0.05, { dx: -60, dy: 0, size: 26 });
focus([1500, 1020], 230, T_KNOW + 0.05, T_RACED + 0.6);
tl.fromTo(LODGE_EL, { scale: 1 }, { scale: 1.35, duration: 0.3, yoyo: true, repeat: 1, ease: "power2.out", stagger: 0.004, immediateRender: false }, T_KNOW + 0.3);
// "came out to defend their village": red boxes from the village surround the northern column on the ridge
const RC = [1240, 296], RING = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => [RC[0] + 118 * Math.cos(a * Math.PI / 180), RC[1] + 100 * Math.sin(a * Math.PI / 180)]);
const FROM = RING.map((p) => [p[0] + 70, p[1] + 380]);   // the same ring shape, out of the village north end: no box crosses another
const W = RING.map((p, i) => { const id = "w" + i, f = FROM[i]; UNIT(id, "british", f, "cavalry", { ech: "", t: T_DEF - 0.2 + i * 0.08 });
  const via = [(f[0] + p[0]) / 2, (f[1] + p[1]) / 2];
  march(id, [f, via, p], T_DEF + 0.1 + i * 0.1, T_WON - T_DEF + 1.6, { trail: false, dustSize: 20, dustOp: 0.45 }); return id; });
// "Custer and every man in his five companies were killed": the blue boxes fade (no gore), his banner fades
["cu3", "cu2", "cu1"].forEach((id, i) => BW.wipe(id, T_KILLED + 0.1 + i * 0.25, { at: BLUFF[BLUFF.length - 3 + i], marks: 0 }));
tl.to(CUS, { autoAlpha: 0, duration: 1.4 }, T_KILLED + 0.4);
// "about two hundred and ten of them": the card
{ const GC = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:68px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">ABOUT 210 KILLED</div>`, "", 380, T_210 + 0.05, T_36 + 0.2);
  GC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; }
// "Within a year": the camera pulls back; the ring and the other columns leave; "took the Black Hills": the caption on its words
hideU([...W, "rn1", "rn2", "bt1"], T_YEAR + 0.2);
B.caption("THE BLACK HILLS TAKEN", T_BH + 0.05, T_BH + 3.3);
// ---------------------------------------------------------------------------------------------------------------------------------
// fix r1 (critic B F8): the plaque fades out on "Strike together": the recap and the end-screen tail are clean
tl.to(BW.O.root.querySelector(".pdate"), { autoAlpha: 0, duration: 0.6 }, T_STRIKE - 0.1);
// end-2: the method card lights 1-2-3 on the spoken lines
GG.METHOD = ["STRIKE TOGETHER", "HIT THE REAR", "GET THERE FIRST"]; GG.METHOD_TITLE = "THE CUSTER METHOD";
{ const MC = GG.method(3, T_STRIKE - 0.2, T_SO - 0.2, [T_STRIKE - 0.05, T_HIT - 0.05, T_GET - 0.05]); MC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; MC.style.top = "210px"; }
// the final question (locked overlay; silent, so the kit SFX are added here): numbered cards on the spoken numbers, "1, 2 OR 3?" on "Tell us",
// the next-commander line on its words; the cards + dim leave at T_CLEAN; the corner subscribe on "Subscribe", cleared within ~2 s
BW.O.engage.final({ moves: [["THE COUNTERCHARGE", "1863"], ["THE SWEEP", "1864"], ["THE LAST ROAD", "1865"]], tShow: T_SO - 0.1, tNums: [T_ONE, T_TWO, T_THREE2],
  q: "WHICH WAS HIS GREATEST MOVE?", ask: "1, 2 OR 3?", tAsk: T_TELL - 0.1, extra: "TELL US WHICH COMMANDER WE SHOULD COVER NEXT", tExtra: T_WHICH - 0.2,
  tSub: T_SUB - 0.3, subUntil: T_SUB + 2.2, until: T_CLEAN });
{ const EF = [...BW.O.root.querySelectorAll(".eng-fin")].pop(), hd = EF.querySelector(".sb");   // "TELL US IN THE COMMENTS" only on its words
  gsap.set(hd, { autoAlpha: 0 }); tl.fromTo(hd, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_TELL); }
[T_ONE, T_TWO, T_THREE2].forEach((t) => SFX("hit", t)); SFX("hit", T_TELL - 0.1);
[1.28, 1.6, 1.85].forEach((d) => SFX("tick", T_SUB - 0.3 + d));
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32, 38, 44], { show: true });
}
