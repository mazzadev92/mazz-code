/**
 * ======================================================================
 * FICHIER : packages/client/ui-sidebar-right/src/client/shell/TabMenuContent.tsx
 * RÔLE : Préserve les extensions de menu d'onglet sous la portée retenue de la session cliquée.
 * EN CLAIR : C'est le composant qui affiche le menu contextuel d'un onglet. Il trouve la vue de session correspondante et rend
 * les lignes de menu des plugins dans le contexte de cette session.
 * ENTRÉES : Clic sur l'onglet, fonction de rejet, vues de session, fournisseur de session, rendu de slot.
 * SORTIES : Composant React TabMenuContent qui rend les lignes de menu d'onglet.
 * DÉPEND DE : @deepseek-ai/dsh-client-ui-slots, @deepseek-ai/dsh-client-store, ../session-views.ts
 * UTILISÉ PAR : index.ts (enregistrement dans contextMenu.content)
 * SI TU MODIFIES : Le menu ne doit afficher des lignes que si une vue de session correspondante est trouvée.
 * NE TOUCHE PAS : Le nom de slot 'sidebar.right.tab.menu.item'.
 * COMMENT TESTER : pnpm run test:gui
 * PLAN : Phase 4 (coque trois volets, colonne droite)
 * ======================================================================
 */
/** Preserve existing tab-menu extensions under the clicked Session's retained scope. */
import type { PropsRuntime, PropsRenderSlots, InjectFace } from '@deepseek-ai/dsh-client-ui-slots'
import type { ObservableSnapshot } from '@deepseek-ai/dsh-client-store'
import type { SidebarSessionViewSnapshot } from '../session-views.ts'

type Props = PropsRuntime<'contextMenu.content'> & PropsRenderSlots<'sidebar.right.tab.menu.item'> & InjectFace<{
  hooks: { views: ObservableSnapshot<readonly SidebarSessionViewSnapshot[]> }
}>
/** @param props - clicked tab and already retained view. @returns existing plugin menu rows. */
export function TabMenuContent({ target, dismiss, useViews, SessionProvider, renderSlot }: Props) {
  const views = useViews(value => value)
  if (target.kind !== 'tab') return null
  const view = views.find(view => view.sessionId === target.value.sessionId)
  const tab = target.value.tab
  if (view === undefined) return null
  return <SessionProvider session={view.reference}>
    {renderSlot('sidebar.right.tab.menu.item', { tab, dismiss })}
  </SessionProvider>
}
