'use client'

import { useEffect, useRef } from 'react'

interface FBO {
  texture: WebGLTexture
  fbo: WebGLFramebuffer
  width: number
  height: number
  attach: (id: number) => number
}

interface DoubleFBO {
  width: number
  height: number
  read: FBO
  write: FBO
  swap: () => void
}

const BASE_VERT = `#version 300 es
precision highp float;
in vec2 aPosition;
out vec2 vUv;
out vec2 vL;
out vec2 vR;
out vec2 vT;
out vec2 vB;
uniform vec2 texelSize;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  vL = vUv - vec2(texelSize.x, 0.0);
  vR = vUv + vec2(texelSize.x, 0.0);
  vT = vUv + vec2(0.0, texelSize.y);
  vB = vUv - vec2(0.0, texelSize.y);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`

const SPLAT_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec3 color;
uniform vec2 point;
uniform float radius;
void main() {
  vec2 p = vUv - point.xy;
  p.x *= aspectRatio;
  vec3 splat = exp(-dot(p, p) / radius) * color;
  vec3 base = texture(uTarget, vUv).xyz;
  fragColor = vec4(base + splat, 1.0);
}`

const ADVECTION_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 texelSize;
uniform float dt;
uniform float dissipation;
void main() {
  vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * texelSize;
  vec4 result = texture(uSource, coord);
  float decay = 1.0 + dissipation * dt;
  fragColor = result / decay;
}`

const DIVERGENCE_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 fragColor;
uniform sampler2D uVelocity;
void main() {
  float L = texture(uVelocity, vL).x;
  float R = texture(uVelocity, vR).x;
  float T = texture(uVelocity, vT).y;
  float B = texture(uVelocity, vB).y;
  vec2 C = texture(uVelocity, vUv).xy;
  if (vL.x < 0.0) L = -C.x;
  if (vR.x > 1.0) R = -C.x;
  if (vT.y > 1.0) T = -C.y;
  if (vB.y < 0.0) B = -C.y;
  float div = 0.5 * (R - L + T - B);
  fragColor = vec4(div, 0.0, 0.0, 1.0);
}`

const CURL_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 fragColor;
uniform sampler2D uVelocity;
void main() {
  float L = texture(uVelocity, vL).y;
  float R = texture(uVelocity, vR).y;
  float T = texture(uVelocity, vT).x;
  float B = texture(uVelocity, vB).x;
  float vorticity = R - L - T + B;
  fragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
}`

