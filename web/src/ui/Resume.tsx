import { motion } from 'framer-motion'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/08DevashishSrivastava',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/devashish-srivastava-844423313',
  },
  {
    id: 'email',
    label: 'devashishsri08@gmail.com',
    href: 'mailto:devashishsri08@gmail.com',
  },
  {
    id: 'resume',
    label: 'Download Resume (PDF)',
    href: `${import.meta.env.BASE_URL}resume/Devashish_Srivastava_Resume.pdf`,
    download: 'Devashish_Srivastava_Resume.pdf',
  },
]

interface ResumeGroup {
  heading?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string; download?: string }[]
}

interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}

const ENTRIES: ResumeEntry[] = [
  {
    period: '2023 – 2027',
    place: 'IILM University · Greater Noida',
    role: 'B.Tech in Data Science · CGPA 8.4/10',
    points: [
      'Core focus: Generative AI, LLMs, RAG, LangChain, Machine Learning & Full-Stack Engineering',
      'Languages: Python, JavaScript, TypeScript, C++, SQL, HTML5, CSS3',
      'Concepts: Data Structures & Algorithms, OOP, MVC Architecture, Version Control, Code Review',
    ],
  },
  {
    period: 'June 2026 · 1 Month · Remote',
    place: 'SkillInfyTech IT Solutions Pvt. Ltd., India',
    role: 'Machine Learning Intern',
    points: [
      'Built and trained supervised learning models (regression and classification) using scikit-learn.',
      'Evaluated model performance with accuracy, precision, recall, and F1-score, and tuned models to improve results.',
      'Performed data cleaning and feature engineering on real-world datasets using Python, Pandas, and NumPy; documented end-to-end ML workflows and presented findings to mentors.',
    ],
  },
  {
    period: 'Aug 2026 · 1 Month · Remote',
    place: 'AI Tech Gen Technologies, India',
    role: 'MERN Stack Developer Intern',
    points: [
      'Developed responsive user interfaces using React.js with reusable components, state management, and React Hooks.',
      'Built RESTful APIs with Node.js and Express.js to handle CRUD operations and client-server communication.',
      'Designed MongoDB schemas with Mongoose for efficient storage and retrieval; tested endpoints with Postman and collaborated via Git/GitHub.',
    ],
  },
  {
    period: 'Nov 2026 – Present · India',
    place: 'PolBol Media LLP',
    role: 'Software Development Intern',
    points: [
      'Develop and maintain features on PolBol, India’s public-opinion intelligence platform, covering polls, awards, ratings, and OTP-verified voting.',
      'Build and enhance modules across the public website and admin panel, delivering assigned features within agreed deadlines.',
      'Collaborate with the Technology Lead through regular code reviews and mentor catch-ups to maintain production-quality code.',
      'Follow Git version control practices and handle verified user data (mobile numbers, demographics) under strict data-privacy and security guidelines.',
    ],
  },
  {
    period: 'Certifications · Achievements · Stack',
    place: 'Credentials & Technical Profile',
    role: 'Software Developer · GenAI & Full-Stack',
    groups: [
      {
        heading: 'Achievements',
        items: [
          'Top 10 among 180 teams at Agentic AI Hackathon (2026) — led team to build FinPilot, an AI-powered personal finance decision-support system.',
          'Engineered a hallucination-prevention layer in SmartApply AI verifying AI-generated claims against verified profiles (157+ pytest tests).',
          'Implemented production-grade multi-tenant security in Caption AI (Row-Level Security across 17 PostgreSQL tables & AES-256-GCM encryption).',
        ],
      },
      {
        heading: 'Certifications (5)',
        items: [
          'NPTEL – Cloud Computing (75%)',
          'Model Context Protocol: Advanced | Anthropic',
          'Neo4j Certified Professional | Neo4j',
          'Oracle Cloud Application Foundation Certified Implementation Specialist | Oracle',
          'Mendix Rapid Developer | Mendix',
        ],
      },
      {
        heading: 'Connect & Resume',
        sub: '+91-8726285535 · devashishsri08@gmail.com',
        links: SOCIAL_LINKS,
      },
    ],
  },
]

const RESUME: Record<'en' | 'zh', { title: string; entries: ResumeEntry[] }> = {
  en: {
    title: 'Résumé',
    entries: ENTRIES,
  },
  zh: {
    title: 'Résumé',
    entries: ENTRIES,
  },
}

const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading = group.link ? (
    <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
      {group.heading}
    </a>
  ) : (
    <span>{group.heading}</span>
  )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                download={l.download}
                target={l.href.startsWith('http') ? '_blank' : undefined}
                rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'zh' }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
