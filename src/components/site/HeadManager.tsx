import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { absoluteUrl, metaFor } from '../../data/seo';

const setMeta = (selector: string, attr: 'content' | 'href', value: string) => {
  document.head.querySelector(selector)?.setAttribute(attr, value);
};

/**
 * Keeps the head tags in step with client-side navigation. Each page's static HTML
 * already has the right tags from the prerender step; this only matters after the
 * visitor moves between pages in the browser.
 */
export function HeadManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = metaFor(pathname);
    const url = absoluteUrl(meta.path === '/404' ? pathname : meta.path);
    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
  }, [pathname]);

  return null;
}
