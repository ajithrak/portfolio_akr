// Build-time prerender entry (not shipped to browsers). scripts/prerender.mjs
// imports this from the SSR build and writes one static HTML file per page.
import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App';

export { PAGES, DEMO_PAGES, SOCIAL_IMAGES, socialImageFor, absoluteUrl } from './data/seo';
export { LEGACY_REDIRECTS } from './data/redirects';
export {
  SITE,
  SERVICES,
  CASE_STUDIES,
  HERO_PICTURE,
  HERO_PICTURE_SIZES,
  STUDY_PICTURE_SIZES,
} from './data/site';

export async function render(url: string): Promise<string> {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <AppShell />
      </StaticRouter>
    </StrictMode>,
    // Never outline large Suspense boundaries into a later chunk swapped in by an
    // inline script: static pages must contain their full content inline.
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  );
  // prerender() waits for every lazy route and Suspense boundary before resolving.
  return new Response(prelude).text();
}
