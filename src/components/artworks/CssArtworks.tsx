import { useState } from 'react'

export function CssFireplaceArt() {
  return (
    <div className="css-art css-fireplace" aria-hidden="true">
      <div className="fp-wall" />
      <div className="fp-mantel">
        <div className="fp-stocking fp-stocking--red" />
        <div className="fp-stocking fp-stocking--green" />
        <div className="fp-garland" />
      </div>
      <div className="fp-hearth">
        <div className="fp-glow" />
        <div className="fp-flame fp-flame--outer" />
        <div className="fp-flame fp-flame--mid" />
        <div className="fp-flame fp-flame--core" />
        <div className="fp-log fp-log--a" />
        <div className="fp-log fp-log--b" />
        <span className="fp-spark fp-spark--1" />
        <span className="fp-spark fp-spark--2" />
        <span className="fp-spark fp-spark--3" />
      </div>
    </div>
  )
}

export function PolaroidSnowglobeArt() {
  const [blizzard, setBlizzard] = useState(false)

  return (
    <div
      className={`css-art css-snowglobe ${blizzard ? 'is-blizzard' : ''}`}
      onClick={() => {
        setBlizzard(true)
        window.setTimeout(() => setBlizzard(false), 1800)
      }}
      aria-hidden="true"
    >
      <div className="sg-backdrop" />
      <div className="sg-dome">
        <div className="sg-sky" />
        <div className="sg-snowbank" />
        <div className="sg-cabin">
          <div className="sg-roof" />
          <div className="sg-window" />
        </div>
        <div className="sg-pine sg-pine--l" />
        <div className="sg-pine sg-pine--r" />
        <div className="sg-flakes">
          <i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
        </div>
        <div className="sg-glare" />
      </div>
      <div className="sg-base">
        <span className="sg-plaque">DEC · 25</span>
      </div>
    </div>
  )
}