const VORTICITY_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 fragColor;
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float curl;
uniform float dt;
void main() {
  float L = texture(uCurl, vL).x;
  float R = texture(uCurl, vR).x;
  float T = texture(uCurl, vT).x;
  float B = texture(uCurl, vB).x;
  float C = texture(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 0.0001;
  force *= curl * C;
  force.y *= -1.0;
  vec2 vel = texture(uVelocity, vUv).xy + force * dt;
  fragColor = vec4(clamp(vel, -1000.0, 1000.0), 0.0, 1.0);
}`

const PRESSURE_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 fragColor;
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main() {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  float divergence = texture(uDivergence, vUv).x;
  float pressure = (L + R + B + T - divergence) * 0.25;
  fragColor = vec4(pressure, 0.0, 0.0, 1.0);
}`

const GRADIENT_SUBTRACT_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 fragColor;
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main() {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  vec2 vel = texture(uVelocity, vUv).xy;
  vel.xy -= vec2(R - L, T - B);
  fragColor = vec4(vel, 0.0, 1.0);
}`

const DISPLAY_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uTexture;
void main() {
  vec3 c = texture(uTexture, vUv).rgb;
  float density = max(c.r, max(c.g, c.b));
  // Heavy, solid opaque core fading into rich navy edge
  float a = smoothstep(0.02, 0.32, density) * 0.96;
  float coreFactor = smoothstep(0.22, 0.72, density);
  vec3 outerNavy = vec3(0.10, 0.21, 0.28); // #1A3548
  vec3 deepCore = vec3(0.02, 0.05, 0.08);  // heavy dark core
  vec3 col = mix(outerNavy, deepCore, coreFactor);
  fragColor = vec4(col * a, a);
}`

export default function LiquidSandFog() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return undefined

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      depth: false,
      stencil: false,
      antialias: false,
      premultipliedAlpha: true,
    })
    if (!gl) return undefined

    const extColorFloat = gl.getExtension('EXT_color_buffer_float')
    if (!extColorFloat) return undefined

    const compileShader = (type: number, source: string) => {
      const s = gl.createShader(type)
      if (!s) return null
      gl.shaderSource(s, source)
      gl.compileShader(s)
      return s
    }

    const createProgram = (fragSource: string) => {
      const vs = compileShader(gl.VERTEX_SHADER, BASE_VERT)
      const fs = compileShader(gl.FRAGMENT_SHADER, fragSource)
      const program = gl.createProgram()
      if (!vs || !fs || !program) return null
      gl.attachShader(program, vs)
      gl.attachShader(program, fs)
      gl.linkProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
      const uniforms: Record<string, WebGLUniformLocation | null> = {}
      const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number
      for (let i = 0; i < count; i++) {
        const info = gl.getActiveUniform(program, i)
        if (info) uniforms[info.name] = gl.getUniformLocation(program, info.name)
      }
      return { program, uniforms }
    }

    const splatProg = createProgram(SPLAT_FRAG)
    const advectionProg = createProgram(ADVECTION_FRAG)
    const divergenceProg = createProgram(DIVERGENCE_FRAG)
    const curlProg = createProgram(CURL_FRAG)
    const vorticityProg = createProgram(VORTICITY_FRAG)
    const pressureProg = createProgram(PRESSURE_FRAG)
    const gradSubProg = createProgram(GRADIENT_SUBTRACT_FRAG)
    const displayProg = createProgram(DISPLAY_FRAG)

    if (
      !splatProg ||
      !advectionProg ||
      !divergenceProg ||
      !curlProg ||
      !vorticityProg ||
      !pressureProg ||
      !gradSubProg ||
      !displayProg
    ) {
      return undefined
    }

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW)
    const elemBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elemBuffer)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    gl.enableVertexAttribArray(0)

    const blit = (target: FBO | null) => {
      if (target) {
        gl.viewport(0, 0, target.width, target.height)
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo)
      } else {
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
        gl.bindFramebuffer(gl.FRAMEBUFFER, null)
      }
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0)
    }

    const createFBO = (w: number, h: number, internalFormat: number, format: number, type: number, filter: number): FBO => {
      const texture = gl.createTexture()!
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, w, h, 0, format, type, null)
      const fbo = gl.createFramebuffer()!
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0)
      gl.viewport(0, 0, w, h)
      gl.clear(gl.COLOR_BUFFER_BIT)
      return {
        texture,
        fbo,
        width: w,
        height: h,
        attach(id: number) {
          gl.activeTexture(gl.TEXTURE0 + id)
          gl.bindTexture(gl.TEXTURE_2D, texture)
          return id
        },
      }
    }

    const createDoubleFBO = (w: number, h: number, internalFormat: number, format: number, type: number, filter: number): DoubleFBO => {
      let fbo1 = createFBO(w, h, internalFormat, format, type, filter)
      let fbo2 = createFBO(w, h, internalFormat, format, type, filter)
      return {
        width: w,
        height: h,
        get read() {
          return fbo1
        },
        get write() {
          return fbo2
        },
        swap() {
          const temp = fbo1
          fbo1 = fbo2
          fbo2 = temp
        },
      }
    }

    const simW = 128
    const simH = 128
    const dyeW = 512
    const dyeH = 512

    const velocity = createDoubleFBO(simW, simH, gl.RG16F, gl.RG, gl.HALF_FLOAT, gl.LINEAR)
    const dye = createDoubleFBO(dyeW, dyeH, gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT, gl.LINEAR)
    const divergence = createFBO(simW, simH, gl.R16F, gl.RED, gl.HALF_FLOAT, gl.NEAREST)
    const curl = createFBO(simW, simH, gl.R16F, gl.RED, gl.HALF_FLOAT, gl.NEAREST)
    const pressure = createDoubleFBO(simW, simH, gl.R16F, gl.RED, gl.HALF_FLOAT, gl.NEAREST)

    const splat = (x: number, y: number, dx: number, dy: number, color: [number, number, number]) => {
      gl.useProgram(splatProg.program)
      gl.uniform1i(splatProg.uniforms.uTarget ?? null, velocity.read.attach(0))
      gl.uniform1f(splatProg.uniforms.aspectRatio ?? null, canvas.width / Math.max(1, canvas.height))
      gl.uniform2f(splatProg.uniforms.point ?? null, x, y)
      gl.uniform3f(splatProg.uniforms.color ?? null, dx, dy, 0.0)
      gl.uniform1f(splatProg.uniforms.radius ?? null, 0.004)
      blit(velocity.write)
      velocity.swap()

      gl.uniform1i(splatProg.uniforms.uTarget ?? null, dye.read.attach(0))
      gl.uniform3f(splatProg.uniforms.color ?? null, color[0], color[1], color[2])
      gl.uniform1f(splatProg.uniforms.radius ?? null, 0.0055)
      blit(dye.write)
      dye.swap()
    }

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(parent.clientWidth * dpr))
      canvas.height = Math.max(1, Math.round(parent.clientHeight * dpr))
    }

    const pointer = { x: 0.5, y: 0.5, moved: false }
    let colorToggle = 0

    const onPointerMove = (e: PointerEvent | MouseEvent) => {
      if (e.clientY < 76) return
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width)
      const ny = 1 - (e.clientY - rect.top) / Math.max(1, rect.height)
      if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return

      const dx = pointer.moved ? (nx - pointer.x) * 950 : 0
      const dy = pointer.moved ? (ny - pointer.y) * 950 : 0
      pointer.x = nx
      pointer.y = ny
      pointer.moved = true

      // Controlled, slower dye injection for clean heavyweight smoke
      const fluidColor: [number, number, number] = [0.22, 0.25, 0.28]

      splat(nx, ny, dx, dy, fluidColor)
    }

    let visible = true
    let rafId = 0
    let last = performance.now()

    const step = (now: number) => {
      rafId = 0
      if (!visible || document.hidden) return
      const dt = Math.min(0.016, Math.max(0.001, (now - last) / 1000))
      last = now

      gl.disable(gl.BLEND)

      // Curl
      gl.useProgram(curlProg.program)
      gl.uniform2f(curlProg.uniforms.texelSize ?? null, 1 / simW, 1 / simH)
      gl.uniform1i(curlProg.uniforms.uVelocity ?? null, velocity.read.attach(0))
      blit(curl)

      // Vorticity
      gl.useProgram(vorticityProg.program)
      gl.uniform2f(vorticityProg.uniforms.texelSize ?? null, 1 / simW, 1 / simH)
      gl.uniform1i(vorticityProg.uniforms.uVelocity ?? null, velocity.read.attach(0))
      gl.uniform1i(vorticityProg.uniforms.uCurl ?? null, curl.attach(1))
      gl.uniform1f(vorticityProg.uniforms.curl ?? null, 10)
      gl.uniform1f(vorticityProg.uniforms.dt ?? null, dt)
      blit(velocity.write)
      velocity.swap()

      // Divergence
      gl.useProgram(divergenceProg.program)
      gl.uniform2f(divergenceProg.uniforms.texelSize ?? null, 1 / simW, 1 / simH)
      gl.uniform1i(divergenceProg.uniforms.uVelocity ?? null, velocity.read.attach(0))
      blit(divergence)

      // Pressure solve
      gl.useProgram(pressureProg.program)
      gl.uniform2f(pressureProg.uniforms.texelSize ?? null, 1 / simW, 1 / simH)
      gl.uniform1i(pressureProg.uniforms.uDivergence ?? null, divergence.attach(0))
      for (let i = 0; i < 16; i++) {
        gl.uniform1i(pressureProg.uniforms.uPressure ?? null, pressure.read.attach(1))
        blit(pressure.write)
        pressure.swap()
      }

      // Gradient subtract
      gl.useProgram(gradSubProg.program)
      gl.uniform2f(gradSubProg.uniforms.texelSize ?? null, 1 / simW, 1 / simH)
      gl.uniform1i(gradSubProg.uniforms.uPressure ?? null, pressure.read.attach(0))
      gl.uniform1i(gradSubProg.uniforms.uVelocity ?? null, velocity.read.attach(1))
      blit(velocity.write)
      velocity.swap()

      // Advect velocity
      gl.useProgram(advectionProg.program)
      gl.uniform2f(advectionProg.uniforms.texelSize ?? null, 1 / simW, 1 / simH)
      gl.uniform1i(advectionProg.uniforms.uVelocity ?? null, velocity.read.attach(0))
      gl.uniform1i(advectionProg.uniforms.uSource ?? null, velocity.read.attach(0))
      gl.uniform1f(advectionProg.uniforms.dt ?? null, dt)
      gl.uniform1f(advectionProg.uniforms.dissipation ?? null, 1.35)
      blit(velocity.write)
      velocity.swap()

      // Advect dye
      gl.uniform1i(advectionProg.uniforms.uVelocity ?? null, velocity.read.attach(0))
      gl.uniform1i(advectionProg.uniforms.uSource ?? null, dye.read.attach(1))
      gl.uniform1f(advectionProg.uniforms.dissipation ?? null, 1.45)
      blit(dye.write)
      dye.swap()

      // Display fluid
      gl.enable(gl.BLEND)
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
      gl.useProgram(displayProg.program)
      gl.uniform1i(displayProg.uniforms.uTexture ?? null, dye.read.attach(0))
      blit(null)

      rafId = requestAnimationFrame(step)
    }

    const parent = canvas.parentElement
    const resizeObserver = parent ? new ResizeObserver(resize) : null
    if (parent && resizeObserver) resizeObserver.observe(parent)

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting)
      if (visible && !rafId) {
        last = performance.now()
        rafId = requestAnimationFrame(step)
      }
    })
    if (parent) intersectionObserver.observe(parent)

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    resize()
    rafId = requestAnimationFrame(step)

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver?.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
      style={{
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0px, transparent 68px, black 140px)',
        maskImage:
          'linear-gradient(to bottom, transparent 0px, transparent 68px, black 140px)',
      }}
    />
  )
}
