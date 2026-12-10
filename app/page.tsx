import { CyberScene3D } from "@/components/three/cyber-scene-3d"
import { ScanLines } from "@/components/animations/scan-lines"
import { LiquidRippleOverlay } from "@/components/animations/liquid-ripple-overlay"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ScrollHudRail } from "@/components/ui/scroll-hud-rail"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Experience } from "@/components/sections/experience"
import { Projects } from "@/components/sections/projects"
import { Skills } from "@/components/sections/skills"
import { Contact } from "@/components/sections/contact"

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0a0e27] text-[#e0e0e0] overflow-x-clip">
      {/* Interactive 3D WebGL Scroll-Driven Stage */}
      <CyberScene3D />
      <ScanLines />

      {/* Full-Screen Interactive Liquid Water Ripple Overlay */}
      <LiquidRippleOverlay />

      {/* Floating Glassmorphic Navigation & HUD Rail */}
      <Header />
      <ScrollHudRail />

      {/* Main Content */}
      <div className="relative z-20">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  )
}
