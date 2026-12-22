import React from 'react';
import { HeroSection } from '../components/site/HeroSection';
import { TeamsStrip } from '../components/site/TeamsStrip';
import { ServicesSection } from '../components/site/ServicesSection';
import { PricingSection } from '../components/site/PricingSection';
import { SelectedWork } from '../components/site/SelectedWork';
import { ProcessSection } from '../components/site/ProcessSection';
import { DemosSection } from '../components/site/DemosSection';
import { VideosSection } from '../components/site/VideosSection';
import { FaqSection } from '../components/site/FaqSection';
import { Testimonials } from '../components/site/Testimonials';
import { AboutTeaser } from '../components/site/AboutTeaser';
import { ContactSection } from '../components/site/ContactSection';

const HomePage: React.FC = () => (
  <>
    <HeroSection />
    <TeamsStrip />
    <ServicesSection />
    <PricingSection />
    <SelectedWork />
    <ProcessSection />
    <DemosSection />
    <VideosSection />
    <FaqSection />
    <Testimonials />
    <AboutTeaser />
    <ContactSection />
  </>
);

export default HomePage;
