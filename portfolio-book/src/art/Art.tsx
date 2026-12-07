/* Built-in placeholder artworks (pure SVG, no external requests).
   Replace any of them from content.ts with { type: 'image', src, alt }. */
import type { ReactElement } from 'react';
import type { ArtName } from '../content';

const S = { width: '100%', height: '100%', display: 'block' } as const;

function Grain({ id, o = 0.18 }: { id: string; o?: number }) {
  return (
    <>
      <filter id={`${id}-g`} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
        <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 1.2 -0.35" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id}-g)`} opacity={o} style={{ mixBlendMode: 'overlay' }} />
    </>
  );
}

/* 1. Halcyon synth — brass & graphite instrument, lit from above. */
function Synth() {
  const knobs = [0, 1, 2, 3, 4, 5];
  return (
    <svg viewBox="0 0 600 460" preserveAspectRatio="xMidYMid slice" style={S} aria-hidden>
      <defs>
        <radialGradient id="sy-bg" cx="50%" cy="35%" r="70%">
          <stop offset="0" stopColor="#2a2724" />
          <stop offset="0.55" stopColor="#111" />
          <stop offset="1" stopColor="#060606" />
        </radialGradient>
        <linearGradient id="sy-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5c5a57" />
          <stop offset="0.45" stopColor="#2b2a29" />
          <stop offset="1" stopColor="#151515" />
        </linearGradient>
        <linearGradient id="sy-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c89b55" />
          <stop offset="0.5" stopColor="#8a6330" />
          <stop offset="1" stopColor="#3a2812" />
        </linearGradient>
        <linearGradient id="sy-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6e4d22" />
          <stop offset="1" stopColor="#2a1c0b" />
        </linearGradient>
        <radialGradient id="sy-knob" cx="35%" cy="30%" r="70%">
          <stop offset="0" stopColor="#f3d7a1" />
          <stop offset="0.5" stopColor="#a87a3c" />
          <stop offset="1" stopColor="#3b2810" />
        </radialGradient>
        <linearGradient id="sy-glint" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id="sy-blur"><feGaussianBlur stdDeviation="14" /></filter>
      </defs>
      <rect width="600" height="460" fill="url(#sy-bg)" />
      {/* light cone */}
      <ellipse cx="300" cy="150" rx="260" ry="120" fill="#ffd9a0" opacity="0.06" filter="url(#sy-blur)" />
      {/* floor shadow */}
      <ellipse cx="300" cy="352" rx="230" ry="26" fill="#000" opacity="0.8" filter="url(#sy-blur)" />
      {/* body: isometric slab */}
      <g transform="translate(0 6)">
        <polygon points="110,232 330,170 500,214 280,282" fill="url(#sy-top)" />
        <polygon points="110,232 280,282 280,340 110,286" fill="url(#sy-front)" />
        <polygon points="280,282 500,214 500,268 280,340" fill="url(#sy-side)" />
        {/* top grille + screen */}
        <polygon points="300,190 430,224 400,233 270,199" fill="#0b0b0b" />
        <polygon points="303,193 420,224 401,229 283,198" fill="#1d3cff" opacity="0.85" />
        {/* knobs */}
        {knobs.map((k) => {
          const x = 160 + k * 26;
          const y = 236 + k * 7.6 - (k % 2) * 0;
          return (
            <g key={k}>
              <ellipse cx={x} cy={y + 5} rx="10" ry="5" fill="#000" opacity="0.6" />
              <rect x={x - 9} y={y - 9} width="18" height="12" fill="#5a3f18" />
              <ellipse cx={x} cy={y + 3} rx="9" ry="4.6" fill="#4a3313" />
              <ellipse cx={x} cy={y - 9} rx="9" ry="4.6" fill="url(#sy-knob)" />
              <line x1={x} y1={y - 9} x2={x + 5} y2={y - 11} stroke="#1a1208" strokeWidth="1.4" />
            </g>
          );
        })}
        {/* faders */}
        {[0, 1, 2, 3].map((k) => (
          <g key={k}>
            <line x1={300 + k * 30} y1={256 - k * 8} x2={330 + k * 30} y2={248 - k * 8} stroke="#050505" strokeWidth="3" />
            <rect x={308 + k * 30 + (k % 2) * 8} y={246 - k * 8} width="8" height="10" fill="#d9b072" />
          </g>
        ))}
        {/* engraved front lines */}
        {[0, 1, 2].map((k) => (
          <line key={k} x1="124" y1={260 + k * 12} x2="268" y2={302 + k * 12} stroke="#2b1d0b" strokeWidth="1" opacity="0.7" />
        ))}
        {/* edge glints */}
        <polygon points="110,232 280,282 280,285 110,235" fill="url(#sy-glint)" />
        <polygon points="280,282 500,214 500,217 280,285" fill="#ffe4b3" opacity="0.35" />
      </g>
      {/* callout */}
      <line x1="380" y1="300" x2="470" y2="360" stroke="#d9d2c4" strokeWidth="0.8" opacity="0.7" />
      <circle cx="380" cy="300" r="3" fill="#d9d2c4" />
      <Grain id="sy" o={0.22} />
    </svg>
  );
}

