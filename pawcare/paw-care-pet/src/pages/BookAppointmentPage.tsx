import { useSearchParams } from 'react-router-dom';
import { usePawcareStore } from '@/hooks/usePawcareStore';
import { AppointmentForm } from '@/components/AppointmentForm';
import { FaqAccordion } from '@/components/FaqAccordion';
import { SectionHeading } from '@/components/SectionHeading';

export function BookAppointmentPage() {
  const [params] = useSearchParams();
  const { siteContent, faqs } = usePawcareStore();

  const defaultServiceId = params.get('service') ?? '';
  const defaultVetId = params.get('vet') ?? '';

  return (
    <section className="bg-peach-soft/65 py-14 lg:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Appointment Request"
          title={siteContent.bookingHeadline}
          subtitle={siteContent.bookingSubheadline}
        />

        <div className="mt-10">
          <AppointmentForm
            defaultServiceId={defaultServiceId}
            defaultVetId={defaultVetId}
          />
        </div>

        <div className="mt-16">
          <h2 className="mb-5 text-center font-display text-2xl font-semibold text-forest">
            Before You Submit
          </h2>
          <FaqAccordion items={faqs.slice(0, 3)} />
        </div>
      </div>
    </section>
  );
}
