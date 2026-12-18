// Channel kit stills: profile picture (all three platforms) + YouTube banner.
// Static compositions — render with `npx remotion still` (see channel-kit/README.md).
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COLORS, GRADIENT } from '../../brand';
import { FONT_DISPLAY } from '../../fonts';

export const compositionConfig = {
  id: 'ChannelAvatar',
  durationInSeconds: 1,
  fps: 30,
  width: 1080,
  height: 1080,
};

// ---------------------------------------------------------------------------
// The mark: a viewfinder "frame" (four corner brackets) around a lowercase "a"
// with a yellow spark — "the aha, framed". Reads at 40px and in a circle crop.
// ---------------------------------------------------------------------------
const Mark: React.FC<{ size: number }> = ({ size }) => {
  const s = size / 1080; // authored on a 1080 grid
  const arm = 150 * s;
  const stroke = 34 * s;
  const inset = 300 * s;
  const corner = (rot: number, x: number, y: number) => (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: arm,
        height: arm,
        borderTop: `${stroke}px solid white`,
        borderLeft: `${stroke}px solid white`,
        borderTopLeftRadius: 28 * s,
        transform: `rotate(${rot}deg)`,
        opacity: 0.95,
      }}
    />
  );
  const far = size - inset - arm;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      {corner(0, inset, inset)}
      {corner(90, far, inset)}
      {corner(180, far, far)}
      {corner(270, inset, far)}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: FONT_DISPLAY,
          fontWeight: 700,
          fontSize: 430 * s,
          lineHeight: 1,
          color: 'white',
          paddingBottom: 60 * s,
          letterSpacing: -10 * s,
        }}
      >
        a
      </div>
      {/* the spark */}
      <div
        style={{
          position: 'absolute',
          left: 668 * s,
          top: 420 * s,
          width: 64 * s,
          height: 64 * s,
          borderRadius: 999,
          background: COLORS.warn,
          boxShadow: `0 0 ${60 * s}px ${COLORS.warn}`,
        }}
      />
    </div>
  );
};

const DotGrid: React.FC<{ color?: string; gap?: number; opacity?: number }> = ({
  color = 'white',
  gap = 36,
  opacity = 0.12,
}) => (
  <AbsoluteFill
    style={{
      backgroundImage: `radial-gradient(${color} 1.6px, transparent 1.6px)`,
      backgroundSize: `${gap}px ${gap}px`,
      opacity,
    }}
  />
);

const ChannelAvatar: React.FC = () => (
  <AbsoluteFill style={{ background: GRADIENT }}>
    <AbsoluteFill
      style={{ background: 'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.25), transparent 55%)' }}
    />
    <DotGrid />
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Mark size={1080} />
    </AbsoluteFill>
  </AbsoluteFill>
);
export default ChannelAvatar;
