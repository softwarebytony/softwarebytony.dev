export type ExperienceDomain = 'all' | 'founding' | 'fullstack' | 'fintech';

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  scopeLabel: string;
  scaleTag: string;
  location: string;
  domains: Exclude<ExperienceDomain, 'all'>[];
  summary: string;
  highlights: string[];
  stack: string[];
  url?: string;
}

export interface ProjectCaseStudy {
  id: string;
  number: string;
  name: string;
  tagline: string;
  role: string;
  category: string;
  featured?: boolean;
  specs: { label: string; value: string }[];
  modules: string[];
  summary: string;
  challenge: string;
  architecture: string[];
  impact: string[];
  stack: string[];
  url?: string;
  urlLabel?: string;
}

export interface ArchiveSystem {
  id: string;
  name: string;
  org: string;
  domain: string;
  description: string;
  stack: string[];
  url?: string;
}

export interface CapabilityGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  skills: {
    name: string;
    usedAt: string[];
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  detail?: string;
  url: string;
}

export interface FocusLens {
  id: 'product' | 'fullstack' | 'founding';
  label: string;
  headline: string;
  description: string;
  stats: { label: string; value: string }[];
  focusAreas: string[];
}

export const PROFILE = {
  firstName: 'Anthony',
  lastName: 'Oyathelemhi',
  fullName: 'Anthony Oyathelemhi',
  handle: 'softwarebytony',
  linkedinHandle: 'softwarebytony',
  headline: 'Fullstack Software Engineer & Founder',
  location: 'Valencia, Spain',
  timezone: 'Europe/Madrid',
  bioLead:
    'Seven-plus years turning product strategy, system architecture, and interface craft into resilient web and mobile software — from 250K-user fintech platforms to multi-tenant cloud SaaS, school management systems, and property operations software.',
  bioExtended:
    'I bridge product thinking with deep engineering execution across TypeScript, React, Next.js, and C#/.NET Core. Whether establishing frontend architecture standards, designing multi-tenant caching layers, or founding Axiom Labs to ship Chalka and Facility Manager, I focus on reliability, accessibility, and lasting craft.',
  links: {
    github: 'https://github.com/softwarebytony',
    linkedin: 'https://www.linkedin.com/in/softwarebytony',
    axiom: 'https://axiomlabs.ng',
    chalka: 'https://chalka.ng',
    facilityManager: 'https://facilitymanager.ng',
    pluralsight: 'https://app.pluralsight.com/profile/frontendtony',
    x: 'https://x.com/x_by_tony',
    instagram: 'https://instagram.com/igbytony',
    threads: 'https://www.threads.net/@threadsbytony',
    chess: 'https://www.chess.com/member/checkbytony',
    spotify: 'https://open.spotify.com/user/nevada1-',
  },
};

export const PERSONAL = {
  sports: ['Padel', 'Tennis', 'Football'],
  clubs: ['Manchester United', 'Real Madrid'],
  sportsNote:
    'Racket sports when I step away from the screen, and weekend football — backing Manchester United and Real Madrid.',
  games: ['Chess', 'FIFA', 'GTA VI', 'English 8-Ball'],
  gamesNote:
    'Rapid and blitz on Chess.com, English 8-ball pool, FIFA, and currently playing through GTA VI.',
  chessHandle: 'checkbytony',
  chessUrl: 'https://www.chess.com/member/checkbytony',
  spotifyHandle: 'musicbytony',
  spotifyUrl: 'https://open.spotify.com/user/nevada1-',
  musicNote:
    'Playlists and steady rotation while building — always on the lookout for the next record worth looping.',
  socials: [
    { label: 'X', handle: '@x_by_tony', href: 'https://x.com/x_by_tony' },
    { label: 'Instagram', handle: '@igbytony', href: 'https://instagram.com/igbytony' },
    { label: 'Threads', handle: '@threadsbytony', href: 'https://www.threads.net/@threadsbytony' },
    { label: 'Chess.com', handle: 'checkbytony', href: 'https://www.chess.com/member/checkbytony' },
    { label: 'Spotify', handle: 'musicbytony', href: 'https://open.spotify.com/user/nevada1-' },
  ],
};

