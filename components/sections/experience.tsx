"use client"

import { experience } from "@/data/experience"
import { TerminalCard } from "@/components/ui/terminal-card"
import { PerspectiveCard3D } from "@/components/ui/perspective-card-3d"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { Briefcase, Calendar, MapPin } from "lucide-react"

export function Experience() {
  return (
    <section id="experience" className="relative py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto xl:pr-16">
        {/* LEFT-Side Content Lane — Right ~42% stays open for the 3D Cyber-Core */}
        <div className="lg:w-[58%] lg:mr-auto">
          <ScrollReveal direction="depth" className="text-left mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-dock font-mono text-[11px] uppercase tracking-widest text-[#ff006e]">
              02 // CAREER.TIMELINE
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.035em] text-[#e0e0e0]">
              Experiencia <span className="text-[#ff006e] neon-magenta">Profesional</span>
            </h2>
            <p className="text-[#a0a0a0] font-mono text-sm">career.timeline.render()</p>
          </ScrollReveal>

          {/* Single-Column Luminous Timeline */}
          <div className="relative pl-8 sm:pl-10 perspective-stage">
            <div
              aria-hidden="true"
              className="absolute left-3 top-2 bottom-2 w-[2px] rounded-full shadow-[0_0_18px_rgba(0,240,255,0.45)]"
              style={{
                background: "linear-gradient(180deg, #00f0ff 0%, #b537f2 55%, #ff006e 100%)",
              }}
            />

            <div className="space-y-8">
              {experience.map((exp, index) => (
                <ScrollReveal key={exp.id} direction="left" delay={index * 110}>
                  <div className="relative">
                    {/* Timeline Node on Left Spine */}
                    <div className="absolute -left-[29px] sm:-left-[37px] top-6 w-5 h-5 rounded-full bg-[#0a0e27] border-2 border-[#00f0ff] shadow-[0_0_18px_#00f0ff] flex items-center justify-center z-10">
                      {exp.current ? (
                        <div className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse" />
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-[#b537f2]" />
                      )}
                    </div>

                    <PerspectiveCard3D accent={exp.current ? "cyan" : "magenta"} maxTilt={5} className="rounded-2xl">
                      <TerminalCard title={`~/experience/${exp.company.toLowerCase().replace(/\s/g, "-")}.log`}>
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <Briefcase className="w-4 h-4 text-[#ff006e]" />
                                <h3 className="text-lg font-bold font-display text-[#00f0ff]">{exp.position}</h3>
                              </div>
                              <p className="text-[#ff006e] font-semibold">{exp.company}</p>
                            </div>
                            {exp.current && (
                              <span className="inline-block px-2.5 py-0.5 text-[11px] rounded-full bg-[#00f0ff]/15 text-[#00f0ff] border border-[#00f0ff]/45">
                                ACTIVO
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap gap-3 text-xs text-[#a0a0a0]">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {exp.startDate} - {exp.endDate}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {exp.location}
                            </span>
                          </div>

                          <p className="text-[#a0a0a0] text-sm font-sans">{exp.description}</p>

                          <div>
                            <h4 className="text-xs font-mono text-[#ffbe0b] mb-2 uppercase tracking-wider">Logros</h4>
                            <ul className="space-y-1.5">
                              {exp.achievements.map((achievement, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-[#e0e0e0]/85 font-sans">
                                  <span className="text-[#00f0ff] mt-0.5 font-mono">▹</span>
                                  <span>{achievement}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 text-xs font-mono rounded-full bg-[#0a0e27]/80 border border-[#b537f2]/35 text-[#b537f2]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </TerminalCard>
                    </PerspectiveCard3D>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
