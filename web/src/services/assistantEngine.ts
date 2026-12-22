import {
  INTERNSHIPS_KB,
  PROFILE_KB,
  PROJECTS_KB,
  type InternshipInfo,
  type KnowledgeProject,
} from '../data/knowledgeBase'
import type { ProjectCategory } from '../data/projects'

export type AssistantLanguage = 'en' | 'hinglish' | 'hi'

export interface ConversationMessage {
  role: 'user' | 'assistant'
  text: string
  timestamp: number
}

export interface ConversationContext {
  currentTopic: 'general' | 'project' | 'internship' | 'education' | 'skills' | 'achievements' | 'certifications' | 'contact'
  lastProjectId: string | null
  lastInternshipId: string | null
  previousQuestion: string | null
  language: AssistantLanguage
  history: ConversationMessage[]
}

export interface AssistantAction {
  type: 'scroll' | 'filter' | 'open_project' | 'open_url' | 'download_resume' | 'open_hire' | 'play_about' | 'stop'
  target?: string
  category?: ProjectCategory
  project?: KnowledgeProject
}

export interface AssistantReply {
  text: string
  actions: AssistantAction[]
  nextContext: ConversationContext
  followUps: string[]
  useAboutMp3?: boolean
}

export function createInitialContext(): ConversationContext {
  return {
    currentTopic: 'general',
    lastProjectId: null,
    lastInternshipId: null,
    previousQuestion: null,
    language: 'en',
    history: [],
  }
}

function normalize(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:'"“”‘’()[\]{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function detectLanguage(raw: string): AssistantLanguage {
  if (/[\u0900-\u097F]/.test(raw)) return 'hi'
  const n = normalize(raw)
  const hinglishHints = ['kya', 'kaise', 'kaha', 'bare', 'batao', 'bataye', 'tumne', 'tumhara', 'mere', 'karo', 'dikhao', 'hai', 'kaun', 'kiski']
  if (hinglishHints.some((h) => n.split(' ').includes(h))) return 'hinglish'
  return 'en'
}

function findProject(n: string): KnowledgeProject | undefined {
  for (const p of PROJECTS_KB) {
    if (n.includes(p.title.toLowerCase()) || n.includes(p.id.toLowerCase())) return p
    if (p.aliases.some((a) => n.includes(a))) return p
  }
  return undefined
}

function findInternship(n: string): InternshipInfo | undefined {
  for (const i of INTERNSHIPS_KB) {
    if (n.includes(i.company.toLowerCase())) return i
    if (i.aliases.some((a) => n.includes(a))) return i
  }
  return undefined
}

function pushHistory(ctx: ConversationContext, userText: string, replyText: string): ConversationMessage[] {
  const now = Date.now()
  return [...ctx.history, { role: 'user' as const, text: userText, timestamp: now }, { role: 'assistant' as const, text: replyText, timestamp: now }].slice(-10)
}

