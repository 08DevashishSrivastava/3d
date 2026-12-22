import { Suspense, useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import Env from './Env'
import { FOCUS_POINTS } from '../data/focusPoints'

const POINTS = FOCUS_POINTS as readonly string[]

// Sage-olive gradient backdrop matching the reference aesthetic
function GradientBackground() {
  const top = '#8ea18a'
  const bottom = '#c9cbb6'
  const steep = 1.35

  const uniforms = useMemo(
    () => ({
      uTop: { value: new THREE.Color(top) },
      uBottom: { value: new THREE.Color(bottom) },
      uSteep: { value: steep },
    }),
    []
  )

  return (
    <mesh scale={100}>
      <sphereGeometry args={[1, 32, 32]} />
      <shaderMaterial
        side={THREE.BackSide}
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={/* glsl */ `
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={/* glsl */ `
          uniform vec3 uTop;
          uniform vec3 uBottom;
          uniform float uSteep;
          varying vec3 vDir;
          void main() {
            float t = clamp(vDir.y * uSteep * 0.5 + 0.5, 0.0, 1.0);
            gl_FragColor = vec4(mix(uBottom, uTop, t), 1.0);
          }
        `}
      />
    </mesh>
  )
}

function Lights() {
  return (
    <>
      <Env intensity={0.75} rotationX={0} rotationY={0} rotationZ={0} asBackground={false} bgIntensity={0.3} bgBlur={0} />
      <hemisphereLight args={['#ffffff', '#50584e', 1.1]} />
      <directionalLight position={[5, 8, 5]} intensity={1.8} color="#fff2e4" />
      <directionalLight position={[-5, 4, -4]} intensity={1.1} color="#c7daf0" />
    </>
  )
}

// High-resolution Pixar-style user avatar with real-time cursor-tracking eyes,
// scroll-driven cinematic framing & subtle mouse parallax.
function AvatarStage() {
  const faceMaskTex = useTexture(`${import.meta.env.BASE_URL}images/avatar-face-mask.png`)
  const shadowTex = useTexture(`${import.meta.env.BASE_URL}images/avatar-cutout.png`)
  faceMaskTex.colorSpace = THREE.SRGBColorSpace
  faceMaskTex.anisotropy = 8
  shadowTex.colorSpace = THREE.SRGBColorSpace

  const groupRef = useRef<THREE.Group>(null)
  const leftIrisRef = useRef<THREE.Group>(null)
  const rightIrisRef = useRef<THREE.Group>(null)

  const mouse = useRef({ x: 0, y: 0 })
  const smouse = useRef({ x: 0, y: 0 })
  const sEye = useRef({ x: 0, y: 0 })
  const scrollP = useRef(0)
  const sScroll = useRef(0)
  const anchorEls = useRef<(Element | null)[] | null>(null)
  const { camera } = useThree()

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  // Target camera keyframes per timeline section: [camX, camY, camZ, lookX, lookY]
  const poses: [number, number, number, number, number][] = useMemo(
    () => [
      [0.0, 2.38, 6.3, 0.0, 2.08],    // Hero: close-up full-screen head & shoulders like reference
      [1.3, 2.1, 8.8, 0.85, 1.45],    // Node 1: shift left so right-rail timeline reads clearly
      [1.7, 1.45, 9.2, 1.05, 0.85],   // Node 2
      [1.6, 1.05, 9.8, 1.0, 0.55],    // Node 3
      [1.7, 0.6, 10.4, 1.05, 0.2],    // Node 4
      [1.3, 1.5, 11.4, 0.85, 1.05],   // Node 5: pulled back overview
    ],
    []
  )

  const isMobile =
    typeof window !== 'undefined' &&
    (window.matchMedia?.('(pointer: coarse)').matches === true || window.innerWidth <= 640)

  // Avatar plane dimensions (513 x 748)
  const height = 8.4
  const width = height * (513 / 748)
  const planeY = 0.15

  // Exact eye-socket centers computed from 513x748 avatar-cutout.png pixels:
  // Left eye center (266.0, 124.5), Right eye center (297.5, 121.5)
  const leftEyeBase = {
    x: (266.0 / 513 - 0.5) * width,
    y: (0.5 - 124.5 / 748) * height + planeY,
  }
  const rightEyeBase = {
    x: (297.5 / 513 - 0.5) * width,
    y: (0.5 - 121.5 / 748) * height + planeY,
  }

  useFrame((state, dt) => {
    const ease = 1 - Math.pow(0.06, dt)
    const eyeEase = 1 - Math.pow(0.002, dt)
    smouse.current.x += (mouse.current.x - smouse.current.x) * ease
    smouse.current.y += (mouse.current.y - smouse.current.y) * ease
    sEye.current.x += (mouse.current.x - sEye.current.x) * eyeEase
    sEye.current.y += (mouse.current.y - sEye.current.y) * eyeEase

    if (!anchorEls.current) {
      anchorEls.current = POINTS.map((n) => document.querySelector(`[data-point="${n}"]`))
    }
    const els = anchorEls.current
    let targetStage = 0
    if (els && els.every(Boolean)) {
      const refLine = window.scrollY + window.innerHeight * 0.35
      const tops = els.map((el) => el!.getBoundingClientRect().top + window.scrollY)
      if (refLine <= tops[0]) {
        const span = Math.max(1, tops[0] - window.innerHeight * 0.35)
        targetStage = THREE.MathUtils.clamp(window.scrollY / span, 0, 1)
      } else if (refLine >= tops[tops.length - 1]) {
        targetStage = poses.length - 1
      } else {
        for (let i = 0; i < tops.length - 1; i++) {
          if (refLine <= tops[i + 1]) {
            const t = (refLine - tops[i]) / Math.max(1, tops[i + 1] - tops[i])
            targetStage = 1 + i + THREE.MathUtils.smoothstep(t, 0.15, 0.85)
            break
          }
        }
      }
    }
    scrollP.current = targetStage
    sScroll.current += (scrollP.current - sScroll.current) * ease

    const maxIdx = poses.length - 1
    const clamped = THREE.MathUtils.clamp(sScroll.current, 0, maxIdx)
    const iA = Math.floor(clamped)
    const iB = Math.min(iA + 1, maxIdx)
    const f = clamped - iA
    const pA = poses[iA]
    const pB = poses[iB]

    const mobileShiftX = isMobile ? -0.9 : 0
    const mobilePullZ = isMobile ? 2.2 : 0
    const cx = THREE.MathUtils.lerp(pA[0], pB[0], f) + mobileShiftX + smouse.current.x * 0.45
    const cy = THREE.MathUtils.lerp(pA[1], pB[1], f) + smouse.current.y * 0.2
    const cz = THREE.MathUtils.lerp(pA[2], pB[2], f) + mobilePullZ
    const lx = THREE.MathUtils.lerp(pA[3], pB[3], f) + mobileShiftX
    const ly = THREE.MathUtils.lerp(pA[4], pB[4], f)

    camera.position.set(cx, cy, cz)
    camera.lookAt(lx, ly, 0)

    if (groupRef.current) {
      const t = state.clock.elapsedTime
      groupRef.current.position.y = Math.sin(t * 1.35) * 0.05
      groupRef.current.rotation.y = smouse.current.x * 0.1
      groupRef.current.rotation.x = -smouse.current.y * 0.035
    }

    // Track cursor smoothly with both irises directly behind the eye-hole cutout
    const maxOffsetX = 0.068
    const maxOffsetY = 0.038
    const dx = THREE.MathUtils.clamp(sEye.current.x, -1, 1) * maxOffsetX
    const dy = THREE.MathUtils.clamp(sEye.current.y, -1, 1) * maxOffsetY
    if (leftIrisRef.current) {
      leftIrisRef.current.position.set(leftEyeBase.x + dx, leftEyeBase.y + dy, -0.02)
    }
    if (rightIrisRef.current) {
      rightIrisRef.current.position.set(rightEyeBase.x + dx, rightEyeBase.y + dy, -0.02)
    }
  })

  return (
    <group ref={groupRef} position={[0, -0.35, 0]}>
      {/* Soft contact shadow behind character for depth */}
      <mesh position={[0, planeY, -0.35]}>
        <planeGeometry args={[width * 1.05, height * 1.02]} />
        <meshBasicMaterial map={shadowTex} color="#18211c" transparent opacity={0.14} depthWrite={false} />
      </mesh>

      {/* Warm-white sclera backing directly behind both eye holes */}
      <mesh position={[leftEyeBase.x, leftEyeBase.y, -0.04]}>
        <circleGeometry args={[0.14, 24]} />
        <meshBasicMaterial color="#ebe2d8" toneMapped={false} />
      </mesh>
      <mesh position={[rightEyeBase.x, rightEyeBase.y, -0.04]}>
        <circleGeometry args={[0.155, 24]} />
        <meshBasicMaterial color="#ebe2d8" toneMapped={false} />
      </mesh>

      {/* Cursor-tracking Left Iris + Pupil + Catchlight */}
      <group ref={leftIrisRef} position={[leftEyeBase.x, leftEyeBase.y, -0.02]}>
        <mesh>
          <circleGeometry args={[0.068, 24]} />
          <meshBasicMaterial color="#3b2316" toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, 0.002]}>
          <circleGeometry args={[0.042, 20]} />
          <meshBasicMaterial color="#120c09" toneMapped={false} />
        </mesh>
        <mesh position={[-0.02, 0.022, 0.004]}>
          <circleGeometry args={[0.016, 12]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>
      </group>

      {/* Cursor-tracking Right Iris + Pupil + Catchlight */}
      <group ref={rightIrisRef} position={[rightEyeBase.x, rightEyeBase.y, -0.02]}>
        <mesh>
          <circleGeometry args={[0.075, 24]} />
          <meshBasicMaterial color="#3b2316" toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, 0.002]}>
          <circleGeometry args={[0.046, 20]} />
          <meshBasicMaterial color="#120c09" toneMapped={false} />
        </mesh>
        <mesh position={[-0.022, 0.024, 0.004]}>
          <circleGeometry args={[0.017, 12]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>
      </group>

      {/* Crisp user avatar with feathered eye cutouts (eyelids & glasses naturally clip eyes!) */}
      <mesh position={[0, planeY, 0]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={faceMaskTex} transparent toneMapped={false} />
      </mesh>
    </group>
  )
}

export default function Scene() {
  return (
    <>
      <GradientBackground />
      <Suspense fallback={null}>
        <Lights />
        <AvatarStage />
      </Suspense>
    </>
  )
}
