import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { kit } from "./kit";
import { build } from "./models";
import type { SceneName } from "./showcase";

const reduceQuery = "(prefers-reduced-motion: reduce)";
const clamp = T.MathUtils.clamp;

function createView(
  el: HTMLElement,
  environment: T.Texture,
  redraw: () => void,
  lite: boolean,
) {
  const scene = new T.Scene();
  scene.environment = environment;
  scene.environmentIntensity = 0.84;
  const camera = new T.PerspectiveCamera(32, 1, 0.1, 60);
  const key = new T.DirectionalLight(0xe3f5ff, 2.3),
    rim = new T.DirectionalLight(0x297aff, 3.4);
  key.position.set(-4, 6, 4);
  rim.position.set(3, 1, -3);
  scene.add(key, rim, new T.HemisphereLight(0x8ecaff, 0x071632, 0.68));
  const mouse = new T.Vector2(),
    angle = new T.Vector2();
  let hover = false,
    start = 0,
    turn = 0;
  const controller = new AbortController();
  const { signal } = controller;
  el.addEventListener(
    "pointerdown",
    (e) => {
      if ((e.target as Element).closest("button")) return;
      start = e.clientX;
      el.setPointerCapture(e.pointerId);
    },
    { signal },
  );
  el.addEventListener(
    "pointermove",
    (e) => {
      const b = el.getBoundingClientRect();
      if (el.hasPointerCapture(e.pointerId)) {
        turn += (e.clientX - start) * 0.008;
        start = e.clientX;
      }
      mouse.set(
        (e.clientX - b.left) / b.width - 0.5,
        (e.clientY - b.top) / b.height - 0.5,
      );
      hover = true;
      redraw();
    },
    { signal },
  );
  const leave = () => {
    mouse.set(0, 0);
    hover = false;
    redraw();
  };
  el.addEventListener("pointerleave", leave, { signal });
  el.addEventListener("lostpointercapture", leave, { signal });
  let name = el.dataset.scene as SceneName,
    src = el.dataset.src || "";
  let k = kit(redraw, lite);
  let root = build(name, k, src, Number(el.dataset.selection));
  scene.add(root);
  const nodes = el.querySelectorAll<HTMLElement>(".kt-node");
  const projected = new T.Vector3();
  let age = 0,
    time = 0,
    light = 0,
    zoom = 1;
  return {
    draw(renderer: T.WebGLRenderer, b: DOMRect, dt: number, reduce: boolean) {
      const selection = Number(el.dataset.selection);
      const changed =
        name !== el.dataset.scene || src !== (el.dataset.src || "");
      age = reduce ? 1 : clamp(age + dt * (changed ? -4.4 : 2.2), 0, 1);
      if (changed && (reduce || age === 0)) {
        scene.remove(root);
        k.dispose(root);
        k = kit(redraw, lite);
        name = el.dataset.scene as SceneName;
        src = el.dataset.src || "";
        root = build(name, k, src, selection);
        scene.add(root);
        turn = 0;
        time = 0;
      }
      if (!k.ready()) {
        delete el.dataset.ready;
        return;
      }
      if (!reduce) time += dt;
      const hero = name === "core",
        arch = name === "architecture";
      const progress = reduce
        ? 0
        : clamp((innerHeight / 2 - b.top - b.height / 2) / innerHeight, -1, 1);
      const ease = 1 - (1 - age) ** 3;
      if (!reduce && name !== "network")
        angle.lerp(mouse, 1 - Math.exp(-dt * 6));
      light = T.MathUtils.damp(light, hover ? 1 : 0, 6, dt);
      rim.color.setHSL(
        0.585 + 0.035 * Math.sin(name.length * 5 + selection),
        1,
        0.54,
      );
      rim.intensity = 3.2 + light * 1.7 + progress * 0.3;
      zoom = reduce
        ? arch && selection >= 0
          ? 1.23
          : 1
        : T.MathUtils.damp(zoom, arch && selection >= 0 ? 1.23 : 1, 5, dt);
      const aspect = b.width / b.height;
      camera.aspect = aspect;
      const span = hero
        ? Math.max(7.45, 8.45 / aspect)
        : arch
          ? Math.max(6.37, 5.94 / aspect)
          : Math.max(5.21, 6.92 / aspect);
      camera.position.set(
        angle.x * 1.1,
        angle.y * -0.78,
        ((span / (2 * Math.tan((Math.PI * 32) / 360))) *
          (1 + 0.21 * (1 - ease) - 0.045 * progress)) /
          zoom,
      );
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      root.scale.setScalar(0.01 + 0.99 * ease);
      root.rotation.y =
        turn +
        (reduce
          ? 0
          : Math.sin(time * 0.53) * 0.086 + angle.x * 0.38 + progress * 0.16) +
        (1 - ease) * -0.88;
      root.rotation.x =
        (name === "partners" || name === "resilience" ? 0.33 : 0) +
        (reduce ? 0 : angle.y * 0.21 + progress * 0.16);
      root.position.y =
        (reduce ? 0 : Math.sin(time * 1.14) * 0.064) + progress * 0.15;
      for (const fn of k.animations)
        fn(time, progress, selection, reduce ? 3 : dt);
      renderer.render(scene, camera);
      if (nodes.length)
        nodes.forEach((button, index) => {
          const point = root.getObjectByName("node-" + index);
          if (!point) return;
          point.getWorldPosition(projected).project(camera);
          button.style.left = 50 + projected.x * 50 + "%";
          button.style.top = 50 - projected.y * 50 + "%";
          button.style.opacity = String(ease);
        });
      if (!el.dataset.ready) el.dataset.ready = "true";
    },
    dispose() {
      controller.abort();
      delete el.dataset.ready;
      k.dispose(root);
      scene.clear();
    },
  };
}

