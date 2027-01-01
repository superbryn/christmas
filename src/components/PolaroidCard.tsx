import { useState, type CSSProperties } from 'react'
import type { Submission } from '../types/submission'
import { getCardTransforms } from '../utils/board'
import { ArtworkPreview } from './ArtworkPreview'
import { PinHardware } from './PinHardware'

interface PolaroidCardProps {
  submission: Submission
  repinSeed: number
  onSelect: (submission: Submission) => void
  index: number
}

const ANIMATED_IDS = new Set([
  'ascii-sleigh',
  'neon-pine-wireframe',
  'stained-glass-star',
  'aurora-reindeer',
  'css-fireplace',
  'polaroid-snowglobe',
])

export function PolaroidCard({
  submission,
  repinSeed,
  onSelect,
  index,
}: PolaroidCardProps) {
  const [hovered, setHovered] = useState(false)
  const transforms = getCardTransforms(submission, repinSeed)
  const isAmbientAnimated = ANIMATED_IDS.has(submission.id)

  const style = {
    '--card-rotation': `${transforms.rotation}deg`,
    '--card-hover-rotation': `${(transforms.rotation * 0.22).toFixed(2)}deg`,
    '--offset-x': `${transforms.offsetX}px`,
    '--offset-y': `${transforms.offsetY}px`,
    '--card-z': transforms.zIndex,
    '--caption-tilt': `${transforms.captionTilt}deg`,
    '--enter-delay': `${Math.min(index * 40, 420)}ms`,
  } as CSSProperties

  return (
    <div className="polaroid-slot" style={style}>
      <button
        type="button"
        className={`polaroid ${submission.pinType === 'tape' ? 'polaroid--taped' : 'polaroid--pinned'}`}
        onClick={() => onSelect(submission)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={`Inspect ${submission.title} by ${submission.author}`}
      >
        <span
          className={`frost-cap frost-cap--v${transforms.frostShift}`}
          aria-hidden="true"
        />

        <PinHardware
          pinType={submission.pinType}
          pinColor={submission.pinColor}
          tapeAngle={transforms.tapeAngle}
          className="polaroid__hardware"
        />

        <div className="polaroid__photo-frame">
          <div className="polaroid__artwork">
            <ArtworkPreview
              submission={submission}
              active={hovered || isAmbientAnimated}
              fallbackIndex={index + 7}
            />
          </div>
          <span className="polaroid__gloss" aria-hidden="true" />
        </div>

        <div className="polaroid__chin">
          <h2 className="polaroid__title">{submission.title}</h2>
          <div className="polaroid__meta">
            <span className="polaroid__author">by {submission.author}</span>
            <span className="polaroid__index" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
        </div>
      </button>
    </div>
  )
}
