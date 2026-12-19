import { ArrowUpRight, Info, ShieldCheck } from 'lucide-react';
import { siteConfig } from '@/src/config/siteConfig';

interface WeTravelBookingWidgetProps {
  selectedPackageName: string;
  guestName?: string;
}

export function WeTravelBookingWidget({
  selectedPackageName,
  guestName,
}: WeTravelBookingWidgetProps) {
  const configuredUrl =
    (import.meta.env.VITE_WETRAVEL_BOOKING_URL as string | undefined)?.trim() ||
    siteConfig.wetravel.bookingUrl;
  const isLive = siteConfig.wetravel.isLiveConnected && Boolean(configuredUrl);

  return (
    <div className="border border-[#D8CFC0] bg-[#F2EDE4] p-7 md:p-9">
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#D8CFC0] pb-5">
        <div>
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8C674E]">
            Booking &amp; Payments Architecture
          </p>
          <h3 className="mt-1.5 font-display text-[28px] leading-tight text-[#1D1C19]">
            WeTravel Checkout Integration
          </h3>
        </div>
        <span className="text-[12px] font-medium text-[#5B564D]">
          {isLive ? 'Live Link Configured' : 'Not Yet Connected · Draft Mode'}
        </span>
      </div>

      <div className="mt-6 space-y-4 text-[14px] leading-[1.7] text-[#5B564D]">
        <p>
          Final reservations, deposit schedules, installment plans, and secure payment
          collection for <strong className="font-medium text-[#1D1C19]">{selectedPackageName}</strong>{' '}
          will be processed exclusively through WeTravel once the November 2027 Bali trip
          is officially published.
        </p>

        {/* Official Embed Container Placeholder */}
        <div
          id={siteConfig.wetravel.embedContainerId}
          className="border border-dashed border-[#B9AF9F] bg-[#F9F7F3] p-6"
        >
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8C674E]" strokeWidth={1.5} />
            <div className="space-y-1.5 text-[13px] leading-[1.6] text-[#5B564D]">
              <p className="font-medium text-[#1D1C19]">
                Placeholder: Official WeTravel Embed Widget Slot
              </p>
              <p>
                {siteConfig.wetravel.placeholderTripLabel}
                {guestName ? ` · Draft guest: ${guestName}` : ''}
              </p>
              <p className="text-[12px] text-[#7A7368]">{siteConfig.wetravel.docsHint}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {isLive ? (
          <a
            href={configuredUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#1D1C19] px-7 py-3 text-[12px] font-medium tracking-[0.14em] uppercase text-[#F9F7F3] transition-colors hover:bg-[#4E5A47]"
          >
            Continue to WeTravel
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="inline-flex min-h-[48px] cursor-not-allowed items-center justify-center gap-2 border border-[#CFC6B8] bg-[#E8E1D5] px-7 py-3 text-[12px] font-medium tracking-[0.14em] uppercase text-[#7A7368]"
          >
            WeTravel Checkout Pending Launch
          </button>
        )}

        <div className="flex items-center gap-2 text-[12px] text-[#5B564D]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#4E5A47]" strokeWidth={1.5} />
          <span>No payment is charged on this site</span>
        </div>
      </div>
    </div>
  );
}
