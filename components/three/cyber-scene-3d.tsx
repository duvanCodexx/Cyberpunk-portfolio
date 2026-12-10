"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"

interface SectionWaypoint {
  id: string
  camPos: [number, number, number]
  corePos: [number, number, number]
  coreScale: number
  ringSpread: number
  rotOffset: number
}

const SECTION_WAYPOINTS: SectionWaypoint[] = [
  {
    id: "hero",
    camPos: [0, 0.25, 6.9],
    corePos: [2.65, 0.1, -0.2],
    coreScale: 0.96,
    ringSpread: 1.0,
    rotOffset: 0,
  },
  {
    id: "about",
    camPos: [-0.2, 0.45, 7.2],
    corePos: [-2.85, 0.12, -0.45],
    coreScale: 0.92,
    ringSpread: 1.08,
    rotOffset: 1.4,
  },
  {
    id: "experience",
    camPos: [0.2, 0.35, 7.2],
    corePos: [2.85, 0.1, -0.4],
    coreScale: 0.94,
    ringSpread: 1.12,
    rotOffset: 2.8,
  },
  {
    id: "projects",
    camPos: [-0.3, 0.25, 7.6],
    corePos: [-3.25, 0.05, -0.75],
    coreScale: 0.9,
    ringSpread: 1.18,
    rotOffset: 4.2,
  },
  {
    id: "skills",
    camPos: [0.25, 0.35, 7.4],
    corePos: [3.05, 0.1, -0.55],
    coreScale: 0.92,
    ringSpread: 1.14,
    rotOffset: 5.6,
  },
  {
    id: "contact",
    camPos: [-0.2, 0.25, 7.0],
    corePos: [-2.8, 0.1, -0.3],
    coreScale: 0.94,
    ringSpread: 1.05,
    rotOffset: 7.0,
  },
]

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

function createGlowTexture(): THREE.CanvasTexture {
  const size = 64
  const canvas = document.createElement("canvas")
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext("2d")
  if (ctx) {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    gradient.addColorStop(0, "rgba(255, 255, 255, 1)")
    gradient.addColorStop(0.28, "rgba(255, 255, 255, 0.72)")
    gradient.addColorStop(0.65, "rgba(255, 255, 255, 0.14)")
    gradient.addColorStop(1, "rgba(255, 255, 255, 0)")
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, size, size)
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
}

