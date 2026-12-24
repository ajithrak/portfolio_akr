import React from 'react';
import { Link } from 'react-router-dom';
import { hasWorkVisual, type CaseStudy } from '../../data/site';
import { WorkVisual } from './WorkVisual';

/** One case study in the /work grid. */
export const WorkCard: React.FC<{ study: CaseStudy }> = ({ study }) => (
  <Link to={`/work/${study.slug}`} className="group block">
    {hasWorkVisual(study) ? (
      <WorkVisual study={study} card className="aspect-[16/10]" />
    ) : (
      // No screens to show: the problem in words, in the same frame. Grows if the text needs more room.
      <div className="flex aspect-[16/10] flex-col justify-between gap-4 rounded-2xl bg-ink-high p-5 ring-1 ring-inset ring-line lg:p-8">
        <p className="text-sm font-medium text-muted">The problem</p>
        <p className="text-pretty text-lg font-medium leading-snug text-fg sm:text-base md:text-lg lg:text-2xl">{study.problem}</p>
      </div>
    )}
    <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em] text-fg underline-offset-4 group-hover:underline">
      {study.title}
    </h2>
    <p className="mt-1 text-sm text-muted">
      {study.kind}, {study.platforms.charAt(0) === 'W' ? study.platforms.toLowerCase().replace('ios', 'iOS').replace('android', 'Android') : study.platforms}
      {study.status && ` (${study.status.toLowerCase()})`}
    </p>
    <p className="mt-3 max-w-xl leading-relaxed text-muted">{study.summary}</p>
  </Link>
);
