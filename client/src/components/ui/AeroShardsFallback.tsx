'use client'

import { useEffect, useRef } from 'react'

interface AeroShardsFallbackProps {
  shardColor?: string
  accentColor?: string
  count?: number
  className?: string
}

interface ShardItem {
  level: number
  phase: number
  lane: number
  size: number
  sides: number
  points: Array<[number, number]>
  angleOffset: number
  spinSpeed: number
  tint: number
  ox: number
  oy: number
  vx: number
  vy: number
  flash: number
}

interface MarkerItem {
  x: number
  y: number
  level: number
  blinkSeed: number
}

interface PulseRing {
  x: number
  y: number
  age: number
}

const DEPTH_SCALES = [1, 0.82, 0.66, 0.5, 0.38]
const DEPTH_ALPHAS = [0.92, 0.72, 0.5, 0.32, 0.18]
const DEPTH_SHARE = [0.26, 0.23, 0.2, 0.17, 0.14]
const FULL_SLOPES: Array<[number, number]> = [
  [0.2, -0.78],
  [-0.72, 0.02],
  [0.58, -0.06],
  [-0.24, 0.62],
  [0.8, 0.3],
]

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean
  const num = parseInt(full, 16)
  if (Number.isNaN(num)) return [137, 106, 189]
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

