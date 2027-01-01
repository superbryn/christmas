interface PixelHeroTitleProps {
  onExplore: () => void
}

function HollyCluster({ side }: { side: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 88 68"
      className={`pixel-holly pixel-holly--${side}`}
      aria-hidden="true"
    >
      <path
        d="M12,18 Q26,8 42,20 Q48,34 40,48 Q26,44 12,38 Q16,28 12,18 Z"
        fill="#398a47"
        stroke="#102116"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M18,22 L38,40"
        stroke="#76c477"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M44,24 Q58,6 76,16 Q72,30 78,42 Q60,46 46,42 Z"
        fill="#2d743b"
        stroke="#102116"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M48,36 L70,18"
        stroke="#6ab86d"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.65"
      />
      <circle cx="42" cy="42" r="8" fill="#d93228" stroke="#1e0b0a" strokeWidth="2.8" />
      <circle cx="54" cy="48" r="8" fill="#c92920" stroke="#1e0b0a" strokeWidth="2.8" />
      <circle cx="38" cy="54" r="7.5" fill="#e03a30" stroke="#1e0b0a" strokeWidth="2.8" />
      <circle cx="39.5" cy="39.5" r="2.2" fill="#ffaba4" />
      <circle cx="51.5" cy="45.5" r="2.2" fill="#ffaba4" />
      <circle cx="35.5" cy="51.5" r="2" fill="#ffaba4" />
    </svg>
  )
}

export function PixelHeroTitle({ onExplore }: PixelHeroTitleProps) {
  return (
    <div className="pixel-hero-title">
      <div className="pixel-hero-title__top">
        <svg className="pixel-sparkle-icon pixel-sparkle-icon--l" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12,1 L15,9 L23,12 L15,15 L12,23 L9,15 L1,12 L9,9 Z" fill="#ffe066" stroke="#1e1808" strokeWidth="1.2" />
        </svg>

        <h1 className="pixel-hero-title__heading">404: SANTA FOUND</h1>

        <svg className="pixel-sparkle-icon pixel-sparkle-icon--r" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12,1 L15,9 L23,12 L15,15 L12,23 L9,15 L1,12 L9,9 Z" fill="#ffe066" stroke="#1e1808" strokeWidth="1.2" />
        </svg>
      </div>

      <div className="pixel-ribbon-row">
        <HollyCluster side="left" />

        <button
          type="button"
          className="pixel-ribbon"
          onClick={onExplore}
          aria-label="Jump down to the showcase board"
        >
          <svg
            className="pixel-ribbon__bg"
            viewBox="0 0 560 92"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points="8,30 78,24 78,86 12,88 30,58" fill="#7d1816" stroke="#1a0909" strokeWidth="4" strokeLinejoin="round" />
            <polygon points="552,30 482,24 482,86 548,88 530,58" fill="#7d1816" stroke="#1a0909" strokeWidth="4" strokeLinejoin="round" />
            <path
              className="pixel-ribbon__main"
              d="M52,18 Q280,2 508,18 L508,74 Q280,58 52,74 Z"
              fill="#b82722"
              stroke="#1a0909"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <path
              d="M58,24 Q280,8 502,24"
              fill="none"
              stroke="#df4c44"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.76"
            />
            <path
              d="M58,68 Q280,52 502,68"
              fill="none"
              stroke="#831816"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.85"
            />
          </svg>
          <span className="pixel-ribbon__text">SHOWCASE</span>
        </button>

        <HollyCluster side="right" />
      </div>

      <button
        type="button"
        className="showcase-hint"
        onClick={onExplore}
      >
        Click SHOWCASE ↓
      </button>
    </div>
  )
}
