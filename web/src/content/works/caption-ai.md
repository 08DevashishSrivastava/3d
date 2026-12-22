---
title: Caption AI — Healthcare Social Media SaaS
role: Full-Stack Multi-Tenant SaaS
tags: [Next.js 16, TypeScript, Supabase, OpenAI GPT-4o, Kotlin, Jetpack Compose]
link: https://github.com/08DevashishSrivastava/SAAS
demoLink: https://saas-pikn.vercel.app
---

**Caption AI** is a full-stack multi-tenant SaaS built and deployed on Vercel with **Next.js 16 (App Router)** and **TypeScript** that generates clinic-specific social media captions for healthcare practices using **OpenAI GPT-4o**.

### Architecture & Security

- **Multi-Tenant Database:** Designed a **Supabase PostgreSQL** schema of **17 tables** with **Row-Level Security (RLS)** for strict tenant isolation, plus a daily aggregation RPC powering a 365-day activity heatmap and publishing streaks.
- **Cryptographic Credential Storage:** Secured third-party API credentials using **AES-256-GCM** encryption at rest, and validated all request payloads with **Zod** schemas across 8 REST API routes.
- **Cross-Platform Delivery:** Shipped as a responsive web app, an installable **PWA**, and a native **Android APK** built with **Kotlin** and **Jetpack Compose**.
- **Automated Testing:** Wrote **20 automated unit tests** covering encryption, schema validation, and streak logic while maintaining strict TypeScript and ESLint checks.
