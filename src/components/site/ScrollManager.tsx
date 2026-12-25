import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/**
 * Scrolls to `#hash` targets after navigation (including from another page to
 * "/#contact"), and back to the top on plain route changes. Moves focus to the
 * target so keyboard and screen-reader users land where the page scrolled.
 */
// Section ids from the old single-page portfolio, mapped to their new homes.
const HASH_ALIASES: Record<string, string> = {
  projects: 'work',
  templates: 'demos',
  experience: 'about',
  skills: 'about',
};

export function ScrollManager() {
  // `key` changes on every click, so a second click on the same link scrolls again.
  const { pathname, hash, key } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    // The demos used to be on the homepage.
    if (pathname === '/' && (hash === '#demos' || hash === '#templates')) {
      navigate('/work#demos', { replace: true });
      return;
    }
    let tries = 0;
    let frame = 0;
    const scrollToTarget = () => {
      const id = decodeURIComponent(hash.slice(1));
      const el = document.getElementById(HASH_ALIASES[id] ?? id);
      if (el) {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
        el.focus({ preventScroll: true });
      } else if (tries++ < 20) {
        frame = requestAnimationFrame(scrollToTarget);
      }
    };
    frame = requestAnimationFrame(scrollToTarget);
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key, navigate]);

  return null;
}
