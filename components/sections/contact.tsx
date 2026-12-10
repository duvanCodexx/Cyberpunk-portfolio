"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { personalInfo } from "@/data/personal-info"
import { TerminalCard } from "@/components/ui/terminal-card"
import { NeonButton } from "@/components/ui/neon-button"
import { PerspectiveCard3D } from "@/components/ui/perspective-card-3d"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { Send, Linkedin, Github, Mail, Phone, User, MessageSquare, CheckCircle, XCircle } from "lucide-react"

type SubmitStatus = "idle" | "success" | "error"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [csrfToken, setCsrfToken] = useState<string>("")
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle")
  const [statusMessage, setStatusMessage] = useState("")

  useEffect(() => {
    const fetchCsrfToken = async () => {
      try {
        const response = await fetch("/api/csrf")
        const data = await response.json()
        setCsrfToken(data.csrfToken)
      } catch (error) {
        console.error("Failed to fetch CSRF token:", error)
      }
    }

    fetchCsrfToken()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          csrfToken,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitStatus("success")
        setStatusMessage("¡Mensaje enviado! Te contactaré pronto.")
        setFormData({ name: "", email: "", message: "" })
        const csrfResponse = await fetch("/api/csrf")
        const csrfData = await csrfResponse.json()
        setCsrfToken(csrfData.csrfToken)
      } else {
        setSubmitStatus("error")
        setStatusMessage(data.error || "Error al enviar el mensaje")
      }
    } catch (error) {
      setSubmitStatus("error")
      setStatusMessage("Error de conexión. Intenta más tarde.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto xl:pr-16">
        {/* RIGHT-Side Content Lane — Left ~42% stays open for the 3D Cyber-Core */}
        <div className="lg:w-[58%] lg:ml-auto">
          <ScrollReveal direction="depth" className="text-left mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-dock font-mono text-[11px] uppercase tracking-widest text-[#00f0ff]">
              05 // DIRECT.LINK
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.035em] text-[#e0e0e0]">
              Iniciar <span className="text-[#00f0ff] neon-cyan">Conexión</span>
            </h2>
            <p className="text-[#a0a0a0] font-mono text-sm">connection.establish()</p>
          </ScrollReveal>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 perspective-stage">
            {/* Contact Form */}
            <ScrollReveal direction="right" delay={60} className="xl:col-span-7">
              <PerspectiveCard3D accent="cyan" maxTilt={4} className="rounded-2xl h-full">
                <TerminalCard title="~/contact/send-message.sh" className="h-full">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-xs font-mono text-[#a0a0a0] uppercase tracking-wider">
                        <User className="w-4 h-4 text-[#00f0ff]" />
                        nombre:
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#0a0e27]/85 border border-[#00f0ff]/30 text-[#e0e0e0] font-mono text-sm focus:border-[#00f0ff] focus:shadow-[0_0_15px_rgba(0,240,255,0.28)] outline-none transition-all"
                        placeholder="Tu nombre"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-xs font-mono text-[#a0a0a0] uppercase tracking-wider">
                        <Mail className="w-4 h-4 text-[#ff006e]" />
                        email:
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#0a0e27]/85 border border-[#ff006e]/30 text-[#e0e0e0] font-mono text-sm focus:border-[#ff006e] focus:shadow-[0_0_15px_rgba(255,0,110,0.28)] outline-none transition-all"
                        placeholder="tu@email.com"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-xs font-mono text-[#a0a0a0] uppercase tracking-wider">
                        <MessageSquare className="w-4 h-4 text-[#b537f2]" />
                        mensaje:
                      </label>
                      <textarea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#0a0e27]/85 border border-[#b537f2]/30 text-[#e0e0e0] font-mono text-sm focus:border-[#b537f2] focus:shadow-[0_0_15px_rgba(181,55,242,0.28)] outline-none transition-all min-h-[120px] resize-none"
                        placeholder="Cuéntame sobre tu proyecto o arquitectura..."
                        required
                      />
                    </div>

                    <NeonButton
                      type="submit"
                      variant="cyan"
                      size="lg"
                      className="w-full rounded-full"
                      disabled={isSubmitting || !csrfToken}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Enviar Mensaje
                        </>
                      )}
                    </NeonButton>

                    {submitStatus !== "idle" && (
                      <div
                        className={`flex items-center gap-2 p-3 rounded-xl font-mono text-sm ${
                          submitStatus === "success"
                            ? "bg-[#00f0ff]/10 border border-[#00f0ff]/35 text-[#00f0ff]"
                            : "bg-[#ff006e]/10 border border-[#ff006e]/35 text-[#ff006e]"
                        }`}
                      >
                        {submitStatus === "success" ? (
                          <CheckCircle className="w-5 h-5 shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 shrink-0" />
                        )}
                        <span>{statusMessage}</span>
                      </div>
                    )}
                  </form>
                </TerminalCard>
              </PerspectiveCard3D>
            </ScrollReveal>

            {/* Direct Contact Channels */}
            <ScrollReveal direction="right" delay={140} className="xl:col-span-5">
              <PerspectiveCard3D accent="magenta" maxTilt={4} className="rounded-2xl h-full">
                <TerminalCard title="~/contact/direct.json" className="h-full">
                  <div className="space-y-4">
                    <h3 className="text-lg font-display font-bold text-[#00f0ff] mb-2">Contacto Directo</h3>
                    <p className="text-sm text-[#a0a0a0] font-sans mb-4">
                      Disponible para proyectos Full Stack, integraciones con IA/MCP, automatización cloud y
                      arquitectura en tiempo real.
                    </p>

                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#0a0e27]/85 border border-[#00f0ff]/25 hover:border-[#00f0ff] transition-all group"
                    >
                      <Mail className="w-4 h-4 text-[#00f0ff] shrink-0" />
                      <span className="font-mono text-xs sm:text-sm text-[#a0a0a0] group-hover:text-[#00f0ff] truncate">
                        {personalInfo.email}
                      </span>
                    </a>

                    <a
                      href={`tel:${personalInfo.phone}`}
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#0a0e27]/85 border border-[#ff006e]/25 hover:border-[#ff006e] transition-all group"
                    >
                      <Phone className="w-4 h-4 text-[#ff006e] shrink-0" />
                      <span className="font-mono text-xs sm:text-sm text-[#a0a0a0] group-hover:text-[#ff006e]">
                        {personalInfo.phone}
                      </span>
                    </a>

                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#0a0e27]/85 border border-[#b537f2]/25 hover:border-[#b537f2] transition-all group"
                    >
                      <Linkedin className="w-4 h-4 text-[#b537f2] shrink-0" />
                      <span className="font-mono text-xs sm:text-sm text-[#a0a0a0] group-hover:text-[#b537f2]">
                        LinkedIn Profile
                      </span>
                    </a>

                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#0a0e27]/85 border border-[#ffbe0b]/25 hover:border-[#ffbe0b] transition-all group"
                    >
                      <Github className="w-4 h-4 text-[#ffbe0b] shrink-0" />
                      <span className="font-mono text-xs sm:text-sm text-[#a0a0a0] group-hover:text-[#ffbe0b]">
                        GitHub (@duvanCodexx)
                      </span>
                    </a>
                  </div>
                </TerminalCard>
              </PerspectiveCard3D>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
