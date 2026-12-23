'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

interface GrainMassProps {
  particleCount?: number
  morphIntervalMs?: number
  primaryColor?: string
  accentColor?: string
  darkColor?: string
  className?: string
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  tx: number
  ty: number
  size: number
  baseAlpha: number
  phase: number
  spriteIdx: number
}

type ShapeKind = 'code' | 'braces' | 'terminal' | 'system' | 'atom'

const SHAPE_SEQUENCE: ShapeKind[] = ['code', 'braces', 'terminal', 'system', 'atom']

function createNeonDotSprite(coreColor: string, glowColor: string): HTMLCanvasElement {
  const size = 32
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const ctx = c.getContext('2d')
  if (!ctx) return c

  const half = size / 2
  const grad = ctx.createRadialGradient(half, half, 0.5, half, half, half)
  grad.addColorStop(0, '#FFFFFF')
  grad.addColorStop(0.22, coreColor)
  grad.addColorStop(0.55, glowColor)
  grad.addColorStop(1, 'rgba(0,0,0,0)')

  ctx.fillStyle = grad
  ctx.beginPath()
  ctx.arc(half, half, half, 0, Math.PI * 2)
  ctx.fill()
  return c
}

function sampleShapeTargets(
  kind: ShapeKind,
  width: number,
  height: number,
  count: number
): Array<{ x: number; y: number }> {
  const off = document.createElement('canvas')
  const scale = 0.5
  const w = Math.max(120, Math.floor(width * scale))
  const h = Math.max(120, Math.floor(height * scale))
  off.width = w
  off.height = h
  const ctx = off.getContext('2d')
  if (!ctx) return []

  ctx.clearRect(0, 0, w, h)
  ctx.strokeStyle = '#000'
  ctx.fillStyle = '#000'
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  const cx = w * 0.5
  const cy = h * 0.48
  const minDim = Math.min(w, h)

  if (kind === 'code') {
    // Draw "</>"
    const size = minDim * 0.19
    ctx.lineWidth = Math.max(6, minDim * 0.032)
    ctx.beginPath()
    ctx.moveTo(cx - size * 0.65, cy - size * 0.65)
    ctx.lineTo(cx - size * 1.35, cy)
    ctx.lineTo(cx - size * 0.65, cy + size * 0.65)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(cx + size * 0.65, cy - size * 0.65)
    ctx.lineTo(cx + size * 1.35, cy)
    ctx.lineTo(cx + size * 0.65, cy + size * 0.65)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(cx + size * 0.25, cy - size * 0.85)
    ctx.lineTo(cx - size * 0.25, cy + size * 0.85)
    ctx.stroke()
  } else if (kind === 'braces') {
    // Draw "{ }"
    const fs = Math.floor(minDim * 0.42)
    ctx.font = `700 ${fs}px ui-monospace, SFMono-Regular, Menlo, monospace`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('{   }', cx, cy)
  } else if (kind === 'terminal') {
    // Draw ">_"
    const size = minDim * 0.18
    ctx.lineWidth = Math.max(6, minDim * 0.035)
    ctx.beginPath()
    ctx.moveTo(cx - size * 1.0, cy - size * 0.65)
    ctx.lineTo(cx - size * 0.15, cy)
    ctx.lineTo(cx - size * 1.0, cy + size * 0.65)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(cx + size * 0.1, cy + size * 0.65)
    ctx.lineTo(cx + size * 1.15, cy + size * 0.65)
    ctx.stroke()
  } else if (kind === 'system') {
    // System design architecture: central hub + 5 connected service nodes
    const r = minDim * 0.28
    const nodes: Array<[number, number]> = [[cx, cy]]
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2
      nodes.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r])
    }
    ctx.lineWidth = Math.max(4, minDim * 0.018)
    for (let i = 1; i < nodes.length; i++) {
      ctx.beginPath()
      ctx.moveTo(nodes[0][0], nodes[0][1])
      ctx.lineTo(nodes[i][0], nodes[i][1])
      ctx.stroke()
      const next = i === nodes.length - 1 ? 1 : i + 1
      ctx.beginPath()
      ctx.moveTo(nodes[i][0], nodes[i][1])
      ctx.lineTo(nodes[next][0], nodes[next][1])
      ctx.stroke()
    }
    for (let i = 0; i < nodes.length; i++) {
      ctx.beginPath()
      ctx.arc(nodes[i][0], nodes[i][1], i === 0 ? minDim * 0.055 : minDim * 0.04, 0, Math.PI * 2)
      ctx.fill()
    }
  } else {
    // React / Atom orbital rings
    const rx = minDim * 0.34
    const ry = minDim * 0.12
    ctx.lineWidth = Math.max(4, minDim * 0.02)
    for (let i = 0; i < 3; i++) {
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate((i * Math.PI) / 3)
      ctx.beginPath()
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2)
      ctx.stroke()
      ctx.restore()
    }
    ctx.beginPath()
    ctx.arc(cx, cy, minDim * 0.042, 0, Math.PI * 2)
    ctx.fill()
  }

  const imgData = ctx.getImageData(0, 0, w, h).data
  const candidates: Array<{ x: number; y: number }> = []
  const step = 2

  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const alpha = imgData[(y * w + x) * 4 + 3]
      if (alpha > 90) {
        candidates.push({ x: x / scale, y: y / scale })
      }
    }
  }

  if (candidates.length === 0) return []

  const targets: Array<{ x: number; y: number }> = []
  // 76% form the engineering shape, 24% drift as layered billowing neon silk particles
  const shapeCount = Math.floor(count * 0.76)
  for (let i = 0; i < count; i++) {
    if (i < shapeCount) {
      const pick = candidates[Math.floor((i / shapeCount) * candidates.length) % candidates.length]
      targets.push({
        x: pick.x + (Math.random() - 0.5) * 7,
        y: pick.y + (Math.random() - 0.5) * 7,
      })
    } else {
      const t = (i - shapeCount) / Math.max(1, count - shapeCount)
      targets.push({
        x: t * width,
        y: height * (0.24 + 0.48 * Math.sin(t * Math.PI * 3) * 0.5 + (Math.random() - 0.5) * 0.28),
      })
    }
  }

  return targets
}

