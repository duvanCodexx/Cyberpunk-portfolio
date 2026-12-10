"use client"

import type React from "react"
import { useRef, useState } from "react"
import { cn } from "@/lib/utils"
import type { ProjectAccent } from "@/data/projects"

interface PerspectiveCard3DProps {
  children: React.ReactNode
  className?: string
  accent?: ProjectAccent
  maxTilt?: number
  onClick?: () => void
}

const ACCENT_RGBA: Record<ProjectAccent, string> = {
  cyan: "rgba(0, 240, 255, 0.16)",
  magenta: "rgba(255, 0, 110, 0.16)",
  purple: "rgba(181, 55, 242, 0.18)",
  yellow: "rgba(255, 190, 11, 0.15)",
}

export function PerspectiveCard3D({
  children,
  className,
  accent = "cyan",
  maxTilt = 7,
  onClick,
}: PerspectiveCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState("perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)")
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, angle: 125, active: false })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }

    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height

    const rotateY = (px - 0.5) * 2 * maxTilt
    const rotateX = -(py - 0.5) * 2 * maxTilt
    const angle = Math.round(Math.atan2(py - 0.5, px - 0.5) * (180 / Math.PI) + 135)

    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015,1.015,1.015)`,
    )
    setSpotlight({ x: px * 100, y: py * 100, angle, active: true })
  }

  const handleMouseLeave = () => {
    setTransform("perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)")
    setSpotlight((prev) => ({ ...prev, active: false }))
  }

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transformStyle: "preserve-3d",
        transition: spotlight.active
          ? "transform 120ms ease-out"
          : "transform 420ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      className={cn(
        "relative will-change-transform glass-3d-rim",
        onClick && "cursor-pointer",
        className,
      )}
    >
      {/* Dynamic cursor neon under-glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, ${ACCENT_RGBA[accent]}, transparent 65%)`,
        }}
      />
      {/* 3D Glass Specular Reflection Glare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
        style={{
          opacity: spotlight.active ? 0.9 : 0.28,
          background: `linear-gradient(${spotlight.angle}deg, rgba(224,224,224,0.16) 0%, rgba(0,240,255,0.06) 35%, transparent 65%)`,
        }}
      />
      {children}
    </div>
  )
}
