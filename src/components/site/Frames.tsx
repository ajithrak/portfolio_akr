import React from 'react';
import type { Shot } from '../../data/site';

interface FrameProps {
  shot: Shot;
  /** Eager, high-priority load: only for the one image that is the page's LCP. */
  priority?: boolean;
  sizes?: string;
  className?: string;
}

const imgLoad = (priority: boolean) =>
  priority ? ({ loading: 'eager', fetchPriority: 'high' } as const) : ({ loading: 'lazy' } as const);

/**
 * A phone bezel around one real app screenshot.
 * `cropped` fills a fixed 9:19 screen from the top (for rows of phones that must line up);
 * otherwise the screenshot keeps its own proportions.
 */
export const PhoneFrame: React.FC<FrameProps & { cropped?: boolean; open?: boolean }> = ({
  shot,
  priority = false,
  sizes = '240px',
  className = '',
  cropped = false,
  open = false,
}) => (
  <div
    className={`device overflow-hidden border-[4px] border-zinc-800 bg-zinc-950 shadow-2xl light:border-zinc-700 ${
      open ? 'rounded-t-[1.25rem] border-b-0' : 'rounded-[1.25rem]'
    } ${className}`}
  >
    <div className="device-bar flex h-3 items-center justify-center bg-zinc-900" aria-hidden="true">
      <span className="h-1 w-8 rounded-full bg-zinc-700" />
    </div>
    <img
      src={shot.src}
      srcSet={shot.small ? `${shot.small} 300w, ${shot.src} ${shot.width}w` : undefined}
      sizes={shot.small ? sizes : undefined}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      decoding="async"
      {...imgLoad(priority)}
      className={`block w-full ${cropped ? 'aspect-[9/19] object-cover object-top' : 'h-auto'}`}
    />
  </div>
);

/** A minimal browser window around one real website screenshot, with the real domain in the address bar. */
export const BrowserFrame: React.FC<FrameProps & { url?: string }> = ({
  shot,
  url,
  priority = false,
  sizes = '(min-width: 1024px) 640px, 100vw',
  className = '',
}) => (
  <div
    className={`device overflow-hidden rounded-xl bg-zinc-950 shadow-2xl ring-1 ring-zinc-800 light:bg-white light:ring-zinc-300 ${className}`}
  >
    <div
      className="device-bar flex h-7 items-center gap-1.5 border-b border-zinc-800 bg-zinc-900 px-3 light:border-zinc-200 light:bg-zinc-100"
      aria-hidden="true"
    >
      <span className="h-2 w-2 rounded-full bg-zinc-600 light:bg-zinc-300" />
      <span className="h-2 w-2 rounded-full bg-zinc-600 light:bg-zinc-300" />
      <span className="h-2 w-2 rounded-full bg-zinc-600 light:bg-zinc-300" />
      {url && (
        <span className="mx-auto truncate rounded-md bg-zinc-800 px-3 py-0.5 text-[11px] text-zinc-400 light:bg-white light:text-zinc-500">
          {url}
        </span>
      )}
    </div>
    <img
      src={shot.src}
      srcSet={shot.small ? `${shot.small} 640w, ${shot.src} ${shot.width}w` : undefined}
      sizes={shot.small ? sizes : undefined}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      decoding="async"
      {...imgLoad(priority)}
      className="block h-auto w-full"
    />
  </div>
);
