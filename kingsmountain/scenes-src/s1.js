// S1 (k-1), Kings Mountain (Battle 30) = THE LANDING of the opening dive. Style W borrow look (LOCK v2 = r22), content only. No gunfire.
// Build (from kingsmountain/): python3 kit/build_scene.py s1 kmwide k-1 k-1 --borrow --inset km14
// TIME BASE: the narration has a 1.0 s lead-in: SCENE s = FILM s - 1.0. Timeline of the film's opening (coordinator, 2026-12-23): orbit title,
//   desk to ~17 s, THE DIVE on "One hour later, that army no longer existed" (17.24-20.4), so this scene is only SEEN from the seam (film 19.9 s)
//   to the cut to s2 (20.97 s). dive/films/kingsmountain.json: sw 18.5, landing 19.9 film; here SW = 17.5.
// Voice (word_times.json, scene s): "One hour later," 16.24 | "that army no longer existed." 17.36 ("existed" 18.58-19.22).
// Beats: from the hand-off the Loyalists' three red boxes stand on the crest, ringed by eight blue boxes; the ring CLOSES on them as the
//   sentence ends (scene 18.66-19.5); "Kings Mountain" (spoken at film 15.8) is carved large under the ridge; a slow push-in after the hold.
//   The red boxes stay: s2 starts with them on the same crest (the test's red army vanished here and jumped back in one cut).
{
const P = "k-1";
const _p = [at(P, "One hour later"), at(P, "no longer existed")];   // (the phrases, checked to exist)
LIVING({ clouds: 0.1, light: "afternoon", lightK: 0.15 });
const LB = INSET("km14", { s0: 2.2, s1: 2.8, close: true });
const PP = (x, y) => [LB.box[0] + x * LB.k, LB.box[1] + y * LB.k], SP = (s) => s / LB.k;   // km14 map px / scale -> kmwide map px / scale
// camera: CEND = the dive's landKey (km14 x3.2), held SW + 0.75 .. SW + 1.8 for the locked seam, then a slow push-in
const SW = 17.5, LAND = [1440, 810], TGT = PP(...LAND), KL = 3.2;
const KEYS = [[0, TGT[0] - 150, TGT[1] - 110, 1.05], [SW - 1.4, TGT[0] - 75, TGT[1] - 55, 1.15, "sine.inOut"], [SW, TGT[0], TGT[1] - 1, SP(KL) * 0.8, "power2.in"],
  [SW + 0.75, ...TGT, SP(KL), "power2.out"], [SW + 1.8, ...TGT, SP(KL), "none"], [END, ...PP(1440, 812), SP(3.42), "sine.in"]];
CAM_KEYS = KEYS;
BW.dateNow("7 OCTOBER 1780");   // (hidden in scenes_v5: the date slip already reads 7 OCTOBER 1780 when the dive starts)
// under the dive: nothing is seen; the ridge on km14: axis A -> B (65.9 px), RK(u, d) = fraction u along the crest, d px off it (d > 0 = NW)
const A = [1412, 826], Bq = [1469, 793], LAB = Math.hypot(Bq[0] - A[0], Bq[1] - A[1]), AX = [(Bq[0] - A[0]) / LAB, (Bq[1] - A[1]) / LAB], NN = [AX[1], -AX[0]];
const RK = (u, d) => [A[0] + AX[0] * u * LAB + NN[0] * d, A[1] + AX[1] * u * LAB + NN[1] * d];
[-0.06, 0.5, 1.06].forEach((u, i) => UNIT("r" + i, "british", PP(...RK(u, 0)), "infantry", { ech: "" }));
const RING = [[-0.12, -1], [0.5, -1], [1.12, -1], [-0.12, 1], [0.5, 1], [1.12, 1]], T0 = SW + 1.16, TD = 0.84;
RING.forEach(([u, s], i) => { UNIT("b" + i, "allies", PP(...RK(u, s * 52)), "infantry", { ech: "" }); B.move("b" + i, T0, TD, ...PP(...RK(u, s * 35)), "sine.inOut"); });
[[-1.0, -0.72], [2.0, 1.72]].forEach(([u0, u1], i) => { UNIT("b" + (6 + i), "allies", PP(...RK(u0, 0)), "infantry", { ech: "" }); B.move("b" + (6 + i), T0, TD, ...PP(...RK(u1, 0)), "sine.inOut"); });
PLACE_LABEL("Kings Mountain", TGT, 15.0, { size: 88, dy: 222, hold: 99 });   // the word was spoken at film 15.8; large (the test's 38 px did not read on a phone)
camera(KEYS);
}
