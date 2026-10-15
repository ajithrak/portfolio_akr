import React from 'react';
import { BadgeHero } from '../components/hero/BadgeHero';

/** Standalone preview of the new hero. Not linked from the site yet. */
const BadgePreviewPage: React.FC = () => (
  <div className="min-h-screen bg-[#12111A]">
    <BadgeHero contactHref="/#contact" />
  </div>
);

export default BadgePreviewPage;
