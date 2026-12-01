// BR (br-1), Longstreet #22, BRIDGE: Fredericksburg, 13 Dec 1862 (defence first). Style W borrow look (lock v2 = r22).
// Build (from longstreet/): python3 kit/build_scene.py br fredsburg br-1 br-1 --borrow
// FACTS (script / FACTCHECK): Longstreet's men held Marye's Heights, three ranks deep behind the stone wall at its foot (the sunken road);
//   about fourteen assaults, none reached the wall; more than 7,000 fell in front of it. The assaults were in the afternoon: NO fog (the
//   13 Dec fog is attested only for the early morning). fredsburg map px: the town 1493,763; the wall (sunken road) ~1377,819 -> 1408,910;
//   Marye's Heights 1304,825 (GNIS) / Brompton 1383,867.
// br-1 (close, s ~3.3): frame 0 = the blue line behind the wall (front row) with a second row on the slope, the first red wave marching out of the
//   town (units on screen in the first second). "Longstreet": his banner on the heights; each red wave crosses the plain, the wall fires (auto-aimed
//   volleys), the wave is hit and routed short of the wall, the next wave comes out of the town. "thirteenth of December": plaque; "Marye's
//   Heights": label; "three ranks deep": the blue rows pulse; "a stone wall": ink trace along the sunken road; "fourteen assaults": small card
//   ~14 ASSAULTS; "Not one reached the wall": the last wave breaks; "more than seven thousand men fell": caption 7,000+ FELL.
{
const P = "br-1";
const T_LS = at(P, "Longstreet had learned"), T_DEF = at(P, "on defense"), T_13 = at(P, "thirteenth of December"), T_FXB = at(P, "at Fredericksburg"),
  T_MH = at(P, "Marye's Heights"), T_3R = at(P, "three ranks deep"), T_WALL = at(P, "a stone wall"), T_FOOT = at(P, "at its foot"),
  T_SENT = at(P, "The Union sent"), T_14 = at(P, "fourteen assaults"), T_NOT = at(P, "Not one reached the wall"), T_7K = at(P, "more than seven thousand"),
  T_FELL = at(P, "fell in front of it");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.25 });
