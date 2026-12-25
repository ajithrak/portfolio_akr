import React from 'react';
import { DemoShowcase, type DemoPageDef } from '../components/demos/DemoShowcase';
import { StyleoLandingPage } from '../components/demos/styleo/StyleoLandingPage';

const PAGES: DemoPageDef[] = [
  { key: 'home', label: 'Home', render: () => <StyleoLandingPage /> },
];

const DemoStyleoPage: React.FC = () => (
  <DemoShowcase
    eyebrow="Demo project, not client work"
    title="Styleo — Boutique Fashion Template"
    description="A ready-to-use boutique fashion landing page: hero, value props, featured collections, new arrivals, a promo banner, best sellers, and newsletter."
    backHref="/work#demos"
    backLabel="Back to demos"
    pages={PAGES}
    activeTabClassName="px-4 py-2 rounded-lg text-sm font-semibold bg-fuchsia-500 text-white"
    idleTabClassName="px-4 py-2 rounded-lg text-sm font-semibold bg-ink-raised text-muted ring-1 ring-inset ring-line hover:text-fg transition-colors"
    frameChromeClassName="bg-neutral-800"
  />
);

export default DemoStyleoPage;
