import { Link } from 'react-router-dom';
import { APP_CONFIG } from '../config';

interface BrandLogoProps {
  to?: string;
  inverted?: boolean;
}

export function BrandLogo({ to = '/', inverted = false }: BrandLogoProps) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4683F] rounded-md"
    >
      <img
        src="/images/logo-mark.svg"
        alt="FLOWBRIDGE logo mark"
        referrerPolicy="no-referrer"
        className="h-7 w-7 shrink-0"
      />
      <span
        className={`text-[15px] font-bold tracking-[0.06em] whitespace-nowrap shrink-0 ${
          inverted ? 'text-[#F5EFEA]' : 'text-[#1F1A17]'
        }`}
      >
        {APP_CONFIG.brandName}
      </span>
    </Link>
  );
}
