import React from 'react';
import { DemoShowcase, type DemoPageDef } from '../components/demos/DemoShowcase';
import { FashionLandingPage } from '../components/demos/fashion/FashionLandingPage';

const PAGES: DemoPageDef[] = [
  { key: 'home', label: 'Home', render: () => <FashionLandingPage /> },
];

const DemoFashionPage: React.FC = () => (
  <DemoShowcase
    eyebrow="Demo project, not client work"
    title="Impeccify — Fashion Store Template"
    description="A ready-to-use fashion e-commerce landing page: hero, value props, brand story, shop-by-category, seasonal promo, best sellers, newsletter, and FAQ."
    backHref="/work#demos"
    backLabel="Back to demos"
    pages={PAGES}
    activeTabClassName="px-4 py-2 rounded-lg text-sm font-semibold bg-neutral-800 text-white"
    idleTabClassName="px-4 py-2 rounded-lg text-sm font-semibold bg-ink-raised text-muted ring-1 ring-inset ring-line hover:text-fg transition-colors"
    frameChromeClassName="bg-neutral-800"
  />
);

export default DemoFashionPage;
