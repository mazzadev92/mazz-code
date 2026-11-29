/** Vectorial MAZZ hexagonal cognitive presence indicator for the running Chat status. */
import css from './ChatView.module.css'

const HEX_OUTLINE_PATH = 'M7 1.2 12 4.1v5.8L7 12.8 2 9.9V4.1L7 1.2Z'

/**
 * Render the restrained MAZZ hexagonal presence glyph with a softly pulsing Champagne core.
 * @returns decorative inline SVG honoring `prefers-reduced-motion: reduce`.
 */
export function RunningWhaleTail() {
  return (
    <span className={css.runningIcon} aria-hidden="true">
      <svg width="100%" height="100%" viewBox="0 0 14 14" fill="none">
        <path d={HEX_OUTLINE_PATH} stroke="currentColor" strokeWidth={1.1} strokeLinejoin="miter" />
        <circle className={css.mazzPresenceCore} cx={7} cy={7} r={2} fill="#C9A57A" />
      </svg>
    </span>
  )
}
