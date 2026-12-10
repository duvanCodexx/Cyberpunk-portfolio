"use client"

import { useEffect, useState, useRef } from "react"

interface SkillBarProps {
  name: string
  level: number
  icon?: string
  delay?: number
  accentColor?: string
}

export function SkillBar({ name, level, icon, delay = 0, accentColor = "#00f0ff" }: SkillBarProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="font-mono text-sm text-[#e0e0e0] flex items-center gap-2">
          {icon && <span>{icon}</span>}
          {name}
        </span>
        <span className="font-mono text-xs" style={{ color: accentColor }}>
          {level}%
        </span>
      </div>
      <div className="h-2 bg-[#0a0e27]/90 rounded-full overflow-hidden border border-[#2a2a4e]">
        <div
          className="h-full rounded-full origin-left transition-transform duration-500 will-change-transform"
          style={{
            width: `${level}%`,
            transform: isVisible ? "scaleX(1)" : "scaleX(0)",
            transitionDelay: `${delay}ms`,
            transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
            background: `linear-gradient(90deg, ${accentColor}, #b537f2)`,
            boxShadow: `0 0 12px ${accentColor}88`,
          }}
        />
      </div>
    </div>
  )
}
