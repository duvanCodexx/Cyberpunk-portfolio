export interface Skill {
  name: string
  level: number
  icon?: string
  category?: string
}

export interface Skills {
  languages: Skill[]
  frontend: Skill[]
  backend: Skill[]
  databases: Skill[]
  realtime: Skill[]
  cloud: Skill[]
  tools: Skill[]
}

export const skills: Skills = {
  languages: [
    { name: "JavaScript", level: 95, category: "language" },
    { name: "TypeScript", level: 92, category: "language" },
    { name: "Python", level: 82, category: "language" },
    { name: "PHP", level: 85, category: "language" },
    { name: "C#", level: 80, category: "language" },
    { name: "SQL", level: 90, category: "language" },
  ],
  frontend: [
    { name: "React", level: 95, icon: "⚛️" },
    { name: "Next.js", level: 90, icon: "▲" },
    { name: "Three.js / WebGL", level: 85, icon: "🧊" },
    { name: "Electron", level: 82, icon: "⚡" },
    { name: "Tailwind CSS", level: 92, icon: "🎨" },
    { name: "Vue.js", level: 85, icon: "💚" },
  ],
  backend: [
    { name: "Node.js", level: 95, icon: "🟢" },
    { name: "NestJS", level: 92, icon: "🦁" },
    { name: "Express.js", level: 95, icon: "🚂" },
    { name: "Prisma ORM", level: 90, icon: "🔺" },
    { name: ".NET Core", level: 85, icon: "🔷" },
    { name: "Laravel", level: 80, icon: "🔸" },
  ],
  databases: [
    { name: "PostgreSQL", level: 90, icon: "🐘" },
    { name: "SQL Server", level: 90, icon: "🗄️" },
    { name: "LanceDB / Vector DB", level: 82, icon: "🧠" },
    { name: "MongoDB", level: 85, icon: "🍃" },
    { name: "MySQL", level: 85, icon: "🐬" },
    { name: "Redis", level: 80, icon: "⚡" },
  ],
  realtime: [
    { name: "WebSockets", level: 95, icon: "🔌" },
    { name: "Socket.io", level: 95, icon: "⚡" },
    { name: "Server-Sent Events", level: 80, icon: "📡" },
  ],
  cloud: [
    { name: "Docker & Compose", level: 88, icon: "🐳" },
    { name: "Dokploy / Traefik", level: 90, icon: "🚀" },
    { name: "AWS", level: 80, icon: "☁️" },
    { name: "Google Cloud", level: 78, icon: "🌩️" },
    { name: "VPS & Linux", level: 88, icon: "🖥️" },
  ],
  tools: [
    { name: "MCP / AI Agents", level: 90, icon: "🤖" },
    { name: "Playwright & CDP", level: 88, icon: "🎭" },
    { name: "FFmpeg", level: 82, icon: "🎬" },
    { name: "Git", level: 95, icon: "📝" },
    { name: "GitHub", level: 92, icon: "🐙" },
    { name: "Capacitor", level: 80, icon: "📱" },
    { name: "Jira", level: 85, icon: "📊" },
    { name: "VSCode", level: 95, icon: "💻" },
  ],
}

export interface SystemMetric {
  label: string
  value: number
  unit: string
  color: "cyan" | "magenta" | "yellow" | "purple"
}

export const systemMetrics: SystemMetric[] = [
  { label: "Code Quality", value: 95, unit: "%", color: "cyan" },
  { label: "Performance", value: 92, unit: "%", color: "magenta" },
  { label: "Security Level", value: 88, unit: "%", color: "yellow" },
  { label: "Scalability", value: 90, unit: "%", color: "purple" },
  { label: "Projects Shipped", value: 15, unit: "+", color: "cyan" },
  { label: "Years Experience", value: 3, unit: "y", color: "magenta" },
]
