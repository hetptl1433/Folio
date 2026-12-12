import { useGLTF } from '@react-three/drei'
import skyScene from '../assets/3d/sky.glb'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export const Sky = ({ isRotating, reducedMotion = false }) => {
  const { scene } = useGLTF(skyScene)
  const skyRef = useRef()

  const speed = useRef(0)
  useFrame((_, delta) => {
    if (reducedMotion) {
      speed.current = 0
      return
    }
    const dt = Math.min(delta, 0.08)
    speed.current += ((isRotating ? 0.15 : 0) - speed.current) * (1 - Math.exp(-7 * dt))
    skyRef.current.rotation.y += speed.current * dt
  })
  return (
    <mesh ref={skyRef}>
      <primitive object={scene} />
    </mesh>
  )
}
