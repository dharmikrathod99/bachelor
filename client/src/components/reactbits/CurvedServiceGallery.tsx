'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Camera, Mesh, Plane, Program, Renderer, Texture, Transform } from 'ogl'

export interface CurvedGalleryItem {
  id: string
  title: string
  category: string
  subtitle: string
  href: string
  variant: 'amber' | 'mint' | 'rose' | 'cobalt' | 'burgundy' | 'teal' | 'vermilion'
}

interface CurvedServiceGalleryProps {
  items: CurvedGalleryItem[]
  autoSpeed?: number
  onActiveChange?: (item: CurvedGalleryItem) => void
}

const VERTEX_SHADER = `
precision highp float;

attribute vec3 position;
attribute vec2 uv;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform float uRadius;
uniform float uBend;

varying vec2 vUv;
varying float vEdgeDist;

void main() {
  vUv = uv;

  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  float x = mvPos.x;
  float angle = clamp(x / uRadius, -1.45, 1.45);

  // Strong concave cylindrical wrap toward camera so outer cards flare dramatically
  float zCurve = uRadius * (1.0 - cos(angle)) * uBend;
  mvPos.z += zCurve;

  // Subtle S-wave ribbon undulation matching the reference sweep
  mvPos.y += sin(x * 0.24) * 0.22 + (x * 0.025);

  vEdgeDist = clamp(abs(angle) / 1.05, 0.0, 1.0);

  gl_Position = projectionMatrix * mvPos;
}
`

const FRAGMENT_SHADER = `
precision highp float;

uniform sampler2D tMap;
uniform float uHover;

varying vec2 vUv;
varying float vEdgeDist;

void main() {
  // Pronounced RGB chromatic dispersion on the sweeping outer edges
  float chroma = pow(vEdgeDist, 2.0) * 0.024;
  float r = texture2D(tMap, vUv + vec2(chroma, 0.002 * vEdgeDist)).r;
  float g = texture2D(tMap, vUv).g;
  float b = texture2D(tMap, vUv - vec2(chroma, 0.002 * vEdgeDist)).b;
  float a = texture2D(tMap, vUv).a;

  if (a < 0.02) discard;

  vec3 color = vec3(r, g, b);
  float edgeFade = 1.0 - (pow(vEdgeDist, 2.2) * 0.26);
  color *= edgeFade * (1.0 + uHover * 0.05);

  gl_FragColor = vec4(color, a);
}
`

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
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

