import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Progressive enhancement for <Reveal>. Only elements that are below the fold
 * when the page loads get hidden, and an IntersectionObserver shows them as they
 * scroll in. Above-the-fold content is never hidden, so a slow script can't
 * leave blank blocks on screen.
 */
export function RevealManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.removeAttribute('data-reveal-pending');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -40px 0px' },
    );

    const frame = requestAnimationFrame(() => {
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight) {
          el.setAttribute('data-reveal-pending', '');
          observer.observe(el);
        }
      });
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.querySelectorAll('[data-reveal-pending]').forEach((el) => el.removeAttribute('data-reveal-pending'));
    };
  }, [pathname]);

  return null;
}
