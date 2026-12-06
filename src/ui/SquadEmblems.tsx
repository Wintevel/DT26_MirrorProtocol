// 탐사 방식 엠블럼: 인물 대신 각 탐사의 성격을 담은 로고형 문장.
// 기동 = 조준경과 날개(정밀·속도), 공명 = 맞물린 두 고리와 파동(분신·공명), 중장 = 반전된 방패(반사·방어).
// 흑백 고대비, 좌우 대칭(중장만 의도적으로 좌우 반전).
import { type ReactNode } from 'react';

const FG = 'currentColor';
const BG = 'var(--sq-bg, var(--bg))';

const rad = (d: number) => ((d - 90) * Math.PI) / 180;
const pt = (r: number, d: number, c = 100) => [c + r * Math.cos(rad(d)), c + r * Math.sin(rad(d))] as const;
/** 중심 (100,100) 기준 호 */
function arc(r: number, a0: number, a1: number) {
  const [x0, y0] = pt(r, a0);
  const [x1, y1] = pt(r, a1);
  return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}
/** 왼쪽 반을 그리면 오른쪽에 거울로 복제한다 */
const Sym = ({ children }: { children: ReactNode }) => (
  <>
    <g>{children}</g>
    <g transform="translate(200 0) scale(-1 1)">{children}</g>
  </>
);

// ─── 기동 탐사: 조준경 + 날개 ───────────────────────
function Scout() {
  const ticks = Array.from({ length: 36 }, (_, i) => i * 10);
  return (
    <g fill="none" stroke={FG}>
      <Sym>
        {/* 날개: 원 밖으로 뻗는 세 겹 깃 */}
        <path d="M40 86 L6 66 L14 84 Z" fill={FG} stroke="none" />
        <path d="M34 98 L2 92 L12 104 Z" fill={FG} stroke="none" />
        <path d="M40 112 L10 120 L22 126 Z" fill={FG} stroke="none" />
      </Sym>
      <circle cx="100" cy="100" r="70" fill={BG} strokeWidth="4" />
      <g className="se-spin">
        {ticks.map((d) => {
          const long = d % 90 === 0;
          const [x0, y0] = pt(long ? 52 : 58, d);
          const [x1, y1] = pt(64, d);
          return <line key={d} x1={x0} y1={y0} x2={x1} y2={y1} strokeWidth={long ? 3 : 1.4} />;
        })}
      </g>
      {[0, 90, 180, 270].map((d) => <path key={d} d={arc(36, d + 14, d + 76)} strokeWidth="7" />)}
      {[45, 135, 225, 315].map((d) => {
        const [x0, y0] = pt(14, d);
        const [x1, y1] = pt(28, d);
        return <line key={d} x1={x0} y1={y0} x2={x1} y2={y1} strokeWidth="3" />;
      })}
      <path d="M100 86 L108 100 L100 114 L92 100 Z" fill={FG} stroke="none" />
      {/* 상단 안테나 */}
      <path d="M100 4 L108 22 L100 18 L92 22 Z" fill={FG} stroke="none" />
      <line x1="100" y1="20" x2="100" y2="30" strokeWidth="3" />
    </g>
  );
}

// ─── 공명 탐사: 맞물린 두 고리 + 파동 ────────────────
function Resonance() {
  const hex = Array.from({ length: 6 }, (_, i) => pt(90, i * 60).map((v) => v.toFixed(1)).join(' ')).join(' L');
  return (
    <g fill="none" stroke={FG}>
      <path d={`M${hex} Z`} strokeWidth="3" fill={BG} />
      <path d={`M${Array.from({ length: 6 }, (_, i) => pt(82, i * 60).map((v) => v.toFixed(1)).join(' ')).join(' L')} Z`} strokeWidth="1" strokeDasharray="2 5" />
      <g className="se-wave">
        <Sym>
          <path d="M44 78 Q34 100 44 122" strokeWidth="3.5" />
          <path d="M34 68 Q20 100 34 132" strokeWidth="2" opacity=".6" />
        </Sym>
      </g>
      <circle cx="82" cy="100" r="30" strokeWidth="7" />
      <circle cx="118" cy="100" r="30" strokeWidth="7" />
      {/* 두 고리의 교집합: 분신이 겹치는 자리 */}
      <path d="M100 76 A30 30 0 0 1 100 124 A30 30 0 0 1 100 76 Z" fill={FG} stroke="none" />
      <path d="M100 88 L104 100 L100 112 L96 100 Z" fill={BG} stroke="none" />
      {/* 침식 연료: 위아래 불꽃 */}
      <path d="M100 34 Q110 46 100 60 Q90 46 100 34 Z" fill={FG} stroke="none" />
      <path d="M100 166 Q110 154 100 140 Q90 154 100 166 Z" fill={FG} stroke="none" />
    </g>
  );
}

// ─── 중장 탐사: 반전 방패 ────────────────────────────
const SHIELD = 'M100 8 L172 30 V96 C172 140 140 170 100 192 C60 170 28 140 28 96 V30 Z';
function Bulwark() {
  return (
    <g fill="none" stroke={FG}>
      <defs>
        <clipPath id="se-bw-l"><rect x="0" y="0" width="100" height="200" /></clipPath>
        <clipPath id="se-bw-r"><rect x="100" y="0" width="100" height="200" /></clipPath>
      </defs>
      <path d={SHIELD} fill={BG} strokeWidth="5" />
      {/* 왼쪽 반은 검게 채워 오른쪽과 반전 */}
      <path d={SHIELD} fill={FG} stroke="none" clipPath="url(#se-bw-l)" />
      <path d="M100 22 L160 40 V96 C160 132 134 158 100 178 C66 158 40 132 40 96 V40 Z" strokeWidth="1.5" stroke={BG} clipPath="url(#se-bw-l)" />
      <path d="M100 22 L160 40 V96 C160 132 134 158 100 178 C66 158 40 132 40 96 V40 Z" strokeWidth="1.5" clipPath="url(#se-bw-r)" />
      {/* 반사 화살: 위로 되튕기는 겹 갈매기 */}
      <g clipPath="url(#se-bw-l)" stroke={BG} strokeWidth="11" strokeLinejoin="miter">
        <path d="M58 104 L100 70 L142 104" />
        <path d="M58 140 L100 106 L142 140" />
      </g>
      <g clipPath="url(#se-bw-r)" stroke={FG} strokeWidth="11" strokeLinejoin="miter">
        <path d="M58 104 L100 70 L142 104" />
        <path d="M58 140 L100 106 L142 140" />
      </g>
      {/* 리벳: 반전된 양쪽에 서로 다른 색 */}
      {[[46, 34], [40, 62], [56, 146]].map(([x, y]) => (
        <g key={`${x}${y}`} stroke="none">
          <circle cx={x} cy={y} r="3" fill={BG} />
          <circle cx={200 - x} cy={y} r="3" fill={FG} />
        </g>
      ))}
      <line x1="100" y1="0" x2="100" y2="200" strokeWidth="1" strokeDasharray="3 4" opacity=".5" />
    </g>
  );
}

const ART: Record<string, () => JSX.Element> = { scout: Scout, resonance: Resonance, bulwark: Bulwark };

export function SquadEmblem({ squad, size = 150 }: { squad: string; size?: number }) {
  const Art = ART[squad] ?? Scout;
  return (
    <svg className={`sq-emblem se-${squad}`} width={size} height={size} viewBox="0 0 200 200" aria-hidden>
      <Art />
    </svg>
  );
}
