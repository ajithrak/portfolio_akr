import React from 'react';
import { DemoShowcase, type DemoPageDef } from '../components/demos/DemoShowcase';
import { CleaningLandingPage } from '../components/demos/cleaning/CleaningLandingPage';

const PAGES: DemoPageDef[] = [
  { key: 'home', label: 'Home', render: () => <CleaningLandingPage /> },
];

const DemoCleaningPage: React.FC = () => (
  <DemoShowcase
    eyebrow="Demo project, not client work"
    title="PureShine Cleaning — Local Services Template"
    description="A ready-to-use local services landing page: hero, service pricing cards, about with an inline booking form, a 4-step process, a cost calculator, testimonials, and a blog."
    backHref="/work#demos"
    backLabel="Back to demos"
    pages={PAGES}
    activeTabClassName="px-4 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white"
    idleTabClassName="px-4 py-2 rounded-lg text-sm font-semibold bg-ink-raised text-muted ring-1 ring-inset ring-line hover:text-fg transition-colors"
    frameChromeClassName="bg-slate-800"
  />
);

export default DemoCleaningPage;
