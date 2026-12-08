import React from 'react';
import { FiMonitor, FiSmartphone, FiFigma, FiZap } from 'react-icons/fi';
import { SERVICES } from '../../data/site';
import { Reveal, SectionLabel } from './Reveal';

const ICONS = [FiMonitor, FiSmartphone, FiFigma, FiZap];

export const ServicesSection: React.FC = () => (
  <section id="services" aria-labelledby="services-title" className="border-t border-line">
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:py-20 sm:gap-12 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-28">
      <Reveal className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <SectionLabel>Services</SectionLabel>
          <h2 id="services-title" className="mt-5 text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">
            What I can build for you
          </h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">
            You work with me directly, from the first call to launch. No hand-offs, no account managers.
          </p>
        </div>
      </Reveal>

      {/* The grid cells keep a solid background; only their content fades in, so the
          hairline grid never shows as empty grey blocks. */}
      <ul className="grid gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line sm:grid-cols-2 lg:col-span-8">
        {SERVICES.map((service, i) => {
          const Icon = ICONS[i];
          return (
            <li key={service.title} className="bg-ink">
              <Reveal delay={i * 0.05} className="flex h-full flex-col p-6 sm:p-8">
                <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                <h3 className="mt-8 text-xl font-semibold tracking-tight text-fg">{service.title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-muted">{service.description}</p>
                <p className="mt-6 font-mono text-xs text-subtle">{service.tags.join(' / ')}</p>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);
