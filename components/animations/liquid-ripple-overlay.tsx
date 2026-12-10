"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform sampler2D uHeightMap;
  uniform vec2 uTexel;
  uniform float uAspect;
  varying vec2 vUv;

  float sampleHeight(vec2 uv) {
    float raw = texture2D(uHeightMap, clamp(uv, 0.002, 0.998)).r;
    return (raw - 0.5) * 2.0;
  }

  void main() {
    float hL = sampleHeight(vUv - vec2(uTexel.x, 0.0));
    float hR = sampleHeight(vUv + vec2(uTexel.x, 0.0));
    float hD = sampleHeight(vUv - vec2(0.0, uTexel.y));
    float hU = sampleHeight(vUv + vec2(0.0, uTexel.y));

    float dx = (hR - hL) * 0.5;
    float dy = (hU - hD) * 0.5;
    vec2 grad = vec2(dx, dy);
    float slopeMag = length(grad);

    if (slopeMag < 0.003) {
      gl_FragColor = vec4(0.0);
      return;
    }

    vec3 normal = normalize(vec3(-dx * 2.1, -dy * 2.1, 0.34));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);

    // Dual studio lights for glossy liquid highlights
    vec3 lightDir1 = normalize(vec3(0.42, 0.68, 0.62));
    vec3 lightDir2 = normalize(vec3(-0.58, -0.34, 0.72));

    vec3 half1 = normalize(lightDir1 + viewDir);
    vec3 half2 = normalize(lightDir2 + viewDir);

    float spec1 = pow(max(dot(normal, half1), 0.0), 42.0);
    float spec2 = pow(max(dot(normal, half2), 0.0), 34.0);

    // Chromatic Prismatic Dispersion along the wave crest
    vec2 refractOffset = grad * vec2(0.018 / max(uAspect, 0.5), 0.018);
    float crestLead = abs(sampleHeight(vUv + refractOffset * 1.35));
    float crestMid  = abs(sampleHeight(vUv));
    float crestTrail = abs(sampleHeight(vUv - refractOffset * 1.35));

    vec3 cyan    = vec3(0.0, 0.941, 1.0);     // #00f0ff
    vec3 purple  = vec3(0.71, 0.216, 0.949);  // #b537f2
    vec3 magenta = vec3(1.0, 0.0, 0.431);     // #ff006e
    vec3 ice     = vec3(0.878, 0.878, 0.878); // #e0e0e0

    vec3 causticColor =
      cyan * smoothstep(0.02, 0.36, crestLead + slopeMag * 0.55) * 0.85 +
      purple * smoothstep(0.02, 0.40, crestMid + slopeMag * 0.45) * 0.55 +
      magenta * smoothstep(0.02, 0.38, crestTrail + slopeMag * 0.42) * 0.60;

    vec3 specularColor =
      mix(cyan, ice, 0.62) * spec1 * 1.25 +
      mix(magenta, purple, 0.45) * spec2 * 0.65;

    vec3 finalColor = causticColor + specularColor;

    float waveAlpha = smoothstep(0.010, 0.26, slopeMag) * 0.46;
    float specAlpha = (spec1 * 0.62 + spec2 * 0.32);
    float alpha = clamp(waveAlpha + specAlpha, 0.0, 0.72);

    gl_FragColor = vec4(finalColor * alpha, alpha);
  }
