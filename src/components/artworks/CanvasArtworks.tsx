import { useEffect, useRef } from 'react'
import { mulberry32 } from '../../utils/board'

interface CanvasProps {
  expanded?: boolean
  active?: boolean
}

function useCanvasLoop(
  draw: (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    t: number,
    pointer: { x: number; y: number; pulse: number },
  ) => void,
  active: boolean,
  expanded: boolean,
) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const pointerRef = useRef({ x: 0.5, y: 0.5, pulse: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    const size = expanded ? 520 : 320
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = size * dpr
    canvas.height = size * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    let visible = true
    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              visible = entries.some((entry) => entry.isIntersecting)
            },
            { threshold: 0.05 },
          )
        : null
    observer?.observe(canvas)

    let rafId = 0
    let start = performance.now()
    const baseOffset = Math.random() * 10

    const renderFrame = (now: number) => {
      const elapsed = (now - start) / 1000 + baseOffset
      pointerRef.current.pulse *= 0.94
      if (visible) {
        draw(ctx, size, size, elapsed, pointerRef.current)
      }
      if (!reduceMotion && (active || expanded)) {
        rafId = requestAnimationFrame(renderFrame)
      }
    }

    draw(ctx, size, size, baseOffset + 1.2, pointerRef.current)
    if (!reduceMotion && (active || expanded)) {
      start = performance.now()
      rafId = requestAnimationFrame(renderFrame)
    }

    return () => {
      cancelAnimationFrame(rafId)
      observer?.disconnect()
    }
  }, [draw, active, expanded])

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    pointerRef.current.x = (e.clientX - rect.left) / rect.width
    pointerRef.current.y = (e.clientY - rect.top) / rect.height
  }

  const handleClick = () => {
    pointerRef.current.pulse = 1
  }

  return { canvasRef, handlePointerMove, handleClick }
}

const drawAsciiSleigh = (
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) => {
  const grad = ctx.createLinearGradient(0, 0, 0, h)
  grad.addColorStop(0, '#071c16')
  grad.addColorStop(0.65, '#0d2e22')
  grad.addColorStop(1, '#1a2721')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, w, h)

  // Subtle CRT scanlines
  ctx.fillStyle = 'rgba(0,0,0,0.22)'
  for (let y = 0; y < h; y += 4) {
    ctx.fillRect(0, y, w, 1.5)
  }

  // Moon made of monospace glow
  const mx = w * 0.78
  const my = h * 0.24
  const moonGlow = ctx.createRadialGradient(mx, my, 4, mx, my, w * 0.22)
  moonGlow.addColorStop(0, 'rgba(255, 224, 130, 0.95)')
  moonGlow.addColorStop(0.35, 'rgba(255, 198, 92, 0.35)')
  moonGlow.addColorStop(1, 'rgba(255, 198, 92, 0)')
  ctx.fillStyle = moonGlow
  ctx.beginPath()
  ctx.arc(mx, my, w * 0.22, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#ffe9a6'
  ctx.font = `bold ${Math.round(w * 0.04)}px "IBM Plex Mono", monospace`
  ctx.textAlign = 'center'
  ctx.fillText('@@@', mx, my - w * 0.025)
  ctx.fillText('@@@@@', mx, my + w * 0.01)
  ctx.fillText('@@@', mx, my + w * 0.045)

  // Drifting ASCII snow
  const rng = mulberry32(404127)
  ctx.textAlign = 'left'
  ctx.font = `${Math.round(w * 0.036)}px "IBM Plex Mono", monospace`
  const glyphs = ['*', '+', '.', '·', 'o']
  for (let i = 0; i < 42; i += 1) {
    const sx = (rng() * w + Math.sin(t * 0.9 + i) * 14 + w) % w
    const sy = (rng() * h + t * (16 + rng() * 24)) % h
    const alpha = 0.35 + rng() * 0.55
    ctx.fillStyle = i % 7 === 0 ? `rgba(255, 210, 125, ${alpha})` : `rgba(138, 255, 196, ${alpha})`
    ctx.fillText(glyphs[i % glyphs.length], sx, sy)
  }

  // Gliding ASCII sleigh + reindeer
  const sleighX = ((t * 48) % (w + 180)) - 140
  const sleighY = h * 0.41 + Math.sin(t * 2.4) * (h * 0.03)
  ctx.fillStyle = '#ff6b57'
  ctx.font = `bold ${Math.round(w * 0.042)}px "IBM Plex Mono", monospace`
  ctx.fillText('[*]__', sleighX, sleighY)
  ctx.fillStyle = '#ffe29a'
  ctx.fillText('\\___/~~~*', sleighX - w * 0.015, sleighY + w * 0.045)
  ctx.fillStyle = '#6dffb3'
  ctx.fillText('>=< >=<', sleighX + w * 0.16, sleighY + w * 0.015)

  // Snowy terminal prompt rooftops
  const roofs = [0.76, 0.68, 0.72, 0.64, 0.75, 0.7]
  const rw = w / roofs.length
  roofs.forEach((ryRatio, idx) => {
    const rx = idx * rw
    const ry = h * ryRatio
    ctx.fillStyle = '#091512'
    ctx.fillRect(rx, ry, rw + 1, h - ry)
    ctx.fillStyle = '#c8f7df'
    ctx.fillRect(rx, ry, rw + 1, 5)
    // Glowing amber windows
    for (let wy = ry + 18; wy < h - 22; wy += 24) {
      for (let wx = rx + 10; wx < rx + rw - 12; wx += 18) {
        if ((idx + Math.floor(wx + wy)) % 3 !== 0) {
          ctx.fillStyle = '#ffb84d'
          ctx.fillRect(wx, wy, 9, 12)
        }
      }
    }
  })

  // Bottom prompt
  ctx.fillStyle = '#071410'
  ctx.fillRect(0, h - w * 0.09, w, w * 0.09)
  ctx.fillStyle = '#5ef2a5'
  ctx.font = `600 ${Math.round(w * 0.036)}px "IBM Plex Mono", monospace`
  ctx.fillText('> ssh santa@127.0.0.1 _', w * 0.045, h - w * 0.032)
}

