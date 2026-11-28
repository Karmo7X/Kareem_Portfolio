import type { StaticImageData } from 'next/image';
import auq from '@/assets/projects/auq.webp';
import centrix from '@/assets/projects/centrix.webp';
import marketplace from '@/assets/projects/chinaparts.webp';
import ciropay from '@/assets/projects/ciropay.webp';
import petrobe from '@/assets/projects/petrobe.webp';
import seller from '@/assets/projects/seller.webp';
import wesada from '@/assets/projects/wesada.webp';

/** Content for the v2 design, taken from Kareem_Azam_Frontend_Developer_General.pdf. */

export const ME = {
  name: 'Kareem Azam',
  fullName: 'Kareem Azam Marey',
  initials: 'KA',
  role: 'Frontend Developer',
  focus: 'React / Next.js / TypeScript',
  location: 'Mansoura, Egypt',
  timezone: 'UTC+2/+3',
  availability: 'Open to remote, hybrid or on-site · Full-time or contract',
  email: 'kareemazam60@gmail.com',
  github: 'https://github.com/Karmo7X',
  githubHandle: 'Karmo7X',
  linkedin: 'https://www.linkedin.com/in/kareem-azam',
  cv: '/Kareem-Azam-CV.pdf',
  summary:
    'Frontend developer with 3+ years of experience building production web applications with React, Next.js and TypeScript — a multi-vendor marketplace, multi-tenant SaaS platforms, admin dashboards and marketing sites. I own products end to end, from the API/BFF layer and state management to responsive, accessible UI.',
  focusLine:
    'Focused on maintainable architecture, performance, and multilingual interfaces — English, Arabic and Chinese with full RTL support.',
};

export const STATS = [
  { value: 3, suffix: '+', label: 'Years shipping production frontends' },
  { value: 12, suffix: '+', label: 'Products delivered end to end' },
  { value: 142, suffix: '', label: 'Runtime RBAC permissions in one SaaS' },
  { value: 90, suffix: '+', label: 'Lighthouse scores on shipped sites' },
];

export const MARQUEE = [
  'TypeScript',
  'React 19',
  'Next.js 16',
  'RTK Query',
  'Tailwind CSS v4',
  'Framer Motion',
  'Supabase',
  'Firebase',
  'Recharts',
  'D3.js',
  'shadcn/ui',
  'Radix UI',
  'GitHub Actions',
  'i18n · RTL',
];

export type Project = {
  name: string;
  kind: string;
  year: string;
  scope: string;
  summary: string;
  points: string[];
  stack: string[];
  image: StaticImageData;
  accent: string;
};

