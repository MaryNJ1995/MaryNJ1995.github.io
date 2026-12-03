// Experience, education, teaching, awards and news.

export type Role = {
  title: string;
  period: string;
};

export type Job = {
  org: string;
  place: string;
  period: string;
  kind: 'industry' | 'academia';
  roles: Role[];
  points: string[];
  tags?: string[];
};

export const experience: Job[] = [
  {
    org: 'Ifac',
    place: 'Limerick, Ireland · Hybrid',
    period: 'Aug 2026 – Present',
    kind: 'industry',
    roles: [{ title: 'Big Data Analyst (contract)', period: 'Aug 2026 – Present' }],
    points: [
      'Building a retrieval-augmented (RAG) chatbot over internal finance documents, so staff can ask questions in plain English and get answers grounded in source documents.',
      'Writing SQL to extract, clean and analyse the financial datasets behind reporting and the chatbot knowledge base.',
      'Testing LLM answers for accuracy and source grounding before release to business users.',
    ],
    tags: ['RAG', 'LLMs', 'SQL', 'Finance'],
  },
  {
    org: 'University of Limerick',
    place: 'Limerick, Ireland',
    period: 'Jan 2024 – Present',
    kind: 'academia',
    roles: [
      { title: 'Doctoral Researcher, Artificial Intelligence', period: 'Jan 2024 – Present' },
      { title: 'Teaching Assistant', period: 'Sep 2024 – Present' },
    ],
    points: [
      'Lead author of a systematic review of parameter-efficient fine-tuning that derives the mathematics behind LoRA and its variants (Artificial Intelligence Review, Springer, Q1).',
      'Running controlled experiments on continual learning with LoRA, comparing published methods against well-tuned LoRA baselines under equal budgets.',
      'Built ToxiCleanse RL (PPO with a similarity and toxicity reward model) and co-developed BinocularsLLM, ranked first of 30 teams at PAN 2024.',
      'Designed a memory-based conversational assistant for the University of Limerick that answers questions by retrieving from official university web content.',
      'Teaching labs and tutorials for undergraduate and postgraduate modules (see Teaching).',
    ],
    tags: ['Continual learning', 'LoRA', 'RL', 'Teaching'],
  },
  {
    org: 'Part AI Research Center',
    place: 'Tehran, Iran',
    period: 'Apr 2020 – Oct 2024',
    kind: 'industry',
    roles: [
      { title: 'Technical Team Lead, Danabot', period: 'Apr 2022 – Oct 2024' },
      { title: 'NLP Researcher / Engineer', period: 'Apr 2020 – Oct 2024' },
    ],
    points: [
      'Led the Danabot conversational AI team for two and a half years: turned client and product requirements into research and engineering plans, ran planning, code reviews and retrospectives, and mentored junior and senior engineers.',
      'Built a multi-agent medical question-answering assistant in LangGraph (disease detection, transcript generation, context-aware answers) that improved reasoning performance by 18% over our earlier system.',
      'Delivered RAG banking chatbots on fine-tuned LLMs, with vector stores, retrievers and re-rankers so answers stayed grounded in client documents.',
      'Led research on dialogue state tracking for a flight-booking assistant (NLU and NLG) that reached 90% intent accuracy.',
      'Shipped bilingual English and Persian NLP services: T5 paraphrase generation, named entity recognition, question answering, stock-market sentiment analysis and a paraphrase-mining service that cleaned and grouped training data.',
      'Worked with confidential banking and healthcare data under GDPR, and documented medical datasets following FAIR principles so results could be reproduced.',
    ],
    tags: ['LLMs', 'LangGraph', 'RAG', 'Team leadership'],
  },
];

export const education = [
  {
    degree: 'PhD in Computer Science (Artificial Intelligence)',
    school: 'University of Limerick, Ireland',
    period: 'Jan 2024 – Dec 2027 (expected)',
    points: [
      'Thesis: Weight optimisation during training of NLP applications.',
      'Funded by Research Ireland through the Centre for Research Training in Artificial Intelligence (Grant 18/CRT/6223).',
      'Supervisors: Simon Colreavy-Donnelly and Salaheddin Alakkari.',
    ],
  },
  {
    degree: 'MSc in Computer Engineering (Artificial Intelligence)',
    school: 'Malek Ashtar University of Technology, Iran',
    period: '2018 – 2020',
    points: ['GPA 19.3 / 20 (3.91 / 4), graduated top of class.', 'Thesis: Authorship identification using AI-based stylometry.'],
  },
  {
    degree: 'BSc in Computer Engineering',
    school: 'Buein Zahra Technical University, Iran',
    period: '2013 – 2018',
    points: ['GPA 16.41 / 20 (3.48 / 4), top 10% of class.', 'Thesis: Intelligent Time Reminder.'],
  },
];

