import React from 'react';
import { LegalLayout, LegalSection } from '../components/site/LegalLayout';
import { SITE } from '../data/site';

const PrivacyPage: React.FC = () => (
  <LegalLayout
    eyebrow="Legal"
    title="Privacy Policy"
    intro="How frontend.layer handles the minimal personal information you choose to share when visiting this site or sending a project inquiry."
  >
    <LegalSection title="1. Who runs this site">
      <p>
        This website (<strong className="text-fg">{SITE.url.replace('https://', '')}</strong>) is operated by{' '}
        <strong className="text-fg">{SITE.fullName}</strong>, an independent freelance software engineer trading as{' '}
        <strong className="text-fg">{SITE.name}</strong>, based in {SITE.location}.
      </p>
      <p>
        For privacy questions, data requests, or grievances, contact:{' '}
        <a
          href={`mailto:${SITE.email}`}
          className="font-medium text-accent-soft underline-offset-4 hover:text-fg hover:underline"
        >
          {SITE.email}
        </a>
        .
      </p>
    </LegalSection>

    <LegalSection title="2. What data is collected">
      <p>This site does not require accounts, does not run advertising trackers, and does not sell personal data.</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong className="text-fg">Project inquiry form:</strong> When you submit the contact form, you provide
          your name, email address, optional project type, and message. This is used solely to reply to your inquiry
          and discuss potential work.
        </li>
        <li>
          <strong className="text-fg">Theme preference:</strong> Your light/dark display choice is stored locally in
          your browser (<code className="font-mono text-xs text-fg">localStorage</code> key{' '}
          <code className="font-mono text-xs text-fg">theme</code>). It never leaves your device.
        </li>
        <li>
          <strong className="text-fg">Server logs:</strong> Like most websites, hosting infrastructure automatically
          processes standard technical metadata (IP address, user agent, requested URL) to deliver pages securely and
          prevent abuse.
        </li>
      </ul>
    </LegalSection>

    <LegalSection title="3. Third-party services and processors">
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong className="text-fg">Vercel</strong> hosts and serves this website and processes standard request
          logs.
        </li>
        <li>
          <strong className="text-fg">EmailJS</strong> delivers messages submitted through the contact form to{' '}
          {SITE.email}.
        </li>
        <li>
          <strong className="text-fg">Google Fonts</strong> serves the <code className="font-mono text-xs text-fg">Inter</code>{' '}
          web font.
        </li>
        <li>
          <strong className="text-fg">Google Maps (demo only):</strong> Inside the Gilmore Marketing demo template,
          the map embed only loads after you click to enable it, preventing automatic requests to Google.
        </li>
        <li>
          <strong className="text-fg">External links:</strong> Links to WhatsApp, LinkedIn, GitHub, Google Play, and
          the App Store take you to third-party services governed by their own privacy policies.
        </li>
      </ul>
    </LegalSection>

    <LegalSection title="4. Legal basis, international transfers and applicable laws">
      <p>
        Data submitted via the contact form is processed with your consent and legitimate interest in responding to
        your request, in line with India&apos;s <strong className="text-fg">Digital Personal Data Protection Act, 2023 (DPDP Act)</strong>.
        For visitors in the EU, UK, or California, processing follows equivalent transparency principles under GDPR /
        UK GDPR and CCPA/CPRA (no sale or cross-context behavioral sharing of personal information).
      </p>
      <p>
        Because Vercel and EmailJS operate infrastructure globally, inquiry data may be transferred to and processed
        outside India or your home country under their respective security safeguards.
      </p>
    </LegalSection>

    <LegalSection title="5. Retention and your rights">
      <p>
        Project inquiry emails are kept only as long as needed to respond, follow up, or comply with tax and
        record-keeping obligations if we work together.
      </p>
      <p>
        You can ask to access, correct, withdraw consent for, or delete your personal data at any time by emailing{' '}
        <a
          href={`mailto:${SITE.email}`}
          className="font-medium text-accent-soft underline-offset-4 hover:text-fg hover:underline"
        >
          {SITE.email}
        </a>
        . Requests are answered as promptly as reasonably possible.
      </p>
    </LegalSection>
  </LegalLayout>
);

export default PrivacyPage;
