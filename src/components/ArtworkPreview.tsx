import type { Submission } from '../types/submission'
import { hashString } from '../utils/board'
import { getAuthorThumbnail } from '../utils/thumbnails'
import {
  AsciiSleighArt,
  AuroraReindeerArt,
  GlassBaubleArt,
  KineticBellsArt,
  NeonPineArt,
  VoronoiSnowflakeArt,
} from './artworks/CanvasArtworks'
import { CssFireplaceArt, PolaroidSnowglobeArt } from './artworks/CssArtworks'
import {
  GingerbreadCircuitArt,
  PaperCutVillageArt,
  ProceduralFallbackArt,
  RisographSantaArt,
  StainedGlassStarArt,
} from './artworks/SvgArtworks'

interface ArtworkPreviewProps {
  submission: Submission
  expanded?: boolean
  active?: boolean
  fallbackIndex?: number
}

export function ArtworkPreview({
  submission,
  expanded = false,
  active = false,
  fallbackIndex,
}: ArtworkPreviewProps) {
  // Priority: explicit imageUrl -> matching file in src/assets/thumbnails/<Author Name>.<ext> -> fallback art
  const resolvedImage = submission.imageUrl || getAuthorThumbnail(submission.author)
  if (resolvedImage) {
    return (
      <img
        src={resolvedImage}
        alt={`Screenshot of ${submission.title} by ${submission.author}`}
        className="artwork-img"
        style={{
          objectFit: submission.imageFit ?? 'cover',
          objectPosition: submission.imagePosition ?? 'center',
          backgroundColor: submission.imageBg,
        }}
        loading={expanded ? 'eager' : 'lazy'}
        decoding="async"
      />
    )
  }

  // Deterministic varied festive cover art until Formbricks private screenshots are exported locally
  const variant = (fallbackIndex !== undefined ? fallbackIndex : hashString(submission.id)) % 12
  switch (variant) {
    case 0:
      return <AsciiSleighArt expanded={expanded} active={active} />
    case 1:
      return <GlassBaubleArt expanded={expanded} active={active} />
    case 2:
      return <PaperCutVillageArt />
    case 3:
      return <CssFireplaceArt />
    case 4:
      return <VoronoiSnowflakeArt expanded={expanded} active={active} />
    case 5:
      return <NeonPineArt expanded={expanded} active={active} />
    case 6:
      return <RisographSantaArt />
    case 7:
      return <KineticBellsArt expanded={expanded} active={active} />
    case 8:
      return <StainedGlassStarArt />
    case 9:
      return <PolaroidSnowglobeArt />
    case 10:
      return <AuroraReindeerArt expanded={expanded} active={active} />
    case 11:
      return <GingerbreadCircuitArt />
    default:
      return <ProceduralFallbackArt seedKey={submission.id} title={submission.title} />
  }
}
