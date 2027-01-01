import { hashString, mulberry32 } from '../../utils/board'

export function PaperCutVillageArt() {
  return (
    <svg viewBox="0 0 320 300" className="artwork-svg" aria-hidden="true">
      <defs>
        <linearGradient id="pc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c3b4a" />
          <stop offset="62%" stopColor="#2e6473" />
          <stop offset="100%" stopColor="#72a7a3" />
        </linearGradient>
        <filter id="pc-shadow" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="-3" stdDeviation="4" floodColor="#0b1f29" floodOpacity="0.45" />
        </filter>
      </defs>

      <rect width="320" height="300" fill="url(#pc-sky)" />
      {/* Paper moon */}
      <circle cx="242" cy="64" r="32" fill="#fcecc5" />
      <circle cx="255" cy="54" r="26" fill="#234959" />
      {/* Stars */}
      <g fill="#fdf6dc" opacity="0.9">
        <circle cx="48" cy="44" r="2.2" />
        <circle cx="104" cy="30" r="1.6" />
        <circle cx="148" cy="62" r="2.4" />
        <circle cx="76" cy="86" r="1.5" />
        <circle cx="188" cy="38" r="1.8" />
        <circle cx="288" cy="108" r="2" />
      </g>

      {/* Back alpine peak */}
      <path d="M-10,220 L76,112 L152,190 L226,98 L330,210 L330,310 L-10,310 Z" fill="#1e4950" filter="url(#pc-shadow)" />
      <path d="M76,112 L103,144 L88,142 L78,154 L66,141 L51,144 Z" fill="#f7f2e7" />
      <path d="M226,98 L254,132 L238,128 L224,142 L212,126 L196,130 Z" fill="#f7f2e7" />

      {/* Mid pine hill */}
      <path d="M-10,212 Q95,155 186,204 T330,192 L330,310 L-10,310 Z" fill="#275e4b" filter="url(#pc-shadow)" />
      <g fill="#194435">
        <polygon points="48,144 28,200 68,200" />
        <polygon points="82,158 66,204 98,204" />
        <polygon points="248,152 228,204 268,204" />
        <polygon points="282,140 264,198 300,198" />
      </g>

      {/* Village houses */}
      <g filter="url(#pc-shadow)">
        <rect x="112" y="182" width="44" height="36" fill="#d94e3b" />
        <polygon points="104,184 134,158 164,184" fill="#f4efe4" />
        <rect x="122" y="194" width="10" height="12" fill="#ffdf7d" />
        <rect x="138" y="194" width="10" height="12" fill="#ffdf7d" />

        <rect x="166" y="192" width="52" height="34" fill="#f2eadc" />
        <polygon points="160,194 192,166 224,194" fill="#b7392d" />
        <rect x="176" y="202" width="10" height="10" fill="#ffd260" />
        <rect x="196" y="202" width="10" height="10" fill="#ffd260" />
      </g>

      {/* Foreground snowy drift */}
      <path d="M-10,236 Q84,205 170,242 T330,224 L330,310 L-10,310 Z" fill="#f4efe4" filter="url(#pc-shadow)" />
      <path d="M-10,268 Q112,244 214,272 T330,256 L330,310 L-10,310 Z" fill="#e6dfd0" filter="url(#pc-shadow)" />
    </svg>
  )
}

