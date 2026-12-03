// Projects. `kind` groups them on the Projects page.

export type Project = {
  title: string;
  kind: 'research' | 'industry' | 'open-source';
  year: string;
  text: string;
  highlight?: string;
  stack: string[];
  links?: { label: string; url: string }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: 'Continual LoRA: choosing how to protect old knowledge',
    kind: 'research',
    year: '2024 – Present',
    text: 'PhD research on predicting when a new task will interfere with what an LLM already knows, and choosing per task between plain fine-tuning, replay and subspace protection. Every method is compared against a well-tuned LoRA baseline under the same budget.',
    highlight: 'PhD · Research Ireland CRT-AI',
    stack: ['PyTorch', 'PEFT', 'LoRA', 'Continual learning'],
    featured: true,
  },
  {
    title: 'Multi-agent medical assistant',
    kind: 'industry',
    year: 'Part AI',
    text: 'A LangGraph multi-agent system for medical question answering, with agents for disease detection, transcript generation and context-aware answers. Built on GDPR-compliant data pipelines for confidential healthcare data.',
    highlight: '+18% reasoning performance',
    stack: ['LangGraph', 'LLMs', 'Multi-agent', 'GDPR'],
    featured: true,
  },
  {
    title: 'UL RAG Assistant',
    kind: 'open-source',
    year: '2025',
    text: 'A question-answering assistant for the University of Limerick that ingests official UL web content, searches it with hybrid BM25 and dense retrieval, re-ranks with a cross-encoder and answers through a LangGraph pipeline with safety and routing steps.',
    highlight: 'Hybrid retrieval + LangGraph',
    stack: ['LangGraph', 'BM25', 'Cross-encoder', 'FastAPI', 'Streamlit'],
    links: [{ label: 'Code', url: 'https://github.com/MaryNJ1995/ul_rag_assistant' }],
    featured: true,
  },
  {
    title: 'BinocularsLLM',
    kind: 'research',
    year: '2024',
    text: 'Machine-generated text detection that fuses fine-tuned LLM classifiers with the Binoculars score.',
    highlight: '1st of 30 teams · ROC-AUC 96.1%',
    stack: ['LLMs', 'Fine-tuning', 'Ensembles'],
    links: [
      { label: 'Code', url: 'https://github.com/marsanteam/BinocularsLLM' },
      { label: 'Paper', url: 'https://ceur-ws.org/Vol-3740/paper-281.pdf' },
    ],
    featured: true,
  },
  {
    title: 'ToxiCleanse RL',
    kind: 'research',
    year: '2024',
    text: 'Text detoxification with PPO: the policy rewrites toxic text and a reward model scores both meaning preservation and toxicity.',
    highlight: 'PAN @ CLEF 2024',
    stack: ['RL (PPO)', 'Reward modelling', 'Transformers'],
    links: [
      { label: 'Code', url: 'https://github.com/marsanteam/PAN_TextDetox_2024' },
      { label: 'Paper', url: 'https://ceur-ws.org/Vol-3740/paper-269.pdf' },
    ],
  },
  {
    title: 'Danabot conversational AI platform',
    kind: 'industry',
    year: '2020 – 2024',
    text: 'Conversational AI for banking and healthcare clients. As technical team lead I turned client requirements into scoped projects and shipped RAG banking chatbots on fine-tuned LLMs with vector stores, retrievers and re-rankers.',
    highlight: 'Led the team for 2.5 years',
    stack: ['RAG', 'LangChain', 'Fine-tuned LLMs', 'Re-rankers'],
  },
  {
    title: 'Flight-booking dialogue system',
    kind: 'industry',
    year: 'Part AI',
    text: 'Research on dialogue state tracking with NLU and NLG components for a flight-reservation assistant.',
    highlight: '90% intent accuracy',
    stack: ['DST', 'NLU', 'NLG', 'Transformers'],
  },
  {
    title: 'Bilingual English–Persian NLP services',
    kind: 'industry',
    year: '2020 – 2024',
    text: 'Production services for T5 paraphrase generation, named entity recognition, question answering and stock-market sentiment analysis, plus a paraphrase-mining service that cleaned and grouped training data.',
    stack: ['T5', 'SBERT', 'NER', 'QA', 'Flask', 'Docker'],
  },
  {
    title: 'Farm accounts dataset & benchmarks',
    kind: 'open-source',
    year: '2026',
    text: 'Benchmark and evaluation code for a curated dataset of 25 million double-entry transactions from Irish farms: farm-income nowcasting and automatic coding of bank payments. The repository holds code only, no data.',
    highlight: 'Under review',
    stack: ['SQL', 'Python', 'Benchmarking'],
    links: [{ label: 'Code', url: 'https://github.com/MaryNJ1995/farm-accounts-benchmarks' }],
  },
  {
    title: 'Narrative story similarity',
    kind: 'research',
    year: '2026',
    text: 'A system for SemEval-2026 Task 4 that learns multi-view narrative embeddings from the story text and LLM-generated views of its theme, event chain and outcome, trained with triplet and view-invariant contrastive objectives.',
    stack: ['LLMs', 'Contrastive learning', 'Embeddings'],
    links: [{ label: 'Code', url: 'https://github.com/MaryNJ1995/narrative_similarity2026' }],
  },
  {
    title: 'Authorship verification (PAN 2022 winner)',
    kind: 'research',
    year: '2022',
    text: 'T5 embeddings combined with stylistic features to decide whether two texts share an author.',
    highlight: 'Best approach at PAN 2022',
    stack: ['T5', 'Stylometry'],
    links: [
      { label: 'Code', url: 'https://github.com/marsanteam/Authorship_Verification' },
      { label: 'Paper', url: 'https://ceur-ws.org/Vol-3180/paper-215.pdf' },
    ],
  },
  {
    title: 'Persian author attribution',
    kind: 'open-source',
    year: 'MSc · 2020',
    text: 'MSc work on identifying the author of Persian texts with dense recursive connections and attention, from data preparation to a Flask demo.',
    stack: ['PyTorch', 'Hazm', 'Attention', 'Flask'],
    links: [{ label: 'Code', url: 'https://github.com/MaryNJ1995/Author_Attribution' }],
  },
  {
    title: 'Multilingual complex NER',
    kind: 'open-source',
    year: '2022',
    text: 'Complex named entity recognition in 11 languages with T5 / mT5 and a transformer encoder (SemEval-2022 Task 11).',
    stack: ['mT5', 'Transformers', 'BPEmb'],
    links: [{ label: 'Code', url: 'https://github.com/marsanteam/Complex_NER_SemEval' }],
  },
  {
    title: 'iSarcasm detection',
    kind: 'open-source',
    year: '2022',
    text: 'Intended-sarcasm detection in English and Arabic with T5, a transformer encoder, LSTM and attention (SemEval-2022 Task 6).',
    stack: ['T5', 'LSTM', 'Attention'],
    links: [{ label: 'Code', url: 'https://github.com/marsanteam/Sarcasm_Detection' }],
  },
];