export const FOCUS_LENSES: FocusLens[] = [
  {
    id: 'product',
    label: 'Product & UI',
    headline: 'High-craft interfaces built for scale & accessibility',
    description:
      'Translating complex workflows — dollar investing, stock trading, banking, estate operations, and school management — into fast, WAI-ARIA aligned web and mobile applications backed by clear architecture guidelines.',
    stats: [
      { label: 'Active Users Served', value: '250K+' },
      { label: 'Interface Standards', value: 'WAI-ARIA' },
    ],
    focusAreas: ['React & Next.js', 'React Native / Expo', 'Design Systems', 'Accessibility'],
  },
  {
    id: 'fullstack',
    label: 'Fullstack & Cloud',
    headline: 'Multi-tenant backends, CQRS, caching & observability',
    description:
      'End-to-end delivery across TypeScript, C#/.NET Core, Node.js, and PostgreSQL — pairing Clean Architecture, CI/CD automation, and Datadog / Sentry telemetry to catch failures before users feel them.',
    stats: [
      { label: 'Cloud Certified', value: 'GCP · AWS' },
      { label: 'Core Runtime', value: 'TS · .NET' },
    ],
    focusAreas: ['C# / .NET 8 CQRS', 'Multi-Tenancy & Caching', 'Datadog & Sentry', 'GitHub Actions CI/CD'],
  },
  {
    id: 'founding',
    label: 'Founding & Lead',
    headline: '0→1 product direction, hiring & engineering leadership',
    description:
      'Founder & CPO at Axiom Labs building Chalka and Facility Manager. Experienced steering product roadmaps, technical interviewing (Gemography & Rise), and mentoring engineers from onboarding to autonomy.',
    stats: [
      { label: 'Studio & Ventures', value: 'Axiom Labs' },
      { label: 'Shipped Ventures', value: 'Chalka · FM' },
    ],
    focusAreas: ['Product Roadmaps', '0→1 Systems Design', 'Mentoring & Hiring', 'Agile Delivery'],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'chalka',
    number: '01',
    name: 'Chalka',
    tagline:
      'School management platform for Nigerian schools (creche to SS 3) — unifying offline-capable gate pickup, fees, academics, comms, and Ask Chalka AI.',
    role: 'Founder & CPO · Axiom Labs',
    category: 'EdTech · Product Venture',
    featured: true,
    specs: [
      { label: 'Native Apps', value: '4 Apps (iOS/Android)' },
      { label: 'Gate Pickup', value: 'Offline-Ready QR' },
      { label: 'Surfaces', value: 'Mobile + Web' },
    ],
    modules: [
      'Staff, Parent, Teacher & Student Apps',
      'Offline-Capable Gate Pickup QR',
      'Paystack Fees, CA Scores & Reports',
      'School Comms & Ask Chalka AI',
    ],
    summary:
      'Built through Axiom Labs as one unified system for Nigerian schools from creche to SS 3 — with four dedicated native apps (Chalka Staff, Chalka Parent, Chalka Teacher, and Chalka Student) plus a full web portal at app.chalka.ng.',
    challenge:
      'Schools rely on disconnected paper registers, manual fee reconciliation, and unverified gate handoffs — often in environments with unreliable mobile connectivity where pickup verification cannot fail.',
    architecture: [
      'Architected a TypeScript monorepo powering four React Native (Expo) apps and a web platform over end-to-end typed tRPC APIs, Better Auth passkeys, and PostgreSQL.',
      'Engineered expiring per-child QR pickup codes that validate approved guardians with photos and continue scanning even when the network drops.',
      'Unified term fee billing & Paystack online settlement, attendance & CA/exam grading with automated report cards, student homework/tests, child-scoped messaging, and Ask Chalka AI.',
    ],
    impact: [
      'Live in production with all four role-specific apps (Staff, Parent, Teacher, Student) across iOS, Android, and web.',
      'Owned 0→1 product direction, mobile/backend architecture, and full-stack delivery from first commit to active schools.',
    ],
    stack: ['TypeScript', 'React Native / Expo', 'tRPC', 'Better Auth', 'PostgreSQL', 'Paystack'],
    url: 'https://chalka.ng',
    urlLabel: 'chalka.ng',
  },
  {
    id: 'facility-manager',
    number: '02',
    name: 'Facility Manager',
    tagline:
      'Multi-tenant, white-label property & estate management platform handling buildings, units, automated billing, power vending, and QR visitor access.',
    role: 'Founder & Architect · Axiom Labs',
    category: 'PropTech · Multi-Tenant SaaS',
    featured: true,
    specs: [
      { label: 'Backend', value: '.NET 8 CQRS' },
      { label: 'Clients', value: 'Web · iOS · Android' },
      { label: 'Auth', value: 'WebAuthn Biometric' },
    ],
    modules: [
      'Subdomain White-Label Tenancy',
      'Building → Floor → Unit Hierarchy',
      'Paystack Billing & BuyPower Tokens',
      'QR Visitor Access & Biometrics',
    ],
    summary:
      'Production facility management platform (internally codenamed Eros) engineered to run residential and commercial estates end-to-end across web and native mobile.',
    challenge:
      'Estate managers juggle disconnected spreadsheets for service charges, electricity token purchases, visitor approvals, and tenant communication — while needing isolated data and custom branding per estate.',
    architecture: [
      'Architected a multi-tenant Clean Architecture backend in .NET 8 / ASP.NET Core with MediatR CQRS, Entity Framework Core, PostgreSQL, and Hangfire background jobs.',
      'Integrated Paystack billing workflows, BuyPower electricity token vending, Google Cloud Storage, and WebAuthn passwordless / biometric authentication with subdomain origin routing.',
      'Shipped a unified React 19 + TypeScript + TanStack client wrapped with Capacitor 8 for iOS and Android, featuring native biometrics, push notifications, and QR visitor code scanning.',
    ],
    impact: [
      'Deployed in production with full white-label tenant portals, automated billing cycles, and digital visitor logs.',
      'Maintains high code reliability through unit/integration tests, Vitest + MSW frontend testing, and Playwright E2E coverage.',
    ],
    stack: ['.NET 8', 'C#', 'PostgreSQL', 'React', 'TypeScript', 'Capacitor iOS/Android', 'WebAuthn', 'Paystack'],
    url: 'https://facilitymanager.ng',
    urlLabel: 'facilitymanager.ng',
  },
  {
    id: 'rise',
    number: '03',
    name: 'Rise (Risevest)',
    tagline:
      'Dollar-denominated investment PWA/SPA serving ~250K retail users, business accounts, and third-party portfolio managers.',
    role: 'Senior Software Engineer',
    category: 'Fintech · Wealth Management',
    specs: [
      { label: 'Reach', value: '~250K Users' },
      { label: 'Accessibility', value: 'WAI-ARIA' },
      { label: 'Quality', value: 'CI + Sentry' },
    ],
    modules: ['PWA/SPA Web Platform', 'CS Admin Dashboard', 'Company Web Framework'],
    summary:
      'Core senior engineer building and maintaining the web platform enabling individuals and businesses to invest in and oversee dollar-denominated portfolios.',
    challenge:
      'Scaling a high-trust financial web product across mobile and desktop required rigorous release gates, rapid customer-support tooling, unified frontend standards across teams, and accessible interfaces.',
    architecture: [
      'Crafted a company-wide web application framework & guideline suite, lowering architectural cognitive load across all web products.',
      'Built an internal Customer Success admin dashboard that gave support teams direct operational tools to resolve user issues rapidly.',
      'Established GitHub Actions PR test/build gates, real-time Sentry error reporting, WAI-ARIA accessibility alignment, and an SEO-optimised publication blog.',
    ],
    impact: [
      'Contributed directly to product rebrand & relaunch, lifting customer retention through elevated product quality.',
      'Slashed customer issue turnaround time (TAT) and partnered with Business/HR on technical interviewing and hiring.',
    ],
    stack: ['TypeScript', 'React', 'Next.js', 'PWA / SPA', 'Sentry', 'GitHub Actions', 'WAI-ARIA'],
    url: 'https://risevest.com',
    urlLabel: 'risevest.com',
  },
  {
    id: 'salus',
    number: '04',
    name: 'Salus Cloud Platform',
    tagline:
      'Multi-tenant cloud SaaS engineered end-to-end across React, TypeScript, and C#/.NET Core with custom caching and observability.',
    role: 'Lead Frontend → Fullstack Senior Engineer',
    category: 'Cloud SaaS · Multi-Tenant',
    specs: [
      { label: 'Ownership', value: 'Fullstack' },
      { label: 'Core', value: 'React + .NET' },
      { label: 'Focus', value: 'Caching & Tenancy' },
    ],
    modules: ['Multi-Tenant Core', 'Application Caching', 'Production Observability'],
    summary:
      'Started as Lead Frontend Engineer via Deimos before expanding into full-stack ownership across React and C#/.NET Core and continuing directly with Salus Cloud.',
    challenge:
      'Growing enterprise tenant volume exposed latency bottlenecks, multi-tenancy complexity, and gaps in system observability across frontend and backend services.',
    architecture: [
      'Implemented a dedicated application caching layer to noticeably improve perceived UX speed and reduce redundant backend load.',
      'Co-created a more efficient multi-tenancy architecture spanning backend services and tenant-scoped web interfaces.',
      'Enhanced system-wide observability and console tooling while mentoring junior engineers and streamlining new-hire onboarding.',
    ],
    impact: [
      'Transitioned seamlessly from Frontend Lead to full-stack engineer across TypeScript/React and C#/.NET Core.',
      'Raised team velocity through cleaner onboarding documentation and hands-on engineering mentorship.',
    ],
    stack: ['React', 'TypeScript', 'C#', '.NET Core', 'Multi-Tenancy', 'Caching', 'Observability'],
  },
  {
    id: 'usc',
    number: '05',
    name: 'Urban Sports Club',
    tagline:
      'Partner scheduling platform serving 11,400+ European gyms and studios — led a .NET-to-Go/gRPC migration and 93x faster Vite modernization.',
    role: 'Software Engineer · Spain',
    category: 'Consumer Scale-Up · Europe',
    specs: [
      { label: 'Scale', value: '11.4K+ Partners' },
      { label: 'Migration', value: '.NET → Go/gRPC' },
      { label: 'Dev Start', value: '93x Faster' },
    ],
    modules: ['.NET → Go Scheduling Migration', 'RRULE Cutover & Tooling', 'Partner Web Portal (Vite)'],
    summary:
      'Led the partner-facing React/TypeScript web portal and owned a 6-month cross-team backend migration moving recurring scheduling for 11,400+ partners (18,400+ locations, 30,300+ courses, ~268K sessions/week across 10 time zones) from a legacy C#/.NET service to a Go/gRPC scheduling platform.',
    challenge:
      'Dual-system schedule copies were drifting and blocking retirement of a 237 GB legacy PostgreSQL database (150M+ rows), while the partner web portal suffered from 18.4s Webpack cold starts and 1,567 lines of legacy build configuration.',
    architecture: [
      'Designed a fail-safe, flag-based cutover inferring ownership from RFC 5545 RRULE presence (preventing duplicate sessions with zero new tables), enabling a clean all-partners switch.',
      'Built throttled, checkpointed operational tools for RRULE backfill (~1.1M future sessions), merging 1,455 multi-schedule legacy courses, and rollback resync with dry-run and canary safeguards.',
      'Spearheaded a zero-downtime Webpack → Vite migration across 159 source files while preserving the React 18 runtime, CI pipeline, and Docker deploy workflow.',
    ],
    impact: [
      'Unblocked decommissioning of a 237 GB legacy PostgreSQL database (150M+ rows); ran go-live incident response via Datadog APM/K8s metrics, restoring 1,603 wrongly cancelled sessions and doubling future schedule coverage (54K → 107K).',
      'Cut partner portal dev cold starts 93x (18.4s → 198ms), halved production builds (32.5s → 16.0s), removed 98% of build config (1,567 → 30 lines, 23 deps), and shrank build output 33% (40 MB → 27 MB).',
    ],
    stack: ['.NET Core', 'C#', 'Go', 'gRPC / Protobuf', 'PostgreSQL', 'React', 'TypeScript', 'Vite', 'Kubernetes', 'Datadog'],
  },
];

