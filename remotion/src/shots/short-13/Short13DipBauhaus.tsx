import React from 'react';
import { AbsoluteFill, Easing, useCurrentFrame } from 'remotion';
import { FONT_DISPLAY } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG
// =============================================================================
export const compositionConfig = {
  id: 'Short13DipBauhaus',
  durationInSeconds: 84,
  fps: 30,
  width: 1080,
  height: 1920,
};

// "The Dip" in a flat Bauhaus / Constructivist poster style. Primitive shapes only, flat fills,
// hard edges, no gradients/shadows/3D. Shapes snap in on an overshooting spring; scenes change
// through a hard diagonal black wipe. Bottom third stays empty except the caption plate.
// Every scene is a pure function of GLOBAL seconds (t = frame / 30), keyed to the real word
// times in vo.gen.ts. Last frame == frame 0 (seamless loop).

// Set false for the pure no-text poster version (voice carries the words).
const SHOW_CAPTIONS = true;

const CREAM = '#F7F4EB';
const RED = '#D62A1E';
const BLACK = '#111111';
const MUSTARD = '#E2A721';
const BLUE = '#1F4FA3';

const INOUT = Easing.bezier(0.37, 0, 0.63, 1);
const IN = Easing.bezier(0.55, 0, 1, 0.45);
const WIPE = Easing.bezier(0.7, 0, 0.3, 1);

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const p = (t: number, a: number, b: number) => clamp01((t - a) / Math.max(0.0001, b - a));
const eio = (t: number, a: number, b: number) => INOUT(p(t, a, b));
const ein = (t: number, a: number, b: number) => IN(p(t, a, b));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
// Springy snap: 0 before t0, overshoots to ~1.24 at +0.16 s, settled by ~+0.6 s.
const sp = (t: number, t0: number) => {
  const d = t - t0;
  return d <= 0 ? 0 : 1 - Math.exp(-9 * d) * Math.cos(20 * d);
};
// Short decaying wobble, 0 at rest.
const pulse = (t: number, t0: number) => {
  const d = t - t0;
  return d <= 0 ? 0 : Math.exp(-7 * d) * Math.sin(20 * d);
};
// Exit multiplier: 1 → 0 over [a, a+dur].
const gone = (t: number, a: number, dur = 0.22) => 1 - ein(t, a, a + dur);
const deg = (a: number) => (a * Math.PI) / 180;

// =============================================================================
// PRIMITIVES
// =============================================================================
const Circ: React.FC<{ x: number; y: number; r: number; fill?: string; k?: number }> = ({ x, y, r, fill = RED, k = 1 }) =>
  k <= 0.001 ? null : <circle cx={x} cy={y} r={Math.max(0, r * k)} fill={fill} />;

const Ring: React.FC<{ x: number; y: number; r: number; w: number; k?: number; color?: string }> = ({ x, y, r, w, k = 1, color = BLACK }) =>
  k <= 0.001 ? null : (
    <g transform={`translate(${x} ${y}) scale(${Math.max(0, k)})`}>
      <circle r={r} fill="none" stroke={color} strokeWidth={w} />
    </g>
  );

// Rectangle anchored at (x, y); ax/ay = anchor inside the rect (0..1). sx/sy scale about the anchor.
const Rect: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  ax?: number;
  ay?: number;
  sx?: number;
  sy?: number;
  rot?: number;
}> = ({ x, y, w, h, fill = BLACK, ax = 0.5, ay = 0.5, sx = 1, sy = 1, rot = 0 }) =>
  Math.abs(sx) <= 0.001 || Math.abs(sy) <= 0.001 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${Math.max(0, sx)} ${Math.max(0, sy)})`}>
      <rect x={-w * ax} y={-h * ay} width={w} height={h} fill={fill} />
    </g>
  );

// Half-circle. (x, y) = centre of the flat edge. bowl = flat side up (a "dip"); else a dome.
const Half: React.FC<{ x: number; y: number; r: number; k?: number; sy?: number; bowl?: boolean; fill?: string; rot?: number }> = ({
  x,
  y,
  r,
  k = 1,
  sy = 1,
  bowl = true,
  fill = MUSTARD,
  rot = 0,
}) =>
  k <= 0.001 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k} ${k * sy})`}>
      <path d={`M ${-r} 0 A ${r} ${r} 0 0 ${bowl ? 0 : 1} ${r} 0 Z`} fill={fill} />
    </g>
  );

