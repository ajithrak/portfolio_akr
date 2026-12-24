import { CASE_STUDIES, SITE } from './site';
import { TEMPLATES_DATA } from './templatesData';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  /** Excluded from the sitemap and marked `noindex, follow`, with no canonical. */
  noindex?: boolean;
}

const HOME_TITLE = 'frontend.layer: web and mobile apps by Ajith';

/** Every prerendered page. The build script writes one static HTML file per entry. */
export const PAGES: PageMeta[] = [
  {
    path: '/',
    title: HOME_TITLE,
    description:
      "Senior engineer who designs and builds web and mobile apps, from Figma to a fast product in React, Next.js and React Native.",
  },
  {
    path: '/work',
    title: 'Case studies | frontend.layer',
    description:
      'Web and mobile products I have built: a mental health app with its CRM, two government apps, a travel site, a parts marketplace and a banking platform.',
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
    path: '/privacy',
    title: 'Privacy Policy | frontend.layer',
    description: 'How frontend.layer handles contact form inquiries, theme preferences, third-party processors, and your data privacy rights.',
  },
  {
    path: '/terms',
    title: 'Terms of Use | frontend.layer',
    description: 'Terms covering website use, fictional demo templates, freelance project agreements, intellectual property, and governing law.',
  },
  {
    path: '/cookies',
    title: 'Cookie Policy | frontend.layer',
    description: 'frontend.layer sets no first-party or tracking cookies. Details on theme localStorage and optional demo embeds.',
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

export interface SocialImage {
  file: string;
  alt: string;
}

export const DEFAULT_SOCIAL_IMAGE: SocialImage = {
  file: 'og-image.png',
  alt: 'frontend.layer: web and mobile apps, designed and built by one senior engineer.',
};

/**
 * Pages with their own social preview image; every other page uses og-image.png.
 * Case study images (og-<slug>.png) come from scripts/og-case-studies.mjs.
 */
export const SOCIAL_IMAGES: Record<string, SocialImage> = {
  '/work': {
    file: 'og-work.png',
    alt: 'frontend.layer case studies: healthtech, e-commerce and enterprise fintech.',
  },
  ...Object.fromEntries(
    CASE_STUDIES.map((study) => [
      `/work/${study.slug}`,
      { file: `og-${study.slug}.png`, alt: `${study.title} case study (${study.kind}; ${study.platforms})` },
    ]),
  ),
};

export const socialImageFor = (path: string): SocialImage => SOCIAL_IMAGES[path] ?? DEFAULT_SOCIAL_IMAGE;

export const absoluteUrl = (path: string) => `${SITE.url}${path === '/' ? '/' : path}`;
