import * as T from "three";
import { makeKit, group, seeded } from "./geometry";
import { engineer } from "./robot";
import { workstation } from "./workstation";
import { displays } from "./displays";
import { room } from "./room";
import { skyline } from "./city";
import { lighting } from "./lighting";
import { controls } from "./controls";
import { zones } from "./plan";
import type { Settings, Target, Player } from "./types";

export async function mount(
  canvas: HTMLCanvasElement,
  state: Settings,
  action: (id: Target) => void,
  progress: (n: number) => void,
  fail: () => void,
  signal: AbortSignal,
): Promise<Player | undefined> {
  const paths = [
    "/kasuzaz-logo.png",
    "/projects/micostskills.png",
    "/aizul-haziq-profile.png",
    ...[
      "ssm-registration-redacted.jpg",
      "anugerah-perak-melaka-2026.png",
      "introduction-to-cybersecurity.jpg",
      "cybersafe-untuk-rakyat.jpg",
    ].map((s) => "/certificates/previews/" + s),
  ];
  let done = 1;
  const loader = new T.TextureLoader();
  const assets = await Promise.all(
    paths.map(async (path) => {
      const optimized =
        "/_next/image?url=" + encodeURIComponent(path) + "&w=384&q=75";
      const tex = await loader
        .loadAsync(path.includes("logo") ? path : optimized)
        .catch(() => loader.loadAsync(path));
      tex.colorSpace = T.SRGBColorSpace;
      progress(++done * 8);
      return tex;
    }),
  );
  if (signal.aborted) {
    assets.forEach((t) => t.dispose());
    return;
  }
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: state.quality >= 2,
    powerPreference: "high-performance",
  });
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(42, 1, 0.035, 151);
  const k = makeKit(assets[0]),
    lights = lighting(scene, renderer);
  let frame = 0,
    disposed = false;
  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(frame);
    const materials = new Set(k.finishes.values()),
      textures = new Set(assets);
    scene.traverse((o) => {
      if (o instanceof T.Mesh || o instanceof T.Points) {
        o.geometry.dispose();
        materials.add(o.material);
        if (o instanceof T.InstancedMesh) o.dispose();
      }
    });
    materials.forEach((m) => {
      if ("map" in m && m.map instanceof T.Texture) textures.add(m.map);
      m.dispose();
    });
    textures.forEach((tex) => tex.dispose());
    k.shapes.forEach((g) => g.dispose());
    lights.dispose();
    renderer.dispose();
  }
  signal.addEventListener("abort", dispose, { once: true });
  canvas.addEventListener("webglcontextlost", fail, { signal });
  try {
    const screens = displays(
      k,
      assets[0].image as HTMLImageElement,
      assets[1].image as HTMLImageElement,
    );
    const animateRoom = room(scene, k, screens.panel, assets.slice(2));
    progress(72);
    workstation(scene, k, screens.panel);
    const animateRobot = engineer(group(scene), k);
    progress(80);
    const city = skyline(scene, k);
    const dustGeo = new T.BufferGeometry(),
      random = seeded(7);
    dustGeo.setAttribute(
      "position",
      new T.Float32BufferAttribute(
        Array.from(
          { length: 990 },
          (_, i) => (random() - 0.5) * (i % 3 === 1 ? 3 : 9),
        ),
        3,
      ),
    );
    const dust = new T.Points(
      dustGeo,
      new T.PointsMaterial({
        size: 0.009,
        color: 0x87c9ff,
        transparent: true,
        opacity: 0.41,
        depthWrite: false,
      }),
    );
    dust.position.y = 1.68;
    scene.add(dust);
    const player = controls(canvas, camera, scene, state, action, signal);
    const pins = Array.from(
      canvas.parentElement!.querySelectorAll<HTMLElement>("[data-pin]"),
    );
    const point = new T.Vector3();
    let w = 0,
      h = 0,
      quality = -1,
      ratio = 1,
      limit = state.quality,
      low = 0,
      samples = 0,
      elapsed = 0;
    function resize() {
      const width = canvas.clientWidth || 1,
        height = canvas.clientHeight || 1;
      const change = camera.aspect < 0.91 !== width / height < 0.91;
      w = width;
      h = height;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(ratio);
      renderer.setSize(w, h, false);
      if (change && !state.explore) player.reset();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    signal.addEventListener("abort", () => observer.disconnect(), {
      once: true,
    });
    resize();
    player.reset();
    let rendered = false,
      previousView = "",
      prev = 0,
      time = 0,
      intro = 0,
      lastPaint = -1,
      lastShadow = -1,
      ready = false;
    function draw(now: number) {
      if (disposed) return;
      frame = requestAnimationFrame(draw);
      if (document.hidden || state.blocked) {
        prev = 0;
        return;
      }
      if (prev && now - prev < (limit === 0 ? 31 : 14)) return;
      const gap = prev ? (now - prev) * 0.001 : 0,
        dt = Math.min(0.07, gap);
      prev = now;
      if (quality !== state.quality) {
        quality = limit = state.quality;
        ratio = Math.min(devicePixelRatio, [0.74, 1, 1.46, 2][quality]);
        resize();
        low = samples = elapsed = 0;
      }
      if (!state.paused && gap && ready && gap < 1.2) {
        elapsed += gap;
        samples++;
        if (elapsed > 3) {
          const fps = samples / elapsed;
          if (fps < 25) {
            if (limit > 0 || ratio > 0.57) {
              limit = Math.max(0, limit - 1);
              ratio = Math.max(0.55, ratio * 0.77);
              resize();
            } else if (fps < 9 && ++low >= 3) {
              cancelAnimationFrame(frame);
              fail();
              return;
            }
          } else low = 0;
          samples = elapsed = 0;
        }
      }
      time += state.paused ? 0 : dt;
      intro =
        state.skip || state.explore || state.paused
          ? 1
          : Math.min(1, intro + dt / 3.25);
      const entry = intro * intro * (3 - 2 * intro);
      const look = player.tick(dt, time, entry),
        power = Math.min(1, 0.19 + entry * 2.25);
      if (state.paused) {
        const view = [
          w,
          h,
          ratio,
          limit,
          state.period,
          state.weather,
          state.explore,
          camera.fov,
          ...camera.position.toArray(),
          camera.rotation.x,
          camera.rotation.y,
          look,
        ].join();
        if (view === previousView) return;
        previousView = view;
      } else previousView = "";
      lights.update(state.period, state.weather, limit, power);
      screens.power(power);
      animateRobot(time, camera.position, look);
      animateRoom(time);
      city.set(state.period, state.weather);
      city.update(time, camera, limit);
      dust.rotation.y = 0.04 * time;
      dust.geometry.setDrawRange(0, [0, 65, 155, 330][limit]);
      if (time - lastPaint > [0.48, 0.31, 0.2, 0.14][limit]) {
        screens.paint(time);
        lastPaint = time;
      }
      renderer.shadowMap.autoUpdate = false;
      if (
        state.paused ||
        time - lastShadow > (limit === 3 ? 0.034 : 0.097) ||
        lastShadow < 0
      ) {
        renderer.shadowMap.needsUpdate = true;
        lastShadow = time;
      }
      pins.forEach((pin, i) => {
        point.set(...zones[i].at);
        const d = camera.position.distanceTo(point);
        point.project(camera);
        const show =
          state.explore &&
          d < 5.2 &&
          point.z < 1 &&
          point.z > 0 &&
          Math.abs(point.x) < 0.93 &&
          Math.abs(point.y) < 0.8;
        pin.hidden = !show;
        if (show)
          pin.style.transform =
            "translate(-50%,-50%) translate(" +
            (1 + point.x) * w * 0.5 +
            "px," +
            (1 - point.y) * h * 0.5 +
            "px)";
      });
      renderer.render(scene, camera);
      if (!ready) {
        ready = true;
        progress(96);
      }
      if (intro === 1 && !rendered) {
        rendered = true;
        state.skip = true;
        progress(100);
      }
    }
    progress(88);
    draw(performance.now());
    return { ...player, dispose };
  } catch (err) {
    dispose();
    throw err;
  }
}
