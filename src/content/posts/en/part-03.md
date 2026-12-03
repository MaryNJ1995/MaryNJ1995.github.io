---
lang: "en"
part: 3
slug: "part-03"
date: "2026-11-12"
chapter: "rag"
series: "From Research to Production"
title: "Choosing an embedding model: why the top MTEB rank is not enough"
summary: "🏆 Did you choose your embedding model because it ranks first on MTEB? It probably does not rank first on your data. Here we show how to find the right model with a domain golden set."
tags: ["ResearchToProduction", "NLP", "Embeddings", "MTEB", "RAG", "VectorSearch"]
---

🏆 Did you choose your embedding model because it ranks first on MTEB? It probably does not rank first on your data. Here we show how to find the right model with a domain golden set.

**🩸 The real problem**
The MTEB average comes from dozens of general tasks, most of which have nothing to do with your language or domain, while your task might be retrieving colloquial Persian questions about loans and cards. The leaderboard number itself also has two problems. First, many of the scores were reported by the model developers themselves; for example, Qwen3-Embedding-8B's score of about 75 on English MTEB comes from the model's own model card. Second, scores were recorded with different versions of MTEB, and rank depends on which models are present, so scores from two different dates are not directly comparable.

**🏭 An example**
In banking, users ask short, colloquial questions, sometimes with spelling mistakes ("کارتم بسته شد چیکار کنم", meaning "my card got blocked, what do I do"), but the answer is written in a long, formal document ("فرآیند رفع مسدودی کارت", meaning "card unblocking procedure"). This is called asymmetric retrieval: the question and the document match in neither length nor tone. The models at the top of the leaderboard were trained mostly on general data and have not seen this gap in your domain, so they do not necessarily close it better than a smaller model.

**🧪 Our experiment**
We tested this same example with the multilingual-e5-small model. The correct document got a similarity of 0.83, and an unrelated document about the loan cap got 0.79. The gap was only 0.04, and a fixed threshold of 0.8 rejected the unrelated document by just 0.01.
The second point is subtler: the same question written with the Arabic "ي" and "ك" had a similarity of 0.97 to its own Persian version, not 1. In other words, the normalization from Part 2 directly affects retrieval.
💡 Key point: with a margin this small, 0.8 is not a magic number; calibrate the threshold on your own data.

**🔬 The solution**
Here is the path we recommend:
🔹 First, build a domain golden set: 200 to 500 real questions from your logs, each with its correct document. Then compare models with Recall@10 and nDCG@10.
🔹 For Persian, Qwen3-Embedding is one of the strongest open multilingual models, and Yalda-Embedding (October 2026), which was adapted from this model for Persian, reports the best average retrieval score among several models of the same size on FaMTEB.
🔹 When comparing, don't forget the separate query and passage prefixes; they were designed for exactly this asymmetry, and many models silently get weaker without them.
🔹 If the tone gap is large, make retrieval two-stage and put a reranker on the top 100 candidates (details in Part 4).
🔹 If quality is still not good enough, try a light fine-tune on question-document pairs with hard negatives before switching models; it usually has a bigger effect.
🔹 To cut costs, use Matryoshka to reduce the dimensions from 1024 to 256, or use int8 and binary quantization to reduce memory by a factor of 4 to 32, and keep the model version in the metadata, because changing the embedding model means rebuilding the entire index.

**🎯 Summary**
Choosing an embedding model is an experiment, not a glance at a leaderboard. One day spent building a golden set eliminates months of blind debugging.

⏭ Part 4: A RAG demo on 50 PDFs looks great, but on an organization's 100,000 real documents, recall collapses. In the next part, we show why the culprit is not the language model but the data that was broken before it reached the model.

## 📎 Sources

MTEB / MMTEB (ICLR 2025) | Qwen3-Embedding Model Card | Kusupati et al., Matryoshka Representation Learning (NeurIPS 2022) | multilingual-e5 Model Card | FaMTEB (Findings of EMNLP 2025) | Yalda-Embedding: Open Development of a Competitive Persian Retrieval Model (arXiv 2610.32933, 2026)
