"use client"

export function ScanLines() {
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden" aria-hidden="true">
      {/* Subtle atmospheric dark-film vignette framing the 3D WebGL stage */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 50%, rgba(10, 14, 39, 0.55) 100%)",
        }}
      />
      {/* Ultra-fine horizontal scan lines */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 240, 255, 0.12) 2px, rgba(0, 240, 255, 0.12) 4px)",
        }}
      />
      {/* Hairline cinematic scan beam */}
      <div
        className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00f0ff]/60 to-transparent opacity-20"
        style={{
          animation: "scan-line 10s linear infinite",
        }}
      />
    </div>
  )
}
