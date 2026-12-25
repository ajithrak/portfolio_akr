import React from 'react';
import { DemoShowcase, type DemoPageDef } from '../components/demos/DemoShowcase';
import { FintechShell } from '../components/demos/fintech/FintechShell';
import { FintechLogin } from '../components/demos/fintech/FintechLogin';
import { FintechDashboard } from '../components/demos/fintech/FintechDashboard';
import { FintechTransactions } from '../components/demos/fintech/FintechTransactions';
import { FintechProfile } from '../components/demos/fintech/FintechProfile';
import { FintechSettings } from '../components/demos/fintech/FintechSettings';

const PAGES: DemoPageDef[] = [
  { key: 'login', label: 'Login', render: () => <FintechLogin /> },
  {
    key: 'dashboard',
    label: 'Dashboard',
    render: (navigate) => (
      <FintechShell active="dashboard" onNavigate={navigate}>
        <FintechDashboard />
      </FintechShell>
    ),
  },
  {
    key: 'transactions',
    label: 'Transactions',
    render: (navigate) => (
      <FintechShell active="transactions" onNavigate={navigate}>
        <FintechTransactions />
      </FintechShell>
    ),
  },
  {
    key: 'profile',
    label: 'Profile',
    render: (navigate) => (
      <FintechShell active="profile" onNavigate={navigate}>
        <FintechProfile />
      </FintechShell>
    ),
  },
  {
    key: 'settings',
    label: 'Settings',
    render: (navigate) => (
      <FintechShell active="settings" onNavigate={navigate}>
        <FintechSettings />
      </FintechShell>
    ),
  },
];

const DemoFintechPage: React.FC = () => (
  <DemoShowcase
    eyebrow="Demo project, not client work"
    title="Nexus Bank — Fintech Template"
    description="A ready-to-use banking product template: login, account overview, transactions, and settings, built for retail banking products."
    backHref="/work#demos"
    backLabel="Back to demos"
    pages={PAGES}
    activeTabClassName="px-4 py-2 rounded-lg text-sm font-semibold bg-teal-500 text-slate-950"
    idleTabClassName="px-4 py-2 rounded-lg text-sm font-semibold bg-ink-raised text-muted ring-1 ring-inset ring-line hover:text-fg transition-colors"
    frameChromeClassName="bg-slate-800"
  />
);

export default DemoFintechPage;
