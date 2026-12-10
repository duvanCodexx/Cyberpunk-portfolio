"use client"

import { cn } from "@/lib/utils"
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
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay)
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [delay])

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
          className={cn("h-full rounded-full transition-all duration-1000 ease-out")}
          style={{
            width: isVisible ? `${level}%` : "0%",
            background: `linear-gradient(90deg, ${accentColor}, #b537f2)`,
            boxShadow: `0 0 12px ${accentColor}88`,
          }}
        />
      </div>
    </div>
  )
}
