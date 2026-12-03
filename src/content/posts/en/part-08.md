---
lang: "en"
part: 8
slug: "part-08"
date: "2026-11-23"
chapter: "rag"
series: "From Research to Production"
title: "Monitoring RAG in production: catching silent degradation"
summary: "📉 In August 2025, a routing bug affected 16% of Claude Sonnet 4 requests at its worst hour, and Anthropic's own evals didn't catch the drop in quality; users did. Your RAG breaks silently too; here we explain how to find out sooner."
tags: ["ResearchToProduction", "NLP", "RAG", "LLMOps", "RAGAS", "Observability"]
---

📉 In August 2025, a routing bug affected 16% of Claude Sonnet 4 requests at its worst hour, and Anthropic's own evals didn't catch the drop in quality; users did. Your RAG breaks silently too; here we explain how to find out sooner.

**🩸 The real problem**
On launch day, your RAG answered well; three months later, nobody knows how accurate its answers are. A RAG system breaks silently in three ways: circulars change but the index stays old; users ask new kinds of questions the golden set has never seen; and the provider changes the model or the infrastructure behind the API. That last one is not hypothetical: Chen et al. showed that GPT-4's accuracy at identifying prime numbers went from 84% to 51% between the March and June 2023 versions, under the same model name. None of these produces an error in the logs; the answers remain fluent and confident, just less correct. The only way to see it is to measure at four layers:

**📊 Four layers of monitoring**
1️⃣ Retrieval quality: rerun the golden set every week and track Recall@10 and MRR alongside Context Precision and Context Recall in RAGAS; the latter needs a reference answer, so it runs only on the golden set. On live traffic, also check the distribution of top-chunk scores and the share of questions below the threshold (Part 5) every day; a shift in this distribution is the first sign of a stale index or a change in the kinds of questions being asked.
2️⃣ Answer faithfulness on real traffic: on a sample of real questions, ask the three "RAG Triad" questions with an LLM judge: Is the context relevant to the question? Is the answer supported by the context (groundedness)? And does the answer address the question itself? The judge must be calibrated against human labels (Part 17); the ARES framework (NAACL 2024) showed that with a few hundred human labels you can build a confidence interval for the judge's score, so set alerts on the score leaving that interval, not on fluctuations in the raw number.
3️⃣ User behavior: users change their behavior before they complain; a Microsoft study (CIKM 2013) showed that query reformulation predicts dissatisfaction: a similar question asked again within, say, five minutes means the user wasn't satisfied. Alongside that, track the human hand-off rate (Part 6), the "I don't know" rate (Part 7) and direct feedback.
4️⃣ Operations: put p95 latency, cost per question and the Freshness SLA (Part 4) on the dashboard, and mark every change of model version, embedding or prompt on those same charts so that every drop can be traced to its cause.

**🔁 Close the loop**
Every important failed question should become a new example in the golden set, and every week, root-cause 20 failures by hand (Part 4). Shopify has also reported that, instead of a hand-picked golden set, it builds its evaluation set from a sample of real conversations so that it reflects the real distribution of questions. Without this loop, a monitoring dashboard is merely something to look at.

**🎯 Summary**
Monitoring RAG means measuring "correctness", not just "being up". A system with 100% uptime that doesn't measure the faithfulness of its answers breaks silently.

💬 How often do you currently measure the quality of your RAG's answers, and with what number?

⏭ Part 9: When the system has to take several steps, call tools and not crash halfway through, the choice of runtime starts to matter; in the next part, we explain when LangChain is enough and when you need LangGraph.

## 💬 Details and examples

The LinkedIn team wrote in its report on building its generative AI assistant that reaching 80% of the basic experience took one month, but after that they spent four more months trying to get past 95%. Their team of linguists evaluated up to 500 conversations a day; human labels took about a day to come back, and some user-behavior metrics more than three days; and writing automatic hallucination detection was not easy.
Uber also put Resolved, Helpful, Not Helpful and Not Relevant buttons under every answer in Genie, its internal assistant that has answered more than 70,000 questions across 154 Slack channels, and fed the feedback to a dashboard through Kafka and a Hive table; the helpfulness rate they reported themselves was 48.9%.
The Shopify team also reported that, by gradually refining the prompt, it brought the judges for its Sidekick assistant from a Cohen's Kappa of 0.02 to 0.61, while agreement among the human raters themselves was 0.69; in other words, a good judge is one that comes close to the ceiling of human agreement.

For us, this means three things: pin the dated model version (Part 16); every day, send a small set of canary queries with known answers to the live endpoint; and compare the judge's score against the confidence interval.
RAGAS also has two groups of metrics: Faithfulness and Context Utilization work on live traffic without a reference answer, but Context Recall works only on the golden set. At DoorDash, a human team reviewed random samples of conversations, and this review was continuously calibrated with the automated evaluation system.

For a Persian product, break the dashboard down by input type: Finglish questions, text with the Arabic "ي" and "ك", and colloquial questions usually make up a small share of the golden set, so their drops get lost in the overall average (Part 2).

## 📎 Sources

Anthropic, A postmortem of three recent issues (Sep 2025) | Chen, Zaharia and Zou, How is ChatGPT's behavior changing over time? (arXiv 2307.09009) | LinkedIn Engineering, Musings on building a Generative AI product (2024) | Uber, Genie: Uber's Gen AI On-Call Copilot (2024) | Shopify Engineering, Building production-ready agentic systems (2025) | Saad-Falcon et al., ARES (NAACL 2024) | RAGAS metrics docs | TruLens, The RAG Triad | Hassan et al., Beyond Clicks: Query Reformulation as a Predictor of Search Satisfaction (CIKM 2013) | DoorDash, Path to high-quality LLM-based Dasher support automation (2024) | ClickHouse welcomes Langfuse (Jan 2026) | Arize Phoenix (Elastic License 2.0) | OpenTelemetry, semantic-conventions-genai (2026)
