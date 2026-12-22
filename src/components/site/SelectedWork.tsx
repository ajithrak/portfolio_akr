import React from 'react';
import { Link } from 'react-router-dom';
import { CASE_STUDIES, FEATURED_WORK, hasWorkVisual, type CaseStudy } from '../../data/site';
import { Reveal } from './Reveal';
import { WorkVisual } from './WorkVisual';

/**
 * One case study in the work grid. Open columns with a hairline on top, not boxed
 * cards, so this section reads differently from the Services and Demos grids.
 */
export const WorkCard: React.FC<{ study: CaseStudy; index: number; headingLevel?: 'h2' | 'h3' }> = ({
  study,
  index,
  headingLevel = 'h3',
}) => {
  const Heading = headingLevel;
  const showVisual = hasWorkVisual(study);
  return (
    <Link
      to={`/work/${study.slug}`}
      className="group flex h-full flex-col border-t border-line pb-6 pt-6 transition-colors hover:border-accent/60"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-sm text-subtle transition-colors group-hover:text-accent-soft">
          0{index + 1}
        </span>
        {study.status && (
          <span className="rounded-full border border-accent/40 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-accent-soft">
            {study.status}
          </span>
        )}
      </div>
      {showVisual && (
        <WorkVisual study={study} card className="mt-5 aspect-[16/10] transition-colors group-hover:ring-accent/40" />
      )}
      <p className="mt-5 text-sm text-muted">
        {study.kind} <span aria-hidden="true" className="text-subtle">·</span> {study.platforms}
      </p>
      <Heading className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-fg transition-colors group-hover:text-accent-soft">
        {study.title}
      </Heading>
      <p className="mt-3 leading-relaxed text-muted">{study.summary}</p>

      {study.proof && (
        <div className="mt-4">
          <ul className="flex flex-wrap gap-2">
            {study.proof.map((p) => (
              <li
                key={p.label}
                className="rounded-md bg-fg/[0.04] px-2.5 py-1 text-xs font-medium text-fg ring-1 ring-inset ring-line"
              >
                {p.label}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-subtle">{study.proof[0].source}</p>
        </div>
      )}

      <span className="mt-auto inline-flex min-h-11 items-center gap-2 pt-4 text-sm font-semibold text-accent-soft">
        Read case study
        <span
          aria-hidden="true"
          className="inline-block transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
        >
          →
        </span>
      </span>
    </Link>
  );
};

const MORE_WORK = CASE_STUDIES.filter((c) => !c.featured);

export const SelectedWork: React.FC = () => (
  <section id="work" aria-labelledby="work-title" className="border-t border-line bg-ink-raised/40">
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <h2 id="work-title" className="text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">
          Selected work
        </h2>
        <Link to="/work" className="inline-flex min-h-11 items-center text-sm font-medium text-accent-soft hover:text-fg">
          All case studies <span aria-hidden="true" className="ml-1">→</span>
        </Link>
      </Reveal>

      {/* Three across for 3 or 6 studies; two across otherwise, so no card sits alone on a row. */}
      <ol
        className={`mt-6 grid gap-x-10 sm:grid-cols-2 ${FEATURED_WORK.length % 3 === 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'}`}
      >
        {FEATURED_WORK.map((study, i) => (
          <Reveal as="li" key={study.slug} delay={i * 0.05}>
            <WorkCard study={study} index={i} />
          </Reveal>
        ))}
      </ol>

      {MORE_WORK.length > 0 && (
        <p className="mt-4 text-muted">
          Also:{' '}
          {MORE_WORK.map((study, i) => (
            <React.Fragment key={study.slug}>
              {i > 0 && ', '}
              <Link
                to={`/work/${study.slug}`}
                className="font-medium text-accent-soft underline-offset-4 hover:text-fg hover:underline"
              >
                {study.title}
              </Link>{' '}
              <span className="text-subtle">({study.kind.toLowerCase()})</span>
            </React.Fragment>
          ))}
        </p>
      )}
    </div>
  </section>
);
