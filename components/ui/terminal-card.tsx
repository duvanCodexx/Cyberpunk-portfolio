"use client"

import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface TerminalCardProps {
  title?: string
  children: ReactNode
  className?: string
}

export function TerminalCard({ title, children, className }: TerminalCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl glass-panel overflow-hidden",
        "border border-[#00f0ff]/25 shadow-[0_20px_50px_rgba(10,14,39,0.7),0_0_24px_rgba(0,240,255,0.08)]",
        className,
      )}
    >
      {/* Terminal header */}
      <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-[#0a0e27]/70 border-b border-[#00f0ff]/15">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff006e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffbe0b]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#00f0ff]" />
          </div>
          {title && <span className="font-mono text-xs text-[#a0a0a0] ml-2">{title}</span>}
        </div>
        <span className="font-mono text-[10px] text-[#00f0ff]/70 tracking-widest">SYS.OK</span>
      </div>
      {/* Terminal content */}
      <div className="p-5 font-mono text-sm">{children}</div>
    </div>
  )
}
