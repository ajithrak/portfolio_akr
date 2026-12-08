import React from 'react';
import { motion } from 'framer-motion';
import { SITE } from '../../data/site';
import { ButtonLink } from './Button';

const FACTS = [
  { term: 'Experience', detail: SITE.experience },
  { term: 'I build in', detail: 'React, Next.js and React Native' },
  { term: 'From', detail: 'Figma file to a released web or mobile app' },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export const HeroSection: React.FC = () => (
  <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
    {/* Faint engineering grid with a soft accent glow, masked so it fades out at the edges. */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_30%_20%,black,transparent)]"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgb(255 255 255 / 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.045) 1px, transparent 1px)',
        backgroundSize: '56px 56px',
      }}
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-40 left-[-10%] -z-10 h-[480px] w-[640px] rounded-full bg-accent/20 blur-[140px]"
    />

    <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-28 lg:pt-32">
      <div className="lg:col-span-8">
        <motion.p {...fadeUp(0)} className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
          <span className="text-accent">frontend.layer</span> · Freelance web and mobile development
        </motion.p>

        <motion.h1
          id="hero-title"
          {...fadeUp(0.06)}
          className="mt-6 text-balance text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.035em] text-fg sm:text-6xl lg:text-[4.25rem]"
        >
          Web and mobile apps, designed and built by one senior engineer.
        </motion.h1>

        <motion.p {...fadeUp(0.12)} className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted sm:text-xl">
          I'm Ajith. I help startups and growing businesses go from Figma to a fast, working product in React, Next.js
          and React Native.
        </motion.p>

        <motion.div {...fadeUp(0.18)} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/#contact" className="justify-center">
            Start a project
            <span aria-hidden="true">→</span>
          </ButtonLink>
          <ButtonLink to="/#work" variant="secondary" className="justify-center">
            See my work
          </ButtonLink>
        </motion.div>
      </div>

      <motion.dl
        {...fadeUp(0.24)}
        className="grid gap-6 self-end border-t border-line pt-8 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
      >
        {FACTS.map((fact) => (
          <div key={fact.term}>
            <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">{fact.term}</dt>
            <dd className="mt-1.5 text-[15px] font-medium leading-snug text-fg">{fact.detail}</dd>
          </div>
        ))}
      </motion.dl>
    </div>
  </section>
);
