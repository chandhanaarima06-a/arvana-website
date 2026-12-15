import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const LEVELS = [0.95, 0.74, 0.53, 0.32, 0.11] // ring heights (0 = bottom, 1 = top), one per entry in SERVICES
const radius = (t: number) => 0.32 + 2.1 * t ** 1.7
const height = (t: number) => -2.2 + 4.4 * t

type Props = { labels?: string[]; stage?: number }

export default function FunnelScene({ labels = [], stage }: Props) {
  const host = useRef<HTMLDivElement>(null)
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const el = host.current
    if (!el) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = innerWidth < 760

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !small })
    } catch {
      el.classList.add('funnel-fallback')
      return
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2))
    el.prepend(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(0, 0.9, 9.2)
    camera.lookAt(0, -0.15, 0)
    const group = new THREE.Group()
    group.rotation.x = 0.16
    group.position.x = -0.7 // leave room on the right for the stage labels
    scene.add(group)

    const disposables: { dispose(): void }[] = []
    const keep = <T extends { dispose(): void }>(x: T) => (disposables.push(x), x)

    // Funnel shell: a soft translucent surface plus a sparse wireframe.
    const profile = (n: number) => Array.from({ length: n + 1 }, (_, i) => new THREE.Vector2(radius(i / n), height(i / n)))
    group.add(new THREE.Mesh(keep(new THREE.LatheGeometry(profile(32), 96)), keep(new THREE.MeshBasicMaterial({ color: 0xa41418, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }))))
    group.add(new THREE.Mesh(keep(new THREE.LatheGeometry(profile(10), 28)), keep(new THREE.MeshBasicMaterial({ color: 0xe0484c, wireframe: true, transparent: true, opacity: 0.22 }))))

    // One ring per stage; the highlighted stage glows orange.
    const ringOn = keep(new THREE.MeshBasicMaterial({ color: 0xf0a008 }))
    const ringOff = keep(new THREE.MeshBasicMaterial({ color: 0xff6b6f, transparent: true, opacity: stage === undefined ? 0.85 : 0.35 }))
    LEVELS.forEach((t, i) => {
      const on = stage === i
      const ring = new THREE.Mesh(keep(new THREE.TorusGeometry(radius(t), on ? 0.032 : 0.016, 8, 180)), on ? ringOn : ringOff)
      ring.rotation.x = Math.PI / 2
      ring.position.y = height(t)
      group.add(ring)
    })

    // Booked: the glowing point where leads end up.
    const dotCanvas = document.createElement('canvas')
    dotCanvas.width = dotCanvas.height = 64
    const g = dotCanvas.getContext('2d')!
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32)
    grad.addColorStop(0, 'rgba(255,255,255,1)')
    grad.addColorStop(0.35, 'rgba(255,255,255,.65)')
    grad.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = grad
    g.fillRect(0, 0, 64, 64)
    const dot = keep(new THREE.CanvasTexture(dotCanvas))
    const core = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: dot, color: 0xf0a008, blending: THREE.AdditiveBlending, depthWrite: false })))
    core.scale.setScalar(1.3)
    core.position.y = height(0) - 0.35
    group.add(core)

    // Leads: particles that enter wide at the top and spiral down to the booked point.
    const N = small ? 150 : 340
    const t = new Float32Array(N), angle = new Float32Array(N), speed = new Float32Array(N), spread = new Float32Array(N)
    const pos = new Float32Array(N * 3), col = new Float32Array(N * 3)
    const top = new THREE.Color(0xff8a8d), bottom = new THREE.Color(0xf0a008), c = new THREE.Color()
    const seed = (i: number, start: number) => {
      t[i] = start; angle[i] = Math.random() * Math.PI * 2
      speed[i] = 0.07 + Math.random() * 0.07; spread[i] = 0.7 + Math.random() * 0.28
    }
    for (let i = 0; i < N; i++) seed(i, Math.random() * 1.15)
    const geo = keep(new THREE.BufferGeometry())
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3))
    group.add(new THREE.Points(geo, keep(new THREE.PointsMaterial({ size: small ? 0.13 : 0.11, map: dot, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }))))

    const step = (dt: number) => {
      for (let i = 0; i < N; i++) {
        const k = Math.min(t[i], 1)
        t[i] -= speed[i] * dt * (1.4 - k * 0.6)
        angle[i] += (0.6 + (1 - k) * 3.2) * dt
        if (t[i] < 0) seed(i, 1 + Math.random() * 0.15)
        const r = radius(Math.min(t[i], 1)) * spread[i] + (t[i] > 1 ? (t[i] - 1) * 3 : 0)
        pos[i * 3] = Math.cos(angle[i]) * r
        pos[i * 3 + 1] = height(Math.min(t[i], 1)) + (t[i] > 1 ? (t[i] - 1) * 4 : 0)
        pos[i * 3 + 2] = Math.sin(angle[i]) * r
        c.copy(top).lerp(bottom, 1 - Math.min(t[i], 1))
        col.set([c.r, c.g, c.b], i * 3)
      }
      geo.attributes.position.needsUpdate = true
      geo.attributes.color.needsUpdate = true
    }

    // Stage labels sit at the right edge of each ring, in screen space.
    const placeLabels = () => {
      const v = new THREE.Vector3()
      group.updateMatrixWorld()
      LEVELS.forEach((lt, i) => {
        const label = labelRefs.current[i]
        if (!label) return
        v.set(radius(lt), height(lt), 0).applyMatrix4(group.matrixWorld).project(camera)
        // 14px is the label's own CSS offset; the clamp keeps long names on small phones.
        label.style.left = `${Math.min(((v.x + 1) / 2) * el.clientWidth, el.clientWidth - label.offsetWidth - 14 - 6)}px`
        label.style.top = `${((1 - v.y) / 2) * 100}%`
      })
    }

    const resize = () => {
      const w = Math.max(el.clientWidth, 1), h = Math.max(el.clientHeight, 1)
      renderer.setSize(w, h)
      camera.aspect = w / h
      // Pull back on narrow screens so the whole funnel fits.
      camera.position.z = w / h < 0.9 ? 12.5 : 10.2
      camera.updateProjectionMatrix()
      placeLabels()
      renderer.render(scene, camera)
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    let tiltY = 0
    const onMove = (e: PointerEvent) => { tiltY = (e.clientX / innerWidth - 0.5) * 0.35 }
    addEventListener('pointermove', onMove)

    let visible = true, frame = 0, last = performance.now()
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
    io.observe(el)
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop)
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      if (!visible || document.hidden) return
      step(dt)
      group.rotation.y += (tiltY - group.rotation.y) * 0.04
      core.scale.setScalar(1.25 + Math.sin(now / 420) * 0.1)
      renderer.render(scene, camera)
    }
    if (reduced) { step(0); resize() } else frame = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frame); ro.disconnect(); io.disconnect()
      removeEventListener('pointermove', onMove)
      disposables.forEach(d => d.dispose())
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [stage])

  return (
    <div className="funnel-scene" ref={host} aria-hidden="true">
      {labels.map((text, i) => (
        <span key={text} ref={n => { labelRefs.current[i] = n }} className={`funnel-label ${stage === i ? 'is-on' : ''}`}>{text}</span>
      ))}
    </div>
  )
}
