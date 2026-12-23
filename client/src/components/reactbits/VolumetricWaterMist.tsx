'use client'

import { useEffect, useRef } from 'react'
import { Mesh, Program, Renderer, Triangle } from 'ogl'

interface VolumetricWaterMistProps {
  seed?: number
  className?: string
}

const VERTEX_SHADER = `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`

const FRAGMENT_SHADER = `
precision highp float;

uniform float uTime;
uniform float uSeed;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uHover;

varying vec2 vUv;

// 2D Simplex-style hash & noise
vec2 hash22(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  float a = dot(hash22(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0));
  float b = dot(hash22(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
  float c = dot(hash22(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
  float d = dot(hash22(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));

  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y) * 0.5 + 0.5;
}

// 5-octave Fractal Brownian Motion
float fbm(vec2 p) {
  float val = 0.0;
  float amp = 0.52;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 5; i++) {
    val += amp * noise(p);
    p = rot * p * 2.02 + vec2(1.7, 9.2);
    amp *= 0.5;
  }
  return val;
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 1.45;
  float t = uTime * 0.065 + uSeed * 7.13;

  // Multi-layer domain-warped FBM for slow organic water-vapor motion
  vec2 q = vec2(
    fbm(p + vec2(0.0, t * 0.45)),
    fbm(p + vec2(5.2, -t * 0.35))
  );
  vec2 r = vec2(
    fbm(p + 2.4 * q + vec2(1.7, 9.2) + t * 0.28),
    fbm(p + 2.4 * q + vec2(8.3, 2.8) - t * 0.22)
  );
  float fog1 = fbm(p + 2.2 * r);
  float fog2 = fbm(p * 1.65 - q * 1.3 + vec2(t * 0.18, -t * 0.14));
  float density = mix(fog1, fog2, 0.45);

  // Subtle interactive cursor mist displacement
  float mouseDist = length((uv - uMouse) * vec2(aspect, 1.0));
  float mouseScatter = exp(-mouseDist * 4.5) * uHover * 0.16;

  // Base dark charcoal & slate atmospheric tones
  vec3 charcoal = vec3(0.11, 0.13, 0.14);
  vec3 slateFog = vec3(0.24, 0.27, 0.28);

  // Muted olive-green & lime-green mist in center
  vec3 oliveMist = vec3(0.35, 0.48, 0.18);
  vec3 limeMist = vec3(0.56, 0.72, 0.24);

  // Warm amber & earth-brown fog toward the right
  vec3 amberMist = vec3(0.64, 0.40, 0.21);
  vec3 brownHaze = vec3(0.42, 0.25, 0.15);

  // Spatial atmospheric zones softly distorted by FBM vapor
  vec2 warpedUv = uv + (q - 0.5) * 0.24;

  float greenZone = exp(-pow(length((warpedUv - vec2(0.45, 0.46)) * vec2(1.1, 1.4)), 2.0) * 4.2);
  float amberZone = exp(-pow(length((warpedUv - vec2(0.68, 0.44)) * vec2(1.2, 1.4)), 2.0) * 4.8);

  vec3 color = mix(charcoal, slateFog, smoothstep(0.22, 0.78, density));
  color = mix(color, mix(oliveMist, limeMist, smoothstep(0.38, 0.75, fog1)), greenZone * 0.85);
  color = mix(color, mix(brownHaze, amberMist, smoothstep(0.35, 0.76, fog2)), amberZone * 0.82);

  // Diffused underwater light patches (upper-left & soft lower-right scattering)
  float upperLeftLight = exp(-pow(length((warpedUv - vec2(0.30, 0.78)) * vec2(1.6, 1.0)), 2.0) * 7.5);
  float lowerRightLight = exp(-pow(length((warpedUv - vec2(0.80, 0.18)) * vec2(1.1, 1.3)), 2.0) * 6.5);

  float scatter1 = upperLeftLight * (0.65 + 0.55 * fog1);
  float scatter2 = lowerRightLight * (0.55 + 0.50 * fog2);

  vec3 mistLight = vec3(0.95, 0.96, 0.94);
  color = mix(color, mistLight, clamp(scatter1 * 0.88 + scatter2 * 0.65 + mouseScatter, 0.0, 0.92));

  // Occasional thin vertical water streaks & tiny moisture particles
  float colId = floor(uv.x * 46.0 + uSeed * 11.0);
  float colRand = hash21(vec2(colId, 3.7));
  float streakMask = step(0.76, colRand);
  float colX = (colId + 0.5 + (colRand - 0.5) * 0.35) / 46.0;
  float dx = abs(uv.x - colX) * 46.0;

  float dropY = fract(uv.y * 1.4 + uTime * (0.04 + colRand * 0.05) + colRand * 6.28);
  float streakLen = 0.08 + colRand * 0.16;
  float inStreak = smoothstep(0.0, 0.02, dropY) * (1.0 - smoothstep(streakLen, streakLen + 0.03, dropY));
  float thinLine = (1.0 - smoothstep(0.0, 0.13, dx)) * streakMask * inStreak;

  // Refracted highlight + dark edge on thin water streaks
  color = mix(color, color * 0.58, thinLine * 0.55);
  color += vec3(0.22, 0.26, 0.24) * thinLine * (1.0 - smoothstep(0.0, 0.05, dx));

  // Subtle dark moisture micro-particles
  vec2 particleGrid = uv * vec2(34.0 * aspect, 34.0);
  vec2 pId = floor(particleGrid);
  vec2 pUv = fract(particleGrid) - 0.5;
  float pRand = hash21(pId + uSeed);
  if (pRand > 0.91) {
    float pDist = length(pUv - vec2(sin(uTime * 0.3 + pRand * 9.0) * 0.12, cos(uTime * 0.25 + pRand * 7.0) * 0.12));
    float speck = 1.0 - smoothstep(0.05, 0.16, pDist);
    color = mix(color, vec3(0.05, 0.07, 0.08), speck * 0.45);
  }

  // Soft edge vignette so edges stay atmospheric charcoal gray
  float vig = smoothstep(0.95, 0.25, length((uv - 0.5) * vec2(1.08, 1.15)));
  color = mix(charcoal * 0.85, color, 0.55 + 0.45 * vig);

  gl_FragColor = vec4(color, 1.0);
}
`

