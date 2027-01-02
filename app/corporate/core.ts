import * as T from "three";
import {
  batch,
  group,
  mesh,
  metal,
  paint,
  panel,
  type Kit,
  type XYZ,
} from "./kit";

// Orthogonal bus routes are drawn once into the board plane. Pulses follow
// the same mitred paths in 3D, so they stay aligned during camera movement.
function motherboard(parent: T.Group, k: Kit) {
  const routes: XYZ[][] = [];
  const size = k.lite ? 1024 : 2048;
  const traces = paint(size, size, (c) => {
    c.translate(size / 2, size / 2);
    c.scale(size / 16, size / 16);
    for (let side = 0; side < 4; side++) {
      c.save();
      c.rotate((side * Math.PI) / 2);
      for (let i = -22; i <= 22; i++) {
        const x = i * 0.088,
          sign = Math.sign(i),
          start = 2.26 + (22 - Math.abs(i)) * 0.071;
        const end = start + Math.abs(x) * 0.88 + 0.35;
        const path: XYZ[] = [
          [x, 0, 1.8],
          [x, 0, start],
          [x + sign * (end - start), 0, end],
          [x + sign * (end - start), 0, 7 + Math.cos(i * 47)],
        ];
        const lit = i % 6 === 1 || i % 7 === -3;
        c.beginPath();
        for (const [u, , v] of path) c.lineTo(u, v);
        c.shadowColor = "#0066ff";
        c.shadowBlur = lit ? 18 : 0;
        c.strokeStyle = lit ? "#006aff" : "#265fa9";
        c.lineWidth = lit ? 0.043 : 0.012;
        c.stroke();
        if (lit) {
          c.lineWidth = 0.012;
          c.strokeStyle = "#b7fdff";
          c.stroke();
        }
        c.beginPath();
        c.arc(path[2][0], end, 0.029, 0, Math.PI * 2);
        c.fillStyle = lit ? "#adfeff" : "#417ccd";
        c.fill();
        if (lit)
          routes.push(
            path.map(([u, , v]) => [
              Math.cos((side * Math.PI) / 2) * u -
                Math.sin((side * Math.PI) / 2) * v,
              0.01,
              Math.sin((side * Math.PI) / 2) * u +
                Math.cos((side * Math.PI) / 2) * v,
            ]),
          );
      }
      c.restore();
    }
    c.globalCompositeOperation = "destination-in";
    const fade = c.createRadialGradient(0, 0, 2.3, 0, 0, 7.3);
    fade.addColorStop(0, "white");
    fade.addColorStop(0.48, "#ffffffa0");
    fade.addColorStop(1, "transparent");
    c.fillStyle = fade;
    c.fillRect(-8, -8, 16, 16);
  });
  const board = group(parent, 0, -0.78);
  mesh(
    board,
    new T.PlaneGeometry(16, 16),
    new T.MeshBasicMaterial({
      map: traces,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  ).rotation.x = -Math.PI / 2;
  const invisible = new T.LineBasicMaterial({ visible: false });
  routes.forEach((r, i) => {
    if (!k.lite || i % 2 === 0)
      k.wire(board, r, 0.16 + (i % 4) * 0.03, invisible, (i * 0.371) % 1);
  });
  const count = k.lite ? 90 : 370;
  const stars = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    stars[3 * i] = Math.sin(57 * i) * 5.1;
    stars[3 * i + 1] = Math.cos(73 * i) * 3.3;
    stars[3 * i + 2] = Math.sin(12 * i) * 3;
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.BufferAttribute(stars, 3));
  const dust = new T.Points(
    geometry,
    new T.PointsMaterial({
      size: 0.024,
      transparent: true,
      color: 0x78d5ff,
      opacity: 0.65,
    }),
  );
  parent.add(dust);
  k.animations.push((t) => {
    dust.rotation.y = t * 0.028;
  });
}

export function core(parent: T.Group, k: Kit, hero = false) {
  const stack = group(parent);
  stack.rotation.set(hero ? 0.82 : 0.68, hero ? -0.58 : -0.49, 0);
  if (hero) motherboard(stack, k);
  const base = group(stack),
    cap = group(stack);
  const { dark, steel, silver, edge, ink, cyan, blue } = k;
  const plate = (
    p: T.Group,
    w: number,
    h: number,
    y: number,
    m: T.Material,
    r = 0.075,
  ) => panel(p, w, h, w, m, 0, y, 0, r);
  plate(base, 4.06, 0.18, -0.64, steel);
  plate(base, 3.99, 0.14, -0.52, ink);
  plate(base, 3.95, 0.045, -0.43, blue);
  plate(base, 3.85, 0.11, -0.36, edge);
  plate(base, 3.79, 0.09, -0.27, dark);
  plate(base, 3.38, 0.18, -0.145, metal("#0045f0", 0.16, 0.45));
  plate(base, 3.41, 0.068, -0.09, cyan);
  plate(cap, 3.55, 0.125, 0.07, steel);
  plate(cap, 3.6, 0.07, 0.146, edge);
  plate(cap, 3.55, 0.27, 0.28, dark);
  plate(cap, 3.55, 0.026, 0.37, blue);
  plate(cap, 3.46, 0.12, 0.446, silver);
  plate(cap, 3.36, 0.064, 0.513, ink);
  plate(cap, 3.18, 0.033, 0.548, steel);
  const face = metal("#142443", 0.34, 0.74);
  if (hero) {
    face.map = paint(512, 512, (c) => {
      c.fillStyle = "#fff";
      c.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 512; i++) {
        c.fillStyle = "rgba(0,0,0," + (0.04 + 0.04 * Math.sin(320 * i)) + ")";
        c.fillRect(0, i, 512, 1);
      }
      c.strokeStyle = "#7597be";
      c.lineWidth = 1;
      c.strokeRect(14, 14, 484, 484);
      c.fillStyle = "#aec8ff";
      c.font = "14px monospace";
      c.fillText("KASUZAZ   /   TECHNOLOGY", 28, 476);
      for (let i = 0; i < 37; i++)
        c.fillRect(350 + 3 * i, 462, 1 + (i % 2), 14);
    });
  }
  plate(cap, 3.12, 0.061, 0.59, face);
  const logo = k.mark(cap, hero ? 2.04 : 1.85, 0.625);
  logo.rotation.x = -Math.PI / 2;
  const pinCount = hero && !k.lite ? 40 : 20;
  for (let i = 0; i < 4; i++) {
    const socket = group(base),
      rim = group(cap);
    socket.rotation.y = rim.rotation.y = (i * Math.PI) / 2;
    const contacts = Array.from({ length: pinCount }, (_, j): XYZ => [
      ((j - (pinCount - 1) / 2) * 3.32) / pinCount,
      -0.51,
      2.06,
    ]);
    batch(
      socket,
      new T.BoxGeometry(1.86 / pinCount, 0.11, 0.32),
      silver,
      contacts,
    );
    batch(
      socket,
      new T.BoxGeometry(1.82 / pinCount, 0.24, 0.164),
      edge,
      contacts.map(([x]) => [x, -0.28, 1.86]),
    );
    batch(
      rim,
      new T.BoxGeometry(1.92 / pinCount, 0.112, 0.067),
      steel,
      contacts.map(([x]) => [x, 0.259, 1.777]),
    );
    batch(
      rim,
      new T.BoxGeometry(0.052, 0.02, 0.06),
      cyan,
      contacts.slice(0, 5).map(([x]) => [x, 0.37, 1.79]),
    );
    if (hero) {
      const mount = group(rim, 1.53, 0.54, 1.53);
      mesh(mount, new T.CylinderGeometry(0.072, 0.072, 0.044, 12), edge);
      mesh(mount, new T.CylinderGeometry(0.04, 0.04, 0.05, 6), ink);
      panel(socket, 0.85, 0.11, 0.24, ink, 1.14, -0.65, 2.56);
      batch(
        socket,
        new T.BoxGeometry(0.04, 0.05, 0.35),
        steel,
        contacts
          .slice(0, 9)
          .map(([x], j) => [x + 2.4 + j * 0.012, -0.66, 2.56]),
      );
    }
    k.glow(socket, 0, -0.056, 1.81, 3.5, 0.52, "#006aff", 0.85);
    k.glow(socket, 0, -0.05, 1.83, 2.5, 0.16, "#00cfff", 0.82);
  }
  k.glow(stack, 0, -0.48, 0, 7, 4.5, "#005aff", 0.44);
  k.animations.push((time, scroll) => {
    cap.position.y =
      0.095 + 0.058 * Math.sin(time * 1.3) + Math.max(0, scroll) * 0.38;
    stack.rotation.y = (hero ? -0.58 : -0.49) + Math.sin(time * 0.32) * 0.14;
  });
  return stack;
}
