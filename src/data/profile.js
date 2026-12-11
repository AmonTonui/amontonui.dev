// ---------------------------------------------------------------------------
// Single source of truth for the whole site. Edit this file, nothing else,
// to change copy.
// ---------------------------------------------------------------------------

export const person = {
  name: 'Amon Tonui',
  title: 'Full-Stack & Machine Learning Engineer',
  tagline:
    'I build production systems end to end — privacy-first backends, RAG assistants, and interpretable models that explain their reasoning instead of hiding it.',
  location: 'Calgary, Alberta',
  email: 'amontoe04@gmail.com',
  phone: '403-369-4792',
  github: 'https://github.com/AmonTonui',
  linkedin: 'https://linkedin.com/in/amon-tonui-82ba85294',
  resumeUrl: '/Amon-Tonui-Resume.pdf',
  availability: 'Full-Stack Engineer at Haven Ecosystems · open to new opportunities',
}

// Hero strip. Commit counts are verified against the GitHub API.
export const stats = [
  { value: '3', label: 'engineering roles', detail: 'full-stack, AI, business intelligence' },
  { value: '1st', label: 'Class Honours, BSc CS', detail: 'Aston University' },
  { value: '14', label: 'commits on Pizza Co.', detail: 'owner of the order app' },
  { value: '26', label: 'commits on the SOM thesis', detail: 'sole author' },
]

export const about = [
  `I came into software from the data side, and I still work that way: start from the evidence, build the smallest thing that proves the idea, then make it production-grade.`,
  `At Haven Ecosystems I design the backend for a privacy-first signal routing platform — schema from conceptual ERD through physical DDL, a cross-pollination rules engine, and encrypted document storage I rebuilt on S3 after a security review turned up holes in the proposed integration. Before that I built a RAG customer assistant on Llama 3 for Lemmer Spray Systems, and automated clinical reporting workflows for healthcare clients in Nairobi.`,
  `My undergraduate thesis used Self-Organizing Maps to explain UK voting behaviour from census demographics — an interpretable model chosen deliberately over a black box. The lattice behind this page is that map.`,
]

// --- Experience ------------------------------------------------------------
export const experience = [
  {
    role: 'Full-Stack Engineer',
    company: 'Haven Ecosystems Inc.',
    context: 'The Hunter Hub · Calgary, AB',
    period: 'Aug 2026 — present',
    type: 'Full-time',
    summary:
      'Designed and built the Node.js backend architecture for Haven, a privacy-first signal routing platform.',
    points: [
      'Designed and implemented the PostgreSQL schema from conceptual ERD through physical DDL, including encrypted document storage.',
      'Built a cross-pollination rules engine — trigger events, density rankings and partner sequences — to route member readiness signals.',
      'Identified vulnerabilities in the proposed storage integration during a cybersecurity review, then re-implemented document storage security-first on AWS S3.',
      'Ran an OWASP Top 10 analysis and defined mitigations: Prisma ORM, bcrypt hashing, Helmet.js headers and hash-chain audit logging.',
      'Deployed the application on AWS and managed the team’s user stories through Azure DevOps.',
    ],
    stack: ['Node.js', 'PostgreSQL', 'Strapi v5', 'Next.js', 'Prisma', 'AWS S3', 'Azure DevOps'],
    accent: 0,
  },
  {
    role: 'Artificial Intelligence Engineer',
    company: 'Lemmer Spray Systems',
    context: 'Micro-placement · Calgary, AB',
    period: 'Nov 2025',
    type: 'Placement',
    summary:
      'Built an AI-powered customer assistant for Lemmer.com, grounded in the company’s own technical documentation.',
    points: [
      'Implemented a Retrieval-Augmented Generation system with FlowiseAI and Ollama (Llama 3), indexing manuals, spray-tip charts and product catalogues.',
      'Developed a CSV-driven logic engine computing correct spray-tip sizing — orifice, fan width, mesh filter and PSI — from material and surface inputs.',
      'Built the responsive React and Tailwind chat widget for integration into the live site.',
      'Labelled training data in CVAT for a computer-vision model detecting rust in metal.',
      'Worked with five interns on encrypting the model’s Python source with PyArmor while keeping it executable.',
    ],
    stack: ['FlowiseAI', 'Ollama', 'Llama 3', 'RAG', 'React', 'Tailwind CSS', 'CVAT', 'PyArmor'],
    accent: 2,
  },
  {
    role: 'Business Intelligence Developer',
    company: 'SYBYL',
    context: 'Internship · Nairobi, Kenya',
    period: 'Sept 2024',
    type: 'Internship',
    summary:
      'Worked with private healthcare clients to improve operational efficiency through automation and reporting.',
    points: [
      'Built QlikView dashboards over SQL data that surfaced spending inefficiencies and supported expense-reduction decisions.',
      'Implemented OpenSSL digital signatures to protect confidentiality and integrity of financial and medical records in transit.',
      'Automated patient appointment scheduling with UiPath and Python, cutting manual workflow and improving booking efficiency.',
    ],
    stack: ['QlikView', 'SQL', 'Python', 'UiPath', 'OpenSSL'],
    accent: 1,
  },
]

