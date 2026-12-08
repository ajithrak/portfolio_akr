import React from 'react';
import { Link } from 'react-router-dom';
import { FEATURED_WORK } from '../../data/site';
import { Reveal, SectionLabel } from './Reveal';

export const SelectedWork: React.FC = () => (
  <section id="work" aria-labelledby="work-title" className="border-t border-line bg-ink-raised/40">
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <SectionLabel index="02">Selected work</SectionLabel>
          <h2 id="work-title" className="mt-5 text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">
            Products I've built and shipped
          </h2>
        </div>
        <Link to="/work" className="text-sm font-medium text-accent-soft hover:text-fg">
          All case studies <span aria-hidden="true">→</span>
        </Link>
      </Reveal>

      <ol className="mt-12 border-t border-line">
        {FEATURED_WORK.map((study, i) => (
          <Reveal as="li" key={study.slug} delay={i * 0.05} className="border-b border-line">
            <Link
              to={`/work/${study.slug}`}
              className="group grid gap-4 py-8 transition-colors sm:py-10 lg:grid-cols-12 lg:gap-8 lg:px-4 lg:hover:bg-white/[0.02]"
            >
              <span className="font-mono text-sm text-subtle lg:col-span-1">0{i + 1}</span>

              <div className="lg:col-span-5">
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-fg transition-colors group-hover:text-accent-soft sm:text-3xl">
                  {study.title}
                </h3>
                <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
                  <span>{study.kind}</span>
                  <span aria-hidden="true" className="text-subtle">·</span>
                  <span>{study.platforms}</span>
                  {study.status && (
                    <span className="ml-1 rounded-full border border-accent/40 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-accent-soft">
                      {study.status}
                    </span>
                  )}
                </p>
              </div>

              <div className="lg:col-span-5">
                <p className="leading-relaxed text-muted">{study.summary}</p>
                {study.proof && (
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <ul className="contents">
                      {study.proof.map((p) => (
                        <li
                          key={p.label}
                          className="rounded-md bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-fg ring-1 ring-inset ring-line"
                        >
                          {p.label}
                        </li>
                      ))}
                    </ul>
                    <span className="text-xs text-subtle">{study.proof[0].source}</span>
                  </div>
                )}
              </div>

              <span className="flex items-center gap-2 text-sm font-medium text-accent-soft lg:col-span-1 lg:justify-end">
                <span className="lg:sr-only">Read case study</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                >
                  →
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);
