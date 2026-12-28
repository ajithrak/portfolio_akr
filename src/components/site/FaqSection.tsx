import React from 'react';
import { FAQ } from '../../data/site';

const half = Math.ceil(FAQ.length / 2);

/** Native <details>: keyboard and screen-reader accessible, and works before JavaScript loads. */
export const FaqSection: React.FC = () => (
  <section id="faq" aria-labelledby="faq-title" className="border-t border-line bg-ink">
    <div className="wrap py-6 lg:py-10">
      <h2 id="faq-title" data-spec="text" className="text-4xl font-semibold leading-none tracking-[-0.045em] text-fg sm:text-5xl">
        Common questions
      </h2>
      <div className="mt-8 grid items-start gap-x-8 border-b border-line-strong md:grid-cols-2 md:border-b-0">
        {[FAQ.slice(0, half), FAQ.slice(half)].map((column, i) => (
          <div key={i} className="md:border-b md:border-line-strong">
        {column.map((item) => (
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
        ))}
      </div>
    </div>
  </section>
);
