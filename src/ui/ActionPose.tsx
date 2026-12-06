// 1인칭 행동 자세: 카드를 고르면 화면 아래에서 내 팔(기계 건틀릿)과 장비가 올라와
// 그 카드만의 자세를 잡는다. 얼굴·사람 형상은 그리지 않고 흑백 선화 + 강조색 하나만 쓴다.
import { useLayoutEffect, useRef, type ReactNode } from 'react';
import type { CardDef } from '../game/types';

const W = 1000;
const H = 340;
const FG = 'var(--fg)';
const ARM = '#0b0b0b';
const ATK = '#ffffff';
const BLK = 'var(--kw-blk)';
const MIR = 'var(--accent)';
const RED = 'var(--danger)';
const ERO = 'var(--ero, #a974ff)';

/** 화면 가장자리(bx,by)에서 손목(wx,wy)까지 뻗은 장갑 팔. 손등 판과 관절 줄이 붙는다. */
function Arm({ bx, by, wx, wy, w = 104, fist = false, ghost = false, flip = false }: { bx: number; by: number; wx: number; wy: number; w?: number; fist?: boolean; ghost?: boolean; flip?: boolean }) {
  const L = Math.hypot(wx - bx, wy - by);
  const a = (Math.atan2(wy - by, wx - bx) * 180) / Math.PI;
  const h = w / 2;
  const t = h * 0.62;
  const plates = [0.28, 0.5, 0.72].map((k) => L * k);
  const s = flip ? -1 : 1;
  return (
    <g transform={`translate(${bx} ${by}) rotate(${a})`} className={`pose-arm ${ghost ? 'ghost' : ''}`}>
      <path d={`M0 ${-h} L${L} ${-t} L${L} ${t} L0 ${h} Z`} fill={ghost ? 'none' : ARM} stroke={FG} strokeWidth={1.6} strokeDasharray={ghost ? '6 5' : undefined} />
      {!ghost && plates.map((p, i) => <path key={i} d={`M${p} ${-h + (h - t) * (p / L) + 3} L${p + 10} ${s * 0} L${p} ${h - (h - t) * (p / L) - 3}`} fill="none" stroke={FG} strokeOpacity={0.35} strokeWidth={1} />)}
      {!ghost && <path d={`M${L * 0.1} ${-h * 0.4} L${L * 0.9} ${-t * 0.4}`} stroke={FG} strokeOpacity={0.18} strokeWidth={6} />}
      {/* 손: 주먹이면 각진 덩어리, 아니면 손바닥 판 */}
      {fist ? (
        <g>
          <path d={`M${L - 6} ${-t - 8} L${L + t * 1.3} ${-t - 2} L${L + t * 1.5} ${t + 2} L${L - 6} ${t + 8} Z`} fill={ghost ? 'none' : ARM} stroke={FG} strokeWidth={1.8} strokeDasharray={ghost ? '6 5' : undefined} />
          {[0.25, 0.5, 0.75].map((k) => <line key={k} x1={L + t * 0.9} y1={-t + k * 2 * t} x2={L + t * 1.42} y2={-t + k * 2 * t} stroke={FG} strokeOpacity={0.6} strokeWidth={1.4} />)}
          <path d={`M${L + 4} ${-t * 0.6} L${L + t * 0.7} ${-t * 0.5}`} stroke={FG} strokeOpacity={0.35} strokeWidth={5} />
        </g>
      ) : (
        <g>
          <path d={`M${L - 6} ${-t - 10} L${L + t * 1.05} ${-t - 16} L${L + t * 1.15} ${t + 16} L${L - 6} ${t + 10} Z`} fill={ghost ? 'none' : ARM} stroke={FG} strokeWidth={1.8} strokeDasharray={ghost ? '6 5' : undefined} />
          {[-0.72, -0.24, 0.24, 0.72].map((k) => <g key={k} opacity={ghost ? 0.4 : 1}>
            <line x1={L + t * 1.15} y1={k * (t + 12)} x2={L + t * 1.75} y2={k * (t + 18)} stroke={FG} strokeWidth={9} strokeLinecap="round" />
            <line x1={L + t * 1.15} y1={k * (t + 12)} x2={L + t * 1.75} y2={k * (t + 18)} stroke={ARM} strokeWidth={5} strokeLinecap="round" />
            <circle cx={L + t * 1.42} cy={k * (t + 15)} r={1.6} fill={FG} />
          </g>)}
          <line x1={L + t * 0.15} y1={-t * 0.5} x2={L + t * 0.15} y2={t * 0.5} stroke={MIR} strokeOpacity={0.6} strokeWidth={2} />
        </g>
      )}
      <circle cx={L * 0.5} cy={0} r={3} fill={MIR} opacity={ghost ? 0.4 : 0.9} />
    </g>
  );
}

