"use client"

import { useState } from "react"
import { projects, projectCategories } from "@/data/projects"
import { personalInfo } from "@/data/personal-info"
import { ProjectCard } from "@/components/ui/project-card"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { cn } from "@/lib/utils"
import { Github, ArrowUpRight } from "lucide-react"

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredProjects =
    activeCategory === "All" ? projects : projects.filter((p) => p.category === activeCategory)

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto xl:pr-16">
        {/* RIGHT-Side Content Lane — Left ~37% stays open for the 3D Cyber-Core */}
        <div className="lg:w-[63%] lg:ml-auto">
          <ScrollReveal direction="depth" className="text-left mb-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-dock font-mono text-[11px] uppercase tracking-widest text-[#b537f2]">
              03 // REPOSITORIES.SHOWCASE
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.035em] text-[#e0e0e0]">
              Ecosistema de{" "}
              <span className="text-[#b537f2]" style={{ textShadow: "0 0 24px rgba(181,55,242,0.55)" }}>
                Proyectos
              </span>
            </h2>
            <p className="text-[#a0a0a0] font-mono text-sm max-w-2xl">
              Sincronizado con los repositorios de{" "}
              <span className="text-[#00f0ff]">github.com/duvanCodexx</span> — IA, Fintech 3D, Backups Zero-Disk y
              Automatización Cloud.
            </p>

            <div>
              <a
                href={`${personalInfo.github}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass-dock border-[#00f0ff]/35 text-xs font-mono text-[#00f0ff] hover:border-[#00f0ff] hover:shadow-[0_0_20px_rgba(0,240,255,0.25)] transition-all"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Explorar todos los repos en GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </ScrollReveal>

          {/* Frosted Glass Category Filter */}
          <ScrollReveal direction="up" delay={80} className="flex flex-wrap justify-start gap-2 mb-10">
            {projectCategories
              .filter((cat) => cat === "All" || projects.some((p) => p.category === cat))
              .map((category) => {
                const count =
                  category === "All" ? projects.length : projects.filter((p) => p.category === category).length
                const active = activeCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "inline-flex items-center gap-2 px-3.5 py-2 rounded-full font-mono text-xs transition-all duration-300 border",
                      active
                        ? "bg-[#00f0ff] text-[#0a0e27] border-[#00f0ff] font-semibold shadow-[0_0_22px_rgba(0,240,255,0.45)]"
                        : "glass-panel text-[#e0e0e0]/80 border-[#2a2a4e] hover:border-[#00f0ff]/60 hover:text-[#00f0ff]",
                    )}
                  >
                    <span>{category}</span>
                    <span
                      className={cn(
                        "px-1.5 py-0.5 rounded-full text-[10px]",
                        active ? "bg-[#0a0e27]/20 text-[#0a0e27]" : "bg-[#0a0e27]/80 text-[#00f0ff]",
                      )}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
          </ScrollReveal>

          {/* Symmetrical 2-Column Project Grid (4 balanced rows of 2 cards when All) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 perspective-stage">
            {filteredProjects.map((project, index) => (
              <ScrollReveal key={project.id} direction="depth" delay={(index % 2) * 90} className="h-full">
                <ProjectCard project={project} index={index} />
              </ScrollReveal>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-[#a0a0a0] font-mono">No se encontraron proyectos en esta categoría</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
