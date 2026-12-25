import React from 'react';
import { DemoShowcase, type DemoPageDef } from '../components/demos/DemoShowcase';
import { VoltEdgeLandingPage } from '../components/demos/voltedge/VoltEdgeLandingPage';

const PAGES: DemoPageDef[] = [
  { key: 'home', label: 'Home', render: () => <VoltEdgeLandingPage /> },
];

const DemoVoltEdgePage: React.FC = () => (
  <DemoShowcase
    eyebrow="Demo project, not client work"
    title="VoltEdge — Electrical Services Template"
    description="A ready-to-use trades/services landing page: hero with a quick-contact form, stats, about, a services grid, an emergency-call banner, and testimonials."
    backHref="/work#demos"
    backLabel="Back to demos"
    pages={PAGES}
    activeTabClassName="px-4 py-2 rounded-lg text-sm font-semibold bg-lime-500 text-slate-950"
    idleTabClassName="px-4 py-2 rounded-lg text-sm font-semibold bg-ink-raised text-muted ring-1 ring-inset ring-line hover:text-fg transition-colors"
    frameChromeClassName="bg-neutral-800"
  />
);

export default DemoVoltEdgePage;