export const PROJECTS: Project[] = [
  {
    name: 'ChinaParts Storefront',
    kind: 'Multi-vendor auto-parts marketplace',
    year: '2025',
    scope: '28 routes · 99 endpoints',
    summary:
      'The full buyer journey for a multi-vendor auto-parts marketplace, built from scratch on Next.js 16, React 19 and TypeScript.',
    points: [
      'Multi-seller checkout that splits one basket into per-seller sub-orders, with per-seller shipping and session-persisted payment recovery.',
      '“My Garage” vehicle-fitment engine that filters the catalog to parts that fit a saved car.',
      'Real-time buyer–seller chat and push notifications via Firebase; EN/AR/ZH with 1,200+ keys and full RTL.',
    ],
    stack: ['Next.js 16', 'React 19', 'RTK Query', 'Firebase', 'BFF'],
    image: marketplace,
    accent: '#00f0ff',
  },
  {
    name: 'ChinaParts Seller Dashboard',
    kind: 'Marketplace seller portal',
    year: '2025',
    scope: '79 route handlers',
    summary: 'The business side of the same marketplace — everything a seller needs to run a store.',
    points: [
      'Seller onboarding and identity verification.',
      'A 4-step product wizard with dynamic category attributes and per-step persistence.',
      'Order fulfillment, a full RMA flow, payouts and a Recharts sales analytics dashboard.',
    ],
    stack: ['Next.js 16', 'TypeScript', 'Recharts', 'Firebase'],
    image: seller,
    accent: '#8b5cf6',
  },
  {
    name: 'Petrobe',
    kind: 'Multi-tenant fuel-station SaaS',
    year: '2025',
    scope: '30 modules · 142 permissions',
    summary: 'Enterprise SaaS that lets fuel-station franchise networks run their whole operation from one dashboard.',
    points: [
      'Tenant-level branding, quotas and contract lifecycle with super-admin tenant switching.',
      'Runtime RBAC layer of 142 granular permissions gating routes, navigation and UI actions.',
      'Multi-stage performance-appraisal workflow with audit history; trilingual UI with Hijri dates, deployed via GitHub Actions.',
    ],
    stack: ['Next.js 16', 'React 19', 'RBAC', 'Multi-tenancy', 'CI/CD'],
    image: petrobe,
    accent: '#22d3ee',
  },
  {
    name: 'Ciro Pay',
    kind: 'Fintech marketing site & developer portal',
    year: '2025',
    scope: 'Arabic / English · RTL',
    summary: 'Bilingual marketing site and developer portal for a Saudi payments company, with the React Compiler enabled.',
    points: [
      'API explorer, a code-sample switcher (JavaScript, PHP, Python), sandbox and webhook-tester mockups.',
      'A 5-step quick-start guide for developers integrating the API.',
      'Content-driven from 1,100+ translation keys, a JSON-schema legal-page renderer and EmailJS forms.',
    ],
    stack: ['Next.js 16', 'React Compiler', 'i18n', 'EmailJS'],
    image: ciropay,
    accent: '#a78bfa',
  },
  {
    name: 'CentriX',
    kind: 'EdTech SaaS',
    year: 'Freelance',
    scope: '4 portals · ~100 handlers',
    summary: 'Multi-role platform for educational centers — super admin, center admin, teacher and student.',
    points: [
      'Direct-to-S3/R2 multipart video uploads with presigned signing and live progress.',
      'Online exam engine with auto-grading and per-tenant quota enforcement.',
      'Timetable grid powered by a custom lane-assignment algorithm.',
    ],
    stack: ['Next.js', 'RTK Query', 'S3 / R2', 'i18next'],
    image: centrix,
    accent: '#00f0ff',
  },
  {
    name: 'Wesada',
    kind: 'Arabic-first luxury retail',
    year: 'Freelance',
    scope: 'SSR SEO · RTL-first',
    summary: 'Digital showroom for a Saudi furniture brand, built Arabic-first.',
    points: [
      'Typed RTK Query layer with per-request store isolation to prevent SSR cache leakage.',
      'JSON-LD, hreflang and a dynamic sitemap.',
    ],
    stack: ['Next.js', 'RTK Query', 'Tailwind v4', 'SEO'],
    image: wesada,
    accent: '#f0abfc',
  },
  {
    name: 'Advanced Universal Quality',
    kind: 'Corporate training site',
    year: 'Freelance',
    scope: 'Lighthouse 90+',
    summary: 'Corporate site for a professional training provider, fast, accessible and fully responsive.',
    points: ['Scores 90+ on Lighthouse with strong accessibility and mobile support.'],
    stack: ['Next.js', 'Redux Toolkit', 'Tailwind CSS'],
    image: auq,
    accent: '#67e8f9',
  },
];

