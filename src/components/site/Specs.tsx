import React, { useEffect, useRef, useState } from 'react';

/**
 * Draws measurements over every [data-spec] element inside its positioned parent.
 * Nothing is typed in by hand: sizes, type settings and gaps are read from the
 * rendered page, so they're right at any window size.
 *
 *   data-spec="text"  font family, weight, size / line height
 *   data-spec="box"   width × height
 *   data-gap          also measures the space down to the next element
 */
interface Spec {
  kind: 'text' | 'box' | 'gap';
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}

const px = (n: number) => String(Math.round(n));

const measure = (root: HTMLElement): Spec[] => {
  const origin = root.getBoundingClientRect();
  const specs: Spec[] = [];
  root.querySelectorAll<HTMLElement>('[data-spec]').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const at = { x: r.left - origin.left, y: r.top - origin.top, w: r.width, h: r.height };
    if (el.dataset.spec === 'text') {
      const s = getComputedStyle(el);
      const family = s.fontFamily.split(',')[0].replace(/"/g, '');
      specs.push({
        ...at,
        kind: 'text',
        label: `${family} ${s.fontWeight}, ${px(parseFloat(s.fontSize))}/${px(parseFloat(s.lineHeight))}`,
      });
    } else {
      specs.push({ ...at, kind: 'box', label: `${px(r.width)} × ${px(r.height)}` });
    }
    const next = el.hasAttribute('data-gap') ? el.nextElementSibling?.getBoundingClientRect() : undefined;
    if (next && next.top - r.bottom >= 16) {
      specs.push({ kind: 'gap', x: at.x + 8, y: at.y + at.h, w: 40, h: next.top - r.bottom, label: px(next.top - r.bottom) });
    }
  });
  return specs;
};

export const Specs: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [specs, setSpecs] = useState<Spec[]>([]);

  useEffect(() => {
    const root = ref.current?.parentElement;
    if (!root) return;
    const update = () => setSpecs(measure(root));
    const observer = new ResizeObserver(update);
    observer.observe(root);
    // Web font swap changes line widths without always changing the root's size.
    document.fonts?.ready.then(update);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0">
      {specs.map((s, i) => (
        <div key={i} className="spec" data-kind={s.kind} style={{ left: s.x, top: s.y, width: s.w, height: s.h }}>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
};
