import React from 'react';
import { DemoShowcase, type DemoPageDef } from '../components/demos/DemoShowcase';
import { CareerLandingPage } from '../components/demos/career/CareerLandingPage';

const PAGES: DemoPageDef[] = [
  { key: 'home', label: 'Home', render: () => <CareerLandingPage /> },
];

const DemoCareerPage: React.FC = () => (
  <DemoShowcase
    eyebrow="Demo project, not client work"
    title="Robert Alison — Career Coaching Template"
    description="A ready-to-use personal-brand landing page: hero, about, pain-point messaging, service offerings, testimonials, and a full-bleed contact footer — built for solo coaches and consultants."
    backHref="/work#demos"
    backLabel="Back to demos"
    pages={PAGES}
    activeTabClassName="px-4 py-2 rounded-lg text-sm font-semibold bg-amber-500 text-neutral-950"
    idleTabClassName="px-4 py-2 rounded-lg text-sm font-semibold bg-ink-raised text-muted ring-1 ring-inset ring-line hover:text-fg transition-colors"
    frameChromeClassName="bg-neutral-800"
  />
);

export default DemoCareerPage;
