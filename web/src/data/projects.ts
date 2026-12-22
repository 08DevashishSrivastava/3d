export const PROJECT_CATEGORIES = [
  'All',
  'AI & LLM',
  'Machine Learning',
  'Full Stack',
  'SaaS & Products',
  'Backend & APIs',
  'Data Science',
  'Automation',
  'Database',
] as const

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]
export type ProjectCategoryTag = Exclude<ProjectCategory, 'All'>

export interface ProjectItem {
  id: string
  slug: string
  title: string
  tagline: string
  description: string
  categories: ProjectCategoryTag[]
  featured: boolean
  featuredOrder?: number
  status?: string
  techStack: string[]
  githubUrl: string
  demoUrl?: string
  screenshots?: string[]
  updatedAt?: string
  overview: string
  problemStatement: string
  proposedSolution: string
  coreFeatures: string[]
  architecture: string[]
  implementationHighlights: string[]
  testingAndSecurity?: string[]
  installation?: string[]
}

export const VERIFIED_PROJECTS: ProjectItem[] = [
  {
    id: 'halluciguard',
    slug: 'halluciguard',
    title: 'HalluciGuard',
    tagline: 'LLM Reliability & Hallucination Detection Middleware',
    description:
      'Provider-agnostic LLM reliability middleware that extracts factual claims from model responses and assigns per-claim trust scores using multi-signal verification and RAG cross-referencing.',
    categories: ['AI & LLM', 'Backend & APIs'],
    featured: true,
    featuredOrder: 1,
    status: 'Completed',
    techStack: ['Python', 'LLM APIs', 'RAG', 'LangChain', 'OpenAI', 'Gemini', 'Ollama'],
    githubUrl: 'https://github.com/08DevashishSrivastava/HalluciGuard-main',
    overview:
      'HalluciGuard acts as a reliability middleware layer between LLM providers and production applications, scoring factual claims before outputs reach end users.',
    problemStatement:
      'Large Language Models frequently generate plausible-sounding but factually unsupported statements (hallucinations), creating high risk in enterprise and knowledge-grounded workflows.',
    proposedSolution:
      'Decomposes LLM outputs into atomic factual claims and evaluates each claim via self-consistency checks, linguistic heuristics, and RAG cross-referencing against source documents.',
    coreFeatures: [
      'Atomic factual claim extraction from arbitrary LLM responses',
      'Per-claim trust scoring with multi-signal verification',
      'RAG cross-referencing against verified source documents',
      'Provider-agnostic integration for OpenAI, Gemini, and Ollama',
      'Risk-level classification into SAFE, MEDIUM, and CRITICAL tiers',
    ],
    architecture: [
      'Provider-agnostic LLM adapter layer (OpenAI / Gemini / Ollama)',
      'Claim decomposition & linguistic heuristic analyzer',
      'RAG evidence retriever & cross-reference scorer',
      'Risk classifier emitting SAFE / MEDIUM / CRITICAL verdicts',
    ],
    implementationHighlights: [
      'Unified middleware interface allowing drop-in verification across multiple LLM backends',
      'Combines deterministic linguistic heuristics with semantic RAG grounding',
    ],
  },
  {
    id: 'caption-ai',
    slug: 'caption-ai',
    title: 'Caption AI',
    tagline: 'AI-Powered Healthcare Social Media SaaS',
    description:
      'Multi-tenant SaaS built with Next.js 16, TypeScript, Supabase, and OpenAI GPT-4o that generates clinic-specific social media captions with 17-table Row-Level Security and AES-256-GCM encryption.',
    categories: ['SaaS & Products', 'AI & LLM', 'Full Stack', 'Database'],
    featured: true,
    featuredOrder: 2,
    status: 'Live',
    techStack: ['Next.js 16', 'TypeScript', 'Supabase', 'PostgreSQL', 'OpenAI GPT-4o', 'Zod', 'Kotlin'],
    githubUrl: 'https://github.com/08DevashishSrivastava/SAAS',
    demoUrl: 'https://saas-pikn.vercel.app',
    updatedAt: '2026-10-25',
    overview:
      'A production multi-tenant SaaS deployed on Vercel that helps healthcare clinics generate compliant, brand-aligned social media captions alongside a 365-day publishing heatmap and native Android companion app.',
    problemStatement:
      'Healthcare practices need consistent, clinically accurate social media content while enforcing strict tenant data isolation and protecting third-party API credentials.',
    proposedSolution:
      'Built a Next.js 16 App Router SaaS backed by Supabase PostgreSQL with 17 RLS-protected tables, AES-256-GCM encrypted credential storage, and GPT-4o caption generation.',
    coreFeatures: [
      'Clinic-specific social media caption generation powered by OpenAI GPT-4o',
      '365-day activity heatmap and publishing streak tracking via PostgreSQL RPC',
      'Responsive web app, installable PWA, and native Android APK (Kotlin + Jetpack Compose)',
      '8 validated REST API routes with Zod request/response schemas',
    ],
    architecture: [
      'Next.js 16 (App Router) + TypeScript frontend & API layer on Vercel',
      'Supabase PostgreSQL schema with 17 tables and daily aggregation RPC',
      'Native Android companion built with Kotlin & Jetpack Compose',
    ],
    implementationHighlights: [
      'Strict TypeScript and ESLint enforcement across all modules',
      'Cross-platform delivery spanning Web, PWA, and Android APK',
    ],
    testingAndSecurity: [
      'Row-Level Security (RLS) enforced across all 17 Supabase PostgreSQL tables for tenant isolation',
      'AES-256-GCM encryption at rest for third-party API credentials',
      '20 automated unit tests covering encryption, Zod schema validation, and streak logic',
    ],
  },
  {
    id: 'smartapply-ai',
    slug: 'smartapply-ai',
    title: 'SmartApply AI',
    tagline: 'Intelligent Job Application Assistant',
    description:
      'Chrome extension and FastAPI backend that parses PDF/DOCX resumes into structured PostgreSQL profiles and generates verified, hallucination-free job application answers backed by 157+ pytest tests.',
    categories: ['AI & LLM', 'Full Stack', 'Backend & APIs', 'Automation'],
    featured: true,
    featuredOrder: 3,
    status: 'In Progress',
    techStack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'OpenAI API', 'Chrome Extension', 'pytest'],
    githubUrl: 'https://github.com/08DevashishSrivastava/Smart_Apply',
    updatedAt: '2026-09-15',
    overview:
      'SmartApply AI pairs a Manifest V3 Chrome Extension with a modular FastAPI backend to parse candidate resumes and auto-fill tailored, factually verified job application responses.',
    problemStatement:
      'Repetitive job application forms waste candidate time, while naive AI autofill tools risk fabricating skills or experience not present on the resume.',
    proposedSolution:
      'Implemented a deterministic PDF/DOCX resume parsing pipeline into PostgreSQL and an OpenAI-backed answer engine with claim verification against the stored candidate profile.',
    coreFeatures: [
      'Manifest V3 Chrome Extension popup for resume upload and form assistance',
      'Deterministic PDF (pypdf) and DOCX (python-docx) resume parsing pipeline',
      'OpenAI answer generation with claim verification against verified profile data',
      'PostgreSQL persistence with SQLAlchemy ORM and Alembic migrations',
    ],
    architecture: [
      'Chrome Extension (Manifest V3) communicating over CORS with FastAPI',
      'API Layer (app/api/v1/endpoints) + Service Layer (PDF/DOCX extractors, Section Detector, Profile Extractor)',
      'PostgreSQL database managed via SQLAlchemy 2.0 and Alembic',
    ],
    implementationHighlights: [
      'Modular extractor pipeline separating raw text cleaning, section detection, and structured profile mapping',
      'Claim-verification layer prevents unsupported skills or experience from appearing in responses',
    ],
    testingAndSecurity: [
      '157+ automated pytest tests using mock LLM providers for deterministic AI testing',
    ],
    installation: [
      'pip install -r requirements.txt',
      'alembic upgrade head',
      'uvicorn app.main:app --reload',
    ],
  },
  {
    id: 'finpilot',
    slug: 'finpilot',
    title: 'FinPilot',
    tagline: 'AI-Powered Personal Finance Decision-Support System',
    description:
      'AI-powered personal finance platform featuring cash-flow analytics, budgets, anomaly detection, and an AI assistant chat. Built with React, TypeScript, FastAPI, and SQLAlchemy; Top 10 / 180 teams at Agentic AI Hackathon 2026.',
    categories: ['AI & LLM', 'Full Stack', 'Backend & APIs', 'SaaS & Products'],
    featured: true,
    featuredOrder: 4,
    status: 'Hackathon Top 10 / 180',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'SQLAlchemy', 'JWT', 'OpenAI'],
    githubUrl: 'https://github.com/08DevashishSrivastava/Billing-Project',
    updatedAt: '2026-09-20',
    overview:
      'FinPilot is a full-stack personal finance decision-support system that led a team to a Top 10 finish among 180 teams at the Agentic AI Hackathon (2026).',
    problemStatement:
      'Individuals struggle to synthesize fragmented transaction logs, recurring subscriptions, and budget targets into actionable financial decisions.',
    proposedSolution:
      'Combined a glassmorphic React/TypeScript fintech dashboard with a FastAPI analytics engine, anomaly detection, and an AI assistant chat powered by deterministic analytics and optional OpenAI tools.',
    coreFeatures: [
      'KPI dashboard with cash-flow trends and category breakdowns',
      'Searchable, paginated transaction ledger with recategorization',
      'Budgets, financial goals, and recurring subscription detection',
      'Automated financial insights, anomaly detection, and AI assistant chat',
    ],
    architecture: [
      'Frontend: React + Vite + TypeScript with Tailwind CSS',
      'Backend: FastAPI + SQLAlchemy (SQLite for dev, PostgreSQL-compatible)',
      'Auth: bcrypt password hashing + JWT authentication',
    ],
    implementationHighlights: [
      'Deterministic analytics fallback ensures the AI assistant remains reliable even without external LLM calls',
      'Top 10 among 180 competing teams at Agentic AI Hackathon 2026',
    ],
    testingAndSecurity: [
      'Password hashing with bcrypt and stateless JWT session tokens',
    ],
  },
  {
    id: 'rapido',
    slug: 'rapido',
    title: 'Rapido',
    tagline: 'MERN Stack Ride Booking Application',
    description:
      'Full-stack ride-request application built with a React/Vite frontend, Express.js REST API, and MongoDB database storing rider pickup, destination, vehicle selection, and request status.',
    categories: ['Full Stack', 'Backend & APIs', 'Database'],
    featured: true,
    featuredOrder: 5,
    status: 'Completed',
    techStack: ['React', 'Vite', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT'],
    githubUrl: 'https://github.com/08DevashishSrivastava/Rapido',
    updatedAt: '2026-10-20',
    overview:
      'A MERN-stack ride-booking web application implementing user accounts, vehicle selection, and persistent ride-request workflows.',
    problemStatement:
      'Needed a structured full-stack ride-request workflow connecting a responsive React client to persistent MongoDB ride and account models.',
    proposedSolution:
      'Built a decoupled React/Vite frontend and Express.js + MongoDB backend with JWT-authenticated user flows and Mongoose schemas.',
    coreFeatures: [
      'Rider pickup and destination selection workflow',
      'Vehicle type selection and ride request status persistence',
      'User and account models backed by MongoDB and Mongoose',
      'JWT-based authentication configured via environment variables',
    ],
    architecture: [
      'Frontend: React + Vite SPA',
      'Backend: Node.js + Express REST API',
      'Database: MongoDB via Mongoose',
    ],
    implementationHighlights: [
      'Clean separation of backend and frontend packages with environment-based DB_CONNECT and JWT_SECRET configuration',
    ],
    installation: [
      'cd backend && npm install && cp .env.example .env',
      'cd frontend && npm install && npm run dev',
    ],
  },
  {
    id: 'devstore',
    slug: 'devstore',
    title: 'DevStore',
    tagline: 'E-Commerce & Analytics Dashboard',
    description:
      'Interactive Python e-commerce web application and analytics dashboard built with Streamlit, Pandas, NumPy, and Plotly featuring cart management, checkout, KPI cards, and weekly sales charts.',
    categories: ['Data Science', 'Full Stack', 'SaaS & Products'],
    featured: true,
    featuredOrder: 6,
    status: 'Completed',
    techStack: ['Python', 'Streamlit', 'Pandas', 'NumPy', 'Plotly', 'CSS'],
    githubUrl: 'https://github.com/08DevashishSrivastava/smart-ecommerce-dashboard-streamlit-',
    screenshots: [
      'https://raw.githubusercontent.com/08DevashishSrivastava/smart-ecommerce-dashboard-streamlit-/main/assets/dashboard.png',
      'https://raw.githubusercontent.com/08DevashishSrivastava/smart-ecommerce-dashboard-streamlit-/main/assets/ecommerce.png',
    ],
    updatedAt: '2026-03-26',
    overview:
      'DevStore combines a dark-themed interactive e-commerce storefront with a real-time sales analytics dashboard built entirely in Python with Streamlit.',
    problemStatement:
      'Demonstrates building a unified shopping experience and live business intelligence dashboard in Python without heavy multi-service overhead.',
    proposedSolution:
      'Leveraged Streamlit state management, Plotly interactive charts, and custom CSS styling to deliver both storefront cart/checkout flows and executive KPI views.',
    coreFeatures: [
      'Product catalog with pricing, add-to-cart, quantity controls, and checkout',
      'Executive KPI cards tracking Sales, Orders, and Customers',
      'Interactive sales graphs and weekly analytics powered by Plotly',
      'Custom dark-theme CSS card-based responsive layout',
    ],
    architecture: [
      'Single-runtime Streamlit application combining UI, state, and analytics',
      'Data processing with Pandas and NumPy; charts with Plotly',
    ],
    implementationHighlights: [
      'Includes verified dashboard and storefront screenshots in repository assets',
    ],
  },
  {
    id: 'whatsapp-scheduler',
    slug: 'whatsapp-scheduler',
    title: 'WhatsApp Message Scheduler',
    tagline: 'Automated Scheduled Messaging CLI Bot',
    description:
      'Python automation tool using the Twilio WhatsApp API and datetime scheduling to queue and deliver WhatsApp messages at any future date and time with real-time countdown and error handling.',
    categories: ['Automation', 'Backend & APIs'],
    featured: true,
    featuredOrder: 7,
    status: 'Completed',
    techStack: ['Python', 'Twilio API', 'Datetime', 'CLI'],
    githubUrl: 'https://github.com/08DevashishSrivastava/whatshapp-bot',
    updatedAt: '2026-06-11',
    overview:
      'A Python CLI automation utility that schedules and dispatches WhatsApp messages via the Twilio API at user-specified timestamps.',
    problemStatement:
      'Manual follow-ups and reminders at exact future times are error-prone without lightweight programmable scheduling.',
    proposedSolution:
      'Built a Python scheduler with international phone number validation, real-time countdown display, and Twilio API error handling.',
    coreFeatures: [
      'Schedule WhatsApp messages for any future date and time',
      'International phone number support and input validation',
      'Real-time terminal countdown until message dispatch',
      'Graceful error handling for invalid inputs and API failures',
    ],
    architecture: [
      'Python CLI entrypoint (main.py) integrating Twilio REST client and datetime/time scheduling',
    ],
    implementationHighlights: [
      'Clean, dependency-light automation script with robust input validation',
    ],
  },
  {
    id: 'ipl-data-analysis',
    slug: 'ipl-data-analysis',
    title: 'IPL Data Visualization & Analysis',
    tagline: 'Exploratory Data Analysis on Cricket Delivery Data',
    description:
      'Exploratory Data Analysis (EDA) and visual storytelling on the Indian Premier League (IPL) delivery dataset using Python, Pandas, NumPy, Matplotlib, and Seaborn.',
    categories: ['Data Science', 'Machine Learning'],
    featured: true,
    featuredOrder: 8,
    status: 'Completed',
    techStack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'EDA'],
    githubUrl: 'https://github.com/08DevashishSrivastava/Project-Analysis-with-Matplotlib-and-Seaborn',
    updatedAt: '2026-04-12',
    overview:
      'Comprehensive exploratory data analysis extracting player, team, and match-level insights from ball-by-ball IPL delivery data.',
    problemStatement:
      'Raw ball-by-ball cricket datasets contain thousands of noisy records that obscure scoring trends and player consistency.',
    proposedSolution:
      'Performed structured data cleaning, aggregation, and multi-chart visualization using Pandas, NumPy, Matplotlib, and Seaborn.',
    coreFeatures: [
      'Data cleaning and preprocessing on IPL delivery datasets',
      'Player and match performance aggregations',
      'Trend and distribution visualizations with Matplotlib and Seaborn',
    ],
    architecture: [
      'Python EDA pipeline transforming raw CSV delivery logs into statistical visual insights',
    ],
    implementationHighlights: [
      'Clear visual breakdown of run rates, wicket patterns, and match trends',
    ],
  },
  {
    id: 'banking-management-system',
    slug: 'banking-management-system',
    title: 'Banking Management System',
    tagline: 'Relational Database Architecture & ER Modeling',
    description:
      'Structured DBMS project modeling core banking operations—customers, accounts, transactions, payments, and staff—through normalized relational schemas and an Entity-Relationship (ER) diagram.',
    categories: ['Database', 'Backend & APIs'],
    featured: true,
    featuredOrder: 9,
    status: 'Completed',
    techStack: ['DBMS', 'SQL', 'ER Modeling', 'Relational Schema'],
    githubUrl: 'https://github.com/08DevashishSrivastava/Banking-Mangement-System-Data-Base-Project-ER-diagram',
    updatedAt: '2026-04-30',
    overview:
      'A relational database design project demonstrating 1:1, 1:M, and M:N entity relationships across core banking workflows.',
    problemStatement:
      'Core banking systems require strict referential integrity across accounts, customers, transactions, payments, and branch staff.',
    proposedSolution:
      'Designed a comprehensive Entity-Relationship (ER) diagram and normalized relational schema enforcing cardinality and key constraints.',
    coreFeatures: [
      'Full Entity-Relationship (ER) diagram for banking domain entities',
      'Models customers, accounts, transactions, payments, and staff',
      'Implements 1:1, 1:M, and M:N relational constraints',
    ],
    architecture: [
      'Normalized relational DBMS schema with primary/foreign key integrity',
    ],
    implementationHighlights: [
      'Clean separation of transactional and account-holder entities for auditability',
    ],
  },
  // Secondary ("More Projects") verified from GitHub
  {
    id: 'codesense-ai',
    slug: 'codesense-ai',
    title: 'CodeSense AI',
    tagline: 'Real-Time Coding Error Detection Extension',
    description:
      'Manifest V3 Chrome extension with a FastAPI static-analysis backend that detects syntax, type, boundary, and logic issues in online code editors as you type, with browser TTS explanations.',
    categories: ['AI & LLM', 'Backend & APIs', 'Automation'],
    featured: false,
    status: 'Completed',
    techStack: ['TypeScript', 'Python', 'FastAPI', 'Chrome Extension', 'Static Analysis'],
    githubUrl: 'https://github.com/08DevashishSrivastava/-CODESENSE-AI',
    updatedAt: '2026-10-31',
    overview:
      'Watches supported online code editors in real time, combining fast browser-side checks with FastAPI static analysis and optional AI reasoning.',
    problemStatement:
      'Learners and developers on online coding platforms often wait until submission to discover preventable syntax or boundary bugs.',
    proposedSolution:
      'Built a non-blocking Manifest V3 extension paired with a FastAPI analysis backend and native browser text-to-speech explanations.',
    coreFeatures: [
      'Real-time syntax, type, boundary, and logic issue detection',
      'Inline code location highlighting without blocking the editor',
      'Browser native Text-to-Speech problem explanations',
    ],
    architecture: [
      'Manifest V3 Chrome Extension (TypeScript) + FastAPI static analysis backend',
    ],
    implementationHighlights: [
      'Includes automated extension test suite (node --test)',
    ],
  },
  {
    id: 'pack-check',
    slug: 'pack-check',
    title: 'Pack-Check',
    tagline: 'AI-Powered Legal Metrology Compliance Platform',
    description:
      'AI-assisted compliance screening platform that extracts product-label declarations via Gemini Vision/OCR, validates them against Legal Metrology rules in Node.js, and exports PDF inspection reports.',
    categories: ['AI & LLM', 'Backend & APIs', 'Automation'],
    featured: false,
    status: 'Completed',
    techStack: ['Node.js', 'JavaScript', 'Gemini Vision', 'OCR', 'PDF Generation'],
    githubUrl: 'https://github.com/08DevashishSrivastava/Pack-Check',
    updatedAt: '2026-09-15',
    overview:
      'Automates packaged-commodity label inspection by pairing Gemini Vision/OCR extraction with a deterministic Node.js compliance rule engine.',
    problemStatement:
      'Manual verification of packaged-product labels (manufacturer, net quantity, MRP) is slow and inconsistent.',
    proposedSolution:
      'Operators upload label images, Gemini Vision extracts declarations, and the Node.js rule engine generates saved inspections and PDF reports.',
    coreFeatures: [
      'Product-label image capture and Gemini Vision/OCR extraction',
      'Deterministic Node.js Legal Metrology rule validation engine',
      'Saved inspection records and automated PDF report generation',
    ],
    architecture: [
      'Node.js backend (src/server.js) + Gemini Vision extraction + rule engine',
    ],
    implementationHighlights: [
      'Clear boundary between AI OCR extraction and deterministic compliance rules',
    ],
  },
  {
    id: 'voice-agent',
    slug: 'voice-agent',
    title: 'AI Voice Agent',
    tagline: 'Business Automation Voice Assistant',
    description:
      'Voice-enabled business automation assistant integrating FastAPI, Ollama, and LLMs with Speech-to-Text and Text-to-Speech for real-time customer interactions and lead qualification.',
    categories: ['AI & LLM', 'Backend & APIs', 'Automation'],
    featured: false,
    status: 'Completed',
    techStack: ['Python', 'FastAPI', 'Ollama', 'LLMs', 'STT', 'TTS'],
    githubUrl: 'https://github.com/08DevashishSrivastava/voice-agent',
    updatedAt: '2026-06-11',
    overview:
      'Smart voice assistant automating customer support and lead qualification using local/open LLMs via Ollama and FastAPI.',
    problemStatement:
      'Businesses need scalable, low-latency voice automation for routine customer inquiries and lead qualification.',
    proposedSolution:
      'Combined Speech-to-Text, Ollama LLM reasoning, and Text-to-Speech behind a FastAPI backend.',
    coreFeatures: [
      'Speech-to-Text input and Text-to-Speech voice responses',
      'FastAPI backend integrated with Ollama LLMs',
      'Real-time conversation and lead qualification workflows',
    ],
    architecture: [
      'FastAPI service orchestrating STT, Ollama LLM inference, and TTS output',
    ],
    implementationHighlights: [
      'Designed for extensibility to websites, WhatsApp, and voice call systems',
    ],
  },
  {
    id: 'movie-recommendation-system',
    slug: 'movie-recommendation-system',
    title: 'AI Movie Recommendation System',
    tagline: 'ML Similarity Engine & FastAPI Web App',
    description:
      'Personalized movie recommendation system powered by Machine Learning similarity algorithms, a FastAPI backend, and a deployed frontend web interface.',
    categories: ['Machine Learning', 'Backend & APIs', 'Full Stack'],
    featured: false,
    status: 'Live',
    techStack: ['Python', 'FastAPI', 'Machine Learning', 'HTML/CSS', 'JavaScript'],
    githubUrl: 'https://github.com/08DevashishSrivastava/movie-recommendation-system.',
    demoUrl: 'https://cool-toffee-d249d0.netlify.app/pages/detail.html?id=134021',
    updatedAt: '2026-07-21',
    overview:
      'An end-to-end movie discovery and recommendation platform pairing ML similarity scoring with a FastAPI backend and Netlify-hosted UI.',
    problemStatement:
      'Users face choice overload across thousands of movie titles without personalized similarity-based discovery.',
    proposedSolution:
      'Built an ML recommendation API with FastAPI and an interactive web frontend for browsing, searching, and viewing tailored suggestions.',
    coreFeatures: [
      'Personalized movie recommendations using ML similarity algorithms',
      'Movie search, detail pages, and rating workflows',
      'Live Netlify deployment connected to FastAPI recommendation logic',
    ],
    architecture: [
      'FastAPI ML backend + HTML/CSS/JavaScript frontend',
    ],
    implementationHighlights: [
      'Deployed live demo available on Netlify',
    ],
  },
  {
    id: 'house-price-prediction',
    slug: 'house-price-prediction',
    title: 'House Price Prediction',
    tagline: 'End-to-End Regression & XGBoost Pipeline',
    description:
      'Supervised machine learning pipeline predicting housing prices using Scikit-learn, XGBoost, Pandas, NumPy, Matplotlib, and Seaborn.',
    categories: ['Machine Learning', 'Data Science'],
    featured: false,
    status: 'Completed',
    techStack: ['Python', 'Scikit-learn', 'XGBoost', 'Pandas', 'NumPy', 'Seaborn'],
    githubUrl: 'https://github.com/08DevashishSrivastava/House-price-predicition-',
    updatedAt: '2026-07-08',
    overview:
      'End-to-end regression modeling workflow for real-estate price estimation from structured housing features.',
    problemStatement:
      'Accurate property valuation requires modeling non-linear interactions across location, size, and amenity features.',
    proposedSolution:
      'Cleaned and engineered housing dataset features, then trained and evaluated Scikit-learn and XGBoost regression models.',
    coreFeatures: [
      'Data preprocessing and exploratory visualization',
      'Regression modeling with Scikit-learn and XGBoost',
      'Model evaluation and feature impact analysis',
    ],
    architecture: [
      'Python ML pipeline with Pandas, Scikit-learn, and XGBoost',
    ],
    implementationHighlights: [
      'Compares baseline regression with gradient-boosted trees (XGBoost)',
    ],
  },
  {
    id: 'vehicle-detection-opencv',
    slug: 'vehicle-detection-opencv',
    title: 'Real-Time Vehicle Detection',
    tagline: 'Computer Vision Object Detection with OpenCV',
    description:
      'Lightweight real-time vehicle detection system using OpenCV and Haar Cascade classifiers to detect and bound vehicles in video streams.',
    categories: ['Machine Learning', 'Data Science'],
    featured: false,
    status: 'Completed',
    techStack: ['Python', 'OpenCV', 'Haar Cascade', 'Computer Vision'],
    githubUrl: 'https://github.com/08DevashishSrivastava/vechical-detection-using-YOLO-OPEN-CV-Model-train-',
    screenshots: [
      'https://github.com/user-attachments/assets/04d4064a-b0a0-40e1-b09e-90fc03eb9ea5',
      'https://github.com/user-attachments/assets/eccf6d19-eb52-4c71-9501-3f0b5f5e9106',
    ],
    updatedAt: '2026-03-28',
    overview:
      'Real-time video stream vehicle detector highlighting cars with bounding boxes using OpenCV.',
    problemStatement:
      'Traffic monitoring often needs lightweight detection capable of running without heavy GPU inference.',
    proposedSolution:
      'Implemented a fast OpenCV Haar Cascade detection pipeline on video frames with real-time bounding-box overlays.',
    coreFeatures: [
      'Real-time car detection from video input',
      'Lightweight Haar Cascade classifier requiring no heavy GPU model',
      'Verified output screenshots included in repository',
    ],
    architecture: [
      'OpenCV frame capture -> grayscale preprocessing -> Haar Cascade detection -> bounding box rendering',
    ],
    implementationHighlights: [
      'Fast CPU-friendly inference on live video streams',
    ],
  },
]
