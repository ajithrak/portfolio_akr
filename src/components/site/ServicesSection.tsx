import React from 'react';
import { FIXED_PRICE_JOBS, SERVICES } from '../../data/site';
import { BookCallButton } from './Button';
import { Reveal, SectionLabel } from './Reveal';

const SERVICE_SVGS = [
  '/images/services/web-apps.svg',
  '/images/services/mobile-apps.svg',
  '/images/services/figma-to-code.svg',
  '/images/services/performance-fixes.svg',
];

export const ServicesSection: React.FC = () => (
  <section id="services" aria-labelledby="services-title" className="border-t border-line">
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 sm:py-12 sm:gap-10 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-14">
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
        {SERVICES.map((service, i) => (
          <li key={service.title} className="bg-ink">
            <Reveal delay={i * 0.05} className="flex h-full flex-col p-6 sm:p-8">
              <div className="grid h-14 w-14 place-items-center rounded-xl bg-accent/[0.06] ring-1 ring-inset ring-accent/20">
                <img
                  src={SERVICE_SVGS[i]}
                  alt=""
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="h-10 w-10"
                />
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-fg">{service.title}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-muted">{service.description}</p>
              <p className="mt-6 font-mono text-xs text-subtle">{service.tags.join(' / ')}</p>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* Small fixed-price jobs. Prices are editable in FIXED_PRICE_JOBS (src/data/site.ts). */}
      <Reveal className="lg:col-span-8 lg:col-start-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h3 id="fixed-price-title" className="text-xl font-semibold tracking-tight text-fg">
            Small fixed-price jobs
          </h3>
          <span className="rounded-full px-2.5 py-0.5 font-mono text-[11px] text-muted ring-1 ring-inset ring-line-strong">
            React / Next.js only
          </span>
        </div>
        <ul aria-labelledby="fixed-price-title" className="mt-4 border-t border-line">
          {FIXED_PRICE_JOBS.map((job) => (
            <li
              key={job.title}
              className="grid gap-1 border-b border-line py-4 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6"
            >
              <div>
                <p className="font-medium text-fg">{job.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{job.description}</p>
              </div>
              <p className="text-sm text-muted sm:text-right">
                from <span className="text-lg font-semibold text-fg">{job.price}</span>
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted">Bigger or unclear scope? I'll quote a fixed price after a call.</p>
          <BookCallButton size="sm" />
        </div>
      </Reveal>
    </div>
  </section>
);
