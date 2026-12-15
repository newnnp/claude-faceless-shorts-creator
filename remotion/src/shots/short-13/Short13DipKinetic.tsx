import React from 'react';
import { AbsoluteFill, Easing, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Inter';
import { getLength, getPointAtLength } from '@remotion/paths';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG
// =============================================================================
export const compositionConfig = {
  id: 'Short13DipKinetic',
  durationInSeconds: 84,
  fps: 30,
  width: 1080,
  height: 1920,
};

// "The Dip" as editorial kinetic typography: heavy black grotesque headlines, full-bleed red bands,
// scenes alternating cream / black / red, one simple graphic per scene, hard diagonal wipes,
// small word-highlight captions. All timing is GLOBAL seconds keyed to the real word times.
// Last frame == frame 0 (seamless loop).

const FONT = loadFont('normal', { weights: ['500', '700', '800', '900'], subsets: ['latin'] }).fontFamily;

const CREAM = '#F3EFE4';
const BLACK = '#141414';
const RED = '#B23224';
const MUSTARD = '#E8A93A';
const GREY_ON_CREAM = '#B4AEA3';
const GREY_ON_BLACK = '#5E5A54';

type Bg = 'cream' | 'black' | 'red';
const BG: Record<Bg, string> = { cream: CREAM, black: BLACK, red: RED };
const INK: Record<Bg, string> = { cream: BLACK, black: CREAM, red: CREAM };
const HOT: Record<Bg, string> = { cream: RED, black: MUSTARD, red: BLACK };
const DIM: Record<Bg, string> = { cream: GREY_ON_CREAM, black: GREY_ON_BLACK, red: 'rgba(243,239,228,0.45)' };

const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const INOUT = Easing.bezier(0.65, 0, 0.35, 1);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const p = (t: number, a: number, b: number) => clamp01((t - a) / Math.max(0.0001, b - a));
const eo = (t: number, a: number, dur = 0.22) => OUT(p(t, a, a + dur));
const eio = (t: number, a: number, b: number) => INOUT(p(t, a, b));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const X = 72; // left margin of the type column

// =============================================================================
// TYPE PRIMITIVES
// =============================================================================
// One headline line that pops up on `at`. `band` = full-bleed colour bar behind it.
const Line: React.FC<{
  t: number;
  at: number;
  y: number;
  size: number;
  color: string;
  children: React.ReactNode;
  band?: string;
  weight?: number;
  x?: number;
  strike?: { at: number; color: string };
  fadeTo?: { at: number; color: string };
}> = ({ t, at, y, size, color, children, band, weight = 900, x = X, strike, fadeTo }) => {
  const k = eo(t, at, 0.22);
  if (k <= 0.001) return null;
  const bandK = band ? eo(t, at - 0.06, 0.24) : 0;
  const col = fadeTo && t >= fadeTo.at ? fadeTo.color : color;
  const sk = strike ? eio(t, strike.at, strike.at + 0.28) : 0;
  const h = size * 1.12;
  return (
    <>
      {band ? (
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: y - h * 0.5,
            width: 1080 * bandK,
            height: h,
            background: band,
          }}
        />
      ) : null}
      <div
        style={{
          position: 'absolute',
          left: x,
          top: y,
          transform: `translateY(calc(-50% + ${(1 - k) * 34}px))`,
          opacity: k,
          fontFamily: FONT,
          fontWeight: weight,
          fontSize: size,
          lineHeight: 1,
          letterSpacing: -size * 0.035,
          color: col,
          whiteSpace: 'nowrap',
          textTransform: 'uppercase',
        }}
      >
        <span style={{ position: 'relative' }}>
          {children}
          {sk > 0.001 ? (
            <span
              style={{
                position: 'absolute',
                left: -6,
                top: '52%',
                width: `calc(${sk * 100}% + 12px)`,
                height: Math.max(6, size * 0.09),
                background: strike!.color,
                transform: 'translateY(-50%)',
              }}
            />
          ) : null}
        </span>
      </div>
    </>
  );
};

