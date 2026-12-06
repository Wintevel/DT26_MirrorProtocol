// 적 하우스 스타일 「데칼코마니 인쇄」
// 1) 접기: 왼쪽 반만 그리고 오른쪽은 거울로 찍어낸다. 정중앙엔 늘 접힌 자국(점선)이 지난다.
// 2) 원본/사본: 왼쪽은 흰 면(원본), 오른쪽은 같은 면이 빗금으로 찍힌다(사본). 빛도 왼쪽에서 든다.
// 3) 핵: 붉은 색은 접힌 축 위의 감지핵 하나뿐. 정예·보스는 붉은 '오인쇄' 윤곽이 어긋나 겹친다.
// 4) 바닥: 다리 대신 대칭 잉크 얼룩과 방울이 번진다.
// 선 굵기 3단: 외곽 1.6 / 면 경계 1 / 세부 .6. 120×120 좌표.
import type { ReactNode } from 'react';

export const FG = 'var(--fg)';
export const INK = '#0b0b0a';
export const G1 = '#8b8b86';
export const G2 = '#3d3d3a';
export const RED = 'var(--danger)';

export type Tone = { ink: string; shade: string; dark: string; soft: string; side: 'L' | 'R' };

const toneL = (): Tone => ({ ink: FG, shade: G1, dark: INK, soft: '#1c1c1a', side: 'L' });
const toneR = (d: string): Tone => ({ ink: `url(#${d}-hr)`, shade: G2, dark: INK, soft: '#141413', side: 'R' });

/** 왼쪽 반(원본)과 오른쪽 반(사본)을 접어 찍는다 */
export function Fold({ d, draw }: { d: string; draw: (t: Tone) => ReactNode }) {
  return (
    <>
      <g>{draw(toneL())}</g>
      <g transform="translate(120 0) scale(-1 1)">{draw(toneR(d))}</g>
    </>
  );
}

/** 접힌 자국 */
export const Seam = ({ y1, y2 }: { y1: number; y2: number }) => (
  <path d={`M60 ${y1} V${y2}`} stroke={G1} strokeWidth=".6" strokeDasharray="1.5 2" />
);

/** 접힌 축 위의 붉은 감지핵 */
export const Core = ({ y, r = 3, diamond = false }: { y: number; r?: number; diamond?: boolean }) =>
  diamond ? (
    <g>
      <path d={`M60 ${y - r - 2.5} L${60 + r + 2.5} ${y} L60 ${y + r + 2.5} L${60 - r - 2.5} ${y} Z`} fill={INK} stroke={FG} strokeWidth="1" />
      <path className="ea-pulse" d={`M60 ${y - r} L${60 + r} ${y} L60 ${y + r} L${60 - r} ${y} Z`} fill={RED} />
    </g>
  ) : (
    <g>
      <circle cx="60" cy={y} r={r + 2} fill={INK} stroke={FG} strokeWidth="1" />
      <circle className="ea-pulse" cx="60" cy={y} r={r} fill={RED} />
      <circle cx={60 - r * 0.35} cy={y - r * 0.35} r={Math.max(0.6, r * 0.28)} fill={FG} />
    </g>
  );

/** 바닥에 번진 대칭 잉크 얼룩(왼쪽 반 경로) */
function BlotHalf({ y, w, t }: { y: number; w: number; t: Tone }) {
  const k = w / 40;
  const x = (v: number) => 60 - v * k;
  return (
    <g>
      <path
        d={`M60 ${y} C${x(10)} ${y} ${x(22)} ${y + 3} ${x(28)} ${y + 6} C${x(36)} ${y + 9} ${x(42)} ${y + 7} ${x(40)} ${y + 11} C${x(38)} ${y + 15} ${x(30)} ${y + 14} ${x(24)} ${y + 13} C${x(18)} ${y + 16} ${x(10)} ${y + 18} 60 ${y + 16} Z`}
        fill={t.soft} stroke={G1} strokeWidth=".7"
      />
      <path d={`M${x(26)} ${y + 13} q1 3 0 5`} stroke={G1} strokeWidth=".7" fill="none" />
      <circle cx={x(26)} cy={y + 19.5} r="1.1" fill={G1} />
      <circle cx={x(44)} cy={y + 5} r=".9" fill={G1} />
      <circle cx={x(13)} cy={y + 20} r=".7" fill={G2} />
    </g>
  );
}

