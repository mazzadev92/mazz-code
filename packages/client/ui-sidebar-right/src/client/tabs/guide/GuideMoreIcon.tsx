/**
 * ======================================================================
 * FICHIER : packages/client/ui-sidebar-right/src/client/tabs/guide/GuideMoreIcon.tsx
 * RÔLE : Œuvre d'art du designer utilisée uniquement par la carte Outils Plus de la barre latérale droite.
 * EN CLAIR : C'est l'icône "More tools" du guide. Elle rend le glyphes Plus conçus par le designer à sa taille et son encre
 * d'auteur.
 * ENTRÉES : Aucune (composant d'icône uniquement).
 * SORTIES : Composant React GuideMoreIcon qui rend l'icône.
 * DÉPEND DE : react, @deepseek-ai/dsh-client-ui-primitives
 * UTILISÉ PAR : SidebarRight.tsx (carte Outils Plus)
 * SI TU MODIFIES : Ne pas modifier le design sans approbation du designer.
 * NE TOUCHE PAS : L'œuvre d'art est fournie par le designer, taille et encre d'auteur.
 * COMMENT TESTER : pnpm run test:gui (vérification visuelle)
 * PLAN : Phase 4 (coque trois volets, colonne droite)
 * ======================================================================
 */
/** Designer-supplied artwork used only by the right-sidebar More tools card. */

/**
 * Render the More tools glyph at its authored size and ink.
 * @returns Decorative 22px More tools artwork.
 */
export function GuideMoreIcon() {
  return <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"
    stroke="#A6B2C7" strokeWidth="1.38181" aria-hidden="true" focusable="false">
    <path d="M5.45873 5.04102H7.90157C8.57615 5.04102 9.123 5.58787 9.123 6.26244V8.70528C9.123 9.37986 8.57615 9.92671 7.90157 9.92671H5.45873C4.78415 9.92671 4.2373 9.37986 4.2373 8.70528V6.26244C4.2373 5.58787 4.78415 5.04102 5.45873 5.04102Z" />
    <path d="M5.45873 12.9805H7.90157C8.57615 12.9805 9.123 13.5273 9.123 14.2019V16.6447C9.123 17.3193 8.57615 17.8662 7.90157 17.8662H5.45873C4.78415 17.8662 4.2373 17.3193 4.2373 16.6447V14.2019C4.2373 13.5273 4.78415 12.9805 5.45873 12.9805Z" />
    <path d="M13.3992 12.9805H15.842C16.5166 12.9805 17.0634 13.5273 17.0634 14.2019V16.6447C17.0634 17.3193 16.5166 17.8662 15.842 17.8662H13.3992C12.7246 17.8662 12.1777 17.3193 12.1777 16.6447V14.2019C12.1777 13.5273 12.7246 12.9805 13.3992 12.9805Z" />
    <path d="M15.0692 3.86523V6.91879M15.0692 6.91879V9.97235M15.0692 6.91879H12.0156M15.0692 6.91879H18.1227" />
  </svg>
}
