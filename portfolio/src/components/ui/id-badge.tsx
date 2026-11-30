'use client'

/**
 * 3D lanyard ID badge. Split out of the hero so that three / drei / rapier
 * load on demand instead of sitting in the initial page bundle.
 */

import { useEffect, useMemo, useRef, useState } from 'react'
import type { RefObject } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import type { ThreeEvent } from '@react-three/fiber'
import { Environment, Lightformer, useTexture } from '@react-three/drei'
import { BallCollider, CuboidCollider, Physics, RigidBody, useRopeJoint, useSphericalJoint } from '@react-three/rapier'
import type { RapierRigidBody, RigidBodyProps } from '@react-three/rapier'

const cn = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(' ')
/* -------------------------------------------------------------------------- */
/*                         High-Res Card Badge Canvas                          */
/* -------------------------------------------------------------------------- */

function createBadgeCanvas(
  imageElement: HTMLImageElement | null,
  name: string,
  role: string,
  department: string,
  idNumber: string,
  accentColor: string,
  isBack: boolean = false
): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 1430
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas

  const W = canvas.width
  const H = canvas.height

  if (!isBack) {
    // === FRONT FACE: ZOOMED PHOTO FILLING THE CARD & POSITIONED LOWER ===
    // 1. Studio Clean Background (matches Umar's photo background so zero black/empty edges)
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, W, H)

    const radGrad = ctx.createRadialGradient(W / 2, H * 0.45, 100, W / 2, H * 0.45, W * 0.9)
    radGrad.addColorStop(0, '#ffffff')
    radGrad.addColorStop(0.7, '#f8fafc')
    radGrad.addColorStop(1, '#edf2f7')
    ctx.fillStyle = radGrad
    ctx.fillRect(0, 0, W, H)

    // 2. Draw new full-body photo with CSS object-fit:cover semantics
    if (imageElement && imageElement.complete && imageElement.naturalWidth > 0) {
      const iw = imageElement.naturalWidth   // 896
      const ih = imageElement.naturalHeight  // 1195

      // Scale to cover full card width (W=1024) while keeping aspect ratio
      const scaleW = W / iw        // 1024 / 896 = ~1.143
      const scaleH = H / ih        // 1430 / 1195 = ~1.197
      const scale = Math.max(scaleW, scaleH)  // choose the larger to cover all edges

      const dw = iw * scale
      const dh = ih * scale

      // Centre horizontally; shift up slightly to show face prominently (top bias 20%)
      const dx = (W - dw) / 2
      const dy = (H - dh) * 0.1   // 10% from top keeps head+chest in frame

      ctx.save()
      ctx.drawImage(imageElement, dx, dy, dw, dh)
      ctx.restore()
    }

    // 3. Crisp Card Outer Border
    ctx.lineWidth = 16
    ctx.strokeStyle = '#f1f5f9'
    ctx.strokeRect(8, 8, W - 16, H - 16)

    ctx.lineWidth = 3
    ctx.strokeStyle = accentColor || '#6366f1'
    ctx.strokeRect(20, 20, W - 40, H - 40)

    // Top Accent Stripe
    const stripeGrad = ctx.createLinearGradient(0, 0, W, 0)
    stripeGrad.addColorStop(0, '#3b82f6')
    stripeGrad.addColorStop(0.5, '#6366f1')
    stripeGrad.addColorStop(1, '#8b5cf6')
    ctx.fillStyle = stripeGrad
    ctx.fillRect(20, 20, W - 40, 16)

    // 4. Lanyard Clip Hole Cutout Simulation
    ctx.fillStyle = '#0f172a'
    ctx.beginPath()
    const holeW = 120
    const holeH = 24
    const holeX = (W - holeW) / 2
    const holeY = 48
    ctx.roundRect(holeX, holeY, holeW, holeH, 12)
    ctx.fill()
    ctx.lineWidth = 3
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)'
    ctx.stroke()

    // 5. Floating Bottom Frosted Glass Pill with Credentials
    const pillY = H - 235
    const pillH = 165
    const pillW = W - 70
    const pillX = 35

    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)'
    ctx.beginPath()
    ctx.roundRect(pillX, pillY, pillW, pillH, 26)
    ctx.fill()
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)'
    ctx.lineWidth = 2.5
    ctx.stroke()

    // Top hairline accent glow
    ctx.strokeStyle = 'rgba(99, 102, 241, 0.7)'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(pillX + 35, pillY)
    ctx.lineTo(pillX + pillW - 35, pillY)
    ctx.stroke()

    // Developer Name
    ctx.textAlign = 'center'
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 44px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    ctx.fillText(name || 'Muhammad Umar Ilyas', W / 2, pillY + 54)

    // Role
    ctx.fillStyle = '#818cf8'
    ctx.font = 'bold 24px -apple-system, BlinkMacSystemFont, sans-serif'
    ctx.fillText(role || 'AI/ML Engineer · Generative AI & NLP', W / 2, pillY + 95)

    // Institution & Status
    ctx.fillStyle = '#94a3b8'
    ctx.font = '500 20px monospace'
    ctx.fillText((department || 'FAST-NUCES, LAHORE') + '  •  VERIFIED PASS', W / 2, pillY + 132)

  } else {
    // === BACK FACE ===
    ctx.fillStyle = '#0f172a'
    ctx.fillRect(0, 0, W, H)

    ctx.lineWidth = 16
    ctx.strokeStyle = '#1e293b'
    ctx.strokeRect(8, 8, W - 16, H - 16)

    ctx.lineWidth = 3
    ctx.strokeStyle = accentColor || '#6366f1'
    ctx.strokeRect(20, 20, W - 40, H - 40)

    // Clip Slot
    ctx.fillStyle = '#020617'
    ctx.beginPath()
    const holeW = 120
    const holeH = 24
    const holeX = (W - holeW) / 2
    const holeY = 48
    ctx.roundRect(holeX, holeY, holeW, holeH, 12)
    ctx.fill()

    ctx.textAlign = 'center'
    ctx.fillStyle = '#94a3b8'
    ctx.font = 'bold 24px monospace'
    ctx.fillText('ENGINEER IDENTITY & ACCESS', W / 2, 200)

    // Stylized monogram seal
    ctx.fillStyle = 'rgba(99, 102, 241, 0.18)'
    ctx.beginPath()
    ctx.arc(W / 2, 420, 130, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#6366f1'
    ctx.lineWidth = 4
    ctx.stroke()

    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 64px sans-serif'
    ctx.fillText('MUI', W / 2, 442)

    // Details Box
    const bBoxY = 640
    ctx.fillStyle = 'rgba(30, 41, 59, 0.7)'
    ctx.beginPath()
    ctx.roundRect(80, bBoxY, W - 160, 420, 24)
    ctx.fill()
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)'
    ctx.lineWidth = 2
    ctx.stroke()

    ctx.textAlign = 'left'
    ctx.fillStyle = '#cbd5e1'
    ctx.font = 'bold 22px monospace'
    ctx.fillText('NAME:     Muhammad Umar Ilyas', 120, bBoxY + 80)
    ctx.fillText('ROLE:     AI/ML Engineer', 120, bBoxY + 150)
    ctx.fillText('GITHUB:   github.com/umar551869', 120, bBoxY + 220)
    ctx.fillText('LINKEDIN: in/umar-ilyas-b98241336', 120, bBoxY + 290)
    ctx.fillText('INST:     FAST NUCES, Lahore', 120, bBoxY + 360)

    ctx.textAlign = 'center'
    ctx.fillStyle = '#64748b'
    ctx.font = 'bold 18px monospace'
    ctx.fillText('OFFICIAL PORTFOLIO IDENTITY BADGE', W / 2, H - 60)
  }

  return canvas
}

