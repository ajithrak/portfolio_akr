import React from 'react';
import { FAQ } from '../../data/site';

/** Native <details>: keyboard and screen-reader accessible, and works before JavaScript loads. */
export const FaqSection: React.FC = () => (
  <section id="faq" aria-labelledby="faq-title" className="border-t border-line bg-ink">
    <div className="mx-auto grid max-w-[80rem] gap-8 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-24">
      <div className="lg:col-span-4">
        <h2 id="faq-title" data-spec="text" className="text-4xl font-semibold leading-none tracking-[-0.045em] text-fg sm:text-6xl">
          Common questions
        </h2>
      </div>
      <div className="border-b border-line-strong lg:col-span-7 lg:col-start-6">
        {FAQ.map((item) => (
          <details key={item.question} className="group border-t border-line-strong">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-5 text-xl font-semibold tracking-[-0.02em] text-fg [&::-webkit-details-marker]:hidden">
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
            <p className="max-w-2xl pb-6 text-lg leading-relaxed text-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);
