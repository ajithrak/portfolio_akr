import React from 'react';
import { Link } from 'react-router-dom';
import { FEATURED_WORK, hasWorkVisual, type CaseStudy } from '../../data/site';
import { Reveal } from './Reveal';
import { WorkVisual } from './WorkVisual';

export const WorkRow: React.FC<{ study: CaseStudy; index: number; headingLevel?: 'h2' | 'h3' }> = ({
  study,
  index,
  headingLevel = 'h3',
}) => {
  const Heading = headingLevel;
  const visual = hasWorkVisual(study);
  return (
    <Link
      to={`/work/${study.slug}`}
      className={`group grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10 ${visual ? 'py-10 sm:py-12' : 'py-8 sm:py-10'}`}
    >
      {visual && <WorkVisual study={study} className="aspect-[16/10] lg:col-span-5" />}

      <div className={visual ? 'lg:col-span-7' : 'lg:col-span-12'}>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
          <span className="font-mono text-subtle">0{index + 1}</span>
          <span aria-hidden="true" className="text-subtle">·</span>
          <span>{study.kind}</span>
          <span aria-hidden="true" className="text-subtle">·</span>
          <span>{study.platforms}</span>
          {study.status && (
            <span className="ml-1 rounded-full border border-accent/40 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-accent-soft">
              {study.status}
            </span>
          )}
        </p>
        <Heading className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-fg transition-colors group-hover:text-accent-soft sm:text-3xl">
          {study.title}
        </Heading>
        <p className="mt-3 max-w-xl leading-relaxed text-muted">{study.summary}</p>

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

        <span className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-soft">
          Read case study
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
          >
            →
          </span>
        </span>
      </div>
    </Link>
  );
};

export const SelectedWork: React.FC = () => (
  <section id="work" aria-labelledby="work-title" className="border-t border-line bg-ink-raised/40">
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
      <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <h2 id="work-title" className="text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">
          Selected work
        </h2>
        <Link to="/work" className="inline-flex min-h-11 items-center text-sm font-medium text-accent-soft hover:text-fg">
          All case studies <span aria-hidden="true" className="ml-1">→</span>
        </Link>
      </Reveal>

      <ol className="mt-6 divide-y divide-line border-y border-line">
        {FEATURED_WORK.map((study, i) => (
          <Reveal as="li" key={study.slug}>
            <WorkRow study={study} index={i} />
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);
