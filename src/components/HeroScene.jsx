import React, { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function Particles({ count, reducedMotion }) {
  const points = useRef()
  const positions = useMemo(() => {
    const data = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const radius = 2.2 + Math.random() * 4.2
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      data[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      data[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      data[i * 3 + 2] = radius * Math.cos(phi)
    }
    return data
  }, [count])

  useFrame((_, delta) => {
    if (!reducedMotion && points.current) points.current.rotation.y += delta * 0.012
  })

  return (
    <points ref={points} position={[1.15, 0, -0.5]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#9bd6c3"
        size={0.018}
        sizeAttenuation
        transparent
        opacity={0.62}
        depthWrite={false}
      />
    </points>
  )
}

function OrbitingCore({ reducedMotion }) {
  const group = useRef()
  const { pointer } = useThree()

  useFrame((state, delta) => {
    if (!group.current || reducedMotion) return
    group.current.rotation.y += delta * 0.12
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      pointer.y * 0.12,
      0.035,
    )
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      -pointer.x * 0.12,
      0.035,
    )
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      pointer.x * 0.16,
      0.025,
    )
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      pointer.y * 0.12,
      0.025,
    )
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <group ref={group} position={[1.15, 0, 0]}>
      <mesh>
        <icosahedronGeometry args={[0.94, 3]} />
        <meshPhysicalMaterial
          color="#dce8df"
          metalness={0.78}
          roughness={0.2}
          clearcoat={0.8}
          clearcoatRoughness={0.16}
          emissive="#183e3c"
          emissiveIntensity={0.26}
        />
      </mesh>
      <mesh scale={1.025}>
        <icosahedronGeometry args={[0.94, 2]} />
        <meshBasicMaterial
          color="#77ddc0"
          wireframe
          transparent
          opacity={0.16}
        />
      </mesh>
      <mesh rotation={[0.72, 0.18, 0.34]}>
        <torusGeometry args={[1.36, 0.012, 8, 160]} />
        <meshStandardMaterial
          color="#b4e5d4"
          emissive="#5dc8aa"
          emissiveIntensity={0.65}
          metalness={0.72}
          roughness={0.25}
        />
      </mesh>
      <mesh rotation={[-0.58, 0.8, -0.4]}>
        <torusGeometry args={[1.52, 0.006, 6, 160]} />
        <meshBasicMaterial color="#b78a5a" transparent opacity={0.68} />
      </mesh>
      <mesh position={[1.38, 0.12, 0.16]}>
        <sphereGeometry args={[0.075, 20, 20]} />
        <meshBasicMaterial color="#e5c597" />
      </mesh>
      <mesh position={[-0.92, -0.73, 0.38]}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshBasicMaterial color="#84ddc3" />
      </mesh>
      <pointLight color="#74e2c3" intensity={3.4} distance={5} />
    </group>
  )
}

function Scene({ reducedMotion, mobile }) {
  return (
    <>
      <color attach="background" args={['#071311']} />
      <ambientLight intensity={0.75} />
      <directionalLight position={[-3, 4, 5]} intensity={2.2} color="#d8e9dc" />
      <pointLight position={[4, -2, 3]} intensity={24} color="#208e78" distance={10} />
      <pointLight position={[-3, 2, -2]} intensity={16} color="#a87642" distance={8} />
      <OrbitingCore reducedMotion={reducedMotion} />
      <Particles count={mobile ? 360 : 900} reducedMotion={reducedMotion} />
    </>
  )
}

export default function HeroScene() {
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
  const mobile = window.matchMedia('(max-width: 700px)').matches

  return (
    <Canvas
      className="hero-canvas"
      aria-hidden="true"
      frameloop={reducedMotion ? 'demand' : 'always'}
      camera={{ position: [0, 0, 6.4], fov: 42 }}
      dpr={mobile ? [1, 1.25] : [1, 1.6]}
      gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
      fallback={<div className="hero-scene-fallback" />}
    >
      <Scene reducedMotion={reducedMotion} mobile={mobile} />
    </Canvas>
  )
}