export default function AeroShardsFallback({
  shardColor = '#896abd',
  accentColor = '#10b981',
  count = 420,
  className = '',
}: AeroShardsFallbackProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const [sr, sg, sb] = hexToRgb(shardColor)
    const [ar, ag, ab] = hexToRgb(accentColor)

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let visible = true
    let raf = 0
    let lastTime = performance.now()
    let clock = 0

    const pointer = { x: 0.5, y: 0.5, inside: false, down: false }
    const rings: PulseRing[] = []

    // Deterministic PRNG
    let seed = 1337
    const rand = () => {
      seed = (seed + 0x6d2b79f5) | 0
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }

    const shards: ShardItem[] = []
    for (let level = 0; level < 5; level += 1) {
      const n = Math.round(count * DEPTH_SHARE[level])
      for (let i = 0; i < n; i += 1) {
        const sides = rand() < 0.55 ? 3 : 4
        const points: Array<[number, number]> = []
        const stretch = 0.35 + rand() * 0.35
        const turn = rand() * Math.PI * 2
        for (let k = 0; k < sides; k += 1) {
          const a = turn + ((k + (rand() - 0.5) * 0.45) * Math.PI * 2) / sides
          points.push([Math.cos(a), Math.sin(a) * stretch])
        }
        shards.push({
          level,
          phase: (i + rand()) / Math.max(n, 1),
          lane: (rand() * 2 - 1) * (0.65 + rand() * 0.35),
          size: (0.65 + rand() * 1.1) * 18 * DEPTH_SCALES[level],
          sides,
          points,
          angleOffset: rand() * Math.PI * 2,
          spinSpeed: (rand() - 0.5) * 0.9,
          tint: rand(),
          ox: 0,
          oy: 0,
          vx: 0,
          vy: 0,
          flash: 0,
        })
      }
    }

    const markers: MarkerItem[] = Array.from({ length: 28 }, () => ({
      x: rand(),
      y: rand(),
      level: Math.floor(rand() * 4),
      blinkSeed: rand() * 100,
    }))

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(1, parent.clientWidth)
      height = Math.max(1, parent.clientHeight)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const ro = new ResizeObserver(resize)
    if (canvas.parentElement) ro.observe(canvas.parentElement)

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting)
    })
    io.observe(canvas)

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      pointer.inside = inside
      if (inside) {
        pointer.x = (e.clientX - rect.left) / Math.max(rect.width, 1)
        pointer.y = (e.clientY - rect.top) / Math.max(rect.height, 1)
      }
    }

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      if (
        e.target instanceof Element &&
        e.target.closest('a, button, input, textarea, select, label, [role="button"]')
      ) {
        return
      }
      const rect = canvas.getBoundingClientRect()
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        return
      }
      pointer.down = true
      rings.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        age: 0,
      })
      if (rings.length > 4) rings.shift()
    }

    const onUp = () => {
      pointer.down = false
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      if (!visible || document.hidden) {
        lastTime = now
        return
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      if (!reduced) clock += dt

      ctx.clearRect(0, 0, width, height)

      // Update rings
      for (let i = rings.length - 1; i >= 0; i -= 1) {
        rings[i].age += dt
        if (rings[i].age > 2.2) rings.splice(i, 1)
      }

      const px = pointer.x * width
      const py = pointer.y * height

      // Draw survey '+' markers
      for (const m of markers) {
        const mx = ((m.x + clock * 0.008 * DEPTH_SCALES[m.level]) % 1) * width
        const my = m.y * height
        const blink = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(clock * 2.2 + m.blinkSeed))
        const dist = pointer.inside ? Math.hypot(mx - px, my - py) : 999
        const nearCursor = dist < 90 ? 1 - dist / 90 : 0
        const alpha = (0.18 + blink * 0.25 + nearCursor * 0.45) * DEPTH_ALPHAS[m.level]
        const arm = 4 + nearCursor * 3

        ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${alpha.toFixed(3)})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(mx - arm, my)
        ctx.lineTo(mx + arm, my)
        ctx.moveTo(mx, my - arm)
        ctx.lineTo(mx, my + arm)
        ctx.stroke()

        if (nearCursor > 0.35) {
          const box = arm * 2.1
          ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${(nearCursor * 0.65).toFixed(3)})`
          ctx.strokeRect(mx - box, my - box, box * 2, box * 2)
        }
      }

      // Draw shards back-to-front
      for (let level = 4; level >= 0; level -= 1) {
        const slope = FULL_SLOPES[level]
        const speed = 0.022 * (1 + (4 - level) * 0.12)
        const baseAlpha = DEPTH_ALPHAS[level]
        const bandWidth = height * (0.11 + level * 0.025)

        for (let i = 0; i < shards.length; i += 1) {
          const s = shards[i]
          if (s.level !== level) continue

          const t = (s.phase + clock * speed) % 1
          const baseX = (-0.12 + 1.24 * t) * width
          const normY =
            slope[0] +
            (slope[1] - slope[0]) * t +
            0.09 * Math.sin(t * Math.PI * 2 * 0.7 + level * 2.3) +
            0.04 * Math.sin(t * Math.PI * 2 * 1.9 + level - clock * 0.4)
          const baseY = (0.5 - normY * 0.42) * height + s.lane * bandWidth

          // Cursor repulsion & hold-to-gather
          let fx = 0
          let fy = 0
          if (pointer.inside && !reduced) {
            const dx = baseX + s.ox - px
            const dy = baseY + s.oy - py
            const dist = Math.hypot(dx, dy) || 1
            const reach = 135 * DEPTH_SCALES[level]
            if (pointer.down && dist < reach * 1.6) {
              const angle = Math.atan2(dy, dx) + dt * 3
              const pull = 28
              fx += (px + Math.cos(angle) * 42 - (baseX + s.ox)) * pull
              fy += (py + Math.sin(angle) * 42 - (baseY + s.oy)) * pull
            } else if (dist < reach) {
              const force = Math.exp(-(dist * dist) / (reach * reach * 0.45)) * 1100
              fx += (dx / dist) * force
              fy += (dy / dist) * force
            }
          }

          for (const r of rings) {
            const radius = Math.max(0, r.age - level * 0.06) * 460
            const dx = baseX + s.ox - r.x
            const dy = baseY + s.oy - r.y
            const dist = Math.hypot(dx, dy) || 1
            const band = Math.exp(-((dist - radius) * (dist - radius)) / 2400)
            if (band > 0.05) {
              s.flash = Math.max(s.flash, band * (1 - r.age / 2.2))
              fx += (dx / dist) * band * 700
              fy += (dy / dist) * band * 700
            }
          }

          s.vx += (fx - 18 * s.ox - 6.5 * s.vx) * dt
          s.vy += (fy - 18 * s.oy - 6.5 * s.vy) * dt
          s.ox += s.vx * dt
          s.oy += s.vy * dt
          s.flash *= Math.exp(-dt / 0.45)

          const x = baseX + s.ox
          const y = baseY + s.oy
          if (x < -50 || x > width + 50 || y < -50 || y > height + 50) continue

          const rot = s.angleOffset + clock * s.spinSpeed + s.ox * 0.015
          const cos = Math.cos(rot)
          const sin = Math.sin(rot)
          const taper = Math.sin(Math.min(1, Math.max(0, t)) * Math.PI)
          const r = s.size * (0.65 + 0.35 * taper)

          ctx.beginPath()
          for (let k = 0; k < s.sides; k += 1) {
            const [px0, py0] = s.points[k]
            const rx = (px0 * cos - py0 * sin) * r
            const ry = (px0 * sin + py0 * cos) * r
            if (k === 0) ctx.moveTo(x + rx, y + ry)
            else ctx.lineTo(x + rx, y + ry)
          }
          ctx.closePath()

          const mix = s.tint
          const fr = Math.round(sr * (1 - mix * 0.45) + ar * (mix * 0.45))
          const fg = Math.round(sg * (1 - mix * 0.45) + ag * (mix * 0.45))
          const fb = Math.round(sb * (1 - mix * 0.45) + ab * (mix * 0.45))

          const fillAlpha = Math.min(0.85, baseAlpha * (0.28 + s.flash * 0.45))
          const edgeAlpha = Math.min(0.95, baseAlpha * (0.55 + s.flash * 0.5))

          ctx.fillStyle = `rgba(${fr}, ${fg}, ${fb}, ${fillAlpha.toFixed(3)})`
          ctx.fill()
          ctx.strokeStyle =
            mix > 0.55 || s.flash > 0.2
              ? `rgba(${ar}, ${ag}, ${ab}, ${edgeAlpha.toFixed(3)})`
              : `rgba(255, 255, 255, ${(edgeAlpha * 0.5).toFixed(3)})`
          ctx.lineWidth = 0.85
          ctx.stroke()
        }
      }

      // Edge vignette
      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        Math.min(width, height) * 0.25,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.72
      )
      grad.addColorStop(0, 'rgba(5, 7, 14, 0)')
      grad.addColorStop(1, 'rgba(5, 7, 14, 0.55)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)
    }

    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [shardColor, accentColor, count])

  return <canvas ref={canvasRef} className={`block h-full w-full ${className}`} />
}