camera([[0, 1440, 856, 3.2], [T_13, 1434, 858, 3.3], [T_MH - 0.3, 1405, 852, 3.1, "power2.inOut"], [T_WALL, 1420, 864, 3.35, "power2.inOut"], [T_7K, 1434, 862, 3.25], [END, 1436, 860, 3.2]]);
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.18) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
BW.dateNow("30 AUGUST 1862");
B.date("13 DECEMBER 1862", T_13 + 0.05); SFX("tick", T_13 + 0.15);
BW.legend(0.6, T_14 - 0.3, [{ name: "Confederates", sub: "Longstreet's corps", color: "#2c57b7" }, { name: "Union", sub: "Burnside's army", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// the wall (the baked sunken road, else the fact-check line), the blue rows behind it
const SR = (GD.bake.roads || []).find((r) => r.id === "sunken"), WALL = SR ? SR.paths[0].slice().sort((a, b) => a[1] - b[1]) : LLYT([[38.3010, -77.4690], [38.2990, -77.4688], [38.2970, -77.4685], [38.2950, -77.4680]]);
const WX = (y) => { for (let i = 1; i < WALL.length; i++) { const a = WALL[i - 1], b = WALL[i]; if (y <= b[1] || i === WALL.length - 1) return a[0] + (b[0] - a[0]) * Math.min(1, Math.max(0, (y - a[1]) / Math.max(1, b[1] - a[1]))); } return WALL[0][0]; };
const ROWY = [834, 868, 902];
const FRONT = ROWY.map((y) => [WX(y) - 14, y]), SECOND = [[WX(851) - 52, 851], [WX(886) - 50, 886]];
FRONT.forEach((p, i) => UNIT("b" + (i + 1), "allies", p, "infantry", { ech: "X" }));
SECOND.forEach((p, i) => UNIT("s" + (i + 1), "allies", p, "infantry", { ech: "X" }));
BANNER("longstreet", "James Longstreet", "sc", [WX(868) - 90, 872], T_LS + 0.1, { side: "west" });
// the red waves: out of the town, across the plain, stopped ~45 px short of the wall
const WAVES = [["a", 0.2, [T_DEF - 0.2, T_DEF + 0.9], T_13 + 0.6], ["b", T_FXB - 0.6, [T_3R, T_3R + 1.1], T_WALL + 0.4], ["c", T_WALL - 0.2, [T_14 + 0.2, T_14 + 1.2], T_NOT + 0.4]];
const ST = [[1482, 812], [1494, 848], [1500, 884]];
WAVES.forEach(([w, t0, [v1, v2], tr], k) => { const ids = [0, 1, 2].map((i) => w + (i + 1));
  ids.forEach((id, i) => { const p0 = ST[i], p1 = [WX(ROWY[i]) + 46 + (k === 1 ? 6 : 0), ROWY[i] + (k - 1) * 4];
    UNIT(id, "british", p0, "infantry", { ech: "X", t: t0 > 0.3 ? t0 + i * 0.12 : 0 });
    march(id, [p0, p1], t0 + 0.3 + i * 0.12, v1 - t0 - 0.5, { dustSize: 18, dustOp: 0.3, trail: false });
    BW.hit(id, v1 + 0.35 + i * 0.08, { from: FRONT[i], at: p1, loss: 0.12, marks: 2, until: END + 1 });
    BW.hit(id, v2 + 0.35 + i * 0.08, { from: FRONT[i], at: p1, loss: 0.14, marks: 2, shaken: true, until: END + 1 });
    BW.rout(id, tr + i * 0.15, { dir: [0.9, -0.35], n: 4, seed: 60 + k * 3 + i }); });
  // the wall fires twice per wave (auto-aim at the nearest red box), the wave answers once
  BW.musketVolley(FRONT.map((p) => [p[0] + 12, p[1]]), v1, 0.6, 22, { seed: 70 + k, shake: ids });
  BW.musketVolley(ids.map((id, i) => [WX(ROWY[i]) + 40, ROWY[i]]), v1 + 0.75, 0.45, 8, { seed: 80 + k });
  BW.musketVolley(FRONT.map((p) => [p[0] + 12, p[1]]), v2, 0.6, 18, { seed: 90 + k, shake: ids }); });
// labels and beats on their words
PLACE_LABEL("Marye's Heights", PLACE("maryes_heights"), T_MH + 0.05, { dx: -170, dy: -20, size: 26 });
[...FRONT.map((_, i) => "b" + (i + 1)), "s1", "s2"].forEach((id, i) => PULSE(B.units[id].el.querySelector(".blk"), T_3R + 0.1 + i * 0.1));
inkTrace(WALL, T_WALL + 0.1, T_WALL + 3.3, 3.0).setAttribute("stroke", "#efe3c8");
// "fourteen assaults": a small ledger-style card (THE ARMIES has stepped out)
const C14 = scr0(`<div style="padding:12px 40px 14px;background:rgb(18,16,12);border-top:6px solid #c9b48a;font-family:Oswald;font-weight:700;color:#f7f3ea;text-align:center;box-shadow:0 20px 44px rgba(0,0,0,.6)">
  <div style="font-size:64px;letter-spacing:.06em;line-height:1.05;color:#ff8a80">~14 <span style="color:#f7f3ea">ASSAULTS</span></div></div>`,
  "left:0;right:0;top:120px;display:flex;justify-content:center;");
slam(C14, T_14 + 0.05, { from: 1.4, shake: 3, until: T_7K - 0.4 });
// "more than seven thousand men fell in front of it"
B.caption("7,000+ FELL", T_7K + 0.1, END);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18], { show: true });
// ---------------------------------------------------------------------------------------------------------------------------------
BW.tilt([[0, 6, 1.05], [END, 6.5, 1.055]]);
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 3.3, wind: [36, 22] }) });
}