// Equilateral triangle centred on its centroid; rot 0 = pointing up.
const Tri: React.FC<{ x: number; y: number; s: number; k?: number; rot?: number; fill?: string }> = ({ x, y, s, k = 1, rot = 0, fill = MUSTARD }) => {
  if (k <= 0.001) return null;
  const h = s * 0.866;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <polygon points={`0,${(-2 * h) / 3} ${-s / 2},${h / 3} ${s / 2},${h / 3}`} fill={fill} />
    </g>
  );
};

// A point resting INSIDE a bowl: theta 0 = bottom, -90 = left rim, +90 = right rim.
const inBowl = (cx: number, cy: number, R: number, r: number, theta: number, sy = 1) =>
  [cx + (R - r) * Math.sin(deg(theta)), cy + (R * sy - r) * Math.cos(deg(theta))] as const;

// Test counter: n mustard triangles, top-left, snapping in at the given times.
const Counter: React.FC<{ t: number; at: number[] }> = ({ t, at }) => (
  <g>
    {at.map((a, i) => (
      <Tri key={i} x={130 + i * 84} y={190} s={64} k={sp(t, a)} />
    ))}
  </g>
);

// Shared baseline (the poster's ground rule).
const Base: React.FC<{ k?: number }> = ({ k = 1 }) => <Rect x={90} y={1180} w={900} h={40} ax={0} ay={0} sx={k} />;

// =============================================================================
// S1 / S12 — HOOK POSTER (frame 0 fully composed; rebuilt at the end for the loop)
// =============================================================================
const Hook: React.FC<{ t: number; t0: number; nudge?: boolean }> = ({ t, t0, nudge }) => {
  // On "quit" the red circle leans toward the black slab; on "stick" it springs back.
  const dx = nudge ? -70 * (sp(t, 2.76) - sp(t, 3.54)) : 0;
  return (
    <g>
      <Rect x={170} y={1180} w={160} h={960} ax={0.5} ay={1} sy={sp(t, t0)} />
      <Base k={sp(t, t0 + 0.02)} />
      <Half x={600} y={1180} r={300} bowl={false} k={sp(t, t0 + 0.16)} />
      <Circ x={600 + dx} y={560} r={300} k={sp(t, t0 + 0.08)} />
      {[0, 1, 2].map((i) => (
        <Tri key={i} x={790 + i * 80} y={196} s={60} k={sp(t, t0 + 0.26 + i * 0.07)} />
      ))}
      <Circ x={380} y={250} r={44} fill={BLUE} k={sp(t, t0 + 0.45)} />
    </g>
  );
};

// =============================================================================
// S2 — THE BOOK (4.3–9.5): a black slab with a dip on its cover, flipped on "flips".
// =============================================================================
const Book: React.FC<{ t: number }> = ({ t }) => {
  const k = sp(t, 4.52) * (1 - 0.14 * sp(t, 5.5));
  const rot = 180 * sp(t, 7.68);
  return (
    <g>
      <Base />
      {k > 0.001 ? (
        <g transform={`translate(540 680) rotate(${rot}) scale(${k})`}>
          <rect x={-230} y={-320} width={460} height={640} fill={BLACK} />
          <Half x={0} y={-30} r={170} k={sp(t, 6.8)} />
          <Circ x={-140} y={-74} r={44} k={sp(t, 6.95)} />
          <Circ x={160} y={-250} r={28} fill={BLUE} k={sp(t, 5.5)} />
        </g>
      ) : null}
    </g>
  );
};

