import type { CSSProperties } from 'react'
import type { Submission } from '../types/submission'
import { ArtworkPreview } from './ArtworkPreview'
import { PinHardware } from './PinHardware'

interface UndergroundPodiumProps {
  winners: Submission[]
  mentions: Submission[]
  onSelect: (submission: Submission) => void
}

interface AwardMeta {
  rank: 1 | 2 | 3
  badgeText: string
  rankTag: string
  tilt: string
  pinColor: '#f0c46c' | '#e8e4dc' | '#c9332b' | '#26613e'
  pinType: 'pushpin' | 'tape'
  tapeAngle: number
}

const RUNNER_UP_ROW: { index: number; meta: AwardMeta }[] = [
  {
    index: 1,
    meta: {
      rank: 2,
      badgeText: '2ND PLACE',
      rankTag: '#2',
      tilt: '-2.6deg',
      pinColor: '#e8e4dc',
      pinType: 'pushpin',
      tapeAngle: 0,
    },
  },
  {
    index: 2,
    meta: {
      rank: 3,
      badgeText: '3RD PLACE',
      rankTag: '#3',
      tilt: '0.9deg',
      pinColor: '#c9332b',
      pinType: 'tape',
      tapeAngle: -4,
    },
  },
  {
    index: 3,
    meta: {
      rank: 3,
      badgeText: '3RD PLACE',
      rankTag: '#3',
      tilt: '2.8deg',
      pinColor: '#26613e',
      pinType: 'tape',
      tapeAngle: 5,
    },
  },
]

const MENTION_TILTS = ['-2.6deg', '1.1deg', '2.8deg']
const MENTION_PINS: { color: '#f0c46c' | '#e8e4dc' | '#c9332b' | '#26613e'; type: 'pushpin' | 'tape'; angle: number }[] = [
  { color: '#26613e', type: 'pushpin', angle: -3 },
  { color: '#e8e4dc', type: 'tape', angle: -4 },
  { color: '#c9332b', type: 'pushpin', angle: 4 },
]

function RankIcon({ rank }: { rank: 1 | 2 | 3 }) {
  if (rank === 1) {
    return (
      <svg viewBox="0 0 28 22" className="podium-crown" aria-hidden="true">
        <path
          d="M2,18 L4,5 L10,11 L14,2 L18,11 L24,5 L26,18 Z"
          fill="#f5cf64"
          stroke="#4d3206"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <rect x="3" y="18" width="22" height="3" rx="1" fill="#d9a12b" stroke="#4d3206" strokeWidth="1.2" />
      </svg>
    )
  }

  return (
    <span className={`podium-medal podium-medal--${rank}`} aria-hidden="true">
      {rank}
    </span>
  )
}

