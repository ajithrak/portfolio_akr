// Content for the frontend.layer site. Rules this file follows:
// - First person ("I"), never "we".
// - No invented clients, testimonials, numbers or results.
// - The bank client is never named; the parts marketplace's employer and brand are never named.

export const SITE = {
  name: 'frontend.layer',
  url: 'https://frontendlayer.com',
  owner: 'Ajith',
  email: 'ajith@frontendlayer.com',
  whatsappUrl: `https://wa.me/916382493969?text=${encodeURIComponent(
    'Hi Ajith, I found frontend.layer and would like to talk about a project.',
  )}`,
  linkedInUrl: 'https://www.linkedin.com/in/ajith-kumar-6080b8152/',
  gitHubUrl: 'https://github.com/ajithrak',
  experience: '8 years in tech, 6 in frontend',
} as const;

export const NAV_LINKS = [
  { label: 'Services', href: '/#services' },
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
] as const;

export interface Service {
  title: string;
  description: string;
  tags: string[];
}

export const SERVICES: Service[] = [
  {
    title: 'Web apps',
    description: 'Dashboards, portals and customer-facing products in React and Next.js.',
    tags: ['React', 'Next.js'],
  },
  {
    title: 'Mobile apps',
    description: 'React Native apps for iOS and Android, through to store release.',
    tags: ['React Native', 'iOS', 'Android'],
  },
  {
    title: 'Figma to code',
    description: 'Your designs, built as responsive, reusable components.',
    tags: ['Responsive', 'Components'],
  },
  {
    title: 'Performance fixes',
    description: "Find what's slowing your site down, then fix it.",
    tags: ['Audit', 'Fix'],
  },
];

export interface ProcessStep {
  title: string;
  description: string;
}

export const PROCESS: ProcessStep[] = [
  { title: 'Scope', description: 'We agree what to build, the price and the timeline in writing.' },
  { title: 'Design', description: 'You see and approve the screens in Figma first.' },
  { title: 'Build', description: 'You get regular updates and a preview link.' },
  { title: 'Launch', description: 'I release it, test it and hand everything over.' },
];

