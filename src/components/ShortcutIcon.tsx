// Desktop shortcuts share a 16px grid and a two-tone palette.
const icons = [
  <>
    <path d="M0 2h7v1h2v1h6v3h1v4h-1v3H0z" />
    <path fill="var(--pixel)" d="M1 3h5v1h2v1h6v1H2v4H1zM3 8h12v2h-1v3H2v-3h1z" />
    <path fill="#fff" d="M3 6h10v1H3zM4 9h6v1H4z" />
  </>,
  <>
    <path d="M0 1h16v14H0z" />
    <path fill="var(--pixel)" d="M1 2h14v2H1zM2 11h1v-1h5v1h1v2H2z" />
    <path fill="#ffb987" d="M4 6h3v3H4z" />
    <path fill="white" d="M10 6h4v1h-4zM10 9h4v1h-4zM10 12h3v1h-3zM13 2h1v1h-1z" />
  </>,
  <>
    <path d="M2 0h9v1h1v1h1v1h1v13H2z" />
    <path fill="#fff" d="M3 1h7v4h3v10H3z" />
    <path fill="var(--pixel)" d="M11 2h1v1h1v1h-2zM4 3h5v2H4z" />
    <path d="M5 7h6v1H5zM5 10h6v1H5zM5 13h4v1H5z" />
  </>,
  <>
    <path d="M0 3h16v11H0z" />
    <path fill="var(--pixel)" d="M1 5h14v8H1z" />
    <path fill="#fff" d="M1 4h14v1h-2v1h-2v1H9v1H7V7H5V6H3V5H1z" />
    <path d="M1 5h2v1H1zM3 6h2v1H3zM5 7h2v1H5zM7 8h2v1H7zM9 7h2v1H9zM11 6h2v1h-2zM13 5h2v1h-2z" />
  </>,
]

export function ShortcutIcon({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" fill="#142849" shapeRendering="crispEdges">
      {icons[index]}
    </svg>
  )
}