const Blade = ({ x, y, a, len = 230, c = ATK, wide = 14, jag = false, dashed = false }: { x: number; y: number; a: number; len?: number; c?: string; wide?: number; jag?: boolean; dashed?: boolean }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} className="pose-tool">
    <rect x={-10} y={-6} width={26} height={12} fill={ARM} stroke={FG} />
    {jag ? (
      <path d={`M16 ${-wide / 2} L${len * 0.3} ${-wide} L${len * 0.42} ${-2} L${len * 0.6} ${-wide * 0.9} L${len * 0.72} 0 L${len} 0 L${len * 0.7} ${wide / 2} L${len * 0.5} ${wide * 0.2} L${len * 0.35} ${wide} L16 ${wide / 2} Z`} fill={c} stroke={RED} strokeWidth={1.2} />
    ) : (
      <path d={`M16 ${-wide / 2} L${len - 30} ${-wide / 2} L${len} 0 L${len - 30} ${wide / 2} L16 ${wide / 2} Z`} fill={dashed ? 'none' : c} stroke={dashed ? c : FG} strokeWidth={dashed ? 1.6 : 0.8} strokeDasharray={dashed ? '8 5' : undefined} />
    )}
    {!dashed && !jag && <line x1={24} y1={0} x2={len - 26} y2={0} stroke={ARM} strokeOpacity={0.5} />}
    <line x1={16} y1={-wide / 2 - 2} x2={len - 30} y2={-wide / 2 - 2} stroke={c} strokeOpacity={0.5} strokeWidth={6} />
  </g>
);

const hex = (cx: number, cy: number, r: number) => Array.from({ length: 6 }, (_, i) => { const t = (Math.PI / 3) * i + Math.PI / 6; return `${(cx + r * Math.cos(t)).toFixed(1)},${(cy + r * Math.sin(t)).toFixed(1)}`; }).join(' ');
const Shield = ({ cx, cy, r = 120, c = BLK, invert = false }: { cx: number; cy: number; r?: number; c?: string; invert?: boolean }) => (
  <g className="pose-tool">
    <polygon points={hex(cx, cy, r)} fill={invert ? FG : 'rgba(143,179,255,.08)'} stroke={c} strokeWidth={2.4} />
    {[-1, 0, 1].map((i) => <polygon key={i} points={hex(cx + i * r * 0.5, cy + (i === 0 ? 0 : r * 0.29), r * 0.28)} fill="none" stroke={invert ? ARM : c} strokeOpacity={0.55} />)}
    <polygon points={hex(cx, cy, r * 0.8)} fill="none" stroke={invert ? ARM : c} strokeOpacity={0.4} strokeDasharray="4 6" />
  </g>
);

const Rings = ({ cx, cy, n = 3, r = 40, c = MIR, gap = 26, dash = false }: { cx: number; cy: number; n?: number; r?: number; c?: string; gap?: number; dash?: boolean }) => (
  <g className="pose-rings">
    {Array.from({ length: n }, (_, i) => <circle key={i} cx={cx} cy={cy} r={r + i * gap} fill="none" stroke={c} strokeOpacity={1 - i * 0.25} strokeWidth={2 - i * 0.4} strokeDasharray={dash ? '10 8' : undefined} style={{ animationDelay: `${i * 0.18}s` }} />)}
  </g>
);

const Barrel = ({ x, y, a, len = 260, c = ATK }: { x: number; y: number; a: number; len?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} className="pose-tool">
    <rect x={-20} y={-18} width={70} height={36} fill={ARM} stroke={FG} strokeWidth={1.6} />
    <rect x={50} y={-9} width={len - 50} height={18} fill={ARM} stroke={FG} strokeWidth={1.4} />
    {[0.35, 0.55, 0.75].map((k) => <rect key={k} x={50 + (len - 50) * k} y={-12} width={8} height={24} fill={FG} />)}
    <circle cx={len + 4} cy={0} r={7} fill={c} />
    <line x1={len + 12} y1={0} x2={len + 260} y2={0} stroke={c} strokeOpacity={0.35} strokeDasharray="3 7" />
  </g>
);