`

export function LiquidRippleOverlay() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
        premultipliedAlpha: true,
      })
    } catch {
      return
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    renderer.setPixelRatio(dpr)
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

    // Aspect-matched 2D finite-difference wave grid
    const cols = 180
    let rows = Math.max(90, Math.min(180, Math.round(cols * (window.innerHeight / Math.max(1, window.innerWidth)))))
    let size = cols * rows
    let prev = new Float32Array(size)
    let curr = new Float32Array(size)
    let texData = new Uint8Array(size * 4)

    const initTexData = (buf: Uint8Array) => {
      for (let i = 0; i < buf.length; i += 4) {
        buf[i] = 128
        buf[i + 1] = 128
        buf[i + 2] = 128
        buf[i + 3] = 255
      }
    }
    initTexData(texData)

    let heightTex = new THREE.DataTexture(texData, cols, rows, THREE.RGBAFormat)
    heightTex.minFilter = THREE.LinearFilter
    heightTex.magFilter = THREE.LinearFilter
    heightTex.wrapS = THREE.ClampToEdgeWrapping
    heightTex.wrapT = THREE.ClampToEdgeWrapping
    heightTex.needsUpdate = true

    const geometry = new THREE.PlaneGeometry(2, 2)
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uHeightMap: { value: heightTex },
        uTexel: { value: new THREE.Vector2(1 / cols, 1 / rows) },
        uAspect: { value: window.innerWidth / Math.max(1, window.innerHeight) },
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    })

    const quad = new THREE.Mesh(geometry, material)
    scene.add(quad)

    let rafId = 0
    let isRunning = false
    let calmFrames = 0
    let lastTime = performance.now()
    let accumulator = 0

    let lastPtrX = 0.5
    let lastPtrY = 0.5
    let hasPtr = false
    let lastMoveInjectTime = 0
    let lastScrollY = window.scrollY
    let scrollPulseIndex = 0

    const wakeLoop = () => {
      calmFrames = 0
      if (!isRunning) {
        isRunning = true
        lastTime = performance.now()
        accumulator = 0
        rafId = requestAnimationFrame(step)
      }
    }

    const injectRipple = (nx: number, ny: number, radiusCells: number, strength: number) => {
      const cx = nx * (cols - 1)
      const cy = ny * (rows - 1)
      const rCeil = Math.ceil(radiusCells)
      const xMin = Math.max(1, Math.floor(cx - rCeil))
      const xMax = Math.min(cols - 2, Math.ceil(cx + rCeil))
      const yMin = Math.max(1, Math.floor(cy - rCeil))
      const yMax = Math.min(rows - 2, Math.ceil(cy + rCeil))
      const invR2 = 1 / Math.max(0.5, radiusCells * radiusCells * 0.48)

      for (let y = yMin; y <= yMax; y++) {
        const dy = y - cy
        const rowOffset = y * cols
        for (let x = xMin; x <= xMax; x++) {
          const dx = x - cx
          const d2 = dx * dx + dy * dy
          if (d2 <= radiusCells * radiusCells) {
            const falloff = Math.exp(-d2 * invR2)
            const idx = rowOffset + x
            curr[idx] = Math.max(-1.5, Math.min(1.5, curr[idx] + strength * falloff))
          }
        }
      }
      wakeLoop()
    }

    const emitPulseEvent = (intensity: number) => {
      window.dispatchEvent(new CustomEvent("liquid-ripple-pulse", { detail: { intensity } }))
    }

    const handlePointerDown = (e: PointerEvent) => {
      const nx = Math.max(0, Math.min(1, e.clientX / Math.max(1, window.innerWidth)))
      const ny = Math.max(0, Math.min(1, 1 - e.clientY / Math.max(1, window.innerHeight)))
      lastPtrX = nx
      lastPtrY = ny
      hasPtr = true
      injectRipple(nx, ny, 5.2, 0.95)
      emitPulseEvent(1.0)
    }

    const handlePointerMove = (e: PointerEvent) => {
      const w = Math.max(1, window.innerWidth)
      const h = Math.max(1, window.innerHeight)
      const nx = Math.max(0, Math.min(1, e.clientX / w))
      const ny = Math.max(0, Math.min(1, 1 - e.clientY / h))

      if (!hasPtr) {
        lastPtrX = nx
        lastPtrY = ny
        hasPtr = true
        return
      }

      const now = performance.now()
      if (now - lastMoveInjectTime < 42) return

      const dxPx = (nx - lastPtrX) * w
      const dyPx = (ny - lastPtrY) * h
      const distPx = Math.hypot(dxPx, dyPx)

      if (distPx > 12) {
        const strength = Math.min(0.18, 0.055 + distPx * 0.0018)
        injectRipple(nx, ny, 3.4, strength)
        lastPtrX = nx
        lastPtrY = ny
        lastMoveInjectTime = now
      }
    }

    const handleTouchStart = (e: TouchEvent) => {
      const w = Math.max(1, window.innerWidth)
      const h = Math.max(1, window.innerHeight)
      for (let i = 0; i < e.touches.length; i++) {
        const t = e.touches[i]
        const nx = Math.max(0, Math.min(1, t.clientX / w))
        const ny = Math.max(0, Math.min(1, 1 - t.clientY / h))
        lastPtrX = nx
        lastPtrY = ny
        hasPtr = true
        injectRipple(nx, ny, 4.2, 1.05)
      }
      emitPulseEvent(0.9)
    }

    const handleTouchMove = (e: TouchEvent) => {
      const w = Math.max(1, window.innerWidth)
      const h = Math.max(1, window.innerHeight)
      for (let i = 0; i < e.touches.length; i++) {
        const t = e.touches[i]
        const nx = Math.max(0, Math.min(1, t.clientX / w))
        const ny = Math.max(0, Math.min(1, 1 - t.clientY / h))
        lastPtrX = nx
        lastPtrY = ny
        hasPtr = true
        injectRipple(nx, ny, 2.8, 0.38)
      }
    }

    const handleScroll = () => {
      const currY = window.scrollY
      const dy = currY - lastScrollY
      lastScrollY = currY
      const absDy = Math.abs(dy)
      if (absDy < 3) return

      const strength = Math.min(0.22, 0.05 + absDy * 0.0018)
      // Directionally place wake near the scrolling edge / cursor lane
      const ny = dy > 0 ? 0.22 : 0.78
      const nx = hasPtr ? lastPtrX : 0.28 + ((scrollPulseIndex++ % 5) * 0.11)
      injectRipple(nx, ny, 3.8, strength)
    }

    const handleWheel = (e: WheelEvent) => {
      const w = Math.max(1, window.innerWidth)
      const h = Math.max(1, window.innerHeight)
      const nx = Math.max(0, Math.min(1, e.clientX / w))
      const ny = Math.max(0, Math.min(1, 1 - e.clientY / h))
      lastPtrX = nx
      lastPtrY = ny
      hasPtr = true
      const mag = Math.min(0.22, 0.055 + Math.abs(e.deltaY) * 0.0012)
      injectRipple(nx, ny, 3.6, mag)
    }

    const handleResize = () => {
      const w = Math.max(1, window.innerWidth)
      const h = Math.max(1, window.innerHeight)
      renderer.setSize(w, h)
      material.uniforms.uAspect.value = w / h

      const nextRows = Math.max(90, Math.min(180, Math.round(cols * (h / w))))
      if (nextRows !== rows) {
        rows = nextRows
        size = cols * rows
        prev = new Float32Array(size)
        curr = new Float32Array(size)
        texData = new Uint8Array(size * 4)
        initTexData(texData)

        heightTex.dispose()
        heightTex = new THREE.DataTexture(texData, cols, rows, THREE.RGBAFormat)
        heightTex.minFilter = THREE.LinearFilter
        heightTex.magFilter = THREE.LinearFilter
        heightTex.wrapS = THREE.ClampToEdgeWrapping
        heightTex.wrapT = THREE.ClampToEdgeWrapping
        heightTex.needsUpdate = true

        material.uniforms.uHeightMap.value = heightTex
        material.uniforms.uTexel.value.set(1 / cols, 1 / rows)
      }
    }

    const stepSimulation = () => {
      let maxAmp = 0
      const damping = 0.978

      for (let y = 1; y < rows - 1; y++) {
        const rowOffset = y * cols
        for (let x = 1; x < cols - 1; x++) {
          const i = rowOffset + x
          const avg = (curr[i - 1] + curr[i + 1] + curr[i - cols] + curr[i + cols]) * 0.5
          let next = (avg - prev[i]) * damping
          if (next > 1.5) next = 1.5
          else if (next < -1.5) next = -1.5
          prev[i] = next
          const absVal = next < 0 ? -next : next
          if (absVal > maxAmp) maxAmp = absVal
        }
      }

      // Swap buffers so curr holds the newest wave field
      const tmp = prev
      prev = curr
      curr = tmp

      // Pack signed wave [-1.5, 1.5] into normalized RGB [0, 255]
      for (let i = 0; i < size; i++) {
        const norm = Math.max(0, Math.min(255, Math.round((curr[i] * 0.5 + 0.5) * 255)))
        const o = i * 4
        texData[o] = norm
        texData[o + 1] = norm
        texData[o + 2] = norm
      }
      heightTex.needsUpdate = true

      return maxAmp
    }

    const step = (now: number) => {
      if (!isRunning) return

      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      accumulator += dt

      const fixedStep = 1 / 34
      let substeps = 0
      let maxAmp = 0

      while (accumulator >= fixedStep && substeps < 2) {
        maxAmp = stepSimulation()
        accumulator -= fixedStep
        substeps++
      }

      if (substeps === 0) {
        // Still interpolate / render current state cleanly
        for (let i = 0; i < size; i++) {
          const a = curr[i] < 0 ? -curr[i] : curr[i]
          if (a > maxAmp) maxAmp = a
        }
      }

      renderer.render(scene, camera)

      if (maxAmp < 0.0015) {
        calmFrames++
        if (calmFrames > 20) {
          isRunning = false
          rafId = 0
          renderer.clear()
          return
        }
      } else {
        calmFrames = 0
      }

      rafId = requestAnimationFrame(step)
    }

    window.addEventListener("pointerdown", handlePointerDown, { passive: true })
    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    window.addEventListener("touchstart", handleTouchStart, { passive: true })
    window.addEventListener("touchmove", handleTouchMove, { passive: true })
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("wheel", handleWheel, { passive: true })
    window.addEventListener("resize", handleResize)

    return () => {
      isRunning = false
      if (rafId) cancelAnimationFrame(rafId)

      window.removeEventListener("pointerdown", handlePointerDown)
      window.removeEventListener("pointermove", handlePointerMove)
      window.removeEventListener("touchstart", handleTouchStart)
      window.removeEventListener("touchmove", handleTouchMove)
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("wheel", handleWheel)
      window.removeEventListener("resize", handleResize)

      geometry.dispose()
      material.dispose()
      heightTex.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[45] pointer-events-none"
    />
  )
}
