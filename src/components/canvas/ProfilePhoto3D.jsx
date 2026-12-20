import { useMemo, useState, useEffect, useRef } from 'react'
import { RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const PROFILE_PHOTO_PATH = '/images/fathima-profile.jpg'
const CARD_TEX_W = 768
const CARD_TEX_H = 1024

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

function createFrontTexture(image) {
  const canvas = document.createElement('canvas')
  canvas.width = CARD_TEX_W
  canvas.height = CARD_TEX_H
  const ctx = canvas.getContext('2d')

  // Deep obsidian/violet base
  const bg = ctx.createLinearGradient(0, 0, CARD_TEX_W, CARD_TEX_H)
  bg.addColorStop(0, '#090d1f')
  bg.addColorStop(0.55, '#121232')
  bg.addColorStop(1, '#1c1040')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, CARD_TEX_W, CARD_TEX_H)

  // Clean portrait crop focusing squarely on Fathima (unedited original pixels, zero AI changes)
  // Source image is a vertical photo where the subject sits in roughly x:16%..76%, y:30%..97%.
  const imgW = image.naturalWidth || image.width
  const imgH = image.naturalHeight || image.height
  const sx = imgW * 0.14
  const sy = imgH * 0.28
  const sw = imgW * 0.62
  const sh = imgH * 0.68

  // Preserve exact aspect ratio of the cropped region inside the card canvas using cover math
  const targetRatio = CARD_TEX_W / CARD_TEX_H
  const sourceRatio = sw / sh
  let cropX = sx
  let cropY = sy
  let cropW = sw
  let cropH = sh

  if (sourceRatio > targetRatio) {
    cropW = sh * targetRatio
    cropX = sx + (sw - cropW) / 2
  } else {
    cropH = sw / targetRatio
    cropY = sy + (sh - cropH) / 2
  }

  // Softly framed photo with rounded corners
  const pad = 18
  const drawW = CARD_TEX_W - pad * 2
  const drawH = CARD_TEX_H - pad * 2
  ctx.save()
  drawRoundedRect(ctx, pad, pad, drawW, drawH, 34)
  ctx.clip()
  ctx.drawImage(image, cropX, cropY, cropW, cropH, pad, pad, drawW, drawH)

  // Subtle bottom gradient vignette so the clean name strip is effortless to read
  const vignette = ctx.createLinearGradient(0, CARD_TEX_H * 0.68, 0, CARD_TEX_H)
  vignette.addColorStop(0, 'rgba(6, 9, 24, 0)')
  vignette.addColorStop(0.65, 'rgba(6, 9, 24, 0.58)')
  vignette.addColorStop(1, 'rgba(6, 9, 24, 0.92)')
  ctx.fillStyle = vignette
  ctx.fillRect(pad, CARD_TEX_H * 0.68, drawW, CARD_TEX_H * 0.32)

  // Subtle top purple sheen edge
  const topSheen = ctx.createLinearGradient(0, 0, 0, 120)
  topSheen.addColorStop(0, 'rgba(139, 92, 246, 0.24)')
  topSheen.addColorStop(1, 'rgba(139, 92, 246, 0)')
  ctx.fillStyle = topSheen
  ctx.fillRect(pad, pad, drawW, 120)

  // Subtle name/role glass pill at the bottom of the card
  const barW = drawW - 64
  const barH = 104
  const barX = pad + 32
  const barY = CARD_TEX_H - pad - barH - 28
  drawRoundedRect(ctx, barX, barY, barW, barH, 22)
  ctx.fillStyle = 'rgba(10, 15, 36, 0.72)'
  ctx.fill()
  ctx.lineWidth = 2
  ctx.strokeStyle = 'rgba(167, 139, 250, 0.45)'
  ctx.stroke()

  ctx.fillStyle = '#34d399'
  ctx.beginPath()
  ctx.arc(barX + 34, barY + 38, 7, 0, Math.PI * 2)
  ctx.fill()

  ctx.font = '700 34px "Space Grotesk", sans-serif'
  ctx.fillStyle = '#ffffff'
  ctx.textAlign = 'left'
  ctx.fillText('Fathima T', barX + 54, barY + 49)

  ctx.font = '500 18px "JetBrains Mono", monospace'
  ctx.fillStyle = '#c4b5fd'
  ctx.fillText('MERN Stack Developer', barX + 54, barY + 80)

  ctx.restore()

  // Crisp glowing inner border stroke
  ctx.save()
  drawRoundedRect(ctx, pad, pad, drawW, drawH, 34)
  const borderGrad = ctx.createLinearGradient(0, 0, CARD_TEX_W, CARD_TEX_H)
  borderGrad.addColorStop(0, '#c084fc')
  borderGrad.addColorStop(0.5, '#8b5cf6')
  borderGrad.addColorStop(1, '#38bdf8')
  ctx.lineWidth = 4
  ctx.strokeStyle = borderGrad
  ctx.stroke()
  ctx.restore()

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  texture.needsUpdate = true
  return texture
}

function createBackTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = CARD_TEX_W
  canvas.height = CARD_TEX_H
  const ctx = canvas.getContext('2d')

  const bg = ctx.createLinearGradient(0, 0, CARD_TEX_W, CARD_TEX_H)
  bg.addColorStop(0, '#090d20')
  bg.addColorStop(0.5, '#121338')
  bg.addColorStop(1, '#0c1630')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, CARD_TEX_W, CARD_TEX_H)

  const glow = ctx.createRadialGradient(
    CARD_TEX_W / 2,
    CARD_TEX_H / 2,
    20,
    CARD_TEX_W / 2,
    CARD_TEX_H / 2,
    300
  )
  glow.addColorStop(0, 'rgba(139, 92, 246, 0.35)')
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, CARD_TEX_W, CARD_TEX_H)

  drawRoundedRect(ctx, 22, 22, CARD_TEX_W - 44, CARD_TEX_H - 44, 34)
  ctx.lineWidth = 4
  ctx.strokeStyle = 'rgba(167, 139, 250, 0.55)'
  ctx.stroke()

  ctx.textAlign = 'center'
  ctx.font = '700 120px "Space Grotesk", sans-serif'
  const textGrad = ctx.createLinearGradient(250, 420, 520, 560)
  textGrad.addColorStop(0, '#c4b5fd')
  textGrad.addColorStop(1, '#38bdf8')
  ctx.fillStyle = textGrad
  ctx.fillText('FT', CARD_TEX_W / 2, CARD_TEX_H / 2 + 24)

  ctx.font = '500 24px "JetBrains Mono", monospace'
  ctx.fillStyle = '#94a3b8'
  ctx.fillText('FATHIMA.T • MERN', CARD_TEX_W / 2, CARD_TEX_H / 2 + 88)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.needsUpdate = true
  return texture
}

function CornerBracket({ position, rotation = [0, 0, 0], color = '#a855f7' }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0.18, 0, 0]}>
        <boxGeometry args={[0.36, 0.045, 0.045]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.9} />
      </mesh>
      <mesh position={[0, -0.18, 0]}>
        <boxGeometry args={[0.045, 0.36, 0.045]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.9} />
      </mesh>
    </group>
  )
}

