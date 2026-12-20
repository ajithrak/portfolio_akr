export interface TemplateItem {
  slug: string;
  name: string;
  title: string;
  description: string;
  href: string;
}

export const TEMPLATES_DATA: TemplateItem[] = [
  {
    slug: 'fintech',
    name: 'Nexus Bank',
    title: 'Fintech',
    description: 'Banking product template: login, account dashboard, transactions, and settings.',
    href: '/demo/fintech',
  },
  {
    slug: 'aura',
    name: 'Aura Vault',
    title: 'WealthTech',
    description: 'Institutional banking template: 2FA login, treasury dashboard, transaction ledger, and compliance settings.',
    href: '/demo/aura',
  },
  {
    slug: 'healthcare',
    name: 'VitalCare',
    title: 'Healthcare',
    description: 'Patient portal template: login, appointment booking, dashboard, and settings.',
    href: '/demo/healthcare',
  },
  {
    slug: 'ecommerce',
    name: 'Urban Cart',
    title: 'E-commerce',
    description: 'Store admin template: login, revenue dashboard, product catalog, and settings.',
    href: '/demo/ecommerce',
  },
  {
    slug: 'edtech',
    name: 'Learnly',
    title: 'EdTech',
    description: 'Online learning template: login, progress dashboard, course catalog, and settings.',
    href: '/demo/edtech',
  },
  {
    slug: 'career',
    name: 'Robert Alison',
    title: 'Career Coaching',
    description: 'Personal-brand landing page template: hero, about, pain points, service offerings, and testimonials.',
    href: '/demo/career',
  },
  {
    slug: 'gilmore',
    name: 'Gilmore Marketing',
    title: 'Marketing Agency',
    description: 'Agency landing page template: services, case studies, team, testimonials, and a quote-request form.',
    href: '/demo/gilmore',
  },
  {
    slug: 'cleaning',
    name: 'PureShine',
    title: 'Local Services',
    description: 'Local services landing page template: service pricing, a booking form, cost calculator, and testimonials.',
    href: '/demo/cleaning',
  },
  {
    slug: 'fashion',
    name: 'Impeccify',
    title: 'Fashion Retail',
    description: 'Fashion e-commerce landing page template: shop-by-category, best sellers, promotions, and FAQ.',
    href: '/demo/fashion',
  },
  {
    slug: 'voltedge',
    name: 'VoltEdge',
    title: 'Trades & Services',
    description: 'Electrical/trades services landing page template: quick-contact hero form, services grid, and an emergency-call banner.',
    href: '/demo/voltedge',
  },
  {
    slug: 'styleo',
    name: 'Styleo',
    title: 'Boutique Fashion',
    description: 'Boutique fashion landing page template: featured collections, new arrivals, promotions, and best sellers.',
    href: '/demo/styleo',
  },
  {
    slug: 'revivy',
    name: 'Revivy',
    title: 'Skincare & Beauty',
    description: 'Botanical skincare landing page template: filterable hero, product collections, a special-offer banner, and customer stories.',
    href: '/demo/revivy',
  },
];
