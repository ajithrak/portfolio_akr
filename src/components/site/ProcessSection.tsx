import React from 'react';
import { PROCESS } from '../../data/site';
import { Reveal, SectionLabel } from './Reveal';

export const ProcessSection: React.FC = () => (
  <section id="process" aria-labelledby="process-title" className="border-t border-line">
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
      <Reveal className="max-w-2xl">
        <SectionLabel>How I work</SectionLabel>
        <h2 id="process-title" className="mt-5 text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">
          Four steps, no surprises
        </h2>
      </Reveal>

      {/* A timeline: vertical with a rail on mobile, horizontal with a connecting line on desktop. */}
      <ol className="relative mt-8 grid gap-8 border-l border-line pl-8 sm:mt-12 sm:gap-10 md:grid-cols-4 md:gap-6 md:border-l-0 md:border-t md:pl-0 md:pt-10">
        {PROCESS.map((step, i) => (
          <Reveal as="li" key={step.title} delay={i * 0.06} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[37px] top-1 grid h-[17px] w-[17px] place-items-center rounded-full bg-ink ring-1 ring-accent/60 md:-top-[49px] md:left-0"
            >
              <span className="h-[7px] w-[7px] rounded-full bg-accent" />
            </span>
            <p className="font-mono text-xs text-subtle">Step {i + 1}</p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-fg">{step.title}</h3>
            <p className="mt-2 max-w-xs leading-relaxed text-muted">{step.description}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);
