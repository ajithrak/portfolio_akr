import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import '@fontsource-variable/inter';
import './badgeHero.css';
import { BADGE } from './badgeData';
import { StaticBadge } from './StaticBadge';
import { afterLoadAndIdle, useCan3D } from './useCan3D';

const BadgeScene = lazy(() => import('./BadgeScene'));

type Props = {
  /** Where "Start a project" goes. On the home page this is the contact section. */
  contactHref?: string;
};

export const BadgeHero: React.FC<Props> = ({ contactHref = '/#contact' }) => {
  const can3D = useCan3D();
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [start3D, setStart3D] = useState(false);
  const [ready3D, setReady3D] = useState(false);

  // Download the 3D chunk only after load + idle, and only on capable devices.
  useEffect(() => {
    if (!can3D) return;
    let cancelled = false;
    afterLoadAndIdle().then(() => {
      if (!cancelled) setStart3D(true);
    });
    return () => {
      cancelled = true;
    };
  }, [can3D]);

  // Stop rendering and physics when the hero is off-screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const mount3D = can3D && start3D;
  const show3D = mount3D && ready3D;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="badge-hero-title"
      className="badge-hero relative isolate overflow-hidden bg-[#12111A] text-white"
    >
      <div ref={gridRef} className="relative mx-auto grid max-w-7xl px-4 sm:px-6 lg:min-h-[max(680px,min(100svh,960px))] lg:grid-cols-2 lg:px-8">
        {/* Copy column */}
        <div className="relative z-10 flex flex-col justify-end pb-16 pt-10 lg:pb-20 lg:pt-28">
          <ul aria-hidden="true" className="badge-hero__words mb-10 hidden text-white lg:block">
            {BADGE.roles.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>

          <div className="mb-10 flex justify-center lg:hidden">
            <StaticBadge variant="inline" />
          </div>

          <ul aria-hidden="true" className="badge-hero__words mb-8 text-[clamp(2.25rem,11vw,3.5rem)] lg:hidden">
            {BADGE.roles.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>

          <h1 id="badge-hero-title" className="max-w-[34ch] text-xl font-semibold leading-snug text-white sm:text-2xl">
            {BADGE.headline}
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#94A3B8]">{BADGE.facts}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={contactHref}
              className="rounded-lg bg-[#7C6FF7] px-5 py-3 font-semibold text-[#12111A] transition-colors hover:bg-[#9489F9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Start a project
            </a>
            <a
              href={BADGE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/15 px-5 py-3 font-semibold text-white transition-colors hover:border-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              DM “BUILD” on Instagram
            </a>
          </div>
        </div>

        {/* 3D layer spans the whole grid so the card can be dragged anywhere; events come from the grid. */}
        {mount3D && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-8 right-8 z-20 hidden transition-opacity duration-500 lg:block"
            style={{ opacity: show3D ? 1 : 0 }}
          >
            <Suspense fallback={null}>
              <BadgeScene
                eventSource={gridRef}
                offsetX={0.25}
                active={inView}
                onReady={() => setReady3D(true)}
              />
            </Suspense>
          </div>
        )}

        {/* Badge stage (desktop) */}
        <div className="relative hidden lg:block">
          <StaticBadge
            variant="stage"
            sway={!mount3D}
            className="transition-opacity duration-500"
            style={{ opacity: show3D ? 0 : 1, pointerEvents: show3D ? 'none' : undefined }}
          />
          <p
            aria-hidden="true"
            className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 text-sm text-[#94A3B8] transition-opacity duration-500"
            style={{ opacity: show3D ? 1 : 0 }}
          >
            Drag the badge
          </p>
        </div>
      </div>
    </section>
  );
};
