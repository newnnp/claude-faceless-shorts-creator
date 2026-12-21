import React from 'react';
import { AbsoluteFill, Easing, useCurrentFrame } from 'remotion';
import { getLength, getPointAtLength } from '@remotion/paths';
import { Captions } from '../../lib/shorts';
import { COLORS } from '../../brand';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG
// =============================================================================
export const compositionConfig = {
  id: 'Short13Dip',
  durationInSeconds: 84,
  fps: 30,
  width: 1080,
  height: 1920,
};

// One idea carries the video: the Dip curve. Every scene below is a pure function of GLOBAL
// seconds (t = frame / 30), keyed to the real Scribe word times in vo.gen.ts, so there are no
// Sequence-local frame conversions to get wrong. Last frame == frame 0 (seamless loop).

const { accent: IND, accent2: VIO, signal: TEAL, warn: YEL, danger: PINK, ink: INK, muted: MUTED, paper: PAPER } = COLORS;

const OUT = Easing.bezier(0.33, 1, 0.68, 1);
const INOUT = Easing.bezier(0.37, 0, 0.63, 1);
const IN = Easing.bezier(0.32, 0, 0.67, 0);

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const p = (t: number, a: number, b: number) => clamp01((t - a) / Math.max(0.0001, b - a));
const eo = (t: number, a: number, b: number) => OUT(p(t, a, b));
const eio = (t: number, a: number, b: number) => INOUT(p(t, a, b));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
// Scene envelope: fade/rise in over [a, a+fin], fade out over [b-fout, b].
const env = (t: number, a: number, b: number, fin = 0.35, fout = 0.3) =>
  Math.min(eo(t, a, a + fin), 1 - IN(p(t, b - fout, b)));

// ---------------------------------------------------------------------------
// Curves: two cubic segments, 7 points, so shapes can morph point-by-point.
// ---------------------------------------------------------------------------
type Pt = [number, number];
type Curve = Pt[]; // P0 C1 C2 P1 C3 C4 P2
const curvePath = (c: Curve) =>
  `M ${c[0][0]} ${c[0][1]} C ${c[1][0]} ${c[1][1]} ${c[2][0]} ${c[2][1]} ${c[3][0]} ${c[3][1]} C ${c[4][0]} ${c[4][1]} ${c[5][0]} ${c[5][1]} ${c[6][0]} ${c[6][1]}`;
const mixCurve = (a: Curve, b: Curve, k: number): Curve => a.map((pt, i) => [lerp(pt[0], b[i][0], k), lerp(pt[1], b[i][1], k)]);

const DIP: Curve = [[80, 820], [300, 820], [300, 1180], [540, 1180], [780, 1180], [800, 760], [960, 730]];
const DEEP: Curve = [[80, 660], [300, 660], [280, 1250], [520, 1250], [760, 1250], [780, 560], [960, 520]];
const DIP_PATH = curvePath(DIP);
const DIP_LEN = getLength(DIP_PATH);

const at = (d: string, len: number, u: number) => {
  const pt = getPointAtLength(d, clamp01(u) * len);
  return [pt.x, pt.y] as Pt;
};

// =============================================================================
// SMALL PIECES
// =============================================================================
const Backdrop: React.FC<{ t: number }> = ({ t }) => {
  // Periods divide 84 s, so the backdrop loops with the video.
  const a = (2 * Math.PI * t) / 42;
  const b = (2 * Math.PI * t) / 28;
  return (
    <AbsoluteFill style={{ background: PAPER }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2" fill={INK} opacity="0.06" />
          </pattern>
          <radialGradient id="blobA">
            <stop offset="0" stopColor={IND} stopOpacity="0.16" />
            <stop offset="1" stopColor={IND} stopOpacity="0" />
          </radialGradient>
          <radialGradient id="blobB">
            <stop offset="0" stopColor={TEAL} stopOpacity="0.14" />
            <stop offset="1" stopColor={TEAL} stopOpacity="0" />
          </radialGradient>
          <radialGradient id="blobC">
            <stop offset="0" stopColor={VIO} stopOpacity="0.10" />
            <stop offset="1" stopColor={VIO} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#grid)" />
        <circle cx={180 + 60 * Math.sin(a)} cy={300 + 50 * Math.cos(a)} r={560} fill="url(#blobA)" />
        <circle cx={940 + 50 * Math.cos(b)} cy={1520 + 60 * Math.sin(b)} r={600} fill="url(#blobB)" />
        <circle cx={900 + 40 * Math.sin(b)} cy={520 + 40 * Math.cos(a)} r={420} fill="url(#blobC)" />
      </svg>
    </AbsoluteFill>
  );
};

// Positioned text that rises in. o = 0..1 presence.
const Txt: React.FC<{
  o: number;
  y: number;
  size: number;
  color?: string;
  font?: 'display' | 'body' | 'mono';
  weight?: number;
  children: React.ReactNode;
  x?: number;
  w?: number;
  align?: 'center' | 'left';
  extra?: React.CSSProperties;
}> = ({ o, y, size, color = INK, font = 'display', weight = 700, children, x = 40, w = 1000, align = 'center', extra }) => {
  if (o <= 0.005) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        width: w,
        top: y,
        textAlign: align,
        opacity: o,
        transform: `translateY(${(1 - o) * 24}px)`,
        fontFamily: font === 'display' ? FONT_DISPLAY : font === 'mono' ? FONT_MONO : FONT_BODY,
        fontWeight: weight,
        fontSize: size,
        lineHeight: 1.04,
        letterSpacing: font === 'display' ? -1.5 : 0,
        color,
        ...extra,
      }}
    >
      {children}
    </div>
  );
};

