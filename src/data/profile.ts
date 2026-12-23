export type SkillCategory = 'Languages & Technologies' | 'Familiar With' | 'Testing & DevOps' | 'AI'

export interface Skill {
  name: string
  category: SkillCategory
  /** true for the skills that are core to the profile (rendered larger in the graph) */
  core?: boolean
}

export interface Experience {
  id: string
  company: string
  companyUrl: string
  client?: string
  role: string
  /** ISO yyyy-mm */
  start: string
  /** ISO yyyy-mm, or null for present */
  end: string | null
  location: string
  summary?: string
  highlights: { title?: string; text: string }[]
  tags: string[]
}

export interface Metric {
  label: string
  value: number
  suffix: string
  context: string
  /** direction of improvement for the visual */
  kind: 'increase' | 'decrease' | 'count'
}

export interface Project {
  id: string
  name: string
  tagline: string
  description: string
  stack: string[]
  image?: string
  code?: string
  impact?: string
}

export interface Achievement {
  date: string
  title: string
  text: string
}

export const profile = {
  name: 'Vivek Pathak',
  shortName: 'Vivek',
  initials: 'VP',
  title: 'Software Engineer',
  roles: [
    'Software Engineer',
    'Frontend Specialist',
    'Micro-frontend Engineer',
    'GenAI Explorer',
  ],
  location: 'Bengaluru, India',
  experienceYears: '~5',
  currently: 'Software Solution Specialist @ NTT DATA (Client: Mercedes-Benz)',
  summary:
    'Software Engineer with ~5 years of experience and deep frontend expertise, currently at NTT DATA (Client: Mercedes-Benz). Owns features end to end, from UI and API integration to E2E testing (unit, automation), SonarQube and CI/CD, with exposure to API gateways, Liquibase migrations, entitlement-based security and GenAI (RAG).',
  about: [
    "I'm Vivek, a software engineer who loves turning complex business workflows into fast, accessible and delightful interfaces. Over ~5 years I've shipped products for enterprise, health-tech, fintech and gaming clients across India, Hong Kong, Australia and Germany.",
    "At NTT DATA, I build micro-frontends for Mercedes-Benz's worldwide product-planning platform, owning features end to end: React UI, API integration, entitlement-driven security, automated testing and CI/CD. Along the way, I've gained hands-on exposure to Spring Cloud Gateway, PostgreSQL migrations and GenAI (RAG).",
  ],
  email: 'vik.pathak02@gmail.com',
  socials: {
    github: 'https://github.com/vikpthk02',
    linkedin: 'https://linkedin.com/in/vivek-pathak-844441205/',
  },
  resume: 'Resume_Vivek_Pathak.pdf',
  education: {
    school: 'Jaipur Engineering College and Research Centre (JECRC) University',
    shortName: 'JECRC University',
    url: 'https://jecrcuniversity.edu.in/',
    image: 'education/jecrc.webp',
    degree: 'B.Tech in Computer Science and Engineering',
    start: '2018-07',
    end: '2022-07',
    location: 'Jaipur, Rajasthan',
    grade: 'CGPA: 7.8/10',
  },
}

export const heroStats: { value: number; suffix: string; label: string }[] = [
  { value: 5, suffix: '', label: 'Years building for the web' },
  { value: 4, suffix: '', label: 'Companies' },
  { value: 290, suffix: '+', label: 'Commits on APV micro-frontend' },
  { value: 30, suffix: '%', label: 'Faster initial page load' },
]

export const skills: Skill[] = [
  { name: 'React', category: 'Languages & Technologies', core: true },
  { name: 'TypeScript', category: 'Languages & Technologies', core: true },
  { name: 'JavaScript', category: 'Languages & Technologies', core: true },
  { name: 'Redux Toolkit', category: 'Languages & Technologies', core: true },
  { name: 'Next.js', category: 'Languages & Technologies' },
  { name: 'MUI', category: 'Languages & Technologies' },
  { name: 'Tailwind CSS', category: 'Languages & Technologies' },
  { name: 'Micro-frontends', category: 'Languages & Technologies', core: true },
  { name: 'Module Federation', category: 'Languages & Technologies' },
  { name: 'i18next', category: 'Languages & Technologies' },
  { name: 'Java', category: 'Familiar With' },
  { name: 'Spring Cloud Gateway', category: 'Familiar With', core: true },
  { name: 'REST APIs', category: 'Familiar With' },
  { name: 'JWT', category: 'Familiar With' },
  { name: 'PostgreSQL', category: 'Familiar With' },
  { name: 'Liquibase', category: 'Familiar With' },
  { name: 'Redis', category: 'Familiar With' },
  { name: 'Jest', category: 'Testing & DevOps', core: true },
  { name: 'React Testing Library', category: 'Testing & DevOps' },
  { name: 'Playwright', category: 'Testing & DevOps', core: true },
  { name: 'SonarQube', category: 'Testing & DevOps' },
  { name: 'GitHub Actions', category: 'Testing & DevOps' },
  { name: 'AWS', category: 'Testing & DevOps' },
  { name: 'Git', category: 'Testing & DevOps' },
  { name: 'Jira', category: 'Testing & DevOps' },
  { name: 'RAG', category: 'AI', core: true },
  { name: 'Agentic LLMs', category: 'AI' },
  { name: 'Anthropic Claude', category: 'AI' },
]

