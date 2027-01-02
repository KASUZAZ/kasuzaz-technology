import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type XYZ = [number, number, number];
export type Animate = (
  time: number,
  scroll: number,
  selection: number,
  dt: number,
) => void;

export function group(parent: T.Object3D, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  parent.add(g);
  g.position.set(x, y, z);
  return g;
}
export function mesh<G extends T.BufferGeometry, M extends T.Material>(
  parent: T.Object3D,
  geometry: G,
  material: M,
  x = 0,
  y = 0,
  z = 0,
) {
  const part = new T.Mesh(geometry, material);
  part.position.set(x, y, z);
  parent.add(part);
  return part;
}
export function panel(
  parent: T.Object3D,
  w: number,
  h: number,
  d: number,
  m: T.Material,
  x = 0,
  y = 0,
  z = 0,
  r = 0.055,
) {
  return mesh(parent, new RoundedBoxGeometry(w, h, d, 2, r), m, x, y, z);
}
export function batch(
  parent: T.Object3D,
  geometry: T.BufferGeometry,
  material: T.Material,
  points: XYZ[],
) {
  const set = new T.InstancedMesh(geometry, material, points.length);
  const matrix = new T.Matrix4();
  points.forEach((p, i) => set.setMatrixAt(i, matrix.makeTranslation(...p)));
  parent.add(set);
  return set;
}
export function paint(
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
export function unlit(color: string) {
  return new T.MeshBasicMaterial({ color });
}
export function metal(color: string, roughness = 0.27, metalness = 0.82) {
  return new T.MeshStandardMaterial({ color, roughness, metalness });
}
export function kit(redraw: () => void, lite: boolean) {
  const animations: Animate[] = [];
  const silver = metal("#a6bed9"),
    edge = metal("#e1edff", 0.18),
    steel = metal("#435979"),
    dark = metal("#101c32", 0.35, 0.65),
    ink = metal("#060c18", 0.46, 0.42);
  const cyan = unlit("#71faff"),
    blue = unlit("#167bff"),
    trace = unlit("#225294");
  let disposed = false;
  let pending = 0;
  const maps = new Map<string, T.Texture>();
  function load(url: string) {
    if (!maps.has(url)) {
      pending++;
      const tex = new T.TextureLoader().load(
        url,
        (texture) => {
          pending--;
          if (disposed) texture.dispose();
          else redraw();
        },
        undefined,
        () => {
          pending--;
          redraw();
        },
      );
      tex.colorSpace = T.SRGBColorSpace;
      tex.anisotropy = 4;
      maps.set(url, tex);
    }
    return maps.get(url)!;
  }
  function mark(parent: T.Object3D, width: number, y = 0, z = 0) {
    return mesh(
      parent,
      new T.PlaneGeometry(width, width),
      new T.MeshBasicMaterial({
        alphaMap: load("/kasuzaz-technology-logo.png"),
        transparent: true,
        depthWrite: false,
        color: 0xf2faff,
      }),
      0,
      y,
      z,
    );
  }
  function glow(
    parent: T.Object3D,
    x: number,
    y: number,
    z: number,
    width: number,
    height: number,
    color = "#007aff",
    opacity = 0.6,
  ) {
    const tex = paint(128, 128, (c) => {
      const gradient = c.createRadialGradient(64, 64, 0, 64, 64, 64);
      gradient.addColorStop(0, "#fff");
      gradient.addColorStop(0.38, "#ffffff66");
      gradient.addColorStop(1, "#ffffff00");
      c.fillStyle = gradient;
      c.fillRect(0, 0, 128, 128);
    });
    const sprite = new T.Sprite(
      new T.SpriteMaterial({
        map: tex,
        color,
        opacity,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
    );
    sprite.position.set(x, y, z);
    sprite.scale.set(width, height, 1);
    parent.add(sprite);
    return sprite;
  }
  function wire(
    parent: T.Object3D,
    points: XYZ[],
    speed = 0.26,
    material: T.Material = trace,
    phase = 0,
  ) {
    const verts = points.map((p) => new T.Vector3(...p));
    parent.add(
      new T.Line(new T.BufferGeometry().setFromPoints(verts), material),
    );
    if (!speed) return;
    const curve = new T.CurvePath<T.Vector3>();
    for (let i = 1; i < verts.length; i++)
      curve.add(new T.LineCurve3(verts[i - 1], verts[i]));
    const dot = mesh(parent, new T.IcosahedronGeometry(0.039, 1), cyan);
    animations.push((t) => {
      curve.getPoint((phase + t * speed) % 1, dot.position);
    });
  }
  function ring(
    parent: T.Object3D,
    r: number,
    m: T.Material,
    y = 0,
    thickness = 0.012,
  ) {
    const orbit = mesh(
      parent,
      new T.TorusGeometry(r, thickness, 6, lite ? 52 : 112),
      m,
      0,
      y,
    );
    orbit.rotation.x = Math.PI / 2;
    return orbit;
  }
  function dispose(root: T.Object3D) {
    disposed = true;
    const resources = new Set<{ dispose: () => void }>(maps.values());
    root.traverse((o) => {
      if (o instanceof T.InstancedMesh) resources.add(o);
      if (
        o instanceof T.Mesh ||
        o instanceof T.Line ||
        o instanceof T.Points ||
        o instanceof T.Sprite
      ) {
        if (!(o instanceof T.Sprite)) resources.add(o.geometry);
        const materials: T.Material[] = Array.isArray(o.material)
          ? o.material
          : [o.material];
        for (const m of materials) {
          resources.add(m);
          for (const value of Object.values(m))
            if (value instanceof T.Texture) resources.add(value);
        }
      }
    });
    resources.forEach((r) => r.dispose());
  }
  return {
    lite,
    silver,
    edge,
    steel,
    dark,
    ink,
    cyan,
    blue,
    trace,
    wire,
    ring,
    glow,
    animations,
    mark,
    load,
    dispose,
    ready: () => pending === 0,
  };
}
export type Kit = ReturnType<typeof kit>;

// Display content is illustrative. Project screens use the real captures instead.
export function ui(
  kind:
    | "phone"
    | "tablet"
    | "portal"
    | "dashboard"
    | "code"
    | "design"
    | "workflow"
    | "health",
) {
  const compact = kind === "phone" || kind === "tablet";
  const tex = paint(compact ? 370 : 768, kind === "phone" ? 800 : 480, (c) => {
    const gradient = c.createLinearGradient(0, 0, 720, 520);
    gradient.addColorStop(0, "#183865");
    gradient.addColorStop(1, "#020817");
    c.fillStyle = gradient;
    c.fillRect(0, 0, 768, 800);
    c.fillStyle = "#11223a";
    c.fillRect(0, 0, 768, 44);
    for (let i = 0; i < 3; i++) {
      c.fillStyle = ["#3bf2ff", "#508bff", "#abc4ff"][i];
      c.beginPath();
      c.arc(24 + 22 * i, 22, 6, 0, Math.PI * 2);
      c.fill();
    }
    c.fillStyle = "#58759f";
    c.fillRect(220, 17, 330, 10);
    c.fillStyle = "#edfcff";
    c.font = "600 24px Arial";
    if (kind === "phone" || kind === "tablet") {
      c.fillText("KASUZAZ", 32, 108);
      c.font = "600 56px Arial";
      c.fillText("Secure.", 32, 198);
      c.fillText("Build.", 32, 264);
      c.fillStyle = "#50e5ff";
      c.fillText("Transform.", 32, 330);
      c.fillRect(32, 380, 164, 31);
      if (kind === "phone")
        for (let i = 0; i < 16; i++) {
          c.strokeStyle = "#3edaff";
          c.lineWidth = 3;
          c.beginPath();
          c.ellipse(180, 610, 70, 127, i * 0.18, 0, Math.PI * 2);
          c.stroke();
        }
    } else if (kind === "code") {
      c.font = "23px monospace";
      [
        "<main>",
        "  <header>",
        "    <Logo />",
        "    <Navigation />",
        "  </header>",
        "  <section>",
        "    <h1>Secure. Build.</h1>",
        "    <p>Transform.</p>",
        "  </section>",
        "</main>",
      ].forEach((line, i) => {
        c.fillStyle = i % 3 === 1 ? "#00dcff" : "#b5ceff";
        c.fillText(line, 40, 94 + 38 * i);
      });
    } else if (kind === "portal" || kind === "design") {
      c.fillText("KASUZAZ", 35, 94);
      c.font = "600 68px Arial";
      c.fillText(kind === "portal" ? "Secure." : "Aa  Bb", 36, 208);
      c.fillText(kind === "portal" ? "Build." : "Cc  Dd", 36, 284);
      c.fillStyle = "#50e5ff";
      c.fillText(kind === "portal" ? "Transform." : "01  02", 36, 360);
      c.fillRect(40, 401, 142, 16);
      for (let i = 0; i < 22; i++) {
        c.strokeStyle = "hsl(" + (181 + i * 2) + " 100% 68%)";
        c.lineWidth = 3;
        c.beginPath();
        c.ellipse(580, 265, 80, 150, i * 0.14, 0, Math.PI * 2);
        c.stroke();
      }
    } else {
      c.fillText(
        {
          dashboard: "Connected services",
          workflow: "API  /  Workflow",
          health: "Hardware diagnostics",
        }[kind],
        34,
        98,
      );
      for (let i = 0; i < 3; i++) {
        c.fillStyle = "#254778";
        c.fillRect(34 + i * 238, 132, 215, 86);
        c.fillStyle = "#76deff";
        c.fillRect(55 + i * 238, 155, 80, 10);
        c.fillStyle = "#b6cfff";
        c.fillRect(55 + i * 238, 184, 130, 8);
      }
      for (let i = 0; i < 3; i++) {
        c.beginPath();
        c.lineWidth = 4;
        c.strokeStyle = ["#00d9ff", "#3e79ff", "#aadfff"][i];
        for (let x = 0; x < 700; x += 12)
          c.lineTo(
            34 + x,
            340 +
              Math.sin(x / 42 + i) * 45 +
              Math.cos(x / 18 + i) * 22 +
              i * 12,
          );
        c.stroke();
      }
    }
  });
  return new T.MeshBasicMaterial({ map: tex });
}