const drawGlassBauble = (
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  pointer: { x: number; y: number; pulse: number },
) => {
  const bg = ctx.createRadialGradient(w * 0.3, h * 0.2, w * 0.05, w * 0.5, h * 0.5, w * 0.85)
  bg.addColorStop(0, '#2e2152')
  bg.addColorStop(0.55, '#13162b')
  bg.addColorStop(1, '#090b16')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  // Bokeh lights in background
  const rng = mulberry32(99123)
  for (let i = 0; i < 18; i += 1) {
    const bx = rng() * w
    const by = rng() * h
    const br = (0.04 + rng() * 0.09) * w
    const pulse = 0.25 + 0.18 * Math.sin(t * 1.4 + i)
    const color = i % 3 === 0 ? `rgba(255,212,115,${pulse})` : i % 3 === 1 ? `rgba(255,95,88,${pulse * 0.85})` : `rgba(110,235,190,${pulse * 0.7})`
    const bGrad = ctx.createRadialGradient(bx, by, 1, bx, by, br)
    bGrad.addColorStop(0, color)
    bGrad.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = bGrad
    ctx.beginPath()
    ctx.arc(bx, by, br, 0, Math.PI * 2)
    ctx.fill()
  }

  const cx = w * 0.5 + (pointer.x - 0.5) * 18
  const cy = h * 0.54 + Math.sin(t * 1.2) * 5 + (pointer.y - 0.5) * 14
  const r = w * (0.29 + pointer.pulse * 0.02)

  // Hanger string
  ctx.strokeStyle = 'rgba(245,210,120,0.8)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(w * 0.5, 0)
  ctx.lineTo(cx, cy - r - w * 0.06)
  ctx.stroke()

  // Gold cap
  ctx.fillStyle = '#e6b800'
  ctx.fillRect(cx - r * 0.2, cy - r - r * 0.16, r * 0.4, r * 0.2)
  ctx.fillStyle = '#fff0a8'
  ctx.fillRect(cx - r * 0.12, cy - r - r * 0.16, r * 0.1, r * 0.2)

  // Sphere body
  const lightX = cx - r * 0.35 + (pointer.x - 0.5) * 28
  const lightY = cy - r * 0.35 + (pointer.y - 0.5) * 28
  const sphere = ctx.createRadialGradient(lightX, lightY, r * 0.08, cx, cy, r)
  sphere.addColorStop(0, '#ff8e7a')
  sphere.addColorStop(0.28, '#e63329')
  sphere.addColorStop(0.7, '#8f0f1f')
  sphere.addColorStop(1, '#2f0511')
  ctx.fillStyle = sphere
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.fill()

  // Cracked gold caustic ribbon inside ornament
  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, r - 2, 0, Math.PI * 2)
  ctx.clip()

  ctx.strokeStyle = 'rgba(255, 224, 130, 0.72)'
  ctx.lineWidth = w * 0.012
  ctx.beginPath()
  for (let i = -r; i <= r; i += 8) {
    const yy = cy + Math.sin(i * 0.045 + t * 1.1) * r * 0.22 + i * 0.18
    if (i === -r) ctx.moveTo(cx + i, yy)
    else ctx.lineTo(cx + i, yy)
  }
  ctx.stroke()

  // Warm rim reflection
  const rim = ctx.createRadialGradient(cx + r * 0.45, cy + r * 0.45, 2, cx + r * 0.45, cy + r * 0.45, r * 0.65)
  rim.addColorStop(0, 'rgba(255, 210, 120, 0.48)')
  rim.addColorStop(1, 'rgba(255, 210, 120, 0)')
  ctx.fillStyle = rim
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.fill()

  // Gloss window reflection
  ctx.fillStyle = 'rgba(255,255,255,0.72)'
  ctx.beginPath()
  ctx.ellipse(cx - r * 0.36, cy - r * 0.34, r * 0.17, r * 0.28, -0.55, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = 'rgba(255,255,255,0.45)'
  ctx.beginPath()
  ctx.ellipse(cx - r * 0.18, cy - r * 0.56, r * 0.07, r * 0.09, -0.4, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  // Crisp gold halo ring
  ctx.strokeStyle = 'rgba(255, 224, 150, 0.32)'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.arc(cx, cy, r + 4, 0, Math.PI * 2)
  ctx.stroke()
}

const drawVoronoiSnowflake = (
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  pointer: { x: number; y: number; pulse: number },
) => {
  const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.06, w * 0.5, h * 0.5, w * 0.72)
  bg.addColorStop(0, '#144c7a')
  bg.addColorStop(0.55, '#0b2444')
  bg.addColorStop(1, '#051024')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  const cx = w * 0.5
  const cy = h * 0.5
  const maxR = w * (0.37 + pointer.pulse * 0.04)

  // Glowing frost rings
  ctx.strokeStyle = 'rgba(130, 220, 255, 0.22)'
  ctx.lineWidth = 1.2
  for (let i = 1; i <= 3; i += 1) {
    ctx.beginPath()
    ctx.arc(cx, cy, (maxR * i) / 3, 0, Math.PI * 2)
    ctx.stroke()
  }

  ctx.save()
  ctx.translate(cx, cy)
  ctx.rotate(t * 0.12 + (pointer.x - 0.5) * 0.6)

  for (let arm = 0; arm < 6; arm += 1) {
    ctx.save()
    ctx.rotate((arm * Math.PI) / 3)

    // Main branch
    ctx.strokeStyle = '#e8f9ff'
    ctx.lineWidth = Math.max(2, w * 0.012)
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(0, -maxR)
    ctx.stroke()

    // Voronoi crystal facet diamonds
    ctx.fillStyle = 'rgba(110, 220, 255, 0.28)'
    ctx.strokeStyle = '#80e5ff'
    ctx.lineWidth = 1.5
    const nodes = [0.28, 0.54, 0.76]
    nodes.forEach((n, idx) => {
      const y = -maxR * n
      const spread = maxR * (0.28 - idx * 0.055)
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(-spread, y - spread * 0.62)
      ctx.moveTo(0, y)
      ctx.lineTo(spread, y - spread * 0.62)
      ctx.stroke()

      ctx.beginPath()
      ctx.moveTo(0, y + 10)
      ctx.lineTo(-spread * 0.36, y - 6)
      ctx.lineTo(0, y - 22)
      ctx.lineTo(spread * 0.36, y - 6)
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
    })

    // Bright tip star
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.arc(0, -maxR, w * 0.014, 0, Math.PI * 2)
    ctx.fill()

    ctx.restore()
  }

  // Center crystal core
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  for (let i = 0; i < 6; i += 1) {
    const a = (i * Math.PI) / 3
    const rr = w * 0.055
    if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr)
    else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr)
  }
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

