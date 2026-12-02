import * as T from 'three';

export const palette = {
  ivory: 0xeae4d8,
  trim: 0x425355,
  glass: 0xa9cbd0,
  brick: 0xc18869,
  floor: 0xc8b8a2,
  wood: 0xb28a62,
  desk: 0x976e4e,
  metal: 0x667676,
  navy: 0x334b5a,
  sage: 0x748975,
  skin: 0xbd8261,
  hair: 0x35302c,
  trousers: 0x3e474a,
  shoe: 0x373b3a,
  cream: 0xf4ecde,
};
function turned(profile: [number, number][]) {
  return new T.LatheGeometry(
    profile.map(([radius, y]) => new T.Vector2(radius, y)),
    20,
  );
}
const geometries = {
  shirt: turned([
    [0, 0],
    [0.35, 0],
    [0.42, 0.06],
    [0.42, 0.27],
    [0.48, 0.64],
    [0.46, 0.82],
    [0.39, 0.91],
    [0.17, 1],
    [0, 1],
  ]),
  thigh: turned([
    [0, 0],
    [0.34, 0.015],
    [0.37, 0.22],
    [0.45, 0.66],
    [0.48, 0.89],
    [0.41, 1],
    [0, 1],
  ]),
  shin: turned([
    [0, 0],
    [0.37, 0.02],
    [0.35, 0.27],
    [0.43, 0.68],
    [0.38, 0.96],
    [0, 1],
  ]),
  box: new T.BoxGeometry(),
  ball: new T.SphereGeometry(0.5, 16, 12),
  cylinder: new T.CylinderGeometry(0.5, 0.5, 1, 20),
};
const materials = new Map<number, T.MeshStandardMaterial>();
type Shape = keyof typeof geometries;
export type Point = [number, number, number];
export type Tick = (seconds: number) => void;
export function mesh(parent: T.Object3D, shape: Shape, at: Point, size: Point, color: number) {
  let mat = materials.get(color);
  if (!mat) {
    mat = new T.MeshStandardMaterial({ color, roughness: 0.77 });
    materials.set(color, mat);
  }
  const obj = new T.Mesh(geometries[shape], mat);
  obj.position.set(...at);
  obj.scale.set(...size);
  parent.add(obj);
  return obj;
}
export const box = (p: T.Object3D, at: Point, size: Point, c: number) => mesh(p, 'box', at, size, c);
export const ball = (p: T.Object3D, at: Point, size: Point, c: number) => mesh(p, 'ball', at, size, c);
export const tube = (p: T.Object3D, at: Point, size: Point, c: number) =>
  mesh(p, 'cylinder', at, size, c);
export function group(parent: T.Object3D, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}
export function rod(p: T.Object3D, a: Point, b: Point, r: number, color: number) {
  const start = new T.Vector3(...a),
    end = new T.Vector3(...b),
    diff = end.clone().sub(start);
  const m = tube(p, start.add(end).multiplyScalar(0.5).toArray(), [2 * r, diff.length(), 2 * r], color);
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), diff.normalize());
  return m;
}
export function ease(a: number, b: number, t: number) {
  return T.MathUtils.smoothstep(t, a, b);
}
export function cycle(t: number, d: number) {
  return (t % d) / d;
}

