import type { CSSProperties } from 'react'
import type { PinColor, PinType } from '../types/submission'

interface PinHardwareProps {
  pinType: PinType
  pinColor: PinColor
  tapeAngle?: number
  className?: string
}

const PIN_SHADES: Record<PinColor, { highlight: string; mid: string; deep: string }> = {
  '#c9332b': { highlight: '#f28c84', mid: '#c9332b', deep: '#6c1410' },
  '#26613e': { highlight: '#6cc08c', mid: '#26613e', deep: '#10311d' },
  '#f0c46c': { highlight: '#fff4c7', mid: '#f0c46c', deep: '#8a6421' },
  '#e8e4dc': { highlight: '#ffffff', mid: '#e8e4dc', deep: '#847f77' },
}

export function PinHardware({
  pinType,
  pinColor,
  tapeAngle = -3,
  className = '',
}: PinHardwareProps) {
  if (pinType === 'tape') {
    const style = {
      '--tape-angle': `${tapeAngle}deg`,
    } as CSSProperties

    return <span className={`masking-tape ${className}`} style={style} aria-hidden="true" />
  }

  const shades = PIN_SHADES[pinColor]
  const style = {
    '--pin-highlight': shades.highlight,
    '--pin-mid': shades.mid,
    '--pin-deep': shades.deep,
  } as CSSProperties

  return (
    <span className={`pushpin ${className}`} style={style} aria-hidden="true">
      <span className="pushpin__shadow" />
      <span className="pushpin__needle" />
      <span className="pushpin__collar" />
      <span className="pushpin__head" />
    </span>
  )
}
