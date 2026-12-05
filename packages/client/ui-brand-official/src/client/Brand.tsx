/**
 * ======================================================================
 * FICHIER : packages/client/ui-brand-official/src/client/Brand.tsx
 * RÔLE : Fournit les composants visuels de marque (logo et nom « MAZZ CODE »).
 * EN CLAIR : C'est l'enseigne officielle affichée en haut de la barre latérale
 *            et au centre de l'écran d'accueil vide.
 * ENTRÉES : size (taille en pixels) et className (classe CSS optionnelle).
 * SORTIES : Composants React OfficialBrandMark, OfficialBrandName, OfficialHeroBrandMark.
 * DÉPEND DE : @deepseek-ai/dsh-client-ui-primitives, ./Brand.module.css
 * UTILISÉ PAR : packages/client/ui-brand-official/src/client/index.ts (injecté dans les slots sidebar).
 * SI TU MODIFIES : Remplace FishLogo par l'emblème Bioforge Leaf (P4.4) et vérifie D-04.
 * NE TOUCHE PAS : Les noms des 3 fonctions exportées (attendus par le plugin).
 * COMMENT TESTER : pnpm run typecheck
 * PLAN : P1.12, P4.4, D-04
 * ======================================================================
 */
import { FishLogo } from '@deepseek-ai/dsh-client-ui-primitives'
import type { HeroBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-conversation/client'
import type { SidebarBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-sidebar/client'
import css from './Brand.module.css'

// MAZZ-TODO[P4.4] : Remplacer FishLogo (identifiant hérité) par le composant d'emblème Bioforge Leaf.
/**
 * Render the MAZZ ÆNGENIUM hexagonal mark with the presentation requested by the sidebar.
 * @param props - Host-supplied mark presentation.
 * @returns the hexagonal brand mark.
 */
export function OfficialBrandMark({ size }: SidebarBrandMarkOwnerProps) {
  return <FishLogo size={size} /> // ← Affiche le pictogramme de marque à la taille demandée par la barre latérale.
}

/**
 * Affiche le nom typographique « MAZZ CODE » (mot + badge) dans la barre latérale.
 * Renvoie : élément JSX <span> stylisé par Brand.module.css.
 */
/**
 * Render the typographic MAZZ CODE brand wordmark without its independently slotted mark.
 * @returns the MAZZ CODE wordmark.
 */
export function OfficialBrandName() {
  // ← Affiche le nom « MAZZ » suivi du badge « CODE » dans un conteneur flex.
  return (
    <span className={css.wordmark}>
      <span className={css.name}>MAZZ</span>
      <span className={css.badge}>CODE</span>
    </span>
  )
}

/**
 * Affiche la marque sur l'écran d'accueil d'une nouvelle conversation vide.
 * Reçoit : size (taille) et className (classe CSS de positionnement).
 * Renvoie : le composant pictogramme de marque.
 */
/**
 * Render the MAZZ ÆNGENIUM hexagonal mark for the blank conversation hero.
 * @param props - Host-supplied size and layout class.
 * @returns the hexagonal brand mark.
 */
export function OfficialHeroBrandMark({ size, className }: HeroBrandMarkOwnerProps) {
  return <FishLogo size={size} className={className} /> // ← Affiche le pictogramme grand format sur l'accueil vide.
}
