"use client"

import { cn } from "@/lib/utils"
import type { Project, ProjectAccent } from "@/data/projects"
import { useEffect, useState } from "react"
import { NeonButton } from "./neon-button"
import { PerspectiveCard3D } from "./perspective-card-3d"
import { ProjectVisualCanvas } from "./project-visual-canvas"
import { ArrowUpRight, ExternalLink, Github, Globe, Lock, MessageSquare, X } from "lucide-react"

interface ProjectCardProps {
  project: Project
  index: number
  featuredSpan?: boolean
}

const ACCENT_BORDER: Record<ProjectAccent, string> = {
  cyan: "border-[#00f0ff]/25 hover:border-[#00f0ff]/60",
  magenta: "border-[#ff006e]/25 hover:border-[#ff006e]/60",
  purple: "border-[#b537f2]/25 hover:border-[#b537f2]/60",
  yellow: "border-[#ffbe0b]/25 hover:border-[#ffbe0b]/60",
}

const ACCENT_BADGE: Record<ProjectAccent, string> = {
  cyan: "bg-[#00f0ff]/15 border-[#00f0ff]/45 text-[#00f0ff]",
  magenta: "bg-[#ff006e]/15 border-[#ff006e]/45 text-[#ff006e]",
  purple: "bg-[#b537f2]/15 border-[#b537f2]/45 text-[#b537f2]",
  yellow: "bg-[#ffbe0b]/15 border-[#ffbe0b]/45 text-[#ffbe0b]",
}

