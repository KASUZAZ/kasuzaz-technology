import * as T from "three";
import {
  batch,
  group,
  mesh,
  metal,
  panel,
  ui,
  unlit,
  type Kit,
  type XYZ,
} from "./kit";
import { core } from "./core";
import type { SceneName } from "./showcase";

function display(
  parent: T.Group,
  k: Kit,
  w: number,
  h: number,
  screen: T.Material,
) {
  const device = group(parent);
  panel(device, w + 0.16, h + 0.16, 0.13, k.silver);
  panel(device, w + 0.12, h + 0.12, 0.08, k.ink, 0, 0, 0.045);
  mesh(device, new T.PlaneGeometry(w, h), screen, 0, 0, 0.09);
  mesh(device, new T.CircleGeometry(0.014, 12), k.blue, 0, h / 2 + 0.036, 0.09);
  return device;
}
function workstation(parent: T.Group, k: Kit, src?: string, variant = 0) {
  const rig = group(parent);
  const wide = src
    ? new T.MeshBasicMaterial({ map: k.load(src) })
    : ui("portal");
  const phone = src
    ? new T.MeshBasicMaterial({
        map: k.load(src.replace(".jpg", "-mobile.jpg")),
      })
    : ui("phone");
  const monitor = src && variant % 2 === 1;
  const w = src ? 4.65 : 3.84,
    h = src ? w / 2.14 : 2.4;
  const pc = display(rig, k, w, h, wide);
  pc.position.set(-0.18, 0.25, 0);
  pc.rotation.x = -0.095;
  if (monitor) {
    panel(rig, 0.3, 0.87, 0.18, k.silver, -0.18, -1.13, -0.09);
    panel(rig, 1.45, 0.09, 1, k.steel, -0.18, -1.54, 0.06);
  } else {
    const deck = group(rig, -0.18, 0.17 - h / 2, 1.09);
    panel(deck, w + 0.16, 0.126, 2.27, k.silver);
    panel(deck, w * 0.89, 0.028, 1.26, k.ink, 0, 0.066, -0.36);
    panel(deck, 1.29, 0.018, 0.67, k.steel, 0, 0.064, 0.66);
    const keys: XYZ[] = [];
    for (let j = 0; j < 5; j++)
      for (let i = 0; i < 14; i++)
        keys.push([(i - 6.5) * w * 0.062, 0.09, -0.83 + j * 0.232]);
    batch(deck, new T.BoxGeometry(w * 0.055, 0.04, 0.18), k.dark, keys);
    panel(deck, 0.41, 0.032, 0.012, k.ink, 0, 0, 1.139);
  }
  const mobile = display(rig, k, 1.05, 2.27, phone);
  mobile.position.set(1.93, -0.1, 1.23);
  mobile.rotation.y = -0.26;
  panel(mobile, 0.33, 0.069, 0.024, k.ink, 0, 1.076, 0.098);
  rig.rotation.set(0.19, src ? 0.21 : -0.175, 0);
  if (!src) {
    const tablet = display(rig, k, 1.62, 2.12, ui("tablet"));
    tablet.position.set(-2, -0.28, 1.1);
    tablet.rotation.y = 0.36;
    const code = display(rig, k, 1.86, 1.16, ui("code"));
    code.position.set(1.37, 1.32, 0.5);
    code.rotation.y = -0.23;
    const cursor = panel(code, 0.036, 0.06, 0.008, k.cyan, -0.3, 0.31, 0.1);
    k.animations.push((t) => {
      cursor.position.y = 0.37 - Math.floor((t * 3) % 10) * 0.092;
      cursor.visible = Math.sin(8 * t) > -0.3;
      const progress = (1 + Math.sin(t * 1.05)) * 0.5;
      mobile.position.x = 1.9 - 0.38 * progress;
      mobile.scale.setScalar(0.87 + 0.23 * progress);
      pc.scale.setScalar(1 - 0.09 * progress);
      tablet.position.y = -0.15 + 0.12 * Math.cos(t);
      code.position.y = 1.2 + 0.13 * Math.sin(t);
    });
  }
  k.animations.push((t) => {
    mobile.position.y = -0.11 + 0.105 * Math.sin(t * 1.25);
  });
}
function database(parent: T.Group, k: Kit) {
  const g = group(parent);
  for (let i = 0; i < 3; i++) {
    const y = (i - 1) * 0.42;
    mesh(g, new T.CylinderGeometry(0.77, 0.77, 0.34, 40), k.steel, 0, y);
    mesh(
      g,
      new T.CylinderGeometry(0.79, 0.79, 0.048, 40),
      k.silver,
      0,
      y + 0.162,
    );
    mesh(g, new T.CylinderGeometry(0.72, 0.72, 0.04, 40), k.cyan, 0, y - 0.186);
    panel(g, 0.24, 0.05, 0.03, k.cyan, 0, y, 0.77);
  }
  k.ring(g, 0.59, k.dark, 0.61, 0.022);
  return g;
}
function racks(parent: T.Group, k: Kit, n = 3) {
  const rack = group(parent);
  for (let i = 0; i < n; i++) {
    const tower = group(
      rack,
      (i - (n - 1) * 0.5) * 1.53,
      i === 1 ? 0.21 : 0,
      i === 1 ? -0.17 : 0,
    );
    panel(tower, 1.44, 2.96, 1.63, k.steel);
    panel(tower, 1.36, 2.84, 0.05, k.ink, 0, 0, 0.823);
    const fins: XYZ[] = [],
      leds: XYZ[] = [];
    for (let j = 0; j < 8; j++) {
      const y = (j - 3.5) * 0.342;
      panel(
        tower,
        1.27,
        0.31,
        0.12,
        j === 7 ? k.silver : k.dark,
        0,
        y,
        0.87,
        0.025,
      );
      for (let f = 0; f < 12; f++) fins.push([-0.49 + 0.055 * f, y, 0.932]);
      leds.push([0.47, y, 0.935], [0.35, y, 0.935]);
    }
    batch(tower, new T.BoxGeometry(0.032, 0.18, 0.018), k.ink, fins);
    const ledsMesh = batch(
      tower,
      new T.BoxGeometry(0.056, 0.05, 0.02),
      k.cyan,
      leds,
    );
    const light = k.glow(tower, 0.418, 0, 0.98, 0.39, 3);
    k.animations.push((t) => {
      ledsMesh.visible = Math.sin(t * 5 + i) > -0.89;
      light.material.opacity = 0.45 + 0.33 * Math.sin(t * 5 + i);
    });
  }
  return rack;
}
function shield(parent: T.Group, k: Kit) {
  const g = group(parent);
  const outline = new T.Shape();
  outline.moveTo(0, 1.74);
  outline.bezierCurveTo(0.6, 1.44, 1, 1.38, 1.54, 1.29);
  outline.bezierCurveTo(1.49, -0.28, 1.49, -1.06, 0, -1.95);
  outline.bezierCurveTo(-1.49, -1.06, -1.49, -0.28, -1.54, 1.29);
  outline.bezierCurveTo(-1, 1.38, -0.6, 1.44, 0, 1.74);
  const geo = new T.ExtrudeGeometry(outline, {
    depth: 0.18,
    bevelSegments: 4,
    bevelThickness: 0.07,
    bevelSize: 0.06,
  });
  [k.edge, k.dark, k.cyan, metal("#10307c")].forEach((m, i) =>
    mesh(g, geo, m, 0, 0, i * 0.105).scale.setScalar(
      [1, 0.926, 0.858, 0.836][i],
    ),
  );
  mesh(g, new T.TorusGeometry(0.374, 0.086, 10, 40), k.edge, 0, 0.32, 0.68);
  panel(g, 1.14, 0.88, 0.27, k.silver, 0, -0.28, 0.71, 0.13);
  mesh(g, new T.CircleGeometry(0.11, 24), k.ink, 0, -0.17, 0.85);
  panel(g, 0.083, 0.28, 0.023, k.dark, 0, -0.34, 0.85);
  g.rotation.y = -0.27;
  return g;
}
function lattice(parent: T.Group, k: Kit) {
  const node = group(parent);
  const points: XYZ[] = [];
  for (let level = 0; level < 3; level++) {
    for (let i = 0; i < 4; i++) {
      const p: XYZ[] = [[level * 0.65, (i - 1.5) * 0.58, Math.cos(i) * 0.27]];
      points.push(...p);
      if (level > 0)
        for (let j = 0; j < 4; j++)
          k.wire(
            node,
            [points[(level - 1) * 4 + j], p[0]],
            i === j ? 0.48 : 0,
            k.blue,
            j / 4,
          );
    }
  }
  batch(node, new T.IcosahedronGeometry(0.084, 2), k.cyan, points);
  return node;
}
function architecture(parent: T.Group, k: Kit) {
  const assembly = group(parent);
  for (let i = 0; i < 4; i++) {
    const floor = group(assembly);
    const rail = panel(floor, 4, 0.064, 1.66, k.cyan, 0, -0.47);
    panel(floor, 4.05, 0.103, 1.7, k.steel, 0, -0.55);
    panel(floor, 3.96, 0.039, 1.61, k.dark, 0, -0.425);
    const icon = group(floor);
    if (i === 0) workstation(icon, k);
    if (i === 1) {
      core(icon, k);
      lattice(icon, k).position.set(2.2, 0.6, 0);
    }
    if (i === 2) {
      racks(icon, k, 2);
      database(icon, k).position.x = 2.45;
    }
    if (i === 3) shield(icon, k);
    icon.scale.setScalar(0.245);
    const left = group(floor, -1.46, -0.29, 0.06);
    for (let j = 0; j < 3; j++)
      panel(left, 0.44, 0.06, 0.57, k.silver, 0, j * 0.11);
    const right = group(floor, 1.47, -0.22);
    if (i === 2) database(right, k).scale.setScalar(0.35);
    else
      display(
        right,
        k,
        0.76,
        0.49,
        ui(i === 0 ? "portal" : i === 3 ? "health" : "workflow"),
      );
    for (const sign of [-1, 1])
      k.wire(
        floor,
        [
          [0, -0.39, 0.3],
          [sign * 1.43, -0.39, 0.3],
          [sign * 1.43, -0.09, 0.3],
        ],
        0.52,
      );
    floor.traverse((o) => {
      if (o instanceof T.Mesh || o instanceof T.Line) {
        o.material = o.material.clone();
        o.material.transparent = true;
      }
    });
    const y = (1.5 - i) * 1.24;
    floor.position.y = y;
    k.animations.push((t, _, selected, dt) => {
      const active = selected === i,
        muted = selected >= 0 && !active;
      const damp = (val: number, target: number) =>
        T.MathUtils.damp(val, target, 6, dt);
      floor.position.z = damp(
        floor.position.z,
        active ? 0.83 : muted ? -0.42 : 0,
      );
      floor.position.y = damp(
        floor.position.y,
        y - (selected < 0 ? 0 : (1.5 - selected) * 0.97),
      );
      floor.scale.setScalar(damp(floor.scale.x, muted ? 0.83 : 1));
      floor.traverse((o) => {
        if (o instanceof T.Mesh || o instanceof T.Line)
          o.material.opacity = damp(o.material.opacity, muted ? 0.15 : 1);
      });
      (rail.material as T.MeshBasicMaterial).color.set(
        active ? 0x99ffff : 0x227cff,
      );
    });
  }
  for (const x of [-1.78, 1.78])
    k.wire(
      assembly,
      [
        [x, -2.3, -0.44],
        [x, 1.4, -0.44],
      ],
      0.29,
      k.blue,
      x < 0 ? 0.4 : 0,
    );
  assembly.rotation.set(0.25, -0.38, 0);
}
function globe(parent: T.Group, k: Kit) {
  const globe = group(parent);
  mesh(globe, new T.SphereGeometry(1.8, 40, 32), metal("#071737", 0.5, 0.37));
  mesh(
    globe,
    new T.IcosahedronGeometry(1.83, 5),
    new T.MeshBasicMaterial({
      color: 0x2362ac,
      wireframe: true,
      transparent: true,
      opacity: 0.53,
    }),
  );
  const dots: XYZ[] = [];
  for (let j = -14; j <= 14; j++) {
    const lat = j * 0.1;
    for (let i = 0; i < 100 * Math.cos(lat); i++) {
      const lon = (i * 0.063) / Math.cos(lat);
      if (
        Math.sin(6 * lon + lat) * Math.cos(lat * 4) +
          0.28 * Math.sin(lon * 14 - 7 * lat) <
        0.05
      )
        continue;
      dots.push([
        1.84 * Math.cos(lat) * Math.sin(lon),
        1.84 * Math.sin(lat),
        1.84 * Math.cos(lat) * Math.cos(lon),
      ]);
    }
  }
  batch(globe, new T.IcosahedronGeometry(0.022), k.cyan, dots);
  for (let i = 0; i < 7; i++) {
    const g = group(globe);
    g.rotation.set(i * 0.7, i * 1.3, i * 0.37);
    const points: XYZ[] = Array.from({ length: 36 }, (_, j) => {
      const theta = (j / 35) * Math.PI,
        r = 1.86 + Math.sin(theta) * 0.62;
      return [r * Math.cos(theta), r * Math.sin(theta), 0];
    });
    k.wire(g, points, 0.27, k.blue, i / 7);
    k.glow(g, 1.85, 0, 0, 0.38, 0.38, "#00cfff", 0.96);
  }
  k.animations.push((t) => (globe.rotation.y = t * 0.15));
}

