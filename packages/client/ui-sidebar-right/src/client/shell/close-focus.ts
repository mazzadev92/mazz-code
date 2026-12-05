/**
 * ======================================================================
 * FICHIER : packages/client/ui-sidebar-right/src/client/shell/close-focus.ts
 * RÔLE : Continuité du focus après opérations qui remplacent des éléments de panneau.
 * EN CLAIR : C'est le gestionnaire de focus lors d'ouverture ou de fermeture d'onglet. Il s'assure que le focus se déplace vers
 * un panneau visible survivant après une fermeture, et vers le panneau sélectionné après une ouverture.
 * ENTRÉES : Document du produit, ID de session, opération synchrone, ID de panneau.
 * SORTIES : Fonctions openWithPaneFocus(), closeWithPaneFocus().
 * DÉPEND DE : react-dom, @deepseek-ai/dsh-client-ui-dockkit, @deepseek-ai/dsh-session/types, ../focus.ts
 * UTILISÉ PAR : service.ts (via createSidebarRightController)
 * SI TU MODIFIES : La séquence flushSync puis focus ne doit pas être modifiée sans tester la continuité du focus clavier.
 * NE TOUCHE PAS : La logique de détection du propriétaire de session avant fermeture.
 * COMMENT TESTER : pnpm run test:gui
 * PLAN : Phase 4 (coque trois volets, colonne droite)
 * ======================================================================
 */
/** Focus continuity after page operations replace docked or floating pane elements. */
import { flushSync } from 'react-dom'
import type { PaneId } from '@deepseek-ai/dsh-client-ui-dockkit'
import type { SessionId } from '@deepseek-ai/dsh-session/types'
import { visibleSidebarPane } from '../focus.ts'

/**
 * Focus the page selected by an open or split after its DOM has committed.
 * @param document - product document owning the input focus.
 * @param sessionId - Session whose page is opening.
 * @param open - synchronous operation returning its selected pane, or undefined when unchanged.
 */
export function openWithPaneFocus(document: Document, sessionId: SessionId, open: () => PaneId | undefined): void {
  let paneId: PaneId | undefined
  flushSync(() => { paneId = open() })
  if (paneId !== undefined) visibleSidebarPane(document, sessionId, paneId)?.focus({ preventScroll: true })
}

/**
 * Commit a focused page's removal before focusing a surviving visible pane.
 * @param document - product document owning the input focus.
 * @param sessionId - Session whose page is closing.
 * @param paneId - pane whose page is closing; preferred if it survives.
 * @param close - synchronous cleanup and layout removal; errors preserve focus.
 */
export function closeWithPaneFocus(document: Document, sessionId: SessionId, paneId: PaneId, close: () => void): void {
  const before = document.activeElement
  const owner = before?.closest<HTMLElement>('[data-sidebar-right-session]')
  const source = before?.closest<HTMLElement>('[data-dockkit-pane], [data-dockkit-float]')
  const retain = owner?.dataset.sidebarRightSession === sessionId
    && (source?.dataset.dockkitPane ?? source?.dataset.dockkitFloat) === paneId
  flushSync(close)
  if (!retain || (document.activeElement !== document.body && document.activeElement !== before)) return
  visibleSidebarPane(document, sessionId, paneId)?.focus({ preventScroll: true })
}
