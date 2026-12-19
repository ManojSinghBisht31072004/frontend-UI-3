import { PageHero } from '@/src/components/PageHero';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === 'privacy';

  return (
    <div className="bg-[#F9F7F3] text-[#1D1C19]">
      <PageHero
        eyebrow="Legal Placeholder"
        title={isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        description={
          isPrivacy
            ? 'Template privacy overview for Escape Jiu Jitsu Retreat Co. Replace with your finalized legal policy prior to accepting live registrations.'
            : 'Template terms and conditions placeholder for Escape Jiu Jitsu Retreat Co. Replace with counsel-reviewed retreat terms before opening bookings.'
        }
      />

      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[780px] space-y-10 px-6 text-[15px] leading-[1.8] text-[#5B564D] md:px-10">
          {isPrivacy ? (
            <>
              <div>
                <h2 className="font-display text-[28px] text-[#1D1C19]">
                  1. Preview Data Handling
                </h2>
                <p className="mt-3">
                  This preview website does not store personal information in a remote
                  database or transmit waitlist/contact forms to external servers. All
                  form submissions exist only within your active browser session.
                </p>
              </div>
              <div>
                <h2 className="font-display text-[28px] text-[#1D1C19]">
                  2. Production Updates
                </h2>
                <p className="mt-3">
                  Before launching live waitlist tools, analytics, or WeTravel checkout,
                  insert your finalized data controller information, retention windows,
                  and privacy contact details here.
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h2 className="font-display text-[28px] text-[#1D1C19]">
                  1. Provisional Retreat Information
                </h2>
                <p className="mt-3">
                  Details presented for the November 2027 Bali retreat at Hotel Komune—
                  including placeholder package tiers, sample itineraries, and planned
                  inclusions—are subject to confirmation prior to formal booking release.
                </p>
              </div>
              <div>
                <h2 className="font-display text-[28px] text-[#1D1C19]">
                  2. Bookings &amp; Payments
                </h2>
                <p className="mt-3">
                  Live deposits, installment schedules, refund rules, and travel insurance
                  requirements will be published in full alongside our official WeTravel
                  booking page before payments are accepted.
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
