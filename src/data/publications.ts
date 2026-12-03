// Publications, newest first. Author order is checked against the published PDFs.
// `me` marks how the site owner's name is written in the author list.

export type Pub = {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  venueShort: string;
  year: number;
  type: 'journal' | 'conference' | 'under-review';
  featured?: boolean;
  award?: string;
  summary: string;
  contribution?: string;
  equal?: boolean; // equal contribution marked in the paper
  links: { label: string; url: string }[];
  bibtex?: string;
};

export const ME = 'Maryam Najafi';

export const publications: Pub[] = [
  {
    id: 'najafi2026peft',
    title:
      'PEFT Unlocked: Methodologies, Formulas, and Applications in Efficient LLM Adaptation with a Specific Focus on LoRA',
    authors: ['Maryam Najafi', 'Ehsan Tavan', 'Stefan Kuhn', 'Salaheddin Alakkari', 'Simon Colreavy-Donnelly'],
    venue: 'Artificial Intelligence Review (Springer)',
    venueShort: 'AI Review · Q1',
    year: 2026,
    type: 'journal',
    featured: true,
    summary:
      'A systematic review of parameter-efficient fine-tuning that works through the mathematics of LoRA and its variants and compares when each one is worth its cost.',
    contribution: 'Lead author. Designed the review, worked through the formulations of LoRA and its variants, and wrote the comparison and most of the paper.',
    links: [
      { label: 'DOI', url: 'https://doi.org/10.1007/s10462-026-11620-8' },
      { label: 'UL record', url: 'https://pure.ul.ie/en/publications/peft-unlocked-methodologies-formulas-and-applications-in-efficien/' },
      { label: 'Preprint', url: 'https://doi.org/10.21203/rs.3.rs-7857967/v1' },
    ],
    bibtex: `@article{najafi2026peft,
  title   = {PEFT Unlocked: Methodologies, Formulas, and Applications in Efficient LLM Adaptation with a Specific Focus on LoRA},
  author  = {Najafi, Maryam and Tavan, Ehsan and Kuhn, Stefan and Alakkari, Salaheddin and Colreavy-Donnelly, Simon},
  journal = {Artificial Intelligence Review},
  publisher = {Springer},
  year    = {2026},
  doi     = {10.1007/s10462-026-11620-8}
}`,
  },
  {
    id: 'tavan2024binoculars',
    title:
      "MarSan at PAN: BinocularsLLM, Fusing Binoculars' Insight with the Proficiency of Large Language Models for Machine-Generated Text Detection",
    authors: ['Ehsan Tavan', 'Maryam Najafi'],
    venue: 'Working Notes of CLEF 2024 (PAN), CEUR-WS Vol-3740',
    venueShort: 'PAN @ CLEF 2024',
    year: 2024,
    type: 'conference',
    featured: true,
    equal: true,
    award: '1st of 30 teams',
    summary:
      'Detects machine-generated text by combining fine-tuned LLM classifiers with the Binoculars score. Ranked first of 30 teams in the PAN 2024 Generative AI Authorship Verification task (ROC-AUC 96.1%).',
    contribution: 'Co-designed the ensemble of fine-tuned LLM classifiers and the Binoculars score, ran experiments and co-wrote the paper.',
    links: [
      { label: 'PDF', url: 'https://ceur-ws.org/Vol-3740/paper-281.pdf' },
      { label: 'Code', url: 'https://github.com/marsanteam/BinocularsLLM' },
    ],
    bibtex: `@inproceedings{tavan2024binocularsllm,
  title     = {MarSan at PAN: BinocularsLLM, Fusing Binoculars' Insight with the Proficiency of Large Language Models for Machine-Generated Text Detection},
  author    = {Tavan, Ehsan and Najafi, Maryam},
  booktitle = {Working Notes of the Conference and Labs of the Evaluation Forum (CLEF 2024)},
  series    = {CEUR Workshop Proceedings},
  volume    = {3740},
  year      = {2024},
  url       = {https://ceur-ws.org/Vol-3740/paper-281.pdf}
}`,
  },
  {
    id: 'najafi2024toxicleanse',
    title: 'Marsan at PAN 2024 TextDetox: ToxiCleanse RL, Paving the Way for Toxicity-Free Online Discourse',
    authors: ['Maryam Najafi', 'Ehsan Tavan', 'Simon Colreavy'],
    venue: 'Working Notes of CLEF 2024 (PAN), CEUR-WS Vol-3740',
    venueShort: 'PAN @ CLEF 2024',
    year: 2024,
    type: 'conference',
    featured: true,
    equal: true,
    summary:
      'Rewrites toxic text while keeping its meaning, using PPO reinforcement learning with a reward model built on text similarity and toxicity.',
    contribution: 'Lead author. Designed the PPO-based method and its reward model, ran the experiments and wrote the paper.',
    links: [
      { label: 'PDF', url: 'https://ceur-ws.org/Vol-3740/paper-269.pdf' },
      { label: 'Code', url: 'https://github.com/marsanteam/PAN_TextDetox_2024' },
    ],
    bibtex: `@inproceedings{najafi2024toxicleanse,
  title     = {Marsan at PAN 2024 TextDetox: ToxiCleanse RL, Paving the Way for Toxicity-Free Online Discourse},
  author    = {Najafi, Maryam and Tavan, Ehsan and Colreavy, Simon},
  booktitle = {Working Notes of the Conference and Labs of the Evaluation Forum (CLEF 2024)},
  series    = {CEUR Workshop Proceedings},
  volume    = {3740},
  year      = {2024},
  url       = {https://ceur-ws.org/Vol-3740/paper-269.pdf}
}`,
  },
  {
    id: 'tavan2023sexism',
    title:
      'MarSan at SemEval-2023 Task 10: Can Adversarial Training with help of a Graph Convolutional Network Detect Explainable Sexism?',
    authors: ['Ehsan Tavan', 'Maryam Najafi'],
    venue: 'Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023), ACL, pp. 1011–1020',
    venueShort: 'SemEval @ ACL 2023',
    year: 2023,
    type: 'conference',
    summary: 'Explainable detection of online sexism with adversarial training on top of a graph convolutional network.',
    contribution: 'Co-designed the model and evaluation and co-wrote the paper.',
    links: [
      { label: 'Paper', url: 'https://aclanthology.org/2023.semeval-1.139/' },
      { label: 'DOI', url: 'https://doi.org/10.18653/v1/2023.semeval-1.139' },
    ],
    bibtex: `@inproceedings{tavan-najafi-2023-marsan,
  title     = {MarSan at SemEval-2023 Task 10: Can Adversarial Training with help of a Graph Convolutional Network Detect Explainable Sexism?},
  author    = {Tavan, Ehsan and Najafi, Maryam},
  booktitle = {Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023)},
  year      = {2023},
  address   = {Toronto, Canada},
  publisher = {Association for Computational Linguistics},
  pages     = {1011--1020},
  doi       = {10.18653/v1/2023.semeval-1.139}
}`,
  },
  {
    id: 'najafi2022sarcasm',
    title: 'MarSan at SemEval-2022 Task 6: iSarcasm Detection via T5 and Sequence Learners',
    authors: ['Maryam Najafi', 'Ehsan Tavan'],
    venue: 'Proceedings of the 16th International Workshop on Semantic Evaluation (SemEval-2022), ACL, pp. 978–986',
    venueShort: 'SemEval @ NAACL 2022',
    year: 2022,
    type: 'conference',
    summary:
      'Intended-sarcasm detection in English and Arabic: a transformer encoder, LSTM and attention on top of T5, reused across all three subtasks.',
    contribution: 'Lead author. Built the T5-based model, ran the experiments and wrote the paper.',
    links: [
      { label: 'Paper', url: 'https://aclanthology.org/2022.semeval-1.137/' },
      { label: 'DOI', url: 'https://doi.org/10.18653/v1/2022.semeval-1.137' },
      { label: 'Code', url: 'https://github.com/marsanteam/Sarcasm_Detection' },
    ],
    bibtex: `@inproceedings{najafi-tavan-2022-marsan,
  title     = {MarSan at SemEval-2022 Task 6: iSarcasm Detection via T5 and Sequence Learners},
  author    = {Najafi, Maryam and Tavan, Ehsan},
  booktitle = {Proceedings of the 16th International Workshop on Semantic Evaluation (SemEval-2022)},
  year      = {2022},
  address   = {Seattle, United States},
  publisher = {Association for Computational Linguistics},
  pages     = {978--986},
  doi       = {10.18653/v1/2022.semeval-1.137}
}`,
  },
  {
    id: 'tavan2022ner',
    title: 'MarSan at SemEval-2022 Task 11: Multilingual Complex Named Entity Recognition Using T5 and Transformer Encoder',
    authors: ['Ehsan Tavan', 'Maryam Najafi'],
    venue: 'Proceedings of the 16th International Workshop on Semantic Evaluation (SemEval-2022), ACL, pp. 1639–1647',
    venueShort: 'SemEval @ NAACL 2022',
    year: 2022,
    type: 'conference',
    summary:
      'Complex named entities in 11 languages with T5 / mT5 and a transformer encoder; a sub-token check added 4 points of F1 in English.',
    contribution: 'Co-developed the model and experiments and co-wrote the paper.',
    links: [
      { label: 'Paper', url: 'https://aclanthology.org/2022.semeval-1.226/' },
      { label: 'DOI', url: 'https://doi.org/10.18653/v1/2022.semeval-1.226' },
      { label: 'Code', url: 'https://github.com/marsanteam/Complex_NER_SemEval' },
    ],
    bibtex: `@inproceedings{tavan-najafi-2022-marsan,
  title     = {MarSan at SemEval-2022 Task 11: Multilingual complex named entity recognition using T5 and transformer encoder},
  author    = {Tavan, Ehsan and Najafi, Maryam},
  booktitle = {Proceedings of the 16th International Workshop on Semantic Evaluation (SemEval-2022)},
  year      = {2022},
  address   = {Seattle, United States},
  publisher = {Association for Computational Linguistics},
  pages     = {1639--1647},
  doi       = {10.18653/v1/2022.semeval-1.226}
}`,
  },
  {
    id: 'najafi2022authorship',
    title: 'Text-to-Text Transformer in Authorship Verification Via Stylistic and Semantical Analysis',
    authors: ['Maryam Najafi', 'Ehsan Tavan'],
    venue: 'Working Notes of CLEF 2022 (PAN), CEUR-WS Vol-3180, pp. 2607–2616',
    venueShort: 'PAN @ CLEF 2022',
    year: 2022,
    type: 'conference',
    featured: true,
    equal: true,
    award: 'Best approach · 1st place',
    summary:
      'Decides whether two texts share an author by combining T5 embeddings with stylistic features. Best approach in the PAN 2022 Authorship Verification task.',
    contribution: 'Lead author. Designed the combination of T5 embeddings and stylistic features, ran the experiments and wrote the paper.',
    links: [
      { label: 'PDF', url: 'https://ceur-ws.org/Vol-3180/paper-215.pdf' },
      { label: 'Code', url: 'https://github.com/marsanteam/Authorship_Verification' },
    ],
    bibtex: `@inproceedings{najafi2022authorship,
  title     = {Text-to-Text Transformer in Authorship Verification Via Stylistic and Semantical Analysis},
  author    = {Najafi, Maryam and Tavan, Ehsan},
  booktitle = {Working Notes of the Conference and Labs of the Evaluation Forum (CLEF 2022)},
  series    = {CEUR Workshop Proceedings},
  volume    = {3180},
  pages     = {2607--2616},
  year      = {2022},
  url       = {https://ceur-ws.org/Vol-3180/paper-215.pdf}
}`,
  },
  {
    id: 'tavan2022irony',
    title:
      'Identifying Ironic Content Spreaders on Twitter Using Psychometrics, Contextual and Ironic Features with Gradient Boosting Classifier',
    authors: ['Ehsan Tavan', 'Maryam Najafi', 'Reza Moradi'],
    venue: 'Working Notes of CLEF 2022 (PAN), CEUR-WS Vol-3180, pp. 2687–2697',
    venueShort: 'PAN @ CLEF 2022',
    year: 2022,
    type: 'conference',
    equal: true,
    summary:
      "Profiles users who spread irony by combining the author's psychometric traits, contextual features from SBERT and T5, and irony features in a gradient boosting classifier.",
    contribution: 'Co-designed the features and classifier and co-wrote the paper.',
    links: [
      { label: 'PDF', url: 'https://ceur-ws.org/Vol-3180/paper-224.pdf' },
      { label: 'Code', url: 'https://github.com/marsanteam/Author_Profiling' },
    ],
    bibtex: `@inproceedings{tavan2022irony,
  title     = {Identifying Ironic Content Spreaders on Twitter Using Psychometrics, Contextual and Ironic Features with Gradient Boosting Classifier},
  author    = {Tavan, Ehsan and Najafi, Maryam and Moradi, Reza},
  booktitle = {Working Notes of the Conference and Labs of the Evaluation Forum (CLEF 2022)},
  series    = {CEUR Workshop Proceedings},
  volume    = {3180},
  pages     = {2687--2697},
  year      = {2022},
  url       = {https://ceur-ws.org/Vol-3180/paper-224.pdf}
}`,
  },
];

export const underReview: Pub[] = [
  {
    id: 'najafi2026farm',
    title:
      'A Farm Accounts Dataset from Ireland: 25 Million Double-entry Transactions Curated and Validated for Analytics and Machine Learning',
    authors: ['Maryam Najafi', 'R. Hart', 'O. Malone', 'Salaheddin Alakkari', 'Simon Colreavy'],
    venue: 'Submitted to Computers and Electronics in Agriculture',
    venueShort: 'Under review',
    year: 2026,
    type: 'under-review',
    summary:
      'A curated dataset of 25 million double-entry bookkeeping transactions from Irish farms, with benchmarks for farm-income nowcasting and automatic coding of bank payments.',
    links: [{ label: 'Benchmark code', url: 'https://github.com/MaryamNajafiAI/farm-accounts-benchmarks' }],
  },
];