const drawNeonPine = (
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) => {
  ctx.fillStyle = '#070b12'
  ctx.fillRect(0, 0, w, h)

  // Perspective outrun grid floor
  ctx.save()
  ctx.strokeStyle = 'rgba(46, 204, 113, 0.3)'
  ctx.lineWidth = 1
  const horizon = h * 0.72
  for (let i = -6; i <= 6; i += 1) {
    ctx.beginPath()
    ctx.moveTo(w * 0.5 + i * w * 0.04, horizon)
    ctx.lineTo(w * 0.5 + i * w * 0.22, h)
    ctx.stroke()
  }
  for (let y = horizon; y < h; y += (y - horizon + 12) * 0.28) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(w, y)
    ctx.stroke()
  }
  ctx.restore()

  // Spiral 3D wireframe pine
  const cx = w * 0.5
  const topY = h * 0.16
  const baseY = h * 0.78
  const turns = 7
  const points = 120

  // Soft green aura behind tree
  const aura = ctx.createRadialGradient(cx, h * 0.48, 8, cx, h * 0.48, w * 0.36)
  aura.addColorStop(0, 'rgba(38, 255, 140, 0.35)')
  aura.addColorStop(1, 'rgba(38, 255, 140, 0)')
  ctx.fillStyle = aura
  ctx.beginPath()
  ctx.arc(cx, h * 0.48, w * 0.36, 0, Math.PI * 2)
  ctx.fill()

  ctx.strokeStyle = '#33ff99'
  ctx.lineWidth = 2.2
  ctx.beginPath()
  for (let i = 0; i <= points; i += 1) {
    const p = i / points
    const angle = p * Math.PI * 2 * turns + t * 1.15
    const radius = p * w * 0.28
    const px = cx + Math.cos(angle) * radius
    const py = topY + p * (baseY - topY) + Math.sin(angle) * radius * 0.16
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.stroke()

  // Orbiting crimson & gold baubles along spiral
  for (let i = 10; i < points; i += 11) {
    const p = i / points
    const angle = p * Math.PI * 2 * turns + t * 1.15
    const radius = p * w * 0.28
    const depth = Math.sin(angle)
    const px = cx + Math.cos(angle) * radius
    const py = topY + p * (baseY - topY) + depth * radius * 0.16
    const size = w * (0.013 + (depth + 1) * 0.008)
    ctx.fillStyle = i % 22 === 10 ? '#ff4757' : '#ffd32a'
    ctx.beginPath()
    ctx.arc(px, py, size, 0, Math.PI * 2)
    ctx.fill()
  }

  // Star at apex
  ctx.fillStyle = '#ffe066'
  ctx.beginPath()
  ctx.arc(cx, topY - 4, w * 0.036, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.arc(cx, topY - 4, w * 0.018, 0, Math.PI * 2)
  ctx.fill()
}

const drawKineticBells = (
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  pointer: { x: number; y: number; pulse: number },
) => {
  const bg = ctx.createLinearGradient(0, 0, 0, h)
  bg.addColorStop(0, '#3a1130')
  bg.addColorStop(1, '#18091b')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  // Brass top bar
  ctx.strokeStyle = '#f2c94c'
  ctx.lineWidth = w * 0.022
  ctx.beginPath()
  ctx.moveTo(w * 0.1, h * 0.16)
  ctx.lineTo(w * 0.9, h * 0.16)
  ctx.stroke()

  const count = 5
  for (let i = 0; i < count; i += 1) {
    const px = w * (0.2 + (i / (count - 1)) * 0.6)
    const py = h * 0.16
    const len = h * (0.34 + i * 0.068)
    const freq = 1.6 + i * 0.25 + pointer.pulse * 0.8
    const angle = Math.sin(t * freq + i * 0.5) * 0.42
    const bx = px + Math.sin(angle) * len
    const by = py + Math.cos(angle) * len

    // Swing arc glow
    ctx.strokeStyle = 'rgba(255, 214, 102, 0.2)'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.arc(px, py, len, Math.PI * 0.5 - 0.45, Math.PI * 0.5 + 0.45)
    ctx.stroke()

    // String
    ctx.strokeStyle = 'rgba(255, 232, 168, 0.65)'
    ctx.lineWidth = 1.6
    ctx.beginPath()
    ctx.moveTo(px, py)
    ctx.lineTo(bx, by)
    ctx.stroke()

    // Ripple ring when near center
    if (Math.abs(angle) < 0.12) {
      ctx.strokeStyle = 'rgba(255, 198, 92, 0.55)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(bx, by, w * 0.09, 0, Math.PI * 2)
      ctx.stroke()
    }

    // Golden bell silhouette
    ctx.save()
    ctx.translate(bx, by)
    ctx.rotate(-angle)
    ctx.fillStyle = i % 2 === 0 ? '#f2c94c' : '#ff9f43'
    ctx.beginPath()
    ctx.arc(0, 0, w * 0.044, Math.PI, 0)
    ctx.lineTo(w * 0.062, w * 0.065)
    ctx.lineTo(-w * 0.062, w * 0.065)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#fff4c2'
    ctx.beginPath()
    ctx.arc(-w * 0.015, w * 0.01, w * 0.014, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#d93829'
    ctx.beginPath()
    ctx.arc(0, -w * 0.048, w * 0.016, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }
}

const drawAuroraReindeer = (
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) => {
  const sky = ctx.createLinearGradient(0, 0, 0, h)
  sky.addColorStop(0, '#041224')
  sky.addColorStop(0.65, '#0b2b3d')
  sky.addColorStop(1, '#122938')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, w, h)

  // Stars
  const rng = mulberry32(77331)
  for (let i = 0; i < 48; i += 1) {
    const sx = rng() * w
    const sy = rng() * h * 0.65
    const r = 0.8 + rng() * 1.6
    ctx.fillStyle = `rgba(255,255,255,${0.4 + 0.5 * Math.sin(t * 2 + i)})`
    ctx.beginPath()
    ctx.arc(sx, sy, r, 0, Math.PI * 2)
    ctx.fill()
  }

  // Flowing aurora ribbons
  const bands = [
    { color: 'rgba(46, 255, 174, 0.55)', y: 0.28, amp: 24, freq: 0.015, speed: 0.8 },
    { color: 'rgba(56, 217, 255, 0.42)', y: 0.36, amp: 20, freq: 0.018, speed: -0.6 },
    { color: 'rgba(218, 92, 255, 0.34)', y: 0.23, amp: 28, freq: 0.012, speed: 0.5 },
  ]
  bands.forEach((band) => {
    ctx.save()
    const g = ctx.createLinearGradient(0, h * (band.y - 0.14), 0, h * (band.y + 0.22))
    g.addColorStop(0, 'rgba(0,0,0,0)')
    g.addColorStop(0.45, band.color)
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.moveTo(0, h * (band.y + 0.24))
    for (let x = 0; x <= w; x += 10) {
      const y = h * band.y + Math.sin(x * band.freq + t * band.speed) * band.amp
      ctx.lineTo(x, y)
    }
    ctx.lineTo(w, h * (band.y + 0.24))
    ctx.closePath()
    ctx.fill()
    ctx.restore()
  })

  // Snowy horizon & silhouetted ridge
  ctx.fillStyle = '#07141f'
  ctx.beginPath()
  ctx.moveTo(0, h)
  ctx.lineTo(0, h * 0.78)
  ctx.quadraticCurveTo(w * 0.28, h * 0.68, w * 0.55, h * 0.79)
  ctx.quadraticCurveTo(w * 0.82, h * 0.86, w, h * 0.73)
  ctx.lineTo(w, h)
  ctx.closePath()
  ctx.fill()

  // Silhouetted pine trees
  const pines = [0.1, 0.18, 0.82, 0.9]
  pines.forEach((pxr, idx) => {
    const px = w * pxr
    const base = h * (idx < 2 ? 0.78 : 0.79)
    const ph = h * (0.14 + (idx % 2) * 0.06)
    ctx.beginPath()
    ctx.moveTo(px, base - ph)
    ctx.lineTo(px - w * 0.045, base + 12)
    ctx.lineTo(px + w * 0.045, base + 12)
    ctx.closePath()
    ctx.fill()
  })

  // Minimalist reindeer silhouette on ridge
  const rx = w * 0.52
  const ry = h * 0.72
  ctx.fillStyle = '#050d16'
  ctx.beginPath()
  ctx.ellipse(rx, ry, w * 0.065, h * 0.032, -0.1, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = '#050d16'
  ctx.lineWidth = w * 0.014
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(rx - w * 0.04, ry + 4)
  ctx.lineTo(rx - w * 0.055, ry + h * 0.09)
  ctx.moveTo(rx + w * 0.03, ry + 4)
  ctx.lineTo(rx + w * 0.048, ry + h * 0.09)
  ctx.moveTo(rx + w * 0.045, ry - 4)
  ctx.lineTo(rx + w * 0.08, ry - h * 0.08)
  ctx.stroke()
  // Antlers
  ctx.lineWidth = w * 0.008
  ctx.beginPath()
  ctx.moveTo(rx + w * 0.075, ry - h * 0.08)
  ctx.lineTo(rx + w * 0.11, ry - h * 0.15)
  ctx.moveTo(rx + w * 0.09, ry - h * 0.11)
  ctx.lineTo(rx + w * 0.055, ry - h * 0.145)
  ctx.stroke()
}

export function AsciiSleighArt({ expanded = false, active = true }: CanvasProps) {
  const { canvasRef } = useCanvasLoop(drawAsciiSleigh, active, expanded)
  return <canvas ref={canvasRef} className="artwork-canvas" />
}

export function GlassBaubleArt({ expanded = false, active = true }: CanvasProps) {
  const { canvasRef, handlePointerMove, handleClick } = useCanvasLoop(
    drawGlassBauble,
    active,
    expanded,
  )
  return (
    <canvas
      ref={canvasRef}
      className="artwork-canvas"
      onPointerMove={handlePointerMove}
      onClick={handleClick}
    />
  )
}

export function VoronoiSnowflakeArt({ expanded = false, active = true }: CanvasProps) {
  const { canvasRef, handlePointerMove, handleClick } = useCanvasLoop(
    drawVoronoiSnowflake,
    active,
    expanded,
  )
  return (
    <canvas
      ref={canvasRef}
      className="artwork-canvas"
      onPointerMove={handlePointerMove}
      onClick={handleClick}
    />
  )
}

export function NeonPineArt({ expanded = false, active = true }: CanvasProps) {
  const { canvasRef } = useCanvasLoop(drawNeonPine, active, expanded)
  return <canvas ref={canvasRef} className="artwork-canvas" />
}

export function KineticBellsArt({ expanded = false, active = true }: CanvasProps) {
  const { canvasRef, handlePointerMove, handleClick } = useCanvasLoop(
    drawKineticBells,
    active,
    expanded,
  )
  return (
    <canvas
      ref={canvasRef}
      className="artwork-canvas"
      onPointerMove={handlePointerMove}
      onClick={handleClick}
    />
  )
}

export function AuroraReindeerArt({ expanded = false, active = true }: CanvasProps) {
  const { canvasRef } = useCanvasLoop(drawAuroraReindeer, active, expanded)
  return <canvas ref={canvasRef} className="artwork-canvas" />
}
