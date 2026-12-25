import React from 'react';
import { DemoShowcase, type DemoPageDef } from '../components/demos/DemoShowcase';
import { GilmoreLandingPage } from '../components/demos/gilmore/GilmoreLandingPage';

const PAGES: DemoPageDef[] = [
  { key: 'home', label: 'Home', render: () => <GilmoreLandingPage /> },
];

const DemoGilmorePage: React.FC = () => (
  <DemoShowcase
    eyebrow="Demo project, not client work"
    title="Gilmore Marketing — Agency Template"
    description="A ready-to-use marketing agency landing page: hero, about, services, case studies, team, testimonials, a quote-request form, blog, and a contact map."
    backHref="/work#demos"
    backLabel="Back to demos"
    pages={PAGES}
    activeTabClassName="px-4 py-2 rounded-lg text-sm font-semibold bg-purple-600 text-white"
    idleTabClassName="px-4 py-2 rounded-lg text-sm font-semibold bg-ink-raised text-muted ring-1 ring-inset ring-line hover:text-fg transition-colors"
    frameChromeClassName="bg-neutral-800"
  />
);

export default DemoGilmorePage;
