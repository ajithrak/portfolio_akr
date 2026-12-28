import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { Shot } from '../../data/site';
import { BrowserFrame, PhoneFrame } from './Frames';

const Arrow: React.FC<{ to: 'back' | 'on'; label: string; disabled: boolean; onClick: () => void }> = ({ to, label, disabled, onClick }) => (
  <button
    type="button"
    aria-label={label}
    // aria-disabled, not disabled, so keyboard focus isn't lost at either end.
    aria-disabled={disabled}
    onClick={() => !disabled && onClick()}
    className="grid h-11 w-11 place-items-center rounded-md border border-accent bg-accent/10 text-accent-soft transition-colors hover:bg-accent hover:text-on-accent aria-disabled:cursor-default aria-disabled:border-line-strong aria-disabled:bg-transparent aria-disabled:text-fg/30"
  >
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={to === 'back' ? 'm14 6-6 6 6 6' : 'm10 6 6 6-6 6'} />
    </svg>
  </button>
);

/**
 * Real screenshots of one project in a native scrolling row: swipe, trackpad, arrow keys
 * or the two buttons. It never moves by itself. `children` sits beside the buttons.
 */
export const ShotCarousel: React.FC<{
  title: string;
  frame: 'phone' | 'browser';
  url?: string;
  shots: Shot[];
  children: React.ReactNode;
}> = ({ title, frame, url, shots, children }) => {
  const row = useRef<HTMLUListElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = row.current;
    if (!el) return;
    const start = el.scrollLeft <= 4;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    setEnds((e) => (e.start === start && e.end === end ? e : { start, end }));
  }, []);

  useEffect(() => {
    if (!row.current) return;
    const observer = new ResizeObserver(update);
    observer.observe(row.current);
    return () => observer.disconnect();
  }, [update]);

  // One browser shot, or two phones, at a time.
  const move = (dir: 1 | -1) => {
    const el = row.current;
    const item = el?.children[0] as HTMLElement | undefined;
    const second = el?.children[1] as HTMLElement | undefined;
    if (!el || !item || !second) return;
    const step = (second.offsetLeft - item.offsetLeft) * (frame === 'phone' ? 2 : 1);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * step, behavior: still ? 'instant' : 'smooth' });
  };

  return (
    <>
      <ul
        ref={row}
        onScroll={update}
        tabIndex={0}
        aria-label={`${title} screens, scrollable`}
        className={`relative flex ${frame === 'phone' ? 'aspect-[4/3]' : 'aspect-[16/10]'} snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto overflow-y-hidden border-b border-line-strong px-5 pt-5 [scrollbar-width:none] sm:scroll-px-6 sm:gap-5 sm:px-6 sm:pt-6 [&::-webkit-scrollbar]:hidden`}
      >
        {shots.map((shot) => (
          <li key={shot.src} className={`shrink-0 snap-start ${frame === 'phone' ? 'w-[42%]' : 'w-full'}`}>
            {frame === 'phone' ? (
              <PhoneFrame shot={shot} cropped open sizes="(min-width: 640px) 190px, 38vw" />
            ) : (
              <BrowserFrame shot={shot} url={url} sizes="(min-width: 1024px) 430px, (min-width: 640px) 40vw, 82vw" />
            )}
          </li>
        ))}
      </ul>
      <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
        {children}
        {/* On phones the row is swiped, so the text gets the full width. */}
        <div className="hidden shrink-0 gap-2 sm:flex">
          <Arrow to="back" label={`Previous ${title} screens`} disabled={ends.start} onClick={() => move(-1)} />
          <Arrow to="on" label={`Next ${title} screens`} disabled={ends.end} onClick={() => move(1)} />
        </div>
      </div>
    </>
  );
};
