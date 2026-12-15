export function SectionEdge() {
  return (
    <svg className="section-edge" viewBox="0 0 1200 42" preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" stroke="currentColor">
        <path opacity=".36" d="M0 5H306L329 28H515L537 6H1200M0 11H302L325 34H519L541 12H1200" />
        <path opacity=".28" d="M0 17H216L233 34H282M598 20H740L753 33H1200" />
      </g>
      <g className="edge-wires" fill="none" stroke="var(--hot)" strokeWidth="2">
        <path pathLength="1" d="M0 5H306L329 28H515L537 6H1200" />
        <path pathLength="1" d="M0 17H216L233 34H282M598 20H740L753 33H1200" />
        <circle cx="285" cy="34" r="3" /><circle cx="595" cy="20" r="3" />
      </g>
    </svg>
  )
}
