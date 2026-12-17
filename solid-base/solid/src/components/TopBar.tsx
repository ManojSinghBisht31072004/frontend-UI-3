import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/config';

export const TopBar: React.FC = () => {
  return (
    <div className="bg-[#192416] text-[#E4E0D5] text-xs border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <div className="flex items-center gap-1.5 text-[#EFEBDF]">
          <MapPin className="w-3.5 h-3.5 text-[#B4BEAA] shrink-0" strokeWidth={1.75} />
          <span>{SITE_CONFIG.locationLabel}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span className="inline-flex items-center gap-1.5 text-[#EFEBDF]">
            <Phone className="w-3.5 h-3.5 text-[#B4BEAA] shrink-0" strokeWidth={1.75} />
            {SITE_CONFIG.contact.phoneHref ? (
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="hover:text-white transition-colors"
              >
                {SITE_CONFIG.contact.phone}
              </a>
            ) : (
              <span>{SITE_CONFIG.contact.phone}</span>
            )}
          </span>

          <span className="inline-flex items-center gap-1.5 text-[#EFEBDF]">
            <Mail className="w-3.5 h-3.5 text-[#B4BEAA] shrink-0" strokeWidth={1.75} />
            {SITE_CONFIG.contact.emailHref ? (
              <a
                href={SITE_CONFIG.contact.emailHref}
                className="hover:text-white transition-colors"
              >
                {SITE_CONFIG.contact.email}
              </a>
            ) : (
              <span>{SITE_CONFIG.contact.email}</span>
            )}
          </span>
        </div>
      </div>
    </div>
  );
};
