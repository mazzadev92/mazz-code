/**
 * ======================================================================
 * FICHIER : apps/desktop/src/update-window.ts
 * RÔLE : Prépare la fenêtre native avant qu'une confirmation de mise à jour puisse arrêter l'Host.
 * EN CLAIR : Avant d'installer une mise à jour sur macOS, l'application quitte le mode plein écran
 *            proprement. Si la fenêtre est fermée ou que la transition prend trop de temps,
 *            l'installation est annulée.
 * ENTRÉES : Fenêtre BrowserWindow (ou sous-ensemble de ses méthodes), message de délai localisé.
 * SORTIES : Booléen indiquant si la fenêtre a survécu à la transition ; peut lever DesktopUpdatePreparationError.
 * DÉPEND DE : electron (BrowserWindow), ./update-error.ts (DesktopUpdatePreparationError)
 * UTILISÉ PAR : Coordonnateur de mise à jour Desktop, fenêtre de confirmation d'installation
 * SI TU MODIFIES : Ne jamais autoriser l'installation uniquement parce qu'un délai est écoulé.
 * NE TOUCHE PAS : Le délai de 5 secondes (FULLSCREEN_EXIT_TIMEOUT_MS) et la logique de nettoyage des événements.
 * COMMENT TESTER : pnpm test
 * PLAN : Mise à jour Desktop (P2 : pointer vers MAZZ ou désactiver proprement)
 * ======================================================================
 */
/** Native window preparation before an update confirmation can stop the Host. */
import type { BrowserWindow } from 'electron'
import { DesktopUpdatePreparationError } from './update-error.ts'

type UpdateWindow = Pick<BrowserWindow, 'isDestroyed' | 'isFullScreen' | 'setFullScreen'> & Pick<NodeJS.EventEmitter, 'once' | 'off'>

const FULLSCREEN_EXIT_TIMEOUT_MS = 5000

/**
 * Leave macOS fullscreen before displaying installation confirmation.
 * @param window - Product window that owns the update confirmation.
 * @param timeoutMessage - Locale-owned guidance to exit fullscreen and retry.
 * @returns Whether the window survived the completed native transition; destruction cancels installation.
 * @throws {DesktopUpdatePreparationError} If macOS does not report completion within five seconds.
 */
export async function prepareDesktopUpdateWindow(window: UpdateWindow, timeoutMessage: string): Promise<boolean> {
  if (window.isDestroyed()) return false
  if (process.platform !== 'darwin' || !window.isFullScreen()) return true
  return new Promise<boolean>((resolve, reject) => {
    const cleanup = (): void => {
      clearTimeout(deadline)
      window.off('leave-full-screen', left)
      window.off('closed', closed)
    }
    const left = (): void => { cleanup(); resolve(true) }
    const closed = (): void => { cleanup(); resolve(false) }
    // Bound a missing native completion event; elapsed time never authorizes installation.
    const deadline = setTimeout(() => { cleanup(); reject(new DesktopUpdatePreparationError('fullscreen-timeout', timeoutMessage)) }, FULLSCREEN_EXIT_TIMEOUT_MS)
    window.once('leave-full-screen', left)
    window.once('closed', closed)
    try { window.setFullScreen(false) }
    catch (error) { cleanup(); throw error }
  })
}
