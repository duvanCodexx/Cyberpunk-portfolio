"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: "up" | "depth" | "left" | "right"
}

export function ScrollReveal({ children, className, delay = 0, direction = "up" }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const hiddenStyle: React.CSSProperties = {
    opacity: 0,
    filter: direction === "depth" ? "blur(5px)" : "blur(3px)",
    transform:
      direction === "depth"
        ? "perspective(1100px) rotateX(6deg) translateY(24px) scale(0.96)"
        : direction === "left"
          ? "perspective(1100px) translateX(-28px) scale(0.98)"
          : direction === "right"
            ? "perspective(1100px) translateX(28px) scale(0.98)"
            : "perspective(1100px) translateY(24px) scale(0.97)",
  }

  const visibleStyle: React.CSSProperties = {
    opacity: 1,
    filter: "blur(0px)",
    transform: "perspective(1100px) rotateX(0deg) translateX(0px) translateY(0px) scale(1)",
  }

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
        ...(visible ? visibleStyle : hiddenStyle),
      }}
      className={cn("transition-all duration-[850ms] will-change-transform", className)}
    >
      {children}
    </div>
  )
}
