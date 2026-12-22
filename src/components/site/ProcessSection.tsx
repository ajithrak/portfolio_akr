import React, { useEffect, useRef, useState } from 'react';
import { LuCode, LuFileText, LuPenTool, LuRocket } from 'react-icons/lu';
import { PROCESS } from '../../data/site';
import { Reveal, SectionLabel } from './Reveal';

/** Icons in the order of PROCESS. */
const STEP_ICONS = [LuFileText, LuPenTool, LuCode, LuRocket];

/**
 * Whether the connecting line is drawn. It starts drawn, so the server HTML, visitors without
 * JavaScript and those who prefer reduced motion all see it in full. Otherwise it empties while
 * the steps are still below the fold, then fills once when they scroll into view.
 */
const useLineFill = (ref: React.RefObject<HTMLElement | null>) => {
  const [filled, setFilled] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFilled(true);
          observer.disconnect();
        } else if (entry.boundingClientRect.top > 0) {
          setFilled(false);
        }
      },
      { rootMargin: '0px 0px -25% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return filled;
};

export const ProcessSection: React.FC = () => {
  const listRef = useRef<HTMLOListElement>(null);
  const filled = useLineFill(listRef);

  return (
    <section id="process" aria-labelledby="process-title" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <Reveal className="max-w-2xl">
          <SectionLabel>How I work</SectionLabel>
          <h2 id="process-title" className="mt-5 text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">
            Four steps, no surprises
          </h2>
        </Reveal>

        {/* Vertical on mobile, horizontal from md. Each step but the last draws its own piece of
            the line, from the centre of its node to the next one (half a node plus the gap). */}
        <ol ref={listRef} className="mt-10 grid gap-10 md:grid-cols-4 md:gap-6">
          {PROCESS.map((step, i) => {
            const Icon = STEP_ICONS[i];
            return (
              <li
                key={step.title}
                tabIndex={0}
                aria-labelledby={`step-${i}-title`}
                aria-describedby={`step-${i}-text`}
                className="group relative pl-16 md:pl-0"
              >
                {i < PROCESS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-16 left-6 top-6 w-0.5 -translate-x-1/2 bg-line-strong md:-right-12 md:bottom-auto md:h-0.5 md:w-auto md:translate-x-0 md:-translate-y-1/2"
                  >
                    <span
                      style={{ transitionDelay: filled ? `${i * 0.45}s` : '0s' }}
                      className={`block h-full w-full origin-top bg-accent duration-500 ease-linear motion-safe:transition-transform md:origin-left ${
                        filled ? 'scale-100' : 'scale-y-0 md:scale-x-0 md:scale-y-100'
                      }`}
                    />
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 z-10 grid h-12 w-12 place-items-center rounded-full bg-ink text-accent-soft ring-2 ring-accent transition-colors group-hover:bg-accent group-hover:text-on-accent group-focus-visible:bg-accent group-focus-visible:text-on-accent md:relative"
                >
                  <Icon className="h-5 w-5" />
                  <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-accent text-[11px] font-bold text-on-accent ring-2 ring-ink">
                    {i + 1}
                  </span>
                </span>
                <h3
                  id={`step-${i}-title`}
                  className="text-xl font-semibold tracking-tight text-fg transition-colors group-hover:text-accent-soft group-focus-visible:text-accent-soft md:mt-5"
                >
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <div id={`step-${i}-text`}>
                  <p className="mt-2 max-w-xs leading-relaxed text-muted">{step.description}</p>
                  <p className="mt-4 inline-block rounded-lg bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent-soft ring-1 ring-inset ring-accent/25 transition-shadow group-hover:ring-accent group-focus-visible:ring-accent">
                    <span className="sr-only">You get: </span>
                    {step.gets}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
