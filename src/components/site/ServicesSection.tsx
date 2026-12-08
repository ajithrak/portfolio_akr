import React from 'react';
import { FiMonitor, FiSmartphone, FiFigma, FiZap } from 'react-icons/fi';
import { SERVICES } from '../../data/site';
import { Reveal, SectionLabel } from './Reveal';

const ICONS = [FiMonitor, FiSmartphone, FiFigma, FiZap];

export const ServicesSection: React.FC = () => (
  <section id="services" aria-labelledby="services-title" className="border-t border-line">
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-28">
      <Reveal className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <SectionLabel index="01">Services</SectionLabel>
          <h2 id="services-title" className="mt-5 text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">
            What I can build for you
          </h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">
            You work with me directly, from the first call to launch. No hand-offs, no account managers.
          </p>
        </div>
      </Reveal>

      <ul className="grid gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line sm:grid-cols-2 lg:col-span-8">
        {SERVICES.map((service, i) => {
          const Icon = ICONS[i];
          return (
            <Reveal as="li" key={service.title} delay={i * 0.05} className="flex flex-col bg-ink p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                <span className="font-mono text-xs text-subtle">0{i + 1}</span>
              </div>
              <h3 className="mt-8 text-xl font-semibold tracking-tight text-fg">{service.title}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-muted">{service.description}</p>
              <p className="mt-6 font-mono text-xs text-subtle">{service.tags.join(' / ')}</p>
            </Reveal>
          );
        })}
      </ul>
    </div>
  </section>
);
