/**
 * ======================================================================
 * FICHIER : packages/client/ui-sidebar-right/src/client/tab-info.ts
 * RÔLE : Informations d'onglet détenues par le slot, dérivées du store lié au framework et des hooks de navigation.
 * EN CLAIR : C'est l'information d'onglet dérivée. Elle fournit les métadonnées d'onglet (raccourcis, recherche dans le panneau
 * de docking) dérivées du store et des hooks liés au framework.
 * ENTRÉES : Catalogue de raccourcis, hooks de navigation.
 * SORTIES : Fonctions pour trouver les panneaux d'onglet et lire les informations.
 * DÉPEND DE : @deepseek-ai/dsh-client-shortcuts/client, react, @deepseek-ai/dsh-client-ui-dockkit
 * UTILISÉ PAR : SidebarRight.tsx, service.ts
 * SI TU MODIFIES : Toute nouvelle information d'onglet doit être dérivée, non stockée séparément.
 * NE TOUCHE PAS : findTabPane provient du kit de docking.
 * COMMENT TESTER : pnpm run test:gui
 * PLAN : Phase 4 (coque trois volets, colonne droite)
 * ======================================================================
 */
/** Slot-owned tab information derived from framework-bound store and navigation hooks. */
import type { ShortcutCatalogEntry } from '@deepseek-ai/dsh-client-shortcuts/client'
import { useMemo } from 'react'
import { findTabPane } from '@deepseek-ai/dsh-client-ui-dockkit'
import type { TabId } from '@deepseek-ai/dsh-client-ui-dockkit'
import type { KeyedSnapshotSelectorHook, PropsStore, SlotHookFactory } from '@deepseek-ai/dsh-client-ui-slots'
import type { SidebarRightTabActions, SidebarRightTabNavigation, UseSidebarRightTabInfo } from './contract/slots.ts'
import type { createSidebarRightStore } from './stores.ts'

/** Stable dispatch identity and framework hooks; never passed as tab component props. */
export interface TabHookContext {
  readonly shortcuts: readonly ShortcutCatalogEntry[]
  readonly tabId: TabId
  readonly title: boolean
  readonly fullscreen: boolean
  readonly active: boolean
  readonly signal: AbortSignal
  readonly actions: SidebarRightTabActions
  readonly useStore: PropsStore<ReturnType<typeof createSidebarRightStore>>['useStore']
  readonly useTabNavigation: KeyedSnapshotSelectorHook<SidebarRightTabNavigation>
}

/**
 * Bind a tab occurrence without subscribing or creating records during factory evaluation.
 * @param standard - framework session identity.
 * @param context - stable record lifetime and framework-bound readers.
 * @returns the tab information hook.
 */
export const tabInfoFactory: SlotHookFactory<'sidebar.right.pane.tab', UseSidebarRightTabInfo> = (standard, context) => {
  const { sessionId } = standard
  const { tabId, title, fullscreen, active, signal, actions, useStore, useTabNavigation, shortcuts } = context
  return function useTabInfo() {
    const layout = useStore(state => state.bySession[sessionId]?.layout)
    const navigation = useTabNavigation(tabId)
    return useMemo(() => {
      const tab = layout?.tabs[tabId]
      if (layout === undefined || tab === undefined || navigation === undefined) {
        throw new Error(`sidebarRight: tab "${tabId}" is not committed in session "${sessionId}"`)
      }
      const pane = findTabPane(layout, tabId)
      return {
        sidebar: { expanded: layout.expanded, fullscreen },
        panel: { id: pane.id, isFloating: pane.host === 'float' },
        tab: {
          ...tab,
          visible: active && (pane.host === 'float' || (layout.expanded && (title || pane.activeTabId === tabId))),
          navigation,
          signal,
          actions,
          refreshShortcut: shortcuts.find(row => row.id === 'page.refresh'),
        },
      }
    }, [layout, navigation, tabId, title, fullscreen, active, signal, actions, shortcuts])
  }
}

/**
 * Forward the framework-bound tab hook to guide content.
 * @param _standard - the guide's framework standard props.
 * @param useTabInfo - the enclosing tab's framework-bound reader.
 * @returns the same reader for the replacement.
 */
export const guideTabInfoFactory =
  (_standard: unknown, useTabInfo: UseSidebarRightTabInfo): UseSidebarRightTabInfo => useTabInfo