const Label: React.FC<{ t: number; at: number; y: number; color: string; children: React.ReactNode }> = ({ t, at, y, color, children }) => {
  const k = eo(t, at, 0.2);
  if (k <= 0.001) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: X,
        top: y,
        opacity: k,
        transform: `translateX(${(1 - k) * -24}px)`,
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: 40,
        letterSpacing: 4,
        color,
      }}
    >
      {children}
    </div>
  );
};

// =============================================================================
// SCENES — each is a full frame with its own background.
// =============================================================================
type SceneProps = { t: number };

// S1 / S16 — HOOK (fully composed at frame 0; rebuilt for the loop)
const Hook: React.FC<SceneProps & { t0: number }> = ({ t, t0 }) => {
  const c = eo(t, t0 + 0.3, 0.45);
  return (
    <AbsoluteFill style={{ background: CREAM }}>
      <Line t={t} at={t0} y={390} size={92} color={BLACK}>
        3 ways to know
      </Line>
      <Line t={t} at={t0 + 0.08} y={600} size={210} color={CREAM} band={RED}>
        Quit
      </Line>
      <Line t={t} at={t0 + 0.16} y={830} size={170} color={BLACK}>
        or stick?
      </Line>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        {c > 0.001 ? <circle cx={830} cy={1120} r={170 * c} fill={RED} /> : null}
      </svg>
    </AbsoluteFill>
  );
};

