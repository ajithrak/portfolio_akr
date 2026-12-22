// Writes a static HTML file for every site page, with its own head tags, plus
// 404.html, one client-rendered shell per demo page (demo/<slug>.html), sitemap.xml.
// Run after `vite build` and `vite build --ssr`; see the "build" script.
import { existsSync } from 'node:fs';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { LASTMOD_FILE, computeLastmod, isShallow } from './lastmod.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrEntry = pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href;

const {
  render,
  PAGES,
  DEMO_PAGES,
  SOCIAL_IMAGES,
  absoluteUrl,
  LEGACY_REDIRECTS,
  SITE,
  SERVICES,
  CASE_STUDIES,
  HERO_PICTURE,
  HERO_PICTURE_SIZES,
  STUDY_PICTURE_SIZES,
} = await import(ssrEntry);

const template = await readFile(join(dist, 'index.html'), 'utf8');

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const setTag = (html, pattern, replacement, label) => {
  if (!pattern.test(html)) throw new Error(`prerender: could not find ${label} in index.html`);
  return html.replace(pattern, replacement);
};

// --- Structured data (JSON-LD) ---------------------------------------------------
const BUSINESS_ID = `${SITE.url}/#business`;
const PERSON_ID = `${SITE.url}/#person`;

/** The frontend.layer profiles: they belong to both the business and the person behind it. */
const BRAND_PROFILES = [SITE.youTubeUrl, SITE.xUrl, SITE.instagramUrl, SITE.threadsUrl];

const personRef = () => ({ '@type': 'Person', '@id': PERSON_ID, name: SITE.fullName, url: `${SITE.url}/about` });

/** The Person's own details, shared by the homepage graph and the /about ProfilePage. */
const personCore = () => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: SITE.fullName,
  alternateName: SITE.owner,
  jobTitle: 'Senior Frontend Engineer',
  url: `${SITE.url}/about`,
  image: `${SITE.url}/og-image.png`,
  sameAs: [SITE.linkedInUrl, SITE.gitHubUrl, ...BRAND_PROFILES],
});

const homeGraph = () => [
  {
    '@type': 'ProfessionalService',
    '@id': BUSINESS_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    email: SITE.email,
    image: `${SITE.url}/og-image.png`,
    description: PAGES[0].description,
    areaServed: 'Worldwide',
    sameAs: BRAND_PROFILES,
    founder: { '@id': PERSON_ID },
    makesOffer: SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, description: s.description },
    })),
  },
  {
    ...personCore(),
    email: SITE.email,
    brand: { '@id': BUSINESS_ID },
    worksFor: { '@id': BUSINESS_ID },
    knowsAbout: ['React', 'Next.js', 'React Native'],
  },
];

const breadcrumbs = (trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: absoluteUrl(path),
  })),
});

const caseStudyGraph = (study, page) => [
  {
    '@type': 'CreativeWork',
    '@id': `${absoluteUrl(page.path)}#work`,
    name: study.title,
    description: page.description,
    url: absoluteUrl(page.path),
    image: `${SITE.url}/og-${study.slug}.png`,
    genre: study.kind,
    author: personRef(),
    dateModified: LASTMOD[page.path],
  },
  breadcrumbs([
    ['Home', '/'],
    ['Case studies', '/work'],
    [study.title, page.path],
  ]),
];

/** The JSON-LD graph for a page, or null if it has none. */
const graphFor = (page) => {
  if (page.path === '/') return homeGraph();
  if (page.path === '/about') {
    return [
      {
        '@type': 'ProfilePage',
        '@id': `${absoluteUrl(page.path)}#page`,
        url: absoluteUrl(page.path),
        name: page.title,
        // Google's Profile page check wants the Person in full here, not just an @id.
        mainEntity: personCore(),
        dateModified: LASTMOD[page.path],
      },
      breadcrumbs([
        ['Home', '/'],
        ['About', '/about'],
      ]),
    ];
  }
  if (page.path === '/work') {
    return [
      breadcrumbs([
        ['Home', '/'],
        ['Case studies', '/work'],
      ]),
    ];
  }
  const study = CASE_STUDIES.find((c) => page.path === `/work/${c.slug}`);
  return study ? caseStudyGraph(study, page) : null;
};

