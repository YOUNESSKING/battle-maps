// M2B (m2-3, m2-4), John Buford #28, MOVE 2 THE FORD: out of the fog at Beverly's Ford, dawn 9 June 1863; Davis's charge into the camps;
// St. James Church. Style W borrow look (LOCK v2 = r22), smoke preset "cannon" (Stuart's horse artillery).
// Build (from buford/): python3 kit/build_scene.py m2b brandy m2-3 m2-4 --borrow
// Map `brandy` (z13) = Stuart #25 m3b coordinates, colours SWAPPED (Union BLUE, Confederates RED). Map px: Beverly's Ford 1603,491; the ford road
//   1603,491 -> 1544,532 -> 1533,560 -> 1497,585 -> St. James Church 1465,649; big woods 1490-1575 x 580-675; Fleetwood 1365,729.
// FACTS (FACT_NOTES move 2): Stuart's cavalry the best in the war for two years; 9 June ~4:30 am Buford across Beverly's Ford in the fog;
//   Col. Benjamin "Grimes" Davis led, charged up the road into the camps, killed in the first fight; his men drove on to St. James Church, where
//   Stuart's brigades + horse artillery formed and stopped Buford in the open fields. Fog only near the ford at dawn (gone before the church fight).
// Beats (spoken words, scene s; voice pauses 3.26-3.71, 6.42-7.17, 8.35-8.68, 10.70-11.17, 15.28-15.95, 19.45-19.81, 21.55-22.29 | m2-4 from
//   22.25: 24.84-25.41, 27.58-28.01, 29.34-29.68, 33.00-33.57, 33.87-34.21, 37.59-37.90, end 40.25-40.94):
//   frame 0 = m2a's end (the camps, Stuart's banner at Fleetwood, Buford's wing on the far bank with his banner); dawn light, a pale fog wash on
//   the ford; a red picket box drops in at the ford. "the best in the war": the camp boxes pulse; "doing the attacking": Stuart's banner pulses.
//   "ninth of June": plaque 9 JUNE 1863; "half past four": the watch 4:30 Dawn. "Buford's troopers came across": the lead box crosses the ford
//   (dust), the others follow; "out of the fog": the fog thins, the picket is hit and falls back; "Davis": tag DAVIS on the lead box; "charged
//   straight up the road": it charges up the road (stops ~45 px short of the camp). m2-4 "The charge burst into": the camp box is hit, both camp
//   boxes scatter back SW; "Davis was shot down": BW.hit on the DAVIS box, the tag greys; "his men drove on": the blue boxes push down the road
//   into the fields; "St. James Church": label; "Stuart's brigades": the red boxes form a line north of the church; "horse artillery": two red kit
//   gun boxes; the line west -> east: DAVIS, b3, the infantry, Buford; the guns fire in the pauses after "formed fast," (37.6) and at the end (40.3); "stopped Buford in the open fields": the blue line halts.
{
const P3 = "m2-3", P4 = "m2-4";
const T_BEST = at(P3, "the best in the war"), T_ATT = at(P3, "doing the attacking"), T_9 = at(P3, "ninth of June"), T_430 = at(P3, "half past four"),
  T_BUFT = at(P3, "Buford's troopers came"), T_FOG = at(P3, "out of the fog"), T_LEAD = at(P3, "His lead brigade"), T_DAV = at(P3, "Davis, charged"),
  T_UP = at(P3, "straight up the road");
const T_BURST = at(P4, "The charge burst"), T_SHOT = at(P4, "Davis was shot down"), T_DROVE = at(P4, "his men drove on"), T_CH = at(P4, "St. James Church"),
  T_THERE = at(P4, "Stuart's brigades"), T_ART = at(P4, "his horse artillery"), T_STOP = at(P4, "stopped Buford");
const S1 = Math.ceil(37.63 * 30 - 1e-6) / 30, S2 = Math.ceil(40.3 * 30 - 1e-6) / 30;   // the guns: pauses 37.59-37.90 and 40.25-40.94
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.03, light: "morning" });
const MAPLAYER = (src, x, y, w, h, t = 0, until) => { const d = document.createElement("img"); d.src = src;
  d.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;pointer-events:none`;
  const r2 = document.getElementById("relief2"); WORLD.insertBefore(d, r2 ? r2.nextSibling : OVL);
  if (t > 0.05) { gsap.set(d, { autoAlpha: 0 }); tl.to(d, { autoAlpha: 1, duration: 1.4, ease: "sine.inOut" }, t); }
  if (until != null) tl.to(d, { autoAlpha: 0, duration: 0.8 }, until); return d; };
MAPLAYER("assets/media/fleetwood_ridge.png", 1230, 520, 240, 280);
LIGHT("day", T_BURST, 4.0, 0.4);
const C0 = [1560, 545, 1.8], CEND = [1480, 580, 1.9];   // C0 = m2a's last framing; CEND = m2c frame 0
camera([[0, ...C0], [T_9, 1570, 530, 1.85, "sine.inOut"], [T_BUFT + 0.4, 1590, 505, 2.1, "power2.inOut"], [T_UP, 1580, 512, 2.1],
  [T_BURST + 0.8, 1535, 540, 2.0, "power2.inOut"], [T_DROVE + 0.3, 1530, 545, 2.0], [T_CH + 0.6, 1485, 570, 1.95, "power2.inOut"],
  [S1 - 0.6, 1482, 575, 1.92], [S2 + 0.04, 1482, 576, 1.92], [END, ...CEND, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
// plaque: m2a's JUNE 1863 at frame 0; the day on "ninth of June", the watch on "half past four"
{ const el = BW.date("June", 0, null, false, { month: "1863", day: "June", note: "x" }); tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }   // full r1 (critic A nice 4): the two-line plaque "1863 / June" (was caps JUNE 1863)
BW.date("9 JUNE 1863", T_9 + 0.05); SFX("tick", T_9 + 0.15);
BW.time(T_430 + 0.1, { hands: "04:30", header: "9 JUNE 1863", label: "Dawn" }); SFX("tick", T_430 + 0.2);
BW.legend(0, END + 1, [{ name: "Union", sub: "Buford's wing", color: "#2c57b7" }, { name: "Confederates", sub: "Stuart's cavalry", color: "#bc2528" }]);
NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m2a's end: the camps (Stuart's banner on his HQ at Fleetwood), Buford's wing on the far bank (his banner)
const CAMP = { cL: [1390, 520], cJ: [1520, 548], cH: [1300, 690], hq: [1372, 700] };
Object.entries(CAMP).forEach(([id, p]) => UNIT(id, "british", p, "cavalry", { ech: id === "hq" ? "" : "X" }));
const STU = BANNER("stuart", "Jeb Stuart", "gb", "hq", 0, { side: "up" });
const BW0 = { bu: [1660, 420, "cavalry"], dv: [1668, 478, "cavalry"], b3: [1730, 500, "cavalry"], bi: [1735, 440, "infantry"] };
Object.entries(BW0).forEach(([id, [x, y, ty]]) => UNIT(id, "allies", [x, y], ty, { ech: id === "bu" ? "" : "X", name: id === "dv" ? "DAVIS" : undefined, nameAt: T_DAV + 0.05 }));
const BUF = BANNER("buford", "John Buford", "us", "bu", 0, { side: "ne" });
// the picket at the ford (drops in as the camps pulse)
const PK0 = [1578, 514];
UNIT("pk", "british", PK0, "cavalry", { ech: "", t: 0.6 });
// the dawn fog: a light pale wash on the ford only, gone before the church fight
// full r1 (critic A #4): the round white blob read as a render smear -> low river haze: thin, soft, elongated bands laid ALONG the Rappahannock
//   through the ford (the river runs ~56 deg here, NNW -> SSE), ~40 % at most, off the unit boxes; gone before the church fight
{ const HZ = [[1586, 452, 300, 52, 0.42], [1612, 492, 240, 40, 0.34], [1566, 420, 200, 34, 0.26]].map(([x, y, w, h, op]) => {
    const F = GG.pin(`<div style="position:absolute;left:${-w / 2}px;top:${-h / 2}px;width:${w}px;height:${h}px;border-radius:50%;transform:rotate(56deg);filter:blur(5px);background:radial-gradient(closest-side,rgba(232,234,226,${op}),rgba(232,234,226,${(op * 0.5).toFixed(2)}) 55%,rgba(232,234,226,0))"></div>`, x, y, {});
    gsap.set(F, { autoAlpha: 1 }); return F; });
  HZ.forEach((F, i) => { tl.to(F, { autoAlpha: 0, duration: 3.2, ease: "sine.inOut" }, T_FOG + 0.4 + 0.25 * i); }); }
// "For two years, Stuart's cavalry had been the best in the war": the camp boxes pulse; "doing the attacking": his banner pulses
["cL", "cJ", "cH", "hq"].forEach((id, i) => PULSE(BLK(id), T_BEST + 0.1 + i * 0.08, 1.18));
PULSE(STU.firstElementChild, T_ATT + 0.1, 1.15);
// "Buford's troopers came across Beverly's Ford instead, out of the fog": the lead box over the ford (dust), the others follow
const FORD = [[1622, 482], [1603, 491], [1586, 503]];
march("dv", [BW0.dv.slice(0, 2), ...FORD], T_BUFT + 0.05, T_FOG - T_BUFT + 0.2, { trail: false, dustSize: 20, dustOp: 0.45 });
BW.hit("pk", T_FOG + 0.3, { from: [1586, 503], at: PK0, loss: 0.08, marks: 1, until: T_BURST });
march("pk", [PK0, [1548, 530], [1536, 556], [1497, 588], [1468, 618]], T_FOG + 0.8, 2.8, { trail: false, dustSize: 16, dustOp: 0.4 });
march("b3", [BW0.b3.slice(0, 2), [1660, 476], [1630, 482]], T_FOG + 0.2, 2.6, { trail: false, dustSize: 18, dustOp: 0.4 });
march("bi", [BW0.bi.slice(0, 2), [1690, 452], [1650, 468]], T_FOG + 0.5, 2.6, { trail: false, dustSize: 16, dustOp: 0.3 });
// "Colonel Benjamin Grimes Davis, charged straight up the road": the DAVIS box charges (stops ~45 px short of the camp box)
const HIT = [1556, 522];
march("dv", [[1586, 503], [1570, 512], HIT], T_UP - 0.1, 1.2, { trail: false, dustSize: 22, dustOp: 0.5 });
// m2-4 "The charge burst into the Confederate camps": the camp box is hit; both camp boxes scatter back SW
BW.hit("cJ", T_BURST + 0.15, { from: HIT, at: CAMP.cJ, loss: 0.08, marks: 1, until: END });
const J = { cL: [1400, 598], pk: [1445, 590], cJ: [1490, 580] };
march("cJ", [CAMP.cJ, [1505, 556], J.cJ], T_BURST + 0.6, 1.4, { trail: false, dustSize: 18, dustOp: 0.45 });
march("cL", [CAMP.cL, [1392, 550], J.cL], T_BURST + 0.8, 1.6, { trail: false, dustSize: 18, dustOp: 0.4 });
// "Davis was shot down in the first fight": hit on the DAVIS box, his tag greys
BW.hit("dv", T_SHOT + 0.3, { from: J.cJ, at: HIT, loss: 0.08, marks: 1, until: END });
{ const tg = B.units.dv.el.querySelector(".tag"); if (tg) tl.to(tg, { backgroundColor: "#6d6a64", color: "#e6e2d8", duration: 0.4 }, T_SHOT + 0.5); }
SFX("hit", T_SHOT + 0.35);
// "but his men drove on": the blue boxes come down the road into the open fields (the marches end before the guns fire)
const RL = { dv: [1440, 520], b3: [1492, 508], bi: [1545, 500], bu: [1596, 470] };   // Davis's men drove on furthest (west end)
march("dv", [HIT, [1530, 526], [1490, 528], RL.dv], T_DROVE + 0.1, 2.4, { trail: false, dustSize: 18, dustOp: 0.4 });
march("b3", [[1630, 482], [1603, 491], [1572, 500], [1530, 506], RL.b3], T_DROVE + 0.3, 2.8, { trail: false, dustSize: 18, dustOp: 0.4 });
march("bi", [[1650, 468], [1622, 482], [1603, 491], [1572, 498], RL.bi], T_DROVE + 1.4, 2.8, { trail: false, dustSize: 16, dustOp: 0.3 });
march("bu", [BW0.bu.slice(0, 2), [1630, 450], RL.bu], T_DROVE + 0.4, 2.6, { trail: false, dustSize: 16, dustOp: 0.35 });
// "to a little brick church on a rise, St. James Church": label
PLACE_LABEL("St. James Church", [1465, 649], T_CH + 0.05, { dx: 50, dy: 26, size: 24 });
// "There, Stuart's brigades and his horse artillery formed fast": the red line north of the church; his reserve beside the church
march("cH", [CAMP.cH, [1340, 660], [1380, 640]], T_THERE + 0.05, 2.0, { trail: false, dustSize: 18, dustOp: 0.4 });
march("pk", [[1468, 618], J.pk], T_THERE + 0.1, 1.2, { trail: false, dustSize: 16, dustOp: 0.35 });
const A1 = [1330, 560], A2 = [1548, 572];
UNIT("a1", "british", A1, "artillery", { ech: "", t: T_ART + 0.05 });
UNIT("a2", "british", A2, "artillery", { ech: "", t: T_ART + 0.25 });
// the guns fire at the blue line in the voice pauses (the locked kit sound on the flash frame + the impact)
const TG1 = RL.bi, TG2 = RL.dv;
// full r1 (critic B #1): the S1 shot (film 371.50) sat in a 0.32 s mid-sentence gap and its boom covered "stopped Buford": dropped (flash + sound);
//   the one real pause after "fields." (film 374.11-374.86) keeps the S2 shot
void S1; void TG1;
SFX("fire", S2); SFX("impact", S2 + 0.5);
BW.cannon([A1[0] + 6, A1[1] - 4], S2, TG2, { unit: "a1", impact: 0.5, target: TG2, impactOff: [-34, -10] });
BW.hit("dv", S2 + 0.55, { from: A1, at: TG2, loss: 0.06, marks: 1, until: END });
// "and stopped Buford in the open fields": the blue line pulses (halted), his banner pulses
["dv", "b3", "bi"].forEach((id, i) => PULSE(BLK(id), T_STOP + 0.4 + i * 0.08, 1.15));
PULSE(BUF.firstElementChild, T_STOP + 0.6, 1.12);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26, 30, 34, 38], { show: true });
// gun smoke: ONE preset (cannon); K = 1 / the camera scale at the shots; the cloud drifts away from the targets (south, behind the guns)
BW.gl({ mpu: 8, volley: BW.smoke("cannon", { K: 1 / 1.92, cwind: [-6, 15.5], capBoxes: [BW.capBox("target", [1420, 480, 1570, 540], S2 + 0.4, END + 1)] }) });
}
