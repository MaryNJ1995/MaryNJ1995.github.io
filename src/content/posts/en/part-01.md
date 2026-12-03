---
lang: "en"
part: 1
slug: "part-01"
date: "2026-11-11"
chapter: "foundations"
series: "From Research to Production"
title: "Six GenAI and NLP interview questions: weak vs senior answers"
summary: "🎯 GenAI and NLP interview questions haven't changed, but the answers that get accepted have: candidates know the definitions but get stuck on trade-offs and failure modes. Here we go through six questions, each with a weak answer and a senior answer."
tags: ["ResearchToProduction", "NLP", "GenerativeAI", "RAG", "LLM", "TechInterview", "Hiring"]
---

🎯 GenAI and NLP interview questions haven't changed, but the answers that get accepted have: candidates know the definitions but get stuck on trade-offs and failure modes. Here we go through six questions, each with a weak answer and a senior answer.

Many NLP projects fail in the gap between the paper and the product. In this series, part by part, we teach the lessons of 9 years of study, research and work in exactly this gap.

1️⃣ Why RAG and not fine-tuning?
❌ Because RAG reduces hallucination.
✅ They are not competitors. Fine-tuning teaches behavior, format and tone, but it is a weak tool for adding knowledge and it does not show sources. RAG brings knowledge that is fresh, citable and access-controlled; an update means re-indexing, not retraining. In practice, they complement each other.

2️⃣ How do you chunk a document?
❌ 512 tokens with overlap.
✅ By the document's structure (sections, tables, headings), with metadata and access level. Small chunks are retrieved more precisely but carry little context, so we retrieve small and give the model the parent section. We measure every change with Recall@10 on a golden set.

3️⃣ How do you reduce hallucination in RAG?
❌ We tell it in the prompt to answer only from the context.
✅ First we fix retrieval: hybrid search and a reranker. Then mandatory citations for every claim, permission to say "I don't know" when the evidence is insufficient, and measuring faithfulness separately from correctness.

4️⃣ Do you use LangChain or LangGraph? Where do you keep state?
❌ Because LangGraph is newer and better, we always use it.
✅ It depends on the shape of the workflow. For a short, linear path, a chain is enough. But loops, human approval or long-running execution need an explicit state machine. We checkpoint after every step so the system can resume from that same point after a crash, and we put an interrupt before every irreversible action so a human can approve it. We also make write tools idempotent, so that running them again does not create a second payment.

5️⃣ How do you monitor a GenAI system in production?
❌ We look at the logs and report accuracy.
✅ Monitoring starts before release. Every prompt or model change has to pass the golden set and a regression gate, and we run each case several times because LLM output is noisy. After release, every tool call has a trace, and on a sample of traffic, an LLM judge calibrated on human data measures quality. We also measure cost and p95 latency per task.

6️⃣ How do you bring down the cost of each request?
❌ We pick a cheaper model.
✅ First we measure where the money goes: input tokens, output tokens, or thinking tokens. Then we use routing to send simple requests to a small model, use prefix caching to avoid reprocessing repeated context, set the reasoning effort per task instead of leaving it at max, and use distillation to move repetitive work to a small model. We measure the effect of each step with evals so that quality does not silently drop.

See the pattern? A junior gives definitions. A senior gives trade-offs, numbers and failure modes.

⏭ Part 2: Every Persian NLP product pays a "token tax" every month, and few people notice it. In the next part, we show how this tax eats into both your budget and your context, and how to reduce it.
