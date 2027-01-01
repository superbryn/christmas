import { useEffect, useRef, useState } from 'react'

export function FlyingSanta() {
  const trackRef = useRef<HTMLButtonElement | null>(null)
  const [boosting, setBoosting] = useState(false)
  const [burstKey, setBurstKey] = useState(0)
  const boostTimerRef = useRef<number | null>(null)
  const rateTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (boostTimerRef.current !== null) window.clearTimeout(boostTimerRef.current)
      if (rateTimerRef.current !== null) window.clearTimeout(rateTimerRef.current)
    }
  }, [])

  // Pure GPU-composited CSS @keyframes drive the glide on BOTH desktop & mobile —
  // zero main-thread requestAnimationFrame fighting scrolling or pointer events.
  // Clicking/tapping smoothly accelerates via Web Animations API playbackRate!
  const handleBoost = () => {
    const el = trackRef.current
    if (!el) return
    const anim = el.getAnimations?.()[0]
    if (anim) {
      anim.playbackRate = Math.min(5, (anim.playbackRate || 1) + 2.2)
      if (rateTimerRef.current !== null) window.clearTimeout(rateTimerRef.current)
      rateTimerRef.current = window.setTimeout(() => {
        anim.playbackRate = 1
        rateTimerRef.current = null
      }, 2600)
    }
    setBoosting(true)
    setBurstKey((prev) => prev + 1)
    if (boostTimerRef.current !== null) window.clearTimeout(boostTimerRef.current)
    boostTimerRef.current = window.setTimeout(() => {
      setBoosting(false)
      boostTimerRef.current = null
    }, 1800)
  }

  return (
    <button
      ref={trackRef}
      type="button"
      className={`sleigh-flight-track ${boosting ? 'is-boosting' : ''}`}
      onClick={handleBoost}
      aria-label="Click Santa's sleigh to make him speed away!"
      title="Click Santa to spook him into turbo mode!"
    >
      <div className="sleigh-trail" aria-hidden="true">
        <span className="sleigh-mote sleigh-mote--1" />
        <span className="sleigh-mote sleigh-mote--2" />
        <span className="sleigh-mote sleigh-mote--3" />
        <span className="sleigh-mote sleigh-mote--4" />
        <span className="sleigh-mote sleigh-mote--5" />
        <span className="sleigh-mote sleigh-mote--6" />
      </div>

      {burstKey > 0 && (
        <span key={burstKey} className="sleigh-whoosh" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
      )}

      <img
        src="/stickers/santa-sleigh.webp"
        alt="Santa flying in a reindeer sleigh"
        className="sleigh-sticker"
        draggable={false}
        loading="eager"
      />
    </button>
  )
}