export const skillCategories: SkillCategory[] = ['Languages & Technologies', 'Familiar With', 'Testing & DevOps', 'AI']

export const experiences: Experience[] = [
  {
    id: 'nttdata',
    company: 'NTT DATA',
    companyUrl: 'https://www.linkedin.com/company/nttdata/',
    client: 'Mercedes-Benz',
    role: 'Software Solution Specialist',
    start: '2025-04',
    end: null,
    location: 'Bengaluru, India',
    summary:
      'WIPPSnext (Worldwide Integrated Product Planning System): a full-fledged internal platform where business users configure markets, legal requirements and vehicle hardware/software details, managing the decisions linked to them.',
    highlights: [
      {
        title: 'Frontend Engineering',
        text: 'Core developer and top contributor (~290 commits) on the APV micro-frontend; built Legal Requirement, Vehicle Configuration and APV overview workflows with Jest/Playwright, SonarQube and CI/CD.',
      },
      {
        title: 'Entitlements',
        text: 'Collaborated on the fine-grained entitlement model; implemented entitlement-driven UI (protected routes, action gating) aligned with gateway access rules.',
      },
      {
        title: 'API Gateway',
        text: 'Contributed to the Spring Cloud Gateway rollout replacing per-app BFFs: DB-driven routes and access rules, JWT auth, rate limiting and identity forwarding.',
      },
      {
        title: 'Report an Issue',
        text: 'Built a reusable React library as part of an innovation initiative that lets users report bugs with snipped screenshots, auto-creates GitHub issues and lists each user\'s reports under "My Issues".',
      },
      {
        title: 'OneDB Migration (Oracle → PostgreSQL)',
        text: 'Contributed to consolidating legacy data into one shared schema; authored Liquibase changesets adding revision tracking to 33 tables.',
      },
      {
        title: 'GenAI (RAG)',
        text: 'Contributed to a RAG model on internal vehicle-configuration and legal-requirement data that retrieves or predicts linked decisions, cutting manual lookup.',
      },
    ],
    tags: ['React', 'TypeScript', 'Micro-frontends', 'Spring Cloud Gateway', 'Playwright', 'Liquibase', 'RAG'],
  },
  {
    id: 'fple',
    company: 'FPLE SDN BHD',
    companyUrl: 'https://www.linkedin.com/company/fple-technology-pvt-ltd/',
    role: 'Software Engineer (Frontend), promoted to Software Engineer II',
    start: '2023-11',
    end: '2024-12',
    location: 'Bengaluru, India',
    highlights: [
      { text: 'Built auth flows and i18n architecture (React, Next.js) for a high-traffic gaming merchant Back Office.' },
      { text: 'Improved initial page load by 30% via code-splitting, memoization, Web Workers and lazy loading.' },
      { text: 'Integrated a payment gateway for Thailand users, raising payment success rate by 22%.' },
    ],
    tags: ['React', 'Next.js', 'i18next', 'Web Workers', 'Payments'],
  },
  {
    id: 'upugo',
    company: 'upUgo Fitness & Sports',
    companyUrl: 'https://www.linkedin.com/company/upugofitness/',
    role: 'Software Engineer',
    start: '2023-01',
    end: '2023-10',
    location: 'Bengaluru, India',
    highlights: [
      { text: 'Led frontend of Getactyv, an AI health-coaching app; analytics, push notifications and a revamp lifted retention by 25%.' },
      { text: 'Delivered custom training features for Puma India, contributing to a record 15% contract renewal.' },
      { text: "Built GetActivePhysio's UI and Razorpay integration, reducing payment issues by 34%." },
    ],
    tags: ['React', 'Next.js', 'Tailwind CSS', 'Razorpay', 'Analytics'],
  },
  {
    id: 'scanpoint',
    company: 'Scanpoint Geomatics Ltd',
    companyUrl: 'https://www.linkedin.com/company/sgligis/',
    role: 'Software Engineer',
    start: '2022-01',
    end: '2022-12',
    location: 'Remote',
    highlights: [
      { text: 'Built responsive, reusable React and JavaScript components from Figma designs for an online assessment platform.' },
      { text: 'Built an employee-management admin dashboard in React with forms, data tables and REST API integration.' },
    ],
    tags: ['React', 'JavaScript', 'Redux', 'REST APIs'],
  },
]