export const ARCHIVE_SYSTEMS: ArchiveSystem[] = [
  {
    id: 'trustbanc',
    name: 'Trustbanc Online Banking',
    org: 'TMBP · Trustbanc Microfinance Bank',
    domain: 'Retail Banking',
    description:
      'Planned and shipped the customer-facing online banking web application powering digital retail banking for Trustbanc account holders.',
    stack: ['React', 'TypeScript', 'Fintech UI'],
    url: 'https://trustbancmfb.com',
  },
  {
    id: 'trium',
    name: 'NSE Stock Trading Platform',
    org: 'Trium Limited',
    domain: 'Capital Markets',
    description:
      'Built both the B2B institutional portal (for banks and fintechs managing users) and the B2C retail web interface for trading Nigerian Stock Exchange equities.',
    stack: ['React', 'TypeScript', 'B2B / B2C'],
  },
  {
    id: 'lubred',
    name: 'Real-Time Fleet & GPS Tracking',
    org: 'Lubred Technologies',
    domain: 'Geospatial / Logistics',
    description:
      'Finalised live vehicle tracking platform on React & Google Maps SDK; introduced OpenAPI specs, GitHub Actions CI/CD on GCP, and client BRD scoping.',
    stack: ['React', 'Google Maps SDK', 'OpenAPI', 'GCP CI/CD'],
  },
  {
    id: 'oss',
    name: 'Open Source & Tooling',
    org: 'github.com/softwarebytony',
    domain: 'Developer Tools',
    description:
      'Environment orchestration tooling (shepherd), TypeScript data structures & algorithms, and open-source contributions including e2ecp.',
    stack: ['TypeScript', 'Node.js', 'CLI & DevTools'],
    url: 'https://github.com/softwarebytony',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'axiom-labs',
    company: 'Axiom Labs Ltd',
    role: 'Founder & Chief Product Officer',
    scopeLabel: 'Product Venture',
    scaleTag: 'Chalka · Facility Manager',
    location: 'Remote',
    domains: ['founding', 'fullstack'],
    summary:
      'Leading product strategy, system architecture, and full-stack engineering at Axiom Labs — building Chalka (school management software) and Facility Manager (multi-tenant property & estate platform).',
    highlights: [
      'Shipped Chalka (chalka.ng) live into schools with four native React Native/Expo apps (Staff, Parent, Teacher, Student) plus web, offline-ready QR gate pickup, Paystack fees, academics, and Ask Chalka AI.',
      'Architected Facility Manager (facilitymanager.ng) with a .NET 8 CQRS/Clean Architecture backend, PostgreSQL, WebAuthn biometrics, BuyPower utility vending, and Capacitor mobile apps.',
    ],
    stack: ['TypeScript', 'React', 'React Native / Expo', 'tRPC', '.NET 8', 'PostgreSQL', 'Product Strategy'],
    url: 'https://axiomlabs.ng',
  },
  {
    id: 'urban-sports-club',
    company: 'Urban Sports Club',
    role: 'Software Engineer',
    scopeLabel: 'European Scale-Up',
    scaleTag: '11.4K+ Partners · .NET → Go',
    location: 'Spain · Hybrid',
    domains: ['fullstack'],
    summary:
      'Owned the partner-facing web portal and led a 6-month cross-team migration moving recurring scheduling for 11,400+ European fitness partners from a legacy C#/.NET service to a Go/gRPC platform.',
    highlights: [
      'Led end-to-end scheduling migration for 11,400+ partners (18,400+ locations, 30,300+ courses, ~268K sessions/week across 10 time zones) from a legacy .NET service to Go/gRPC—unblocking decommissioning of a 237 GB PostgreSQL database (150M+ rows).',
      'Designed a fail-safe, reversible cutover using RFC 5545 RRULE ownership (zero duplicate sessions, no new tables), plus throttled, checkpointed tools for RRULE backfill (~1.1M future sessions), merging 1,455 multi-schedule courses, and rollback resync with dry-run and canary safeguards.',
      'Ran go-live and production incident response via Datadog APM/K8s metrics—root-causing a latent recurrence quirk, a DST/time-zone bug, and a 60s Kubernetes CronJob timeout; restored 1,603 wrongly cancelled sessions and doubled future schedule coverage (54K → 107K).',
      'Owned the partner-facing React/TypeScript portal and executed a zero-downtime Webpack → Vite migration across 159 source files—cutting dev cold starts 93x (18.4s → 198ms), halving production builds (32.5s → 16.0s), removing 98% of build config (1,567 → 30 lines, 23 deps), and shrinking build output 33% (40 MB → 27 MB).',
    ],
    stack: ['C# / .NET Core', 'Go', 'gRPC', 'PostgreSQL', 'React', 'TypeScript', 'Vite', 'Kubernetes', 'Datadog'],
  },
  {
    id: 'rise',
    company: 'Rise (Risevest)',
    role: 'Senior Software Engineer',
    scopeLabel: 'WealthTech · Fintech',
    scaleTag: '~250K Active Users',
    location: 'Remote',
    domains: ['fintech', 'fullstack'],
    summary:
      'Architect and maintainer of the PWA/SPA web platform enabling ~250K retail users and business accounts to invest in and oversee dollar-denominated portfolios.',
    highlights: [
      'Contributed significantly to product rebrand & relaunch, increasing customer retention through elevated product quality.',
      'Crafted a company-wide web application framework & guideline suite, lowering architectural cognitive load across teams.',
      'Built an internal Customer Success admin dashboard that slashed customer issue turnaround time (TAT).',
      'Introduced WAI-ARIA accessibility standards, GitHub Actions PR test/build pipelines, and real-time Sentry error reporting.',
      'Shipped an SEO-optimised publication blog and partnered with Business/HR on JDs, technical interviews, and hiring.',
    ],
    stack: ['React.js', 'TypeScript', 'Next.js', 'PWA', 'Sentry', 'GitHub Actions', 'WAI-ARIA'],
    url: 'https://risevest.com',
  },
  {
    id: 'salus-deimos',
    company: 'Salus Cloud & Deimos',
    role: 'Lead Frontend → Senior Fullstack Engineer',
    scopeLabel: 'Cloud SaaS',
    scaleTag: 'Multi-Tenant · Caching',
    location: 'US & Remote',
    domains: ['fullstack'],
    summary:
      'Started via Deimos as Lead Frontend Engineer on the Salus cloud SaaS platform, expanded into full-stack React + C#/.NET Core ownership, and continued directly with Salus Cloud.',
    highlights: [
      'Implemented a dedicated caching system to noticeably accelerate user workflows and reduce backend load.',
      'Co-created a more efficient multi-tenancy architecture for enterprise SaaS isolation and scalability.',
      'Enhanced system-wide observability, mentored junior engineers, and streamlined new-hire onboarding.',
    ],
    stack: ['React.js', 'TypeScript', 'C#', '.NET Core', 'Multi-Tenancy', 'Caching'],
  },
  {
    id: 'gemography',
    company: 'Gemography',
    role: 'Technical Interviewer',
    scopeLabel: 'Engineering Assessment',
    scaleTag: 'Technical Hiring',
    location: 'Remote',
    domains: ['founding'],
    summary:
      'Conducted structured technical assessments and engineering interviews, evaluating problem-solving depth, architecture judgment, and communication.',
    highlights: [
      'Assessed software engineering candidates for global product teams with calibrated, actionable evaluation rubrics.',
    ],
    stack: ['Technical Assessment', 'Architecture Review', 'Communication'],
  },
  {
    id: 'tmbp',
    company: 'TMBP (Trustbanc MFB)',
    role: 'Frontend Developer',
    scopeLabel: 'Retail Banking',
    scaleTag: 'Customer Web App',
    location: 'Lagos',
    domains: ['fintech'],
    summary:
      'Planned and delivered the customer-facing online banking platform powering digital retail banking for Trustbanc Microfinance Bank.',
    highlights: [
      'Led end-to-end frontend architecture and implementation for the trustbancmfb.com customer web application.',
    ],
    stack: ['React.js', 'TypeScript', 'Online Banking'],
    url: 'https://trustbancmfb.com',
  },
  {
    id: 'trium',
    company: 'Trium Limited',
    role: 'Frontend Developer',
    scopeLabel: 'Capital Markets',
    scaleTag: 'NSE B2B & B2C Trading',
    location: 'Lagos',
    domains: ['fintech'],
    summary:
      'Developed a dual-sided stock trading web application enabling banks and fintechs to offer Nigerian Stock Exchange (NSE) equities.',
    highlights: [
      'Built both the B2B institutional portal for user management and the B2C retail trading interface.',
    ],
    stack: ['React.js', 'TypeScript', 'Capital Markets'],
  },
  {
    id: 'lubred',
    company: 'Lubred Technologies Limited',
    role: 'Software Developer',
    scopeLabel: 'Geospatial & Logistics',
    scaleTag: 'GPS Fleet Platform',
    location: 'Lagos',
    domains: ['fullstack'],
    summary:
      'Delivered a real-time vehicle tracking platform using React and Google Maps SDK while establishing modern API, CI/CD, and engineering processes.',
    highlights: [
      'Eliminated deployment friction by introducing CI/CD pipelines with GitHub Actions and Google Cloud Platform.',
      'Architected an easy-to-onboard frontend tooling setup and drove OpenAPI REST specification standards.',
      'Chaired client BRD discovery meetings to estimate scope, coordinate backend/design roadmaps, and lead milestone reviews.',
    ],
    stack: ['React.js', 'Google Maps API', 'OpenAPI', 'GitHub Actions', 'GCP'],
  },
  {
    id: 'early-contracts',
    company: 'Open Desk Consult & Simpu',
    role: 'Frontend Developer',
    scopeLabel: 'Product Engineering',
    scaleTag: 'Web Applications',
    location: 'Lagos',
    domains: ['fintech'],
    summary:
      'Frontend engineering engagements shipping responsive web interfaces and interactive product modules for startups and consultancies.',
    highlights: [
      'Delivered production frontend features across web client engagements for Simpu and Open Desk Consult.',
    ],
    stack: ['React.js', 'JavaScript', 'CSS / SCSS'],
  },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: 'interface',
    index: '01',
    title: 'Interface & Mobile Engineering',
    subtitle: 'Accessible, responsive, performance-obsessed web & hybrid apps',
    skills: [
      { name: 'TypeScript', usedAt: ['Axiom Labs', 'Urban Sports Club', 'Rise', 'Salus Cloud'] },
      { name: 'React / Next.js', usedAt: ['Urban Sports Club', 'Chalka', 'Facility Manager', 'Rise', 'Salus Cloud', 'TMBP', 'Trium'] },
      { name: 'React Native / Expo', usedAt: ['Chalka (4 Native Apps)'] },
      { name: 'Capacitor (iOS / Android)', usedAt: ['Facility Manager'] },
      { name: 'Tailwind CSS / SCSS', usedAt: ['Chalka', 'Facility Manager', 'Rise'] },
      { name: 'TanStack Query & Table', usedAt: ['Facility Manager', 'Axiom Labs'] },
      { name: 'WAI-ARIA Accessibility', usedAt: ['Rise', 'Axiom Labs'] },
      { name: 'PWA / SPA Architecture', usedAt: ['Rise', 'Trustbanc MFB'] },
    ],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend, Data & Architecture',
    subtitle: 'Multi-tenant APIs, CQRS, caching strategies, and durable schemas',
    skills: [
      { name: 'C# / .NET 8 & Core', usedAt: ['Urban Sports Club', 'Facility Manager', 'Salus Cloud'] },
      { name: 'Go & gRPC / Protobuf', usedAt: ['Urban Sports Club'] },
      { name: 'Clean Arch & CQRS', usedAt: ['Facility Manager'] },
      { name: 'Node.js / Express', usedAt: ['Axiom Labs', 'Lubred'] },
      { name: 'Python', usedAt: ['Scripting & Backend Services'] },
      { name: 'tRPC / GraphQL / OpenAPI', usedAt: ['Chalka', 'Rise', 'Lubred', 'Salus Cloud'] },
      { name: 'PostgreSQL / EF Core', usedAt: ['Facility Manager', 'Chalka', 'Urban Sports Club'] },
      { name: 'Multi-Tenancy & Caching', usedAt: ['Facility Manager', 'Salus Cloud', 'Chalka'] },
    ],
  },
  {
    id: 'cloud',
    index: '03',
    title: 'Cloud, CI/CD & Observability',
    subtitle: 'Automated quality gates, payments, and production telemetry',
    skills: [
      { name: 'Google Cloud (GCP / GKE)', usedAt: ['GCP Certified', 'Urban Sports Club', 'Facility Manager', 'Lubred'] },
      { name: 'AWS & Azure', usedAt: ['AWS Certified', 'Cloud SaaS'] },
      { name: 'Kubernetes, Helm & Docker', usedAt: ['Urban Sports Club', 'Facility Manager'] },
      { name: 'GitHub Actions CI/CD', usedAt: ['Urban Sports Club', 'Rise', 'Lubred', 'Axiom Labs'] },
      { name: 'Datadog & Sentry', usedAt: ['Urban Sports Club', 'Rise'] },
      { name: 'WebAuthn & Biometrics', usedAt: ['Facility Manager'] },
      { name: 'Paystack & Webhooks', usedAt: ['Chalka', 'Facility Manager'] },
    ],
  },
  {
    id: 'leadership',
    index: '04',
    title: 'Product & Engineering Leadership',
    subtitle: 'Steering roadmaps, raising engineering bars, growing teams',
    skills: [
      { name: '0→1 Product Strategy', usedAt: ['Chalka', 'Facility Manager'] },
      { name: 'System & Frontend Standards', usedAt: ['Rise', 'Lubred', 'Axiom Labs'] },
      { name: 'Vitest / Playwright Testing', usedAt: ['Facility Manager', 'Rise'] },
      { name: 'Mentoring & Onboarding', usedAt: ['Deimos', 'Salus Cloud', 'Rise'] },
      { name: 'Technical Interviewing', usedAt: ['Gemography', 'Rise'] },
      { name: 'Agile & Client Scoping', usedAt: ['Rise', 'Lubred', 'Axiom Labs'] },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'gcp-dev',
    title: 'Professional Cloud Developer',
    issuer: 'Google Cloud',
    detail: 'Credential ID 93342995',
    url: 'https://www.credly.com/badges/e531bfd7-194e-4a43-a0a2-4f9c1a9838cb/linked_in_profile',
  },
  {
    id: 'aws-cp',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    url: 'https://www.credly.com/badges/488f0f78-c715-4c6c-bc5f-02c3e0b3653e/linked_in_profile',
  },
  {
    id: 'ps-react',
    title: 'Building Web Applications With React: Expert',
    issuer: 'Pluralsight',
    detail: 'Test Automation',
    url: 'https://app.pluralsight.com/profile/frontendtony',
  },
  {
    id: 'ps-js',
    title: 'JavaScript Expert',
    issuer: 'Pluralsight',
    detail: 'Test Automation',
    url: 'https://app.pluralsight.com/profile/frontendtony',
  },
  {
    id: 'ps-css',
    title: 'CSS Expert',
    issuer: 'Pluralsight',
    url: 'https://app.pluralsight.com/profile/frontendtony',
  },
];
