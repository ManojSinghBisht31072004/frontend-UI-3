import React from 'react';
import { AboutSection } from '@/components/AboutSection';
import { FinalCTA } from '@/components/FinalCTA';
import { Hero } from '@/components/Hero';
import { ProjectGallery } from '@/components/ProjectGallery';
import { ServicesSection } from '@/components/ServicesSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { TrustStrip } from '@/components/TrustStrip';

export const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesSection />
      <AboutSection />
      <ProjectGallery />
      <TestimonialsSection />
      <FinalCTA />
    </>
  );
};
