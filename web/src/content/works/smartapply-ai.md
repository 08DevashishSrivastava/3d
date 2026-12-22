---
title: SmartApply AI — Job Application Assistant
role: AI & Backend Engineer (In Progress)
tags: [Python, FastAPI, PostgreSQL, SQLAlchemy, Alembic, OpenAI API, Chrome Extension, pytest]
link: https://github.com/08DevashishSrivastava/Smart_Apply
---

**SmartApply AI** is an AI-powered job application assistant combining a **Chrome extension** and a **FastAPI** backend that parses PDF and DOCX resumes into structured candidate profiles and generates tailored, factually grounded application answers.

### Key Engineering

- **Modular Resume Parsing:** Built a resume-parsing pipeline backed by **PostgreSQL**, **SQLAlchemy**, and **Alembic** migrations.
- **Hallucination-Prevention Engine:** Engineered an OpenAI-based answer engine with claim verification that prevents unsupported skills or fabricated experience from appearing in generated responses.
- **Deterministic AI Testing:** Wrote **157+ pytest tests** utilizing mock LLM providers for deterministic, reliable CI verification.
