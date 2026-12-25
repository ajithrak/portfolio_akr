import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { CASE_STUDIES, STUDY_PICTURE_SIZES, hasWorkVisual, type Gallery } from '../data/site';
import { WorkVisual } from '../components/site/WorkVisual';
import { BrowserFrame, PhoneFrame } from '../components/site/Frames';
import { ButtonLink } from '../components/site/Button';
import NotFoundPage from './NotFoundPage';

const Block: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="border-t border-line pt-8">
    <h2 className="text-2xl font-semibold tracking-[-0.03em] text-fg">{title}</h2>
    <div className="mt-4">{children}</div>
  </section>
);

/** Static class names per phone count, so Tailwind keeps them. */
const PHONE_COLS: Record<number, string> = { 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5', 6: 'lg:grid-cols-6' };

/** A labelled set of screens: a swipeable row of phones on small screens, a grid from tablet up. */
const GallerySection: React.FC<{ gallery: Gallery }> = ({ gallery }) => {
  const { shots } = gallery;
  const id = `gallery-${gallery.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  return (
    <section aria-labelledby={id} className="border-t border-line pt-8">
      <h2 id={id} className="text-2xl font-semibold tracking-[-0.03em] text-fg">
        {gallery.label}
      </h2>
      {gallery.frame === 'phone' ? (
        shots.length === 1 ? (
          <figure className="mx-auto mt-6 w-full max-w-[260px]">
            <PhoneFrame shot={shots[0]} sizes="(min-width: 640px) 260px, 70vw" />
            {shots[0].caption && <figcaption className="mt-3 text-center text-sm text-subtle">{shots[0].caption}</figcaption>}
          </figure>
        ) : (
          <ul
            className={`-mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 ${PHONE_COLS[shots.length] ?? ''}`}
          >
            {shots.map((shot) => (
              <li key={shot.src} className="w-[58%] shrink-0 snap-start sm:w-auto">
                <figure>
                  <PhoneFrame shot={shot} cropped sizes="(min-width: 640px) 200px, 58vw" />
                  {shot.caption && <figcaption className="mt-3 text-center text-sm text-subtle">{shot.caption}</figcaption>}
                </figure>
              </li>
            ))}
          </ul>
        )
      ) : (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 sm:gap-8">
          {shots.map((shot, i) => (
            <li key={shot.src} className={shots.length % 2 === 1 && i === 0 ? 'sm:col-span-2' : ''}>
              <figure>
                <BrowserFrame
                  shot={shot}
                  url={gallery.url}
                  sizes={
                    shots.length % 2 === 1 && i === 0
                      ? '(min-width: 1152px) 1088px, calc(100vw - 2rem)'
                      : '(min-width: 1152px) 528px, (min-width: 640px) 46vw, calc(100vw - 2rem)'
                  }
                />
                {shot.caption && <figcaption className="mt-3 text-sm text-subtle">{shot.caption}</figcaption>}
              </figure>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

const CaseStudyPage: React.FC = () => {
  const { slug } = useParams();
  const index = CASE_STUDIES.findIndex((c) => c.slug === slug);
  if (index === -1) return <NotFoundPage />;
  const study = CASE_STUDIES[index];
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];
  const related = CASE_STUDIES.filter((c) => study.related?.includes(c.slug));
  const visual = hasWorkVisual(study);
  // A browser screenshot, an illustration or a row of five phones gets the full width under the title; one or two phones sit beside it.
  const phoneRow = study.hero?.frame === 'phone' && study.hero.shots.length >= 5;
  const wideVisual = visual && (study.hero?.frame !== 'phone' || phoneRow);

  return (
    <article>
      {/* The opening sits on the product's own colour. Projects without one keep the site's ground. */}
      <div className={study.band ? 'band' : undefined} style={{ '--band': study.band } as React.CSSProperties}>
      <div className={`wrap pt-10 sm:pt-14 ${study.band ? 'pb-12 sm:pb-16' : ''}`}>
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
        <div className={visual && !wideVisual ? 'lg:col-span-7' : 'lg:col-span-10'}>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
            <span>{study.kind}</span>
            <span aria-hidden="true" className="text-subtle">·</span>
            <span>{study.platforms}</span>
            {study.status && (
              <span className="ml-1 rounded-full border border-accent/40 px-2 py-0.5 text-xs font-medium text-accent-soft">
                {study.status}
              </span>
            )}
          </p>
          <h1 className="mt-4 text-balance text-5xl font-semibold leading-[0.95] tracking-[-0.045em] text-fg sm:text-6xl">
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
        {visual && (
          <WorkVisual
            study={study}
            priority
            className={
              wideVisual
                ? 'lg:col-span-12'
                : 'aspect-[16/10] sm:aspect-[4/3] lg:col-span-5'
            }
            sizes={
              study.illustration
                ? STUDY_PICTURE_SIZES
                : wideVisual && !phoneRow
                  ? '(min-width: 1152px) 1040px, calc(100vw - 4rem)'
                  : undefined
            }
          />
        )}
      </header>
      </div>
      </div>

      <div className="wrap pb-16">

      <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
        <aside className="lg:col-span-4">
          <div className="space-y-8 border-t border-line pt-8 lg:sticky lg:top-28">
            {study.stack.map((group) => (
              <div key={group.label}>
                <h2 className="font-semibold text-fg">{group.label}</h2>
                {group.note && <p className="mt-2 text-sm text-subtle">{group.note}</p>}
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md bg-fg/[0.04] px-2.5 py-1 text-sm text-fg ring-1 ring-inset ring-line"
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
            <p className="text-lg leading-relaxed text-muted">{study.problem}</p>
          </Block>
          <Block title="My role">
            <p className="text-lg leading-relaxed text-muted">{study.role}</p>
          </Block>
          {study.built.length > 0 && (
          <Block title="What I built">
            <ul className="space-y-3 has-[ul]:space-y-7">
              {study.built.map((item) => {
                const { text, items } = typeof item === 'string' ? { text: item, items: [] } : item;
                return (
                  <li key={text} className="flex gap-3 leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <div>
                      <span className={items.length > 0 ? 'font-medium text-fg' : undefined}>{text}</span>
                      {items.length > 0 && (
                        <ul className="mt-2 list-disc space-y-2 pl-5 marker:text-subtle">
                          {items.map((sub) => (
                            <li key={sub}>{sub}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
            {study.steps && (
              <>
                <h3 className="mt-10 text-xl font-semibold text-fg">{study.steps.title}</h3>
                <ol className="mt-5 space-y-4">
                  {study.steps.items.map((step, i) => (
                    <li key={step} className="flex gap-4 leading-relaxed text-muted">
                      <span aria-hidden="true" className="w-5 shrink-0 font-semibold tabular-nums text-accent-soft">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </>
            )}
            {related.length > 0 && (
              <>
                <h3 className="mt-10 text-xl font-semibold text-fg">Connected case studies</h3>
                <ul className="mt-3">
                  {related.map((c) => (
                    <li key={c.slug}>
                      <Link
                        to={`/work/${c.slug}`}
                        className="inline-flex min-h-11 items-center font-semibold text-accent-soft underline-offset-4 hover:underline"
                      >
                        {c.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Block>
          )}
          <Block title="Outcome">
            <p className="text-lg leading-relaxed text-muted">{study.outcome}</p>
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
        </div>
      </div>

      {study.galleries && study.galleries.length > 0 && (
        <div className="mt-16 space-y-14">
          {study.galleries.map((g) => (
            <GallerySection key={g.label} gallery={g} />
          ))}
        </div>
      )}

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
      </div>
    </article>
  );
};

export default CaseStudyPage;