export function UndergroundPodium({
  winners,
  mentions,
  onSelect,
}: UndergroundPodiumProps) {
  const first = winners[0]

  return (
    <section
      className="underground-bay"
      aria-label="Sublevel B1 — Winners and Honorable Mentions"
    >
      {/* Geological cross-section: snow crust -> frosted subsoil -> roots -> stone */}
      <div className="ug-strata" aria-hidden="true">
        <div className="ug-strata__frost" />
        <div className="ug-strata__soil" />
        <div className="ug-strata__stone" />
        <svg
          className="ug-roots"
          viewBox="0 0 1440 120"
          preserveAspectRatio="xMidYMin slice"
        >
          <path
            d="M110,0 Q120,42 96,78 Q88,92 104,110 M240,0 Q228,36 254,68 M510,0 Q522,38 498,70 Q490,82 472,94 M920,0 Q906,44 934,82 M1180,0 Q1196,46 1170,88 M1320,0 Q1306,38 1330,72"
            fill="none"
            stroke="rgba(26, 18, 12, 0.72)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M110,0 Q132,32 148,54 M510,0 Q496,26 476,46 M920,0 Q940,34 958,52 M1180,0 Q1160,30 1142,48"
            fill="none"
            stroke="rgba(42, 28, 18, 0.55)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Heavy timber workshop shaft beams */}
      <div className="ug-timber ug-timber--l" aria-hidden="true" />
      <div className="ug-timber ug-timber--r" aria-hidden="true" />
      <div className="ug-beam-top" aria-hidden="true" />

      {/* Warm brass Edison bulb string draped across the chamber */}
      <svg
        className="ug-bulbs"
        viewBox="0 0 1440 110"
        preserveAspectRatio="xMidYMin slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="ug-edison" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 226, 150, 0.85)" />
            <stop offset="32%" stopColor="rgba(240, 178, 80, 0.28)" />
            <stop offset="100%" stopColor="rgba(240, 178, 80, 0)" />
          </radialGradient>
        </defs>
        <path
          d="M0,18 Q360,92 720,28 T1440,22"
          fill="none"
          stroke="#1c120b"
          strokeWidth="3"
        />
        {[
          { x: 180, y: 49 },
          { x: 370, y: 58 },
          { x: 560, y: 44 },
          { x: 740, y: 31 },
          { x: 930, y: 49 },
          { x: 1120, y: 55 },
          { x: 1300, y: 36 },
        ].map((b, i) => (
          <g key={b.x} className="ug-bulb" style={{ animationDelay: `${i * 0.45}s` }}>
            <circle cx={b.x} cy={b.y + 12} r="44" fill="url(#ug-edison)" />
            <rect x={b.x - 4} y={b.y} width="8" height="8" rx="1" fill="#3a2819" />
            <ellipse cx={b.x} cy={b.y + 14} rx="5.5" ry="7.5" fill="#ffe18a" />
            <circle cx={b.x} cy={b.y + 13} r="2.2" fill="#fffaf0" />
          </g>
        ))}
      </svg>

      {/* Depth indicator rail */}
      <div className="ug-depth-rail" aria-hidden="true">
        <span className="ug-depth-tag">-4M · FROST LINE</span>
        <span className="ug-depth-line" />
        <span className="ug-depth-tag">-12M · WINNERS</span>
        <span className="ug-depth-line" />
        <span className="ug-depth-tag">-20M · BASEMENT ↓</span>
      </div>

      {/* Section Title */}
      <div className="ug-heading">
        <span className="ug-heading__stamp">SUBLEVEL B1</span>
        <h2 className="ug-heading__title">Hall of Winners</h2>
        <p className="ug-heading__sub">click any Polaroid to inspect the build</p>
      </div>

      <div className="podium-stage">
        <div className="ug-bay-glow" aria-hidden="true" />

        {/* Playful side elf stickers flanking the winners hall (paired neatly above/below on mobile) */}
        <div className="podium-mobile-pair podium-mobile-pair--top" aria-hidden="true">
          <figure className="podium-elf podium-elf--left">
            <span className="ug-crew-shadow" />
            <img
              src="/stickers/elf-gift.webp"
              alt=""
              className="ug-crew-img"
              loading="lazy"
              decoding="async"
            />
          </figure>

          <figure className="podium-elf podium-elf--right">
            <span className="ug-crew-shadow" />
            <img
              src="/stickers/elf-mustache.webp"
              alt=""
              className="ug-crew-img"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>

        {/* Tier 1: Dead-center 1st Place Champion */}
        {first && (
          <div className="podium-tier-top">
            <div className="podium-col podium-col--1">
              <div className="podium-badge podium-badge--1">
                <RankIcon rank={1} />
                <span>1ST PLACE</span>
              </div>

              <button
                type="button"
                className="polaroid podium-polaroid podium-polaroid--1 polaroid--pinned"
                style={{ '--podium-tilt': '-0.9deg' } as CSSProperties}
                onClick={() => onSelect(first)}
                aria-label={`1st Place: ${first.title} by ${first.author}`}
              >
                <PinHardware
                  pinType="pushpin"
                  pinColor="#f0c46c"
                  className="polaroid__hardware"
                />

                <div className="polaroid__photo-frame">
                  <div className="polaroid__artwork">
                    <ArtworkPreview submission={first} active fallbackIndex={0} />
                  </div>
                  <span className="polaroid__gloss" aria-hidden="true" />
                </div>

                <div className="polaroid__chin">
                  <h3 className="polaroid__title">{first.title}</h3>
                  <div className="polaroid__meta">
                    <span className="polaroid__author">by {first.author}</span>
                    <span className="podium-rank-num podium-rank-num--1">#1</span>
                  </div>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* Tier 2: Proper reading order — 2nd Place · 3rd Place · 3rd Place */}
        <div className="podium-grid">
          {RUNNER_UP_ROW.map(({ index, meta }) => {
            const submission = winners[index]
            if (!submission) return null
            return (
              <div
                key={submission.id}
                className={`podium-col podium-col--${meta.rank}`}
              >
                <div className={`podium-badge podium-badge--${meta.rank}`}>
                  <RankIcon rank={meta.rank} />
                  <span>{meta.badgeText}</span>
                </div>

                <button
                  type="button"
                  className={`polaroid podium-polaroid podium-polaroid--${meta.rank} ${meta.pinType === 'tape' ? 'polaroid--taped' : 'polaroid--pinned'}`}
                  style={{ '--podium-tilt': meta.tilt } as CSSProperties}
                  onClick={() => onSelect(submission)}
                  aria-label={`${meta.badgeText}: ${submission.title} by ${submission.author}`}
                >
                  <PinHardware
                    pinType={meta.pinType}
                    pinColor={meta.pinColor}
                    tapeAngle={meta.tapeAngle}
                    className="polaroid__hardware"
                  />

                  <div className="polaroid__photo-frame">
                    <div className="polaroid__artwork">
                      <ArtworkPreview
                        submission={submission}
                        active
                        fallbackIndex={index}
                      />
                    </div>
                    <span className="polaroid__gloss" aria-hidden="true" />
                  </div>

                  <div className="polaroid__chin">
                    <h3 className="polaroid__title">{submission.title}</h3>
                    <div className="polaroid__meta">
                      <span className="polaroid__author">by {submission.author}</span>
                      <span className={`podium-rank-num podium-rank-num--${meta.rank}`}>
                        {meta.rankTag}
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            )
          })}
        </div>

        {/* Tier 3: Honorable Mentions (3 cards) */}
        {mentions.length > 0 && (
          <div className="mentions-section">
            <div className="mentions-divider">
              <span className="mentions-divider__line" aria-hidden="true" />
              <span className="mentions-divider__label">★ HONORABLE MENTIONS ★</span>
              <span className="mentions-divider__line" aria-hidden="true" />
            </div>

            <div className="mentions-grid">
              {mentions.map((submission, i) => {
                const pin = MENTION_PINS[i % MENTION_PINS.length]
                const tilt = MENTION_TILTS[i % MENTION_TILTS.length]
                return (
                  <div key={submission.id} className="podium-col">
                    <button
                      type="button"
                      className={`polaroid mention-polaroid ${pin.type === 'tape' ? 'polaroid--taped' : 'polaroid--pinned'}`}
                      style={{ '--podium-tilt': tilt } as CSSProperties}
                      onClick={() => onSelect(submission)}
                      aria-label={`Honorable Mention: ${submission.title} by ${submission.author}`}
                    >
                      <PinHardware
                        pinType={pin.type}
                        pinColor={pin.color}
                        tapeAngle={pin.angle}
                        className="polaroid__hardware"
                      />

                      <div className="polaroid__photo-frame">
                        <div className="polaroid__artwork">
                          <ArtworkPreview
                            submission={submission}
                            active
                            fallbackIndex={4 + i}
                          />
                        </div>
                        <span className="polaroid__gloss" aria-hidden="true" />
                      </div>

                      <div className="polaroid__chin">
                        <h3 className="polaroid__title">{submission.title}</h3>
                        <div className="polaroid__meta">
                          <span className="polaroid__author">by {submission.author}</span>
                          <span className="mention-star" aria-hidden="true">HM</span>
                        </div>
                      </div>
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        <div className="podium-mobile-pair podium-mobile-pair--bottom" aria-hidden="true">
          <figure className="podium-elf podium-elf--reindeer">
            <span className="ug-crew-shadow" />
            <img
              src="/stickers/reindeer-crew.webp"
              alt=""
              className="ug-crew-img"
              loading="lazy"
              decoding="async"
            />
          </figure>

          <figure className="podium-elf podium-elf--grinch">
            <span className="ug-crew-shadow" />
            <img
              src="/stickers/grinch-crew.webp"
              alt=""
              className="ug-crew-img"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </div>

      {/* Transition threshold stepping down into everyone else's basement board */}
      <div className="ug-basement-threshold" aria-hidden="true">
        <span className="ug-step-arrow">↓ EVERYONE ELSE’S BUILDS BELOW ↓</span>
      </div>
    </section>
  )
}
