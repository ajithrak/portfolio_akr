// Writes a static HTML file for every site page, with its own head tags, plus
// 404.html, one client-rendered shell per demo page (demo/<slug>.html), sitemap.xml.
// Run after `vite build` and `vite build --ssr`; see the "build" script.
import { existsSync } from 'node:fs';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrEntry = pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href;

const { render, PAGES, DEMO_PAGES, absoluteUrl, LEGACY_REDIRECTS, SITE, SERVICES, CASE_STUDIES } =
  await import(ssrEntry);

const template = await readFile(join(dist, 'index.html'), 'utf8');

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const setTag = (html, pattern, replacement, label) => {
  if (!pattern.test(html)) throw new Error(`prerender: could not find ${label} in index.html`);
  return html.replace(pattern, replacement);
};

const structuredData = () =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE.url}/#business`,
        name: SITE.name,
        url: `${SITE.url}/`,
        email: SITE.email,
        image: `${SITE.url}/og-image.png`,
        description: PAGES[0].description,
        founder: { '@id': `${SITE.url}/#person` },
        makesOffer: SERVICES.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title, description: s.description },
        })),
      },
      {
        '@type': 'Person',
        '@id': `${SITE.url}/#person`,
        name: SITE.owner,
        jobTitle: 'Senior Frontend Engineer',
        url: `${SITE.url}/about`,
        sameAs: [SITE.linkedInUrl, SITE.gitHubUrl],
        knowsAbout: ['React', 'Next.js', 'React Native'],
      },
    ],
  }).replace(/</g, '\\u003c');

// Pages with their own social preview image; every other page keeps og-image.png from index.html.
// Case study images (og-<slug>.png) come from scripts/og-case-studies.mjs.
const SOCIAL_IMAGES = {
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

for (const { file } of Object.values(SOCIAL_IMAGES)) {
  if (!existsSync(join(root, 'public', file))) {
    throw new Error(`prerender: public/${file} is missing; run scripts/og-case-studies.mjs`);
  }
}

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
    extra += '\n    <meta name="robots" content="noindex" />';
    out = out.replace(/\s*<link rel="canonical" href="[^"]*" \/>/, '');
  }
  if (page.path === '/') {
    extra += `\n    <script type="application/ld+json">${structuredData()}</script>`;
  }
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
const urls = PAGES.filter((p) => !p.noindex)
  .map((p) => `  <url><loc>${absoluteUrl(p.path)}</loc></url>`)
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
