import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS, SITE } from '../data/site';
import { Wordmark } from './site/Logo';
import { SocialLinks } from './site/SocialLinks';

const LINK = 'inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-fg';

export const Footer: React.FC = () => (
  <footer className="border-t border-line bg-ink">
    <div className="mx-auto max-w-[80rem] px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <Link to="/" aria-label="frontend.layer, home" className="inline-flex min-h-11 items-center">
            <Wordmark />
          </Link>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
            Web and mobile apps, designed and built by one senior engineer.
          </p>
          <SocialLinks className="mt-5" />
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link to={link.href} className={LINK}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul>
            <li>
              <Link to="/work" className={LINK}>
                Case studies
              </Link>
            </li>
            <li>
              <Link to="/#demos" className={LINK}>
                Demos
              </Link>
            </li>
            <li>
              <Link to="/about" className={LINK}>
                Experience
              </Link>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className={LINK}>
                Email
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 frontend.layer, {SITE.location}</p>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-6">
          <Link to="/privacy" className="inline-flex min-h-11 items-center transition-colors hover:text-fg sm:min-h-0">
            Privacy
          </Link>
          <Link to="/terms" className="inline-flex min-h-11 items-center transition-colors hover:text-fg sm:min-h-0">
            Terms
          </Link>
          <Link to="/cookies" className="inline-flex min-h-11 items-center transition-colors hover:text-fg sm:min-h-0">
            Cookies
          </Link>
        </nav>
      </div>
    </div>
  </footer>
);
