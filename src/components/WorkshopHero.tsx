import { useEffect, useRef } from 'react'
import { FlyingSanta } from './FlyingSanta'
import { PixelHeroTitle } from './PixelHeroTitle'
import {
  ForegroundGiftBox,
  SnowyFramingPine,
  VictorianLamppost,
} from './WorkshopProps'

interface WorkshopHeroProps {
  onExplore: () => void
}

const STARS = [
  { x: 2, y: 7, s: 2, d: '0.2s' },
  { x: 5, y: 18, s: 1.4, d: '1.7s' },
  { x: 9, y: 10, s: 2.3, d: '0.9s' },
  { x: 13, y: 26, s: 1.6, d: '2.4s' },
  { x: 17, y: 13, s: 1.2, d: '3.1s' },
  { x: 21, y: 6, s: 2.1, d: '0.5s' },
  { x: 24, y: 21, s: 1.5, d: '1.9s' },
  { x: 28, y: 31, s: 1.3, d: '2.8s' },
  { x: 31, y: 11, s: 2, d: '1.1s' },
  { x: 35, y: 23, s: 1.4, d: '3.3s' },
  { x: 39, y: 5, s: 1.8, d: '0.7s' },
  { x: 42, y: 16, s: 1.3, d: '2.1s' },
  { x: 46, y: 8, s: 2.4, d: '1.4s' },
  { x: 49, y: 25, s: 1.5, d: '2.9s' },
  { x: 53, y: 12, s: 2.2, d: '0.3s' },
  { x: 57, y: 20, s: 1.4, d: '1.8s' },
  { x: 60, y: 7, s: 1.7, d: '3.5s' },
  { x: 64, y: 15, s: 2.1, d: '0.8s' },
  { x: 67, y: 28, s: 1.5, d: '2.2s' },
  { x: 70, y: 9, s: 2.4, d: '1.3s' },
  { x: 74, y: 22, s: 1.3, d: '2.7s' },
  { x: 78, y: 5, s: 1.9, d: '0.4s' },
  { x: 82, y: 17, s: 1.5, d: '3.0s' },
  { x: 87, y: 27, s: 1.8, d: '1.6s' },
  { x: 91, y: 10, s: 2.1, d: '2.5s' },
  { x: 95, y: 23, s: 1.4, d: '0.6s' },
  { x: 97, y: 9, s: 1.7, d: '2.1s' },
  { x: 7, y: 37, s: 1.2, d: '1.5s' },
  { x: 15, y: 44, s: 1.5, d: '2.3s' },
  { x: 22, y: 36, s: 1.8, d: '0.9s' },
  { x: 33, y: 39, s: 1.3, d: '2.6s' },
  { x: 41, y: 33, s: 1.9, d: '1.2s' },
  { x: 48, y: 42, s: 1.2, d: '1.9s' },
  { x: 52, y: 37, s: 1.4, d: '3.2s' },
  { x: 59, y: 33, s: 2.0, d: '0.7s' },
  { x: 65, y: 41, s: 1.3, d: '2.0s' },
  { x: 72, y: 35, s: 1.7, d: '1.1s' },
  { x: 79, y: 41, s: 1.4, d: '2.9s' },
  { x: 89, y: 38, s: 1.6, d: '0.5s' },
  { x: 94, y: 45, s: 1.3, d: '1.8s' },
  { x: 38, y: 47, s: 1.2, d: '2.4s' },
  { x: 55, y: 45, s: 1.4, d: '1.0s' },
  { x: 68, y: 48, s: 1.5, d: '3.4s' },
  { x: 83, y: 49, s: 1.2, d: '0.8s' },
  { x: 19, y: 50, s: 1.2, d: '2.7s' },
  { x: 27, y: 46, s: 1.4, d: '1.3s' },
]