// --- Education -------------------------------------------------------------
export const education = [
  {
    degree: 'Master of Engineering, Software Engineering',
    school: 'University of Calgary',
    period: 'Expected 2027',
    location: 'Calgary, Canada',
    detail:
      'Graduate coursework in software architecture (ENSF 607), database systems (ENSF 608) and big-data analytics (ENSF 612) — each assessed through a team-built system.',
    courses: ['Software Architecture', 'Database Systems', 'Big Data Analytics'],
  },
  {
    degree: 'BSc (Hons) Computer Science — First Class Honours',
    school: 'Aston University, Birmingham',
    period: '2025',
    location: 'United Kingdom',
    detail:
      'Final-year thesis: clustering UK constituencies by census demographics with Self-Organizing Maps to explain voting shifts between 2019 and 2024.',
    courses: ['Machine Learning', 'Data Mining', 'Software Engineering'],
  },
]

// --- Projects --------------------------------------------------------------
// `contribution` is what you personally did. Keep it specific and true: it is
// the field recruiters cross-check against your commit history.
export const projects = [
  {
    id: 'pizza-co',
    name: 'Pizza Co. — Covert 911',
    kind: 'Team platform · 7 engineers',
    year: '2026',
    summary:
      'An emergency-response platform hiding in plain sight. The public app looks and behaves like a pizza-ordering app; placing a particular order silently opens a 911 call, streams the caller’s live location to a dispatcher command centre, and routes a responder to them.',
    contribution:
      'I owned the order app — the covert client — from the first commit. I built it in React Native, then added the two-way map and address picker, Stripe Identity verification behind its own service, persistent sign-in via Keycloak offline sessions, and a first-run guided tour. 14 commits, including merges I reviewed into main.',
    stack: ['React Native', 'TypeScript', 'Spring Boot', 'Spring Cloud Eureka', 'Keycloak', 'Stripe Identity', 'Azure Pipelines', 'Docker'],
    highlights: [
      'Microservice backend: API gateway, Eureka discovery, order / incident / responder / live-location services',
      'Stripe Identity verification isolated into a dedicated identity service',
      'End-to-end test suite across the order app and both web consoles',
    ],
    links: [
      { label: 'Live demo', href: 'https://www.citysecops.com', primary: true },
      { label: 'Source', href: 'https://github.com/markangeloracca/Pizza_Co_Covert_911' },
      { label: 'My commits', href: 'https://github.com/markangeloracca/Pizza_Co_Covert_911/commits?author=AmonTonui' },
    ],
    metric: { value: '14', label: 'commits' },
    accent: 0,
    featured: true,
  },
  {
    id: 'som-thesis',
    name: 'Predicting UK Elections with Self-Organizing Maps',
    kind: 'Undergraduate thesis · solo',
    year: '2025',
    summary:
      'Can demographics alone explain how a constituency votes? This project maps 2021 UK Census data — age, education level, household overcrowding — into a 2D topological lattice and overlays election results to see which clusters belong to which party.',
    contribution:
      'Sole author across 26 commits and 12 notebooks. I followed CRISP-DM end to end: merging and restructuring three census datasets, engineering demographic features, tuning sigma, learning rate and iteration count with Bayesian optimization, and combining the U-Matrix and P-Matrix into a U*-Matrix so cluster boundaries could actually be read.',
    stack: ['Python', 'MiniSom', 'scikit-learn', 'Bayesian Optimization', 'pandas', 'Jupyter'],
    highlights: [
      '100% cluster purity linking younger (16–24) populations to Labour strongholds',
      '76% purity for low-to-mid qualification clusters',
      'Chose an interpretable model over Random Forest / SVM so the result could be explained, not just scored',
    ],
    links: [
      { label: 'Source & notebooks', href: 'https://github.com/AmonTonui/Final_Year_Project', primary: true },
    ],
    metric: { value: '26', label: 'commits' },
    accent: 1,
    featured: true,
  },
  {
    id: 'movie-rec',
    name: 'Hybrid Movie Recommendation System',
    kind: 'Team coursework · ENSF 612',
    year: '2025',
    summary:
      'A recommender over the MovieLens 25M dataset blending collaborative filtering (Spark ALS) with content signals — Sentence-BERT semantic similarity, genre matching and Bayesian-normalized ratings — into a single hybrid score.',
    contribution:
      'I built the baseline-model notebook (530 lines) the team benchmarked the hybrid system against — without it there was no evidence the added complexity earned its place.',
    stack: ['PySpark', 'Sentence-BERT', 'ALS / SVD', 'Python', 'Parquet', 'Docker'],
    highlights: [],
    links: [
      { label: 'Source', href: 'https://github.com/adammoore1180/ensf612-group5', primary: true },
      { label: 'My notebook', href: 'https://github.com/adammoore1180/ensf612-group5/blob/main/notebooks/03_baseline_models.ipynb' },
    ],
    metric: { value: '530', label: 'lines of baselines' },
    accent: 2,
  },
  {
    id: 'ensf608',
    name: 'Relational Database System',
    kind: 'Team coursework · ENSF 608',
    year: '2025',
    summary:
      'A normalized relational schema with a full population dataset and an analytical query suite, built to a written requirements spec.',
    contribution:
      'I authored the registrations, reviews and payments domain — the population data and the queries that report over it.',
    stack: ['SQL', 'MySQL', 'ER Modelling'],
    highlights: [],
    links: [
      { label: 'Source', href: 'https://github.com/Hareem-K/ENSF608_TeamProject', primary: true },
    ],
    metric: { value: '3', label: 'domains owned' },
    accent: 3,
  },
]

// --- Skills ----------------------------------------------------------------
export const skills = [
  {
    group: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'PHP'],
  },
  {
    group: 'Frontend & Mobile',
    items: ['React', 'React Native', 'Next.js', 'Vue 3', 'Tailwind CSS'],
  },
  {
    group: 'Backend & Data',
    items: ['Node.js', 'Strapi v5', 'Spring Boot', 'PostgreSQL', 'Prisma ORM', 'REST APIs'],
  },
  {
    group: 'AI & Machine Learning',
    items: ['RAG pipelines', 'Llama 3 / Ollama', 'FlowiseAI', 'scikit-learn', 'Self-Organizing Maps', 'PySpark', 'CRISP-DM'],
  },
  {
    group: 'Cloud, Security & DevOps',
    items: ['AWS (S3, deployment)', 'Azure DevOps', 'Docker', 'OWASP Top 10', 'bcrypt / Helmet.js', 'OpenSSL', 'Git'],
  },
]
