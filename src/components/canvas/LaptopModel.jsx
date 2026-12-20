import { useEffect, useMemo } from 'react'
import { RoundedBox, useTexture } from '@react-three/drei'
import * as THREE from 'three'

function createKeyboardTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 384
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#090e1f'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  const rows = [14, 14, 13, 12, 8]
  const padX = 32
  const padY = 26
  const rowGap = 12
  const keyGap = 10
  const usableWidth = canvas.width - padX * 2
  const rowHeight =
    (canvas.height - padY * 2 - rowGap * (rows.length - 1)) / rows.length

  rows.forEach((keyCount, row) => {
    const y = padY + row * (rowHeight + rowGap)
    const keyWidth = (usableWidth - keyGap * (keyCount - 1)) / keyCount
    for (let key = 0; key < keyCount; key += 1) {
      const x = padX + key * (keyWidth + keyGap)
      const radius = 8
      ctx.beginPath()
      ctx.roundRect(x, y, keyWidth, rowHeight, radius)
      ctx.fillStyle = '#111933'
      ctx.fill()
      ctx.strokeStyle = row === 4 ? 'rgba(139, 92, 246, .4)' : 'rgba(99, 102, 241, .25)'
      ctx.stroke()
    }
  })

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

export default function LaptopModel(props) {
  const screenTexture = useTexture('/images/fathima-profile.jpg')
  const keyboardTexture = useMemo(() => createKeyboardTexture(), [])
  screenTexture.colorSpace = THREE.SRGBColorSpace

  useEffect(
    () => () => {
      keyboardTexture.dispose()
    },
    [keyboardTexture],
  )

  return (
    <group {...props}>
      <RoundedBox
        args={[3.4, 0.14, 2.3]}
        radius={0.05}
        smoothness={4}
        position={[0, -0.07, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#171f38" metalness={0.86} roughness={0.26} />
      </RoundedBox>

      <mesh position={[0, -0.06, 1.155]}>
        <boxGeometry args={[0.96, 0.026, 0.016]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#8b5cf6"
          emissiveIntensity={1.8}
        />
      </mesh>

      <mesh position={[0, 0.004, -0.18]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.95, 1.1]} />
        <meshStandardMaterial
          map={keyboardTexture}
          emissiveMap={keyboardTexture}
          emissive="#7c3aed"
          emissiveIntensity={0.16}
          roughness={0.5}
          metalness={0.3}
        />
      </mesh>

      <RoundedBox
        args={[1.05, 0.012, 0.68]}
        radius={0.02}
        smoothness={3}
        position={[0, 0.002, 0.68]}
      >
        <meshStandardMaterial color="#0f172a" metalness={0.72} roughness={0.2} />
      </RoundedBox>

      <mesh position={[0, 0.03, -1.09]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.065, 0.065, 2.6, 24]} />
        <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.24} />
      </mesh>

      <group position={[0, 0.03, -1.1]} rotation={[-0.26, 0, 0]}>
        <RoundedBox
          args={[3.4, 2.18, 0.09]}
          radius={0.045}
          smoothness={4}
          position={[0, 1.1, 0]}
          castShadow
        >
          <meshStandardMaterial color="#1a223f" metalness={0.88} roughness={0.24} />
        </RoundedBox>

        <RoundedBox
          args={[3.26, 2.04, 0.015]}
          radius={0.03}
          smoothness={3}
          position={[0, 1.1, 0.042]}
        >
          <meshStandardMaterial color="#050814" metalness={0.4} roughness={0.18} />
        </RoundedBox>

        <mesh position={[0, 1.09, 0.052]}>
          <planeGeometry args={[3.1, 1.88]} />
          <meshBasicMaterial color="#070b1a" />
        </mesh>

        <mesh position={[0, 1.09, 0.054]}>
          <planeGeometry args={[1.41, 1.88]} />
          <meshBasicMaterial map={screenTexture} toneMapped={false} />
        </mesh>

        <mesh position={[0, 2.08, 0.052]}>
          <circleGeometry args={[0.022, 16]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
      </group>

      <mesh position={[0, -0.58, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.42, 2.32, 64]} />
        <meshBasicMaterial
          color="#8b5cf6"
          transparent
          opacity={0.22}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, -0.59, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.32, 2.38, 64]} />
        <meshBasicMaterial
          color="#a855f7"
          transparent
          opacity={0.42}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  )
}
