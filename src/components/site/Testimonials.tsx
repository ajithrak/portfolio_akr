import React from 'react';
import { TESTIMONIALS } from '../../data/site';
import { Reveal, SectionLabel } from './Reveal';

/**
 * Client quotes. Renders nothing while TESTIMONIALS (src/data/site.ts) is empty.
 * Add real quotes only, with the client's permission and a source.
 */
export const Testimonials: React.FC = () => {
  if (TESTIMONIALS.length === 0) return null;
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <Reveal className="max-w-2xl">
          <SectionLabel>Testimonials</SectionLabel>
          <h2 id="testimonials-title" className="mt-5 text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">
            What clients say
          </h2>
        </Reveal>
        <ul className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <Reveal as="li" key={t.name + i} delay={i * 0.05} className="border-t border-line pt-6">
              <figure>
                <blockquote className="text-lg leading-relaxed text-fg">“{t.quote}”</blockquote>
                <figcaption className="mt-4 text-sm text-muted">
                  <span className="font-medium text-fg">{t.name}</span>, {t.role}
                  {t.company && <>, {t.company}</>}
                  {t.sourceUrl && (
                    <>
                      {' · '}
                      <a
                        href={t.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent-soft underline-offset-4 hover:underline"
                      >
                        Source<span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};
