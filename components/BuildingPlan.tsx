import DeliveryTruck from './DeliveryTruck';

// An isometric line drawing of the kind of site YGE runs: an office block, an event hall,
// a gate booth, a delivery van, the forecourt and the grounds. Each service lights up its zone.
// Pure SVG, server-renderable. Lines draw themselves on load (CSS, off under reduced motion).

export type Zone = 'building' | 'gate' | 'lobby' | 'canteen' | 'offices' | 'it' | 'roof' | 'hall' | 'van' | 'grounds' | 'forecourt';

const SERVICE_ZONES: Record<string, Zone> = {
  'facility-management': 'building',
  'general-order-supplies': 'van',
  'security-services': 'gate',
  'manpower-outsourcing': 'offices',
  'hospitality-services': 'lobby',
  'canteen-catering': 'canteen',
  'infrastructural-facility': 'roof',
  'it-support': 'it',
  'admin-services': 'offices',
  'mechanized-cleaning': 'forecourt',
  'hr-recruitment': 'offices',
  'event-management': 'hall',
  'pest-control': 'grounds',
  'corporate-gifting': 'van',
  'website-development': 'it',
};
export const zoneFor = (slug: string): Zone | null => SERVICE_ZONES[slug] ?? null;

// Isometric projection: x runs down-right, y runs down-left, z runs up.
const C = Math.cos(Math.PI / 6);
const P = (x: number, y: number, z: number) => `${((x - y) * C).toFixed(2)},${((x + y) * 0.5 - z).toFixed(2)}`;
const poly = (pts: [number, number, number][]) => pts.map((p) => P(...p)).join(' ');

type Face = { pts: string; tone: 'top' | 'right' | 'left' | 'flat' | 'line' | 'leaf' | 'foliage' | 'shade' | 'path' | 'tyre' };
type Part = { zone: Zone | 'base'; faces: Face[]; stage?: 'frame' | 'brick' | 'glass'; delay?: number };

// A box: top, the face at x+w (right) and the face at y+d (left) are the visible ones.
function box(x: number, y: number, z: number, w: number, d: number, h: number): Face[] {
  const t = z + h;
  return [
    { tone: 'left', pts: poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, t], [x, y + d, t]]) },
    { tone: 'right', pts: poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, t], [x + w, y, t]]) },
    { tone: 'top', pts: poly([[x, y, t], [x + w, y, t], [x + w, y + d, t], [x, y + d, t]]) },
  ];
}
// Windows on the left face (plane y = yy) and the right face (plane x = xx).
function winsLeft(yy: number, x0: number, x1: number, z: number, h: number, step: number, w: number): Face[] {
  const out: Face[] = [];
  for (let x = x0; x + w <= x1 + 0.01; x += step) out.push({ tone: 'flat', pts: poly([[x, yy, z], [x + w, yy, z], [x + w, yy, z + h], [x, yy, z + h]]) });
  return out;
}
function winsRight(xx: number, y0: number, y1: number, z: number, h: number, step: number, w: number): Face[] {
  const out: Face[] = [];
  for (let y = y0; y + w <= y1 + 0.01; y += step) out.push({ tone: 'flat', pts: poly([[xx, y, z], [xx, y + w, z], [xx, y + w, z + h], [xx, y, z + h]]) });
  return out;
}
const flat = (x: number, y: number, w: number, d: number, z = 0): Face => ({ tone: 'flat', pts: poly([[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]]) });
const line = (a: [number, number, number], b: [number, number, number]): Face => ({ tone: 'line', pts: poly([a, b]) });
function tree(x: number, y: number, s = 1): Face[] {
  // Rounded, overlapping leaf clusters around a forked trunk.
  const [cx, cy] = P(x, y, 0).split(',').map(Number);
  function cluster(dx: number, dy: number, rx: number, ry: number, tone: Face['tone'], lobes = 0): Face {
    const pts = Array.from({ length: 64 }, (_, i) => {
      const angle = i * Math.PI / 32;
      const radius = 1 + lobes * Math.cos(6 * angle + dx);
      return `${(cx + s * (dx + rx * Math.cos(angle) * radius)).toFixed(2)},${(cy + s * (dy + ry * Math.sin(angle) * radius)).toFixed(2)}`;
    }).join(' ');
    return { tone, pts };
  }
  return [cluster(0.45, 0, 2, 0.65, 'shade'), ...box(x - 0.18, y - 0.18, 0, 0.36, 0.36, 3.9 * s),
    line([x, y, 2 * s], [x + s, y, 3.8 * s]),
    cluster(0, -4.15, 2.3, 2.35, 'foliage', 0.065),
    cluster(-0.65, -4.95, 1.75, 1.8, 'leaf', 0.055)];

}