export function person(
  parent: T.Object3D,
  x: number,
  y: number,
  z: number,
  opts: {
    shirt?: number;
    skin?: number;
    seated?: boolean;
    hat?: 'chef' | 'cap' | 'hardhat';
    hair?: number;
    yaw?: number;
    apron?: boolean;
  } = {},
) {
  const root = group(parent, x, y, z);
  root.rotation.y = opts.yaw ?? 0;
  const skin = opts.skin ?? palette.skin,
    shirt = opts.shirt ?? palette.navy,
    hair = opts.hair ?? palette.hair;
  const seat = opts.seated ?? false,
    hip = seat ? 0.52 : 0.91;
  const torso = group(root, 0, hip, 0);
  mesh(torso, 'shirt', [0, -0.025, 0], [0.51, 0.59, 0.37], shirt);
  for (const h of [0.17, 0.26, 0.35]) ball(torso, [0, h, 0.165], [0.018, 0.018, 0.008], 0xc5b9a7);
  box(torso, [0, 0.015, 0], [0.39, 0.09, 0.28], palette.trousers);
  tube(torso, [0, 0.54, 0], [0.15, 0.19, 0.15], skin);
  for (const side of [-1, 1]) {
    const collar = box(
      torso,
      [side * 0.066, 0.49, 0.127],
      [0.113, 0.07, 0.036],
      opts.apron ? palette.cream : 0xc8c8b8,
    );
    collar.rotation.z = side * 0.49;
  }
  if (opts.apron) {
    box(torso, [0, 0.19, 0.154], [0.31, 0.43, 0.035], 0xeae3d4);
    box(torso, [0, -0.02, 0.15], [0.4, 0.2, 0.044], 0xeae3d4);
  }
  const head = group(torso, 0, 0.705, 0);
  head.scale.set(0.76, 0.9, 0.83);
  ball(head, [0, 0, 0], [0.326, 0.418, 0.326], skin);
  ball(head, [0, -0.062, 0.036], [0.285, 0.28, 0.28], skin);
  ball(head, [0, 0.119, -0.035], [0.329, 0.223, 0.327], hair);
  ball(head, [0, 0.025, -0.111], [0.285, 0.244, 0.132], hair);
  for (const side of [-1, 1]) ball(head, [side * 0.142, 0.036, -0.031], [0.036, 0.134, 0.116], hair);
  if (!opts.hat) {
    const fringe = ball(head, [-0.047, 0.143, 0.104], [0.253, 0.1, 0.146], hair);
    fringe.rotation.z = 0.21;
    if (shirt === palette.sage) ball(head, [0, 0.039, -0.176], [0.18, 0.155, 0.13], hair);
  }
  for (const side of [-1, 1]) {
    ball(head, [side * 0.158, -0.013, 0.003], [0.062, 0.091, 0.052], skin);
    ball(head, [side * 0.066, 0.008, 0.149], [0.032, 0.018, 0.016], 0x38342f);
    rod(head, [side * 0.045, 0.04, 0.147], [side * 0.095, 0.045, 0.125], 0.009, hair);
  }
  ball(head, [0, -0.035, 0.158], [0.057, 0.082, 0.072], skin);
  rod(head, [-0.035, -0.103, 0.152], [0.035, -0.102, 0.152], 0.006, 0x865949);
  if (opts.hat === 'chef') {
    tube(head, [0, 0.19, 0], [0.34, 0.18, 0.33], 0xf4f0e5);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ball(head, [0.12 * Math.cos(a), 0.29, 0.11 * Math.sin(a)], [0.2, 0.22, 0.2], 0xfff9e9);
    }
  } else if (opts.hat) {
    const c = opts.hat === 'hardhat' ? 0xd7a335 : shirt;
    ball(head, [0, 0.125, 0], [0.365, 0.215, 0.37], c);
    ball(head, [0, 0.095, 0.127], [0.34, 0.037, 0.25], c);
  }
  const knees: T.Group[] = [];
  const legs = [-1, 1].map((side) => {
    const leg = group(root, side * 0.104, hip, 0),
      knee = group(leg, 0, -0.43, 0);
    mesh(leg, 'thigh', [0, -0.437, 0], [0.229, 0.471, 0.245], palette.trousers);
    mesh(knee, 'shin', [0, -0.403, 0], [0.203, 0.427, 0.213], palette.trousers);
    knees.push(knee);
    const foot = group(knee, 0, -0.4, 0.012);
    ball(foot, [0, -0.012, 0.067], [0.17, 0.145, 0.305], palette.shoe);
    if (seat) {
      leg.rotation.x = -1.49;
      knee.rotation.x = 1.49;
    }
    return leg;
  });
  const arms = [-1, 1].map((side) => {
    const shoulder = group(torso, side * 0.224, 0.424, 0);
    const elbow = group(shoulder, 0, -0.285, 0);
    ball(shoulder, [0, -0.117, 0], [0.16, 0.355, 0.18], shirt);
    ball(elbow, [0, -0.105, 0], [0.121, 0.295, 0.129], opts.apron ? shirt : skin);
    const hand = group(elbow, 0, -0.244, 0.006);
    ball(hand, [0, -0.026, 0], [0.098, 0.142, 0.093], skin);
    ball(hand, [-side * 0.045, -0.01, 0.024], [0.042, 0.076, 0.042], skin);
    elbow.rotation.x = -0.32;
    return { shoulder, elbow, hand };
  });
  function walk(t: number, amount = 1) {
    const step = Math.sin(t * 7.5) * amount;
    legs[0].rotation.x = step * 0.43;
    legs[1].rotation.x = -step * 0.43;
    knees[0].rotation.x = Math.max(0, -step) * 0.37;
    knees[1].rotation.x = Math.max(0, step) * 0.37;
    torso.position.y = hip + Math.abs(step) * 0.025;
    arms[0].shoulder.rotation.x = -step * 0.32;
    arms[1].shoulder.rotation.x = step * 0.32;
  }
  function reach(side: number, lift: number, bend: number, spread = 0) {
    arms[side].shoulder.rotation.set(-lift, 0, spread);
    arms[side].elbow.rotation.x = -bend;
  }
  // Solve both bones in torso space so hands stay on moving tools and furniture.
  function touch(side: number, world: T.Vector3) {
    const { shoulder, elbow } = arms[side],
      upper = 0.285,
      lower = 0.244;
    const target = torso.worldToLocal(world.clone()).sub(shoulder.position);
    const dist = T.MathUtils.clamp(target.length(), 0.065, upper + lower - 0.001);
    const axis = target.normalize();
    const pole = new T.Vector3(side === 0 ? -0.48 : 0.48, -1, -0.15);
    pole.addScaledVector(axis, -pole.dot(axis)).normalize();
    const along = (upper * upper - lower * lower + dist * dist) / (2 * dist);
    const hinge = axis
      .clone()
      .multiplyScalar(along)
      .addScaledVector(pole, Math.sqrt(Math.max(0, upper * upper - along * along)));
    const down = new T.Vector3(0, -1, 0);
    shoulder.quaternion.setFromUnitVectors(down, hinge.clone().normalize());
    const forearm = axis
      .multiplyScalar(dist)
      .sub(hinge)
      .normalize()
      .applyQuaternion(shoulder.quaternion.clone().invert());
    elbow.quaternion.setFromUnitVectors(down, forearm);
  }
  return { root, head, arms, legs, walk, reach, touch };
}

