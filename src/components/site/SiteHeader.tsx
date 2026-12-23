import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../../data/site';
import { Wordmark } from './Logo';
import { ButtonLink } from './Button';
import { ThemeToggle } from './ThemeToggle';
import { ViewSwitch } from './ViewSwitch';

export const SiteHeader: React.FC = () => {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Escape closes the menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-accent"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-[80rem] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="frontend.layer, home" className="inline-flex min-h-11 shrink-0 items-center">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-5 lg:gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.href}
                  className="text-sm font-medium text-muted transition-colors hover:text-fg"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* On phones the toggle lives in the menu, so the bar fits 375px. */}
          <div className="hidden items-center gap-1 md:flex">
            <div className="hidden lg:block">
              <ViewSwitch />
            </div>
            <ThemeToggle />
          </div>
          <ButtonLink to="/#contact" size="sm" className="max-[359px]:hidden!">
            Start a project
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="-mr-2 grid h-11 w-11 place-items-center rounded-md text-muted hover:text-fg md:hidden"
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
              {open ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-line bg-ink md:hidden">
          <ul className="mx-auto max-w-[80rem] px-4 py-3 sm:px-6">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md py-3 text-base font-medium text-muted hover:text-fg"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 flex items-center justify-between border-t border-line py-2">
              <span className="text-base font-medium text-muted" aria-hidden="true">
                Site layer
              </span>
              <ViewSwitch />
            </li>
            <li className="flex items-center justify-between">
              <span className="text-base font-medium text-muted" aria-hidden="true">
                Dark theme
              </span>
              <ThemeToggle />
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};
