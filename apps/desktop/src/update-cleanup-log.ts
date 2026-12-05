/**
 * ======================================================================
 * FICHIER : apps/desktop/src/update-cleanup-log.ts
 * RÔLE : Écrit des diagnostics durables sur les fichiers de mise à jour obsolètes qui n'ont pas pu être supprimés.
 * EN CLAIR : C'est un carnet de bord qui note quand le nettoyage des anciens fichiers de mise à jour échoue,
 *            pour pouvoir diagnostiquer plus tard sans exposer de données sensibles.
 * ENTRÉES : Répertoire de journal, échec de nettoyage (opération, chemin, erreur).
 * SORTIES : Interface UpdateCleanupFailure, fonction recordUpdateCleanupFailure().
 * DÉPEND DE : node:fs, node:path
 * UTILISÉ PAR : Coordonnateur de mise à jour Desktop, nettoyage de cache
 * SI TU MODIFIES : Ne jamais écrire de données utilisateur ou d'URL de mise à jour dans ce journal.
 * NE TOUCHE PAS : Le mode de fichier 0o600 et le format JSONL (une entrée par ligne).
 * COMMENT TESTER : pnpm test
 * PLAN : Mise à jour Desktop (P2 : pointer vers MAZZ ou désactiver proprement)
 * ======================================================================
 */
/** Durable, best-effort diagnostics for obsolete update files that could not be removed. */
import { appendFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

/** Filesystem operation on a retired target; not evidence that a future download will fail. */
export interface UpdateCleanupFailure {
  readonly operation: 'list' | 'remove'
  readonly path: string
  readonly error: unknown
}

/**
 * Flush one cleanup warning to disk; diagnostic failure falls back to stderr without reviving a target.
 * @param directory - Shell-owned log directory, outside the update cache.
 * @param failure - Failed cleanup operation; no update URL or settings contents.
 */
export function recordUpdateCleanupFailure(directory: string, failure: UpdateCleanupFailure): void {
  const error = failure.error
  const entry = { time: new Date().toISOString(), event: 'update-cache-cleanup-failed',
    operation: failure.operation, path: failure.path,
    code: error instanceof Error && 'code' in error ? String(error.code) : null,
    reason: error instanceof Error ? error.message : String(error) }
  try {
    mkdirSync(directory, { recursive: true })
    appendFileSync(join(directory, 'update-cleanup.jsonl'), `${JSON.stringify(entry)}\n`, { mode: 0o600, flush: true })
  } catch (logError) {
    console.error('desktop update: could not persist cleanup warning', entry, logError)
  }
}
