import React, { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Navigate, useSearchParams } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { recordVisit } from './lib/counters';
import { SiteHeader } from './components/site/SiteHeader';
import { ScrollManager } from './components/site/ScrollManager';
import { RevealManager } from './components/site/RevealManager';
import { HeadManager } from './components/site/HeadManager';
import { Footer } from './components/Footer';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import { LEGACY_REDIRECTS } from './data/redirects';

const WorkIndexPage = lazy(() => import('./pages/WorkIndexPage'));
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const DemoFintechPage = lazy(() => import('./pages/DemoFintechPage'));
const DemoHealthcarePage = lazy(() => import('./pages/DemoHealthcarePage'));
const DemoEcommercePage = lazy(() => import('./pages/DemoEcommercePage'));
const DemoEdtechPage = lazy(() => import('./pages/DemoEdtechPage'));
const DemoAuraPage = lazy(() => import('./pages/DemoAuraPage'));
const DemoCareerPage = lazy(() => import('./pages/DemoCareerPage'));
const DemoGilmorePage = lazy(() => import('./pages/DemoGilmorePage'));
const DemoCleaningPage = lazy(() => import('./pages/DemoCleaningPage'));
const DemoFashionPage = lazy(() => import('./pages/DemoFashionPage'));
const DemoVoltEdgePage = lazy(() => import('./pages/DemoVoltEdgePage'));
const DemoStyleoPage = lazy(() => import('./pages/DemoStyleoPage'));
const DemoRevivyPage = lazy(() => import('./pages/DemoRevivyPage'));

export const AppRoutes: React.FC = () => (
  <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/work" element={<WorkIndexPage />} />
      <Route path="/work/:slug" element={<CaseStudyPage />} />
      <Route path="/about" element={<AboutPage />} />
      {Object.entries(LEGACY_REDIRECTS).map(([from, to]) => (
        <Route key={from} path={from} element={<Navigate to={to} replace />} />
      ))}
      <Route path="/demo/fintech" element={<DemoFintechPage />} />
      <Route path="/demo/healthcare" element={<DemoHealthcarePage />} />
      <Route path="/demo/ecommerce" element={<DemoEcommercePage />} />
      <Route path="/demo/edtech" element={<DemoEdtechPage />} />
      <Route path="/demo/aura" element={<DemoAuraPage />} />
      <Route path="/demo/career" element={<DemoCareerPage />} />
      <Route path="/demo/gilmore" element={<DemoGilmorePage />} />
      <Route path="/demo/cleaning" element={<DemoCleaningPage />} />
      <Route path="/demo/fashion" element={<DemoFashionPage />} />
      <Route path="/demo/voltedge" element={<DemoVoltEdgePage />} />
      <Route path="/demo/styleo" element={<DemoStyleoPage />} />
      <Route path="/demo/revivy" element={<DemoRevivyPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </Suspense>
);

/** Everything inside the router. Shared by the browser entry and the prerender entry. */
export const AppShell: React.FC = () => {
  const [searchParams] = useSearchParams();

  useEffect(() => {
    // Record the visit after the page is idle so analytics never delays first paint.
    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 2000));
    const cic = window.cancelIdleCallback ?? window.clearTimeout;
    const id = ric(() => recordVisit());
    return () => cic(id);
  }, []);

  // Bare layout for capturing clean, chrome-free screenshots of the demo templates.
  if (searchParams.get('embed') === '1') {
    return <AppRoutes />;
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-ink text-fg antialiased">
        <ScrollManager />
        <RevealManager />
        <HeadManager />
        <SiteHeader />
        <main id="main" className="flex-1">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
};
