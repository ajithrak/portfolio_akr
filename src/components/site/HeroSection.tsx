import React from 'react';
import { SITE } from '../../data/site';
import { Link } from 'react-router-dom';
import { BookCallButton, ButtonLink } from './Button';

const FACTS = [
  { term: 'Experience', detail: SITE.experience },
  { term: 'I build in', detail: 'React, Next.js and React Native' },
  { term: 'From', detail: 'Figma file to a released web or mobile app' },
];

const rise = (delay: number) => ({ '--rise-delay': `${delay}s` }) as React.CSSProperties;

export const HeroSection: React.FC = () => (
  <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
    {/* Subtle abstract generated accent image, loaded eagerly for crisp LCP behind the grid. */}
    <img
      src="/images/hero/hero-accent.webp"
      alt=""
      width={1344}
      height={756}
      loading="eager"
      fetchPriority="high"
      decoding="async"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-left-top opacity-90 light:opacity-20 light:invert light:hue-rotate-180"
    />
    {/* Faint engineering grid masked so it fades out at the edges. */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_30%_20%,black,transparent)]"
      style={{
        backgroundImage:
          'linear-gradient(to right, color-mix(in srgb, var(--color-fg) 4.5%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--color-fg) 4.5%, transparent) 1px, transparent 1px)',
        backgroundSize: '56px 56px',
      }}
    />

    <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-12 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-14 lg:pt-16 xl:pt-20">
      <div className="lg:col-span-7">
        <p className="rise-in font-mono text-xs uppercase tracking-[0.18em] text-muted">
          <span className="text-accent">frontend.layer</span> · Freelance web and mobile development
        </p>

        <h1
          id="hero-title"
          style={rise(0.06)}
          className="rise-in mt-5 text-balance text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.035em] text-fg sm:text-[3.25rem] lg:text-[3.5rem] xl:text-[3.75rem]"
        >
          Web and mobile apps, designed and built by one senior engineer.
        </h1>

        <p
          style={rise(0.12)}
          className="rise-in mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted sm:text-xl"
        >
          I'm Ajith. I help startups and growing businesses go from Figma to a fast, working product in React, Next.js
          and React Native.
        </p>

        <div style={rise(0.18)} className="rise-in mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/#contact" className="justify-center">
            Start a project
            <span aria-hidden="true">→</span>
          </ButtonLink>
          <BookCallButton className="justify-center" />
        </div>
        <p style={rise(0.21)} className="rise-in mt-4">
          <Link
            to="/#work"
            className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent-soft underline-offset-4 hover:text-fg hover:underline"
          >
            See my work <span aria-hidden="true">→</span>
          </Link>
        </p>
      </div>

      {/* No entrance fade here: an image that starts transparent would delay LCP. */}
      <div className="mx-auto w-full max-w-[280px] self-center transition-transform duration-500 ease-out sm:max-w-[340px] lg:col-span-5 lg:max-w-[440px] motion-safe:hover:-translate-y-1.5">
        <img
          src="/images/hero/layers.webp"
          srcSet="/images/hero/layers-560.webp 560w, /images/hero/layers.webp 880w"
          sizes="(min-width: 1024px) 440px, (min-width: 640px) 340px, 280px"
          alt="Layered illustration: design, components, code and a shipped app"
          width={880}
          height={722}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="hero-float block h-auto w-full"
        />
      </div>

      <dl
        style={rise(0.24)}
        className="rise-in grid gap-6 border-t border-line pt-8 sm:grid-cols-3 lg:col-span-12"
      >
        {FACTS.map((fact) => (
          <div key={fact.term}>
            <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">{fact.term}</dt>
            <dd className="mt-1.5 text-[15px] font-medium leading-snug text-fg">{fact.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
