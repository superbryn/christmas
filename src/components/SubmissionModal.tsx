import { useEffect, useRef } from 'react'
import type { Submission } from '../types/submission'
import { ArtworkPreview } from './ArtworkPreview'
import { PinHardware } from './PinHardware'

interface SubmissionModalProps {
  submission: Submission | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
  positionLabel: string
  canNavigate: boolean
  fallbackIndex?: number
}

export function SubmissionModal({
  submission,
  onClose,
  onPrev,
  onNext,
  positionLabel,
  canNavigate,
  fallbackIndex,
}: SubmissionModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!submission) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (canNavigate && e.key === 'ArrowLeft') onPrev()
      if (canNavigate && e.key === 'ArrowRight') onNext()
    }

    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [submission, onClose, onPrev, onNext, canNavigate])

  if (!submission) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-submission-title"
      onClick={onClose}
    >
      <div className="modal-desk" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Pin back to board"
        >
          ✕ pin back
        </button>

        <div className="modal-spread">
          <div className="modal-polaroid">
            <span className="frost-cap frost-cap--v1" aria-hidden="true" />
            <PinHardware
              pinType={submission.pinType}
              pinColor={submission.pinColor}
              tapeAngle={-4}
              className="modal-polaroid__hardware"
            />
            <div className="modal-polaroid__photo">
              <ArtworkPreview
                submission={submission}
                expanded
                active
                fallbackIndex={fallbackIndex}
              />
              <span className="polaroid__gloss" aria-hidden="true" />
            </div>
            <div className="modal-polaroid__chin">
              <h2 id="modal-submission-title" className="modal-polaroid__title">
                {submission.title}
              </h2>
              <p className="modal-polaroid__author">— {submission.author}</p>
            </div>
          </div>

          <aside className="spec-card">
            <PinHardware pinType="tape" pinColor="#e8e4dc" tapeAngle={4.5} className="spec-card__tape" />
            <div className="spec-card__header">
              <span className="spec-card__index">ENTRY {positionLabel}</span>
              <span className="spec-card__id">#{submission.id}</span>
            </div>

            <p className="spec-card__description">{submission.description}</p>

            <div className="spec-card__actions">
              {submission.liveUrl && (
                <a
                  href={submission.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ticket-btn ticket-btn--primary"
                >
                  Open Live Demo ↗
                </a>
              )}
              {submission.repoUrl && (
                <a
                  href={submission.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ticket-btn ticket-btn--secondary"
                >
                  View Source ↗
                </a>
              )}
            </div>

            {canNavigate && (
              <div className="spec-card__nav">
                <button type="button" className="nav-slip" onClick={onPrev}>
                  ← prev
                </button>
                <button type="button" className="nav-slip" onClick={onNext}>
                  next →
                </button>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  )
}
