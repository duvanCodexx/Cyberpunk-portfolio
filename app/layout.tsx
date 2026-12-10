import type React from "react"
import type { Metadata } from "next"
import { Bricolage_Grotesque, Inter, Space_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-bricolage",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
})

export const metadata: Metadata = {
  title: "Duván Yepez | Full Stack, AI & Real-Time Systems",
  description:
    "Portafolio 3D de Duván Yepez — Full Stack Developer especializado en sistemas de tiempo real, plataformas con IA, automatización y arquitectura cloud.",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`dark ${inter.variable} ${spaceMono.variable} ${bricolageGrotesque.variable}`}>
      <body className="font-sans antialiased bg-[#0a0e27] text-[#e0e0e0] selection:bg-[#00f0ff]/25 selection:text-[#00f0ff]">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
