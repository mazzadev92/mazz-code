import { FishLogo } from '@deepseek-ai/dsh-client-ui-primitives'
import type { HeroBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-conversation/client'
import type { SidebarBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-sidebar/client'
import css from './Brand.module.css'

/**
 * Render the MAZZ ÆNGENIUM hexagonal mark with the presentation requested by the sidebar.
 * @param props - Host-supplied mark presentation.
 * @returns the hexagonal brand mark.
 */
export function OfficialBrandMark({ size }: SidebarBrandMarkOwnerProps) {
  return <FishLogo size={size} />
}

/**
 * Render the typographic MAZZ CODE brand wordmark without its independently slotted mark.
 * @returns the MAZZ CODE wordmark.
 */
export function OfficialBrandName() {
  return (
    <span className={css.wordmark}>
      <span className={css.name}>MAZZ</span>
      <span className={css.badge}>CODE</span>
    </span>
  )
}

/**
 * Render the MAZZ ÆNGENIUM hexagonal mark for the blank conversation hero.
 * @param props - Host-supplied size and layout class.
 * @returns the hexagonal brand mark.
 */
export function OfficialHeroBrandMark({ size, className }: HeroBrandMarkOwnerProps) {
  return <FishLogo size={size} className={className} />
}
