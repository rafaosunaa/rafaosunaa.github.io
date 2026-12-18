import type { SVGProps } from 'react'

// Integer coordinates keep one-pixel details aligned at 16, 32 and 48 px.
function icon(path: string) {
  return function PixelIcon({ size = 16, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        aria-hidden="true"
        fill="currentColor"
        shapeRendering="crispEdges"
        {...props}
      >
        <path fillRule="evenodd" d={path} />
      </svg>
    )
  }
}

export const Moon = icon(
  'M6 1h4v1H8v2H7v4h1v2h2v1h4v-1h1v2h-1v1h-2v1H5v-1H3v-2H2V5h1V3h1V2h2zM12 2h1v2h2v1h-2v2h-1V5h-2V4h2z',
)
export const Sun = icon(
  'M7 0h2v3H7zM7 13h2v3H7zM0 7h3v2H0zM13 7h3v2h-3zM2 2h2v2H2zM12 2h2v2h-2zM2 12h2v2H2zM12 12h2v2h-2zM6 4h4v1h1v1h1v4h-1v1h-1v1H6v-1H5v-1H4V6h1V5h1z',
)
export const Terminal = icon('M1 1h14v14H1zM2 4h12v10H2zM3 5h2v1h1v1h1v1h1v1H7v1H6v1H5v1H3v-2h1V9h1V8H4V7H3zM8 11h5v1H8z')
export const LayoutGrid = icon(
  'M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9zM3 3h2v2H3zM11 3h2v2h-2zM3 11h2v2H3zM11 11h2v2h-2z',
)
export const List = icon('M1 2h3v3H1zM6 2h9v2H6zM1 7h3v3H1zM6 7h9v2H6zM1 12h3v3H1zM6 12h9v2H6z')
export const Menu = icon('M1 2h14v2H1zM1 7h14v2H1zM1 12h14v2H1z')
export const Save = icon('M1 1h12v1h1v1h1v12H1zM4 1h7v5H4zM8 2h2v3H8zM4 9h8v5H4zM5 10h6v1H5zM5 12h6v1H5z')
export const Copy = icon('M1 1h10v3H9V3H3v6h1v2H1zM5 5h10v10H5zM7 7h6v6H7z')
export const FolderOpen = icon('M0 2h6v1h2v1h6v2h2v3h-1v3h-1v2H0zM2 4h4v1h2v1h4V5H8v1H3v3H2zM4 8h10v1h-1v3H3v-2h1z')
export const FileText = icon('M2 0h9v1h1v1h1v1h1v13H2zM4 2h6v3h2v9H4zM5 6h6v1H5zM5 9h6v1H5zM5 12h4v1H5z')
export const Minus = icon('M2 11h12v2H2z')
export const Square = icon('M1 2h14v12H1zM3 5h10v7H3z')
export const X = icon(
  'M2 2h2v1h1v1h1v1h1v1h2V5h1V4h1V3h1V2h2v2h-1v1h-1v1h-1v1h-1v2h1v1h1v1h1v1h1v2h-2v-1h-1v-1h-1v-1H9v-1H7v1H6v1H5v1H4v1H2v-2h1v-1h1v-1h1V9h1V7H5V6H4V5H3V4H2z',
)
export const CircuitBoard = icon('M0 1h16v14H0zM1 2h14v12H1zM3 4h6v6H3zM5 6h2v2H5zM11 4h2v5h-2zM3 11h10v1H3z')
export const Cpu = icon(
  'M2 2h12v12H2zM4 4h8v8H4zM6 6h4v4H6zM4 0h2v2H4zM10 0h2v2h-2zM4 14h2v2H4zM10 14h2v2h-2zM0 4h2v2H0zM0 10h2v2H0zM14 4h2v2h-2zM14 10h2v2h-2z',
)
export const MemoryStick = icon(
  'M0 3h16v9H0zM2 5h3v5H2zM7 5h2v5H7zM11 5h3v5h-3zM1 12h2v2H1zM5 12h2v2H5zM9 12h2v2H9zM13 12h2v2h-2z',
)
export const Network = icon(
  'M5 0h6v6H5zM7 2h2v2H7zM7 6h2v1h5v3h-2V9H4v1H2V7h5zM0 10h6v6H0zM2 12h2v2H2zM10 10h6v6h-6zM12 12h2v2h-2z',
)
export const Database = icon('M4 1h8v1h2v12h-2v1H4v-1H2V2h2zM4 3h8v2H4zM4 7h8v2H4zM4 11h8v2H4z')
export const ShieldCheck = icon(
  'M7 0h2v1h3v1h3v7h-1v2h-2v2h-2v1H9v1H7v-1H6v-1H4v-2H2V9H1V2h3V1h3zM4 7h2v1h1V7h1V6h1V5h1V4h2v2h-1v1h-1v1H9v1H8v1H6V9H5V8H4z',
)
export const Radio = icon(
  'M0 3h2V1h2v2H2v7h2v2H2v-2H0zM16 3h-2V1h-2v2h2v7h-2v2h2v-2h2zM4 4h1V3h1v2H5v3h1v2H5V9H4zM12 4h-1V3h-1v2h1v3h-1v2h1V9h1zM7 5h2v8h2v2H5v-2h2z',
)
export const Globe = icon(
  'M5 1h6v1h2v2h2v8h-2v2h-2v1H5v-1H3v-2H1V4h2V2h2zM6 3H4v2H3v2h2V5h1zM10 3h2v2h1v2h-2V5h-1zM7 3h2v4H7zM7 9h2v4H7zM3 9h2v2h1v2H4v-2H3zM13 9h-2v2h-1v2h2v-2h1z',
)
export const Wrench = icon(
  'M9 1h3v1h-1v1h-1v2h1v1h2V5h1V4h1v4h-1v1h-2v1H9v1H8v1H7v1H6v1H5v1H1v-4h1v-1h1V9h1V8h1V7h1V4h1V2h2zM3 12h1v1H3z',
)
export const Boxes = icon('M5 0h6v6H5zM0 9h6v6H0zM10 9h6v6h-6zM6 1h4v1H6zM1 10h4v1H1zM11 10h4v1h-4z')
