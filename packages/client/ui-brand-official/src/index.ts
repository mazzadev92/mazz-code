/**
 * ======================================================================
 * FICHIER : packages/client/ui-brand-official/src/index.ts
 * RÔLE : Point d'entrée node-half du plugin de marque officielle.
 * EN CLAIR : C'est le point d'entrée Node du plugin de marque. Son apply vide donne au Loader une ligne côté host tandis que la
 * moitié navigateur est expédiée via exports["./client"].
 * ENTRÉES : Aucune (apply vide).
 * SORTIES : Fonction apply() vide.
 * DÉPEND DE : @deepseek-ai/cordis (indirectement via le client)
 * UTILISÉ PAR : Cordis Loader (chargement du plugin ui-brand-official)
 * SI TU MODIFIES : Ce fichier ne doit pas contenir de logique métier ; toute la présentation est dans src/client/.
 * NE TOUCHE PAS : L'apply vide est intentionnel — ce paquet contribue uniquement la présentation navigateur.
 * COMMENT TESTER : pnpm run typecheck
 * PLAN : Phase 4 (coque trois volets, marque)
 * ======================================================================
 */
/**
 * Official browser-brand plugin, node half. The empty apply gives Loader a
 * host-side row while the browser half ships through `exports["./client"]`.
 */

/** Host plugin body — this package contributes browser presentation only. */
export function apply(): void {}
