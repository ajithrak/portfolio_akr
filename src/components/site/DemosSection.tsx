import React from 'react';
import { Link } from 'react-router-dom';
import { TEMPLATES_DATA } from '../../data/templatesData';
import { FEATURED_DEMO_SLUGS } from '../../data/site';

const featured = FEATURED_DEMO_SLUGS.map((slug) => TEMPLATES_DATA.find((t) => t.slug === slug)!).filter(Boolean);

export const DemosSection: React.FC = () => (
  <section id="demos" aria-labelledby="demos-title" className="border-t border-line bg-ink-raised">
    <div className="mx-auto max-w-[80rem] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h2
          id="demos-title"
          data-spec="text"
          className="text-4xl font-semibold leading-none tracking-[-0.045em] text-fg sm:text-6xl lg:col-span-7"
        >
          Click through a working demo
        </h2>
        <p className="max-w-lg text-lg leading-relaxed text-muted lg:col-span-5">
          I built these four to show the kind of product I can make for you. They're demo projects, not client work,
          and the names and data in them are made up.
        </p>
      </div>
      <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-16">
        {featured.map((demo) => (
          <li key={demo.slug}>
            <Link to={demo.href} className="group block">
              <span data-spec="box" className="block overflow-hidden rounded-2xl ring-1 ring-line">
                <img
                  src={`/images/demos/${demo.slug}.webp`}
                  alt=""
                  width={1040}
                  height={650}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover object-top"
                />
              </span>
              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-fg underline-offset-4 group-hover:underline">
                Open {demo.name}
              </h3>
              <p className="mt-1 text-muted">{demo.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
