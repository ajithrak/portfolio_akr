import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import { AppShell } from './App.tsx';

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  </StrictMode>
);

// Every page is prerendered to static HTML at build time and hydrated here. The dev
// server starts from an empty root. ?embed=1 has a different, bare layout, so it starts over.
if (new URLSearchParams(window.location.search).get('embed') === '1') container.replaceChildren();
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
