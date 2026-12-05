/**
 * ======================================================================
 * FICHIER : packages/client/ui-sidebar/src/client/PanelIcon.tsx
 * RÔLE : Rendu partagé des icônes de panneau appartenant aux plugins.
 * EN CLAIR : C'est le composant qui affiche l'icône d'un panneau global dans les lignes
 *            de navigation et les menus. Il délègue le rendu de l'icône via un emplacement
 *            factory ('sidebar.panellist').
 * ENTRÉES : Identité du panneau (id), taille, état sélectionné, rendu d'emplacement.
 * SORTIES : Composant fonction PanelIcon qui retourne l'icône du panneau.
 * DÉPEND DE : @deepseek-ai/dsh-client-ui-slots, ./contract/slots.ts
 * UTILISÉ PAR : index.ts (enregistrement de factory), PanelRow dans SidebarRoot.tsx
 * SI TU MODIFIES : Ne pas changer le nom de l'emplacement factory ('sidebar.panel.icon').
 * NE TOUCHE PAS : La délégation vers renderSlot('sidebar.panellist', ...).
 * COMMENT TESTER : pnpm run test:gui
 * PLAN : Phase 4 (coque trois volets)
 * ======================================================================
 */
/** Shared rendering of plugin-owned panel icons in navigation rows and menus. */
import type { FactoryComponentPropsOf } from '@deepseek-ai/dsh-client-ui-slots'
import type {} from './contract/slots.ts'

/**
 * Render the icon registered for one panel at the caller's size and selection state.
 * @param props - Panel identity, icon presentation, and the authorized child renderer.
 * @returns The matching panel icon.
 */
export function PanelIcon({ id, size, active, renderSlot }: FactoryComponentPropsOf<'sidebar.panel.icon'>) {
  return renderSlot('sidebar.panellist', { size, active }, { only: id })
}
