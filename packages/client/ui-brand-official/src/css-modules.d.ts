/**
 * ======================================================================
 * FICHIER : packages/client/ui-brand-official/src/css-modules.d.ts
 * RÔLE : Déclaration de module TypeScript pour les fichiers CSS Modules.
 * EN CLAIR : C'est la déclaration de type qui permet d'importer des fichiers .module.css dans TypeScript. Elle déclare que
 * chaque fichier CSS Module exporte un objet de classes par nom.
 * ENTRÉES : Aucune (déclaration de module uniquement).
 * SORTIES : Déclaration declare module '*.module.css' avec export default classes.
 * DÉPEND DE : aucune
 * UTILISÉ PAR : tous les composants qui importent des .module.css dans ce paquet
 * SI TU MODIFIES : Ne pas modifier cette déclaration ; elle est standard pour les CSS Modules.
 * NE TOUCHE PAS : Ce fichier est partagé avec d'autres paquets ui-*.
 * COMMENT TESTER : pnpm run typecheck
 * PLAN : Phase 4 (coque trois volets, marque)
 * ======================================================================
 */
declare module '*.module.css' {
  const classes: Record<string, string>
  export default classes
}
