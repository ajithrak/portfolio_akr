import React from 'react';
import { CASE_STUDIES } from '../data/site';
import { WorkRow } from '../components/site/SelectedWork';
import { ButtonLink } from '../components/site/Button';

const WorkIndexPage: React.FC = () => (
  <div className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:px-8">
    <header className="max-w-3xl">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Work</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-fg sm:text-5xl">Case studies</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">
        Products I've built, what the problem was, what I did and how it turned out. Where a client is confidential, I
        say so and leave out the name.
      </p>
    </header>

    <ol className="mt-10 divide-y divide-line border-y border-line">
      {CASE_STUDIES.map((study, i) => (
        <li key={study.slug}>
          <WorkRow study={study} index={i} headingLevel="h2" />
        </li>
      ))}
    </ol>

    <div className="mt-16 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-lg text-fg">Have something similar in mind?</p>
      <ButtonLink to="/#contact">Start a project</ButtonLink>
    </div>
  </div>
);

export default WorkIndexPage;