/* 2. Glowing blue control device (reference-inspired). */
function Device() {
  const icons = Array.from({ length: 16 }, (_, i) => i);
  return (
    <svg viewBox="0 0 520 420" preserveAspectRatio="xMidYMid slice" style={S} aria-hidden>
      <defs>
        <radialGradient id="dv-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#2d52ff" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#1530c9" stopOpacity="0.35" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="dv-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a2e3a" />
          <stop offset="1" stopColor="#07080c" />
        </linearGradient>
        <linearGradient id="dv-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9fb3ff" />
          <stop offset="0.5" stopColor="#3150ff" />
          <stop offset="1" stopColor="#0b1660" />
        </linearGradient>
        <filter id="dv-b"><feGaussianBlur stdDeviation="22" /></filter>
      </defs>
      <rect width="520" height="420" fill="#050507" />
      <ellipse cx="260" cy="215" rx="230" ry="170" fill="url(#dv-glow)" filter="url(#dv-b)" />
      <g transform="rotate(-4 260 210)">
        <rect x="150" y="90" width="220" height="240" rx="34" fill="url(#dv-rim)" />
        <rect x="156" y="96" width="208" height="228" rx="29" fill="url(#dv-body)" />
        {icons.map((i) => {
          const c = i % 4;
          const r = Math.floor(i / 4);
          const x = 178 + c * 44;
          const y = 116 + r * 44;
          const on = i === 5 || i === 10;
          return (
            <g key={i}>
              <rect x={x} y={y} width="32" height="32" rx="9" fill={on ? '#2f55ff' : '#1b1e27'} />
              {i % 3 === 0 ? (
                <circle cx={x + 16} cy={y + 16} r="6" fill="none" stroke="#e8ecff" strokeWidth="2" opacity={on ? 1 : 0.75} />
              ) : i % 3 === 1 ? (
                <rect x={x + 10} y={y + 10} width="12" height="12" rx="2" fill="#e8ecff" opacity={on ? 1 : 0.7} />
              ) : (
                <path d={`M${x + 9} ${y + 22} L${x + 16} ${y + 9} L${x + 23} ${y + 22} Z`} fill="#e8ecff" opacity="0.7" />
              )}
            </g>
          );
        })}
        <rect x="200" y="294" width="120" height="20" rx="10" fill="#2f55ff" />
        <rect x="236" y="301" width="48" height="6" rx="3" fill="#fff" opacity="0.9" />
      </g>
      <Grain id="dv" o={0.2} />
    </svg>
  );
}

