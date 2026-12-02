import * as T from 'three';
import {
  box,
  chair,
  cycle,
  ease,
  group,
  laptop,
  palette as c,
  person,
  rod,
  table,
  tube,
  type Tick,
  type Point,
} from './geometry';

export type Framing = { target: Point; direction: Point; width: number };
export type Build = { framing: Framing; update: Tick };
export const indoorServices = new Set([
  'manpower-outsourcing',
  'hospitality-services',
  'canteen-catering',
  'it-support',
  'admin-services',
  'hr-recruitment',
  'website-development',
]);

function masonry(p: T.Object3D, x: number, y: number, w: number, h: number) {
  box(p, [x, y, -0.105], [w, h, 0.24], 0xab8872);
  const rows = Math.max(1, Math.round(h / 0.21));
  for (let j = 0; j < rows; j++) {
    for (let a = -w / 2 - (j % 2) * 0.225; a < w / 2; a += 0.45) {
      const left = Math.max(-w / 2, a),
        right = Math.min(w / 2, a + 0.45);
      if (right - left > 0.018)
        box(
          p,
          [x + (left + right) / 2, y - h / 2 + ((j + 0.5) * h) / rows, 0.022],
          [right - left - 0.013, h / rows - 0.015, 0.045],
          [0xc29579, 0xc79779, 0xbf8d73][(j + Math.round((a + w) * 10)) % 3] ?? c.brick,
        );
    }
  }
}

function casement(
  parent: T.Object3D,
  center: number,
  width: number,
  low: number,
  height: number,
  door: boolean,
  glass: T.MeshStandardMaterial,
) {
  return [-1, 1].map((side) => {
    const hinge = group(parent, center + (side * width) / 2, low, 0.085);
    const span = width / 2,
      middle = (-side * span) / 2;
    for (const u of [0, -side * (span - 0.035)])
      box(hinge, [u, height / 2, 0], [0.044, height, 0.064], c.trim);
    for (const v of [0.035, height - 0.035]) box(hinge, [middle, v, 0], [span, 0.068, 0.068], c.trim);
    const pane = box(hinge, [middle, height / 2, 0], [span - 0.065, height - 0.1, 0.025], c.glass);
    pane.material = glass;
    if (door) box(hinge, [-side * (span - 0.115), 1.04, 0.075], [0.025, 0.24, 0.038], 0xc7b790);
    else
      box(
        hinge,
        [-side * (span - 0.12), Math.min(1.06, height * 0.64), 0.045],
        [0.13, 0.023, 0.034],
        c.trim,
      );
    hinge.rotation.y = side * 1.68;
    return { hinge, side };
  });
}

