"use client"

import { personalInfo } from "@/data/personal-info"
import { Github, Linkedin, Mail, ArrowUp, Heart } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative z-20 pt-14 pb-10 px-4 bg-[#0a0e27]/80 backdrop-blur-xl">
      {/* Neon Gradient Hairline */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-[1px]"
        style={{
          background: "linear-gradient(90deg, transparent, #00f0ff 25%, #b537f2 50%, #ff006e 75%, transparent)",
        }}
      />

      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <p className="font-mono text-xl font-semibold text-[#00f0ff] mb-1.5">
              {"<"}
              {personalInfo.name} {"/>"}
            </p>
            <p className="text-sm text-[#a0a0a0]">
              © {currentYear} {personalInfo.name} • Todos los derechos reservados
            </p>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass-panel border-[#b537f2]/30 text-[#b537f2] hover:bg-[#b537f2] hover:text-[#0a0e27] transition-all duration-300 hover:shadow-[0_0_20px_#b537f2]"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass-panel border-[#ffbe0b]/30 text-[#ffbe0b] hover:bg-[#ffbe0b] hover:text-[#0a0e27] transition-all duration-300 hover:shadow-[0_0_20px_#ffbe0b]"
              aria-label="GitHub duvanCodexx"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-3 rounded-xl glass-panel border-[#00f0ff]/30 text-[#00f0ff] hover:bg-[#00f0ff] hover:text-[#0a0e27] transition-all duration-300 hover:shadow-[0_0_20px_#00f0ff]"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl glass-panel border-[#ff006e]/30 text-[#ff006e] hover:bg-[#ff006e] hover:text-[#0a0e27] transition-all duration-300 font-mono text-xs"
              aria-label="Volver arriba"
            >
              <ArrowUp className="w-4 h-4" />
              <span className="hidden sm:inline">TOP</span>
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#2a2a4e]/60 text-center">
          <p className="text-xs text-[#a0a0a0] font-mono flex items-center justify-center gap-1.5">
            Arquitectura 3D interactiva desarrollada con <Heart className="w-3 h-3 text-[#ff006e] fill-[#ff006e]" /> en Next.js & Three.js
          </p>
        </div>
      </div>
    </footer>
  )
}