// =============================================================================
// S3 — QUITTING ≠ FAILING, IT'S STRATEGY (9.5–19.4)
// =============================================================================
const Strategy: React.FC<{ t: number }> = ({ t }) => {
  const roll = eio(t, 10.66, 10.98);
  const fall = ein(t, 10.98, 11.42);
  const fx = 420 + 230 * roll + 80 * fall;
  const fy = 510 + 580 * fall;
  const s = sp(t, 14.06);
  const cx = lerp(fx, 250, s);
  const cy = lerp(fy, 420, s);
  const r = 90 * (1 + 0.4 * sp(t, 18.54));
  const GRID = [
    [480, 560],
    [620, 560],
    [760, 560],
    [480, 700],
    [620, 700],
    [760, 700],
  ];
  return (
    <g>
      <Base />
      <Rect x={90} y={600} w={470} h={40} ax={0} ay={0} sx={sp(t, 9.6) * gone(t, 13.3, 0.25)} />
      <Circ x={cx} y={cy} r={r} k={sp(t, 9.75)} />
      <Rect x={735} y={1080} w={760} h={64} rot={-32} sx={sp(t, 11.54) * gone(t, 12.44)} sy={sp(t, 11.54) * gone(t, 12.44)} />
      {GRID.map(([gx, gy], i) => {
        const m = sp(t, 17.48 + i * 0.06);
        const x = lerp(gx, 820, m);
        const y = lerp(gy, 1125 - i * 114, m);
        const k = sp(t, 15.12 + i * 0.07);
        return <Rect key={i} x={x} y={y} w={110} h={110} sx={k} sy={k} />;
      })}
      <Tri x={820} y={452} s={130} k={sp(t, 18.54)} />
    </g>
  );
};

// =============================================================================
// S4 — TEST 1a: DIP OR DEAD END? the dip ends (19.4–30.85)
// =============================================================================
const DipScene: React.FC<{ t: number }> = ({ t }) => {
  const m = sp(t, 23.56);
  const bx = lerp(300, 540, m);
  const by = lerp(640, 600, m);
  const bR = lerp(190, 400, m);
  // ride: down into the dip on "miserable", climb on "hard", reach the rim on "ends".
  let th = -75;
  th = lerp(th, 0, eio(t, 24.62, 25.5));
  th = lerp(th, 55, eio(t, 29.16, 30.0));
  th = lerp(th, 90, eio(t, 30.0, 30.3));
  const [rx, ry] = inBowl(bx, by, bR, 50, th);
  return (
    <g>
      <Counter t={t} at={[20.02]} />
      <Base />
      <Half x={bx} y={by} r={bR} k={sp(t, 21.56)} />
      <Rect x={790} y={700} w={150} h={420} sx={sp(t, 22.56) * gone(t, 23.56)} sy={sp(t, 22.56) * gone(t, 23.56)} />
      <Tri x={210} y={520} s={70} k={sp(t, 23.9) * gone(t, 26.2)} />
      <Circ x={rx} y={ry} r={50} k={sp(t, 23.8)} />
      <Circ x={890} y={470} r={40 * (1 + 0.5 * pulse(t, 30.26))} fill={BLUE} k={sp(t, 27.24)} />
    </g>
  );
};

// =============================================================================
// S5 — TEST 1b: DEAD END = HARD FOREVER; keep going / walk away (30.85–37.3)
// =============================================================================
const DeadEnd: React.FC<{ t: number }> = ({ t }) => {
  // Endless staircase scrolling down-left while the red circle hops in place.
  const off = (Math.max(0, Math.min(t, 33.5) - 31.9) * 230) % 160;
  const phi = ((320 + off) / 160) % 1;
  const hopK = p(phi, 0.7, 1);
  const cyStair = 790 + 80 * phi - 80 * hopK - 46 * Math.sin(Math.PI * hopK);
  const drop = 1400 * ein(t, 33.45, 33.8);
  const steps = [];
  for (let i = -1; i <= 7; i++) {
    const left = 60 + i * 160 - off;
    const top = 1000 - i * 80 + off / 2;
    steps.push(<Rect key={i} x={left} y={1220} w={162} h={1220 - top} ax={0} ay={1} sy={sp(t, 31.26 + Math.max(0, i) * 0.04)} />);
  }
  // split: keep going in a dip (top) / walk away from a dead end (bottom)
  const [kx, ky] = inBowl(540, 330, 220, 40, lerp(-80, 80, eio(t, 33.95, 34.9)));
  const walk = eio(t, 35.66, 36.5);
  return (
    <g>
      {t < 33.85 ? (
        <g transform={`translate(0 ${drop})`}>
          {steps}
          <Circ x={380} y={cyStair} r={50} k={sp(t, 31.3)} />
        </g>
      ) : null}
      <Half x={540} y={330} r={220} k={sp(t, 33.76)} />
      <Circ x={kx} y={ky} r={40} k={sp(t, 33.85)} />
      <Tri x={880} y={300} s={86} rot={90} k={sp(t, 34.08)} fill={BLACK} />
      <Rect x={90} y={700} w={900} h={24} ax={0} sx={sp(t, 33.8)} />
      <Rect x={760} y={1000} w={130} h={360} sx={sp(t, 35.42)} sy={sp(t, 35.42)} />
      <Circ x={lerp(640, 220, walk)} y={1140} r={40} k={sp(t, 35.5)} />
      <Tri x={420} y={960} s={80} rot={-90} k={sp(t, 36.1)} />
    </g>
  );
};

