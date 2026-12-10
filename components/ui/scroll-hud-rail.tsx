"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const SECTIONS = [
  { id: "hero", label: "00 // CORE" },
  { id: "about", label: "01 // PROFILE" },
  { id: "experience", label: "02 // TIMELINE" },
  { id: "projects", label: "03 // REPOS" },
  { id: "skills", label: "04 // STACK" },
  { id: "contact", label: "05 // LINK" },
]

export function ScrollHudRail() {
  const [progress, setProgress] = useState(0)
  const [activeId, setActiveId] = useState("hero")

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll))
      setProgress(Math.round(ratio * 100))

      for (const sec of [...SECTIONS].reverse()) {
        const el = document.getElementById(sec.id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) {
          setActiveId(sec.id)
          break
        }
      }
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <aside
      aria-label="Indicador de progreso 3D"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3 pointer-events-auto"
    >
      <div className="px-2 py-1 rounded-full glass-dock font-mono text-[10px] tracking-widest text-[#00f0ff]">
        {String(progress).padStart(2, "0")}%
      </div>

      <div className="relative flex flex-col items-end gap-2.5 py-2 pr-1">
        {/* Vertical progress track */}
        <div className="absolute right-[7px] top-2 bottom-2 w-[2px] rounded-full bg-[#2a2a4e]/70 overflow-hidden">
          <div
            className="w-full rounded-full transition-all duration-150"
            style={{
              height: `${progress}%`,
              background: "linear-gradient(180deg, #00f0ff 0%, #b537f2 55%, #ff006e 100%)",
            }}
          />
        </div>

        {SECTIONS.map((sec) => {
          const isActive = activeId === sec.id
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => document.getElementById(sec.id)?.scrollIntoView({ behavior: "smooth" })}
              className="group relative flex items-center gap-2.5 py-0.5 focus:outline-none"
              aria-label={`Ir a ${sec.label}`}
            >
              <span
                className={cn(
                  "px-2 py-0.5 rounded-full font-mono text-[10px] tracking-wider transition-all duration-200",
                  "bg-[#0a0e27]/90 border border-[#00f0ff]/25 text-[#e0e0e0]",
                  isActive
                    ? "opacity-100 translate-x-0 text-[#00f0ff] border-[#00f0ff]/60"
                    : "opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0",
                )}
              >
                {sec.label}
              </span>
              <span
                className={cn(
                  "relative z-10 block rounded-full transition-all duration-300 border",
                  isActive
                    ? "w-3.5 h-3.5 bg-[#00f0ff] border-[#00f0ff] shadow-[0_0_12px_#00f0ff]"
                    : "w-2.5 h-2.5 bg-[#1a1a2e] border-[#2a2a4e] group-hover:border-[#00f0ff]",
                )}
              />
            </button>
          )
        })}
      </div>
    </aside>
  )
}
