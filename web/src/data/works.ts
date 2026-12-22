export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  demoLink?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  demoLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

const EN_WORKS: WorksLang = {
  title: 'Works',
  closeLabel: 'Back',
  openLabel: 'Explore',
  hint: 'Keep scrolling',
  awardsLabel: 'Highlights',
  visitLabel: 'GitHub Repository',
  demoLabel: 'Live Demo',
  detailPlaceholder: 'Project details',
  phImageLabel: 'Preview',
  phButtonLabel: 'Link',
  countLabel: (n) => `${n} works`,
  sections: [
    {
      id: 'ai',
      no: '01',
      title: 'AI & LLM Systems',
      tagline: 'GenAI · RAG · Verification',
      items: [
        {
          name: 'HalluciGuard',
          meta: 'LLM Reliability Middleware',
          tags: ['Python', 'RAG', 'LangChain', 'LLM APIs'],
          link: 'https://github.com/08DevashishSrivastava/HalluciGuard-main',
          slug: 'halluciguard',
        },
        {
          name: 'SmartApply AI',
          meta: 'AI Job Application Assistant (In Progress)',
          tags: ['FastAPI', 'PostgreSQL', 'OpenAI API', '157+ pytest'],
          link: 'https://github.com/08DevashishSrivastava/Smart_Apply',
          slug: 'smartapply-ai',
        },
        {
          name: 'FinPilot',
          meta: 'Personal Finance Decision-Support',
          tags: ['Agentic AI', 'Top 10 / 180 Teams'],
          slug: 'finpilot',
        },
      ],
      awards: ['Agentic AI Hackathon Top 10 / 180', '157+ Automated AI Tests'],
    },
    {
      id: 'fullstack',
      no: '02',
      title: 'SaaS & Production',
      tagline: 'Next.js · TypeScript · Node.js',
      items: [
        {
          name: 'Caption AI',
          meta: 'Healthcare Social Media SaaS',
          tags: ['Next.js 16', 'TypeScript', 'Supabase', 'GPT-4o'],
          link: 'https://github.com/08DevashishSrivastava/SAAS',
          demoLink: 'https://saas-pikn.vercel.app',
          slug: 'caption-ai',
        },
        {
          name: 'PolBol Platform',
          meta: 'Public-Opinion Intelligence (Internship)',
          tags: ['Production', 'OTP Voting', 'Admin Panel'],
          slug: 'polbol',
        },
      ],
      footer: '17-table RLS · AES-256-GCM encryption · Zod validation · Android APK (Kotlin)',
    },
    {
      id: 'achievements',
      no: '03',
      title: 'Achievements',
      tagline: 'Hackathons · Engineering Rigor',
      items: [
        {
          name: 'Agentic AI Hackathon 2026 — Top 10 / 180 Teams',
          meta: 'FinPilot',
          slug: 'achievements',
        },
        {
          name: 'Hallucination-Prevention Layer (157+ Tests)',
          meta: 'SmartApply AI',
          slug: 'achievements',
        },
        {
          name: '17-Table RLS & AES-256-GCM Security',
          meta: 'Caption AI',
          slug: 'achievements',
        },
      ],
    },
    {
      id: 'credentials',
      no: '04',
      title: 'Certifications & Skills',
      tagline: '5 Certifications · Full Stack',
      items: [
        {
          name: 'NPTEL – Cloud Computing (75%)',
          meta: 'NPTEL',
          slug: 'certifications',
        },
        {
          name: 'Model Context Protocol: Advanced',
          meta: 'Anthropic',
          slug: 'certifications',
        },
        {
          name: 'Neo4j Certified Professional',
          meta: 'Neo4j',
          slug: 'certifications',
        },
        {
          name: 'Oracle Cloud Application Foundation Specialist',
          meta: 'Oracle',
          slug: 'certifications',
        },
        {
          name: 'Mendix Rapid Developer',
          meta: 'Mendix',
          slug: 'certifications',
        },
        {
          name: 'Technical Skills & Architecture Stack',
          meta: 'Python · TS · FastAPI · Node.js',
          slug: 'skills',
        },
      ],
    },
  ],
}

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  zh: EN_WORKS,
  en: EN_WORKS,
}

export const SECTION_COVERS: Record<string, string> = {
  ai: `${import.meta.env.BASE_URL}works/covers/ad.jpg`,
  fullstack: `${import.meta.env.BASE_URL}works/covers/maker.jpg`,
  achievements: `${import.meta.env.BASE_URL}works/covers/product.jpg`,
  credentials: `${import.meta.env.BASE_URL}works/covers/graphics.jpg`,
}

export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