export default function ProfilePhoto3D(props) {
  const outerRingRef = useRef()
  const innerRingRef = useRef()
  const pulseGlowRef = useRef()

  const fallbackTexture = useMemo(() => createBackTexture(), [])
  const backTexture = useMemo(() => createBackTexture(), [])
  const [frontTexture, setFrontTexture] = useState(null)

  useEffect(() => {
    let active = true
    let created = null
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      if (!active) return
      created = createFrontTexture(img)
      setFrontTexture(created)
    }
    img.src = PROFILE_PHOTO_PATH

    return () => {
      active = false
      if (created) created.dispose()
    }
  }, [])

  useEffect(() => {
    return () => {
      fallbackTexture.dispose()
      backTexture.dispose()
    }
  }, [fallbackTexture, backTexture])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.22
      outerRingRef.current.rotation.x = 0.2 + Math.sin(t * 0.4) * 0.1
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.3
      innerRingRef.current.rotation.y = Math.cos(t * 0.35) * 0.14
    }
    if (pulseGlowRef.current) {
      pulseGlowRef.current.material.opacity = 0.18 + Math.sin(t * 1.4) * 0.06
    }
  })

  const cardW = 2.65
  const cardH = 3.53

  return (
    <group {...props}>
      {/* Animated Counter-Rotating Orbital Neon Rings Behind Portrait */}
      <mesh ref={outerRingRef} position={[0, 0, -0.45]}>
        <torusGeometry args={[2.28, 0.022, 16, 100]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#8b5cf6"
          emissiveIntensity={1.7}
          transparent
          opacity={0.75}
        />
      </mesh>
      <mesh ref={innerRingRef} position={[0, 0, -0.3]}>
        <torusGeometry args={[2.02, 0.016, 16, 100]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#3b82f6"
          emissiveIntensity={1.5}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Soft Glowing Halo Plate Behind Frame */}
      <mesh ref={pulseGlowRef} position={[0, 0, -0.18]}>
        <planeGeometry args={[cardW + 0.45, cardH + 0.45]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.2} />
      </mesh>

      {/* 3D Beveled Metallic Glass Portrait Frame */}
      <RoundedBox
        args={[cardW + 0.14, cardH + 0.14, 0.16]}
        radius={0.14}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#131a33"
          metalness={0.88}
          roughness={0.24}
          emissive="#4c1d95"
          emissiveIntensity={0.22}
        />
      </RoundedBox>

      {/* Glowing Rim Border Strip */}
      <RoundedBox
        args={[cardW + 0.18, cardH + 0.18, 0.04]}
        radius={0.15}
        smoothness={4}
        position={[0, 0, -0.02]}
      >
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#7c3aed"
          emissiveIntensity={0.95}
          transparent
          opacity={0.65}
        />
      </RoundedBox>

      {/* Front Display: Fathima's Original Profile Photograph */}
      <mesh position={[0, 0, 0.086]}>
        <planeGeometry args={[cardW, cardH]} />
        <meshBasicMaterial
          map={frontTexture || fallbackTexture}
          toneMapped={false}
        />
      </mesh>

      {/* Back Face: Glowing FT Monogram */}
      <mesh position={[0, 0, -0.086]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[cardW, cardH]} />
        <meshBasicMaterial map={backTexture} toneMapped={false} />
      </mesh>

      {/* Floating Futuristic Corner Brackets */}
      <CornerBracket position={[-cardW / 2 - 0.18, cardH / 2 + 0.18, 0.16]} color="#c084fc" />
      <CornerBracket
        position={[cardW / 2 + 0.18, cardH / 2 + 0.18, 0.16]}
        rotation={[0, 0, -Math.PI / 2]}
        color="#38bdf8"
      />
      <CornerBracket
        position={[-cardW / 2 - 0.18, -cardH / 2 - 0.18, 0.16]}
        rotation={[0, 0, Math.PI / 2]}
        color="#38bdf8"
      />
      <CornerBracket
        position={[cardW / 2 + 0.18, -cardH / 2 - 0.18, 0.16]}
        rotation={[0, 0, Math.PI]}
        color="#a855f7"
      />

      {/* Glowing Base Ring Beneath 3D Portrait */}
      <mesh position={[0, -2.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.1, 1.85, 64]} />
        <meshBasicMaterial
          color="#8b5cf6"
          transparent
          opacity={0.2}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, -2.19, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.85, 1.91, 64]} />
        <meshBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.42}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  )
}
