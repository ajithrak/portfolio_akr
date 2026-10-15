import { useEffect, useState } from 'react';

type NavigatorExtras = Navigator & {
  connection?: { saveData?: boolean; effectiveType?: string };
  deviceMemory?: number;
};

const QUERIES = [
  '(prefers-reduced-motion: no-preference)',
  '(pointer: fine)',
  '(hover: hover)',
  '(min-width: 1024px)',
];

const hasWebGL = () => {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2'));
  } catch {
    return false;
  }
};

const check = () => {
  if (typeof window === 'undefined') return false;
  if (new URLSearchParams(window.location.search).get('badge') === 'static') return false;
  if (!QUERIES.every((q) => window.matchMedia(q).matches)) return false;
  const nav = navigator as NavigatorExtras;
  if (nav.connection?.saveData) return false;
  if (nav.connection?.effectiveType && /(^|-)2g$/.test(nav.connection.effectiveType)) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return false;
  return hasWebGL();
};

/**
 * True when this device should get the interactive 3D badge:
 * desktop-sized, mouse/trackpad, motion allowed, not on data saver, WebGL2 available.
 * Re-evaluates when the viewport or motion preference changes.
 * Add ?badge=static to the URL to force the fallback.
 */
export function useCan3D(): boolean {
  const [can, setCan] = useState(false);

  useEffect(() => {
    const update = () => setCan(check());
    update();
    const lists = QUERIES.map((q) => window.matchMedia(q));
    lists.forEach((l) => l.addEventListener('change', update));
    return () => lists.forEach((l) => l.removeEventListener('change', update));
  }, []);

  return can;
}

/** Resolves after the page has loaded and the main thread is idle. */
export const afterLoadAndIdle = (): Promise<void> =>
  new Promise((resolve) => {
    const idle = () =>
      typeof window.requestIdleCallback === 'function'
        ? window.requestIdleCallback(() => resolve(), { timeout: 2500 })
        : setTimeout(resolve, 600);
    if (document.readyState === 'complete') idle();
    else window.addEventListener('load', idle, { once: true });
  });
