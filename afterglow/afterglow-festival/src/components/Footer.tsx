import { Link } from 'react-router-dom';
import { Instagram, Music2, Radio, Youtube } from 'lucide-react';
import { BrandLogo } from '@/src/components/BrandLogo';
import { FESTIVAL_CONFIG } from '@/src/config';

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#0B0C0E] pt-12 pb-24 md:pb-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <Link to="/" className="mb-4">
          <BrandLogo />
        </Link>

        <p className="text-sm text-[#C7CCD6]">
          {FESTIVAL_CONFIG.datesLabel}
          <span aria-hidden="true" className="mx-2 text-[#5E6572]">
            ·
          </span>
          {FESTIVAL_CONFIG.locationLabel}
        </p>

        <nav
          aria-label="Footer navigation"
          className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[#9EA4B0]"
        >
          <Link to="/lineup" className="hover:text-[#F4F5F7] transition-colors">
            Lineup
          </Link>
          <Link to="/my-night" className="hover:text-[#F4F5F7] transition-colors">
            My Night
          </Link>
          <Link to="/tickets" className="hover:text-[#F4F5F7] transition-colors">
            Tickets
          </Link>
          <Link to="/info?tab=stages" className="hover:text-[#F4F5F7] transition-colors">
            Stages
          </Link>
          <Link to="/info?tab=venue" className="hover:text-[#F4F5F7] transition-colors">
            Map & Travel
          </Link>
          <Link to="/info?tab=faqs" className="hover:text-[#F4F5F7] transition-colors">
            FAQs
          </Link>
          <Link to="/info?tab=contact" className="hover:text-[#F4F5F7] transition-colors">
            Contact
          </Link>
        </nav>

        <div className="mt-6 flex items-center justify-center gap-4 text-[#9EA4B0]">
          <a
            href="#instagram"
            onClick={(e) => e.preventDefault()}
            aria-label="Instagram (sample link)"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href="#radio"
            onClick={(e) => e.preventDefault()}
            aria-label="Festival Radio (sample link)"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors"
          >
            <Radio className="h-4 w-4" />
          </a>
          <a
            href="#spotify"
            onClick={(e) => e.preventDefault()}
            aria-label="Playlists (sample link)"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors"
          >
            <Music2 className="h-4 w-4" />
          </a>
          <a
            href="#youtube"
            onClick={(e) => e.preventDefault()}
            aria-label="YouTube (sample link)"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors"
          >
            <Youtube className="h-4 w-4" />
          </a>
        </div>

        <p className="mt-6 text-xs text-[#737A87]">
          © 2027 AFTERGLOW Festival. All content is fictional demonstration data for prototype preview.
        </p>
      </div>
    </footer>
  );
}
