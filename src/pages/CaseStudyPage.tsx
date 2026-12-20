import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { CASE_STUDIES, hasWorkVisual } from '../data/site';
import { WorkVisual } from '../components/site/WorkVisual';
import { ButtonLink } from '../components/site/Button';
import NotFoundPage from './NotFoundPage';

const Block: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="border-t border-line pt-8">
    <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{title}</h2>
    <div className="mt-4">{children}</div>
  </section>
);

const CaseStudyPage: React.FC = () => {
  const { slug } = useParams();
  const index = CASE_STUDIES.findIndex((c) => c.slug === slug);
  if (index === -1) return <NotFoundPage />;
  const study = CASE_STUDIES[index];
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];

  return (
    <article className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <li>
            <Link to="/" className="inline-flex min-h-11 items-center hover:text-fg">Home</Link>
          </li>
          <li aria-hidden="true" className="text-subtle">/</li>
          <li>
            <Link to="/work" className="inline-flex min-h-11 items-center hover:text-fg">Work</Link>
          </li>
          <li aria-hidden="true" className="text-subtle">/</li>
          <li aria-current="page" className="text-fg">{study.title}</li>
        </ol>
      </nav>

      <header className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className={hasWorkVisual(study) ? 'lg:col-span-7' : 'lg:col-span-10'}>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
            <span>{study.kind}</span>
            <span aria-hidden="true" className="text-subtle">·</span>
            <span>{study.platforms}</span>
            {study.status && (
              <span className="ml-1 rounded-full border border-accent/40 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-accent-soft">
                {study.status}
              </span>
            )}
          </p>
          <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-fg sm:text-5xl lg:text-6xl">
            {study.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{study.summary}</p>
          {study.links && (
            <ul className="mt-8 flex flex-wrap gap-3">
              {study.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg px-4 text-sm font-semibold text-fg ring-1 ring-inset ring-line-strong transition-colors hover:ring-accent/60"
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        {hasWorkVisual(study) && (
          <WorkVisual study={study} priority className="aspect-[16/10] sm:aspect-[4/3] lg:col-span-5" />
        )}
      </header>

      <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
        <aside className="lg:col-span-4">
          <div className="space-y-8 lg:sticky lg:top-28">
            {study.stack.map((group) => (
              <div key={group.label}>
                <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{group.label}</h2>
                {group.note && <p className="mt-2 text-sm text-subtle">{group.note}</p>}
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md bg-fg/[0.04] px-2.5 py-1 font-mono text-xs text-fg ring-1 ring-inset ring-line"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </aside>

        <div className="space-y-10 lg:col-span-8">
          <Block title="The problem">
            <p className="text-lg leading-relaxed text-fg">{study.problem}</p>
          </Block>
          <Block title="My role">
            <p className="leading-relaxed text-muted">{study.role}</p>
          </Block>
          <Block title="What I built">
            <ul className="space-y-3">
              {study.built.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-muted">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Block>
          <Block title="Outcome">
            <p className="text-lg leading-relaxed text-fg">{study.outcome}</p>
            {study.proof && (
              <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                {study.proof.map((p) => (
                  <div key={p.label} className="rounded-xl bg-ink-raised p-5 ring-1 ring-inset ring-line">
                    <dt className="text-xl font-semibold text-fg">{p.label}</dt>
                    <dd className="mt-1 text-sm text-subtle">{p.source}</dd>
                  </div>
                ))}
              </dl>
            )}
          </Block>
          {study.screenshots && study.screenshots.length > 2 && (
            <Block title="More screens">
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {study.screenshots.slice(2).map((shot) => (
                  <figure
                    key={shot.src}
                    className="flex flex-col items-center rounded-2xl bg-ink-high p-4 ring-1 ring-inset ring-line sm:p-6"
                  >
                    <div className="w-full max-w-[200px] overflow-hidden rounded-[1.25rem] border-[4px] border-zinc-800 bg-zinc-950 shadow-xl light:border-zinc-700">
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                        decoding="async"
                        className="block w-full aspect-[9/19] object-cover object-top"
                      />
                    </div>
                    <figcaption className="mt-3 text-center text-xs text-subtle">{shot.alt}</figcaption>
                  </figure>
                ))}
              </div>
            </Block>
          )}
        </div>
      </div>

      <footer className="mt-20 grid gap-6 border-t border-line pt-10 sm:grid-cols-2 sm:items-center">
        <Link to={`/work/${next.slug}`} className="group inline-flex min-h-11 flex-col justify-center">
          <span className="text-sm text-muted">Next case study</span>
          <span className="mt-1 text-xl font-semibold text-fg group-hover:text-accent-soft">
            {next.title} <span aria-hidden="true">→</span>
          </span>
        </Link>
        <div className="sm:justify-self-end">
          <ButtonLink to="/#contact">Start a project</ButtonLink>
        </div>
      </footer>
    </article>
  );
};

export default CaseStudyPage;
