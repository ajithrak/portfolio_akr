import React from 'react';
import { HeroSection } from '../components/site/HeroSection';
import { ServicesSection } from '../components/site/ServicesSection';
import { SelectedWork } from '../components/site/SelectedWork';
import { Contact } from '../components/Contact';

// Phase 1: header, hero, services and selected work. How I work, Demos and About
// come in phase 2; Contact is the existing form until it is restyled.
const HomePage: React.FC = () => (
  <>
    <HeroSection />
    <ServicesSection />
    <SelectedWork />
    <Contact />
  </>
);

export default HomePage;
