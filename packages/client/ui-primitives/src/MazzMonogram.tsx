import type { IconProps } from './icons/props.ts'

/** Native viewBox of the MAZZ monogram (width and height in user units). */
export const MAZZ_MONOGRAM_VIEWBOX = { width: 64, height: 64 }

/**
 * Outer hexagonal silhouette path data for the MAZZ ÆNGENIUM monogram, exported for consumers
 * that compose their own SVG (entrance effects, masks) around the same geometry.
 */
export const MAZZ_MONOGRAM_PATH = 'M32 4.5 55.8 18.2v27.6L32 59.5 8.2 45.8V18.2L32 4.5Z'

const INNER_HEX_PATH = 'M32 12.5 49 22.3v19.4L32 51.5 15 41.7V22.3L32 12.5Z'
const MONOGRAM_A_PATH = 'M22 41.5 32 22l10 19.5M26.5 33h11'
const AXIS_TICKS_PATH = 'M32 4.5v7.8M55.8 32h-6.4M32 59.5v-7.8M8.2 32h6.4'

/**
 * Render the MAZZ ÆNGENIUM hexagonal monogram mark.
 * @param props.size - width in px (default 24; height keeps the 1:1 viewBox ratio).
 * @param props.className - extra class for layout placement.
 * @returns the logo svg (aria-hidden; pair with the wordmark for accessibility).
 */
export function MazzMonogram({ size = 24, className }: IconProps) {
  return (
    <svg
      width={size}
      height={(size * MAZZ_MONOGRAM_VIEWBOX.height) / MAZZ_MONOGRAM_VIEWBOX.width}
      className={className}
      viewBox={`0 0 ${MAZZ_MONOGRAM_VIEWBOX.width} ${MAZZ_MONOGRAM_VIEWBOX.height}`}
      fill="none"
      aria-hidden="true"
    >
      <path d={MAZZ_MONOGRAM_PATH} stroke="currentColor" strokeWidth={1.8} strokeLinejoin="miter" />
      <path d={INNER_HEX_PATH} stroke="#C9A57A" strokeOpacity={0.82} strokeWidth={1.15} strokeLinejoin="miter" />
      <path d={MONOGRAM_A_PATH} stroke="currentColor" strokeWidth={2.4} strokeLinecap="square" strokeLinejoin="miter" />
      <path d={AXIS_TICKS_PATH} stroke="#C9A57A" strokeWidth={1.2} />
      <circle cx={32} cy={32} r={2.3} fill="#C9A57A" />
    </svg>
  )
}
