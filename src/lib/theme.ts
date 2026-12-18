// The site's light/dark theme. The inline script in index.html applies it before
// first paint; this module changes it afterwards. Keep the two in step.

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
/** Fired on window whenever the theme changes, so every toggle stays in step. */
export const THEME_EVENT = 'themechange';

const THEME_COLOR: Record<Theme, string> = { dark: '#12111A', light: '#FAFAFC' };

export const currentTheme = (): Theme =>
  document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';

export const systemTheme = (): Theme =>
  window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';

export const storedTheme = (): Theme | null => {
  try {
    const t = localStorage.getItem(STORAGE_KEY);
    return t === 'light' || t === 'dark' ? t : null;
  } catch {
    return null;
  }
};

export const applyTheme = (theme: Theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
  window.dispatchEvent(new Event(THEME_EVENT));
};

/** Apply a theme the visitor picked, and remember it. */
export const chooseTheme = (theme: Theme) => {
  applyTheme(theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Private mode or storage disabled: the choice lasts for this page only.
  }
};