const FLOOR = 8;
const BX = 6, BY = 6, BW = 26, BD = 16;
const COURSE = 1.4;
type Opening = { start: number; width: number; sill: number };
type Point = [number, number, number];

// Both trades read the same opening schedule. The lintel starts at course four.
function facade(zone: Zone, side: 'left' | 'right', start: number, end: number, floor: number, openings: Opening[]): Part[] {
  const point = (u: number, height: number): Point => side === 'left'
    ? [u, BY + BD, floor * FLOOR + height]
    : [BX + BW, u, floor * FLOOR + height];
  const panel = (a: number, b: number, low: number, high: number, tone: Face['tone']): Face => ({
    tone, pts: poly([point(a, low), point(b, low), point(b, high), point(a, high)]),
  });
  const head = 4 * COURSE;
  const parts: Part[] = [];
  for (let row = 0; row < 5; row++) {
    const low = row * COURSE, high = (row + 1) * COURSE;
    const faces: Face[] = [];
    const lay = (a: number, b: number) => {
      if (a >= b) return;
      faces.push(panel(a, b, low, high, side));
      for (let joint = start + (row % 2 ? 2 : 4); joint < b; joint += 4) {
        if (joint > a) faces.push(line(point(joint, low), point(joint, high)));
      }
    };
    let cursor = start;
    for (const opening of openings) {
      if (low < opening.sill || low >= head) continue;
      lay(cursor, opening.start);
      cursor = opening.start + opening.width;
    }
    lay(cursor, end);
    parts.push({ zone, faces, stage: 'brick', delay: 1500 + floor * 240 + row * 55 });
  }
  for (const [index, { start: a, width, sill }] of openings.entries()) {
    const b = a + width;
    parts.push({ zone, stage: 'glass', delay: 2920 + floor * 130 + index * 55, faces: [
      panel(a, b, sill, head, side),
      panel(a + 0.21, b - 0.21, sill + 0.18, head - 0.18, 'flat'),
      line(point(a + width / 2, sill + 0.18), point(a + width / 2, head - 0.18)),
    ] });
  }
  return parts;
}

function officeBlock(): Part[] {
  const result: Part[] = [];
  for (let floor = 0; floor < 4; floor++) {
    const z = floor * FLOOR;
    const zone = floor === 0 ? 'lobby' : floor === 3 ? 'it' : 'offices';
    const frame: Face[] = [];
    for (const y of [BY, BY + BD - 1]) {
      for (const x of [BX, BX + 12, BX + BW - 1]) frame.push(...box(x, y, z, 1, 1, 7));
    }
    frame.push(...box(BX - 0.45, BY - 0.45, z + 7, BW + 0.9, BD + 0.9, 1));
    result.push({ zone, stage: 'frame', delay: 180 + floor * 230, faces: frame });
    const windows = (starts: number[], width: number) => starts.map(start => ({ start, width, sill: COURSE }));
    if (floor === 0) {
      result.push(...facade('lobby', 'left', BX, BX + 12, floor, [
        ...windows([BX + 1], 4), { start: BX + 6, width: 5, sill: 0 },
      ]));
      result.push(...facade('canteen', 'left', BX + 12, BX + BW, floor, windows([BX + 13, BX + 19], 5)));
      result.push({ zone: 'lobby', delay: 3510, faces: box(BX + 5, BY + BD, 6, 7, 3.4, 0.65) });
    } else {
      result.push(...facade(zone, 'left', BX, BX + BW, floor, windows([BX + 1, BX + 7, BX + 13, BX + 19], 5)));
    }
    result.push(...facade(floor === 0 ? 'canteen' : zone, 'right', BY, BY + BD, floor, windows([BY + 1, BY + 6, BY + 11], 4)));
  }
  return result;
}

