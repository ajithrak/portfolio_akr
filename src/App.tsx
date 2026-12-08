import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useSearchParams } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { recordVisit } from './lib/counters';
import { SiteHeader } from './components/site/SiteHeader';
import { ScrollManager } from './components/site/ScrollManager';
import { Footer } from './components/Footer';
import HomePage from './pages/HomePage';
const FintechPage = lazy(() => import('./pages/FintechPage'));
const HealthcarePage = lazy(() => import('./pages/HealthcarePage'));
const TNFoodsafetyPage = lazy(() => import('./pages/TNFoodsafetyPage'));
const FordPartsPage = lazy(() => import('./pages/FordPartsPage'));
const ApiStateManagementPage = lazy(() => import('./pages/ApiStateManagementPage'));
const FormBuilderPage = lazy(() => import('./pages/FormBuilderPage'));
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
const BadgePreviewPage = lazy(() => import('./pages/BadgePreviewPage'));

const AppRoutes = () => (
  <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/fintech" element={<FintechPage />} />
    <Route path="/healthcare" element={<HealthcarePage />} />
    <Route path="/tnfoodsafety" element={<TNFoodsafetyPage />} />
    <Route path="/ford-parts" element={<FordPartsPage />} />
    <Route path="/api-state-management" element={<ApiStateManagementPage />} />
    <Route path="/form-builder" element={<FormBuilderPage />} />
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
    <Route path="/preview/badge" element={<BadgePreviewPage />} />
  </Routes>
  </Suspense>
);

const AppShell: React.FC = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();

  useEffect(() => {
    // Record the visit after the page is idle so analytics never delays first paint.
    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 2000));
    const cic = window.cancelIdleCallback ?? window.clearTimeout;
    const id = ric(() => recordVisit());
    return () => cic(id);
  }, []);

  // Bare layout for capturing clean, chrome-free screenshots of the demo templates.
  if (searchParams.get('embed') === '1' || location.pathname.startsWith('/preview/')) {
    return <AppRoutes />;
  }

  return (
    <div className="min-h-screen bg-ink text-fg antialiased">
      <ScrollManager />
      <SiteHeader />
      <main id="main">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
};

const App: React.FC = () => (
  <BrowserRouter>
    <MotionConfig reducedMotion="user">
      <AppShell />
    </MotionConfig>
  </BrowserRouter>
);

export default App;
