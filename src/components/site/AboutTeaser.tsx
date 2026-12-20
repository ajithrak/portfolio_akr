import React from 'react';
import { Link } from 'react-router-dom';
import { SITE } from '../../data/site';
import { Reveal, SectionLabel } from './Reveal';

// TODO: Drop your real portrait photo at /public/images/about/ajith.webp (640x640 square)
// and flip HAS_ABOUT_PHOTO to true.
const HAS_ABOUT_PHOTO = false;

export const AboutPortrait: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`aspect-square overflow-hidden rounded-2xl bg-ink-raised ring-1 ring-inset ring-line ${className}`}
  >
    {HAS_ABOUT_PHOTO ? (
      <img
        src="/images/about/ajith.webp"
        alt={`${SITE.fullName}, senior frontend engineer`}
        width={640}
        height={640}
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
  <section id="about" aria-labelledby="about-title" className="border-t border-line">
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-14">
      <Reveal className="lg:col-span-4">
        <SectionLabel>About</SectionLabel>
        <h2 id="about-title" className="mt-5 text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">
          Hi, I'm Ajith
        </h2>
        <AboutPortrait className="mt-6 w-36 sm:w-44" />
      </Reveal>

      <Reveal delay={0.05} className="lg:col-span-8 lg:self-end">
        <p className="text-pretty text-xl leading-relaxed text-fg sm:text-2xl sm:leading-relaxed">
          I'm a senior frontend engineer with {SITE.experience}. I've built banking portals for a large global bank,
          a mental health app released on the App Store and Google Play, and two apps for Tamil Nadu's Food Safety
          Department.
        </p>
        <p className="mt-5 max-w-2xl leading-relaxed text-muted">
          Through frontend.layer I take on web and mobile projects for startups and growing businesses. You deal with
          me from the first call to launch, and I write the code myself.
        </p>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
          <Link to="/about" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-soft hover:text-fg">
            Experience and skills <span aria-hidden="true">→</span>
          </Link>
          <Link to="/work" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-soft hover:text-fg">
            All case studies <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Reveal>
    </div>
  </section>
);