export default function VolumetricWaterMist({
  seed = 1,
  className = '',
}: VolumetricWaterMistProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const renderer = new Renderer({
      alpha: false,
      antialias: true,
      dpr: Math.min(window.devicePixelRatio || 1, 1.5),
    })
    const gl = renderer.gl
    container.appendChild(gl.canvas)
    gl.canvas.style.width = '100%'
    gl.canvas.style.height = '100%'
    gl.canvas.style.display = 'block'

    const geometry = new Triangle(gl)
    const program = new Program(gl, {
      vertex: VERTEX_SHADER,
      fragment: FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uSeed: { value: seed },
        uResolution: { value: [container.clientWidth || 400, container.clientHeight || 300] },
        uMouse: { value: [0.5, 0.5] },
        uHover: { value: 0 },
      },
    })
    const mesh = new Mesh(gl, { geometry, program })

    let isVisible = true
    let hoverTarget = 0
    let hoverCurrent = 0
    let mouseTarget = [0.5, 0.5]
    const mouseCurrent = [0.5, 0.5]
    let rafId = 0

    const resize = () => {
      if (!container) return
      const w = container.clientWidth || 1
      const h = container.clientHeight || 1
      renderer.setSize(w, h)
      program.uniforms.uResolution.value = [w, h]
    }
    resize()
    window.addEventListener('resize', resize)

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 }
    )
    observer.observe(container)

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      mouseTarget = [
        (e.clientX - rect.left) / Math.max(rect.width, 1),
        1 - (e.clientY - rect.top) / Math.max(rect.height, 1),
      ]
      hoverTarget = 1
    }

    const onPointerLeave = () => {
      hoverTarget = 0
    }

    container.addEventListener('pointermove', onPointerMove)
    container.addEventListener('pointerleave', onPointerLeave)

    const startTime = performance.now()
    const renderFrame = (now: number) => {
      rafId = requestAnimationFrame(renderFrame)
      if (!isVisible) return

      const elapsed = prefersReduced ? 0 : (now - startTime) * 0.001
      hoverCurrent += (hoverTarget - hoverCurrent) * 0.06
      mouseCurrent[0] += (mouseTarget[0] - mouseCurrent[0]) * 0.08
      mouseCurrent[1] += (mouseTarget[1] - mouseCurrent[1]) * 0.08

      program.uniforms.uTime.value = elapsed
      program.uniforms.uHover.value = hoverCurrent
      program.uniforms.uMouse.value = mouseCurrent

      renderer.render({ scene: mesh })
    }

    rafId = requestAnimationFrame(renderFrame)

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      container.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerleave', onPointerLeave)
      if (gl.canvas.parentElement === container) {
        container.removeChild(gl.canvas)
      }
    }
  }, [seed])

  return <div ref={containerRef} className={className} aria-hidden="true" />
}
