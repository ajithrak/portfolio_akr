import React from 'react';
import { CASE_STUDIES, hasWorkVisual } from '../data/site';
import { WorkCard, WorkRow } from '../components/site/WorkCard';
import { DemosSection } from '../components/site/DemosSection';
import { ButtonLink } from '../components/site/Button';

// Projects with screens to show get a card. The rest are listed below them.
const SHOWN = CASE_STUDIES.filter(hasWorkVisual);
const MORE = CASE_STUDIES.filter((study) => !hasWorkVisual(study));

const WorkIndexPage: React.FC = () => (
  <>
  <div className="wrap pb-16 pt-12 sm:pt-16">
    <header className="max-w-3xl">
      <h1 className="mt-4 text-5xl font-semibold tracking-[-0.045em] text-fg sm:text-6xl">Case studies</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">
        Products I've built, what the problem was, what I did and how it turned out. Where a client is confidential, I
        say so and leave out the name.
      </p>
    </header>

    <ol className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2">
      {SHOWN.map((study) => (
        <li key={study.slug}>
          <WorkCard study={study} />
        </li>
      ))}
    </ol>

    {MORE.length > 0 && (
      <section aria-labelledby="more-work" className="mt-20">
        <h2 id="more-work" className="text-3xl font-semibold tracking-[-0.035em] text-fg">
          More work
        </h2>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {MORE.map((study) => (
            <li key={study.slug}>
              <WorkRow study={study} />
            </li>
          ))}
        </ul>
      </section>
    )}

  </div>
  <DemosSection />
  <div className="border-t border-line">
    <div className="wrap flex flex-col items-start gap-4 sm:flex-row py-14 sm:items-center sm:justify-between">
      <p className="text-lg text-fg">Have something similar in mind?</p>
      <ButtonLink to="/#contact">Start a project</ButtonLink>
    </div>
  </div>
  </>
);

export default WorkIndexPage;
