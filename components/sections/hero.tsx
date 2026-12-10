"use client"

import { personalInfo } from "@/data/personal-info"
import { GlitchText } from "@/components/ui/glitch-text"
import { NeonButton } from "@/components/ui/neon-button"
import { useEffect, useState } from "react"
import { ArrowRight, ChevronDown, Github, Mail, Sparkles, Radio } from "lucide-react"

export function Hero() {
  const [typedText, setTypedText] = useState("")
  const [scrollY, setScrollY] = useState(0)
  const fullText = personalInfo.subtitle

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(timer)
      }
    }, 42)

    return () => clearInterval(timer)
  }, [fullText])

  useEffect(() => {
    let raf = 0
    const handleScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        setScrollY(window.scrollY)
        raf = 0
      })
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const parallaxRatio = Math.min(1, scrollY / 650)
  const textTranslateY = -parallaxRatio * 28
  const heroOpacity = Math.max(0.25, 1 - parallaxRatio * 0.65)

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 px-4 sm:px-6 overflow-hidden"
    >
      {/* Left-Side Split Stage — Right ~46% stays completely open for the 3D Cyber-Core */}
      <div
        className="relative z-10 max-w-7xl w-full mx-auto my-auto xl:pr-16 will-change-transform"
        style={{
          transform: `translate3d(0, ${textTranslateY}px, 0)`,
          opacity: heroOpacity,
        }}
      >
        <div className="lg:w-[54%] lg:mr-auto space-y-6 text-center lg:text-left">
          {/* Identity Header Strip: Portrait + Live Status */}
          <div className="flex flex-col sm:flex-row items-center lg:items-center justify-center lg:justify-start gap-4">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-[#00f0ff] via-[#b537f2] to-[#ff006e] opacity-75 blur-sm animate-pulse-ring" />
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[#00f0ff]/60 bg-[#0a0e27]">
                <img
                  src={personalInfo.avatar || "/placeholder.svg"}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span
                title="Online"
                className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#00f0ff] border-2 border-[#0a0e27] shadow-[0_0_10px_#00f0ff]"
              />
            </div>

            <div className="flex flex-col items-center lg:items-start gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-dock text-[11px] font-mono tracking-wider text-[#e0e0e0]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f0ff] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00f0ff]" />
                </span>
                <span className="text-[#00f0ff]">AVAILABLE FOR PROJECTS</span>
                <span className="text-[#2a2a4e]">•</span>
                <span className="text-[#a0a0a0]">CARTAGENA, CO</span>
              </div>

              <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[#a0a0a0]">
                <Radio className="w-3.5 h-3.5 text-[#ff006e] animate-pulse" />
                <span>WEBGL 3D // SPLIT-STAGE SYNC</span>
              </div>
            </div>
          </div>

          {/* Monumental Display Title */}
          <div className="space-y-2.5">
            <h1 className="font-display text-5xl sm:text-6xl xl:text-[5rem] font-extrabold leading-[0.98] tracking-[-0.035em]">
              <GlitchText
                text={personalInfo.name}
                className="text-gradient-cyber drop-shadow-[0_4px_24px_rgba(10,14,39,0.95)]"
              />
            </h1>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#ff006e] neon-magenta font-mono tracking-tight">
              {personalInfo.title}
            </h2>
          </div>

          {/* Dynamic Typed Subtitle */}
          <div className="min-h-[2rem] flex items-center justify-center lg:justify-start">
            <p className="text-base sm:text-lg text-[#e0e0e0] font-mono">
              <span className="text-[#00f0ff] mr-2">&gt;_</span>
              {typedText}
              <span className="inline-block w-2 h-5 bg-[#00f0ff] ml-1 align-middle animate-pulse" />
            </p>
          </div>

          {/* Value Proposition */}
          <p className="max-w-xl mx-auto lg:mx-0 text-sm sm:text-base text-[#e0e0e0]/85 leading-relaxed">
            Diseño y construyo plataformas full-stack de alto rendimiento: desde{" "}
            <span className="text-[#00f0ff] font-medium">servidores MCP y motores vectoriales</span> hasta{" "}
            <span className="text-[#ff006e] font-medium">sistemas financieros 3D, streaming zero-disk</span> y
            automatización cloud.
          </p>

          {/* Compact Core Focus Pills */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
            {[
              { label: "AI Agents / MCP", color: "#00f0ff" },
              { label: "Real-Time WS", color: "#ff006e" },
              { label: "NestJS & Next.js", color: "#b537f2" },
              { label: "Docker & Dokploy", color: "#ffbe0b" },
            ].map((tag) => (
              <span
                key={tag.label}
                className="px-3 py-1 rounded-full font-mono text-[11px] bg-[#0a0e27]/80 border backdrop-blur-md"
                style={{ borderColor: `${tag.color}44`, color: tag.color }}
              >
                {tag.label}
              </span>
            ))}
          </div>

          {/* CTA Row */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
            <NeonButton
              variant="cyan"
              size="lg"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="rounded-full px-7 py-3.5 text-sm sm:text-base bg-[#00f0ff]/15 backdrop-blur-md"
            >
              <span>Explorar Proyectos</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </NeonButton>

            <NeonButton
              variant="magenta"
              size="lg"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="rounded-full px-6 py-3.5 text-sm sm:text-base glass-panel"
            >
              <Mail className="w-4 h-4 mr-2" />
              <span>Contactar</span>
            </NeonButton>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full glass-panel border-[#b537f2]/40 text-[#e0e0e0] hover:border-[#b537f2] hover:text-[#b537f2] font-mono text-sm transition-all duration-300"
            >
              <Github className="w-4 h-4 text-[#b537f2]" />
              <span>@duvanCodexx</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Floating Glass Telemetry Dock aligned to Left Stage */}
      <div className="relative z-10 max-w-7xl w-full mx-auto mt-10 xl:pr-16">
        <div className="lg:w-[54%] lg:mr-auto rounded-2xl glass-dock px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="grid grid-cols-3 gap-4 sm:gap-6 w-full sm:w-auto text-center sm:text-left">
            <div>
              <div className="font-display text-lg font-bold text-[#00f0ff]">3+ Años</div>
              <div className="font-mono text-[10px] text-[#a0a0a0]">Experiencia Prod.</div>
            </div>
            <div>
              <div className="font-display text-lg font-bold text-[#ff006e]">8+ Sistemas</div>
              <div className="font-mono text-[10px] text-[#a0a0a0]">Repos Activos</div>
            </div>
            <div>
              <div className="font-display text-lg font-bold text-[#b537f2]">3D &amp; AI</div>
              <div className="font-mono text-[10px] text-[#a0a0a0]">WebGL • MCP</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1a2e]/80 border border-[#00f0ff]/30 font-mono text-[11px] text-[#00f0ff] hover:border-[#00f0ff] hover:shadow-[0_0_18px_rgba(0,240,255,0.25)] transition-all shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#ffbe0b]" />
            <span>EXPLORAR</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  )
}
