// smoke test (coordinator): one unit, one banner, a volley
LIVING({ clouds: 0.08 });
camera([[0, 1650, 780, 1.6], [END, 1660, 785, 1.65]]);
UNIT("j1", "allies", PLACE("deep_cut"), "infantry", { ech: "XX" });
UNIT("u1", "british", [PLACE("deep_cut")[0] + 120, PLACE("deep_cut")[1] + 40], "infantry", { ech: "XX" });
BANNER("longstreet", "James Longstreet", "sc", "j1", 0.5, { side: "up" });
BW.dateNow("29 AUGUST 1862");
BW.musketVolley([[PLACE("deep_cut")[0] - 30, PLACE("deep_cut")[1]], [PLACE("deep_cut")[0] + 30, PLACE("deep_cut")[1]]], 2.0, 0.6, 12, { seed: 3 });
BW.legend(0, END + 1, [{ name: "Confederates", sub: "Jackson's wing", color: "#2c57b7" }, { name: "Union", sub: "Pope's army", color: "#bc2528" }]);
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 3.1, wind: [42, -6] }) });
