import React, { useEffect, useState } from 'react';

interface Vitals {
  /** Largest Contentful Paint, seconds. */
  lcp?: number;
  /** Cumulative Layout Shift: the worst burst of shifts, as Google defines it. */
  cls?: number;
  /** Kilobytes sent over the network for this visit so far, or undefined if served from cache. */
  kb?: number;
  /** The tab was in the background while loading, so browsers record no paint time. */
  hidden?: boolean;
}

/** Google's "good" limits for Core Web Vitals: https://web.dev/articles/vitals */
const GOOD_LCP = 2.5;
const GOOD_CLS = 0.1;
/** Below this the page came from the browser's cache, so the figure would mislead. */
const CACHED = 100 * 1024;

const useVitals = (): Vitals => {
  const [vitals, setVitals] = useState<Vitals>({});

  useEffect(() => {
    if (!('PerformanceObserver' in window)) return;
    const types = PerformanceObserver.supportedEntryTypes ?? [];
    const observers: PerformanceObserver[] = [];
    const watch = (type: string, read: (entries: PerformanceEntry[]) => void) => {
      if (!types.includes(type)) return;
      const o = new PerformanceObserver((list) => read(list.getEntries()));
      o.observe({ type, buffered: true });
      observers.push(o);
    };

    const wasHidden =
      document.visibilityState === 'hidden' || performance.getEntriesByType('visibility-state')[0]?.name === 'hidden';
    if (wasHidden) queueMicrotask(() => setVitals((v) => ({ ...v, hidden: true })));

    watch('largest-contentful-paint', (entries) => {
      const last = entries.at(-1);
      if (last) setVitals((v) => ({ ...v, lcp: last.startTime / 1000 }));
    });

    if (types.includes('layout-shift')) {
      let cls = 0;
      let burst = 0;
      let first = 0;
      let last = 0;
      queueMicrotask(() => setVitals((v) => ({ ...v, cls: v.cls ?? 0 })));
      watch('layout-shift', (entries) => {
        for (const e of entries as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) {
          if (e.hadRecentInput) continue;
          // A burst ends after a 1 s pause or 5 s in total: https://web.dev/articles/cls
          if (burst && e.startTime - last < 1000 && e.startTime - first < 5000) burst += e.value;
          else {
            burst = e.value;
            first = e.startTime;
          }
          last = e.startTime;
          cls = Math.max(cls, burst);
        }
        setVitals((v) => ({ ...v, cls }));
      });
    }

    let bytes = 0;
    const add = (entries: PerformanceEntry[]) => {
      for (const e of entries as PerformanceResourceTiming[]) bytes += e.transferSize || 0;
      setVitals((v) => ({ ...v, kb: bytes >= CACHED ? bytes / 1024 : undefined }));
    };
    watch('navigation', add);
    watch('resource', add);

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return vitals;
};

const Row: React.FC<{ name: string; value?: string; note: string; share?: number; missing?: string }> = ({
  name,
  value,
  note,
  share,
  missing = "Your browser doesn't report this one.",
}) => (
  <div className="border-t border-line-strong py-5">
    <dt className="flex items-baseline justify-between gap-4">
      <span className="font-medium text-fg">{name}</span>
      <span className="text-4xl font-semibold tabular-nums tracking-[-0.04em] text-fg">{value ?? '–'}</span>
    </dt>
    <dd className="mt-3">
      {share !== undefined && (
        <span aria-hidden="true" className="mb-3 block h-1.5 bg-line">
          <span className="block h-full bg-accent" style={{ width: `${Math.min(100, Math.max(1, share * 100))}%` }} />
        </span>
      )}
      <span className="text-sm text-muted">{value ? note : missing}</span>
    </dd>
  </div>
);

/** This page's own speed, measured in the visitor's browser. Nothing is sent anywhere. */
export const PageVitals: React.FC = () => {
  const { lcp, cls, kb, hidden } = useVitals();
  return (
    <section aria-labelledby="vitals-title">
      <h3 id="vitals-title" data-spec="text" className="text-2xl font-semibold tracking-[-0.03em] text-fg">
        This page, on your device
      </h3>
      <p className="mb-6 mt-2 text-muted">Measured by your browser on this visit. Nothing is sent to me.</p>
      <dl className="border-b border-line-strong">
        <Row
          name="Main content painted"
          value={lcp === undefined ? undefined : `${lcp.toFixed(2)} s`}
          share={lcp === undefined ? 0 : lcp / GOOD_LCP}
          note="Google calls 2.5 s or less good. A full bar is 2.5 s."
          missing={hidden ? 'This page loaded in a background tab, so there was nothing to time. Refresh to see it.' : undefined}
        />
        <Row
          name="Layout shift"
          value={cls === undefined ? undefined : cls.toFixed(3)}
          share={cls === undefined ? 0 : cls / GOOD_CLS}
          note="Google calls 0.1 or less good. A full bar is 0.1."
        />
        {kb !== undefined && (
          <Row name="Downloaded so far" value={`${Math.round(kb).toLocaleString('en')} KB`} note="Grows as you scroll: images load when you reach them." />
        )}
      </dl>
    </section>
  );
};
