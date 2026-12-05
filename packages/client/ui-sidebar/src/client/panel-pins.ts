/**
 * ======================================================================
 * FICHIER : packages/client/ui-sidebar/src/client/panel-pins.ts
 * RÔLE : Gestion en mémoire des épingles des panneaux globaux dans le menu Plus.
 * EN CLAIR : C'est le gestionnaire des préférences d'affichage des panneaux. Il se souvient quels
 *            panneaux sont épinglés (toujours visibles) ou non épinglés (dans le menu Plus).
 *            L'état est en mémoire uniquement, perdu au rechargement.
 * ENTRÉES : Identifiant de panneau, état épinglé/dé-épinglé.
 * SORTIES : Interface PanelPins, constante FIXED_PANEL_ID, fonction createPanelPins().
 * DÉPEND DE : @deepseek-ai/dsh-client-store
 * UTILISÉ PAR : index.ts, SidebarRoot.tsx
 * SI TU MODIFIES : Le panneau FIXED_PANEL_ID ('plugins') ne peut jamais être dé-épinglé.
 * NE TOUCHE PAS : L'identifiant FIXED_PANEL_ID et la logique de filtrage des panneaux non épinglés.
 * COMMENT TESTER : pnpm run test:gui
 * PLAN : Phase 4 (coque trois volets)
 * ======================================================================
 */
/** In-memory pin choices for the global panel launchers. */
import { createSnapshotStore, type ObservableSnapshot } from '@deepseek-ai/dsh-client-store'

/** Panel whose launcher always shows and never enters the customization list. */
export const FIXED_PANEL_ID = 'plugins'

const NO_PANELS: readonly string[] = []

/** Unpinned panel ids and their only mutation. */
export interface PanelPins {
  /** Unpinned panel ids; ids of panels that are not registered stay listed. */
  readonly unpinned: ObservableSnapshot<readonly string[]>
  /**
   * Pin or unpin one panel launcher; the fixed panel is ignored.
   * @param id - Panel id.
   * @param pinned - Whether the launcher is manually pinned.
   */
  readonly setPinned: (id: string, pinned: boolean) => void
}

/**
 * Create the in-memory panel pin list; the snapshot keeps its reference until the list changes.
 * @returns Unpinned panel ids and the pin mutation.
 */
export function createPanelPins(): PanelPins {
  const store = createSnapshotStore<{ readonly unpinned: readonly string[] }>({ unpinned: NO_PANELS })
  return {
    unpinned: { getSnapshot: () => store.getSnapshot().unpinned, subscribe: listener => store.subscribe(listener) },
    setPinned: (id, pinned) => {
      const current = store.getSnapshot().unpinned
      if (id === FIXED_PANEL_ID || pinned !== current.includes(id)) return
      store.set({ unpinned: pinned ? current.filter(entry => entry !== id) : [...current, id] })
    },
  }
}