export function ProjectCard({ project, index, featuredSpan = false }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    if (!isExpanded) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsExpanded(false)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [isExpanded])

  const handlePrivateConsult = () => {
    setIsExpanded(false)
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
    }, 120)
  }

  return (
    <>
      <PerspectiveCard3D
        accent={project.accent}
        maxTilt={6}
        onClick={() => setIsExpanded(true)}
        className={cn(
          "group rounded-2xl glass-panel overflow-hidden h-full flex flex-col transition-all duration-500",
          ACCENT_BORDER[project.accent],
        )}
      >
        {/* Top Interactive Holographic Canvas */}
        <div className="relative">
          <ProjectVisualCanvas slug={project.slug} accent={project.accent} tall={featuredSpan} />

          {/* Visibility Badge */}
          <div className="absolute top-3 left-3 z-20">
            {project.visibility === "public" ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0a0e27]/85 border border-[#00f0ff]/45 text-[#00f0ff] text-[11px] font-mono backdrop-blur-md">
                <Globe className="w-3 h-3" />
                Public Repo
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0a0e27]/85 border border-[#ff006e]/45 text-[#ff006e] text-[11px] font-mono backdrop-blur-md">
                <Lock className="w-3 h-3" />
                Private Repo
              </span>
            )}
          </div>

          {/* Category Badge */}
          <div
            className={cn(
              "absolute top-3 right-3 z-20 px-3 py-1 rounded-full border text-[11px] font-mono backdrop-blur-md",
              ACCENT_BADGE[project.accent],
            )}
          >
            {project.category}
          </div>
        </div>

        {/* Project Content */}
        <div className="p-5 flex-1 flex flex-col justify-between gap-4 relative z-20">
          <div className="space-y-2.5">
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#e0e0e0] group-hover:text-[#00f0ff] transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-[#a0a0a0] line-clamp-2 leading-relaxed">{project.description}</p>

            {/* Repo Slugs */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.repoNames.map((repo) => (
                <span
                  key={repo}
                  className="px-2 py-0.5 rounded bg-[#0a0e27]/80 border border-[#2a2a4e] font-mono text-[10px] text-[#a0a0a0]"
                >
                  duvanCodexx/{repo}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {/* Tech Stack */}
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.slice(0, featuredSpan ? 5 : 4).map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-[11px] font-mono rounded-full bg-[#0a0e27]/80 border border-[#b537f2]/30 text-[#b537f2]"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > (featuredSpan ? 5 : 4) && (
                <span className="px-2.5 py-1 text-[11px] font-mono rounded-full bg-[#0a0e27]/80 border border-[#ff006e]/30 text-[#ff006e]">
                  +{project.technologies.length - (featuredSpan ? 5 : 4)}
                </span>
              )}
            </div>

            {/* Footer Metadata */}
            <div className="flex justify-between items-center text-xs text-[#a0a0a0] font-mono pt-3 border-t border-[#2a2a4e]/70">
              <span>
                {project.year} • {project.role}
              </span>
              <span className="inline-flex items-center gap-1 text-[#00f0ff] group-hover:translate-x-0.5 transition-transform">
                Inspeccionar
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </PerspectiveCard3D>

      {/* Expanded Holographic Modal */}
      {isExpanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a0e27]/85 backdrop-blur-md"
          onClick={() => setIsExpanded(false)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[85vh] overflow-y-auto rounded-2xl glass-panel border-[#00f0ff]/35 shadow-[0_0_60px_rgba(0,240,255,0.22)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              aria-label="Cerrar detalle del proyecto"
              className="absolute top-4 right-4 z-30 p-2 rounded-full bg-[#0a0e27]/90 border border-[#ff006e]/50 text-[#ff006e] hover:bg-[#ff006e] hover:text-[#0a0e27] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header Canvas */}
            <div className="relative border-b border-[#2a2a4e]">
              <ProjectVisualCanvas slug={project.slug} accent={project.accent} tall />
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <span className={cn("px-3 py-1 rounded-full border text-xs font-mono", ACCENT_BADGE[project.accent])}>
                    {project.category}
                  </span>
                  {project.visibility === "public" ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/35 text-[#00f0ff] text-xs font-mono">
                      <Globe className="w-3.5 h-3.5" />
                      Público en GitHub
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ff006e]/10 border border-[#ff006e]/35 text-[#ff006e] text-xs font-mono">
                      <Lock className="w-3.5 h-3.5" />
                      Repositorio Privado
                    </span>
                  )}
                  <span className="text-[#a0a0a0] text-xs font-mono">{project.year}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#00f0ff]">{project.title}</h2>
                <div className="flex flex-wrap gap-2 mt-2">
                  {project.repoNames.map((repo) => (
                    <span
                      key={repo}
                      className="px-2.5 py-0.5 rounded bg-[#0a0e27] border border-[#2a2a4e] font-mono text-xs text-[#a0a0a0]"
                    >
                      github.com/duvanCodexx/{repo}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-[#e0e0e0]/90 leading-relaxed">{project.longDescription}</p>

              {/* Features */}
              <div>
                <h4 className="text-xs font-mono text-[#ffbe0b] mb-3 uppercase tracking-wider">
                  Arquitectura &amp; Características
                </h4>
                <ul className="space-y-2">
                  {project.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#a0a0a0]">
                      <span className="text-[#00f0ff] mt-0.5 font-mono">▹</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Highlights */}
              <div>
                <h4 className="text-xs font-mono text-[#ff006e] mb-3 uppercase tracking-wider">
                  Impacto &amp; Logros
                </h4>
                <ul className="space-y-2">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#a0a0a0]">
                      <span className="text-[#ff006e] mt-0.5">★</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="text-xs font-mono text-[#b537f2] mb-3 uppercase tracking-wider">Stack Tecnológico</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-mono rounded-full bg-[#0a0e27] border border-[#b537f2]/35 text-[#b537f2]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Meta Info */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#00f0ff]/20">
                <div>
                  <span className="text-xs text-[#a0a0a0] font-mono uppercase">Rol</span>
                  <p className="text-[#e0e0e0] font-medium">{project.role}</p>
                </div>
                <div>
                  <span className="text-xs text-[#a0a0a0] font-mono uppercase">Modalidad</span>
                  <p className="text-[#e0e0e0] font-medium">{project.teamSize}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                {project.demoUrl && (
                  <NeonButton
                    variant="cyan"
                    size="sm"
                    className="rounded-full"
                    onClick={() => window.open(project.demoUrl!, "_blank", "noopener,noreferrer")}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Ver Demo
                  </NeonButton>
                )}
                {project.githubUrl ? (
                  <NeonButton
                    variant="purple"
                    size="sm"
                    className="rounded-full"
                    onClick={() => window.open(project.githubUrl!, "_blank", "noopener,noreferrer")}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Ver en GitHub
                  </NeonButton>
                ) : (
                  <NeonButton
                    variant="magenta"
                    size="sm"
                    className="rounded-full"
                    onClick={handlePrivateConsult}
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Repositorio Privado — Consultar
                  </NeonButton>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