export function mount(canvas: HTMLCanvasElement) {
  const host = canvas.parentElement!;
  const lite = matchMedia("(pointer: coarse), (max-width: 760px)").matches;
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: !lite,
    powerPreference: "low-power",
  });
  if (!gl) {
    canvas.hidden = true;
    return;
  }
  const renderer = new T.WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias: !lite,
  });
  renderer.setClearColor(0, 0);
  renderer.autoClear = false;
  const studio = new RoomEnvironment(),
    pmrem = new T.PMREMGenerator(renderer);
  const env = pmrem.fromScene(studio, 0.04);
  studio.dispose();
  pmrem.dispose();
  const motion = matchMedia(reduceQuery);
  const views = new Map<HTMLElement, ReturnType<typeof createView>>();
  const visible = new Set<HTMLElement>();
  const controller = new AbortController();
  const { signal } = controller;
  let last = 0,
    raf = 0,
    slow = 0,
    dirty = true,
    stopped = false;
  let ratio = Math.min(
    devicePixelRatio,
    lite ? 1.18 : 1.65,
    Math.sqrt(3300000 / (innerWidth * innerHeight)),
  );
  const schedule = () => {
    if (!stopped && !raf && !document.hidden)
      raf = requestAnimationFrame(frame);
  };
  const redraw = () => {
    dirty = true;
    schedule();
  };
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const el = entry.target as HTMLElement;
      if (entry.isIntersecting) visible.add(el);
      else {
        visible.delete(el);
        views.get(el)?.dispose();
        views.delete(el);
      }
    }
    redraw();
  });
  const watched = new Set<HTMLElement>();
  function sync() {
    for (const el of watched)
      if (!host.contains(el)) {
        observer.unobserve(el);
        watched.delete(el);
        visible.delete(el);
        views.get(el)?.dispose();
        views.delete(el);
      }
    host.querySelectorAll<HTMLElement>("[data-scene]").forEach((el) => {
      if (!watched.has(el)) {
        watched.add(el);
        observer.observe(el);
      }
    });
    redraw();
  }
  const changes = new MutationObserver(sync);
  changes.observe(host, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["data-selection", "data-scene", "data-src", "open"],
  });
  sync();
  function frame(now: number) {
    raf = 0;
    if (stopped || document.hidden) return;
    const elapsed = now - last;
    if (!dirty && elapsed < (lite ? 32 : 20)) {
      schedule();
      return;
    }
    const dt = clamp(elapsed * 0.001, 0.001, 0.065);
    if (!dirty)
      slow = elapsed > 75 && elapsed < 500 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 18) {
      if (ratio <= 0.76) {
        stop();
        return;
      }
      ratio = Math.max(0.75, ratio * 0.76);
      slow = 0;
    }
    last = now;
    dirty = false;
    const width = canvas.clientWidth,
      height = canvas.clientHeight;
    if (
      canvas.width !== Math.floor(width * ratio) ||
      canvas.height !== Math.floor(height * ratio)
    ) {
      renderer.setPixelRatio(ratio);
      renderer.setSize(width, height, false);
    }
    renderer.setScissorTest(false);
    renderer.clear();
    renderer.setScissorTest(true);
    if (host.querySelector("dialog[open]")) return;
    for (const el of visible) {
      const rect = el.getBoundingClientRect();
      if (!rect.width || rect.bottom <= 0 || rect.top >= height) continue;
      try {
        if (!views.has(el))
          views.set(el, createView(el, env.texture, redraw, lite));
        renderer.setViewport(
          rect.left,
          height - rect.bottom,
          rect.width,
          rect.height,
        );
        renderer.setScissor(
          rect.left,
          height - rect.bottom,
          rect.width,
          rect.height,
        );
        views.get(el)!.draw(renderer, rect, dt, motion.matches);
      } catch (error) {
        console.warn("Corporate 3D unavailable", error);
        stop();
        return;
      }
    }
    if (visible.size && !motion.matches) schedule();
  }
  function stop() {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(raf);
    controller.abort();
    observer.disconnect();
    changes.disconnect();
    views.forEach((v) => v.dispose());
    views.clear();
    env.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.hidden = true;
  }
  window.addEventListener("scroll", redraw, { signal, passive: true });
  window.addEventListener("resize", redraw, { signal });
  document.addEventListener("visibilitychange", redraw, { signal });
  motion.addEventListener("change", redraw, { signal });
  canvas.addEventListener("webglcontextlost", stop, { signal });
  return stop;
}
