import React, { useSyncExternalStore } from 'react';
import { VIEW_EVENT, chooseView, currentView, type View } from '../../lib/view';
import { Specs } from './Specs';

const subscribe = (onChange: () => void) => {
  window.addEventListener(VIEW_EVENT, onChange);
  return () => window.removeEventListener(VIEW_EVENT, onChange);
};

const useView = (): View => useSyncExternalStore(subscribe, currentView, () => 'shipped');

const OPTIONS: { view: View; label: string }[] = [
  { view: 'design', label: 'Design' },
  { view: 'shipped', label: 'Shipped' },
];

/** Shows the whole site as the finished page or as the measured design underneath it. */
export const ViewSwitch: React.FC<{ className?: string }> = ({ className = '' }) => {
  const view = useView();
  return (
    <div role="group" aria-label="Site layer" className={`inline-flex rounded-md p-0.5 ring-1 ring-inset ring-accent ${className}`}>
      {OPTIONS.map((o) => (
        <button
          key={o.view}
          type="button"
          aria-pressed={view === o.view}
          onClick={() => chooseView(o.view)}
          className={`min-h-10 rounded-[4px] px-3 text-sm font-medium transition-colors md:min-h-8 ${
            view === o.view ? 'bg-accent text-on-accent' : 'text-muted hover:text-accent'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
};

/** Measurements over the page while the switch is on "Design". `page` remeasures after navigation. */
export const PageSpecs: React.FC<{ page: string }> = ({ page }) => (useView() === 'design' ? <Specs key={page} /> : null);
