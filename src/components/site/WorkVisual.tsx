import React from 'react';
import type { CaseStudy } from '../../data/site';
import { BoltMark } from './Logo';

/**
 * Visual for a case study. Rules: real screenshots only (supplied by Ajith),
 * never generated app screens. Projects without screenshots get a typographic
 * panel; the parts marketplace gets an abstract graphic by design.
 */
export const WorkVisual: React.FC<{ study: CaseStudy; className?: string; priority?: boolean }> = ({
  study,
  className = '',
  priority = false,
}) => {
  const frame = `relative overflow-hidden rounded-2xl bg-ink-high ring-1 ring-inset ring-line ${className}`;

  if (study.screenshots?.length) {
    return (
      <div className={`${frame} flex items-end justify-center gap-4 px-6 pt-8`}>
        {study.screenshots.slice(0, 2).map((shot, i) => (
          <img
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            loading={priority && i === 0 ? 'eager' : 'lazy'}
            decoding="async"
            className="w-[42%] max-w-[220px] rounded-t-[1.25rem] ring-1 ring-line-strong"
          />
        ))}
      </div>
    );
  }

  if (study.visual === 'catalog') return <CatalogGraphic className={frame} />;

  return (
    <div className={`${frame} flex flex-col justify-between p-6 sm:p-8`} aria-hidden="true">
      <div
        className="pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgb(255 255 255 / 0.12) 1px, transparent 0)',
          backgroundSize: '18px 18px',
        }}
      />
      <span className="relative font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">{study.kind}</span>
      <div className="relative">
        <p className="text-3xl font-semibold tracking-[-0.03em] text-fg sm:text-4xl">{study.title}</p>
        <p className="mt-3 flex flex-wrap gap-2">
          {study.platforms.split(/,| and /).map((p) => p.trim()).filter(Boolean).map((p) => (
            <span key={p} className="rounded-full bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-muted ring-1 ring-inset ring-line">
              {p}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
};

/** Abstract "catalog + filter" graphic: a grid of parts with a filtered subset highlighted. */
const CatalogGraphic: React.FC<{ className: string }> = ({ className }) => {
  const cols = 9;
  const rows = 5;
  const lit = new Set([3, 11, 12, 20, 21, 22, 30, 39]);
  return (
    <div className={`${className} p-6 sm:p-8`} aria-hidden="true">
      <div className="flex items-center gap-2">
        <div className="flex h-8 flex-1 items-center gap-2 rounded-lg bg-white/[0.04] px-3 ring-1 ring-inset ring-line">
          <span className="h-3 w-3 rounded-full ring-2 ring-subtle/70" />
          <span className="h-1.5 w-24 rounded-full bg-white/15" />
        </div>
        <span className="flex h-8 items-center gap-1.5 rounded-lg bg-accent/15 px-3 text-accent ring-1 ring-inset ring-accent/30">
          <BoltMark className="h-3.5 w-3.5" />
          <span className="h-1.5 w-8 rounded-full bg-accent/60" />
        </span>
      </div>
      <div className="mt-5 grid gap-2" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {Array.from({ length: cols * rows }, (_, i) => (
          <span
            key={i}
            className={`aspect-square rounded-md ${
              lit.has(i) ? 'bg-accent/70 shadow-[0_0_18px_-2px_rgb(124_111_247/0.7)]' : 'bg-white/[0.05] ring-1 ring-inset ring-line'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
