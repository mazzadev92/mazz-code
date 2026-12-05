/**
 * ======================================================================
 * FICHIER : packages/client/ui-sidebar-right/src/client/labels.ts
 * RÔLE : Libellés du kit de docking, dans la langue du produit.
 * EN CLAIR : C'est le traducteur des mots du kit de docking (panneaux, séparations, fermeture d'onglet, etc.). Le kit ne rend
 * aucun mot de lui-même ; tous les libellés viennent de ce fichier via les dictionnaires de locales.ts.
 * ENTRÉES : Fonction de traduction t, raccourcis clavier optionnels.
 * SORTIES : Fonction dockLabels() renvoyant un objet DockLabels complet.
 * DÉPEND DE : @deepseek-ai/dsh-client-ui-slots, @deepseek-ai/dsh-client-ui-dockkit, @deepseek-ai/dsh-client-locale/client
 * UTILISÉ PAR : SidebarRight.tsx (via intentsFor / labels)
 * SI TU MODIFIES : Toute nouvelle clé du kit doit être ajoutée ici ET dans locales.ts.
 * NE TOUCHE PAS : La structure de retour qui doit correspondre au type DockLabels.
 * COMMENT TESTER : pnpm run test:gui
 * PLAN : Phase 4 (coque trois volets, colonne droite)
 * ======================================================================
 */
/**
 * The docking kit's vocabulary, in the product's language.
 *
 * The kit renders no string of its own, so every word a user reads inside it is
 * handed over from here. This is a projection of the dictionary, not a second
 * home for copy: the strings live in `locales.ts`.
 */
import type { ShortcutCatalogEntry } from '@deepseek-ai/dsh-client-shortcuts/client'
import type { DockLabels } from '@deepseek-ai/dsh-client-ui-dockkit'
import type { TranslateNS } from '@deepseek-ai/dsh-client-locale/client'

/**
 * Project the dictionary into the kit's label contract.
 *
 * Called during render, so a language change reaches the kit with the next one —
 * the kit caches no copy to invalidate.
 * @param t - namespace-bound translate.
 * @param split - effective split binding, when available.
 * @param close - effective page-close binding, when available.
 * @returns every string the kit renders.
 */
export function dockLabels(t: TranslateNS<'sidebarRight'>, split?: ShortcutCatalogEntry, close?: ShortcutCatalogEntry): DockLabels {
  return {
    emptyPane: t('dock.emptyPane'),
    splitPane: t('dock.splitPane'),
    splitPaneShortcut: split?.aria,
    splitPaneKeys: split?.keys,
    splitPaneDisabled: t('dock.splitPaneDisabled'),
    splitPaneNarrow: t('dock.splitPaneNarrow'),
    closeTab: t('dock.closeTab'),
    closeTabShortcut: close?.aria,
    closeTabKeys: close?.keys,
    addTab: t('dock.addTab'),
    dockFloat: t('dock.dockFloat'),
    closeFloat: t('dock.closeFloat'),
    dropZone: {
      center: t('dock.drop.center'),
      left: t('dock.drop.left'),
      right: t('dock.drop.right'),
      top: t('dock.drop.top'),
      bottom: t('dock.drop.bottom'),
    },
  }
}