/* -------------------------------------------------------------------------- */
/*                                  ID card                                   */
/* -------------------------------------------------------------------------- */

const PIN_IMAGE_URL = 'https://cdn.21st.dev/assets/mirror/ad/ad5d58b0ab86bd893f0ab4792d68136796a8a319061f9a834bbee109941617c0.png'

const ROPE_RADIUS = 0.08
const ROPE_RADIAL_SEGMENTS = 10
const ROPE_TUBULAR_SEGMENTS = 28
const ROPE_TAPER_FRACTION = 0.05
const CARD_ROPE_ANCHOR_Y = 1.05
const ROPE_TOP_EXTENSION = -0.15
/** Half-extents of the card's CuboidCollider, reused to size the grab-handle. */
const CARD_HALF_WIDTH = 1.42
const CARD_HALF_HEIGHT = 2.0

/**
 * Swing feel. The lanyard behaved like a loose elastic: the card kept 82% of
 * its spin every frame and wobbled for seconds. Bleeding spin far faster removes
 * most of that residual oscillation.
 *
 * Only angular velocity is scaled. Scaling linear velocity too would fight
 * gravity every frame and make a heavy card feel floaty — the opposite of the
 * intended weight.
 */
const ANGULAR_RETENTION = 0.6

/**
 * Mass. A denser card carries real inertia: it leads the cord, swings with a
 * slower pendulum period and settles under gravity instead of twitching. The
 * cord bodies are given some mass too, since a very large mass ratio across a
 * joint makes the solver jittery.
 */
