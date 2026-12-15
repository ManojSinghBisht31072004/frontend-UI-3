import { HeroSection } from '@/components/HeroSection';
import { ServicesSection } from '@/components/ServicesSection';
import { BeforeAfterPricingRow } from '@/components/BeforeAfterPricingRow';
import { WhyChooseStrip } from '@/components/WhyChooseStrip';
import { ClientGalleryFaqRow } from '@/components/ClientGalleryFaqRow';
import { FinalCtaSection } from '@/components/FinalCtaSection';

export function HomePage() {
  const scrollToWork = () => {
    const el = document.getElementById('transformations');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="bg-white">
      <HeroSection onExploreServices={scrollToWork} />
      <ServicesSection variant="compact" />
      <BeforeAfterPricingRow />
      <WhyChooseStrip />
      <ClientGalleryFaqRow />
      <FinalCtaSection />
    </main>
  );
}
