/**
 * ======================================================================
 * FICHIER : apps/desktop/src/settings-file.ts
 * RÔLE : Gère le stockage partagé des préférences de démarrage Desktop (fichier settings.json).
 * EN CLAIR : C'est le petit carnet de réglages du bureau. Il lit et écrit un fichier JSON
 *            sans jamais le remplacer s'il existe déjà, et chaque préférence est validée
 *            indépendamment (une préférence abîmée ne bloque pas les autres).
 * ENTRÉES : Dossier userData d'Electron, schéma de préférences (zod), opérations de lecture/écriture.
 * SORTIES : Objet DesktopSettingsFile avec read(), initialize(), saveUpdates() ; types
 *           DesktopUpdatePreferences, DesktopSettingsDocument, DesktopSettingsProblem,
 *           DesktopSettingsField, DesktopSettingsRead.
 * DÉPEND DE : node:fs/promises, node:path, @deepseek-ai/dsh-atomic-write, zod
 * UTILISÉ PAR : apps/desktop/src/settings.ts
 * SI TU MODIFIES : Ne remplace jamais un fichier existant lors d'initialize (flag 'wx').
 *                  Toute nouvelle préférence doit être ajoutée au schéma preferencesSchema.
 * NE TOUCHE PAS : La logique de verrouillage exclusif (withFileLock) et le repli sûr en cas d'erreur.
 * COMMENT TESTER : pnpm test
 * PLAN : Socle Desktop (P1.5 pour migrer vers %USERPROFILE%\.mazz)
 * ======================================================================
 */
/** Shared shell settings storage; reads have no side effects and fields fail independently. */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { withFileLock, writeFileAtomic } from '@deepseek-ai/dsh-atomic-write'
import { z } from 'zod'

const preferencesSchema = z.object({
  allowTestAuthPopupWindow: z.boolean(),
  channel: z.enum(['nightly', 'stable']),
})
const documentSchema = z.looseObject({ updates: z.looseObject({}).optional() })
/** Champs connus avant que les consommateurs n'appliquent leurs valeurs par défaut. */
export type DesktopUpdatePreferences = z.infer<typeof preferencesSchema>
/** Champs inconnus de la racine et de updates survivent à une lecture-modification-écriture. */
export type DesktopSettingsDocument = z.infer<typeof documentSchema>
/** Détails d'échec pertinents au traitement ; les échecs de validation n'incluent jamais le contenu du document. */
export type DesktopSettingsProblem =
  | { kind: 'read' }
  | { kind: 'invalid'; reason: 'json' | 'structure' }
  | { kind: 'invalid'; reason: 'field'; field: keyof DesktopUpdatePreferences }
  | { kind: 'write'; operation: 'initialize' | 'save'; effect: 'unchanged' | 'unknown' | 'written' }

/** Une défaillance de stockage ou de validation ; les consommateurs métier décident du repli ou de la suspension. */
export class DesktopSettingsFileError extends Error {
  /**
   * @param problem - Classification stable de l'échec et résultat de mutation, le cas échéant.
   * @param path - Emplacement du fichier de réglages, jamais le contenu du fichier.
   * @param options - Erreur système d'origine, si disponible.
   */
  constructor(readonly problem: DesktopSettingsProblem, readonly path: string, options?: ErrorOptions) {
    super(`desktop settings: ${problem.kind}: ${path}`, options)
  }
}

/** Absence permet une valeur par défaut de l'appelant ; un champ explicite invalide non. */
export type DesktopSettingsField<T> =
  | { kind: 'absent' }
  | { kind: 'valid'; value: T }
  | { kind: 'invalid'; error: DesktopSettingsFileError }

/** État du fichier et résultats de champ indépendants ; un fichier manquant n'est jamais créé implicitement. */
export type DesktopSettingsRead =
  | { kind: 'missing' }
  | { kind: 'error'; error: DesktopSettingsFileError }
  | {
    kind: 'ready'
    document: DesktopSettingsDocument
    fields: { [K in keyof DesktopUpdatePreferences]: DesktopSettingsField<DesktopUpdatePreferences[K]> }
  }

function field<T>(schema: z.ZodType<T>, value: unknown, name: keyof DesktopUpdatePreferences, path: string): DesktopSettingsField<T> {
  if (value === undefined) return { kind: 'absent' }
  const result = schema.safeParse(value)
  return result.success ? { kind: 'valid', value: result.data }
    : { kind: 'invalid', error: new DesktopSettingsFileError({ kind: 'invalid', reason: 'field', field: name }, path) }
}

/**
 * Valide un canal à la limite IPC en utilisant le même schéma que le chargement du fichier.
 * @param value - Entrée non fiable.
 * @returns Vrai si l'entrée est un canal pris en charge.
 */
export function isDesktopUpdateChannel(value: unknown): value is DesktopUpdatePreferences['channel'] {
  return preferencesSchema.shape.channel.safeParse(value).success
}