const CARD_DENSITY = 5
const CORD_DENSITY = 12

/** Phones and tablets push far more pixels now that the canvas spans the hero. */
const getMaxDpr = () => {
  if (typeof window === 'undefined') return 1.5
  const coarse = window.matchMedia?.('(pointer: coarse)').matches
  return Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 2)
}

const PIN_IMAGE_ASPECT = 1024 / 1536
const PIN_IMAGE_BOTTOM_PAD_FRACTION = (1536 - 1432) / 1536
const CARD_TOP_EDGE_Y = 0.93
const PIN_PLANE_HEIGHT = 1.35
const PIN_PLANE_WIDTH = PIN_PLANE_HEIGHT * PIN_IMAGE_ASPECT
const PIN_PLANE_Y = CARD_TOP_EDGE_Y + PIN_PLANE_HEIGHT * -PIN_IMAGE_BOTTOM_PAD_FRACTION
const PIN_PLANE_X = 0
const PIN_PLANE_Z = ROPE_RADIUS + 0.06

// Card face in local space (scaled x4)
const CARD_WIDTH = 0.716
const CARD_HEIGHT = 1
const CARD_BOTTOM_Y = 0.023
const CARD_CORNER_RADIUS = 0.05

const buildCardFaceGeometry = () => {
  const x0 = -CARD_WIDTH / 2
  const x1 = CARD_WIDTH / 2
  const y0 = CARD_BOTTOM_Y
  const y1 = CARD_BOTTOM_Y + CARD_HEIGHT
  const r = CARD_CORNER_RADIUS
  const shape = new THREE.Shape()

  shape.moveTo(x0 + r, y0)
  shape.lineTo(x1 - r, y0)
  shape.quadraticCurveTo(x1, y0, x1, y0 + r)
  shape.lineTo(x1, y1 - r)
  shape.quadraticCurveTo(x1, y1, x1 - r, y1)
  shape.lineTo(x0 + r, y1)
  shape.quadraticCurveTo(x0, y1, x0, y1 - r)
  shape.lineTo(x0, y0 + r)
  shape.quadraticCurveTo(x0, y0, x0 + r, y0)

  const geometry = new THREE.ShapeGeometry(shape, 16)
  const position = geometry.getAttribute('position')
  const uv = geometry.getAttribute('uv')

  for (let i = 0; i < position.count; i++) {
    uv.setXY(i, (position.getX(i) - x0) / CARD_WIDTH, (position.getY(i) - y0) / CARD_HEIGHT)
  }

  return geometry
}

type LanyardRigidBody = RapierRigidBody & { lerped?: THREE.Vector3 }

const getLerped = (body: LanyardRigidBody) => {
  if (!body.lerped) {
    body.lerped = new THREE.Vector3().copy(body.translation())
  }
  return body.lerped
}

// Pre-allocated BufferGeometry for zero garbage collection during rope updates
const createInitialRopeGeometry = (tubularSegments: number, radialSegments: number) => {
  const geometry = new THREE.BufferGeometry()
  const vertexCount = (tubularSegments + 1) * (radialSegments + 1)
  const positions = new Float32Array(vertexCount * 3)
  const normals = new Float32Array(vertexCount * 3)
  const uvs = new Float32Array(vertexCount * 2)

  let uvIndex = 0
  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments
    for (let j = 0; j <= radialSegments; j++) {
      uvs[uvIndex++] = t
      uvs[uvIndex++] = j / radialSegments
    }
  }

  const indices: number[] = []
  for (let j = 1; j <= tubularSegments; j++) {
    for (let i = 1; i <= radialSegments; i++) {
      const a = (radialSegments + 1) * (j - 1) + (i - 1)
      const b = (radialSegments + 1) * j + (i - 1)
      const c = (radialSegments + 1) * j + i
      const d = (radialSegments + 1) * (j - 1) + i

      indices.push(a, b, d)
      indices.push(b, c, d)
    }
  }

  geometry.setIndex(indices)
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3))
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2))

  return geometry
}