export function RisographSantaArt() {
  return (
    <svg viewBox="0 0 320 300" className="artwork-svg" aria-hidden="true">
      <defs>
        <pattern id="riso-dots" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.4" fill="#d93829" opacity="0.22" />
        </pattern>
      </defs>
      <rect width="320" height="300" fill="#f6eedc" />
      <rect width="320" height="300" fill="url(#riso-dots)" />

      {/* Teal riso off-register sun circle */}
      <circle cx="164" cy="116" r="88" fill="#187b75" opacity="0.9" />
      <circle cx="156" cy="112" r="88" fill="none" stroke="#d93829" strokeWidth="4" strokeDasharray="8 6" />

      {/* Misregistered Santa boots sticking out */}
      <g transform="translate(0, 6)">
        <rect x="118" y="88" width="32" height="58" rx="6" fill="#d93829" transform="rotate(-12 134 116)" />
        <rect x="166" y="80" width="32" height="62" rx="6" fill="#d93829" transform="rotate(14 182 110)" />
        <rect x="110" y="70" width="38" height="22" rx="4" fill="#1c1917" transform="rotate(-12 129 81)" />
        <rect x="168" y="64" width="38" height="22" rx="4" fill="#1c1917" transform="rotate(14 187 75)" />
        {/* Fluffy white cuffs */}
        <rect x="113" y="90" width="34" height="12" rx="6" fill="#fffaf0" transform="rotate(-12 130 96)" />
        <rect x="167" y="84" width="34" height="12" rx="6" fill="#fffaf0" transform="rotate(14 184 90)" />
      </g>

      {/* Brick chimney */}
      <rect x="86" y="138" width="148" height="118" fill="#d93829" />
      <rect x="78" y="132" width="164" height="24" fill="#b8251a" />
      <g stroke="#f6eedc" strokeWidth="3.5">
        <line x1="86" y1="178" x2="234" y2="178" />
        <line x1="86" y1="204" x2="234" y2="204" />
        <line x1="86" y1="230" x2="234" y2="230" />
        <line x1="136" y1="156" x2="136" y2="178" />
        <line x1="186" y1="156" x2="186" y2="178" />
        <line x1="112" y1="178" x2="112" y2="204" />
        <line x1="164" y1="178" x2="164" y2="204" />
        <line x1="210" y1="178" x2="210" y2="204" />
        <line x1="136" y1="204" x2="136" y2="230" />
        <line x1="186" y1="204" x2="186" y2="230" />
      </g>

      {/* Bold 404 stamp */}
      <g transform="rotate(-8 160 220)">
        <rect x="88" y="192" width="144" height="58" fill="#f6eedc" stroke="#187b75" strokeWidth="5" />
        <text
          x="160"
          y="233"
          textAnchor="middle"
          fontFamily="'Special Elite', monospace"
          fontSize="40"
          fontWeight="bold"
          fill="#d93829"
        >
          ERR 404
        </text>
      </g>
    </svg>
  )
}

export function StainedGlassStarArt() {
  const wedges = Array.from({ length: 12 }, (_, i) => i)
  const colors = ['#c92a2a', '#1c7ed6', '#2b8a3e', '#f08c00']
  return (
    <svg viewBox="0 0 320 300" className="artwork-svg artwork-svg--spin-slow" aria-hidden="true">
      <rect width="320" height="300" fill="#131018" />
      <g transform="translate(160, 150)">
        {wedges.map((i) => (
          <path
            key={i}
            d="M0,0 L-36,-142 L36,-142 Z"
            fill={colors[i % colors.length]}
            stroke="#16121a"
            strokeWidth="5"
            transform={`rotate(${i * 30})`}
          />
        ))}
        <circle r="92" fill="none" stroke="#16121a" strokeWidth="8" />
        <circle r="86" fill="none" stroke="#ffd43b" strokeWidth="3" />
        {wedges.map((i) => (
          <path
            key={`inner-${i}`}
            d="M0,0 L-18,-86 L0,-106 L18,-86 Z"
            fill={i % 2 === 0 ? '#ffd43b' : '#f76707'}
            stroke="#16121a"
            strokeWidth="4"
            transform={`rotate(${i * 30 + 15})`}
            opacity="0.92"
          />
        ))}
        {/* Radiant center North Star */}
        <polygon
          points="0,-58 14,-14 58,0 14,14 0,58 -14,14 -58,0 -14,-14"
          fill="#fff9db"
          stroke="#16121a"
          strokeWidth="5"
        />
        <circle r="14" fill="#ffe066" stroke="#16121a" strokeWidth="4" />
      </g>
    </svg>
  )
}

