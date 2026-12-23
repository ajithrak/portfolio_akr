import React from 'react';
import { Link } from 'react-router-dom';
import { FIXED_PRICE_JOBS } from '../../data/site';
import { BookCallButton } from './Button';

/**
 * Small fixed-price jobs. Text and prices are editable in FIXED_PRICE_JOBS (src/data/site.ts).
 * "Ask for this" opens the contact form with the job already filled in.
 */
export const PricingSection: React.FC = () => (
  <section id="pricing" aria-labelledby="pricing-title" className="border-t border-line bg-ink-raised">
    <div className="mx-auto max-w-[80rem] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h2
        id="pricing-title"
        data-spec="text"
        data-gap=""
        className="text-4xl font-semibold leading-none tracking-[-0.045em] text-fg sm:text-6xl"
      >
        Small jobs, fixed prices
      </h2>

      <ul className="mt-12 lg:mt-16">
        {FIXED_PRICE_JOBS.map((job) => (
          <li
            key={job.title}
            className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 border-t border-line-strong py-5 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_9rem_auto] md:gap-x-8"
          >
            <h3 className="text-xl font-semibold tracking-[-0.02em] text-fg">{job.title}</h3>
            <p className="col-span-2 row-start-2 leading-relaxed text-muted md:col-span-1 md:row-start-auto">{job.description}</p>
            <p className="text-right text-fg md:text-left">
              <span className="text-sm text-muted">from </span>
              <span className="text-3xl font-semibold tabular-nums tracking-[-0.04em]">{job.price}</span>
            </p>
            <Link
              to="/#contact"
              state={{ job: job.title }}
              className="col-span-2 inline-flex h-11 items-center justify-center rounded-lg border border-line-strong px-4 text-sm font-semibold text-fg transition-colors hover:bg-fg hover:text-ink md:col-span-1"
            >
              Ask for this<span className="sr-only">: {job.title}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-5 border-t border-line-strong pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-lg text-fg">Bigger or unclear scope? I'll quote a fixed price after a call.</p>
        <BookCallButton className="self-start" />
      </div>
    </div>
  </section>
);
