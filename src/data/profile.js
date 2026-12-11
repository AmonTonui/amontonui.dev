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
  availability: 'Full-Stack Engineer in Calgary · open to new opportunities',
}

// Hero strip. Commit counts are verified against the GitHub API.
export const stats = [
  { value: 'MEng', label: 'Software Engineering', detail: 'University of Calgary, expected 2027' },
  { value: 'BSc', label: 'Computer Science (Hons)', detail: 'Aston University, Birmingham' },
  { value: '3', label: 'engineering roles', detail: 'full-stack, applied AI, business intelligence' },
  { value: '100%', label: 'cluster purity in my thesis', detail: 'younger populations to Labour strongholds' },
]

export const about = [
  `I am studying for a Master of Engineering in Software Engineering at the University of Calgary. The programme is built around software architecture projects rather than exams, which is where I learned to design systems that stay maintainable and scalable as they grow — not just ones that work on the day they ship.`,
  `Before Calgary I read Computer Science at Aston University in Birmingham, graduating BSc (Hons). Most of my time there went into AI, and above all into my final-year thesis: predicting UK election outcomes by clustering constituencies on 2021 Census demographics with a Self-Organizing Map. I picked an interpretable model deliberately — I wanted a result I could explain, not only score. The lattice behind this page is that map.`,
  `Since then I have worked across the stack and the data side alike: a privacy-first Node.js and PostgreSQL backend, a Retrieval-Augmented Generation assistant on Llama 3, and automated clinical reporting for healthcare clients in Nairobi.`,
]

// --- Experience ------------------------------------------------------------
// High level by design — the detail lives in the projects and the résumé.
// Dates are end dates, as they appear on the résumé.
export const experience = [
  {
    role: 'Full-Stack Engineer',
    company: 'Privacy-tech startup',
    context: 'Calgary, AB',
    period: 'to Aug 2026',
    type: 'Full-time',
    summary: 'Backend architecture for a privacy-first platform.',
    stack: ['Node.js', 'PostgreSQL', 'Next.js', 'AWS'],
    accent: 0,
  },
  {
    role: 'Artificial Intelligence Engineer',
    company: 'Lemmer Spray Systems',
    context: 'Calgary, AB',
    period: 'to Nov 2025',
    type: 'Micro-placement',
    summary: 'Built a RAG customer assistant for Lemmer.com on Llama 3.',
    stack: ['FlowiseAI', 'Ollama', 'Llama 3', 'React'],
    accent: 2,
  },
  {
    role: 'Business Intelligence Developer',
    company: 'SYBYL',
    context: 'Nairobi, Kenya',
    period: 'to Sept 2024',
    type: 'Internship',
    summary: 'Automation and reporting for private healthcare clients.',
    stack: ['QlikView', 'SQL', 'Python', 'UiPath'],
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
    degree: 'BSc (Hons) Computer Science',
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
    kind: 'Team platform · 5 students',
    year: '2026',
    summary:
      'An emergency-response platform hiding in plain sight. The public app looks and behaves like a pizza-ordering app; placing a particular order silently opens a 911 call, streams the caller’s live location to a dispatcher command centre, and routes a responder to them.',
    contribution:
      'I owned the order app — the covert client — from the first commit. I built it in React Native, then added the two-way map and address picker, Stripe Identity verification behind its own service, persistent sign-in via Keycloak offline sessions, and a first-run guided tour. I also reviewed merges into main.',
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
