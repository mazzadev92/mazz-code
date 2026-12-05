/**
 * ======================================================================
 * FICHIER : apps/desktop/electron-builder.config.mjs
 * RÔLE : Point d'entrée de la configuration de l'installeur Windows (Electron Builder).
 * EN CLAIR : C'est la fiche de fabrication de l'installeur .exe et de la version
 *            portable : elle délègue la construction des réglages à scripts/electron-builder-config.mjs.
 * ENTRÉES : Variables d'environnement de build éventuelles.
 * SORTIES : Objet de configuration exporté par défaut pour electron-builder.
 * DÉPEND DE : ./scripts/electron-builder-config.mjs
 * UTILISÉ PAR : Commande pnpm run package:desktop.
 * SI TU MODIFIES : Les changements d'identité (nom, appId, icônes) se font surtout
 *                  dans ./scripts/electron-builder-config.mjs.
 * NE TOUCHE PAS : L'export nommé createElectronBuilderConfig (utilisé par les tests).
 * COMMENT TESTER : pnpm run build:desktop
 * PLAN : P1.5, P8.1
 * ======================================================================
 */
// MAZZ-TODO[P1.5] : Vérifier que scripts/electron-builder-config.mjs utilise l'appId et le nom MAZZ CODE.
/** Ordinary release entry; qualification imports the environment-independent factory. */
import { createElectronBuilderConfig } from './scripts/electron-builder-config.mjs' // ← Importe la fonction qui construit la configuration complète de packaging.

export { createElectronBuilderConfig } // ← Ré-exporte la fabrique pour les scripts de vérification et tests.
export default createElectronBuilderConfig() // ← Exporte la configuration active utilisée par Electron Builder.
