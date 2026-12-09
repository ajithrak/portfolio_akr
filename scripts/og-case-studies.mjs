// Renders one social preview image per case study: public/og-<slug>.png (1200x630).
// Same dark style as og-image.png / og-work.png; the layout comes from scripts/og-work.html.
// Needs the SSR build for the case study data and a local Edge or Chrome:
//   npx vite build --ssr src/entry-server.tsx --outDir dist-ssr && node scripts/og-case-studies.mjs
// Set BROWSER to the browser's path if it isn't Edge in the default Windows location.
import { readFile, writeFile, mkdtemp, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const browser = process.env.BROWSER ?? 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const { CASE_STUDIES } = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const base = await readFile(join(root, 'scripts', 'og-work.html'), 'utf8');

const copyBlock = /<div class="copy">[\s\S]*?<\/div>/;
if (!copyBlock.test(base)) throw new Error('og-case-studies: no <div class="copy"> in og-work.html');

const htmlFor = (study) =>
  base
    .replace(/<!--[\s\S]*?-->\n/, '')
    .replace('h1 { position: relative; font-size: 96px;', 'h1 { position: relative; font-size: 84px;')
    .replace(
      '.sub {',
      '.eyebrow { margin-bottom: 18px; font-size: 22px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #a59bfa; }\n      .sub {',
    )
    .replace(
      copyBlock,
      `<div class="copy">
      <p class="eyebrow">Case study</p>
      <h1>${esc(study.title)}</h1>
      <p class="sub">${esc(study.kind)} <span class="dot">·</span> ${esc(study.platforms)}</p>
    </div>`,
    );

const tmp = await mkdtemp(join(tmpdir(), 'og-case-studies-'));
try {
  for (const study of CASE_STUDIES) {
    const src = join(tmp, `${study.slug}.html`);
    const out = join(root, 'public', `og-${study.slug}.png`);
    await writeFile(src, htmlFor(study));
    await rm(out, { force: true });
    execFileSync(browser, [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--virtual-time-budget=5000',
      '--window-size=1200,630',
      `--screenshot=${out}`,
      pathToFileURL(src).href,
    ], { stdio: 'ignore' });
    // Edge can return before the file lands, and a launch made while the last one is
    // still closing is handed to it and dropped, so wait for the file, then let it exit.
    const deadline = Date.now() + 20_000;
    while (!existsSync(out)) {
      if (Date.now() > deadline) throw new Error(`og-case-studies: ${out} was not written`);
      await sleep(250);
    }
    await sleep(2_500);
    console.log(`og-${study.slug}.png`);
  }
} finally {
  await rm(tmp, { recursive: true, force: true });
}