// =============================================================================
// S6 — TEST 2: BEST IN YOUR CORNER, #1 GETS 10× #10 (37.3–53.4)
// =============================================================================
const BAR_X = (i: number) => 140 + i * 80;
const BAR_W = 56;
const BAR_H = (i: number) => 700 / (i + 1); // #1 is exactly 10× #10
const Niche: React.FC<{ t: number }> = ({ t }) => {
  const cells = [];
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 6; c++) {
      const corner = r === 4 && c === 5;
      const k = sp(t, 38.62 + (r + c) * 0.035) * (corner ? gone(t, 40.3, 0.1) : gone(t, 41.0 + (r + c) * 0.02, 0.2));
      cells.push(<Rect key={`${r}-${c}`} x={165 + c * 150} y={330 + r * 150} w={70} h={70} sx={k} sy={k} />);
    }
  }
  const mv = sp(t, 41.12);
  const cx = lerp(915, BAR_X(0) + BAR_W / 2, mv);
  const cy = lerp(930, 1180 - BAR_H(0) - 52, mv);
  const cr = lerp(60, 46, Math.min(1, mv));
  const bars = [];
  for (let i = 0; i < 10; i++) {
    let sy = sp(t, i === 0 ? 41.84 : 42.0 + i * 0.06);
    if (i >= 1 && i <= 8) sy *= gone(t, 48.86 + (i - 1) * 0.04, 0.25);
    const fill = i === 0 ? RED : i === 9 && t >= 45.88 ? MUSTARD : BLACK;
    const sx = i === 0 ? 1 + 0.18 * pulse(t, 52.5) : i === 9 ? 1 + 0.3 * pulse(t, 45.88) : 1;
    bars.push(<Rect key={i} x={BAR_X(i) + BAR_W / 2} y={1180} w={BAR_W} h={BAR_H(i)} ax={0.5} ay={1} sx={sx} sy={sy} fill={fill} />);
  }
  return (
    <g>
      <Counter t={t} at={[37.6, 37.78]} />
      <Base />
      {cells}
      {bars}
      {/* "ten times": bar #1 split into ten blocks the height of bar #10 */}
      {Array.from({ length: 9 }, (_, j) => (
        <Rect key={j} x={BAR_X(0) + BAR_W / 2} y={1180 - (j + 1) * BAR_H(9)} w={BAR_W} h={8} sx={sp(t, 46.92 + j * 0.05)} fill={MUSTARD} />
      ))}
      <Circ x={cx} y={cy} r={cr} k={sp(t, 40.36)} />
      <Circ x={BAR_X(0) + BAR_W / 2} y={1180 - BAR_H(0) - 52 - 46 - 48} r={34} fill={BLUE} k={sp(t, 50.9)} />
    </g>
  );
};