const Chip: React.FC<{ o: number; label: string }> = ({ o, label }) => {
  if (o <= 0.005) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: 70,
        top: 150,
        opacity: o,
        transform: `translateX(${(1 - o) * -40}px)`,
        background: INK,
        color: '#fff',
        fontFamily: FONT_MONO,
        fontWeight: 700,
        fontSize: 38,
        letterSpacing: 2,
        padding: '18px 36px',
        borderRadius: 999,
      }}
    >
      {label}
    </div>
  );
};

const Dot: React.FC<{ x: number; y: number; r?: number; o?: number; color?: string; halo?: string }> = ({
  x,
  y,
  r = 26,
  o = 1,
  color = INK,
  halo = IND,
}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r + 22} fill={halo} opacity={0.18} />
    <circle cx={x} cy={y} r={r} fill={color} />
  </g>
);

const Flag: React.FC<{ x: number; y: number; s?: number; o?: number; color?: string }> = ({ x, y, s = 1, o = 1, color = TEAL }) => (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={0} y1={0} x2={0} y2={-150} stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <path d="M 0 -150 L 90 -120 L 0 -90 Z" fill={color} />
  </g>
);

const Check: React.FC<{ x: number; y: number; k: number; r?: number }> = ({ x, y, k, r = 40 }) => {
  if (k <= 0.005) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * k})`} opacity={k}>
      <circle r={r} fill={TEAL} />
      <path
        d={`M ${-r * 0.45} 0 L ${-r * 0.1} ${r * 0.38} L ${r * 0.5} ${-r * 0.36}`}
        stroke="#fff"
        strokeWidth={r * 0.24}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={r * 2}
        strokeDashoffset={r * 2 * (1 - k)}
      />
    </g>
  );
};

// A stroke that draws on (k = 0..1).
const Draw: React.FC<{ d: string; k: number; color?: string; w?: number; o?: number; len?: number }> = ({
  d,
  k,
  color = IND,
  w = 12,
  o = 1,
  len,
}) => {
  const L = len ?? getLength(d);
  if (k <= 0.001 || o <= 0.005) return null;
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
      strokeDasharray={L}
      strokeDashoffset={L * (1 - k)}
      opacity={o}
    />
  );
};

// =============================================================================
// S1 + S12 — THE HOOK (frame 0, and again as the loop point)
// =============================================================================
const Hook: React.FC<{ t: number; o: number; nudge?: boolean }> = ({ t, o, nudge }) => {
  if (o <= 0.005) return null;
  // the "you" dot sits at the bottom of the sag; on "quit" it leans back, on "stick" forward
  let u = 0.5;
  let tint: string = INK;
  if (nudge) {
    const back = eio(t, 2.4, 2.75) * (1 - eio(t, 2.95, 3.25));
    const fwd = eio(t, 3.05, 3.4) * (1 - eio(t, 3.75, 4.15));
    u = 0.5 - 0.09 * back + 0.09 * fwd;
    tint = back > 0.5 ? PINK : fwd > 0.5 ? TEAL : INK;
  }
  const [dx, dy] = at(DIP_PATH, DIP_LEN, u);
  const chipPop = (i: number) => (nudge ? eo(t, 0.48 + i * 0.2, 0.68 + i * 0.2) * (1 - eo(t, 0.9 + i * 0.2, 1.4 + i * 0.2)) : 0);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Txt o={1} y={190} size={250} color={PINK}>
        QUIT
      </Txt>
      <Txt o={1} y={440} size={170}>
        or <span style={{ color: TEAL }}>STICK?</span>
      </Txt>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        <path d={DIP_PATH} fill="none" stroke={IND} strokeWidth={12} strokeLinecap="round" />
        <Flag x={960} y={730} />
        <Dot x={dx} y={dy} color={tint} />
        {[0, 1, 2].map((i) => {
          const s = 1 + 0.06 * chipPop(i);
          return (
            <g key={i} transform={`translate(${280 + i * 260} 1250) scale(${s})`}>
              <rect x={-100} y={-48} width={200} height={96} rx={48} fill={chipPop(i) > 0.3 ? IND : '#fff'} stroke={IND} strokeWidth={4} />
              <text x={0} y={16} textAnchor="middle" fontFamily={FONT_MONO} fontWeight={700} fontSize={44} fill={chipPop(i) > 0.3 ? '#fff' : IND}>
                {`0${i + 1}`}
              </text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

// =============================================================================
// S2 — THE BOOK (4.3–9.7)
// =============================================================================
const Book: React.FC<{ t: number }> = ({ t }) => {
  const o = env(t, 4.35, 9.75, 0.45, 0.35);
  if (o <= 0.005) return null;
  const tiny = 1 - 0.1 * eio(t, 5.25, 5.75);
  const flip = 180 * eio(t, 7.3, 8.0); // on "flips"
  const upright = 180 * (1 - eio(t, 8.25, 8.9)); // the word turns right-side up on "quitting"
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        <path d={DIP_PATH} fill="none" stroke={IND} strokeWidth={12} strokeLinecap="round" opacity={0.18} />
      </svg>
      <div
        style={{
          position: 'absolute',
          left: 540 - 230,
          top: 420,
          width: 460,
          height: 640,
          perspective: 1600,
          transform: `translateY(${(1 - eo(t, 4.35, 4.9)) * 60}px) scale(${tiny})`,
        }}
      >
        <div style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${flip}deg)` }}>
          {/* front: a typographic book, no cover art */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backfaceVisibility: 'hidden',
              background: '#fff',
              borderRadius: 18,
              boxShadow: '0 24px 60px rgba(26,26,46,0.16)',
              borderLeft: `26px solid ${IND}`,
              padding: '170px 0 0 56px',
            }}
          >
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, lineHeight: 0.95, color: INK, letterSpacing: -3 }}>
              THE
              <br />
              DIP
            </div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 500, fontSize: 40, color: MUTED, marginTop: 34 }}>Seth Godin</div>
          </div>
          {/* back: the idea, upside down until it flips upright */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              background: INK,
              borderRadius: 18,
              boxShadow: '0 24px 60px rgba(26,26,46,0.22)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 700,
                fontSize: 86,
                color: YEL,
                letterSpacing: -1,
                transform: `rotate(${upright}deg)`,
              }}
            >
              QUITTING
            </div>
          </div>
        </div>
      </div>
      <Txt o={eo(t, 8.6, 9.0)} y={1140} size={44} font="body" weight={600} color={MUTED}>
        flips what you&apos;ve been told
      </Txt>
    </AbsoluteFill>
  );
};

