import { Link } from 'react-router-dom';
import { siteConfig } from '@/src/config/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#181713] text-[#F5F1E8]">
      <div className="mx-auto max-w-[1320px] px-6 py-12 md:px-10 lg:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-center">
          <Link to="/" className="inline-flex flex-col leading-none">
            <span className="font-display text-[30px] font-medium tracking-[0.24em] text-[#F8F5EE]">
              {siteConfig.wordmark}
            </span>
            <span className="mt-1.5 text-[9.5px] tracking-[0.24em] uppercase text-[#B5AD9E]">
              {siteConfig.wordmarkSub}
            </span>
          </Link>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[13px] text-[#CFC7B8]"
          >
            <Link to="/bali-retreat" className="transition-colors hover:text-[#F8F5EE]">
              Bali 2027
            </Link>
            <Link to="/experience" className="transition-colors hover:text-[#F8F5EE]">
              Experience
            </Link>
            <Link to="/packages" className="transition-colors hover:text-[#F8F5EE]">
              Packages
            </Link>
            <Link to="/itinerary" className="transition-colors hover:text-[#F8F5EE]">
              Itinerary
            </Link>
            <Link to="/hosts" className="transition-colors hover:text-[#F8F5EE]">
              Hosts
            </Link>
            <Link to="/faq" className="transition-colors hover:text-[#F8F5EE]">
              FAQ
            </Link>
            <Link to="/contact" className="transition-colors hover:text-[#F8F5EE]">
              Contact
            </Link>
            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#F8F5EE]"
            >
              Instagram
            </a>
          </nav>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-6 text-[11.5px] text-[#9A9284] sm:flex-row sm:items-center">
          <p>© {year} {siteConfig.brandName}. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy" className="transition-colors hover:text-[#F5F1E8]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-[#F5F1E8]">
              Terms &amp; Conditions
            </Link>
            <span>WeTravel Checkout Ready (Draft)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
