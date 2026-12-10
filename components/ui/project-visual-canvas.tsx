"use client"

import type { ProjectAccent, ProjectSlug } from "@/data/projects"
import { cn } from "@/lib/utils"

interface ProjectVisualCanvasProps {
  slug: ProjectSlug
  accent: ProjectAccent
  tall?: boolean
}

const ACCENT_HEX: Record<ProjectAccent, string> = {
  cyan: "#00f0ff",
  magenta: "#ff006e",
  purple: "#b537f2",
  yellow: "#ffbe0b",
}

export function ProjectVisualCanvas({ slug, accent, tall = false }: ProjectVisualCanvasProps) {
  const color = ACCENT_HEX[accent]

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-[#0a0e27] select-none",
        tall ? "h-56 sm:h-64" : "h-44 sm:h-48",
      )}
    >
      {/* Ambient Radial Aura */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60 transition-transform duration-700 group-hover:scale-110"
        style={{
          background: `radial-gradient(circle at 25% 20%, ${color}26, transparent 55%), radial-gradient(circle at 80% 80%, #b537f224, transparent 55%)`,
        }}
      />

      {/* Subtle Isometric Grid Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(to right, ${color}22 1px, transparent 1px), linear-gradient(to bottom, ${color}22 1px, transparent 1px)`,
          backgroundSize: "26px 26px",
        }}
      />

      {/* Bespoke Holographic Schematic per Project */}
      <div className="relative z-10 w-full h-full flex items-center justify-center p-4">
        {slug === "graphmap" && (
          <svg viewBox="0 0 360 170" className="w-full h-full max-w-[340px]">
            <g stroke="#00f0ff" strokeOpacity="0.45" strokeWidth="1.2">
              <line x1="80" y1="88" x2="178" y2="52" />
              <line x1="80" y1="88" x2="165" y2="128" />
              <line x1="178" y1="52" x2="278" y2="78" />
              <line x1="165" y1="128" x2="278" y2="78" />
              <line x1="178" y1="52" x2="165" y2="128" stroke="#b537f2" strokeOpacity="0.55" />
              <line x1="42" y1="45" x2="80" y2="88" strokeDasharray="3 3" />
              <line x1="278" y1="78" x2="322" y2="42" strokeDasharray="3 3" />
            </g>
            {[
              { x: 42, y: 45, r: 5, c: "#b537f2" },
              { x: 80, y: 88, r: 10, c: "#00f0ff" },
              { x: 178, y: 52, r: 12, c: "#00f0ff" },
              { x: 165, y: 128, r: 8, c: "#ff006e" },
              { x: 278, y: 78, r: 11, c: "#b537f2" },
              { x: 322, y: 42, r: 5, c: "#ffbe0b" },
            ].map((node, idx) => (
              <g key={idx}>
                <circle cx={node.x} cy={node.y} r={node.r + 6} fill={node.c} fillOpacity="0.12" />
                <circle cx={node.x} cy={node.y} r={node.r} fill="#1a1a2e" stroke={node.c} strokeWidth="2" />
                <circle cx={node.x} cy={node.y} r={2.5} fill={node.c} />
              </g>
            ))}
            <rect x="14" y="136" width="142" height="22" rx="6" fill="#1a1a2e" fillOpacity="0.9" stroke="#00f0ff" strokeOpacity="0.45" />
            <text x="24" y="151" fill="#00f0ff" fontSize="9.5" fontFamily="monospace">
              MCP // JSON-RPC 2.0
            </text>
          </svg>
        )}

        {slug === "smartfinance" && (
          <svg viewBox="0 0 360 170" className="w-full h-full max-w-[340px]">
            {/* 3D Isometric Financial Bars */}
            {[
              { x: 64, h: 48, c: "#b537f2" },
              { x: 108, h: 74, c: "#00f0ff" },
              { x: 152, h: 58, c: "#ff006e" },
              { x: 196, h: 94, c: "#00f0ff" },
              { x: 240, h: 110, c: "#ff006e" },
            ].map((bar, idx) => {
              const y = 138 - bar.h
              return (
                <g key={idx}>
                  <rect x={bar.x} y={y} width="24" height={bar.h} rx="4" fill={bar.c} fillOpacity="0.22" stroke={bar.c} strokeWidth="1.4" />
                  <polygon points={`${bar.x},${y} ${bar.x + 10},${y - 8} ${bar.x + 34},${y - 8} ${bar.x + 24},${y}`} fill={bar.c} fillOpacity="0.45" />
                </g>
              )
            })}
            <polyline
              points="56,112 118,86 164,96 208,58 260,34 308,42"
              fill="none"
              stroke="#ffbe0b"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="260" cy="34" r="4.5" fill="#ffbe0b" />
            <rect x="16" y="16" width="144" height="22" rx="6" fill="#1a1a2e" fillOpacity="0.9" stroke="#ff006e" strokeOpacity="0.45" />
            <text x="26" y="31" fill="#ff006e" fontSize="9.5" fontFamily="monospace">
              HEXAGONAL + THREE.JS
            </text>
          </svg>
        )}

        {slug === "streamvault" && (
          <div className="w-full max-w-[320px] flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="px-3 py-2 rounded-lg bg-[#1a1a2e]/90 border border-[#00f0ff]/40 font-mono text-[10px] text-[#00f0ff]">
                PG / MySQL
              </div>
              <div className="relative flex-1 h-1.5 rounded-full bg-[#2a2a4e] overflow-hidden">
                <div className="absolute top-0 left-0 h-full w-8 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#b537f2] animate-packet-flow" />
              </div>
              <div className="px-2.5 py-2 rounded-lg bg-[#1a1a2e]/90 border border-[#b537f2]/50 font-mono text-[10px] text-[#b537f2]">
                GZIP
              </div>
              <div className="relative flex-1 h-1.5 rounded-full bg-[#2a2a4e] overflow-hidden">
                <div
                  className="absolute top-0 left-0 h-full w-8 rounded-full bg-gradient-to-r from-[#b537f2] to-[#ff006e] animate-packet-flow"
                  style={{ animationDelay: "0.7s" }}
                />
              </div>
              <div className="px-3 py-2 rounded-lg bg-[#1a1a2e]/90 border border-[#ffbe0b]/40 font-mono text-[10px] text-[#ffbe0b]">
                GDRIVE
              </div>
            </div>
            <div className="flex items-center justify-between px-3 py-1.5 rounded-md bg-[#1a1a2e]/80 border border-[#b537f2]/30 font-mono text-[10px] text-[#a0a0a0]">
              <span className="text-[#00f0ff]">0 MB VPS DISK</span>
              <span>SHA-256 • DDL • SANDBOX</span>
            </div>
          </div>
        )}

        {slug === "seoul-ascii" && (
          <div className="w-full max-w-[320px] rounded-lg bg-[#1a1a2e]/80 border border-[#00f0ff]/30 p-3 font-mono text-[10px] leading-tight text-[#00f0ff] shadow-[inset_0_0_20px_rgba(0,240,255,0.08)]">
            <div className="flex justify-between text-[#a0a0a0] mb-1.5">
              <span>WSS // 60Hz</span>
              <span className="text-[#ff006e]">QUARANTINE.IO</span>
            </div>
            <pre className="text-[10px] leading-[1.25] overflow-hidden text-center">
              {`   /\\_/\\    [###]   +---+\n  ( o.o )  --<@>--  | P2|\n   > ^ <    [###]   +---+\n  ======= SEOUL ISO =======`}
            </pre>
          </div>
        )}

        {slug === "video-factory" && (
          <div className="w-full max-w-[320px] flex items-center justify-center gap-3">
            {[
              { tag: "9:16", sub: "OMNI 1.1", border: "#ffbe0b" },
              { tag: "FQAS", sub: "VBENCH", border: "#00f0ff" },
              { tag: "XFADE", sub: "FFMPEG", border: "#ff006e" },
            ].map((frame) => (
              <div
                key={frame.tag}
                className="w-16 h-24 rounded-lg bg-[#1a1a2e]/90 border flex flex-col items-center justify-between p-2 font-mono"
                style={{ borderColor: `${frame.border}66` }}
              >
                <span className="text-[9px]" style={{ color: frame.border }}>
                  {frame.tag}
                </span>
                <div className="w-8 h-8 rounded-full border border-dashed flex items-center justify-center" style={{ borderColor: frame.border }}>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: frame.border }} />
                </div>
                <span className="text-[8px] text-[#a0a0a0]">{frame.sub}</span>
              </div>
            ))}
          </div>
        )}

        {slug === "autopublisher" && (
          <div className="w-full max-w-[320px] flex items-center justify-between gap-2 font-mono text-[10px]">
            <div className="px-3 py-3 rounded-xl bg-[#1a1a2e]/95 border border-[#ff006e]/50 text-[#ff006e] shadow-[0_0_20px_rgba(255,0,110,0.18)]">
              PYTHON HUB
            </div>
            <div className="flex-1 flex flex-col gap-2">
              {[
                { name: "TikTok // Playwright", color: "#00f0ff" },
                { name: "Reels // Graph v20", color: "#b537f2" },
                { name: "Shorts // YouTube API", color: "#ffbe0b" },
              ].map((ch) => (
                <div
                  key={ch.name}
                  className="px-2.5 py-1 rounded bg-[#1a1a2e]/85 border text-[9.5px] flex items-center justify-between"
                  style={{ borderColor: `${ch.color}44`, color: ch.color }}
                >
                  <span>{ch.name}</span>
                  <span>●</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {slug === "malla-prod" && (
          <div className="w-full max-w-[320px] space-y-2.5 font-mono text-[10px]">
            <div className="flex justify-between text-[#ffbe0b]">
              <span>PRENSA: 480 cubos/min</span>
              <span className="text-[#00f0ff]">LD BALANCE</span>
            </div>
            {[
              { label: "MAVI X8", val: "184 cpm", pct: "38%", c: "#00f0ff" },
              { label: "MAVI X12", val: "252 cpm", pct: "53%", c: "#b537f2" },
              { label: "TAYCO X24", val: "360 cpm", pct: "75%", c: "#ffbe0b" },
            ].map((row) => (
              <div key={row.label} className="space-y-1">
                <div className="flex justify-between text-[9.5px] text-[#e0e0e0]">
                  <span>{row.label}</span>
                  <span style={{ color: row.c }}>{row.val}</span>
                </div>
                <div className="h-1.5 rounded-full bg-[#1a1a2e] overflow-hidden border border-[#2a2a4e]">
                  <div className="h-full rounded-full" style={{ width: row.pct, backgroundColor: row.c }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {slug === "cloud-containers" && (
          <div className="w-full max-w-[320px] grid grid-cols-2 gap-2.5 font-mono text-[10px]">
            <div className="p-2.5 rounded-lg bg-[#1a1a2e]/90 border border-[#b537f2]/45 space-y-1">
              <div className="text-[#b537f2] font-semibold">OpenWA</div>
              <div className="text-[9px] text-[#a0a0a0]">PORT :2785</div>
              <div className="text-[9px] text-[#00f0ff]">SQLite + Media</div>
            </div>
            <div className="p-2.5 rounded-lg bg-[#1a1a2e]/90 border border-[#00f0ff]/45 space-y-1">
              <div className="text-[#00f0ff] font-semibold">Flow Browser</div>
              <div className="text-[9px] text-[#a0a0a0]">noVNC :6080</div>
              <div className="text-[9px] text-[#ff006e]">CDP :9222</div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Fade into Card Surface */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#1a1a2e]/90 to-transparent pointer-events-none"
      />
    </div>
  )
}
