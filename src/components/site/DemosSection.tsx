import React from 'react';
import { Link } from 'react-router-dom';
import { TEMPLATES_DATA } from '../../data/templatesData';
import { FEATURED_DEMO_SLUGS } from '../../data/site';
import { Reveal, SectionLabel } from './Reveal';

const featured = FEATURED_DEMO_SLUGS.map((slug) => TEMPLATES_DATA.find((t) => t.slug === slug)!).filter(Boolean);
const more = TEMPLATES_DATA.filter((t) => !(FEATURED_DEMO_SLUGS as readonly string[]).includes(t.slug));

export const DemoLabel: React.FC = () => (
  <span className="inline-flex self-start items-center rounded-full bg-amber-300/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200 ring-1 ring-inset ring-amber-300/25">
    Demo project, not client work
  </span>
);

export const DemosSection: React.FC = () => (
  <section id="demos" aria-labelledby="demos-title" className="border-t border-line bg-ink-raised/40">
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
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

      <ul className="mt-12 grid gap-6 sm:grid-cols-2">
        {featured.map((demo, i) => (
          <Reveal as="li" key={demo.slug} delay={(i % 2) * 0.05}>
            <Link
              to={demo.href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl bg-ink ring-1 ring-inset ring-line transition-colors hover:ring-accent/40"
            >
              <div className="relative aspect-video overflow-hidden border-b border-line bg-ink-high">
                <img
                  src={`/demos/${demo.slug}.webp`}
                  alt={`${demo.name} demo: ${demo.title.toLowerCase()} template screen`}
                  width={960}
                  height={540}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <DemoLabel />
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-fg">
                  {demo.name} <span className="font-normal text-muted">· {demo.title}</span>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{demo.description}</p>
                <span className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-soft">
                  Open demo <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">→</span>
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-12 border-t border-line pt-8">
        <h3 className="text-sm font-semibold text-fg">More demos</h3>
        <p className="mt-1 text-sm text-muted">Also demo projects, not client work.</p>
        <ul className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {more.map((demo) => (
            <li key={demo.slug}>
              <Link
                to={demo.href}
                className="flex min-h-11 items-center justify-between gap-3 border-b border-line text-sm text-muted transition-colors hover:text-fg"
              >
                <span>
                  <span className="text-fg">{demo.name}</span> · {demo.title}
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);
