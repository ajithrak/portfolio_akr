import React from 'react';
import { Link } from 'react-router-dom';
import { SITE } from '../../data/site';

interface LegalSectionProps {
  title: string;
  children: React.ReactNode;
}

export const LegalSection: React.FC<LegalSectionProps> = ({ title, children }) => (
  <section className="border-t border-line pt-8">
    <h2 className="text-xl font-semibold tracking-[-0.015em] text-fg">{title}</h2>
    <div className="mt-4 space-y-4 leading-relaxed text-muted">{children}</div>
  </section>
);

interface LegalLayoutProps {
  eyebrow: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}

export const LegalLayout: React.FC<LegalLayoutProps> = ({ eyebrow, title, intro, children }) => (
  <article className="mx-auto max-w-3xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8">
    <header>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{eyebrow}</p>
      <h1 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.035em] text-fg sm:text-5xl">
        {title}
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>
      <p className="mt-4 font-mono text-xs text-subtle">Last updated: {SITE.policyUpdated}</p>
    </header>

    <div className="mt-12 space-y-10">{children}</div>

    <footer className="mt-14 border-t border-line pt-8 text-sm text-subtle">
      <p>
        Questions about this page? Email{' '}
        <a
          href={`mailto:${SITE.email}`}
          className="font-medium text-accent-soft underline-offset-4 hover:text-fg hover:underline"
        >
          {SITE.email}
        </a>
        . See also:{' '}
        <Link to="/privacy" className="underline-offset-4 hover:text-fg hover:underline">
          Privacy Policy
        </Link>
        {' · '}
        <Link to="/terms" className="underline-offset-4 hover:text-fg hover:underline">
          Terms of Use
        </Link>
        {' · '}
        <Link to="/cookies" className="underline-offset-4 hover:text-fg hover:underline">
          Cookie Policy
        </Link>
        .
      </p>
    </footer>
  </article>
);
