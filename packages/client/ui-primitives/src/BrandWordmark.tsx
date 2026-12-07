import type { IconProps } from './icons/props.ts'
import { MAZZ_MONOGRAM_PATH } from './MazzMonogram.tsx'

/** Display options for the official brand wordmark. */
export interface BrandWordmarkProps extends IconProps {
  /** Whether to include the leading hexagonal monogram mark; defaults to true. */
  includeMark?: boolean | undefined
}

const INNER_HEX_PATH = 'M32 12.5 49 22.3v19.4L32 51.5 15 41.7V22.3L32 12.5Z'
const MONOGRAM_A_PATH = 'M22 41.5 32 22l10 19.5M26.5 33h11'
const AXIS_TICKS_PATH = 'M32 4.5v7.8M55.8 32h-6.4M32 59.5v-7.8M8.2 32h6.4'

/**
 * Render the full MAZZ CODE brand wordmark.
 * @param props.size - height in px (default 24; width follows the selected artwork).
 * @param props.className - extra class for layout placement.
 * @param props.includeMark - whether to include the leading hexagonal monogram mark.
 * @returns the wordmark svg (aria-hidden decorative brand art).
 */
export function BrandWordmark({ size = 24, className, includeMark = true }: BrandWordmarkProps) {
  const width = includeMark ? 140 : 112
  return (
    <svg
      width={(size * width) / 24}
      height={size}
      className={className}
      viewBox={includeMark ? '0 0 140 24' : '28 0 112 24'}
      fill="none"
      aria-hidden="true"
    >
      {includeMark && (
        <g transform="translate(0 1) scale(0.34375)">
          <path d={MAZZ_MONOGRAM_PATH} stroke="currentColor" strokeWidth={2} strokeLinejoin="miter" />
          <path d={INNER_HEX_PATH} stroke="#C9A57A" strokeOpacity={0.82} strokeWidth={1.3} strokeLinejoin="miter" />
          <path d={MONOGRAM_A_PATH} stroke="currentColor" strokeWidth={2.6} strokeLinecap="square" strokeLinejoin="miter" />
          <path d={AXIS_TICKS_PATH} stroke="#C9A57A" strokeWidth={1.3} />
          <circle cx={32} cy={32} r={2.4} fill="#C9A57A" />
        </g>
      )}
      <g stroke="currentColor" strokeWidth={1.6} strokeLinecap="square" strokeLinejoin="miter">
        <path d="M29 17.5V6.8L34.2 13.7L39.4 6.8V17.5" />
        <path d="M43.8 17.5L48.6 6.7L53.4 17.5M45.5 14.1H51.7" />
        <path d="M57 7H66L57 17.2H66" />
        <path d="M70 7H79L70 17.2H79" />
      </g>
      <rect
        x={88.5}
        y={4.75}
        width={47}
        height={14.5}
        rx={3}
        stroke="#C9A57A"
        strokeOpacity={0.55}
        strokeWidth={0.9}
        fill="#C9A57A"
        fillOpacity={0.08}
      />
      <g stroke="#C9A57A" strokeWidth={1.15} strokeLinecap="square" strokeLinejoin="miter">
        <path d="M102 9.8C101.4 9.1 100.5 8.8 99.5 8.8C97.6 8.8 96.3 10.1 96.3 12C96.3 13.9 97.6 15.2 99.5 15.2C100.5 15.2 101.4 14.9 102 14.2" />
        <rect x={105} y={8.8} width={5.4} height={6.4} rx={2.7} />
        <path d="M113.7 8.8H116.1C118 8.8 119.2 10.1 119.2 12C119.2 13.9 118 15.2 116.1 15.2H113.7V8.8Z" />
        <path d="M127.7 8.8H122.6V15.2H127.7M122.6 12H126.8" />
      </g>
    </svg>
  )
}