// =============================================================================
// S3 — QUITTING IS A STRATEGY (9.6–19.5)
// =============================================================================
const Strategy: React.FC<{ t: number }> = ({ t }) => {
  const o = env(t, 9.65, 19.5, 0.35, 0.35);
  if (o <= 0.005) return null;
  const strike = eio(t, 12.2, 12.6);
  const failedDim = 1 - 0.55 * strike;
  const sweep = eo(t, 13.95, 14.4);
  // 12 energy blocks: rise on "time and energy", then 5 fly into one column on "spend it"
  const blocks = Array.from({ length: 12 }, (_, i) => i);
  const fly = (i: number) => eio(t, 17.1 + i * 0.07, 17.75 + i * 0.07);
  const KEEP = [1, 4, 6, 9, 11];
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Txt o={eo(t, 9.75, 10.15)} y={200} size={124}>
        QUITTING =
      </Txt>
      <Txt o={eo(t, 10.7, 11.1) * failedDim} y={350} size={124} color={PINK}>
        FAILED
      </Txt>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        <Draw d="M 290 415 C 480 398 640 430 800 405" k={strike} color={PINK} w={14} />
        {sweep > 0.001 ? <rect x={170} y={520} width={740 * sweep} height={150} rx={16} fill={YEL} opacity={0.55} /> : null}
        {blocks.map((i) => {
          const rise = eo(t, 15.0 + i * 0.06, 15.45 + i * 0.06);
          if (rise <= 0.005) return null;
          const x0 = 104 + i * 74;
          const y0 = 880;
          const slot = KEEP.indexOf(i);
          if (slot < 0) {
            const fade = 1 - eo(t, 17.2, 17.8);
            return <rect key={i} x={x0} y={y0 + (1 - rise) * 30 + 30 * (1 - fade)} width={56} height={56} rx={10} fill={i % 3 ? VIO : IND} opacity={0.75 * rise * fade} />;
          }
          const k = fly(slot);
          const x1 = 730;
          const y1 = 1190 - slot * 66;
          const x = lerp(x0, x1, k);
          const y = lerp(y0, y1, k) - Math.sin(Math.PI * k) * 180;
          const fill = k > 0.6 ? TEAL : i % 3 ? VIO : IND;
          return <rect key={i} x={x} y={y + (1 - rise) * 30} width={k > 0.6 ? 120 : 56} height={56} rx={10} fill={fill} opacity={rise} />;
        })}
      </svg>
      <Txt o={eo(t, 13.75, 14.15)} y={540} size={140} color={IND}>
        STRATEGY
      </Txt>
      <Txt o={eo(t, 15.4, 15.8) * (1 - eo(t, 17.2, 17.6))} y={970} size={36} font="body" weight={600} color={MUTED}>
        time + energy
      </Txt>
      <Txt o={eo(t, 18.3, 18.7)} y={1255} x={590} w={400} size={44} font="body" weight={700} color={TEAL}>
        pays off
      </Txt>
    </AbsoluteFill>
  );
};

