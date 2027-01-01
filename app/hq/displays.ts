import * as T from "three";
import { group, surface, type Kit } from "./geometry";
const labels = [
  "SOFTWARE   /   editor.tsx",
  "SECURITY   /   Traffic",
  "CLOUD   /   AI compute",
  "KASUZAZ TECHNOLOGY",
  "SYSTEMS   /   Database",
  "DESIGN   /   Identity",
  "AI   /   Workflow",
  "IT   /   Diagnostics",
];
export function displays(
  k: Kit,
  logo: HTMLImageElement,
  preview: HTMLImageElement,
) {
  const atlas = surface(2048, 576, () => {});
  const c = (atlas.image as HTMLCanvasElement).getContext("2d")!;
  atlas.generateMipmaps = false;
  atlas.minFilter = T.LinearFilter;
  const screens: T.MeshBasicMaterial[] = [];
  function panel(
    p: T.Object3D,
    id: number,
    x: number,
    y: number,
    z: number,
    w: number,
    yaw = 0,
  ) {
    const g = group(p, x, y, z, yaw),
      h = w * 0.5625;
    k.box(g, k.dark, 0, 0, 0, w + 0.038, h + 0.045, 0.045, 0.019);
    k.box(g, k.silver, 0, 0, -0.026, w * 0.72, h * 0.77, 0.024, 0.012);
    k.box(g, k.cyan, 0, -h * 0.51, 0.024, 0.035, 0.004, 0.003);
    const m = new T.MeshBasicMaterial({ map: atlas });
    screens.push(m);
    const face = k.plane(g, m, 0, 0, 0.024, w, h);
    const geo = (face.geometry = face.geometry.clone());
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++)
      uv.setXY(
        i,
        ((id % 4) + 0.003 + uv.getX(i) * 0.994) / 4,
        (1 - Math.floor(id / 4) + 0.006 + uv.getY(i) * 0.988) / 2,
      );
    face.userData.target = [0, 3, 4, "projects", 1, 2, 5, 6][id];
    return g;
  }
  function paint(t: number) {
    for (let id = 0; id < 8; id++) {
      c.save();
      c.translate((id % 4) * 512, Math.floor(id / 4) * 288);
      c.beginPath();
      c.rect(0, 0, 512, 288);
      c.clip();
      const text = (
        s: string,
        x: number,
        y: number,
        col = "#d8efff",
        size = 14,
      ) => {
        c.font = "bold " + size + "px monospace";
        c.fillStyle = col;
        c.fillText(s, x, y);
      };
      function rect(
        x: number,
        y: number,
        w: number,
        h: number,
        col = "#19304c",
      ) {
        c.fillStyle = col;
        c.fillRect(x, y, w, h);
      }
      const cyan = "#4beaff",
        blue = "#508aff";
      rect(0, 0, 512, 288, "#071328");
      rect(0, 0, 512, 39, "#173051");
      text(labels[id], 16, 26, "white", 18);
      text("●  " + (id === 3 ? "kasuzaz.my" : "DEMO"), 405, 25, cyan);
      if (!id) {
        rect(0, 40, 113, 248, "#10233a");
        [
          "EXPLORER",
          "app",
          "  hq",
          "  page.tsx",
          "  layout.tsx",
          "lib",
          "public",
          "README.md",
        ].forEach((l, i) =>
          text(l, 6, 68 + i * 23, i === 3 ? cyan : "#90adca"),
        );
        const lines = [
          'import { Canvas } from "three"',
          'const brand = "KASUZAZ"',
          "export function Office() {",
          "  return (",
          "    <Scene>",
          "      <Skyline />",
          "      <Robot active />",
          "      <Display title={brand} />",
          "    </Scene>",
          "  )",
          "}",
        ];
        lines.forEach((l, i) => {
          text(String(i + 1), 118, 63 + i * 21, "#7592ac");
          text(
            l,
            150,
            63 + i * 21,
            [cyan, "#e6b3ff", "#ffd880", "white"][i % 4],
            16,
          );
        });
        rect(145, 47 + Math.floor((t * 2) % 11) * 21, 340, 20, "#64adff35");
      } else if (id === 3) {
        c.drawImage(logo, 22, 69, 77, 77);
        text("Secure. Build.", 22, 181, "white", 36);
        text("Transform.", 22, 221, cyan, 36);
        rect(22, 244, 128, 25, blue);
        text("Explore Office", 28, 261, "white", 14);
        c.drawImage(preview, 314, 60, 175, 186);
      } else if (id === 5) {
        rect(18, 54, 214, 211, "#102747");
        c.drawImage(logo, 49, 75, 154, 154);
        [cyan, blue, "white", "#789fc2"].forEach((color, i) =>
          rect(252 + i * 61, 57, 51, 52, color),
        );
        rect(252, 124, 228, 142, "#436188");
        rect(255, 127, 222, 136, "#10213a");
        text("Aa", 270, 200, "white", 60);
        for (let i = 0; i < 4; i++) rect(360, 154 + i * 18, 86, 8);
        rect(270, 226, 80, 20, blue);
      } else if (id === 4 || id === 6) {
        const nodes = [
          [86, 151],
          [246, 90],
          [246, 218],
          [420, 151],
        ];
        nodes.forEach(([x, y], i) => {
          if (i !== 3)
            for (const j of i ? [3] : [1, 2]) {
              const [a, b] = nodes[j];
              c.strokeStyle = blue;
              c.lineWidth = 3;
              c.beginPath();
              c.moveTo(x, y);
              c.lineTo(a, b);
              c.stroke();
              const f = t % 1;
              rect(x + (a - x) * f, y + (b - y) * f, 8, 8, cyan);
            }
          rect(x - 59, y - 29, 118, 58);
          text(
            (id === 4
              ? ["API", "POSTGRES", "CACHE", "PORTAL"]
              : ["INPUT", "AGENT", "REVIEW", "ACTION"])[i],
            x - 41,
            y + 5,
            cyan,
            16,
          );
        });
      } else {
        for (let i = 0; i < 3; i++) {
          rect(14 + 165 * i, 50, 151, 60);
          text(["UPTIME", "LOAD", "NODES"][i], 23 + 165 * i, 69);
          text(
            ["99.9%", Math.round(41 + Math.sin(t) * 9) + "%", "08 / 08"][i],
            22 + 165 * i,
            98,
            cyan,
            24,
          );
        }
        for (let j = 0; j < 5; j++) rect(14, 133 + j * 21, 484, 1);
        for (let i = 0; i < 80; i++) {
          const h =
            42 + Math.sin(i * 0.29 + t) * 18 + Math.sin(i * 1.7 + t * 4) * 13;
          if (id === 2) {
            if (i % 10 === 0) {
              rect(19 + i * 6, 132, 48, 87);
              rect(19 + i * 6, 219 - h, 48, h, i % 20 ? blue : cyan);
              rect(27 + i * 6, 139, 8, 5, "#aeffd1");
            }
          } else {
            rect(17 + i * 6, 219 - h, 4, h, i % 5 ? blue : cyan);
          }
        }
        text(
          [
            "",
            "Threat detection   •   Network traffic",
            "Storage   /   Containers   /   Workers",
            "",
            "",
            "",
            "",
            "System health   •   CPU   /   RAM",
          ][id],
          16,
          259,
          cyan,
          16,
        );
      }
      c.restore();
    }
    atlas.needsUpdate = true;
  }
  paint(0);
  return {
    panel,
    paint,
    power: (v: number) => screens.forEach((m) => m.color.setScalar(v)),
  };
}
export type Panel = ReturnType<typeof displays>["panel"];
