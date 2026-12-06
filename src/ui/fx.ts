// 화면 위에 떠오르는 숫자, 축을 건너 날아가는 카드 등 연출
function rectOf(key: string): DOMRect | null {
  const el = document.querySelector(`[data-fx="${key}"]`);
  return el ? el.getBoundingClientRect() : null;
}
function layer(): HTMLElement {
  let l = document.getElementById('fx-layer');
  if (!l) {
    l = document.createElement('div');
    l.id = 'fx-layer';
    l.className = 'fx-layer';
    document.body.appendChild(l);
  }
  return l;
}

export function floatText(key: string, text: string, cls = '', dy = 0) {
  const r = rectOf(key);
  if (!r) return;
  const d = document.createElement('div');
  d.className = `float ${cls}`;
  d.textContent = text;
  d.style.left = `${r.left + r.width / 2 + (Math.random() * 30 - 15)}px`;
  d.style.top = `${r.top + r.height / 3 + dy}px`;
  layer().appendChild(d);
  d.animate(
    [
      { opacity: 0, transform: 'translate(-50%,-30%) scale(.5)' },
      { opacity: 1, transform: 'translate(-50%,-50%) scale(1.35)', offset: 0.15 },
      { opacity: 1, transform: 'translate(-50%,-70%) scale(1)', offset: 0.3 },
      { opacity: 1, transform: 'translate(-50%,-120%) scale(1)', offset: 0.78 },
      { opacity: 0, transform: 'translate(-50%,-160%) scale(1)' },
    ],
    { duration: 1400, easing: 'ease-out' },
  ).onfinish = () => d.remove();
}

export function shake(key: string, strong = false) {
  const el = document.querySelector(`[data-fx="${key}"]`) as HTMLElement | null;
  if (!el) return;
  const a = strong ? 10 : 6;
  el.animate(
    [
      { transform: 'translateX(0)', filter: 'invert(0)' },
      { transform: `translateX(-${a}px)`, filter: 'invert(1)' },
      { transform: `translateX(${a}px)`, filter: 'invert(0)' },
      { transform: `translateX(-${a / 2}px)` },
      { transform: 'translateX(0)' },
    ],
    { duration: 320 },
  );
}

export function pulse(key: string) {
  const el = document.querySelector(`[data-fx="${key}"]`) as HTMLElement | null;
  el?.animate([{ filter: 'invert(1)' }, { filter: 'invert(0)' }], { duration: 420 });
}

/** from → to 로 카드 유령이 날아간다. 거울 축을 지나며 흑백이 반전된다. */
export function fly(from: string, to: string, label: string, startInverted = false) {
  const a = rectOf(from);
  const b = rectOf(to);
  if (!a || !b) return;
  const d = document.createElement('div');
  d.className = `flyghost ${startInverted ? 'inv' : ''}`;
  d.textContent = label;
  const sx = a.left + a.width / 2 - 48;
  const sy = a.top + a.height / 2 - 64;
  const ex = b.left + b.width / 2 - 48;
  const ey = b.top + b.height / 2 - 64;
  d.style.left = '0px';
  d.style.top = '0px';
  layer().appendChild(d);
  const fg = getComputedStyle(document.documentElement).getPropertyValue('--fg').trim() || '#f2f2ee';
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#050505';
  const c1 = startInverted ? [fg, bg] : [bg, fg];
  d.animate(
    [
      { transform: `translate(${sx}px,${sy}px) scale(.6) rotateY(0deg)`, opacity: 0, background: c1[0], color: c1[1] },
      { transform: `translate(${sx}px,${sy - 30}px) scale(1) rotateY(0deg)`, opacity: 1, offset: 0.15 },
      { transform: `translate(${(sx + ex) / 2}px,${Math.min(sy, ey) - 80}px) scale(1.1) rotateY(90deg)`, offset: 0.5, background: c1[0], color: c1[1] },
      { transform: `translate(${(sx + ex) / 2}px,${Math.min(sy, ey) - 80}px) scale(1.1) rotateY(90deg)`, offset: 0.51, background: c1[1], color: c1[0] },
      { transform: `translate(${ex}px,${ey}px) scale(.8) rotateY(180deg)`, opacity: 1, offset: 0.9, background: c1[1], color: c1[0] },
      { transform: `translate(${ex}px,${ey}px) scale(.5) rotateY(180deg)`, opacity: 0, background: c1[1], color: c1[0] },
    ],
    { duration: 900, easing: 'cubic-bezier(.5,0,.3,1)' },
  ).onfinish = () => d.remove();
}

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function spawnAt(key: string, cls: string): [HTMLElement, DOMRect] | null {
  const r = rectOf(key);
  if (!r) return null;
  const d = document.createElement('div');
  d.className = `fxo ${cls}`;
  d.style.left = `${r.left}px`;
  d.style.top = `${r.top}px`;
  d.style.width = `${r.width}px`;
  d.style.height = `${r.height}px`;
  layer().appendChild(d);
  return [d, r];
}

