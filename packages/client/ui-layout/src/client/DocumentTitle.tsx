/**
 * ======================================================================
 * FICHIER : packages/client/ui-layout/src/client/DocumentTitle.tsx
 * RÔLE : Met à jour dynamiquement le titre de l'onglet du navigateur ou de la fenêtre.
 * EN CLAIR : Ce composant invisible surveille la session ouverte et écrit son nom
 *            dans l'onglet du navigateur (ex. « Ma tâche — MAZZ CODE »).
 * ENTRÉES : useSessions, usePanelInfo, productTitle (nom du produit).
 * SORTIES : Aucun élément visuel (retourne null), modifie document.title.
 * DÉPEND DE : react, @deepseek-ai/dsh-client-ui-slots
 * UTILISÉ PAR : packages/client/ui-layout/src/client/AppFrame.tsx
 * SI TU MODIFIES : Vérifie que productTitle passé depuis le parent vaut bien « MAZZ CODE ».
 * NE TOUCHE PAS : Le nettoyage () => { document.title = productTitle } au démontage.
 * COMMENT TESTER : pnpm run typecheck
 * PLAN : P1.5
 * ======================================================================
 */
/** Browser title selection follows the active main panel without subscribing the frame. */
import { useEffect } from 'react'
import type { PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'

/** Props for the browser title projection. */
export type DocumentTitleProps = Pick<PropsRuntime<'root'>, 'useSessions' | 'usePanelInfo'> & {
  /** Build-configured or localized product title. */
  productTitle: string // ← Nom du produit affiché en suffixe dans l'onglet (ex. « MAZZ CODE »).
}

/**
 * Met à jour le titre du document HTML selon la session active.
 * Reçoit : useSessions, usePanelInfo et productTitle.
 * Renvoie : null (composant sans rendu visuel).
 * Effets de bord : modifie document.title.
 */
// MAZZ-TODO[P1.5] : S'assurer que productTitle reçu vaut « MAZZ CODE » partout.
/**
 * Project the selected durable session title into the browser title and
 * restore the build-selected product title when unmounted.
 * @param props - Selected session title projection.
 * @returns No rendered content.
 */
export function DocumentTitle({ useSessions, usePanelInfo, productTitle }: DocumentTitleProps): null {
  // ← N'affiche le titre de session que si aucun panneau secondaire plein écran n'est actif.
  const showSessionTitle = usePanelInfo(info => info.activePanelId === null)
  const title = useSessions((state) => { // ← Cherche le titre de la session actuellement affichée dans la vue principale.
    const current = Object.values(state.byId)
      .find(session => (session.retainedBy.mainView ?? 0) > 0)?.id // ← Repère l'identifiant de la session retenue par la vue principale.
    return !showSessionTitle || current === undefined ? undefined : state.byId[current]?.title // ← Retourne son titre ou undefined.
  })
  useEffect(() => { // ← Synchronise document.title à chaque changement de titre ou de nom de produit.
    document.title = title === undefined ? productTitle : `${title} — ${productTitle}` // ← Formate « Titre — Produit » ou juste « Produit ».
    return () => { document.title = productTitle } // ← Restaure le titre du produit quand le composant disparaît.
  }, [productTitle, title])
  return null // ← Ce composant ne dessine rien dans la page.
}
