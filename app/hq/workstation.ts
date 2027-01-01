import * as T from "three";
import { group, type Kit, batch, surface } from "./geometry";
import type { Panel } from "./displays";

export function workstation(parent: T.Scene, k: Kit, panel: Panel) {
  const {
    box,
    ball,
    plane,
    tube,
    dark,
    wood,
    cyan,
    silver,
    ice,
    gold,
    shade,
    wire,
  } = k;
  const desk = group(parent);
  box(desk, dark, 0.4, 0.725, -0.72, 4.42, 0.123, 1.4, 0.05);
  box(desk, cyan, 0.4, 0.784, -0.72, 4.43, 0.019, 1.408, 0.009);
  box(desk, wood, 0.4, 0.834, -0.72, 4.45, 0.085, 1.42, 0.041);
  box(desk, "#202736", 0.4, 0.39, -0.29, 3.99, 0.64, 0.31, 0.043);
  for (let i = 0; i < 89; i++)
    box(desk, dark, -1.551 + i * 0.044, 0.39, -0.126, 0.028, 0.619, 0.024);
  box(desk, silver, 0.4, 0.089, -0.3, 4, 0.06, 0.33);
  for (const x of [-1.39, 2.19]) {
    box(desk, dark, x, 0.42, -0.8, 0.46, 0.746, 1.03, 0.059);
    box(desk, silver, x, 0.047, -0.8, 0.38, 0.088, 0.94, 0.028);
  }
  shade(desk, 0.4, 0.009, -0.72, 6.8, 3.6);
  const logo = plane(desk, k.logo, 0.68, 0.425, -0.102, 0.423, 0.423);
  logo.userData.target = "about";
  k.glow(desk, "#00bfff", 0.4, 0.79, 0.014, 5, 0.21);
  box(desk, "#141f2c", 0.9, 0.88, -0.875, 2.76, 0.012, 0.902);
  for (let i = 0; i < 3; i++) {
    const x = -1.381 + i * 0.69,
      z = i === 1 ? -0.858 : -0.727;
    panel(desk, i, x, 1.245, z, 0.659, (1 - i) * 0.354);
    box(desk, dark, x, 1.061, z - 0.073, 0.067, 0.33, 0.046);
    box(desk, silver, x, 0.895, z - 0.026, 0.34, 0.025, 0.211, 0.012);
    wire(
      desk,
      dark,
      0.009,
      [x, 1.12, z - 0.08],
      [x + 0.1, 0.91, z - 0.143],
      [x + 0.23, 0.885, -1.13],
      [-1.4, 0.88, -1.23],
    );
    shade(desk, x, 0.89, z, 0.73, 0.58);
  }
  const laptop = group(desk, 1.59, 0.887, -0.732, -0.47);
  box(laptop, silver, 0, 0.016, 0, 0.684, 0.032, 0.44, 0.015);
  const lid = panel(laptop, 3, 0, 0.226, -0.224, 0.65);
  lid.rotation.x = -0.16;
  box(laptop, dark, 0, 0.033, -0.046, 0.624, 0.005, 0.223);
  box(laptop, "#6a798f", 0, 0.033, 0.138, 0.235, 0.006, 0.12);
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 14; i++)
      box(
        laptop,
        "#374253",
        -0.282 + i * 0.043,
        0.039,
        -0.13 + j * 0.041,
        0.038,
        0.01,
        0.035,
      );
  shade(laptop, 0, 0.004, 0, 1, 0.84);
  const kb = group(desk, 0.77, 0.889, -0.928, Math.PI);
  box(kb, dark, 0, 0.017, 0, 0.735, 0.034, 0.249, 0.016);
  box(kb, cyan, 0, 0.034, 0, 0.711, 0.004, 0.229);
  for (let i = 0; i < 16; i++)
    for (let j = 0; j < 5; j++) {
      if (j === 4 && i > 4 && i < 11) continue;
      const space = j === 4 && i === 4;
      box(
        kb,
        i === 0 || j === 0 ? "#566888" : "#26354a",
        -0.325 + i * 0.0434 + (space ? 0.13 : 0),
        0.048,
        -0.09 + j * 0.045,
        space ? 0.3 : 0.04,
        0.025,
        0.041,
        0.004,
      );
    }
  ball(desk, silver, 0.208, 0.908, -0.917, 0.064, 0.035, 0.105);
  box(desk, dark, 0.21, 0.939, -0.869, 0.012, 0.012, 0.045);
  const tablet = group(desk, 0.35, 0.891, -0.273, -0.16);
  box(tablet, dark, 0, 0, 0, 0.446, 0.022, 0.265, 0.011);
  plane(
    tablet,
    k.lit(
      "#fff",
      surface(384, 216, (c) => {
        c.fillStyle = "#102951";
        c.fillRect(0, 0, 384, 216);
        c.fillStyle = "white";
        c.font = "bold 25px monospace";
        c.fillText("KASUZAZ   /   MYT", 19, 47);
        c.fillStyle = "#4beaff";
        for (let i = 0; i < 35; i++)
          c.fillRect(20 + i * 10, 179, 6, -50 - 36 * Math.sin(i * 0.7));
      }),
    ),
    0,
    0.012,
    0,
    0.421,
    0.24,
  ).rotation.x = -1.57;
  const phone = group(desk, 2.135, 0.917, -0.384, -0.45);
  phone.rotation.x = -0.23;
  box(phone, dark, 0, 0.154, 0, 0.17, 0.325, 0.03, 0.014);
  plane(
    phone,
    k.lit(
      "#fff",
      surface(192, 390, (c) => {
        const g = c.createLinearGradient(0, 0, 130, 390);
        g.addColorStop(0, "#1062ac");
        g.addColorStop(1, "#05112b");
        c.fillStyle = g;
        c.fillRect(0, 0, 192, 390);
        c.textAlign = "center";
        c.fillStyle = "white";
        c.font = "bold 38px sans-serif";
        c.fillText("Hello", 96, 99);
        c.drawImage(k.logo.map!.image as HTMLImageElement, 38, 140, 116, 116);
        c.font = "18px sans-serif";
        c.fillText("Contact ↗", 96, 349);
      }),
    ),
    0,
    0.155,
    0.016,
    0.153,
    0.298,
  ).userData.target = "contact";
  box(desk, silver, 2.135, 0.899, -0.39, 0.2, 0.032, 0.133);
  const tower = group(desk, 2.281, 0.88, -1.072, -0.23);
  box(tower, dark, 0, 0.357, 0, 0.382, 0.715, 0.53, 0.043);
  box(tower, "#070f1d", 0, 0.35, 0.264, 0.332, 0.625, 0.02, 0.01);
  for (let i = 0; i < 2; i++) {
    tube(
      tower,
      cyan,
      0,
      0.201 + i * 0.294,
      0.276,
      0.129,
      0.012,
      1,
      40,
    ).rotation.x = 1.57;
    tube(
      tower,
      dark,
      0,
      0.201 + i * 0.294,
      0.283,
      0.12,
      0.014,
      1,
      40,
    ).rotation.x = 1.57;
    for (let j = 0; j < 9; j++)
      box(
        tower,
        "#2c3d52",
        0,
        0.201 + i * 0.294,
        0.29,
        0.014,
        0.213,
        0.005,
      ).rotation.z = j * 0.349;
  }
  for (let i = 0; i < 2; i++) {
    box(
      desk,
      dark,
      -0.801,
      0.914 + i * 0.075,
      -0.313,
      0.73,
      0.07,
      0.267,
      0.012,
    );
    for (let j = 0; j < 12; j++) {
      box(
        desk,
        silver,
        -1.091 + j * 0.05,
        0.908 + i * 0.075,
        -0.18,
        0.036,
        0.032,
        0.008,
      );
      box(
        desk,
        j % 3 ? cyan : gold,
        -1.091 + j * 0.05,
        0.934 + i * 0.075,
        -0.177,
        0.016,
        0.006,
        0.008,
      );
    }
  }
  // Headset on a cradle, and a jointed task light
  const phones = group(desk, -1.52, 0.883, -0.354, 0.58);
  tube(phones, silver, 0, 0.164, 0, 0.012, 0.328);
  tube(phones, dark, 0, 0.015, 0, 0.11, 0.03);
  wire(
    phones,
    dark,
    0.021,
    [-0.15, 0.15, 0],
    [-0.126, 0.31, 0],
    [0, 0.366, 0],
    [0.126, 0.31, 0],
    [0.15, 0.15, 0],
  );
  for (const s of [-1, 1])
    for (const [i, m] of [dark, silver, cyan, dark].entries())
      tube(
        phones,
        m,
        s * (0.122 + i * 0.019),
        0.152,
        0,
        0.096 - i * 0.007,
        0.035,
      ).rotation.z = 1.57;
  const lamp = group(desk, -1.649, 0.88, -1.168);
  tube(lamp, dark, 0, 0.019, 0, 0.131, 0.038);
  wire(
    lamp,
    silver,
    0.018,
    [0, 0, 0],
    [-0.078, 0.45, 0],
    [0.035, 0.719, 0],
    [0.49, 0.875, 0],
  );
  box(lamp, dark, 0.53, 0.852, 0, 0.55, 0.06, 0.119, 0.028);
  box(lamp, ice, 0.53, 0.822, 0, 0.51, 0.013, 0.09);
  k.glow(lamp, "#8edfff", 0.53, 0.802, 0.065, 0.78, 0.214);
  batch(desk);
}
