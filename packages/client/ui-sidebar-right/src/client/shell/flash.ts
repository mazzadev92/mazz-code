/**
 * ======================================================================
 * FICHIER : packages/client/ui-sidebar-right/src/client/shell/flash.ts
 * RÔLE : Marque visuelle (glow) du panneau qui tient un onglet révélé, le temps de son animation.
 * EN CLAIR : C'est l'effet de surbrillance qui fait briller brièvement le panneau contenant un onglet qui vient d'être révélé,
 * pour guider l'œil de l'utilisateur.
 * ENTRÉES : Élément racine du panneau, demande de flash (avec ID de panneau et numéro de série).
 * SORTIES : Fonction flashPane() retournant un nettoyage ou undefined.
 * DÉPEND DE : ../service.ts (type SidebarRightFlash)
 * UTILISÉ PAR : SidebarRight.tsx (effet de lecture du flash)
 * SI TU MODIFIES : Les numéros de série alternés sélectionnent des keyframes alternés, un recommencement doit relancer l'animation.
 * NE TOUCHE PAS : Les noms de dataset 'sidebarRightFlash' avec valeurs 'even'/'odd'.
 * COMMENT TESTER : pnpm run test:gui
 * PLAN : Phase 4 (coque trois volets, colonne droite)
 * ======================================================================
 */
/** The glow a reveal draws once on the pane holding the revealed tab; the stylesheet owns its animation. */
import type { SidebarRightFlash } from '../service.ts'

/**
 * Mark the pane a flash request names, docked or floating, until its animation ends.
 * @param root - the Session's panel, which contains its docked and floating panes.
 * @param flash - the latest request; alternating serials select alternating keyframes, so a repeat restarts.
 * @returns the cleanup that removes the mark, or undefined when no pane was marked.
 */
export function flashPane(root: HTMLElement | null, flash: SidebarRightFlash | undefined): (() => void) | undefined {
  if (root === null || flash === undefined) return undefined
  const pane = root.querySelector<HTMLElement>(`[data-dockkit-pane="${flash.paneId}"], [data-dockkit-float="${flash.paneId}"]`)
  if (pane === null) return undefined
  // A repeat on the same pane cancels the previous keyframes after this mark is set, so only this glow's own animation ends it.
  let started: string | undefined
  const start = (event: AnimationEvent): void => { if (event.target === pane) started = event.animationName }
  const end = (event: AnimationEvent): void => { if (event.target === pane && event.animationName === started) clear() }
  const clear = (): void => {
    pane.removeEventListener('animationstart', start)
    pane.removeEventListener('animationend', end)
    pane.removeEventListener('animationcancel', end)
    delete pane.dataset.sidebarRightFlash
  }
  pane.dataset.sidebarRightFlash = flash.serial % 2 === 0 ? 'even' : 'odd'
  pane.addEventListener('animationstart', start)
  pane.addEventListener('animationend', end)
  pane.addEventListener('animationcancel', end)
  return clear
}