export type Course = {
  code: string;
  title: string;
  level: 'Undergraduate' | 'Postgraduate' | 'Undergraduate & postgraduate';
  term: string;
  role: string;
  topics: string[];
};

export const teaching: Course[] = [
  {
    code: 'CS6401',
    title: 'Database Systems in Practice',
    level: 'Postgraduate',
    term: 'Autumn 2026',
    role: 'Labs & tutorials',
    topics: [
      'SQL aggregation and grouping',
      'Functional dependencies and keys',
      'SQL injection lab',
      'Query tuning with indexes',
      'Transaction management',
      'NoSQL and distributed data',
    ],
  },
  {
    code: 'CS4416',
    title: 'Database Systems',
    level: 'Undergraduate',
    term: 'Autumn 2026',
    role: 'Labs, tutorials & exam review',
    topics: [
      'Single-table queries, joins and subqueries',
      'Set operators and data modification',
      'Views, foreign keys and triggers',
      'Normal forms and 3NF synthesis',
      'Exam review on a warehouse database',
    ],
  },
  {
    code: 'CS4168',
    title: 'Data Mining',
    level: 'Undergraduate',
    term: 'Spring 2026',
    role: 'Group-project assessment & feedback',
    topics: ['Classification', 'Group data-mining projects', 'Written feedback'],
  },
  {
    code: 'UL',
    title: 'NLP, AI, Data Science & Python',
    level: 'Undergraduate & postgraduate',
    term: '2024 – 2025',
    role: 'Labs, tutorials & grading',
    topics: ['Natural language processing', 'Artificial intelligence', 'Data science', 'Python programming'],
  },
];

export const mentoring = [
  {
    title: 'Technical Team Lead, Part AI Research Center',
    period: '2022 – 2024',
    text: 'Mentored junior and senior engineers through code reviews, planning and one-to-one support.',
  },
  {
    title: '«از ریسرچ تا پروداکشن» (From Research to Production)',
    period: '2026 – Present',
    text: 'A free Persian series on how LLM systems are built, evaluated and run in production, shared with 3,000+ followers on LinkedIn.',
  },
];

export const awards = [
  {
    year: '2024',
    title: 'First place of 30 teams',
    detail: 'PAN @ CLEF 2024, Generative AI Authorship Verification (BinocularsLLM)',
  },
  {
    year: '2024',
    title: 'Funded PhD position',
    detail: 'Research Ireland Centre for Research Training in Artificial Intelligence, 2024 – 2027',
  },
  {
    year: '2022',
    title: 'Best approach · first place',
    detail: 'PAN @ CLEF 2022, Authorship Verification shared task',
  },
  {
    year: '2020',
    title: 'Ranked first in MSc cohort',
    detail: 'Malek Ashtar University of Technology',
  },
];

export const news = [
  {
    date: 'Nov 2026',
    text: 'Started «از ریسرچ تا پروداکشن» (From Research to Production), a Persian series on LLM systems in production.',
    href: '/writing/',
  },
  {
    date: 'Sep 2026',
    text: 'Teaching labs and tutorials for CS4416 Database Systems and CS6401 Database Systems in Practice at UL.',
    href: '/teaching/',
  },
  {
    date: 'Aug 2026',
    text: 'Joined Ifac as a Big Data Analyst, building a RAG assistant over finance documents.',
  },
  {
    date: 'Jul 2026',
    text: 'PEFT Unlocked published in Artificial Intelligence Review (Springer, Q1).',
    href: 'https://doi.org/10.1007/s10462-026-11620-8',
  },
  {
    date: 'Sep 2024',
    text: 'BinocularsLLM ranked first of 30 teams at PAN @ CLEF 2024.',
    href: 'https://ceur-ws.org/Vol-3740/paper-281.pdf',
  },
  {
    date: 'Jan 2024',
    text: 'Started my PhD at the University of Limerick, funded by Research Ireland (CRT in AI).',
  },
  {
    date: 'Aug 2022',
    text: 'First place in the PAN @ CLEF 2022 Authorship Verification task.',
    href: 'https://ceur-ws.org/Vol-3180/paper-215.pdf',
  },
];