export interface StackGroup {
  label: string;
  note?: string;
  items: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  /** Short category line, e.g. "Mental health platform". */
  kind: string;
  platforms: string;
  status?: string;
  /** One sentence for cards and meta descriptions. */
  summary: string;
  problem: string;
  role: string;
  built: string[];
  stack: StackGroup[];
  outcome: string;
  /** Verified, sourced figures only. */
  proof?: { label: string; source: string }[];
  links?: { label: string; href: string }[];
  /** Shown on the homepage "Selected work" list. */
  featured: boolean;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'careme-health',
    title: 'CareMe Health',
    kind: 'Mental health platform',
    platforms: 'iOS, Android and web',
    summary:
      'A mental health app for booking therapy, paying, and talking to a provider over video and chat, on iOS, Android and the web.',
    problem:
      'People looking for mental health care needed to find the right provider, pay, and talk to them privately, with as little friction as possible, on whatever device they had.',
    role:
      'Front-end developer at CareMe Health, Sep 2020 to Mar 2025. I built the React Native app from scratch and worked on the web product.',
    built: [
      'Built the React Native app from scratch and released it on the App Store and Google Play.',
      'Patient dashboards, appointment booking and clinical assessment flows, including multi-step forms.',
      'Payments with Cashfree.',
      'Real-time video and in-app chat with the Dyte SDK, plus push notifications with Firebase.',
      'Sign-in with OAuth SSO.',
      'Contributed to Electronic Health Records (EHR) integrations, in line with healthcare regulatory requirements.',
      'Error monitoring with Sentry and unit tests with Jest.',
    ],
    stack: [
      {
        label: 'Stack',
        items: [
          'React',
          'React Native',
          'Next.js',
          'Redux',
          'Tailwind CSS',
          'Firebase',
          'Cashfree',
          'Dyte SDK',
          'OAuth SSO',
          'Sentry',
          'Jest',
        ],
      },
    ],
    outcome: 'Released on the App Store and Google Play.',
    proof: [
      { label: '4.3★ on Google Play', source: '105 reviews, checked Dec 2026' },
      { label: '5K+ downloads', source: 'Google Play, checked Dec 2026' },
    ],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.careme' },
      { label: 'App Store', href: 'https://apps.apple.com/in/app/careme-health/id1553777469' },
    ],
    featured: true,
  },
  {
    slug: 'tn-food-safety',
    title: 'TN Food Safety',
    kind: 'Government complaint system',
    platforms: 'Two apps, iOS and Android',
    summary:
      "Two React Native apps for Tamil Nadu's Food Safety Department: one for the public to report food safety problems, one for officials to handle them.",
    problem:
      'The public needed a simple way to report food safety violations. Officials needed a way to review those complaints, act on them and keep records up to date, under government data integrity and protection standards.',
    role: 'Mobile app developer. I built both apps from scratch.',
    built: [
      'TN Foodsafety Consumer, the public app: complaint submission with photo evidence, location tagging and status tracking.',
      'TNFSD, the officials app: case queues for reviewing incoming complaints, acting on them and updating the official record.',
      'A shared data model, so complaints filed in the public app reach the officials app in real time.',
      'Both apps built to government data integrity and protection standards.',
    ],
    stack: [{ label: 'Stack', items: ['React Native', 'React', 'Redux', 'Bootstrap', 'Firebase'] }],
    outcome: 'Both apps were released on the App Store and Google Play.',
    featured: true,
  },
  {
    slug: 'auto-parts-marketplace',
    title: 'Automotive parts marketplace',
    kind: 'E-commerce',
    platforms: 'Web',
    status: 'In progress',
    summary:
      'A customer-facing marketplace for finding the right part in a large automotive parts catalog. I build the frontend.',
    problem:
      'Customers need to find the exact part they need in a large catalog, without digging through categories by hand.',
    role:
      'Senior frontend developer at an AI and e-commerce company, since Jul 2026. I work on the customer-facing frontend.',
    built: [
      'Search, filtering and discovery flows for a large parts catalog.',
      'Responsive, reusable UI components in React.',
      'AI-driven features in customer-facing screens, as the requirements develop.',
      'Business requirements turned into shipped features, working with a cross-functional team.',
    ],
    stack: [
      { label: 'My work', items: ['React', 'Vite'] },
      {
        label: 'Project platform',
        note: 'Built and run by the wider project team.',
        items: ['Python', 'Google Cloud', 'Tekton pipelines', 'Terraform'],
      },
    ],
    outcome: 'Still in development, so there are no results to share yet.',
    featured: true,
  },
  {
    slug: 'banking-platform',
    title: 'Enterprise banking platform',
    kind: 'Fintech',
    platforms: 'Web',
    summary:
      'Banking portals for a large global bank, built for high-traffic financial workflows where correctness and security matter.',
    problem:
      'A large global bank needed banking portals that stay fast and reliable under heavy traffic, for workflows where mistakes have financial consequences.',
    role:
      'Senior software engineer at Photon Interactive, working for a large global bank, Apr 2025 to Jul 2026.',
    built: [
      'Banking portals for high-traffic financial workflows, with server-side rendering.',
      'Data fetching and caching with RTK Query, to cut redundant API calls and keep state predictable.',
      'Supporting REST APIs in Node.js, keeping the frontend and backend cleanly separated.',
      'Code-splitting and lazy loading on major routes.',
    ],
    stack: [
      {
        label: 'Stack',
        items: ['React', 'Next.js', 'RTK Query', 'Redux Toolkit', 'Node.js', 'REST APIs', 'TypeScript'],
      },
    ],
    outcome: "The client is confidential, so I can't share screenshots or figures.",
    featured: false,
  },
];

export const FEATURED_WORK = CASE_STUDIES.filter((c) => c.featured);
