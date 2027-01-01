interface BoardHeaderProps {
  onRepin: () => void
}

export function BoardHeader({ onRepin }: BoardHeaderProps) {
  return (
    <header className="basement-header">
      {/* Clean torn cream-paper placard showing only the event title */}
      <div className="torn-placard">
        <span className="torn-placard__twine" aria-hidden="true" />
        <h2 className="torn-placard__heading">404: Santa Found</h2>
      </div>

      <button
        type="button"
        className="repin-stamp"
        onClick={onRepin}
        title="Shuffle and slightly re-pin the Polaroids"
      >
        ↻ shake &amp; re-pin
      </button>
    </header>
  )
}