function buildLocalReply(raw: string, ctx: ConversationContext): AssistantReply {
  const n = normalize(raw)
  const lang = detectLanguage(raw)
  const actions: AssistantAction[] = []

  const mkReply = (
    text: string,
    patch: Partial<ConversationContext>,
    followUps: string[],
    useAboutMp3 = false
  ): AssistantReply => ({
    text,
    actions,
    nextContext: {
      ...ctx,
      ...patch,
      language: lang,
      previousQuestion: raw,
      history: pushHistory(ctx, raw, text),
    },
    followUps,
    useAboutMp3,
  })

  // 1. Stop / Repeat
  if (n === 'stop' || n.includes('stop speaking') || n.includes('stop listening') || n.includes('quiet') || n.includes('chup')) {
    actions.push({ type: 'stop' })
    return mkReply('Stopped. Click the microphone whenever you want to continue.', {}, ['Tell me about your projects', 'Where have you interned?'])
  }

  if (n.includes('repeat') || n.includes('say again') || n.includes('dobara')) {
    const last = [...ctx.history].reverse().find((m) => m.role === 'assistant')
    if (last) {
      return mkReply(last.text, {}, ['How does it work?', 'Tell me more'])
    }
  }

  // 2. Navigation shortcuts
  if (n === 'top' || n.includes('homepage') || n.includes('go home') || n.includes('scroll up') || n.includes('go up')) {
    actions.push({ type: 'scroll', target: 'top' })
    return mkReply('Taking you back to the top.', { currentTopic: 'general' }, ['Hear about me', 'Show projects'])
  }
  if (n === 'next' || n.includes('scroll down') || n.includes('go down')) {
    actions.push({ type: 'scroll', target: 'down' })
    return mkReply('Scrolling down.', {}, ['Show projects', 'Show résumé'])
  }
  if (n.includes('show works') || n.includes('works gallery') || n === 'works' || n.includes('my works') || n.includes('tell me about your work')) {
    actions.push({ type: 'scroll', target: '.works' })
    return mkReply(
      'Here is the Selected Works gallery. It covers four tracks: AI & LLM Systems (HalluciGuard, SmartApply AI, FinPilot), SaaS & Production (Caption AI and PolBol Platform), Key Achievements (including Top 10 out of 180 teams at the Agentic AI Hackathon 2026), and five verified Certifications & Technical Skills. Ask me to explain any project or achievement!',
      { currentTopic: 'project' },
      ['Explain HalluciGuard', 'Explain Caption AI', 'What are your achievements?']
    )
  }
  if (n.includes('download') && (n.includes('resume') || n.includes('cv') || n.includes('pdf'))) {
    actions.push({ type: 'download_resume' })
    return mkReply("Downloading Devashish Srivastava's resume PDF.", { currentTopic: 'general' }, ['Tell me about your internships', 'What are your skills?'])
  }
  if (n.includes('linkedin')) {
    actions.push({ type: 'open_url', target: PROFILE_KB.linkedin })
    return mkReply("Opening Devashish's LinkedIn profile.", { currentTopic: 'contact' }, ['Open GitHub', 'Contact info'])
  }
  if (n.includes('open github') || (n === 'github' && !ctx.lastProjectId)) {
    actions.push({ type: 'open_url', target: PROFILE_KB.github })
    return mkReply("Opening Devashish's GitHub profile.", { currentTopic: 'contact' }, ['Show projects', 'Tell me about Caption AI'])
  }
  if (n.includes('hire me') || n.includes('contact') || n.includes('email') || n.includes('reach you')) {
    actions.push({ type: 'scroll', target: '#contact' })
    return mkReply(
      `You can reach Devashish at ${PROFILE_KB.email}, on LinkedIn, or via WhatsApp at ${PROFILE_KB.phone}.`,
      { currentTopic: 'contact' },
      ['Open LinkedIn', 'Download resume']
    )
  }

  // 3. About / Self introduction
  if (
    n.includes('hear about me') ||
    n.includes('tell me about yourself') ||
    n.includes('about devashish') ||
    n.includes('who are you') ||
    n.includes('who is devashish') ||
    n.includes('introduce yourself')
  ) {
    actions.push({ type: 'scroll', target: 'top' })
    return mkReply(
      "Hello, I'm Devashish Srivastava, a Software Developer specializing in Generative AI, LLMs, RAG, and Machine Learning. I build intelligent applications and scalable backend systems, combining software engineering with artificial intelligence to solve real-world challenges.",
      { currentTopic: 'general' },
      ['Where have you interned?', 'Tell me about your projects', 'What are your skills?'],
      true
    )
  }

  // 4. Direct Project Match
  const matchedProj = findProject(n)
  if (matchedProj) {
    const wantsGithub = n.includes('github') || n.includes('repo') || n.includes('code') || n.includes('source')
    const wantsLive = n.includes('live') || n.includes('demo') || n.includes('deployed') || n.includes('deployment')
    if (wantsGithub) {
      actions.push({ type: 'open_url', target: matchedProj.githubUrl })
      return mkReply(`Opening ${matchedProj.title}'s GitHub repository.`, { currentTopic: 'project', lastProjectId: matchedProj.id }, ['How does it work?', 'What technologies did you use?'])
    }
    if (wantsLive) {
      if (matchedProj.demoUrl) {
        actions.push({ type: 'open_url', target: matchedProj.demoUrl })
        return mkReply(`${matchedProj.title} is live. Opening its deployment at ${matchedProj.demoUrl}.`, { currentTopic: 'project', lastProjectId: matchedProj.id }, ['What technologies did you use?', 'Open its GitHub'])
      }
      return mkReply(`${matchedProj.title} does not currently have a verified public live deployment URL, but its source code is on GitHub.`, { currentTopic: 'project', lastProjectId: matchedProj.id }, ['Open its GitHub', 'How does it work?'])
    }

    actions.push({ type: 'scroll', target: '#projects' })
    actions.push({ type: 'open_project', project: matchedProj })
    const summaryParts = [
      `${matchedProj.title} — ${matchedProj.tagline}.`,
      matchedProj.overview,
      `It works using ${matchedProj.workingMethodology.slice(0, 2).join('; ')}.`,
      `Key features include ${matchedProj.coreFeatures.slice(0, 2).join(' and ')}.`,
      `Tech stack: ${matchedProj.techStack.slice(0, 5).join(', ')}.`,
    ]
    return mkReply(
      summaryParts.join(' '),
      { currentTopic: 'project', lastProjectId: matchedProj.id },
      ['How does it work?', 'What technologies did you use?', 'Show me its GitHub repository']
    )
  }

  // 5. Contextual Follow-ups on Last Project
  const lastProj = ctx.lastProjectId ? PROJECTS_KB.find((p) => p.id === ctx.lastProjectId) : undefined
  if (lastProj && ctx.currentTopic === 'project') {
    if (n.includes('how does it work') || n.includes('workflow') || n.includes('methodology') || n.includes('kaise kaam')) {
      return mkReply(
        `${lastProj.title} works as follows: ${lastProj.workingMethodology.join('. ')}.`,
        { currentTopic: 'project', lastProjectId: lastProj.id },
        ['What technologies did you use?', 'What problem does it solve?', 'Is it deployed?']
      )
    }
    if (n.includes('architecture') || n.includes('design')) {
      return mkReply(
        `${lastProj.title}'s architecture uses: ${lastProj.architecture.join('; ')}.`,
        { currentTopic: 'project', lastProjectId: lastProj.id },
        ['What technologies did you use?', 'Tell me more']
      )
    }
    if (n.includes('database') || n.includes('db')) {
      const dbs = lastProj.techStack.filter((t) => /postgres|supabase|mongo|sql|dbms/i.test(t))
      return mkReply(
        dbs.length > 0
          ? `${lastProj.title} uses ${dbs.join(' and ')} for data storage.`
          : `No specific database is documented for ${lastProj.title}. Its stack is ${lastProj.techStack.join(', ')}.`,
        { currentTopic: 'project', lastProjectId: lastProj.id },
        ['How does it work?', 'Is it deployed?']
      )
    }
    if (n.includes('tech') || n.includes('stack') || n.includes('language') || n.includes('used')) {
      return mkReply(
        `${lastProj.title} is built with ${lastProj.techStack.join(', ')}.`,
        { currentTopic: 'project', lastProjectId: lastProj.id },
        ['How does it work?', 'Show me its GitHub repository']
      )
    }
    if (n.includes('problem') || n.includes('why')) {
      return mkReply(
        `${lastProj.title} addresses this problem: ${lastProj.problemStatement}`,
        { currentTopic: 'project', lastProjectId: lastProj.id },
        ['How does it work?', 'What technologies did you use?']
      )
    }
    if (n.includes('deployed') || n.includes('live') || n.includes('demo')) {
      return mkReply(
        lastProj.demoUrl
          ? `Yes, ${lastProj.title} is deployed live at ${lastProj.demoUrl}.`
          : `${lastProj.title} does not have a verified public live deployment listed right now, though its repository is on GitHub.`,
        { currentTopic: 'project', lastProjectId: lastProj.id },
        ['Show me its GitHub repository', 'Tell me about another project']
      )
    }
    if (n.includes('github') || n.includes('repo') || n.includes('source')) {
      actions.push({ type: 'open_url', target: lastProj.githubUrl })
      return mkReply(`Opening ${lastProj.title}'s GitHub repository.`, { currentTopic: 'project', lastProjectId: lastProj.id }, ['Tell me about another project'])
    }
    if (n.includes('role') || n.includes('contribution') || n.includes('tell me more')) {
      return mkReply(
        `For ${lastProj.title}, Devashish contributed: ${lastProj.contribution} Key features include ${lastProj.coreFeatures.slice(0, 3).join('; ')}.`,
        { currentTopic: 'project', lastProjectId: lastProj.id },
        ['What technologies did you use?', 'Is it deployed?']
      )
    }
  }

  // 6. Specific Internship Match
  const matchedIntern = findInternship(n)
  if (matchedIntern) {
    const targetMap: Record<string, string> = {
      polbol: '[data-point="focus-4"]',
      'ai-tech-gen': '[data-point="focus-3"]',
      skillinfytech: '[data-point="focus-2"]',
    }
    actions.push({ type: 'scroll', target: targetMap[matchedIntern.id] || '.resume' })
    return mkReply(
      `${matchedIntern.summary} Responsibilities include: ${matchedIntern.responsibilities.slice(0, 2).join(' ')}`,
      { currentTopic: 'internship', lastInternshipId: matchedIntern.id },
      ['Tell me about your other internships', 'What are your skills?']
    )
  }

  // Contextual follow-up on last internship
  const lastIntern = ctx.lastInternshipId ? INTERNSHIPS_KB.find((i) => i.id === ctx.lastInternshipId) : undefined
  if (lastIntern && ctx.currentTopic === 'internship' && (n.includes('role') || n.includes('responsibilit') || n.includes('tell me more') || n.includes('what did you do'))) {
    return mkReply(
      `As ${lastIntern.role} at ${lastIntern.company}, Devashish worked on: ${lastIntern.responsibilities.join(' ')}`,
      { currentTopic: 'internship', lastInternshipId: lastIntern.id },
      ['Tell me about your projects', 'What is your education?']
    )
  }

  // 7. General Internship / Work Experience intent (English + Hinglish)
  if (
    n.includes('internship') ||
    n.includes('intern') ||
    n.includes('experience') ||
    n.includes('worked') ||
    n.includes('companies') ||
    n.includes('company') ||
    n.includes('kaha kaam') ||
    n.includes('experience')
  ) {
    actions.push({ type: 'scroll', target: '[data-point="focus-2"]' })
    return mkReply(
      'Devashish has completed three internships: Software Development Intern at PolBol Media LLP (Nov 2026 – Present), MERN Stack Developer Intern at AI Tech Gen Technologies (Aug 2026), and Machine Learning Intern at SkillInfyTech IT Solutions (June 2026). Would you like details on any specific one?',
      { currentTopic: 'internship', lastInternshipId: 'polbol' },
      ['Tell me about PolBol', 'Tell me about AI Tech Gen', 'Tell me about SkillInfyTech']
    )
  }

  // 8. CGPA / Education
  if (n.includes('cgpa') || n.includes('gpa') || n.includes('grade') || n.includes('marks') || n.includes('score') || n.includes('percentage')) {
    actions.push({ type: 'scroll', target: '[data-point="focus-1"]' })
    return mkReply(
      'Devashish has a CGPA of 8.4 out of 10 in his B.Tech in Data Science at IILM University, Greater Noida.',
      { currentTopic: 'education' },
      ['Tell me about your internships', 'What are your certifications?']
    )
  }
  if (n.includes('education') || n.includes('college') || n.includes('university') || n.includes('iilm') || n.includes('degree') || n.includes('study') || n.includes('btech') || n.includes('b tech')) {
    actions.push({ type: 'scroll', target: '[data-point="focus-1"]' })
    return mkReply(PROFILE_KB.education.summary, { currentTopic: 'education' }, ['What is your CGPA?', 'Tell me about your internships'])
  }

  // 9. Skills
  if (n.includes('skill') || n.includes('technolog') || n.includes('tech stack') || n.includes('languages')) {
    actions.push({ type: 'scroll', target: '[data-point="focus-1"]' })
    return mkReply(
      'Devashish specializes in Python, TypeScript, JavaScript, Next.js, React, Node.js, Express, FastAPI, PostgreSQL, Supabase, MongoDB, Generative AI, LLMs, RAG, LangChain, and scikit-learn.',
      { currentTopic: 'skills' },
      ['Show AI projects', 'Tell me about HalluciGuard']
    )
  }

  // 10. Certifications & Achievements
  if (n.includes('certification') || n.includes('certificate')) {
    actions.push({ type: 'scroll', target: '[data-point="focus-5"]' })
    return mkReply(
      `Devashish holds five certifications: ${PROFILE_KB.certifications.join('; ')}.`,
      { currentTopic: 'certifications' },
      ['What are your achievements?', 'Show projects']
    )
  }
  if (n.includes('achievement') || n.includes('hackathon') || n.includes('award')) {
    actions.push({ type: 'scroll', target: '[data-point="focus-5"]' })
    return mkReply(PROFILE_KB.achievements[0], { currentTopic: 'achievements' }, ['Tell me about FinPilot', 'Show AI projects'])
  }

  // 11. Résumé general
  if (n.includes('resume') || n.includes('résumé') || n.includes('cv')) {
    actions.push({ type: 'scroll', target: '.resume' })
    return mkReply(
      "Here is Devashish's résumé timeline covering his B.Tech at IILM University, three internships, five certifications, and achievements. Say 'download resume' anytime for the PDF.",
      { currentTopic: 'general' },
      ['Download resume', 'Tell me about your internships', 'What is your CGPA?']
    )
  }

  // 12. Category-specific project filtering
  const categoryRules: Array<{ keywords: string[]; category: ProjectCategory }> = [
    { keywords: ['machine learning', 'ml project', 'ml'], category: 'Machine Learning' },
    { keywords: ['ai project', 'llm project', 'genai project', 'ai', 'llm', 'genai', 'generative'], category: 'AI & LLM' },
    { keywords: ['full stack', 'fullstack', 'mern'], category: 'Full Stack' },
    { keywords: ['saas', 'product'], category: 'SaaS & Products' },
    { keywords: ['backend', 'api'], category: 'Backend & APIs' },
    { keywords: ['data science', 'data analysis', 'analytics', 'visualization'], category: 'Data Science' },
    { keywords: ['automation', 'bot'], category: 'Automation' },
    { keywords: ['database', 'dbms', 'sql'], category: 'Database' },
  ]
  for (const rule of categoryRules) {
    if (rule.keywords.some((kw) => n.includes(kw))) {
      actions.push({ type: 'filter', category: rule.category })
      actions.push({ type: 'scroll', target: '#projects' })
      const matches = PROJECTS_KB.filter((p) => p.categories.includes(rule.category as Exclude<ProjectCategory, 'All'>))
      return mkReply(
        `Showing ${matches.length} ${rule.category} projects, including ${matches.slice(0, 3).map((m) => m.title).join(', ')}. Ask me to explain any one of them!`,
        { currentTopic: 'project' },
        matches.slice(0, 3).map((m) => `Explain ${m.title}`)
      )
    }
  }

  // 13. General Projects overview (always navigate & explain in sync)
  if (n.includes('project')) {
    actions.push({ type: 'filter', category: 'All' })
    actions.push({ type: 'scroll', target: '#projects' })
    return mkReply(
      'Here are Devashish’s featured projects: HalluciGuard (LLM reliability middleware), Caption AI (healthcare SaaS on Next.js and Supabase), SmartApply AI (FastAPI + Chrome extension), and FinPilot (Top 10 at Agentic AI Hackathon 2026). Which one would you like me to explain?',
      { currentTopic: 'project' },
      ['Explain HalluciGuard', 'Explain Caption AI', 'Explain SmartApply AI']
    )
  }

  // 14. Honest unknown fallback (never hallucinate)
  return mkReply(
    "That isn't documented in Devashish's verified portfolio right now. You can ask about his internships (PolBol, AI Tech Gen, SkillInfyTech), projects (HalluciGuard, Caption AI, SmartApply AI, FinPilot), skills, education, or CGPA.",
    {},
    ['Tell me about your internships', 'Tell me about your projects', 'What is your CGPA?']
  )
}

/**
 * Generates a response using an optional backend LLM endpoint (/api/assistant) when configured,
 * with AbortController cancellation and instant verified local knowledge-base fallback.
 */
export async function generateAssistantReply(
  rawInput: string,
  ctx: ConversationContext,
  signal: AbortSignal
): Promise<AssistantReply> {
  const local = buildLocalReply(rawInput, ctx)

  // Only attempt optional backend LLM if explicitly enabled via non-secret env flag
  const useBackend = import.meta.env.VITE_USE_ASSISTANT_API === 'true'
  if (!useBackend) {
    return local
  }

  try {
    const res = await fetch('/api/assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: rawInput, context: ctx }),
      signal,
    })
    if (!res.ok) return local
    const data = (await res.json()) as { text?: string }
    if (data.text && !signal.aborted) {
      return {
        ...local,
        text: data.text,
        nextContext: {
          ...local.nextContext,
          history: pushHistory(ctx, rawInput, data.text),
        },
      }
    }
    return local
  } catch {
    return local
  }
}