// ─── 순찰대: 각진 보초 자동기계. 바이저 한 줄, 어깨 장갑, 늘어진 총열 팔 ───
export function PatrolArt({ d }: { d: string }) {
  return (
    <g>
      <Fold d={d} draw={(t) => <BlotHalf y={96} w={44} t={t} />} />
      <Fold d={d} draw={(t) => (
        <g>
          {/* 팔과 총열 */}
          <path d="M25 62 L19 92 L25 95 L32 64 Z" fill={t.dark} stroke={FG} strokeWidth="1.2" />
          <rect x="18" y="92" width="8" height="13" fill={t.shade} stroke={FG} strokeWidth="1" />
          <path d="M19 98 H25 M19 101 H25" stroke={INK} strokeWidth=".6" />
          <rect x="20" y="105" width="4" height="3" fill={FG} />
          {/* 몸통 */}
          <path d="M60 52 L36 54 L39 80 L48 94 L60 96 Z" fill={t.dark} stroke={FG} strokeWidth="1.6" />
          <path d="M60 57 L41 58 L43 74 L60 78 Z" fill={t.ink} stroke={FG} strokeWidth="1" />
          <path d="M45 61 L58 61 M45 65 L58 65" stroke={INK} strokeWidth=".6" />
          <path d="M47 83 H58 M48 86.5 H58 M49.5 90 H58" stroke={FG} strokeWidth=".9" />
          <circle cx="40" cy="57" r=".9" fill={FG} />
          {/* 어깨 장갑 */}
          <path d="M58 44 L38 44 L22 50 L18 64 L29 67 L35 56 L58 54 Z" fill={t.ink} stroke={FG} strokeWidth="1.4" />
          <path d="M38 44 L33 56 M22 50 L28 58" stroke={INK} strokeWidth="1" />
          <circle cx="44" cy="49" r="1" fill={INK} />
          {/* 목 */}
          <rect x="52" y="39" width="8" height="6" fill={t.shade} stroke={FG} strokeWidth=".8" />
          {/* 머리 */}
          <path d="M60 11 L47 13 L40 21 L38 35 L44 40 L60 40 Z" fill={t.dark} stroke={FG} strokeWidth="1.6" />
          <path d="M60 14 L48.5 16 L43.5 23 L60 23 Z" fill={t.ink} />
          <path d="M41 26 H60 V33 H42.5 Z" fill={INK} stroke={FG} strokeWidth="1" />
          <path d="M44 36 L56 36" stroke={G1} strokeWidth=".6" />
          {/* 안테나 */}
          <path d="M46 14 L40 3" stroke={FG} strokeWidth="1" />
          <rect x="38.6" y="1.6" width="2.8" height="2.8" fill={t.ink} stroke={FG} strokeWidth=".6" />
        </g>
      )} />
      <Seam y1={12} y2={96} />
      {/* 가슴 각인 */}
      <rect x="52" y="66" width="16" height="7" fill={FG} />
      <text x="60" y="71.4" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="5" fontWeight="700" fill={INK}>P-07</text>
      <g className="ea-sweep"><Core y={29.5} r={2.2} /></g>
    </g>
  );
}

// ─── 모방체: 가운데가 갈라진 빈 가면. 두 반쪽이 어긋나게 찍혀 붉은 오인쇄 윤곽이 남는다 ───
export function MimicerArt({ d }: { d: string }) {
  const shell = 'M58 12 C43 13 34 26 34 44 C34 62 43 76 58 84 Z';
  return (
    <g>
      <Fold d={d} draw={(t) => <BlotHalf y={100} w={30} t={t} />} />
      {/* 오인쇄: 반 칸 어긋난 붉은 윤곽 */}
      <g className="ea-misprint" opacity=".7">
        <path d="M60 10 C44 10 33 25 33 44 C33 63 44 78 60 87 C76 78 87 63 87 44 C87 25 76 10 60 10 Z" transform="translate(3.5 -1.5)" fill="none" stroke={RED} strokeWidth=".7" strokeDasharray="3 2" />
      </g>
      {/* 갈라진 틈 안쪽 */}
      <path d="M55 16 H65 V82 H55 Z" fill={INK} />
      <Fold d={d} draw={(t) => (
        <g>
          {/* 촉수처럼 늘어진 잉크 */}
          <path d="M49 80 C46 88 52 94 47 103" stroke={FG} strokeWidth="1.6" fill="none" />
          <circle cx="46.6" cy="105" r="2" fill={t.ink} stroke={FG} strokeWidth=".6" />
          <path d="M55 83 C56 92 53 99 56 110" stroke={FG} strokeWidth="1.2" fill="none" />
          <circle cx="56" cy="111.6" r="1.4" fill={FG} />
          {/* 가면 반쪽 */}
          <path d={shell} fill={t.ink} stroke={FG} strokeWidth="1.6" />
          <path d="M43 26 C38 40 39 58 49 72" stroke={t.side === 'L' ? G1 : FG} strokeWidth=".7" fill="none" />
          <path d="M40 35 Q48 29 57 33" stroke={INK} strokeWidth="1.4" fill="none" />
          <path d="M41 43 Q48.5 36.5 56 42 Q48.5 47 41 43 Z" fill={INK} />
          <path d="M49 63.5 H57 M51.5 67.5 H57" stroke={INK} strokeWidth="1.3" />
          <circle cx="45" cy="54" r="1.2" fill={INK} />
          {/* 틈의 꿰맨 자국 */}
          <path d="M58 22 L55 24 M58 52 L55 54 M58 72 L55 74" stroke={FG} strokeWidth=".7" />
        </g>
      )} />
      <Seam y1={12} y2={84} />
      <Core y={46} r={3} diamond />
    </g>
  );
}

