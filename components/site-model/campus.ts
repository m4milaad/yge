import * as T from 'three';
import { box, group, palette as c, type Point } from './geometry';
import { buildOutdoor, hallFront, tree } from './outdoors';
import { buildRoom, indoorServices } from './rooms';

// Metres in one site coordinate system: x across the façade, y up, z toward the gate.
const positions: Record<string, Point> = {
  'hospitality-services': [-7.5, 0, -0.5],
  'canteen-catering': [-2.5, 0, -0.5],
  'hr-recruitment': [-7.5, 3.15, -0.5],
  'admin-services': [-2.5, 3.15, -0.5],
  'manpower-outsourcing': [-5, 6.3, -0.5],
  'it-support': [-7.5, 9.45, -0.5],
  'website-development': [-2.5, 9.45, -0.5],
  'infrastructural-facility': [-5, 12.56, -2.7],
  'security-services': [9, 0, 7.8],
  'general-order-supplies': [6, 0, 1.2],
  'event-management': [5.2, 0, 3.1],
  'corporate-gifting': [1.9, 0, 0.15],
  'facility-management': [-5.7, 0, 1.75],
  'mechanized-cleaning': [-5.6, 0, 4.7],
  'pest-control': [-7.7, 0, 7.6],
};

export function buildCampus(scene: T.Scene, glass: T.MeshStandardMaterial) {
  const land = group(scene);
  box(land, [0, -0.28, 1], [25, 0.54, 19], c.ivory);
  box(land, [0, -0.011, 3.9], [23, 0.02, 4.35], 0xbdbcb2);
  box(land, [7, -0.01, 7.75], [5, 0.02, 5.35], 0xbdbcb2);
  for (const [x, z, w, d] of [
    [-11.35, -0.7, 1.65, 13],
    [-4, 8.1, 13, 2.35],
    [5.3, -7, 12, 1.65],
  ]) {
    box(land, [x, 0.006, z], [w, 0.03, d], 0xa4b695);
  }
  for (const [x, z] of [
    [-11.4, -4.8],
    [-11.4, -0.6],
    [-11.4, 4],
    [-3.7, 8.3],
    [0.2, 8.3],
    [10, -7],
  ])
    tree(land, x, z);
  box(land, [-4, 0.35, 10.22], [16, 0.7, 0.19], c.ivory);
  box(land, [12.18, 0.35, 0.1], [0.19, 0.7, 16], c.ivory);
  // Continuous slabs and side elevations connect the occupied rooms into four floors.
  for (let floor = 0; floor < 4; floor++) {
    const y = floor * 3.15;
    box(land, [-5, y + 1.45, -4.79], [10, 2.91, 3.35], c.brick);
    box(land, [-5, y + 3.02, -3.39], [10.35, 0.22, 6.44], c.ivory);
    for (const z of [-1.24, -2.59, -4.05, -5.55]) {
      box(land, [0.11, y + 1.59, z], [0.055, 1.63, 1.18], c.trim);
      box(land, [0.145, y + 1.59, z], [0.029, 1.45, 1.02], c.glass);
      box(land, [0.165, y + 1.59, z], [0.024, 1.46, 0.035], c.trim);
    }
  }
  box(land, [-8.2, 13.15, -4.8], [1.85, 1.27, 1.55], c.ivory);
  const hall = group(land, 6, 0, 1.2);
  hallFront(hall);
  box(hall, [0, 1.55, -4.72], [10, 3.1, 4.5], c.ivory);
  box(hall, [0, 3.18, -4.62], [10.22, 0.23, 4.95], c.ivory);
  box(hall, [0.1, 3.46, -4.9], [3.7, 0.39, 1.85], c.floor);
  for (const z of [-3.5, -4.9, -6.2]) box(hall, [5.02, 1.7, z], [0.055, 1.13, 0.84], c.glass);
  const layers = Object.entries(positions).map(([service, position]) => {
    const node = group(scene, ...position);
    const room = indoorServices.has(service);
    const build = room ? buildRoom(node, service, glass) : buildOutdoor(node, service);
    build.update(0);
    return { service, node, room, build, time: 0 };
  });
  const truck = scene.getObjectByName('parked-truck');
  const event = layers.find((l) => l.service === 'event-management')!;
  let dressing = 0;
  return {
    target(service: string) {
      const layer = layers.find((l) => l.service === service)!;
      return layer.node.position.clone().add(new T.Vector3(...layer.build.framing.target));
    },
    update(service: string, dt: number, reduced: boolean) {
      for (const layer of layers) {
        const active = layer.service === service;
        if (active) {
          layer.time = reduced ? 3.9 : layer.time + dt;
          layer.build.update(layer.time);
        } else if (layer.room && layer.time > 0) {
          // Finish closing the previous room while the camera travels.
          const phase = layer.time % 8;
          layer.time = reduced
            ? 0
            : phase < 4
              ? Math.max(0, phase - dt * 3)
              : Math.min(8, phase + dt * 3);
          if (layer.time >= 8 || !layer.room) layer.time = 0;
          layer.build.update(layer.time);
        }
      }
      const goal = service === 'event-management' ? 1 : 0;
      dressing = reduced ? goal : T.MathUtils.damp(dressing, goal, 4, dt);
      event.node.visible = dressing > 0.005;
      event.node.scale.y = Math.max(0.001, dressing);
      if (truck) {
        truck.visible = dressing < 0.995;
        truck.scale.setScalar(Math.max(0.001, 1 - dressing));
      }
    },
  };
}
