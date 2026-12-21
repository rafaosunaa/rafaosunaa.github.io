import './horizon.css'

export function Horizon({ copied }: { copied: boolean }) {
  return (
    <div className="horizon" aria-hidden="true">
      <div className="panorama">
        <div className="valley" />
        <div className="hill" />
        <svg viewBox="0 0 720 210" fill="none" shapeRendering="crispEdges">
          <g stroke="#98ffd4" strokeWidth="2">
            {copied ? (
              <path d="M347 85l6 6 10-12" />
            ) : (
              <>
                <path d="M346 80l6 5-6 5" />
                <rect className="crt-cursor" x="355" y="89" width="8" height="2" fill="#98ffd4" stroke="none" />
              </>
            )}
          </g>
          <g stroke="#fff9e6" opacity=".8">
            <path className="steam" d="M314 123v-3h-2v-3h2v-2" />
            <path className="steam" d="M318 123v-2h1v-3h-1v-3" />
          </g>
          <g className="swifts" stroke="#392d4b">
            <path d="M255 57l4 2 4-3m8-5 3 2 4-2m-13 12 3 1 3-2" />
          </g>
        </svg>
      </div>
    </div>
  )
}
