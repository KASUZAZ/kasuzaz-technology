import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function surface(
  w: number,
  h: number,
  paint: (c: CanvasRenderingContext2D) => void,
) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  paint(canvas.getContext("2d")!);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}
export function group(parent: T.Object3D, x = 0, y = 0, z = 0, yaw = 0) {
  const g = new T.Group();
  g.position.set(x, y, z);
  g.rotation.y = yaw;
  parent.add(g);
  return g;
}
export function seeded(seed: number) {
  return () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
}
export type Kit = ReturnType<typeof makeKit>;
export function makeKit(logo: T.Texture) {
  const shapes = new Map<string, T.BufferGeometry>(),
    finishes = new Map<string, T.Material>();
  function mat(
    color: string,
    metalness = 0.26,
    roughness = 0.47,
    map?: T.Texture,
  ) {
    const key = [color, metalness, roughness, map?.uuid].join();
    if (!finishes.has(key))
      finishes.set(
        key,
        new T.MeshStandardMaterial({
          color,
          metalness,
          roughness,
          map: map ?? null,
        }),
      );
    return finishes.get(key)!;
  }
  function lit(color: string, map?: T.Texture) {
    const key = color + map?.uuid;
    if (!finishes.has(key))
      finishes.set(
        key,
        new T.MeshBasicMaterial({ color, map: map ?? null, toneMapped: false }),
      );
    return finishes.get(key)!;
  }
  function mesh(
    p: T.Object3D,
    key: string,
    build: () => T.BufferGeometry,
    m: T.Material | string,
    x: number,
    y: number,
    z: number,
  ) {
    if (!shapes.has(key)) shapes.set(key, build());
    const obj = new T.Mesh(shapes.get(key), typeof m === "string" ? mat(m) : m);
    obj.position.set(x, y, z);
    p.add(obj);
    obj.castShadow = obj.receiveShadow =
      obj.material instanceof T.MeshStandardMaterial;
    return obj;
  }
  type M = T.Material | string;
  function box(
    p: T.Object3D,
    m: M,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0,
  ) {
    const a = mesh(
      p,
      r ? [w, h, d, r].join() : "box",
      () => (r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry()),
      m,
      x,
      y,
      z,
    );
    if (!r) a.scale.set(w, h, d);
    return a;
  }
  function ball(
    p: T.Object3D,
    m: M,
    x: number,
    y: number,
    z: number,
    w: number,
    h = w,
    d = w,
  ) {
    const a = mesh(
      p,
      "sphere",
      () => new T.SphereGeometry(1, 24, 16),
      m,
      x,
      y,
      z,
    );
    a.scale.set(w, h, d);
    return a;
  }
  function tube(
    p: T.Object3D,
    m: M,
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    top = 1,
    n = 24,
  ) {
    const a = mesh(
      p,
      "tube" + [top, n].join(),
      () => new T.CylinderGeometry(top, 1, 1, n),
      m,
      x,
      y,
      z,
    );
    a.scale.set(r, h, r);
    return a;
  }
  function plane(
    p: T.Object3D,
    m: M,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
  ) {
    const a = mesh(p, "plane", () => new T.PlaneGeometry(), m, x, y, z);
    a.scale.set(w, h, 1);
    return a;
  }
  function wire(
    p: T.Object3D,
    m: M,
    r: number,
    ...points: [number, number, number][]
  ) {
    return mesh(
      p,
      "curve" + shapes.size,
      () =>
        new T.TubeGeometry(
          new T.CatmullRomCurve3(points.map((a) => new T.Vector3(...a))),
          24,
          r,
          8,
        ),
      m,
      0,
      0,
      0,
    );
  }
  const glowMap = surface(128, 128, (c) => {
    const a = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    a.addColorStop(0, "white");
    a.addColorStop(0.34, "#ffffff60");
    a.addColorStop(1, "#ffffff00");
    c.fillStyle = a;
    c.fillRect(0, 0, 128, 128);
  });
  function glow(
    p: T.Object3D,
    color: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    opacity = 0.45,
  ) {
    const key = [color, opacity].join();
    if (!finishes.has(key))
      finishes.set(
        key,
        new T.MeshBasicMaterial({
          map: glowMap,
          color,
          transparent: true,
          opacity,
          depthWrite: false,
          blending: color === "#000" ? T.NormalBlending : T.AdditiveBlending,
        }),
      );
    return plane(p, finishes.get(key)!, x, y, z, w, h);
  }
  function shade(
    p: T.Object3D,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
  ) {
    glow(p, "#000", x, y, z, w, h, 0.95).rotation.x = -Math.PI / 2;
  }
  const cyan = lit("#66edff"),
    ice = lit("#deffff"),
    gold = lit("#ffe1ab"),
    dark = mat("#101724", 0.49, 0.34),
    silver = mat("#839ab2", 0.75, 0.29),
    shell = mat("#eef6ff", 0.43, 0.24);
  const rand = seeded(54);
  function grain(color: string, amount: number) {
    const map = surface(512, 512, (c) => {
      c.fillStyle = color;
      c.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 5000; i++) {
        c.fillStyle = rand() > 0.5 ? "white" : "black";
        c.globalAlpha = rand() * amount;
        c.fillRect(rand() * 620 - 110, rand() * 512, rand() * 220, 0.8);
      }
    });
    return mat("#fff", 0.14, 0.53, map);
  }
  const wood = grain("#90644c", 0.19);
  return {
    box,
    ball,
    tube,
    plane,
    wire,
    mat,
    lit,
    glow,
    shade,
    grain,
    wood,
    cyan,
    ice,
    gold,
    dark,
    silver,
    shell,
    logo: new T.MeshBasicMaterial({
      map: logo,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
    shapes,
    finishes,
  };
}

// Only collapse static subtrees. Joints, clickable screens and levels of detail remain independent.
export function batch(root: T.Group) {
  root.updateWorldMatrix(true, true);
  const inverse = root.matrixWorld.clone().invert(),
    batches = new Map<string, T.Mesh[]>();
  root.traverse((o) => {
    if (
      !(o instanceof T.Mesh) ||
      o.material.transparent ||
      o.userData.target !== undefined
    )
      return;
    const key = o.geometry.uuid + o.material.uuid;
    if (!batches.has(key)) batches.set(key, []);
    batches.get(key)!.push(o);
  });
  for (const list of batches.values()) {
    if (list.length < 2) continue;
    const first = list[0],
      instances = new T.InstancedMesh(
        first.geometry,
        first.material,
        list.length,
      );
    instances.castShadow = first.castShadow;
    instances.receiveShadow = first.receiveShadow;
    list.forEach((o, i) => {
      instances.setMatrixAt(i, o.matrixWorld.clone().premultiply(inverse));
      o.removeFromParent();
    });
    root.add(instances);
  }
}
