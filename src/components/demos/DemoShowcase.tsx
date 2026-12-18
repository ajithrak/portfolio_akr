import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

export interface DemoPageDef {
  key: string;
  label: string;
  render: (navigate: (key: string) => void) => React.ReactNode;
}

interface DemoShowcaseProps {
  eyebrow: string;
  title: string;
  description: string;
  backHref: string;
  backLabel: string;
  pages: DemoPageDef[];
  activeTabClassName: string;
  idleTabClassName: string;
  frameChromeClassName: string;
}

export const DemoShowcase: React.FC<DemoShowcaseProps> = ({
  eyebrow,
  title,
  description,
  backHref,
  backLabel,
  pages,
  activeTabClassName,
  idleTabClassName,
  frameChromeClassName,
}) => {
  const [searchParams] = useSearchParams();
  const requestedKey = searchParams.get('page');
  const [activeKey, setActiveKey] = useState(
    requestedKey && pages.some((p) => p.key === requestedKey) ? requestedKey : pages[0].key
  );
  const activePage = pages.find((p) => p.key === activeKey) ?? pages[0];

  // Bare rendering of just the mock app screen, e.g. for capturing clean product screenshots.
  if (searchParams.get('embed') === '1') {
    return <>{activePage.render(setActiveKey)}</>;
  }

  return (
    <section className="py-12 sm:py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div>
        <Link
          to={backHref}
          className="mb-6 flex w-fit min-h-11 items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-fg"
        >
          <span aria-hidden="true">←</span> {backLabel}
        </Link>

        <p className="mb-4 flex w-fit items-center gap-2 rounded-full bg-amber-300/10 px-3 py-1 text-xs font-semibold text-amber-200 ring-1 ring-inset ring-amber-300/25 light:bg-amber-100 light:text-amber-900 light:ring-amber-700/25">
          {eyebrow}
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold text-fg tracking-[-0.025em] mb-3">
          {title}
        </h1>
        <p className="text-lg text-muted mb-8 leading-relaxed max-w-2xl">{description}</p>

        {pages.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {pages.map((page) => (
              <button
                key={page.key}
                onClick={() => setActiveKey(page.key)}
                className={`${page.key === activeKey ? activeTabClassName : idleTabClassName} min-h-11`}
              >
                {page.label}
              </button>
            ))}
          </div>
        )}

        <div className="rounded-2xl overflow-hidden ring-1 ring-line-strong shadow-2xl">
          <div className={`h-9 flex items-center gap-1.5 px-4 ${frameChromeClassName}`}>
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
          </div>
          <div className="max-h-[720px] overflow-y-auto">{activePage.render(setActiveKey)}</div>
        </div>
      </div>
    </section>
  );
};
