import React from 'react';
import { SITE_CONFIG } from '@/config';

interface LogoProps {
  variant?: 'dark' | 'light';
}

export const Logo: React.FC<LogoProps> = ({ variant = 'dark' }) => {
  const textColor = variant === 'dark' ? 'text-[#292A24]' : 'text-[#F7F5ED]';
  const subColor = variant === 'dark' ? 'text-[#5C5E54]' : 'text-[#C8CEBF]';
  const lineColor = variant === 'dark' ? 'bg-[#B5B3A6]' : 'bg-[#5B6852]';
  const strokeColor = variant === 'dark' ? '#26351C' : '#F7F5ED';

  return (
    <div className="inline-flex items-center gap-3 shrink-0 select-none">
      <svg
        width="38"
        height="30"
        viewBox="0 0 44 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M3 16.5L22 3L41 16.5"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M9 13.5V30.5H35V13.5"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="square"
        />
        <path
          d="M17.5 30.5V19.5H26.5V30.5"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="square"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-[21px] sm:text-[23px] font-semibold tracking-[0.06em] whitespace-nowrap ${textColor}`}
        >
          {SITE_CONFIG.brandName}
        </span>
        <div className="flex items-center gap-1.5 mt-1">
          <span className={`h-[1px] w-4 ${lineColor}`} aria-hidden="true" />
          <span
            className={`font-sans text-[9px] font-medium tracking-[0.28em] whitespace-nowrap ${subColor}`}
          >
            {SITE_CONFIG.brandSubtitle}
          </span>
          <span className={`h-[1px] w-4 ${lineColor}`} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};
