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

function makeSprite(size: number, drawFn: (ctx: CanvasRenderingContext2D, half: number) => void) {
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const ctx = c.getContext('2d')
  if (ctx) drawFn(ctx, size / 2)
  return c
}

function buildSprites() {
  const dust = makeSprite(16, (ctx, half) => {
    ctx.fillStyle = '#e8f3ff'
    ctx.beginPath()
    ctx.arc(half, half, half * 0.65, 0, Math.PI * 2)
    ctx.fill()
  })

  const softFlake = makeSprite(32, (ctx, half) => {
    const g = ctx.createRadialGradient(half, half, 0.5, half, half, half)
    g.addColorStop(0, 'rgba(255, 255, 255, 0.98)')
    g.addColorStop(0.45, 'rgba(226, 240, 255, 0.58)')
    g.addColorStop(1, 'rgba(226, 240, 255, 0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(half, half, half, 0, Math.PI * 2)
    ctx.fill()
  })

  const bokeh = makeSprite(48, (ctx, half) => {
    const g = ctx.createRadialGradient(half, half, 1, half, half, half)
    g.addColorStop(0, 'rgba(244, 250, 255, 0.9)')
    g.addColorStop(0.55, 'rgba(206, 228, 250, 0.34)')
    g.addColorStop(1, 'rgba(206, 228, 250, 0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(half, half, half, 0, Math.PI * 2)
    ctx.fill()
  })

  const crystal = makeSprite(48, (ctx, half) => {
    const r = half * 0.82
    ctx.translate(half, half)
    ctx.strokeStyle = 'rgba(242, 250, 255, 0.95)'
    ctx.lineWidth = 2.4
    ctx.lineCap = 'round'
    for (let i = 0; i < 3; i += 1) {
      ctx.rotate(Math.PI / 3)
      ctx.beginPath()
      ctx.moveTo(-r, 0)
      ctx.lineTo(r, 0)
      ctx.stroke()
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
  })

  return [dust, softFlake, crystal, bokeh] as const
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

    // On mobile phones, skip the 60fps Canvas2D loop entirely — WorkshopHero renders
    // a zero-JS pure-CSS GPU-composited snowfall inside the hero with zero jitter.
    const isMobileViewport = window.matchMedia?.('(max-width: 780px)').matches ?? false
    if (isMobileViewport) {
      canvas.style.display = 'none'
      return
    }

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    const finePointer = window.matchMedia?.('(pointer: fine)').matches ?? false
    const sprites = buildSprites()
    let width = 0
    let height = 0
    let flakes: Snowflake[] = []

    const createFlakes = () => {
      const targetCount = Math.min(96, Math.max(54, Math.round((width * height) / 10800)))
      flakes = Array.from({ length: targetCount }, () => {
        const pick = Math.random()
        const layer: 0 | 1 | 2 | 3 =
          pick < 0.44 ? 0 : pick < 0.8 ? 1 : pick < 0.92 ? 2 : 3
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r:
            layer === 0
              ? 1.0 + Math.random() * 1.1
              : layer === 1
                ? 2.2 + Math.random() * 2.2
                : layer === 2
                  ? 4.2 + Math.random() * 3.0
                  : 6.0 + Math.random() * 6.5,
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
              ? 0.24 + Math.random() * 0.24
              : layer === 1
                ? 0.46 + Math.random() * 0.34
                : layer === 2
                  ? 0.5 + Math.random() * 0.3
                  : 0.16 + Math.random() * 0.16,
          layer,
        }
      })
    }

    const resize = () => {
      const parent = canvas.parentElement
      const nextWidth = parent?.clientWidth || window.innerWidth
      const nextHeight = parent?.clientHeight || window.innerHeight
      // Only resize the backing bitmap when dimensions meaningfully change
      const shouldResize =
        flakes.length === 0 ||
        Math.abs(nextWidth - width) > 2 ||
        Math.abs(nextHeight - height) > 120

      if (!shouldResize) return

      width = nextWidth
      height = nextHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      createFlakes()
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (!width || e.pointerType !== 'mouse') return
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

        const sprite = sprites[f.layer]
        const size = f.r * 2
        ctx.globalAlpha = f.opacity
        if (f.layer === 2) {
          ctx.save()
          ctx.translate(f.x, f.y)
          ctx.rotate(f.spin)
          ctx.drawImage(sprite, -f.r, -f.r, size, size)
          ctx.restore()
        } else {
          ctx.drawImage(sprite, f.x - f.r, f.y - f.r, size, size)
        }
      }
      ctx.globalAlpha = 1
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })
    if (!reduceMotion && finePointer) {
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
    let inView = true
    let tabHidden = document.hidden

    const syncRunning = () => {
      const shouldRun = inView && !tabHidden
      if (!shouldRun && rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
      } else if (shouldRun && !rafId) {
        lastTime = performance.now()
        rafId = requestAnimationFrame(loop)
      }
    }

    const loop = (now: number) => {
      if (!inView || tabHidden) {
        rafId = 0
        return
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now
      draw(now / 1000, dt, true)
      rafId = requestAnimationFrame(loop)
    }

    const handleVisibility = () => {
      tabHidden = document.hidden
      syncRunning()
    }

    // Automatically stop Canvas2D loop the moment the hero scrolls off-screen
    const observer =
      typeof IntersectionObserver !== 'undefined' && canvas.parentElement
        ? new IntersectionObserver(
            (entries) => {
              inView = entries[0]?.isIntersecting ?? true
              syncRunning()
            },
            { threshold: 0 },
          )
        : null

    if (observer && canvas.parentElement) {
      observer.observe(canvas.parentElement)
    }

    document.addEventListener('visibilitychange', handleVisibility)
    rafId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafId)
      observer?.disconnect()
      document.removeEventListener('visibilitychange', handleVisibility)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="snowfall-layer" aria-hidden="true" />
}
