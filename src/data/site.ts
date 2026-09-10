/**
 * Public facts about Abdullah, in one place.
 *
 * Home, CV, Contact, the footer, the JSON-LD block and the build-time
 * prerender all read from here, so a change to a title or a credential cannot
 * land on one surface and miss another. Node strips the types natively, which
 * is why scripts/prerender.mjs can import this file directly.
 *
 * Nothing private belongs in this file. The phone number is deliberately
 * absent: it is application-material only, never public HTML or structured
 * data.
 */

export const SITE = {
  origin: 'https://alshammari.dev',
  name: 'Abdullah Alshammari',
  role: 'Computer Science Graduate',
  /** The four target paths, as one static line. Never rotated, never typed out. */
  disciplines: 'Data Science · Business Intelligence · Data Engineering · AI',
  title: 'Abdullah Alshammari | Data Science, BI, Data Engineering & AI',
  description:
    'Computer Science graduate with First-Class Honors building decision-ready solutions across data science, business intelligence, data engineering, and AI.',
  location: 'Riyadh, Saudi Arabia',
  email: 'abdullah.tecch@gmail.com',
  github: 'https://github.com/Abdu114hf16',
  linkedin: 'https://linkedin.com/in/alshammaridev',
  university: 'King Saud University',
} as const;

/** `{Page} | Abdullah Alshammari`, the one title pattern the site uses. */
export const pageTitle = (page: string) => `${page} | ${SITE.name}`;

/* ── experience ─────────────────────────────────────────────────────────── */

export const EXPERIENCE = {
  role: 'Business & Technology Intern (Cooperative Training)',
  org: 'Ojoor Business Solutions (OBS)',
  place: 'Riyadh, Saudi Arabia',
  period: 'Jun 2026 to Aug 2026',
  bullets: [
    'Transformed a complex, inconsistently structured real-estate financial model into an end-to-end Power BI solution covering data preparation, quality validation, dimensional modeling, DAX measures, and dashboards for liquidity, portfolio growth, and financing-scenario analysis.',
    'Collaborated within a team on an AI-enabled product, translating stakeholder requirements into priorities, presenting weekly progress to the training supervisor, and contributing to its data and AI components by designing a 19-table relational database and supporting an automated analysis pipeline.',
    'Participated in field visits and business-exposure sessions with external companies and consultants, gaining practical insight into project delivery, operational efficiency, customer needs, and the role of data and technology in business decision-making.',
  ],
} as const;

export const EDUCATION = {
  degree: 'Bachelor of Science in Computer Science',
  school: 'King Saud University (KSU)',
  place: 'Riyadh, Saudi Arabia',
  awarded: 'Sep 2026',
  honors: 'First-Class Honors',
  gpa: '4.87/5.00',
  gpaValue: 4.87,
  gpaMax: 5,
} as const;

/* ── profile copy ───────────────────────────────────────────────────────── */

/** Home. Deliberately general: no tool inventory, no metrics. */
export const ABOUT: string[] = [
  'I am a Computer Science graduate from King Saud University with First-Class Honors, interested in building data solutions that connect technical work with practical business needs.',
  'My background spans data science, business intelligence, data engineering, and artificial intelligence. Through academic, independent, and professional projects, I have transformed complex data into structured analytical solutions, developed and evaluated machine-learning models, designed relational databases, and contributed to automated data and AI workflows.',
  'I value structured problem-solving, continuous learning, clear communication, and teamwork. I am interested in graduate and entry-level opportunities where data and technology support better business decisions.',
];

/** CV. The same profile, compressed to two paragraphs. */
export const PROFILE: string[] = [
  'I am a Computer Science graduate from King Saud University with First-Class Honors, interested in building data solutions that connect technical work with practical business needs. My background spans data science, business intelligence, data engineering, and artificial intelligence.',
  'Through academic, independent, and professional projects, I have transformed complex data into structured analytical solutions, developed and evaluated machine-learning models, designed relational databases, and contributed to automated data and AI workflows. I value structured problem-solving, clear communication, and teamwork.',
];

/* ── areas of practice ──────────────────────────────────────────────────── */

/**
 * The four target paths. `tone` maps onto the three categorical hues already
 * validated in tokens.css rather than inventing new ones: modelling work reads
 * amber, the data-and-decisions pair reads cyan, systems work reads purple.
 */
export const PRACTICE: Array<{ title: string; body: string; tone: 'ml' | 'ba' | 'web' }> = [
  {
    title: 'Data Science & Machine Learning',
    body: 'Predictive modeling, segmentation, feature engineering, model evaluation, and explainability.',
    tone: 'ml',
  },
  {
    title: 'Business Intelligence & Analytics',
    body: 'Data transformation, dimensional modeling, KPI design, dashboards, and decision-ready reporting.',
    tone: 'ba',
  },
  {
    title: 'Data Engineering & Databases',
    body: 'Data integration, ETL workflows, relational design, data quality, and dependable analytical foundations.',
    tone: 'ba',
  },
  {
    title: 'Artificial Intelligence',
    body: 'NLP, computer vision, AI-enabled workflows, and responsible applied-AI experimentation.',
    tone: 'ml',
  },
];

