// Everything about the site owner that appears on more than one page.
// Edit here, and every page updates.

export const profile = {
  name: 'Maryam Najafi',
  nameFa: 'مریم نجفی',
  role: 'Senior AI Researcher & Technical Lead',
  headline: 'Senior AI Researcher · Technical Lead · AI Consultant',
  focus: ['LLM agents', 'enterprise RAG systems', 'continual learning for LLMs'],
  location: 'Limerick, Ireland',
  affiliation: 'University of Limerick',
  // Leave empty to hide the email button everywhere. The contact form sends to this address too.
  email: 'najafi.maryam@ul.ie',
  links: {
    scholar: 'https://scholar.google.com/citations?user=puRlOcwAAAAJ&hl=en',
    linkedin: 'https://www.linkedin.com/in/maryaminj',
    github: 'https://github.com/MaryNJ1995',
    orcid: 'https://orcid.org/0000-0001-5025-2044',
    acl: 'https://aclanthology.org/people/maryam-najafi/',
  },
  tagline:
    'I lead the design of LLM agents and retrieval systems that hold up in production, and I research how language models can keep learning without forgetting what they know.',
  intro: [
    'I am a senior AI researcher and technical lead with more than eight years in NLP and language models, across research labs, enterprise products and university teaching.',
    'At Part AI Research Center I led the technical team behind Danabot, a conversational AI platform for banking and healthcare clients, for two and a half years: I turned client needs into scoped LLM programmes, set the research and engineering plan, and mentored the engineers who delivered multi-agent assistants, retrieval-augmented chatbots and bilingual language services.',
    'Today I combine funded doctoral research at the University of Limerick, on how LLMs keep learning without forgetting, with applied AI work for industry on finance data, and I teach machine learning and database systems at UL.',
  ],
  principle:
    'I care about fair evaluation: equal budgets, tuned baselines and clear metrics. In my own experiments, several published methods did not beat a well-tuned baseline, and that shapes how I design, review and report every study.',
  languages: [
    { name: 'English', level: 'Fluent' },
    { name: 'Persian', level: 'Native' },
    { name: 'Turkish', level: 'Fluent' },
  ],
};

export const stats = [
  { value: '8+', label: 'years in AI research and engineering' },
  { value: '2.5', label: 'years leading an LLM product team' },
  { value: '8', label: 'peer-reviewed papers, incl. a Q1 journal' },
  { value: '2×', label: 'first place at PAN @ CLEF' },
];

export const researchThemes = [
  {
    key: 'agents',
    title: 'Agentic AI & enterprise retrieval',
    text: 'Multi-agent workflows in LangGraph, retrieval grounded in an organisation’s own documents, and the evaluation that decides whether an assistant is ready for real users: accuracy, grounding, refusal and cost.',
    tags: ['LLM agents', 'Multi-agent', 'RAG', 'Evaluation'],
  },
  {
    key: 'continual',
    title: 'Continual learning for LLMs',
    text: 'When does a new task interfere with what a model already knows? I build predictors of interference and use them to choose, per task, between plain fine-tuning, replay of earlier data, and protecting old knowledge in a separate subspace.',
    tags: ['LoRA', 'Forgetting', 'Gradient projection', 'Replay'],
  },
  {
    key: 'peft',
    title: 'Efficient adaptation of LLMs',
    text: 'The mathematics behind LoRA and its variants, and when each one is worth its cost. Lead author of the PEFT Unlocked review in Artificial Intelligence Review, and developing HEAD-LoRA, a new LoRA variant.',
    tags: ['PEFT', 'LoRA variants', 'Efficient adaptation'],
  },
  {
    key: 'trust',
    title: 'Trustworthy language AI',
    text: 'Detecting machine-generated text, rewriting toxic text with reinforcement learning while keeping its meaning, and stylometry for authorship analysis.',
    tags: ['MGT detection', 'RL (PPO)', 'Detoxification', 'Authorship'],
  },
];

// Senior-level areas of expertise (used on the Experience page and the CV).
export const expertise = [
  {
    title: 'Agentic AI & LLM systems',
    text: 'Multi-agent architectures, tool use and structured outputs, retrieval-augmented generation over enterprise documents, guardrails and human hand-off.',
  },
  {
    title: 'Technical leadership',
    text: 'Leading research and engineering teams, turning client and product needs into scoped AI programmes, code review, planning and mentoring.',
  },
  {
    title: 'AI strategy & advisory',
    text: 'Build-or-adapt decisions, model and vendor choice, cost and latency trade-offs, and evaluation plans that decide when a system is ready for release.',
  },
  {
    title: 'Research & evaluation',
    text: 'Continual learning and parameter-efficient fine-tuning, fair baselines and budgets, reproducible experiments, peer-reviewed publication.',
  },
  {
    title: 'Responsible & regulated data',
    text: 'Confidential banking, healthcare and finance data under GDPR, FAIR documentation, privacy-aware pipelines and source-grounded answers.',
  },
  {
    title: 'Teaching & knowledge sharing',
    text: 'University teaching in machine learning and databases, and a public series on running LLM systems in production.',
  },
];

export const toolkit =
  'LangGraph, LangChain, RAG, PEFT / LoRA, RLHF, vLLM, PyTorch, Hugging Face, Python, SQL, Docker, MLflow';
