import React from 'react';
import type { CaseStudy } from '../../data/site';
import { ButtonLink, ExternalButton } from './Button';

/** The project's own website, not its store pages. Projects under NDA have none. */
const liveSite = (study: CaseStudy) =>
  study.links?.find((l) => !/play\.google\.com|apps\.apple\.com/.test(l.href))?.href;

/** The two buttons along the bottom of a project card. */
export const StudyActions: React.FC<{ study: CaseStudy }> = ({ study }) => {
  const live = liveSite(study);
  return (
    <div className="grid gap-3 min-[420px]:auto-cols-fr min-[420px]:grid-flow-col">
      {live && (
        <ExternalButton href={live} className="justify-center px-3!">
          View live site<span className="sr-only">: {study.title}</span>
        </ExternalButton>
      )}
      <ButtonLink to={`/work/${study.slug}`} variant="secondary" className="justify-center px-3!">
        Read case study<span className="sr-only">: {study.title}</span>
      </ButtonLink>
    </div>
  );
};
