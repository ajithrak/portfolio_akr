// Which layer of the site is showing: the shipped page, or the design underneath it.
// Kept on <html data-view> so CSS does all the work; not remembered between visits,
// so nobody lands on the design view by accident.
import { flushSync } from 'react-dom';

export type View = 'shipped' | 'design';

export const VIEW_EVENT = 'viewchange';

export const currentView = (): View =>
  document.documentElement.getAttribute('data-view') === 'design' ? 'design' : 'shipped';

const apply = (view: View) => {
  if (view === 'design') document.documentElement.setAttribute('data-view', 'design');
  else document.documentElement.removeAttribute('data-view');
  // Synchronous, so a view transition captures the finished state.
  flushSync(() => window.dispatchEvent(new Event(VIEW_EVENT)));
};

/** Switch layers, wiping across when the browser and the visitor's motion setting allow it. */
export const chooseView = (view: View) => {
  if (view === currentView()) return;
  const root = document.documentElement;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still || typeof document.startViewTransition !== 'function') {
    apply(view);
    return;
  }
  // Pinned sections change height between layers, so keep the visitor on the same section.
  root.setAttribute('data-wipe', view);
  const anchor = [...document.querySelectorAll<HTMLElement>('main section, main article')]
    .filter((el) => el.getBoundingClientRect().top <= window.innerHeight / 2)
    .pop();
  const before = anchor?.getBoundingClientRect().top ?? 0;
  const transition = document.startViewTransition(() => {
    apply(view);
    if (anchor) window.scrollBy({ top: anchor.getBoundingClientRect().top - before, behavior: 'instant' });
  });
  transition.finished.finally(() => root.removeAttribute('data-wipe'));
};