// =============================================================================
// S4 — TEST 01: dip or dead end? (19.4–23.5)
// =============================================================================
const ROOT_SEG = 'M 60 820 C 260 820 260 1100 440 1100';
const DIP_BRANCH = 'M 440 1100 C 640 1100 760 760 900 700';
const DEAD_BRANCH = 'M 440 1100 L 900 1240';
const Test1: React.FC<{ t: number }> = ({ t }) => {
  const o = env(t, 19.45, 23.55, 0.3, 0.3);
  if (o <= 0.005) return null;
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Chip o={eo(t, 19.55, 19.95)} label="TEST 01" />
      <Txt o={eo(t, 20.9, 21.3)} y={330} size={104}>
        Dip or
      </Txt>
      <Txt o={eo(t, 22.1, 22.5)} y={445} size={104} color={PINK}>
        dead end?
      </Txt>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        <Draw d={ROOT_SEG} k={eio(t, 19.7, 20.5)} />
        <Draw d={DIP_BRANCH} k={eio(t, 21.1, 21.75)} color={TEAL} />
        <Flag x={900} y={700} s={eo(t, 21.6, 21.95)} o={eo(t, 21.6, 21.95)} />
        <Draw d={DEAD_BRANCH} k={eio(t, 22.15, 22.75)} color={PINK} />
        {eo(t, 22.6, 22.9) > 0.01 ? <rect x={900} y={1140 + 200 * (1 - eo(t, 22.6, 22.9))} width={40} height={200 * eo(t, 22.6, 22.9)} rx={6} fill={INK} /> : null}
        <Dot x={440} y={1100} o={eo(t, 20.3, 20.6)} />
        <text x={690} y={830} fontFamily={FONT_MONO} fontWeight={700} fontSize={46} fill={TEAL} opacity={eo(t, 21.5, 21.8)}>
          DIP
        </text>
        <text x={540} y={1260} fontFamily={FONT_MONO} fontWeight={700} fontSize={46} fill={PINK} opacity={eo(t, 22.5, 22.8)}>
          DEAD END
        </text>
      </svg>
    </AbsoluteFill>
  );
};