// ─── 정예 팬텀: 잉크 얼룩 날개를 펼친 수의. 얼굴 틈에서 가면 셋이 번갈아 떠오른다 ───
export function PhantomArt({ d }: { d: string }) {
  return (
    <g>
      <Fold d={d} draw={(t) => <BlotHalf y={102} w={36} t={t} />} />
      <Fold d={d} draw={(t) => (
        <g>
          {/* 얼룩 날개 */}
          <path d="M57 52 C46 30 26 18 6 24 C14 34 9 43 17 49 C6 55 9 66 20 68 C13 79 25 88 36 80 C40 89 51 86 56 74 Z" fill={t.ink} stroke={FG} strokeWidth="1.4" />
          <path d="M55 58 L17 30 M55 62 L13 54 M55 66 L24 76" stroke={INK} strokeWidth="1.1" />
          <circle cx="27" cy="40" r="4.6" fill={INK} stroke={FG} strokeWidth=".6" />
          <circle cx="27" cy="40" r="1.8" fill={t.side === 'L' ? FG : G1} />
          <circle cx="22" cy="62" r="2.4" fill={INK} />
          <path d="M6 24 L2 20 M17 49 L11 49" stroke={G1} strokeWidth=".6" />
          {/* 수의 */}
          <path d="M60 16 C52 21 46 33 46 50 L39 100 L50 106 L60 102 Z" fill={t.dark} stroke={FG} strokeWidth="1.6" />
          <path d="M53 56 L48 98 M57 60 L55 101" stroke={G1} strokeWidth=".7" />
          <path d="M39 100 L42 110 L46 104 L50 114 L53 105" fill="none" stroke={FG} strokeWidth="1" />
          {/* 두건 */}
          <path d="M60 14 L50 25 L47.5 47 L60 53 Z" fill={t.shade} stroke={FG} strokeWidth="1.2" />
          <path d="M60 14 L52 30" stroke={INK} strokeWidth=".8" />
        </g>
      )} />
      {/* 오인쇄 두건 */}
      <g className="ea-misprint"><path d="M60 14 L50 25 L47.5 47 L60 53 L72.5 47 L70 25 Z" transform="translate(-3 2)" fill="none" stroke={RED} strokeWidth=".7" strokeDasharray="3 2" opacity=".7" /></g>
      <Seam y1={14} y2={102} />
      {/* 얼굴 틈과 번갈아 떠오르는 가면 */}
      <ellipse cx="60" cy="36" rx="6.5" ry="11" fill={INK} stroke={FG} strokeWidth="1" />
      <g className="pt-f1"><path d="M56 33 H58.6 M61.4 33 H64" stroke={FG} strokeWidth="1.4" /><path d="M57.5 41 Q60 43 62.5 41" stroke={FG} strokeWidth=".9" fill="none" /></g>
      <g className="pt-f2"><circle cx="60" cy="34" r="2" fill={RED} /></g>
      <g className="pt-f3"><circle cx="60" cy="36" r="4" fill="none" stroke={G1} strokeWidth="1" /></g>
      <Core y={68} r={2.6} diamond />
    </g>
  );
}

