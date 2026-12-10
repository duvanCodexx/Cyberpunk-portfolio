export type ProjectSlug =
  | "graphmap"
  | "smartfinance"
  | "streamvault"
  | "seoul-ascii"
  | "video-factory"
  | "autopublisher"
  | "malla-prod"
  | "cloud-containers"

export type ProjectAccent = "cyan" | "magenta" | "purple" | "yellow"

export interface Project {
  id: number
  slug: ProjectSlug
  title: string
  category: string
  description: string
  longDescription: string
  technologies: string[]
  features: string[]
  image: string
  demoUrl: string | null
  githubUrl: string | null
  repoNames: string[]
  visibility: "public" | "private"
  accent: ProjectAccent
  featured?: boolean
  year: string
  role: string
  teamSize: string
  highlights: string[]
}

export const projects: Project[] = [
  {
    id: 1,
    slug: "graphmap",
    title: "GraphMap — Neural Code Intelligence & MCP Server",
    category: "AI & DevTools",
    description:
      "Plataforma desktop de inteligencia semántica y daemon 24/7 con AST chunking, búsqueda vectorial en LanceDB, grafo neuronal 2D/3D y servidor MCP JSON-RPC 2.0.",
    longDescription:
      "GraphMap es una plataforma de inteligencia de código local y daemon en segundo plano diseñada para potenciar agentes de programación IA (Cursor, Windsurf, Claude Code, Antigravity). Combina fragmentación semántica por AST, embeddings duales en dispositivo con LanceDB y Apache Arrow, un servidor Model Context Protocol (MCP) JSON-RPC 2.0 y un HUD cibernético con visualización de grafos neuronales en 2D/3D.",
    technologies: [
      "TypeScript",
      "Electron",
      "React",
      "LanceDB",
      "MCP JSON-RPC",
      "Force Graph 3D",
      "Apache Arrow",
      "Vite",
    ],
    features: [
      "Servidor MCP JSON-RPC 2.0 compatible con Cursor, Claude Code y Antigravity",
      "Indexación AST semántica y búsqueda vectorial local con LanceDB",
      "Grafo neuronal interactivo 2D/3D para explorar dependencias y memoria",
      "Daemon 24/7 en System Tray con monitoreo en tiempo real",
      "Empaquetado multiplataforma para Windows x64 y macOS Universal",
    ],
    image: "/neural-network-visualization-dark.png",
    demoUrl: null,
    githubUrl: "https://github.com/duvanCodexx/GraphMap",
    repoNames: ["GraphMap"],
    visibility: "public",
    accent: "cyan",
    featured: true,
    year: "2026",
    role: "Creator & Full Stack Architect",
    teamSize: "Individual",
    highlights: [
      "Motor dual de embeddings locales sin exponer código fuente a terceros",
      "Integración directa de memoria persistente vía protocolo MCP estándar",
      "Instaladores nativos publicados en GitHub Releases para Windows y macOS",
    ],
  },
  {
    id: 2,
    slug: "smartfinance",
    title: "SmartFinance AI — Gestión Financiera 3D & WhatsApp",
    category: "Fintech & AI",
    description:
      "Ecosistema full-stack de finanzas personales con Arquitectura Hexagonal en NestJS 10, dashboard 3D en Three.js, app móvil Capacitor y captura por WhatsApp.",
    longDescription:
      "Ecosistema integral de gestión financiera personal impulsado por inteligencia artificial. Su backend en NestJS 10 implementa Arquitectura Hexagonal (Ports & Adapters) sobre PostgreSQL 16 y Prisma 5, con pruebas en Jest; mientras el frontend combina React 19, TypeScript, escenas 3D interactivas con Three.js (@react-three/fiber), Redux Toolkit, notificaciones en tiempo real vía Socket.io, compilación móvil con Capacitor y registro conversacional mediante webhooks de WhatsApp.",
    technologies: [
      "NestJS 10",
      "TypeScript",
      "React 19",
      "Three.js",
      "PostgreSQL 16",
      "Prisma 5",
      "Socket.io",
      "Capacitor",
      "Docker",
    ],
    features: [
      "Backend modular con Arquitectura Hexagonal (Ports & Adapters) en NestJS 10",
      "Visualizaciones financieras interactivas en 3D con Three.js y Chart.js",
      "Registro inteligente de ingresos y gastos por audio/imagen vía WhatsApp",
      "Sincronización instantánea multi-dispositivo mediante Socket.io",
      "Soporte multiplataforma web y móvil nativo con Capacitor y Firebase Push",
    ],
    image: "/financial-dashboard-enterprise-dark-theme.jpg",
    demoUrl: null,
    githubUrl: null,
    repoNames: ["SmartFinance-front", "SmartFinance-back"],
    visibility: "private",
    accent: "magenta",
    featured: true,
    year: "2026",
    role: "Full Stack Architect",
    teamSize: "Individual",
    highlights: [
      "Desacoplamiento total de dominio e infraestructura con NestJS + Prisma 5",
      "Automatización de captura financiera multimedia desde WhatsApp",
      "Experiencia inmersiva 3D en React 19 con despliegue contenerizado",
    ],
  },
  {
    id: 3,
    slug: "streamvault",
    title: "StreamVault DB — Zero-Disk Cloud Backup Manager",
    category: "Cloud & DevOps",
    description:
      "Gestor automatizado de backups para PostgreSQL y MySQL con streaming directo a Google Drive API v3 (0 MB en disco VPS) y auditoría en 3 niveles.",
    longDescription:
      "StreamVault DB ejecuta copias de seguridad programadas mediante Cron Jobs para bases de datos PostgreSQL y MySQL/MariaDB transmitiendo la salida estándar (pg_dump / mysqldump) comprimida al vuelo con gzip directamente por streaming hacia Google Drive API v3, logrando cero consumo de almacenamiento temporal en el VPS. Incluye panel web de monitoreo y verificación de integridad en 3 niveles.",
    technologies: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "MySQL",
      "Google Drive API v3",
      "Node-Cron",
      "Docker",
      "Dokploy",
    ],
    features: [
      "Transmisión por streaming con 0 MB de archivos temporales en disco (Zero-Disk)",
      "Compresión gzip al vuelo mediante streams nativos de Node.js zlib",
      "Auditoría Nivel 1 (SHA-256 & Gzip) y Nivel 2 (Catálogo SQL DDL/DML)",
      "Auditoría Nivel 3 con restauración efímera en sandbox y autodestrucción",
      "Dashboard en tiempo real listo para despliegue en un clic en Dokploy",
    ],
    image: "/cloud-extension-chrome-dark.png",
    demoUrl: null,
    githubUrl: "https://github.com/duvanCodexx/streamvault",
    repoNames: ["streamvault"],
    visibility: "public",
    accent: "purple",
    featured: true,
    year: "2026",
    role: "Backend & DevOps Engineer",
    teamSize: "Individual",
    highlights: [
      "Elimina el riesgo de saturación de disco en VPS de 10GB–20GB",
      "Verificación criptográfica y prueba real de restauración automatizada",
      "Arquitectura contenerizada optimizada para Traefik y Dokploy",
    ],
  },
  {
    id: 4,
    slug: "seoul-ascii",
    title: "Seúl en Cuarentena // ASCII.io",
    category: "Real-Time",
    description:
      "Juego multijugador .io de acción en tiempo real con estética 100% ASCII en perspectiva isométrica sobre servidor WebSocket de baja latencia.",
    longDescription:
      "Juego multijugador en tiempo real inspirado en ztryfu con renderizado 100% ASCII en vista isométrica. Implementa un servidor unificado HTTP + WebSocket (wss://) en Node.js con soporte automático para proxies inversos, cabeceras X-Forwarded-*, CORS configurable, endpoint /health y empaquetado Docker optimizado para Dokploy.",
    technologies: ["Node.js", "WebSockets", "JavaScript", "HTML5", "Docker", "Dokploy"],
    features: [
      "Motor multijugador en tiempo real sobre WebSockets nativos (ws / wss)",
      "Renderizado isométrico 100% ASCII de alto rendimiento en navegador",
      "Soporte nativo para TLS/proxies inversos y healthchecks en /health",
      "Configuración lista para escalado rápido en Dokploy mediante Dockerfile",
    ],
    image: "/neural-network-visualization-dark.png",
    demoUrl: null,
    githubUrl: "https://github.com/duvanCodexx/seoul-vampire-ascii-io",
    repoNames: ["seoul-vampire-ascii-io"],
    visibility: "public",
    accent: "cyan",
    year: "2026",
    role: "Full Stack Game Developer",
    teamSize: "Individual",
    highlights: [
      "Sincronización multijugador fluida sin frameworks pesados en cliente",
      "Estética retro-futurista ASCII isométrica en tiempo real",
      "Despliegue reproducible con cero dependencias externas complejas",
    ],
  },
  {
    id: 5,
    slug: "video-factory",
    title: "Generador de Videos 3D — AI Production Pipeline",
    category: "AI & Automation",
    description:
      "Pipeline desatendido para producir series animadas 3D verticales con Google Flow (Omni 1.1 Flash), CDP, FQAS/VBench Gate y ensamble FFmpeg.",
    longDescription:
      "Factoría audiovisual completamente automatizada para la generación, auditoría técnica y ensamble de episodios 3D verticales (9:16). Se conecta vía Chrome DevTools Protocol (CDP :9222) a Google Flow, gestiona menciones de personajes 3D, desduplica colas de renderizado por huella digital, audita cada clip con FFmpeg (freezedetect, blackdetect, keyframes) y ensambla el máster final con transiciones xfade y acrossfade.",
    technologies: [
      "Node.js",
      "Chrome DevTools Protocol",
      "FFmpeg",
      "Google Flow AI",
      "Docker",
      "PowerShell",
    ],
    features: [
      "Automatización de Google Flow Omni 1.1 Flash vía Chrome DevTools Protocol",
      "Control robusto de cola con detección de huella digital para evitar duplicados",
      "Compuerta de calidad FQAS & VBench Gate (720x1280, 24fps, audio estéreo)",
      "Detección automática de frames congelados o en negro y extracción de keyframes",
      "Ensamble maestro cinematográfico con xfade y acrossfade en FFmpeg",
    ],
    image: "/payment-checkout-system-dark.png",
    demoUrl: null,
    githubUrl: null,
    repoNames: ["GeneradorDeVideos"],
    visibility: "private",
    accent: "yellow",
    year: "2026",
    role: "AI Automation Engineer",
    teamSize: "Individual",
    highlights: [
      "Producción 100% desatendida desde el prompt técnico hasta el máster final",
      "Control de calidad automatizado antes de aprobar cada escena generada",
      "Integración con volumen compartido en servidor VPS con Flow Browser",
    ],
  },
  {
    id: 6,
    slug: "autopublisher",
    title: "Multi-Channel AutoPublisher Studio",
    category: "AI & Automation",
    description:
      "Plataforma unificada en Python para programación y publicación automatizada simultánea en TikTok, Facebook Reels y YouTube Shorts.",
    longDescription:
      "Estudio web unificado diseñado para orquestar la distribución multicanal de video vertical (9:16). Integra automatización de TikTok con Playwright y sesiones persistentes por cookies, publicación en Facebook Reels mediante Meta Graph API v20.0 con tokens de larga duración y carga resumable en YouTube Shorts con la API oficial de Google.",
    technologies: ["Python", "Playwright", "Meta Graph API v20", "YouTube Data API", "Docker", "HTML/CSS"],
    features: [
      "Publicación simultánea en TikTok, Facebook Reels y YouTube Shorts",
      "Automatización resiliente de TikTok vía Playwright con cookies persistentes",
      "Integración oficial con Meta Graph API v20.0 para Reels programados",
      "Subida resumable tolerante a fallos hacia YouTube Shorts",
    ],
    image: "/telemedicine-app-interface-dark-theme.jpg",
    demoUrl: null,
    githubUrl: null,
    repoNames: ["HerramientasParaPlataformas"],
    visibility: "private",
    accent: "magenta",
    year: "2026",
    role: "Automation & Backend Developer",
    teamSize: "Individual",
    highlights: [
      "Centraliza 3 pipelines de distribución vertical en una sola consola",
      "Compatible con cumplimiento de privacidad Meta y despliegue Docker",
      "Reduce a cero la carga manual de publicación multiplataforma",
    ],
  },
  {
    id: 7,
    slug: "malla-prod",
    title: "Malla de Producción y Balanceo LD",
    category: "Industrial",
    description:
      "Sistema web industrial para planificación y balanceo semanal de prensas (480 cpm), empacadoras automáticas y Línea Directa en turnos de 12h.",
    longDescription:
      "Plataforma operativa industrial creada para planificar, simular y balancear el flujo semanal de materia prima en planta. Modela prensas continuas de 480 cubos/minuto, asigna consumo nominal de empacadoras automáticas (MAVI X8, MAVI X12, TAYCO X24) y calcula en tiempo real el excedente derivado hacia mesas de empaque manual en Línea Directa (LD) para turnos Día/Noche de 12 horas con histórico semanal.",
    technologies: ["JavaScript", "Node.js", "HTML5", "CSS3", "Docker", "Dokploy"],
    features: [
      "Cálculo dinámico de flujo derivado a Línea Directa (LD) desde 480 cubos/min",
      "Gestión de capacidades nominales para MAVI X8, MAVI X12 y TAYCO X24",
      "Planificación por turnos de 12 horas (Día 12h / Noche 12h)",
      "Navegación semanal con persistencia histórica independiente",
    ],
    image: "/health-monitoring-dashboard-dark-theme-neon.jpg",
    demoUrl: null,
    githubUrl: null,
    repoNames: ["MallaDeProd"],
    visibility: "private",
    accent: "yellow",
    year: "2026",
    role: "Full Stack Developer",
    teamSize: "Individual",
    highlights: [
      "Digitaliza el modelo operativo completo de balanceo de planta en tiempo real",
      "Preserva histórico semanal auditado sin pérdida de configuraciones previas",
      "Optimizado para enrutamiento Traefik y despliegue continuo en Dokploy",
    ],
  },
  {
    id: 8,
    slug: "cloud-containers",
    title: "Cloud Containers: OpenWA & Flow Browser",
    category: "Cloud & DevOps",
    description:
      "Infraestructura contenerizada para Dokploy: gateway OpenWA con persistencia de WhatsApp y Chromium Headful remoto vía noVNC + CDP.",
    longDescription:
      "Conjunto de servicios de infraestructura Docker/Compose listos para producción en VPS con Dokploy y Traefik SSL. Incluye el contenedor OpenWA con SQLite persistente y webhooks multimedia Base64 de hasta 10MB para SmartFinance, junto a Flow Browser: un navegador Chromium headful persistente accesible por noVNC (:6080) y automatizable remotamente mediante Chrome DevTools Protocol (:9222).",
    technologies: ["Docker", "Docker Compose", "Dokploy", "Chromium CDP", "noVNC", "Traefik", "SQLite"],
    features: [
      "Gateway OpenWA con archivado de media y webhooks Base64 hasta 10MB",
      "Chromium Headful persistente con interfaz gráfica remota noVNC (:6080)",
      "Puerto CDP (:9222) habilitado para Playwright y Puppeteer en la nube",
      "Volúmenes compartidos y SSL automático con Traefik en Dokploy",
    ],
    image: "/cloud-extension-chrome-dark.png",
    demoUrl: null,
    githubUrl: null,
    repoNames: ["OpenWa-container", "flow-browser"],
    visibility: "private",
    accent: "purple",
    year: "2026",
    role: "DevOps & Infrastructure Engineer",
    teamSize: "Individual",
    highlights: [
      "Resuelve sesiones persistentes de navegador y WhatsApp en VPS sin GPU",
      "Arquitectura desacoplada por volúmenes compartidos entre microservicios",
      "Seguridad por API Master Key, Pepper y aislamiento de red Docker",
    ],
  },
]

export const projectCategories = [
  "All",
  "AI & DevTools",
  "Fintech & AI",
  "Cloud & DevOps",
  "Real-Time",
  "AI & Automation",
  "Industrial",
]
