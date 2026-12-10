// TEST (map agent, Wayne #24): the kit draws the east basemap; one unit on PLACE("pittsburgh"), camera s 0.9. Not a film scene.
// Build (from wayne/): python3 kit/build_scene.py test-east east --dur 4 --src test-east --borrow
LIVING({ clouds: 0.06, light: "day" });
{ const p = PLACE("pittsburgh"); camera([[0, p[0], p[1], 0.9], [END, p[0] + 6, p[1], 0.9]]);
  UNIT("t1", "allies", p, "infantry", { ech: "X", name: "TEST" }); }
