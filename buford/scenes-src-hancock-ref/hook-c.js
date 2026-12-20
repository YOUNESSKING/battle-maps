// HOOK-C (hook-2), Winfield Scott Hancock #26. Style W borrow look (LOCK v2 = r22). Build (from hancock/):
//   python3 kit/build_scene.py hook-c gettys hook-2 hook-2 --borrow
// Models: ../custer/scenes-src/hook-c.js (gettys cannon shot), scenes-src-stuart-ref/hook-a.js (cards, rings). Map `gettys` (z14). 17.51 s.
// Voice (voice.wav silences + syllable timing, scene s = film s - 13.81): "Two days later," 0.03-1.19 | "from that hill and the ridge beside it,"
//   1.33-2.69 | pause 2.69-3.12 | "the same army broke Pickett's Charge," 3.12-5.38 ("Pickett's Charge" ~4.14) | pause 5.38-6.03 (GUN 1) |
//   "one of the most famous charges in American history." 6.03-8.93 | pause 8.93-9.60 (GUN 2) | "About twelve and a half thousand men came at it
//   across a mile of open ground." 9.61-14.06 ("twelve and a half thousand" ~9.97, "men" ~10.9, "a mile" ~12.94) | pause 14.06-14.72 (GUN 3) |
//   "About half of them did not come back." 14.72-16.67 ("did not come back" ~15.8) | silence to 17.51.
// Beats: frame 0 (white flash cut, the flash-forward) = 3 July: the Union fish-hook in blue from Culp's Hill over Cemetery Hill down Cemetery Ridge
//   (infantry + 2 guns), Lee's line in red on Seminary Ridge; "Two days later": the plaque rolls to 3 JULY 1863; "from that hill and the ridge
//   beside it": an ink trace runs along the fish-hook (+ the gold ring on Cemetery Hill); "Pickett's Charge": stamp PICKETT'S CHARGE (the narrator's
//   words) and the red line steps off Seminary Ridge across the open fields toward the Angle; GUN 1 / 2 / 3 (blue guns on the ridge, in the voice
//   pauses, no impact boom: it would land on the words); "twelve and a half thousand": card 12,500 / MEN, + ACROSS 1 MILE on "a mile"; the red line
//   halts at the Emmitsburg Road (~60 screen px short of the blue line); "About half": the red boxes are hit; "did not come back": three wiped out, four
//   rout back west; card ABOUT HALF LOST (lower third). ONE smoke preset (cannon). No hero name.
// FIX1 (pilot critics A+B): no unspoken ridge labels: a gold ring on "that hill", the ridge traced from the hill down to the Round Tops and pulsed on
//   "the ridge beside it"; the red line steps off Seminary Ridge on "broke" (3.78), crosses the fields and the Emmitsburg Road and halts ~40 screen px
//   short of the blue line on "open ground" (13.45); hit on "About half", wiped / routed on "did not come back"; guns ~0.25 s earlier (5.22 / 8.78 /
//   13.90, at the word ends) so the tails clear the next words; THE ARMIES sub "defending" / "Pickett's Charge"; tag 36 px.
{
const H2 = "hook-2";
const _p = [at(H2, "Two days later"), at(H2, "from that hill and the ridge beside it"), at(H2, "Pickett's Charge"), at(H2, "broke Pickett's Charge"), at(H2, "the ridge beside it"), at(H2, "open ground"), at(H2, "one of the most famous charges"),
  at(H2, "twelve and a half thousand"), at(H2, "across a mile of open ground"), at(H2, "About half of them"), at(H2, "did not come back")];
const W_ = { days: 0.03, hill: 1.33, thathill: 1.6, ridge: 2.05, broke: 3.78, pick: 4.14, famous: 6.03, k125: 9.97, men: 10.9, mile: 12.94, open: 13.45, half: 14.72, back: 15.8 };
const G1 = 5.22, G2 = 8.78, G3 = 13.90;     // fix1: the guns ~0.25 s earlier, at the word ends (voice.wav: words fade out ~5.3 / ~8.7 / ~13.95), so the tails clear the next words
LIVING({ clouds: 0.1 });
const goldTrace = (pts, t, until, w = 2.2) => { const d = "M" + pts.map((q) => q.join(" ")).join(" L"), g = document.createElementNS(NSs, "g");
  g.innerHTML = `<path d="${d}" fill="none" stroke="rgba(30,22,8,.75)" stroke-width="${w * 2.1}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#e8c463" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  OVL.appendChild(g); const ps = [...g.querySelectorAll("path")], L = ps[0].getTotalLength();
  gsap.set(ps, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } }); gsap.set(g, { opacity: 0 });
  tl.to(g, { opacity: 1, duration: 0.15 }, t); tl.to(ps, { attr: { "stroke-dashoffset": 0 }, duration: 1.1, ease: "sine.inOut" }, t); tl.to(g, { opacity: 0, duration: 0.5 }, until); return g; };
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: o.op ?? 1, duration: o.fade ?? 0.35 }, o.t); return id; };
// ---------------------------------------------------------------------------------------------------------------------------------
// 3 July: the Union fish-hook (gettys px), the two guns in the line near the Angle
// ---------------------------------------------------------------------------------------------------------------------------------
const UB = { u0: [1188, 790], u1: [1122, 752], u2: [1076, 778], u3: [1048, 838], u4: [1020, 878], u5: [1020, 958], u6: [1024, 1040], u7: [1026, 1100], u8: [1030, 1205] };
Object.entries(UB).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
const GN = { g0: [1022, 918], g1: [1022, 998] };
Object.entries(GN).forEach(([id, p]) => UNIT(id, "allies", p, "artillery", { ech: "" }));
// Lee's line on Seminary Ridge (Pettigrew + Trimble north, Pickett south at Spangler's Woods) -> the Emmitsburg Road (Codori), the Angle ahead
const R0 = [[893, 785], [888, 818], [880, 851], [866, 884], [855, 917], [847, 950], [842, 984]];
const R1 = [[1004, 822], [990, 852], [978, 884], [980, 914], [978, 944], [978, 970], [980, 998]];   // fix1: across the Emmitsburg Road, ~40 screen px short of the blue line
const RID = R0.map((p, i) => UNIT("r" + i, "british", p, "infantry", { ech: "XX" }));
const TSTEP = W_.broke, TARR = W_.open;   // fix1: steps off on "broke", arrives on "open ground"
const DUST = { dustSize: 7, dustOp: 0.4, trail: false };
RID.forEach((id, i) => march(id, [R0[i], R1[i]], TSTEP + 0.05 * i, TARR - TSTEP - 0.05 * i, DUST));
const rAt = (i, t) => { const u = Math.max(0, Math.min(1, (t - TSTEP - 0.05 * i) / (TARR - TSTEP - 0.05 * i))); return [R0[i][0] + (R1[i][0] - R0[i][0]) * u, R0[i][1] + (R1[i][1] - R0[i][1]) * u]; };
SIDEFLAG("us", [1105, 905], 0); SIDEFLAG("gb", [790, 830], 0);
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: the whole field (Culp's Hill .. Little Round Top, Seminary Ridge .. Cemetery Ridge), then a push onto the Angle with the advancing line
// ---------------------------------------------------------------------------------------------------------------------------------
const C0 = [975, 975, 1.72], C1 = [970, 960, 1.8], C2 = [985, 915, 2.25], C3 = [978, 905, 2.3];
camera([[0, ...C0], [W_.pick, ...C1, "sine.inOut"], [G2 - 0.15, 979, 940, 2.0, "sine.inOut"], [G2 + 0.05, 979, 940, 2.0, "none"], [G3 - 0.6, ...C2, "sine.inOut"], [G3 + 0.05, ...C2, "none"], [END, ...C3, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
// white flash cut (the flash-forward), plaque 3 JULY 1863, THE ARMIES
// ---------------------------------------------------------------------------------------------------------------------------------
{ const fl = document.createElement("div"); fl.style.cssText = "position:absolute;inset:0;background:#fffaf0;pointer-events:none"; SCN.insertBefore(fl, document.getElementById("credit"));
  gsap.set(fl, { autoAlpha: 0.85 }); tl.to(fl, { autoAlpha: 0, duration: 0.3, ease: "power2.out" }, 0.02); SFX("whoosh", 0); }
{ const PQ = BW.date("July 1863", 0, null, false); tl.getTweensOf(PQ).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ, { autoAlpha: 1, y: 0 }); }
BW.date("3 JULY 1863", W_.days + 0.1); SFX("tick", W_.days + 0.2);
BW.legend(0, W_.k125 - 0.2, [{ name: "Union", sub: "defending", color: "#2c57b7" }, { name: "Confederates", sub: "Pickett's Charge", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
// "from that hill and the ridge beside it": the fish-hook traced in ink + the gold ring on Cemetery Hill
// fix1: "that hill" = the ring; "the ridge beside it" = the ridge line traced from the hill down to the Round Tops, then pulsed (no unspoken labels)
// fix r1 (critic A 10): the trace runs ~40 px east of the boxes (behind the line, on the ridge crest), not through them; ink width 1.6
{ const g = goldTrace([[1118, 795], [1094, 822], [1078, 860], [1064, 902], [1060, 960], [1061, 1040], [1063, 1120], [1067, 1215]], W_.ridge, W_.broke + 1.4, 1.6);
  tl.to(g, { opacity: 0.35, duration: 0.22, ease: "sine.inOut", yoyo: true, repeat: 3 }, W_.ridge + 0.85); }
{ const C = [1097, 753], c = document.createElementNS(NSs, "circle"); c.setAttribute("cx", C[0]); c.setAttribute("cy", C[1]); c.setAttribute("r", 30);
  Object.entries({ fill: "none", stroke: "#f3cf5a", "stroke-width": 3.5, opacity: 0 }).forEach(([k, v]) => c.setAttribute(k, v));
  c.style.filter = "drop-shadow(0 0 6px rgba(255,212,90,.9))"; OVL.appendChild(c);
  tl.to(c, { attr: { opacity: 1 }, duration: 0.25 }, W_.thathill); tl.fromTo(c, { attr: { r: 30 } }, { attr: { r: 46 }, duration: 0.6, ease: "sine.out", immediateRender: false }, W_.thathill);
  tl.to(c, { attr: { opacity: 0 }, duration: 0.5 }, W_.thathill + 1.0); }
// "Pickett's Charge": the stamp (the narrator's words) over the stepping-off line
wstampL("PICKETT'S CHARGE", 870, 735, W_.pick + 0.05, W_.pick + 3.0, null, 36);
// ---------------------------------------------------------------------------------------------------------------------------------
// the guns (ONE preset: cannon). No impact boom (the impact at +0.5 s would land on the words): the fire cue only, the dust stays visual.
// ---------------------------------------------------------------------------------------------------------------------------------
const FR = (t) => Math.ceil(t * 30 - 1e-6) / 30;
const SHOTS = [[GN.g0, G1, 2], [GN.g1, G2, 4], [GN.g0, G3, 3]].map(([g, t, ri]) => ({ g, t: FR(t), ri, aim: rAt(ri, FR(t) + 0.5) }));
SHOTS.forEach((s, k) => { SFX("fire", s.t); BW.cannon([s.g[0] - 12, s.g[1] - 4], s.t, s.aim, { unit: s.g === GN.g0 ? "g0" : "g1", impact: 0.5, target: s.aim, impactOff: [30, k === 1 ? -8 : 8] }); });   // fix r1 (critic A 12): the dust on the open ground in FRONT (east) of the red line, between the lines
// ---------------------------------------------------------------------------------------------------------------------------------
// cards: 12,500 / MEN (+ ACROSS 1 MILE on "a mile"), then ABOUT HALF LOST (lower third) on "did not come back"
// ---------------------------------------------------------------------------------------------------------------------------------
const CARD = (big, l1) => `<div style="box-sizing:border-box;width:330px;min-height:130px;padding:12px 18px 12px;background:linear-gradient(170deg,#E6DEC5,#D2C6A3);border:1.5px solid #4E4532;border-radius:3px;box-shadow:inset 0 0 0 4px #DED5BA,inset 0 0 0 5px #7D7158,0 10px 24px rgba(0,0,0,.45);font-family:'GM Cinzel',serif;font-weight:700;color:#1E180E;text-align:center">
  <div class="v" style="font-size:62px;line-height:1;letter-spacing:.04em;font-variant-numeric:lining-nums">${big}</div><div class="l1" style="font-size:20px;letter-spacing:.2em;color:#8e2a2a;margin-top:6px">${l1}</div></div>`;
const CARDAT = (big, l1, t, tl1, until, css = "right:58px;top:63px;") => { const el = scr(CARD(big, l1), css + "display:flex;justify-content:center;transform-origin:50% 30%;", t, null, { autoAlpha: 0 });
  slam(el, t, { from: 1.35, shake: false, until }); const q = el.querySelector(".l1"); gsap.set(q, { autoAlpha: 0 });
  tl.fromTo(q, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.3, immediateRender: false }, tl1); return el; };
{ const el = CARDAT("12,500", "MEN", W_.k125 + 0.03, W_.men, G3 - 0.25), q = document.createElement("div");
  q.style.cssText = "font-family:'GM Cinzel',serif;font-weight:700;font-size:20px;letter-spacing:.2em;color:#1E180E;margin-top:4px;opacity:0"; q.textContent = "ACROSS 1 MILE";
  el.firstElementChild.appendChild(q); tl.fromTo(q, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, immediateRender: false }, W_.mile + 0.05); }
{ const el = CARDAT("ABOUT HALF", "LOST", W_.back + 0.03, W_.back + 0.35, END + 1, "left:0;right:0;bottom:70px;");
  el.firstElementChild.style.width = "440px"; el.querySelector(".v").style.fontSize = "52px"; }
// "About half of them": the red line is hit along its whole front; "did not come back": three are wiped out, four rout back to Seminary Ridge
RID.forEach((id, i) => BW.hit(id, W_.half + 0.1 + 0.07 * i, { from: i < 4 ? GN.g0 : GN.g1, at: R1[i], loss: 0.1 }));
[1, 3, 5].forEach((i, k) => BW.wipe("r" + i, W_.back + 0.05 + 0.1 * k, { from: GN.g0, at: R1[i] }));
[0, 2, 4, 6].forEach((i, k) => BW.rout("r" + i, W_.back + 0.1 + 0.08 * k, { dir: [-1, 0.05 * (k - 1.5)], n: 4 }));
// gun smoke: ONE preset (cannon); K = 1 / the camera scale at the shots; the cloud drifts east, away from the red line
BW.gl({ mpu: 8, volley: BW.smoke("cannon", { K: 1 / 2.05, cwind: [16, -5], capBoxes: SHOTS.map((s) => BW.capBox("target", [s.aim[0] - 14, s.aim[1] - 10, s.aim[0] + 14, s.aim[1] + 10], s.t + 0.4, END + 1)).concat(Object.values(GN).map((g) => BW.capBox("target", [g[0] - 14, g[1] - 10, g[0] + 14, g[1] + 10], G1 - 0.1, END + 1))) }) });
}
