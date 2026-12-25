/**
 * Public facts about Abdullah, in one place.
 *
 * Home, CV, Contact, the footer, the JSON-LD block and the build-time
 * prerender all read from here, so a change to a title or a credential cannot
 * land on one surface and miss another. Node strips the types natively, which
 * is why scripts/prerender.mjs can import this file directly.
 *
 * Public content and contact details approved by the owner. Source CV files
 * remain outside public/; the website renders its own text-only CV page.
 */

export const SITE = {
  origin: 'https://alshammari.dev',
  name: 'Abdullah Alshammari',
  role: 'Computer Science Graduate',
  disciplines: 'Data Engineering · Analytics Engineering · AI',
  title: 'Abdullah Alshammari | Data Engineering, Analytics & AI',
  description:
    'Abdullah Alshammari, a First-Class Honors Computer Science graduate focused on data engineering, analytics engineering, and AI-ready data systems.',
  location: 'Riyadh, Saudi Arabia',
  email: 'abdullah.tecch@gmail.com',
  phone: '0538845755',
  whatsapp: 'https://wa.me/966538845755',
  github: 'https://github.com/Abdu114hf16',
  linkedin: 'https://linkedin.com/in/alshammaridev',
  university: 'King Saud University',
} as const;

/** `{Page} | Abdullah Alshammari`, the one title pattern the site uses. */
export const pageTitle = (page: string) => `${page} | ${SITE.name}`;

/* ── experience ─────────────────────────────────────────────────────────── */