function drawCardCanvas(item: CurvedGalleryItem): HTMLCanvasElement {
  const w = 820
  const h = 880
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!

  ctx.clearRect(0, 0, w, h)

  // Top Header Row: Left Title + Right Category (crisp monospace/editorial style)
  ctx.font = '600 23px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#E8ECF4'
  ctx.textAlign = 'left'
  ctx.fillText(item.title.toUpperCase(), 4, 28)

  ctx.fillStyle = '#7B8499'
  ctx.textAlign = 'right'
  ctx.fillText(item.category.toUpperCase(), w - 4, 28)

  // Card Body
  const cardX = 0
  const cardY = 56
  const cardW = w
  const cardH = h - cardY
  const radius = 10

  ctx.save()
  roundRectPath(ctx, cardX, cardY, cardW, cardH, radius)
  ctx.clip()

  const cx = cardX + cardW / 2
  const cy = cardY + cardH / 2

  if (item.variant === 'amber') {
    // Card: Warm Ochre / Amber Gold (#D9922B)
    ctx.fillStyle = '#D9922B'
    ctx.fillRect(cardX, cardY, cardW, cardH)
    const rad = ctx.createRadialGradient(cx, cy, 40, cx, cy, 520)
    rad.addColorStop(0, 'rgba(255,255,255,0.1)')
    rad.addColorStop(1, 'rgba(0,0,0,0.16)')
    ctx.fillStyle = rad
    ctx.fillRect(cardX, cardY, cardW, cardH)

    // Large layered UI / browser architecture centerpiece
    ctx.fillStyle = 'rgba(0,0,0,0.22)'
    roundRectPath(ctx, cx - 235, cy - 155, 480, 325, 24)
    ctx.fill()

    ctx.fillStyle = '#1B1714'
    roundRectPath(ctx, cx - 245, cy - 165, 490, 330, 22)
    ctx.fill()

    ctx.fillStyle = '#2B241E'
    roundRectPath(ctx, cx - 220, cy - 140, 440, 280, 14)
    ctx.fill()

    // Crisp hero mockup bars inside
    ctx.fillStyle = '#F5EFE6'
    roundRectPath(ctx, cx - 180, cy - 95, 220, 28, 8)
    ctx.fill()
    ctx.fillStyle = 'rgba(245,239,230,0.45)'
    roundRectPath(ctx, cx - 180, cy - 48, 175, 16, 6)
    ctx.fill()
    ctx.fillStyle = '#91C63A'
    roundRectPath(ctx, cx - 180, cy + 12, 150, 46, 23)
    ctx.fill()

    ctx.fillStyle = '#D9922B'
    roundRectPath(ctx, cx + 65, cy - 95, 115, 165, 14)
    ctx.fill()
  } else if (item.variant === 'mint') {
    // Card: Mint Emerald Green (#46C48A) with large centered white smartphone
    ctx.fillStyle = '#46C48A'
    ctx.fillRect(cardX, cardY, cardW, cardH)

    ctx.fillStyle = 'rgba(0,0,0,0.18)'
    roundRectPath(ctx, cx - 160, cy - 285, 332, 582, 48)
    ctx.fill()

    ctx.fillStyle = '#121518'
    roundRectPath(ctx, cx - 168, cy - 295, 336, 590, 48)
    ctx.fill()

    ctx.fillStyle = '#FFFFFF'
    roundRectPath(ctx, cx - 152, cy - 279, 304, 558, 38)
    ctx.fill()

    // Dynamic island
    ctx.fillStyle = '#121518'
    roundRectPath(ctx, cx - 44, cy - 260, 88, 22, 11)
    ctx.fill()

    // Emerald AI icon
    ctx.fillStyle = '#46C48A'
    ctx.beginPath()
    ctx.arc(cx, cy - 140, 44, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = '#0F2230'
    ctx.font = '800 36px -apple-system, BlinkMacSystemFont, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('AI', cx, cy - 138)

    ctx.fillStyle = '#11161D'
    ctx.font = '700 32px -apple-system, BlinkMacSystemFont, sans-serif'
    ctx.fillText('AI Search that', cx, cy - 32)
    ctx.fillText('recommends', cx, cy + 10)
    ctx.fillText('your brand', cx, cy + 52)

    // Wireframe card at bottom of phone
    ctx.strokeStyle = '#94A3B8'
    ctx.lineWidth = 3
    roundRectPath(ctx, cx - 92, cy + 108, 184, 115, 16)
    ctx.stroke()
    ctx.fillStyle = '#46C48A'
    roundRectPath(ctx, cx - 64, cy + 136, 128, 16, 8)
    ctx.fill()
    ctx.fillStyle = '#CBD5E1'
    roundRectPath(ctx, cx - 64, cy + 168, 92, 14, 7)
    ctx.fill()
  } else if (item.variant === 'rose') {
    // Card: Dusty Rose (#CF5C78) inside Dark Architectural Frame (#262320)
    ctx.fillStyle = '#262320'
    ctx.fillRect(cardX, cardY, cardW, cardH)

    ctx.fillStyle = '#332E29'
    ctx.fillRect(cardX, cardY, cardW, 118)
    ctx.fillStyle = '#1B1815'
    ctx.fillRect(cardX, h - 92, cardW, 92)

    // Warm doorway glow on right edge like reference
    const doorGrad = ctx.createLinearGradient(w - 110, cardY, w, cardY)
    doorGrad.addColorStop(0, '#1B1815')
    doorGrad.addColorStop(1, '#5A4123')
    ctx.fillStyle = doorGrad
    ctx.fillRect(w - 86, cardY + 75, 86, cardH - 130)

    ctx.fillStyle = '#CF5C78'
    ctx.fillRect(cardX + 64, cardY + 124, cardW - 180, cardH - 230)

    ctx.fillStyle = '#161315'
    ctx.font = '900 104px -apple-system, BlinkMacSystemFont, sans-serif'
    ctx.textAlign = 'center'
    const textCenter = cardX + 64 + (cardW - 180) / 2
    ctx.fillText('Technical', textCenter, cy - 34)
    ctx.fillText('SEO Audit', textCenter, cy + 78)
  } else if (item.variant === 'cobalt') {
    // Card: Royal Cobalt Blue (#1049B8) with centered sleek dark laptop mockup (matching Coldframe Energy)
    ctx.fillStyle = '#1049B8'
    ctx.fillRect(cardX, cardY, cardW, cardH)

    const rad = ctx.createRadialGradient(cx, cy, 40, cx, cy, 500)
    rad.addColorStop(0, 'rgba(59, 130, 246, 0.3)')
    rad.addColorStop(1, 'rgba(7, 25, 75, 0.45)')
    ctx.fillStyle = rad
    ctx.fillRect(cardX, cardY, cardW, cardH)

    // Laptop screen bezel
    ctx.fillStyle = '#0A101E'
    roundRectPath(ctx, cx - 260, cy - 165, 520, 320, 18)
    ctx.fill()

    // Laptop inner display
    ctx.fillStyle = '#0B3A96'
    roundRectPath(ctx, cx - 242, cy - 147, 484, 284, 8)
    ctx.fill()

    // 3-step diagram inside laptop (matching Coldframe laptop UI!)
    ctx.strokeStyle = 'rgba(255,255,255,0.65)'
    ctx.lineWidth = 2.5
    for (let i = -1; i <= 1; i++) {
      const bx = cx + i * 140
      roundRectPath(ctx, bx - 46, cy - 52, 92, 92, 12)
      ctx.stroke()
      ctx.fillStyle = i === 1 ? '#91C63A' : '#FFFFFF'
      ctx.beginPath()
      ctx.arc(bx, cy - 6, 16, 0, Math.PI * 2)
      ctx.fill()
    }

    // Laptop base
    ctx.fillStyle = '#94A3B8'
    roundRectPath(ctx, cx - 300, cy + 155, 600, 16, 6)
    ctx.fill()
  } else if (item.variant === 'burgundy') {
    // Card: Deep Burgundy / Wine (#5E1929) with centered bottle/trophy emblem (matching Tiller & Vine)
    const grad = ctx.createRadialGradient(cx, cy - 30, 40, cx, cy, 520)
    grad.addColorStop(0, '#782237')
    grad.addColorStop(1, '#440F1C')
    ctx.fillStyle = grad
    ctx.fillRect(cardX, cardY, cardW, cardH)

    // Floor shadow
    ctx.fillStyle = 'rgba(0,0,0,0.35)'
    ctx.beginPath()
    ctx.ellipse(cx, cy + 250, 95, 22, 0, 0, Math.PI * 2)
    ctx.fill()

    // Sleek dark glass bottle / pillar
    const bottleGrad = ctx.createLinearGradient(cx - 72, 0, cx + 72, 0)
    bottleGrad.addColorStop(0, '#12080B')
    bottleGrad.addColorStop(0.35, '#2D141B')
    bottleGrad.addColorStop(1, '#0C0507')
    ctx.fillStyle = bottleGrad
    roundRectPath(ctx, cx - 72, cy - 90, 144, 340, 22)
    ctx.fill()
    roundRectPath(ctx, cx - 26, cy - 240, 52, 160, 10)
    ctx.fill()

    // Cream editorial label
    ctx.fillStyle = '#F3EAD8'
    roundRectPath(ctx, cx - 64, cy - 20, 128, 175, 4)
    ctx.fill()

    ctx.fillStyle = '#2A1217'
    ctx.font = '700 24px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.fillText('GBP', cx, cy + 32)
    ctx.font = '600 18px -apple-system, BlinkMacSystemFont, sans-serif'
    ctx.fillText('Top 3 Maps', cx, cy + 68)
  } else if (item.variant === 'teal') {
    // Card: Deep Teal (#23595D) with tilted cream smartphone (matching Casa Ondina)
    const grad = ctx.createRadialGradient(cx, cy, 40, cx, cy, 520)
    grad.addColorStop(0, '#2C6F74')
    grad.addColorStop(1, '#163B3E')
    ctx.fillStyle = grad
    ctx.fillRect(cardX, cardY, cardW, cardH)

    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(-0.04)

    ctx.fillStyle = 'rgba(0,0,0,0.28)'
    roundRectPath(ctx, -150, -265, 310, 540, 44)
    ctx.fill()

    ctx.fillStyle = '#F5EFE4'
    roundRectPath(ctx, -158, -275, 316, 548, 44)
    ctx.fill()

    ctx.fillStyle = '#1E4649'
    roundRectPath(ctx, -138, -255, 276, 508, 32)
    ctx.fill()

    ctx.fillStyle = '#F5EFE4'
    roundRectPath(ctx, -116, -185, 232, 220, 18)
    ctx.fill()

    ctx.fillStyle = '#91C63A'
    roundRectPath(ctx, -92, 85, 184, 52, 26)
    ctx.fill()

    ctx.fillStyle = '#0F2230'
    ctx.font = '800 24px -apple-system, BlinkMacSystemFont, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('Convert Leads', 0, 112)
    ctx.restore()
  } else {
    // Card: Vivid Vermilion Red (#D9381E)
    ctx.fillStyle = '#D9381E'
    ctx.fillRect(cardX, cardY, cardW, cardH)

    const bodyGrad = ctx.createLinearGradient(cx - 108, 0, cx + 108, 0)
    bodyGrad.addColorStop(0, '#DDD6C5')
    bodyGrad.addColorStop(0.4, '#F6F2E7')
    bodyGrad.addColorStop(1, '#CFC6B2')
    ctx.fillStyle = bodyGrad
    roundRectPath(ctx, cx - 108, cy - 210, 216, 420, 26)
    ctx.fill()

    const brass = ctx.createRadialGradient(cx - 18, cy - 18, 10, cx, cy, 94)
    brass.addColorStop(0, '#E8CA82')
    brass.addColorStop(0.7, '#B99245')
    brass.addColorStop(1, '#846224')
    ctx.fillStyle = brass
    ctx.beginPath()
    ctx.arc(cx, cy, 90, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = '#3E2B0B'
    ctx.font = '800 28px -apple-system, BlinkMacSystemFont, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('LOCAL', cx, cy - 12)
    ctx.fillText('SEO', cx, cy + 22)
  }

  ctx.restore()
  return canvas
}

export default function CurvedServiceGallery({
  items,
  autoSpeed = 0.011,
  onActiveChange,
}: CurvedServiceGalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const [activeItem, setActiveItem] = useState<CurvedGalleryItem>(items[0])

  useEffect(() => {
    const container = containerRef.current
    if (!container || items.length === 0) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const renderer = new Renderer({
      alpha: true,
      antialias: true,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
    })
    const gl = renderer.gl
    gl.clearColor(0, 0, 0, 0)
    container.appendChild(gl.canvas)

    // Closer camera + wider FOV for bold 4-5 card framing & dramatic outer flare
    const camera = new Camera(gl, { fov: 48 })
    camera.position.set(0, 0, 9.6)

    const scene = new Transform()
    const geometry = new Plane(gl, {
      width: 3.45,
      height: 3.7,
      widthSegments: 36,
      heightSegments: 18,
    })

    const loopItems = [...items, ...items]
    const cardSpacing = 3.68
    const totalWidth = loopItems.length * cardSpacing

    interface CardMesh {
      mesh: Mesh
      program: Program
      item: CurvedGalleryItem
      baseX: number
    }

    const cards: CardMesh[] = loopItems.map((item, idx) => {
      const canvas = drawCardCanvas(item)
      const texture = new Texture(gl, {
        image: canvas,
        generateMipmaps: true,
        minFilter: gl.LINEAR_MIPMAP_LINEAR,
        magFilter: gl.LINEAR,
      })

      const program = new Program(gl, {
        vertex: VERTEX_SHADER,
        fragment: FRAGMENT_SHADER,
        uniforms: {
          tMap: { value: texture },
          uRadius: { value: 7.8 },
          uBend: { value: 0.98 },
          uHover: { value: 0 },
        },
        transparent: true,
      })

      const mesh = new Mesh(gl, { geometry, program })
      mesh.setParent(scene)

      return {
        mesh,
        program,
        item,
        baseX: idx * cardSpacing,
      }
    })

    let scrollCurrent = 0
    let scrollTarget = 0
    let isDragging = false
    let dragStartX = 0
    let dragStartScroll = 0
    let dragDistance = 0
    let isHovered = false
    let lastActiveId = items[0].id
    let animId = 0

    const resize = () => {
      if (!container) return
      const width = container.clientWidth
      const height = container.clientHeight
      renderer.setSize(width, height)
      camera.perspective({
        aspect: width / Math.max(height, 1),
      })
    }
    resize()
    window.addEventListener('resize', resize)

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true
      dragStartX = e.clientX
      dragStartScroll = scrollTarget
      dragDistance = 0
      container.style.cursor = 'grabbing'
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return
      const dx = e.clientX - dragStartX
      dragDistance = Math.abs(dx)
      scrollTarget = dragStartScroll - dx * 0.015
    }

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return
      isDragging = false
      container.style.cursor = 'grab'

      if (dragDistance < 8) {
        const rect = container.getBoundingClientRect()
        const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1
        let closest: CardMesh | null = null
        let minDiff = Infinity
        const worldClickX = normX * 6.0
        for (const c of cards) {
          const d = Math.abs(c.mesh.position.x - worldClickX)
          if (d < minDiff) {
            minDiff = d
            closest = c
          }
        }
        if (closest && minDiff < 2.0) {
          router.push(closest.item.href)
        }
      }
    }

    const onMouseEnter = () => {
      isHovered = true
    }
    const onMouseLeave = () => {
      isHovered = false
      isDragging = false
      container.style.cursor = 'grab'
    }

    container.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    container.addEventListener('mouseenter', onMouseEnter)
    container.addEventListener('mouseleave', onMouseLeave)

    const update = () => {
      animId = requestAnimationFrame(update)

      if (!isDragging && !isHovered && !prefersReduced) {
        scrollTarget += autoSpeed
      }

      scrollCurrent += (scrollTarget - scrollCurrent) * 0.08

      let centerCard: CardMesh = cards[0]
      let centerDist = Infinity

      for (const card of cards) {
        let x = ((card.baseX - scrollCurrent) % totalWidth + totalWidth) % totalWidth
        if (x > totalWidth / 2) x -= totalWidth

        card.mesh.position.x = x

        const dist = Math.abs(x)
        if (dist < centerDist) {
          centerDist = dist
          centerCard = card
        }
      }

      if (centerCard.item.id !== lastActiveId) {
        lastActiveId = centerCard.item.id
        setActiveItem(centerCard.item)
        onActiveChange?.(centerCard.item)
      }

      renderer.render({ scene, camera })
    }

    animId = requestAnimationFrame(update)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      container.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      container.removeEventListener('mouseenter', onMouseEnter)
      container.removeEventListener('mouseleave', onMouseLeave)
      if (gl.canvas.parentElement === container) {
        container.removeChild(gl.canvas)
      }
    }
  }, [items, autoSpeed, onActiveChange, router])

  return (
    <div className="relative w-full select-none">
      <div
        ref={containerRef}
        className="h-[420px] w-full cursor-grab sm:h-[490px] lg:h-[540px]"
        aria-label="Interactive curved services showcase"
      />

      <div className="mx-auto mt-2 flex max-w-2xl flex-col items-center justify-center gap-2 px-4 text-center sm:flex-row sm:gap-4">
        <span className="font-apple text-xs font-medium text-white/65">
          <strong className="font-semibold text-white">{activeItem.title}</strong> —{' '}
          {activeItem.subtitle}
        </span>
      </div>
    </div>
  )
}