// S2 — THE BOOK (black)
const Book: React.FC<SceneProps> = ({ t }) => {
  const bk = eo(t, 5.88, 0.4);
  const flip = eio(t, 7.68, 8.25);
  return (
    <AbsoluteFill style={{ background: BLACK }}>
      <Line t={t} at={4.52} y={330} size={78} color={CREAM}>
        Seth Godin&apos;s
      </Line>
      <Line t={t} at={6.7} y={480} size={190} color={MUSTARD}>
        The Dip
      </Line>
      <Line t={t} at={8.92} y={640} size={78} color={GREY_ON_BLACK} fadeTo={{ at: 9.0, color: CREAM }}>
        flips quitting
      </Line>
      {bk > 0.001 ? (
        <div
          style={{
            position: 'absolute',
            left: 540 - 170,
            top: 800,
            width: 340,
            height: 460,
            background: CREAM,
            opacity: bk,
            transform: `translateY(${(1 - bk) * 60}px) rotate(${180 * flip}deg)`,
          }}
        >
          <svg width={340} height={460}>
            <path d="M 60 200 A 110 110 0 0 0 280 200 Z" fill={RED} />
            <rect x={60} y={360} width={220} height={18} fill={BLACK} />
            <rect x={60} y={392} width={140} height={18} fill={BLACK} />
          </svg>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// S3 — QUITTING ≠ FAILING → STRATEGY (cream)
const Strategy: React.FC<SceneProps> = ({ t }) => (
  <AbsoluteFill style={{ background: CREAM }}>
    <Label t={t} at={9.82} y={250} color={GREY_ON_CREAM}>
      MOST PEOPLE THINK
    </Label>
    <Line t={t} at={10.66} y={420} size={150} color={BLACK}>
      Quitting
    </Line>
    <Line t={t} at={11.02} y={570} size={110} color={GREY_ON_CREAM}>
      =
    </Line>
    <Line t={t} at={11.54} y={720} size={150} color={BLACK} strike={{ at: 12.44, color: RED }}>
      Failure
    </Line>
    <Line t={t} at={14.06} y={900} size={150} color={CREAM} band={RED}>
      Strategy
    </Line>
  </AbsoluteFill>
);

// S4 — TIME + ENERGY, SPEND WHERE IT PAYS OFF (red)
const Energy: React.FC<SceneProps> = ({ t }) => {
  const cells = [];
  for (let i = 0; i < 12; i++) {
    const gx = X + 40 + (i % 6) * 150;
    const gy = 860 + Math.floor(i / 6) * 150;
    const m = eio(t, 17.48 + i * 0.04, 17.98 + i * 0.04);
    const tx = lerp(gx, 760, m);
    const ty = lerp(gy, 1260 - i * 46, m);
    const k = eo(t, 16.18 + i * 0.04, 0.2);
    cells.push(<rect key={i} x={tx} y={ty} width={lerp(90, 200, m)} height={lerp(90, 38, m)} fill={CREAM} opacity={k} />);
  }
  return (
    <AbsoluteFill style={{ background: RED }}>
      <Label t={t} at={15.26} y={250} color="rgba(243,239,228,0.6)">
        YOU ONLY HAVE SO MUCH
      </Label>
      <Line t={t} at={16.18} y={420} size={130} color={CREAM}>
        Time
      </Line>
      <Line t={t} at={16.56} y={560} size={130} color={CREAM}>
        + Energy
      </Line>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        {cells}
      </svg>
      <Line t={t} at={18.54} y={1360} size={96} color={BLACK}>
        Where it pays off
      </Line>
    </AbsoluteFill>
  );
};

// S5 — TEST 01: DIP OR DEAD END? (black)
const Test1: React.FC<SceneProps> = ({ t }) => (
  <AbsoluteFill style={{ background: BLACK }}>
    <Line t={t} at={20.02} y={300} size={84} color={BLACK} band={MUSTARD}>
      Test 01
    </Line>
    <Line t={t} at={21.56} y={560} size={230} color={CREAM}>
      Dip
    </Line>
    <Line t={t} at={22.16} y={740} size={110} color={GREY_ON_BLACK}>
      or
    </Line>
    <Line t={t} at={22.56} y={920} size={180} color={RED}>
      Dead end?
    </Line>
  </AbsoluteFill>
);

// S6 — THE DIP: miserable middle, but it ends (cream). A dot rides a dip line.
const DIP_D = 'M 72 980 C 300 980 300 1300 540 1300 C 780 1300 780 980 1008 980';
const DIP_LEN = getLength(DIP_D);
const DipScene: React.FC<SceneProps> = ({ t }) => {
  const draw = eio(t, 23.78, 24.6);
  let u = 0.02;
  u = lerp(u, 0.5, eio(t, 24.62, 25.6));
  u = lerp(u, 0.8, eio(t, 29.16, 30.0));
  u = lerp(u, 0.995, eio(t, 30.0, 30.3));
  const pt = getPointAtLength(DIP_D, u * DIP_LEN);
  const flag = eo(t, 27.24, 0.3);
  const ends = eo(t, 30.26, 0.3);
  return (
    <AbsoluteFill style={{ background: CREAM }}>
      <Line t={t} at={23.78} y={330} size={170} color={BLACK}>
        A dip
      </Line>
      <Line t={t} at={24.62} y={500} size={96} color={CREAM} band={RED}>
        Miserable middle
      </Line>
      <Line t={t} at={29.16} y={660} size={96} color={BLACK}>
        Hard,
      </Line>
      <Line t={t} at={30.26} y={660} x={X + 330} size={96} color={RED}>
        but it ends
      </Line>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <path d={DIP_D} fill="none" stroke={BLACK} strokeWidth={18} strokeDasharray={DIP_LEN} strokeDashoffset={DIP_LEN * (1 - draw)} />
        {flag > 0.001 ? (
          <g opacity={flag}>
            <rect x={990} y={830} width={10} height={150} fill={BLACK} />
            <rect x={1000} y={830} width={0.01 + 60 * flag} height={44} fill={ends > 0 ? RED : BLACK} />
          </g>
        ) : null}
        {draw > 0.05 ? <circle cx={pt.x} cy={pt.y - 30} r={30 * (1 + 0.25 * ends)} fill={RED} /> : null}
      </svg>
    </AbsoluteFill>
  );
};

// S7 — DEAD END: hard forever (black). An endless dotted track.
const DeadEnd: React.FC<SceneProps> = ({ t }) => {
  const scroll = ((Math.max(0, t - 31.5) * 260) % 70) ;
  const dots = [];
  for (let i = 0; i < 18; i++) {
    const x = 72 + i * 70 - scroll;
    if (x < 60 || x > 1020) continue;
    dots.push(<circle key={i} cx={x} cy={1100} r={12} fill={MUSTARD} opacity={eo(t, 31.5 + i * 0.02, 0.2)} />);
  }
  return (
    <AbsoluteFill style={{ background: BLACK }}>
      <Line t={t} at={31.26} y={360} size={170} color={CREAM}>
        Dead end
      </Line>
      <Line t={t} at={32.3} y={540} size={110} color={GREY_ON_BLACK}>
        Hard
      </Line>
      <Line t={t} at={32.68} y={680} size={150} color={MUSTARD}>
        Forever
      </Line>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        {dots}
        <rect x={500} y={1040} width={120} height={120} fill="none" stroke={CREAM} strokeWidth={8} opacity={eo(t, 31.5)} />
      </svg>
    </AbsoluteFill>
  );
};

// S8 — KEEP GOING / WALK AWAY (cream)
const Verdict: React.FC<SceneProps> = ({ t }) => {
  const a1 = eo(t, 34.08, 0.35);
  const a2 = eo(t, 35.66, 0.35);
  return (
    <AbsoluteFill style={{ background: CREAM }}>
      <Label t={t} at={33.76} y={300} color={GREY_ON_CREAM}>
        IN A DIP
      </Label>
      <Line t={t} at={33.76} y={440} size={140} color={BLACK}>
        Keep going
      </Line>
      <Label t={t} at={35.42} y={720} color={GREY_ON_CREAM}>
        AT A DEAD END
      </Label>
      <Line t={t} at={35.42} y={860} size={140} color={CREAM} band={RED}>
        Walk away
      </Line>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        {a1 > 0.001 ? (
          <g transform={`translate(${lerp(560, 760, a1)} 1130)`} opacity={a1}>
            <rect x={-200} y={-10} width={200} height={20} fill={BLACK} />
            <polygon points="0,-40 60,0 0,40" fill={BLACK} />
          </g>
        ) : null}
        {a2 > 0.001 ? (
          <g transform={`translate(${lerp(520, 320, a2)} 1250)`} opacity={a2}>
            <rect x={0} y={-10} width={200} height={20} fill={RED} />
            <polygon points="0,-40 -60,0 0,40" fill={RED} />
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};

// S9 — TEST 02: BEST IN YOUR LITTLE CORNER (black) — grid, the corner cell lights red.
const Corner: React.FC<SceneProps> = ({ t }) => {
  const cells = [];
  const hit = eo(t, 40.36, 0.3);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 7; c++) {
      const corner = r === 3 && c === 6;
      const k = eo(t, 38.9 + (r + c) * 0.03, 0.2);
      cells.push(
        <rect key={`${r}${c}`} x={X + c * 130} y={900 + r * 130} width={100} height={100} fill={corner && hit > 0 ? RED : '#3A3733'} opacity={k} transform={corner ? `` : ''} />,
      );
    }
  }
  return (
    <AbsoluteFill style={{ background: BLACK }}>
      <Line t={t} at={37.86} y={300} size={84} color={BLACK} band={MUSTARD}>
        Test 02
      </Line>
      <Line t={t} at={39.46} y={500} size={130} color={CREAM}>
        Be the best
      </Line>
      <Line t={t} at={40.36} y={650} size={110} color={MUSTARD}>
        in your corner
      </Line>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        {cells}
      </svg>
    </AbsoluteFill>
  );
};

// S10 — #1 GETS 10× #10 (cream). Two bars drawn to true scale.
const TenX: React.FC<SceneProps> = ({ t }) => {
  const W1 = 860;
  const b1 = eio(t, 41.84, 42.6);
  const b10 = eio(t, 45.88, 46.3);
  const big = eo(t, 46.92, 0.3);
  return (
    <AbsoluteFill style={{ background: CREAM }}>
      <Label t={t} at={42.56} y={250} color={GREY_ON_CREAM}>
        REWARDS IN A NICHE
      </Label>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <text x={X} y={430} fontFamily={FONT} fontWeight={900} fontSize={64} fill={BLACK} opacity={eo(t, 41.84)}>
          #1
        </text>
        <rect x={X} y={460} width={W1 * b1} height={110} fill={RED} />
        <text x={X} y={690} fontFamily={FONT} fontWeight={900} fontSize={64} fill={BLACK} opacity={eo(t, 45.88)}>
          #10
        </text>
        <rect x={X} y={720} width={(W1 / 10) * b10} height={110} fill={BLACK} />
        {/* ten #10-sized ticks across the #1 bar */}
        {Array.from({ length: 9 }, (_, j) => (
          <rect key={j} x={X + ((j + 1) * W1) / 10 - 3} y={460} width={6} height={110 * eo(t, 46.92 + j * 0.04, 0.15)} fill={CREAM} />
        ))}
      </svg>
      {big > 0.001 ? (
        <div
          style={{
            position: 'absolute',
            left: X,
            top: 1000,
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 380,
            lineHeight: 1,
            letterSpacing: -14,
            color: RED,
            opacity: big,
            transform: `translateY(${(1 - big) * 40}px)`,
          }}
        >
          10×
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// S11 — DECENT DOESN'T PAY / THE BEST AT SOMETHING SPECIFIC DOES (red)
const Decent: React.FC<SceneProps> = ({ t }) => (
  <AbsoluteFill style={{ background: RED }}>
    <Line t={t} at={48.86} y={420} size={170} color={CREAM} strike={{ at: 49.36, color: BLACK }}>
      Decent
    </Line>
    <Label t={t} at={49.68} y={560} color="rgba(243,239,228,0.6)">
      DOESN&apos;T PAY
    </Label>
    <Line t={t} at={50.9} y={800} size={130} color={CREAM}>
      The best at
    </Line>
    <Line t={t} at={51.7} y={960} size={130} color={BLACK}>
      Something
    </Line>
    <Line t={t} at={51.9} y={1110} size={130} color={BLACK}>
      specific
    </Line>
  </AbsoluteFill>
);

// S12 — TEST 03: IS THE DIP WORKING FOR YOU? competition disappears (black)
const Filter: React.FC<SceneProps> = ({ t }) => {
  const dots = [];
  for (let i = 0; i < 40; i++) {
    const c = i % 8;
    const r = Math.floor(i / 8);
    const keep = i === 27;
    const fall = 58.94 + ((i * 7) % 11) * 0.05;
    const k = eo(t, 56.7 + i * 0.015, 0.2) * (keep ? 1 : 1 - p(t, fall, fall + 0.25));
    const dy = keep ? 0 : 160 * Easing.in(Easing.quad)(p(t, fall, fall + 0.35));
    dots.push(<circle key={i} cx={X + 50 + c * 120} cy={960 + r * 100 + dy} r={keep ? 34 : 24} fill={keep ? RED : '#5E5A54'} opacity={k} />);
  }
  return (
    <AbsoluteFill style={{ background: BLACK }}>
      <Line t={t} at={53.96} y={300} size={84} color={BLACK} band={MUSTARD}>
        Test 03
      </Line>
      <Line t={t} at={55.08} y={500} size={120} color={CREAM}>
        Is the dip
      </Line>
      <Line t={t} at={55.48} y={640} size={92} color={MUSTARD}>
        working for you?
      </Line>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        {dots}
      </svg>
    </AbsoluteFill>
  );
};

// S13 — HARD ON PURPOSE → THE MOAT (cream). A ring draws around the survivor.
const Moat: React.FC<SceneProps> = ({ t }) => {
  const swap = t >= 64.54;
  const ring = eio(t, 66.52, 67.4);
  const push = eo(t, 67.68, 0.3);
  const C = 2 * Math.PI * 190;
  const small = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const fall = 61.86 + i * 0.08;
    const k = eo(t, 60.5 + i * 0.03, 0.2) * (1 - p(t, fall, fall + 0.3));
    small.push(<circle key={i} cx={540 + Math.cos(a) * 270} cy={1150 + Math.sin(a) * 270 + 120 * p(t, fall, fall + 0.3)} r={20} fill={GREY_ON_CREAM} opacity={k} />);
  }
  return (
    <AbsoluteFill style={{ background: CREAM }}>
      {!swap ? (
        <>
          <Line t={t} at={60.26} y={330} size={170} color={BLACK}>
            Hard
          </Line>
          <Line t={t} at={60.88} y={500} size={130} color={CREAM} band={RED}>
            On purpose
          </Line>
          <Label t={t} at={61.86} y={620} color={GREY_ON_CREAM}>
            IT FILTERS OUT THE UNCOMMITTED
          </Label>
        </>
      ) : (
        <>
          <Line t={t} at={64.72} y={330} size={120} color={BLACK}>
            Harder dip
          </Line>
          <Line t={t} at={65.9} y={500} size={108} color={CREAM} band={RED}>
            Stronger moat
          </Line>
        </>
      )}
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        {small}
        <circle cx={540} cy={1150} r={130 * eo(t, 60.26, 0.35) * (1 + 0.12 * push)} fill={RED} />
        {ring > 0.001 ? (
          <circle
            cx={540}
            cy={1150}
            r={190}
            fill="none"
            stroke={BLACK}
            strokeWidth={34}
            strokeDasharray={C}
            strokeDashoffset={C * (1 - ring)}
            transform="rotate(-90 540 1150)"
          />
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};

// S14 — DON'T ASK "SHOULD I QUIT?" — ASK THESE THREE (black)
const Questions: React.FC<SceneProps> = ({ t }) => {
  const q = (n: string, text: string, at: number, y: number) => (
    <>
      <Line t={t} at={at} y={y} size={56} color={MUSTARD} weight={800}>
        {n}
      </Line>
      <Line t={t} at={at + 0.04} y={y} x={X + 110} size={78} color={CREAM}>
        {text}
      </Line>
    </>
  );
  return (
    <AbsoluteFill style={{ background: BLACK }}>
      <Label t={t} at={68.9} y={240} color={GREY_ON_BLACK}>
        DON&apos;T ASK
      </Label>
      <Line t={t} at={69.5} y={380} size={110} color={GREY_ON_BLACK} strike={{ at: 69.9, color: RED }}>
        Should I quit?
      </Line>
      <Line t={t} at={70.72} y={600} size={150} color={CREAM}>
        Ask:
      </Line>
      {q('01', 'Is this a dip?', 71.28, 800)}
      {q('02', 'Can I win here?', 72.44, 950)}
      {q('03', 'Who gets filtered?', 73.94, 1100)}
    </AbsoluteFill>
  );
};

// S15 — QUIT / STAY (cream)
const QuitStay: React.FC<SceneProps> = ({ t }) => (
  <AbsoluteFill style={{ background: CREAM }}>
    <Line t={t} at={75.92} y={400} size={190} color={BLACK}>
      Quit
    </Line>
    <Line t={t} at={76.76} y={560} size={70} color={GREY_ON_CREAM} weight={800}>
      what goes nowhere
    </Line>
    <Line t={t} at={77.9} y={800} size={190} color={CREAM} band={RED}>
      Stay
    </Line>
    <Line t={t} at={79.0} y={970} size={70} color={BLACK} weight={800}>
      on the hard way to
    </Line>
    <Line t={t} at={79.86} y={1110} size={150} color={RED}>
      great.
    </Line>
  </AbsoluteFill>
);

// =============================================================================
// TIMELINE + WIPES
// =============================================================================
type Seg = { start: number; bg: Bg; el: (t: number) => React.ReactNode };
const SEGS: Seg[] = [
  { start: 0, bg: 'cream', el: (t) => <Hook t={t} t0={-10} /> },
  { start: 4.3, bg: 'black', el: (t) => <Book t={t} /> },
  { start: 9.5, bg: 'cream', el: (t) => <Strategy t={t} /> },
  { start: 14.75, bg: 'red', el: (t) => <Energy t={t} /> },
  { start: 19.4, bg: 'black', el: (t) => <Test1 t={t} /> },
  { start: 23.35, bg: 'cream', el: (t) => <DipScene t={t} /> },
  { start: 30.85, bg: 'black', el: (t) => <DeadEnd t={t} /> },
  { start: 33.45, bg: 'cream', el: (t) => <Verdict t={t} /> },
  { start: 37.25, bg: 'black', el: (t) => <Corner t={t} /> },
  { start: 40.9, bg: 'cream', el: (t) => <TenX t={t} /> },
  { start: 48.25, bg: 'red', el: (t) => <Decent t={t} /> },
  { start: 53.35, bg: 'black', el: (t) => <Filter t={t} /> },
  { start: 59.75, bg: 'cream', el: (t) => <Moat t={t} /> },
  { start: 68.45, bg: 'black', el: (t) => <Questions t={t} /> },
  { start: 75.6, bg: 'cream', el: (t) => <QuitStay t={t} /> },
  { start: 80.5, bg: 'cream', el: (t) => <Hook t={t} t0={80.62} /> },
];
const WIPE = 0.34;
const segAt = (t: number) => {
  let i = 0;
  for (let k = 0; k < SEGS.length; k++) if (t >= SEGS[k].start) i = k;
  return i;
};

// New scene enters from the left behind a "/"-slanted edge.
const wipeClip = (k: number) => {
  const c = -40 + (1080 + 0.32 * 1920 + 80) * k;
  return `polygon(-200px 0px, ${c}px 0px, ${c - 0.32 * 1920}px 1920px, -200px 1920px)`;
};

// =============================================================================
// CAPTIONS — small, centred, no plate; spoken / current / upcoming colours.
// =============================================================================
type W = { w: string; start: number; end: number };
const CHUNKS: { words: W[]; start: number; hold: number }[] = (() => {
  const out: { words: W[]; start: number; hold: number }[] = [];
  VO.forEach((ln) => {
    const ws = ln.words ?? [];
    if (!ws.length) return;
    const n = Math.ceil(ws.length / 5);
    const per = Math.ceil(ws.length / n);
    for (let i = 0; i < ws.length; i += per) {
      const words = ws.slice(i, i + per);
      out.push({ words, start: words[0].start, hold: 0 });
    }
  });
  out.forEach((c, i) => {
    c.hold = Math.min(i + 1 < out.length ? out[i + 1].start : Infinity, c.words[c.words.length - 1].end + 0.5);
  });
  return out;
})();

const Captions: React.FC<{ t: number; bg: Bg }> = ({ t, bg }) => {
  const c = CHUNKS.find((x) => t >= x.start && t < x.hold);
  if (!c) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: 80,
        right: 80,
        top: 1480,
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        columnGap: 14,
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: 44,
        lineHeight: 1.25,
      }}
    >
      {c.words.map((w, i) => {
        const cur = t >= w.start && t < w.end + 0.04;
        const said = t >= w.end + 0.04;
        return (
          <span key={i} style={{ color: cur ? HOT[bg] : said ? INK[bg] : DIM[bg] }}>
            {w.w}
          </span>
        );
      })}
    </div>
  );
};

// =============================================================================
// ROOT
// =============================================================================
export default function Short13DipKinetic() {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const i = segAt(t);
  const seg = SEGS[i];
  const inWipe = i > 0 && t < seg.start + WIPE;
  const prev = inWipe ? SEGS[i - 1] : null;
  const k = inWipe ? INOUT(p(t, seg.start, seg.start + WIPE)) : 1;
  return (
    <AbsoluteFill style={{ background: BG[seg.bg], overflow: 'hidden' }}>
      {prev ? <AbsoluteFill>{prev.el(t)}</AbsoluteFill> : null}
      <AbsoluteFill style={prev ? { clipPath: wipeClip(k) } : undefined}>{seg.el(t)}</AbsoluteFill>
      <Captions t={t} bg={inWipe && k < 0.5 ? prev!.bg : seg.bg} />
    </AbsoluteFill>
  );
}
