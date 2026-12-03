---
lang: "en"
part: 6
slug: "part-06"
date: "2026-11-18"
chapter: "rag"
series: "From Research to Production"
title: "Guardrails in RAG: the art of not answering"
summary: "🛡️ Air Canada's chatbot promised a discount that the company's own policy ruled out; the tribunal said the chatbot's word is the company's word. Our RAG can also answer an unrelated question so confidently that it is no different from deception. Sometimes the art of AI is \"not answering\"."
tags: ["ResearchToProduction", "NLP", "RAG", "Guardrails", "LLMOps"]
---

🛡️ Air Canada's chatbot promised a discount that the company's own policy ruled out; the tribunal said the chatbot's word is the company's word. Our RAG can also answer an unrelated question so confidently that it is no different from deception. Sometimes the art of AI is "not answering".

**🩸 The real problem**
Imagine a user asks a bank's chatbot: "How do I convert my national ID card into dollars and send it to Mars?" Or, worse, that they ask about a rival bank's internal policies or a politically sensitive topic. A system built only to "answer" finds the closest chunks among the loan and credit regulations, and two things happen. First, it builds a fabricated answer out of unrelated chunks in a completely formal tone. Second, answering an out-of-scope question can lead to leaking internal information or giving wrong financial advice, and can drag the organization into legal liability. In production, a bot that says "yes" to everything is more dangerous than a bot that doesn't work at all. The solution is four layers of defense:

**1️⃣ Step one: Input Guardrails**
Before the question reaches the vector DB or the LLM, check three things: whether the question is within the organization's scope; whether there is a prompt injection attempt (Part 23); and whether the question crosses the organization's red lines. For scope detection, a lightweight router is enough: the embedding similarity between the question and sample questions from each domain, with a threshold, or a small classifier; questions below the threshold go straight to the fallback path. For implementation, NeMo Guardrails covers the whole pipeline, Llama Prompt Guard 2 (22 and 86 million parameters) is a light, fast way to catch injection, and for inappropriate content, Llama Guard 4 and Qwen3Guard (Apache 2.0, from 0.6 to 8 billion) are today's options. Qwen3Guard also supports Persian, but test all of them on your own Persian samples.

**2️⃣ Step two: Threshold and safe fallback**
As we said in Part 5, if the best retrieval score is below the threshold or the documents have nothing to do with the question, don't call the LLM at all and give a standard answer instead, for example: "Unfortunately, no reliable information on this topic was found in the organization's knowledge base. Please ask your question with more detail or speak to one of our specialists."

**3️⃣ Step three: Output Guardrails**
After the answer is generated, a lightweight layer should check that no personal or confidential information has leaked, that the organization's tone and standards have been followed, and that every claim cites a document. To measure groundedness, the IBM Granite Guardian model checks exactly that: whether the answer is supported by the context. For now, though, it has been trained only on English.

**4️⃣ Step four: Human Hand-off**
For high-risk topics, such as a legal complaint or a financial decision, and wherever the classifier isn't confident, hand the conversation over to a human operator with its full history, and track the rate of these hand-offs as a core metric (Part 8).

**🎯 Summary**
In enterprise RAG, the ability to say "I don't know" is a vital feature, not a weakness. Until guardrail and fallback layers are built for strange, ambiguous and out-of-scope questions, the system is not ready for public release.

⏭ Part 7: Even when a question is in scope, two authoritative documents may give two different answers. In the next part, we turn to a RAG system that doubts itself and learns to report contradictions honestly.

## 💬 Details and examples

⚖️ This risk is not just theoretical. In Moffatt v. Air Canada (February 2024), the chatbot had said the bereavement discount could also be claimed after the trip, contrary to the company's own policy. The tribunal rejected the argument that "the chatbot is responsible for its own words" and ordered the company to pay about 812 Canadian dollars; the amount was trivial, but it set a major precedent. In April 2025, Cursor's support bot made up a "one device per subscription" policy on its own, and several users canceled their subscriptions. And in May 2026, the Higher Regional Court of Hamm in Germany treated a chatbot's incorrect information as the company's own "misleading commercial practice". The message in every case is the same: an organization answers for every sentence its chatbot says.

**🧪 For Persian-speaking teams:**
🔹 No separate Persian results have been published for any of these models, and the Qwen3Guard report also says it may not account for each region's cultural norms. For Persian testing, ELAB and EPT are good starting points; all of these models are open-weight and run on your own server.
🔹 Measure every security layer with three numbers: the miss rate on red-team questions (out-of-scope, injection and unsafe), the false refusal rate on legitimate questions, and the p95 latency of each layer. The OR-Bench benchmark has shown that over-refusal is a common side effect of safety alignment; a guard that pushes up the second number silently breaks the product.

## 📎 Sources

Moffatt v. Air Canada, 2024 BCCRT 149 | Ars Technica, Company apologizes after AI support agent invents policy (Apr 2025) | OLG Hamm, 4 UKl 3/25 (press release, 12 May 2026; NRWE judgment: rechtskräftig) | NVIDIA NeMo Guardrails | Meta, Llama Guard 4 and Llama Prompt Guard 2 model cards | Qwen3Guard Technical Report (arXiv 2510.14276) | Qwen Team, Qwen3: Think Deeper, Act Faster | IBM, Granite Guardian 4.1 model card (2026) | Pourbahman et al., ELAB (arXiv 2504.12553) | Mirbagheri et al., EPT Benchmark (arXiv 2509.06838) | Cui et al., OR-Bench (ICML 2025)