export function table(parent: T.Object3D, x: number, z: number, w = 1.5, d = 0.78, h = 0.76) {
  const g = group(parent, x, 0, z);
  box(g, [0, h - 0.04, 0], [w, 0.085, d], palette.wood);
  for (const sx of [-1, 1])
    for (const sz of [-1, 1])
      box(
        g,
        [sx * (w / 2 - 0.1), h / 2 - 0.04, sz * (d / 2 - 0.1)],
        [0.07, h - 0.08, 0.07],
        palette.trim,
      );
  return g;
}
export function chair(parent: T.Object3D, x: number, z: number, yaw = 0) {
  const g = group(parent, x, 0, z);
  g.rotation.y = yaw;
  for (const sx of [-1, 1])
    for (const sz of [-1, 1])
      rod(g, [sx * 0.225, 0.03, sz * 0.235], [sx * 0.16, 0.44, sz * 0.16], 0.024, palette.trim);
  box(g, [0, 0.448, 0], [0.49, 0.09, 0.49], 0x7a8d82);
  for (const sx of [-1, 1])
    rod(g, [sx * 0.16, 0.46, -0.18], [sx * 0.16, 0.88, -0.25], 0.024, palette.trim);
  const back = box(g, [0, 0.8, -0.233], [0.46, 0.28, 0.073], 0x84988c);
  back.rotation.x = -0.13;
  return g;
}
export function laptop(parent: T.Object3D, x: number, y: number, z: number, yaw: number, web = false) {
  const g = group(parent, x, y, z);
  g.rotation.y = yaw;
  box(g, [0, 0.018, 0], [0.53, 0.035, 0.34], 0x7a8887);
  for (let i = 0; i < 3; i++) box(g, [0, 0.04, -0.045 + i * 0.046], [0.4, 0.009, 0.024], 0x455556);
  const lid = group(g, 0, 0.035, -0.15);
  lid.rotation.x = -0.18;
  box(lid, [0, 0.18, 0], [0.53, 0.36, 0.027], 0x384649);
  box(lid, [0, 0.18, 0.018], [0.46, 0.285, 0.012], 0xafced0);
  box(lid, [-0.171, 0.18, 0.029], [0.079, 0.246, 0.012], 0x5c8489);
  for (let i = 0; i < 3; i++)
    box(
      lid,
      [-0.025, 0.254 - i * 0.062, 0.031],
      [web ? 0.166 : 0.12 + i * 0.05, 0.025, 0.009],
      web && i === 1 ? 0xbb785b : 0x508389,
    );
  return g;
}
