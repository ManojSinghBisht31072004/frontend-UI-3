import { AboutSection } from '@/components/AboutSection';
import { ContactSection } from '@/components/ContactSection';
import { HeroSection } from '@/components/HeroSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ServicesSection } from '@/components/ServicesSection';
import { SupportBanner } from '@/components/SupportBanner';
import { TrustSection } from '@/components/TrustSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <ServicesSection />
      <AboutSection />
      <ProjectsSection />
      <SupportBanner />
      <ContactSection />
    </>
  );
}
