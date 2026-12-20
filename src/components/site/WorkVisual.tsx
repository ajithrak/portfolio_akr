import React from 'react';
import type { CaseStudy } from '../../data/site';

/**
 * Dual-phone mockup frame for real mobile case-study screenshots.
 * NDA/web-only projects (no screenshots and no placeholder) render nothing.
 */
export const WorkVisual: React.FC<{
  study: CaseStudy;
  className?: string;
  priority?: boolean;
}> = ({ study, className = '', priority = false }) => {
  const frame = `relative overflow-hidden rounded-2xl bg-ink-high ring-1 ring-inset ring-line ${className}`;

  if (study.screenshots?.length) {
    return (
      <div className={`${frame} flex items-start justify-center gap-3 px-4 pt-5 sm:gap-4 sm:px-6 sm:pt-6`}>
        {study.screenshots.slice(0, 2).map((shot, i) => (
          <div
            key={shot.src}
            className="w-[42%] max-w-[190px] overflow-hidden rounded-t-[1.25rem] border-[4px] border-b-0 border-zinc-800 bg-zinc-950 shadow-2xl light:border-zinc-700"
          >
            <div className="flex h-3 items-center justify-center bg-zinc-900" aria-hidden="true">
              <span className="h-1 w-8 rounded-full bg-zinc-700" />
            </div>
            <img
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              loading={priority && i === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className="block w-full aspect-[9/19] object-cover object-top"
            />
          </div>
        ))}
      </div>
    );
  }

  // TODO: Drop real CareMe Health screenshots into /public/images/work/careme/
  // and replace `placeholder: 'phone'` in src/data/site.ts with `screenshots`.
  if (study.placeholder === 'phone') {
    return (
      <div
        className={`${frame} flex items-start justify-center gap-3 px-4 pt-5 sm:gap-4 sm:px-6 sm:pt-6`}
        aria-hidden="true"
      >
        {[0, 1].map((i) => (
          <div
            key={i}
            className="w-[42%] max-w-[190px] overflow-hidden rounded-t-[1.25rem] border border-b-0 border-dashed border-line-strong bg-ink-raised/80"
          >
            <div className="flex h-3 items-center justify-center border-b border-line">
              <span className="h-1 w-8 rounded-full bg-fg/10" />
            </div>
            <div className="flex aspect-[9/19] flex-col gap-2.5 p-3">
              <span className="h-2.5 w-2/3 rounded bg-fg/10" />
              <span className="h-14 rounded-lg bg-accent/10 ring-1 ring-inset ring-accent/20" />
              <span className="h-2 w-full rounded bg-fg/10" />
              <span className="h-2 w-4/5 rounded bg-fg/10" />
              <div className="mt-auto grid grid-cols-3 gap-1.5">
                <span className="h-2 rounded bg-fg/10" />
                <span className="h-2 rounded bg-fg/10" />
                <span className="h-2 rounded bg-fg/10" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return null;
};
