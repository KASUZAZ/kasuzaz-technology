import * as T from "three";
import { batch, group, seeded, surface, type Kit } from "./geometry";
import type { Panel } from "./displays";

export function room(
  scene: T.Scene,
  k: Kit,
  panel: Panel,
  photos: T.Texture[],
) {
  const {
    box,
    tube,
    ball,
    plane,
    lit,
    glow,
    shade,
    grain,
    dark,
    silver,
    cyan,
    wood,
    gold,
    ice,
  } = k;
  const room = group(scene),
    rand = seeded(740);
  const floor = grain("#4b5666", 0.119),
    tile = grain("#384657", 0.09);
  box(room, dark, 0, -0.06, 0, 12, 0.1, 10);
  for (let j = 0; j < 10; j++)
    for (let i = 0; i < 8; i++)
      box(room, floor, -5.25 + i * 1.5, -0.025, -4.5 + j, 1.495, 0.05, 0.996);
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 6; i++)
      box(room, tile, -5 + i * 2, 3.65, -4 + j * 2, 1.988, 0.1, 1.985);
  box(room, dark, 0, 3.723, 0, 12, 0.15, 10);
  for (const s of [-1, 1]) {
    for (const x of [-4.1, 0, 4.1]) {
      box(room, dark, x, 3.56, 2.15 * s, 2.96, 0.08, 0.28);
      box(room, ice, x, 3.516, 2.15 * s, 2.85, 0.017, 0.19);
      glow(room, "#a1deff", x, 3.504, 2.15 * s, 4, 0.86).rotation.x = 1.57;
    }
    for (let i = -4; i < 5; i++)
      tube(room, i % 2 ? gold : ice, i * 1.23, 3.57, s * 4.23, 0.082, 0.054);
  }
  const wall = (x: number, z: number, width: number, yaw: number) => {
    const w = group(room, x, 0, z, yaw);
    box(w, dark, 0, 1.8, -0.096, width, 3.6, 0.138);
    const n = Math.ceil(width / 1.18);
    for (let i = 0; i < n; i++)
      for (let j = 0; j < 3; j++)
        box(
          w,
          tile,
          -width / 2 + ((i + 0.5) * width) / n,
          0.6 + j * 1.2,
          -0.02,
          width / n - 0.012,
          1.19,
          0.047,
        );
    box(w, silver, 0, 0.071, 0.014, width, 0.142, 0.046);
    box(w, cyan, 0, 0.157, 0.027, width, 0.011, 0.024);
    box(w, dark, 0, 3.433, 0.078, width, 0.261, 0.166);
    box(w, gold, 0, 3.304, 0.158, width, 0.018, 0.021);
    glow(w, "#ffb066", 0, 3.24, 0.17, width * 1.5, 0.928, 0.5);
    return w;
  };
  wall(-2.5, -5, 7, 0);
  wall(-6, 0, 10, Math.PI / 2);
  wall(6, 0, 10, -Math.PI / 2);
  wall(0, 5, 12, Math.PI);
  // Recessed glazing with thin reflected strips
  const glass = new T.MeshPhysicalMaterial({
    color: "#b7dfff",
    transparent: true,
    opacity: 0.075,
    roughness: 0.16,
    metalness: 0.32,
    depthWrite: false,
  });
  plane(room, glass, 3.5, 1.8, -4.96, 5, 3.6);
  for (let i = 0; i <= 3; i++) {
    box(room, dark, 1 + i * 1.66, 1.8, -4.96, 0.073, 3.6, 0.172);
    box(room, silver, 1 + i * 1.66, 1.8, -4.866, 0.017, 3.59, 0.018);
    if (i !== 3)
      glow(
        room,
        "#9deaff",
        1.37 + i * 1.66,
        2.9,
        -4.81,
        0.059,
        2.1,
        0.17,
      ).rotation.z = -0.36;
  }
  for (const y of [0.149, 3.45]) {
    box(room, dark, 3.5, y, -4.96, 5, 0.307, 0.32);
    box(room, silver, 3.5, y, -4.787, 5, 0.061, 0.04);
  }
  box(room, wood, 3.49, 0.325, -4.941, 5, 0.07, 0.426);
  // Wall sign
  for (let i = 0; i < 33; i++)
    box(
      room,
      i % 3 ? wood : "#704634",
      -2.63 + i * 0.104,
      1.732,
      -4.962,
      0.063,
      3.13,
      0.082,
    );
  box(room, dark, -0.956, 2.34, -4.875, 3.01, 1.34, 0.121, 0.055);
  const sign = surface(1024, 376, (c) => {
    c.fillStyle = "#081325";
    c.fillRect(0, 0, 1024, 376);
    c.fillStyle = "#f8fcff";
    c.font = "bold 128px Arial";
    c.fillText("KASUZAZ", 322, 197);
    c.fillStyle = "#94daff";
    c.font = "bold 44px Arial";
    c.fillText("T E C H N O L O G Y", 332, 265);
    c.globalCompositeOperation = "screen";
    c.drawImage(k.logo.map!.image as HTMLImageElement, 33, 46, 275, 275);
  });
  plane(
    room,
    lit("#fff", sign),
    -0.956,
    2.34,
    -4.81,
    2.87,
    1.06,
  ).userData.target = "about";
  glow(room, "#388cff", -1, 2.25, -4.91, 6, 2.48, 0.52);
  box(room, cyan, -0.956, 1.677, -4.811, 2.92, 0.015, 0.019);
  const plant = (
    parent: T.Group,
    x: number,
    y: number,
    z: number,
    s: number,
  ) => {
    const g = group(parent, x, y, z);
    g.scale.setScalar(s);
    tube(g, "#bcc5cc", 0, 0.21, 0, 0.185, 0.42, 1.33);
    tube(g, dark, 0, 0.425, 0, 0.217, 0.02);
    shade(g, 0, 0.006, 0, 0.91, 0.91);
    for (let i = 0; i < 24; i++) {
      const leaf = group(g, 0, 0.423, 0, i * 2.399);
      leaf.rotation.order = "YXZ";
      leaf.rotation.x = 0.19 + rand() * 0.92;
      const l = 0.26 + rand() * 0.39;
      ball(leaf, i % 3 ? "#29654e" : "#51a778", 0, l, 0, 0.071, l, 0.027);
    }
  };
  plant(room, 5.45, 0, -3.69, 1.15);
  plant(room, 1.54, 0, 4.55, 0.94);
  plant(room, -1.69, 0, 4.56, 1);
  const cabinet = (g: T.Group, w: number) => {
    box(g, dark, 0, 0.385, 0, w, 0.732, 0.657, 0.043);
    box(g, wood, 0, 0.772, 0, w + 0.03, 0.046, 0.705, 0.021);
    for (let i = 0; i < 4; i++) {
      const x = w * ((i + 0.5) / 4 - 0.5);
      box(g, "#344151", x, 0.409, 0.336, w / 4 - 0.016, 0.639, 0.036);
      box(g, silver, x, 0.645, 0.362, w / 8, 0.02, 0.026);
    }
    shade(g, 0, 0.006, 0, w * 1.5, 1.63);
  };
  const gallery = group(room, -3.99, 0, -4.59);
  cabinet(gallery, 2.47);
  plant(gallery, 0.77, 0.795, 0, 0.59);
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 0.748;
    box(gallery, dark, x, 2.177, -0.294, 0.707, 0.99, 0.082);
    box(gallery, "#f3f1ea", x, 2.177, -0.249, 0.649, 0.92, 0.016);
    const photo = photos[i],
      image = photo.image as HTMLImageElement,
      aspect = image.width / image.height;
    plane(
      gallery,
      lit("#ffffff", photo),
      x,
      2.177,
      -0.238,
      Math.min(0.58, 0.852 * aspect),
      Math.min(0.852, 0.58 / aspect),
    ).userData.target = i === 0 ? "about" : "certificates";
  }
  const library = group(room, -5.58, 0, 2.3, 1.57);
  for (let i = 0; i < 5; i++) {
    box(library, wood, 0, 0.39 + i * 0.546, 0, 3.21, 0.062, 0.625);
    box(library, gold, 0, 0.352 + i * 0.546, 0.264, 3.17, 0.016, 0.022);
    glow(library, "#ff9e43", 0, 0.338 + i * 0.546, 0.321, 4, 0.516, 0.33);
    if (i === 4) break;
    for (let j = 0; j < 12; j++) {
      const h = 0.248 + rand() * 0.19,
        x = -1.397 + j * 0.083;
      box(
        library,
        ["#557196", "#395066", "#d6b893", "#984835"][j % 4],
        x,
        0.421 + i * 0.546 + h / 2,
        0,
        0.077,
        h,
        0.342,
      );
      box(library, gold, x, 0.481 + i * 0.546, 0.174, 0.053, 0.01, 0.007);
    }
    plant(library, 1.163, 0.423 + i * 0.546, 0, 0.32);
    const photo = photos[3 + (i % 2)];
    plane(
      library,
      lit("#fff", photo),
      0.28,
      0.68 + i * 0.546,
      0.04,
      0.58,
      0.389,
    ).userData.target = "certificates";
  }
  for (const x of [-1.57, 1.57, -0.21])
    box(library, dark, x, 1.34, 0, 0.061, 2.68, 0.6);
  const entrance = group(room, 0, 0, 4.86, Math.PI);
  box(entrance, dark, 0, 1.41, 0, 2.32, 2.82, 0.19);
  for (const s of [-1, 1]) {
    box(entrance, silver, s * 0.524, 1.315, 0.1, 1.032, 2.63, 0.052);
    box(entrance, tile, s * 0.522, 1.323, 0.138, 0.933, 2.535, 0.05);
    box(entrance, cyan, s * 0.959, 1.313, 0.174, 0.014, 2.447, 0.02);
    box(entrance, dark, s * 0.156, 1.198, 0.19, 0.048, 0.47, 0.096);
  }
  plane(entrance, k.logo, 0, 2.041, 0.165, 0.535, 0.535);
  const lounge = group(room, 4, 0, 4.374, Math.PI);
  box(lounge, "#192434", 0, 0.205, 0, 3.047, 0.276, 1.106, 0.112);
  const fabric = grain("#687e98", 0.21);
  for (let i = -1; i <= 1; i++) {
    box(lounge, fabric, i * 0.847, 0.409, 0.079, 0.841, 0.252, 0.894, 0.115);
    box(
      lounge,
      fabric,
      i * 0.847,
      0.799,
      -0.333,
      0.845,
      0.791,
      0.292,
      0.124,
    ).rotation.x = -0.17;
  }
  for (const s of [-1, 1]) {
    box(lounge, fabric, s * 1.396, 0.551, 0, 0.253, 0.71, 1.13, 0.12);
    box(
      lounge,
      "#284469",
      s * 0.95,
      0.744,
      0.012,
      0.462,
      0.464,
      0.2,
      0.099,
    ).rotation.z = s * 0.22;
  }
  shade(lounge, 0, 0.007, 0, 4.43, 2.22);
  tube(lounge, dark, 0, 0.233, 1.904, 0.389, 0.452, 0.67);
  tube(lounge, wood, 0, 0.479, 1.904, 0.75, 0.069, 1, 45).scale.z = 0.529;
  plant(lounge, 0, 0.516, 1.9, 0.306);
  const wallDisplay = panel(lounge, 6, 0, 2.24, -0.531, 2.31);
  wallDisplay.traverse((o) => {
    if (o.userData.target !== undefined) o.userData.target = "experience";
  });
  plant(room, 5.48, 0, 3.16, 0.94);
  const design = group(room, -3.86, 0, 4.53, Math.PI);
  cabinet(design, 3.16);
  panel(design, 5, 0, 1.885, -0.292, 2.216);
  const layout = surface(256, 512, (c) => {
    c.fillStyle = "#eff7ff";
    c.fillRect(0, 0, 256, 512);
    c.fillStyle = "#153e7d";
    c.fillRect(17, 23, 133, 12);
    c.fillStyle = "#9cc3f5";
    c.fillRect(17, 56, 222, 166);
    c.fillStyle = "#4b7cbb";
    c.fillRect(32, 164, 100, 32);
    for (let j = 0; j < 3; j++) {
      c.fillStyle = "#94b4da";
      c.fillRect(17, 248 + j * 81, 64, 60);
      c.fillStyle = "#647b9c";
      c.fillRect(96, 251 + j * 81, 130, 12);
      c.fillRect(96, 276 + j * 81, 99, 7);
    }
  });
  box(design, dark, 1.36, 1.787, -0.18, 0.414, 0.783, 0.051, 0.025);
  plane(
    design,
    lit("#fff", layout),
    1.36,
    1.787,
    -0.15,
    0.369,
    0.736,
  ).userData.target = 2;
  for (let i = 0; i < 5; i++)
    box(
      design,
      ["#498ee4", "#d4a37c", "#ffffff", "#83dbed", "#0c3b70"][i],
      -0.81 + i * 0.389,
      0.987,
      0,
      0.31,
      0.359,
      0.112,
      0.03,
    );
  const ops = group(room, 5.56, 0, -0.854, -1.571);
  cabinet(ops, 2.489);
  panel(ops, 1, 0, 1.825, -0.334, 2.281);
  const lab = group(room, -5.564, 0, -2.778, 1.571);
  cabinet(lab, 4.008);
  panel(lab, 4, -0.85, 1.799, -0.219, 1.766);
  panel(lab, 7, 1.031, 1.731, -0.219, 1.474);
  for (let i = 0; i < 5; i++) {
    tube(lab, silver, 0.67 + i * 0.143, 0.818, 0.107, 0.014, 0.34).rotation.x =
      1.57;
    tube(
      lab,
      i % 2 ? dark : wood,
      0.67 + i * 0.143,
      0.819,
      0.218,
      0.032,
      0.135,
    ).rotation.x = 1.57;
  }
  for (const g of [lab, ops, gallery]) {
    for (let i = 0; i < 3; i++) {
      box(g, dark, -0.61, 0.848 + i * 0.119, 0, 0.751, 0.105, 0.501, 0.025);
      for (let j = 0; j < 10; j++)
        box(
          g,
          j % 3 ? cyan : gold,
          -0.913 + j * 0.064,
          0.839 + i * 0.119,
          0.254,
          0.028,
          0.016,
          0.008,
        );
    }
    for (const s of [-1, 1])
      tube(g, dark, -0.61 + s * 0.31, 1.297, 0, 0.013, 0.31).rotation.z =
        s * -0.171;
  }
  const rack = group(room, 5.511, 0, 1.518, -1.571);
  const lamps = group(scene, 5.511, 0, 1.518, -1.571);
  for (const x of [-0.378, 0.378]) {
    box(rack, dark, x, 1.279, 0, 0.731, 2.55, 0.97, 0.042);
    for (let i = 0; i < 17; i++) {
      const y = 0.178 + i * 0.136;
      box(rack, "#465168", x, y, 0.49, 0.663, 0.117, 0.048);
      for (let j = 0; j < 8; j++)
        box(rack, dark, x - 0.254 + j * 0.059, y, 0.519, 0.048, 0.069, 0.014);
      box(
        i % 3 ? rack : lamps,
        i % 4 ? cyan : gold,
        x + 0.242,
        y,
        0.517,
        0.067,
        0.025,
        0.01,
      );
    }
  }
  const ai = group(room, -0.821, 0, -4.619);
  cabinet(ai, 2.737);
  tube(ai, silver, 0, 0.84, 0, 0.328, 0.089);
  tube(ai, cyan, 0, 0.89, 0, 0.29, 0.019);
  panel(ai, 6, -0.83, 1.18, 0.054, 0.758);
  batch(room);
  batch(lamps);
  const orb = new T.Mesh(
    new T.IcosahedronGeometry(0.353, 1),
    new T.MeshBasicMaterial({ wireframe: true, color: "#53ebff" }),
  );
  orb.position.set(-0.821, 1.304, -4.619);
  orb.userData.target = 5;
  scene.add(orb);
  glow(scene, "#26cfff", -0.821, 1.299, -4.267, 1.412, 1.531);
  return (t: number) => {
    orb.rotation.y = t * 0.39;
    orb.rotation.z = t * 0.19;
    orb.position.y = 1.313 + 0.037 * Math.sin(2 * t);
    lamps.visible = Math.sin(t * 4) > -0.41;
  };
}