const Lens = ({ cx, cy, r = 62 }: { cx: number; cy: number; r?: number }) => (
  <g className="pose-tool">
    <circle cx={cx} cy={cy} r={r} fill="rgba(70,232,192,.05)" stroke={FG} strokeWidth={2} />
    <circle cx={cx} cy={cy} r={r * 0.62} fill="none" stroke={MIR} strokeWidth={1.4} />
    {Array.from({ length: 6 }, (_, i) => { const t = (Math.PI / 3) * i; return <line key={i} x1={cx + Math.cos(t) * r * 0.62} y1={cy + Math.sin(t) * r * 0.62} x2={cx + Math.cos(t + 0.9) * r * 0.2} y2={cy + Math.sin(t + 0.9) * r * 0.2} stroke={MIR} strokeOpacity={0.7} />; })}
    {Array.from({ length: 24 }, (_, i) => { const t = (Math.PI / 12) * i; const r2 = i % 6 === 0 ? r + 14 : r + 6; return <line key={`t${i}`} x1={cx + Math.cos(t) * (r + 2)} y1={cy + Math.sin(t) * (r + 2)} x2={cx + Math.cos(t) * r2} y2={cy + Math.sin(t) * r2} stroke={FG} strokeOpacity={0.6} />; })}
  </g>
);

const Diamond = ({ cx, cy, r = 46, c = MIR, split = true }: { cx: number; cy: number; r?: number; c?: string; split?: boolean }) => (
  <g className="pose-tool">
    <path d={`M${cx} ${cy - r} L${cx + r * 0.7} ${cy} L${cx} ${cy + r} L${cx - r * 0.7} ${cy} Z`} fill="none" stroke={c} strokeWidth={2} />
    {split && <path d={`M${cx} ${cy - r} L${cx} ${cy + r} L${cx - r * 0.7} ${cy} Z`} fill={c} fillOpacity={0.85} />}
    <line x1={cx} y1={cy - r - 26} x2={cx} y2={cy + r + 26} stroke={c} strokeOpacity={0.5} strokeDasharray="2 5" />
  </g>
);

const Bolts = ({ cx, cy, c = '#a6e07a' }: { cx: number; cy: number; c?: string }) => (
  <g className="pose-rings">
    {[-60, -20, 20, 60].map((dx, i) => <path key={i} d={`M${cx + dx * 0.3} ${cy - 20} l${dx * 0.5} -40 l-10 14 l${dx * 0.4} -44`} fill="none" stroke={c} strokeWidth={2} style={{ animationDelay: `${i * 0.1}s` }} />)}
  </g>
);