// =============================================================================
// S5 — DIP vs DEAD END, the hero (23.4–37.3)
// =============================================================================
const RIDE: Curve = [[60, 700], [330, 700], [300, 1220], [560, 1220], [820, 1220], [860, 620], [1000, 560]];
const RIDE_PATH = curvePath(RIDE);
const RIDE_LEN = getLength(RIDE_PATH);
const Hero: React.FC<{ t: number }> = ({ t }) => {
  // (a) ride the Dip: 23.4–30.9
  const oa = env(t, 23.45, 31.0, 0.35, 0.4);
  // dot param: descend by "stretch", crawl along the bottom, climb on "it's hard, but it ends"
  const u = lerp(0.04, 0.4, eio(t, 23.6, 25.6)) + 0.1 * eio(t, 25.6, 28.6) + 0.46 * eio(t, 28.75, 30.3);
  const [dx, dy] = at(RIDE_PATH, RIDE_LEN, u);
  // camera: tight on the dot, then pull back as it climbs out
  const pull = eio(t, 28.7, 30.2);
  const s = lerp(1.45, 1, pull);
  const fx = lerp(dx, 540, pull);
  const fy = lerp(dy, 900, pull);
  const camT = `translate(540 900) scale(${s}) translate(${-fx} ${-fy})`;
  const fun = eo(t, 24.0, 24.4) * (1 - eo(t, 25.9, 26.6));
  const flagS = lerp(0.55, 1, eio(t, 29.6, 30.3));

  // (b) dead end: 30.6–33.5 — runs flat forever
  const ob = env(t, 30.65, 33.55, 0.35, 0.35);
  const scroll = (t - 30.65) * 260;

  // (c) the split: 33.4–37.3
  const oc = env(t, 33.45, 37.3, 0.35, 0.35);
  const leave = eio(t, 35.5, 36.6);

  return (
    <>
      {oa > 0.005 ? (
        <AbsoluteFill style={{ opacity: oa }}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
            <g transform={camT}>
              <path d={RIDE_PATH} fill="none" stroke={IND} strokeWidth={12} strokeLinecap="round" />
              <Flag x={1000} y={560} s={flagS} />
              <g opacity={fun} transform={`translate(${-60 * eo(t, 25.9, 26.6)} ${-30 * eo(t, 25.9, 26.6)})`}>
                <text x={140} y={640} fontFamily={FONT_BODY} fontWeight={700} fontSize={40} fill={VIO}>
                  the fun
                </text>
              </g>
              <text x={930} y={640} textAnchor="end" fontFamily={FONT_BODY} fontWeight={600} fontSize={30} fill={MUTED} opacity={eo(t, 27.0, 27.4) * (1 - eo(t, 29.4, 29.8))}>
                finish line
              </text>
              <Dot x={dx} y={dy} />
            </g>
            <Check x={940} y={250} k={eo(t, 30.2, 30.6)} />
          </svg>
          <Txt o={eo(t, 23.6, 24.0) * (1 - eo(t, 28.4, 28.8))} y={230} size={96} color={VIO}>
            the miserable middle
          </Txt>
          <Txt o={eo(t, 28.8, 29.2)} y={230} size={104} color={TEAL}>
            hard, but it ends
          </Txt>
        </AbsoluteFill>
      ) : null}
      {ob > 0.005 ? (
        <AbsoluteFill style={{ opacity: ob }}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
            <line x1={0} y1={900} x2={1080} y2={900} stroke={PINK} strokeWidth={12} strokeLinecap="round" />
            {Array.from({ length: 14 }, (_, i) => {
              const x = ((i * 120 - scroll) % 1680 + 1680) % 1680 - 120;
              return <line key={i} x1={x} y1={930} x2={x} y2={952} stroke={PINK} strokeWidth={5} opacity={0.5} />;
            })}
            <Dot x={540} y={900} halo={PINK} />
          </svg>
          <Txt o={eo(t, 30.8, 31.2)} y={330} size={104} color={PINK}>
            dead end
          </Txt>
          <Txt o={eo(t, 31.9, 32.3)} y={450} size={72}>
            hard forever
          </Txt>
          <Txt o={eo(t, 32.45, 32.85)} y={1010} size={150} color={PINK}>
            ∞
          </Txt>
        </AbsoluteFill>
      ) : null}
      {oc > 0.005 ? (
        <AbsoluteFill style={{ opacity: oc }}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
            <line x1={60} y1={780} x2={1020} y2={780} stroke="#e7e3da" strokeWidth={4} />
            <Draw d="M 80 330 C 260 330 260 620 460 620 C 660 620 760 300 900 280" k={eio(t, 33.5, 34.2)} color={TEAL} />
            <Flag x={900} y={280} o={eo(t, 34.0, 34.3)} />
            <Dot x={890} y={290} r={22} o={eo(t, 34.1, 34.4)} />
            <Draw d="M 80 1100 L 1000 1100" k={eio(t, 34.9, 35.4)} color={PINK} />
            <Dot x={lerp(560, -80, leave)} y={1100} r={22} o={eo(t, 35.0, 35.3) * (1 - p(t, 36.3, 36.6))} halo={PINK} />
          </svg>
          <Txt o={eo(t, 33.7, 34.1)} y={650} size={100} color={TEAL}>
            KEEP GOING
          </Txt>
          <Txt o={eo(t, 35.35, 35.75)} y={1150} size={100} color={PINK}>
            WALK AWAY
          </Txt>
        </AbsoluteFill>
      ) : null}
    </>
  );
};

// =============================================================================
// S6 + S7 — TEST 02: your little corner → #1 gets 10× (37.2–53.4)
// =============================================================================
const FIELD = Array.from({ length: 150 }, (_, i) => {
  // deterministic scatter (no Math.random)
  const a = Math.sin(i * 12.9898) * 43758.5453;
  const b = Math.sin(i * 78.233) * 12345.6789;
  return { x: 90 + (a - Math.floor(a)) * 900, y: 640 + (b - Math.floor(b)) * 600 };
}).filter((d) => Math.hypot(d.x - 582, d.y - 945) > 185);
const CORNER = Array.from({ length: 10 }, (_, i) => ({ x: 500 + (i % 4) * 55, y: 890 + Math.floor(i / 4) * 55 }));
const BAR_BASE = 1240;
const BAR_H = (r: number) => 620 / r; // honest: #1 is exactly 10x #10
const BAR_X = (r: number) => 110 + (r - 1) * 88;