export const EXPERIENCE = [
  {
    role: 'Frontend Developer',
    company: 'Ciro',
    meta: 'Product startup · Saudi Arabia (Remote)',
    period: '2025 — Present',
    points: [
      'Sole frontend developer on 3 production products — ChinaParts, a multi-vendor auto-parts marketplace (storefront and seller dashboard), and Petrobe, a multi-tenant fuel-station SaaS — built from scratch on Next.js 16, React 19 and TypeScript.',
      'Designed a Backend-for-Frontend layer (99, 79 and 91 Next.js Route Handlers) proxying Laravel APIs with httpOnly-cookie sessions, so no auth token is ever exposed to client-side JavaScript.',
      'Standardized the data layer on RTK Query (50+ API slices, normalized caching, tag-based invalidation) and Atomic Design, cutting new-feature turnaround across all three products.',
      'Built the bilingual marketing site and developer portal for Ciro Pay.',
    ],
  },
  {
    role: 'Freelance Frontend Developer',
    company: 'Independent',
    meta: 'Remote · clients in Saudi Arabia and Egypt',
    period: '2023 — Present',
    points: [
      'CentriX (EdTech SaaS): multi-role platform with a ~100-handler BFF, S3/R2 multipart uploads, an auto-graded exam engine and a lane-assignment timetable.',
      'Wesada (luxury retail): Arabic-first showroom with a typed RTK Query layer, JSON-LD, hreflang and a dynamic sitemap.',
      'Tadawul Academy & Advanced Universal Quality: SSR education platform with affiliate integration; corporate site scoring 90+ on Lighthouse.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'MagdSoft',
    meta: 'Software house · Cairo, Egypt',
    period: 'Jul 2023 — Oct 2024',
    points: [
      'Delivered 4+ client projects end to end across government, real estate, healthcare and e-commerce.',
      'Baraqia (Saudi Government): e-letter platform with complex multi-step forms and secure API flows, used by thousands of civil servants.',
      'E-commerce platform: search, filtering, cart and checkout, reducing page load time by ~25%. Also a bilingual real-estate marketplace and a medical-lab booking platform across 5+ branches.',
    ],
  },
];

export const SIDE_PROJECTS = [
  {
    name: 'Seegha',
    tag: 'Arabic AI marketing tool',
    url: 'https://seegha-kappa.vercel.app',
    host: 'seegha-kappa.vercel.app',
    body: 'A SaaS for small businesses in Egypt and the Gulf that writes social posts and product descriptions in Egyptian, Gulf or simplified Arabic — 3 versions per request, with hashtags. Includes a one-form landing-page generator with lead capture and analytics, usage tracking and tiered plans.',
    stack: ['Next.js', 'Supabase', 'AI'],
  },
  {
    name: 'TalaPart',
    tag: 'Car spare-parts reverse marketplace',
    url: 'https://talaparts.vercel.app',
    host: 'talaparts.vercel.app',
    body: 'Buyers post a part request with car details, photos or VIN, and verified vendors compete with quotes including warranty and shipping. Buyer and vendor flows, quote comparison, disputes and WhatsApp handoff — Arabic-first, in Egyptian dialect.',
    stack: ['Next.js', 'Arabic-first', 'Marketplace'],
  },
];

export const SKILLS = [
  {
    title: 'Core',
    icon: '{ }',
    items: ['TypeScript', 'JavaScript (ES6+)', 'React 18/19', 'Next.js 13–16', 'App Router · SSR/SSG', 'Route Handlers', 'HTML5', 'CSS3'],
  },
  {
    title: 'State & Data',
    icon: '⇄',
    items: ['Redux Toolkit', 'RTK Query', 'React Query', 'REST APIs', 'WebSockets'],
  },
  {
    title: 'UI & Styling',
    icon: '◐',
    items: ['Tailwind CSS v3/v4', 'shadcn/ui', 'Radix UI', 'Material UI', 'SCSS', 'Framer Motion', 'Recharts', 'D3.js'],
  },
  {
    title: 'Architecture',
    icon: '▦',
    items: ['Backend-for-Frontend', 'Atomic Design', 'Feature modules', 'RBAC', 'Multi-tenancy', 'httpOnly-cookie auth'],
  },
  {
    title: 'Tooling & Services',
    icon: '⚙',
    items: ['Git', 'GitHub Actions', 'Supabase', 'Firebase', 'S3 / R2 uploads', 'Google Maps API', 'Axios'],
  },
  {
    title: 'Quality',
    icon: '✦',
    items: ['Lighthouse 90+', 'Accessibility', 'SEO · JSON-LD · hreflang', 'i18n / RTL', 'next-intl · i18next', 'React Hook Form · Yup'],
  },
];

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];