const hasNullish = (value) => {
  if (value === null || value === undefined) return true;
  if (Array.isArray(value)) return value.some(hasNullish);
  if (typeof value === 'object') return Object.values(value).some(hasNullish);
  return false;
};

const jsonLdScript = (graph) => {
  if (hasNullish(graph)) throw new Error(`prerender: JSON-LD has an empty value: ${JSON.stringify(graph)}`);
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  // Round-trip to prove the output is valid JSON, and that nothing went missing on the way.
  if (JSON.stringify(JSON.parse(json)) !== json) throw new Error('prerender: JSON-LD did not round-trip');
  return `<script type="application/ld+json">${json.replace(/</g, '\\u003c')}</script>`;
};

// --- Sitemap dates ----------------------------------------------------------------
// From scripts/lastmod.json (see scripts/lastmod.mjs). Checked against git when the
// clone has full history, i.e. locally; Vercel's shallow clone just uses the file.
const LASTMOD = JSON.parse(await readFile(LASTMOD_FILE, 'utf8'));
for (const page of PAGES.filter((p) => !p.noindex)) {
  // Full ISO 8601 datetimes with a UTC offset, as Google wants for dateModified.
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})$/.test(LASTMOD[page.path] ?? '')) {
    throw new Error(`prerender: no lastmod for ${page.path} in scripts/lastmod.json; run npm run lastmod`);
  }
}
if (!isShallow()) {
  const fresh = computeLastmod();
  const stale = Object.keys(fresh).filter((p) => fresh[p] !== LASTMOD[p]);
  if (stale.length) {
    console.warn(`prerender: lastmod.json is out of date for ${stale.join(', ')}; run npm run lastmod and commit it`);
  }
}

// --- Head tag limits --------------------------------------------------------------
// Indexed pages other than the homepage need a unique title under 60 characters and a
// unique description under 155, so search results show them in full.
{
  const checked = PAGES.filter((p) => !p.noindex && p.path !== '/');
  for (const page of checked) {
    if (page.title.length >= 60) throw new Error(`prerender: title for ${page.path} is ${page.title.length} chars (max 59)`);
    if (page.description.length >= 155) {
      throw new Error(`prerender: description for ${page.path} is ${page.description.length} chars (max 154)`);
    }
  }
  const indexed = PAGES.filter((p) => !p.noindex);
  for (const key of ['title', 'description']) {
    const seen = new Set(indexed.map((p) => p[key]));
    if (seen.size !== indexed.length) throw new Error(`prerender: two indexed pages share a ${key}`);
  }
}

// Verify every custom social preview image from src/data/seo.ts exists in public/.
for (const { file } of Object.values(SOCIAL_IMAGES)) {
  if (!existsSync(join(root, 'public', file))) {
    throw new Error(`prerender: public/${file} is missing; run scripts/og-case-studies.mjs`);
  }
}

// --- Themed picture preload -------------------------------------------------------
/** The light/dark picture at the top of a page (see ThemedImage.tsx), or null. */
const topPicture = (page) => {
  if (page.path === '/') return { picture: HERO_PICTURE, sizes: HERO_PICTURE_SIZES };
  const study = CASE_STUDIES.find((c) => page.path === `/work/${c.slug}`);
  return study?.illustration ? { picture: study.illustration, sizes: STUDY_PICTURE_SIZES } : null;
};

/** Preloads only the active theme's file. Runs right after the script that sets data-theme. */
const picturePreload = ({ picture, sizes }) => {
  const srcset = (f) => `${f.small} ${picture.smallWidth}w, ${f.src} ${picture.width}w`;
  const sets = JSON.stringify({ dark: srcset(picture.dark), light: srcset(picture.light) });
  return `<script>
      (function (sets) {
        var l = document.createElement('link');
        l.rel = 'preload';
        l.as = 'image';
        l.type = 'image/webp';
        l.setAttribute('fetchpriority', 'high');
        l.setAttribute('imagesizes', ${JSON.stringify(sizes)});
        l.setAttribute('imagesrcset', sets[document.documentElement.getAttribute('data-theme')]);
        document.head.appendChild(l);
      })(${sets});
    </script>`;
};

