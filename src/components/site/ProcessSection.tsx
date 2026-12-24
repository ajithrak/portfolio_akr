import React from 'react';
import { PROCESS } from '../../data/site';

export const ProcessSection: React.FC = () => (
  <section id="process" aria-labelledby="process-title" className="border-t border-line bg-ink">
    <div className="mx-auto max-w-[80rem] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h2
        id="process-title"
        data-spec="text"
        data-gap=""
        className="text-4xl font-semibold leading-none tracking-[-0.045em] text-fg sm:text-6xl"
      >
        Four steps, no surprises
      </h2>
      <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-8">
        {PROCESS.map((step, i) => (
          <li
            key={step.title}
            className="border-t-2 border-accent pt-5"
          >
            <h3 className="text-2xl font-semibold tracking-[-0.03em] text-fg">
              {i + 1}. {step.title}
            </h3>
            <p className="mt-3 max-w-xs leading-relaxed text-muted">{step.description}</p>
            <p className="mt-3 max-w-xs font-medium text-fg">You get: {step.gets}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
