import React from 'react';
import { Link } from 'react-router-dom';
import type { CaseStudy } from '../../data/site';
import { StudyActions } from './StudyActions';
import { WorkVisual } from './WorkVisual';

/** "Healthcare platform, web": the kind and platforms of a case study on one line. */
const workMeta = (study: CaseStudy) => {
  const platforms = study.platforms.startsWith('W')
    ? study.platforms.toLowerCase().replace('ios', 'iOS').replace('android', 'Android')
    : study.platforms;
  return `${study.kind}, ${platforms}${study.status ? ` (${study.status.toLowerCase()})` : ''}`;
};

/** A case study with screens to show, in the /work grid. */
export const WorkCard: React.FC<{ study: CaseStudy }> = ({ study }) => (
  <div className="flex h-full flex-col overflow-hidden rounded-lg border border-line-strong">
    <WorkVisual study={study} card className="aspect-[16/10] border-b border-line-strong" />
    <div className="p-5 sm:p-6">
      <h2 className="text-3xl font-semibold tracking-[-0.035em] text-fg">
        <Link to={`/work/${study.slug}`} className="underline-offset-4 hover:underline">
          {study.title}
        </Link>
      </h2>
      <p className="mt-1 text-sm text-muted">{workMeta(study)}</p>
      <p className="mt-3 max-w-xl leading-relaxed text-muted">{study.summary}</p>
    </div>
    <div className="mt-auto px-5 pb-5 sm:px-6 sm:pb-6">
      <StudyActions study={study} />
    </div>
  </div>
);

/** A case study without screens, as one row in the "More work" list. */
export const WorkRow: React.FC<{ study: CaseStudy }> = ({ study }) => (
  <Link to={`/work/${study.slug}`} className="group block py-6 sm:grid sm:grid-cols-2 sm:gap-x-8">
    <div>
      <h3 className="text-xl font-semibold tracking-[-0.02em] text-fg underline-offset-4 group-hover:underline">
        {study.title}
      </h3>
      <p className="mt-1 text-sm text-muted">{workMeta(study)}</p>
    </div>
    <p className="mt-3 leading-relaxed text-muted sm:mt-0">{study.summary}</p>
  </Link>
);