export function build(name: SceneName, k: Kit, src: string, variant: number) {
  const root = new T.Group();
  const { cyan, blue, silver, dark, steel } = k;
  if (name === "core") core(root, k, true);
  if (name === "web" || name === "portfolio")
    workstation(root, k, src, variant);
  if (name === "architecture") architecture(root, k);
  if (name === "globe") globe(root, k);
  if (name === "systems") {
    const db = database(root, k);
    db.position.set(-1.62, -0.21, 0.67);
    db.rotation.x = 0.29;
    const dashboard = display(root, k, 3.06, 1.91, ui("dashboard"));
    dashboard.position.set(0.51, 0.66, -0.21);
    dashboard.rotation.y = -0.21;
    for (let i = 0; i < 3; i++) {
      const node = display(root, k, 0.94, 0.6, ui("workflow"));
      node.position.set(i * 1.15 - 0.26, -1.07, 0.47);
      k.wire(
        root,
        [
          [-1.61, -0.52, 0.31],
          [-1.61, -1.54, 0.31],
          [node.position.x, -1.54, 0.31],
          [node.position.x, -0.29, 0.31],
        ],
        0.42,
        blue,
        i * 0.31,
      );
      k.animations.push(
        (t) => (node.position.y = -1.05 + 0.09 * Math.sin(t * 2 + i)),
      );
    }
  }
  if (name === "design") {
    root.rotation.y = -0.41;
    const layers = [k.steel, ui("portal"), ui("design")];
    layers.forEach((m, i) => {
      const plane = display(root, k, 3.57, 2.23, m);
      if (i === 0) {
        const grid = new T.GridHelper(2, 8, 0x83e9ff, 0x3978e2);
        grid.rotation.x = Math.PI / 2;
        grid.scale.x = 1.62;
        grid.position.z = 0.1;
        plane.add(grid);
      }
      k.animations.push((t) => {
        const a = (1 + Math.sin(t * 0.96)) * 0.5;
        plane.position.set(
          (1 - i) * a * 0.39,
          (1 - i) * a * 0.61,
          (i - 1) * (0.24 + 1.03 * a),
        );
      });
    });
    const palette = group(root, 1.62, -0.89, 1.58);
    panel(palette, 1.2, 1.2, 0.12, dark);
    ["#00d9ff", "#3576ff", "#94a3b8", "#f8fafc"].forEach((color, i) =>
      panel(
        palette,
        0.45,
        0.45,
        0.06,
        unlit(color),
        ((i % 2) - 0.5) * 0.52,
        (i < 2 ? 1 : -1) * 0.26,
        0.08,
      ),
    );
  }
  if (name === "security") {
    shield(root, k);
    const perimeter = group(root);
    perimeter.rotation.z = 0.28;
    [1.9, 2.32].forEach((r, i) => {
      k.ring(perimeter, r, blue, 0, 0.009);
      const pts: XYZ[] = Array.from({ length: 9 }, (_, j) => [
        r * Math.sin((j * Math.PI) / 4),
        0,
        r * Math.cos((j * Math.PI) / 4),
      ]);
      k.wire(perimeter, pts, 0.12, k.trace, i * 0.42);
      batch(perimeter, new T.OctahedronGeometry(0.085), cyan, pts);
    });
    k.animations.push((t) => {
      perimeter.rotation.y = t * 0.16;
      perimeter.rotation.x = 0.27 + Math.sin(t) * 0.15;
    });
  }
  if (name === "cloud") {
    const bank = racks(root, k);
    bank.rotation.set(0.22, -0.38, 0);
    bank.position.y = -0.32;
    bank.scale.y = 0.86;
    const silhouette = new T.Shape();
    silhouette.moveTo(-0.8, -0.4);
    silhouette.bezierCurveTo(-1.45, -0.36, -1.39, 0.54, -0.73, 0.45);
    silhouette.bezierCurveTo(-0.59, 1.13, 0.47, 1.13, 0.61, 0.41);
    silhouette.bezierCurveTo(1.48, 0.56, 1.46, -0.44, 0.81, -0.4);
    silhouette.closePath();
    const cloud = group(root, 0, 1.52, -0.2);
    const shape = new T.ExtrudeGeometry(silhouette, {
      depth: 0.14,
      bevelSize: 0.05,
      bevelThickness: 0.05,
      bevelSegments: 4,
    });
    mesh(cloud, shape, cyan);
    mesh(cloud, shape, metal("#1252be", 0.16), 0, 0.017, 0.078).scale.setScalar(
      0.93,
    );
    cloud.scale.setScalar(0.79);
    k.animations.push((t) => {
      cloud.position.y = 1.58 + Math.sin(t) * 0.065;
    });
    for (const x of [-1.5, 0, 1.5])
      k.wire(
        root,
        [
          [x, 0.75, -0.54],
          [x, 1.52, -0.54],
          [0, 1.52, -0.33],
        ],
        0.5,
        k.blue,
      );
    for (const x of [-1.8, 0, 1.8])
      k.wire(
        root,
        [
          [x, -1.21, 0],
          [x, -1.84, 1],
          [0, -1.84, 1],
          [0, -1.84, 2.45],
        ],
        0.52,
        blue,
      );
  }
  if (name === "ai" || name === "speed") {
    const cpu = core(root, k);
    cpu.scale.setScalar(name === "ai" ? 0.49 : 0.61);
    if (name === "ai")
      for (const sign of [-1, 1]) {
        const net = lattice(root, k);
        net.position.set(sign * 1.43, 0.14, 0);
        net.scale.x = sign;
        k.wire(
          root,
          [
            [0, 0, 0],
            [sign * 1.43, 0.41, 0],
          ],
          0.64,
          blue,
        );
      }
    else
      for (let i = 0; i < 14; i++) {
        const y = (i - 6.5) * 0.19;
        k.wire(
          root,
          [
            [-3, y - 0.57, -0.37],
            [0, y, -0.37],
            [3, y + 0.57, -0.37],
          ],
          0.86,
          i % 4 ? blue : cyan,
          i / 14,
        );
      }
  }
  if (name === "support") {
    const board = group(root);
    board.rotation.set(0.48, -0.51, 0);
    const cpu = core(board, k);
    cpu.rotation.set(0, 0, 0);
    cpu.scale.setScalar(0.47);
    panel(board, 4, 0.126, 2.96, dark, 0, -0.89);
    const slots: XYZ[] = [];
    for (let i = 0; i < 8; i++) slots.push([-1.47, -0.72, i * 0.29 - 1]);
    batch(board, new T.BoxGeometry(0.58, 0.18, 0.17), steel, slots);
    for (let i = 0; i < 3; i++)
      panel(board, 0.104, 0.22, 2.48, silver, 1.18 + i * 0.23, -0.71);
    const fan = group(board, 0, 0.87);
    k.ring(fan, 0.89, steel, 0, 0.102);
    k.ring(fan, 0.94, cyan, -0.02, 0.02);
    mesh(fan, new T.CylinderGeometry(0.25, 0.25, 0.22, 24), silver);
    for (let i = 0; i < 12; i++) {
      const blade = group(fan);
      blade.rotation.y = (i * Math.PI) / 6;
      panel(blade, 0.63, 0.05, 0.246, steel, 0.5).rotation.x = 0.47;
    }
    k.animations.push((t) => {
      fan.rotation.y = t * 1.9;
      fan.position.y = 1 + 0.44 * Math.sin(t);
      cpu.position.y = 0.15 * Math.sin(t);
    });
    const diag = display(root, k, 1.56, 0.98, ui("health"));
    diag.position.set(1.67, 0.93, 1.46);
    diag.rotation.y = -0.39;
  }
  if (name === "resilience" || name === "partners") {
    root.rotation.x = 0.33;
    for (let i = 0; i < 3; i++) {
      const g = group(root, (i - 1) * 1.78, 0, i === 1 ? -1 : 1);
      if (name === "partners") {
        workstation(g, k);
        g.scale.setScalar(0.36);
        g.rotation.y = (1 - i) * 0.67;
      } else {
        const r = racks(g, k, 1);
        r.scale.setScalar(0.75);
        k.animations.push((t) => (r.position.y = 0.4 * Math.sin(1.43 * t + i)));
      }
      k.wire(
        root,
        [
          [g.position.x, -0.82, g.position.z],
          [g.position.x, -0.82, 0],
          [0, -0.82, 0],
          [0, 0, 0],
        ],
        0.61,
        blue,
        i / 3,
      );
    }
    k.ring(root, 2.12, k.trace, -0.86);
  }
  if (name === "network" || name === "emblem") {
    const coin = group(root);
    coin.rotation.y = -0.32;
    for (const [i, m] of [steel, cyan, dark, silver, k.ink].entries()) {
      const r = 1.57 - i * 0.057;
      mesh(
        coin,
        new T.CylinderGeometry(r, r, 0.106, 64),
        m,
        0,
        0,
        (i - 2) * 0.093,
      ).rotation.x = Math.PI / 2;
    }
    k.mark(coin, 1.98, 0, 0.247);
    if (name === "network") coin.scale.setScalar(0.62);
    for (let i = 0; i < 3; i++) {
      const ring = k.ring(root, 2 + i * 0.22, k.trace);
      ring.rotation.set(0.32 + i * 0.26, 0.1, i * 1.04);
    }
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6,
        x = 2.36 * Math.cos(a),
        y = 1.92 * Math.sin(a);
      const point = group(root, x, y, Math.cos(3 * a) * 0.53);
      point.name = "node-" + i;
      const lamp = mesh(point, new T.OctahedronGeometry(0.109), cyan.clone());
      k.wire(
        root,
        [
          [0, 0, 0],
          [x, y, point.position.z],
        ],
        0.18,
        k.trace,
        i / 12,
      );
      k.animations.push((t, _, selected) => {
        const active = selected === i;
        lamp.material.color.set(active ? 0xffffff : 0x258bff);
        lamp.scale.setScalar(active ? 1.7 : 0.74);
        lamp.rotation.y = t;
      });
    }
  }
  return root;
}