// =============================================================================
// S7 — TEST 3: THE DIP FILTERS THE FIELD, BUILDS YOUR MOAT (53.4–68.45)
// =============================================================================
const Working: React.FC<{ t: number }> = ({ t }) => {
  const sy = 1 + 0.5 * sp(t, 60.26);
  const BX = 540;
  const BY = 520;
  const BR = 380;
  const bottomY = BY + BR * sy - 50;
  const up = sp(t, 67.68);
  const ry = lerp(bottomY, 330, up);
  const rival = (x: number, y0: number, at: number, fallAt: number, key: string) => {
    const u = ein(t, fallAt, fallAt + 0.45);
    const k = sp(t, at) * (1 - p(t, fallAt + 0.22, fallAt + 0.45));
    return <Circ key={key} x={x} y={y0 + 440 * u} r={24} fill={BLACK} k={k} />;
  };
  return (
    <g>
      <Counter t={t} at={[53.7, 53.85, 54.0]} />
      {Array.from({ length: 8 }, (_, i) => rival(205 + i * 46, 470, 56.7 + i * 0.05, 58.3 + i * 0.07, `a${i}`))}
      {Array.from({ length: 6 }, (_, i) => rival(640 + i * 46, 470, 61.0 + i * 0.05, 62.22 + i * 0.1, `b${i}`))}
      <Half x={BX} y={BY} r={BR} sy={sy} k={sp(t, 55.08)} />
      <Ring x={BX} y={ry} r={92} w={26} k={sp(t, 66.52)} />
      <Circ x={BX} y={ry} r={50} k={sp(t, 55.48)} />
    </g>
  );
};

// =============================================================================
// S8 — THE THREE QUESTIONS (68.45–75.65)
// =============================================================================
const Questions: React.FC<{ t: number }> = ({ t }) => {
  const out = gone(t, 70.72, 0.24);
  const no = sp(t, 68.9) * out;
  const slash = sp(t, 69.9) * out;
  return (
    <g>
      <Circ x={540} y={640} r={150} k={no} />
      <Rect x={540} y={640} w={420} h={50} rot={-45} sx={slash} sy={slash} />
      <Rect x={160} y={530} w={760} h={10} ax={0} sx={sp(t, 71.1)} />
      <Rect x={160} y={850} w={760} h={10} ax={0} sx={sp(t, 72.3)} />
      {/* is this a dip? */}
      <Half x={330} y={320} r={120} k={sp(t, 71.28)} />
      <Circ x={780} y={370} r={36} fill={BLUE} k={sp(t, 71.82)} />
      {/* can I win here? */}
      <Circ x={330} y={690} r={100 * (1 + 0.15 * pulse(t, 72.76))} k={sp(t, 72.44)} />
      <Circ x={780} y={690} r={36} fill={BLUE} k={sp(t, 73.0)} />
      {/* who gets filtered out if I stay? */}
      <Rect x={330} y={1040} w={240} h={34} sx={sp(t, 73.56)} sy={sp(t, 73.56)} />
      {[0, 1, 2].map((i) => {
        const fa = 74.2 + i * 0.1;
        const k = sp(t, 73.76 + i * 0.05) * (1 - p(t, fa + 0.2, fa + 0.4));
        return <Circ key={i} x={270 + i * 60} y={960 + 160 * ein(t, fa, fa + 0.4)} r={18} fill={BLACK} k={k} />;
      })}
      <Circ x={780} y={1010} r={36} fill={BLUE} k={sp(t, 75.02)} />
    </g>
  );
};

// =============================================================================
// S9 — QUIT WHAT GOES NOWHERE, STAY ON THE HARD WAY TO GREAT (75.65–80.55)
// =============================================================================
const QuitStay: React.FC<{ t: number }> = ({ t }) => {
  const away = -1300 * ein(t, 77.02, 77.35);
  let th = 0;
  th = lerp(th, 60, eio(t, 79.0, 79.72));
  th = lerp(th, 90, eio(t, 79.72, 79.92));
  const [rx, ry] = inBowl(540, 760, 320, 44, th);
  const great = sp(t, 79.86);
  return (
    <g>
      <g transform={`translate(${away} 0)`}>
        <Rect x={120} y={400} w={560} h={50} ax={0} sx={sp(t, 75.92)} />
        <Rect x={700} y={400} w={44} h={260} sx={sp(t, 76.3)} sy={sp(t, 76.3)} />
        <Circ x={600} y={339} r={36} k={sp(t, 76.14)} />
      </g>
      <Half x={540} y={760} r={320} k={sp(t, 77.9)} />
      <Circ x={rx} y={ry - 30 * great} r={44 * (1 + 0.6 * great)} k={sp(t, 78.0)} />
      <Circ x={880} y={600} r={36 * (1 + 0.5 * pulse(t, 79.86))} fill={BLUE} k={sp(t, 78.4)} />
    </g>
  );
};

