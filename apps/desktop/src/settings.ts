/**
 * ======================================================================
 * FICHIER : apps/desktop/src/settings.ts
 * RÔLE : Lit les préférences de démarrage optionnelles d'Electron (sans bloquer l'app).
 * EN CLAIR : Au démarrage, Electron vérifie un petit fichier de réglages locaux ;
 *            si le fichier est absent ou abîmé, il utilise des valeurs sûres par défaut.
 * ENTRÉES : Dossier userData d'Electron (chemin sur disque).
 * SORTIES : Objet DesktopSettings avec les préférences validées.
 * DÉPEND DE : ./settings-file.ts
 * UTILISÉ PAR : apps/desktop/src/main.ts
 * SI TU MODIFIES : Ne fais jamais planter le démarrage si une préférence est invalide.
 * NE TOUCHE PAS : Le repli sécurisé { allowTestAuthPopupWindow: false }.
 * COMMENT TESTER : pnpm test
 * PLAN : Socle Desktop
 * ======================================================================
 */
/** Startup policy for optional Electron shell preferences, independent of the Host. */
import { DesktopSettingsFile, type DesktopUpdatePreferences } from './settings-file.ts'

/** Resolved popup preference; channel failures do not disable a valid popup preference. */
export interface DesktopSettings {
  readonly updates: Pick<DesktopUpdatePreferences, 'allowTestAuthPopupWindow'> // ← Autorisation d'ouvrir une fenêtre popup de test pour l'authentification.
}

/**
 * Initialise le fichier de réglages Desktop et lit la préférence de popup.
 * Reçoit : userData (dossier des données Electron).
 * Renvoie : promesse avec DesktopSettings (false par défaut en cas d'erreur).
 * Effets de bord : peut créer/lire le fichier de réglages et afficher un console.warn.
 */
/**
 * Initialize the shared document explicitly at startup, then resolve the popup preference.
 * @param userData - Electron userData, independent of DSH_HOME.
 * @returns Validated popup preference, or false with a diagnostic on failure; changes require restart.
 */
export async function readDesktopSettings(userData: string): Promise<DesktopSettings> {
  const file = new DesktopSettingsFile(userData) // ← Prépare l'objet qui gère le fichier de réglages dans userData.
  const result = await file.initialize() // ← Crée le fichier s'il n'existe pas encore et lit son contenu.
  const preference = result.kind === 'ready' ? result.fields.allowTestAuthPopupWindow : undefined // ← Extrait le champ voulu si le fichier est lisible.
  if (preference?.kind === 'valid') return { updates: { allowTestAuthPopupWindow: preference.value } } // ← Retourne la valeur validée si elle est correcte.
  const error = result.kind === 'error' ? result.error : preference?.kind === 'invalid' ? preference.error : undefined // ← Récupère l'éventuelle erreur de lecture ou de format.
  if (error) { // ← Si quelque chose a échoué, on prévient dans la console sans bloquer l'application.
    try { console.warn(`desktop settings: ${file.path}: using defaults because settings could not be loaded`, error) } catch (_logError) {
      // Optional popup settings remain disabled even when diagnostic output is unavailable.
    }
  }
  return { updates: { allowTestAuthPopupWindow: false } } // ← Valeur de repli sûre : popup désactivée.
}
