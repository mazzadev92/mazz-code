/**
 * ======================================================================
 * FICHIER : packages/client/ui-brand-official/src/client/hero3d-renderer.ts
 * RÔLE : Rendu WebGL studio mat pour l'emblème 3D de la page d'accueil.
 * EN CLAIR : C'est le moteur de rendu 3D WebGL pour l'emblème MAZZ ÆNGENIUM sur la page d'accueil. Il charge un modèle GLTF,
 * configure la scène (lumière, caméra, matériaux), et gère le cycle de vie du rendu.
 * ENTRÉES : Chemin du modèle GLTF, options de scène.
 * SORTIES : Classe Hero3DRenderer avec méthodes pour attacher/détacher la scène et contrôler le rendu.
 * DÉPEND DE : three, three/examples/jsm/loaders/GLTFLoader
 * UTILISÉ PAR : MazzHero3D.tsx
 * SI TU MODIFIES : Ne pas changer le format du modèle GLTF sans mettre à jour le chargeur.
 * NE TOUCHE PAS : Le contexte WebGL est détruit lors du détachement pour éviter les fuites mémoire.
 * COMMENT TESTER : pnpm run test:gui
 * PLAN : Phase 4 (coque trois volets, emblème 3D)
 * ======================================================================
 */
/** Matte studio WebGL renderer for the MAZZ ÆNGENIUM 3D home emblem. */
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

/** Control handle for one attached 3D studio emblem scene. */
export interface Hero3DHandle {
  /** Trigger a subtle calibration impulse on blank home clicks. */
  pulse: () => void
  /** Release all GPU buffers, textures, animation loops, and observers. */
  dispose: () => void
}

/** Callbacks notifying the React frame layer of load readiness or graceful fallback. */
export interface Hero3DOptions {
  /** Document-relative or absolute path to the emblem GLB asset. */
  readonly modelUrl: string
  /** Invoked once the first rendered frame of the loaded model is painted. */
  readonly onReady: () => void
  /** Invoked if WebGL initialization or GLB loading fails so the SVG silhouette can take over. */
  readonly onFallback: () => void
}

const INERT_HANDLE: Hero3DHandle = {
  pulse: () => {},
  dispose: () => {},
}

/** Living Engineering motion parameters: restrained front-facing architectural presence. */
const SWING_FREQ_RAD_PER_SEC = 0.62
const SWING_AMPLITUDE_RAD = 0.28
const BREATH_FREQ_RAD_PER_SEC = 0.85
const BREATH_AMPLITUDE = 0.042
const PARALLAX_YAW_MAX = 0.16
const PARALLAX_PITCH_MAX = 0.1
const PARALLAX_DAMPING = 4.5
const PULSE_IMPULSE_RAD_PER_SEC = 2.6
const PULSE_VELOCITY_CAP = 4.2
const PULSE_DECAY_RATE = 2.8
const SPIN_RETURN_RATE = 2.4
const MAX_FRAME_DELTA_SEC = 0.05

/** Dispose texture maps owned by one Three.js material without relying on untyped lookups. */
function disposeMaterial(material: THREE.Material): void {
  if (material instanceof THREE.MeshStandardMaterial || material instanceof THREE.MeshPhysicalMaterial) {
    material.map?.dispose()
    material.normalMap?.dispose()
    material.roughnessMap?.dispose()
    material.metalnessMap?.dispose()
    material.emissiveMap?.dispose()
    material.aoMap?.dispose()
    material.alphaMap?.dispose()
    material.envMap?.dispose()
  } else if (material instanceof THREE.MeshBasicMaterial) {
    material.map?.dispose()
    material.alphaMap?.dispose()
    material.envMap?.dispose()
  }
  material.dispose()
}

/** Recursively release all geometries and materials inside an Object3D subtree. */
function disposeObjectTree(root: THREE.Object3D): void {
  root.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return
    node.geometry.dispose()
    if (Array.isArray(node.material)) {
      for (const material of node.material) {
        if (material instanceof THREE.Material) disposeMaterial(material)
      }
    } else if (node.material instanceof THREE.Material) {
      disposeMaterial(node.material)
    }
  })
}

