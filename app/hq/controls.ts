import * as T from "three";
import { move, path, zones, type Point } from "./plan";
import type { Settings, Target } from "./types";

export function controls(
  canvas: HTMLCanvasElement,
  camera: T.PerspectiveCamera,
  scene: T.Scene,
  state: Settings,
  action: (t: Target) => void,
  signal: AbortSignal,
) {
  const keys = new Set<string>(),
    pointers = new Map<number, Point>(),
    ray = new T.Raycaster();
  const aim = new T.Vector2(),
    start = new T.Vector2(),
    options = { signal };
  const objects: T.Object3D[] = [];
  scene.traverse((o) => {
    if (o.userData.target !== undefined) objects.push(o);
  });
  let yaw = 0,
    pitch = -0.094,
    zoom = 0,
    dragged = false,
    attention = 0,
    route: Point[] = [],
    destination = -1,
    roll: number | null = null,
    tilt = 0;
  const position = () => [camera.position.x, camera.position.z] as Point;
  const enabled = () => state.explore && !state.blocked;
  function reset() {
    const portrait = camera.aspect < 0.91;
    camera.position.set(portrait ? 0.69 : -1.29, 1.91, portrait ? 3.85 : 3.73);
    yaw = portrait ? -0.018 : -0.161;
    pitch = portrait ? -0.216 : -0.143;
    zoom = 0;
    route = [];
    destination = -1;
    camera.rotation.set(pitch, yaw, 0, "YXZ");
  }
  function hit(event?: PointerEvent) {
    const r = canvas.getBoundingClientRect();
    aim.set(
      event ? ((event.clientX - r.left) / r.width) * 2 - 1 : 0,
      event ? 1 - ((event.clientY - r.top) / r.height) * 2 : 0,
    );
    ray.setFromCamera(aim, camera);
    const first = ray.intersectObjects(objects, false)[0];
    if (first && first.distance > 5.4) return undefined;
    return first?.object.userData.target as Target | undefined;
  }
  function interact(event?: PointerEvent) {
    attention = 3.2;
    const id = hit(event);
    if (id !== undefined) {
      action(id);
      return;
    }
    if (event) {
      if (!state.explore) action("enter");
      return;
    }
    const nearest = zones
      .map(({ at }, i) => ({
        i,
        d: camera.position.distanceTo(new T.Vector3(...at)),
      }))
      .sort((a, b) => a.d - b.d)[0];
    action(nearest.d < 2.75 ? nearest.i : "zones");
  }
  function travel(i: number) {
    route = path(position(), zones[i].eye);
    destination = i;
    zoom = 0;
    if (state.paused) {
      camera.position.set(zones[i].eye[0], 1.58, zones[i].eye[1]);
      route = [];
    }
  }
  function turn(dx: number, dy: number) {
    yaw -= dx;
    pitch = T.MathUtils.clamp(pitch - dy, -1.51, 1.51);
    route = [];
    destination = -1;
  }
  function magnify(delta: number) {
    zoom = T.MathUtils.clamp(zoom + delta, -24, 26);
  }
  const gap = () => {
    const [a, b] = [...pointers.values()];
    return a && b ? Math.hypot(a[0] - b[0], a[1] - b[1]) : 0;
  };
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      canvas.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, [e.clientX, e.clientY]);
      start.set(e.clientX, e.clientY);
      dragged = pointers.size > 1;
    },
    options,
  );
  canvas.addEventListener(
    "pointermove",
    (e) => {
      const prev = pointers.get(e.pointerId);
      if (!prev) {
        canvas.style.cursor = hit(e) !== undefined ? "pointer" : "grab";
        return;
      }
      const old = gap();
      pointers.set(e.pointerId, [e.clientX, e.clientY]);
      if (
        Math.hypot(e.clientX - start.x, e.clientY - start.y) > 4 &&
        !dragged
      ) {
        dragged = true;
      }
      if (!dragged) return;
      if (!state.explore) action("enter");
      if (old) {
        magnify((old - gap()) * 0.121);
        return;
      }
      turn((e.clientX - prev[0]) * 0.005, (e.clientY - prev[1]) * 0.005);
    },
    options,
  );
  canvas.addEventListener(
    "pointerup",
    (e) => {
      if (pointers.has(e.pointerId) && !dragged) interact(e);
      pointers.delete(e.pointerId);
    },
    options,
  );
  canvas.addEventListener(
    "pointercancel",
    (e) => pointers.delete(e.pointerId),
    options,
  );
  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      magnify(e.deltaY * 0.025);
    },
    { signal, passive: false },
  );
  window.addEventListener(
    "keydown",
    (e) => {
      if (!enabled() || e.metaKey || e.ctrlKey || e.altKey) return;
      if (
        [
          "KeyW",
          "KeyA",
          "KeyS",
          "KeyD",
          "ArrowUp",
          "ArrowDown",
          "ArrowLeft",
          "ArrowRight",
          "ShiftLeft",
          "ShiftRight",
        ].includes(e.code)
      ) {
        e.preventDefault();
        keys.add(e.code);
      }
      if (e.repeat) return;
      if (e.code === "KeyR") reset();
      if (e.code === "KeyE") interact();
      if (e.code === "KeyJ" || e.code === "KeyL")
        turn(e.code === "KeyJ" ? -0.24 : 0.24, 0);
      if (e.code === "KeyI" || e.code === "KeyK")
        turn(0, e.code === "KeyI" ? -0.19 : 0.19);
    },
    options,
  );
  window.addEventListener("keyup", (e) => keys.delete(e.code), options);
  window.addEventListener(
    "blur",
    () => {
      keys.clear();
      pointers.clear();
      state.stick = [0, 0];
    },
    options,
  );
  function orient(e: DeviceOrientationEvent) {
    if (!enabled() || !state.gyro || e.alpha === null || e.beta === null) {
      roll = null;
      return;
    }
    if (roll !== null)
      turn(
        (((roll - e.alpha + 540) % 360) - 180) * 0.01745,
        (tilt - e.beta) * 0.01745,
      );
    roll = e.alpha;
    tilt = e.beta;
  }
  let listening = false;
  const axis = (a: string, b: string) => Number(keys.has(a) || keys.has(b));
  function tick(dt: number, t: number, entry: number) {
    attention -= dt;
    if (state.gyro !== listening) {
      listening = state.gyro;
      roll = null;
      if (listening)
        window.addEventListener("deviceorientation", orient, options);
      else window.removeEventListener("deviceorientation", orient);
    }

    const fast = keys.has("ShiftLeft") || keys.has("ShiftRight");
    const side =
      axis("KeyD", "ArrowRight") - axis("KeyA", "ArrowLeft") + state.stick[0];
    const forward =
      axis("KeyW", "ArrowUp") - axis("KeyS", "ArrowDown") - state.stick[1];
    const portrait = camera.aspect < 0.91;
    if (entry < 1 && !state.explore) {
      reset();
      camera.position.z += (4.45 - camera.position.z) * (1 - entry);
      camera.position.y += 0.064 * (1 - entry);
      camera.position.x *= entry;
      yaw += 0.294 * (1 - entry);
    } else if (enabled() && (side || forward)) {
      destination = -1;
      route = [];
      const step =
        (dt * (fast ? 4 : 2)) / Math.max(1, Math.hypot(side, forward));
      const [x, z] = move(
        position(),
        step * (side * Math.cos(yaw) - forward * Math.sin(yaw)),
        step * (-forward * Math.cos(yaw) - side * Math.sin(yaw)),
      );
      camera.position.set(x, camera.position.y, z);
    } else if (enabled() && destination !== -1) {
      if (route.length) {
        const [x, z] = route[0],
          d = Math.hypot(camera.position.x - x, camera.position.z - z);
        const f = Math.min(
          1,
          (dt * Math.min(4, d * 4 + 0.5)) / Math.max(0.001, d),
        );
        camera.position.x += (x - camera.position.x) * f;
        camera.position.z += (z - camera.position.z) * f;
        if (f === 1) route.shift();
      }
      const [x, , z] = zones[destination].at;
      const a = Math.atan2(camera.position.x - x, camera.position.z - z);
      yaw += Math.atan2(Math.sin(a - yaw), Math.cos(a - yaw));
      pitch = 0;
      if (!route.length) destination = -1;
    }
    if (state.explore)
      camera.position.y +=
        (1.62 - camera.position.y) * (state.paused ? 1 : 1 - Math.exp(-dt * 3));
    const v = state.paused || entry < 1 ? 1 : 1 - Math.exp(-dt * 11);
    const drift =
      state.explore || state.paused ? 0 : Math.sin(t * 0.34) * 0.009;
    camera.rotation.y += (yaw + drift - camera.rotation.y) * v;
    camera.rotation.x += (pitch - camera.rotation.x) * v;
    const fov = T.MathUtils.clamp(
      (state.explore
        ? 60
        : portrait
          ? 59
          : Math.max(32, Math.min(56, 79 / camera.aspect))) + zoom,
      22,
      86,
    );
    if (Math.abs(camera.fov - fov) > 0.01) {
      camera.fov += (fov - camera.fov) * v;
      camera.updateProjectionMatrix();
    }
    camera.updateMatrixWorld();
    return (
      attention > 0 ||
      Math.hypot(camera.position.x - 0.8, camera.position.z + 1.46) < 2.45
    );
  }
  return { tick, reset, interact, travel };
}
