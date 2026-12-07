#!/usr/bin/env node
/**
 * ======================================================================
 * FICHIER : apps/cli/src/bin.ts
 * RÔLE : Point d'entrée principal de la ligne de commande (CLI).
 * EN CLAIR : C'est le standard téléphonique du terminal. Quand tu tapes
 *            la commande dans PowerShell, ce fichier lit tes options et
 *            aiguille vers le bon mode (serveur web, plugin ou config).
 * ENTRÉES : Arguments du terminal (process.argv) et options d'installation.
 * SORTIES : Lancement du profil demandé ou code de sortie (0 = OK, 1 = erreur).
 * DÉPEND DE : @deepseek-ai/dsh-app-boot, @deepseek-ai/dsh-home-paths, ./args.ts
 * UTILISÉ PAR : apps/cli/package.json (champ "bin"), tâches VS Code.
 * SI TU MODIFIES : Tu peux ajouter des commentaires ou changer le nom de la
 *                  commande selon P1.4 (avec apps/cli/package.json).
 * NE TOUCHE PAS : L'ordre d'appel de import.meta.main ni la gestion StartupError.
 * COMMENT TESTER : node --import tsx/esm apps/cli/src/bin.ts --help
 * PLAN : P1.3, P1.4
 * ======================================================================
 */
/**
 * Command-line entry for dsh.
 * @module @deepseek-ai/dsh/bin
 */

/* v8 ignore file -- built-bin acceptance exercises this self-executing dispatch. */

import { getDshRuntimeVersion, loadLayeredEnv, StartupError } from '@deepseek-ai/dsh-app-boot'
import { resolveDshHome } from '@deepseek-ai/dsh-home-paths'
import { parseDshArgs } from './args.ts'
import { reportStartupFailure } from './startup-diagnostics.ts'
import type { RunProfileOptions } from './profile-boot.ts'

/** Installation-owned dependencies supplied by a packaged CLI launcher. */
export type RunCliOptions = Pick<RunProfileOptions, 'packageManager'> & {
  /** Permit plugin commands for Desktop's existing profile; reserved for its installed carrier. */
  manageDesktopProfile?: boolean
}

/**
 * Run the public dsh command-line interface.
 * @param options - Package runtime and Desktop profile access supplied by the installation.
 * @returns a promise that settles when the selected command mode finishes.
 */
/**
 * Point d'entrée principal de la CLI : analyse les arguments et lance le mode choisi.
 * Reçoit : options d'installation (gestionnaire de paquets, accès profil desktop).
 * Renvoie : une promesse résolue quand la commande choisie se termine.
 * Effets de bord : peut démarrer un serveur web, afficher sur la console ou quitter avec process.exit(1).
 * Erreurs possibles : StartupError (affichée proprement puis arrêt) ou erreur inattendue.
 */
// MAZZ-TODO[P1.4] : Renommer la commande héritée vers « mazz » (avec apps/cli/package.json et args.ts).
export async function runCli(options: RunCliOptions = {}): Promise<void> {
  const version = getDshRuntimeVersion() // ← Lit le numéro de version actuel de l'application.
  const { manageDesktopProfile, ...profileOptions } = options // ← Sépare le droit de gérer le profil Desktop des autres options.
  // ← Découpe les mots tapés dans le terminal pour savoir quel mode lancer.
  const invocation = parseDshArgs(process.argv.slice(2), version, manageDesktopProfile)

  switch (invocation.mode) { // ← Aiguille selon le mode détecté (profil, plugin ou export de configuration).
    case 'profile': {
      const { runProfile } = await import('./profile-boot.ts') // ← Charge le lanceur de profil uniquement quand on en a besoin (démarrage plus rapide).
      try {
        await runProfile({ // ← Démarre l'application avec les variables d'environnement et les arguments choisis.
          environment: loadLayeredEnv('dsh'), // ← Charge les variables d'environnement par couches (MAZZ-TODO[P1.4] : préfixe hérité).
          profile: invocation.profile, // ← Nom du profil à démarrer (ex. "web").
          fromDefaultProfile: invocation.fromDefaultProfile, // ← Indique si on part du profil par défaut.
          patchFiles: invocation.patches, // ← Fichiers de surcharge de configuration éventuels.
          args: invocation.args, // ← Arguments restants transmis au profil (ex. --port 3080).
          ...profileOptions,
        })
      } catch (error) {
        if (!(error instanceof StartupError)) throw error // ← Laisse remonter les bugs imprévus pour ne pas les masquer.
        // ← Affiche un diagnostic lisible pour une erreur de démarrage connue.
        await reportStartupFailure(error, { home: resolveDshHome(), version, profile: invocation.profile })
        process.exit(1) // ← Signale au terminal que le démarrage a échoué.
      }
      break
    }
    case 'plugin': {
      const { runPlugin } = await import('./plugin.ts') // ← Charge le gestionnaire de plugins à la demande.
      // ← Exécute la sous-commande plugin et renvoie son code de sortie.
      process.exit(await runPlugin(invocation.profile, invocation.args, options.packageManager))
      break
    }
    case 'dump-config': {
      const { runDumpConfig } = await import('./dump-config.ts') // ← Charge l'outil d'inspection de configuration.
      runDumpConfig( // ← Affiche la configuration finale résolue (utile pour déboguer).
        invocation.profile,
        invocation.defaultOnly,
        invocation.patches,
        invocation.fromDefaultProfile,
      )
      break
    }
    case 'dump-config-schema': {
      const { runDumpConfigSchema } = await import('./dump-config-schema.ts') // ← Charge l'outil d'export du schéma de configuration.
      // ← Affiche le schéma JSON attendu pour la configuration.
      await runDumpConfigSchema(invocation.profile, invocation.patches, invocation.fromDefaultProfile)
      break
    }
    default:
      invocation satisfies never // ← Filet de sécurité TypeScript : vérifie qu'aucun mode n'a été oublié.
      throw new Error(`mazz: unhandled invocation mode ${JSON.stringify(invocation)}`)
  }
}

if (import.meta.main) { // ← Exécute runCli() uniquement si ce fichier est lancé directement (et non importé par un test).
  await runCli()
}
