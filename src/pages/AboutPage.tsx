import React from 'react';
import { Link } from 'react-router-dom';
import { EXPERIENCE, SITE, SKILLS } from '../data/site';
import { ButtonLink } from '../components/site/Button';
import { AboutPortrait } from '../components/site/AboutTeaser';

const AboutPage: React.FC = () => (
  <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8">
    <header className="grid items-end gap-8 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">About</p>
        <h1 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.035em] text-fg sm:text-5xl">
          I'm Ajith, a senior frontend engineer.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          I've spent {SITE.experience}, building products in fintech, healthcare, government and e-commerce. I work in
          React, Next.js and React Native, from the first screens in Figma to a released web or mobile app.
        </p>
        <p className="mt-4 leading-relaxed text-muted">
          Through frontend.layer I take on freelance projects for startups and growing businesses.{' '}
          <Link to="/work" className="font-medium text-accent-soft underline-offset-4 hover:underline">
            See the case studies
          </Link>
          .
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-sm">
          <li>
            <a
              href={SITE.gitHubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 font-medium text-accent-soft underline-offset-4 hover:text-fg hover:underline"
            >
              GitHub <span aria-hidden="true">↗</span>
              <span className="sr-only">: github.com/ajithrak (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a
              href={SITE.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 font-medium text-accent-soft underline-offset-4 hover:text-fg hover:underline"
            >
              LinkedIn <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </div>
      <div className="lg:col-span-4 lg:justify-self-end">
        <AboutPortrait className="w-40 sm:w-52 lg:w-56" />
      </div>
    </header>

    <section aria-labelledby="experience-title" className="mt-20">
      <h2 id="experience-title" className="text-2xl font-semibold tracking-[-0.02em] text-fg sm:text-3xl">
        Experience
      </h2>
      <ol className="mt-8 border-t border-line">
        {EXPERIENCE.map((job) => (
          <li key={job.role + job.period} className="grid gap-4 border-b border-line py-8 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-subtle">{job.period}</p>
              <h3 className="mt-2 text-lg font-semibold text-fg">{job.role}</h3>
              <p className="mt-1 text-sm text-muted">{job.company}</p>
            </div>
            <ul className="space-y-2 lg:col-span-8">
              {job.points.map((point) => (
                <li key={point} className="flex gap-3 leading-relaxed text-muted">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>

    <section aria-labelledby="skills-title" className="mt-20">
      <h2 id="skills-title" className="text-2xl font-semibold tracking-[-0.02em] text-fg sm:text-3xl">
        Skills
      </h2>
      <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((group) => (
          <div key={group.category} className="bg-ink p-6">
            <dt className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{group.category}</dt>
            <dd className="mt-3 leading-relaxed text-fg">{group.skills.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>

    <section className="mt-20 flex flex-col items-start gap-4 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-lg text-fg">Want to work together?</p>
      <ButtonLink to="/#contact">Start a project</ButtonLink>
    </section>
  </div>
);

export default AboutPage;
