import { useEffect, useLayoutEffect, useMemo } from 'react'
import { useAnimations, useGLTF } from '@react-three/drei'
import builderAsset from '../assets/3d/cottage-builder.glb'

const CARPENTRY_CLIP = 'Fit a timber joint'

export default function CottageBuilder({ reducedMotion }) {
  const { scene, animations } = useGLTF(builderAsset)
  const worksite = useMemo(() => {
    const copy = scene.clone(true)
    copy.traverse(part => {
      if (part.isMesh) {
        part.castShadow = true
        part.receiveShadow = true
      }
    })
    return copy
  }, [scene])
  const { actions } = useAnimations(animations, worksite)

  useEffect(() => {
    const work = actions[CARPENTRY_CLIP]
    work.play()
    return () => { work.stop() }
  }, [actions])

  useLayoutEffect(() => {
    actions[CARPENTRY_CLIP].setEffectiveTimeScale(reducedMotion ? 0 : 1)
  }, [actions, reducedMotion])

  return <primitive object={worksite} position={[23.4, -0.84, 5.2]} rotation-y={0.05} />
}