/** Tune loaded PBR materials toward a matte satin studio finish (zero neon bloom). */
function tuneStudioMaterials(root: THREE.Object3D): void {
  root.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return
    const materials = Array.isArray(node.material) ? node.material : [node.material]
    for (const material of materials) {
      if (material instanceof THREE.MeshStandardMaterial) {
        material.roughness = Math.min(Math.max(material.roughness, 0.34), 0.78)
        material.metalness = Math.min(Math.max(material.metalness, 0.22), 0.72)
        material.emissiveIntensity = Math.min(material.emissiveIntensity, 0.15)
        material.needsUpdate = true
      }
    }
  })
}

/**
 * Attach the transparent matte-studio WebGL emblem renderer to a mounted canvas.
 * Renders a single static frame under `prefers-reduced-motion: reduce`, pauses automatically when
 * off-screen or tab-hidden, and falls back gracefully if WebGL or GLB loading fails.
 * @param canvas - Transparent output canvas positioned above the blank hero headline.
 * @param options - Model URL and readiness/fallback callbacks.
 * @returns handle exposing blank-click calibration pulse and full WebGL teardown.
 */
export function attachHero3D(canvas: HTMLCanvasElement, options: Hero3DOptions): Hero3DHandle {
  let renderer: THREE.WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    })
  } catch {
    options.onFallback()
    return INERT_HANDLE
  }

  renderer.setClearColor(0x000000, 0)
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.outputColorSpace = THREE.SRGBColorSpace

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40)
  camera.position.set(0, 0.08, 4.35)
  camera.lookAt(0, 0, 0)

  // Matte architectural studio lighting: Champagne key, Sage rim, Forest fill.
  const hemisphereLight = new THREE.HemisphereLight(0xebe5d8, 0x123c2c, 0.55)
  scene.add(hemisphereLight)

  const champagneKey = new THREE.DirectionalLight(0xe8cfa8, 2.05)
  champagneKey.position.set(3.2, 4.0, 3.6)
  scene.add(champagneKey)

  const sageRim = new THREE.DirectionalLight(0x94b89a, 1.5)
  sageRim.position.set(-3.4, 1.8, -2.8)
  scene.add(sageRim)

  const forestFill = new THREE.DirectionalLight(0x123c2c, 1.15)
  forestFill.position.set(-2.0, -2.6, 2.4)
  scene.add(forestFill)

  const pivot = new THREE.Group()
  scene.add(pivot)

  const media = matchMedia('(prefers-reduced-motion: reduce)')
  let disposed = false
  let modelLoaded = false
  let visible = true
  let frame = 0
  let width = 0
  let height = 0
  let lastTimestamp = 0
  let elapsed = 0
  let spinAngle = 0
  let targetTiltX = 0
  let targetTiltY = 0
  let currentTiltX = 0
  let currentTiltY = 0
  let pulseVelocity = 0
  let pulseLift = 0

  const canAnimate = (): boolean =>
    !disposed && modelLoaded && !media.matches && !document.hidden && visible && width > 0 && height > 0

  function renderFrame(): void {
    if (disposed || !modelLoaded || width <= 0 || height <= 0) return
    renderer.render(scene, camera)
  }

  function stopLoop(): void {
    if (frame !== 0) {
      cancelAnimationFrame(frame)
      frame = 0
    }
    lastTimestamp = 0
  }

  function tick(timestamp: number): void {
    frame = 0
    if (!canAnimate()) return
    const dt = lastTimestamp === 0
      ? 0
      : Math.min(Math.max((timestamp - lastTimestamp) / 1000, 0), MAX_FRAME_DELTA_SEC)
    lastTimestamp = timestamp
    elapsed += dt

    if (pulseVelocity > 0.01) {
      pulseVelocity *= Math.exp(-PULSE_DECAY_RATE * dt)
      spinAngle = (spinAngle + pulseVelocity * dt) % (Math.PI * 2)
    } else {
      pulseVelocity = 0
      if (Math.abs(spinAngle) > 0.002) {
        const signed = spinAngle > Math.PI ? spinAngle - Math.PI * 2 : spinAngle
        spinAngle = signed * Math.exp(-SPIN_RETURN_RATE * dt)
      } else {
        spinAngle = 0
      }
    }
    if (pulseLift > 0.0005) {
      pulseLift *= Math.exp(-PULSE_DECAY_RATE * 1.15 * dt)
    } else {
      pulseLift = 0
    }

    const frontSwing = Math.sin(elapsed * SWING_FREQ_RAD_PER_SEC) * SWING_AMPLITUDE_RAD
    const damp = 1 - Math.exp(-PARALLAX_DAMPING * dt)
    currentTiltX += (targetTiltX - currentTiltX) * damp
    currentTiltY += (targetTiltY - currentTiltY) * damp

    pivot.rotation.y = frontSwing + spinAngle + currentTiltY
    pivot.rotation.x = currentTiltX
    pivot.position.y = Math.sin(elapsed * BREATH_FREQ_RAD_PER_SEC) * BREATH_AMPLITUDE + pulseLift

    renderFrame()
    frame = requestAnimationFrame(tick)
  }

  function syncLoop(): void {
    if (disposed || !modelLoaded) return
    if (canAnimate()) {
      if (frame === 0) {
        lastTimestamp = 0
        frame = requestAnimationFrame(tick)
      }
      return
    }
    stopLoop()
    if (media.matches && !document.hidden && visible && width > 0 && height > 0) {
      pivot.rotation.set(0, 0, 0)
      pivot.position.y = 0
      renderFrame()
    }
  }

  function resize(): void {
    if (disposed) return
    width = canvas.clientWidth
    height = canvas.clientHeight
    if (width <= 0 || height <= 0) return
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.setSize(width, height, false)
    if (modelLoaded) renderFrame()
    syncLoop()
  }

  function onPointerMove(event: PointerEvent): void {
    if (disposed || media.matches || document.hidden || !visible) return
    const viewW = window.innerWidth || 1
    const viewH = window.innerHeight || 1
    const nx = (event.clientX / viewW) * 2 - 1
    const ny = (event.clientY / viewH) * 2 - 1
    targetTiltY = nx * PARALLAX_YAW_MAX
    targetTiltX = ny * PARALLAX_PITCH_MAX
  }

  function onContextLost(event: Event): void {
    event.preventDefault()
    if (disposed) return
    stopLoop()
    options.onFallback()
  }

  const sizeObserver = new ResizeObserver(resize)
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false
    syncLoop()
  })
  sizeObserver.observe(canvas)
  visibilityObserver.observe(canvas)
  document.addEventListener('visibilitychange', syncLoop)
  media.addEventListener('change', syncLoop)
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  canvas.addEventListener('webglcontextlost', onContextLost)

  const dispose = (): void => {
    if (disposed) return
    disposed = true
    stopLoop()
    sizeObserver.disconnect()
    visibilityObserver.disconnect()
    document.removeEventListener('visibilitychange', syncLoop)
    media.removeEventListener('change', syncLoop)
    window.removeEventListener('pointermove', onPointerMove)
    canvas.removeEventListener('webglcontextlost', onContextLost)
    disposeObjectTree(scene)
    scene.clear()
    renderer.renderLists.dispose()
    renderer.dispose()
  }

  resize()

  const loader = new GLTFLoader()
  const resolvedUrl = new URL(options.modelUrl, document.baseURI).href
  loader.load(
    resolvedUrl,
    (gltf) => {
      if (disposed) {
        disposeObjectTree(gltf.scene)
        return
      }
      const model = gltf.scene
      const box = new THREE.Box3().setFromObject(model)
      const center = box.getCenter(new THREE.Vector3())
      const size = box.getSize(new THREE.Vector3())
      const maxDim = Math.max(size.x, size.y, size.z) || 1
      const scale = 2.2 / maxDim
      model.scale.setScalar(scale)
      model.position.sub(center.multiplyScalar(scale))
      tuneStudioMaterials(model)
      pivot.add(model)
      modelLoaded = true
      resize()
      renderFrame()
      options.onReady()
      syncLoop()
    },
    undefined,
    () => {
      if (disposed) return
      dispose()
      options.onFallback()
    },
  )

  return {
    pulse: () => {
      if (!canAnimate()) return
      pulseVelocity = Math.min(pulseVelocity + PULSE_IMPULSE_RAD_PER_SEC, PULSE_VELOCITY_CAP)
      pulseLift = 0.065
    },
    dispose,
  }
}