const refAxis = new THREE.Vector3(0, 0, 1)
const tangentVec = new THREE.Vector3()
const normalVec = new THREE.Vector3()
const binormalVec = new THREE.Vector3()
const pointVec = new THREE.Vector3()

const updateRopeBuffer = (
  geometry: THREE.BufferGeometry,
  curve: THREE.CatmullRomCurve3,
  tubularSegments: number,
  radialSegments: number,
  radius: number,
  taperFraction: number
) => {
  const posAttr = geometry.attributes.position as THREE.BufferAttribute
  const positions = posAttr.array as Float32Array

  let posIndex = 0
  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments
    curve.getPointAt(t, pointVec)
    curve.getTangentAt(t, tangentVec).normalize()

    // Camera-locked stable normal: eliminates 100% of Frenet frame rotational twist vibrations
    normalVec.crossVectors(tangentVec, refAxis).normalize()
    if (normalVec.lengthSq() < 0.001) {
      normalVec.set(1, 0, 0)
    }
    binormalVec.crossVectors(tangentVec, normalVec).normalize()

    const ringRadius = t < taperFraction ? radius * (t / taperFraction) : radius

    for (let j = 0; j <= radialSegments; j++) {
      const angle = (j / radialSegments) * Math.PI * 2
      const sin = Math.sin(angle)
      const cos = -Math.cos(angle)

      const normalX = cos * normalVec.x + sin * binormalVec.x
      const normalY = cos * normalVec.y + sin * binormalVec.y
      const normalZ = cos * normalVec.z + sin * binormalVec.z

      positions[posIndex++] = pointVec.x + ringRadius * normalX
      positions[posIndex++] = pointVec.y + ringRadius * normalY
      positions[posIndex++] = pointVec.z + ringRadius * normalZ
    }
  }

  posAttr.needsUpdate = true
  geometry.computeVertexNormals()
}

const resolveRgb = (cssColor: string) => {
  if (typeof document === 'undefined') return 'rgb(99, 102, 241)'
  const canvas = document.createElement('canvas')
  canvas.width = 1
  canvas.height = 1
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return 'rgb(99, 102, 241)'
  ctx.clearRect(0, 0, 1, 1)
  ctx.fillStyle = cssColor
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return `rgb(${r}, ${g}, ${b})`
}

type CardColors = { accent: string; rope: string }

type BandProps = {
  frontImage: string
  name: string
  role: string
  department: string
  idNumber: string
  isMobile: boolean
  colors: CardColors
  /** Invisible DOM grab-handle tracked to the card's projected position. */
  hitRef?: RefObject<HTMLDivElement | null>
}

