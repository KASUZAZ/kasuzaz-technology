import * as T from "three";
import { group, batch, seeded, surface, type Kit } from "./geometry";
export const periods = {
  Morning: ["#508ece", "#f9dfbf", "#a0c7ed", 1.14],
  Afternoon: ["#166dd1", "#b7e2ff", "#83bce9", 1.42],
  Sunset: ["#263476", "#ffad89", "#bd92ae", 1],
  Night: ["#030c29", "#224785", "#172950", 0.67],
} as const;
export type Period = keyof typeof periods;
export type Weather = "Clear" | "Overcast" | "Rain";
export function skyline(scene: T.Scene, k: Kit) {
  const { box, ball, tube, lit, plane } = k,
    random = seeded(483);
  const exterior = group(scene),
    sky = group(scene),
    road = group(exterior, 0, -6, -12);
  const horizon = new T.Mesh(
    new T.SphereGeometry(115, 48, 30),
    new T.ShaderMaterial({
      uniforms: {
        topColor: { value: new T.Color() },
        base: { value: new T.Color() },
      },
      side: T.BackSide,
      fog: false,
      vertexShader:
        "varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `uniform vec3 base,topColor; varying vec3 p;
 void main(){
 vec3 d=normalize(p);float h=max(0.,d.y+.045);
 vec3 color=mix(base,topColor,1.-exp(-6.8*h));
 float sun=distance(d,normalize(vec3(.51,.033,-1.)));
 gl_FragColor=vec4(color+base*(.29*exp(-7.*sun)+1.8*(1.-smoothstep(.019,.021,sun))),1.);
 #include <colorspace_fragment>
 }`,
    }),
  );
  scene.add(horizon);
  const cloudMap = surface(512, 128, (c) => {
    for (let i = 0; i < 220; i++) {
      const x = random() * 466 + 23,
        y = 63 + (random() - 0.5) * 55,
        r = random() * 27 + 5;
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, "#fff9");
      g.addColorStop(1, "#fff0");
      c.fillStyle = g;
      c.fillRect(x - r, y - r, r * 2, r * 2);
    }
  });
  const clouds = new T.MeshBasicMaterial({
    map: cloudMap,
    transparent: true,
    opacity: 0.18,
    depthWrite: false,
    fog: false,
  });
  for (let i = 0; i < 15; i++)
    plane(
      sky,
      clouds,
      -30 + random() * 105,
      1 + random() * 17,
      -68 - random() * 12,
      24 + random() * 26,
      1 + random() * 5,
    );
  const facades = Array.from({ length: 5 }, (_, j) =>
    lit(
      "#fff",
      surface(256, 512, (c) => {
        c.fillStyle = ["#182039", "#192747", "#28304a", "#0a1833", "#202443"][
          j
        ];
        c.fillRect(0, 0, 256, 512);
        for (let a = 0; a < 12; a++)
          for (let b = 0; b < 24; b++) {
            c.fillStyle =
              random() < 0.27
                ? ["#ffdaad", "#ffb679", "#abe5ff"][Math.floor(random() * 3)]
                : random() < 0.6
                  ? "#273c60"
                  : "#152239";
            c.fillRect(a * 21 + 3, b * 21 + 5, 15, 10);
          }
      }),
    ),
  );
  for (let i = 0; i < 144; i++) {
    const x = -40 + random() * 97,
      z = -16 - random() * 46,
      w = 1.6 + random() * 4,
      h = 5 + random() * 12;
    if (Math.abs((x + 1.38) / (3.73 - z) - 0.51) < 0.206 && h > 8.8) continue;
    const g = group(exterior, x, -9, z, random() - 0.5);
    box(g, facades[i % 5], 0, h / 2, 0, w, h, w);
    box(g, "#243652", 0, h + 0.21, 0, w * 0.58, 0.42, w * 0.58);
    if (i % 4 === 0) {
      tube(g, k.silver, 0, h + 0.76, 0, 0.055, 1.45);
      ball(g, lit("#ff6d66"), 0, h + 1.49, 0, 0.072);
    }
  }
  const twin = group(exterior, 13.94, -8.85, -24, -0.29);
  for (const x of [-1.49, 1.49]) {
    const col = group(twin, x, 0, 0);
    for (let j = 0; j < 43; j++) {
      const r = 1.25 - Math.max(0, Math.floor((j - 23) / 4)) * 0.193,
        y = j * 0.291;
      for (const a of [0, 0.785])
        tube(
          col,
          j % 3 ? lit("#33495f") : lit("#243951"),
          0,
          y,
          0,
          r,
          0.292,
          1,
          4,
        ).rotation.y = a;
      tube(
        col,
        j % 5 === 0 ? k.ice : lit("#93bbd9"),
        0,
        y + 0.125,
        0,
        r,
        0.038,
        1,
        12,
      );
    }
    for (let j = 0; j < 6; j++)
      tube(
        col,
        j % 2 ? k.ice : k.silver,
        0,
        12.57 + j * 0.132,
        0,
        0.321 - j * 0.035,
        0.132,
      );
    tube(col, k.ice, 0, 13.58, 0, 0.091, 0.65, 0.5);
    tube(col, k.ice, 0, 14.11, 0, 0.03, 1.42);
    ball(col, lit("#ff9c7a"), 0, 14.83, 0, 0.078);
  }
  box(twin, k.ice, 0, 9.111, 0, 2, 0.117, 0.306);
  for (const s of [-1, 1])
    box(twin, k.ice, s * 0.49, 8.606, 0, 0.062, 1.31, 0.07).rotation.z =
      s * 0.72;
  box(road, "#1b263a", 0, -0.135, 0, 130, 0.242, 7.9);
  for (let i = -20; i < 21; i++)
    box(road, k.gold, i * 3, 0.002, 0, 1.65, 0.009, 0.064);
  box(road, "#215049", 0, -0.26, 0, 160, 0.29, 125);
  for (let i = -15; i <= 23; i++) {
    tube(road, k.wood, i * 2.76, 0.746, 3.56, 0.081, 1.68);
    ball(
      road,
      i % 2 ? "#206755" : "#164645",
      i * 2.76,
      1.623,
      3.56,
      0.743,
      1.26,
      0.723,
    );
  }
  batch(exterior);
  const traffic = new T.LOD();
  const nearby = group(scene);
  traffic.position.set(2, -6, -11);
  nearby.position.set(-2, 6, 11);
  traffic.addLevel(nearby, 0);
  traffic.addLevel(new T.Group(), 16, 0.1);
  scene.add(traffic);
  const cars = Array.from({ length: 16 }, (_, i) => {
    const car = group(
      nearby,
      0,
      -5.84,
      i % 2 ? -10.728 : -13.43,
      i % 2 ? 0 : Math.PI,
    );
    box(car, i % 3 ? k.shell : k.silver, 0, 0, 0, 1.41, 0.312, 0.65, 0.111);
    box(car, k.dark, 0, 0.2, 0, 0.84, 0.25, 0.584, 0.097);
    for (const x of [-0.45, 0.45])
      tube(car, k.dark, x, -0.063, 0, 0.119, 0.68).rotation.x = 1.57;
    box(car, k.gold, 0.695, 0, 0, 0.062, 0.118, 0.511);
    box(car, lit("#f84238"), -0.695, 0, 0, 0.062, 0.121, 0.511);
    return car;
  });
  const rain = group(scene);
  for (let j = 0; j < 620; j++)
    box(
      rain,
      lit("#91a6b8"),
      random() * 14 - 4,
      random() * 12 - 4,
      -5.26 - random() * 3,
      0.005,
      0.109,
      0.005,
    ).rotation.z = 0.15;
  batch(rain);
  const direction = new T.Vector3();
  const fog = (scene.fog = new T.Fog("#9eb8dd", 10, 68));
  function set(period: Period, weather: Weather) {
    const [top, base, haze] = periods[period],
      dull = weather !== "Clear";
    horizon.material.uniforms.topColor.value.set(
      dull && period !== "Night" ? "#45546c" : top,
    );
    horizon.material.uniforms.base.value.set(
      dull && period !== "Night" ? "#98adc5" : base,
    );
    clouds.opacity = dull ? 0.56 : period === "Night" ? 0.049 : 0.19;
    fog.color.set(dull && period !== "Night" ? "#7890ab" : haze);
    fog.far = dull ? 44 : 89;
    rain.visible = weather === "Rain";
  }
  return {
    set,
    update(t: number, cam: T.PerspectiveCamera, quality: number) {
      const show =
        cam.getWorldDirection(direction).z < 0.85 && cam.position.z > -4.99;
      exterior.visible = show;
      sky.visible = show;
      sky.position.x = Math.sin(t * 0.076) * 6;
      rain.position.y = -((t * 5) % 3);
      cars.forEach((car, i) => {
        car.visible = show && (quality > 0 || i < 6);
        car.position.x =
          (((i * 13.92 + t * ((i % 3) + 3)) % 77) - 38) * (i % 2 ? 1 : -1);
      });
    },
  };
}
