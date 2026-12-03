---
lang: "en"
part: 5
slug: "part-05"
date: "2026-11-16"
chapter: "rag"
series: "From Research to Production"
title: "Top-K in RAG: context is a budget, not a warehouse"
summary: "📉 \"RAG answers not good enough? Raise Top-K from 5 to 20!\" This is one of the most common pieces of RAG advice, but it often lowers accuracy and raises cost. Here we explain how to give the model more useful evidence with fewer tokens."
tags: ["ResearchToProduction", "NLP", "RAG", "LongContext", "ContextRot", "LLM", "ContextEngineering"]
---

📉 "RAG answers not good enough? Raise Top-K from 5 to 20!" This is one of the most common pieces of RAG advice, but it often lowers accuracy and raises cost. Here we explain how to give the model more useful evidence with fewer tokens.

**🩸 The real problem**
The hidden assumption behind this advice is that "more information can't hurt", but the research evidence shows exactly the opposite.

One of the best-known signs came from the Lost in the Middle study: language models use information that sits in the middle of the context less effectively than information at the beginning and end. So when you fill the context with documents, the chance that the key evidence gets lost in the clutter goes up.

The paper Long-Context LLMs Meet RAG (ICLR 2025) measured this effect in RAG itself: as the number of retrieved documents grows, accuracy first rises and then falls. One of the main culprits is hard negatives: documents that look like the answer but aren't, and that lead the model down the wrong path.

Chroma's Context Rot report (2025) showed that this problem is not limited to weak models. It tested 18 models, including GPT-4.1, Claude 4, Gemini 2.5 and Qwen3, and the performance of every one of them dropped as the input got longer, even on simple tasks.

The paper Context Length Alone Hurts LLM Performance (Findings of EMNLP 2025) went one step further: even when all the necessary information is in the context and the rest of the input is just whitespace, the sheer length of the input weakens the model's reasoning.

Then there is cost. With K=20 and 500-token chunks, every question carries 10,000 input tokens, and a million questions a month means 10 billion tokens. If only two of those 20 chunks are actually relevant, the model is bombarded with eighteen irrelevant or contradictory chunks, and most of your money, whether it goes to an API or to your own GPUs, is spent on noise. Latency goes up too, because input processing (prefill) grows with context length.

---

🎯 In section 1, we saw how more context lowers accuracy and raises cost. Now we lay out six practical steps for getting better evidence to the model with fewer tokens.

**🔬 The solution: context is a budget, not a warehouse**
The goal is not to fit in more information; the goal is to deliver the most useful evidence with the fewest tokens. The path we suggest has six steps:

**1️⃣ Step one: Two-stage filtering with a reranker**
Keep the first retrieval stage fast and have it pull roughly 50 to 100 candidates from the vector DB. Then, before anything reaches the LLM, a reranker scores every candidate carefully and only the top 3 to 5 chunks reach the model. When it comes to context, quality always beats volume.

**2️⃣ Step two: A score threshold instead of a fixed K**
Instead of having the system always return K chunks, define a score floor calibrated on your own golden set, and keep only the chunks above that floor, up to a fixed cap. If even the best chunk falls below the floor, don't call the LLM at all and say explicitly: "No reliable information for this question was found in the organization's documents". This is one of the cheapest and most reliable ways to reduce hallucination.

**3️⃣ Step three: Remove duplicates and preserve diversity**
Remove duplicate chunks and make sure to preserve diversity with MMR, because five nearly identical chunks are just the same noise five times over.

**4️⃣ Step four: Targeted compression**
If the context is still long, keep only the sentences that actually contain the answer instead of the whole document (extractive snippets), or remove low-importance tokens with a tool like LLMLingua-2. For agents, the open-source project Headroom reports that it shortens tool outputs by 60 to 95% for JSON and by about 20% for coding agents.

**5️⃣ Step five: Manage the order**
Put the strongest evidence at the beginning or end of the context, not in the middle: the same lesson Lost in the Middle taught.

**6️⃣ Step six: Quote first, then answer**
First ask the model to quote the relevant evidence verbatim; then, in a separate request, give it only those quotes and the question. The authors of that same paper showed that this simple trick effectively turns a long-context task into a short-context one, and it improved GPT-4o by up to 4% on the RULER benchmark.

**🏭 Suggested experiment**
For 100 golden set questions, measure answer accuracy and cost with K set to 3, 5, 10 and 20, and plot the two curves side by side. Many teams see for the first time that accuracy peaks much earlier than they expected, and that after the peak only the cost keeps rising. Then repeat the same experiment with a "needle in a haystack" test plus distractors at lengths of 8K, 32K and 128K; the length beyond which accuracy drops noticeably is your model's real effective context.

**🎯 Summary**
A one-million-token window means you have a million tokens of "room", not a million tokens of "attention". The effective context is usually much shorter than the advertised number, and a team that doesn't measure it loses both accuracy and money.

💬 Have you measured your model's effective context length on your own data, or did you trust the number on paper?

⏭ Part 6: Now that the right context reaches the model, the next question is: what happens when a user asks something strange or out of scope? In the next part, we show how guardrails and fallbacks stop confident but fabricated answers.

## 📎 Sources

Jin et al., Long-Context LLMs Meet RAG (ICLR 2025) | Chroma, Context Rot (2025) | Du et al., Context Length Alone Hurts LLM Performance Despite Perfect Retrieval (Findings of EMNLP 2025) | LLMLingua-2 | Liu et al., Lost in the Middle (TACL 2024) | github.com/headroomlabs-ai/headroom
