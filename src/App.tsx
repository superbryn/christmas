import { useEffect, useMemo, useState } from 'react'
import rawSubmissions from './data/submissions.json'
import type { Submission } from './types/submission'
import { shuffleSubmissions } from './utils/board'
import { BasementShelf, DeskLamp } from './components/BasementProps'
import { BoardHeader } from './components/BoardHeader'
import { FairyLights } from './components/FairyLights'
import { PolaroidCard } from './components/PolaroidCard'
import { SnowfallLayer } from './components/SnowfallLayer'
import { SubmissionModal } from './components/SubmissionModal'
import { UndergroundPodium } from './components/UndergroundPodium'
import { WorkshopHero } from './components/WorkshopHero'

const SUBMISSIONS = rawSubmissions as Submission[]
// Order in submissions.json:
// [0] = 1st Place, [1] = 2nd Place, [2..3] = 3rd Place (tie), [4..6] = Honorable Mentions
const WINNERS = SUBMISSIONS.slice(0, 4)
const HONORABLE_MENTIONS = SUBMISSIONS.slice(4, 7)
const BASEMENT_ENTRIES = SUBMISSIONS.slice(7)
const PER_PAGE = 8

export function App() {
  const [repinSeed, setRepinSeed] = useState(0)
  const [page, setPage] = useState(0)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  // Gently fade out outdoor snowfall as the user descends underground
  useEffect(() => {
    const updateSnow = () => {
      const vh = window.innerHeight || 800
      const progress = Math.min(1, Math.max(0, window.scrollY / (vh * 0.92)))
      const opacity = Math.max(0, 1 - progress * 1.15)
      document.documentElement.style.setProperty('--snow-opacity', opacity.toFixed(3))
    }

    updateSnow()
    window.addEventListener('scroll', updateSnow, { passive: true })
    window.addEventListener('resize', updateSnow, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateSnow)
      window.removeEventListener('resize', updateSnow)
    }
  }, [])

  const shuffledBasement = useMemo(
    () => shuffleSubmissions(BASEMENT_ENTRIES, repinSeed),
    [repinSeed],
  )

  // Full list used for modal prev/next navigation (winners, mentions, then basement)
  const navigableSubmissions = useMemo(
    () => [...WINNERS, ...HONORABLE_MENTIONS, ...shuffledBasement],
    [shuffledBasement],
  )

  const pageCount = Math.max(1, Math.ceil(shuffledBasement.length / PER_PAGE))
  const safePage = Math.min(page, pageCount - 1)
  const pageSubmissions = useMemo(
    () => shuffledBasement.slice(safePage * PER_PAGE, safePage * PER_PAGE + PER_PAGE),
    [shuffledBasement, safePage],
  )

  const selectedIndex = useMemo(
    () => navigableSubmissions.findIndex((sub) => sub.id === selectedId),
    [navigableSubmissions, selectedId],
  )

  const selectedSubmission =
    selectedIndex >= 0 ? navigableSubmissions[selectedIndex] : null

  const handleExplore = () => {
    document.getElementById('winners')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handlePrev = () => {
    if (navigableSubmissions.length <= 1 || selectedIndex < 0) return
    const nextIdx =
      (selectedIndex - 1 + navigableSubmissions.length) % navigableSubmissions.length
    setSelectedId(navigableSubmissions[nextIdx].id)
  }

  const handleNext = () => {
    if (navigableSubmissions.length <= 1 || selectedIndex < 0) return
    const nextIdx = (selectedIndex + 1) % navigableSubmissions.length
    setSelectedId(navigableSubmissions[nextIdx].id)
  }

  return (
    <main className="corkboard">
      <div className="corkboard__frame" aria-hidden="true" />
      <div className="corkboard__ambient" aria-hidden="true" />
      <SnowfallLayer gustKey={repinSeed} />
      <FairyLights />

      {/* Layer 1: Above ground — Northern winter night sky & clickable flying sleigh */}
      <WorkshopHero onExplore={handleExplore} />

      {/* Layer 2: Underground — 1st, 2nd, 2x 3rd place & 3 honorable mentions */}
      <div id="winners">
        <UndergroundPodium
          winners={WINNERS}
          mentions={HONORABLE_MENTIONS}
          onSelect={(item) => setSelectedId(item.id)}
        />
      </div>

      {/* Layer 3: The Basement — warm corkboard showcasing everyone else's builds */}
      <section id="showcase" className="basement-room" aria-label="404: Santa Found Basement Showcase">
        <DeskLamp />

        <div className="basement-stage">
          <div className="wood-corkboard">
            <BoardHeader
              onRepin={() => {
                setRepinSeed((prev) => prev + 1)
                setPage(0)
              }}
            />

            <div className="basement-scatter">
              {pageSubmissions.map((submission, index) => (
                <PolaroidCard
                  key={`${submission.id}-${repinSeed}-${safePage}`}
                  submission={submission}
                  repinSeed={repinSeed}
                  onSelect={(item) => setSelectedId(item.id)}
                  index={safePage * PER_PAGE + index}
                />
              ))}
            </div>

            {pageCount > 1 && (
              <nav className="board-pager" aria-label="Showcase board pages">
                <button
                  type="button"
                  className="pager-arrow"
                  onClick={() => setPage((p) => (p - 1 + pageCount) % pageCount)}
                  aria-label="Previous board page"
                >
                  ←
                </button>
                <div className="pager-dots">
                  {Array.from({ length: pageCount }, (_, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`pager-dot ${i === safePage ? 'is-active' : ''}`}
                      onClick={() => setPage(i)}
                      aria-label={`Show board page ${i + 1}`}
                      aria-current={i === safePage ? 'page' : undefined}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="pager-arrow"
                  onClick={() => setPage((p) => (p + 1) % pageCount)}
                  aria-label="Next board page"
                >
                  →
                </button>
              </nav>
            )}
          </div>
        </div>

        <BasementShelf />
      </section>

      <SubmissionModal
        submission={selectedSubmission}
        onClose={() => setSelectedId(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        positionLabel={
          selectedIndex >= 0
            ? `${String(selectedIndex + 1).padStart(2, '0')} / ${String(navigableSubmissions.length).padStart(2, '0')}`
            : ''
        }
        fallbackIndex={selectedIndex >= 0 ? selectedIndex : undefined}
        canNavigate={navigableSubmissions.length > 1}
      />
    </main>
  )
}

export default App