// =============================================================================
// WIPE — hard diagonal black band. Covers the frame in 0.2 s, the scene cuts at full cover,
// then it leaves in 0.2 s.
// =============================================================================
const CUTS = [4.3, 9.5, 19.4, 30.85, 37.3, 53.4, 68.45, 75.65, 80.55];
const W_HALF = 0.2;
const Wipe: React.FC<{ t: number }> = ({ t }) => {
  const c = CUTS.find((x) => t >= x - W_HALF && t < x + W_HALF);
  if (c === undefined) return null;
  const SPAN = 2080; // x + 0.5y sweeps -20 .. 2060 to clear 1080×1920
  let lead: number;
  let trail: number;
  if (t < c) {
    lead = -20 + SPAN * WIPE(p(t, c - W_HALF, c));
    trail = -4000;
  } else {
    lead = 6000;
    trail = -20 + SPAN * WIPE(p(t, c, c + W_HALF));
  }
  return <polygon points={`${trail},0 ${lead},0 ${lead - 960},1920 ${trail - 960},1920`} fill={BLACK} />;
};

// =============================================================================
// CAPTIONS — solid black plate, hard edges, cream type, active word in mustard.
// =============================================================================
type Chunk = { words: { w: string; start: number; end: number }[]; start: number; hold: number };
const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  VO.forEach((ln) => {
    const line = { words: ln.words ?? [] };
    if (!line.words.length) return;
    const n = Math.ceil(line.words.length / 4);
    const per = Math.ceil(line.words.length / n);
    for (let i = 0; i < line.words.length; i += per) {
      const words = line.words.slice(i, i + per);
      out.push({ words, start: words[0].start, hold: 0 });
    }
  });
  out.forEach((c, i) => {
    const last = c.words[c.words.length - 1].end;
    c.hold = Math.min(i + 1 < out.length ? out[i + 1].start : Infinity, last + 0.6);
  });
  return out;
})();

const BauhausCaptions: React.FC<{ t: number }> = ({ t }) => {
  const c = CHUNKS.find((x) => t >= x.start && t < x.hold);
  if (!c) return null;
  const k = sp(t, c.start - 0.02);
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: 1500, display: 'flex', justifyContent: 'center' }}>
      <div
        style={{
          transform: `translateY(-50%) scale(${0.9 + 0.1 * k})`,
          background: BLACK,
          padding: '20px 34px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          columnGap: 16,
          rowGap: 6,
          maxWidth: 900,
        }}
      >
        {c.words.map((w, i) => {
          const active = t >= w.start && t < w.end + 0.05;
          return (
            <span
              key={i}
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 700,
                fontSize: 54,
                lineHeight: 1.1,
                textTransform: 'uppercase',
                letterSpacing: 1,
                color: active ? MUSTARD : CREAM,
                opacity: t >= w.start ? 1 : 0.45,
              }}
            >
              {w.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// =============================================================================
// ROOT
// =============================================================================
export default function Short13DipBauhaus() {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const scene = CUTS.filter((c) => t >= c).length; // 0..9
  return (
    <AbsoluteFill style={{ background: CREAM, overflow: 'hidden' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        <rect width={1080} height={1920} fill={CREAM} />
        {scene === 0 ? <Hook t={t} t0={-10} nudge /> : null}
        {scene === 1 ? <Book t={t} /> : null}
        {scene === 2 ? <Strategy t={t} /> : null}
        {scene === 3 ? <DipScene t={t} /> : null}
        {scene === 4 ? <DeadEnd t={t} /> : null}
        {scene === 5 ? <Niche t={t} /> : null}
        {scene === 6 ? <Working t={t} /> : null}
        {scene === 7 ? <Questions t={t} /> : null}
        {scene === 8 ? <QuitStay t={t} /> : null}
        {scene === 9 ? <Hook t={t} t0={80.62} /> : null}
        <Wipe t={t} />
      </svg>
      {SHOW_CAPTIONS ? <BauhausCaptions t={t} /> : null}
    </AbsoluteFill>
  );
}
