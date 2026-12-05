/**
 * ======================================================================
 * FICHIER : packages/client/ui-brand-official/src/client/index.ts
 * RÔLE : Point d'entrée du plugin de marque officielle — enregistrement des slots de marque et de la scène 3D.
 * EN CLAIR : C'est l'assembleur du plugin de marque. Il enregistre les emplacements pour la marque de la barre latérale, la
 * marque de l'en-tête héros, et la scène 3D ÆNGENIUM sur la page d'accueil vide.
 * ENTRÉES : Contexte racine client (ClientContext).
 * SORTIES : Fonction apply(), constante inject.
 * DÉPEND DE : @deepseek-ai/cordis, @deepseek-ai/dsh-client-ui-renderer/client, @deepseek-ai/dsh-client-ui-sidebar/client,
 * @deepseek-ai/dsh-client-ui-conversation/client, modules locaux
 * UTILISÉ PAR : Cordis Loader (chargement du plugin ui-brand-official)
 * SI TU MODIFIES : Tout nouveau slot de marque doit être enregistré ici ET déclaré dans le slot parent.
 * NE TOUCHE PAS : La construction du registre au top level de apply (pas dans un effet).
 * COMMENT TESTER : pnpm run test:gui
 * PLAN : Phase 4 (coque trois volets, marque)
 * ======================================================================
 */
/** MAZZ Code brand occupants: always-active sidebar identity, hero mark, and 3D ÆNGENIUM home stage. */
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
import { MazzHero3D } from './MazzHero3D.tsx'
import { OfficialBrandMark, OfficialBrandName, OfficialHeroBrandMark } from './Brand.tsx'

/** Required service: the UI slot registry. */
export const inject = ['slots']

/**
 * Register the always-active MAZZ Code brand slots and the 3D ÆNGENIUM studio stage on the blank home.
 * @param ctx - Client root context.
 */
export function apply(ctx: ClientContext): void {
  ctx.slots.inject('conversation.hero.frame', () => ctx.slots.register({
    name: 'conversation.hero.frame',
    id: 'mazz-hero-3d',
  }, MazzHero3D))
  ctx.slots.inject('conversation.hero.brand.mark', () => ctx.slots.register({
    name: 'conversation.hero.brand.mark',
  }, OfficialHeroBrandMark))
  ctx.slots.inject('sidebar.brand.mark', () =>
    ctx.slots.inject('sidebar.brand.name', function* () {
      yield ctx.slots.register({ name: 'sidebar.brand.mark' }, OfficialBrandMark)
      yield ctx.slots.register({ name: 'sidebar.brand.name' }, OfficialBrandName)
    }))
}
