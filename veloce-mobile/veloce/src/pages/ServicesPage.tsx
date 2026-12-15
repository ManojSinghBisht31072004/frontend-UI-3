import { PageHeader } from '@/components/PageHeader';
import { ServicesSection } from '@/components/ServicesSection';
import { BeforeAfterSection } from '@/components/BeforeAfterSection';
import { FaqSection } from '@/components/FaqSection';
import { FinalCtaSection } from '@/components/FinalCtaSection';

export function ServicesPage() {
  return (
    <main className="bg-white">
      <PageHeader
        kicker="Mobile Detailing Menu"
        title="Tailored Care for Every Paint, Wheel, and Cabin Surface."
        description="From contact-safe maintenance washes to multi-stage paint correction and SiO2 ceramic coatings, every treatment arrives directly at your driveway."
      />
      <ServicesSection variant="detailed" />
      <BeforeAfterSection showSideTestimonial={false} />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
