// Works out each sitemap page's <lastmod>: the date of the last commit that changed
// the page's own source (its page/section components and its part of src/data/site.ts),
// not the build date. Shared layout (header, footer) is left out on purpose.
//
// Vercel builds from a shallow clone, where `git log` can't see far enough back, so the
// dates are written to scripts/lastmod.json and committed. The build reads that file.
// After changing page content, run `npm run lastmod` and commit the result.
// Dates are full ISO 8601 commit times with offset; uncommitted changes count as now.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const LASTMOD_FILE = join(root, 'scripts', 'lastmod.json');

const SITE_TS = 'src/data/site.ts';
const SECTION = 'src/components/site';

/**
 * A region of src/data/site.ts: from the first line matching `start` to the next line
 * matching `end`. The patterns go to both JavaScript and `git log -L` (POSIX basic
 * regex), so they use only syntax the two read the same way: no escapes or braces.
 */
const region = (start, end) => ({ start, end });
const REGIONS = {
  site: region('^export const SITE = ', '^} as const;'),
  teams: region('^export const TEAMS', '^];'),
  heroPicture: region('^export const HERO_PICTURE:', '^};'),
  services: region('^export const SERVICES', '^];'),
  process: region('^export const PROCESS', '^];'),
  fixedPriceJobs: region('^export const FIXED_PRICE_JOBS', '^];'),
  videos: region('^export const VIDEOS', '^];'),
  faq: region('^export const FAQ', '^];'),
  testimonials: region('^export const TESTIMONIALS', ';$'),
  caseStudies: region('^export const CASE_STUDIES', '^];'),
  experience: region('^export const EXPERIENCE', '^];'),
  skills: region('^export const SKILLS', '^];'),
  featuredDemos: region('^export const FEATURED_DEMO_SLUGS', ';$'),
  study: (slug) => region(`slug: '${slug}'`, 'featured:'),
};

const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
/** Now, as an ISO 8601 datetime in local time with its UTC offset, like git's %cI. */
const now = () => {
  const d = new Date();
  const off = -d.getTimezoneOffset();
  const pad = (n) => String(Math.floor(Math.abs(n))).padStart(2, '0');
  const local = new Date(d.getTime() + off * 60000).toISOString().slice(0, 19);
  return `${local}${off >= 0 ? '+' : '-'}${pad(off / 60)}:${pad(off % 60)}`;
};

const caseStudySlugs = () =>
  [...readFileSync(join(root, SITE_TS), 'utf8').matchAll(/^\s{4}slug: '([^']+)'/gm)].map((m) => m[1]);

/** Source files and site.ts regions that make up each sitemap page. */
export const pageSources = () => {
  const pages = {
    '/': {
      files: [
        'src/pages/HomePage.tsx',
        `${SECTION}/HeroSection.tsx`,
        'public/images/hero',
        `${SECTION}/TeamsStrip.tsx`,
        `${SECTION}/ServicesSection.tsx`,
        `${SECTION}/PricingSection.tsx`,
        `${SECTION}/ThemedImage.tsx`,
        `${SECTION}/SelectedWork.tsx`,
        `${SECTION}/ProcessSection.tsx`,
        `${SECTION}/DemosSection.tsx`,
        `${SECTION}/VideosSection.tsx`,
        `${SECTION}/FaqSection.tsx`,
        `${SECTION}/Testimonials.tsx`,
        `${SECTION}/WorkVisual.tsx`,
        `${SECTION}/Frames.tsx`,
        `${SECTION}/AboutTeaser.tsx`,
        `${SECTION}/ContactSection.tsx`,
        `${SECTION}/SocialLinks.tsx`,
        'src/data/templatesData.ts',
      ],
      regions: [
        REGIONS.site,
        REGIONS.teams,
        REGIONS.heroPicture,
        REGIONS.services,
        REGIONS.fixedPriceJobs,
        REGIONS.videos,
        REGIONS.faq,
        REGIONS.testimonials,
        REGIONS.process,
        REGIONS.caseStudies,
        REGIONS.featuredDemos,
      ],
    },
    '/work': {
      files: ['src/pages/WorkIndexPage.tsx', `${SECTION}/SelectedWork.tsx`],
      regions: [REGIONS.caseStudies],
    },
  };
  for (const slug of caseStudySlugs()) {
    pages[`/work/${slug}`] = {
      files: ['src/pages/CaseStudyPage.tsx', `${SECTION}/WorkVisual.tsx`, `${SECTION}/Frames.tsx`, `${SECTION}/ThemedImage.tsx`, `public/images/work/${slug}`],
      regions: [REGIONS.study(slug)],
    };
  }
  pages['/about'] = {
    files: ['src/pages/AboutPage.tsx', `${SECTION}/AboutTeaser.tsx`, 'public/images/about'],
    regions: [REGIONS.site, REGIONS.experience, REGIONS.skills],
  };
  pages['/privacy'] = {
    files: ['src/pages/PrivacyPage.tsx', 'src/components/site/LegalLayout.tsx'],
    regions: [REGIONS.site],
  };
  pages['/terms'] = {
    files: ['src/pages/TermsPage.tsx', 'src/components/site/LegalLayout.tsx'],
    regions: [REGIONS.site],
  };
  pages['/cookies'] = {
    files: ['src/pages/CookiesPage.tsx', 'src/components/site/LegalLayout.tsx'],
    regions: [REGIONS.site],
  };
  return pages;
};

const extract = (text, { start, end }) => {
  const lines = text.split(/\r?\n/);
  const from = lines.findIndex((l) => new RegExp(start).test(l));
  if (from === -1) throw new Error(`lastmod: /${start}/ not found in ${SITE_TS}`);
  const to = lines.findIndex((l, i) => i > from && new RegExp(end).test(l));
  return lines.slice(from, to === -1 ? undefined : to + 1).join('\n');
};

const fileDate = (path) => {
  if (!existsSync(join(root, path))) return null;
  const dirty = git('status', '--porcelain', '--', path) !== '';
  if (dirty) return now();
  return git('log', '-1', '--no-merges', '--format=%cI', '--', path) || null;
};

const regionDate = (r) => {
  const working = readFileSync(join(root, SITE_TS), 'utf8');
  const committed = git('show', `HEAD:${SITE_TS}`);
  // A region that isn't committed yet (e.g. a new case study) counts as changed now.
  if (!committed.split(/\r?\n/).some((l) => new RegExp(r.start).test(l))) return now();
  if (extract(working, r) !== extract(committed, r)) return now();
  return git('log', '-1', '--no-merges', '-s', '--format=%cI', '-L', `/${r.start}/,/${r.end}/:${SITE_TS}`);
};

/** True for a shallow clone, or when there's no git history at all (e.g. a CLI deploy). */
export const isShallow = () => {
  try {
    return git('rev-parse', '--is-shallow-repository') !== 'false';
  } catch {
    return true;
  }
};

export const computeLastmod = () => {
  const out = {};
  for (const [path, { files, regions }] of Object.entries(pageSources())) {
    const dates = [...files.map(fileDate), ...regions.map(regionDate)].filter(Boolean);
    if (!dates.length) throw new Error(`lastmod: no git history for ${path}`);
    out[path] = dates.sort((a, b) => Date.parse(a) - Date.parse(b)).at(-1);
  }
  return out;
};

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (isShallow()) throw new Error('lastmod: this clone is shallow; run `git fetch --unshallow` first');
  const dates = computeLastmod();
  writeFileSync(LASTMOD_FILE, `${JSON.stringify(dates, null, 2)}\n`);
  for (const [path, date] of Object.entries(dates)) console.log(`${date}  ${path}`);
}