const Band = ({ frontImage, name, role, department, idNumber, isMobile, colors, hitRef }: BandProps) => {
  const rope = useRef<THREE.Mesh>(null!)
  const fixed = useRef<RapierRigidBody>(null!)
  const j1 = useRef<LanyardRigidBody>(null!)
  const j2 = useRef<LanyardRigidBody>(null!)
  const card = useRef<RapierRigidBody>(null!)
  const cardAnchorLerped = useRef(new THREE.Vector3())

  const vec = new THREE.Vector3()
  const cardQuat = new THREE.Quaternion()
  const hitVec = new THREE.Vector3()
  const dragDir = new THREE.Vector3()

  const segmentProps: RigidBodyProps = {
    type: 'dynamic',
    canSleep: true,
    colliders: false,
    // Stiffer than the original 32/20 so the lanyard reads as a cord rather
    // than a spring, but not so stiff that it stops moving altogether.
    angularDamping: 45.0,
    linearDamping: 28.0
  }

  const frontTexture = useTexture(frontImage)
  const pinTexture = useTexture(PIN_IMAGE_URL)
  const cardGeometry = useMemo(() => buildCardFaceGeometry(), [])

  // Force re-render as soon as front image completes decoding
  const [imgTick, setImgTick] = useState(0)
  useEffect(() => {
    const img = frontTexture?.image as HTMLImageElement | undefined
    if (!img) return
    if (img.complete && img.naturalWidth > 0) {
      setImgTick(t => t + 1)
    } else {
      img.onload = () => setImgTick(t => t + 1)
    }
  }, [frontTexture])

  // Allocate rope geometry ONCE for rock-solid stability
  const ropeGeometry = useMemo(() => {
    return createInitialRopeGeometry(ROPE_TUBULAR_SEGMENTS, ROPE_RADIAL_SEGMENTS)
  }, [])

  // Create front and back badge textures
  const { frontMap, backMap } = useMemo(() => {
    const img = (frontTexture.image as HTMLImageElement) || null

    const fCanvas = createBadgeCanvas(img, name, role, department, idNumber, colors.accent, false)
    const bCanvas = createBadgeCanvas(img, name, role, department, idNumber, colors.accent, true)

    const fTex = new THREE.CanvasTexture(fCanvas)
    fTex.colorSpace = THREE.SRGBColorSpace
    fTex.anisotropy = 16
    fTex.needsUpdate = true

    const bTex = new THREE.CanvasTexture(bCanvas)
    bTex.colorSpace = THREE.SRGBColorSpace
    bTex.anisotropy = 16
    bTex.needsUpdate = true

    return { frontMap: fTex, backMap: bTex }
  }, [frontTexture.image, imgTick, name, role, department, idNumber, colors.accent])

  // 4-Point Chordal Catmull-Rom curve (eliminates degenerate zero-distance Frenet frame singularities)
  const [curve] = useState(() => {
    const ropeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -2.7, 0), // 0: card top anchor
      new THREE.Vector3(0, -1.8, 0), // 1: intermediate joint j2
      new THREE.Vector3(0, -0.9, 0), // 2: intermediate joint j1
      new THREE.Vector3(0, 0, 0)     // 3: ceiling mount
    ])
    ropeCurve.curveType = 'chordal'
    return ropeCurve
  })

  const [dragged, drag] = useState<THREE.Vector3 | false>(false)

  // Direct 1-to-1 joint chain (eliminates ghost joint vibrations)
  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1.0])
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1.0])
  useSphericalJoint(j2, card, [
    [0, 0, 0],
    [0, CARD_ROPE_ANCHOR_Y, 0]
  ])

  useFrame((state, delta) => {
    // Clamp delta to prevent time-step explosion on tab switch or dropped frames
    const safeDelta = Math.min(delta, 0.033)

    if (dragged) {
      // Exact ray/plane intersection at the card's z-plane. The previous
      // approximation used |camera.position|, which is only correct while the
      // camera sits on the z-axis; the badge layer offsets it in x and y.
      // dragDir must be its own vector: Vector3.sub() mutates in place, so
      // reusing `vec` here aliased the direction to the output and threw the
      // card off-screen the moment it was grabbed.
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera)
      dragDir.copy(vec).sub(state.camera.position).normalize()
      const dist =
        Math.abs(dragDir.z) > 1e-6
          ? -state.camera.position.z / dragDir.z
          : state.camera.position.length()
      vec.copy(state.camera.position).addScaledVector(dragDir, dist)
      ;[card, j1, j2, fixed].forEach(ref => ref.current?.wakeUp())
      card.current?.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z
      })
    }

    if (fixed.current && card.current && j1.current && j2.current) {
      // Deep low-pass filter on intermediate joint translations
      ;[j1, j2].forEach(ref => {
        const lerped = getLerped(ref.current)
        lerped.lerp(ref.current.translation(), Math.min(1, safeDelta * 6.0))
      })

      const cardPos = card.current.translation()
      const cardRot = card.current.rotation()

      cardQuat.set(cardRot.x, cardRot.y, cardRot.z, cardRot.w)

      // 0: Lerped card anchor point (completely eliminates string-to-card vibration)
      const targetAnchor = vec
        .set(0, CARD_ROPE_ANCHOR_Y + ROPE_TOP_EXTENSION, 0)
        .applyQuaternion(cardQuat)
        .add(cardPos as THREE.Vector3)

      if (cardAnchorLerped.current.lengthSq() === 0) {
        cardAnchorLerped.current.copy(targetAnchor)
      } else {
        cardAnchorLerped.current.lerp(targetAnchor, Math.min(1, safeDelta * 14.0))
      }
      curve.points[0].copy(cardAnchorLerped.current)

      // 1, 2: Smooth low-pass filtered intermediate joints
      curve.points[1].copy(getLerped(j2.current))
      curve.points[2].copy(getLerped(j1.current))

      // 3: Fixed ceiling mount
      curve.points[3].copy(fixed.current.translation())

      // In-place buffer update for 120 FPS seamless smoothness
      if (rope.current && rope.current.geometry) {
        updateRopeBuffer(
          rope.current.geometry,
          curve,
          ROPE_TUBULAR_SEGMENTS,
          ROPE_RADIAL_SEGMENTS,
          ROPE_RADIUS,
          ROPE_TAPER_FRACTION
        )
      }

      // Bleed off spin and drift so the badge settles quickly instead of
      // swinging elastically. Skipped while dragging so the card still
      // tracks the pointer 1:1.
      if (!dragged) {
        const angvel = card.current.angvel()
        card.current.setAngvel({
          x: angvel.x * ANGULAR_RETENTION,
          y: angvel.y * ANGULAR_RETENTION,
          z: angvel.z * ANGULAR_RETENTION
        }, true)
      }

      // Track the invisible grab-handle to the card's projected screen box.
      // Styles are written directly (never React state) to stay off the
      // render path; this is what lets a touch on the card drag it while a
      // touch anywhere else still scrolls the page.
      const hit = hitRef?.current
      if (hit) {
        hitVec.copy(cardPos as THREE.Vector3).project(state.camera)
        const x = (hitVec.x * 0.5 + 0.5) * state.size.width
        const y = (-hitVec.y * 0.5 + 0.5) * state.size.height
        const w = CARD_HALF_WIDTH * 2 * PX_PER_WORLD_UNIT
        const h = CARD_HALF_HEIGHT * 2 * PX_PER_WORLD_UNIT
        hit.style.width = `${w}px`
        hit.style.height = `${h}px`
        hit.style.transform = `translate3d(${x - w / 2}px, ${y - h / 2}px, 0)`
      }
    }
  })

  return (
    <>
      <group position={[0, 2.7, 0]}>
        {/* Fixed mount */}
        <RigidBody ref={fixed} {...segmentProps} type="fixed" position={[0, 0, 0]} />

        {/* Small hook the lanyard hangs from, centred on the mount point. */}
        <group position={[0, 0, 0]}>
          {/* Ring the cord passes through */}
          <mesh position={[0, 0.07, 0]}>
            <torusGeometry args={[0.15, 0.038, 14, 32]} />
            <meshStandardMaterial color={colors.rope} roughness={0.32} metalness={0.62} />
          </mesh>
          {/* Stud fixing it to the ceiling */}
          <mesh position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 0.28, 16]} />
            <meshStandardMaterial color={colors.rope} roughness={0.32} metalness={0.62} />
          </mesh>
          {/* Mounting plate */}
          <mesh position={[0, 0.46, 0]}>
            <cylinderGeometry args={[0.17, 0.17, 0.06, 20]} />
            <meshStandardMaterial color={colors.rope} roughness={0.4} metalness={0.5} />
          </mesh>
        </group>

        {/* Hanging joint chain: exactly 2 intermediate joints matching the 4-point spline */}
        <RigidBody position={[0.01, -0.9, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.08]} density={CORD_DENSITY} />
        </RigidBody>
        <RigidBody position={[0.02, -1.8, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.08]} density={CORD_DENSITY} />
        </RigidBody>

        {/* Card Body with high stability damping */}
        <RigidBody
          position={[0.03, -2.75, 0]}
          ref={card}
          angularDamping={12.0}
          linearDamping={5.0}
          colliders={false}
          type={dragged ? 'kinematicPosition' : 'dynamic'}
        >
          <CuboidCollider args={[CARD_HALF_WIDTH, CARD_HALF_HEIGHT, 0.018]} density={CARD_DENSITY} />
          <group
            scale={4}
            position={[0, -3.16, -0.09]}
            onPointerUp={(e: ThreeEvent<PointerEvent>) => {
              ;(e.target as Element).releasePointerCapture(e.pointerId)
              drag(false)
              if (typeof document !== 'undefined') {
                document.body.style.userSelect = ''
                document.body.style.touchAction = ''
              }
            }}
            onPointerCancel={(e: ThreeEvent<PointerEvent>) => {
              ;(e.target as Element).releasePointerCapture(e.pointerId)
              drag(false)
              if (typeof document !== 'undefined') {
                document.body.style.userSelect = ''
                document.body.style.touchAction = ''
              }
            }}
            onPointerDown={(e: ThreeEvent<PointerEvent>) => {
              ;(e.target as Element).setPointerCapture(e.pointerId)
              drag(new THREE.Vector3().copy(e.point).sub(vec.copy(card.current!.translation())))
              if (typeof document !== 'undefined') {
                document.body.style.userSelect = 'none'
                document.body.style.touchAction = 'none'
              }
            }}
          >
            {/* Front Face */}
            <mesh geometry={cardGeometry} position={[0, 0, 0.004]}>
              <meshBasicMaterial map={frontMap} toneMapped={false} />
            </mesh>
            {/* Back Face */}
            <mesh geometry={cardGeometry} position={[0, 0, 0.001]} rotation={[0, Math.PI, 0]}>
              <meshBasicMaterial map={backMap} toneMapped={false} />
            </mesh>
          </group>

          {/* Pin Graphic */}
          <mesh position={[PIN_PLANE_X, PIN_PLANE_Y, PIN_PLANE_Z]}>
            <planeGeometry args={[PIN_PLANE_WIDTH, PIN_PLANE_HEIGHT]} />
            <meshBasicMaterial map={pinTexture} transparent alphaTest={0.1} toneMapped={false} />
          </mesh>
        </RigidBody>
      </group>

      {/* Rope mesh with static geometry updated in-place */}
      <mesh ref={rope} geometry={ropeGeometry} frustumCulled={false}>
        <meshStandardMaterial color={colors.rope} roughness={0.4} metalness={0.2} />
      </mesh>
    </>
  )
}

