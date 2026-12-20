import React from 'react';
import { LegalLayout, LegalSection } from '../components/site/LegalLayout';

const CookiesPage: React.FC = () => (
  <LegalLayout
    eyebrow="Legal"
    title="Cookie Policy"
    intro="Short answer: frontend.layer does not set first-party cookies, advertising trackers, or analytics cookies."
  >
    <LegalSection title="1. Cookies on the main site">
      <p>
        The main website sets <strong className="text-fg">zero cookies</strong>. Because no non-essential cookies or
        tracking scripts run here, no cookie consent banner is required.
      </p>
    </LegalSection>

    <LegalSection title="2. Browser storage we use">
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong className="text-fg">Theme preference:</strong> Saved in{' '}
          <code className="font-mono text-xs text-fg">localStorage</code> under the key{' '}
          <code className="font-mono text-xs text-fg">theme</code> (<code className="font-mono text-xs text-fg">light</code>{' '}
          or <code className="font-mono text-xs text-fg">dark</code>) strictly so your chosen appearance persists
          between visits. This value is never transmitted to a server.
        </li>
      </ul>
    </LegalSection>

    <LegalSection title="3. Third-party embeds (demos only)">
      <p>
        The Gilmore Marketing demo template (<code className="font-mono text-xs text-fg">/demo/gilmore</code>) includes
        an optional Google Maps embed. It is blocked by default until you click{' '}
        <strong className="text-fg">Load Google Map</strong>. If you load it, Google may set its own cookies under
        Google&apos;s privacy policy.
      </p>
    </LegalSection>

    <LegalSection title="4. Managing browser storage">
      <p>
        You can clear <code className="font-mono text-xs text-fg">localStorage</code> or block third-party cookies at
        any time in your browser settings. Clearing the <code className="font-mono text-xs text-fg">theme</code> entry
        simply resets the site to follow your device&apos;s light/dark preference.
      </p>
    </LegalSection>
  </LegalLayout>
);

export default CookiesPage;
