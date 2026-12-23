import React from 'react';
import { Link } from 'react-router-dom';
import { hasWorkVisual, type CaseStudy } from '../../data/site';
import { WorkVisual } from './WorkVisual';

/** One case study in the /work grid. */
export const WorkCard: React.FC<{ study: CaseStudy }> = ({ study }) => (
  <Link to={`/work/${study.slug}`} className="group block">
    {hasWorkVisual(study) && <WorkVisual study={study} card className="aspect-[16/10]" />}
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
