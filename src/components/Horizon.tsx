import './horizon.css'

// Sample the same surface in both directions so the grid follows each crest.
function point(column: number, row: number) {
  const depth = row / 32
  const x = 720 + (column - 40) * (18 + depth * 14)
  const angle = (x - 720) / 210 + depth * .46
  const y = 110 + 86 * Math.cos(angle) + depth * depth * 292
  return Math.round(x) + ',' + Math.round(y)
}

function wave(row: number) {
  return 'M' + Array.from({ length: 81 }, (_, column) => point(column, row)).join(' ')
}

const rows = Array.from({ length: 33 }, (_, i) => wave(i)).join(' ')
const rays = Array.from({ length: 81 }, (_, column) =>
  'M' + Array.from({ length: 33 }, (_, row) => point(column, row)).join(' ')
).join(' ')
const stars = Array.from({ length: 94 }, (_, i) =>
  `M${(i * 313) % 1440} ${8 + (i * i * 19) % 151}h2v2h-2Z`).join(' ')

export function Horizon() {
  return (
    <div className="horizon" aria-hidden="true">
      <svg viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax meet" fill="none">
        <defs>
          <linearGradient id="horizon-disc" x2="0" y2="1">
            <stop stopColor="var(--sun-top)" />
            <stop offset="1" stopColor="var(--sun-base)" />
          </linearGradient>
          <clipPath id="horizon-stripes">
            <path d="M600 0h240v96H600z M600 99h240v16H600z M600 120h240v13H600z M600 139h240v11H600z M600 157h240v9H600z M600 174h240v7H600z M600 190h240v5H600z" />
          </clipPath>
        </defs>
        <path d={stars} fill="white" opacity=".55" />
        <path className="glints" stroke="white" strokeWidth="2" d="M445 68h14m-7-7v14m422-26h10m-5-5v10m139 29h14m-7-7v14M571 103h8m-4-4v8" />
        <g clipPath="url(#horizon-stripes)">
          <circle className="disc" cx="720" cy="127" r="95" fill="url(#horizon-disc)" />
        </g>
      </svg>
      <svg viewBox="0 0 1440 300" preserveAspectRatio="none" fill="none">
        <defs>
          <clipPath id="horizon-mesh">
            <path d={wave(0) + 'V310H0Z'} />
          </clipPath>
          <linearGradient id="horizon-wire" x2="0" y2="1">
            <stop stopColor="var(--mesh-bright)" />
            <stop offset="1" stopColor="var(--mesh-dim)" />
          </linearGradient>
        </defs>
        <g clipPath="url(#horizon-mesh)">
          <path fill="var(--mesh-base)" d="M0 0h1440v300H0z" />
          <path d={rays} stroke="var(--mesh-dim)" strokeWidth="1.25" />
          <path d={rows} stroke="url(#horizon-wire)" strokeWidth="1.3" />
          <path className="pulse" d={wave(16)} stroke="var(--mesh-bright)" strokeWidth="2.5" />
        </g>
      </svg>
    </div>
  )
}