export function buildRoom(root: T.Group, service: string, glass: T.MeshStandardMaterial): Build {
  const staff = service === 'manpower-outsourcing',
    tech = service === 'it-support',
    door = service === 'hospitality-services',
    chef = service === 'canteen-catering',
    hr = service === 'hr-recruitment',
    admin = service === 'admin-services';
  const count = staff ? 3 : tech ? 2 : 1,
    bay = ((staff ? 10 : 5) - 0.6) / count;
  const w = count * bay + 0.6,
    h = 2.86,
    low = door ? 0 : chef ? 0.85 : 0.57;
  const top = door ? 2.48 : 2.58;
  const centers = Array.from({ length: count }, (_, i) => (i - (count - 1) / 2) * bay);
  box(root, [0, -0.13, -1], [w + 0.36, 0.25, 3.5], c.ivory);
  box(root, [0, 0.009, -1.34], [w, 0.027, 2.72], c.floor);
  box(root, [0, h / 2, -2.64], [w, h, 0.14], 0xd3c8b4);
  box(root, [-w / 2, h / 2, -1.36], [0.17, h, 2.65], 0xdbcfbb);
  box(root, [w / 2, h / 2, -1.36], [0.17, h, 2.65], 0xc2b19b);
  box(root, [0, 1.04, -2.55], [w, 0.075, 0.055], 0xb19f86);
  box(root, [0, 2.4, -2.54], [w * 0.78, 0.057, 0.075], 0xfaf3df);
  const width = bay - 0.23;
  if (low) masonry(root, 0, low / 2, w, low);
  masonry(root, 0, (h + top) / 2, w, h - top);
  box(root, [0, h + 0.075, -1.05], [w + 0.32, 0.15, 2.65], c.ivory);
  const hinges: ReturnType<typeof casement> = [];
  for (const center of centers) {
    const sill = box(root, [center, low + 0.015, 0.025], [width + 0.09, 0.067, 0.39], c.ivory);
    if (door) sill.scale.y = 0.032;
    hinges.push(...casement(root, center, width, low + 0.045, top - low - 0.07, door, glass));
  }
  for (let i = 0; i < count + 1; i++) {
    const x = i === 0 ? -w / 2 + 0.205 : i === count ? w / 2 - 0.205 : (centers[i - 1] + centers[i]) / 2;
    masonry(root, x, (top + low) / 2, i === 0 || i === count ? 0.41 : 0.23, top - low);
  }
  // Interior fittings sit against the rear wall, at a different depth from the desks.
  for (const x of centers) {
    box(root, [x + 0.45, 1.63, -2.49], [0.91, 0.06, 0.23], c.wood);
    for (let j = 0; j < 4; j++)
      box(
        root,
        [x + 0.19 + j * 0.102, 1.78, -2.47],
        [0.077, 0.24 + (j % 2) * 0.06, 0.15],
        [0x728c82, 0xac8660, 0xa8afa2, 0x677e85][j],
      );
  }
  const ticks: Tick[] = [];
  function seated(x: number, z: number, yaw: number, shirt: number) {
    chair(root, x, z, yaw);
    const p = person(root, x, 0, z, {
      seated: true,
      yaw,
      shirt,
      skin: shirt === c.sage ? 0xd39b78 : c.skin,
    });
    p.reach(0, 0.58, 0.96);
    p.reach(1, 0.65, 0.91);
    ticks.push((t) => {
      p.head.rotation.y = 0.13 * Math.sin(t * 0.8 + x);
      p.arms[1].elbow.rotation.x = -0.94 + 0.11 * Math.sin(t * 5);
    });
    return p;
  }
  if (door) {
    const host = person(root, -0.34, 0, -0.36, { shirt: 0x7c594a });
    const visitor = person(root, 0.74, 0, 0.98, { yaw: Math.PI + 0.3, shirt: c.sage });
    ticks.push((t) => {
      const u = cycle(t, 8),
        arrive = ease(0.26, 0.43, u) * (1 - ease(0.62, 0.78, u));
      visitor.root.position.set(0.42 - 0.25 * arrive, 0, 2.48 - 1.48 * arrive);
      visitor.walk(t, Math.sin(Math.PI * arrive));
      host.reach(1, 0.8 + 0.22 * Math.sin(t * 3) * arrive, 0.98, -0.48 * arrive);
      host.head.rotation.y = 0.27 * arrive;
    });
  } else if (chef) {
    const cook = person(root, -0.17, 0, -0.21, { hat: 'chef', shirt: 0xf1f0e8, apron: true });
    const counter = table(root, 0, 0.09, 2.68, 0.57, 0.88);
    const cup = group(root);
    tube(cup, [0, 0.012, 0], [0.33, 0.027, 0.33], 0xdfa967);
    tube(cup, [0, 0.11, 0], [0.22, 0.2, 0.22], 0x317473);
    tube(cup, [0, 0.212, 0], [0.186, 0.014, 0.186], 0x65462c);
    const handle = group(cup, 0.117, 0.12, 0);
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4,
        b = ((i + 1) * Math.PI) / 4;
      rod(
        handle,
        [0.052 * Math.cos(a), 0.067 * Math.sin(a), 0],
        [0.052 * Math.cos(b), 0.067 * Math.sin(b), 0],
        0.017,
        0x317473,
      );
    }
    box(counter, [0.87, 0.9, -0.09], [0.4, 0.05, 0.27], 0x646f68);
    ticks.push((t) => {
      const u = cycle(t, 6),
        offer = ease(0.12, 0.44, u) * (1 - ease(0.75, 0.96, u));
      cook.reach(1, 0.37 + offer * 0.87, 0.92 - offer * 0.5, -0.15);
      cook.head.rotation.x = -0.085 * offer;
      cook.arms[1].hand.getWorldPosition(cup.position);
      root.worldToLocal(cup.position);
      cup.position.add(new T.Vector3(0.037, 0.015, 0.075));
    });
  } else if (admin || hr) {
    const left = seated(admin ? -0.49 : -0.71, -0.74, 1.13, c.navy);
    const right = admin
      ? person(root, 0.53, 0, -0.63, { yaw: -1.26, shirt: 0xb1795b })
      : seated(0.75, -0.66, -1.16, c.sage);
    table(root, 0, -0.61, 0.72, 1.08);
    if (hr) laptop(root, -0.08, 0.77, -0.64, -1.28);
    else {
      const file = group(root);
      box(file, [0, 0, 0], [0.29, 0.032, 0.38], 0xb58748);
      box(file, [0, 0.02, -0.02], [0.24, 0.016, 0.28], 0xf6f0de);
      ticks.push((t) => {
        const k = 1 - Math.abs(2 * cycle(t, 12) - 1);
        const pass = ease(0.15, 0.56, k),
          rest = ease(0.62, 0.91, k);
        right.reach(1, 0.91, 0.73 + pass * 0.25);
        left.reach(0, 0.79, 0.85 + rest * 0.32);
        file.position.set(
          0.4 - 0.79 * pass + 0.15 * rest,
          0.97 + 0.12 * Math.sin(Math.PI * pass) - 0.19 * rest,
          -0.46,
        );
        file.rotation.z = 0.18 * (1 - pass);
        file.rotation.y = -0.35 + pass * 0.7;
        const fileRight = file.localToWorld(new T.Vector3(0.13, 0.014, 0));
        right.touch(
          0,
          fileRight.lerp(right.root.localToWorld(new T.Vector3(-0.25, 1, 0.18)), ease(0.62, 0.96, pass)),
        );
        const waiting = left.root.localToWorld(new T.Vector3(0.21, 0.85, 0.28));
        left.touch(
          1,
          waiting.lerp(file.localToWorld(new T.Vector3(-0.12, 0.014, 0)), ease(0.05, 0.46, pass)),
        );
      });
    }
  } else {
    for (const [i, x] of centers.entries()) {
      if (staff && i !== 1) {
        const worker = person(root, x - 0.2, 0, -0.48, {
          shirt: i === 0 ? c.sage : 0x9e7357,
          yaw: 0.26,
        });
        ticks.push((t) => {
          const pull = ease(0.04, 0.27, cycle(t, 8));
          const leaf = hinges[i * 2];
          const latch = leaf.hinge.localToWorld(new T.Vector3(width / 2 - 0.12, 1.06, 0.045));
          const localLatch = root.worldToLocal(latch.clone());
          worker.root.position.set(localLatch.x + 0.32, 0, localLatch.z - 0.26);
          worker.touch(0, latch);
          worker.reach(1, 0.18, 0.39 + 0.15 * pull);
          worker.head.rotation.y = 0.21 * Math.sin(t + i);
        });
      } else {
        const yaw = i % 2 === 0 ? -1.43 : 1.16;
        const worker = seated(x, -0.93, yaw, i % 2 === 0 ? c.navy : c.sage);
        const desk = table(root, x + Math.sin(yaw) * 0.48, -0.93 + Math.cos(yaw) * 0.48, 1.12, 0.59);
        desk.rotation.y = yaw;
        const computer = laptop(
          desk,
          0.07,
          0.77,
          -0.02,
          Math.PI - 0.65,
          service === 'website-development',
        );
        ticks.push((t) => {
          for (const hand of [0, 1])
            worker.touch(
              hand,
              computer.localToWorld(
                new T.Vector3((hand ? 1 : -1) * 0.11, 0.07 + 0.014 * Math.sin(t * 7 + hand), 0.015),
              ),
            );
        });
        worker.head.rotation.x = 0.16;
      }
    }
  }
  return {
    framing: {
      target: [0, door ? 1.12 : 1.34, -0.32],
      direction: [0.31, 0.23, 1],
      width: w + (door ? 1.9 : 1.05),
    },
    update(t) {
      const u = cycle(t, 8),
        s = ease(0.04, 0.28, u) * (1 - ease(0.78, 0.99, u));
      for (const [i, { hinge, side }] of hinges.entries()) {
        const pullsIn = staff && Math.floor(i / 2) !== 1;
        hinge.rotation.y = side * (pullsIn ? -1 : 1) * (door ? 1.63 : 1.52) * s;
      }
      ticks.forEach((fn) => fn(t));
    },
  };
}