/* 3. Northwind identity poster — designed 2:1 so it can bleed across a spread. */
function Atlas() {
  const lines = Array.from({ length: 24 }, (_, i) => i);
  return (
    <svg viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" style={S} aria-hidden>
      <defs>
        <linearGradient id="at-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1638e8" />
          <stop offset="1" stopColor="#0a1c8f" />
        </linearGradient>
      </defs>
      <rect width="1000" height="620" fill="url(#at-bg)" />
      {lines.map((i) => (
        <line key={`v${i}`} x1={i * 44} y1="0" x2={i * 44} y2="620" stroke="#fff" strokeOpacity="0.08" />
      ))}
      {lines.slice(0, 15).map((i) => (
        <line key={`h${i}`} x1="0" y1={i * 44} x2="1000" y2={i * 44} stroke="#fff" strokeOpacity="0.08" />
      ))}
      {/* depth contours */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path
          key={i}
          d={`M-20 ${420 + i * 22} C 180 ${340 + i * 30}, 360 ${520 - i * 10}, 560 ${430 + i * 18} S 900 ${360 + i * 26}, 1040 ${400 + i * 20}`}
          fill="none"
          stroke="#efe8da"
          strokeOpacity={0.18 + i * 0.05}
          strokeWidth="1.2"
        />
      ))}
      {/* compass arcs */}
      <g transform="translate(720 250)" fill="none" stroke="#efe8da">
        <circle r="190" strokeOpacity="0.35" />
        <circle r="150" strokeOpacity="0.2" strokeDasharray="2 8" />
        <path d="M0 -230 L0 230 M-230 0 L230 0" strokeOpacity="0.25" />
        <path d="M0 -190 L18 0 L0 190 L-18 0 Z" fill="#efe8da" fillOpacity="0.9" stroke="none" transform="rotate(28)" />
        <text x="0" y="-205" textAnchor="middle" fill="#efe8da" stroke="none" fontFamily="Inter Tight Variable, sans-serif" fontSize="16" letterSpacing="4">
          028°
        </text>
      </g>
      {/* drawn N */}
      <path
        d="M120 470 L120 150 L170 150 L330 380 L330 150 L380 150 L380 470 L330 470 L170 240 L170 470 Z"
        fill="#efe8da"
      />
      <path d="M120 150 L380 470" stroke="#1638e8" strokeWidth="6" />
      <Grain id="at" o={0.25} />
    </svg>
  );
}

/* 4. Field Notes landscape — layered ridges at dawn. */
function Landscape() {
  return (
    <svg viewBox="0 0 500 640" preserveAspectRatio="xMidYMid slice" style={S} aria-hidden>
      <defs>
        <linearGradient id="ls-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2a4a" />
          <stop offset="0.55" stopColor="#c7a58a" />
          <stop offset="0.75" stopColor="#f0cf9e" />
        </linearGradient>
        <radialGradient id="ls-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff4dc" />
          <stop offset="0.3" stopColor="#ffe0a8" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ffd08a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="500" height="640" fill="url(#ls-sky)" />
      <circle cx="320" cy="380" r="160" fill="url(#ls-sun)" />
      <path d="M0 360 L60 330 L120 350 L190 300 L260 340 L330 310 L420 345 L500 320 L500 640 L0 640 Z" fill="#6a6f8c" opacity="0.55" />
      <path d="M0 410 L80 370 L150 395 L230 350 L300 392 L380 360 L500 400 L500 640 L0 640 Z" fill="#46506f" opacity="0.8" />
      <path d="M0 470 L90 420 L170 455 L250 410 L330 450 L420 425 L500 455 L500 640 L0 640 Z" fill="#2c3550" />
      <path d="M0 540 L110 480 L200 520 L300 470 L390 515 L500 490 L500 640 L0 640 Z" fill="#161d31" />
      {/* figure on ridge */}
      <g transform="translate(296 462)" fill="#0d1222">
        <circle cx="0" cy="-22" r="3.2" />
        <path d="M-3 -18 L3 -18 L4 -4 L2 8 L0 8 L0 -2 L-1 8 L-3 8 L-4 -4 Z" />
      </g>
      {[...Array(9)].map((_, i) => (
        <path key={i} d={`M${40 + i * 48} ${150 + (i % 3) * 14} q4 -4 8 0 q4 -4 8 0`} stroke="#1b2a4a" strokeWidth="1.2" fill="none" opacity="0.5" />
      ))}
      <Grain id="ls" o={0.3} />
    </svg>
  );
}