/** 카드마다 고유한 자세. 없으면 카드 성격(공격·방어·자기)으로 고른다. */
const POSES: Record<string, () => ReactNode> = {
  // 절단: 오른팔로 칼날을 어깨 위로 비스듬히 치켜든다
  cut: () => <><Arm bx={810} by={450} wx={700} wy={210} /><Blade x={735} y={200} a={-128} len={240} /></>,
  // 차폐 전개: 두 팔을 앞으로 내밀어 육각 방벽을 편다
  guard: () => <><Shield cx={500} cy={170} r={128} /><Arm bx={190} by={450} wx={360} wy={225} /><Arm bx={810} by={450} wx={640} wy={225} flip /></>,
  // 관측: 왼손으로 렌즈를 눈앞에 든다
  observe: () => <><Arm bx={190} by={450} wx={330} wy={210} /><Lens cx={420} cy={160} /></>,
  // 이중 절개: 양손 칼날을 X자로 교차
  double: () => <><Arm bx={190} by={450} wx={360} wy={230} fist /><Arm bx={810} by={450} wx={640} wy={230} fist /><Blade x={380} y={225} a={-40} len={250} /><Blade x={620} y={225} a={-140} len={250} /></>,
  // 충격 파동: 두 손바닥을 모아 앞으로, 사이에서 파동이 퍼진다
  wave: () => <><Rings cx={500} cy={190} n={4} r={30} gap={34} c={ATK} /><Arm bx={190} by={450} wx={410} wy={215} /><Arm bx={810} by={450} wx={590} wy={215} flip /></>,
  // 집중 가속: 오른 주먹을 가슴 앞에 쥐고 전류가 튄다
  focus: () => <><Arm bx={810} by={450} wx={560} wy={250} fist /><Bolts cx={600} cy={230} /><Rings cx={600} cy={250} n={2} r={44} gap={22} c="#a6e07a" dash /></>,
  // 관통 사격: 오른팔 끝 포신을 정면 조준
  pierce: () => <><Arm bx={810} by={450} wx={720} wy={270} fist /><Barrel x={720} y={262} a={-160} len={250} /><Rings cx={500} cy={150} n={1} r={22} c={RED} /></>,
  // 교란: 왼손이 흔들리며 잔상이 흩어진다
  feint: () => <><Arm bx={190} by={450} wx={300} wy={190} ghost /><Arm bx={190} by={450} wx={360} wy={230} ghost /><Arm bx={190} by={450} wx={330} wy={205} /><Rings cx={420} cy={180} n={2} r={20} gap={18} c="var(--kw-deb)" dash /></>,
  // 모방 참격: 오른손 칼날과, 왼쪽에 거울로 비친 점선 칼날
  mimicSlash: () => <><Arm bx={810} by={450} wx={690} wy={215} /><Blade x={720} y={205} a={-125} len={230} /><Arm bx={190} by={450} wx={310} wy={215} ghost /><Blade x={280} y={205} a={-55} len={230} c={MIR} dashed /><line x1={500} y1={20} x2={500} y2={330} stroke={MIR} strokeOpacity={0.35} strokeDasharray="2 6" /></>,
  // 자아 정돈: 두 손을 모아 작은 마름모(자아)를 받친다
  compose: () => <><Arm bx={190} by={450} wx={420} wy={265} /><Arm bx={810} by={450} wx={580} wy={265} flip /><Diamond cx={500} cy={185} r={42} /></>,
  // 잔상 복제: 오른팔 뒤로 점선 분신 팔 둘이 따라온다
  afterimage: () => <><Arm bx={810} by={450} wx={560} wy={170} ghost /><Arm bx={810} by={450} wx={610} wy={205} ghost /><Arm bx={810} by={450} wx={660} wy={240} /><Rings cx={540} cy={160} n={2} r={18} gap={16} c={MIR} dash /></>,
  // 쌍둥이 베기: 양손 칼날을 나란히 거울 대칭으로
  twin: () => <><Arm bx={190} by={450} wx={330} wy={220} /><Arm bx={810} by={450} wx={670} wy={220} /><Blade x={350} y={212} a={-100} len={200} c={MIR} /><Blade x={650} y={212} a={-80} len={200} /></>,
  // 대칭 반격: 두 팔을 교차해 세로 거울 판을 세운다
  symmetry: () => <><rect x={470} y={40} width={60} height={240} fill="rgba(70,232,192,.08)" stroke={MIR} strokeWidth={2} className="pose-tool" /><line x1={500} y1={40} x2={500} y2={280} stroke={MIR} /><Arm bx={190} by={450} wx={540} wy={220} /><Arm bx={810} by={450} wx={460} wy={240} flip /></>,
  // 원형의 닻: 두 주먹으로 고리를 바닥에 내리꽂는다
  anchor: () => <><g className="pose-tool"><circle cx={500} cy={250} r={70} fill="none" stroke={BLK} strokeWidth={3} /><line x1={500} y1={120} x2={500} y2={330} stroke={FG} strokeWidth={6} /><path d="M440 300 Q500 350 560 300" fill="none" stroke={FG} strokeWidth={6} /></g><Arm bx={190} by={450} wx={440} wy={140} fist /><Arm bx={810} by={450} wx={560} wy={140} fist /></>,
  // 거울 균열: 주먹으로 거울 조각을 깨뜨린다
  crack: () => <><g className="pose-tool"><path d="M400 60 L600 80 L590 270 L410 250 Z" fill="rgba(242,242,238,.06)" stroke={FG} strokeWidth={1.6} /><path d="M520 170 L460 90 M520 170 L580 120 M520 170 L470 240 M520 170 L585 230 M520 170 L430 170" stroke={ERO} strokeWidth={1.8} /></g><Arm bx={810} by={450} wx={560} wy={190} fist /></>,
  // 반전 장벽: 흑백이 뒤집힌 방벽을 한 손으로 든다
  invert: () => <><Shield cx={440} cy={175} r={110} c={FG} invert /><Arm bx={190} by={450} wx={330} wy={245} /></>,
  // 순찰 사격: 왼팔 작은 방패 + 오른팔 소총
  patrolShot: () => <><Shield cx={300} cy={210} r={70} /><Arm bx={190} by={450} wx={260} wy={260} /><Arm bx={810} by={450} wx={740} wy={280} fist /><Barrel x={740} y={272} a={-165} len={200} /></>,
  // 불확정 일격: 들쭉날쭉 불안정한 칼날
  wildStrike: () => <><Arm bx={810} by={450} wx={690} wy={220} /><Blade x={720} y={210} a={-140} len={250} jag wide={20} /></>,
  // 침묵 신호: 손을 들어 신호를 끊는 고리
  silence: () => <><Arm bx={190} by={450} wx={360} wy={190} /><Rings cx={440} cy={150} n={3} r={26} gap={20} c="var(--kw-deb)" /><line x1={395} y1={105} x2={485} y2={195} stroke="var(--kw-deb)" strokeWidth={3} /></>,
  // 굴절 포식: 손바닥을 펴 소용돌이를 빨아들인다
  devour: () => <><g className="pose-rings"><path d="M500 170 m-80 0 a80 80 0 1 1 80 80 a56 56 0 1 1 -56 -56 a34 34 0 1 1 34 34" fill="none" stroke={ERO} strokeWidth={2} /></g><Arm bx={810} by={450} wx={600} wy={230} /></>,
  // 팬텀 잔향: 반투명한 팔이 같은 동작을 되풀이
  phantomEcho: () => <><Arm bx={810} by={450} wx={640} wy={200} ghost /><Arm bx={810} by={450} wx={680} wy={240} ghost /><Rings cx={560} cy={180} n={3} r={16} gap={20} c="var(--kw-ech)" dash /></>,
  // 잔상 낙하: 손을 위로 들어 조각을 쏟아낸다
  shardRain: () => <><Arm bx={190} by={450} wx={420} wy={120} /><g className="pose-rings">{[120, 260, 400, 560, 700, 840].map((x, i) => <path key={x} d={`M${x} ${30 + (i % 2) * 40} l10 34 l-10 10 l-10 -10 Z`} fill={FG} style={{ animationDelay: `${i * 0.08}s` }} />)}</g></>,
  // 모사: 두 손을 마주 대 거울 축을 만든다
  mimic: () => <><Arm bx={190} by={450} wx={440} wy={200} /><Arm bx={810} by={450} wx={560} wy={200} ghost /><Diamond cx={500} cy={150} r={56} /></>,
};

