import { PageHeader } from '@/components/PageHeader';
import { PricingSection } from '@/components/PricingSection';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { FaqSection } from '@/components/FaqSection';
import { FinalCtaSection } from '@/components/FinalCtaSection';

export function PricingPage() {
  return (
    <main>
      <PageHeader
        kicker="Sample Packages & Rates"
        title="Clear, Vehicle-Sized Pricing With Zero Surprise Fees."
        description="Toggle your vehicle size below to preview sample rates. Every package includes onboard spot-free water, quiet power, and a final inspection walkthrough."
      />
      <PricingSection />
      <HowItWorksSection />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