const Niche: React.FC<{ t: number }> = ({ t }) => {
  const o6 = env(t, 37.3, 41.4, 0.3, 0.4);
  const o7 = env(t, 40.9, 53.4, 0.3, 0.35);
  const ring = eio(t, 39.9, 40.5);
  const grow = (r: number) => eio(t, 41.3 + r * 0.05, 42.2 + r * 0.05);
  const morph = eio(t, 40.9, 41.5); // corner dots slide to the bar baseline
  const decent = eio(t, 48.5, 49.0);
  const best = eo(t, 50.5, 50.9);
  const ten = eo(t, 46.85, 47.25);
  const pair = eo(t, 43.7, 44.1) * (1 - eo(t, 48.3, 48.7));
  return (
    <>
      {o6 > 0.005 ? (
        <AbsoluteFill style={{ opacity: o6 }}>
          <Chip o={eo(t, 37.45, 37.85)} label="TEST 02" />
          <Txt o={eo(t, 38.5, 38.9)} y={330} size={104}>
            Best in your
          </Txt>
          <Txt o={eo(t, 39.8, 40.2)} y={445} size={104} color={IND}>
            corner?
          </Txt>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
            {FIELD.map((d, i) => (
              <circle key={i} cx={d.x} cy={d.y} r={12} fill={MUTED} opacity={0.35 * eo(t, 37.6 + (i % 20) * 0.03, 38.2 + (i % 20) * 0.03) * (1 - morph)} />
            ))}
            {ring > 0.001 ? (
              <circle cx={582} cy={945} r={170} fill="none" stroke={IND} strokeWidth={8} strokeDasharray={1069} strokeDashoffset={1069 * (1 - ring)} opacity={1 - morph} />
            ) : null}
            <text x={582} y={1170} textAnchor="middle" fontFamily={FONT_BODY} fontWeight={700} fontSize={42} fill={IND} opacity={eo(t, 40.2, 40.5) * (1 - morph)}>
              your little corner
            </text>
          </svg>
        </AbsoluteFill>
      ) : null}
      {/* the 10 corner dots — shared by S6 and S7, so nothing cuts */}
      <AbsoluteFill style={{ opacity: Math.max(o6 * (t < 40.9 ? 1 : 0), o7) }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
          {CORNER.map((c, i) => {
            const r = i + 1;
            const appear = eo(t, 37.6 + i * 0.03, 38.2 + i * 0.03);
            const inCorner = eo(t, 40.0, 40.4);
            const x = lerp(c.x, BAR_X(r) + 32, morph);
            const y = lerp(c.y, BAR_BASE, morph);
            const h = BAR_H(r) * grow(r);
            const grey = r >= 4 && r <= 7 ? decent : 0;
            const fill = r === 1 ? IND : grey > 0.5 ? '#c9c8d3' : lerp(0, 1, inCorner) > 0.5 ? (r === 10 && pair > 0.3 ? PINK : VIO) : MUTED;
            const isYou = r === 1;
            return (
              <g key={i} opacity={appear}>
                {h > 1 ? <rect x={BAR_X(r)} y={BAR_BASE - h} width={64} height={h} rx={10} fill={fill} opacity={r === 1 || grey > 0.5 ? 1 : 0.6} /> : null}
                {morph < 0.999 || h <= 1 ? <circle cx={x} cy={y} r={16} fill={inCorner > 0.5 ? (isYou ? INK : IND) : MUTED} opacity={0.35 + 0.65 * inCorner} /> : null}
                {o7 > 0.05 && morph > 0.99 ? (
                  <text x={BAR_X(r) + 32} y={BAR_BASE + 46} textAnchor="middle" fontFamily={FONT_MONO} fontWeight={700} fontSize={28} fill={MUTED}>
                    {`#${r}`}
                  </text>
                ) : null}
              </g>
            );
          })}
          {o7 > 0.01 ? (
            <>
              {/* "you" on top of #1 */}
              <Dot x={BAR_X(1) + 32} y={BAR_BASE - BAR_H(1) - 46} r={20} o={best} />
              <rect x={BAR_X(1) - 14} y={BAR_BASE - BAR_H(1) - 14} width={92} height={BAR_H(1) + 14} rx={16} fill="none" stroke={IND} strokeWidth={6} opacity={0.5 * best} />
              <text x={BAR_X(1) + 32} y={BAR_BASE - BAR_H(1) - 100} textAnchor="middle" fontFamily={FONT_MONO} fontWeight={700} fontSize={40} fill={IND} opacity={best}>
                best
              </text>
              <text x={(BAR_X(4) + BAR_X(7) + 64) / 2} y={BAR_BASE - BAR_H(4) - 40} textAnchor="middle" fontFamily={FONT_BODY} fontWeight={700} fontSize={40} fill={MUTED} opacity={decent}>
                decent
              </text>
            </>
          ) : null}
        </svg>
        {o7 > 0.01 ? (
          <>
            <div
              style={{
                position: 'absolute',
                left: 420,
                top: 190,
                width: 580,
                height: 250,
                opacity: ten,
                transform: `scale(${1 + 0.06 * (1 - ten)})`,
              }}
            >
              <div style={{ position: 'absolute', inset: 0, background: YEL, opacity: 0.55, borderRadius: 20, transformOrigin: 'left', transform: `scaleX(${eo(t, 46.95, 47.4)})` }} />
              <div style={{ position: 'relative', textAlign: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 210, color: INK, lineHeight: '250px' }}>10×</div>
            </div>
            <Txt o={ten} y={455} x={420} w={580} size={40} font="body" weight={600} color={MUTED}>
              #1 vs #10
            </Txt>
            <Txt o={pair} y={250} x={420} w={580} size={60} font="body" weight={700} color={INK} extra={{ opacity: pair * (1 - ten) }}>
              #1 vs #10
            </Txt>
          </>
        ) : null}
      </AbsoluteFill>
    </>
  );
};

// =============================================================================
// S8 + S9 — TEST 03: the filter becomes the moat (53.3–68.7)
// =============================================================================
const SURVIVORS = new Set([3, 11]);
const Moat: React.FC<{ t: number }> = ({ t }) => {
  const o = env(t, 53.35, 68.7, 0.3, 0.35);
  if (o <= 0.005) return null;
  const deep = eio(t, 59.9, 60.7); // "hard on purpose"
  const curve = mixCurve(DIP, DEEP, deep);
  const d = curvePath(curve);
  const L = getLength(d);
  const draw = eio(t, 53.6, 54.5);
  // the "you" dot: march into the sag, wait, then push through on "the harder the dip…"
  const uy = lerp(0.03, 0.42, eio(t, 56.5, 58.6)) + 0.55 * eio(t, 64.4, 67.7);
  const [yx, yy] = at(d, L, uy);
  const fill = eo(t, 66.1, 66.9); // "moat"
  const q = eo(t, 54.75, 55.15) * (1 - eo(t, 56.4, 56.8));
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Chip o={eo(t, 53.55, 53.95) * (1 - eo(t, 56.4, 56.8))} label="TEST 03" />
      <Txt o={q} y={330} size={100}>
        Is the Dip
      </Txt>
      <Txt o={q} y={440} size={100} color={IND}>
        working for you?
      </Txt>
      <Txt o={eo(t, 59.9, 60.3)} y={250} size={110}>
        hard on
      </Txt>
      <Txt o={eo(t, 60.2, 60.6)} y={365} size={110} color={IND}>
        purpose
      </Txt>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        {fill > 0.001 ? (
          <path d={`${d} L 960 1290 L 80 1290 Z`} fill={TEAL} opacity={0.22 * fill} />
        ) : null}
        <Draw d={d} k={draw} len={L} />
        <Flag x={curve[6][0]} y={curve[6][1]} o={eo(t, 54.3, 54.6)} />
        {Array.from({ length: 16 }, (_, i) => {
          // competitors ride behind you; most fall off in the sag
          const start = 56.7 + i * 0.09;
          const u0 = lerp(0.0, 0.36 - (i % 5) * 0.03, eio(t, start, start + 1.9));
          const drop = 58.5 + ((i * 7) % 16) * 0.33; // spread over "disappears… filters out"
          const fall = SURVIVORS.has(i) ? 0 : p(t, drop, drop + 1.0);
          const [cx, cy] = at(d, L, u0);
          const gone = SURVIVORS.has(i) ? 0 : fall;
          const appear = eo(t, start - 0.2, start + 0.2);
          if (appear <= 0.005 || gone >= 0.999) return null;
          return <circle key={i} cx={cx - 20 * gone} cy={cy + 260 * gone * gone} r={16} fill={MUTED} opacity={0.6 * appear * (1 - gone)} />;
        })}
        <Dot x={yx} y={yy} r={24} o={eo(t, 56.3, 56.6)} />
        <text x={500} y={1220} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={700} fontSize={92} fill={TEAL} opacity={fill}>
          moat
        </text>
      </svg>
    </AbsoluteFill>
  );
};

