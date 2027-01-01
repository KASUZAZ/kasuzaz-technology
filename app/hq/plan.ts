export type Point = [number, number];
export type Block = [number, number, number, number];
// X/Z centres and full extents, in metres. Clearance includes the camera near plane.
export const obstacles: Block[] = [
  [0.4, -0.72, 4.5, 1.48],
  [0.8, -1.78, 1.03, 1.04], // desk, chair
  [-5.5, -2.8, 1, 4.25],
  [-5.55, 2.3, 1, 3.4], // diagnostics & library
  [-3.65, -4.55, 2.8, 0.85],
  [-0.82, -4.63, 2.8, 0.74],
  [5.5, -3.7, 1, 1.1],
  [5.46, -0.85, 1.08, 2.55],
  [5.44, 1.5, 1.1, 1.7],
  [4.1, 4.34, 3.24, 1.32],
  [4, 2.47, 1.66, 1.18],
  [5.48, 3.16, 1, 1],
  [0, 4.943, 2.33, 0.43],
  [-3.86, 4.48, 3.4, 1.04],
  [-1.69, 4.56, 0.76, 0.81],
  [1.54, 4.55, 0.72, 0.81],
];
export function free(x: number, z: number) {
  return (
    Math.abs(x) < 5.7 &&
    Math.abs(z) < 4.67 &&
    !obstacles.some(
      ([cx, cz, w, d]) =>
        Math.abs(x - cx) < w / 2 + 0.24 && Math.abs(z - cz) < d / 2 + 0.24,
    )
  );
}
export function move(pos: Point, dx: number, dz: number) {
  const steps = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.1));
  let [x, z] = pos;
  for (let i = 0; i < steps; i++) {
    if (free(x + dx / steps, z)) x += dx / steps;
    if (free(x, z + dz / steps)) z += dz / steps;
  }
  return [x, z] as Point;
}
export const zones: { at: [number, number, number]; eye: Point }[] = [
  { at: [-1.06, 1.61, -0.85], eye: [-1.2, 1.25] },
  { at: [-5.02, 1.96, -1.94], eye: [-3.45, -1.94] },
  { at: [-3.8, 2.05, 4.03], eye: [-3.8, 2.25] },
  { at: [5.04, 1.92, -0.86], eye: [3.6, -0.86] },
  { at: [4.94, 2.15, 1.54], eye: [3.54, 1.54] },
  { at: [-0.85, 1.85, -4.32], eye: [-0.85, -2.93] },
  { at: [-5.05, 1.96, -3.79], eye: [-3.6, -3.2] },
];
// Clip the segment against both expanded slabs. A nonempty interval means contact.
export function clearSegment([a, b]: Point, [x, z]: Point) {
  if (!free(a, b) || !free(x, z)) return false;
  return !obstacles.some(([cx, cz, w, d]) => {
    const rx = w / 2 + 0.24,
      rz = d / 2 + 0.24;
    if (
      Math.max(x, a) <= cx - rx ||
      Math.min(x, a) >= cx + rx ||
      Math.max(z, b) <= cz - rz ||
      Math.min(z, b) >= cz + rz
    )
      return false;
    if (a === x || b === z) return true;
    const left = (cx - rx - a) / (x - a),
      right = (cx + rx - a) / (x - a);
    const near = (cz - rz - b) / (z - b),
      far = (cz + rz - b) / (z - b);
    return (
      Math.max(Math.min(left, right), Math.min(near, far)) <=
      Math.min(Math.max(left, right), Math.max(near, far))
    );
  });
}
const corners: Point[] = obstacles
  .flatMap(([x, z, w, d]) =>
    [-1, 1].flatMap((s) =>
      [-1, 1].map(
        (t) => [x + s * (w / 2 + 0.27), z + t * (d / 2 + 0.27)] as Point,
      ),
    ),
  )
  .filter((p) => free(...p));
// Visibility graph for cinematic travel around furniture from any walkable position.
export function path(start: Point, end: Point) {
  const nodes = [
    start,
    end,
    ...corners,
    [2.14, 3.32] as Point,
    [4.45, -4.58] as Point,
    [2.13, 4.5] as Point,
  ];
  const cost = nodes.map(() => Infinity),
    prev: number[] = [],
    done = new Set<number>();
  cost[0] = 0;
  while (true) {
    let i = -1;
    cost.forEach((c, k) => {
      if (!done.has(k) && c < (cost[i] ?? Infinity)) i = k;
    });
    if (i === 1 || i < 0) break;
    done.add(i);
    nodes.forEach(([x, z], j) => {
      const [a, b] = nodes[i],
        d = Math.hypot(x - a, z - b);
      if (done.has(j) || cost[i] + d >= cost[j]) return;
      if (!clearSegment(nodes[i], nodes[j])) return;
      cost[j] = cost[i] + d;
      prev[j] = i;
    });
  }
  const result: Point[] = [];
  for (let k = 1; prev[k] !== undefined; k = prev[k]) result.unshift(nodes[k]);
  return result;
}
