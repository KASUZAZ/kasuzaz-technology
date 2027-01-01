import * as T from "three";
import { group, type Kit, batch } from "./geometry";

export function engineer(parent: T.Group, k: Kit) {
  const { box, tube, ball, shell, dark, silver, cyan, ice, glow, plane } = k;
  const seat = group(parent, 0.8, 0, -1.54);
  tube(seat, dark, 0, 0.29, 0, 0.058, 0.5);
  for (let j = 0; j < 5; j++) {
    const foot = group(seat, 0, 0.098, 0, j * 1.2566);
    box(foot, silver, 0, 0, 0.168, 0.049, 0.045, 0.355, 0.018);
    tube(foot, dark, 0, -0.049, 0.328, 0.049, 0.066).rotation.z = Math.PI / 2;
  }
  box(seat, dark, 0, 0.53, 0, 0.68, 0.14, 0.65, 0.068);
  box(seat, "#263449", 0, 0.983, -0.32, 0.72, 0.91, 0.145, 0.07).rotation.x =
    -0.14;
  for (const s of [-1, 1]) {
    box(
      seat,
      silver,
      s * 0.295,
      0.94,
      -0.412,
      0.046,
      0.9,
      0.065,
      0.022,
    ).rotation.x = -0.14;
    box(seat, dark, s * 0.33, 0.765, 0, 0.083, 0.051, 0.39, 0.024);
    box(seat, dark, s * 0.33, 0.636, 0, 0.046, 0.25, 0.069);
    box(seat, shell, s * 0.132, 0.636, 0.2, 0.225, 0.15, 0.5, 0.07);
    ball(seat, dark, s * 0.134, 0.58, 0.42, 0.102);
    tube(seat, shell, s * 0.13, 0.35, 0.43, 0.083, 0.42, 1.18);
    box(seat, dark, s * 0.13, 0.085, 0.48, 0.19, 0.151, 0.33, 0.07);
  }
  batch(seat);
  // Local pivots form an articulated rigid skeleton. Elbows counter-rotate to keep the hands on the keys.
  const body = group(parent, 0.8, 0.753, -1.46);
  tube(body, dark, 0, 0.12, 0, 0.15, 0.34, 1.16);
  for (let i = 0; i < 4; i++)
    tube(body, silver, 0, 0.07 + i * 0.051, 0, 0.164, 0.017);
  box(body, shell, 0, 0.38, 0, 0.52, 0.39, 0.334, 0.135);
  ball(body, dark, 0, 0.407, 0.139, 0.142, 0.128, 0.051);
  plane(body, k.logo, 0, 0.411, 0.192, 0.166, 0.166);
  for (const s of [-1, 1])
    box(body, cyan, s * 0.179, 0.413, 0.162, 0.045, 0.009, 0.009);
  tube(body, silver, 0, 0.61, 0, 0.098, 0.19);
  for (let i = 0; i < 3; i++)
    tube(body, i === 2 ? cyan : dark, 0, 0.568 + i * 0.035, 0, 0.112, 0.021);
  const head = group(body, 0, 0.687, 0);
  box(head, shell, 0, 0.156, 0, 0.5, 0.429, 0.445, 0.165);
  box(head, dark, 0, 0.151, 0.093, 0.493, 0.344, 0.345, 0.135);
  const visor = k.mat("#06132a", 0.69, 0.16);
  box(head, visor, 0, 0.154, 0.135, 0.467, 0.305, 0.276, 0.12);
  for (const s of [-1, 1]) {
    const ear = group(head, 0.232 * s, 0.16, -0.013, (s * Math.PI) / 2);
    for (const [i, m] of [dark, silver, cyan, dark, shell].entries()) {
      tube(
        ear,
        m,
        0,
        0,
        0.013 * i,
        [0.117, 0.11, 0.094, 0.082, 0.068][i],
        0.022,
      ).rotation.x = Math.PI / 2;
    }
    const eye = group(head, s * 0.094, 0.163, 0.269);
    box(eye, cyan, 0, 0, 0, 0.048, 0.108, 0.018, 0.009);
    ball(eye, ice, 0, 0, 0.009, 0.014, 0.046, 0.005);
    glow(eye, "#00bcff", 0, 0, 0.018, 0.21, 0.27, 0.89);
    for (let j = 0; j < 3; j++)
      box(
        head,
        silver,
        s * (0.116 + j * 0.014),
        -0.026,
        0.119,
        0.007,
        0.018,
        0.014,
      );
  }
  box(head, cyan, 0, 0.073, 0.268, 0.052, 0.008, 0.007);
  batch(head);
  const arms = [-1, 1].map((s) => {
    const upper = group(body, s * 0.294, 0.455, 0);
    ball(upper, dark, 0, 0, 0, 0.112);
    ball(upper, shell, 0.032 * s, 0, 0, 0.105, 0.125, 0.124);
    tube(upper, cyan, 0.113 * s, 0, 0, 0.062, 0.009).rotation.z = 1.57;
    tube(upper, silver, 0, -0.157, 0, 0.064, 0.252);
    tube(upper, shell, 0, -0.152, 0, 0.075, 0.176, 1.22);
    const elbow = group(upper, 0, -0.299, 0);
    ball(elbow, dark, 0, 0, 0, 0.083);
    tube(elbow, silver, 0, -0.161, 0, 0.052, 0.34);
    tube(elbow, shell, 0, -0.148, 0, 0.064, 0.197, 1.34);
    tube(elbow, cyan, 0, -0.262, 0, 0.063, 0.013);
    const palm = group(elbow, 0, -0.318, 0);
    ball(palm, dark, 0, 0, 0, 0.057);
    box(palm, shell, 0, -0.059, 0, 0.143, 0.131, 0.069, 0.029);
    const fingers = Array.from({ length: 5 }, (_, j) => {
      const f = group(palm, (j - 2) * 0.033 * s, j ? -0.119 : -0.067, 0);
      box(f, dark, 0, -0.034, 0, 0.027, 0.071, 0.03, 0.011);
      box(f, shell, 0, -0.028, 0.009, 0.026, 0.04, 0.022, 0.008);
      box(f, silver, 0, -0.078, -0.011, 0.025, 0.04, 0.026, 0.011).rotation.x =
        0.42;
      return f;
    });
    fingers.forEach(batch);
    return { upper, elbow, palm, fingers, s };
  });
  const down = new T.Vector3(0, -1, 0),
    wrist = new T.Vector3(),
    axis = new T.Vector3(),
    bend = new T.Vector3(),
    joint = new T.Vector3();
  let gaze = 0;
  const world = new T.Quaternion(),
    orientation = new T.Quaternion(),
    angle = new T.Euler();
  return (t: number, look: T.Vector3, attention: boolean) => {
    body.rotation.x = 0.082 + 0.026 * Math.sin(0.95 * t);
    body.rotation.y = 0.046 * Math.sin(0.71 * t);
    gaze += (Number(attention) - gaze) * 0.095;
    const turn = T.MathUtils.lerp(
      -0.39 + 0.31 * Math.sin(t * 0.75) + 0.09 * Math.sin(t * 2),
      Math.atan2(look.x - 0.8, look.z + 1.46),
      gaze,
    );
    head.rotation.y = T.MathUtils.clamp(turn, -1.15, 1.15);
    head.rotation.x = T.MathUtils.lerp(
      0.105 + 0.091 * Math.sin(t * 1.9),
      -0.13,
      gaze,
    );
    head.rotation.z = 0.041 * Math.sin(0.81 * t);
    for (const { upper, elbow, palm, fingers, s } of arms) {
      const reach =
        s === 1 ? T.MathUtils.smoothstep(Math.sin(t * 0.43), 0.76, 0.97) : 0;

      // A two-bone solve keeps fingertips aligned with a world-space keyboard as the torso shifts.
      wrist.set(
        0.79 + s * (0.144 + 0.023 * Math.sin(3 * t) + reach * 0.469),
        1.007 + 0.012 * Math.sin(11 * t + s),
        -1.073 + reach * 0.102 + 0.028 * Math.cos(t * 2 + s),
      );
      body.worldToLocal(wrist);
      axis.subVectors(wrist, upper.position);
      const distance = axis.length(),
        a = 0.299,
        b = 0.318;
      axis.normalize();
      const along = (a * a - b * b + distance * distance) / (2 * distance);
      bend.set(s * 0.63, -1, -0.14);
      bend.addScaledVector(axis, -bend.dot(axis)).normalize();
      joint
        .copy(axis)
        .multiplyScalar(along)
        .addScaledVector(bend, Math.sqrt(Math.max(0, a * a - along * along)));
      upper.quaternion.setFromUnitVectors(down, joint.normalize());

      palm.position.set(0, -b, 0);
      elbow.quaternion.setFromUnitVectors(
        down,
        upper
          .worldToLocal(body.localToWorld(wrist))
          .sub(elbow.position)
          .normalize(),
      );
      orientation.setFromEuler(
        angle.set(
          -1.39 + 0.042 * Math.sin(t * 11),
          s * (-0.19 + 1.1 * reach),
          0,
          "YXZ",
        ),
      );
      palm.quaternion
        .copy(elbow.getWorldQuaternion(world).invert())
        .multiply(orientation);
      fingers.forEach((f, j) => {
        f.rotation.x = 0.26 + 0.26 * Math.sin(t * 15 + j * 2 + s);
        f.rotation.z = j === 0 ? -s * 0.65 : 0;
      });
    }
  };
}
