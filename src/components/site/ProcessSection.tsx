import React from 'react';
import { PROCESS } from '../../data/site';
import { Reveal, SectionLabel } from './Reveal';

export const ProcessSection: React.FC = () => (
  <section id="process" aria-labelledby="process-title" className="border-t border-line">
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <Reveal className="max-w-2xl">
        <SectionLabel>How I work</SectionLabel>
        <h2 id="process-title" className="mt-5 text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">
          Four steps, no surprises
        </h2>
      </Reveal>

      {/* A timeline: vertical with a rail on mobile, horizontal with a connecting line on desktop.
          Each dot is placed from the rail itself (the list's 2rem padding plus half the 1px line)
          and centred on it with a translate, so it stays on the line if the spacing changes. */}
      <ol className="relative mt-10 grid gap-8 border-l border-line pl-8 sm:mt-12 sm:gap-10 md:mt-14 md:grid-cols-4 md:gap-6 md:border-l-0 md:border-t md:pl-0 md:pt-8">
        {PROCESS.map((step, i) => (
          <Reveal as="li" key={step.title} delay={i * 0.06} className="relative">
            <span
              aria-hidden="true"
              className="absolute left-[calc(-2rem_-_0.5px)] top-0.5 grid h-[17px] w-[17px] -translate-x-1/2 place-items-center rounded-full bg-ink ring-1 ring-accent/60 md:left-0 md:top-[calc(-2rem_-_0.5px)] md:translate-x-0 md:-translate-y-1/2"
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
