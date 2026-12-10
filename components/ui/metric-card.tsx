"use client"

import { cn } from "@/lib/utils"
import { useEffect, useRef, useState } from "react"

interface MetricCardProps {
  label: string
  value: number
  unit: string
  color: "cyan" | "magenta" | "yellow" | "purple"
  delay?: number
}

export function MetricCard({ label, value, unit, color, delay = 0 }: MetricCardProps) {
  const [displayValue, setDisplayValue] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const colorStyles = {
    cyan: {
      text: "text-[#00f0ff]",
      bg: "bg-[#00f0ff]",
      border: "border-[#00f0ff]/30",
      shadow: "shadow-[0_0_20px_rgba(0,240,255,0.16)]",
    },
    magenta: {
      text: "text-[#ff006e]",
      bg: "bg-[#ff006e]",
      border: "border-[#ff006e]/30",
      shadow: "shadow-[0_0_20px_rgba(255,0,110,0.16)]",
    },
    yellow: {
      text: "text-[#ffbe0b]",
      bg: "bg-[#ffbe0b]",
      border: "border-[#ffbe0b]/30",
      shadow: "shadow-[0_0_20px_rgba(255,190,11,0.16)]",
    },
    purple: {
      text: "text-[#b537f2]",
      bg: "bg-[#b537f2]",
      border: "border-[#b537f2]/30",
      shadow: "shadow-[0_0_20px_rgba(181,55,242,0.16)]",
    },
  }

  useEffect(() => {
    const el = cardRef.current
    if (!el) return

    let timeoutId: ReturnType<typeof setTimeout> | undefined
    let intervalId: ReturnType<typeof setInterval> | undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()

        timeoutId = setTimeout(() => {
          setIsVisible(true)
          const duration = 1200
          const steps = 40
          const increment = value / steps
          let current = 0

          intervalId = setInterval(() => {
            current += increment
            if (current >= value) {
              setDisplayValue(value)
              if (intervalId) clearInterval(intervalId)
            } else {
              setDisplayValue(Math.floor(current))
            }
          }, duration / steps)
        }, delay)
      },
      { threshold: 0.2 },
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
      if (timeoutId) clearTimeout(timeoutId)
      if (intervalId) clearInterval(intervalId)
    }
  }, [value, delay])

  return (
    <div
      ref={cardRef}
      className={cn(
        "relative p-4 rounded-xl glass-panel transition-all duration-500 hover:-translate-y-1",
        colorStyles[color].border,
        colorStyles[color].shadow,
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
      )}
    >
      <div className="text-[11px] text-[#a0a0a0] font-mono uppercase tracking-wider mb-2">{label}</div>
      <div className={cn("text-3xl font-bold font-display", colorStyles[color].text)}>
        {displayValue}
        <span className="text-base font-mono ml-1">{unit}</span>
      </div>
      {unit === "%" && (
        <div className="mt-3 h-1.5 bg-[#0a0e27]/90 rounded-full overflow-hidden border border-[#2a2a4e]/80">
          <div
            className={cn("h-full rounded-full transition-all duration-1000", colorStyles[color].bg)}
            style={{ width: isVisible ? `${value}%` : "0%" }}
          />
        </div>
      )}
    </div>
  )
}
