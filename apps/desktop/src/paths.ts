/**
 * ======================================================================
 * FICHIER : apps/desktop/src/paths.ts
 * RÔLE : Calcule les chemins de dossiers utilisés par l'application Desktop.
 * EN CLAIR : C'est le GPS interne d'Electron : il dit où ranger le profil
 *            Desktop et le fichier verrou qui empêche de lancer deux fois l'app.
 * ENTRÉES : Chemin racine utilisateur (par défaut resolveDshHome()).
 * SORTIES : Objet DesktopPaths contenant { profile, lock }.
 * DÉPEND DE : node:path, @deepseek-ai/dsh-home-paths
 * UTILISÉ PAR : apps/desktop/src/main.ts
 * SI TU MODIFIES : Attention, changer ces chemins déplace les données utilisateur
 *                  existantes (prévoir une migration selon le plan P1/P2).
 * NE TOUCHE PAS : La structure { profile, lock } attendue par main.ts.
 * COMMENT TESTER : pnpm test
 * PLAN : P1.5, P2
 * ======================================================================
 */
/** Filesystem ownership for the Electron-managed desktop installation. */

import { join } from 'node:path'
import { resolveDshHome } from '@deepseek-ai/dsh-home-paths'

/** Stable desktop installation paths under the shared Harness home. */
export interface DesktopPaths {
  readonly profile: string // ← Dossier où sont stockés les réglages du profil Desktop.
  readonly lock: string // ← Fichier verrou garantissant une seule instance Desktop active.
}

/**
 * Calcule les chemins propres à l'application Desktop dans le dossier utilisateur.
 * Reçoit : dshHome (chemin racine des données, optionnel).
 * Renvoie : objet immuable { profile, lock }.
 * Effets de bord : aucun (calcul pur de chemins).
 */
// MAZZ-TODO[P1.5] : Migrer le dossier racine utilisateur vers %USERPROFILE%\.mazz lors du renommage des données.
export function resolveDesktopPaths(dshHome: string = resolveDshHome()): DesktopPaths {
  return {
    profile: join(dshHome, 'profiles', 'desktop'), // ← Construit <racine>/profiles/desktop.
    lock: join(dshHome, 'profiles', 'desktop', 'lock'), // ← Construit <racine>/profiles/desktop/lock.
  }
}
