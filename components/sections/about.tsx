"use client"

import { personalInfo } from "@/data/personal-info"
import { systemMetrics } from "@/data/skills"
import { education } from "@/data/education"
import { TerminalCard } from "@/components/ui/terminal-card"
import { MetricCard } from "@/components/ui/metric-card"
import { PerspectiveCard3D } from "@/components/ui/perspective-card-3d"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { GraduationCap, MapPin, Code2 } from "lucide-react"

export function About() {
  return (
    <section id="about" className="relative py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto xl:pr-16">
        {/* RIGHT-Side Content Lane — Left ~42% stays open for the 3D Cyber-Core */}
        <div className="lg:w-[58%] lg:ml-auto">
          <ScrollReveal direction="depth" className="text-left mb-10 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-dock font-mono text-[11px] uppercase tracking-widest text-[#00f0ff]">
              01 // PROFILE.CORE
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.035em] text-[#e0e0e0]">
              Sobre <span className="text-[#00f0ff] neon-cyan">Mí</span>
            </h2>
            <p className="text-[#a0a0a0] font-mono text-sm">system.info.load()</p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6 perspective-stage">
            {/* Bio Terminal */}
            <ScrollReveal direction="right" delay={60}>
              <PerspectiveCard3D accent="cyan" maxTilt={5} className="rounded-2xl h-full">
                <TerminalCard title="~/about/bio.md" className="h-full">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-[#00f0ff]">
                      <Code2 className="w-4 h-4" />
                      <span className="font-semibold text-base">{personalInfo.name}</span>
                    </div>

                    <p className="text-[#a0a0a0] leading-relaxed font-sans text-[14.5px]">
                      <span className="text-[#ff006e] font-mono mr-1.5">{">"}</span>
                      {personalInfo.bio}
                    </p>

                    <div className="pt-4 border-t border-[#00f0ff]/20 space-y-2">
                      <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                        <MapPin className="w-4 h-4 text-[#ffbe0b] shrink-0" />
                        <span className="text-[#a0a0a0]">{personalInfo.location}</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                        <span className="text-[#b537f2]">📧</span>
                        <a href={`mailto:${personalInfo.email}`} className="text-[#00f0ff] hover:underline truncate">
                          {personalInfo.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                        <span className="text-[#ff006e]">📱</span>
                        <span className="text-[#a0a0a0]">{personalInfo.phone}</span>
                      </div>
                    </div>
                  </div>
                </TerminalCard>
              </PerspectiveCard3D>
            </ScrollReveal>

            {/* Education */}
            <ScrollReveal direction="right" delay={140}>
              <PerspectiveCard3D accent="purple" maxTilt={5} className="rounded-2xl h-full">
                <TerminalCard title="~/education/timeline.json" className="h-full">
                  <div className="space-y-6">
                    {education.map((edu, index) => (
                      <div key={edu.id} className="relative pl-6">
                        {index !== education.length - 1 && (
                          <div className="absolute left-[7px] top-6 bottom-0 w-0.5 bg-gradient-to-b from-[#00f0ff] to-[#b537f2]" />
                        )}

                        <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-[#0a0e27] border-2 border-[#00f0ff] shadow-[0_0_10px_#00f0ff]" />

                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <GraduationCap className="w-4 h-4 text-[#ffbe0b]" />
                            <span
                              className={`text-xs px-2.5 py-0.5 rounded-full font-mono ${
                                edu.status === "En curso"
                                  ? "bg-[#00f0ff]/15 text-[#00f0ff] border border-[#00f0ff]/35"
                                  : "bg-[#b537f2]/15 text-[#b537f2] border border-[#b537f2]/35"
                              }`}
                            >
                              {edu.status}
                            </span>
                          </div>
                          <h4 className="font-semibold text-[#e0e0e0] font-sans text-sm sm:text-base">{edu.degree}</h4>
                          <p className="text-xs sm:text-sm text-[#ff006e]">{edu.institution}</p>
                          <p className="text-xs text-[#a0a0a0]">
                            {edu.startYear} - {edu.endYear} • {edu.location}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </TerminalCard>
              </PerspectiveCard3D>
            </ScrollReveal>
          </div>

          {/* System Metrics: 2 balanced rows of 3 */}
          <ScrollReveal direction="up" delay={120} className="mt-10">
            <h3 className="text-xs font-mono text-[#ffbe0b] tracking-widest uppercase mb-5">
              [ SYSTEM_METRICS.monitor() ]
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {systemMetrics.map((metric, index) => (
                <MetricCard
                  key={metric.label}
                  label={metric.label}
                  value={metric.value}
                  unit={metric.unit}
                  color={metric.color}
                  delay={index * 90}
                />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
