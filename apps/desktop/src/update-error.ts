/**
 * ======================================================================
 * FICHIER : apps/desktop/src/update-error.ts
 * RÔLE : Définit les erreurs de préparation de mise à jour et les détails de défaillance de téléchargement.
 * EN CLAIR : C'est le traducteur des problèmes de mise à jour : il transforme une erreur système
 *            (espace disque, permission, fichier verrouillé) en un message compréhensible pour l'UI.
 * ENTRÉES : Erreur de téléchargement ou de système de fichiers, type de préparation de mise à jour.
 * SORTIES : Classe DesktopUpdatePreparationError, fonction downloadFailureDetails().
 * DÉPEND DE : ./ipc.ts (types DesktopUpdatePreparationFailureKind, DesktopUpdateState)
 * UTILISÉ PAR : apps/desktop/src/update-window.ts, gestionnaires de mise à jour Desktop
 * SI TU MODIFIES : Ne jamais déduire une cause à partir d'une ancienne échec de nettoyage.
 * NE TOUCHE PAS : La liste des codes d'erreur système mappés (ENOSPC, EACCES, EPERM, EROFS, EBUSY).
 * COMMENT TESTER : pnpm test
 * PLAN : Mise à jour Desktop (P2 : pointer vers MAZZ ou désactiver proprement)
 * ======================================================================
 */
/** Localized update preparation failures with separately displayed diagnostics. */
import type { DesktopUpdatePreparationFailureKind, DesktopUpdateState } from './ipc.ts'

/** Only explicitly safe main-process facts may be exposed as technical details. */
export class DesktopUpdatePreparationError extends Error {
  /**
   * @param kind - Stable preparation cause shared by native and Web presentations.
   * @param message - Locale-owned recovery guidance.
   * @param technicalDetails - Main-owned facts, excluding raw subprocess output and credentials.
   */
  constructor(readonly kind: DesktopUpdatePreparationFailureKind, message: string, readonly technicalDetails?: string) { super(message) }
}

/**
 * Preserve current download diagnostics; never infer a cause from an older cleanup failure.
 * @param error - Rejected updater download or filesystem error.
 * @returns Structured filesystem cause when supplied by the failing operation.
 */
export function downloadFailureDetails(error: unknown): Pick<DesktopUpdateState, 'downloadFailure' | 'technicalDetails'> {
  if (!(error instanceof Error) || !('code' in error) || typeof error.code !== 'string') return {}
  const code = error.code
  const kind = code === 'ENOSPC' ? 'space' : ['EACCES', 'EPERM', 'EROFS'].includes(code) ? 'permission' : code === 'EBUSY' ? 'busy' : undefined
  const path = 'path' in error && typeof error.path === 'string' ? error.path : undefined
  const destination = 'dest' in error && typeof error.dest === 'string' ? error.dest : undefined
  return {
    ...(kind === undefined ? {} : { downloadFailure: kind }),
    technicalDetails: [code, error.message, path, destination].filter(value => value !== undefined).join('\n'),
  }
}
