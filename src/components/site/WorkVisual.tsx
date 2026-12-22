import React from 'react';
import type { CaseStudy } from '../../data/site';
import { BrowserFrame, PhoneFrame } from './Frames';
import { imgLoad } from './imgLoad';

/** Phone widths by how many phones share the row. Static class names so Tailwind keeps them. */
const phoneWidth = (count: number) =>
  count >= 5 ? 'w-[30%] sm:w-[19%] max-w-[150px]' : count === 3 ? 'w-[31%] sm:w-[33%]' : 'w-[42%] max-w-[190px]';

/** Vertical stagger: the middle phone sits highest. */
const STAGGER_3 = ['translate-y-4 sm:translate-y-6', '', 'translate-y-4 sm:translate-y-6'];
const STAGGER = ['translate-y-4 sm:translate-y-6', 'translate-y-2 sm:translate-y-3', '', 'translate-y-2 sm:translate-y-3', 'translate-y-4 sm:translate-y-6'];

/**
 * The visual on a work card and at the top of a case study: real screenshots in a phone
 * or browser frame, or a labelled illustration for NDA work. A study with no `hero` renders nothing.
 */
export const WorkVisual: React.FC<{
  study: CaseStudy;
  className?: string;
  /** Case-study header: the first image is the LCP, so it loads eagerly. */
  priority?: boolean;
  sizes?: string;
  /** On a work card: honours `cardShots`. */
  card?: boolean;
}> = ({ study, className = '', priority = false, sizes, card = false }) => {
  const hero = study.hero;
  if (!hero?.shots.length) return null;
  const frame = `relative overflow-hidden rounded-2xl bg-ink-high ring-1 ring-inset ring-line ${className}`;

  if (hero.frame === 'illustration') {
    const shot = hero.shots[0];
    return (
      <div className={frame}>
        <img
          src={shot.src}
          srcSet={shot.small ? `${shot.small} 640w, ${shot.src} ${shot.width}w` : undefined}
          sizes={sizes ?? '(min-width: 1152px) 524px, (min-width: 640px) 46vw, calc(100vw - 2rem)'}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          decoding="async"
          {...imgLoad(priority)}
          className="block h-auto w-full"
        />
      </div>
    );
  }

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

  const shots = card ? hero.shots.slice(0, hero.cardShots) : hero.shots;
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
          // Two or three large phones bleed off the bottom edge; a row of five is shorter, so it gets closed frames.
          open={!row}
          // Rendered widths: up to 150px in a row of five, up to 190px for two.
          sizes={row ? '(min-width: 640px) 150px, 30vw' : '(min-width: 640px) 190px, 42vw'}
          priority={priority && i === (row ? 2 : 0)}
          className={`${phoneWidth(shots.length)} shrink-0 ${row ? STAGGER[i] ?? '' : shots.length === 3 ? STAGGER_3[i] : ''} ${
            row && (i === 0 || i === shots.length - 1) ? 'hidden sm:block' : ''
          }`}
        />
      ))}
    </div>
  );
};