function fallback(d: CardDef) {
  if (d.target === 'all') return POSES.wave;
  if (d.dmg && d.block) return POSES.patrolShot;
  if (d.dmg) return POSES.cut;
  if (d.block) return POSES.guard;
  return POSES.focus;
}

export type PoseMode = 'peek' | 'ready' | 'strike';

const X = 'translateX(-50%)';
function runPose(el: HTMLElement, mode: PoseMode): Animation[] {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    el.style.transform = `${X} translateY(${mode === 'peek' ? 58 : mode === 'strike' ? 105 : 0}%)`;
    return [];
  }
  if (mode === 'strike') {
    return [el.animate(
      [
        { transform: `${X} translateY(20%)` },
        { transform: `${X} translateY(-6%) scale(1.12)`, offset: 0.22 },
        { transform: `${X} translateY(-3%) scale(1.08)`, offset: 0.38 },
        { transform: `${X} translateY(105%)` },
      ],
      { duration: 620, easing: 'cubic-bezier(.3,0,.3,1)', fill: 'forwards' },
    )];
  }
  const y = mode === 'peek' ? 58 : 0;
  const rise = el.animate([{ transform: `${X} translateY(100%)` }, { transform: `${X} translateY(${y}%)` }], { duration: mode === 'peek' ? 280 : 320, easing: 'cubic-bezier(.2,1.2,.4,1)', fill: 'forwards' });
  if (mode !== 'ready') return [rise];
  const sway = el.animate(
    [{ transform: `${X} translateY(0) rotate(0deg)` }, { transform: `${X} translateY(6px) rotate(.4deg)` }, { transform: `${X} translateY(0) rotate(0deg)` }],
    { duration: 3200, delay: 320, iterations: Infinity, easing: 'ease-in-out' },
  );
  return [rise, sway];
}

export function ActionPose({ def, mode }: { def: CardDef | null; mode: PoseMode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!ref.current) return;
    const anims = runPose(ref.current, mode);
    return () => anims.forEach((a) => a.cancel());
  }, [mode, def?.id]);
  if (!def || def.unplayable) return null;
  const draw = POSES[def.id] ?? fallback(def);
  return (
    <div ref={ref} className={`action-pose ${mode}`} aria-hidden>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax meet">
        {draw()}
      </svg>
    </div>
  );
}
