import React, { useEffect, useState } from 'react';
import { THEME_EVENT, applyTheme, chooseTheme, currentTheme, storedTheme, systemTheme, type Theme } from '../../lib/theme';

/**
 * Switches the site between light and dark. Until the visitor picks one, the site
 * follows their system setting, including changes to it while the page is open.
 *
 * The icon is chosen by CSS from <html data-theme>, so the prerendered HTML is right
 * before React loads; the theme itself is only read after mount, so hydration matches.
 */
export const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const sync = () => setTheme(currentTheme());
    sync();
    // Another toggle (header or mobile menu) or a system change may switch the theme.
    window.addEventListener(THEME_EVENT, sync);
    const media = window.matchMedia('(prefers-color-scheme: light)');
    const onSystemChange = () => {
      if (!storedTheme()) applyTheme(systemTheme());
    };
    media.addEventListener('change', onSystemChange);
    return () => {
      window.removeEventListener(THEME_EVENT, sync);
      media.removeEventListener('change', onSystemChange);
    };
  }, []);

  const toggle = () => {
    const next: Theme = currentTheme() === 'light' ? 'dark' : 'light';
    chooseTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={theme === null ? undefined : theme === 'dark'}
      className="grid h-11 w-11 place-items-center rounded-md text-muted transition-colors hover:text-fg"
    >
      <span className="sr-only">Dark theme</span>
      {/* Moon in dark theme, sun in light theme. */}
      <svg viewBox="0 0 24 24" className="h-5 w-5 light:hidden" fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
      </svg>
      <svg viewBox="0 0 24 24" className="hidden h-5 w-5 light:block" fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path strokeLinecap="round" d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
      </svg>
    </button>
  );
};
