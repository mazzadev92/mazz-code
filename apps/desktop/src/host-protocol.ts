/**
 * ======================================================================
 * FICHIER : apps/desktop/src/host-protocol.ts
 * RÔLE : Définit le numéro de version du protocole entre Desktop et le processus Host.
 * EN CLAIR : C'est le numéro de langue commune entre la fenêtre Electron et
 *            le moteur en arrière-plan pour vérifier qu'ils se comprennent.
 * ENTRÉES : Aucune.
 * SORTIES : Constante DESKTOP_HOST_PROTOCOL_VERSION.
 * DÉPEND DE : Aucun fichier.
 * UTILISÉ PAR : apps/desktop/src/host-process.ts et scripts de release.
 * SI TU MODIFIES : Ne change ce chiffre que si tu modifies le format des messages IPC/Host.
 * NE TOUCHE PAS : La valeur numérique (5) sans mettre à jour le Host en même temps.
 * COMMENT TESTER : pnpm run typecheck
 * PLAN : Socle Desktop
 * ======================================================================
 */
/** Release metadata for the Desktop Host lifecycle protocol. */

/** Lifecycle protocol generation recorded in Desktop release metadata. */
export const DESKTOP_HOST_PROTOCOL_VERSION = 5 as const // ← Version figée du protocole de dialogue entre Electron et le Host.
