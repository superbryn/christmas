const BULBS = [
  { x: 64, y: 24, color: '#f0c46c', delay: '0s' },
  { x: 162, y: 38, color: '#d9534b', delay: '1.1s' },
  { x: 268, y: 42, color: '#f0c46c', delay: '2.2s' },
  { x: 378, y: 33, color: '#58b37b', delay: '0.6s' },
  { x: 486, y: 18, color: '#f0c46c', delay: '1.7s' },
  { x: 604, y: 34, color: '#d9534b', delay: '0.3s' },
  { x: 720, y: 44, color: '#f0c46c', delay: '2.8s' },
  { x: 836, y: 35, color: '#58b37b', delay: '1.4s' },
  { x: 946, y: 19, color: '#f0c46c', delay: '0.9s' },
  { x: 1060, y: 34, color: '#d9534b', delay: '2.1s' },
  { x: 1178, y: 43, color: '#f0c46c', delay: '0.4s' },
  { x: 1292, y: 31, color: '#58b37b', delay: '1.9s' },
  { x: 1384, y: 20, color: '#f0c46c', delay: '1.2s' },
]

export function FairyLights() {
  return (
    <div className="fairy-lights" aria-hidden="true">
      <svg
        viewBox="0 0 1440 76"
        preserveAspectRatio="xMidYMin slice"
        className="fairy-lights__svg"
      >
        <path
          d="M0,12 Q240,66 486,16 T946,17 T1440,12"
          fill="none"
          stroke="rgba(34, 48, 42, 0.9)"
          strokeWidth="2.2"
        />
        {BULBS.map((bulb) => (
          <g
            key={bulb.x}
            className="fairy-bulb"
            style={{ animationDelay: bulb.delay }}
          >
            <circle cx={bulb.x} cy={bulb.y + 4} r="28" fill={bulb.color} opacity="0.09" />
            <circle cx={bulb.x} cy={bulb.y + 4} r="16" fill={bulb.color} opacity="0.22" />
            <rect
              x={bulb.x - 2.2}
              y={bulb.y - 3}
              width="4.4"
              height="4.5"
              rx="1"
              fill="#2e3b35"
            />
            <ellipse cx={bulb.x} cy={bulb.y + 5} rx="3.4" ry="4.6" fill={bulb.color} />
            <circle cx={bulb.x - 1} cy={bulb.y + 3.4} r="1.2" fill="#fff8e4" opacity="0.9" />
          </g>
        ))}
      </svg>
    </div>
  )
}
