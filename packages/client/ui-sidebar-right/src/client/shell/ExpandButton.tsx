/**
 * ======================================================================
 * FICHIER : packages/client/ui-sidebar-right/src/client/shell/ExpandButton.tsx
 * RÔLE : Bouton d'agrandissement de la colonne droite, dans le coin de l'en-tête de conversation.
 * EN CLAIR : C'est le bouton qui apparaît dans l'en-tête quand la colonne droite est masquée. Il permet de l'ouvrir. Sur mobile
 * il reste monté et désactivé quand la colonne est ouverte ; sur desktop il est démonté.
 * ENTRÉES : Props du coin d'en-tête, magasin partagé, locale, raccourcis.
 * SORTIES : Composant React ExpandButton (ou null quand la colonne est déjà ouverte sur desktop).
 * DÉPEND DE : react, clsx, @deepseek-ai/dsh-client-ui-primitives, @deepseek-ai/dsh-client-ui-slots, ../stores.ts,
 * ./ExpandButton.module.css
 * UTILISÉ PAR : index.ts (enregistrement dans conversation.session.header.corner)
 * SI TU MODIFIES : Le bouton ne doit jamais rendre quoi que ce soit quand la colonne est ouverte sur desktop (retourne null).
 * NE TOUCHE PAS : L'ID de raccourci 'sidebar.right.toggle'.
 * COMMENT TESTER : pnpm run test:gui
 * PLAN : Phase 4 (coque trois volets, colonne droite)
 * ======================================================================
 */
/**
 * The way into a hidden panel: one button in the conversation header's corner
 * seat, visible only while the panel is collapsed.
 *
 * It lives in the conversation's own header rather than in the frame's right
 * column so that a collapsed Sidebar costs the conversation nothing — no rail,
 * no width, and the transcript's scrollbar stays at the column's edge. The
 * corner seat is its own, past the utilities' edge, so the button never joins
 * the utilities row. On mobile devices, the disabled button stays mounted
 * and hidden while the panel is shown, preserving the title's width during
 * the overlay slide. Desktop devices collapse the seat while the panel is shown.
 * It shares the panel's per-session store because both seats are session-scoped.
 *
 * The glyph is the left sidebar's collapse icon mirrored: the same affordance,
 * on the other edge.
 */
import type { ShortcutCatalogEntry } from '@deepseek-ai/dsh-client-shortcuts/client'
import type { InjectFace, HostObservable } from '@deepseek-ai/dsh-client-ui-slots'
import type { ReactNode } from 'react'
import clsx from 'clsx'
import { Button, IconPanelLeftOutlineRegular, isMobileDevice, Tooltip } from '@deepseek-ai/dsh-client-ui-primitives'
import type { PropsLocale, PropsRuntime, PropsStore } from '@deepseek-ai/dsh-client-ui-slots'
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
import type { createSidebarRightStore } from '../stores.ts'
import css from './ExpandButton.module.css'

/** The button's props: the header corner seat, the shared store, and copy. */
export type ExpandButtonProps =
  & PropsRuntime<'conversation.session.header.corner'>
  & PropsStore<ReturnType<typeof createSidebarRightStore>>
  & PropsLocale<'sidebarRight'>
  & InjectFace<{ hooks: { shortcuts: HostObservable<readonly ShortcutCatalogEntry[]> } }>

/** Opens a collapsed panel; when expanded, hides and disables on mobile devices and renders nothing on desktop devices. */
export function ExpandButton({ sessionId, useStore, actions, t, useShortcuts }: ExpandButtonProps): ReactNode {
  // A session with no surface yet is collapsed: the panel seat materializes the
  // surface on its own mount, and until then there is nothing expanded.
  const shortcut = useShortcuts(entries => entries.find(entry => entry.id === 'sidebar.right.toggle'))
  const expanded = useStore(state => state.bySession[sessionId]?.layout.expanded ?? false)
  if (expanded && !isMobileDevice()) return null
  return (
    <Tooltip label={t('chrome.expand')} shortcutKeys={shortcut?.keys} side="bottom" delayMs={500} disabled={expanded}>
      <Button
        size="sm"
        className={clsx(css.button, expanded && css.expanded)}
        disabled={expanded}
        aria-label={t('chrome.expandAria')}
        aria-keyshortcuts={shortcut?.aria}
        data-sidebar-right-expand
        onClick={() => { actions.setExpanded(sessionId, true) }}
      >
        <IconPanelLeftOutlineRegular className={css.icon} />
      </Button>
    </Tooltip>
  )
}
