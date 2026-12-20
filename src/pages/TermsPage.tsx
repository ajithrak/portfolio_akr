import React from 'react';
import { LegalLayout, LegalSection } from '../components/site/LegalLayout';
import { SITE } from '../data/site';

const TermsPage: React.FC = () => (
  <LegalLayout
    eyebrow="Legal"
    title="Terms of Use"
    intro="Basic ground rules for browsing frontend.layer, viewing case studies and clicking through demo templates."
  >
    <LegalSection title="1. Operator">
      <p>
        This website is operated by <strong className="text-fg">{SITE.fullName}</strong>, an independent freelance
        software engineer trading as <strong className="text-fg">{SITE.name}</strong> ({SITE.location}).
      </p>
    </LegalSection>

    <LegalSection title="2. Case studies and demo templates">
      <p>
        Case studies describe past and ongoing engineering work accurately and omit confidential client names or
        figures where restricted.
      </p>
      <p>
        Pages under <code className="font-mono text-xs text-fg">/demo/*</code> are{' '}
        <strong className="text-fg">fictional sample templates</strong> built to demonstrate UI and interaction
        capabilities. They are not live client products, do not process real transactions or medical/financial data,
        and any names, reviews, addresses, or figures shown inside them are placeholder content.
      </p>
    </LegalSection>

    <LegalSection title="3. Freelance engagements and refunds">
      <p>
        Nothing on this site constitutes a binding offer or contract. Any paid freelance project is governed by a
        separate written scope, timeline, invoice, and payment/cancellation agreement signed by both parties before
        work begins. This site does not process online checkouts directly.
      </p>
    </LegalSection>

    <LegalSection title="4. Intellectual property">
      <p>
        Original site copy, code, branding, and custom graphics belong to {SITE.fullName} ({SITE.name}) unless
        otherwise credited. Stock photos in demo templates remain licensed by their respective sources (see{' '}
        <code className="font-mono text-xs text-fg">public/demos/CREDITS.md</code> in the repository).
      </p>
    </LegalSection>

    <LegalSection title="5. Acceptable use and disclaimers">
      <p>
        Please do not attempt to disrupt, scrape aggressively, abuse the contact form, or bypass security controls on
        this website.
      </p>
      <p>
        The site is provided &ldquo;as is&rdquo; without warranties of uninterrupted availability or fitness for a
        particular purpose. To the fullest extent permitted by applicable law, {SITE.name} is not liable for indirect
        or consequential losses arising from use of this website or links to third-party sites.
      </p>
    </LegalSection>

    <LegalSection title="6. Governing law">
      <p>
        These terms are governed by the laws of India, with courts in Chennai, Tamil Nadu having jurisdiction over
        disputes arising from the use of this website.
      </p>
    </LegalSection>
  </LegalLayout>
);

export default TermsPage;
