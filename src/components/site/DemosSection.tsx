import React from 'react';
import { Link } from 'react-router-dom';
import { TEMPLATES_DATA } from '../../data/templatesData';
import { FEATURED_DEMO_SLUGS } from '../../data/site';
import { Reveal, SectionLabel } from './Reveal';

const featured = FEATURED_DEMO_SLUGS.map((slug) => TEMPLATES_DATA.find((t) => t.slug === slug)!).filter(Boolean);

export const DemoLabel: React.FC = () => (
  <span className="inline-flex self-start items-center rounded-full bg-amber-300/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200 ring-1 ring-inset ring-amber-300/25 light:bg-amber-100 light:text-amber-900 light:ring-amber-700/25">
    Demo project, not client work
  </span>
);

export const DemosSection: React.FC = () => (
  <section id="demos" aria-labelledby="demos-title" className="border-t border-line bg-ink-raised/40">
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <Reveal className="max-w-2xl">
        <SectionLabel>Demos</SectionLabel>
        <h2 id="demos-title" className="mt-5 text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">
          Click through a working demo
        </h2>
        <p className="mt-4 leading-relaxed text-muted">
          Templates I built to show the kind of product I can make for you. They're demo projects, not client work,
          and every screen is clickable.
        </p>
      </Reveal>

      {/* Phones get compact horizontal cards; the full card returns from sm up. */}
      <ul className="mt-8 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-6">
        {featured.map((demo, i) => (
          <Reveal as="li" key={demo.slug} delay={(i % 2) * 0.05}>
            <Link
              to={demo.href}
              className="group flex h-full overflow-hidden rounded-xl bg-ink ring-1 ring-inset ring-line transition-colors hover:ring-accent/40 sm:flex-col sm:rounded-2xl"
            >
              <div className="relative w-28 shrink-0 overflow-hidden border-r border-line bg-ink-high sm:aspect-[16/10] sm:w-auto sm:border-b sm:border-r-0">
                <img
                  src={`/images/demos/${demo.slug}.webp`}
                  alt={`${demo.name} demo: ${demo.title.toLowerCase()} template screen`}
                  width={1040}
                  height={650}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-center p-4 sm:justify-start sm:p-6">
                <DemoLabel />
                <h3 className="mt-2 text-base font-semibold tracking-tight text-fg sm:mt-4 sm:text-xl">
                  {demo.name} <span className="font-normal text-muted">· {demo.title}</span>
                </h3>
                <p className="mt-2 hidden flex-1 text-sm leading-relaxed text-muted sm:block">{demo.description}</p>
                <span className="mt-5 hidden min-h-11 items-center gap-2 text-sm font-semibold text-accent-soft sm:inline-flex">
                  Open demo <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">→</span>
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);