// =============================================================================
// S10 — THE THREE QUESTIONS (68.5–75.8)
// =============================================================================
const Icon: React.FC<{ kind: 'dip' | 'bars' | 'moat'; x: number; y: number }> = ({ kind, x, y }) => (
  <g transform={`translate(${x} ${y})`} opacity={0.9}>
    {kind === 'dip' ? <path d="M 0 0 C 20 0 18 30 40 30 C 62 30 64 -4 80 -6" fill="none" stroke={IND} strokeWidth={7} strokeLinecap="round" /> : null}
    {kind === 'bars'
      ? [40, 22, 14, 10].map((h, i) => <rect key={i} x={i * 20} y={30 - h} width={14} height={h} rx={3} fill={i === 0 ? IND : VIO} />)
      : null}
    {kind === 'moat' ? (
      <>
        <path d="M 0 -4 C 20 -4 16 32 40 32 C 64 32 60 -8 80 -10 L 80 34 L 0 34 Z" fill={TEAL} opacity={0.35} />
        <circle cx={78} cy={-10} r={8} fill={INK} />
      </>
    ) : null}
  </g>
);
const ROWS = [
  { text: 'Is this a Dip?', at: 70.95, tick: 71.75, icon: 'dip' as const },
  { text: 'Can I win here?', at: 72.1, tick: 72.9, icon: 'bars' as const },
  { text: 'Who gets filtered out if I stay?', at: 73.25, tick: 75.0, icon: 'moat' as const },
];
const Questions: React.FC<{ t: number }> = ({ t }) => {
  const o = env(t, 68.75, 75.85, 0.3, 0.35);
  if (o <= 0.005) return null;
  const strike = eio(t, 70.1, 70.45);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Txt o={eo(t, 69.15, 69.55) * (1 - 0.45 * strike)} y={260} size={104} color={MUTED}>
        should I quit?
      </Txt>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        <Draw d="M 150 318 C 400 300 700 330 930 306" k={strike} color={PINK} w={14} />
        {ROWS.map((r, i) => {
          const k = eo(t, r.at, r.at + 0.4);
          if (k <= 0.005) return null;
          return (
            <g key={i} opacity={k} transform={`translate(0 ${(1 - k) * 24})`}>
              <Check x={130} y={640 + i * 200} k={eo(t, r.tick, r.tick + 0.35)} r={42} />
              <circle cx={130} cy={640 + i * 200} r={42} fill="none" stroke="#d8d5e3" strokeWidth={4} opacity={1 - eo(t, r.tick, r.tick + 0.35)} />
              <Icon kind={r.icon} x={900} y={620 + i * 200} />
            </g>
          );
        })}
      </svg>
      {ROWS.map((r, i) => (
        <Txt key={i} o={eo(t, r.at, r.at + 0.4)} y={600 + i * 200} x={200} w={680} align="left" size={i === 2 ? 58 : 70}>
          {r.text}
        </Txt>
      ))}
    </AbsoluteFill>
  );
};

