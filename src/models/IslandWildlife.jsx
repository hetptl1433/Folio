import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { AnimationMixer, CatmullRomCurve3, MathUtils, Vector3 } from 'three'
import { clone as cloneSkeleton } from 'three/addons/utils/SkeletonUtils.js'
import foxAsset from '../assets/3d/fox.glb'
import hareAsset from '../assets/3d/hare.glb'

// The island asset contains closed trails sampled on its meadow surface.
function makeTrail(points) {
  return new CatmullRomCurve3(points.map(([x, y, z]) => new Vector3(x, y, z)), true)
}

function poseOnTrail(group, trail, distance, tangent) {
  const fraction = (distance / trail.getLength()) % 1
  trail.getPointAt(fraction, group.position)
  trail.getTangentAt(fraction, tangent)
  group.rotation.set(-Math.asin(tangent.y), Math.atan2(tangent.x, tangent.z), 0, 'YXZ')
}

function MeadowFox({ trail, reducedMotion }) {
  const root = useRef()
  const time = useRef(3)
  const distance = useRef(4.7)
  const tangent = useMemo(() => new Vector3(), [])
  const { scene, animations } = useGLTF(foxAsset)
  const fox = useMemo(() => {
    const copy = cloneSkeleton(scene)
    copy.traverse(obj => {
      if (obj.isMesh) obj.castShadow = true
    })
    return copy
  }, [scene])
  const motion = useMemo(() => {
    const mixer = new AnimationMixer(fox)
    const walk = mixer.clipAction(animations.find(clip => clip.name === 'walk'))
    const idle = mixer.clipAction(animations.find(clip => clip.name === 'idle'))
    return { mixer, walk, idle }
  }, [fox, animations])

  useEffect(() => {
    motion.idle.play()
    motion.walk.setEffectiveTimeScale(0.82).play()
    return () => {
      motion.mixer.stopAllAction()
      motion.mixer.uncacheRoot(fox)
      const skeletons = new Set()
      fox.traverse(obj => { if (obj.isSkinnedMesh) skeletons.add(obj.skeleton) })
      skeletons.forEach(skeleton => skeleton.dispose())
    }
  }, [fox, motion])

  useFrame((_, delta) => {
    const dt = reducedMotion ? 0 : Math.min(delta, 0.08)
    time.current += dt
    const phase = time.current % 13
    const walking = reducedMotion ? 0 : MathUtils.smoothstep(phase, 1.6, 2.5)
      * (1 - MathUtils.smoothstep(phase, 10.8, 11.7))
    distance.current += 1.05 * walking * dt
    motion.walk.setEffectiveWeight(walking)
    motion.idle.setEffectiveWeight(1 - walking)
    motion.mixer.update(dt)
    poseOnTrail(root.current, trail, distance.current, tangent)
  })

  // The fox asset's origin sits at its torso, 3.35 model units above its paws.
  return (
    <group name="Meadow fox" ref={root}>
      <primitive object={fox} scale={0.34} position-y={3.35 * 0.34} />
    </group>
  )
}

function MeadowHare({ trail, reducedMotion, offset, scale }) {
  const root = useRef()
  const body = useRef()
  const time = useRef(offset)
  const tangent = useMemo(() => new Vector3(), [])
  const { scene } = useGLTF(hareAsset)
  const hare = useMemo(() => {
    const copy = scene.clone(true)
    copy.traverse(obj => {
      if (obj.isMesh) obj.castShadow = true
    })
    return copy
  }, [scene])

  useFrame((_, delta) => {
    if (!reducedMotion) time.current += Math.min(delta, 0.08)
    // Three short bounds, then a pause. Distance and lift share a landing time.
    const period = 5.3
    const cycle = Math.floor(time.current / period)
    const beat = Math.min((time.current % period) / 0.62, 3)
    const lift = reducedMotion || beat === 3 ? 0 : Math.sin(Math.PI * (beat % 1))
    poseOnTrail(root.current, trail, (cycle * 3 + beat) * 0.78 + offset, tangent)
    body.current.position.y = lift * 0.30
    body.current.rotation.x = Math.sin((beat % 1) * Math.PI * 2) * lift * 0.17
  })

  return (
    <group name="Meadow hare" ref={root}>
      <group ref={body}><primitive object={hare} scale={scale} /></group>
    </group>
  )
}

export default function IslandWildlife({ trails, reducedMotion }) {
  const paths = useMemo(() => ({
    meadow: makeTrail(trails.meadow),
    orchard: makeTrail(trails.orchard),
    hedge: makeTrail(trails.hedge),
  }), [trails])
  return (
    <group name="Island wildlife" dispose={null}>
      <MeadowFox trail={paths.meadow} reducedMotion={reducedMotion} />
      <MeadowHare trail={paths.orchard} reducedMotion={reducedMotion} offset={2.3} scale={1.13} />
      <MeadowHare trail={paths.hedge} reducedMotion={reducedMotion} offset={4.2} scale={0.96} />
    </group>
  )
}
