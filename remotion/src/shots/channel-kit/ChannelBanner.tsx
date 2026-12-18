// YouTube channel banner, 2560×1440. Everything that matters sits inside the
// 1546×423 "safe on all devices" box in the centre; the rest is atmosphere
// (TV shows the full image, desktop a 2560×423 strip, phones only the safe box).
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COLORS, GRADIENT } from '../../brand';
import { FONT_DISPLAY, FONT_BODY, FONT_MONO } from '../../fonts';

export const compositionConfig = {
  id: 'ChannelBanner',
  durationInSeconds: 1,
  fps: 30,
  width: 2560,
  height: 1440,
};

const W = 2560;
const H = 1440;
const SAFE_W = 1546;
const SAFE_H = 423;

const TOPICS: { label: string; color: string }[] = [
  { label: 'chess', color: COLORS.accent },
  { label: 'math', color: COLORS.accent2 },
  { label: 'probability', color: COLORS.signal },
  { label: 'money', color: COLORS.warn },
  { label: 'maps', color: COLORS.signalAlt },
  { label: 'physics', color: COLORS.danger },
  { label: 'code', color: COLORS.accent },
];

const Blob: React.FC<{ x: number; y: number; r: number; color: string; o?: number }> = ({ x, y, r, color, o = 0.55 }) => (
  <div
    style={{
      position: 'absolute',
      left: x - r,
      top: y - r,
      width: r * 2,
      height: r * 2,
      borderRadius: 999,
      background: `radial-gradient(circle, ${color} 0%, transparent 68%)`,
      opacity: o,
    }}
  />
);

// Small mark (same as the avatar, simplified) for the wordmark lockup.
const MiniMark: React.FC<{ size: number }> = ({ size }) => {
  const s = size / 200;
  const arm = 46 * s;
  const st = 10 * s;
  const inset = 30 * s;
  const far = size - inset - arm;
  const c = (rot: number, x: number, y: number) => (
    <div
      style={{
        position: 'absolute', left: x, top: y, width: arm, height: arm,
        borderTop: `${st}px solid white`, borderLeft: `${st}px solid white`,
        borderTopLeftRadius: 8 * s, transform: `rotate(${rot}deg)`,
      }}
    />
  );
  return (
    <div
      style={{
        position: 'relative', width: size, height: size, borderRadius: 44 * s,
        background: GRADIENT, boxShadow: '0 12px 40px rgba(99,102,241,0.45)',
      }}
    >
      {c(0, inset, inset)}
      {c(90, far, inset)}
      {c(180, far, far)}
      {c(270, inset, far)}
      <div
        style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 112 * s, color: 'white', paddingBottom: 14 * s,
        }}
      >
        a
      </div>
      <div
        style={{
          position: 'absolute', left: 128 * s, top: 78 * s, width: 16 * s, height: 16 * s, borderRadius: 999,
          background: COLORS.warn, boxShadow: `0 0 ${16 * s}px ${COLORS.warn}`,
        }}
      />
    </div>
  );
};

// Faint diagram motifs in the outer (TV-only / desktop-edge) area.
const Motifs: React.FC = () => (
  <svg width={W} height={H} style={{ position: 'absolute', inset: 0, opacity: 0.22 }}>
    {/* compound curve, left */}
    <path d="M 80 1180 C 300 1170, 420 1050, 520 760" stroke={COLORS.signal} strokeWidth={6} fill="none" strokeLinecap="round" />
    <line x1={80} y1={1180} x2={560} y2={1180} stroke="white" strokeWidth={3} />
    <line x1={80} y1={1180} x2={80} y2={720} stroke="white" strokeWidth={3} />
    {/* sorting bars, right */}
    {[0.35, 0.6, 0.45, 0.85, 0.55, 1, 0.7].map((h, i) => (
      <rect key={i} x={2080 + i * 58} y={1200 - h * 380} width={40} height={h * 380} rx={8}
        fill={i === 5 ? COLORS.warn : COLORS.accent2} />
    ))}
    {/* chess squares, top-left */}
    {Array.from({ length: 16 }).map((_, i) => {
      const cx = i % 4, cy = Math.floor(i / 4);
      return (cx + cy) % 2 === 0 ? (
        <rect key={i} x={140 + cx * 60} y={150 + cy * 60} width={60} height={60} fill="white" />
      ) : null;
    })}
    {/* orbit, top-right */}
    <circle cx={2250} cy={330} r={70} fill={COLORS.accent} />
    <ellipse cx={2250} cy={330} rx={220} ry={120} stroke="white" strokeWidth={3} fill="none" strokeDasharray="10 14" />
    <circle cx={2470} cy={330} r={16} fill={COLORS.warn} />
  </svg>
);

const ChannelBanner: React.FC = () => (
  <AbsoluteFill style={{ background: COLORS.ink, overflow: 'hidden' }}>
    <Blob x={700} y={560} r={720} color={COLORS.accent} o={0.5} />
    <Blob x={1900} y={900} r={760} color={COLORS.signal} o={0.35} />
    <Blob x={1350} y={420} r={600} color={COLORS.accent2} o={0.35} />
    <AbsoluteFill
      style={{
        backgroundImage: 'radial-gradient(white 2px, transparent 2px)',
        backgroundSize: '44px 44px',
        opacity: 0.07,
      }}
    />
    <Motifs />

    {/* SAFE AREA content */}
    <div
      style={{
        position: 'absolute',
        left: (W - SAFE_W) / 2,
        top: (H - SAFE_H) / 2,
        width: SAFE_W,
        height: SAFE_H,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 56,
        paddingLeft: 40,
        paddingRight: 40,
        boxSizing: 'border-box',
      }}
    >
      <MiniMark size={220} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div
          style={{
            fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 132, lineHeight: 1,
            letterSpacing: -4, color: 'white',
          }}
        >
          Aha Frames
        </div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 500, fontSize: 44, color: COLORS.d300 }}>
          Big ideas you can <span style={{ color: COLORS.warn }}>see</span>. Under a minute each.
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
          {TOPICS.map((t) => (
            <div
              key={t.label}
              style={{
                fontFamily: FONT_MONO, fontWeight: 500, fontSize: 26, color: 'white',
                padding: '8px 18px', borderRadius: 999,
                background: 'rgba(255,255,255,0.08)',
                border: `2px solid ${t.color}`,
              }}
            >
              {t.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  </AbsoluteFill>
);
export default ChannelBanner;
