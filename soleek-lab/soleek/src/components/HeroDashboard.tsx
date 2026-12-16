import { Check, Code2 } from 'lucide-react';
import { SITE_CONFIG } from '@/config';

const STATUS_ITEMS = [
  { label: 'Design', completed: true },
  { label: 'Development', completed: true },
  { label: 'Testing', completed: false },
  { label: 'Deployment', completed: false },
];

export function DevelopmentStatusCard({ className = '' }: { className?: string }) {
  return (
    <div className={`relative w-[212px] sm:w-[228px] ${className}`}>
      {/* Blue </> Code Badge */}
      <div
        aria-hidden="true"
        className="absolute -left-5 -top-5 z-20 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#1557E8] text-white shadow-[0_12px_24px_-6px_rgba(21,87,232,0.45)]"
      >
        <Code2 className="h-5 w-5" />
      </div>

      {/* Crisp White Development Status Card */}
      <div className="relative z-10 rounded-2xl border border-[#DCE2EC]/90 bg-white/95 p-5 shadow-[0_20px_44px_-14px_rgba(16,27,56,0.18)] backdrop-blur-sm">
        <div className="text-center text-[13.5px] font-semibold text-[#101B38]">
          Development Status
        </div>

        {/* Circular Progress Ring (78%) */}
        <div className="relative mx-auto mt-3.5 flex h-[86px] w-[86px] items-center justify-center">
          <svg viewBox="0 0 88 88" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle
              cx="44"
              cy="44"
              r="36"
              fill="none"
              stroke="#E6ECF7"
              strokeWidth="7"
            />
            <circle
              cx="44"
              cy="44"
              r="36"
              fill="none"
              stroke="#1557E8"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray="226.2"
              strokeDashoffset="49.8"
            />
          </svg>
          <span className="absolute text-[20px] font-bold text-[#101B38] tabular-nums">
            78%
          </span>
        </div>

        {/* Checklist */}
        <ul className="mt-4 space-y-2 border-t border-[#DCE2EC]/70 pt-3.5 text-[12.5px]">
          {STATUS_ITEMS.map((item) => (
            <li key={item.label} className="flex items-center gap-2.5">
              {item.completed ? (
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#1557E8] text-white">
                  <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 rounded-full border border-[#DCE2EC] bg-[#F8FAFD]"
                />
              )}
              <span
                className={
                  item.completed
                    ? 'font-medium text-[#101B38]'
                    : 'font-normal text-[#536078]'
                }
              >
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function HeroDashboard() {
  return (
    <div className="relative w-full">
      {/* Mobile & Tablet Clean Framed Composition */}
      <div className="relative overflow-hidden rounded-2xl border border-[#DCE2EC] bg-white shadow-[0_18px_46px_-18px_rgba(16,27,56,0.16)] lg:hidden">
        <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFF3FA]">
          <img
            src={SITE_CONFIG.assets.heroStudio}
            alt="Soleek Lab laptop project overview dashboard and mobile application on sunlit studio desk"
            className="h-full w-full object-cover object-right"
          />
        </div>
        <div className="border-t border-[#DCE2EC] bg-[#F8FAFD] p-4 flex justify-center sm:justify-start">
          <DevelopmentStatusCard />
        </div>
      </div>
    </div>
  );
}