/* 5. Orbit — two phones with a calm banking UI. */
function Phones() {
  const Phone = ({ x, y, r, variant }: { x: number; y: number; r: number; variant: 0 | 1 }) => (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <rect x="-4" y="6" width="168" height="340" rx="30" fill="#000" opacity="0.35" />
      <rect width="160" height="330" rx="28" fill="#0c0c0e" />
      <rect x="6" y="6" width="148" height="318" rx="23" fill={variant ? '#efe8da' : '#0f0f12'} />
      <rect x="58" y="14" width="44" height="10" rx="5" fill="#000" />
      {variant === 0 ? (
        <g fontFamily="Inter Tight Variable, sans-serif">
          <text x="20" y="62" fill="#8d8d99" fontSize="9" letterSpacing="1">BALANCE</text>
          <text x="20" y="96" fill="#fff" fontSize="30" fontFamily="Instrument Serif, serif">€4,280</text>
          <text x="20" y="112" fill="#6f86ff" fontSize="9">You’re on track this month</text>
          <path d="M20 160 C 50 150, 60 130, 85 140 S 120 120, 140 126" stroke="#2f55ff" strokeWidth="2.5" fill="none" />
          <path d="M20 160 C 50 150, 60 130, 85 140 S 120 120, 140 126 L140 172 L20 172 Z" fill="#2f55ff" opacity="0.15" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(20 ${196 + i * 30})`}>
              <circle cx="8" cy="8" r="8" fill="#1d1d24" />
              <rect x="24" y="3" width={60 - i * 8} height="5" rx="2.5" fill="#d9d9e3" opacity="0.8" />
              <rect x="24" y="11" width="36" height="4" rx="2" fill="#5a5a66" />
              <rect x="98" y="5" width="22" height="5" rx="2.5" fill={i === 1 ? '#6f86ff' : '#d9d9e3'} opacity="0.8" />
            </g>
          ))}
        </g>
      ) : (
        <g fontFamily="Inter Tight Variable, sans-serif">
          <text x="20" y="64" fill="#14120f" fontSize="22" fontFamily="Instrument Serif, serif">Today</text>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(18 ${84 + i * 72})`}>
              <rect width="124" height="60" rx="12" fill={i === 0 ? '#2340ff' : '#fff'} />
              <rect x="12" y="14" width="60" height="6" rx="3" fill={i === 0 ? '#fff' : '#14120f'} opacity="0.85" />
              <rect x="12" y="28" width="90" height="5" rx="2.5" fill={i === 0 ? '#fff' : '#14120f'} opacity="0.35" />
              <rect x="12" y="40" width="70" height="5" rx="2.5" fill={i === 0 ? '#fff' : '#14120f'} opacity="0.35" />
            </g>
          ))}
          <rect x="40" y="300" width="80" height="4" rx="2" fill="#14120f" opacity="0.4" />
        </g>
      )}
    </g>
  );
  return (
    <svg viewBox="0 0 460 460" preserveAspectRatio="xMidYMid meet" style={S} aria-hidden>
      <Phone x={70} y={80} r={-8} variant={1} />
      <Phone x={230} y={50} r={6} variant={0} />
    </svg>
  );
}

/* 6. Portrait — a duotone figure in shadow. */
function Portrait() {
  return (
    <svg viewBox="0 0 400 480" preserveAspectRatio="xMidYMid slice" style={S} aria-hidden>
      <defs>
        <radialGradient id="pt-bg" cx="70%" cy="30%" r="80%">
          <stop offset="0" stopColor="#3a4fc9" />
          <stop offset="0.6" stopColor="#14193b" />
          <stop offset="1" stopColor="#07080f" />
        </radialGradient>
        <linearGradient id="pt-rim" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#c9d3ff" />
          <stop offset="0.25" stopColor="#4d63e6" stopOpacity="0.6" />
          <stop offset="1" stopColor="#07080f" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="480" fill="url(#pt-bg)" />
      <ellipse cx="300" cy="120" rx="160" ry="120" fill="#5b72ff" opacity="0.25" />
      {/* head, neck and shoulders in silhouette */}
      <path
        d="M70 480 C 76 420, 110 386, 170 372 L 186 366 C 192 352, 194 336, 192 318 C 168 300, 156 268, 156 232 C 156 180, 186 146, 222 146 C 262 146, 290 180, 288 232 C 287 270, 274 300, 252 318 C 250 336, 252 352, 258 366 L 276 372 C 336 386, 366 420, 374 480 Z"
        fill="#05060b"
      />
      {/* rim light along the right edge */}
      <path
        d="M222 146 C 262 146, 290 180, 288 232 C 287 270, 274 300, 252 318 C 250 336, 252 352, 258 366 L 276 372 C 336 386, 366 420, 374 480 L 362 480 C 354 424, 326 394, 272 382 L 248 374 C 242 356, 240 336, 244 314 C 266 296, 278 268, 280 232 C 282 186, 258 154, 222 146 Z"
        fill="url(#pt-rim)"
      />
      <Grain id="pt" o={0.35} />
    </svg>
  );
}

export const ART: Record<ArtName, () => ReactElement> = {
  synth: Synth,
  device: Device,
  atlas: Atlas,
  landscape: Landscape,
  phones: Phones,
  portrait: Portrait,
};
