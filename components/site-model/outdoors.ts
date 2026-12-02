import * as T from 'three';
import {
  ball,
  box,
  chair,
  cycle,
  ease,
  group,
  palette as c,
  person,
  rod,
  table,
  tube,
  type Point,
  type Tick,
} from './geometry';
import type { Build } from './rooms';

export function hallFront(root: T.Group, entrance = -2.4) {
  box(root, [0, 1.55, -2.44], [10, 3.1, 0.23], c.brick);
  box(root, [0, 3.08, -2.49], [10.3, 0.2, 0.68], c.ivory);
  box(root, [0, 0.11, -2.3], [10, 0.22, 0.15], c.ivory);
  box(root, [entrance, 1.13, -2.29], [1.46, 2.26, 0.17], c.trim);
  box(root, [entrance + 0.17, 1.1, -2.17], [1.09, 2.18, 0.09], 0x576967);
  box(root, [entrance + 0.55, 1.05, -2.1], [0.05, 0.28, 0.055], c.cream);
  box(root, [entrance, 2.42, -2.03], [1.93, 0.12, 1.0], c.ivory);
  for (const x of [-3.6, -1.15, 0.65, 2.48, 4.15]) {
    if (Math.abs(entrance - x) < 1.4) continue;
    box(root, [x, 1.66, -2.26], [1.35, 1.35, 0.15], c.trim);
    box(root, [x, 1.67, -2.164], [1.24, 1.24, 0.04], c.glass);
    box(root, [x, 1.67, -2.128], [0.043, 1.26, 0.04], c.trim);
  }
}

function carton(parent: T.Object3D, color = 0xc1996e) {
  const g = group(parent);
  box(g, [0, 0, 0], [0.48, 0.34, 0.37], color);
  box(g, [0, 0.174, 0], [0.086, 0.014, 0.37], 0xdac5a0);
  return g;
}
function truck(root: T.Group) {
  const g = group(root, 1.8, 0, 1.12);
  box(g, [0.36, 0.45, 0], [3.9, 0.24, 1.42], 0x526064);
  box(g, [0.03, 1.52, 0], [2.7, 1.91, 1.55], c.ivory);
  box(g, [-1.34, 1.53, 0], [0.07, 1.75, 1.43], 0x474d49);
  box(g, [-1.57, 1.5, -0.77], [0.55, 1.7, 0.06], c.ivory);
  box(g, [-1.58, 0.65, 0], [0.57, 0.07, 1.47], c.metal);
  box(g, [1.86, 1.16, 0], [1.05, 1.3, 1.45], 0xd2c8b6);
  box(g, [1.94, 1.5, 0.738], [0.71, 0.49, 0.04], c.glass);
  box(g, [2.39, 1.48, 0], [0.039, 0.52, 1.25], c.glass);
  for (const x of [-0.88, 1.96])
    for (const z of [-0.73, 0.73]) {
      const wheel = tube(g, [x, 0.37, z], [0.72, 0.21, 0.72], 0x364044);
      wheel.rotation.x = Math.PI / 2;
      const hub = tube(g, [x, 0.37, z * 1.13], [0.37, 0.06, 0.37], c.metal);
      hub.rotation.x = Math.PI / 2;
    }
}

