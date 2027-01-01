import { useEffect, useRef, useState } from 'react'

const CRUISE_DURATION = 11.0 // slow, smooth glide across viewport (seconds)
const COOLDOWN_DURATION = 5.0 // exact 5s cooldown off-screen
const INITIAL_DELAY = 1.0

export function FlyingSanta() {
  const trackRef = useRef<HTMLButtonElement | null>(null)
  const [boosting, setBoosting] = useState(false)
  const [burstKey, setBurstKey] = useState(0)

  const stateRef = useRef({
    progress: 0, // 0..1 across full horizontal flight
    boostVel: 0, // extra speed multiplier that decays smoothly or carries off-screen
    cooldown: INITIAL_DELAY,
    inFlight: false,
    elapsed: 0,
  })

  useEffect(() => {
    const el = trackRef.current
    if (!el) return

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    if (reduceMotion) {
      el.style.opacity = '1'
      el.style.left = '50%'
      el.style.transform = 'translateX(-50%) rotate(-2deg)'
      return
    }

    let rafId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now
      const s = stateRef.current
      s.elapsed += dt

      const vw = window.innerWidth || 1280
      const sleighWidth = el.offsetWidth || 360
      const startX = -sleighWidth - 48
      const endX = vw + 72

      if (!s.inFlight) {
        s.cooldown -= dt
        el.style.opacity = '0'
        el.style.transform = `translate3d(${startX}px, 20px, 0) rotate(-5deg)`
        if (s.cooldown <= 0) {
          s.inFlight = true
          s.progress = 0
          s.boostVel = 0
          setBoosting(false)
        }
      } else {
        // Constant smooth cruise + turbo speed when clicked!
        const speedMul = 1 + s.boostVel
        s.progress += (dt * speedMul) / CRUISE_DURATION

        // Keep boosted flight racing away smoothly instead of braking abruptly
        if (s.boostVel > 0.01) {
          s.boostVel *= Math.pow(0.88, dt)
        } else {
          s.boostVel = 0
        }

        const p = Math.min(1, s.progress)
        const x = startX + (endX - startX) * p
        // Smooth gentle sine swoop across the sky + subtle climb on boost
        const arcY = Math.sin(p * Math.PI) * -42 + 22 - s.boostVel * 4
        const arcTilt = (0.5 - p) * -9 - s.boostVel * 1.4
        // Slight energetic reindeer gallop bob
        const bobFreq = 4.6 + s.boostVel * 2.2
        const bobY = Math.sin(s.elapsed * bobFreq) * (6 + s.boostVel * 0.8)
        const bobTilt = Math.sin(s.elapsed * bobFreq + 0.6) * 1.4

        el.style.opacity = '1'
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${(arcY + bobY).toFixed(1)}px, 0) rotate(${(arcTilt + bobTilt).toFixed(2)}deg)`

        if (s.progress >= 1) {
          s.inFlight = false
          s.cooldown = COOLDOWN_DURATION
          s.boostVel = 0
          setBoosting(false)
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const handleBoost = () => {
    const s = stateRef.current
    if (!s.inFlight) return
    s.boostVel = Math.min(5.2, s.boostVel + 2.8)
    setBoosting(true)
    setBurstKey((prev) => prev + 1)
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
