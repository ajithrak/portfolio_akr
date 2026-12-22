import React from 'react';
import { FAQ } from '../../data/site';
import { Reveal, SectionLabel } from './Reveal';

/** Native <details>: keyboard and screen-reader accessible, and works before JavaScript loads. */
export const FaqSection: React.FC = () => (
  <section id="faq" aria-labelledby="faq-title" className="border-t border-line bg-ink-raised/40">
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-14">
      <Reveal className="lg:col-span-4">
        <SectionLabel>FAQ</SectionLabel>
        <h2 id="faq-title" className="mt-5 text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">
          Common questions
        </h2>
      </Reveal>
      <Reveal delay={0.05} className="border-b border-line lg:col-span-8">
        {FAQ.map((item) => (
          <details key={item.question} className="group border-t border-line">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-fg [&::-webkit-details-marker]:hidden">
              {item.question}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="h-5 w-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <p className="max-w-2xl pb-5 leading-relaxed text-muted">{item.answer}</p>
          </details>
        ))}
      </Reveal>
    </div>
  </section>
);
