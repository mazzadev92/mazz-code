/**
 * ======================================================================
 * FICHIER : packages/client/ui-sidebar-right/src/client/session-views.ts
 * RÔLE : Politique de sélection et de retrait des vues de session indépendantes.
 * EN CLAIR : C'est le gestionnaire de collection des vues de session. Il sélectionne la session en avant-plan, préserve les vues
 * d'arrière-plan qui ont des onglets retenus, et publie l'instantané de toutes les vues pour le rendu.
 * ENTRÉES : Allocateur de sessions (ISessions).
 * SORTIES : Classe SidebarSessionViews avec select()/mount()/dispose(), store source.
 * DÉPEND DE : @deepseek-ai/dsh-api-session-controller/client, @deepseek-ai/dsh-session/types, @deepseek-ai/dsh-client-store,
 * ./session-view.ts
 * UTILISÉ PAR : index.ts
 * SI TU MODIFIES : Toute modification de la politique de retrait doit préserver les onglets retenus.
 * NE TOUCHE PAS : La logique de tri par sessionId et la publication de l'instantané.
 * COMMENT TESTER : pnpm run test:gui
 * PLAN : Phase 4 (coque trois volets, colonne droite)
 * ======================================================================
 */
/** Selection and retention policy for independently owned Sidebar Session views. */
import type { ISessions, SessionReference } from '@deepseek-ai/dsh-api-session-controller/client'
import type { SessionId } from '@deepseek-ai/dsh-session/types'
import { createSnapshotStore } from '@deepseek-ai/dsh-client-store'
import { SidebarSessionView } from './session-view.ts'

/** The reference is exclusively a framework SessionProvider target, not a business-component service. */
export interface SidebarSessionViewSnapshot {
  readonly sessionId: SessionId
  readonly reference: SessionReference
  readonly selected: boolean
  /** Stable for this View's lifetime, independently of Session injection bindings. */
  readonly retainTab: SidebarSessionView['retainTab']
}

/** Selects and retires views; the Sidebar plugin's injected dependencies own global teardown. */
export class SidebarSessionViews {
  /** Selected and retained View targets observed by the root renderer. */
  readonly source = createSnapshotStore<readonly SidebarSessionViewSnapshot[]>([])
  private readonly views = new Map<SessionId, SidebarSessionView>()
  private readonly viewsByReference = new Map<SessionReference, SidebarSessionView>()
  private selected: SessionId | undefined
  private closed = false

  constructor(private readonly sessions: ISessions) {}

  /**
   * Change the foreground Session while preserving retained background Views.
   * @param sessionId - main selection, or absence.
   */
  select(sessionId: SessionId | undefined): void {
    if (this.closed || this.selected === sessionId) return
    this.selected = sessionId
    if (sessionId !== undefined && !this.views.has(sessionId)) {
      const view = new SidebarSessionView(sessionId, this.sessions, (disposed) => {
        this.viewsByReference.delete(disposed.reference)
      }, (released) => { this.prune(released) })
      this.views.set(sessionId, view)
      this.viewsByReference.set(view.reference, view)
    }
    for (const view of this.views.values()) this.prune(view)
    this.publish()
  }

  /**
   * Bind a committed root; release retired references after that root unmounts.
   * @param reference - framework target published by this owner.
   * @returns releases this committed mount.
   */
  mount(reference: SessionReference): () => void {
    const view = this.viewsByReference.get(reference)
    if (view === undefined) {
      if (this.closed) return () => {}
      throw new Error('Sidebar Session view reference is no longer owned')
    }
    return view.mount()
  }

  /** Plugin shutdown releases every view, including any awaiting a React unmount. */
  dispose(): void {
    this.closed = true
    this.views.clear()
    this.source.set([])
    for (const view of this.viewsByReference.values()) view.dispose()
  }

  private prune(view: SidebarSessionView): void {
    if (view.sessionId === this.selected || view.hasRetainedTabs || this.views.get(view.sessionId) !== view) return
    this.views.delete(view.sessionId)
    // Render targets must be withdrawn before an unmounted view can release its reference.
    this.publish()
    view.retire()
  }

  private publish(): void {
    this.source.set([...this.views.values()].sort((a, b) => a.sessionId.localeCompare(b.sessionId)).map(view => ({
      sessionId: view.sessionId, reference: view.reference, selected: view.sessionId === this.selected, retainTab: view.retainTab,
    })))
  }
}