/** 피해: 대상 위로 베기 궤적이 촤악 지나간다. 큰 피해는 교차 두 줄 + 파편. */
export function slash(key: string, big = false, hurtMe = false) {
  const s = spawnAt(key, `slash ${hurtMe ? 'me' : ''}`);
  if (!s) return;
  const [box] = s;
  const lines = big ? [-28, 24] : [-28];
  lines.forEach((deg, i) => {
    const l = document.createElement('i');
    l.className = 'sl';
    l.style.transform = `translate(-50%,-50%) rotate(${deg}deg)`;
    box.appendChild(l);
    l.animate(
      [
        { clipPath: 'inset(0 100% 0 0)', opacity: 1, height: '7px' },
        { clipPath: 'inset(0 0 0 0)', opacity: 1, height: '7px', offset: 0.22 },
        { clipPath: 'inset(0 0 0 0)', opacity: 1, height: '5px', offset: 0.55 },
        { clipPath: 'inset(0 0 0 0)', opacity: 0, height: '1px' },
      ],
      { duration: 760, delay: i * 120, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' },
    );
  });
  const n = big ? 16 : 9;
  for (let k = 0; k < n; k++) {
    const p = document.createElement('b');
    p.className = 'spark';
    box.appendChild(p);
    const a = (-28 + (Math.random() * 60 - 30)) * (Math.PI / 180) + (Math.random() < 0.5 ? Math.PI : 0);
    const dist = 60 + Math.random() * 90;
    p.animate(
      [
        { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * dist}px), calc(-50% + ${Math.sin(a) * dist}px)) scale(.2)`, opacity: 0 },
      ],
      { duration: 420 + Math.random() * 200, delay: 80, easing: 'ease-out', fill: 'both' },
    );
  }
  box.animate([{ opacity: 1 }, { opacity: 1 }], { duration: 900 }).onfinish = () => box.remove();
}

/** 차폐: 육각 방벽이 펼쳐졌다 사라진다. */
export function guard(key: string) {
  const s = spawnAt(key, 'guard');
  if (!s) return;
  const [box] = s;
  box.animate(
    [
      { transform: 'scale(.7)', opacity: 0 },
      { transform: 'scale(1.06)', opacity: 1, offset: 0.25 },
      { transform: 'scale(1.02)', opacity: 1, offset: 0.6 },
      { transform: 'scale(1.18)', opacity: 0 },
    ],
    { duration: 900, easing: 'ease-out' },
  ).onfinish = () => box.remove();
}

/** 버프는 위로 솟는 꺾쇠, 디버프는 아래로 흘러내리는 꺾쇠 + 붉은 잔떨림. */
export function statusFx(key: string, good: boolean) {
  const s = spawnAt(key, `stat ${good ? 'up' : 'down'}`);
  if (!s) return;
  const [box] = s;
  for (let k = 0; k < 3; k++) {
    const c = document.createElement('i');
    box.appendChild(c);
    c.style.left = `${30 + k * 20}%`;
    const from = good ? 30 : -30, to = good ? -60 : 60;
    c.animate(
      [
        { transform: `translate(-50%, ${from}px)`, opacity: 0 },
        { opacity: 1, offset: 0.3 },
        { transform: `translate(-50%, ${to}px)`, opacity: 0 },
      ],
      { duration: 800, delay: k * 110, easing: 'ease-out', fill: 'both' },
    );
  }
  const el = document.querySelector(`[data-fx="${key}"]`) as HTMLElement | null;
  if (el && !good) el.animate([{ filter: 'none' }, { filter: 'sepia(1) saturate(4) hue-rotate(-40deg) brightness(.8)' }, { filter: 'none' }], { duration: 520 });
  if (el && good) el.animate([{ filter: 'none' }, { filter: 'brightness(1.6)' }, { filter: 'none' }], { duration: 480 });
  box.animate([{ opacity: 1 }, { opacity: 1 }], { duration: 1150 }).onfinish = () => box.remove();
}

/** 화면 전체가 짧게 번쩍인다. hurt = 내가 맞음(붉은 테두리), hit = 큰 타격(흰 섬광) */
export function flash(kind: 'hurt' | 'hit') {
  const d = document.createElement('div');
  d.className = `fx-flash ${kind}`;
  layer().appendChild(d);
  d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: kind === 'hurt' ? 520 : 260, easing: 'ease-out' }).onfinish = () => d.remove();
  const root = document.querySelector('.field') as HTMLElement | null;
  root?.animate(
    [{ transform: 'translate(0,0)' }, { transform: 'translate(-6px,3px)' }, { transform: 'translate(5px,-3px)' }, { transform: 'translate(-3px,2px)' }, { transform: 'translate(0,0)' }],
    { duration: kind === 'hurt' ? 340 : 240 },
  );
}

/** 적이 행동할 때 화면(나) 쪽으로 한 번 달려들었다 돌아온다 */
export function lunge(key: string) {
  const el = document.querySelector(`[data-fx="${key}"]`) as HTMLElement | null;
  el?.animate(
    [
      { transform: 'translateY(0) scale(1)', filter: 'none' },
      { transform: 'translateY(-14px) scale(.94)', filter: 'none', offset: 0.35 },
      { transform: 'translateY(90px) scale(1.55)', filter: 'brightness(1.3) drop-shadow(0 0 24px rgba(255,74,58,.6))', offset: 0.58 },
      { transform: 'translateY(80px) scale(1.5)', filter: 'brightness(1.1)', offset: 0.68 },
      { transform: 'translateY(0) scale(1)', filter: 'none' },
    ],
    { duration: 640, easing: 'cubic-bezier(.4,0,.2,1)' },
  );
}

// ── 1인칭 전투 연출 ─────────────────────────────

/** 내 공격: 화면 아래(내 손)에서 적에게 빛줄기가 꽂히고 착탄 고리가 퍼진다 */
export function shot(to: string, big = false) {
  const b = rectOf(to);
  if (!b) return;
  const sx = window.innerWidth / 2 + (Math.random() * 160 - 80);
  const sy = window.innerHeight - 220;
  const ex = b.left + b.width / 2 + (Math.random() * 40 - 20);
  const ey = b.top + b.height * 0.4;
  const len = Math.hypot(ex - sx, ey - sy);
  const ang = Math.atan2(ey - sy, ex - sx) * 180 / Math.PI;
  const d = document.createElement('div');
  d.className = `fp-shot ${big ? 'big' : ''}`;
  d.style.left = `${sx}px`;
  d.style.top = `${sy}px`;
  d.style.width = `${len}px`;
  d.style.transform = `rotate(${ang}deg)`;
  layer().appendChild(d);
  d.animate(
    [{ clipPath: 'inset(0 100% 0 0)', opacity: 1 }, { clipPath: 'inset(0 0 0 0)', opacity: 1, offset: 0.45 }, { clipPath: 'inset(0 0 0 100%)', opacity: 0 }],
    { duration: 260, easing: 'cubic-bezier(.2,.7,.3,1)' },
  ).onfinish = () => d.remove();
  const ring = document.createElement('div');
  ring.className = 'fp-impact';
  ring.style.left = `${ex}px`;
  ring.style.top = `${ey}px`;
  layer().appendChild(ring);
  ring.animate(
    [{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 1 }, { transform: `translate(-50%,-50%) scale(${big ? 2.6 : 1.8})`, opacity: 0 }],
    { duration: 420, delay: 100, easing: 'cubic-bezier(.1,.8,.3,1)', fill: 'both' },
  ).onfinish = () => ring.remove();
}

/** 맞은 적이 뒤로 밀려났다 돌아온다 (큰 피해는 더 멀리, 잠깐 멈칫) */
export function knock(key: string, big = false) {
  const el = document.querySelector(`[data-fx="${key}"] .figure`) as HTMLElement | null;
  if (!el) return;
  const k = big ? 1 : 0.55;
  el.animate(
    [
      { transform: 'translateY(0) scale(1)', filter: 'brightness(1)' },
      { transform: `translateY(${-18 * k}px) scale(${1 - 0.14 * k})`, filter: 'brightness(3) contrast(1.4)', offset: 0.12 },
      { transform: `translateY(${-18 * k}px) scale(${1 - 0.14 * k})`, filter: 'brightness(1.4)', offset: big ? 0.3 : 0.18 },
      { transform: 'translateY(2px) scale(1.01)', filter: 'brightness(1)', offset: 0.75 },
      { transform: 'translateY(0) scale(1)', filter: 'brightness(1)' },
    ],
    { duration: big ? 560 : 420, easing: 'cubic-bezier(.2,.8,.3,1)' },
  );
  // 반동: 내 시야가 앞으로 살짝 밀렸다 돌아온다
  const field = document.querySelector('.field') as HTMLElement | null;
  field?.animate(
    [{ transform: 'none' }, { transform: `scale(${big ? 1.025 : 1.012}) translateY(${big ? 6 : 3}px)` }, { transform: 'none' }],
    { duration: big ? 300 : 220, easing: 'ease-out' },
  );
}

/** 내가 맞음: 시야 유리에 금이 가고 화면이 기울며 흔들린다 */
export function crack(big = false) {
  const field = document.querySelector('.field') as HTMLElement | null;
  if (!field) return;
  const r = field.getBoundingClientRect();
  const cx = r.left + r.width * (0.3 + Math.random() * 0.4);
  const cy = r.top + r.height * (0.3 + Math.random() * 0.35);
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'fp-crack');
  svg.setAttribute('width', String(window.innerWidth));
  svg.setAttribute('height', String(window.innerHeight));
  const arms = big ? 9 : 6;
  let dpath = '';
  for (let i = 0; i < arms; i++) {
    let a = (i / arms) * Math.PI * 2 + Math.random() * 0.5;
    let x = cx, y = cy;
    dpath += `M${x} ${y}`;
    const seg = 3 + Math.floor(Math.random() * 3);
    for (let s = 0; s < seg; s++) {
      const l = (big ? 70 : 46) + Math.random() * 60;
      a += Math.random() * 0.6 - 0.3;
      x += Math.cos(a) * l; y += Math.sin(a) * l;
      dpath += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
    }
  }
  const p = document.createElementNS(NS, 'path');
  p.setAttribute('d', dpath);
  svg.appendChild(p);
  const c = document.createElementNS(NS, 'circle');
  c.setAttribute('cx', String(cx)); c.setAttribute('cy', String(cy)); c.setAttribute('r', big ? '26' : '16');
  svg.appendChild(c);
  layer().appendChild(svg);
  svg.animate([{ opacity: 1 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }], { duration: big ? 1500 : 1100, easing: 'ease-in' }).onfinish = () => svg.remove();
  const rot = (Math.random() < 0.5 ? -1 : 1) * (big ? 1.6 : 0.9);
  field.animate(
    [
      { transform: 'none' },
      { transform: `translate(${big ? -16 : -9}px, ${big ? 10 : 6}px) rotate(${rot}deg) scale(1.03)` },
      { transform: `translate(${big ? 12 : 7}px, -6px) rotate(${-rot / 2}deg) scale(1.015)` },
      { transform: 'translate(-4px, 2px) rotate(0deg)' },
      { transform: 'none' },
    ],
    { duration: big ? 520 : 380, easing: 'ease-out' },
  );
}
