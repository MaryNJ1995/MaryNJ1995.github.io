// Everything about the site owner that appears on more than one page.
// Edit here, and every page updates.

export const profile = {
  name: 'Maryam Najafi',
  nameFa: 'مریم نجفی',
  role: 'AI Researcher & Applied Scientist',
  focus: ['Large language models', 'Continual learning', 'RAG & multi-agent systems'],
  location: 'Limerick, Ireland',
  affiliation: 'University of Limerick',
  // Leave empty to hide the email button. Fill in to show it on the home and contact sections.
  email: 'najafi.maryam@ul.ie',
  links: {
    scholar: 'https://scholar.google.com/citations?user=puRlOcwAAAAJ&hl=en',
    github: 'https://github.com/MaryNJ1995',
    linkedin: 'https://www.linkedin.com/in/maryaminj',
    acl: 'https://aclanthology.org/people/maryam-najafi/',
    team: 'https://github.com/marsanteam',
  },
  tagline:
    'I build language AI that holds up in production, and I research how large language models can learn new tasks without forgetting what they already know.',
  intro: [
    'I am a funded PhD researcher at the University of Limerick, in the Research Ireland Centre for Research Training in Artificial Intelligence. My research is on continual learning for LLMs with LoRA adapters: predicting when a new task will interfere with what a model already knows, so the right protection can be chosen for each task.',
    'Before my PhD I spent four and a half years at Part AI Research Center in Tehran building LLM systems for banking and healthcare clients, and led the Danabot conversational AI team for two and a half years. Today I also build RAG systems on financial data at Ifac and teach database systems at UL.',
  ],
  principle:
    'I care about fair evaluation: equal budgets, tuned baselines and clear metrics. In my own experiments, several published methods did not beat a well-tuned baseline, and that shapes how I design and report every study.',
  languages: [
    { name: 'English', level: 'Fluent' },
    { name: 'Persian', level: 'Native' },
    { name: 'Turkish', level: 'Fluent' },
  ],
};

export const stats = [
  { value: '6+', label: 'years building NLP and LLM systems' },
  { value: '8', label: 'peer-reviewed papers' },
  { value: '2×', label: 'first place at PAN@CLEF' },
  { value: 'Q1', label: 'lead-author review in AI Review' },
];

export const researchThemes = [
  {
    key: 'continual',
    title: 'Continual learning for LLMs',
    text: 'When does a new task interfere with what a model already knows? I build predictors of interference and use them to choose, per task, between plain fine-tuning, replay of earlier data, and protecting old knowledge in a separate subspace.',
    tags: ['LoRA', 'Forgetting', 'Gradient projection', 'Replay'],
  },
  {
    key: 'peft',
    title: 'Parameter-efficient fine-tuning',
    text: 'The mathematics behind LoRA and its variants, and when each one is worth its cost. Lead author of the PEFT Unlocked review in Artificial Intelligence Review, and developing HEAD-LoRA, a new LoRA variant.',
    tags: ['PEFT', 'LoRA variants', 'Efficient adaptation'],
  },
  {
    key: 'agents',
    title: 'LLM agents & retrieval systems',
    text: 'Multi-agent workflows in LangGraph, retrieval grounded in real documents with hybrid search and re-rankers, and testing answers for accuracy and grounding before anything reaches users.',
    tags: ['RAG', 'LangGraph', 'Multi-agent', 'Evaluation'],
  },
  {
    key: 'trust',
    title: 'Trustworthy language AI',
    text: 'Detecting machine-generated text, rewriting toxic text with reinforcement learning while keeping its meaning, and stylometry for authorship analysis.',
    tags: ['MGT detection', 'RL (PPO)', 'Detoxification', 'Authorship'],
  },
];

export const skills = [
  {
    group: 'LLMs & generative AI',
    items: ['RAG', 'AI agents & multi-agent systems', 'LangGraph', 'LangChain', 'PEFT / LoRA', 'Instruction tuning', 'RLHF / RLAIF', 'LLM evaluation', 'vLLM', 'Prompt engineering (CoT, ToT)'],
  },
  {
    group: 'NLP',
    items: ['Transformers (BERT, T5, SBERT)', 'Embeddings & semantic search', 'Vector stores, retrievers, re-rankers', 'Question answering', 'NER', 'Dialogue state tracking', 'NLU / NLG', 'Multilingual & Persian NLP'],
  },
  {
    group: 'Machine learning',
    items: ['PyTorch', 'Hugging Face', 'TensorFlow / Keras', 'scikit-learn', 'Reinforcement learning (PPO)', 'Optuna', 'Experimental design & benchmarking'],
  },
  {
    group: 'Engineering & data',
    items: ['Python', 'SQL', 'Docker', 'Git', 'MLflow', 'Flask / FastAPI', 'Linux & GPU training', 'GDPR & FAIR data practice'],
  },
];
