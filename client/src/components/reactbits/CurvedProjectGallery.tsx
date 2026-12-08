'use client'

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Camera, Mesh, Plane, Program, Renderer, Texture, Transform } from 'ogl'
import type { GalleryProject } from '@/content/gallery'

interface CurvedProjectGalleryProps {
  projects: GalleryProject[]
}

const VERTEX_SHADER = `
precision highp float;

attribute vec3 position;
attribute vec2 uv;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform float uRadius;
uniform float uBendStrength;
uniform float uHoverLift;
uniform float uVelocity;

varying vec2 vUv;
varying float vEdgeDist;

void main() {
  vUv = uv;

  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  float x = mvPos.x;

  // Gentle concave cylinder so 4 center cards stay large & level while outer edges curve smoothly
  float theta = clamp(x / uRadius, -1.15, 1.15);
  float absTheta = abs(theta);

  // Outer edges curve gently forward (+Z) toward viewer
  float zCurve = uRadius * (1.0 - cos(theta)) * uBendStrength;
  mvPos.z += zCurve + uHoverLift;

  // WebGL +Y is UP, -Y is DOWN:
  // Center cards stay level; right entry sweeps gently from UP (+Y); left exit dips gently DOWN (-Y)
  float rightFactor = smoothstep(2.8, 7.8, x);
  float leftFactor = smoothstep(2.8, 7.8, -x);
  mvPos.y += rightFactor * 0.85 - leftFactor * 0.55;

  // Subtle fluid ripple on outer edges during motion
  mvPos.y += sin(theta * 2.0) * uVelocity * 0.04;

  // Subtle hover scale
  mvPos.xy *= (1.0 + uHoverLift * 0.06);

  vEdgeDist = clamp((abs(x) - 2.5) / 5.2, 0.0, 1.0);

  gl_Position = projectionMatrix * mvPos;
}
`

