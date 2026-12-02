import * as T from 'three';
import { instanceCampus } from './instances';
import { buildCampus } from './campus';

export async function createSiteViewer(host: HTMLDivElement) {
  let renderer:
    | Pick<T.WebGLRenderer, 'domElement' | 'render' | 'setSize'>
    | import('three/examples/jsm/renderers/SVGRenderer.js').SVGRenderer;
  let gpu: T.WebGLRenderer | undefined;
  try {
    gpu = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    gpu.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    gpu.shadowMap.enabled = true;
    gpu.shadowMap.type = T.PCFSoftShadowMap;
    renderer = gpu;
  } catch {
    const { SVGRenderer } = await import('three/examples/jsm/renderers/SVGRenderer.js');
    const svg = new SVGRenderer();
    svg.setQuality('low');
    svg.setPrecision(2);
    renderer = svg;
  }
  host.appendChild(renderer.domElement);
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-4, 4, 3, -3, 0.05, 90);
  scene.add(new T.HemisphereLight(0xfff8e8, 0xb6b9bc, 1.75));
  const sun = new T.DirectionalLight(0xfff0d9, 2.25);
  sun.position.set(-13, 24, 16);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -21, right: 21, top: 20, bottom: -20, near: 0.1, far: 65 });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias = 0.012;
  sun.shadow.bias = -0.00025;
  scene.add(sun);
  const glass = new T.MeshStandardMaterial({
    color: 0x9bb5b9,
    transparent: true,
    opacity: 0.21,
    depthWrite: false,
    roughness: 0.22,
  });
  const campus = buildCampus(scene, glass);
  const batches = gpu ? instanceCampus(scene) : undefined;
  const center = new T.Vector3(0, 5.1, 0.65),
    aim = center.clone(),
    goal = center.clone();
  const direction = new T.Vector3(0.78, 0.68, 1.35).normalize();
  // Frame the buildings and gate. The outer edge of the paving can bleed offscreen.
  const right = new T.Vector3().crossVectors(new T.Vector3(0, 1, 0), direction).normalize();
  const up = new T.Vector3().crossVectors(direction, right);
  const bounds = [
    new T.Vector3(-11.8, 0, 4.8),
    new T.Vector3(10.55, 0, 9),
    new T.Vector3(11.2, 0, -6.1),
    ...[-10.2, 0.2].flatMap((x) => [-6.7, -0.1].map((z) => new T.Vector3(x, 12.6, z))),
    new T.Vector3(-9.1, 13.8, -5.6),
    new T.Vector3(-4, 14.5, -2.2),
    new T.Vector3(11.2, 3.8, -6.1),
  ];
  const limits = (axis: T.Vector3) => {
    const values = bounds.map((p) => p.dot(axis));
    return [Math.min(...values) - 0.38, Math.max(...values) + 0.38];
  };
  const horizontal = limits(right),
    vertical = limits(up);
  const focus = new T.Vector3();
  let service = '',
    width = 39,
    desiredWidth = 35,
    last = 0,
    frame = 0,
    visible = true;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function render(dt = 0) {
    if (!service || !host.clientWidth) return;
    campus.update(service, dt, reduced.matches);
    const blend = reduced.matches ? 1 : 1 - Math.exp(-2.1 * dt);
    aim.lerp(goal, blend);
    width += (desiredWidth - width) * blend;
    const aspect = host.clientWidth / host.clientHeight,
      span = Math.max(width, horizontal[1] - horizontal[0], aspect * (vertical[1] - vertical[0]));
    Object.assign(camera, {
      left: -span / 2,
      right: span / 2,
      top: span / (2 * aspect),
      bottom: -span / (2 * aspect),
    });
    focus.copy(aim);
    for (const [axis, range, half] of [
      [right, horizontal, span / 2],
      [up, vertical, span / (2 * aspect)],
    ] as const) {
      const current = focus.dot(axis);
      focus.addScaledVector(
        axis,
        T.MathUtils.clamp(current, range[1] - half, range[0] + half) - current,
      );
    }
    const cleaningZoom = 1.6;
    const targetZoom = service === 'mechanized-cleaning' ? cleaningZoom : 1;
    camera.zoom += (targetZoom - camera.zoom) * blend;
    // Shift the closer view toward the work area at the same rate as the zoom.
    if (camera.zoom > 1) {
      focus.lerp(campus.target('mechanized-cleaning'), (camera.zoom - 1) / (cleaningZoom - 1) * .72);
    }
    camera.position.copy(direction).multiplyScalar(44).add(focus);
    camera.lookAt(focus);
    camera.updateProjectionMatrix();
    batches?.sync();
    renderer.render(batches?.scene ?? scene, camera);
  }
  function tick(now: number) {
    const dt = last ? Math.min(0.15, (now - last) / 1000) : 0;
    last = now;
    render(dt);
    frame = requestAnimationFrame(loop);
  }
  function loop(now: number) {
    if (now - last < (gpu ? 30 : 80)) {
      frame = requestAnimationFrame(loop);
      return;
    }
    tick(now);
  }
  function play() {
    cancelAnimationFrame(frame);
    last = 0;
    if (!visible || document.hidden) return;
    render();
    if (!reduced.matches) frame = requestAnimationFrame(loop);
  }
  function resize() {
    if (!host.clientWidth || !host.clientHeight) return;
    renderer.setSize(host.clientWidth, host.clientHeight);
    render();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    play();
  });
  visibility.observe(host);
  reduced.addEventListener('change', play);
  document.addEventListener('visibilitychange', play);
  return {
    show(next: string) {
      service = next;
      goal.copy(center).lerp(campus.target(service), 0.18);
      desiredWidth = 31.2;
      resize();
      play();
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      document.removeEventListener('visibilitychange', play);
      reduced.removeEventListener('change', play);
      batches?.dispose();
      glass.dispose();
      sun.shadow.dispose();
      gpu?.dispose();
      renderer.domElement.remove();
    },
  };
}
