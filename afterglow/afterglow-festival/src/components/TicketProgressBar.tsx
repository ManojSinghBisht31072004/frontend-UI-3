import { FESTIVAL_CONFIG } from '@/src/config';

export function TicketProgressBar() {
  const { label, totalAvailable, totalSold, percentSold } = FESTIVAL_CONFIG.firstReleaseStats;

  return (
    <div className="rounded-xl border border-white/10 bg-[#14171D] p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
        <span className="font-semibold text-[#F4F5F7]">
          {label}
          <span aria-hidden="true" className="mx-2 text-[#5E6572]">
            ·
          </span>
          <span className="text-[#C8FF00] font-mono-tabular">{percentSold}% sold</span>
        </span>
        <span className="font-mono-tabular text-xs sm:text-sm text-[#9EA4B0]">
          {totalSold.toLocaleString()} / {totalAvailable.toLocaleString()} tickets sold (sample figures)
        </span>
      </div>

      <div
        className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white/10"
        role="progressbar"
        aria-valuenow={percentSold}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${percentSold}% of first release sample tickets sold`}
      >
        <div
          className="h-full rounded-full bg-[#C8FF00] transition-all duration-300"
          style={{ width: `${percentSold}%` }}
        />
      </div>
    </div>
  );
}
