import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { RoundedBox, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import CanvasErrorBoundary from './CanvasErrorBoundary'

function createPortraitTexture(image) {
  const width = 768
  const height = 1024
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  const sourceWidth = image.naturalWidth || image.width
  const sourceHeight = image.naturalHeight || image.height
  const cropHeight = Math.min(sourceHeight * 0.78, sourceWidth / 0.75)
  const cropWidth = cropHeight * 0.75
  const cropX = (sourceWidth - cropWidth) / 2
  const cropY = THREE.MathUtils.clamp(
    sourceHeight * 0.56 - cropHeight / 2,
    0,
    sourceHeight - cropHeight,
  )

  context.drawImage(
    image,
    cropX,
    cropY,
    cropWidth,
    cropHeight,
    0,
    0,
    width,
    height,
  )

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

function Portrait() {
  const source = useTexture('/images/fathima-profile.jpg')
  const portraitTexture = useMemo(
    () => createPortraitTexture(source.image),
    [source],
  )

  useEffect(() => () => portraitTexture.dispose(), [portraitTexture])

  useFrame((state) => {
    const time = state.clock.elapsedTime
    const zoom = 1 - (Math.sin(time * 0.9) + 1) * 0.06
    portraitTexture.repeat.set(zoom, zoom)
    portraitTexture.offset.set((1 - zoom) / 2, (1 - zoom) / 2)
  })

  return (
    <mesh position={[0, 0, 0.075]}>
      <planeGeometry args={[2.52, 3.36]} />
      <meshBasicMaterial
        map={portraitTexture}
        transparent
        toneMapped={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

function PortraitFrame() {
  return (
    <>
      <RoundedBox
        args={[2.79, 3.63, 0.12]}
        radius={0.13}
        smoothness={5}
        position={[0, 0, -0.12]}
      >
        <meshStandardMaterial
          color="#a855f7"
          metalness={0.58}
          roughness={0.16}
          emissive="#a855f7"
          emissiveIntensity={1.9}
        />
      </RoundedBox>
      <RoundedBox
        args={[2.67, 3.51, 0.12]}
        radius={0.1}
        smoothness={5}
        position={[0, 0, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#16152c"
          metalness={0.78}
          roughness={0.22}
          emissive="#51218a"
          emissiveIntensity={0.26}
        />
      </RoundedBox>
    </>
  )
}

function PortraitRig() {
  const rig = useRef(null)

  useFrame((state) => {
    if (!rig.current) return
    const time = state.clock.elapsedTime
    rig.current.position.x = Math.sin(time * 1.05) * 0.18
    rig.current.position.y = Math.sin(time * 0.9) * 0.05
    rig.current.rotation.x = Math.sin(time * 0.72) * 0.045
    rig.current.rotation.y = Math.sin(time * 0.88) * 0.12
  })

  return (
    <group ref={rig}>
      <PortraitFrame />
      <Portrait />
    </group>
  )
}

function PortraitFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="aspect-[3/4] h-[330px] overflow-hidden rounded-2xl border border-violet-300/40 shadow-[0_0_70px_rgba(139,92,246,0.32)] sm:h-[390px]">
        <img
          src="/images/fathima-profile.jpg"
          alt="Fathima T"
          className="h-full w-full object-cover object-[50%_48%]"
        />
      </div>
    </div>
  )
}

export default function PortraitScene() {
  return (
    <CanvasErrorBoundary fallback={<PortraitFallback />}>
      <div className="relative h-[360px] w-full sm:h-[440px] lg:h-[520px] xl:h-[560px]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute left-1/2 top-1/2 h-[92%] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-[42%] bg-gradient-to-br from-violet-500/50 via-fuchsia-500/35 to-blue-500/50 blur-[80px]" />
          <div className="absolute left-[18%] top-[20%] h-[54%] w-[34%] rounded-full bg-violet-400/40 blur-[72px]" />
          <div className="absolute right-[15%] bottom-[14%] h-[48%] w-[34%] rounded-full bg-sky-400/34 blur-[68px]" />
          <div className="absolute left-1/2 top-1/2 h-[54%] w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-[40%] bg-purple-200/18 blur-[52px]" />
          {[
            'left-[17%] top-[21%]',
            'right-[16%] top-[28%]',
            'left-[19%] bottom-[26%]',
            'right-[18%] bottom-[23%]',
          ].map((position, index) => (
            <span
              key={position}
              className={`animate-float-slow absolute h-4 w-4 bg-gradient-to-br from-white via-violet-200 to-sky-300 opacity-90 shadow-[0_0_22px_3px_rgba(196,181,253,0.95)] [clip-path:polygon(50%_0%,61%_39%,100%_50%,61%_61%,50%_100%,39%_61%,0%_50%,39%_39%)] sm:h-5 sm:w-5 ${position}`}
              style={{ animationDelay: `${index * 0.8}s` }}
            />
          ))}
        </div>
        <Canvas
          camera={{ position: [0, 0, 6.1], fov: 42 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
          shadows
        >
          <ambientLight intensity={1.1} />
          <directionalLight
            position={[2, 3, 4]}
            intensity={1.4}
            color="#e9d5ff"
            castShadow
            shadow-mapSize-width={512}
            shadow-mapSize-height={512}
          />
          <pointLight position={[-3, 3, 4]} intensity={16} color="#c084fc" distance={10} />
          <pointLight position={[3, -1, 3]} intensity={12} color="#38bdf8" distance={9} />
          <PortraitRig />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  )
}
