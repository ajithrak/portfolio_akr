import { CASE_STUDIES, SITE } from './site';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  /** Excluded from the sitemap and marked noindex. */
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
    description: `Senior frontend engineer with ${SITE.experience}. Experience across fintech, healthcare, government and e-commerce, in React, Next.js and React Native.`,
  },
  {
    path: '/404',
    title: 'Page not found | frontend.layer',
    description: "This page doesn't exist. Head back to frontend.layer to see my services and work.",
    noindex: true,
  },
];

export const DEMO_META: PageMeta = {
  path: '/demo',
  title: 'Demo project, not client work | frontend.layer',
  description: 'A clickable demo template built by frontend.layer. This is a demo project, not client work.',
};

export const metaFor = (pathname: string): PageMeta => {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean.startsWith('/demo/')) return { ...DEMO_META, path: clean };
  return PAGES.find((p) => p.path === clean) ?? PAGES.find((p) => p.path === '/404')!;
};

export const absoluteUrl = (path: string) => `${SITE.url}${path === '/' ? '/' : path}`;
