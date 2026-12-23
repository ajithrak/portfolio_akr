import React from 'react';
import { Link } from 'react-router-dom';
import { ButtonLink } from '../components/site/Button';

const NotFoundPage: React.FC = () => (
  <section aria-labelledby="nf-title" className="mx-auto max-w-[80rem] px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
    <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">404</p>
    <h1 id="nf-title" className="mt-4 text-5xl font-semibold tracking-[-0.045em] text-fg sm:text-7xl">
      This page doesn't exist
    </h1>
    <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
      The link may be old or mistyped. Here's where you can go instead.
    </p>
    <div className="mt-10 flex flex-col gap-3 sm:flex-row">
      <ButtonLink to="/" className="justify-center">Go to the homepage</ButtonLink>
      <ButtonLink to="/work" variant="secondary" className="justify-center">See my work</ButtonLink>
    </div>
    <ul className="mt-10 flex flex-wrap gap-x-6 text-sm">
      <li><Link to="/#services" className="inline-flex min-h-11 items-center text-muted hover:text-fg">Services</Link></li>
      <li><Link to="/about" className="inline-flex min-h-11 items-center text-muted hover:text-fg">About</Link></li>
      <li><Link to="/#contact" className="inline-flex min-h-11 items-center text-muted hover:text-fg">Contact</Link></li>
    </ul>
  </section>
);

export default NotFoundPage;