const LIGHT = new THREE.Color().setRGB(1, 1, 1)

const StudioLighting = () => (
  <Environment blur={0.75}>
    <Lightformer intensity={2} color={LIGHT} position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
    <Lightformer intensity={3} color={LIGHT} position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
    <Lightformer intensity={3} color={LIGHT} position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
    <Lightformer
      intensity={8}
      color={LIGHT}
      position={[-10, 0, 14]}
      rotation={[0, Math.PI / 2, Math.PI / 3]}
      scale={[100, 10, 1]}
    />
  </Environment>
)

const REFERENCE_HEIGHT_PX = 520
const CAMERA_Z = 18.5
const CAMERA_FOV_DEG = 22
const WORLD_UNITS_PER_PX = (2 * CAMERA_Z * Math.tan((CAMERA_FOV_DEG / 2) * (Math.PI / 180))) ** -1
const PX_PER_WORLD_UNIT = REFERENCE_HEIGHT_PX * WORLD_UNITS_PER_PX
/** Centre of the badge's layout slot, in canvas pixels. */
export type SlotCentre = { cx: number; cy: number }

/**
 * Parks the world origin (the card's resting point) over the badge's layout
 * slot. Scaling z with canvas height keeps pixels-per-world-unit fixed at
 * PX_PER_WORLD_UNIT, so the card renders at the same on-screen size no matter
 * how large the canvas is — which is what lets the canvas span the whole hero
 * without the badge growing.
 */
