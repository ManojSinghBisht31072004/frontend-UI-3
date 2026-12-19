import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, Info } from 'lucide-react';
import { siteConfig } from '@/src/config/siteConfig';
import { packageOptions } from '@/src/data/retreatData';
import { PageHero } from '@/src/components/PageHero';
import { WeTravelBookingWidget } from '@/src/components/WeTravelBookingWidget';

interface GuestForm {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  trainingStatus: string;
  notes: string;
}

const INITIAL_GUEST: GuestForm = {
  fullName: '',
  email: '',
  phone: '',
  country: '',
  trainingStatus: 'Training Guest (Jiu-Jitsu)',
  notes: '',
};

export function BookingPage() {
  const [searchParams] = useSearchParams();
  const initialPkg = searchParams.get('package');
  const [selectedId, setSelectedId] = useState<string>(
    packageOptions.some((p) => p.id === initialPkg) ? (initialPkg as string) : 'premium'
  );
  const [guest, setGuest] = useState<GuestForm>(INITIAL_GUEST);
  const [errors, setErrors] = useState<Partial<Record<keyof GuestForm, string>>>({});
  const [draftConfirmed, setDraftConfirmed] = useState(false);

  useEffect(() => {
    if (initialPkg && packageOptions.some((p) => p.id === initialPkg)) {
      setSelectedId(initialPkg);
    }
  }, [initialPkg]);

  const selectedPackage =
    packageOptions.find((pkg) => pkg.id === selectedId) ?? packageOptions[0];

  const handleConfirmDraft = (event: FormEvent) => {
    event.preventDefault();
    const next: Partial<Record<keyof GuestForm, string>> = {};
    if (!guest.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!guest.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guest.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!guest.country.trim()) next.country = 'Please enter your country.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setDraftConfirmed(true);
  };

  const inputBase =
    'w-full border-b border-[#CFC6B8] bg-transparent py-3 text-[15px] text-[#1D1C19] placeholder:text-[#8E867A] transition-colors focus:border-[#1D1C19] focus:outline-none';

  return (
    <div className="bg-[#F9F7F3] text-[#1D1C19]">
      <PageHero
        eyebrow="Booking Desk · WeTravel Ready"
        title="Book Your Retreat"
        description="Preview package selection, prepare your guest details, and review our planned WeTravel checkout architecture for the November 2027 Bali retreat."
        meta="Draft Mode · No Payments Are Processed Here"
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
          <div className="mb-12 border border-[#D8CFC0] bg-[#F2EDE4] px-6 py-4 text-[13px] leading-[1.6] text-[#5B564D]">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8C674E]" strokeWidth={1.5} />
              <p>
                <strong className="font-medium text-[#1D1C19]">Booking status demonstration:</strong>{' '}
                WeTravel checkout is not yet live. This page demonstrates the reservation
                flow and provides the integration slot where your official WeTravel trip
                URL or supported embed widget will be connected for production.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: Steps 1–3 */}
            <div className="space-y-14 lg:col-span-7">
              {/* Step 1: Package Selection */}
              <div>
                <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#8C674E]">
                  Step 01 · Select a Package Concept
                </p>
                <h2 className="mt-2 font-display text-[32px] leading-tight text-[#1D1C19]">
                  Choose Your Retreat Tier
                </h2>

                <div className="mt-6 space-y-4">
                  {packageOptions.map((pkg) => {
                    const active = pkg.id === selectedId;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(pkg.id);
                          setDraftConfirmed(false);
                        }}
                        aria-pressed={active}
                        className={`w-full border p-6 text-left transition-colors ${
                          active
                            ? 'border-[#1D1C19] bg-[#F2EDE4]'
                            : 'border-[#E2DBD0] bg-[#F9F7F3] hover:border-[#B9AF9F]'
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-display text-[26px] leading-tight text-[#1D1C19]">
                            {pkg.name}
                          </span>
                          <span className="text-[12px] font-medium text-[#7A7368]">
                            {pkg.pricePlaceholder}
                          </span>
                        </div>
                        <p className="mt-2 text-[14px] leading-[1.6] text-[#5B564D]">
                          {pkg.summary}
                        </p>
                        <p className="mt-3 text-[12px] text-[#7A7368]">
                          {pkg.accommodationType} · {pkg.availabilityLabel}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Guest Details Form */}
              <div className="border-t border-[#E2DBD0] pt-12">
                <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#8C674E]">
                  Step 02 · Guest Details (Draft Preview)
                </p>
                <h2 className="mt-2 font-display text-[32px] leading-tight text-[#1D1C19]">
                  Traveler Information
                </h2>

                {draftConfirmed ? (
                  <div className="mt-7 border border-[#D8CFC0] bg-[#F2EDE4] p-7">
                    <div className="flex h-9 w-9 items-center justify-center border border-[#4E5A47]/40 text-[#4E5A47]">
                      <Check className="h-4 w-4" strokeWidth={1.6} />
                    </div>
                    <h3 className="mt-4 font-display text-[26px] text-[#1D1C19]">
                      Draft Summary Ready for {guest.fullName}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.65] text-[#5B564D]">
                      This confirms your preview state only—no booking has been created
                      and no payment has been collected. Once WeTravel is connected,
                      travelers will complete their deposit directly via the module on the
                      right.
                    </p>
                    <button
                      type="button"
                      onClick={() => setDraftConfirmed(false)}
                      className="mt-5 text-[12px] font-medium tracking-[0.12em] uppercase text-[#1D1C19] editorial-link"
                    >
                      Edit guest details
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleConfirmDraft} noValidate className="mt-7 space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-name"
                          className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#5B564D]"
                        >
                          Full Name
                        </label>
                        <input
                          id="booking-name"
                          type="text"
                          value={guest.fullName}
                          onChange={(e) => {
                            setGuest((prev) => ({ ...prev, fullName: e.target.value }));
                            if (errors.fullName)
                              setErrors((prev) => ({ ...prev, fullName: undefined }));
                          }}
                          placeholder="Your full name"
                          className={inputBase}
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-[12px] text-[#8C3B2B]">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="booking-email"
                          className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#5B564D]"
                        >
                          Email Address
                        </label>
                        <input
                          id="booking-email"
                          type="email"
                          value={guest.email}
                          onChange={(e) => {
                            setGuest((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email)
                              setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          placeholder="you@example.com"
                          className={inputBase}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-[12px] text-[#8C3B2B]">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-phone"
                          className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#5B564D]"
                        >
                          Phone (Optional)
                        </label>
                        <input
                          id="booking-phone"
                          type="tel"
                          value={guest.phone}
                          onChange={(e) =>
                            setGuest((prev) => ({ ...prev, phone: e.target.value }))
                          }
                          placeholder="+61 400 000 000"
                          className={inputBase}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-country"
                          className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#5B564D]"
                        >
                          Country of Residence
                        </label>
                        <input
                          id="booking-country"
                          type="text"
                          value={guest.country}
                          onChange={(e) => {
                            setGuest((prev) => ({ ...prev, country: e.target.value }));
                            if (errors.country)
                              setErrors((prev) => ({ ...prev, country: undefined }));
                          }}
                          placeholder="e.g., United Kingdom"
                          className={inputBase}
                        />
                        {errors.country && (
                          <p className="mt-1.5 text-[12px] text-[#8C3B2B]">{errors.country}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-type"
                        className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#5B564D]"
                      >
                        Guest Type
                      </label>
                      <select
                        id="booking-type"
                        value={guest.trainingStatus}
                        onChange={(e) =>
                          setGuest((prev) => ({ ...prev, trainingStatus: e.target.value }))
                        }
                        className={`${inputBase} cursor-pointer`}
                      >
                        <option>Training Guest (Jiu-Jitsu)</option>
                        <option>Non-Training Partner</option>
                        <option>Traveling as a Pair / Group</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-notes"
                        className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#5B564D]"
                      >
                        Notes or Room Preference (Optional)
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={3}
                        value={guest.notes}
                        onChange={(e) =>
                          setGuest((prev) => ({ ...prev, notes: e.target.value }))
                        }
                        placeholder="Dietary requests, room preference, or questions for our team..."
                        className={`${inputBase} resize-none`}
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center bg-[#1D1C19] px-8 py-3 text-[12px] font-medium tracking-[0.14em] uppercase text-[#F9F7F3] transition-colors hover:bg-[#4E5A47]"
                    >
                      Preview Booking Summary
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Right Column: Live Summary & WeTravel Module */}
            <div className="space-y-8 lg:sticky lg:top-28 lg:col-span-5">
              <div className="border border-[#E2DBD0] bg-[#F9F7F3] p-7 md:p-8">
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8C674E]">
                  Booking Summary · Draft
                </p>
                <h3 className="mt-2 font-display text-[28px] leading-tight text-[#1D1C19]">
                  {selectedPackage.name}
                </h3>
                <dl className="mt-6 space-y-3 border-t border-b border-[#E2DBD0] py-5 text-[14px]">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#7A7368]">Destination</dt>
                    <dd className="text-right text-[#1D1C19]">
                      {siteConfig.inauguralRetreat.venue}, Bali
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#7A7368]">Dates</dt>
                    <dd className="text-right text-[#1D1C19]">
                      {siteConfig.inauguralRetreat.dateLabel} (TBC)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#7A7368]">Guest Type</dt>
                    <dd className="text-right text-[#1D1C19]">{guest.trainingStatus}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#7A7368]">Package Rate</dt>
                    <dd className="text-right font-medium text-[#1D1C19] tabular-nums">
                      {selectedPackage.pricePlaceholder}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#7A7368]">Booking Status</dt>
                    <dd className="text-right text-[#8C674E]">
                      {draftConfirmed ? 'Draft Preview Ready' : 'Selecting Details'}
                    </dd>
                  </div>
                </dl>

                <p className="mt-5 text-[12px] leading-[1.6] text-[#7A7368]">
                  Not ready to reserve?{' '}
                  <Link
                    to="/waitlist"
                    className="underline decoration-[#CFC6B8] underline-offset-4 hover:text-[#1D1C19]"
                  >
                    Join the priority waitlist
                  </Link>{' '}
                  for early notification when rates and dates are confirmed.
                </p>
              </div>

              <WeTravelBookingWidget
                selectedPackageName={selectedPackage.name}
                guestName={draftConfirmed ? guest.fullName : undefined}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
