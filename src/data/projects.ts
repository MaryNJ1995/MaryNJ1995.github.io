// Projects, kept deliberately high level: one line each, no implementation detail.

export type Project = {
  title: string;
  line: string;
  area: string;
  status: 'In progress' | 'Under review' | 'Prototype' | 'Completed';
  year: string;
};

export const ongoing: Project[] = [
  {
    title: 'DOPA: protecting decisions, not activations',
    line: 'A continual-learning method for LoRA that protects what a model decides rather than every internal activation.',
    area: 'Continual learning · LoRA',
    status: 'In progress',
    year: '2026',
  },
  {
    title: 'Choosing the right protection for each new task',
    line: 'Predicting when a new task will interfere with what an LLM already knows, before training starts.',
    area: 'Continual learning · LLMs',
    status: 'In progress',
    year: '2025 – 2026',
  },
  {
    title: 'HEAD-LoRA',
    line: 'A LoRA variant that gives adapter capacity only where the model still needs it.',
    area: 'Efficient fine-tuning',
    status: 'In progress',
    year: '2026',
  },
  {
    title: 'Representation geometry of transformers and LLMs',
    line: 'How pretrained and fine-tuned models organise classes in their feature space.',
    area: 'Representation learning',
    status: 'In progress',
    year: '2026',
  },
  {
    title: 'Agentic AI on enterprise finance data',
    line: 'Retrieval-augmented and agentic assistants that answer questions over a firm’s documents and databases, and know when not to answer.',
    area: 'Agentic AI · RAG',
    status: 'In progress',
    year: '2026',
  },
  {
    title: 'A national-scale farm accounts dataset',
    line: '25 million curated double-entry transactions from Irish farms, with benchmarks for analytics and machine learning.',
    area: 'Data · Benchmarks',
    status: 'Under review',
    year: '2026',
  },
  {
    title: 'FrontDoor',
    line: 'A multilingual, multi-agent AI front desk for primary care.',
    area: 'Agentic AI · Healthcare',
    status: 'Prototype',
    year: '2026',
  },
  {
    title: 'Machine learning for biopharmaceutical manufacturing',
    line: 'Learning from mass-spectrometry data, with the Bernal Institute and industry partners.',
    area: 'Applied ML',
    status: 'In progress',
    year: '2026',
  },
];

export const completed: Project[] = [
  {
    title: 'Danabot conversational AI platform',
    line: 'Banking and healthcare assistants built by the team I led at Part AI Research Center.',
    area: 'LLM products · Team lead',
    status: 'Completed',
    year: '2020 – 2024',
  },
  {
    title: 'Multi-agent medical question answering',
    line: 'A LangGraph multi-agent assistant, 18% better reasoning performance than the system before it.',
    area: 'Agentic AI · Healthcare',
    status: 'Completed',
    year: 'Part AI',
  },
  {
    title: 'Retrieval-augmented banking assistants',
    line: 'Assistants grounded in client documents, on fine-tuned LLMs.',
    area: 'RAG · Banking',
    status: 'Completed',
    year: 'Part AI',
  },
  {
    title: 'Flight-booking dialogue system',
    line: 'Dialogue state tracking with 90% intent accuracy.',
    area: 'Conversational AI',
    status: 'Completed',
    year: 'Part AI',
  },
  {
    title: 'Bilingual English–Persian language services',
    line: 'Paraphrase generation, entity recognition, question answering and sentiment analysis in production.',
    area: 'NLP',
    status: 'Completed',
    year: 'Part AI',
  },
  {
    title: 'University of Limerick assistant',
    line: 'A question-answering assistant over official university content.',
    area: 'RAG · LangGraph',
    status: 'Completed',
    year: '2025',
  },
  {
    title: 'BinocularsLLM',
    line: 'Machine-generated text detection; first of 30 teams at PAN 2024.',
    area: 'Trustworthy AI',
    status: 'Completed',
    year: '2024',
  },
  {
    title: 'ToxiCleanse RL',
    line: 'Rewriting toxic text with reinforcement learning while keeping its meaning.',
    area: 'Trustworthy AI · RL',
    status: 'Completed',
    year: '2024',
  },
  {
    title: 'PEFT Unlocked',
    line: 'A Q1 journal review of parameter-efficient fine-tuning and LoRA.',
    area: 'Efficient fine-tuning',
    status: 'Completed',
    year: '2026',
  },
  {
    title: 'Authorship analysis',
    line: 'Best approach at PAN 2022, and Persian author attribution for my MSc.',
    area: 'NLP · Stylometry',
    status: 'Completed',
    year: '2020 – 2022',
  },
];