export function GingerbreadCircuitArt() {
  return (
    <svg viewBox="0 0 320 300" className="artwork-svg" aria-hidden="true">
      <rect width="320" height="300" fill="#0d4a34" />
      {/* PCB background trace grid */}
      <g stroke="#1b6e50" strokeWidth="2" fill="none" opacity="0.8">
        <path d="M20,40 H86 L106,60" />
        <path d="M300,52 H232 L212,72" />
        <path d="M24,250 H78 L96,232" />
        <path d="M296,248 H238 L220,230" />
        <circle cx="20" cy="40" r="4" fill="#e6b800" />
        <circle cx="300" cy="52" r="4" fill="#e6b800" />
        <circle cx="24" cy="250" r="4" fill="#e6b800" />
        <circle cx="296" cy="248" r="4" fill="#e6b800" />
      </g>

      {/* Copper chimney trace */}
      <rect x="206" y="64" width="26" height="46" fill="#d48c3b" stroke="#f6eedc" strokeWidth="3" />
      {/* Gingerbread cottage outline as silkscreen */}
      <polygon
        points="160,48 56,144 82,144 82,248 238,248 238,144 264,144"
        fill="#145f44"
        stroke="#f8f2e4"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {/* Roof icing scalloped line */}
      <path
        d="M66,144 Q112,118 160,56 Q208,118 254,144"
        fill="none"
        stroke="#e6b800"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="10 8"
      />

      {/* Glowing gumdrop LED pads */}
      <circle cx="116" cy="112" r="8" fill="#ff4d4d" stroke="#f8f2e4" strokeWidth="3" />
      <circle cx="160" cy="86" r="9" fill="#ffd43b" stroke="#f8f2e4" strokeWidth="3" />
      <circle cx="204" cy="112" r="8" fill="#4dabf7" stroke="#f8f2e4" strokeWidth="3" />

      {/* IC Chip Door */}
      <rect x="136" y="176" width="48" height="72" rx="4" fill="#172420" stroke="#e6b800" strokeWidth="3" />
      <g stroke="#e6b800" strokeWidth="3">
        <line x1="126" y1="188" x2="136" y2="188" />
        <line x1="126" y1="204" x2="136" y2="204" />
        <line x1="126" y1="220" x2="136" y2="220" />
        <line x1="184" y1="188" x2="194" y2="188" />
        <line x1="184" y1="204" x2="194" y2="204" />
        <line x1="184" y1="220" x2="194" y2="220" />
      </g>
      <text
        x="160"
        y="218"
        textAnchor="middle"
        fontFamily="'IBM Plex Mono', monospace"
        fontSize="11"
        fontWeight="600"
        fill="#f8f2e4"
      >
        U404
      </text>

      {/* Windows as copper pads */}
      <rect x="96" y="166" width="28" height="28" rx="4" fill="#f7c948" stroke="#f8f2e4" strokeWidth="3" />
      <rect x="196" y="166" width="28" height="28" rx="4" fill="#f7c948" stroke="#f8f2e4" strokeWidth="3" />
      <line x1="110" y1="166" x2="110" y2="194" stroke="#0d4a34" strokeWidth="3" />
      <line x1="96" y1="180" x2="124" y2="180" stroke="#0d4a34" strokeWidth="3" />
      <line x1="210" y1="166" x2="210" y2="194" stroke="#0d4a34" strokeWidth="3" />
      <line x1="196" y1="180" x2="224" y2="180" stroke="#0d4a34" strokeWidth="3" />

      {/* Ground bus label */}
      <text
        x="160"
        y="278"
        textAnchor="middle"
        fontFamily="'IBM Plex Mono', monospace"
        fontSize="11"
        fill="#bfe8d4"
        letterSpacing="2"
      >
        REV 12.25 · GND=SNOW
      </text>
    </svg>
  )
}

export function ProceduralFallbackArt({ seedKey, title }: { seedKey: string; title: string }) {
  const rng = mulberry32(hashString(seedKey))
  const palettes = [
    ['#1d3557', '#e63946', '#f1faee', '#ffb703'],
    ['#1b4332', '#d93829', '#f4efe4', '#e6b800'],
    ['#3c1b3b', '#ff6b6b', '#ffe66d', '#4ecdc4'],
  ]
  const [bg, accent, snow, gold] = palettes[Math.floor(rng() * palettes.length)]
  const treeCount = 3 + Math.floor(rng() * 3)

  return (
    <svg viewBox="0 0 320 300" className="artwork-svg" aria-hidden="true">
      <rect width="320" height="300" fill={bg} />
      <circle cx={60 + rng() * 200} cy={60 + rng() * 50} r={28 + rng() * 22} fill={gold} opacity="0.92" />
      {Array.from({ length: 18 }, (_, i) => (
        <circle
          key={i}
          cx={rng() * 320}
          cy={rng() * 190}
          r={1.5 + rng() * 2.5}
          fill={snow}
          opacity={0.45 + rng() * 0.5}
        />
      ))}
      {Array.from({ length: treeCount }, (_, i) => {
        const tx = 40 + (i / Math.max(1, treeCount - 1)) * 240
        const th = 70 + rng() * 75
        return (
          <polygon
            key={i}
            points={`${tx},${250 - th} ${tx - 36},250 ${tx + 36},250`}
            fill={i % 2 === 0 ? accent : '#2b6e44'}
            opacity="0.9"
          />
        )
      })}
      <rect y="236" width="320" height="64" fill={snow} />
      <text
        x="160"
        y="272"
        textAnchor="middle"
        fontFamily="'IBM Plex Mono', monospace"
        fontSize="12"
        fill={bg}
        fontWeight="600"
      >
        {title.slice(0, 22).toUpperCase()}
      </text>
    </svg>
  )
}
