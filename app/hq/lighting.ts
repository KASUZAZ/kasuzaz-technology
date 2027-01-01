import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { periods, type Period, type Weather } from "./city";
export function lighting(scene: T.Scene, renderer: T.WebGLRenderer) {
  const pmrem = new T.PMREMGenerator(renderer),
    studio = new RoomEnvironment();
  const hdr = pmrem.fromScene(studio, 0.035);
  scene.environment = hdr.texture;
  scene.environmentIntensity = 0.27;
  pmrem.dispose();
  studio.dispose();
  const sun = new T.DirectionalLight("#ffdec1", 2.04);
  sun.position.set(3.9, 3.27, -3.71);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -7,
    right: 7,
    top: 7,
    bottom: -7,
    near: 0.25,
    far: 19,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias = 0.015;
  sun.shadow.bias = -0.00032;
  sun.shadow.mapSize.set(1024, 1024);
  const fill = new T.HemisphereLight("#b9dcff", "#827285", 0.72);
  const key = new T.PointLight("#c7ebff", 6, 6);
  key.position.set(0.31, 2.91, 0.73);
  const rim = new T.PointLight("#449eff", 7, 5);
  rim.position.set(-1.421, 1.751, -2.7);
  const wall = new T.PointLight("#ffc385", 5, 4.7);
  wall.position.set(-3.758, 2.731, -3.497);
  const bounce = new T.PointLight("#71caff", 4, 6.5);
  bounce.position.set(2.3, 2.472, 2.63);
  scene.add(sun, fill, key, rim, wall, bounce);
  return {
    dispose() {
      sun.shadow.dispose();
      hdr.dispose();
    },
    update(period: Period, weather: Weather, q: number, power: number) {
      const light = periods[period][3] * (weather === "Clear" ? 1 : 0.68);
      sun.intensity = 1.94 * light;
      sun.color.set(
        period === "Sunset"
          ? "#ffcf9b"
          : period === "Night"
            ? "#608fff"
            : "#f9f3e6",
      );
      fill.intensity = 0.52 * light;
      key.intensity = 5.2 * power;
      rim.intensity = 6.1 * power;
      wall.visible = bounce.visible = q > 0;
      renderer.shadowMap.enabled = q >= 2;
    },
  };
}