const CameraAlign = ({ slot }: { slot: RefObject<SlotCentre | null> }) => {
  useFrame(state => {
    const camera = state.camera
    camera.position.z = CAMERA_Z * (state.size.height / REFERENCE_HEIGHT_PX)

    const centre = slot.current
    if (!centre) {
      camera.position.x = 0
      camera.position.y = 0
      return
    }

    // Inverted relative to the target offset: moving the camera right shifts
    // what you see to the left.
    camera.position.x = (state.size.width / 2 - centre.cx) / PX_PER_WORLD_UNIT
    // The card hangs a little below world origin, so it rests just under the
    // slot centre — exactly as it did when the canvas *was* the slot.
    camera.position.y = (centre.cy - state.size.height / 2) / PX_PER_WORLD_UNIT
  })

  return null
}

export type IdCardProps = {
  frontImage?: string
  name?: string
  role?: string
  department?: string
  idNumber?: string
  className?: string
  /** Element the card should rest over. The canvas may be far larger. */
  slotRef?: RefObject<HTMLElement | null>
}

const IdCard = ({
  frontImage = '/assets/badge-profile.jpeg',
  name = 'Muhammad Umar Ilyas',
  role = 'AI/ML Engineer · Generative AI & NLP',
  department = 'FAST-NUCES // AI LAB',
  idNumber = 'MUI-FAST-2026',
  className,
  slotRef
}: IdCardProps) => {
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 1024)
  const [contextLossKey, setContextLossKey] = useState(0)
  const eventSourceRef = useRef<HTMLElement | null>(typeof document !== 'undefined' ? document.body : null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const hitRef = useRef<HTMLDivElement>(null)
  const slotCentre = useRef<SlotCentre | null>(null)
  const [active, setActive] = useState(true)

  // Measure the slot relative to the canvas. Done with observers rather than
  // per-frame getBoundingClientRect, which would force layout every frame.
  useEffect(() => {
    const measure = () => {
      const wrap = wrapRef.current
      const slot = slotRef?.current
      if (!wrap) return
      if (!slot) {
        slotCentre.current = null
        return
      }
      const w = wrap.getBoundingClientRect()
      const s = slot.getBoundingClientRect()
      slotCentre.current = {
        cx: s.left - w.left + s.width / 2,
        cy: s.top - w.top + s.height / 2
      }
    }

    measure()
    const ro = new ResizeObserver(measure)
    if (wrapRef.current) ro.observe(wrapRef.current)
    if (slotRef?.current) ro.observe(slotRef.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [slotRef])

  // Stop rendering and simulating while the hero is scrolled away.
  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    const io = new IntersectionObserver(entries => setActive(entries[0]?.isIntersecting ?? true), {
      rootMargin: '120px'
    })
    io.observe(wrap)
    return () => io.disconnect()
  }, [])

  const primaryProbeRef = useRef<HTMLSpanElement>(null)
  const foregroundProbeRef = useRef<HTMLSpanElement>(null)
  const [colors, setColors] = useState<CardColors>({ accent: '#6366f1', rope: '#3b82f6' })

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const updateColors = () => {
      if (!primaryProbeRef.current || !foregroundProbeRef.current) return
      const accent = resolveRgb(getComputedStyle(primaryProbeRef.current).fill || '#6366f1')
      const rope = resolveRgb(getComputedStyle(foregroundProbeRef.current).fill || '#3b82f6')
      setColors(prev => (prev.accent === accent && prev.rope === rope ? prev : { accent, rope }))
    }

    updateColors()

    const observers: MutationObserver[] = []
    for (let node: HTMLElement | null = primaryProbeRef.current; node; node = node.parentElement) {
      const observer = new MutationObserver(updateColors)
      observer.observe(node, { attributes: true, attributeFilter: ['class', 'style'] })
      observers.push(observer)
    }

    return () => observers.forEach(observer => observer.disconnect())
  }, [])

  return (
    <div
      ref={wrapRef}
      aria-label="Interactive 3D ID Badge"
      // No `touch-none` here: the layer is pointer-events-none and only the
      // grab-handle below opts back in, so vertical swipes scroll the page.
      className={cn('relative w-full select-none drop-shadow-2xl', className)}
    >
      <span ref={primaryProbeRef} className="fill-primary hidden" />
      <span ref={foregroundProbeRef} className="fill-foreground hidden" />
      {/* Invisible grab-handle, moved to the card's projected box each frame. */}
      <div
        ref={hitRef}
        aria-hidden="true"
        className="pointer-events-auto absolute top-0 left-0 cursor-grab touch-none active:cursor-grabbing"
        style={{ willChange: 'transform' }}
      />
      <Canvas
        key={contextLossKey}
        eventSource={eventSourceRef as RefObject<HTMLElement>}
        frameloop={active ? 'always' : 'never'}
        camera={{ position: [0, 0, 18.5], fov: 22 }}
        // Coarse pointers (phones/tablets) cap lower: the badge layer now spans
        // the whole hero, so it pushes several times the pixels it used to.
        dpr={[1, getMaxDpr()]}
        gl={{ alpha: true, antialias: !isMobile, powerPreference: 'high-performance' }}
        onCreated={state => {
          state.gl.setClearAlpha(0)
          state.gl.domElement.addEventListener('webglcontextlost', event => {
            event.preventDefault()
            setContextLossKey(key => key + 1)
          })

          state.setEvents({
            compute: (event, s) => {
              const rect = s.gl.domElement.getBoundingClientRect()
              const x = event.clientX - rect.left
              const y = event.clientY - rect.top
              s.pointer.set((x / s.size.width) * 2 - 1, -(y / s.size.height) * 2 + 1)
              s.raycaster.setFromCamera(s.pointer, s.camera)
            }
          })
        }}
      >
        <CameraAlign slot={slotCentre} />
        <ambientLight intensity={Math.PI * 0.9} />
        <Physics gravity={[0, -9.81, 0]} timeStep={1 / 60} paused={!active}>
          <Band
            frontImage={frontImage}
            name={name}
            role={role}
            department={department}
            idNumber={idNumber}
            isMobile={isMobile}
            colors={colors}
            hitRef={hitRef}
          />
        </Physics>
        <StudioLighting />
      </Canvas>
    </div>
  )
}


export default IdCard
export { IdCard }
