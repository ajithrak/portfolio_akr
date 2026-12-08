/** Everything the badge hero says. Facts only — keep in sync with portfolioData.ts. */
export const BADGE = {
  name: 'Ajith',
  role: 'Senior Frontend Engineer',
  brand: 'frontend.layer',
  /** Swap for the real photo (square, at least 800px). Same-origin so the 3D texture can read it. */
  photo: '/badge/avatar-placeholder.svg',
  /** Encoded in the QR code (see qrMatrix.ts). */
  contactUrl: 'https://portfolioakr.vercel.app/#contact',
  qrCaption: 'Scan to start a project',
  qrUrlLabel: 'portfolioakr.vercel.app',
  roles: ['React', 'Next.js', 'React Native', 'UI / Figma'],
  headline:
    'Senior frontend engineer building production React, Next.js and React Native apps for AI SaaS, e-commerce and healthcare teams.',
  facts:
    '8 years in IT, 6 of them in frontend. Now at OnTrac AI; before that, JPMorgan Chase (through Photon Interactive) and CareMe Health.',
  instagramUrl: 'https://instagram.com/frontend.layer',
} as const;
