/* Desk props seen from above: a coffee cup on its saucer and a pencil. */

export function Cup({ style }: { style?: React.CSSProperties }) {
  return (
    <svg className="prop prop--cup" viewBox="0 0 260 260" style={style} aria-hidden>
      <defs>
        <radialGradient id="cu-saucer" cx="42%" cy="38%" r="62%">
          <stop offset="0" stopColor="#f6f1e8" />
          <stop offset="0.7" stopColor="#d9d1c3" />
          <stop offset="0.92" stopColor="#b7ad9c" />
          <stop offset="1" stopColor="#8f8676" />
        </radialGradient>
        <radialGradient id="cu-well" cx="50%" cy="50%" r="50%">
          <stop offset="0.6" stopColor="#e9e2d5" />
          <stop offset="1" stopColor="#c8bfae" />
        </radialGradient>
        <radialGradient id="cu-cup" cx="40%" cy="35%" r="65%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.75" stopColor="#e7e0d3" />
          <stop offset="1" stopColor="#a99f8d" />
        </radialGradient>
        <radialGradient id="cu-coffee" cx="50%" cy="55%" r="55%">
          <stop offset="0" stopColor="#3a1f10" />
          <stop offset="0.7" stopColor="#24120a" />
          <stop offset="1" stopColor="#120804" />
        </radialGradient>
        <radialGradient id="cu-crema" cx="45%" cy="45%" r="50%">
          <stop offset="0.55" stopColor="#b47a45" stopOpacity="0" />
          <stop offset="0.85" stopColor="#c28a52" stopOpacity="0.65" />
          <stop offset="1" stopColor="#7a4a26" stopOpacity="0.9" />
        </radialGradient>
        <linearGradient id="cu-spoon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7d7a74" />
          <stop offset="0.5" stopColor="#f1eee8" />
          <stop offset="1" stopColor="#77736c" />
        </linearGradient>
        <filter id="cu-sh" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      {/* shadows */}
      <ellipse cx="140" cy="146" rx="112" ry="110" fill="#000" opacity="0.55" filter="url(#cu-sh)" />
      {/* saucer */}
      <circle cx="128" cy="130" r="108" fill="url(#cu-saucer)" />
      <circle cx="128" cy="130" r="74" fill="url(#cu-well)" />
      {/* spoon */}
      <g transform="rotate(-38 128 130)">
        <rect x="186" y="124" width="66" height="7" rx="3.5" fill="url(#cu-spoon)" />
        <ellipse cx="190" cy="127.5" rx="14" ry="9" fill="url(#cu-spoon)" />
      </g>
      {/* cup */}
      <ellipse cx="136" cy="138" rx="66" ry="66" fill="#000" opacity="0.35" filter="url(#cu-sh)" />
      <g transform="rotate(-20 128 130)">
        <rect x="178" y="118" width="46" height="22" rx="11" fill="url(#cu-cup)" stroke="#a99f8d" strokeWidth="1" />
        <rect x="190" y="124" width="24" height="10" rx="5" fill="#cfc6b6" />
      </g>
      <circle cx="128" cy="130" r="60" fill="url(#cu-cup)" />
      <circle cx="128" cy="130" r="51" fill="url(#cu-coffee)" />
      <circle cx="128" cy="130" r="51" fill="url(#cu-crema)" />
      <ellipse cx="112" cy="114" rx="14" ry="7" fill="#fff" opacity="0.12" transform="rotate(-30 112 114)" />
    </svg>
  );
}

export function Pencil({ style }: { style?: React.CSSProperties }) {
  return (
    <svg className="prop prop--pencil" viewBox="0 0 40 520" style={style} aria-hidden>
      <defs>
        <linearGradient id="pe-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0c0c0c" />
          <stop offset="0.35" stopColor="#3a3a3a" />
          <stop offset="0.5" stopColor="#1a1a1a" />
          <stop offset="0.68" stopColor="#2b2b2b" />
          <stop offset="1" stopColor="#060606" />
        </linearGradient>
        <linearGradient id="pe-wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a8784a" />
          <stop offset="0.5" stopColor="#e2b884" />
          <stop offset="1" stopColor="#9b6c40" />
        </linearGradient>
        <linearGradient id="pe-ferrule" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6d6a64" />
          <stop offset="0.45" stopColor="#f2efe9" />
          <stop offset="1" stopColor="#5d5a54" />
        </linearGradient>
        <filter id="pe-sh" x="-100%" y="-10%" width="300%" height="120%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      <rect x="15" y="22" width="18" height="490" rx="6" fill="#000" opacity="0.6" filter="url(#pe-sh)" />
      {/* tip */}
      <path d="M11 70 L20 6 L29 70 Z" fill="url(#pe-wood)" />
      <path d="M17.6 24 L20 6 L22.4 24 Z" fill="#2a2a2a" />
      {/* body */}
      <rect x="11" y="70" width="18" height="380" fill="url(#pe-body)" />
      <rect x="11" y="70" width="18" height="2" fill="#000" opacity="0.5" />
      <text x="20" y="300" transform="rotate(90 20 300)" textAnchor="middle" fill="#c9a870" fontSize="7" letterSpacing="2" fontFamily="Inter Tight Variable, sans-serif">
        HB · STUDIO
      </text>
      {/* ferrule + eraser */}
      <rect x="10.5" y="450" width="19" height="34" fill="url(#pe-ferrule)" />
      {[456, 462, 472, 478].map((y) => (
        <rect key={y} x="10.5" y={y} width="19" height="1.2" fill="#000" opacity="0.25" />
      ))}
      <rect x="11" y="484" width="18" height="22" rx="4" fill="#d8d2c8" />
    </svg>
  );
}
