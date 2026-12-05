/**
 * ======================================================================
 * FICHIER : packages/client/ui-brand-official/src/client/MazzHero3D.tsx
 * RÔLE : Couche cadre d'accueil — emblème 3D mat MAZZ ÆNGENIUM au-dessus du compositeur héros vide.
 * EN CLAIR : C'est le composant React de l'emblème 3D de la page d'accueil. Il rend l'emblème 3D MAZZ ÆNGENIUM au-dessus du
 * compositeur héros vide, avec gestion du cycle de vie WebGL et des événements de souris.
 * ENTRÉES : Props du propriétaire de cadre héros (HeroFrameOwnerProps).
 * SORTIES : Composant React MazzHero3D qui rend la scène 3D.
 * DÉPEND DE : react, @deepseek-ai/dsh-client-ui-primitives (FishLogo), @deepseek-ai/dsh-client-ui-conversation/client,
 * ./hero3d-renderer.ts, ./MazzHero3D.module.css
 * UTILISÉ PAR : index.ts (enregistrement dans conversation.hero.frame slot)
 * SI TU MODIFIES : L'emblème FishLogo est un identifiant hérité du produit d'origine.
 * NE TOUCHE PAS : Le contexte WebGL et le chargeur de modèle sont gérés par hero3d-renderer.ts.
 * COMMENT TESTER : pnpm run test:gui
 * PLAN : Phase 4 (coque trois volets, emblème 3D)
 * ======================================================================
 */
/** Home frame layer: a matte studio 3D MAZZ ÆNGENIUM emblem above the blank hero composer. */
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { FishLogo } from '@deepseek-ai/dsh-client-ui-primitives'
import type { HeroFrameOwnerProps } from '@deepseek-ai/dsh-client-ui-conversation/client'
import type { Hero3DHandle } from './hero3d-renderer.ts'
import css from './MazzHero3D.module.css'

/** Interactive descendants whose clicks belong to controls rather than blank home space. */
const CONTROLS = 'button, a, input, textarea, select, label, [contenteditable], [role="button"], [role="dialog"], [role="menu"], [role="listbox"], [data-composer-card]'

/** Document-relative location of the static 3D studio emblem asset in apps/web/public. */
export const MAZZ_EMBLEM_MODEL_URL = 'brand/3d/mazz-emblem.glb'

/** Frame owner state and the wrapped content. */
export type MazzHero3DProps = HeroFrameOwnerProps & { children: ReactNode }

/**
 * Classify a click that bubbled to the frame. React bubbles portaled overlays through their React parent, so a
 * target outside the frame's DOM subtree is excluded. A click that ends a text selection made inside the frame is
 * not a blank click; a selection elsewhere in the document does not block the calibration pulse.
 * @param event - the click observed on the frame.
 * @returns whether the click is a primary click on blank home space.
 */
function isBlankClick(event: MouseEvent<HTMLDivElement>): boolean {
  const target = event.target as Element
  const frame = event.currentTarget
  const selection = window.getSelection()
  return event.button === 0
    && frame.contains(target)
    && target.closest(CONTROLS) === null
    && !(selection !== null && !selection.isCollapsed && frame.contains(selection.anchorNode))
}

/**
 * Wrap the Conversation scroll body; while the blank home is shown, render the 3D MAZZ ÆNGENIUM
 * emblem lazily via dynamic import and fall back to a subtle hexagonal vector silhouette if WebGL
 * or the GLB asset is unavailable.
 * @param props - the home state and the wrapped scroll body.
 * @returns a layout-neutral frame around the children.
 */
export function MazzHero3D({ hero, children }: MazzHero3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const handleRef = useRef<Hero3DHandle | undefined>(undefined)
  const [ready, setReady] = useState(false)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    if (!hero) {
      handleRef.current?.dispose()
      handleRef.current = undefined
      setReady(false)
      setFallback(false)
      return
    }

    const canvas = canvasRef.current
    if (canvas === null) return

    let cancelled = false
    setReady(false)
    setFallback(false)

    void import('./hero3d-renderer.ts').then(
      ({ attachHero3D }) => {
        if (cancelled) return
        handleRef.current?.dispose()
        handleRef.current = attachHero3D(canvas, {
          modelUrl: MAZZ_EMBLEM_MODEL_URL,
          onReady: () => {
            if (!cancelled) setReady(true)
          },
          onFallback: () => {
            if (!cancelled) {
              setReady(false)
              setFallback(true)
            }
          },
        })
      },
      () => {
        if (!cancelled) {
          setReady(false)
          setFallback(true)
        }
      },
    )

    return () => {
      cancelled = true
      handleRef.current?.dispose()
      handleRef.current = undefined
    }
  }, [hero])

  const onClick = (event: MouseEvent<HTMLDivElement>): void => {
    if (handleRef.current !== undefined && isBlankClick(event)) {
      handleRef.current.pulse()
    }
  }

  return (
    <div className={css.layer} onClick={onClick}>
      {hero && (
        <div className={css.stage} data-mazz-hero-3d="" aria-hidden="true">
          {fallback ? (
            <FishLogo size={96} className={css.fallback} />
          ) : (
            <canvas
              ref={canvasRef}
              className={ready ? `${css.canvas} ${css.canvasReady}` : css.canvas}
              aria-hidden="true"
            />
          )}
        </div>
      )}
      {children}
    </div>
  )
}
