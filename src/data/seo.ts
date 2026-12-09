import { CASE_STUDIES, SITE } from './site';
import { TEMPLATES_DATA } from './templatesData';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  /** Excluded from the sitemap and marked `noindex, follow`, with no canonical. */
  noindex?: boolean;
}

const HOME_TITLE = 'frontend.layer: web and mobile apps by Ajith, senior frontend engineer';

/** Every prerendered page. The build script writes one static HTML file per entry. */
export const PAGES: PageMeta[] = [
  {
    path: '/',
    title: HOME_TITLE,
    description:
      "I'm Ajith, a senior engineer who designs and builds web and mobile apps for startups and growing businesses, from Figma to a fast, working product in React, Next.js and React Native.",
  },
  {
    path: '/work',
    title: 'Case studies | frontend.layer',
    description:
      'Web and mobile products I have built: a mental health app, two government apps, an automotive parts marketplace and an enterprise banking platform.',
  },
  ...CASE_STUDIES.map((c) => ({
    path: `/work/${c.slug}`,
    title: `${c.title} case study | frontend.layer`,
    description: c.summary,
  })),
  {
    path: '/about',
    title: 'About Ajith: experience and skills | frontend.layer',
    description: `Senior frontend engineer, ${SITE.experience}. Fintech, healthcare, government and e-commerce work in React, Next.js and React Native.`,
  },
  {
    path: '/404',
    title: 'Page not found | frontend.layer',
    description: "This page doesn't exist. Head back to frontend.layer to see my services and work.",
    noindex: true,
  },
];

/** Page title subject per demo slug, e.g. "Revivy skincare store demo". */
const DEMO_SUBJECTS: Record<string, string> = {
  fintech: 'Nexus Bank banking app demo',
  aura: 'Aura Vault wealth management demo',
  healthcare: 'VitalCare healthcare app demo',
  ecommerce: 'Urban Cart online store demo',
  edtech: 'Learnly online learning demo',
  career: 'Robert Alison career coaching site demo',
  gilmore: 'Gilmore Marketing agency site demo',
  cleaning: 'PureShine cleaning services site demo',
  fashion: 'Impeccify fashion store demo',
  voltedge: 'VoltEdge electrical services site demo',
  styleo: 'Styleo boutique fashion store demo',
  revivy: 'Revivy skincare store demo',
};

/** Every demo page. The build writes a client-rendered shell per entry with these head tags. */
export const DEMO_PAGES: PageMeta[] = TEMPLATES_DATA.map((t) => ({
  path: t.href,
  title: `${DEMO_SUBJECTS[t.slug] ?? `${t.name} demo`} | frontend.layer`,
  description: `${t.name}: a clickable ${t.title.toLowerCase()} demo template built by frontend.layer. This is a demo project, not client work.`,
  // Demos are sample templates, not client work: kept out of search results and the sitemap.
  noindex: true,
}));

export const metaFor = (pathname: string): PageMeta => {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return (
    PAGES.find((p) => p.path === clean) ??
    DEMO_PAGES.find((p) => p.path === clean) ??
    PAGES.find((p) => p.path === '/404')!
  );
};

export const absoluteUrl = (path: string) => `${SITE.url}${path === '/' ? '/' : path}`;
