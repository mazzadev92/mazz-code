/**
 * ======================================================================
 * FICHIER : packages/client/ui-sidebar-right/src/client/tab-inventory.ts
 * RÔLE : Inventaire de métadonnées des mises en page sauvegardées et adoptées sans monter leur contenu.
 * EN CLAIR : C'est l'inventaire de métadonnées. Il liste les mises en page sauvegardées et adoptées sans monter leur contenu,
 * permettant une prévisualisation rapide.
 * ENTRÉES : Aucune (lecture de l'inventaire uniquement).
 * SORTIES : Types de métadonnées de mise en page, fonctions de lecture.
 * DÉPEND DE : @deepseek-ai/dsh-client-store, @deepseek-ai/dsh-session/types, @deepseek-ai/dsh-client-ui-dockkit, ./persistence.ts
 * UTILISÉ PAR : stores.ts, service.ts
 * SI TU MODIFIES : Ne pas monter le contenu des mises en page dans cet inventaire.
 * NE TOUCHE PAS : La persistance de la barre latérale droite est gérée par persistence.ts.
 * COMMENT TESTER : pnpm run test:gui
 * PLAN : Phase 4 (coque trois volets, colonne droite)
 * ======================================================================
 */
/** Metadata inventory of saved and adopted layouts without mounting their content. */
import { createSnapshotStore, type ObservableSnapshot } from '@deepseek-ai/dsh-client-store'
import type { SessionId } from '@deepseek-ai/dsh-session/types'
import type { TabId, TabRecord } from '@deepseek-ai/dsh-client-ui-dockkit'
import { readSidebarLayout, sidebarPersistence } from './persistence.ts'

/** One open occurrence; resource recovery belongs to its kind's provider. */
export interface SidebarRightOpenTab {
  readonly sessionId: SessionId
  readonly tabId: TabId
  readonly kind: string
  readonly contentId: string
}

/** Derived membership only; layout stores remain the persisted authority. */
export class SidebarTabInventory {
  private readonly sessions = new Map<SessionId, readonly SidebarRightOpenTab[]>()
  private readonly snapshot = createSnapshotStore<readonly SidebarRightOpenTab[]>([])
  /** Read-only metadata observable shared with content providers. */
  readonly source: ObservableSnapshot<readonly SidebarRightOpenTab[]> = this.snapshot

  /** Read saved layouts once before the root service is published. */
  constructor() {
    try {
      if (typeof localStorage === 'undefined') return
      const keys = Array.from({ length: localStorage.length }, (_, index) => localStorage.key(index))
      for (const key of keys) {
        if (key === null || !key.startsWith(`${sidebarPersistence}.`)) continue
        const sessionId = key.slice(sidebarPersistence.length + 1) as SessionId
        const saved = readSidebarLayout(sessionId)
        if (saved !== undefined) this.sessions.set(sessionId, Object.values(saved.layout.tabs).map(tab => ({
          sessionId, tabId: tab.id, kind: tab.kind, contentId: tab.contentId,
        })))
      }
      this.publish()
    } catch (_storageUnavailable) { /* Adopted in-memory layouts still publish their open tabs. */ }
  }

  /**
   * Replace membership from the authoritative in-window store.
   * @param sessionId - adopted Session.
   * @param tabs - current committed records.
   */
  update(sessionId: SessionId, tabs: readonly TabRecord[]): void {
    this.sessions.set(sessionId, tabs.map(tab => ({ sessionId, tabId: tab.id, kind: tab.kind, contentId: tab.contentId })))
    this.publish()
  }

  /**
   * Forget a permanently cleared scope.
   * @param sessionId - removed Session scope.
   */
  remove(sessionId: SessionId): void { this.sessions.delete(sessionId); this.publish() }

  private publish(): void {
    const next = [...this.sessions.values()].flat()
    if (JSON.stringify(next) !== JSON.stringify(this.snapshot.getSnapshot())) this.snapshot.set(next)
  }
}
