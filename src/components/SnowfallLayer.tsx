import { useEffect, useRef } from 'react'

interface Snowflake {
  x: number
  y: number
  r: number
  speed: number
  drift: number
  phase: number
  spin: number
  spinSpeed: number
  opacity: number
  layer: 0 | 1 | 2 | 3 // 0: far dust, 1: mid flake, 2: 6-point crystal, 3: bokeh
}

interface SnowfallLayerProps {
  gustKey: number
}

function drawCrystal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  angle: number,
) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.strokeStyle = 'rgba(242, 250, 255, 0.92)'
  ctx.lineWidth = Math.max(0.75, r * 0.16)
  ctx.lineCap = 'round'
  for (let i = 0; i < 3; i += 1) {
    ctx.rotate(Math.PI / 3)
    ctx.beginPath()
    ctx.moveTo(-r, 0)
    ctx.lineTo(r, 0)
    ctx.stroke()
    // tiny crystal barbs
    const b = r * 0.42
    ctx.beginPath()
    ctx.moveTo(r * 0.56, 0)
    ctx.lineTo(r * 0.56 + b * 0.55, -b * 0.55)
    ctx.moveTo(r * 0.56, 0)
    ctx.lineTo(r * 0.56 + b * 0.55, b * 0.55)
    ctx.moveTo(-r * 0.56, 0)
    ctx.lineTo(-r * 0.56 - b * 0.55, -b * 0.55)
    ctx.moveTo(-r * 0.56, 0)
    ctx.lineTo(-r * 0.56 - b * 0.55, b * 0.55)
    ctx.stroke()
  }
  ctx.restore()
}

export function SnowfallLayer({ gustKey }: SnowfallLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const gustRef = useRef(0)
  const windTargetRef = useRef(0)
  const windCurrentRef = useRef(0)

  useEffect(() => {
    if (gustKey > 0) {
      gustRef.current = 1
    }
  }, [gustKey])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    let width = 0
    let height = 0
    let flakes: Snowflake[] = []

    const createFlakes = () => {
      const maxCount = width < 640 ? 95 : 185
      const minCount = width < 640 ? 55 : 85
      const targetCount = Math.min(maxCount, Math.max(minCount, Math.round((width * height) / 7600)))
      flakes = Array.from({ length: targetCount }, () => {
        const pick = Math.random()
        const layer: 0 | 1 | 2 | 3 =
          pick < 0.42 ? 0 : pick < 0.78 ? 1 : pick < 0.91 ? 2 : 3
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r:
            layer === 0
              ? 0.8 + Math.random() * 1.1
              : layer === 1
                ? 1.5 + Math.random() * 1.7
                : layer === 2
                  ? 3.8 + Math.random() * 3.2
                  : 5.5 + Math.random() * 6.5,
          speed:
            layer === 0
              ? 12 + Math.random() * 12
              : layer === 1
                ? 26 + Math.random() * 20
                : layer === 2
                  ? 34 + Math.random() * 22
                  : 52 + Math.random() * 28,
          drift:
            layer === 0
              ? 8 + Math.random() * 8
              : layer === 1
                ? 15 + Math.random() * 14
                : layer === 2
                  ? 22 + Math.random() * 16
                  : 28 + Math.random() * 18,
          phase: Math.random() * Math.PI * 2,
          spin: Math.random() * Math.PI * 2,
          spinSpeed: (Math.random() - 0.5) * 0.85,
          opacity:
            layer === 0
              ? 0.22 + Math.random() * 0.24
              : layer === 1
                ? 0.42 + Math.random() * 0.34
                : layer === 2
                  ? 0.46 + Math.random() * 0.32
                  : 0.14 + Math.random() * 0.16,
          layer,
        }
      })
    }

    const resize = () => {
      const nextWidth = window.innerWidth
      const nextHeight = window.innerHeight
      // Mobile browsers fire resize when the address bar collapses/expands on scroll;
      // avoid resetting flake positions for small height-only shifts.
      const shouldRegenerate =
        flakes.length === 0 ||
        Math.abs(nextWidth - width) > 2 ||
        Math.abs(nextHeight - height) > 160

      width = nextWidth
      height = nextHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (shouldRegenerate) {
        createFlakes()
      }
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (!width) return
      // Gentle pointer-induced breeze between -1 and +1
      windTargetRef.current = (e.clientX / width - 0.5) * 2
    }

    const draw = (timeSec: number, dt: number, advance: boolean) => {
      ctx.clearRect(0, 0, width, height)

      const gust = gustRef.current
      if (gust > 0.001) {
        gustRef.current *= Math.pow(0.28, dt)
      } else {
        gustRef.current = 0
      }

      windCurrentRef.current += (windTargetRef.current - windCurrentRef.current) * Math.min(1, dt * 1.4)
      const naturalBreeze = Math.sin(timeSec * 0.22) * 18 + Math.sin(timeSec * 0.53) * 8
      const baseWind = naturalBreeze + windCurrentRef.current * 24

      for (const f of flakes) {
        if (advance) {
          const depthMul = f.layer === 0 ? 0.55 : f.layer === 1 ? 1.0 : f.layer === 2 ? 1.25 : 1.65
          f.y += f.speed * dt * (1 + gust * 0.85)
          f.x +=
            (Math.sin(timeSec * 0.65 + f.phase) * f.drift +
              baseWind * depthMul +
              gust * 140 * depthMul) *
            dt
          f.spin += f.spinSpeed * dt

          const pad = 24
          if (f.y > height + pad) {
            f.y = -pad
            f.x = Math.random() * width
          }
          if (f.x > width + pad) f.x = -pad + 2
          if (f.x < -pad) f.x = width + pad - 2
        }

        ctx.globalAlpha = f.opacity
        if (f.layer === 2) {
          drawCrystal(ctx, f.x, f.y, f.r, f.spin)
        } else if (f.layer === 3) {
          const g = ctx.createRadialGradient(f.x, f.y, 0.4, f.x, f.y, f.r)
          g.addColorStop(0, 'rgba(244, 250, 255, 0.9)')
          g.addColorStop(0.55, 'rgba(206, 228, 250, 0.36)')
          g.addColorStop(1, 'rgba(206, 228, 250, 0)')
          ctx.fillStyle = g
          ctx.beginPath()
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
          ctx.fill()
        } else if (f.layer === 1) {
          const g = ctx.createRadialGradient(f.x, f.y, 0.2, f.x, f.y, f.r * 1.45)
          g.addColorStop(0, 'rgba(255, 255, 255, 0.96)')
          g.addColorStop(0.6, 'rgba(222, 238, 255, 0.52)')
          g.addColorStop(1, 'rgba(222, 238, 255, 0)')
          ctx.fillStyle = g
          ctx.beginPath()
          ctx.arc(f.x, f.y, f.r * 1.45, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.fillStyle = '#e8f3ff'
          ctx.beginPath()
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })
    if (!reduceMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
    }

    if (reduceMotion) {
      draw(0, 0, false)
      return () => {
        window.removeEventListener('resize', resize)
      }
    }

    let rafId = 0
    let lastTime = performance.now()
    const loop = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now
      draw(now / 1000, dt, true)
      rafId = requestAnimationFrame(loop)
    }
    rafId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="snowfall-layer" aria-hidden="true" />
}
