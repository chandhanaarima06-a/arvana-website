import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

// A 30-second animated story, driven entirely by time t so it can play, pause and jump to any scene.
export const STORY = [
  { at: 0, before: true, text: '9:40 pm. New WhatsApp enquiries keep arriving, but the clinic is closed and nobody can reply.' },
  { at: 5, before: true, text: 'By morning, those patients have moved on. The chair is empty and the doctor is worried.' },
  { at: 10, before: false, text: 'With Arvana, the WhatsApp agent answers every message in seconds, even at night.' },
  { at: 14.5, before: false, text: 'It offers free slots and books each appointment. The calendar fills up and reminders go out.' },
  { at: 19.5, before: false, text: 'Patients show up on time, and happy patients leave Google reviews.' },
  { at: 25, before: false, text: 'Less chasing, more patients in the chair. Problem solved.' },
]
const END = 30

const clamp = (x: number) => Math.min(1, Math.max(0, x))
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a))
const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2)
const lerp = (a: number, b: number, x: number) => a + (b - a) * x
const pop = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2)
const sceneAt = (t: number) => STORY.reduce((idx, s, i) => (t >= s.at ? i : idx), 0)

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y)
  return s
}

function starShape() {
  const s = new THREE.Shape()
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 0.09 : 0.21, a = (i / 10) * Math.PI * 2 + Math.PI / 2
    if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r)
    else s.moveTo(Math.cos(a) * r, Math.sin(a) * r)
  }
  return s
}

// mood: -1 = sad, 0 = calm, 1 = happy
function drawFace(ctx: CanvasRenderingContext2D, mood: number) {
  const sad = Math.max(-mood, 0), up = Math.max(mood, 0) * 4
  ctx.clearRect(0, 0, 128, 128)
  ctx.fillStyle = ctx.strokeStyle = '#2a1712'
  ctx.lineCap = 'round'
  for (const x of [44, 84]) { ctx.beginPath(); ctx.arc(x, 60, 7, 0, Math.PI * 2); ctx.fill() }
  ctx.lineWidth = 5
  ctx.beginPath(); ctx.moveTo(30, 44 + sad * 5 - up); ctx.lineTo(54, 44 - sad * 6 - up); ctx.stroke()
  ctx.beginPath(); ctx.moveTo(98, 44 + sad * 5 - up); ctx.lineTo(74, 44 - sad * 6 - up); ctx.stroke()
  ctx.lineWidth = 6
  ctx.beginPath(); ctx.moveTo(46, 90); ctx.quadraticCurveTo(64, 90 + 22 * mood, 82, 90); ctx.stroke()
  if (mood > 0) {
    ctx.fillStyle = `rgba(240,110,110,${mood * 0.45})`
    for (const x of [32, 96]) { ctx.beginPath(); ctx.arc(x, 80, 9, 0, Math.PI * 2); ctx.fill() }
  }
}

function faceTexture(mood: number) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const ctx = canvas.getContext('2d')!
  drawFace(ctx, mood)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return { tex, ctx }
}

