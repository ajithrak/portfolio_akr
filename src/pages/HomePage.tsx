import React from 'react';
import { HeroSection } from '../components/site/HeroSection';
import { ServicesSection } from '../components/site/ServicesSection';
import { SelectedWork } from '../components/site/SelectedWork';
import { ProcessSection } from '../components/site/ProcessSection';
import { DemosSection } from '../components/site/DemosSection';
import { AboutTeaser } from '../components/site/AboutTeaser';
import { ContactSection } from '../components/site/ContactSection';

const HomePage: React.FC = () => (
  <>
    <HeroSection />
    <ServicesSection />
    <SelectedWork />
    <ProcessSection />
    <DemosSection />
    <AboutTeaser />
    <ContactSection />
  </>
);

export default HomePage;
