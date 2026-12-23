// Local stand-in for Vercel's static hosting, for testing the production build.
// Applies vercel.json in the same order Vercel does: redirects, then the
// filesystem (with cleanUrls), then rewrites, then 404.html with a 404 status.
// Usage: npm run build && npm run serve:dist  (PORT=4173 by default)
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const config = JSON.parse(await readFile(join(root, 'vercel.json'), 'utf8'));
const port = Number(process.env.PORT ?? 4173);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
};

const toRegex = (source) =>
  new RegExp(`^${source.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\/:\w+\*/g, '(?:/.*)?')}$`);

const tryFile = async (rel) => {
  const file = normalize(join(dist, rel));
  if (!file.startsWith(dist)) return null;
  try {
    const s = await stat(file);
    return s.isFile() ? file : null;
  } catch {
    return null;
  }
};

const send = async (res, status, file) => {
  res.writeHead(status, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
  res.end(await readFile(file));
};

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  let path = decodeURIComponent(url.pathname);

  if (config.trailingSlash === false && path.length > 1 && path.endsWith('/')) {
    res.writeHead(308, { location: path.slice(0, -1) + url.search }).end();
    return;
  }

  for (const r of config.redirects ?? []) {
    // Host-only rules (the old vercel.app address) don't apply to a local preview.
    if (r.has?.some((h) => h.type === 'host' && h.value !== req.headers.host)) continue;
    if (toRegex(r.source).test(path)) {
      res.writeHead(r.permanent ? 308 : 307, { location: r.destination }).end();
      return;
    }
  }

  if (config.cleanUrls && path.endsWith('.html')) {
    const clean = path.replace(/(\/index)?\.html$/, '') || '/';
    res.writeHead(308, { location: clean }).end();
    return;
  }

  const direct =
    (path === '/' && (await tryFile('index.html'))) ||
    (await tryFile(path)) ||
    (config.cleanUrls && (await tryFile(`${path}.html`)));
  if (direct) return send(res, 200, direct);

  for (const r of config.rewrites ?? []) {
    if (toRegex(r.source).test(path)) {
      const file = await tryFile(r.destination);
      if (file) return send(res, 200, file);
    }
  }

  const notFound = await tryFile('404.html');
  if (notFound) return send(res, 404, notFound);
  res.writeHead(404).end('Not found');
}).listen(port, () => console.log(`dist served like Vercel at http://localhost:${port}`));
