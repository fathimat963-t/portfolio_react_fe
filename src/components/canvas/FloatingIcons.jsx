import { useMemo, useRef, useEffect } from 'react'
import { Float, RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function createBadgeTexture({ label, sublabel, accent, bgTop, bgBottom, drawIcon }) {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  // Glass card background
  const grad = ctx.createLinearGradient(0, 0, size, size)
  grad.addColorStop(0, bgTop)
  grad.addColorStop(1, bgBottom)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)

  // Glowing inner border
  ctx.strokeStyle = accent
  ctx.lineWidth = 8
  ctx.strokeRect(12, 12, size - 24, size - 24)

  // Radial glow
  const glow = ctx.createRadialGradient(size / 2, 108, 12, size / 2, 108, 105)
  glow.addColorStop(0, `${accent}55`)
  glow.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, size, size)

  // Custom icon drawing
  drawIcon(ctx, size / 2, 106, accent)

  // Label
  ctx.textAlign = 'center'
  ctx.font = '700 38px "Space Grotesk", sans-serif'
  ctx.fillStyle = '#f8fafc'
  ctx.fillText(label, size / 2, 198)

  if (sublabel) {
    ctx.font = '600 18px "JetBrains Mono", monospace'
    ctx.fillStyle = accent
    ctx.fillText(sublabel, size / 2, 228)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.needsUpdate = true
  return texture
}

function TechBadge({ config, position, rotationOffset = 0 }) {
  const groupRef = useRef()
  const texture = useMemo(() => createBadgeTexture(config), [config])

  useEffect(() => {
    return () => texture.dispose()
  }, [texture])

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.7 + rotationOffset) * 0.28
    groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.55 + rotationOffset) * 0.12
  })

  return (
    <Float speed={2.2} rotationIntensity={0.25} floatIntensity={0.55}>
      <group ref={groupRef} position={position}>
        <RoundedBox args={[0.78, 0.78, 0.12]} radius={0.08} smoothness={3}>
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.75}
            roughness={0.25}
            emissive={config.accent}
            emissiveIntensity={0.18}
          />
        </RoundedBox>
        <mesh position={[0, 0, 0.066]}>
          <planeGeometry args={[0.7, 0.7]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, -0.066]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.7, 0.7]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
      </group>
    </Float>
  )
}

const BADGES = [
  {
    id: 'html',
    position: [-2.25, 1.35, 0.45],
    rotationOffset: 0.4,
    config: {
      label: 'HTML',
      sublabel: '< / >',
      accent: '#f97316',
      bgTop: '#1f120b',
      bgBottom: '#0b0e1e',
      drawIcon: (ctx, cx, cy, accent) => {
        // Shield glyph
        ctx.beginPath()
        ctx.moveTo(cx - 38, cy - 42)
        ctx.lineTo(cx + 38, cy - 42)
        ctx.lineTo(cx + 30, cy + 28)
        ctx.lineTo(cx, cy + 44)
        ctx.lineTo(cx - 30, cy + 28)
        ctx.closePath()
        ctx.fillStyle = accent
        ctx.fill()

        ctx.fillStyle = '#ffffff'
        ctx.font = '700 44px "Space Grotesk", sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText('5', cx, cy + 2)
      },
    },
  },
  {
    id: 'css',
    position: [2.25, 1.45, 0.25],
    rotationOffset: 1.6,
    config: {
      label: 'CSS',
      sublabel: '{ style }',
      accent: '#38bdf8',
      bgTop: '#0b1828',
      bgBottom: '#0b0e1e',
      drawIcon: (ctx, cx, cy, accent) => {
        ctx.beginPath()
        ctx.moveTo(cx - 38, cy - 42)
        ctx.lineTo(cx + 38, cy - 42)
        ctx.lineTo(cx + 30, cy + 28)
        ctx.lineTo(cx, cy + 44)
        ctx.lineTo(cx - 30, cy + 28)
        ctx.closePath()
        ctx.fillStyle = accent
        ctx.fill()

        ctx.fillStyle = '#ffffff'
        ctx.font = '700 44px "Space Grotesk", sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText('3', cx, cy + 2)
      },
    },
  },
  {
    id: 'js',
    position: [-2.18, -1.05, 0.65],
    rotationOffset: 2.8,
    config: {
      label: 'JS',
      sublabel: 'ES6+',
      accent: '#facc15',
      bgTop: '#211c08',
      bgBottom: '#0b0e1e',
      drawIcon: (ctx, cx, cy, accent) => {
        ctx.fillStyle = accent
        ctx.fillRect(cx - 38, cy - 38, 76, 76)
        ctx.fillStyle = '#090d1a'
        ctx.font = '800 44px "Space Grotesk", sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText('JS', cx + 4, cy + 8)
      },
    },
  },
  {
    id: 'react',
    position: [2.22, -0.95, 0.55],
    rotationOffset: 4.1,
    config: {
      label: 'REACT',
      sublabel: 'UI LIB',
      accent: '#60a5fa',
      bgTop: '#0d1a33',
      bgBottom: '#0b0e1e',
      drawIcon: (ctx, cx, cy, accent) => {
        ctx.strokeStyle = accent
        ctx.lineWidth = 4.5
        for (let i = 0; i < 3; i++) {
          ctx.save()
          ctx.translate(cx, cy)
          ctx.rotate((i * Math.PI) / 3)
          ctx.beginPath()
          ctx.ellipse(0, 0, 44, 17, 0, 0, Math.PI * 2)
          ctx.stroke()
          ctx.restore()
        }
        ctx.beginPath()
        ctx.arc(cx, cy, 8, 0, Math.PI * 2)
        ctx.fillStyle = accent
        ctx.fill()
      },
    },
  },
]

export default function FloatingIcons() {
  return (
    <group>
      {BADGES.map((badge) => (
        <TechBadge
          key={badge.id}
          config={badge.config}
          position={badge.position}
          rotationOffset={badge.rotationOffset}
        />
      ))}
    </group>
  )
}
