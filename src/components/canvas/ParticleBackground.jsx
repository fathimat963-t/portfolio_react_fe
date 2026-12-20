import { useMemo, useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import CanvasErrorBoundary from './CanvasErrorBoundary'

function createCircleTexture() {
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  )
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)')
  gradient.addColorStop(0.3, 'rgba(220, 210, 255, 0.8)')
  gradient.addColorStop(0.65, 'rgba(139, 92, 246, 0.25)')
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')

  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)

  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
}

function seededRandom(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

function StarField() {
  const pointsRef = useRef()
  const mouseRef = useRef({ x: 0, y: 0 })
  const count = 560

  const { positions, colors, texture } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)

    const palette = [
      new THREE.Color('#a78bfa'), // violet
      new THREE.Color('#c084fc'), // purple
      new THREE.Color('#60a5fa'), // blue
      new THREE.Color('#38bdf8'), // cyan
      new THREE.Color('#e2e8f0'), // crisp white
    ]

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const radius = 8 + seededRandom(i * 3 + 1) * 24
      const theta = seededRandom(i * 3 + 2) * Math.PI * 2
      const phi = Math.acos(2 * seededRandom(i * 3 + 3) - 1)

      pos[i3] = radius * Math.sin(phi) * Math.cos(theta)
      pos[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.85
      pos[i3 + 2] = radius * Math.cos(phi) - 6

      const color = palette[Math.floor(seededRandom(i * 7 + 5) * palette.length)]
      col[i3] = color.r
      col[i3 + 1] = color.g
      col[i3 + 2] = color.b
    }

    return {
      positions: pos,
      colors: col,
      texture: createCircleTexture(),
    }
  }, [])

  useEffect(() => {
    const onMouseMove = (event) => {
      mouseRef.current.x = (event.clientX / window.innerWidth - 0.5) * 2
      mouseRef.current.y = (event.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      texture.dispose()
    }
  }, [texture])

  useFrame((state) => {
    if (!pointsRef.current) return

    const targetX = mouseRef.current.y * 0.14
    const targetY = mouseRef.current.x * 0.18 + state.clock.elapsedTime * 0.025

    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      targetX,
      0.03
    )
    pointsRef.current.rotation.y = THREE.MathUtils.lerp(
      pointsRef.current.rotation.y,
      targetY,
      0.03
    )
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.13}
        map={texture}
        vertexColors
        transparent
        opacity={0.56}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  )
}

function AmbientRings() {
  const ringRef = useRef()
  useFrame((state) => {
    if (!ringRef.current) return
    ringRef.current.rotation.z = state.clock.elapsedTime * 0.07
    ringRef.current.rotation.x = 1.25 + Math.sin(state.clock.elapsedTime * 0.35) * 0.07
  })

  return (
    <mesh ref={ringRef} position={[0, -1, -14]}>
      <torusGeometry args={[12, 0.012, 16, 120]} />
      <meshBasicMaterial color="#6d28d9" transparent opacity={0.08} />
    </mesh>
  )
}

export default function ParticleBackground() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
      <CanvasErrorBoundary fallback={null}>
        <Canvas
          camera={{ position: [0, 0, 12], fov: 55 }}
          dpr={[1, 1.5]}
          gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
        >
          <StarField />
          <AmbientRings />
        </Canvas>
      </CanvasErrorBoundary>
      {/* Subtle radial vignette over particles for clean readability */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(3,5,12,0.58)_100%)]" />
    </div>
  )
}