/**
 * Résout le document partagé par les préférences shell et les canaux de mise à jour.
 * @param userData - Dossier userData d'Electron, indépendant de l'Host et de DSH_HOME.
 * @returns Chemin du fichier de réglages sans modification du système de fichiers.
 */
function desktopSettingsPath(userData: string): string {
  return join(userData, 'desktop', 'settings.json')
}

/** Opérations de fichier sans surveillance, cache, choix de préférence ni application à l'exécution. */
export class DesktopSettingsFile {
  readonly path: string

  /** @param userData - Dossier userData d'Electron, indépendant de l'Host et de DSH_HOME. */
  constructor(userData: string) { this.path = desktopSettingsPath(userData) }

  /** @returns État frais du fichier et des champs ; n'effectue aucune création ni réparation. */
  async read(): Promise<DesktopSettingsRead> {
    let raw: string
    try { raw = await readFile(this.path, 'utf8') } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return { kind: 'missing' }
      return { kind: 'error', error: new DesktopSettingsFileError({ kind: 'read' }, this.path, { cause: error }) }
    }
    let value: unknown
    try { value = JSON.parse(raw) } catch (_error) {
      // SyntaxError can quote user content; diagnostics expose only the file and failure category.
      return { kind: 'error', error: new DesktopSettingsFileError({ kind: 'invalid', reason: 'json' }, this.path) }
    }
    return this.inspect(value)
  }

  private inspect(value: unknown): DesktopSettingsRead {
    const result = documentSchema.safeParse(value)
    if (!result.success) return { kind: 'error', error: new DesktopSettingsFileError({ kind: 'invalid', reason: 'structure' }, this.path) }
    const document = result.data
    return { kind: 'ready', document, fields: {
      allowTestAuthPopupWindow: field(preferencesSchema.shape.allowTestAuthPopupWindow,
        document.updates?.allowTestAuthPopupWindow, 'allowTestAuthPopupWindow', this.path),
      channel: field(preferencesSchema.shape.channel, document.updates?.channel, 'channel', this.path),
    } }
  }

  /**
   * Initialisation explicite au démarrage ; les fichiers existants, même invalides, ne sont jamais remplacés.
   * @returns État actuel du fichier après création exclusive s'il manque, ou une défaillance structurée.
   */
  async initialize(): Promise<DesktopSettingsRead> {
    const current = await this.read()
    if (current.kind !== 'missing') return current
    try { return await this.mutate({ kind: 'initialize' }) } catch (error) {
      if (!(error instanceof DesktopSettingsFileError)) throw error
      return { kind: 'error', error }
    }
  }

  /**
   * Remplace les champs connus sous le verrou d'écriture partagé, préservant les champs inconnus et non liés invalides.
   * JSON mal formé/structure rejetée ; un document manquant commence vide. Les éditeurs externes ne doivent
   * pas écrire en parallèle. Aucun changement de réglage à l'exécution ici. Les erreurs d'écriture distinguent
   * inchangé, achèvement d'écriture incertain, et écriture validée dont le nettoyage du verrou a échoué ; aucun retour arrière n'est tenté.
   * @param updates - Champs typés à remplacer ; les clés omises restent inchangées.
   * @returns Après remplacement atomic et libération du verrou ; sinon lance DesktopSettingsFileError.
   */
  async saveUpdates(updates: Partial<DesktopUpdatePreferences>): Promise<void> {
    const result = await this.mutate({ kind: 'save', updates })
    if (result.kind === 'error') throw result.error
  }

  private async mutate(request: { kind: 'initialize' } | { kind: 'save'; updates: Partial<DesktopUpdatePreferences> }): Promise<DesktopSettingsRead> {
    let effect: 'unchanged' | 'unknown' | 'written' = 'unchanged'
    try {
      await mkdir(dirname(this.path), { recursive: true, mode: 0o700 })
      return await withFileLock(this.path, async () => {
        const current = await this.read()
        if (current.kind === 'error') throw current.error
        if (request.kind === 'initialize' && current.kind !== 'missing') return current
        const document = current.kind === 'ready' ? current.document : {}
        const updates = request.kind === 'initialize' ? { allowTestAuthPopupWindow: false } : request.updates
        const next = { ...document, updates: { ...document.updates, ...updates } }
        const raw = `${JSON.stringify(next, null, 2)}\n`
        effect = 'unknown'
        if (request.kind === 'initialize') {
          try { await writeFile(this.path, raw, { flag: 'wx', mode: 0o600 }) } catch (error) {
            if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error
            effect = 'unchanged'
            return this.read()
          }
        } else {
          await writeFileAtomic(this.path, raw, { mode: 0o600 })
        }
        effect = 'written'
        return this.inspect(next)
      })
    } catch (error) {
      if (error instanceof DesktopSettingsFileError) throw error
      throw new DesktopSettingsFileError({ kind: 'write', operation: request.kind, effect }, this.path, { cause: error })
    }
  }
}

// MAZZ-TODO[P1.5] : Migrer vers %USERPROFILE%\.mazz\desktop\settings.json lors du renommage des données.
