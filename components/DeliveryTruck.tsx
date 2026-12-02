'use client';

import { useEffect, useRef, useState } from 'react';

type Point = [number, number, number];
type Surface = { points: Point[]; material: string; normal: [number, number] };
const ISO = Math.sqrt(3) / 2;

function body(x: number, length: number, height: number): Surface[] {
  const a = x + length;
  const base = 0.8;
  return [
    { material: 'body', normal: [0, 0], points: [[x,-2,height],[a,-2,height],[a,2,height],[x,2,height]] },
    { material: 'side', normal: [0, 1], points: [[x,2,base],[a,2,base],[a,2,height],[x,2,height]] },
    { material: 'side', normal: [0,-1], points: [[x,-2,base],[a,-2,base],[a,-2,height],[x,-2,height]] },
    { material: 'body', normal: [1,0], points: [[a,-2,base],[a,2,base],[a,2,height],[a,-2,height]] },
  ];
}

const cargo = body(-5.5, 7.5, 5.3);
const cab = body(2, 3.5, 3.8);
cab.push({ material: 'glass', normal: [1,0], points: [[5.51,-1.7,2.2],[5.51,1.7,2.2],[5.51,1.7,3.5],[5.51,-1.7,3.5]] });
for (const sign of [-1, 1]) {
  cab.push({ material: 'glass', normal: [0,sign], points: [[2.45,sign*2.01,2.2],[5,sign*2.01,2.2],[5,sign*2.01,3.5],[2.45,sign*2.01,3.5]] });
}
const wheels: Surface[] = [];
for (const axle of [-3.7, 3.8]) {
  for (const side of [-1,1]) {
    wheels.push({ material: 'wheel', normal: [0,side], points: Array.from({length: 16}, (_, i) => {
      const angle = i * Math.PI / 8;
      return [axle + 0.9 * Math.cos(angle), side * 2.05, 0.91 + 0.9 * Math.sin(angle)];
    }) });
  }
}
const surfaces = [...cargo, ...cab, ...wheels];
const parked = `translate(${(41.5 - 30) * ISO} 35.75)`;

export default function DeliveryTruck({drive}: {drive: boolean}) {
  const group = useRef<SVGGElement>(null);
  const [heading, setHeading] = useState(0);
  useEffect(() => {
    const truck = group.current;
    if (!drive || !truck) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const pivot = truck.ownerSVGElement?.querySelector('[data-boom-pivot]');
    let frame = 0;
    let timer = 0;
    function reset() {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      truck!.style.visibility = '';
      truck!.setAttribute('transform', parked);
      pivot?.removeAttribute('transform');
      setHeading(0);
    }
    function start() {
      reset();
      if (motion.matches) return;
      const vehicle = truck!;
      const position = (x: number, y: number) => vehicle.setAttribute('transform', `translate(${(x-y)*ISO} ${(x+y)/2})`);
      position(13, 30);
      timer = window.setTimeout(() => {
        const startTime = performance.now();
        const turnLength = 8 * Math.PI / 2;
        function advance(now: number) {
          const distance = (now - startTime) * 0.012;
          const turn = Math.max(0, Math.min(Math.PI / 2, (distance - 26) / 8));
          const outbound = Math.max(0, distance - 26 - turnLength);
          position(13 + Math.min(26, distance) + 8 * Math.sin(turn), 30 + 8 * (1 - Math.cos(turn)) + outbound);
          setHeading(Math.round(turn * 180 / Math.PI));
          const lift = Math.max(0, Math.min(1, (distance - 25) / 8, (61 - distance) / 7));
          pivot?.setAttribute('transform', `rotate(${60 * lift})`);
          if (outbound > 14) {
            const matrix = vehicle.getScreenCTM();
            if (matrix && matrix.f - 10 * Math.abs(matrix.d) >= window.innerHeight) vehicle.style.visibility = 'hidden';
            if (vehicle.style.visibility === 'hidden' && lift === 0) return;
          }
          frame = requestAnimationFrame(advance);
        }
        frame = requestAnimationFrame(advance);
      }, 4150);
    }
    start();
    motion.addEventListener('change', start);
    return () => { motion.removeEventListener('change', start); reset(); };
  }, [drive]);
  const a = heading * Math.PI / 180;
  const cos = Math.cos(a), sin = Math.sin(a);
  return <g ref={group} transform={parked} pointerEvents="none">
    {surfaces.map(({normal: [nx,ny], points, material}, i) => {
      if ((nx || ny) && nx * (cos + sin) + ny * (cos - sin) < 0.001) return null;
      const projected = points.map(([x,y,z]) => {
        const u = x*cos - y*sin, v = x*sin + y*cos;
        return `${((u-v)*ISO).toFixed(3)},${((u+v)/2-z).toFixed(3)}`;
      });
      return <polygon key={i} className={`truck-${material}`} points={projected.join(' ')} />;
    })}
  </g>;
}
