"use client"

import { skills } from "@/data/skills"
import { SkillBar } from "@/components/ui/skill-bar"
import { TerminalCard } from "@/components/ui/terminal-card"
import { PerspectiveCard3D } from "@/components/ui/perspective-card-3d"
import { ScrollReveal } from "@/components/ui/scroll-reveal"

export function Skills() {
  const skillCategories = [
    { key: "languages" as const, title: "Lenguajes", color: "#00f0ff", accent: "cyan" as const },
    { key: "frontend" as const, title: "Frontend & 3D", color: "#ff006e", accent: "magenta" as const },
    { key: "backend" as const, title: "Backend & APIs", color: "#b537f2", accent: "purple" as const },
    { key: "databases" as const, title: "Bases de Datos & Vector", color: "#ffbe0b", accent: "yellow" as const },
    { key: "realtime" as const, title: "Real-Time", color: "#00f0ff", accent: "cyan" as const },
    { key: "cloud" as const, title: "Cloud & DevOps", color: "#ff006e", accent: "magenta" as const },
  ]

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto xl:pr-16">
        {/* LEFT-Side Content Lane — Right ~40% stays open for the 3D Cyber-Core */}
        <div className="lg:w-[60%] lg:mr-auto">
          <ScrollReveal direction="depth" className="text-left mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-dock font-mono text-[11px] uppercase tracking-widest text-[#ffbe0b]">
              04 // STACK.MATRIX
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.035em] text-[#e0e0e0]">
              Stack <span className="text-[#ffbe0b] neon-yellow">Tecnológico</span>
            </h2>
            <p className="text-[#a0a0a0] font-mono text-sm">skills.analyze.scan()</p>
          </ScrollReveal>

          {/* Symmetrical 2-Column Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 perspective-stage">
            {skillCategories.map((category, categoryIndex) => (
              <ScrollReveal key={category.key} direction="depth" delay={(categoryIndex % 2) * 90} className="h-full">
                <PerspectiveCard3D accent={category.accent} maxTilt={5} className="rounded-2xl h-full">
                  <TerminalCard title={`~/skills/${category.key}.config`} className="h-full">
                    <div className="space-y-1.5 mb-5">
                      <h3 className="text-lg font-display font-bold" style={{ color: category.color }}>
                        {category.title}
                      </h3>
                      <div className="h-0.5 w-14 rounded-full" style={{ backgroundColor: category.color }} />
                    </div>
                    <div className="space-y-4">
                      {skills[category.key].map((skill, index) => (
                        <SkillBar
                          key={skill.name}
                          name={skill.name}
                          level={skill.level}
                          icon={skill.icon}
                          accentColor={category.color}
                          delay={index * 35}
                        />
                      ))}
                    </div>
                  </TerminalCard>
                </PerspectiveCard3D>
              </ScrollReveal>
            ))}
          </div>

          {/* Tools Section */}
          <ScrollReveal direction="up" delay={120} className="mt-8 perspective-stage">
            <PerspectiveCard3D accent="purple" maxTilt={3} className="rounded-2xl">
              <TerminalCard title="~/skills/tools.list">
                <h3 className="text-lg font-display font-bold text-[#b537f2] mb-4">
                  Herramientas, IA &amp; Automatización
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {skills.tools.map((tool) => (
                    <div
                      key={tool.name}
                      className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0a0e27]/80 border border-[#b537f2]/30 hover:border-[#b537f2] hover:shadow-[0_0_16px_rgba(181,55,242,0.22)] transition-all group"
                    >
                      <span className="text-base">{tool.icon}</span>
                      <span className="font-mono text-xs sm:text-sm text-[#e0e0e0]/85 group-hover:text-[#b537f2] transition-colors">
                        {tool.name}
                      </span>
                    </div>
                  ))}
                </div>
              </TerminalCard>
            </PerspectiveCard3D>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
