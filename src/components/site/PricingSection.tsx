import React from 'react';
import { LuBug, LuComponent, LuGauge, LuLayoutTemplate, LuPaintbrush, LuSmartphone } from 'react-icons/lu';
import { FIXED_PRICE_JOBS, SITE } from '../../data/site';
import { BookCallButton, ExternalButton } from './Button';
import { Reveal, SectionLabel } from './Reveal';

/** Icons in the order of FIXED_PRICE_JOBS. */
const JOB_ICONS = [LuBug, LuPaintbrush, LuComponent, LuSmartphone, LuGauge, LuLayoutTemplate];

/** Small fixed-price jobs. Text and prices are editable in FIXED_PRICE_JOBS (src/data/site.ts). */
export const PricingSection: React.FC = () => (
  <section id="pricing" aria-labelledby="pricing-title" className="border-t border-line">
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <Reveal>
        <SectionLabel>React, Next.js &amp; React Native</SectionLabel>
        <h2 id="pricing-title" className="mt-5 text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">
          Small fixed-price jobs
        </h2>
      </Reveal>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {FIXED_PRICE_JOBS.map((job, i) => {
          const Icon = JOB_ICONS[i];
          return (
            <li key={job.title}>
              <Reveal
                delay={(i % 3) * 0.05}
                className="flex h-full flex-col rounded-2xl bg-ink-raised p-6 ring-1 ring-inset ring-line hover:ring-accent/40"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent-soft">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-semibold leading-snug text-fg">{job.title}</h3>
                </div>
                <p className="mt-5 text-sm text-muted">
                  from <span className="text-3xl font-semibold tracking-[-0.025em] text-fg">{job.price}</span>
                </p>
                <p className="mb-5 mt-2 text-sm leading-relaxed text-muted">{job.description}</p>
                <ExternalButton href={SITE.bookCallUrl} variant="secondary" size="sm" className="mt-auto justify-center">
                  Book this<span className="sr-only">: {job.title}</span>
                  <span aria-hidden="true">↗</span>
                </ExternalButton>
              </Reveal>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted">Bigger or unclear scope? I'll quote a fixed price after a call.</p>
        <BookCallButton size="sm" />
      </div>
    </div>
  </section>
);
