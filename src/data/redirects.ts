/**
 * Old public URLs and where they now live. vercel.json has the same list as
 * permanent server redirects (scripts/prerender.mjs checks they match); the
 * client routes cover in-app navigation from cached pages or old links.
 */
export const LEGACY_REDIRECTS: Record<string, string> = {
  '/healthcare': '/work/careme-health',
  '/tnfoodsafety': '/work/tn-food-safety',
  '/ford-parts': '/work/auto-parts-marketplace',
  '/fintech': '/work/banking-platform',
  '/api-state-management': '/about',
  '/form-builder': '/about',
  '/preview/badge': '/',
};
