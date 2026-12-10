"use client"

import { useState, useEffect } from "react"
import { personalInfo } from "@/data/personal-info"
import { cn } from "@/lib/utils"
import { Menu, X, Github, ArrowUpRight } from "lucide-react"

const navItems = [
  { label: "Inicio", href: "#hero" },
  { label: "Sobre Mí", href: "#about" },
  { label: "Experiencia", href: "#experience" },
  { label: "Proyectos", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contacto", href: "#contact" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36)

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)))

      const sections = navItems.map((item) => item.href.replace("#", ""))
      for (const section of [...sections].reverse()) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= window.innerHeight * 0.35) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 pointer-events-none">
      <nav
        className={cn(
          "pointer-events-auto relative max-w-5xl mx-auto rounded-full glass-dock px-4 sm:px-5 py-2.5 transition-all duration-300 overflow-hidden",
          isScrolled ? "border-[#00f0ff]/35 shadow-[0_12px_40px_rgba(0,0,0,0.6),0_0_25px_rgba(0,240,255,0.14)]" : "",
        )}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand Mark */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 font-mono font-bold text-sm sm:text-base text-[#00f0ff] hover:text-[#ff006e] transition-colors shrink-0"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f0ff] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00f0ff]" />
            </span>
            <span>
              {"<"}
              {personalInfo.name.split(" ")[0]} {"/>"}
            </span>
          </a>

          {/* Desktop Navigation Pills */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace("#", "")
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-3.5 py-1.5 rounded-full font-mono text-xs transition-all duration-300",
                    isActive
                      ? "bg-[#00f0ff]/15 text-[#00f0ff] border border-[#00f0ff]/35 shadow-[0_0_15px_rgba(0,240,255,0.18)]"
                      : "text-[#a0a0a0] border border-transparent hover:text-[#e0e0e0] hover:bg-[#1a1a2e]/60",
                  )}
                >
                  {item.label}
                </a>
              )
            })}
          </div>

          {/* Right Quick Actions */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs text-[#e0e0e0] border border-[#2a2a4e] bg-[#1a1a2e]/60 hover:border-[#00f0ff]/50 hover:text-[#00f0ff] transition-all"
            >
              <Github className="w-3.5 h-3.5" />
              <span>duvanCodexx</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full font-mono text-xs font-semibold bg-[#00f0ff] text-[#0a0e27] hover:shadow-[0_0_20px_rgba(0,240,255,0.55)] transition-all"
            >
              <span>Contactar</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Abrir menú"
            className="lg:hidden p-2 rounded-full text-[#00f0ff] hover:bg-[#00f0ff]/10 transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Ultra-thin scroll progress hairline along bottom edge of dock */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2a2a4e]/40">
          <div
            className="h-full transition-all duration-150"
            style={{
              width: `${scrollProgress}%`,
              background: "linear-gradient(90deg, #00f0ff, #b537f2, #ff006e)",
            }}
          />
        </div>
      </nav>

      {/* Mobile Floating Frosted Dropdown */}
      {isMobileMenuOpen && (
        <div className="pointer-events-auto lg:hidden max-w-5xl mx-auto mt-2.5 rounded-2xl glass-dock p-4 shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace("#", "")
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "font-mono text-sm py-2.5 px-4 rounded-xl transition-all duration-200",
                    isActive
                      ? "text-[#00f0ff] bg-[#00f0ff]/15 border border-[#00f0ff]/30"
                      : "text-[#a0a0a0] hover:text-[#e0e0e0] hover:bg-[#1a1a2e]/60",
                  )}
                >
                  {item.label}
                </a>
              )
            })}
            <div className="pt-2 mt-2 border-t border-[#2a2a4e] flex items-center gap-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl font-mono text-xs border border-[#00f0ff]/30 text-[#00f0ff] bg-[#0a0e27]/70"
              >
                <Github className="w-4 h-4" />
                @duvanCodexx
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
