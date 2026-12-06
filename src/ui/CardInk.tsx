import { useMemo } from 'react';

/** 카드마다 고유한 데칼코마니 잉크 얼룩 — 카드 id로 시드를 정해 왼쪽 반을 만들고 오른쪽에 접어 찍는다 */
function rng(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const W = 100, H = 60, CX = 50;

function blot(seed: string) {
  const r = rng(seed);
  // 오른쪽 반 윤곽: 위(축) → 바깥 → 아래(축)
  const n = 9 + Math.floor(r() * 4);
  const cy = H / 2 + (r() - 0.5) * 6;
  const pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const a = -Math.PI / 2 + (Math.PI * i) / n;
    const spike = r() < 0.28 ? 1.35 + r() * 0.35 : 1;
    const rad = (9 + r() * 15) * spike;
    pts.push([CX + Math.cos(a) * rad * 1.25, cy + Math.sin(a) * rad * 0.82]);
  }
  pts[0][0] = CX; pts[n][0] = CX;
  const mirror = (p: [number, number]): [number, number] => [2 * CX - p[0], p[1]];
  const loop = [...pts, ...pts.slice(1, -1).reverse().map(mirror)];
  // 부드러운 닫힌 곡선 (중점 이차 곡선)
  const mid = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = '';
  for (let i = 0; i < loop.length; i++) {
    const p = loop[i], q = loop[(i + 1) % loop.length];
    const m = mid(p, q);
    d += i === 0 ? `M${m[0].toFixed(1)} ${m[1].toFixed(1)}` : `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
  }
  const p0 = loop[0], m0 = mid(p0, loop[1]);
  d += `Q${p0[0].toFixed(1)} ${p0[1].toFixed(1)} ${m0[0].toFixed(1)} ${m0[1].toFixed(1)}Z`;
  // 튄 방울 (좌우 대칭)
  const drops: [number, number, number][] = [];
  const k = 2 + Math.floor(r() * 4);
  for (let i = 0; i < k; i++) drops.push([CX + 18 + r() * 20, 8 + r() * (H - 16), 0.7 + r() * 1.8]);
  // 안쪽 빈 구멍 (얼룩 속 눈 같은 여백)
  const holes: [number, number, number, number][] = [];
  const hk = Math.floor(r() * 3);
  for (let i = 0; i < hk; i++) holes.push([CX + 4 + r() * 12, cy + (r() - 0.5) * 18, 1.5 + r() * 3.5, 1 + r() * 2.5]);
  return { d, drops, holes };
}

export function CardInk({ seed, cat }: { seed: string; cat: string }) {
  const b = useMemo(() => blot(seed), [seed]);
  return (
    <svg className={`ink ink-${cat}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" aria-hidden>
      <line className="ink-axis" x1={CX} y1="0" x2={CX} y2={H} />
      <path className="ink-blot" d={b.d} />
      {b.drops.map(([x, y, s], i) => (
        <g key={i} className="ink-blot">
          <circle cx={x} cy={y} r={s} />
          <circle cx={2 * CX - x} cy={y} r={s} />
        </g>
      ))}
      {b.holes.map(([x, y, rx, ry], i) => (
        <g key={`h${i}`} className="ink-hole">
          <ellipse cx={x} cy={y} rx={rx} ry={ry} />
          <ellipse cx={2 * CX - x} cy={y} rx={rx} ry={ry} />
        </g>
      ))}
    </svg>
  );
}
