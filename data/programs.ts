export const PILLARS = [
  {
    index: '01 / Sadhana',
    title: 'Daily Deliberate Practice',
    subtitle: 'Unbroken rhythm of building',
    body: 'Structured studio engineering focused on writing core systems, pipelines, and evaluators from first principles before leaning on heavy abstractions.',
  },
  {
    index: '02 / Samvad',
    title: 'Socratic Code Reviews',
    subtitle: 'Direct guru-shishya dialogue',
    body: 'Every milestone is defended in live critique with mentors—learning to justify trade-offs, latency budgets, and failure modes clearly.',
  },
  {
    index: '03 / Siddhi',
    title: 'Production Mastery',
    subtitle: 'Systems shipped and reviewed',
    body: 'Build observable, well-documented systems designed to handle real edge cases rather than copy-paste tutorial clones.',
  },
];

export const ELIGIBILITY_TABLETS = [
  {
    tablet: 'Tablet 01',
    icon: 'rect',
    title: 'The Self-Taught Builder',
    body: 'You know syntax and can follow tutorials, but want first-principles mastery over architecture, databases, and scale.',
    tracks: 'Tracks: Web · AI/ML',
  },
  {
    tablet: 'Tablet 02',
    icon: 'circle',
    title: 'The Career Switcher',
    body: 'You bring analytical rigor from another domain and need a disciplined studio to transition into production engineering.',
    tracks: 'Tracks: Web · Data Science',
  },
  {
    tablet: 'Tablet 03',
    icon: 'triangle',
    title: 'The Final-Year Student',
    body: 'You refuse rote campus prep and want to graduate with live, reviewed engineering systems in your portfolio.',
    tracks: 'Tracks: All 3 Disciplines',
  },
  {
    tablet: 'Tablet 04',
    icon: 'square',
    title: 'The Early Founder',
    body: 'You are shipping a technical product and need deep full-stack or applied AI fluency to architect and lead it yourself.',
    tracks: 'Tracks: Web · AI/ML',
  },
] as const;

export const PROGRAMS = [
  {
    kicker: 'Track 01 · [Duration Placeholder]',
    title: 'Web Development',
    subtitle: 'Full-Stack Systems & Distributed Architecture',
    body: 'Master browser internals, TypeScript, React, backend APIs, relational database tuning, and resilient deployment workflows.',
    modules: [
      { name: '01 · Core Runtime & DOM', weeks: '[Wks Placeholder]' },
      { name: '02 · Distributed APIs & SQL', weeks: '[Wks Placeholder]' },
      { name: '03 · Scale & Observability', weeks: '[Wks Placeholder]' },
    ],
    seats: '[Seat Cap Placeholder]',
  },
  {
    kicker: 'Track 02 · [Duration Placeholder]',
    title: 'Data Science',
    subtitle: 'Statistical Modeling & Analytical Pipelines',
    body: 'Build rigor in probability, causal inference, warehouse engineering, experimentation workflows, and analytical decision systems.',
    modules: [
      { name: '01 · Math & Statistical Rigor', weeks: '[Wks Placeholder]' },
      { name: '02 · Lakehouse & dbt Systems', weeks: '[Wks Placeholder]' },
      { name: '03 · Causal Inference & ML', weeks: '[Wks Placeholder]' },
    ],
    seats: '[Seat Cap Placeholder]',
  },
  {
    kicker: 'Track 03 · [Duration Placeholder]',
    title: 'AI & Machine Learning',
    subtitle: 'Deep Learning, Fine-Tuning & Agent Systems',
    body: 'Implement neural networks from fundamentals, fine-tune foundation models, design eval harnesses, and serve reliable inference.',
    modules: [
      { name: '01 · Autograd & Transformers', weeks: '[Wks Placeholder]' },
      { name: '02 · Alignment & Fine-Tuning', weeks: '[Wks Placeholder]' },
      { name: '03 · Evals & Inference', weeks: '[Wks Placeholder]' },
    ],
    seats: '[Seat Cap Placeholder]',
  },
];

export const SHOULD_JOIN = [
  'You want direct, honest code critiques from mentors rather than only automated test grading.',
  'You are ready to commit to consistent focused studio hours and defend your architectural decisions live.',
  'You prefer understanding how systems work under the hood before reaching for high-level abstractions.',
  'You thrive in small, quiet cohorts rather than crowded passive webinars.',
];

export const SHOULD_NOT_JOIN = [
  'You are looking for pre-recorded video playlists you can watch passively at 2x speed on weekends.',
  'You want a "guaranteed job" marketing promise without putting in the daily engineering hours.',
  'You only want a completion certificate for a resume rather than a portfolio of defended systems.',
  'You are uncomfortable having your code questioned and refactored in front of your mentor and peers.',
];

export const TOOL_COMPANIES = [
  'Vercel',
  'PostgreSQL',
  'Docker',
  'PyTorch',
  'Hugging Face',
  'dbt Labs',
  'Cloudflare',
  'Snowflake',
];

export const COMPARISON_ROWS = [
  {
    dimension: 'Cohort Size',
    dcg: '[Small cohort cap placeholder] for direct mentorship.',
    typical: 'Large batches with limited 1:1 mentor time.',
  },
  {
    dimension: 'Pedagogy',
    dcg: 'First-principles systems built from scratch before frameworks.',
    typical: 'Syntax walkthroughs and copy-paste tutorial clones.',
  },
  {
    dimension: 'Code Review',
    dcg: 'Live architecture defense with mentors.',
    typical: 'Automated pass/fail checks or brief comments.',
  },
  {
    dimension: 'Projects',
    dcg: 'Observable, reviewed engineering systems with edge-case testing.',
    typical: 'Generic CRUD apps and standard template notebooks.',
  },
  {
    dimension: 'Accountability',
    dcg: 'Structured studio rhythm and regular milestone reviews.',
    typical: 'Self-paced recorded videos with little feedback.',
  },
];