function hvac(root: T.Group, x: number, z: number) {
  const g = group(root, x, 0, z);
  for (const u of [-0.78, 0.78]) box(g, [u, 0.09, 0], [0.22, 0.18, 1.28], c.trim);
  box(g, [0, 0.74, 0], [1.98, 1.14, 1.18], 0xa2afa9);
  box(g, [0, 0.76, 0.598], [1.72, 0.89, 0.034], 0x465555);
  for (let j = 0; j < 10; j++) {
    const slat = box(g, [0, 0.38 + j * 0.081, 0.627], [1.64, 0.044, 0.075], 0xb5bfb7);
    slat.rotation.x = 0.26;
  }
  const fan = tube(g, [0, 1.32, 0], [0.95, 0.04, 0.95], c.trim);
  for (let k = 0; k < 7; k++) {
    const blade = group(fan);
    blade.rotation.y = (k * Math.PI * 2) / 7;
    ball(blade, [0.19, 0.55, 0], [0.38, 0.32, 0.14], 0x7e8b84);
  }
  tube(g, [0, 1.36, 0], [0.15, 0.05, 0.15], c.metal);
  for (const u of [-0.31, -0.16, 0, 0.16, 0.31])
    box(g, [u, 1.38, 0], [0.024, 0.025, 2 * Math.sqrt(0.46 ** 2 - u ** 2)], c.trim);
  box(g, [0.82, 0.88, 0.64], [0.24, 0.28, 0.035], c.ivory);
  tube(g, [0.82, 0.9, 0.67], [0.055, 0.045, 0.055], c.trim).rotation.x = Math.PI / 2;
  return g;
}
export function tree(root: T.Group, x: number, z: number) {
  const g = group(root, x, 0, z);
  tube(g, [0, 0.81, 0], [0.22, 1.62, 0.22], 0x7b6448);
  rod(g, [0, 1.16, 0], [-0.41, 1.94, 0.18], 0.067, 0x7b6448);
  for (const [a, b, h, s] of [
    [0, 0, 2.39, 1.52],
    [-0.47, 0.11, 2.02, 1.15],
    [0.44, 0.16, 2.2, 1.22],
    [0.11, -0.39, 2.03, 1.25],
    [-0.2, 0.23, 2.78, 1.06],
  ]) {
    ball(g, [a, h, b], [s, s * 1.09, s * 0.91], h > 2.3 ? 0x93ab7d : 0x78946c);
  }
}
export function buildOutdoor(root: T.Group, service: string): Build {
  const ticks: Tick[] = [];
  let target: Point = [0, 1.02, 0],
    direction: Point = [0.53, 0.39, 1],
    width = 7;
  if (service === 'security-services') {
    const booth = group(root, 0.25, 0, -0.27);
    box(booth, [0, 1.15, 0], [1.64, 2.29, 1.68], c.ivory);
    box(booth, [0, 2.34, 0], [1.9, 0.17, 1.95], c.trim);
    box(booth, [0, 1.56, 0.85], [1.25, 0.78, 0.05], c.trim);
    box(booth, [0, 1.56, 0.89], [1.13, 0.66, 0.045], c.glass);
    box(booth, [0.84, 1.56, 0], [0.045, 0.78, 1.23], c.glass);
    box(root, [1.57, 0.44, 1.01], [0.26, 0.88, 0.26], c.trim);
    box(root, [-0.21, 0.83, 1.01], [3.65, 0.105, 0.13], 0xd3ad53);
    const guard = person(root, 0, 0, -1.46, { hat: 'cap', shirt: 0x425967 });
    box(guard.root, [-0.105, 1.28, 0.16], [0.066, 0.094, 0.025], 0xd8bc79);
    ticks.push((t) => {
      const u = cycle(t, 8);
      const a = ease(0.035, 0.32, u),
        b = ease(0.32, 0.57, u);
      const salute = ease(0.53, 0.61, u) * (1 - ease(0.66, 0.75, u));
      const retreat = ease(0.72, 0.89, u),
        turnBack = ease(0.89, 0.99, u);
      guard.root.position.set(-0.37 - 1.25 * a + 1.25 * turnBack, 0, -1.5 + 2.2 * b - 2.2 * retreat);
      guard.root.rotation.y =
        -Math.PI / 2 +
        (Math.PI / 2) * ease(0.27, 0.35, u) +
        0.44 * salute +
        Math.PI * ease(0.64, 0.75, u) -
        (Math.PI / 2) * ease(0.86, 0.93, u) +
        Math.PI * ease(0.96, 1, u);
      guard.walk(t, Math.max(...[a, b, retreat, turnBack].map((k) => Math.sin(Math.PI * k))));
      guard.reach(1, 0.7 * salute, 0.32 + 0.66 * salute);
    });
    width = 5.8;
    target = [-0.25, 1.05, 0];
  } else if (service === 'infrastructural-facility') {
    box(root, [0, 0.13, -3], [10, 0.38, 0.2], c.ivory);
    box(root, [-4, 0.13, 0], [0.2, 0.38, 6], c.ivory);
    hvac(root, -1.94, -1.28);
    hvac(root, 0.32, -0.36);
    const worker = person(root, 1.43, 0, 0.57, { hat: 'hardhat', shirt: 0x627b82, yaw: -2.07 });
    worker.reach(0, 1.0, 1.28);
    const driver = group(root, 1.14, 0.9, 0.455);
    rod(driver, [0, 0, -0.15], [0, 0, 0.02], 0.017, 0x677475);
    rod(driver, [0, 0, 0.02], [0, 0, 0.18], 0.043, 0xc78e43);
    box(driver, [0.034, 0, 0.105], [0.018, 0.022, 0.115], 0x80542d);
    ticks.push((t) => {
      worker.root.rotation.z = 0;
      worker.head.rotation.x = 0.32;
      worker.touch(1, root.localToWorld(new T.Vector3(1.14, 0.9, 0.57)));
      driver.rotation.z = t * 4;
      driver.position.z = 0.455 + 0.018 * Math.sin(t * 5);
    });
    width = 4.85;
    target = [0.44, 0.93, 0.03];
    direction = [-0.48, 0.49, 1];
  } else if (service === 'mechanized-cleaning') {
    const pass = group(root);
    pass.rotation.y = 1.16;
    const cleaner = person(pass, 0, 0, -0.7, { shirt: c.sage });
    const machine = group(pass, 0, 0, 0.27);
    const tank = 0x35747a;
    box(machine, [0, 0.28, 0.02], [0.67, 0.22, 0.94], c.trim);
    box(machine, [0, 0.58, 0.03], [0.61, 0.48, 0.71], tank);
    ball(machine, [0, 0.81, 0.04], [0.65, 0.21, 0.75], tank);
    tube(machine, [0, 0.905, 0.13], [0.22, 0.04, 0.22], c.trim);
    const brush = group(machine, 0, 0.043, 0.4);
    tube(brush, [0, 0, 0], [0.76, 0.08, 0.76], 0x85765c);
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI) / 6;
      box(brush, [0.37 * Math.sin(angle), 0, 0.37 * Math.cos(angle)], [0.045, 0.07, 0.046], 0x574e42);
    }
    tube(machine, [0, 0.13, 0.4], [0.83, 0.12, 0.83], c.trim);
    const wheels = [-1, 1].map((side) => {
      const axle = group(machine, side * 0.34, 0.145, -0.2);
      const tire = tube(axle, [0, 0, 0], [0.29, 0.09, 0.29], c.shoe);
      tire.rotation.z = Math.PI / 2;
      tube(axle, [side * 0.05, 0, 0], [0.14, 0.027, 0.14], c.metal).rotation.z = Math.PI / 2;
      box(axle, [side * 0.069, 0.041, 0], [0.012, 0.058, 0.023], c.cream);
      rod(machine, [side * 0.23, 0.39, -0.23], [side * 0.23, 1.09, -0.59], 0.028, c.metal);
      return axle;
    });
    rod(machine, [-0.27, 1.09, -0.59], [0.27, 1.09, -0.59], 0.041, c.trim);
    box(machine, [0, 0.08, -0.43], [0.81, 0.058, 0.085], 0x8f6353);
    const grips = [new T.Vector3(-0.21, 1.09, -0.59), new T.Vector3(0.21, 1.09, -0.59)];
    ticks.push((t) => {
      const phase = (t * Math.PI) / 4;
      const distance = -0.75 * Math.cos(phase);
      pass.position.set(Math.sin(pass.rotation.y) * distance, 0, Math.cos(pass.rotation.y) * distance);
      cleaner.walk(t, 0.73 * Math.sin(phase));
      cleaner.head.rotation.x = 0.09;
      grips.forEach((grip, i) => cleaner.touch(i, machine.localToWorld(grip.clone())));
      wheels.forEach((wheel) => {
        wheel.rotation.x = distance / 0.145;
      });
      brush.rotation.y = t * 8;
    });
    target = [0, 0.82, 0.1];
  } else if (service === 'pest-control') {
    box(root, [-1.48, 0.02, -0.66], [2.85, 0.065, 2.59], 0xa5b391);
    tree(root, -1.47, -0.59);
    const tech = person(root, 0.57, 0, 0.35, { shirt: 0x697d67, hat: 'cap', yaw: -1.69 });
    const pack = box(tech.root, [0, 1.17, -0.205], [0.34, 0.49, 0.23], 0xc6b168);
    tube(pack, [0, 0.55, 0], [0.38, 0.13, 0.36], c.trim);
    for (const x of [-0.13, 0.13]) rod(tech.root, [x, 1.43, -0.15], [x, 1.27, 0.14], 0.026, c.trim);
    tech.reach(1, 0.88, 0.68);
    tech.reach(0, 0.47, 0.6);
    const wand = group(root, 0.12, 1.06, 0.25);
    rod(wand, [0, 0, 0], [-0.65, 0.08, -0.15], 0.022, c.metal);
    rod(root, [0.65, 1.05, 0.28], [0.39, 0.51, 0.65], 0.017, c.trim);
    rod(root, [0.39, 0.51, 0.65], [0.12, 1.06, 0.25], 0.017, c.trim);
    const mist = Array.from({ length: 23 }, () =>
      ball(root, [0, 0, 0], [0.035, 0.035, 0.035], 0xa1b9b2),
    );
    ticks.push((t) => {
      wand.rotation.z = 0.14 * Math.sin(t * 1.7);
      mist.forEach((m, i) => {
        const k = (t * 0.95 + i * 0.183) % 1,
          a = i * 2.4;
        m.position.set(
          -0.53 - k * 0.96,
          1.14 + 0.25 * k + 0.25 * k * Math.sin(a) - 0.09 * Math.sin(t * 1.7),
          0.1 - 0.4 * k + 0.19 * k * Math.cos(a),
        );
        m.scale.setScalar(0.023 + 0.031 * Math.sin(k * Math.PI));
        m.visible = cycle(t, 4) < 0.78 && k > 0.025 && k < 0.975;
      });
    });
    target = [-0.51, 1.16, -0.14];
    width = 5.1;
  } else if (service === 'event-management') {
    for (const x of [-3.8, 3.8]) rod(root, [x, 0, 1.65], [x, 3.25, 1.65], 0.04, c.trim);
    for (const z of [-1.9, 1.65]) {
      for (let i = 0; i < 20; i++) {
        const a = i / 20,
          b = (i + 1) / 20;
        const pt = (v: number): Point => [-3.8 + v * 7.6, 3.19 - 0.45 * Math.sin(v * Math.PI), z];
        rod(root, pt(a), pt(b), 0.015, c.trim);
        if (i % 2 === 0) {
          const [x, y] = pt(a);
          rod(root, [x, y, z], [x, y - 0.11, z], 0.012, c.trim);
          ball(root, [x, y - 0.17, z], [0.105, 0.15, 0.105], 0xffda84);
        }
      }
    }
    for (const [x, z] of [
      [-2.3, 0.43],
      [0.23, -0.44],
      [2.5, 1.38],
    ]) {
      tube(root, [x, 0.74, z], [1.28, 0.075, 1.28], 0xd4b995);
      tube(root, [x, 0.36, z], [0.13, 0.72, 0.13], c.trim);
      tube(root, [x, 0.04, z], [0.57, 0.065, 0.57], c.trim);
      for (const a of [0.1, 2.2, 4.24])
        chair(root, x + 0.88 * Math.sin(a), z + 0.88 * Math.cos(a), a + Math.PI);
      tube(root, [x, 0.85, z], [0.12, 0.17, 0.12], c.sage);
      for (let k = 0; k < 3; k++)
        ball(
          root,
          [x + 0.055 * Math.sin(k * 2), 0.97, z + 0.055 * Math.cos(k * 2)],
          [0.095, 0.1, 0.095],
          0xe7bd87,
        );
    }
    const guests = [
      person(root, -1, 0, 2.72, { shirt: 0x886a55 }),
      person(root, 1.25, 0, -1.6, { shirt: c.sage }),
    ];
    ticks.push((t) =>
      guests.forEach((p, i) => {
        const s = Math.sin(t * 0.55 + i);
        p.root.position.x = (i ? 1.2 : -1.2) + s * 0.84;
        p.root.rotation.y = 1.55 * Math.tanh(4 * Math.cos(t * 0.55 + i));
        p.walk(t + i, Math.abs(Math.cos(t * 0.55 + i)));
      }),
    );
    width = 9.2;
    target = [0, 1.25, 0];
    direction = [0.43, 0.49, 1];
  } else if (service === 'general-order-supplies') {
    truck(root);
    root.children[root.children.length - 1].name = 'parked-truck';
    const porter = person(root, -2.4, 0, -2.18, { shirt: c.sage });
    const parcel = carton(porter.root);
    parcel.position.set(0, 1.01, 0.37);
    const loaded = carton(root);
    loaded.position.set(0.23, 0.86, 1.12);
    ticks.push((t) => {
      const u = cycle(t, 7),
        out = ease(0.03, 0.46, u),
        back = ease(0.57, 0.97, u),
        k = out - back;
      porter.root.position.set(-2.4 + 2.31 * k, 0, -2.25 + 3.22 * k);
      porter.root.rotation.y = 0.63 + Math.PI * (ease(0.5, 0.59, u) + ease(0.94, 1, u));
      porter.walk(t, Math.min(1, Math.sin(Math.PI * k) * 2));
      const deposit = ease(0.44, 0.51, u);
      const destination = porter.root.worldToLocal(loaded.getWorldPosition(new T.Vector3()));
      parcel.position.set(0, 1.01, 0.37).lerp(destination, deposit);
      parcel.rotation.y = -porter.root.rotation.y * deposit;
      parcel.visible = u < 0.51;
      loaded.visible = u >= 0.51;
      const carry = 1 - ease(0.49, 0.56, u) + ease(0.94, 1, u);
      for (const side of [0, 1]) porter.reach(side, 0.5 * carry, 0.32 + 0.94 * carry);
    });
    width = 8.2;
    target = [0.45, 1, 0];
    direction = [-0.54, 0.4, 1];
  } else if (service === 'corporate-gifting') {
    table(root, 0.03, 0.27, 2.58, 0.91);
    const packer = person(root, -0.07, 0, -0.33, { shirt: 0x866351, apron: true });
    for (const x of [-0.92, 0.91]) {
      const ready = carton(root, 0xb67c61);
      ready.position.set(x, 0.98, 0.26);
      box(ready, [0, 0.177, 0], [0.059, 0.013, 0.37], 0xe7c67d);
    }
    const gift = group(root, 0, 0.78, 0.33);
    box(gift, [0, 0.14, 0], [0.54, 0.28, 0.46], 0x9d6b56);
    const lid = box(gift, [0, 0.31, 0], [0.57, 0.07, 0.49], 0xb98166);
    const band = box(gift, [0, 0.352, 0], [0.068, 0.015, 0.49], 0xeacd86);
    const tag = box(gift, [0.1, 0.359, 0.07], [0.13, 0.018, 0.175], 0xf2dfb6);
    tag.rotation.y = 0.27;
    ticks.push((t) => {
      const u = cycle(t, 5),
        k = ease(0.08, 0.45, u) * (1 - ease(0.86, 0.99, u));
      lid.position.y = 0.31 + 0.28 * (1 - k);
      band.position.y = lid.position.y + 0.042;
      tag.visible = k > 0.96;
      packer.reach(0, 0.57 + 0.3 * k, 1.04);
      packer.reach(1, 0.76, 1.09 - 0.22 * k);
      packer.head.rotation.x = 0.18;
      packer.touch(0, gift.localToWorld(new T.Vector3(-0.23, lid.position.y, 0.01)));
      packer.touch(1, gift.localToWorld(new T.Vector3(0.23, lid.position.y, 0.01)));
    });
    target = [0, 1.02, 0.07];
    width = 4.4;
  } else {
    box(root, [1.65, 1.32, -2.17], [0.72, 0.91, 0.21], c.metal);
    const indicator = ball(root, [1.84, 1.52, -2.047], [0.08, 0.08, 0.041], 0xa8d787);
    const manager = person(root, -1.7, 0, -1.33, { shirt: c.navy });
    const board = box(manager.arms[0].hand, [0, -0.08, 0.05], [0.25, 0.32, 0.035], 0xb39370);
    box(board, [0, 0, 0.54], [0.84, 0.81, 0.1], c.cream);
    ticks.push((t) => {
      const u = cycle(t, 8),
        move = ease(0.03, 0.4, u) - ease(0.73, 0.99, u);
      manager.root.position.set(-1.65 + 3.02 * move, 0, -1.58 + 0.26 * Math.sin(Math.PI * move));
      manager.root.rotation.y =
        1.49 + 1.13 * ease(0.34, 0.43, u) + 2.11 * ease(0.65, 0.75, u) + 3.04 * ease(0.9, 1, u);
      manager.walk(t, Math.sin(Math.PI * move));
      manager.reach(0, 0.72, 0.98);
      {
        const inspect = ease(0.37, 0.45, u) * (1 - ease(0.66, 0.74, u));
        manager.reach(1, inspect * (0.98 + 0.29 * Math.sin((u - 0.39) * 13)), 0.32 + 0.43 * inspect);
        manager.head.rotation.x = 0.14 * Math.sin(t * 3);
      }
      indicator.visible = u > 0.48 && u < 0.87;
    });
    width = 6.25;
    target = [0.12, 1.09, -1.65];
    direction = [0.19, 0.26, 1];
  }
  return { framing: { target, direction, width }, update: (t) => ticks.forEach((fn) => fn(t)) };
}
