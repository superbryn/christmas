import type { Submission } from '../types/submission'

export function hashString(input: string): number {
  let hash = 2166136261
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return Math.abs(hash)
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a += 0x6d2b79f5
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function getCardTransforms(
  submission: Submission,
  repinSeed: number,
): {
  rotation: number
  offsetX: number
  offsetY: number
  tapeAngle: number
  zIndex: number
  captionTilt: number
  frostShift: number
} {
  const baseSeed = hashString(submission.id)
  const rng = mulberry32(baseSeed + repinSeed * 7919)

  const rotationJitter = repinSeed === 0 ? 0 : (rng() - 0.5) * 4.2
  const rawRotation = submission.rotation + rotationJitter
  const rotation = Math.max(-6.2, Math.min(6.2, Number(rawRotation.toFixed(2))))

  const baseOffsetX = submission.offsetX ?? (rng() - 0.5) * 16
  const baseOffsetY = submission.offsetY ?? (rng() - 0.5) * 24
  const offsetX = repinSeed === 0 ? baseOffsetX : Number((baseOffsetX + (rng() - 0.5) * 14).toFixed(1))
  const offsetY = repinSeed === 0 ? baseOffsetY : Number((baseOffsetY + (rng() - 0.5) * 18).toFixed(1))

  const tapeAngle = Number(((rng() - 0.5) * 12).toFixed(2))
  const zIndex = 2 + Math.floor(rng() * 14)
  const captionTilt = Number(((rng() - 0.5) * 1.4).toFixed(2))
  const frostShift = Math.floor(rng() * 3)

  return { rotation, offsetX, offsetY, tapeAngle, zIndex, captionTilt, frostShift }
}

export function shuffleSubmissions(items: Submission[], seed: number): Submission[] {
  if (seed === 0) return items
  const rng = mulberry32(seed * 2654435761)
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