function createStudioEnvTexture(): THREE.CanvasTexture {
  const width = 256
  const height = 128
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext("2d")

  if (ctx) {
    const base = ctx.createLinearGradient(0, 0, 0, height)
    base.addColorStop(0, "#1a1a2e")
    base.addColorStop(0.5, "#0a0e27")
    base.addColorStop(1, "#1a1a2e")
    ctx.fillStyle = base
    ctx.fillRect(0, 0, width, height)

    const strips = [
      { x: 24, y: 16, w: 68, h: 18, color: "rgba(0, 240, 255, 0.85)" },
      { x: 132, y: 22, w: 74, h: 14, color: "rgba(224, 224, 224, 0.7)" },
      { x: 48, y: 84, w: 72, h: 16, color: "rgba(181, 55, 242, 0.75)" },
      { x: 168, y: 78, w: 64, h: 18, color: "rgba(255, 0, 110, 0.7)" },
    ]

    ctx.filter = "blur(8px)"
    for (const strip of strips) {
      ctx.fillStyle = strip.color
      ctx.fillRect(strip.x, strip.y, strip.w, strip.h)
    }
    ctx.filter = "none"
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.mapping = THREE.EquirectangularReflectionMapping
  texture.colorSpace = THREE.SRGBColorSpace
  texture.needsUpdate = true
  return texture
}

interface ComputedAnchor {
  y: number
  waypoint: SectionWaypoint
}

function sampleSectionPose(anchors: ComputedAnchor[], scrollAnchorY: number): SectionWaypoint {
  if (anchors.length === 0) return SECTION_WAYPOINTS[0]
  if (scrollAnchorY <= anchors[0].y) return anchors[0].waypoint
  if (scrollAnchorY >= anchors[anchors.length - 1].y) return anchors[anchors.length - 1].waypoint

  for (let i = 0; i < anchors.length - 1; i++) {
    const curr = anchors[i]
    const next = anchors[i + 1]
    if (scrollAnchorY >= curr.y && scrollAnchorY <= next.y) {
      const span = next.y - curr.y || 1
      const rawT = (scrollAnchorY - curr.y) / span
      const smooth = rawT * rawT * (3 - 2 * rawT)
      return {
        id: curr.waypoint.id,
        camPos: [
          lerp(curr.waypoint.camPos[0], next.waypoint.camPos[0], smooth),
          lerp(curr.waypoint.camPos[1], next.waypoint.camPos[1], smooth),
          lerp(curr.waypoint.camPos[2], next.waypoint.camPos[2], smooth),
        ],
        corePos: [
          lerp(curr.waypoint.corePos[0], next.waypoint.corePos[0], smooth),
          lerp(curr.waypoint.corePos[1], next.waypoint.corePos[1], smooth),
          lerp(curr.waypoint.corePos[2], next.waypoint.corePos[2], smooth),
        ],
        coreScale: lerp(curr.waypoint.coreScale, next.waypoint.coreScale, smooth),
        ringSpread: lerp(curr.waypoint.ringSpread, next.waypoint.ringSpread, smooth),
        rotOffset: lerp(curr.waypoint.rotOffset, next.waypoint.rotOffset, smooth),
      }
    }
  }

  return anchors[anchors.length - 1].waypoint
}

export function CyberScene3D() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [webglUnavailable, setWebglUnavailable] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      })
    } catch {
      setWebglUnavailable(true)
      return
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    renderer.setPixelRatio(dpr)
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x0a0e27, 1)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.1
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x0a0e27, 0.036)

    // Procedural Studio Environment Map for authentic 3D glass refraction & specular reflections
    const equirectTex = createStudioEnvTexture()
    const pmremGenerator = new THREE.PMREMGenerator(renderer)
    pmremGenerator.compileEquirectangularShader()
    const envRT = pmremGenerator.fromEquirectangular(equirectTex)
    scene.environment = envRT.texture

    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 120)
    camera.position.set(0, 0.25, 6.9)

    // Lighting strictly using existing cyberpunk neon palette
    const ambient = new THREE.AmbientLight(0x1a1a2e, 1.8)
    scene.add(ambient)

    const cyanLight = new THREE.PointLight(0x00f0ff, 26, 36)
    cyanLight.position.set(4.5, 3.2, 4.5)
    scene.add(cyanLight)

    const magentaLight = new THREE.PointLight(0xff006e, 22, 36)
    magentaLight.position.set(-4.5, -2.5, 3.5)
    scene.add(magentaLight)

    const purpleLight = new THREE.PointLight(0xb537f2, 18, 32)
    purpleLight.position.set(0, 4.2, -3.5)
    scene.add(purpleLight)

    const geometries: THREE.BufferGeometry[] = []
    const materials: THREE.Material[] = []
    const textures: THREE.Texture[] = [equirectTex]

    // Central Sculptural Physical 3D Glass Core Group
    const coreGroup = new THREE.Group()
    scene.add(coreGroup)

    const knotGeo = new THREE.TorusKnotGeometry(1.15, 0.3, 150, 28)
    geometries.push(knotGeo)

    const knotGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x1a1a2e,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.14,
      metalness: 0.12,
      roughness: 0.12,
      transmission: 0.72,
      thickness: 1.5,
      ior: 1.45,
      iridescence: 0.85,
      iridescenceIOR: 1.35,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      attenuationColor: new THREE.Color(0x00f0ff),
      attenuationDistance: 2.2,
      transparent: true,
    })
    materials.push(knotGlassMat)
    const knotMesh = new THREE.Mesh(knotGeo, knotGlassMat)
    coreGroup.add(knotMesh)

    const knotWireMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    })
    materials.push(knotWireMat)
    const knotWireMesh = new THREE.Mesh(knotGeo, knotWireMat)
    knotWireMesh.scale.setScalar(1.018)
    coreGroup.add(knotWireMesh)

    // Outer Geodesic Cage
    const cageGeo = new THREE.IcosahedronGeometry(2.22, 1)
    geometries.push(cageGeo)
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0xb537f2,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    })
    materials.push(cageMat)
    const cageMesh = new THREE.Mesh(cageGeo, cageMat)
    coreGroup.add(cageMesh)

    // 3 Cohesive Orbital Rings + Satellites
    const ringConfigs = [
      {
        radius: 2.55,
        tube: 0.017,
        color: 0x00f0ff,
        satColor: 0x00f0ff,
        tilt: [0.45, 0.2, 0.1] as [number, number, number],
        speed: 0.34,
      },
      {
        radius: 2.95,
        tube: 0.016,
        color: 0xff006e,
        satColor: 0xff006e,
        tilt: [-0.55, 0.65, 0.3] as [number, number, number],
        speed: -0.25,
      },
      {
        radius: 3.35,
        tube: 0.015,
        color: 0xb537f2,
        satColor: 0xffbe0b,
        tilt: [0.9, -0.35, -0.4] as [number, number, number],
        speed: 0.2,
      },
    ]

    const rings: { group: THREE.Group; speed: number }[] = []
    const satGeo = new THREE.SphereGeometry(0.09, 16, 16)
    geometries.push(satGeo)

    for (const cfg of ringConfigs) {
      const ringGroup = new THREE.Group()
      ringGroup.rotation.set(cfg.tilt[0], cfg.tilt[1], cfg.tilt[2])

      const ringGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, 96)
      geometries.push(ringGeo)
      const ringMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.45,
      })
      materials.push(ringMat)
      const ringMesh = new THREE.Mesh(ringGeo, ringMat)
      ringGroup.add(ringMesh)

      const satMat = new THREE.MeshBasicMaterial({ color: cfg.satColor })
      materials.push(satMat)
      const satMesh = new THREE.Mesh(satGeo, satMat)
      satMesh.position.set(cfg.radius, 0, 0)
      ringGroup.add(satMesh)

      coreGroup.add(ringGroup)
      rings.push({ group: ringGroup, speed: cfg.speed })
    }

    // 6 Floating 3D Frosted Glass Prisms & Slates
    const prismOctGeo = new THREE.OctahedronGeometry(0.28, 0)
    const prismOctEdges = new THREE.EdgesGeometry(prismOctGeo)
    const prismSlateGeo = new THREE.BoxGeometry(0.42, 0.56, 0.06)
    const prismSlateEdges = new THREE.EdgesGeometry(prismSlateGeo)
    geometries.push(prismOctGeo, prismOctEdges, prismSlateGeo, prismSlateEdges)

    const prismGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x1a1a2e,
      emissive: 0xb537f2,
      emissiveIntensity: 0.1,
      roughness: 0.1,
      metalness: 0.08,
      transmission: 0.68,
      thickness: 0.6,
      ior: 1.48,
      iridescence: 0.65,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      transparent: true,
    })
    materials.push(prismGlassMat)

    const shardColors = [0x00f0ff, 0xff006e, 0xb537f2, 0x00f0ff, 0xb537f2, 0xff006e]
    const prismShards: {
      group: THREE.Group
      baseAngle: number
      radius: number
      yOffset: number
      orbitSpeed: number
      bobSpeed: number
    }[] = []

    for (let i = 0; i < 6; i++) {
      const shardGroup = new THREE.Group()
      const isOct = i % 2 === 0
      const mesh = new THREE.Mesh(isOct ? prismOctGeo : prismSlateGeo, prismGlassMat)
      shardGroup.add(mesh)

      const edgeMat = new THREE.LineBasicMaterial({
        color: shardColors[i],
        transparent: true,
        opacity: 0.72,
      })
      materials.push(edgeMat)
      const edges = new THREE.LineSegments(isOct ? prismOctEdges : prismSlateEdges, edgeMat)
      shardGroup.add(edges)

      coreGroup.add(shardGroup)
      prismShards.push({
        group: shardGroup,
        baseAngle: (i / 6) * Math.PI * 2,
        radius: 2.35 + (i % 3) * 0.42,
        yOffset: ((i % 3) - 1) * 0.85,
        orbitSpeed: (i % 2 === 0 ? 1 : -1) * (0.22 + (i % 3) * 0.06),
        bobSpeed: 0.8 + i * 0.15,
      })
    }

    // Volumetric Particle Nebula
    const particleCount = 1600
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const palette = [
      new THREE.Color(0x00f0ff),
      new THREE.Color(0xff006e),
      new THREE.Color(0xb537f2),
      new THREE.Color(0xffbe0b),
    ]

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      const radius = 4.6 + Math.random() * 20
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i3 + 1] = (Math.random() - 0.5) * 18
      positions[i3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 3

      const r = Math.random()
      const c = r < 0.45 ? palette[0] : r < 0.72 ? palette[2] : r < 0.9 ? palette[1] : palette[3]
      colors[i3] = c.r
      colors[i3 + 1] = c.g
      colors[i3 + 2] = c.b
    }

    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3))
    geometries.push(particleGeo)

    const glowTex = createGlowTexture()
    textures.push(glowTex)

    const particleMat = new THREE.PointsMaterial({
      size: 0.16,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    materials.push(particleMat)

    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Perspective Undulating Cyber Horizon Grid
    const gridGeo = new THREE.PlaneGeometry(70, 70, 42, 42)
    gridGeo.rotateX(-Math.PI / 2)
    geometries.push(gridGeo)

    const gridPositions = gridGeo.attributes.position as THREE.BufferAttribute
    const gridBaseY = new Float32Array(gridPositions.count)
    for (let i = 0; i < gridPositions.count; i++) {
      gridBaseY[i] = gridPositions.getY(i)
    }

    const gridMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.13,
    })
    materials.push(gridMat)

    const gridMesh = new THREE.Mesh(gridGeo, gridMat)
    gridMesh.position.set(0, -3.9, -6)
    scene.add(gridMesh)

    // DOM Section Anchors + Frame-Rate-Independent Fluid Spring & Scroll Velocity State
    let anchors: ComputedAnchor[] = []
    let targetMouseX = 0
    let targetMouseY = 0
    let currentMouseX = 0
    let currentMouseY = 0
    let lastScrollY = window.scrollY
    let scrollVelocity = 0
    let rippleShimmer = 0

    let liveCorePos = [...SECTION_WAYPOINTS[0].corePos] as [number, number, number]
    let liveCamPos = [...SECTION_WAYPOINTS[0].camPos] as [number, number, number]
    let liveScale = SECTION_WAYPOINTS[0].coreScale
    let liveSpread = SECTION_WAYPOINTS[0].ringSpread
    let liveRotOffset = SECTION_WAYPOINTS[0].rotOffset

    const computeAnchors = () => {
      const nextAnchors: ComputedAnchor[] = []
      for (const wp of SECTION_WAYPOINTS) {
        const el = document.getElementById(wp.id)
        if (el) {
          const rect = el.getBoundingClientRect()
          nextAnchors.push({
            y: rect.top + window.scrollY,
            waypoint: wp,
          })
        }
      }
      anchors = nextAnchors
    }

    const handleScroll = () => {
      const currY = window.scrollY
      const dy = currY - lastScrollY
      lastScrollY = currY
      scrollVelocity = Math.max(-1.6, Math.min(1.6, scrollVelocity + dy * 0.0035))
    }

    const handlePointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1
      targetMouseY = -((e.clientY / window.innerHeight) * 2 - 1)
    }

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
      computeAnchors()
    }

    const handleRipplePulse = (e: Event) => {
      const detail = (e as CustomEvent<{ intensity?: number }>).detail
      const intensity = detail?.intensity ?? 1
      rippleShimmer = Math.min(1, rippleShimmer + 0.85 * intensity)
      scrollVelocity = Math.max(-1.6, Math.min(1.6, scrollVelocity + 0.12 * intensity))
    }

    computeAnchors()
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    window.addEventListener("resize", handleResize)
    window.addEventListener("liquid-ripple-pulse", handleRipplePulse)

    const resizeObserver = new ResizeObserver(() => {
      computeAnchors()
    })
    resizeObserver.observe(document.body)

    const clock = new THREE.Clock()
    let elapsed = 0
    let rafId = 0

    const renderFrame = () => {
      const delta = Math.min(clock.getDelta(), 0.05)
      elapsed += delta

      const smoothFactor = 1 - Math.exp(-5.5 * delta)
      const pointerSmooth = 1 - Math.exp(-4.5 * delta)
      scrollVelocity *= Math.exp(-6.0 * delta)
      rippleShimmer *= Math.exp(-4.2 * delta)
      knotGlassMat.emissiveIntensity = 0.14 + rippleShimmer * 0.2

      const isDesktop = window.innerWidth >= 1024

      currentMouseX = lerp(currentMouseX, targetMouseX, pointerSmooth)
      currentMouseY = lerp(currentMouseY, targetMouseY, pointerSmooth)

      const scrollAnchorY = window.scrollY + window.innerHeight * 0.38
      const targetPose = sampleSectionPose(anchors, scrollAnchorY)

      const targetCorePos: [number, number, number] = isDesktop
        ? targetPose.corePos
        : [0, 0.15, -2.4]
      const targetCoreScale = isDesktop ? targetPose.coreScale : 0.66
      const targetCamPos: [number, number, number] = isDesktop
        ? targetPose.camPos
        : [0, 0.25, 7.6]

      liveCorePos[0] = lerp(liveCorePos[0], targetCorePos[0], smoothFactor)
      liveCorePos[1] = lerp(liveCorePos[1], targetCorePos[1], smoothFactor)
      liveCorePos[2] = lerp(liveCorePos[2], targetCorePos[2], smoothFactor)

      liveCamPos[0] = lerp(liveCamPos[0], targetCamPos[0], smoothFactor)
      liveCamPos[1] = lerp(liveCamPos[1], targetCamPos[1], smoothFactor)
      liveCamPos[2] = lerp(liveCamPos[2], targetCamPos[2], smoothFactor)

      liveScale = lerp(liveScale, targetCoreScale, smoothFactor)
      liveSpread = lerp(liveSpread, targetPose.ringSpread + Math.abs(scrollVelocity) * 0.08, smoothFactor)
      liveRotOffset = lerp(liveRotOffset, targetPose.rotOffset, smoothFactor)

      camera.position.set(
        liveCamPos[0] + currentMouseX * 0.36,
        liveCamPos[1] + currentMouseY * 0.24,
        liveCamPos[2],
      )
      camera.lookAt(liveCorePos[0] * 0.12, 0, -0.5)

      coreGroup.position.set(liveCorePos[0], liveCorePos[1], liveCorePos[2])
      coreGroup.scale.setScalar(liveScale)

      const motionFactor = reducedMotion ? 0.15 : 1
      coreGroup.rotation.y =
        elapsed * 0.18 * motionFactor + liveRotOffset + currentMouseX * 0.24 + scrollVelocity * 0.18
      coreGroup.rotation.x =
        Math.sin(elapsed * 0.26) * 0.12 * motionFactor + currentMouseY * 0.16 + scrollVelocity * 0.25
      coreGroup.rotation.z = scrollVelocity * 0.14

      knotMesh.rotation.z = elapsed * 0.12 * motionFactor
      knotWireMesh.rotation.z = elapsed * 0.12 * motionFactor
      cageMesh.rotation.y = -elapsed * 0.14 * motionFactor
      cageMesh.rotation.z = elapsed * 0.09 * motionFactor

      for (const ring of rings) {
        ring.group.rotation.z += ring.speed * delta * 0.55 * motionFactor
        ring.group.position.set(0, 0, 0)
        ring.group.scale.setScalar(liveSpread)
      }

      // Orbiting 3D glass prism shards reacting to scroll velocity & mouse
      const shardDrift = 1 + Math.abs(scrollVelocity) * 0.14
      for (const shard of prismShards) {
        const angle = shard.baseAngle + elapsed * shard.orbitSpeed * motionFactor + liveRotOffset * 0.25
        const r = shard.radius * shardDrift
        shard.group.position.set(
          Math.cos(angle) * r,
          shard.yOffset + Math.sin(elapsed * shard.bobSpeed + shard.baseAngle) * 0.22,
          Math.sin(angle) * r * 0.72,
        )
        shard.group.rotation.x = elapsed * 0.38 * motionFactor + currentMouseY * 0.4 + scrollVelocity * 0.4
        shard.group.rotation.y = elapsed * 0.46 * motionFactor + currentMouseX * 0.4
      }

      // Dynamic light tracking the Glass Core across Left <-> Right stages
      cyanLight.position.set(liveCorePos[0] + 2.4, 2.8, 3.6)
      magentaLight.position.set(liveCorePos[0] - 2.4, -2.2, 3.2)

      particles.rotation.y = elapsed * 0.024 * motionFactor + liveRotOffset * 0.14
      particles.rotation.x = currentMouseY * 0.05

      if (!reducedMotion) {
        for (let i = 0; i < gridPositions.count; i++) {
          const x = gridPositions.getX(i)
          const z = gridPositions.getZ(i)
          const wave = Math.sin(x * 0.18 + elapsed * 0.85) * Math.cos(z * 0.18 + elapsed * 0.7) * 0.45
          gridPositions.setY(i, gridBaseY[i] + wave)
        }
        gridPositions.needsUpdate = true
      }

      renderer.render(scene, camera)

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame)
      }
    }

    renderFrame()

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("pointermove", handlePointerMove)
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("liquid-ripple-pulse", handleRipplePulse)

      geometries.forEach((g) => g.dispose())
      materials.forEach((m) => m.dispose())
      textures.forEach((t) => t.dispose())
      envRT.dispose()
      pmremGenerator.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  if (webglUnavailable) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 75% 32%, rgba(0, 240, 255, 0.16), transparent 45%), radial-gradient(circle at 25% 68%, rgba(255, 0, 110, 0.14), transparent 45%), #0a0e27",
        }}
      />
    )
  }

  return <div ref={containerRef} aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none" />
}
