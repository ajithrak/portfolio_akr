import React from 'react';

/** Lightning-bolt mark used in the header, favicon and share image. */
export const BoltMark: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
    <path fill="currentColor" d="M13.2 2.2 4.6 13.1c-.4.5 0 1.2.6 1.2h5.6l-1.4 7.1c-.1.7.8 1.1 1.2.5l8.6-10.9c.4-.5 0-1.2-.6-1.2h-5.6l1.4-7.1c.1-.7-.8-1.1-1.2-.5Z" />
  </svg>
);

export const Wordmark: React.FC = () => (
  <span className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-tight text-fg">
    <span className="grid h-7 w-7 place-items-center rounded-md bg-accent/15 text-accent ring-1 ring-inset ring-accent/30">
      <BoltMark className="h-4 w-4" />
    </span>
    <span>
      frontend<span className="text-accent">.</span>layer
    </span>
  </span>
);
