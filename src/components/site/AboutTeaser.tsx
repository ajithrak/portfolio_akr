import React from 'react';
import { Link } from 'react-router-dom';
import { SITE } from '../../data/site';

// Portrait: /public/images/about/ajith.webp, 480x480, from ajith-photo.jpg.
const HAS_ABOUT_PHOTO = true;

export const AboutPortrait: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`aspect-square overflow-hidden rounded-2xl bg-ink-raised ${className}`}
  >
    {HAS_ABOUT_PHOTO ? (
      <img
        src="/images/about/ajith.webp"
        alt={`${SITE.fullName}, senior frontend engineer`}
        width={480}
        height={480}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top"
      />
    ) : (
      <div
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-accent/15 via-ink-raised to-ink-high"
        aria-hidden="true"
      >
        <span className="font-mono text-4xl font-semibold tracking-tight text-accent-soft sm:text-5xl">AR</span>
        <span className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">frontend.layer</span>
      </div>
    )}
  </div>
);

export const AboutTeaser: React.FC = () => (
  <section id="about" aria-labelledby="about-title" className="border-t border-line bg-ink-raised">
    <div className="mx-auto grid max-w-[80rem] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-8 lg:py-24">
      <div data-spec="box" className="w-full max-w-sm lg:col-span-4 lg:max-w-none">
        <AboutPortrait className="w-full" />
      </div>
      <div className="lg:col-span-8 lg:pl-8">
        <h2
          id="about-title"
          data-spec="text"
          data-gap=""
          className="text-4xl font-semibold leading-none tracking-[-0.045em] text-fg sm:text-6xl"
        >
          Hi, I'm Ajith
        </h2>
        <p className="mt-8 max-w-2xl text-pretty text-xl leading-relaxed text-fg sm:text-2xl sm:leading-relaxed">
          I'm a senior frontend engineer with {SITE.experience}. I've built banking portals for a large global bank, a
          mental health app released on the App Store and Google Play, and the website and two apps for Tamil Nadu's
          Food Safety Department.
        </p>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          Through frontend.layer I take on web and mobile projects for startups and growing businesses. I write the
          code myself.
        </p>
        <Link
          to="/about"
          className="mt-6 inline-flex min-h-11 items-center font-semibold text-accent-soft underline-offset-4 hover:underline"
        >
          Experience and skills
        </Link>
      </div>
    </div>
  </section>
);
