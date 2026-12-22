import { VERIFIED_PROJECTS, type ProjectItem } from './projects'

export interface InternshipInfo {
  id: string
  company: string
  aliases: string[]
  role: string
  period: string
  mode: string
  summary: string
  responsibilities: string[]
}

export interface KnowledgeProject extends ProjectItem {
  aliases: string[]
  workingMethodology: string[]
  contribution: string
}

export const PROFILE_KB = {
  name: 'Devashish Srivastava',
  title: 'Software Developer',
  location: 'Greater Noida, India',
  email: 'devashishsri08@gmail.com',
  phone: '+91-8726285535',
  github: 'https://github.com/08DevashishSrivastava',
  linkedin: 'https://www.linkedin.com/in/devashish-srivastava-844423313',
  resumePdf: 'resume/Devashish_Srivastava_Resume.pdf',
  intro:
    "Devashish Srivastava is a Software Developer specializing in Generative AI, LLMs, RAG, LangChain, Machine Learning, and Full-Stack Development with Python, FastAPI, Node.js, Next.js, and TypeScript.",
  education: {
    institution: 'IILM University, Greater Noida',
    degree: 'B.Tech in Data Science',
    period: '2023 – 2027',
    cgpa: '8.4/10',
    summary:
      'Devashish is pursuing a B.Tech in Data Science at IILM University, Greater Noida (2023–2027) with a CGPA of 8.4 out of 10.',
  },
  skills: {
    languages: ['Python', 'JavaScript', 'TypeScript', 'C++', 'SQL', 'HTML5', 'CSS3'],
    frontend: ['React.js', 'Next.js', 'HTML', 'CSS', 'Responsive Design'],
    backend: ['Node.js', 'Express.js', 'FastAPI', 'RESTful APIs', 'CRUD Operations', 'OTP-based Authentication'],
    mlAndAi: ['Generative AI', 'LLMs', 'RAG', 'LangChain', 'OpenAI API', 'Gemini', 'Ollama', 'Pandas', 'NumPy', 'scikit-learn', 'NLP (Sentiment Analysis)'],
    databases: ['PostgreSQL', 'Supabase', 'MongoDB', 'Mongoose', 'SQLAlchemy', 'Alembic'],
    tools: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Postman', 'AWS (Fundamentals)', 'Vercel'],
    concepts: ['Data Structures and Algorithms', 'OOP', 'MVC Architecture', 'Version Control', 'Code Review'],
  },
  certifications: [
    'NPTEL – Cloud Computing (75%)',
    'Model Context Protocol: Advanced | Anthropic',
    'Neo4j Certified Professional | Neo4j',
    'Oracle Cloud Application Foundation Certified Implementation Specialist | Oracle',
    'Mendix Rapid Developer | Mendix',
  ],
  achievements: [
    'Led a team to a Top 10 position among 180 teams at the Agentic AI Hackathon (2026), building FinPilot, an AI-powered personal finance decision-support system.',
    'Engineered a hallucination-prevention layer in SmartApply AI that verifies AI-generated claims against a candidate’s verified profile, backed by 157+ automated pytest tests.',
    'Implemented production-grade security in Caption AI, including Row-Level Security across 17 PostgreSQL tables and AES-256-GCM credential encryption, for a live multi-tenant SaaS.',
  ],
}