const headFor = (html, page) => {
  const url = absoluteUrl(page.path);
  let out = html;
  const social = SOCIAL_IMAGES[page.path];
  if (social) {
    const image = `${SITE.url}/${social.file}`;
    out = setTag(out, /(<meta property="og:image" content=")[^"]*(")/, `$1${image}$2`, 'og:image');
    out = setTag(out, /(<meta property="og:image:alt" content=")[^"]*(")/, `$1${esc(social.alt)}$2`, 'og:image:alt');
    out = setTag(out, /(<meta name="twitter:image" content=")[^"]*(")/, `$1${image}$2`, 'twitter:image');
  }
  out = setTag(out, /<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`, '<title>');
  out = setTag(out, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(page.description)}$2`, 'meta description');
  out = setTag(out, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`, 'canonical');
  out = setTag(out, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`, 'og:url');
  out = setTag(out, /(<meta property="og:title" content=")[^"]*(")/, `$1${esc(page.title)}$2`, 'og:title');
  out = setTag(out, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(page.description)}$2`, 'og:description');
  out = setTag(out, /(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(page.title)}$2`, 'twitter:title');
  out = setTag(out, /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(page.description)}$2`, 'twitter:description');

  let extra = '';
  if (page.noindex) {
    extra += '\n    <meta name="robots" content="noindex, follow" />';
    out = out.replace(/\s*<link rel="canonical" href="[^"]*" \/>/, '');
  }
  const top = topPicture(page);
  if (top) {
    out = setTag(out, /(setAttribute\('data-theme', t\)[\s\S]*?<\/script>)/, (m) => `${m}\n    ${picturePreload(top)}`, 'theme script');
  }
  const graph = graphFor(page);
  if (graph) extra += `\n    ${jsonLdScript(graph)}`;
  return out.replace('</head>', `${extra}\n  </head>`);
};

const outFile = (path) => {
  if (path === '/') return join(dist, 'index.html');
  if (path === '/404') return join(dist, '404.html');
  // Flat files + `cleanUrls` in vercel.json: /work/careme-health -> work/careme-health.html
  return join(dist, `${path.slice(1)}.html`);
};

// 1. Demo pages render in the browser, but each gets its own shell file so its
// title, description and canonical are right before JavaScript runs.
for (const page of DEMO_PAGES) {
  const file = outFile(page.path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, headFor(template, page));
}
console.log(`demo shells: ${DEMO_PAGES.length} -> demo/*.html`);

// 2. Prerender every site page.
const routeFor = (page) => (page.path === '/404' ? '/this-page-does-not-exist' : page.path);

// Warm-up pass: the first render of a React.lazy route suspends while its module
// loads, and React then streams a fallback plus an inline script that swaps the
// content in. Loading every module first means the real pass renders complete,
// script-free HTML that reads fine with JavaScript off.
for (const page of PAGES) await render(routeFor(page));

for (const page of PAGES) {
  const appHtml = await render(routeFor(page));
  if (!appHtml.includes('<main')) throw new Error(`prerender: ${page.path} rendered without <main>`);
  if (/<template id="B:|\$RC|aria-busy="true"/.test(appHtml)) {
    throw new Error(`prerender: ${page.path} still contains a Suspense fallback; content would be hidden without JavaScript`);
  }
  const html = headFor(template, page).replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  const file = outFile(page.path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log(`prerendered ${page.path} -> ${file.slice(dist.length + 1)}`);
}

// 3. Sitemap.
// Built from the indexed site pages only; demo pages and 404 are noindex and stay out.
const urls = PAGES.filter((p) => !p.noindex)
  .map((p) => `  <url>\n    <loc>${absoluteUrl(p.path)}</loc>\n    <lastmod>${LASTMOD[p.path].slice(0, 10)}</lastmod>\n  </url>`)
  .join('\n');
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

// 4. vercel.json must redirect every legacy URL the app knows about.
const vercel = JSON.parse(await readFile(join(root, 'vercel.json'), 'utf8'));
for (const [from, to] of Object.entries(LEGACY_REDIRECTS)) {
  const rule = vercel.redirects?.find((r) => r.source === from);
  if (!rule || rule.destination !== to || rule.permanent !== true) {
    throw new Error(`prerender: vercel.json is missing a permanent redirect ${from} -> ${to}`);
  }
}

await rm(join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`sitemap.xml: ${PAGES.filter((p) => !p.noindex).length} URLs`);
