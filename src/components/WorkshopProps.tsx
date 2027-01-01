export function VictorianLamppost() {
  return (
    <svg viewBox="0 0 120 260" className="prop-lamppost" aria-hidden="true">
      <defs>
        <radialGradient id="lamp-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255, 224, 140, 0.94)" />
          <stop offset="30%" stopColor="rgba(240, 196, 108, 0.44)" />
          <stop offset="100%" stopColor="rgba(240, 196, 108, 0)" />
        </radialGradient>
      </defs>
      {/* Ambient amber halo */}
      <circle cx="60" cy="48" r="58" fill="url(#lamp-glow)" className="lamp-halo" />
      {/* Cast iron post */}
      <rect x="55" y="76" width="10" height="162" fill="#2a211d" stroke="#0c1218" strokeWidth="1.8" />
      <rect x="57" y="78" width="2.5" height="154" fill="rgba(255, 220, 160, 0.16)" />
      <path d="M40,248 L80,248 L72,226 L48,226 Z" fill="#1e2730" stroke="#0c1218" strokeWidth="1.8" />
      <path d="M46,227 Q60,221 74,227 Q60,231 46,227 Z" fill="#e6f0fa" />
      <rect x="38" y="84" width="44" height="5" rx="2.5" fill="#222d36" />
      {/* Festive red bow on post */}
      <path d="M60,118 C44,104 38,119 48,125 L60,120 L72,125 C82,119 76,104 60,118 Z" fill="#c9332b" stroke="#5e110d" strokeWidth="1.2" />
      <path d="M58,120 L48,144 M62,120 L70,142" stroke="#c9332b" strokeWidth="4" strokeLinecap="round" />
      {/* Lantern housing */}
      <path d="M42,74 L78,74 L84,38 L36,38 Z" fill="#151d24" stroke="#0c1218" strokeWidth="2" />
      <polygon points="43,70 77,70 80,41 40,41" fill="#ffe08a" opacity="0.96" />
      <polygon points="52,70 68,70 70,41 50,41" fill="#fff9e2" opacity="0.9" />
      <line x1="60" y1="40" x2="60" y2="72" stroke="#18222a" strokeWidth="2" />
      {/* Lantern cap + snow puff */}
      <polygon points="30,38 90,38 68,20 52,20" fill="#1b2630" stroke="#0c1218" strokeWidth="1.6" />
      <path d="M32,37 Q48,20 60,18 Q74,20 88,37 Q74,34 60,36 Q46,34 32,37 Z" fill="#f4f8fc" />
      <circle cx="60" cy="14" r="4" fill="#f0c46c" />
    </svg>
  )
}

export function SnowyFramingPine({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 220 420"
      className={`framing-pine ${flip ? 'framing-pine--flip' : ''}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fp-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#162d4d" />
          <stop offset="62%" stopColor="#244875" />
          <stop offset="100%" stopColor="#10223b" />
        </linearGradient>
        <linearGradient id="fp-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#eef5fc" />
          <stop offset="65%" stopColor="#b9d2eb" />
          <stop offset="100%" stopColor="#7ca2cc" />
        </linearGradient>
      </defs>
      {/* Trunk */}
      <rect x="88" y="340" width="28" height="80" fill="#152030" />
      {/* Bottom tier */}
      <path d="M10,362 Q58,318 102,248 Q152,316 206,362 Q156,374 102,366 Q48,376 10,362 Z" fill="url(#fp-body)" />
      <path d="M18,354 Q62,314 102,248 Q144,312 198,354 Q170,342 150,350 Q126,326 102,340 Q76,324 52,348 Q34,340 18,354 Z" fill="url(#fp-snow)" />
      {/* Mid-lower tier */}
      <path d="M22,282 Q66,236 102,174 Q142,236 190,282 Q144,292 102,286 Q56,294 22,282 Z" fill="url(#fp-body)" />
      <path d="M30,274 Q70,232 102,174 Q138,232 182,274 Q158,262 140,270 Q120,248 102,262 Q82,248 64,270 Q46,262 30,274 Z" fill="url(#fp-snow)" />
      {/* Mid-upper tier */}
      <path d="M36,204 Q74,162 102,108 Q134,162 174,204 Q138,214 102,208 Q64,214 36,204 Z" fill="url(#fp-body)" />
      <path d="M44,196 Q76,158 102,108 Q132,158 166,196 Q146,186 132,192 Q118,172 102,186 Q86,172 72,192 Q58,186 44,196 Z" fill="url(#fp-snow)" />
      {/* Top peak */}
      <path d="M54,132 Q82,84 102,24 Q124,84 152,132 Q128,140 102,136 Q74,140 54,132 Z" fill="url(#fp-body)" />
      <path d="M62,124 Q84,82 102,24 Q122,82 144,124 Q128,114 118,120 Q108,104 102,114 Q94,104 84,120 Q74,114 62,124 Z" fill="url(#fp-snow)" />
    </svg>
  )
}

export function ForegroundGiftBox({
  variant = 'ivory',
}: {
  variant?: 'ivory' | 'crimson'
}) {
  const isIvory = variant === 'ivory'
  return (
    <svg
      viewBox="0 0 240 190"
      className={`fg-gift fg-gift--${variant}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`fg-box-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isIvory ? '#f7f3eb' : '#d84036'} />
          <stop offset="100%" stopColor={isIvory ? '#c8c0b4' : '#851812'} />
        </linearGradient>
        <linearGradient id={`fg-rib-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isIvory ? '#d93d33' : '#f7d88a'} />
          <stop offset="100%" stopColor={isIvory ? '#881712' : '#b78823'} />
        </linearGradient>
      </defs>
      {/* Shadow */}
      <ellipse cx="120" cy="172" rx="96" ry="14" fill="rgba(0,0,0,0.48)" />
      {/* Box body */}
      <rect x="36" y="72" width="168" height="100" rx="4" fill={`url(#fg-box-${variant})`} />
      {/* Lid */}
      <rect x="26" y="54" width="188" height="30" rx="4" fill={isIvory ? '#fffdf8' : '#e0483e'} />
      {/* Ribbon vertical */}
      <rect x="106" y="54" width="28" height="118" fill={`url(#fg-rib-${variant})`} />
      {/* Ribbon horizontal */}
      <rect x="26" y="102" width="188" height="22" fill={`url(#fg-rib-${variant})`} opacity="0.88" />
      {/* Lush bow */}
      <path d="M120,56 C86,10 42,20 56,52 C68,68 98,60 120,56 Z" fill={`url(#fg-rib-${variant})`} />
      <path d="M120,56 C154,10 198,20 184,52 C172,68 142,60 120,56 Z" fill={`url(#fg-rib-${variant})`} />
      <rect x="105" y="42" width="30" height="24" rx="7" fill={`url(#fg-rib-${variant})`} />
    </svg>
  )
}
