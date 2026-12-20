import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { absoluteUrl, metaFor, socialImageFor } from '../../data/seo';
import { SITE } from '../../data/site';

const setMeta = (selector: string, attr: 'content' | 'href', value: string) => {
  document.head.querySelector(selector)?.setAttribute(attr, value);
};

/** Adds the tag if it's missing (e.g. a noindex shell has no canonical), or removes it when `value` is null. */
const toggleTag = (tag: 'meta' | 'link', key: [string, string], attr: 'content' | 'href', value: string | null) => {
  const selector = `${tag}[${key[0]}="${key[1]}"]`;
  let el = document.head.querySelector(selector);
  if (value === null) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement(tag);
    el.setAttribute(key[0], key[1]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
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
    const social = socialImageFor(meta.path);
    const imageUrl = `${SITE.url}/${social.file}`;
    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    toggleTag('link', ['rel', 'canonical'], 'href', meta.noindex ? null : url);
    toggleTag('meta', ['name', 'robots'], 'content', meta.noindex ? 'noindex, follow' : null);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:image"]', 'content', imageUrl);
    setMeta('meta[property="og:image:alt"]', 'content', social.alt);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
    setMeta('meta[name="twitter:image"]', 'content', imageUrl);
  }, [pathname]);

  return null;
}
