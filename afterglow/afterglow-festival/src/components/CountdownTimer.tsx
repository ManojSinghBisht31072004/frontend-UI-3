import { FESTIVAL_CONFIG } from '@/src/config';
import { useCountdown } from '@/src/hooks/useCountdown';

export function CountdownTimer() {
  const { days, hours, minutes, seconds, isLive } = useCountdown(FESTIVAL_CONFIG.openingIsoDate);

  if (isLive) {
    return (
      <div className="inline-flex items-center gap-3 rounded-xl border border-[#C8FF00]/40 bg-[#171A20]/90 px-4 py-3 text-sm font-semibold text-[#C8FF00]">
        <span>Gates open now · Enjoy AFTERGLOW FESTIVAL</span>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: days },
    { label: 'Hrs', value: hours },
    { label: 'Min', value: minutes },
    { label: 'Sec', value: seconds },
  ];

  return (
    <div
      aria-label={`Countdown to opening day: ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`}
      className="inline-flex items-center gap-1.5 sm:gap-2.5 rounded-2xl border border-white/10 bg-[#111317]/88 px-3 py-2.5 sm:px-5 sm:py-3.5 backdrop-blur-sm"
    >
      {units.map((unit, idx) => (
        <div key={unit.label} className="flex items-center gap-1.5 sm:gap-2.5">
          <div className="flex min-w-[46px] sm:min-w-[58px] flex-col items-center">
            <span className="font-mono-tabular text-2xl sm:text-3xl font-bold leading-none text-[#F4F5F7]">
              {unit.value}
            </span>
            <span className="mt-1 text-[10px] sm:text-[11px] font-medium text-[#9EA4B0]">
              {unit.label}
            </span>
          </div>
          {idx < units.length - 1 && (
            <span aria-hidden="true" className="pb-3 font-mono-tabular text-lg font-bold text-[#737A87]">
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