export const INTERNSHIPS_KB: InternshipInfo[] = [
  {
    id: 'polbol',
    company: 'PolBol Media LLP',
    aliases: ['polbol', 'pol bol', 'poll', 'current internship', 'latest internship'],
    role: 'Software Development Intern',
    period: 'Nov 2026 – Present',
    mode: 'India',
    summary:
      'At PolBol Media LLP (Nov 2026 – Present), Devashish works as a Software Development Intern building and maintaining features on PolBol, India’s live public-opinion intelligence platform.',
    responsibilities: [
      'Develop and maintain features covering polls, awards, ratings, and OTP-verified voting.',
      'Build and enhance modules across the public website and admin panel within agreed deadlines.',
      'Collaborate with the Technology Lead through regular code reviews and mentor catch-ups.',
      'Handle verified user data (mobile numbers, demographics) under strict data-privacy and security guidelines using Git.',
    ],
  },
  {
    id: 'ai-tech-gen',
    company: 'AI Tech Gen Technologies',
    aliases: ['ai tech gen', 'aitechgen', 'mern intern', 'mern stack'],
    role: 'MERN Stack Developer Intern',
    period: 'Aug 2026',
    mode: 'Remote · 1 Month',
    summary:
      'At AI Tech Gen Technologies (Aug 2026), Devashish worked as a MERN Stack Developer Intern building responsive React.js interfaces, RESTful Node.js/Express APIs, and MongoDB schemas.',
    responsibilities: [
      'Developed responsive user interfaces using React.js with reusable components, state management, and React Hooks.',
      'Built RESTful APIs with Node.js and Express.js for CRUD operations and client-server communication.',
      'Designed MongoDB schemas with Mongoose, tested endpoints with Postman, and collaborated via Git/GitHub.',
    ],
  },
  {
    id: 'skillinfytech',
    company: 'SkillInfyTech IT Solutions Pvt. Ltd.',
    aliases: ['skillinfytech', 'skill infy', 'skillinfy', 'ml intern', 'machine learning intern'],
    role: 'Machine Learning Intern',
    period: 'June 2026',
    mode: 'Remote · 1 Month',
    summary:
      'At SkillInfyTech IT Solutions (June 2026), Devashish worked as a Machine Learning Intern training and tuning supervised learning models with scikit-learn, Pandas, and NumPy.',
    responsibilities: [
      'Built and trained supervised regression and classification models using scikit-learn.',
      'Evaluated performance using accuracy, precision, recall, and F1-score, and tuned models to improve results.',
      'Performed data cleaning and feature engineering with Python, Pandas, and NumPy, and documented end-to-end ML workflows.',
    ],
  },
]

const PROJECT_ALIASES: Record<string, string[]> = {
  halluciguard: ['halluciguard', 'halluci guard', 'hallucination', 'hallucination guard', 'halluci'],
  'caption-ai': ['caption ai', 'captionai', 'caption', 'healthcare saas', 'saas'],
  'smartapply-ai': ['smartapply ai', 'smartapply', 'smart apply', 'job application', 'resume parser'],
  finpilot: ['finpilot', 'fin pilot', 'finance', 'hackathon project', 'personal finance'],
  rapido: ['rapido', 'ride booking', 'ride app'],
  devstore: ['devstore', 'dev store', 'ecommerce', 'e-commerce', 'streamlit dashboard'],
  'whatsapp-scheduler': ['whatsapp', 'whatshapp', 'scheduler', 'whatsapp bot'],
  'ipl-data-analysis': ['ipl', 'cricket', 'matplotlib', 'seaborn'],
  'banking-management-system': ['banking', 'bank management', 'er diagram', 'dbms project'],
  'codesense-ai': ['codesense', 'code sense', 'coding error'],
  'pack-check': ['pack check', 'pack-check', 'legal metrology', 'metro check'],
  'voice-agent': ['voice agent', 'business voice'],
  'movie-recommendation-system': ['movie', 'recommender', 'recommendation'],
  'house-price-prediction': ['house price', 'housing', 'xgboost'],
  'vehicle-detection-opencv': ['vehicle', 'car detection', 'yolo', 'opencv'],
}

export const PROJECTS_KB: KnowledgeProject[] = VERIFIED_PROJECTS.map((p) => ({
  ...p,
  aliases: PROJECT_ALIASES[p.id] || [p.title.toLowerCase()],
  workingMethodology: p.architecture.length > 0 ? p.architecture : p.coreFeatures,
  contribution: p.implementationHighlights[0] || `Designed and implemented ${p.title} using ${p.techStack.slice(0, 4).join(', ')}.`,
}))
