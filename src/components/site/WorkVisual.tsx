import React from 'react';
import type { CaseStudy } from '../../data/site';
import { BrowserFrame, PhoneFrame } from './Frames';

/** Phone widths by how many phones share the row. Static class names so Tailwind keeps them. */
const phoneWidth = (count: number) =>
  count >= 5 ? 'w-[30%] sm:w-[19%] max-w-[150px]' : count === 3 ? 'w-[30%] max-w-[170px]' : 'w-[42%] max-w-[190px]';

/** Vertical stagger for a row of 5: the middle phone sits highest. */
const STAGGER = ['translate-y-4 sm:translate-y-6', 'translate-y-2 sm:translate-y-3', '', 'translate-y-2 sm:translate-y-3', 'translate-y-4 sm:translate-y-6'];

/**
 * The visual on a work card and at the top of a case study: real screenshots in a phone
 * or browser frame. NDA projects have no `hero` and render nothing.
 */
export const WorkVisual: React.FC<{
  study: CaseStudy;
  className?: string;
  /** Case-study header: the first image is the LCP, so it loads eagerly. */
  priority?: boolean;
  sizes?: string;
}> = ({ study, className = '', priority = false, sizes }) => {
  const hero = study.hero;
  if (!hero?.shots.length) return null;
  const frame = `relative overflow-hidden rounded-2xl bg-ink-high ring-1 ring-inset ring-line ${className}`;

  if (hero.frame === 'browser') {
    return (
      <div className={`${frame} flex items-center justify-center p-4 sm:p-6`}>
        <BrowserFrame
          shot={hero.shots[0]}
          url={hero.url}
          priority={priority}
          // Card width by breakpoint, minus the frame's padding.
          sizes={sizes ?? '(min-width: 1024px) 470px, (min-width: 640px) 44vw, calc(100vw - 4rem)'}
          className="w-full"
        />
      </div>
    );
  }

  const shots = hero.shots;
  const row = shots.length >= 5;
  return (
    <div
      className={`${frame} flex justify-center px-4 sm:px-6 ${
        row ? 'items-center gap-2 py-5 sm:gap-3' : 'items-start gap-3 pt-5 sm:gap-4 sm:pt-6'
      }`}
    >
      {shots.map((shot, i) => (
        <PhoneFrame
          key={shot.src}
          shot={shot}
          cropped
          // Two large phones bleed off the bottom edge; a row of five is shorter, so it gets closed frames.
          open={!row}
          // Rendered widths: up to 150px in a row of five, up to 190px for two.
          sizes={row ? '(min-width: 640px) 150px, 30vw' : '(min-width: 640px) 190px, 42vw'}
          priority={priority && i === (row ? 2 : 0)}
          className={`${phoneWidth(shots.length)} shrink-0 ${row ? STAGGER[i] ?? '' : ''} ${
            row && (i === 0 || i === shots.length - 1) ? 'hidden sm:block' : ''
          }`}
        />
      ))}
    </div>
  );
};
