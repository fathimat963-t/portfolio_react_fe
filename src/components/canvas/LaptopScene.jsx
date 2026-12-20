import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, ContactShadows, Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import LaptopModel from './LaptopModel'
import FloatingIcons from './FloatingIcons'
import CanvasErrorBoundary from './CanvasErrorBoundary'

function RiggedScene() {
  const groupRef = useRef()
  const targetScaleVec = useRef(new THREE.Vector3(1, 1, 1))
  const [hovered, setHovered] = useState(false)

  useFrame((state, delta) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime

    // Smooth 3D rotation combined with gentle mouse parallax tilt
    const targetY = state.pointer.x * 0.45 + Math.sin(t * 0.48) * 0.24
    const targetX = -state.pointer.y * 0.24 + Math.cos(t * 0.36) * 0.05

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      Math.min(delta * 4, 0.12)
    )
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      Math.min(delta * 4, 0.12)
    )

    const targetScale = hovered ? 1.04 : 1
    targetScaleVec.current.set(targetScale, targetScale, targetScale)
    groupRef.current.scale.lerp(targetScaleVec.current, 0.08)
  })

  return (
    <group
      ref={groupRef}
      position={[0, 0.1, 0]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <Float speed={1.8} rotationIntensity={0.08} floatIntensity={0.35}>
        <LaptopModel scale={0.94} position={[0, -0.1, 0]} />
      </Float>
      <FloatingIcons />
    </group>
  )
}

function PhotoFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center p-6">
      <div className="glass-panel rounded-3xl p-4 max-w-xs w-full border border-violet-500/35 shadow-[0_0_40px_rgba(139,92,246,0.35)]">
        <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-violet-400/30">
          <img
            src="/images/fathima-profile.jpg"
            alt="Fathima T"
            className="w-full h-full object-cover object-bottom"
          />
        </div>
      </div>
    </div>
  )
}

export default function LaptopScene() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkSize = () => setIsMobile(window.innerWidth < 640)
    checkSize()
    window.addEventListener('resize', checkSize)
    return () => window.removeEventListener('resize', checkSize)
  }, [])

  return (
    <CanvasErrorBoundary fallback={<PhotoFallback />}>
      <div className="relative w-full h-[400px] sm:h-[460px] lg:h-[540px] xl:h-[580px]">
        {/* Ambient violet glow behind the 3D laptop */}
        <div
          className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-violet-600/30 via-fuchsia-500/18 to-blue-500/25 blur-3xl"
          aria-hidden="true"
        />

        <Canvas
          camera={{ position: [0, 0.05, isMobile ? 7.6 : 6.45], fov: 44 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.55} />
          <hemisphereLight args={['#c4b5fd', '#0f172a', 0.7]} />
          <directionalLight position={[5, 6, 5]} intensity={1.7} color="#e0e7ff" />
          <pointLight position={[-4.5, 2.5, 2.5]} intensity={28} distance={14} color="#a855f7" />
          <pointLight position={[4.5, -1, 3]} intensity={22} distance={14} color="#38bdf8" />
          <pointLight position={[0, 1.5, -3.5]} intensity={20} distance={12} color="#7c3aed" />

          {/* Procedural local environment — zero remote HDRI requests */}
          <Environment resolution={256} frames={1}>
            <Lightformer
              form="ring"
              intensity={1.6}
              color="#a78bfa"
              position={[0, 5, 2]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={10}
            />
            <Lightformer
              form="rect"
              intensity={2}
              color="#38bdf8"
              position={[5, 2, 3]}
              rotation={[0, -Math.PI / 3, 0]}
              scale={[6, 3, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.8}
              color="#c084fc"
              position={[-5, 1, 2]}
              rotation={[0, Math.PI / 3, 0]}
              scale={[6, 3, 1]}
            />
          </Environment>

          <RiggedScene />

          <ContactShadows
            position={[0, -0.78, 0]}
            opacity={0.48}
            scale={6.5}
            blur={2.8}
            far={4.5}
            color="#4c1d95"
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  )
}
