---
lang: "en"
part: 2
slug: "part-02"
date: "2026-11-12"
chapter: "foundations"
series: "From Research to Production"
title: "The token tax on Persian: how to measure and reduce it"
summary: "💸 Depending on the tokenizer, a Persian sentence uses anywhere from slightly more to several times as many tokens as its English equivalent. That means a bigger bill, a shorter context and slower answers. Here we show how to measure this cost and reduce it."
tags: ["ResearchToProduction", "NLP", "PersianNLP", "Tokenization", "LLM", "PersianLanguage"]
---

💸 Depending on the tokenizer, a Persian sentence uses anywhere from slightly more to several times as many tokens as its English equivalent. That means a bigger bill, a shorter context and slower answers. Here we show how to measure this cost and reduce it.

**🩸 The real problem**
Tokenizers are trained mostly on English text. An English word is usually a single token; a Persian word may break into several pieces. A NeurIPS 2023 paper showed that the token length of the same content can differ across languages by a factor of up to 15.
So the cost of every request goes up, while the effective context and speed go down.

**🧪 We measured it ourselves**
We counted the tokens in two banking sentences with the same meaning using OpenAI's tokenizers. With cl100k (the older GPT-4 generation), the Persian sentence used 2.45 times as many tokens as the English one; with o200k (GPT-4o onwards), only 1.17 times as many. In other words, the tokenizer generation matters more than the language itself, and every time you change models you need to recalculate the cost.

The second layer of the problem is the inconsistency of written Persian:
🔹 "می‌خواهم" and "میخواهم" and "می خواهم" are three different strings.
🔹 Arabic "ي/ك" and Persian "ی/ک" are not the same characters. A user searches for "كتاب", the knowledge base contains "کتاب", and BM25 finds nothing.
🔹 The digits "۱۲۳", "١٢٣" and "123" are three separate sets of Unicode code points. Kashida ("ســـلام") and diacritics have the same problem.
Each variant produces different tokens and a different embedding, breaks deduplication, and throws off exact-match scoring in evals.

**🔬 The solution**
🔹 Before choosing a model, measure fertility (tokens per word) on your own real data. A large multilingual vocabulary (such as Gemma's, with about 262K tokens) usually helps, but it is no guarantee. For Claude and Gemini, get the number from the count\_tokens endpoint.
🔹 Build a single normalization layer (Hazm or Parsivar plus your own rules) and run exactly that layer on the index, the queries and the evals. The most common bug we see is normalization being applied only on the index side.
🔹 For open-source models, extending the tokenizer is a serious option: Persian-Phi (3.85 billion parameters) reports reaching competitive results on the Persian leaderboard by adding Persian tokens and using curriculum learning. A new token without continued pretraining is just a random vector.
🔹 Evaluate on Persian benchmarks, not just translated ones; ParsiNLU, FarsEval-PKBETS and Khayyam Challenge (PersianMMLU) are good options.

**🏭 A ten-minute experiment**
Tokenize a thousand real sentences from your support logs with the tokenizer of each candidate model, and put three numbers side by side: fertility, the percentage of words split into more than three pieces, and the monthly cost at your real traffic.
Also write a unit test for the normalizer: "كتاب‌هاي" must come out as exactly "کتاب‌های". If this test is not in CI, sooner or later someone will change the normalizer and recall will silently drop.

**🎯 Summary**
In Persian products, correct normalization and the right choice of tokenizer are often the cheapest improvement: they cut cost and improve context and retrieval without changing a single weight.

💬 What is the fertility of your main model on Persian text? Have you ever measured it?

⏭ Part 3: The text is clean, and now it is the embeddings' turn. In the next part, we show why the model ranked first on MTEB can be a bad choice for your data, and how to find the right model with a small golden set.

## 📎 Sources

Petrov et al., Language Model Tokenizers Introduce Unfairness Between Languages (NeurIPS 2023) | Persian-Phi (2025) | FarsEval-PKBETS | ParsiNLU (TACL 2021) | Khayyam Challenge / PersianMMLU (arXiv 2404.06644) | Gemma Model Card | Anthropic, Token Counting docs | Hazm