// ─── 최종 보스 아크: 얼굴 없는 관측자. 겹친 각뿔 광배, 높은 깃, 잉크가 흐르는 망토 ───
export function ArkArt({ d }: { d: string }) {
  const back = [-80, -60, -40, -20];
  const front = [-70, -50, -30];
  return (
    <g>
      {/* 광배 고리 */}
      <circle cx="60" cy="44" r="38" fill="none" stroke={G2} strokeWidth=".8" />
      <circle cx="60" cy="44" r="33" fill="none" stroke={G1} strokeWidth=".6" strokeDasharray="1 2.5" />
      <Fold d={d} draw={(t) => (
        <g>
          {back.map((a) => (
            <path key={a} transform={`rotate(${a} 60 44)`} d="M60 -4 L64.5 30 L55.5 30 Z" fill={t.dark} stroke={FG} strokeWidth=".7" />
          ))}
          {front.map((a, i) => (
            <path key={a} transform={`rotate(${a} 60 44)`} d={`M60 ${i % 2 ? 14 : 9} L63.5 30 L56.5 30 Z`} fill={t.ink} stroke={FG} strokeWidth=".7" />
          ))}
        </g>
      )} />
      <path d="M60 -6 L64 30 L56 30 Z" fill={FG} stroke={FG} strokeWidth=".7" />
      <Fold d={d} draw={(t) => (
        <g>
          {/* 망토 */}
          <path d="M60 74 L44 62 L37 80 C22 84 8 96 3 120 H60 Z" fill={t.dark} stroke={FG} strokeWidth="1.4" />
          <path d="M60 86 L47 82 L42 120 H60 Z" fill={t.soft} stroke={G1} strokeWidth=".7" />
          <path d="M37 80 L26 120 M47 82 L42 120" stroke={G1} strokeWidth=".8" />
          <path d="M12 104 L10 112 M20 98 L18 108" stroke={G2} strokeWidth="1" />
          {/* 어깨 판 */}
          <path d="M37 82 L20 90 L14 103 L33 96 Z" fill={t.ink} stroke={FG} strokeWidth="1.2" />
          <path d="M33 85 L20 98" stroke={INK} strokeWidth=".7" />
          {/* 높은 깃 */}
          <path d="M44 62 L29 38 L32 66 L37 82 Z" fill={t.ink} stroke={FG} strokeWidth="1" />
          <path d="M31 48 L36 74" stroke={INK} strokeWidth=".7" />
          {/* 머리 반쪽 */}
          <path d="M60 12 C51 12 46 25 46 44 C46 60 52 71 60 78 Z" fill={t.ink} stroke={FG} strokeWidth="1.6" />
          <path d="M53 20 C49 32 49 52 54 66" stroke={t.side === 'L' ? G1 : FG} strokeWidth=".6" fill="none" />
          {/* 망토 끝 잉크 방울 */}
          <circle cx="24" cy="117" r="1.2" fill={G1} />
        </g>
      )} />
      <Seam y1={12} y2={120} />
      {/* 머리를 가르는 붉은 균열 */}
      <path className="ea-pulse" d="M60 18 L58.4 30 L61.4 38 L58.8 52 L61 66 L60 74" fill="none" stroke={RED} strokeWidth="1.3" />
      <path d="M58.4 30 L55 34 M61 52 L64 56" stroke={RED} strokeWidth=".7" />
      {/* 가슴의 역삼각 문장 */}
      <path d="M46 90 H74 L60 113 Z" fill={INK} stroke={FG} strokeWidth="1.4" />
      <path d="M50 93 H70 L60 109 Z" fill="none" stroke={G1} strokeWidth=".6" />
      <path className="ea-pulse" d="M54 95 H66 L60 105 Z" fill={RED} />
      {/* 오인쇄 광배 */}
      <g className="ea-misprint"><circle cx="60" cy="44" r="38" transform="translate(3 -2)" fill="none" stroke={RED} strokeWidth=".6" strokeDasharray="4 3" opacity=".55" /></g>
    </g>
  );
}

/** Portrait의 defs에 넣을 사본(오른쪽) 빗금 */
export function EnemyDefs({ d }: { d: string }) {
  return (
    <pattern id={`${d}-hr`} width="2.4" height="2.4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="2.4" height="2.4" fill={INK} />
      <path d="M0 0 V2.4" stroke="#f2f2ee" strokeWidth=".9" opacity=".85" />
    </pattern>
  );
}

export const NEW_ENEMY_ART: Record<string, (p: { d: string }) => JSX.Element> = {
  patrol: PatrolArt, mimicer: MimicerArt, phantom: PhantomArt, ark: ArkArt,
};
