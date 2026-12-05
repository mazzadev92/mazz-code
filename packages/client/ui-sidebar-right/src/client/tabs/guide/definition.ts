/**
 * ======================================================================
 * FICHIER : packages/client/ui-sidebar-right/src/client/tabs/guide/definition.ts
 * RÔLE : Stade un de l'enregistrement du type guide : ce qu'il EST.
 * EN CLAIR : C'est la définition du type d'onglet guide. Elle déclare ce que le type guide est : les adresses qu'il reconnaît,
 * son rang, le texte de sa puce.
 * ENTRÉES : Définition du type guide.
 * SORTIES : Type SidebarRightGuideDefinition, constante d'enregistrement.
 * DÉPEND DE : @deepseek-ai/dsh-client-locale/client, ../../tab-registry.ts
 * UTILISÉ PAR : tab-registry.ts, index.ts
 * SI TU MODIFIES : Toute modification de la définition guide doit être répercutée dans le registre.
 * NE TOUCHE PAS : Le type guide est l'onglet par défaut de la colonne droite.
 * COMMENT TESTER : pnpm run test:gui
 * PLAN : Phase 4 (coque trois volets, colonne droite)
 * ======================================================================
 */
/**
 * Stage one of the guide type's registration: what it IS.
 */
import type { TranslateNS } from '@deepseek-ai/dsh-client-locale/client'
import type { SidebarRightTabDefinition } from '../../tab-registry.ts'
import { GUIDE_KIND } from '../../contract/seed.ts'

/** The shipped guide implementation's identity: the key its body registers under. */
export const GUIDE_ID = '@deepseek-ai/dsh-client-ui-sidebar-right/guide'

/**
 * The guide type's registry definition.
 *
 * A page type: it recognizes no resource address, because a guide views
 * nothing, and is opened by kind; `builtin` is the ordinary band for a type
 * shipped here.
 * @param t - namespace-bound translate, read fresh on every title call.
 * @returns the definition to register.
 */
export function guideDefinition(t: TranslateNS<'sidebarRight'>): SidebarRightTabDefinition {
  return {
    id: GUIDE_ID,
    kind: GUIDE_KIND,
    priority: 'builtin',
    title: () => t('tab.guide.title'),
  }
}
