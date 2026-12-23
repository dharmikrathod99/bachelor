'use client'

import { useEffect, useRef } from 'react'
import { Renderer, Program, Mesh, Color, Triangle } from 'ogl'

interface AuroraProps {
  colorStops?: [string, string, string]
  amplitude?: number
  blend?: number
  speed?: number
  className?: string
}

const VERT = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`

const FRAG = `#version 300 es
precision highp float;

uniform float uTime;
uniform float uAmplitude;
uniform vec3 uColorStops[3];
uniform vec2 uResolution;
uniform float uBlend;

out vec4 fragColor;

vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec3 rampColor = mix(uColorStops[0], uColorStops[1], clamp(uv.x * 1.2, 0.0, 1.0));
  rampColor = mix(rampColor, uColorStops[2], smoothstep(0.4, 1.0, uv.x));

  float height = snoise(vec2(uv.x * 2.0 + uTime * 0.1, uTime * 0.22)) * 0.5 * uAmplitude;
  height = exp(height);
  height = (uv.y * 2.0 - height + 0.2);
  float intensity = 0.6 * height;

  float midPoint = 0.22;
  float auroraAlpha = smoothstep(midPoint - uBlend * 0.5, midPoint + uBlend * 0.5, intensity);
  vec3 auroraColor = intensity * rampColor;
  fragColor = vec4(auroraColor * auroraAlpha, auroraAlpha * 0.65);
}
`

export default function Aurora({
  colorStops = ['#09090B', '#111111', '#2F6BFF'],
  amplitude = 1.05,
  blend = 0.55,
  speed = 0.45,
  className = '',
}: AuroraProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctn = containerRef.current
    if (!ctn) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isLowEndMobile = window.innerWidth < 768 && (navigator.hardwareConcurrency || 4) <= 4
    if (reducedMotion || isLowEndMobile) return

    let renderer: Renderer | null = null
    let gl: Renderer['gl'] | null = null
    let rafId = 0
    let isVisible = true

    try {
      renderer = new Renderer({ alpha: true, premultipliedAlpha: true, antialias: true })
      gl = renderer.gl
      gl.clearColor(0, 0, 0, 0)
      gl.enable(gl.BLEND)
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
      const canvas = gl.canvas as HTMLCanvasElement
      canvas.style.width = '100%'
      canvas.style.height = '100%'
      ctn.appendChild(canvas)

      const geometry = new Triangle(gl)
      const program = new Program(gl, {
        vertex: VERT,
        fragment: FRAG,
        uniforms: {
          uTime: { value: 0 },
          uAmplitude: { value: amplitude },
          uColorStops: {
            value: colorStops.map((hex) => {
              const c = new Color(hex)
              return [c.r, c.g, c.b]
            }),
          },
          uResolution: { value: [ctn.offsetWidth, ctn.offsetHeight] },
          uBlend: { value: blend },
        },
      })

      const mesh = new Mesh(gl, { geometry, program })

      const resize = () => {
        if (!ctn || !renderer) return
        renderer.setSize(ctn.offsetWidth, ctn.offsetHeight)
        program.uniforms.uResolution.value = [ctn.offsetWidth, ctn.offsetHeight]
      }
      window.addEventListener('resize', resize)
      resize()

      const observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = Boolean(entry?.isIntersecting)
        },
        { threshold: 0.05 }
      )
      observer.observe(ctn)

      const update = (t: number) => {
        rafId = requestAnimationFrame(update)
        if (!isVisible || !renderer) return
        program.uniforms.uTime.value = t * 0.001 * speed
        renderer.render({ scene: mesh })
      }
      rafId = requestAnimationFrame(update)

      return () => {
        cancelAnimationFrame(rafId)
        observer.disconnect()
        window.removeEventListener('resize', resize)
        if (gl?.canvas.parentNode === ctn) {
          ctn.removeChild(gl.canvas)
        }
        gl?.getExtension('WEBGL_lose_context')?.loseContext()
      }
    } catch {
      return undefined
    }
  }, [amplitude, blend, colorStops, speed])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  )
}