export const EXPERIENCE = {
  role: 'Analytics Engineering Intern (Cooperative Training)',
  org: 'Ojoor Business Solutions (OBS)',
  place: 'Riyadh, Saudi Arabia',
  period: 'Jun 2026 to Aug 2026',
  bullets: [
    'Transformed fragmented financial data into an end-to-end Power BI solution, providing comprehensive visibility into liquidity, portfolio performance, and what-if scenarios by consolidating and standardizing data sources into a star schema, analytical dashboards, and business metrics.',
    'Designed a 19-table operational database and collaborated with the backend team on its integration, establishing a structured data foundation for an intelligent application.',
    'Collaborated with a cross-functional team to translate stakeholder requirements into technical delivery priorities, aligning solution development with business needs.',
  ],
  tasks: [
    {
      title: 'Financial data and reporting',
      bullets: [
        'Consolidated and standardized fragmented financial data into a star schema for an end-to-end Power BI solution.',
        'Built analytical dashboards and business metrics for liquidity, portfolio performance, and what-if analysis across 12 financing scenarios.',
      ],
    },
    {
      title: 'Operational database design',
      bullets: [
        'Designed a 19-table operational database to provide a structured data foundation for an intelligent application.',
        'Collaborated with the backend team on database integration and the application’s data requirements.',
      ],
    },
    {
      title: 'Cross-functional delivery',
      bullets: [
        'Worked with a cross-functional team to translate stakeholder requirements into technical delivery priorities.',
        'Aligned solution development with business needs and communicated progress during training reviews.',
      ],
    },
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

/** Exact wording from the owner's December CV, shared by Home and the web CV. */
export const CV_SUMMARY = 'First-Class Honors Computer Science graduate skilled in transforming organizational data into reliable, scalable, and AI-ready data systems that help businesses maximize the value of their data by powering intelligent applications, enabling data-driven decision-making, and unlocking new business opportunities.';
export const ABOUT: string[] = [CV_SUMMARY];
export const PROFILE: string[] = [CV_SUMMARY];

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

/** Engineering capabilities first; supporting analytics and ML remain visible. */
export const SKILLS: Array<{ group: string; items: string }> = [
  {
    group: 'data architecture',
    items: 'Warehousing, Data Lakes, Lakehouse, Medallion, Dimensional & Relational Modeling, OLTP / OLAP',
  },
  {
    group: 'data engineering',
    items: 'ETL / ELT, Batch & Stream Processing, Incremental Loads, CDC, Idempotency, Orchestration, Data Integration',
  },
  {
    group: 'data management',
    items: 'Data Governance, Data Quality, Data Lineage, Schema Design, Query Optimization',
  },
  {
    group: 'languages & databases',
    items: 'Python, SQL, PostgreSQL, Bash',
  },
  {
    group: 'platforms & tools',
    items: 'Airflow, Kafka, Spark, Docker, Delta Lake, Databricks, AWS, Terraform, Git, GitHub, Power BI',
  },
  {
    group: 'professional skills',
    items:
      'Problem Solving, Stakeholder Communication, Cross-Functional Collaboration',
  },
];

/* ── credentials ────────────────────────────────────────────────────────── */

export interface Credential {
  title: string;
  org: string;
  earned?: string;
  /** Omitted until the credential URL has been verified. No dead buttons. */
  href?: string;
}

export const CREDENTIALS: Credential[] = [
  { title: 'Data Engineer in Python', org: 'DataCamp', earned: 'Oct 2026' },
  { title: 'Associate Data Engineer', org: 'DataCamp', earned: 'Sep 2026' },
  {
    title: 'Machine Learning Specialization',
    org: 'DeepLearning.AI & Stanford Online',
    earned: 'Jan 2026',
    href: 'https://coursera.org/share/b4f3772ade9c05f85cf140091528ced5',
  },
  {
    title: 'Google Data Analytics Professional Certificate',
    org: 'Google',
    earned: 'Sep 2025',
    href: 'https://coursera.org/share/e2e4fdf9382b0e83b6b830387cc7b381',
  },
  {
    title: 'Google Advanced Data Analytics Professional Certificate',
    org: 'Google',
    href: 'https://www.coursera.org/account/accomplishments/specialization/BGJRIGY2T1N8',
  },
  {
    title: 'Business Intelligence Analytics Nanodegree',
    org: 'Udacity',
    earned: 'Apr 2026',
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
    org: 'McKinsey.org',
    earned: 'Jun 2026',
    href: 'https://www.credly.com/badges/d3a954a3-0119-4b2e-8a4d-133e01e5f125/linked_in_profile',
  },
];

const HOME_CREDENTIAL_TITLES = [
  'Data Engineer in Python',
  'Associate Data Engineer',
  'Business Intelligence Analytics Nanodegree',
  'McKinsey Forward Program',
  'Machine Learning Specialization',
  'Google Data Analytics Professional Certificate',
];

/** The six credentials included in the owner's December CV. */
export const CREDENTIALS_PREVIEW: Credential[] = CREDENTIALS
  .filter((credential) => HOME_CREDENTIAL_TITLES.includes(credential.title))
  .sort((a, b) => HOME_CREDENTIAL_TITLES.indexOf(a.title) - HOME_CREDENTIAL_TITLES.indexOf(b.title));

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
  experience: {
    path: '/experience',
    title: pageTitle('Experience'),
    description:
      'Analytics engineering experience at Ojoor Business Solutions: financial data modeling, Power BI reporting, a 19-table database, and cross-functional delivery.',
  },
  cv: {
    path: '/cv',
    title: pageTitle('CV'),
    description:
      'Abdullah Alshammari: Computer Science graduate with First-Class Honors, SQL and PostgreSQL projects, database design, analytics experience, and credentials.',
  },
  projects: {
    path: '/projects',
    title: pageTitle('Projects'),
    description:
      'Explore SQL warehouses, dimensional models, data quality checks, and analytics projects by Abdullah Alshammari, with source code and measured results.',
  },
  contact: {
    path: '/contact',
    title: pageTitle('Contact'),
    description:
      'Contact Abdullah Alshammari about graduate and entry-level data engineering roles, SQL and analytics projects, or professional collaboration.',
  },
  dashboard: {
    path: '/projects/playstation-disc-sentiment/dashboard',
    title: pageTitle('PlayStation Disc Sentiment, Interactive Dashboard'),
    description:
      'Explore 56,677 public reactions to the end of PlayStation discs, filterable by sentiment, day and language.',
  },
} as const;