const SPARKLE_STARS = [
  { x: 14, y: 19, s: 12, d: '0.4s' },
  { x: 29, y: 11, s: 15, d: '0s' },
  { x: 44, y: 21, s: 11, d: '1.4s' },
  { x: 61, y: 10, s: 16, d: '2.2s' },
  { x: 75, y: 16, s: 12, d: '0.7s' },
  { x: 85, y: 31, s: 14, d: '1.9s' },
  { x: 53, y: 32, s: 10, d: '2.8s' },
  { x: 12, y: 34, s: 11, d: '1.1s' },
  { x: 36, y: 29, s: 9, d: '3.1s' },
]

const SNOW_GLINTS = [
  { x: 11, b: 18, d: '0.2s' },
  { x: 24, b: 28, d: '1.6s' },
  { x: 37, b: 16, d: '0.9s' },
  { x: 56, b: 24, d: '2.3s' },
  { x: 72, b: 20, d: '1.1s' },
  { x: 86, b: 26, d: '2.8s' },
]

export function WorkshopHero({ onExplore }: WorkshopHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    if (reduceMotion) return

    let rafId = 0
    let targetX = 0
    let targetY = 0
    let curX = 0
    let curY = 0

    const update = () => {
      curX += (targetX - curX) * 0.08
      curY += (targetY - curY) * 0.08
      el.style.setProperty('--px', curX.toFixed(3))
      el.style.setProperty('--py', curY.toFixed(3))
      if (Math.abs(targetX - curX) > 0.002 || Math.abs(targetY - curY) > 0.002) {
        rafId = requestAnimationFrame(update)
      } else {
        rafId = 0
      }
    }

    const handleMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      targetX = (e.clientX / rect.width - 0.5) * 2
      targetY = (e.clientY / rect.height - 0.5) * 2
      if (!rafId) rafId = requestAnimationFrame(update)
    }

    el.addEventListener('pointermove', handleMove, { passive: true })
    return () => {
      el.removeEventListener('pointermove', handleMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section
      ref={heroRef}
      className="workshop-hero"
      aria-label="404: SANTA FOUND — Winter Holiday Scene"
    >
      {/* Immersive Northern Winter Night Sky: Milky Way, aurora curtains, clouds, moon, shooting star, dense stars */}
      <div className="hero-sky" aria-hidden="true">
        <div className="hero-milky-way" />

        {/* Flowing SVG Northern Lights curtains */}
        <svg
          className="hero-aurora-svg"
          viewBox="0 0 1440 420"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="au-green" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(42, 240, 178, 0)" />
              <stop offset="42%" stopColor="rgba(46, 232, 174, 0.36)" />
              <stop offset="76%" stopColor="rgba(68, 198, 255, 0.16)" />
              <stop offset="100%" stopColor="rgba(68, 198, 255, 0)" />
            </linearGradient>
            <linearGradient id="au-violet" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(148, 108, 255, 0)" />
              <stop offset="45%" stopColor="rgba(138, 108, 255, 0.28)" />
              <stop offset="82%" stopColor="rgba(62, 206, 214, 0.14)" />
              <stop offset="100%" stopColor="rgba(62, 206, 214, 0)" />
            </linearGradient>
            <filter id="au-blur" x="-10%" y="-20%" width="120%" height="140%">
              <feGaussianBlur stdDeviation="16" />
            </filter>
          </defs>
          <path
            className="aurora-wave aurora-wave--a"
            d="M-80,260 Q180,110 440,190 T960,120 T1520,210 L1520,340 Q1220,240 940,265 T420,295 T-80,350 Z"
            fill="url(#au-green)"
            filter="url(#au-blur)"
          />
          <path
            className="aurora-wave aurora-wave--b"
            d="M-60,180 Q240,240 540,120 T1120,165 T1520,90 L1520,270 Q1140,280 860,210 T320,305 T-60,280 Z"
            fill="url(#au-violet)"
            filter="url(#au-blur)"
          />
        </svg>

        {/* Detailed lunar disc + soft atmospheric corona */}
        <div className="hero-moon-wrap">
          <div className="hero-moon-halo" />
          <div className="hero-moon">
            <span className="moon-crater moon-crater--1" />
            <span className="moon-crater moon-crater--2" />
            <span className="moon-crater moon-crater--3" />
          </div>
        </div>

        <span className="shooting-star" />

        <div className="night-cloud night-cloud--a" />
        <div className="night-cloud night-cloud--b" />
        <div className="night-cloud night-cloud--c" />

        {STARS.map((star) => (
          <span
            key={`${star.x}-${star.y}`}
            className="hero-star"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.s}px`,
              height: `${star.s}px`,
              animationDelay: star.d,
            }}
          />
        ))}
        {SPARKLE_STARS.map((sp) => (
          <svg
            key={`sp-${sp.x}-${sp.y}`}
            className="hero-sparkle"
            viewBox="0 0 24 24"
            style={{
              left: `${sp.x}%`,
              top: `${sp.y}%`,
              width: `${sp.s}px`,
              height: `${sp.s}px`,
              animationDelay: sp.d,
            }}
          >
            <path
              d="M12,1 L14.4,9.6 L23,12 L14.4,14.4 L12,23 L9.6,14.4 L1,12 L9.6,9.6 Z"
              fill="#fff9e8"
            />
          </svg>
        ))}
      </div>

      {/* Interactive Flying Santa & Reindeer Sleigh (click him to speed away!) */}
      <FlyingSanta />

      {/* Centered Pixelify Sans Hero Title + Interactive Crimson Holly Ribbon */}
      <PixelHeroTitle onExplore={onExplore} />

      {/* Smooth Sculpted Twin Alpine Mountain Peaks + Valley Forest + Hilltop Village */}
      <svg
        className="hero-village-bg hero-village-bg--desktop"
        viewBox="0 0 1440 360"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="pk-snow-lit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9cc2ea" />
            <stop offset="100%" stopColor="#4269a0" />
          </linearGradient>
          <linearGradient id="pk-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#264a84" />
            <stop offset="100%" stopColor="#0f2347" />
          </linearGradient>
          <linearGradient id="hill-blue-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1b3b70" />
            <stop offset="100%" stopColor="#0e2245" />
          </linearGradient>
          <linearGradient id="hill-blue-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2d548c" />
            <stop offset="52%" stopColor="#183462" />
            <stop offset="100%" stopColor="#0b1c3a" />
          </linearGradient>
          <linearGradient id="valley-mist" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(166, 206, 245, 0)" />
            <stop offset="50%" stopColor="rgba(166, 206, 245, 0.16)" />
            <stop offset="100%" stopColor="rgba(166, 206, 245, 0)" />
          </linearGradient>
          <radialGradient id="win-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe599" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#f0b64d" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#f0b64d" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Distant Left Sculpted Alpine Peak (two-tone moonlit snow face & shadow face) */}
        <path
          d="M150,248 Q265,136 392,72 Q505,134 646,232 L646,360 L150,360 Z"
          fill="url(#pk-shade)"
        />
        <path
          d="M392,72 Q350,120 302,166 Q336,156 364,172 Q378,136 392,150 Q416,130 434,148 Q410,104 392,72 Z"
          fill="url(#pk-snow-lit)"
          opacity="0.88"
        />
        <path
          d="M392,72 Q462,130 562,216 L468,216 Q426,152 392,72 Z"
          fill="rgba(22, 46, 86, 0.52)"
        />

        {/* Distant Right Sculpted Alpine Peak */}
        <path
          d="M786,238 Q928,130 1068,78 Q1210,140 1364,242 L1364,360 L786,360 Z"
          fill="url(#pk-shade)"
        />
        <path
          d="M1068,78 Q1022,126 972,174 Q1008,162 1036,178 Q1050,142 1068,156 Q1090,136 1114,154 Q1088,110 1068,78 Z"
          fill="url(#pk-snow-lit)"
          opacity="0.88"
        />
        <path
          d="M1068,78 Q1142,134 1262,226 L1162,226 Q1112,158 1068,78 Z"
          fill="rgba(22, 46, 86, 0.52)"
        />

        {/* Smooth connecting valley ridge */}
        <path
          d="M0,210 Q140,152 290,192 Q470,226 680,194 Q880,164 1090,192 Q1280,148 1440,188 L1440,360 L0,360 Z"
          fill="url(#hill-blue-far)"
        />

        {/* Atmospheric valley mist */}
        <rect x="0" y="160" width="1440" height="84" fill="url(#valley-mist)" />

        {/* Left hillside twin storybook cottages (timber trim, paned windows, chimneys, mini pines & snow glow) */}
        <g className="village-cluster">
          {/* Warm window spill on snowy slope */}
          <ellipse cx="232" cy="186" rx="44" ry="12" fill="url(#win-glow)" opacity="0.55" />
          <circle cx="232" cy="166" r="30" fill="url(#win-glow)" />
          {/* Tiny frosted pine beside cottage */}
          <polygon points="198,184 206,158 214,184" fill="#0d2240" />
          <path d="M201,170 L206,158 L211,170 Z" fill="#cfe2f5" />
          {/* Cottage body */}
          <rect x="215" y="159" width="34" height="24" rx="1" fill="#1b2c48" stroke="#0b1629" strokeWidth="1.2" />
          <rect x="215" y="159" width="34" height="4" fill="#101c30" />
          {/* Gable overhang & timber beam */}
          <polygon points="208,162 232,141 256,162" fill="#e8f2fc" stroke="#0d1c36" strokeWidth="1" />
          <path d="M213,161 L232,145 L251,161" fill="none" stroke="#8ab0d8" strokeWidth="1.2" opacity="0.7" />
          {/* Chimney & rising smoke */}
          <rect x="240" y="143" width="6" height="11" fill="#3a2826" />
          <rect x="239" y="141" width="8" height="3" rx="1" fill="#f0f6fc" />
          <circle cx="243" cy="134" r="3.2" fill="rgba(226, 238, 255, 0.45)" className="hill-smoke" />
          <circle cx="247" cy="123" r="4.2" fill="rgba(226, 238, 255, 0.28)" className="hill-smoke hill-smoke--2" />
          {/* Arched door & tiny porch lantern */}
          <path d="M229,183 L229,174 A3,3 0 0 1 235,174 L235,183 Z" fill="#3d241c" />
          <circle cx="237" cy="175" r="1.4" fill="#ffe699" />
          {/* Glowing paned windows with snow sills */}
          <rect x="219" y="166" width="7" height="7" fill="#ffdc7a" className="village-win" />
          <line x1="222.5" y1="166" x2="222.5" y2="173" stroke="#5a3818" strokeWidth="0.8" />
          <line x1="219" y1="169.5" x2="226" y2="169.5" stroke="#5a3818" strokeWidth="0.8" />
          <rect x="218" y="173" width="9" height="1.8" rx="0.8" fill="#e8f2fc" />
          <rect x="238" y="166" width="7" height="7" fill="#ffdc7a" className="village-win village-win--alt" />
          <line x1="241.5" y1="166" x2="241.5" y2="173" stroke="#5a3818" strokeWidth="0.8" />
          <line x1="238" y1="169.5" x2="245" y2="169.5" stroke="#5a3818" strokeWidth="0.8" />
          <rect x="237" y="173" width="9" height="1.8" rx="0.8" fill="#e8f2fc" />

          {/* Second smaller left cabin */}
          <ellipse cx="274" cy="189" rx="30" ry="9" fill="url(#win-glow)" opacity="0.46" />
          <circle cx="274" cy="174" r="22" fill="url(#win-glow)" />
          <rect x="260" y="168" width="28" height="19" rx="1" fill="#172844" stroke="#0b1629" strokeWidth="1" />
          <polygon points="254,170 274,154 294,170" fill="#dbeaf8" stroke="#0d1c36" strokeWidth="1" />
          <rect x="280" y="156" width="5" height="9" fill="#3a2826" />
          <rect x="279" y="155" width="7" height="2.4" rx="1" fill="#f0f6fc" />
          <rect x="265" y="174" width="6" height="6" fill="#ffd26a" className="village-win" />
          <line x1="268" y1="174" x2="268" y2="180" stroke="#5a3818" strokeWidth="0.7" />
          <rect x="276" y="174" width="6" height="6" fill="#ffdc7a" className="village-win village-win--alt" />
          <polygon points="292,188 299,166 306,188" fill="#0d2240" />
          <path d="M294,176 L299,166 L304,176 Z" fill="#cfe2f5" />
        </g>

        {/* Right hillside storybook chapel steeple + glowing cottages */}
        <g className="village-cluster">
          <ellipse cx="1174" cy="156" rx="46" ry="12" fill="url(#win-glow)" opacity="0.52" />
          <circle cx="1174" cy="126" r="32" fill="url(#win-glow)" />
          {/* Tiny golden spire cross */}
          <line x1="1174" y1="74" x2="1174" y2="85" stroke="#f0c46c" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="1170.5" y1="78" x2="1177.5" y2="78" stroke="#f0c46c" strokeWidth="1.6" strokeLinecap="round" />
          {/* Chapel tower + nave */}
          <rect x="1162" y="118" width="24" height="36" fill="#182a47" stroke="#0a162b" strokeWidth="1.2" />
          <polygon points="1157,120 1174,84 1191,120" fill="#e8f2fc" stroke="#0d1c36" strokeWidth="1" />
          {/* Glowing rose window + arched lancet window */}
          <circle cx="1174" cy="127" r="4.5" fill="#ffe18a" className="village-win" stroke="#3b2615" strokeWidth="0.9" />
          <path d="M1170,154 L1170,141 A4,4 0 0 1 1178,141 L1178,154 Z" fill="#ffcf66" className="village-win village-win--alt" />
          <line x1="1174" y1="137" x2="1174" y2="154" stroke="#5a3818" strokeWidth="0.8" />

          {/* Right chalet cottage */}
          <ellipse cx="1222" cy="160" rx="34" ry="10" fill="url(#win-glow)" opacity="0.5" />
          <circle cx="1222" cy="140" r="24" fill="url(#win-glow)" />
          <rect x="1206" y="134" width="32" height="22" rx="1" fill="#1b2c48" stroke="#0b1629" strokeWidth="1.1" />
          <polygon points="1200,136 1222,118 1244,136" fill="#e6f0fa" stroke="#0d1c36" strokeWidth="1" />
          <rect x="1228" y="120" width="5" height="9" fill="#3a2826" />
          <rect x="1227" y="119" width="7" height="2.4" rx="1" fill="#f0f6fc" />
          <circle cx="1230" cy="112" r="3" fill="rgba(226, 238, 255, 0.45)" className="hill-smoke hill-smoke--2" />
          <rect x="1211" y="140" width="6.5" height="6.5" fill="#ffd97d" className="village-win village-win--alt" />
          <line x1="1214.2" y1="140" x2="1214.2" y2="146.5" stroke="#5a3818" strokeWidth="0.7" />
          <rect x="1224" y="140" width="6.5" height="6.5" fill="#ffd97d" className="village-win" />
          <line x1="1227.2" y1="140" x2="1227.2" y2="146.5" stroke="#5a3818" strokeWidth="0.7" />
          <rect x="1210" y="146.5" width="8" height="1.5" rx="0.6" fill="#e8f2fc" />
          <rect x="1223" y="146.5" width="8" height="1.5" rx="0.6" fill="#e8f2fc" />

          {/* Nestled valley cabin with warm spill & mini pine */}
          <ellipse cx="1014" cy="212" rx="34" ry="10" fill="url(#win-glow)" opacity="0.5" />
          <circle cx="1014" cy="196" r="24" fill="url(#win-glow)" />
          <rect x="998" y="190" width="32" height="20" rx="1" fill="#172844" stroke="#0a162b" strokeWidth="1" />
          <polygon points="992,192 1014,173 1036,192" fill="#e6f0fa" stroke="#0d1c36" strokeWidth="1" />
          <rect x="1021" y="176" width="4.5" height="8" fill="#3a2826" />
          <rect x="1004" y="196" width="6.5" height="6.5" fill="#ffd97d" className="village-win" />
          <line x1="1007.2" y1="196" x2="1007.2" y2="202.5" stroke="#5a3818" strokeWidth="0.7" />
          <rect x="1017" y="196" width="6.5" height="6.5" fill="#ffd97d" className="village-win village-win--alt" />
          <line x1="1020.2" y1="196" x2="1020.2" y2="202.5" stroke="#5a3818" strokeWidth="0.7" />
          <polygon points="1038,210 1045,186 1052,210" fill="#0d2240" />
          <path d="M1040,198 L1045,186 L1050,198 Z" fill="#cfe2f5" />
        </g>

        {/* Smooth frosted dark-blue pine forest line across the valley floor */}
        <g fill="#0b1d3a">
          <polygon points="74,234 98,150 122,234" />
          <polygon points="118,238 140,174 162,238" />
          <polygon points="196,244 218,186 240,244" />
          <polygon points="292,248 318,180 344,248" />
          <polygon points="354,246 376,192 398,246" />
          <polygon points="442,250 462,204 482,250" />
          <polygon points="894,246 916,190 938,246" />
          <polygon points="956,250 978,196 1000,250" />
          <polygon points="1054,246 1080,178 1106,246" />
          <polygon points="1126,248 1148,192 1170,248" />
          <polygon points="1220,242 1244,172 1268,242" />
          <polygon points="1296,238 1324,148 1352,238" />
        </g>

        {/* Subtle moonlit blue snow hill behind the crew */}
        <path
          d="M0,262 Q210,214 430,252 Q720,286 1020,244 Q1260,216 1440,254 L1440,360 L0,360 Z"
          fill="url(#hill-blue-mid)"
        />
      </svg>

      {/* Compact proportion-locked Alpine Village SVG for mobile phones */}
      <svg
        className="hero-village-bg hero-village-bg--mobile"
        viewBox="0 0 460 240"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="m-pk-snow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9cc2ea" />
            <stop offset="100%" stopColor="#4269a0" />
          </linearGradient>
          <linearGradient id="m-pk-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#264a84" />
            <stop offset="100%" stopColor="#0f2347" />
          </linearGradient>
          <linearGradient id="m-hill-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1b3b70" />
            <stop offset="100%" stopColor="#0e2245" />
          </linearGradient>
          <linearGradient id="m-hill-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2d548c" />
            <stop offset="56%" stopColor="#183462" />
            <stop offset="100%" stopColor="#0b1c3a" />
          </linearGradient>
          <radialGradient id="m-win-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe599" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#f0b64d" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#f0b64d" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Left Peak */}
        <path d="M-10,192 Q56,96 122,42 Q186,92 258,186 L258,240 L-10,240 Z" fill="url(#m-pk-shade)" />
        <path d="M122,42 Q98,78 72,110 Q92,102 108,112 Q118,86 126,96 Q138,80 148,94 Q134,64 122,42 Z" fill="url(#m-pk-snow)" opacity="0.88" />

        {/* Right Peak */}
        <path d="M210,190 Q278,94 348,46 Q414,96 476,188 L476,240 L210,240 Z" fill="url(#m-pk-shade)" />
        <path d="M348,46 Q322,82 296,114 Q316,104 334,114 Q342,88 352,98 Q364,82 374,96 Q360,68 348,46 Z" fill="url(#m-pk-snow)" opacity="0.88" />

        {/* Connecting ridge */}
        <path d="M0,152 Q82,112 162,140 Q232,162 308,136 Q388,108 460,138 L460,240 L0,240 Z" fill="url(#m-hill-far)" />

        {/* Left storybook cottage */}
        <g>
          <ellipse cx="78" cy="136" rx="34" ry="10" fill="url(#m-win-glow)" opacity="0.52" />
          <circle cx="78" cy="118" r="24" fill="url(#m-win-glow)" />
          <polygon points="48,134 55,112 62,134" fill="#0d2240" />
          <path d="M51,122 L55,112 L59,122 Z" fill="#cfe2f5" />
          <rect x="62" y="114" width="32" height="21" rx="1" fill="#1b2c48" stroke="#0b1629" strokeWidth="1" />
          <polygon points="56,116 78,97 100,116" fill="#e8f2fc" stroke="#0d1c36" strokeWidth="1" />
          <rect x="86" y="99" width="5" height="9" fill="#3a2826" />
          <rect x="85" y="98" width="7" height="2.4" rx="1" fill="#f0f6fc" />
          <circle cx="88" cy="90" r="3" fill="rgba(226, 238, 255, 0.44)" className="hill-smoke" />
          <rect x="67" y="120" width="6.5" height="6.5" fill="#ffdc7a" className="village-win" />
          <rect x="82" y="120" width="6.5" height="6.5" fill="#ffdc7a" className="village-win village-win--alt" />
          <path d="M75,135 L75,127 A3,3 0 0 1 81,127 L81,135 Z" fill="#3d241c" />
        </g>

        {/* Right chapel + chalet */}
        <g>
          <ellipse cx="378" cy="128" rx="38" ry="11" fill="url(#m-win-glow)" opacity="0.5" />
          <circle cx="378" cy="106" r="24" fill="url(#m-win-glow)" />
          <line x1="378" y1="64" x2="378" y2="73" stroke="#f0c46c" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="375" y1="67.5" x2="381" y2="67.5" stroke="#f0c46c" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="368" y="98" width="20" height="30" fill="#182a47" stroke="#0a162b" strokeWidth="1" />
          <polygon points="363,100 378,72 393,100" fill="#e8f2fc" stroke="#0d1c36" strokeWidth="1" />
          <circle cx="378" cy="107" r="3.6" fill="#ffe18a" className="village-win" />
          <path d="M374.5,128 L374.5,118 A3.5,3.5 0 0 1 381.5,118 L381.5,128 Z" fill="#ffcf66" className="village-win village-win--alt" />

          <rect x="396" y="114" width="26" height="18" rx="1" fill="#1b2c48" stroke="#0b1629" strokeWidth="1" />
          <polygon points="392,116 409,101 426,116" fill="#e6f0fa" stroke="#0d1c36" strokeWidth="1" />
          <rect x="401" y="119" width="5.5" height="5.5" fill="#ffd97d" className="village-win village-win--alt" />
          <rect x="411" y="119" width="5.5" height="5.5" fill="#ffd97d" className="village-win" />
        </g>

        {/* Frosted pines silhouette */}
        <g fill="#0b1d3a">
          <polygon points="10,168 24,116 38,168" />
          <polygon points="106,170 120,126 134,170" />
          <polygon points="142,172 154,138 166,172" />
          <polygon points="300,170 314,126 328,170" />
          <polygon points="334,168 346,134 358,168" />
          <polygon points="424,166 440,114 456,166" />
        </g>

        {/* Rolling snow hill behind crew */}
        <path d="M0,172 Q96,144 210,168 Q336,184 460,158 L460,240 L0,240 Z" fill="url(#m-hill-mid)" />
      </svg>

      {/* The Festive Workshop Diorama Stage */}
      <div className="diorama-stage">
        {/* Back snowbank curve */}
        <div className="snow-hill snow-hill--back" aria-hidden="true" />

        {/* Lush Snow-Laden Framing Pines on Far Left & Far Right Edges */}
        <div className="edge-pine edge-pine--left" aria-hidden="true">
          <SnowyFramingPine />
        </div>
        <div className="edge-pine edge-pine--right" aria-hidden="true">
          <SnowyFramingPine flip />
        </div>

        {/* Glowing Victorian lampposts bookending the snowy stage */}
        <div className="prop-wrap prop-wrap--lamp" aria-hidden="true">
          <VictorianLamppost />
        </div>
        <div className="prop-wrap prop-wrap--lamp-r" aria-hidden="true">
          <VictorianLamppost />
        </div>

        {/* Subtle aurora bounce sheen hitting the upper snowbank & mountain horizon */}
        <div className="snow-aurora-bounce" aria-hidden="true" />

        {/* Warm golden light pools cast onto the snow by BOTH Victorian lampposts & the tree */}
        <span className="snow-light-pool snow-light-pool--lamp-l" aria-hidden="true" />
        <span className="snow-light-pool snow-light-pool--lamp-r" aria-hidden="true" />
        <span className="snow-light-pool snow-light-pool--tree" aria-hidden="true" />

        {/* Crisp Moonlit Snow Ledge grounding the entire crew */}
        <div className="snow-hill snow-hill--mid" aria-hidden="true" />

        {/* Subtle sparkling diamond glints on fresh moonlit snow */}
        {SNOW_GLINTS.map((g) => (
          <span
            key={`glint-${g.x}`}
            className="snow-glint"
            style={{ left: `${g.x}%`, bottom: `${g.b}%`, animationDelay: g.d }}
            aria-hidden="true"
          />
        ))}

        {/* Soft warm fairy-light halo right behind the central Christmas tree */}
        <span className="tree-aura" aria-hidden="true" />

        {/* Centerpiece: Team member on wooden ladder decorating giant glowing Christmas tree */}
        <figure className="crew-member crew-member--tree">
          <span className="crew-shadow crew-shadow--tree" aria-hidden="true" />
          <img
            src="/stickers/tree-decorator.webp"
            alt="Team member on a wooden ladder decorating the Christmas tree"
            className="sticker-img sticker-img--tree"
            loading="eager"
          />
        </figure>

        {/* Tux (Linux mascot) front-right beside the Christmas tree gifts! */}
        <figure className="crew-member crew-member--tux">
          <span className="crew-shadow crew-shadow--tux" aria-hidden="true" />
          <img
            src="/stickers/tux.webp"
            alt="Tux the Linux penguin wearing a Santa hat and scarf"
            className="sticker-img"
            loading="eager"
          />
        </figure>

        {/* Cool host in red reindeer sweater & Santa hat (left side) */}
        <figure className="crew-member crew-member--host">
          <span className="crew-shadow" aria-hidden="true" />
          <img
            src="/stickers/sweater-host.webp"
            alt="Crew member wearing a red reindeer sweater, scarf, and Santa hat"
            className="sticker-img"
            loading="eager"
          />
        </figure>

        {/* Left elf peeking beside ladder (UNTOUCHED size) */}
        <figure className="crew-member crew-member--elf-left">
          <span className="crew-shadow" aria-hidden="true" />
          <img
            src="/stickers/elf-left.webp"
            alt="Smiling crew member dressed as a Christmas elf"
            className="sticker-img"
            loading="eager"
          />
        </figure>

        {/* Bearded elf with glasses (UNTOUCHED size) */}
        <figure className="crew-member crew-member--elf-glasses">
          <span className="crew-shadow" aria-hidden="true" />
          <img
            src="/stickers/elf-glasses.webp"
            alt="Grinning crew member with glasses dressed as a Christmas elf"
            className="sticker-img"
            loading="eager"
          />
        </figure>

        {/* Smiling curly-haired elf (UNTOUCHED size) */}
        <figure className="crew-member crew-member--elf-smile">
          <span className="crew-shadow" aria-hidden="true" />
          <img
            src="/stickers/elf-smile.webp"
            alt="Cheerful crew member dressed as a holiday elf"
            className="sticker-img"
            loading="eager"
          />
        </figure>

        {/* Foreground curved snow lip transitioning smoothly into Polaroid wall */}
        <div className="snow-hill snow-hill--front" aria-hidden="true" />

        {/* Corner blurred foreground gifts & snow puffs (matching reference — zero ladder overlap!) */}
        <div className="fg-snow-mound fg-snow-mound--left" aria-hidden="true" />
        <div className="fg-snow-mound fg-snow-mound--right" aria-hidden="true" />
        <div className="fg-gift-wrap fg-gift-wrap--left" aria-hidden="true">
          <ForegroundGiftBox variant="crimson" />
        </div>
        <div className="fg-gift-wrap fg-gift-wrap--right" aria-hidden="true">
          <ForegroundGiftBox variant="ivory" />
        </div>
      </div>
    </section>
  )
}