// =============================================================================
// S11 — QUIT / STAY (75.7–80.9)
// =============================================================================
const QuitStay: React.FC<{ t: number }> = ({ t }) => {
  const o = env(t, 75.75, 80.95, 0.3, 0.45);
  if (o <= 0.005) return null;
  const great = eo(t, 79.5, 79.9);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Txt o={eo(t, 75.65, 76.05)} y={190} size={120} color={PINK}>
        QUIT
      </Txt>
      <Txt o={eo(t, 76.4, 76.8)} y={320} size={54} font="body" weight={600}>
        what goes nowhere
      </Txt>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="fadeQuit">
            <stop offset="0" stopColor={PINK} />
            <stop offset="1" stopColor={PINK} stopOpacity="0" />
          </linearGradient>
        </defs>
        {eo(t, 76.0, 76.9) > 0.001 ? <rect x={80} y={500} width={920 * eio(t, 76.0, 76.9)} height={12} rx={6} fill="url(#fadeQuit)" /> : null}
        <line x1={60} y1={700} x2={1020} y2={700} stroke="#e7e3da" strokeWidth={4} opacity={eo(t, 77.3, 77.7)} />
        <Draw d="M 80 1060 C 260 1060 260 1250 480 1250 C 700 1250 760 1090 880 1080" k={eio(t, 78.0, 79.0)} color={TEAL} />
        <Flag x={880} y={1080} s={eo(t, 78.9, 79.3)} o={eo(t, 78.9, 79.3)} />
        {great > 0.01 ? <circle cx={920} cy={980} r={90 + 30 * great} fill={YEL} opacity={0.25 * great} /> : null}
      </svg>
      <Txt o={eo(t, 77.55, 77.95)} y={760} size={120} color={TEAL}>
        STAY
      </Txt>
      <Txt o={eo(t, 77.9, 78.3)} y={890} size={48} font="body" weight={600}>
        when it&apos;s hard on the way to{' '}
        <span style={{ color: IND, fontWeight: 800, textShadow: great > 0.3 ? `0 0 ${24 * great}px ${YEL}` : 'none' }}>great</span>
      </Txt>
    </AbsoluteFill>
  );
};

// =============================================================================
// ROOT
// =============================================================================
export default function Short13Dip() {
  const frame = useCurrentFrame();
  const t = frame / 30;
  // hook: fully on at frame 0, leaves as the book arrives; returns at the end and HOLDS so
  // the last frame is frame 0 exactly.
  const hookO = t < 40 ? 1 - IN(p(t, 4.0, 4.45)) : eo(t, 80.7, 81.5);
  return (
    <AbsoluteFill style={{ background: PAPER, overflow: 'hidden' }}>
      <Backdrop t={t} />
      <Hook t={t} o={hookO} nudge={t < 40} />
      <Book t={t} />
      <Strategy t={t} />
      <Test1 t={t} />
      <Hero t={t} />
      <Niche t={t} />
      <Moat t={t} />
      <Questions t={t} />
      <QuitStay t={t} />
      <Captions lines={VO} y={1365} size={50} accent={YEL} maxWords={4} plate />
    </AbsoluteFill>
  );
}