const FRAGMENT_SHADER = `
precision highp float;

uniform sampler2D tMap;
uniform float uHover;
uniform float uVelocity;

varying vec2 vUv;
varying float vEdgeDist;

void main() {
  // Subtle chromatic dispersion only on the far outer curved edges
  float chroma = pow(vEdgeDist, 2.2) * (0.011 + abs(uVelocity) * 0.004);
  float r = texture2D(tMap, vUv + vec2(chroma, 0.0)).r;
  float g = texture2D(tMap, vUv).g;
  float b = texture2D(tMap, vUv - vec2(chroma, 0.0)).b;
  float a = texture2D(tMap, vUv).a;

  if (a < 0.02) discard;

  vec3 color = vec3(r, g, b);
  float edgeFade = 1.0 - (pow(vEdgeDist, 2.0) * 0.22);
  color *= edgeFade * (1.0 + uHover * 0.08);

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

function drawProjectTexture(project: GalleryProject): HTMLCanvasElement {
  const w = 840
  const h = 760
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!

  ctx.clearRect(0, 0, w, h)

  // Uppercase header bar above card
  ctx.font = '700 24px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#EEF2F8'
  ctx.textAlign = 'left'
  ctx.fillText(project.title.toUpperCase(), 4, 24)

  ctx.fillStyle = '#8C95AA'
  ctx.textAlign = 'right'
  ctx.fillText(project.category.toUpperCase(), w - 4, 24)

  const cardX = 0
  const cardY = 52
  const cardW = w
  const cardH = h - cardY
  const radius = 14

  ctx.save()
  roundRectPath(ctx, cardX, cardY, cardW, cardH, radius)
  ctx.clip()

  // Full-bleed light-neon card surface
  const bgGrad = ctx.createLinearGradient(0, cardY, cardW, h)
  bgGrad.addColorStop(0, project.glowColor)
  bgGrad.addColorStop(0.5, project.bgColor)
  bgGrad.addColorStop(1, project.bgColor)
  ctx.fillStyle = bgGrad
  ctx.fillRect(cardX, cardY, cardW, cardH)

  // Subtle top-left highlight sheen for crisp depth
  const sheen = ctx.createRadialGradient(cardW * 0.28, cardY + 120, 20, cardW * 0.35, cardY + 200, 480)
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.16)')
  sheen.addColorStop(1, 'rgba(255, 255, 255, 0)')
  ctx.fillStyle = sheen
  ctx.fillRect(cardX, cardY, cardW, cardH)

  // Top-left service index badge
  ctx.fillStyle = project.mutedTextColor
  ctx.font = '700 26px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  ctx.fillText(project.number, cardX + 48, cardY + 44)

  // Bold stacked display typography
  const lines = project.displayLines
  const maxLen = Math.max(...lines.map((l) => l.length))
  const fontSize = maxLen >= 10 ? 124 : maxLen >= 8 ? 142 : 166
  const lineHeight = fontSize * 0.94

  ctx.fillStyle = project.textColor
  ctx.font = `900 ${fontSize}px -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif`
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'

  const totalTextH = lines.length * lineHeight
  const startY = cardY + cardH * 0.52 - totalTextH / 2 + lineHeight / 2

  lines.forEach((line, idx) => {
    ctx.fillText(line, cardX + 46, startY + idx * lineHeight)
  })

  // Subtle bottom hairline + arrow cue
  ctx.fillStyle = project.textColor === '#FFFFFF' ? 'rgba(255, 255, 255, 0.22)' : 'rgba(20, 17, 22, 0.18)'
  ctx.fillRect(cardX + 46, h - 78, cardW - 92, 2)

  ctx.fillStyle = project.mutedTextColor
  ctx.font = '600 22px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif'
  ctx.textBaseline = 'middle'
  ctx.fillText('Explore Service  →', cardX + 46, h - 44)

  ctx.restore()
  return canvas
}

export default function CurvedProjectGallery({ projects }: CurvedProjectGalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    const container = containerRef.current
    if (!container || projects.length === 0) return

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

    // Framed so 4 large cards sit cleanly across desktop while outer cards bend smoothly
    const camera = new Camera(gl, { fov: 40 })
    camera.position.set(0, 0, 8.2)

    const scene = new Transform()
    const geometry = new Plane(gl, {
      width: 2.76,
      height: 2.52,
      widthSegments: 36,
      heightSegments: 18,
    })

    const loopProjects = [...projects, ...projects]
    const cardSpacing = 2.94
    const totalWidth = loopProjects.length * cardSpacing

    interface CardMesh {
      mesh: Mesh
      program: Program
      project: GalleryProject
      baseX: number
      hoverVal: number
    }

    const cards: CardMesh[] = loopProjects.map((project, idx) => {
      const canvas = drawProjectTexture(project)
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
          uRadius: { value: 12.8 },
          uBendStrength: { value: 0.62 },
          uHoverLift: { value: 0 },
          uHover: { value: 0 },
          uVelocity: { value: 0 },
        },
        transparent: true,
      })

      const mesh = new Mesh(gl, { geometry, program })
      mesh.setParent(scene)

      return {
        mesh,
        program,
        project,
        baseX: idx * cardSpacing,
        hoverVal: 0,
      }
    })

    let autoOffset = 0
    let scrollCurrent = 0
    let scrollTarget = 0
    let mouseOffset = 0
    let targetMouseOffset = 0
    let dragOffset = 0
    let isDragging = false
    let isHovered = false
    let hoveredCard: CardMesh | null = null
    let dragStartX = 0
    let dragStartOffset = 0
    let dragDistance = 0
    let animId = 0

    const resize = () => {
      if (!container) return
      const width = container.clientWidth
      const height = container.clientHeight
      renderer.setSize(width, height)
      camera.perspective({
        aspect: width / Math.max(height, 1),
      })
      const isMobile = width < 640
      camera.position.z = isMobile ? 7.2 : 8.2
      for (const c of cards) {
        c.program.uniforms.uBendStrength.value = isMobile ? 0.28 : 0.62
      }
    }
    resize()
    window.addEventListener('resize', resize)

    const pickCardAtClientX = (clientX: number) => {
      const rect = container.getBoundingClientRect()
      const normX = ((clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1
      const worldX = normX * 5.2
      let closest: CardMesh | null = null
      let minDiff = Infinity
      for (const c of cards) {
        const d = Math.abs(c.mesh.position.x - worldX)
        if (d < minDiff) {
          minDiff = d
          closest = c
        }
      }
      return minDiff < 1.35 ? closest : null
    }

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true
      dragStartX = e.clientX
      dragStartOffset = dragOffset
      dragDistance = 0
      container.style.cursor = 'grabbing'
    }

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - dragStartX
        dragDistance = Math.abs(dx)
        dragOffset = dragStartOffset - dx * 0.015
        return
      }
      const rect = container.getBoundingClientRect()
      const norm = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1
      targetMouseOffset = norm * 0.65
      hoveredCard = pickCardAtClientX(e.clientX)
    }

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return
      isDragging = false
      container.style.cursor = 'grab'

      if (dragDistance < 8) {
        const clicked = pickCardAtClientX(e.clientX)
        if (clicked) {
          router.push(clicked.project.href)
        }
      }
    }

    const onMouseEnter = () => {
      isHovered = true
    }

    const onMouseLeave = () => {
      isHovered = false
      hoveredCard = null
      targetMouseOffset = 0
      isDragging = false
      container.style.cursor = 'grab'
    }

    container.addEventListener('pointerdown', onPointerDown)
    container.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    container.addEventListener('mouseenter', onMouseEnter)
    container.addEventListener('mouseleave', onMouseLeave)

    const update = () => {
      animId = requestAnimationFrame(update)

      // Smooth auto-move; pauses on hover or drag
      if (!isHovered && !isDragging && !prefersReduced) {
        autoOffset += 0.011
      }

      // Vertical page scroll drives smooth horizontal motion without locking scroll
      const rect = container.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const scrollProgress = Math.min(
        Math.max((vh - rect.top) / (vh + rect.height), 0),
        1
      )
      const scrollDrive = prefersReduced ? 0 : scrollProgress * 4.2

      mouseOffset += (targetMouseOffset - mouseOffset) * 0.06
      scrollTarget = autoOffset + scrollDrive + dragOffset + mouseOffset
      const prevScroll = scrollCurrent
      scrollCurrent += (scrollTarget - scrollCurrent) * 0.085
      const velocity = Math.max(-1, Math.min(1, (scrollCurrent - prevScroll) * 14))

      for (const card of cards) {
        let x = ((card.baseX - scrollCurrent) % totalWidth + totalWidth) % totalWidth
        if (x > totalWidth / 2) x -= totalWidth

        card.mesh.position.x = x

        const targetHover = card === hoveredCard ? 1 : 0
        card.hoverVal += (targetHover - card.hoverVal) * 0.1
        card.program.uniforms.uHover.value = card.hoverVal
        card.program.uniforms.uHoverLift.value = card.hoverVal * 0.42
        card.program.uniforms.uVelocity.value = velocity
      }

      renderer.render({ scene, camera })
    }

    animId = requestAnimationFrame(update)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      container.removeEventListener('pointerdown', onPointerDown)
      container.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      container.removeEventListener('mouseenter', onMouseEnter)
      container.removeEventListener('mouseleave', onMouseLeave)
      if (gl.canvas.parentElement === container) {
        container.removeChild(gl.canvas)
      }
    }
  }, [projects, router])

  return (
    <div className="relative w-full overflow-hidden select-none">
      <div
        ref={containerRef}
        className="h-[370px] w-full cursor-grab sm:h-[430px] lg:h-[470px]"
        aria-label="3D curved project gallery"
      />
    </div>
  )
}