export default function GrainMass({
  particleCount = 1100,
  morphIntervalMs = 3000,
  primaryColor = '#2F6BFF',
  accentColor = '#5CC8FF',
  darkColor = '#818CF8',
  className = '',
}: GrainMassProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = canvas.clientWidth || window.innerWidth
    let height = canvas.clientHeight || window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let animId = 0
    let shapeIdx = 0
    let time = 0

    // Pre-render glowing light-neon dot sprites for smooth 60fps bloom
    const sprites = [
      createNeonDotSprite(primaryColor, 'rgba(47, 107, 255, 0.35)'),
      createNeonDotSprite(accentColor, 'rgba(92, 200, 255, 0.40)'),
      createNeonDotSprite(darkColor, 'rgba(129, 140, 248, 0.35)'),
      createNeonDotSprite('#38BDF8', 'rgba(56, 189, 248, 0.38)'),
    ]

    const resize = () => {
      if (!canvas) return
      width = canvas.clientWidth || window.innerWidth
      height = canvas.clientHeight || window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const initialTargets = sampleShapeTargets(SHAPE_SEQUENCE[0], width, height, particleCount)
    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => {
      const target = initialTargets[i] ?? { x: Math.random() * width, y: Math.random() * height }
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 0,
        vy: 0,
        tx: target.x,
        ty: target.y,
        size: 5 + Math.random() * 8,
        baseAlpha: 0.42 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        spriteIdx: i % sprites.length,
      }
    })

    const applyShape = (kind: ShapeKind) => {
      const nextTargets = sampleShapeTargets(kind, width, height, particleCount)
      if (nextTargets.length === 0) return
      for (let i = 0; i < particles.length; i++) {
        const t = nextTargets[i] ?? nextTargets[i % nextTargets.length]
        particles[i].tx = t.x
        particles[i].ty = t.y
      }
    }

    const morphTimer = prefersReduced
      ? undefined
      : setInterval(() => {
          shapeIdx = (shapeIdx + 1) % SHAPE_SEQUENCE.length
          applyShape(SHAPE_SEQUENCE[shapeIdx])
        }, morphIntervalMs)

    const onResize = () => {
      resize()
      applyShape(SHAPE_SEQUENCE[shapeIdx])
    }
    window.addEventListener('resize', onResize)

    const render = () => {
      time += 0.018
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        if (!prefersReduced) {
          const flowX = Math.sin(time * 1.4 + p.phase + p.y * 0.012) * 5.0
          const flowY = Math.cos(time * 1.2 + p.phase + p.x * 0.012) * 5.0
          const dx = p.tx + flowX - p.x
          const dy = p.ty + flowY - p.y
          p.vx = p.vx * 0.84 + dx * 0.045
          p.vy = p.vy * 0.84 + dy * 0.045
          p.x += p.vx
          p.y += p.vy
        } else {
          p.x = p.tx
          p.y = p.ty
        }

        const shimmer = prefersReduced ? 1 : 0.78 + 0.22 * Math.sin(time * 2.2 + p.phase)
        ctx.globalAlpha = p.baseAlpha * shimmer
        const half = p.size * 0.5
        ctx.drawImage(sprites[p.spriteIdx], p.x - half, p.y - half, p.size, p.size)
      }

      ctx.globalAlpha = 1
      if (!prefersReduced) {
        animId = requestAnimationFrame(render)
      }
    }

    render()

    return () => {
      if (morphTimer) clearInterval(morphTimer)
      if (animId) cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
    }
  }, [particleCount, morphIntervalMs, primaryColor, accentColor, darkColor, prefersReduced])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  )
}