const parts: Part[] = [
  { zone: 'base', faces: [...box(0, 0, -1.5, 64, 48, 1.5)] },
  { zone: 'grounds', delay: 180, faces: [flat(1, 1, 4, 44), flat(5, 1, 56, 3), flat(5, 36, 32, 9)] },
  { zone: 'forecourt', delay: 200, faces: [
    { tone: 'flat', pts: poly([[7,26,0], [59,26,0], [59,47.5,0], [39,47.5,0], [39,35,0], [7,35,0]]) },
    { ...flat(11, 22, 7, 4), tone: 'path' }, { ...flat(39, 18, 5, 8), tone: 'path' },
    line([36, 27, 0], [49, 27, 0]), line([49, 27, 0], [49, 33, 0]),
  ] },
  { zone: 'grounds', delay: 3500, faces: [...tree(3, 5), ...tree(3, 14, 0.92), ...tree(59, 2.7, 0.82)] },
  ...officeBlock(),
  // Rooftop plant: water tank, AC units, a mast
  { zone: 'roof', delay: 3440, faces: [...box(BX, BY, FLOOR * 4, BW, 0.55, 0.9), ...box(BX, BY, FLOOR * 4, 0.55, BD, 0.9), ...box(BX + 3, BY + 3, FLOOR * 4, 6, 6, 4), ...box(BX + 13, BY + 4, FLOOR * 4, 4, 3, 2), ...box(BX + 19, BY + 4, FLOOR * 4, 4, 3, 2), ...box(BX + 13, BY + 10, FLOOR * 4, 4, 3, 2), line([BX + 22, BY + 12, FLOOR * 4], [BX + 22, BY + 12, FLOOR * 4 + 7])] },
  // Event hall, back right
  { zone: 'hall', delay: 3510, faces: [...box(38, 6, 0, 18, 12, 11), ...winsLeft(18, 45.5, 55, 2, 6.5, 3.2, 2.2),
    ...winsLeft(18, 39.3, 44, 0, 6.5, 5, 4.4), line([41.5, 18, 0], [41.5, 18, 6.5]),
    line([40.9, 18, 2.3], [40.9, 18, 3.1]), line([42.1, 18, 2.3], [42.1, 18, 3.1]),
    ...box(38.8, 18, 6.8, 5.4, 1.8, 0.45), ...box(39, 18, 0, 5, 1.2, 0.22), ...winsRight(56, 7.5, 17, 6, 3, 3.2, 2), ...box(42, 9, 11, 8, 5, 1.2)] },
  // Delivery van in the forecourt
  { zone: 'van', delay: 3580, faces: [] },
  { zone: 'grounds', delay: 3600, faces: [...tree(4, 39), ...tree(12, 41, 0.87), ...tree(23, 41)] },
  // Gate booth, boom barrier and boundary wall at the front
  { zone: 'gate', delay: 3650, faces: [...box(54, 37, 0, 4, 4, 6.5), ...box(53.5, 36.5, 6.5, 5, 5, 0.8), ...winsLeft(41, 55, 57, 3, 2.4, 3, 2), ...box(53.6, 42.6, 0, 0.8, 0.8, 3.7)] },
  { zone: 'base', delay: 3700, faces: [...box(0, 46, 0, 38, 0.8, 2.2), ...box(62.2, 0, 0, 0.8, 36, 2.2)] },
];

export default function BuildingPlan({ active = null, className = '', viewBox = '-46 -34 104 94', draw = false, label }: {
  active?: Zone | null;
  className?: string;
  viewBox?: string;
  draw?: boolean;
  label?: string;
}) {

  return (
    <svg viewBox={viewBox} className={`plan ${draw ? 'plan-draw' : ''} ${className}`} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} data-active={active ?? 'none'}>
      {parts.map((part, i) => {
        const on = active !== null && (part.zone === active || (active === 'building' && part.zone !== 'base' && part.zone !== 'grounds' && part.zone !== 'forecourt' && part.zone !== 'van'));
        return (
          <g key={i} className={`plan-part ${on ? 'is-on' : ''}`} data-zone={part.zone} data-stage={part.stage ?? 'site'}
             style={{ ['--arrival' as string]: `${part.delay ?? 0}ms` }}>
            {part.zone === 'van' && <DeliveryTruck drive={draw} />}
            {part.faces.map((f, j) =>
              f.tone === 'line'
                ? <polyline key={j} points={f.pts} />
                : <polygon key={j} points={f.pts} pathLength={1} className={`f-${f.tone}`} />,
            )}
            {part.zone === 'gate' && <g data-boom="" transform={`translate(${P(54, 43, 3.2)})`}>
              <g data-boom-pivot=""><polyline className="boom-arm" points="0,0 -12.12,-7" /><polyline className="boom-stripes" points="0,0 -12.12,-7" /></g>
            </g>}
          </g>
        );
      })}
    </svg>
  );
}
