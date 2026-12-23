import React from 'react';
import { SERVICES } from '../../data/site';
import { PageVitals } from './PageVitals';

export const ServicesSection: React.FC = () => (
  <section id="services" aria-labelledby="services-title" className="border-t border-line bg-ink">
    <div className="mx-auto max-w-[80rem] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h2
        id="services-title"
        data-spec="text"
        data-gap=""
        className="max-w-4xl text-4xl font-semibold leading-none tracking-[-0.045em] text-fg sm:text-6xl"
      >
        You work with me, from the first call to launch.
      </h2>
      <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-8">
        <ul className="lg:col-span-7 lg:pr-12">
          {SERVICES.map((service) => (
            <li key={service.title} className="grid gap-1 border-t border-line-strong py-6 sm:grid-cols-[13rem_1fr] sm:gap-8">
              <h3 className="text-xl font-semibold tracking-[-0.02em] text-fg">{service.title}</h3>
              <p className="max-w-md leading-relaxed text-muted">{service.description}</p>
            </li>
          ))}
        </ul>
        <div className="lg:col-span-5">
          <PageVitals />
        </div>
      </div>
    </div>
  </section>
);
