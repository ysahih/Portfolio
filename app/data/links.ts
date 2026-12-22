/* Locale-neutral facts. All translatable text is in app/i18n/dictionaries. */
export const PERSON = {
  name: 'Youssef Sahih',
  photo: '/ysahih.jpg',
  email: 'youssefsahih9@gmail.com',
  tel: '+33 7 52 93 53 14',
  telHref: 'tel:+33752935314',
  github: 'https://github.com/ysahih',
  linkedin: 'https://linkedin.com/in/youssef-sahih',
  x: 'https://x.com/uc3f02',
  source: 'https://github.com/ysahih/Portfolio',
  cv: {
    fr: { href: '/cv.pdf', file: 'Youssef-Sahih-CV-FR.pdf' },
    en: { href: '/resume.pdf', file: 'Youssef-Sahih-Resume-EN.pdf' },
  },
} as const;

const gh = (repo: string) => `https://github.com/ysahih/${repo}`;

export const PROJECTS = {
  sentinel: { repo: gh('Sentinel'), demo: 'https://sentinel-75wy.onrender.com/ui', stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'LangGraph', 'MCP', 'Ollama', 'Gemini', 'Docker'] },
  automation: { repo: gh('Sentinel/tree/main/integrations/n8n'), stack: ['n8n', 'Docker', 'HMAC webhooks', 'Google Sheets', 'Discord', 'MCP'] },
  billing: { repo: gh('billing-service'), demo: 'https://billing-service-tau.vercel.app', stack: ['TypeScript', 'Next.js 15', 'PostgreSQL', 'Prisma', 'Stripe', 'Vitest', 'Playwright'] },
  sash: { repo: gh('Sash'), stack: ['C'] },
  cub3d: { repo: gh('cub3D'), stack: ['C', 'MLX42'] },
  sentra: { repo: gh('sentra-challenge'), stack: ['Electron', 'React', 'TypeScript', 'whisper.cpp', 'Claude API'] },
  transcendence: { repo: gh('PingPong'), stack: ['Next.js', 'NestJS', 'Socket.io', 'Prisma', 'Docker'] },
  irc: { repo: gh('IRC'), stack: ['C++98', 'BSD sockets'] },
  inception: { repo: gh('inception'), stack: ['Docker', 'Nginx', 'MariaDB', 'WordPress'] },
  cve: { repo: gh('CVE-Vulnerability-Analyzer'), stack: ['Python', 'pandas', 'NVD API'] },
} as const;

export const OTHER = ['sentra', 'cub3d', 'transcendence', 'irc', 'inception', 'cve'] as const;
