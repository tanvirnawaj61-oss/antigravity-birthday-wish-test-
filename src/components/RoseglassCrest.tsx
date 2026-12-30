/**
 * RoseglassCrest — Refined editorial botanical crest rendered in inline SVG.
 * Uses rose-gold, champagne, and deep-rose hairline geometry to echo luxury
 * stained roseglass and engraved stationery.
 */
export function RoseglassCrest() {
  return (
    <svg
      viewBox="0 0 220 220"
      width="100%"
      height="100%"
      role="img"
      aria-label="Roseglass Atelier floral crest emblem"
    >
      <defs>
        <linearGradient id="rgGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E0AD9A" />
          <stop offset="50%" stopColor="#B76E79" />
          <stop offset="100%" stopColor="#8C2F4B" />
        </linearGradient>
        <linearGradient id="rgPetal" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFDFB" stopOpacity="0.92" />
          <stop offset="58%" stopColor="#F7E3E6" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#EADFF2" stopOpacity="0.45" />
        </linearGradient>
        <radialGradient id="rgGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDFB" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#F0CDD4" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#F0CDD4" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft inner halo */}
      <circle cx="110" cy="110" r="96" fill="url(#rgGlow)" />

      {/* Concentric roseglass rings */}
      <circle
        cx="110"
        cy="110"
        r="92"
        fill="none"
        stroke="url(#rgGold)"
        strokeWidth="0.8"
        strokeOpacity="0.55"
      />
      <circle
        cx="110"
        cy="110"
        r="83"
        fill="none"
        stroke="#E0AD9A"
        strokeWidth="0.65"
        strokeDasharray="2 5"
        strokeOpacity="0.7"
      />

      {/* Eight delicate stained-glass petals */}
      <g transform="translate(110 110)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path
              d="M0 -18 C16 -34, 15 -62, 0 -76 C-15 -62, -16 -34, 0 -18 Z"
              fill="url(#rgPetal)"
              stroke="url(#rgGold)"
              strokeWidth="0.85"
              strokeOpacity="0.72"
            />
            <line
              x1="0"
              y1="-24"
              x2="0"
              y2="-66"
              stroke="#B76E79"
              strokeWidth="0.5"
              strokeOpacity="0.4"
            />
          </g>
        ))}

        {/* Inner four-point compass star */}
        <path
          d="M0 -34 L7 -7 L34 0 L7 7 L0 34 L-7 7 L-34 0 L-7 -7 Z"
          fill="#FFFDFB"
          fillOpacity="0.82"
          stroke="url(#rgGold)"
          strokeWidth="0.8"
        />

        {/* Delicate monogram ring & initial */}
        <circle
          cx="0"
          cy="0"
          r="19"
          fill="#FFFDFB"
          stroke="#B76E79"
          strokeWidth="0.9"
          strokeOpacity="0.75"
        />
        <text
          x="0"
          y="7"
          textAnchor="middle"
          fill="#8C2F4B"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '20px',
            fontStyle: 'italic',
            letterSpacing: '0.02em',
          }}
        >
          R
        </text>
      </g>

      {/* Four cardinal champagne dots */}
      <circle cx="110" cy="18" r="2.2" fill="#E0AD9A" />
      <circle cx="202" cy="110" r="2.2" fill="#E0AD9A" />
      <circle cx="110" cy="202" r="2.2" fill="#E0AD9A" />
      <circle cx="18" cy="110" r="2.2" fill="#E0AD9A" />
    </svg>
  );
}