export const metrics: Metric[] = [
  { label: 'Retention', value: 25, suffix: '%', context: 'Getactyv revamp, analytics & push notifications', kind: 'increase' },
  { label: 'Payment success', value: 22, suffix: '%', context: 'Thailand payment gateway integration', kind: 'increase' },
  { label: 'Payment issues', value: 34, suffix: '%', context: 'GetActivePhysio Razorpay integration', kind: 'decrease' },
  { label: 'Initial page load', value: 30, suffix: '%', context: 'Code-splitting, memoization, Web Workers', kind: 'decrease' },
  { label: 'Clinical efficiency', value: 28, suffix: '%', context: 'Physio Dashboard ROM analysis', kind: 'increase' },
  { label: 'Contract renewal', value: 15, suffix: '%', context: 'Custom training features for Puma India', kind: 'increase' },
  { label: 'Tables versioned', value: 33, suffix: '', context: 'Liquibase revision tracking, OneDB migration', kind: 'count' },
  { label: 'Commits', value: 290, suffix: '+', context: 'Top contributor, APV micro-frontend', kind: 'count' },
]

export const projects: Project[] = [
  {
    id: 'physio',
    name: 'Physio Dashboard',
    tagline: 'Virtual range-of-motion analysis',
    description:
      'Virtual range-of-motion analysis with live scoring that makes physiotherapists\' lives easier. Frontend built and integrated end to end, including Razorpay payments.',
    stack: ['React', 'Next.js', 'AWS', 'Tailwind CSS'],
    image: 'projects/physio.webp',
    impact: '+28% clinical efficiency',
  },
  {
    id: 'gogolend',
    name: 'Gogolend',
    tagline: 'Config-driven micro-frontend loan app',
    description:
      'Config-driven micro-frontend loan application with PWA support and OAuth, delivered for a Hong Kong client.',
    stack: ['TypeScript', 'Redux', 'Micro-frontends', 'PWA', 'OAuth'],
    image: 'projects/gogolend.webp',
  },
  {
    id: 'getactyv',
    name: 'Getactyv',
    tagline: 'AI health-coaching app',
    description:
      'Virtual AI trainer that assists and corrects user posture. Led the frontend: analytics, push notifications, payments and a full revamp.',
    stack: ['React', 'Next.js', 'Razorpay', 'Analytics'],
    image: 'projects/getactyv.webp',
    impact: '+25% retention',
  },
  {
    id: 'report-issue',
    name: 'Report an Issue',
    tagline: 'Reusable in-app bug reporting library',
    description:
      'Innovation-initiative React library: users snip screenshots, issues are auto-created on GitHub, and every user sees their reports under "My Issues".',
    stack: ['React', 'TypeScript', 'GitHub API'],
  },
  {
    id: 'unsplash',
    name: 'Unsplash Image Search',
    tagline: 'Image search app',
    description: 'Image search app built on the Unsplash API with a responsive masonry layout.',
    stack: ['React', 'REST APIs'],
    image: 'projects/unsplash.webp',
    code: 'https://github.com/vikpthk02/UnsplashClone',
  },
]

export const achievements: Achievement[] = [
  {
    date: '2026',
    title: 'GenAI & Agentic LLM Certifications',
    text: 'Completed NTT DATA GenAI RAG & Agentic LLM paths; pursuing Claude Developer & Architect certifications.',
  },
  {
    date: 'Aug 2024',
    title: 'Global Client Delivery',
    text: 'Successfully delivered outsourced projects for global clients from Hong Kong and Australia.',
  },
  {
    date: 'Jun 2023',
    title: 'Puma India Integration',
    text: 'Worked with Puma India, integrating our custom platform into their internal application.',
  },
]