export default function StoryScene() {
  const host = useRef<HTMLDivElement>(null)
  const fills = useRef<(HTMLSpanElement | null)[]>([])
  const api = useRef<{ seek(t: number): void; play(on: boolean): void } | null>(null)
  const [scene, setScene] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [ended, setEnded] = useState(false)

  useEffect(() => {
    const el = host.current
    if (!el) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = innerWidth < 760
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !small })
    } catch {
      el.classList.add('story-fallback')
      return
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    el.prepend(renderer.domElement)

    const scene3 = new THREE.Scene()
    const bg = new THREE.Color()
    scene3.background = bg
    const camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.1, 100)

    const mat = (color: number, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, ...extra })
    const box = (w: number, h: number, d: number, color: number | THREE.Material) =>
      new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof color === 'number' ? mat(color) : color)

    // Light: cool night, then warm day.
    const ambient = new THREE.HemisphereLight(0xffffff, 0x444466, 1)
    const key = new THREE.DirectionalLight(0xffffff, 1.6)
    key.position.set(4, 7, 5)
    scene3.add(ambient, key)

    // Room
    const wallMat = mat(0xf4ece6)
    const floor = box(8, 0.2, 6.4, 0xe9e1dc); floor.position.set(0, -0.1, 0)
    const back = box(8, 4.2, 0.2, wallMat); back.position.set(0, 2, -3.1)
    const side = box(0.2, 4.2, 6.4, wallMat); side.position.set(-4, 2, 0)
    const skirting = box(8, 0.18, 0.05, 0xa41418); skirting.position.set(0, 0.09, -2.98)
    scene3.add(floor, back, side, skirting)

    // Window with moon/sun
    const windowMat = new THREE.MeshBasicMaterial({ color: 0x0e1a3a })
    const win = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.1), windowMat)
    win.position.set(-1.6, 2.7, -2.99)
    const frame = box(1.66, 1.26, 0.04, 0xffffff); frame.position.set(-1.6, 2.7, -3.0)
    const orbMat = new THREE.MeshBasicMaterial({ color: 0xe8ecff })
    const orb = new THREE.Mesh(new THREE.CircleGeometry(0.16, 32), orbMat)
    orb.position.set(-1.2, 2.9, -2.98)
    scene3.add(frame, win, orb)

    // Reception desk and phone
    const desk = box(2.4, 1, 0.8, 0xa41418); desk.position.set(-1.8, 0.5, -0.9)
    const deskTop = box(2.55, 0.08, 0.95, 0xffffff); deskTop.position.set(-1.8, 1.04, -0.9)
    const phone = box(0.34, 0.6, 0.05, 0x1c1c22); phone.position.set(-2.2, 1.38, -0.8); phone.rotation.y = 0.5
    const screenMat = new THREE.MeshBasicMaterial({ color: 0xff8080 })
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.5), screenMat)
    screen.position.z = 0.03
    phone.add(screen)
    scene3.add(desk, deskTop, phone)

    // Treatment chair
    const chair = new THREE.Group()
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 0.45, 20), mat(0xd9d2ce)); base.position.y = 0.22
    const cushion = mat(0xe9a23b)
    const seat = box(0.8, 0.18, 1.1, cushion); seat.position.y = 0.52
    const backrest = box(0.8, 0.95, 0.16, cushion); backrest.position.set(0, 0.95, -0.55); backrest.rotation.x = -0.35
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), mat(0xffffff, { emissive: 0xfff2c8, emissiveIntensity: 0.4 }))
    lamp.position.set(0.55, 1.95, 0.1)
    const lampArm = box(0.05, 1.9, 0.05, 0xd9d2ce); lampArm.position.set(0.55, 0.98, -0.2)
    chair.add(base, seat, backrest, lamp, lampArm)
    chair.position.set(1.9, 0, -0.2)
    chair.rotation.y = -0.5
    scene3.add(chair)

    // Plant
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.17, 0.4, 16), mat(0xffffff)); pot.position.set(-3.4, 0.2, -2.5)
    const leaves = new THREE.Mesh(new THREE.ConeGeometry(0.38, 1.1, 7), mat(0x3f8f5a)); leaves.position.set(-3.4, 0.95, -2.5)
    scene3.add(pot, leaves)

    // Appointment calendar on the wall: 3 x 2 slots
    const board = new THREE.Group()
    board.position.set(1.5, 2.55, -2.98)
    const boardBg = box(1.9, 1.25, 0.05, 0xffffff)
    const boardHead = box(1.9, 0.24, 0.06, 0xa41418); boardHead.position.y = 0.5
    board.add(boardBg, boardHead)
    const cellMats: THREE.MeshStandardMaterial[] = []
    const cells: THREE.Mesh[] = []
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
      const m = mat(0xeee8e5)
      const cell = box(0.5, 0.34, 0.04, m)
      cell.position.set(-0.58 + c * 0.58, 0.12 - r * 0.42, 0.05)
      board.add(cell); cells.push(cell); cellMats.push(m)
    }
    scene3.add(board)
    board.updateMatrixWorld(true)
    const cellWorld = cells.map(c => c.getWorldPosition(new THREE.Vector3()))

    // Soft shadow texture for people
    const blobCanvas = document.createElement('canvas')
    blobCanvas.width = blobCanvas.height = 64
    const bctx = blobCanvas.getContext('2d')!
    const grad = bctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    grad.addColorStop(0, 'rgba(255,255,255,1)'); grad.addColorStop(1, 'rgba(255,255,255,0)')
    bctx.fillStyle = grad; bctx.fillRect(0, 0, 64, 64)
    const blobTex = new THREE.CanvasTexture(blobCanvas)

    const person = (coat: number, skin: number, hair: number, face: THREE.Texture) => {
      const g = new THREE.Group()
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.7, 6, 14), mat(coat)); body.position.y = 0.72
      const head = new THREE.Group(); head.position.y = 1.48
      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 18), mat(skin))
      const hairMesh = new THREE.Mesh(new THREE.SphereGeometry(0.315, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), mat(hair)); hairMesh.rotation.x = -0.35
      const faceMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.44), new THREE.MeshBasicMaterial({ map: face, transparent: true }))
      faceMesh.position.z = 0.305
      head.add(skull, hairMesh, faceMesh)
      const arm = (s: number) => {
        const pivot = new THREE.Group(); pivot.position.set(s * 0.36, 1.1, 0)
        const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.42, 4, 8), mat(coat)); a.position.y = -0.27
        pivot.add(a); return pivot
      }
      const armL = arm(-1), armR = arm(1)
      const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex, color: 0x000000, transparent: true, opacity: 0.25, depthWrite: false }))
      shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.01
      g.add(body, head, armL, armR, shadow)
      scene3.add(g)
      return { g, head, armL, armR }
    }

    const docFace = faceTexture(-0.4)
    let lastMood = -0.4
    const doctor = person(0xffffff, 0xc68a5f, 0x1d1412, docFace.tex)
    doctor.g.position.set(0.3, 0, -0.6)
    doctor.g.scale.setScalar(1.15)
    const happyFace = faceTexture(0.9).tex
    const patients = [person(0x3b7dd8, 0xb07650, 0x2a1a14, happyFace), person(0x2fa37a, 0xd39b74, 0x3a2418, happyFace)]
    const walks = [
      { start: 19.6, from: new THREE.Vector3(3.6, 0, 3), to: new THREE.Vector3(2.85, 0, 0.9) },
      { start: 20.4, from: new THREE.Vector3(3.6, 0, 3), to: new THREE.Vector3(-0.7, 0, 0.6) },
    ]

    // WhatsApp messages
    const bubbleGeo = new THREE.ExtrudeGeometry(roundedRect(0.62, 0.24, 0.08), { depth: 0.04, bevelEnabled: false })
    const unread = new THREE.Color(0xf6c8c9), replied = new THREE.Color(0xcff5c9)
    const bubbles = Array.from({ length: 6 }, () => {
      const m = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true }) // unlit, so messages glow like notifications
      const b = new THREE.Mesh(bubbleGeo, m)
      scene3.add(b)
      return { b, m }
    })
    // Message faces: text lines plus an unread dot, or blue double ticks once answered.
    const msgTexture = (answered: boolean) => {
      const c = document.createElement('canvas'); c.width = 256; c.height = 96
      const x = c.getContext('2d')!
      x.fillStyle = '#7d6f73'
      x.fillRect(22, 26, 150, 12); x.fillRect(22, 54, 100, 12)
      if (answered) {
        x.strokeStyle = '#34b7f1'; x.lineWidth = 7; x.lineCap = 'round'
        for (const dx of [0, 16]) { x.beginPath(); x.moveTo(186 + dx, 60); x.lineTo(196 + dx, 70); x.lineTo(214 + dx, 48); x.stroke() }
      } else {
        x.fillStyle = '#d4262c'; x.beginPath(); x.arc(212, 48, 14, 0, Math.PI * 2); x.fill()
      }
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace
      return tex
    }
    const unreadTex = msgTexture(false), answeredTex = msgTexture(true)
    bubbles.forEach(({ b }) => {
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.22), new THREE.MeshBasicMaterial({ map: unreadTex, transparent: true }))
      face.position.z = 0.045
      b.add(face)
    })
    const stackPos = (i: number) => new THREE.Vector3(-1.55 + (i % 2 ? 0.22 : -0.22), 1.75 + i * 0.36, -0.1)
    const BUBBLE = 1.4

    // Arvana: the orange dot that arrives and answers
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 18), mat(0xf0a008, { emissive: 0xf0a008, emissiveIntensity: 0.7 }))
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: blobTex, color: 0xf0a008, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }))
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.015, 8, 48), new THREE.MeshBasicMaterial({ color: 0xf0a008, transparent: true }))
    scene3.add(dot, glow, ring)

    // Review stars
    const starGeo = new THREE.ExtrudeGeometry(starShape(), { depth: 0.05, bevelEnabled: false })
    const stars = Array.from({ length: 5 }, () => {
      const s = new THREE.Mesh(starGeo, mat(0xf0a008, { emissive: 0xf0a008, emissiveIntensity: 0.5 }))
      scene3.add(s)
      return s
    })

    const night = { bg: new THREE.Color(0x161b2b), wall: new THREE.Color(0x4a4f68), win: new THREE.Color(0x0e1a3a), orb: new THREE.Color(0xe8ecff), light: new THREE.Color(0x8fa4ff) }
    const day = { bg: new THREE.Color(0xfbeee4), wall: new THREE.Color(0xf6ede7), win: new THREE.Color(0x9fd4ff), orb: new THREE.Color(0xffc94a), light: new THREE.Color(0xfff0dc) }
    const camTarget = new THREE.Vector3(0, 1.45, -0.7)
    let aspect = 16 / 9

    const faceMat = (b: THREE.Mesh) => (b.children[0] as THREE.Mesh).material as THREE.MeshBasicMaterial
    const frameAt = (t: number) => {
      const h = ease(seg(t, 10, 12.5))
      const joy = ease(seg(t, 22, 26))
      bg.lerpColors(night.bg, day.bg, h)
      wallMat.color.lerpColors(night.wall, day.wall, h)
      windowMat.color.lerpColors(night.win, day.win, h)
      orbMat.color.lerpColors(night.orb, day.orb, h)
      orb.position.y = lerp(2.95, 3.05, h)
      ambient.color.lerpColors(night.light, day.light, h)
      ambient.intensity = lerp(0.55, 1.15, h)
      key.intensity = lerp(0.5, 1.7, h)
      key.color.lerpColors(night.light, day.light, h)
      screenMat.color.setHex(t < 10 ? (Math.sin(t * 7) > 0 ? 0xff6b6b : 0xffb0b0) : 0xd9fdd3)

      // Messages: pile up unanswered, drift away, then get answered and become bookings.
      bubbles.forEach(({ b, m }, i) => {
        const p = stackPos(i)
        if (t < 10) {
          const appear = pop(seg(t, 0.4 + i * 0.65, 0.9 + i * 0.65))
          const drift = ease(seg(t, 5.2 + i * 0.15, 8.6 + i * 0.15))
          b.position.set(p.x + drift * 0.4, p.y + drift * 1.4, p.z + drift * 0.6)
          b.scale.setScalar(Math.max(BUBBLE * appear * (1 - drift * 0.5), 0.001))
          m.color.copy(unread)
          m.opacity = 1 - drift * 0.9
          faceMat(b).map = unreadTex
          faceMat(b).opacity = m.opacity
          b.visible = appear > 0 && drift < 1
        } else {
          const appear = pop(seg(t, 10.3 + i * 0.25, 10.8 + i * 0.25))
          const answered = seg(t, 11 + i * 0.5, 11.25 + i * 0.5)
          const fly = ease(seg(t, 15 + i * 0.65, 15.9 + i * 0.65))
          const target = cellWorld[i]
          b.position.set(lerp(p.x, target.x, fly), lerp(p.y, target.y, fly) + Math.sin(fly * Math.PI) * 0.9, lerp(p.z, target.z + 0.08, fly))
          b.scale.setScalar(Math.max(BUBBLE * appear * (1 - fly * 0.7), 0.001))
          m.color.lerpColors(unread, replied, answered)
          m.opacity = 1
          faceMat(b).map = answered > 0.5 ? answeredTex : unreadTex
          faceMat(b).opacity = 1
          b.visible = appear > 0 && fly < 1
        }
        const booked = t >= 15.9 + i * 0.65
        cellMats[i].color.setHex(booked ? 0xf0a008 : 0xeee8e5)
        cells[i].scale.setScalar(booked ? lerp(0.6, 1, pop(seg(t, 15.9 + i * 0.65, 16.3 + i * 0.65))) : 1)
      })

      // Arvana arrives
      const arrive = ease(seg(t, 9.6, 11))
      const bob = Math.sin(t * 2.4) * 0.06
      dot.position.set(-0.95, lerp(5.6, 2.55, arrive) + (arrive === 1 ? bob : 0), -0.5)
      dot.visible = glow.visible = t > 9.6
      glow.position.copy(dot.position)
      glow.scale.setScalar(1 + Math.sin(t * 5) * 0.1)
      const pulse = t >= 11 && t < 14 ? ((t - 11) % 0.5) / 0.5 : 1
      ring.position.copy(dot.position)
      ring.scale.setScalar(1 + pulse * 2.5)
      ;(ring.material as THREE.MeshBasicMaterial).opacity = 1 - pulse
      ring.visible = pulse < 1
      ring.lookAt(camera.position)

      // Doctor: worried at night, relieved, then happy and waving.
      const mood = t < 10 ? lerp(-0.4, -1, seg(t, 2, 7)) : lerp(-1, 0.3, h) + joy * 0.7
      if (Math.abs(mood - lastMood) > 0.03) { drawFace(docFace.ctx, mood); docFace.tex.needsUpdate = true; lastMood = mood }
      const sad = Math.max(-mood, 0)
      doctor.head.rotation.x = sad * 0.14
      doctor.g.position.y = t > 22 && t < 27 ? Math.abs(Math.sin(t * 6)) * 0.08 * joy : 0
      doctor.g.rotation.y = Math.atan2(camera.position.x - doctor.g.position.x, camera.position.z - doctor.g.position.z) - 0.25
      const wave = seg(t, 25, 25.6)
      doctor.armR.rotation.z = lerp(0.1, 2.5, wave) + Math.sin(t * 9) * 0.3 * wave
      doctor.armL.rotation.z = -0.1 - sad * 0.05

      // Patients walk in
      patients.forEach((pt, i) => {
        const w = walks[i]
        const k = seg(t, w.start, w.start + 3)
        pt.g.visible = t > w.start
        pt.g.position.lerpVectors(w.from, w.to, ease(k))
        const moving = k > 0 && k < 1
        pt.g.position.y = moving ? Math.abs(Math.sin(t * 9)) * 0.06 : 0
        const face = Math.atan2(camera.position.x - pt.g.position.x, camera.position.z - pt.g.position.z)
        const dir = Math.atan2(w.to.x - w.from.x, w.to.z - w.from.z)
        pt.g.rotation.y = moving ? dir : face
        pt.armL.rotation.z = -0.1 + (moving ? Math.sin(t * 9) * 0.25 : 0)
        pt.armR.rotation.z = 0.1 - (moving ? Math.sin(t * 9) * 0.25 : 0)
      })

      // Google review stars
      stars.forEach((s, i) => {
        const k = seg(t, 22.4 + i * 0.3, 23.4 + i * 0.3)
        s.visible = k > 0
        s.position.set(lerp(2.6, -0.4 + i * 0.5, ease(k)), lerp(1.6, 3.05 + Math.sin(i * 1.3) * 0.08, ease(k)), lerp(0.8, 0.6, k))
        s.scale.setScalar(Math.max(pop(k), 0.001))
        s.rotation.y = (1 - k) * 6 + Math.sin(t * 1.5 + i) * 0.3
      })

      // Camera: slow orbit, moving closer for the happy ending
      const ang = lerp(0.66, 0.42, t / END) + Math.sin(t * 0.25) * 0.05
      const r = lerp(8.4, 7, ease(seg(t, 24, END))) * (aspect < 1.2 ? 1.5 : 1)
      camera.position.set(Math.sin(ang) * r, lerp(3.7, 3.1, t / END), Math.cos(ang) * r)
      camera.lookAt(camTarget)
    }

    let t = 0, playing = false, visible = false, started = false, raf = 0, last = performance.now()
    let shownScene = -1
    const sync = () => {
      const idx = sceneAt(t)
      if (idx !== shownScene) { shownScene = idx; setScene(idx) }
      STORY.forEach((s, i) => {
        const len = (STORY[i + 1]?.at ?? END) - s.at
        const f = fills.current[i]
        if (f) f.style.transform = `scaleX(${clamp((t - s.at) / len)})`
      })
    }
    const draw = () => { frameAt(t); renderer.render(scene3, camera); sync() }
    const setPlay = (on: boolean) => {
      if (on && t >= END) t = 0
      playing = on
      setPlaying(on)
      setEnded(!on && t >= END)
      last = performance.now()
    }
    api.current = { seek: (to: number) => { t = to; setEnded(false); draw() }, play: setPlay }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      if (!playing || !visible || document.hidden) return
      t += dt
      if (t >= END) { t = END; draw(); setPlay(false); return }
      draw()
    }

    const resize = () => {
      const w = Math.max(el.clientWidth, 1), hgt = Math.max(el.clientHeight, 1)
      aspect = w / hgt
      renderer.setSize(w, hgt)
      camera.aspect = aspect
      camera.updateProjectionMatrix()
      draw()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      // Start playing the first time it is properly on screen (not with reduced motion).
      if (visible && !started && !reduced) { started = true; setPlay(true) }
    }, { threshold: 0.45 })
    io.observe(el)
    if (reduced) { t = END; draw(); setEnded(true) }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
      api.current = null
      scene3.traverse(o => {
        const m = o as THREE.Mesh
        m.geometry?.dispose()
        const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : []
        mats.forEach(x => { (x as THREE.MeshBasicMaterial).map?.dispose(); x.dispose() })
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  const current = STORY[scene]
  return (
    <div className="story">
      <div className="story-stage" ref={host} role="img" aria-label="Animated story: a clinic's missed WhatsApp enquiries at night, then Arvana answering them, booking appointments, patients arriving and leaving reviews.">
        <span className={`story-chip ${current.before ? '' : 'is-after'}`}>{current.before ? 'Before Arvana' : 'With Arvana'}</span>
        {ended && <button className="story-replay" onClick={() => api.current?.play(true)}>Watch again</button>}
      </div>
      <div className="story-bar">
        <button className="story-play" onClick={() => api.current?.play(!playing)} aria-label={playing ? 'Pause story' : 'Play story'}>
          {playing ? <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" /></svg>
            : <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>}
        </button>
        <div className="story-progress">
          {STORY.map((s, i) => (
            <button key={s.at} onClick={() => { api.current?.seek(s.at); api.current?.play(true) }} aria-label={`Jump to part ${i + 1}: ${s.text}`}>
              <span><span className="story-fill" ref={n => { fills.current[i] = n }} /></span>
            </button>
          ))}
        </div>
      </div>
      <p className="story-caption">{current.text}</p>
      <ol className="sr-only">{STORY.map(s => <li key={s.at}>{s.text}</li>)}</ol>
    </div>
  )
}