/* ── skills ─────────────────────────────────────────────────────────────── */

/**
 * Python appears twice on purpose. The first group describes a capability; the
 * Tools group is the searchable inventory a recruiter's keyword filter reads.
 */
export const SKILLS: Array<{ group: string; items: string }> = [
  {
    group: 'data science & machine learning',
    items:
      'Python, pandas, NumPy, scikit-learn, Supervised Learning, Unsupervised Learning, Feature Engineering, Model Evaluation, Optimization',
  },
  {
    group: 'business intelligence & analytics',
    items:
      'Data Cleaning, Data Transformation, Data Modeling, Dashboard Development, KPI Reporting, Data Visualization',
  },
  {
    group: 'data engineering & databases',
    items:
      'ETL, Data Integration, Data Pipelines, Relational Modeling, Dimensional Modeling, Data Quality Validation',
  },
  {
    group: 'tools',
    items: 'Python, Power BI, Jupyter Notebook, Microsoft Excel, Git, GitHub, SQL, PostgreSQL, MySQL',
  },
  {
    group: 'professional skills',
    items:
      'Problem Solving, Communication, Adaptability and Resilience, Relationship Building, Cross-Functional Collaboration, Emotional Intelligence',
  },
];

/* ── credentials ────────────────────────────────────────────────────────── */

export interface Credential {
  title: string;
  org: string;
  /** Omitted until the credential URL has been verified. No dead buttons. */
  href?: string;
}

export const CREDENTIALS: Credential[] = [
  {
    title: 'Machine Learning Specialization',
    org: 'DeepLearning.AI & Stanford Online',
    href: 'https://coursera.org/share/b4f3772ade9c05f85cf140091528ced5',
  },
  {
    title: 'Google Data Analytics Professional Certificate',
    org: 'Google',
    href: 'https://coursera.org/share/e2e4fdf9382b0e83b6b830387cc7b381',
  },
  // Held back at the owner's instruction until the direct credential links are
  // settled. Both of these resolve today and can go live by uncommenting:
  //   Google Advanced Data Analytics
  //     https://www.coursera.org/account/accomplishments/specialization/BGJRIGY2T1N8
  //   McKinsey Forward
  //     https://www.credly.com/badges/d3a954a3-0119-4b2e-8a4d-133e01e5f125/linked_in_profile
  {
    title: 'Google Advanced Data Analytics Professional Certificate',
    org: 'Google',
  },
  {
    title: 'Business Intelligence Analytics Nanodegree',
    org: 'Udacity',
    href: 'https://www.udacity.com/certificate/e/97af985c-03a5-11f1-b770-a384c7609781',
  },
  {
    title: 'Predictive Analytics for Business Nanodegree',
    org: 'Udacity',
    href: 'https://www.udacity.com/certificate/e/6078a6c2-3d0b-11f1-a0cb-83daf6567239',
  },
  {
    title: 'Introduction to Cloud Computing',
    org: 'IBM',
    href: 'https://coursera.org/share/cfc0e4066f9145c48f14b177e8ca8941',
  },
  {
    title: 'McKinsey Forward Program',
    org: 'McKinsey & Company',
  },
];

/** Three representative credentials for the Home preview. */
export const CREDENTIALS_PREVIEW: Credential[] = [
  CREDENTIALS[0],
  CREDENTIALS[2],
  CREDENTIALS[6],
];

export const LANGUAGES: Array<{ language: string; level: string }> = [
  { language: 'Arabic', level: 'Native' },
  { language: 'English', level: 'Professional Working Proficiency' },
];

/* ── route metadata ─────────────────────────────────────────────────────── */

/**
 * Titles and descriptions for the non-project routes. Read by useSeo at
 * runtime and by scripts/prerender.mjs at build time, so the tab title cannot
 * change the moment React hydrates.
 */
export const PAGES = {
  home: {
    path: '/',
    title: SITE.title,
    description: SITE.description,
  },
  cv: {
    path: '/cv',
    title: pageTitle('CV'),
    description:
      'CV of Abdullah Alshammari: cooperative-training experience, a Computer Science degree with First-Class Honors, skills across data and AI, and credentials.',
  },
  projects: {
    path: '/projects',
    title: pageTitle('Projects'),
    description:
      'Case studies across data science, business intelligence, data engineering, AI, and data systems, with transparent methods, results, and limitations.',
  },
  contact: {
    path: '/contact',
    title: pageTitle('Contact'),
    description:
      'Reach Abdullah Alshammari about graduate and entry-level roles across data science, business intelligence, data analytics, data engineering, and applied AI.',
  },
  dashboard: {
    path: '/projects/playstation-disc-sentiment/dashboard',
    title: pageTitle('PlayStation Disc Sentiment, Interactive Dashboard'),
    description:
      'Explore 56,677 public reactions to the end of PlayStation discs, filterable by sentiment, day and language.',
  },
} as const;
