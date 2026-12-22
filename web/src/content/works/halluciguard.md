---
title: HalluciGuard
role: LLM Reliability Middleware
tags: [Python, LLM APIs, RAG, LangChain, OpenAI, Gemini, Ollama]
link: https://github.com/08DevashishSrivastava/HalluciGuard-main
---

**HalluciGuard** is an LLM reliability middleware designed to detect and mitigate hallucinations in AI-generated responses before they reach end users.

### Key Engineering

- **Factual Claim Extraction & Scoring:** Extracts atomic factual claims from LLM responses and assigns per-claim trust scores to pinpoint unsupported statements.
- **Multi-Signal Verification:** Combines self-consistency checks, linguistic heuristics, and RAG cross-referencing against verified source documents.
- **Provider-Agnostic Interface:** Seamlessly integrates multiple LLM providers (**OpenAI**, **Gemini**, and **Ollama**) behind a unified middleware layer.
- **Risk-Level Classification:** Categorizes model outputs into **SAFE**, **MEDIUM**, and **CRITICAL** risk levels to support safer production AI deployments.
