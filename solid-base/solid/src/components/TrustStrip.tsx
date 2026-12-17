import React from 'react';
import { Award, CalendarCheck, Leaf, ShieldCheck, Users } from 'lucide-react';
import { SITE_CONFIG } from '@/config';

const iconMap = {
  shield: ShieldCheck,
  users: Users,
  calendar: CalendarCheck,
  award: Award,
  leaf: Leaf,
};

export const TrustStrip: React.FC = () => {
  return (
    <section
      aria-label="Core renovation standards"
      className="bg-[#F7F5ED] border-y border-[#E4E0D5]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-4 sm:py-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-0 lg:divide-x lg:divide-[#E4E0D5]">
          {SITE_CONFIG.trustItems.map((item) => {
            const Icon = iconMap[item.icon];
            const isCredentialPlaceholder = item.id === 'licensed';

            return (
              <div
                key={item.id}
                className="flex items-center justify-start lg:justify-center gap-2.5 lg:px-4"
              >
                <div className="w-8 h-8 rounded-full border border-[#D8D3C4] bg-white/70 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-[#26351C]" strokeWidth={1.6} />
                </div>
                <div className="min-w-0">
                  <span className="block text-[13px] font-medium text-[#292A24] leading-tight">
                    {item.label}
                  </span>
                  {isCredentialPlaceholder && (
                    <span className="block text-[10px] text-[#77776E] leading-tight mt-0.5">
                      Editable placeholder
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
