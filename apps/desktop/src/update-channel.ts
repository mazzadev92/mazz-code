/**
 * ======================================================================
 * FICHIER : apps/desktop/src/update-channel.ts
 * RÔLE : Lit le canal de mise à jour scellé dans le manifeste de l'application installée.
 * EN CLAIR : C'est l'interrupteur nuit/stable qui dit à l'application de bureau
 *            quel flux de mises à jour utiliser. Il est gravé dans le manifeste à l'installation.
 * ENTRÉES : Manifeste de l'application (objet analysé).
 * SORTIES : Type DesktopUpdateChannel et fonction desktopUpdateChannel() renvoyant 'nightly' ou 'stable'.
 * DÉPEND DE : ./settings-file.ts (type DesktopUpdatePreferences)
 * UTILISÉ PAR : Gestionnaire de mise à jour Desktop, écrans de réglages de mise à jour
 * SI TU MODIFIES : Une valeur de canal invalide doit être rejetée, pas silencieusement modifiée.
 * NE TOUCHE PAS : La valeur par défaut 'nightly' pour les anciens manifestes sans champ explicite.
 * COMMENT TESTER : pnpm test
 * PLAN : Mise à jour Desktop (P2 : pointer vers les canaux MAZZ ou désactiver proprement)
 * ======================================================================
 */
/** Resolve the update channel sealed into the installed application manifest. */
import type { DesktopUpdatePreferences } from './settings-file.ts'

/** Installer-owned channel, independent of release version and upload environment. */
export type DesktopUpdateChannel = DesktopUpdatePreferences['channel']

/**
 * Read the packaged channel; older manifests retain their existing nightly behavior.
 * @param manifest Parsed application manifest.
 * @returns Validated channel. Invalid explicit values reject instead of changing feeds.
 */
export function desktopUpdateChannel(manifest: unknown): DesktopUpdateChannel {
  if (typeof manifest !== 'object' || manifest === null) throw new Error('desktop update: invalid application manifest')
  if (!('dshDesktopUpdateChannel' in manifest)) return 'nightly'
  const channel = manifest.dshDesktopUpdateChannel
  if (channel !== 'nightly' && channel !== 'stable') throw new Error('desktop update: invalid packaged channel')
  return channel
}
